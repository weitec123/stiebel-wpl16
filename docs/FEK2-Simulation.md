# FEK 2 mit dem ESP simulieren

Ohne eingebaute Fernbedienung kann sich der ESP am CAN-Bus als FEK ausgeben und dem WPM Raumtemperatur und Raumfeuchte liefern.
Diese Variante lief an der Anlage (WPL 16S Trend, HM Trend, WPM 3) Anfang Juli 2026 mit festen Werten mehrere Tage ohne Fehler.

**Achtung:** Die Simulation sendet als \`0x301\`. Eine echte FEK 2 nutzt dieselbe Adresse. Nie beides gleichzeitig betreiben.
Ist eine echte FEK angeschlossen, die Konfiguration \`esphome/heatingpump.yaml\` verwenden, sie liest nur mit.

## Dateien

- [fek2-feste-werte.yaml](../esphome/fek2-simulation/fek2-feste-werte.yaml) mehrtägig bewährter Stand mit festen Raumwerten
- [fek2-mit-home-assistant.yaml](../esphome/fek2-simulation/fek2-mit-home-assistant.yaml) späterer Stand mit Werten aus Home Assistant, Schalter \`FEK Simulation Aktiv\` und Schreibbefehlen (unter anderem Kühlen). Laut Versionshistorie ging die Sollfeuchte dabei zeitweise nicht mehr.

Beide sind ältere Stände. Sie wurden für dieses Repo nicht erneut kompiliert oder an der Anlage getestet.
Passwörter kommen aus \`secrets.yaml\` (Vorlage \`esphome/secrets.example.yaml\`, zusätzlich \`wifi_ssid\` und \`wifi_password\`).

## Ablauf

Nötig sind drei Dinge: anmelden, Werte senden und auf Anfragen des WPM antworten.
CAN-Bus mit 20 kbit/s, Standard-IDs, ESP32 mit MCP2515.

### 1. Anmeldung alle 60 Sekunden

\`\`\`yaml
interval:
   # === FEK-Emulation: Registrierung als Bedienteil 0x301 (alle 60s zum Testen) ===
  - interval: 60s
    then:
      - canbus.send:
          can_id: 0x301
          data: !lambda return {0x36,0x00,0xfe,0x01,0x00,0x00,0x00};
      - lambda: 'ESP_LOGI("FEK","Registrierung gesendet auf 0x301 -> WPM 0x180");'
\`\`\`

\`36 00 fe 01 00 00 00\` geht an den WPM (\`0x180\`). Bestätigt er, erscheint im Log \`REGISTRIERUNG BESTAETIGT\`.

### 2. Raumwerte senden

\`\`\`yaml
  # === FEK: Raumtemperatur + Feuchte aktiv an WPM 0x180 melden (wie echtes FEK) ===
  # === FEK: Raumtemperatur + Feuchte aktiv an WPM 0x180 melden ===
  - interval: 60s
    then:
      # Raumtemperatur → 0x180, funktioniert bereits so
      - canbus.send:
          can_id: 0x301
          data: !lambda return {0x30,0x00,0x11,0x00,0xd7,0x00,0x00};
      - delay: 200ms
      # Feuchte 55.5% → 0x601 (HK1-Mischer), NICHT 0x180!
      - canbus.send:
          can_id: 0x301
          data: !lambda return {0xC0,0x01,0x75,0x02,0x2b,0x00,0x00};
\`\`\`

| Telegramm | Bedeutung |
|---|---|
| \`30 00 11 00 D7 00 00\` | Raumtemperatur an WPM \`0x180\`, Wert mal 10 (\`00D7\` = 21,5 °C) |
| \`C0 01 75 02 2B 00 00\` | Raumfeuchte an Heizkreis/Mischer \`0x601\`, Wert mal 10 (\`022B\` = 55,5 %). Die Feuchte geht nicht an \`0x180\`. |

### 3. Anfragen beantworten

Dieser Teil gehört unter \`canbus: on_frame:\` zum Empfang von \`can_id: 0x180\`.

\`\`\`yaml
                # === FEK-Emulation: auf Manager(0x180)-Anfragen + 0x300-Broadcasts antworten ===
        - lambda: |-
            uint16_t recv = 8*(x[0] & 0xF0) + (x[1] & 0x7F);
            uint8_t  type = x[0] & 0x0F;
            uint16_t key  = (x[2]==0xfa) ? ((x[3]<<8)|x[4]) : x[2];
            uint16_t val  = (x[2]==0xfa) ? ((x[5]<<8)|x[6]) : ((x[3]<<8)|x[4]);
            bool forUs = (recv == 0x301);
            bool bcast = (x[1]==0x79) && ((x[0]&0xF0)==0x60);  // 0x300-Gruppe
            if (!forUs && !bcast) return;
            ESP_LOGW("FEK","*** WPM(180) spricht uns an! type=%u key=0x%04x val=0x%04x ***", type, key, val);

            // System-Init (Typ 6) beantworten -> Typ 7
            if (type==0x6 && key==0xfe) {
              std::vector<uint8_t> r = { (uint8_t)(((can_id>>3)&0xf0)|0x7),
                                         (uint8_t)(can_id & 0xff), 0xfe,0x01,0,0,0 };
              id(my_mcp2515).send_data(0x301, false, r);
              ESP_LOGW("FEK","System-Init beantwortet"); return;
            }
            // Registrierung bestaetigt
            if (type==0x7 && key==0xfe && val==0x0100) {
              ESP_LOGW("FEK","*** REGISTRIERUNG BESTAETIGT ***"); return;
            }
            // Read-Requests (Typ 1) beantworten -> Typ 2
            if (type==0x1) {
              uint8_t b0 = (uint8_t)(((can_id>>3)&0xf0)|0x2);
              uint8_t b1 = (uint8_t)(can_id & 0xff);
              std::vector<uint8_t> r;
              if      (key==0x0199) r={b0,b1,0xfa,0x01,0x99,0x01,0xa0};
              else if (key==0x019a) r={b0,b1,0xfa,0x01,0x9a,0x00,0x03};
              else if (key==0x0005) r={b0,b1,0xfa,0x00,0x05,0x00,0xdc};
              else if (key==0x0008) r={b0,b1,0xfa,0x00,0x08,0x00,0xc8};
              else if (key==0x0011) r={b0,b1,0xfa,0x00,0x11,0x00,0xc7};
              else if (key==0x0075) r={b0,b1,0xfa,0x00,0x75,0x02,0x2b}; // Feuchte 55.5%
              else { ESP_LOGW("FEK","Unbeantworteter Read key=0x%04x",key); return; }
              id(my_mcp2515).send_data(0x301, false, r);
              ESP_LOGW("FEK","Read 0x%04x beantwortet",key); return;
            }
            // WPM-Trigger 0x4ecd -> Temp(0x4ec7)+Feuchte(0x4ec8) an Mischer 0x601
            if (type==0x0 && key==0x4ecd) {
              std::vector<uint8_t> t={0xC0,0x01,0xfa,0x4e,0xc7,0x00,0xc6}; // 19.8 C
              std::vector<uint8_t> h={0xC0,0x01,0xfa,0x4e,0xc8,0x01,0xeb}; // 49.1 %
              id(my_mcp2515).send_data(0x301,false,t);
              id(my_mcp2515).send_data(0x301,false,h);
              ESP_LOGW("FEK","0x4ecd -> Temp+Feuchte gesendet"); return;
            }
\`\`\`

| Anfrage | Antwort |
|---|---|
| System-Init (Typ 6, \`0xfe\`) | Typ 7 |
| \`0x0199\` / \`0x019a\` | \`01a0\` / \`0003\` (Kennung des simulierten Geräts) |
| \`0x0005\` / \`0x0008\` | Komfort- / Eco-Solltemperatur |
| \`0x0011\` | Raumtemperatur |
| \`0x0075\` | Raumfeuchte |
| Trigger \`0x4ecd\` | Temperatur \`0x4ec7\` und Feuchte \`0x4ec8\` an \`0x601\` |

Die Antwortwerte im Beispiel sind fest eingetragen. Die gesendeten und die abgefragten Werte sollten zusammenpassen. Im Stand mit festen Werten tun sie das bei der Raumtemperatur nicht (Antwort `00C7` = 19,9 °C, gesendet 21,5 °C).
