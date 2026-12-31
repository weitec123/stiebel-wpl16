# CAN-Register der WPL 16S Trend mit HM Trend und FEK 2

## Dauerhaft übernommen · 28.12.2026

Diese Entscheidung ersetzt die früheren vorläufigen Einstufungen von M3 und Reststillstandszeit. Die datierten Testberichte bleiben als Verlauf erhalten.

| Anzeige | CAN und Bedeutung | Nachweis aus Home Assistant |
| --- | --- | --- |
| Umschaltventil M3 · Betriebsrichtung | FE1D, Soll von 480 an 700 und Rückmeldung von 700 an 480. Heizweg bei Soll 0 und Rückmeldung 0–5, Warmwasser bei Soll 100 und Rückmeldung 95–100. | Bei allen 11 WW-Ladungen stimmte die erkannte Richtung mit dem WW-Signal und 0176 Bit 14 überein. WW-Stromzähler und Speichertemperatur stiegen bei jeder Ladung. |
| Reststillstandszeit | 480 / 01CC, verbleibende Verdichtersperre in Sekunden. | Neun aufgezeichnete Countdown-Phasen von anfangs 586–599 Sekunden bis 0. |

Auswertung vom 23.12.2026, 20:20 Uhr bis 28.12.2026, 17:53 Uhr MEZ. Eine kurze Unterbrechung am 27.12. um 10:04 Uhr innerhalb einer WW-Ladung zählt nicht als neuer Start. Bei M3 waren zwei vorübergehende Abweichungen sichtbar. Der Pfeil zeigt den aus CAN abgeleiteten Betriebsweg. Eine mechanisch gemessene Endlage oder ein Durchfluss ist damit nicht belegt. Bei Abweichung oder unbekannter Richtung animiert das Schema keinen Speicherzweig. Eine fehlende Restzeit ist kein Nullwert.

Panorama, Anlagenschema und Wärmepumpe Plus verwenden diese Einstufung in Übersicht, Schaubildern, Verläufen und CAN-Labor, einschließlich der mobilen Darstellung. Die HA-Anzeigenamen werden in der Entitätsverwaltung gesetzt. ESP-Firmware und technische IDs bleiben für Verlauf und Verknüpfungen unverändert.

- `sensor.heatingpump_umschaltventil_betriebsrichtung_vorlaufig`
- `sensor.heatingpump_labor_reststillstandszeit_vorlaufig`

FE1D-Soll und Rückmeldung bleiben als Rohwerte zur Diagnose verfügbar. Abtauen (07F2), Zusatzheizung, Rohrbegleitheizung und alle weiteren offenen Kandidaten bleiben vorläufig im CAN-Labor. Die Außentemperatur lag im Auswertungsfenster zwischen 5,3 und 11,4 °C. Es gab keinen belastbaren neuen Schaltbeleg für diese drei Funktionen.


Stand 29.11.2026. Anlagenbezogene Referenz für die WPL 16S Trend, das HM-Trend-Hydraulikmodul, den WPM3 und die physische FEK 2. Die WPM-Busteilnehmerliste zeigt WPM3 390‑11, FES 417‑06, FEK 416‑03, MFG 14 und WP1 419‑06.

