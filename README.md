# Stiebel Eltron WPL 16S Trend in Home Assistant

Die Wärmepumpe über den CAN-Bus auslesen, mit ESPHome und einem eigenen Dashboard.

**Anlage:** WPL 16S Trend (Außengerät) · **HM Trend** (Hydraulikmodul) · WPM 3 (Wärmepumpenmanager) · FEK 2 (Fernbedienung)

> Ermittelt an einer einzelnen Anlage. Manche Zuordnungen sind noch vorläufig, siehe [CAN-Register](docs/CAN-Register.md).

## Das bekommst du

### Übersicht mit animiertem Flussschema

![Übersicht mit Kennzahlen und Flussschema](docs/img/uebersicht.jpg)

### Strombilanz mit Verbrauch, Kosten und Prognose

![Strombilanz für Heizen und Warmwasser](docs/img/strombilanz.jpg)

### Betriebsdaten

![Betriebsdaten mit Verläufen](docs/img/betriebsdaten.jpg)

Dazu gibt es Reiter für Parameter und Service sowie Unterseiten wie WPM-Display und CAN-Labor.

## Hardware

| Teil | Hinweis |
|---|---|
| ESP32 Entwicklungsboard | `esp32dev` |
| CAN-Modul mit MCP2515 | über SPI, die Konfiguration nutzt den ESPHome-Standard von 8 MHz Quarz |
| Drei Adern zum CAN-Bus der Wärmepumpe | CAN-H, CAN-L, Masse |

## Verdrahtung

```mermaid
flowchart LR
  subgraph ESP["ESP32"]
    G18["GPIO18"]
    G23["GPIO23"]
    G19["GPIO19"]
    G17["GPIO17"]
  end
  subgraph MCP["MCP2515-Modul"]
    SCK
    SI
    SO
    CS
    H["CAN-H"]
    L["CAN-L"]
    M["GND"]
  end
  subgraph WP["CAN-Bus der Wärmepumpe"]
    WH["H"]
    WL["L"]
    WM["⊥ Masse"]
  end
  G18 -->|Takt| SCK
  G23 -->|MOSI| SI
  SO -->|MISO| G19
  G17 -->|Chip Select| CS
  H <--> WH
  L <--> WL
  M --- WM
```

| ESP32 | MCP2515 |
|---|---|
| GPIO18 | SCK |
| GPIO23 | SI (MOSI) |
| GPIO19 | SO (MISO) |
| GPIO17 | CS |
| GND | GND |

Ein Interrupt-Pin wird nicht verwendet. Der CAN-Bus läuft mit **20 kbit/s**.

**Vor dem Anschließen**

- Anlage spannungsfrei schalten. Arbeiten an der Wärmepumpe gehören in fachkundige Hände.
- Die Klemmen im Schaltplan deines Geräts prüfen. Eine vorhandene Plus-Klemme am CAN-Anschluss nicht verbinden.
- Die ESP32-Pins vertragen nur 3,3 V. Versorgung des CAN-Moduls nach dessen Datenblatt wählen.

## Einrichten

1. `esphome/secrets.example.yaml` als `esphome/secrets.yaml` kopieren und ausfüllen.
2. `esphome/heatingpump.yaml` mit ESPHome auf den ESP32 spielen und das Gerät in Home Assistant einbinden.
3. `homeassistant/panorama-cards.js` nach `config/www/` kopieren und als Ressource `/local/panorama-cards.js` vom Typ JavaScript-Modul eintragen.
4. [card-mod](https://github.com/thomasloven/lovelace-card-mod) über HACS installieren.
5. Ein neues Dashboard anlegen und den Inhalt von `homeassistant/dashboard.json` in den Raw-Konfigurationseditor einfügen.
6. Die Wetter-Entität `weather.forecast_home_2` durch deine eigene ersetzen.

Die Entity-IDs beginnen mit `heatingpump_`. Für die Kosten in der Strombilanz braucht Home Assistant einen Strompreis im Energie-Dashboard.

## Inhalt

| Pfad | Beschreibung |
|---|---|
| [esphome/heatingpump.yaml](esphome/heatingpump.yaml) | Aktuelle Konfiguration, liest neben einer echten FEK 2 mit |
| [esphome/fek2-simulation/](esphome/fek2-simulation) | Ältere Stände, die eine FEK 2 simulieren |
| [homeassistant/](homeassistant) | Dashboard und eigene Karten |
| [docs/CAN-Register.md](docs/CAN-Register.md) | Zuordnungen und offene Punkte |
| [docs/CAN-Antworten.md](docs/CAN-Antworten.md) | Mitgeschnittene Antworten |
| [docs/CAN-Grundlagen.md](docs/CAN-Grundlagen.md) | Adressen und Erkenntnisse zum Protokoll |
| [docs/FEK2-Simulation.md](docs/FEK2-Simulation.md) | FEK 2 mit dem ESP nachbilden |

## Hinweis

Kein Projekt von Stiebel Eltron. Nutzung auf eigene Gefahr. Schreibzugriffe über CAN können die Anlage beeinflussen und die Gewährleistung berühren.

## Herkunft und Lizenz

Die Zuordnungen bauen auf der Arbeit anderer auf, unter anderem Jürg Müller (Elster-Protokoll und Signaltabelle),
[bullitt186/ha-stiebel-control](https://github.com/bullitt186/ha-stiebel-control),
[kr0ner/OneESP32ToRuleThemAll](https://github.com/kr0ner/OneESP32ToRuleThemAll) und
[homeIoTDev/ElsterHeatingBridge](https://github.com/homeIoTDev/ElsterHeatingBridge).

Lizenz: [GPLv3](LICENSE).
