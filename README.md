# Stiebel Eltron WPL 16S Trend über CAN in Home Assistant

ESPHome-Konfiguration, Dashboard und CAN-Dokumentation für eine WPL 16S Trend mit HM Trend, WPM 3 und FEK 2.
Die Zuordnungen wurden an einer einzelnen Anlage ermittelt. Manche sind noch als vorläufig gekennzeichnet (siehe docs/CAN-Register.md).

## Inhalt

- `esphome/heatingpump.yaml` ESP32 mit MCP2515, CAN-Bus 20 kbit/s
- `esphome/secrets.example.yaml` Vorlage, als `secrets.yaml` kopieren und ausfüllen
- `homeassistant/dashboard.json` Dashboard (Inhalt für den Raw-Konfigurationseditor)
- `homeassistant/panorama-cards.js` eigene Karten, als Ressource vom Typ JavaScript-Modul einbinden
- `docs/` Register, Antworten und Auswertungen

## Einrichten

Entity-IDs beginnen mit `heatingpump_`. Wetter-Entität (`weather.forecast_home_2`) im Dashboard an die eigene anpassen.
Weitere Karten wie ApexCharts, card-mod oder Template-Karten müssen gegebenenfalls über HACS installiert werden.

## Hinweis

Kein Projekt von Stiebel Eltron. Nutzung auf eigene Gefahr. Schreibzugriffe über CAN können die Anlage beeinflussen und die Gewährleistung berühren.

## Herkunft

Die Zuordnungen bauen auf der Arbeit anderer auf, unter anderem Jürg Müller (Elster-Protokoll und Signaltabelle),
[bullitt186/ha-stiebel-control](https://github.com/bullitt186/ha-stiebel-control) (GPLv3),
[kr0ner/OneESP32ToRuleThemAll](https://github.com/kr0ner/OneESP32ToRuleThemAll) und
[homeIoTDev/ElsterHeatingBridge](https://github.com/homeIoTDev/ElsterHeatingBridge).

Lizenz: [GPLv3](LICENSE).