Das FEK 2 bedient den zugewiesenen Heizkreis. Der WPM regelt die Heiztemperatur anhand der Raumtemperatur und des Sollwerts. Gleiche Elster-Indizes können auf mehreren CAN-Knoten antworten und dort andere Werte führen. Deshalb wird jede Zuordnung als **Antwortsender / Elster-Register** erfasst. `0x680` oder `0x700` können auch die Absender-ID einer Anfrage sein. [FEK-2-Handbuch](https://www.stiebel-eltron.com/content/dam/ste/cdbassets/current/bedienungs-_u_installationsanleitungen/instructionandinstallationmanual_doc-00067765.pdf)

## Belege und Lesart

- **A** ist ein auf dieser Anlage zugeordneter Wert. Die Belege stammen aus Live-Rohwerten, Displayabgleich oder der belegten Statusauswertung.
- **I** ist eine vorhandene Zuordnung in der ESPHome-Integration. Wo mehrere Parser denselben Sensor speisen, ist der konkrete Antwortsender noch nachzuweisen.
- **V** bedeutet vermutlich richtig. Mehrere Beobachtungen an dieser Anlage stützen die Zuordnung. Der vollständige Gegencheck mit der WPM-Anzeige steht noch aus.
- **K** ist ein Kandidat aus dem Repo, einem Vergleichsmitschnitt oder einer plausiblen Rohwertübereinstimmung. **Offen** bedeutet, dass die Zuordnung fehlt oder sich die Quellen widersprechen.
- Die [Rohdatenliste](CAN-Antworten.md) enthält die abgeglichenen Live-Antworten sowie den historischen Index. Der Live-Auszug umfasst die sieben HA-Diagnoseentitäten von 10:55 bis 11:44 Uhr am 28.11.2026; die Entitäten speichern zuletzt veröffentlichte Registerwerte mit zeitversetzten Aktualisierungen.
- Bei einer neuen Beobachtung Antwortsender, Adresse des Empfängers, Index, Rohwort, Telegrammtyp, Zeitpunkt, Betriebszustand und Displayanzeige ergänzen, soweit erfasst. Einen Kandidaten erst nach Abgleich mit einer passenden Anzeige oder einem bestätigten Zustandswechsel hochstufen.

## 1. Anzeigen und Werte mit CAN-Zuordnung

### FEK 2 und Hydraulik

| Wert | CAN-Sender / Register | Auswertung | Stand |
|---|---|---|---|
| FEK Raum Soll | `0x301 / 0x0012` | ÷ 10 °C; `00E1` = 22,5 °C | A |
| FEK Komfort | `0x301 / 0x0005` | ÷ 10 °C; `00D7` = 21,5 °C, zur kontrastarmen Fotozeile passend | A |
| Bestehende HA-Entitäten Komfort / Eco | WPM-Abfrage `0x0005/0008`, Parser `0x180` und `0x100` | Beide 20,5 °C in der Momentaufnahme. Am FEK stehen 21,5 / 21,0 °C | I |
| FEK Raum Ist | `0x0011`, Parser für `0x601` und passives Mithören | signed ÷ 10 °C; Foto und HA erfassten 22,2 °C | I |
| FEK Raumfeuchte | `0x0075`, Parser für `0x601` und passives Mithören | ÷ 10 % r. F.; laufender Messwert | I |
| Taupunkt | `0x0264` passiv; älterer Parser `0x601 / 0x4EC9` | signed ÷ 10 °C; `0x4EE0` ist ein weiterer Repo-Kandidat. Aktiven Sender getrennt erfassen | I |
| Außentemperatur Anlage | `0x180 / 0x000C` | signed ÷ 10 °C in der Elster-Tabelle. Die lokale Konfiguration führt die Normierung über den Parser bzw. Sensorfilter aus | I |
| Warmwasser Ist | `0x180 / 0x000E` | signed ÷ 10 °C. HA führt zwei Sensoren auf derselben Zuordnung | I |
| Warmwasser aktuell Soll | `0x180 / 0x0003` | ÷ 10 °C; FEK-Foto und HA 48,0 °C | I |
| Warmwasser Komfort / Eco | `0x180 / 0x0013` und `0x0A06` | ÷ 10 °C; HA 48,0 und 44,0 °C | I |
| Puffer Ist | `0x180 / 0x0078` | signed ÷ 10 °C | I |
| Puffer Soll | `0x180 / 0x01D5` | ÷ 10 °C; `012E` = 30,2 °C | A |
| Rücklauf Heizung | `0x0016` laut Repo; ESPHome ordnet auch `0x02CA` zu | signed ÷ 10 °C; WPM-Fotos zeigen Rücklauf und HK1-Ist als eigene Anzeigen | I, Quellenkonflikt |
| Rücklauf Soll in HA | `0x180 / 0x01D7` | ÷ 10 °C; Kandidat für FEK und WPM „Heizkreis Soll“ | A für den HA-Wert, K für die FEK-Anzeige |
| Vorlauf WP | `0x500 / 0x01D6` | signed ÷ 10 °C | I |
| Vorlauf NHZ | `0x0662` auf `0x180`/ `0x100`, älterer Parser `0x700 / 0xFDF5` | ESPHome ÷ 10 °C. Repo nennt `0x0662` Testobjekt und `0xFDF5` Antilegionellen-Zeitpunkt. `0x4F40` aus der lokalen Property-Liste gegen das WPM-Display prüfen | I, Quellenkonflikt |
| Vorlauf Fußbodenheizung | `0x06A0`, Parser `0x180` und passiv | ÷ 10 °C laut ESPHome. Abweichende Namen in den Listen, Displayzuordnung noch offen | I |
| Heizungsdruck / Volumenstrom | `0x180 / 0x0674` und `0x0673` | ÷ 100 bar bzw. l/min | I |
| Anlagenfrostschutz | `0x180`, `0x480 / 0x0A00` | `0028` = 4,0 °C; WPM-Foto passt | A |
| Bivalenz Heizung / WW | `0x01AC` / `0x01AD` | signed ÷ 10 °C; WPM und HA −4,0 / −5,0 °C | I, Sender im Einzeltelegramm nachtragen |
| Einsatzgrenze Heizung / WW | `0x01AE` / `0x01AF` | signed ÷ 10 °C; WPM und HA −16,0 / −20,0 °C | I, Sender im Einzeltelegramm nachtragen |
| WPM Betriebswahl | `0x180 / 0x0112` | In HA Programmbetrieb. FEK-Betriebswahl getrennt prüfen | I |
| Verdichter aktiv | `0x180 / 0x01D2`, Maske `0001` | Bei unabhängig beobachtetem Heizstart bestätigt | A |
| Heizbetrieb / WW-Bereitung | `0x180 / 0x01D2`, Maske `0040` bei laufendem Verdichter, zusätzlich Tagesstromzähler | Lokal vorläufig übernommen. Die Stromzähler dienen bei ungesetztem Bit als Rückfalllogik | V für den WW-Status |
| Warmwasserladepumpe | `0x180 / 0x0176`, Maske `4000` | WPM-EIN-Foto und wiederholte Ein-/Aus-Wechsel im HA-Recorder. Lokal für den vorhandenen Pumpensensor übernommen | V |
| Heizkreispumpe 1 | `0x180 / 0x019C`, Maske `0001` | Passt zu den EIN-Beobachtungen beim Heizen und bei WW. AUS-Wechsel im HA-Recorder gesehen, WPM-Gegencheck steht aus | V |
| Pufferladepumpe 1 | `0x180 / 0x0176`, Maske `0040` | Passt zur WPM-EIN-Anzeige. Im Standby AUS aufgezeichnet. Seit dem OTA-Build 22:51:47 Uhr (MEZ) in ESPHome und HA aktiv. Zeitgleicher WPM-AUS-Abgleich steht aus | V |
| Kühlen Freigabe / Flächenkühlung | `0x06A4` / `0x025F` | Schalterzuordnungen der Integration. Physischer Kühlbetrieb steht separat offen | I |
| Kühlvorlauf Soll / Kühlgrenze / Kühlleistung | `0x0260` bzw. `0x056A` / `0x03DC` / `0xC212` | Teilweise lokal gespeicherte ESPHome-Bedienwerte. Als zweifelsfrei frisch gelesene CAN-Werte nur mit passendem Telegramm erfassen | I |
| Flächenkühlung Soll / Ist | `0x06B8` / `0x06A3`, Parser `0x180` und passiv | ÷ 10 °C. Soll 21,7 °C in HA, Ist −40 °C als ungültiger Messwert | I |

### Kältekreis und Außeneinheit

| WPM-Anzeige | Antwortsender | Register | Auswertung |
|---|---|---|---|
| Hochdruck / Niederdruck | `0x500`; auch Antworten `0x514` | `0x07A6` / `0x07A7` | ÷ 100 bar |
| Heißgas / Ölsumpf | `0x500`; auch `0x514` | `0x0265` / `0x0A39` | signed ÷ 10 °C |
| EXV Öffnung / Vorsteuerung | `0x500`; auch `0x514` | `0x07CA` / `0x07F6` | ÷ 10 % |
| Lüfterleistung relativ | `0x500`; auch `0x514` | `0x0833` | direkt % |
| WP Frostschutztemperatur | `0x500`; auch `0x514` | `0x0A36` | signed ÷ 10 °C |
| Überhitzung Soll / Ist | `0x500`; auch `0x514` | `0x07F3` / `0x07F4` | signed ÷ 10 K |
| Verdichterfrequenz Ist / Soll | `0x514` | `0x06EB` / `0x06EC` | direkt Hz; Beispiel `0057` / `0056` = 87 / 86 Hz |
| Sauggas Verdichter | `0x514` | `0x06D9` | signed ÷ 10 °C; `FFD9` = −3,9 °C |

Die Prozesswerte sind auf der Anlage gelesen und als HA-Sensoren vorhanden. Bei Doppellieferung Quelle und Erfassungszeit beibehalten. Beim Druck verwendet die allgemeine Elster-Tabelle je nach Profil unterschiedliche Faktoren. Die Displaywerte der WPL 16S passen zu ÷ 100.

### Energie, Zähler und abgeleitete Werte

| Wert | Register / Quelle | Auswertung und Stand |
|---|---|---|
| Strom WW Tag / Heizung Tag | `0x091A/B` / `0x091E/F` | `kWh + Wh / 1000`; Integrationsroute für Tageswerte mit Antwort `0x500` |
| Wärmemenge WW Tag / Heizung Tag | `0x092A/B` / `0x092E/F` | `kWh + Wh / 1000`; Antwort `0x500` in der vorhandenen Konfiguration |
| Strom WW Summe / Heizung Summe | `0x091C/D` / `0x0920/21` | `MWh + kWh / 1000`; Antwort `0x500` im Parser |
| Wärmemenge WW Summe / Heizung Summe | `0x092C/D` / `0x0930/31` | `MWh + kWh / 1000`; Antwort `0x500` im Parser |
| Verdichterstarts | `0x071C/D` | Tausender × 1000 plus Einer. Parser für `0x180`, `0x100` und `0x500` |
| VD Heizen / Warmwasser Laufzeit | `0x500 / 0x07FC` / `0x0802` | Stunden; am WPM und in HA 15 876 / 7121 h |
| NHZ-Laufzeit laut CAN | `0x180`, `0x480 / 0x01CB` | Live `010D` = 269 h. Bedeutung laut Repo „Laufzeit zweiter Wärmeerzeuger“. Das Display zeigt außerdem einen separaten Zähler „NHZ 1/2“ |
| Elektrische Leistung gesamt / Heizen / WW | Änderung der jeweiligen Tagesstromzähler über die Zeit | ESPHome berechnet Leistung. Keine separate direkte elektrische Leistung als bestätigt dokumentiert |
| COP Heizen / WW / gesamt | Quotient der jeweiligen Wärme- und Stromzähler | ESPHome berechnet die Werte |
| Energiedaten aktuell / Alter der Abfrage | Zeit und Gültigkeit der ESPHome-Abfrage | Lokale Diagnose |

## 2. Unbekannte oder noch nicht gefundene Anzeigen und Werte

### FEK 2

| Anzeige | Beobachtung | CAN-Kandidat und ausstehender Nachweis |
|---|---|---|
| Eco | 21,0 °C am FEK, 20,5 °C in HA | `0x301 / 0x0008` zuerst, alternativ `0x4EB9`. Erwartet `00D2`. Die bisherige HA-Entität verwendet eine WPM-Abfrage |
| Heizkurvensteigung | 0,35 am FEK, 0,40 in HA | `0x301 / 0x010E` zuerst, alternativ `0x4F2B`. Erwartet `0023` bei Hundertstel-Skalierung |
| Raumeinfluss | 05 | `0x301 / 0x010F`, alternativ `0x4EA4`. Fremder Scan liefert `0500` für den Kandidaten. Bisheriger HA-Rohsensor unbekannt |
| Heizprogramm | Mo 05:30–21:15, Fr 05:30–22:00, Sa/So 06:15–22:00 | Erstes Fenster HK1 `0x1410/1450/1460/1470` mit erwarteten Wörtern `1655/1658/1958/1958`. Auch HK2 `0x1510/1550/1560/1570` und WPM `0x480` vergleichen. Di–Do und Fenster 2/3 über die jeweiligen Register ergänzen |
| FEK-Heizkreiszuordnung | Heizkreisnummer noch ohne eigenen CAN-Nachweis | `0x480 / 0x0183` im Fremdscan beantwortet |
| FEK Betriebsart / wirksames Programm | Anzeige und laufendes Zeitfenster | `0x301 / 0x0112`, `0x006E`; Statusübergang anhand der Uhrzeit und FEK-Anzeige abgleichen |
| Heizkreis Ist | 29,3 °C | `0x02CA` getrennt von `0x0016` erfassen. WPM-3-Referenz ordnet `0x02CA` HK1-Ist zu, die lokale Elster-Tabelle führt abweichende Bezeichner |
| Heizkreis Soll | 30,7 °C | `0x180 / 0x01D7` erster Kandidat. `0x0002` und `0x01D5` getrennt vergleichen und Poll-Zeitversatz berücksichtigen |
| Außen Max / Min | −0,3 / −4,4 °C | `0x02C0/02C1` laut Tabelle; Sender und Einheit offen |
| Raum Max / Min | 22,2 / 20,5 °C | Offen |
| Feuchte Max / Min | 50,1 / 45,8 % | Offen. `0x09D2/09D3` sind laut Repo Feuchte-Sollgrenzen |
| Raumtemperaturkorrektur / Feuchtekorrektur | 0,0 °C / 0,0 % | `0x301 / 0x0109` für Raumtemperatur, Skalierung offen. Feuchtekorrektur offen |
| Kontrast / Helligkeit / Helligkeit aus / Touch | 05 / 50 % / 05 % / 04 | `0x096B` ist Kontrast-Kandidat. Die drei übrigen Register fehlen |
| Sprache / Uhrzeit / Datum | FEK-Menü und Startseite | `0x301 / 0x0113`, `0x0009`, `0x000A` im Fremdscan. Datums-/Zeitcodierung prüfen |
| Geräte-ID und Software | FEK laut WPM 416‑03 | `0x301 / 0x000B`, `0x0199`, `0x019A`; mit Teilnehmerliste abgleichen |

Programmcodierung laut Repo: Ein Byte je Start und Ende, Anzahl der Viertelstunden seit Mitternacht. Fenster 2 und 3 liegen bei Tagesindex +1/+2. `0x8080` kennzeichnet ein ungenutztes Fenster in dokumentierten Scans.

Die drei Soll-Register `0x0002`, `0x01D5` und `0x01D7` folgen im Recorder-Fenster derselben Wertreihe. Die vorübergehenden Abweichungen entstehen in den Zwischenständen der gestaffelten Abfrage. Ein gleichzeitiger Displayabgleich mit auseinanderlaufenden Sollwerten steht aus.

### WPM3, HM Trend und Außeneinheit

| Anzeige | Beobachtung am WPM oder in HA | CAN-Kandidat und ausstehender Nachweis |
|---|---|---|
| Festwertbetrieb / Festwert Soll | AUS | `0x01C0=9000` auf `0x180` und `0x480`. Der WPM3-Modbus-Leitfaden dokumentiert `0x9000` als AUS-Codierung der Festwerttemperatur. CAN-Rohwort und Display stimmen damit überein |
| Pufferbetrieb | EIN | `0x180 / 0x4EAF` (`PUFFERTRIEB`) aus dem WPL17-Profil von OneESP32ToRuleThemAll. Auf dieser Anlage noch abzugleichen |
| Heizkreis optimal | AUS | Das WPM3-Handbuch ordnet die Funktion Uponor DEM-WP zu. CAN-Register offen. [WPM3-Handbuch](https://www.stiebel-eltron.com/static/ste/docportal/manual/DM0000031125-gnk.pdf) |
| Sommerbetrieb | Menü vorhanden | `0xFDB4`, Schwelle `0xFDB5` bzw. `0x01BF` je nach Profil. Ziel und Semantik auf dieser Anlage prüfen |
| Max. Rücklauf / Vorlauf Heizung | 65 / 75 °C | `0x0913` / `0x01E8` sind Kandidaten |
| WW-Leistung Sommer / Winter | 5 / 5 kW | `0x066F/0670`, alternativ `0x0690/0691` aus lokaler Property-Liste; Skalierung und Sender offen |
| Max. Vorlauf WW | 75 °C | `0x058D` laut Repo |
| WW-Hysterese | 5,0 K | `0x0140` oder `0x0022` je Modell |
| WW-Stufen | 01 | Tecalor-WPM3-Scan: `0x180` und `0x480 / 0xFDBA = 0100` für eine Stufe. Elster-Tabelle: `0xFDBB` als `WPSTUFEN_WW`, im Tecalor-Scan als `WW_MIT_2WE`. Beide Register auf der eigenen Anlage abgleichen. [Tecalor-CAN-Scan](https://github.com/homeIoTDev/ElsterHeatingBridge#readme) |
| WW-Lernfunktion | AUS | Tecalor-WPM3-Scan: `0x180` und `0x480 / 0xFDB8 = 0100` als `WW_LERNEN`. Die Elster-Tabelle bezeichnet `0xFDB8` als `WAERMEMENGE` und nennt `0xFDB9` auskommentiert für `WW_LERNEN`. Die lokale Property-Liste nennt auch `0x027E`, andernorts `WW_ECO`. Auf der eigenen Anlage bei einem Zustandswechsel abgleichen. [Tecalor-CAN-Scan](https://github.com/homeIoTDev/ElsterHeatingBridge#readme) |
| Kombispeicher | AUS | `0x070D` ist Kandidat |
| Antilegionellenbehandlung | AUS | `0x0101` / `0x4F28`; aktiven Status und eingestellte Freigabe getrennt prüfen |
| NHZ-Anzahl Stufen / Verzögerung | 03 / 30 min | `0x05A0` antwortet mit 30. Lokale Property-Liste und Fremdscan sprechen für Verzögerung. Aktuelle Elster-Tabelle beschriftet `0x059F/05A0/05A1` abweichend. Stufenzahl auf `0x059F` prüfen |
| NHZ 1 / 2 aktiv, Anforderung, aktive Stufen | Display-Kästchen, HA-Anforderung roh 768 | `0x05BC` bisher ohne brauchbaren Nachweis; einzelne Relais `0xB3BE/B3BF` aus der lokalen Liste. Rohwert 768 allein belegt keine aktive Nacherwärmung |
| NHZ-Laufzeit Stufe 1 / 2 / 1+2 | 0 h / 0 h / 285 h laut WPM-Fotos | `0x0259/025A/0805`; HA-Detailwerte unbekannt. `0x01CB=269` als eigenen Zähler führen |
| NHZ-Wärmemenge WW / Heizung | WPM-Summen 0,117 / 2,265 MWh | `0x0922–0x0929` laut Repo. HA-Teilregister bisher unbekannt. Zielknoten und zusammengesetzte Zähler prüfen |
| VD Laufzeit Kühlen | 638 h am WPM | `0x07FF/0800/0801`; aktive Profilvariante offen |
| Abtauzeit / Reststillstand | 2 min / 00 min am WPM | `0x0807` und `0x01CC` bzw. `0x4F4E`. Quelle und Einheit über Anzeigewechsel belegen |
| Heizkreispumpe / Pufferladepumpe / WW-Ladepumpe | WPM-Kästchen; HA bislang unbekannt | `0x0053` roh `0100` für möglichen Heizkreispumpenstatus, außerdem `0x01D2` und `0x0A20`; getrennt anhand der Anzeigen prüfen |
| EVU-Sperre | WPM-Kästchen | `0x480 / 0x0074=0001`; Richtung anhand unabhängigen Sperrzustands prüfen |
| Abtauventil, Ölsumpfheizung, Lüfterstatus, Rohrbegleitheizung, HD-Wächter, Störung | WPM-Kästchen | Einzelbits offen. `0x500 / 0x0061` und WP-Statuswörter mit Zustandswechseln abgleichen. Lüfterleistung als eigener Messwert vorhanden |
| Unterkühlung Kondensator | 2,5 °C am WPM | `0x0AFF` laut Elster-Tabelle. `0x4F9F` ist ein verwandter Wert eines anderen Modells |
| Außentemperatur aus WP-Prozessdaten | Eigene WPM-Anzeige neben Außentemperatur Anlage | `0x500 / 0x000C` im Fremdscan, auf dieser Anlage getrennt prüfen |
| Kühlbetrieb aktiv / Raum Soll Kühlen | HA für beide unbekannt | Aktiver Kühlzustand im Statuswort offen; `0x0261` bzw. `0x0569` für Raum Soll Kühlen ohne gültigen Wert |
| Weitere Kältekreisdaten | Verdampfer-/Verflüssigertemperatur, Inverterspannung, Motorstrom und Lüfterdrehzahl | Kandidaten `0x07A9`, `0x0A37`, `0x06B1`, `0x06B4`, `0xC283`. Für die Verflüssigertemperatur nennt das WPL13/17/23-Profil `0x0A37`. Die eigenen Altlogs zeigen eine Abfrage an `0x514 / 0x0A37` ohne protokollierte Antwort. [WPL13/17/23-Profil](https://github.com/kr0ner/OneESP32ToRuleThemAll/blob/beee60d/components/wp_core/property.h#L281-L293) · [log1.log](log1.log#L507) · [log2.log](log2.log#L2249) |

## 3. Live-Antworten mit offener Bedeutung

| CAN-Sender / Register | Beobachtete Rohwörter | Repo-Abgleich und offene Frage |
|---|---|---|
| `0x180`, `0x480 / 0x0002` | `012E–0139` im Zeitfenster | `KESSELSOLLTEMP`; auf der Anlage noch eigenständig vom Puffer- und Heizkreis-Soll abgrenzen |
| `0x180 / 0x01D2` | `0211`, `0251` | `PUMPENSTATUS`; Verdichterbit `0001` belegt. Weitere Bits bleiben offen |
| `0x180 / 0x0176` | `0041`, `4041` | `BETRIEBS_STATUS`; Rolle von Bit `4000` und der übrigen Bits noch offen |
| `0x180 / 0x0A20` | `0001` | Sammelrelaisstatus bzw. profilabhängiger Betriebsstatus. Wert 1 bei Heizen und Warmwasser beobachtet |
| `0x480 / 0x0074` | `0001` | `EVU_SPERRE_AKTIV`; Polarität und Modellsemantik offen |
| `0x480 / 0x01CC` | `0000` | `STILLSTANDZEIT_0`; durch einen Nichtnullwert gegen die Reststillstandszeit prüfen |
| `0x500 / 0x0061` | `0200` | `ABTAUUNGAKTIV`; Bedeutung von `0200` offen |
| `0x500 / 0x07A8` | `0210`, im Altlog auch dezimal 784 an Empfänger `0x480` ohne protokollierten Sender | `VERDICHTER`, modellabhängige Metadaten. Einheit und Bedeutung offen |
| `0x500`, `0x514 / 0x0807` | `0069–008E` auf `0x500`; `0002` auf `0x514` | Repo nennt Dauer der letzten Abtauung in Sekunden. `0x514=2` ist ein Kandidat für die WPM-Anzeige 2 min. Unterschiedliche Codierung oder Signalbedeutung getrennt prüfen |
| `0x180`, `0x480 / 0x05A0` | `001E` | Repo-Haupttabelle sagt Stufenzahl; 30 passt zur fotografierten Verzögerung, nicht zur Stufenzahl 3 |
| `0x0053`, Sender separat nachzuweisen | `0100` im HA-Diagnosesensor | `HZK_PUMPE`; erste Zuordnung vorhanden, Wahrheitstabelle offen |
| `0x0004`, Sender separat nachzuweisen | 5,0 °C im HA-Diagnosesensor | `VORLAUFSOLLTEMP`; Zuordnung zum gerade abgebildeten Heizkreis offen |
| NHZ-Anforderung, Sender und Index offen | `0300` im HA-Diagnosesensor | Für die Bedeutung braucht es das zugehörige Telegramm und den am WPM beobachteten Zustand |

Weitere Antworten mit fehlendem oder mehrdeutigem Registertreffer stehen im [historischen Index](CAN-Antworten.md#historische-antworten). Die Altlogs enthalten Empfänger und Index, den Antwortsender jedoch häufig nur in zusätzlichen Zeilen. Das ist besonders bei älteren Konfigurationen mit FEK-Simulation relevant.

## 4. CAN-Kandidaten für die Pumpen und Relais

Das WPM3-Handbuch führt Warmwasserventil, Warmwasserladepumpe, Pufferladepumpe 1, Heizkreispumpe und Kühlbetrieb als eigene Diagnoseanzeigen. Im HM Trend hängt das motorische Heizungs-/Warmwasser-Umschaltventil M3 an der MFG-Elektronik (X68). Die Anlage kann einen Ventilbefehl, einen Pumpenausgang und einen Speicherzustand gleichzeitig auf verschiedenen Registern melden. Eine mechanische Ventilrückmeldung ist in den ausgewerteten Quellen nicht belegt. [WPM3-Diagnose](https://stcoreassetsprdweu.blob.core.windows.net/public/PROD/STE/40000/DM0000031125-fts.pdf) · [HM-Trend-Schaltplan und Kühlbetrieb](https://www.stiebel-eltron.com/static/ste/docportal/manual/DM0000035125-gnk.pdf)

| Gesuchtes Signal | Erste CAN-Kandidaten | Beleg und Stand |
|---|---|---|
| Heizkreispumpe 1 | `0x180 / 0x0053` (`HZK_PUMPE`); `0x180 / 0x019C` Maske `0x0001` | Eigener Altlog zeigt `0x180 / 0x0053 = 0000` als spontanes Telegramm. HA hat `0100` als Diagnosewert erfasst. Der Tecalor-Scan zeigt `0100` direkt von `0x180`. Die `019C`-Maske stammt aus der Elster-Referenz für andere Anlagen |
| Pufferladepumpe 1 | `0x180 / 0x0176` Bit 6 (Maske `0x0040`); separat `0x0064` (`SAMMLER_PUMPE`) | Bit 6 passt zum WPM-Foto mit Pumpe EIN. Am 28.11.2026 um 22:10:40 wechselte `0x0176` im Standby von `0041` auf `0000`, rund 55 Sekunden nach der Standby-Anzeige in HA. `0x0064` zeigte beim WPM-EIN-Abgleich bereits `0000`. Für Bit 6 fehlt noch ein zeitgleicher WPM-AUS-Abgleich. |
| Warmwasserladepumpe / WW-Betrieb | `0x180 / 0x0176` Maske `0x4000`; zusätzlich `0x180 / 0x005A` (`SPEICHER_STATUS`), `0x0055` (`SPL_PUMPE`), `0x005F` (`SPEICHERBEDARF`) | `0041 XOR 4041 = 4000`. `4041` lag bei aktiver WW-Bereitung in HA an. WPL13-Feldbericht nennt die Maske; Upstream-Kommentare widersprechen sich teilweise. Unser Altlog zeigt `0x180 / 0x005A = 0500`, ohne passenden Zustandswechsel |
| Warmwasser-Umschaltventil | `0x180 / 0x0A20` Maske `0x0010` laut Elster-Tabellenkommentar | Auf unserer Anlage war das Rohwort bei bestätigtem Heizen und bei WW `0001`. Diese Maske wurde daher bei uns bisher nicht bestätigt. MFG-Telegramme beim Wechsel Heizen → WW → Heizen mit erfassen |
| Kühlrelais / Kühlbetrieb | `0x180 / 0x0A20` Maske `0x0200` laut Elster-Tabelle; möglicher Zweitkandidat `0x019C` Maske `0x0020` | Das HM-Trend-Handbuch nennt den früheren Solarpumpenausgang als Kühlausgang. `0x019C:0020` ist laut Elster-Referenz das Solarpumpenbit, daher ist seine Nutzung für Kühlung eine Hypothese. `0x0287` (Kühlmodus) erschien im Altlog als `0x100 / 0000` und eignet sich als paralleler Vergleich |

Weitere modellabhängige Vergleichswege sind `0x0062` mit den dekodierten Masken `0x0008` für Pufferladepumpe, `0x0010` für WW-Ladepumpe, `0x0020` für HK1 und `0x0800` für Kühlkreispumpe. Der WPL13-Feldbericht bekam dieses Register selbst nicht zum Antworten. Die lokale Profilkopie verwendet auf dem Manager `0x480` die dekodierten Masken `0x0001` für HK1, `0x0004` für Pufferladepumpe und `0x0020` für Kühlbetrieb. Die zugehörige `BETRIEBS_STATUS`-Adresse ist profilabhängig. Keines dieser fremden Layouts auf `0x01D2` übertragen. [Elster-Registertabelle](https://github.com/bullitt186/ha-stiebel-control/blob/b582b7a/esphome/ha-stiebel-control/elster/ElsterTable.h) · [WPL13-Feldbericht](https://forum.fhem.de/index.php?topic=42248.90) · [Tecalor-CAN-Scan](https://github.com/homeIoTDev/ElsterHeatingBridge#readme) · [Lokale Profilkopie](https://github.com/kr0ner/OneESP32ToRuleThemAll/blob/beee60d/yaml/wpl_base.yaml)

Für den nächsten Nachweis WPM **Diagnose → Status Anlage** während eines normalen Warmwasserstarts und -endes mitlesen und die Telegramme mit Antwortsender und Rohwort zeitgleich erfassen. Im alten Mitschnitt kamen `0x0053` und `0x005A` mehrfach spontan vom WPM, teils rund eine Minute auseinander. Das spricht dafür, beim Statuswechsel sowohl zyklische Telegramme als auch gezielte Leseantworten zu berücksichtigen. [Anlagen-Altlog](log3.log)

### Auswertung der drei Altlogs

| Mitschnitt | Beobachtung | Einordnung |
|---|---|---|
| [log1.log, Zeile 3618](log1.log#L3618) | Rund um Änderungen im Flächenkühlungsmenü meldet `0x180 / 0x01D2` nach vorherigem `0000` erst `0018` und ab 07:24:28 `0019`. Kurz darauf meldet `0x500 / 0x07F2 = 0002` | `0008` und `0010` werden vor dem Verdichterbit gesetzt. Das macht sie zu Kandidaten für Zustände vor dem Verdichterstart. Die Zuordnung zu einem bestimmten Pumpen- oder Kühlrelais bleibt offen. `0x07F2` heißt in der Elster-Tabelle Betriebsart Wärmepumpe. Der Wert `0002` ist hier einmal beobachtet, seine Bedeutung noch offen |
| [log2.log, Zeile 1029](log2.log#L1029) | WW-Stromzähler bleibt bei 1,937 kWh, Heizstromzähler steigt von 3,350 auf 3,378 kWh. `0x180 / 0x01D2 = 0019` und `0x0A20 = 0001` wurden erfasst | Die Rohwörter sind als alleiniger Beleg für aktive WW-Bereitung ungeeignet |
| [log3.log, Zeile 537](log3.log#L537) | Der alte HA-Parser meldet „Warmwasser“, während der WW-Stromzähler über drei Abfragen bei 2,476 kWh bleibt und der Heizstromzähler von 1,817 auf 1,865 kWh steigt. Die Speichertemperatur schwankt zwischen 42,8 und 43,0 °C | Der alte Textstatus ist als Referenz für Ventil- und Pumpenbits ungeeignet. Die Zählerbewegung ist der stärkere Anhaltspunkt für die damalige Betriebsphase. Sie belegt für sich keine bestimmte Relaisstellung |
| [log1.log, Zeile 1722](log1.log#L1722) und [log2.log, Zeile 270](log2.log#L270) | `0x500 / 0x005A = 8100` spontan. Der WPM `0x180` sendet für denselben Index in den Altlogs `0500` | `SPEICHER_STATUS` je Antwortsender erfassen und dekodieren. Der dokumentierte Unterschied beweist keine Umschaltung eines Aktors |

Die drei Logs zeigen `0x180 / 0x0053` nur mit `0000`. Der spätere HA-Rohwert `0100` bleibt ein separater Befund. Die angehängten Logs enthalten kein belegtes `0x0176`- oder `0x019C`-Telegramm. Die `0x0176`-Belege stammen aus dem November-Recorder. Das Kühlmodus-Register `0x0287` erschien auf `0x100` mit `0000`, während `0x180` auf die Anfrage mit `8000` antwortete.

### Lesetest beim nächsten Warmwasserzyklus

1. Die [vorhandene ESP-Logaufzeichnung](diagnostics/README.md) starten. Vor dem Wechsel kurz prüfen, welche Kandidaten die laufende Firmware mit Sender und Rohwert ausgibt. Die ESPHome-Logs bilden nur die von der Firmware protokollierten Frames ab.
2. Zwei Minuten Grundzustand erfassen. Anschließend eine normale WW-Ladung vom Start bis zwei Minuten nach dem Ende mitloggen. WPM **Diagnose → Status Anlage** mit Uhrzeit fotografieren oder filmen. Start der Anforderung, erstes Umschalten von Ventil und Pumpen, Verdichterstart und Rückschalten getrennt markieren. WW-Temperatur und die beiden Tagesstromzähler ergänzen.
3. Zuerst `0x0176` gegen WW-Ladepumpe und Pufferladepumpe auswerten. Danach `0x0053` und `0x019C` für die Heizkreispumpe, `0x0A20` und `0x005A` plus MFG-Telegramme für den Ventilbefehl. Zusätzlich `0x07F2` als Betriebsartkandidat erfassen. Wenn die Firmware relevante Frames auslässt, den passiven Logger gezielt erweitern. Danach lassen sich fehlende Werte per Leseabfrage ergänzen.
4. Eine Zuordnung bei Ein- und Ausschalten sowie in einem zweiten Zyklus prüfen. Für das Kühlrelais denselben Vergleich separat bei regulärem Kühlbetrieb machen, einschließlich `0x0287` auf `0x100`.

### Herstellerreferenz für WPM3 und Betriebsart

Der WPM3-Modbus-Leitfaden beschreibt zwei verschiedene lesbare Statuswörter. In **2503** steht Bit 6 für **Pufferladepumpe 1**. Das passt zur in den Elster-Quellen beschriebenen CAN-Maske `0x0040` in `0x0176` und verstärkt diesen Kandidaten. Bit 14 ist in der WPM3-Modbus-Tabelle für 2503 nicht beschrieben. Die Zuordnung von CAN-`0x0176:0x4000` zur WW-Ladepumpe bleibt daher offen. **2501** führt HK1-Pumpe, Heizbetrieb, WW-Betrieb, Verdichter und aktiven Kühlbetrieb getrennt auf den Bits 0, 4, 5, 6 und 8. Mit einem vorhandenen ISG sind das Vergleichswerte zum CAN-Mitschnitt. Die Modbus-Adressen und Masken sind als Referenz für die Zustände dokumentiert. Eine Zuordnung zum CAN-Register oder zur mechanischen Stellung des WW-Ventils ergibt sich daraus nicht. [Stiebel-Eltron-Modbus-Leitfaden für WPM3, Seiten 7–8](https://stcoreassetsprdweu.blob.core.windows.net/public/PROD/STE/42000/DM0000040850-fts.pdf#page=8)

Im veröffentlichten Tecalor-Scan antwortet `0x500 / 0x07F2` mit `0000`. Der eigene Altlog enthält `0002` kurz nach dem Verdichterstart beim Versuch im Kühlmenü. Eine belastbare Wertetabelle für Heizen, Warmwasser und Kühlung liegt noch nicht vor. [Tecalor-CAN-Scan](https://github.com/homeIoTDev/ElsterHeatingBridge#readme) · [Eigener Mitschnitt](log1.log#L4209)

### Aufzeichnung in Home Assistant

Seit 28.11.2026 gibt es unter [Wärmepumpe → CAN-Diagnose](http://homeassistant.local:8123/waerme-pumpe/can-diagnose) eine 72-Stunden-Ansicht mit fünf Diagnoseentitäten. Die Helfer lesen die vorhandenen ESPHome-Rohwerte. Bei einem fehlenden oder ungültigen Rohwert erscheint der Helfer als nicht verfügbar.

| HA-Diagnoseentität | Quelle und Maske |
|---|---|
| `binary_sensor.can_kandidat_ww_ladepumpe_0176_bit_14` | WPM-Betriebsstatus `0x0176 / 0x4000` |
| `binary_sensor.can_kandidat_pufferladepumpe_0176_bit_6` | WPM-Betriebsstatus `0x0176 / 0x0040` |
| `binary_sensor.can_kandidat_heizkreispumpe_0053_bit_8` | Heizkreispumpen-Rohwert `0x0053 / 0x0100` |
| `binary_sensor.can_kandidat_ww_ventil_0a20_bit_4` | WPM-Relaisstatus `0x0A20 / 0x0010` |
| `binary_sensor.can_kandidat_kuhlrelais_0a20_bit_9` | WPM-Relaisstatus `0x0A20 / 0x0200` |

Die Anzeige vergleicht die fünf Kandidaten mit Verdichter, Heizbetrieb und Warmwasserbereitung. Der Recorder enthält für alle fünf den ersten gespeicherten Zustand. Zum Umwandeln einer Bitmaske in eine bestätigte Aktoranzeige bleibt der zeitgleiche Abgleich mit WPM **Diagnose → Status Anlage** erforderlich.

Das Diagnose-Update vom 28.11.2026 (`0x255519bb`) ergänzt zwölf Rohwertsensoren im selben Dashboard. Die ESPHome-Konfiguration erfasst spontane Telegramme und Leseantworten. Sie nutzt die längere, gestaffelte 5-Minuten-Abfrage für die Register auf `0x180`, `0x480` und `0x500`. `0x100 / 0x0287` wird passiv erfasst, da im Altlog nur die FES den Wert führte. `0x8000`, `0xFFFF` und `0xFE70` werden als ungültig behandelt.

| CAN-Absender | Erfasste Register |
|---|---|
| `0x180` | `0x005A`, `0x0055`, `0x0064`, `0x019C`, `0x4EB2`, `0x4F24`, `0x4EAF` |
| `0x480` | `0x4ECD`, `0x4EEF` |
| `0x500` | `0x005A`, `0x07F2` |
| `0x100` | `0x0287` |

Erste Live-Abfrage um 17:55 Uhr bei HA-Betriebsstatus **Heizen**. Der Recorder enthält jeweils den folgenden gültigen Rohwert.

| CAN-Absender / Register | Rohwort | Einordnung |
|---|---|---|
| `0x180 / 0x005A` | `0200` | Aktueller WPM-Speicherstatus. Altlogs zeigen auch `0500` |
| `0x500 / 0x005A` | `8100` | Speicherstatus des Heizmoduls, in den Altlogs ebenfalls beobachtet |
| `0x180 / 0x0064` | `0100` | Sammlerpumpe. Zuordnung zur Pufferladepumpe 1 noch anhand des Kästchens prüfen |
| `0x180 / 0x019C` | `0081` | Bit 0 und Bit 7 gesetzt. Der HK1-Pumpenkandidat aus Bit 0 und der `0x0053`-Kandidat müssen separat gegen das WPM-Display geprüft werden |
| `0x500 / 0x07F2` | `0003` | Erster Vergleichswert bei Heizen. Das frühere `0002` aus dem Kühlversuch bleibt separat |

Bei der ersten Abfrage gab es in HA noch keinen gültigen Wert für `0x180 / 0x0055`, `0x4EB2`, `0x4F24`, `0x4EAF`, `0x480 / 0x4ECD` und `0x4EEF`. Der passive Sensor für `0x100 / 0x0287` wartet auf ein FES-Telegramm.

Im HA-Recorder vom 28.11.2026 (17:54–18:13 Uhr, MEZ) wechselte `0x180 / 0x0064` um 18:00:23 von `0100` auf `0000`. Im selben Abfragezyklus fiel bei `0x180 / 0x019C` Bit 7 weg (`0081 → 0001`), während Bit 0 gesetzt blieb. HA meldete weiterhin Heizen bei laufendem Verdichter. Der WPM-Displayabgleich für Sammler- und Pufferladepumpe steht aus. Die fünf HA-Bitkandidaten behielten ihren gültigen Zustand, im Fenster wurde keine WW-Ladung erfasst und die sieben zuvor unbekannten Rohwertsensoren lieferten weiterhin keinen gültigen Wert.

Am selben Abend meldete der Betreiber, dass die Anzeige **Heizkreispumpe** am WPM auf EIN stand. Die genaue Minute der Beobachtung ist offen. Im abgeglichenen Recorder-Fenster von 18:37 bis 18:50 Uhr (MEZ) stand `0x180 / 0x019C` durchgehend auf `0001` (Bit 0 gesetzt). Der HA-Rohwert für `0x0053` stand auf `0000`, sein Bit-8-Kandidat auf AUS und der bestehende HA-Sensor für die Heizkreispumpe auf unbekannt. Bei `0x180 / 0x019C` passt Bit 0 damit zur beobachteten EIN-Anzeige. Für die Bestätigung fehlt ein zeitlich erfasster AUS-Zustand am WPM mit Rückwechsel des Bits.

### Beobachteter Warmwasserstart am 28.11.2026

ESPHome wertet seit dem OTA-Update vom 28.11.2026 (Build 22:19:26 Uhr, MEZ) `0x180 / 0x01D2` Bit 6 bei laufendem Verdichter für „Warmwasserbereitung Aktiv“ und „Aktueller Betriebsstatus“ aus. Bei ungesetztem Bit können weiterhin die getrennten Energiezähler die Betriebsart belegen. Der Replay-Test prüft den Wechsel `0011 → 0051 → 0011` mit laufendem Verdichter. Der erste Live-Abgleich nach dem Update zeigte Standby. Ein Warmwasserstart mit diesem Firmwarestand steht noch aus.

Nach der Warmwasserentnahme erreichte der Speicher um 19:01:56 Uhr (MEZ) bei 44,0 °C Soll erstmals 39,0 °C. Um 19:01:57 wechselte `0x180 / 0x01D2` von `0011` auf `0051` (nur Bit 6, Maske `0040`, wurde gesetzt). Der WW-Stromzähler stieg ab 19:02:15, das WPM-Foto zeigt das Warmwassersymbol, und HA meldete ab 19:03:17 Warmwasserbetrieb. Der Vormittagszyklus liefert denselben Bitwechsel mit anderem Grundwort (`0211 → 0251` um 11:09:21 und zurück um 12:32:35). Damit ist Bit 6 der stärkste Kandidat für den Beginn der WW-Bereitung. Für die Zuordnung zur WW-Ladepumpe oder zum Ventil fehlt der Abgleich mit den einzelnen WPM-Diagnoseanzeigen.

Beim Abendstart blieb `0x180 / 0x0176` zunächst auf `0041` und `0x180 / 0x0A20` auf `0001` (HA-Recorder bis 19:03:46). Die bisherigen Kandidaten `0176:4000` und `0A20:0010` blieben in diesem Fenster AUS. Der WW-Ladepumpensensor blieb unbekannt. Die Beobachtung beschreibt die in HA veröffentlichten Werte bis zum genannten Zeitpunkt.

Das anschließende Foto von **Diagnose → Status Anlage** während der WW-Ladung zeigt Heizkreispumpe, Pufferladepumpe 1 und Warmwasserladepumpe gleichzeitig auf EIN sowie EVU-Sperre auf AUS. Die Aufnahmeminute ist auf dem Display nicht sichtbar. Der erweiterte HA-Recorder bis 19:05:30 Uhr zeigt folgende Vergleichswerte:

| WPM-Anzeige | Beobachtung im HA-Recorder |
|---|---|
| Warmwasserladepumpe EIN | `0x0176` wechselte um 19:03:48 Uhr von `0041` auf `4041` (Bit 14 EIN). `0x01D2` Bit 6 war bereits seit 19:01:57 Uhr gesetzt. Beide passen zum EIN-Befund, mit unterschiedlichen beobachteten Wechselzeiten. |
| Heizkreispumpe EIN | `0x180 / 0x019C` blieb auf `0001`. Der HA-Rohwert für `0x0053` wechselte um 19:03:49 Uhr von `0000` auf `0100`. Beide Kandidaten passen zum Foto; im früheren EIN-Abgleich beim Heizen passte nur `0x019C` Bit 0. |
| Pufferladepumpe 1 EIN | `0x0176` Bit 6 blieb gesetzt. Der veröffentlichte Wert für `0x180 / 0x0064` blieb `0000`. Für die Bestätigung von `0x0176` Bit 6 fehlt der Abgleich mit einer AUS-Anzeige. |

`0x0A20` blieb bis 19:05:30 Uhr auf `0001`, das Ventil-Kandidatenbit 4 blieb AUS. Das Foto zeigt keine eigene Ventilanzeige.

### WPM-Status der Wärmepumpe während derselben Warmwasserladung

Drei weitere Fotos zeigen **Verdichter und Lüfter EIN**, **Reststillstand 00 min** sowie **NHZ 1, NHZ 2, Abtauventil, Ölsumpf, Rohrbegleitheizung, HD-Wächter, Störung und Kühlmodus AUS**. Die genaue Aufnahmezeit steht auf den Fotos nicht. Im HA-Recorder von 19:03:30 bis 19:07:18 Uhr (MEZ) blieb der Verdichter EIN, passend zu `0x180 / 0x01D2 = 0051` mit gesetztem Bit 0. Die über `0x0833` erfasste relative Lüfterleistung ging um 19:04:57 Uhr von 72 auf 54 % und passt zum Lüfter-EIN-Befund. Das separate Statusbit des Lüfter-Kästchens bleibt offen.

Der HA-Sensor „NHZ Anforderung Rohwert“ blieb im selben Fenster auf `0300` (768), während beide NHZ-Kästchen am WPM leer waren. `0300` eignet sich damit nicht als alleiniger Beleg für eine aktive NHZ-Stufe. Für Reststillstand und die übrigen AUS-Anzeigen liefert die Fotoserie einen Vergleichszustand. Zur Zuordnung der einzelnen CAN-Signale fehlen Gegenproben mit einem Zustandswechsel.

| WPM-Kästchen | CAN-Spur und Stand |
|---|---|
| Abtauventil | `0x500 / 0x0061` heißt in der Elster-Tabelle `ABTAUUNGAKTIV`. Eigener Mitschnitt `0200`, Tecalor-Scan `0000`. Ein zeitgleicher Wechsel mit dem Ventil-Kästchen steht aus. [Tecalor-Scan](https://github.com/homeIoTDev/ElsterHeatingBridge#readme) |
| Ölsumpf | Das WPL13-Profil von OneESP32ToRuleThemAll liest beim Heizmodul `0x02E2` und dekodiert Bit 1 (`0002`) als Ölsumpfheizung. `0x0A39` liefert die Ölsumpftemperatur. [WPL13-Decoder](https://github.com/kr0ner/OneESP32ToRuleThemAll/blob/beee60d/yaml/wpl13.yaml#L14-L24) |
| Rohrbegleitheizung | Kein eindeutig benanntes CAN-Register oder Bit für das Kästchen gefunden. |
| HD-Wächter | `0x07A6` liefert den Hochdruck-Messwert. Das CAN-Signal für den Schalteingang des Hochdruckwächters bleibt offen. |
| Störung | Der WPL13-Decoder verwendet in `0x02E2` Bit 4 (`0010`). Der Tecalor-Bridge-Autor dokumentiert außerdem ein `FEHLERMELDUNG`-Telegramm (`0x0001`) an ComfortSoft. `0x0B9B` ist eine Fehlernummer im Fehlerspeicher. [WPL13-Decoder](https://github.com/kr0ner/OneESP32ToRuleThemAll/blob/beee60d/yaml/wpl13.yaml#L14-L24) · [Tecalor-Bridge](https://github.com/homeIoTDev/ElsterHeatingBridge#vorschl%C3%A4ge-und-offene-aufgaben) |

Das WPL13-Profil dekodiert auch Bit 0 als Verdichter und Bit 2 als Sicherheitskette. Bit 2 ist dort keinem einzelnen HD-Wächter zugeordnet. Das Register `0x02E2` heißt in der anderen Elster-Tabelle `WE_KONFIGURATION`. In beiden eigenen Altlogs geht die Menüabfrage an `0x514`. Kurz danach steht eine Antwort an `0x100` mit `8000`, ohne im Antwortlog eindeutig belegten Absender. Die WPL13-Bitbelegung ist damit ein Vergleichskandidat für die WPL16S Trend. [Registerdefinition im WPL-Profil](https://github.com/kr0ner/OneESP32ToRuleThemAll/blob/beee60d/components/wp_core/property.h#L350-L360) · [log1.log](log1.log#L519) · [log2.log](log2.log#L2261)

Die Leseabfrage für `0x02E2` an `0x500` und `0x514` alle 30 Sekunden ist seit dem OTA-Update vom 28.11.2026 (Build 22:07 Uhr, MEZ) auf dem ESP installiert. Im ersten geprüften Abfragezyklus antworteten beide Knoten an `0x680` mit `8000`. Die beiden HA-Diagnosesensoren `sensor.heatingpump_can_diagnose_500_02e2` und `sensor.heatingpump_can_diagnose_514_02e2` zeigten dazu 32768 dezimal, während `0x180 / 0x01D2` bei der HA-Abfrage auf `0000` stand. `8000` ist kein auswertbares Statuswort. Ein Vergleich von Bit 0 setzt eine gültige Antwort während eines normalen Verdichterstarts oder -stopps voraus.

Der HA-Recorder erfasste nach dem OTA-Neustart um 22:09:05 Uhr auf beiden Diagnoseentitäten `8000`, während der Verdichterstatus EIN und `0x01D2 = 0001` waren. Um 22:09:45 Uhr schaltete der Verdichter laut HA aus (`0x01D2 = 0000`). Bis 22:10:41 Uhr erschien auf keinem der beiden Diagnosekanäle ein gültiger Wert. Ein neuer Start nach dem OTA-Neustart war bis dahin nicht aufgezeichnet.

### Weitere Wechsel im HA-Recorder am 28.11.2026

Die beiden Pumpenzuordnungen mit Stand **V** sind seit demselben OTA-Update in den vorhandenen HA-Binärsensoren aktiv. Nur gültige Telegramme von `0x180` aktualisieren die Pumpen. Nach 90 Sekunden ohne gültigen Wert wird der jeweilige Status unbekannt. Um 22:21:25 Uhr meldeten beide Pumpen AUS bei `0x0176 = 0000` und `0x019C = 0000`, passend zum HA-Status Standby. Das [Wärmepumpen-Dashboard](http://homeassistant.local:8123/waerme-pumpe/uebersicht) kennzeichnet die drei Zuordnungen als vorläufig. In der [CAN-Diagnose](http://homeassistant.local:8123/waerme-pumpe/can-diagnose) bleiben die bisherigen Kandidaten sichtbar. Die beiden `0x02E2`-Rohwerte sind dort ebenfalls eingebunden.

Das zweite OTA-Update (Build 22:51:47 Uhr) übernahm zusätzlich `0x0176` Bit 6 für den vorhandenen HA-Binärsensor der Pufferladepumpe. Die Übersicht zeigt ihn als vorläufig und die CAN-Diagnose enthält seinen Verlauf. Um 22:52:22 Uhr meldeten der neue Pumpenstatus und der bisherige Bitkandidat bei `0x0176 = 0000` beide AUS. HA meldete Standby.

| CAN-Register | Aufgezeichneter Verlauf (MEZ) | Einordnung |
|---|---|---|
| `0x180 / 0x01D2` und `0x180 / 0x0176` | Nach der Unterbrechung der WW-Bereitung wechselte `01D2` um 20:22:46 Uhr erneut auf `0051`, `0176` um 20:23:49 Uhr auf `4041`. Beim Ende wechselten die Werte um 21:04:49 bzw. 21:08:48 Uhr zurück auf `0011` bzw. `0041`. | Wiederholter Wechsel der WW-Kandidaten. Zeitangaben beziehen sich auf den Empfang bzw. die Veröffentlichung in HA. |
| `0x0053` und `0x180 / 0x019C` | `0053` ging um 20:23:49 Uhr auf `0100` und um 21:08:49 Uhr zurück auf `0000`, jeweils praktisch zeitgleich mit `0176` Bit 14. `019C` Bit 0 blieb dabei gesetzt und ging erst um 22:00:19 Uhr aus. | `019C` Bit 0 bleibt der stärkere Kandidat für die Heizkreispumpe. Ein WPM-Foto mit Heizkreispumpe AUS zu diesem späteren Wechsel fehlt. |
| `0x500 / 0x07F2` | `0003 → 0001` um 20:14:28 Uhr, `0001 → 0003` um 20:22:45 Uhr. Um 22:09:33 Uhr nach dem Neustart `0000`, anschließend Verdichter AUS um 22:09:45 Uhr. | `0001` fällt in eine Unterbrechung der WW-Ladung. Von 20:15:16 bis 20:23:16 Uhr gab es keinen neuen WW-Stromzählerwert. Ventilstellung und genaue Bedeutung des Modus bleiben offen. |

Bis 22:11:44 Uhr gab es weiterhin keinen gültigen HA-Rohwert für `0x180 / 0055, 4EB2, 4F24, 4EAF`, `0x480 / 4ECD, 4EEF` und `0x100 / 0287`. Für `0x500 / 0x0061` ist kein eigener HA-Diagnosesensor für diesen Zeitraum vorhanden.

### Zusätzliche Kandidaten aus OneESP32ToRuleThemAll

Die lokale Kopie `beee60d` enthält für WPL13/17/23 einen eigenen Decoder für **Manager `0x480 / 0x4ECD`**. Die Zuordnung im Profil lautet Bit 0 für Heizkreispumpe 1, Bit 2 für Pufferladepumpe 1 und Bit 5 für Kühlbetrieb. Für die WPL 16S Trend ist dies ein zusätzlicher Lesekandidat zu `0x0176`, `0x0053` und `0x0A20`. [Statusdecoder](https://github.com/kr0ner/OneESP32ToRuleThemAll/blob/beee60d/yaml/wpl_base.yaml#L25-L53) · [Registerdefinition](https://github.com/kr0ner/OneESP32ToRuleThemAll/blob/beee60d/components/wp_core/property.h#L297-L307)

Das WPL17-Profil fragt beim **Kessel `0x180`** zusätzlich `0x4EB2` als WW-Anforderung, `0x4F24` als Warmwasserbetrieb und `0x4EAF` als Pufferbetrieb ab. Damit lassen sich Anforderung, Betriebszustand und Puffereinstellung separat gegen das WPM-Menü prüfen. Für das mechanische WW-Ventil liefert dieses Profil keine bestätigte Rückmeldung. Das abweichende TTF07-Profil ordnet `0x0A20` Bit 4 der **Warmwasserbereitung** zu. Das unterstützt bei unserem Kandidaten auch die Interpretation als logischen Status. Für `0x4ECD`, `0x4EB2`, `0x4F24` und `0x4EAF` steht der Lesetest an der eigenen Anlage aus. [WPL17-Abfragen](https://github.com/kr0ner/OneESP32ToRuleThemAll/blob/beee60d/yaml/wpl17.yaml#L103-L120) · [TTF07-Bitdecoder](https://github.com/kr0ner/OneESP32ToRuleThemAll/blob/beee60d/yaml/ttf07.yaml#L13-L27)

## 5. Gezielte Relaistests am 29.11.2026

Historischer Teststand. Für die endgültige Pumpenzuordnung gilt Abschnitt 6.

Die neuen Zuordnungen gelten für diese Anlage als **voraussichtlich korrekt (V)**. Der Mitschnitt zeigt die vom WPM gesendeten Signale und die beobachteten Antworten. Für die physische Funktion im Normalbetrieb stehen der Abgleich mit WPM-Anzeige, Volumenstrom oder Leistungsaufnahme noch aus.

| Anzeige | CAN-Sender → Empfänger, Register | Befund und offene Prüfung |
|---|---|---|
| Elektrische Zusatzheizung, NHZ-Stufen 0–3 | `0x480 → 0x700 / 0xFE1E`, Typ 0. Rückmeldung `0x700 → 0x480`, Typ 2 | Um 16:22:45, 16:22:54 und 16:23:02 Uhr meldete der Empfänger bei NHZ 1, 2 und 3 nacheinander `0001`, `0003` und `0007`. Beim Ausstieg um 16:23:11 Uhr folgte `0000`. Stufe und Ein/Aus beschreiben die Ansteuerung. Elektrische Leistung im Normalbetrieb separat abgleichen. |
| Rohrbegleitheizung | `0x480 → 0x500 / 0x0962`, Typ 0, Bit 3 (`0008`) | Beim eigenen Relaistest um 16:28:48 Uhr `0008`, beim Ausschalten um 16:29:06 Uhr `0000`. In der lokalen Elster-Liste heißt das Register `SAMMEL_RELAISSTATUS_ANZ`. |
| Pufferladepumpe | `0x480 → 0x100 / 0x4E7E`, Typ 0, Bit 0 (`0001`) | Im Einzeltest ab 16:26:30 Uhr gesetzt, beim Ausstieg um 16:26:55 Uhr gelöscht. Im kombinierten Test auch während NHZ 1 gesetzt. Die bestehende Anzeige verwendet weiterhin `0x180 / 0x0176`, Bit 6. Im Einzeltest wurde dieses Register nur vor und nach der Pumpenauswahl gelesen. |
| Warmwasserladepumpe | `0x480 → 0x100 / 0x4E5E`, Typ 0, Bit 8 (`0100`) | Beim Anwählen um 16:22:19 Uhr setzte der WPM unmittelbar Bit 8. Das bestehende Signal `0x180 / 0x0176`, Bit 14, war um 16:22:25 Uhr ebenfalls gesetzt. |
| Heizkreispumpe der Fußbodenheizung | `0x480 → 0x100 / 0x4E5E`, Typ 0, Bit 0 (`0001`) | Beim Anwählen um 16:22:27 Uhr setzte der WPM unmittelbar Bit 0. Die bisherige Anzeige nutzt `0x180 / 0x019C`, Bit 0. |
| WPM-Zirkulationsausgang | `0x480 → 0x100 / 0x4E5E`, Typ 0, Bit 11 (`0800`) | Beim Wechsel von Pufferladepumpe auf Zirkulationspumpe um 16:33:16 Uhr gesetzt. Beim Testende um 16:34:25 Uhr blieb Bit 11 gesetzt. Dieser Wert ist ein Hinweis auf den WPM-Ausgang. Der tatsächliche Lauf der Pumpe mit eigener Zeitschaltuhr bleibt offen. |

Die drei Bits aus `0x4E5E` werden zusätzlich über die vorhandene periodische WPM-Leseantwort (`0x480 → 0x680`, Typ 2) aktualisiert. Home Assistant bekommt die neuen Signale als vorläufige Diagnoseentitäten. Ohne neue Telegramme werden NHZ und die `0x4E5E`-Signale nach 45 Sekunden unbekannt. Die ereignisbasierten Werte für Pufferladepumpe und Rohrbegleitheizung verfallen nach zehn Minuten. Die bisherigen Pumpensensoren bleiben der Bezug für den Vergleich im Schema.

Die relative Lüfterleistung (`0x500 / 0x0833`) ist bereits in der Integration vorhanden. Das separate Lüfterstatusbit sowie die Anzeigen Abtauventil, Ölsumpfheizung, HD-Wächter und Störung wurden in diesen Tests nicht zugeordnet.

Rohmitschnitte vom 29.11.2026 im Codex-Arbeitsordner: `heatingpump-can-relaistest-20261129-1621.log`, `heatingpump-can-pufferladepumpe-20261129.log`, `heatingpump-can-waermepumpe-menue-20261129.log` und `heatingpump-can-zirkulation-20261129.log`.

## 6. Dauerhafte Pumpenanzeigen ab 13.12.2026

Abfrage vom 29.11.2026 10:51 bis 13.12.2026 10:51 MEZ. 335 abgeschlossene Statistikstunden. Home Assistant liefert die detaillierten Pumpensignale ab 03.12. gegen 05:28 MEZ. Je Paar rund 245,4 gemeinsame gültige Stunden. Anteil der Zeit mit gleichem Zustand, ohne Zeitversatzkorrektur. Unbekannt, nicht verfügbar und fehlende Zeiträume zählen weder als Aus noch als Schaltwechsel. Direkte Wechsel sind aufeinanderfolgende Ein/Aus- oder Aus/Ein-Meldungen. Die Reihenfolge und Richtung der Wechsel stimmt paarweise überein.

| WPM-Signal | Vergleich | Ein / Aus | Zeitgleich | Größter Versatz |
|---|---|---:|---:|---:|
| Heizkreis 0x4E5E Bit 0 | bisheriger HK-Sensor (0x019C Bit 0) | 10 / 10 | 99,98 % | 20,3 s |
| WW-Ladung 0x4E5E Bit 8 | bisheriger WW-Sensor (0x0176 Bit 14) | 22 / 23 | 99,94 % | 30,0 s |
| Pufferladung 0x4E7E Bit 0 | bisheriger Puffersensor (0x0176 Bit 6) | 17 / 17 | 99,94 % | 38,7 s |

Versatz auf Zehntelsekunden aufgerundet. Die drei Signale als WPM-Ansteuerung dauerhaft nutzbar. Keine direkte Drehzahl- oder Strommessung der einzelnen Pumpen. Bei Pufferladung lag der gemessene Volumenstrom in 109 durchgehend eingeschalteten vollen Stunden stets über null, in 73 ausgeschalteten vollen Stunden stets bei null. Der Verdichter stimmt zeitlich zu 99,99 % überein. Das begrenzt die Trennschärfe im Normalbetrieb. Der separate Pumpen-Relaistest vom 29.11. stützt die Zuordnung. Pufferladung auch bei Warmwasser ist kein Beleg für parallele Raumheizung.

Zusätzliche Kandidaten aus 0x01D2 im selben Datensatz mit mehr als 99,99 % zeitlicher Übereinstimmung bei Heizkreis (Bit 4), WW (Bit 6), Zirkulationsausgang (Bit 9) und Puffer/verdichternahem Signal (Bit 0). Explorativ, keine unabhängigen Bestätigungen. Zirkulation 0x4E5E Bit 11 meldet den WPM-Ausgang, 34 direkte Wechsel. Die tatsächliche Pumpe hat eine eigene Uhr.

NHZ 0xFE1E blieb bei gültigen Meldungen auf 0, rund 65 Minuten unbekannt. Die beiden Anzeigen Stufe und Ansteuerung stammen aus derselben Quelle. 335 Stundenwerte des CAN-Zählers bei 269 h, kein Nachweis einer aktiven Stufe. Die einzige Stunde mit mehr als 8 kW Hauslast war die Teststunde am 29.11. um 16 Uhr. Der Hauszähler umfasst andere Verbraucher. Rohrbegleitheizung 0x0962 Bit 3 ohne gültige Ein/Aus-Werte. Beide Zuordnungen vorläufig lassen. 

### Umsetzung in Home Assistant

Die drei WPM-Signale sind die dauerhaften Hauptanzeigen für Pumpen, Schaltverläufe und Animationen. Das CAN-Labor zeigt jedes Paar als aktuellen Wert und im 72-Stunden-Verlauf. Die bisherigen Werte bleiben zur Diagnose erhalten. Geändert wurden `wp-panorama`, `waermepumpe-anlagenschema`, `waermepumpe-plus` und `waerme-pumpe` (CAN-Labor unter `can-diagnose`). Beide Flussschema-Module und der Panorama-Kopf verwenden dieselben WPM-Quellen.

| Pumpe | Hauptsignal unter `binary_sensor.heatingpump_` | Vergleich unter demselben Präfix |
|---|---|---|
| Heizkreis FBH | `heizkreispumpe_wpm_relaissignal_vorlaufig` | `heizkreispumpe_aktiv` |
| WW-Ladung | `warmwasserladepumpe_wpm_relaissignal_vorlaufig` | `warmwasserladepumpe_aktiv` |
| Pufferladung | `pufferladepumpe_wpm_relaissignal_vorlaufig` | `pufferladepumpe_aktiv` |

Das Suffix `_vorlaufig` bleibt aus Gründen der Historie und Kompatibilität in den IDs erhalten. Die Anzeigenamen in HA tragen jetzt den Zusatz WPM. Keine Änderung der ESP-Firmware oder der Anlagensteuerung. Die Zuordnung gilt für die Ansteuerung. Eine aktive Leitung in der Grafik belegt keinen gemessenen Teilstrom.

### Temperaturgrenzen und offene Prüfungen

Am 13.12.2026 meldete HA für `sensor.heatingpump_bivalenzpunkt_heizung` −4 °C und für `sensor.heatingpump_bivalenzpunkt_warmwasser` −5 °C. Unterhalb des jeweiligen Bivalenzpunktes kann die elektrische Zusatzheizung bedarfsabhängig unterstützen. Das Unterschreiten alleine belegt keinen Betrieb. Siehe [WPM 3, Abschnitt 5.4](https://www.stiebel-eltron.de/static/ste/docportal/manual/DM0000031125-fjw.pdf#page=20). Die niedrigste Außentemperatur in den 335 Statistikstunden betrug +0,6 °C.

Für die Rohrbegleitheizung ist keine dieser Schwellen bestätigt. Unbekannt bleibt unbekannt. Bei Frost Register 0x0962 Bit 3 gegen den WPM-Status abgleichen. Für NHZ die erste Anforderung einer Stufe im Normalbetrieb mit Leistung und Laufzeitzähler vergleichen. Die Pumpenfreigabe der Warmwasserzirkulation ist wegen der externen Zeitschaltuhr kein Laufnachweis.

## Quellen für die Fortschreibung

- [ESPHome-Konfigurationsstand vor dem November-Abgleich](Config-28-11-2026%20vor%20update%20mit%20buli186%20repodaten), [ältere Anlagen-Dokumentation](CAN-Grundlagen.md) und [beobachtete Statuswechsel](Statusauswertung-FEK2.md).
- [Lokale Elster-Tabelle](info/ElsterTable.h) und [lokale Property-Liste](info/property.h).
- [Upstream-Elster-Tabelle auf b582b7a](https://github.com/bullitt186/ha-stiebel-control/blob/b582b7a/esphome/ha-stiebel-control/elster/ElsterTable.h), [WPL17-Profil](https://github.com/bullitt186/ha-stiebel-control/blob/b582b7a/esphome/ha-stiebel-control/signal_requests_wpl17.h), [Zeitprogramme im WPL13E-Profil](https://github.com/bullitt186/ha-stiebel-control/blob/b582b7a/esphome/ha-stiebel-control/signal_requests_wpl13e.h) und [WPC7-Profil](https://github.com/bullitt186/ha-stiebel-control/blob/b582b7a/esphome/ha-stiebel-control/signal_requests_wpc7.h).
- [Veröffentlichter Tecalor-CAN-Scan](https://github.com/homeIoTDev/ElsterHeatingBridge#readme) für alternative Antwortknoten und [WPM-3-Referenz für Heizkreis und Puffer](https://github.com/Andy2003/heat-pump-api/blob/master/bindings/elster/ElsterBinding.py#L813-L848).
- Anlagenfotos im Chat vom 28.11.2026. FEK-Menü, WPM Info, Diagnose, Prozessdaten, Grundeinstellungen und Energiezähler.

## HM Trend · Umschaltventil M3 und Abtaudiagnose (22.12.2026)

**Vorläufig, nur CAN-Labor.** Der [Schaltplan HM Trend, S. 56–57](https://www.stiebel-eltron.com/static/ste/docportal/manual/DM0000035125-gnk.pdf#page=56) zeigt M3 an X68. Die Registerzuordnung ist eine Arbeitshypothese aus den eigenen Aufnahmen. Das Ventil schaltet zwischen Heizweg und Warmwasser um. Ein Heizkreismischer und das Abtauventil wären davon getrennte Bauteile.

ESPHome wertet die ohnehin gesendeten Standard-Datenframes passiv aus. Die Aufzeichnung „CAN-Rohmitschnitt“ kann ausgeschaltet bleiben. Keine neuen Sendeaufträge, keine Änderung der Pumpensteuerung oder der Betriebsart. Nur 7 Byte mit passender Quelle und passendem Präfix zählen. Die letzten beiden Bytes ergeben den Rohwert (High-Byte zuerst). Werte außerhalb 0–100 werden ungültig. Keine Prozentangabe und kein Nachweis einer mechanischen Endlage.

| Diagnose | CAN-Quelle → Ziel | Daten hex | Gültigkeit |
|---|---|---|---|
| Sollstellung | 480 → 700 | E0 00 FA FE 1D xx xx | 90 s |
| Rückmeldung | 700 → 480 | 92 00 FA FE 1D xx xx | 45 s |
| Betriebsrichtung | aus beiden Werten alle 2 s | Soll 0 und Rückmeldung 0–5 → Heizweg, Soll 100 und Rückmeldung 95–100 → Warmwasser | Sonstige Rückmeldung bei gültigem Endwert → Abweichung. Ohne gültiges Wertepaar oder bei anderem Soll → Unbekannt. |

Die Toleranzen sind vorläufig. „Heizweg“ beschreibt die vermutete Ventilrichtung auch bei Stillstand. „Abweichung“ kann beim Wechsel normal sein. Bei seltenen Solltelegrammen wird die Anzeige bewusst unbekannt. Die beiden Zeitgrenzen sind unabhängig.

**Belege vom 29.11.2026** aus heatingpump-can-rohmitschnitt-probelauf.log (Zeilen 3–16) und heatingpump-can-relaistest-20261129-1621.log (Zeilen 216–564). Um 11:18:21 lag bei gesetztem WW-Bit 100/97 an. Im Relaistest um 16:22:13 lag 0/2 an, um 16:22:20 mit WW 100/100, um 16:22:28 nach WW-Aus 0/100 und um 16:23:08 erstmals wieder eine Antwort von 2. Die unmittelbare Reaktion beim Einschalten lässt auch eine interne Stellgröße zu. Für eine Bestätigung mehrere automatische Speicherladungen mit 0x4E5E Bit 8 und Temperaturen vergleichen. Eine mechanische Rückmeldung erfordert unabhängige Kontrolle am Ventil.

### Abtaubetrieb bleibt offen

HA-Verlauf von sensor.heatingpump_can_display_rohdaten_500 vom 13. bis 22.12.2026, rund neun Tage. Von 15.670 Einträgen mit beiden Feldern hatten 9.968 den Wert 0061:0200 bei 0833 > 0 und 5.567 den Wert 0061:0000 bei 0833 = 0. 135 Einträge wichen ab. Das sind Zustandsaufzeichnungen aus einem Sammelsensor, keine zeitgewichteten oder unabhängigen Messungen. Am 22.12. wechselte 0061 um 15:18:39 auf 0000 und um 15:58:39 auf 0200. Der Verdichter war von 15:18:38 bis 15:57:38 aus. Daher weder 0000 noch 0200 als Abtauflag verwenden. Die Tabellenbezeichnung ABTAUUNGAKTIV allein reicht nicht. 0807 bleibt ein separater Zeitkandidat. Für die Klärung bei einer am WPM bestätigten Abtauung 0061, 0807, Lüfter, Verdichter sowie Vor- und Rücklauf zeitgleich vergleichen.

### Inbetriebnahme am 22.12.2026

Heatingpump (esphome-web-169898.yaml), ESPHome 2026.12.2, Konfiguration validiert und OTA erfolgreich. Die aus der Konfiguration extrahierte Auswertung bestand 20 lokale Prüfungen einschließlich fünf CAN-Aufnahmen. Erster HA-Befund nach dem Neustart war 0 / 2 → Heizweg. Ein automatischer Wechsel zu Warmwasser und zurück ist mit dem neuen Stand noch zu prüfen.

- `sensor.heatingpump_umschaltventil_sollstellung_vorlaufig`
- `sensor.heatingpump_umschaltventil_ruckmeldung_vorlaufig`
- `sensor.heatingpump_umschaltventil_betriebsrichtung_vorlaufig`

Alle drei Werte stehen mit 24-Stunden-Vergleich zur WPM-Warmwasserladepumpe im CAN-Labor von [Panorama](http://homeassistant.local:8123/wp-panorama/can-labor), [Anlagenschema](http://homeassistant.local:8123/waermepumpe-anlagenschema/can-labor) und [Wärmepumpe Plus](http://homeassistant.local:8123/waermepumpe-plus/can-labor). Die gespeicherten Dashboard-Konfigurationen wurden nach dem Einfügen vollständig gegen den Sollstand verglichen.

## CAN-Labor · Abtauen, Reststillstand und Zähler vom 22.12.2026

**Vorläufig.** Heatingpump, ESPHome 2026.12.2, OTA erfolgreich am 22.12.2026 gegen 22:16 MEZ. Alle neuen CAN-Abfragen lesen ausschließlich. Keine Änderung der Pumpensteuerung. Die 37 neuen Entitäten stehen in [Panorama](http://homeassistant.local:8123/wp-panorama/can-labor), [Anlagenschema](http://homeassistant.local:8123/waermepumpe-anlagenschema/can-labor) und [Wärmepumpe Plus](http://homeassistant.local:8123/waermepumpe-plus/can-labor). Abtauen und Reststillstand stehen außerdem auf den Übersichten sowie mit 24-Stunden-Verlauf in Betriebsdaten bzw. Verlauf. Beide Flussschemata zeigen die Restzeit und eine pulsierende Schneeflocke bei Abtauung. Die Pumpenanzeigen bleiben unverändert. 0053 ist als mögliche WW-Anforderung beschriftet. Der WPM-Relaistest vom 29.11. zeigte den Wechsel rund 0,3 s vor FE1D und WW-Ladepumpe. Eine Endlage lässt sich daraus nicht ableiten.

### Abtaubetrieb und Sperrzeit

- 500 / 07F2 wird alle 15 s abgefragt. 1 bedeutet vermutlich Abtauen, 0, 2 und 3 gelten als nicht abtauend. 2 als Kühlbetrieb bleibt offen. Ungültige Werte oder über 50 s ohne Meldung führen zu unbekannt. 0061 bleibt als Abtaunachweis ungeeignet.
- Im Neun-Tage-Vergleich gab es am 22.12. drei Phasen 3 → 1 → 3 um 09:51:34, 12:53:05 und 19:30:52 (427, 334 und 299 s). Der Verdichter lief weiter, der Vorlauf sank unter den Anlagenrücklauf, der Volumenstrom erreichte jeweils 31,09 l/min. Keine weiteren Phasen mit mindestens 30 l/min und Vorlauf mehr als 1 K unter Rücklauf. 07A8 zeigte zweimal 0110. Bestätigung am Regler steht aus.
- Tagesstarts zählen beobachtete Übergänge in die Abtauung. Tagesdauer in Sekunden bis zur letzten gültigen Meldung, letzte Dauer nur für vollständig erkannte Zyklen. Tageswechsel nach HA-Zeit Europe/Berlin. Bei Datenlücken über 50 s wird keine durchgehende Laufzeit unterstellt. Keine rückwirkende Übernahme der drei Ereignisse vor dem Update. Beim Tageswechsel kann das letzte Messintervall vor Mitternacht anteilig fehlen.
- 480 / 01CC alle 15 s, Reststillstand in Sekunden, kein Hochrechnen zwischen Antworten. 19 historische Paare positiver Werte zählten passend zur verstrichenen Zeit (±1 s) herunter. Ohne Antwort nach 50 s unbekannt.

### Zähler und Diagnose

Quellen und Register sind hexadezimal. Langsame Abfragen alle fünf Minuten. Neue Rohwerte verfallen nach 690 s. Antworten an 680 werden je Quelle getrennt verarbeitet. 8000, FFFF und FE70 gelten als ungültig. Unbekannt umfasst auch ausbleibende Antworten. Die [Modbus-Tabelle für WPM 3, S. 17–18](https://www.stiebel-eltron.com/content/dam/ste/cdbassets/current/commissioning_manual/commissioning_manual_doc-00081716.pdf#page=17) dient zum Funktionsvergleich. Kein ISG vorhanden. Die Modbus-Bits lassen sich nicht pauschal auf CAN übertragen.

| Quelle und Register | Bedeutung und Befund |
|---|---|
| 514 / 0922–0925 und 0926–0929 | NHZ-Wärme WW bzw. Heizen. Jeweils Tagesanteile Wh und kWh sowie Gesamtanteile kWh und MWh. Gesamtsumme in kWh aus kWh + 1000 × MWh bei Antwortpaar innerhalb 4 s. 117 kWh WW und 2.265 kWh Heizen stimmen mit den WPM-Fotos überein. Kein Stromverbrauch. Bisherige Quelle 500 getrennt belassen. |
| 514 / 0259, 025A, 0805 | Laufzeiten NHZ 1, 2 und 1+2. 0 h, 0 h, 266 h. Kombinationswert weicht vom Foto mit 285 h ab. 01CB mit 269 h ist ein eigener Zähler. Kein sicherer Einzelnachweis der Heizstufen. |
| 500 und 514 / 07FF | Beide 638 h, passend zur Kühlzeit am WPM. Anstieg im Kühlbetrieb noch prüfen. |
| 180, 500 und 514 / 05A8, 05A9, 080E | Mögliche NHZ-Stunden WW und Heizen sowie Fehlerrohwert. Nur 500 / 080E liefert bisher 0. Keine bestätigte Fehlercodierung. |
| 500 und 514 / 0823, 0832, 0806, 0808 | Kandidaten für WP-Rücklauf (signed ÷ 10 °C), Mitteldruck roh, Abtaustarts und Abtaulaufzeit roh. Keine gültigen Messwerte beim Kontrollabruf. |

### Kontrollabruf 23.12.2026 gegen 06:17 MEZ

20 von 37 Entitäten mit gültigem Zustand. Seit dem Update kein aktiver Abtauzyklus und keine positive Restzeit aufgezeichnet. Animation für Ein, Aus und unbekannt simuliert, Schaltlogik und Zähler lokal getestet. Die Live-Konfigurationen der drei Dashboards und beide Ressourcen nach Speicherung vollständig verglichen. Lokale Sicherungen und Tests liegen unter `~/Documents/Codex/can-labor-dez22/` (before.yaml, after.yaml, Dashboard-JSON, Ressourcen, check.py, schema-test.cjs). Konfigurationsdateien vertraulich behandeln.

| HA-Entität | Wert |
|---|---:|
| `binary_sensor.heatingpump_labor_abtaubetrieb_vorlaufig` | aus |
| `sensor.heatingpump_labor_180_05a8_nhz_ww_laufzeit_vorlaufig` | unbekannt |
| `sensor.heatingpump_labor_180_05a9_nhz_heizen_laufzeit_vorlaufig` | unbekannt |
| `sensor.heatingpump_labor_180_080e_fehler_roh_vorlaufig` | unbekannt |
| `sensor.heatingpump_labor_500_05a8_nhz_ww_laufzeit_vorlaufig` | unbekannt |
| `sensor.heatingpump_labor_500_05a9_nhz_heizen_laufzeit_vorlaufig` | unbekannt |
| `sensor.heatingpump_labor_500_07ff_kuehllaufzeit_vorlaufig` | 638 |
| `sensor.heatingpump_labor_500_0806_abtaustarts_roh_vorlaufig` | unbekannt |
| `sensor.heatingpump_labor_500_0808_abtauzeit_roh_vorlaufig` | unbekannt |
| `sensor.heatingpump_labor_500_080e_fehler_roh_vorlaufig` | 0 |
| `sensor.heatingpump_labor_500_0823_ruecklauf_wp_vorlaufig` | unbekannt |
| `sensor.heatingpump_labor_500_0832_mitteldruck_roh_vorlaufig` | unbekannt |
| `sensor.heatingpump_labor_514_0259_nhz_1_laufzeit_vorlaufig` | 0 |
| `sensor.heatingpump_labor_514_025a_nhz_2_laufzeit_vorlaufig` | 0 |
| `sensor.heatingpump_labor_514_05a8_nhz_ww_laufzeit_vorlaufig` | unbekannt |
| `sensor.heatingpump_labor_514_05a9_nhz_heizen_laufzeit_vorlaufig` | unbekannt |
| `sensor.heatingpump_labor_514_07ff_kuehllaufzeit_vorlaufig` | 638 |
| `sensor.heatingpump_labor_514_0805_nhz_1_und_2_laufzeit_vorlaufig` | 266 |
| `sensor.heatingpump_labor_514_0806_abtaustarts_roh_vorlaufig` | unbekannt |
| `sensor.heatingpump_labor_514_0808_abtauzeit_roh_vorlaufig` | unbekannt |
| `sensor.heatingpump_labor_514_080e_fehler_roh_vorlaufig` | unbekannt |
| `sensor.heatingpump_labor_514_0823_ruecklauf_wp_vorlaufig` | unbekannt |
| `sensor.heatingpump_labor_514_0832_mitteldruck_roh_vorlaufig` | unbekannt |
| `sensor.heatingpump_labor_514_0922_nhz_ww_tag_anteil_vorlaufig` | 0 |
| `sensor.heatingpump_labor_514_0923_nhz_ww_tag_anteil_vorlaufig` | 0 |
| `sensor.heatingpump_labor_514_0924_nhz_ww_summe_anteil_vorlaufig` | 117 |
| `sensor.heatingpump_labor_514_0925_nhz_ww_summe_anteil_vorlaufig` | 0 |
| `sensor.heatingpump_labor_514_0926_nhz_heizung_tag_anteil_vorlaufig` | 0 |
| `sensor.heatingpump_labor_514_0927_nhz_heizung_tag_anteil_vorlaufig` | 0 |
| `sensor.heatingpump_labor_514_0928_nhz_heizung_summe_anteil_vorlaufig` | 265 |
| `sensor.heatingpump_labor_514_0929_nhz_heizung_summe_anteil_vorlaufig` | 2 |
| `sensor.heatingpump_labor_514_nhz_waerme_heizen_gesamt_vorlaufig` | 2.265 |
| `sensor.heatingpump_labor_514_nhz_waerme_ww_gesamt_vorlaufig` | 117 |
| `sensor.heatingpump_labor_abtaudauer_heute_vorlaufig` | 0 |
| `sensor.heatingpump_labor_abtaustarts_heute_vorlaufig` | 0 |
| `sensor.heatingpump_labor_letzte_abtaudauer_vorlaufig` | unbekannt |
| `sensor.heatingpump_labor_reststillstandszeit_vorlaufig` | 0 |

## Gemeinsame Ladepumpe M2 und Ventil M3 · 23.12.2026

**Aktueller Stand für die Anzeige.** Dieser Abschnitt ersetzt die frühere Darstellung mit zwei getrennten Ladepumpen und die Beschränkung von M3 auf das CAN-Labor. Das Funktionsschema des HM Trend zeigt eine gemeinsame Ladepumpe und ein Umschaltventil. Der WPM kann einen Ausgang für WW melden, ohne dass dafür eine zweite Pumpe im Modul verbaut ist. Externe Komponenten sind damit nicht ausgeschlossen. Siehe [HM Trend, Schaltplan](https://www.stiebel-eltron.com/static/ste/docportal/manual/DM0000035125-gnk.pdf#page=56).

| CAN-Signal | Anzeige und Aussage |
| --- | --- |
| 480 / 4E7E Bit 0 | Ladepumpe M2, bisher Pufferladepumpe. WPM-Ansteuerung, kein gemessener Durchfluss. |
| 480 / 4E5E Bit 8 | WW-Anforderung, zuvor WW-Ladepumpe. Logisches WW-Signal, kein Nachweis einer zweiten laufenden Pumpe. |
| FE1D | M3 an X68, Richtung Heizweg oder Warmwasser vorläufig. Keine gesicherte mechanische Endlagenmeldung. |
| Heizkreispumpe | Fußbodenheizung separat. Sie kann während der WW-Bereitung weiterlaufen. |

[Panorama](http://homeassistant.local:8123/wp-panorama/flussschema), [Anlagenschema](http://homeassistant.local:8123/waermepumpe-anlagenschema/flussschema) und [Wärmepumpe Plus](http://homeassistant.local:8123/waermepumpe-plus/flussschema) zeigen M2 und M3. Der Ventilpfeil zeigt den abgeleiteten Weg auch bei Pumpenstillstand. Nur mit aktiver M2 und eindeutiger Richtung bewegt sich der zugehörige Speicherzweig. Bei Abweichung oder fehlender Richtung bleibt die Verzweigung ohne Flussanimation. Übersicht, Schaubilder und Verläufe verwenden die neue Interpretation. Bestehende Entitäts-IDs und Historien bleiben erhalten. Keine Änderung an ESP oder Regelung.

### Beobachtungen im Normalbetrieb, 23.12.2026 MEZ

- WW-Signal 06:07:54–06:57:52 und 11:57:37–14:08:11. M2 war jeweils vor, während und nach der Umschaltung eingeschaltet. FE1D-Richtung wechselte um 06:07:55, 06:57:53, 11:57:39 und 14:08:12. Der Rückmeldekandidat wechselte bei WW von 100 auf 97, beim Heizweg von 0 auf 2, jeweils nach etwa 59 Sekunden. Die Verzögerung belegt keine gemessene Stellzeit. Kurze HA-Ausfälle außerhalb der Fenster wurden nicht als Schaltungen gezählt.
- 180 / 0176 zeigte bei beiden WW-Phasen 0041 → 4041 → 0041 (hex). Bit 14 passt zu WW. Um 18:16:25 folgte 0040, um 18:16:55 dann 0000. Verdichter und M2 meldeten um 18:16:27 Aus. Bit 0 und Bit 6 sind mit Verdichter und Ladepumpe vereinbar. Unterschiedliche Abfragezeiten erlauben keine genaue Nachlaufmessung.
- [ISG Modbus, WPM 3, S. 17–18](https://www.stiebel-eltron.com/content/dam/ste/cdbassets/current/commissioning_manual/commissioning_manual_doc-00081716.pdf#page=17) nennt bei 2503 Bit 0 Verdichter 1 und Bit 6 Pufferladepumpe 1. Bit 14 ist dort nicht als WW belegt. Bei 2501 stehen WW und Abtauen auf Bit 5 und 9. Keine direkte Übertragung auf CAN 01D2 oder 0176. Ohne ISG ist dies ein Vergleich der Funktionen, keine Parallelmessung.
- 480 / 01CC zählte nach dem Verdichterstopp von 590 s um 18:16:36 über 5 s um 18:26:21 auf 0 um 18:26:36 herunter. Reststillstand damit weiter gestützt. Keine neue Bestätigung für Abtauen oder NHZ. Für M3 aktuell kein erneuter Relaistest erforderlich. Bei Widersprüchen zuerst WPM-Anzeige, FE1D und Temperaturen zeitgleich im Normalbetrieb vergleichen.

Die drei gespeicherten Konfigurationen und zwei Kartenmodule wurden zurückgelesen und verglichen. Lokaler Funktionstest mit Heizweg, Warmwasser, Abweichung und unbekannter Richtung bei M2 ein, aus und nicht verfügbar. Keine Sichtprüfung auf Endgeräten.

## Hydraulikschema mit separatem Puffer und einem Heizkreis HC1 · 23.12.2026

Die kompakte Hydraulikübersicht und das animierte Flussschema in [Panorama](http://homeassistant.local:8123/wp-panorama/schema), [Anlagenschema](http://homeassistant.local:8123/waermepumpe-anlagenschema/schema) und [Wärmepumpe Plus](http://homeassistant.local:8123/waermepumpe-plus/waermepumpe) verwenden denselben Aufbau. Plus hat die kompakte Karte zusätzlich auf der Startseite.

- Im HM Trend liegen in Fließrichtung die gemeinsame Ladepumpe M2, die elektrische Zusatzheizung NHZ und das Umschaltventil M3. Die Außeneinheit liefert den gemeinsamen Vorlauf. Die Animation der NHZ steht für die gemeldete Ansteuerung. Sie belegt keine elektrische Leistungsaufnahme.
- M3 wählt den Wärmetauscher im Warmwasserspeicher oder den separaten Heizungspuffer. Die Rückläufe der beiden Ladewege vereinigen sich vor der Außeneinheit. Der gemeinsame Rücklauf ist schematisch dargestellt. Die Lücke an der Leitungskreuzung kennzeichnet getrennte Rohre.
- **Nur HC1** entnimmt Heizwasser aus dem Puffer und führt es über die Heizkreispumpe zur Fußbodenheizung. Der Heizkreisrücklauf geht zum Puffer. Der Messwert „Rücklauf Anlage“ bleibt als Anlagenwert beschriftet. Die Trinkwasserzirkulation mit eigener Zeitschaltuhr ist davon unabhängig.
- M2 und HC1 animieren jeweils ihren eigenen Kreis. Bei M2 aus oder unbekannt bleibt die Speicherladung ohne Animation. Bei unklarer M3-Richtung ist kein Speicherzweig aktiv dargestellt. Das WW-Signal bleibt separat. M3 und NHZ behalten ihren vorläufigen CAN-Status.

Grundlage sind die bereitgestellte HM-Trend-Abbildung D0000069971 und das Hydraulikbeispiel mit separatem Speicher und Puffer. Das Beispiel zeigt eine andere Außeneinheit. HC2, Mischer und externe Regelung wurden nicht übertragen. Es handelt sich um ein Funktionsschema. Die tatsächliche Rohrführung vor Ort ist nicht vermessen. Die CAN-Zuordnungen und der ESP blieben unverändert.

## 30.12.2026 – Wärmepumpe Panorama mit fünf Hauptreitern

Panorama ist das zentrale Dashboard. Wärmepumpe Plus bleibt als Vergleich unverändert. Das separate Anlagenschema wurde vom Betreiber entfernt.

| Reiter | Inhalt |
| --- | --- |
| Übersicht | Livewerte, animiertes Flussschema mit gemeinsamer Ladepumpe, Umschaltventil und einem Fußbodenheizkreis, Link zur Detailhydraulik |
| Betriebsdaten | Verläufe, Verdichter, Pumpen, Zusatzheizung, Abtauen und Sperrzeit |
| Energie | Interaktive Strombilanz mit 14 vollen Tagen und 7 Tagen Prognose, Kosten, Gesamt-COP, getrennte Zähler und berechnete Leistungen für Heizen und Warmwasser |
| Parameter | Raum und Speicher, Heizkennlinie, Komfort, Eco, Kühlung, Betriebsart und Strompreisgrundlage |
| Service | Diagnose und Zugänge zu WPM-Display, CAN-Labor, allen Messwerten und Geräten |

Die bisherigen Direktlinks auf Flussschema, Strombilanz und Einstellungen bleiben als Unterseiten erhalten. Keine Änderung der Regelung oder der CAN-Abfragen. Beim Vergleich der expliziten Entitätsreferenzen kamen zu 148 vorhandenen Einträgen 47 aus Plus hinzu. 29 davon sind Diagnosewerte im CAN-Labor. Rohwerte sind keine bestätigten Schaltzustände. Beim Abgleich waren Fläche Ist (−40 °C) und Frostschutz WP (52,2 °C) auffällig und bleiben ungeprüft. Fehlende Meldungen sind kein Aus-Nachweis.

### Zuordnung der 47 zusätzlichen Entitäten aus Plus

- `sensor.heatingpump_speicher_ist_temperatur` → Alle Messwerte
- `select.heatingpump_betriebsart` → Parameter
- `sensor.heatingpump_komfort_temperatur` → Parameter
- `sensor.heatingpump_eco_temperatur` → Parameter
- `binary_sensor.heatingpump_kuhlbetrieb_aktiv` → Parameter
- `sensor.heatingpump_raumsolltemperatur_kuhlen` → Parameter
- `sensor.heatingpump_stromverbrauch_heizung_total` → Energie, WPM-Display
- `sensor.heatingpump_wm_heizen_total` → Energie, WPM-Display
- `sensor.heatingpump_stromverbrauch_warmwasser_total` → Energie, WPM-Display
- `sensor.heatingpump_wm_warmwasser_total` → Energie, WPM-Display
- `sensor.heatingpump_cop_wert_gesamt` → Energie
- `sensor.heatingpump_raumeinfluss_register_010f` → CAN-Labor
- `sensor.heatingpump_nhz_konfigurierte_stufen` → CAN-Labor
- `sensor.heatingpump_nhz_verzogerung_rohwert` → CAN-Labor
- `sensor.heatingpump_nhz_anforderung_rohwert` → CAN-Labor
- `sensor.heatingpump_aktive_heizstufen_rohwert` → CAN-Labor
- `sensor.heatingpump_vorlauf_soll_register_0004` → CAN-Labor
- `sensor.heatingpump_nhz_stufe_1_laufzeitzahler_rohwert` → CAN-Labor
- `sensor.heatingpump_nhz_stufe_2_laufzeitzahler_rohwert` → CAN-Labor
- `sensor.heatingpump_nhz_stufe_1_und_2_laufzeitzahler_rohwert` → CAN-Labor
- `sensor.heatingpump_nhz_warmwasser_tageszahler_wh_rohwert` → CAN-Labor
- `sensor.heatingpump_nhz_warmwasser_tageszahler_kwh_rohwert` → CAN-Labor
- `sensor.heatingpump_nhz_warmwasser_gesamtzahler_kwh_rohwert` → CAN-Labor
- `sensor.heatingpump_nhz_warmwasser_gesamtzahler_mwh_rohwert` → CAN-Labor
- `sensor.heatingpump_nhz_heizung_tageszahler_wh_rohwert` → CAN-Labor
- `sensor.heatingpump_nhz_heizung_tageszahler_kwh_rohwert` → CAN-Labor
- `sensor.heatingpump_nhz_heizung_gesamtzahler_kwh_rohwert` → CAN-Labor
- `sensor.heatingpump_nhz_heizung_gesamtzahler_mwh_rohwert` → CAN-Labor
- `sensor.heatingpump_nhz_stufen_register_05a0_kessel_rohwert` → CAN-Labor
- `sensor.heatingpump_nhz_wartezeit_register_05a1_kessel_rohwert` → CAN-Labor
- `sensor.heatingpump_raumeinfluss_register_4ea4_kessel_rohwert` → CAN-Labor
- `sensor.heatingpump_nhz_gesamtlaufzeit_register_01cb_manager_rohwert` → CAN-Labor
- `sensor.heatingpump_nhz_stufen_register_05a0_manager_rohwert` → CAN-Labor
- `sensor.heatingpump_nhz_wartezeit_register_05a1_manager_rohwert` → CAN-Labor
- `sensor.heatingpump_raumeinfluss_register_4ea4_manager_rohwert` → CAN-Labor
- `sensor.heatingpump_nhz_stufen_register_05a0_teilnehmer_700_rohwert` → CAN-Labor
- `sensor.heatingpump_nhz_wartezeit_register_05a1_teilnehmer_700_rohwert` → CAN-Labor
- `sensor.heatingpump_aktive_heizstufen_register_05bc_teilnehmer_700_rohwert` → CAN-Labor
- `sensor.heatingpump_nhz_heizen_wh_register_0926_teilnehmer_700_rohwert` → CAN-Labor
- `sensor.heatingpump_nhz_heizen_kwh_register_0927_teilnehmer_700_rohwert` → CAN-Labor
- `sensor.heatingpump_elektrische_leistung_heizen_berechnet` → Energie
- `sensor.heatingpump_elektrische_leistung_warmwasser_berechnet` → Energie
- `sensor.heatingpump_ist_temperatur_flache` → Alle Messwerte
- `sensor.heatingpump_soll_temperatur_flache` → Alle Messwerte
- `sensor.heatingpump_anlagenfrostschutz` → WPM-Display, Alle Messwerte
- `sensor.heatingpump_exv_vorsteuer_offnungsgrad` → WPM-Display, Alle Messwerte
- `sensor.heatingpump_frostschutztemperatur_wp` → WPM-Display, Alle Messwerte
