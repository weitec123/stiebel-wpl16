# Statuskorrektur für die aktive FEK2-Konfiguration

Geänderte Datei: `aktuelle-config-mitfek2-angeschlossen.yml`.

## Befund

Der am 19.10.2026 über MCP gelesene HA-Verlauf zeigte zwischen 05:27:59
und 07:00:18 den Textstatus „Kühlen“. Der binäre Kühlsensor hatte im
24-Stunden-Zeitraum über 1.100 Einträge, häufig mit Wechseln innerhalb
von Zehntelsekunden. Das belegt widersprüchliche Software-Zuweisungen;
der tatsächliche Anlagenbetrieb ist aus diesem Verlauf allein nicht ableitbar.

Der bisherige Code setzte Kühlen bei laufendem Verdichter bereits dann,
wenn `kuehlen_schalter` oder `flaechenkuehlung_schalter` eingeschaltet war.
Diese Einstellungen sind Freigaben und kein Nachweis einer laufenden Kühlung.
Mehrere Parser überschrieben dieselben Sensoren aus verschiedenen Registern
und von beliebigen CAN-Sendern. `aktueller_betriebsstatus.update()` hatte ohne
hinterlegte Template-Lambda keine neue Statusberechnung zur Folge.

## Erste Auswertung vom 19.10.2026 (durch Live-Abgleich teilweise widerlegt)

- Ein Parser übernimmt Statusantworten/Broadcasts ausschließlich vom WPM
  (Sender-CAN-ID `0x180`, Telegrammtyp 2 bzw. 0).
- `0x01d2`, Maske `0x0001`: Verdichterstatus wie bisher.
- Die Relaiszustände stammen einheitlich aus `0x0a20`. Die bereits in
  `info/ElsterTable.h` dokumentierten Masken werden verwendet:
  Warmwasser `0x0010`, Heizkreispumpe `0x0020`, Pufferladepumpe `0x0040`,
  Kühlrelais `0x0200`. Diese Masken werden nicht auf `0x01d2` übertragen.
- Die Kühlfreigabeschalter und die Außentemperatur beeinflussen die
  Statusklassifikation nicht. `0x06aa`, `0x06eb` und `0x05dd` werden mit
  Senderkennung nur zur Diagnose protokolliert.
- Eine zentrale Berechnung aktualisiert den Text und sämtliche Statussensoren.
  Verdichter an mit WW-Relais ergibt Warmwasser, mit Kühlrelais Kühlen,
  ohne beide Relais Heizen. Gleichzeitig aktive WW-/Kühlrelais ergeben
  „Betriebsart unklar“. Fehlende/veraltete Antworten ergeben unbekannt.
- Der bestehende Sensor „Warmwasserladepumpe Aktiv“ behält seinen Namen,
  zeigt mit dieser Belegung aber das WW-Relais/Umschaltventil. Ob dies
  bei der konkreten Hydraulik auch dem Pumpenbetrieb entspricht, ist zu prüfen.
- Pumpen und Kühlrelais werden unabhängig vom Verdichter angezeigt;
  Pumpennachlauf wird dadurch nicht als Verdichterbetrieb ausgegeben.
- Nach 90 Sekunden ohne gültige Antwort werden die zugehörigen Binärsensoren
  ungültig. Die Abfrage läuft weiterhin alle 10 Sekunden.
- Neue Sensoren: Heizbetrieb Aktiv, Warmwasserbereitung Aktiv sowie zwei
  Diagnose-Rohwerte für `0x01d2` und `0x0a20`.

## Einschränkungen der ersten Auswertung

Die Bitbelegung von `0x0a20` ist aus der vorhandenen Registertabelle übernommen,
aber für diese konkrete Anlage noch nicht durch einen beobachteten Heiz-,
Warmwasser- und Kühlzyklus bestätigt. Alte Logs enthalten etwa `0x01d2=0x0019`
und `0x0a20=0x0001`; daraus allein lässt sich kein tatsächlicher Betriebsmodus
beweisen. Die neue Logik beseitigt die widersprüchlichen Zuweisungen, ersetzt
aber keinen Abgleich der Relaisbits mit dem WPM-Display. Abtauen und Betrieb
nur mit Zusatzheizung sind noch nicht separat klassifiziert.

Beim nächsten Heiz- und Warmwasserzyklus die neuen Diagnose-Rohwerte und
`WP-STATUS`-Logzeilen mit dem Anlagenstatus vergleichen. Besonders prüfen,
ob bei Warmwasser Bit `0x0010` und beim Kühlen Bit `0x0200` in `0x0a20`
wechseln. Bei Abweichungen zuerst die gerätespezifische Registerbelegung
ermitteln; keine Freigabeschalter oder Temperaturheuristiken als Ersatz nutzen.

## Lokale Validierung

- ESPHome 2026.9.1: `esphome config` mit temporären WLAN-Platzhaltern.
- `python3 stiebel-wp-ha/tests/test_operating_status.py` (PyYAML und C++17):
  führt die tatsächlichen YAML-C++-Lambdas mit Telegrammfolgen aus.
  Prüft Heizen, Warmwasser, Kühlen, fremde Sender, Anfragen, kurze Frames,
  ungültige Werte, widersprüchliche Relais, Zeitüberschreitung und Zeitüberlauf.
- ESPHome-C++-Quellcodegenerierung und vollständiger ESP32-Firmwarebuild
  erfolgreich. OTA am 19.10.2026 durchgeführt und ESP-Neustart bestätigt.
- Die Datei verlangt mindestens ESPHome 2026.9.1 für die verwendete
  Statusinvalidierung.

## Installation am 19.10.2026

Die vorherige, in ESPHome gespeicherte YAML wurde mit der Originalkopie
inhaltlich abgeglichen und vor Änderungen unter
`backups/heatingpump-vor-statusfix-2026-10-19.yml` gesichert.
Die neue Datei wurde im ESPHome Builder gespeichert, vollständig kompiliert
und erfolgreich per OTA auf `heatingpump` übertragen. Nach dem Neustart
empfängt die neue Auswertung beide WPM-Statusregister mit `0x0000`.
Home Assistant zeigt Standby; Verdichter, Heizen, Warmwasser und Kühlrelais
sind aus. Die beiden Rohwertsensoren sind ebenfalls verfügbar.
Ein aktiver Heiz-/WW-/Kühlzyklus wurde damit noch nicht verifiziert.

Rückkehr zum vorherigen Stand: Den Inhalt der gesicherten YAML im ESPHome
Builder für `esphome-web-169898.yaml` wieder einsetzen, speichern und erneut
über das Netzwerk installieren. `secrets.yaml` bleibt auf Home Assistant.
Die Sicherung ist eine Konfigurationskopie, kein Abbild des alten Flashspeichers.


## Live-Abgleich am 22.10.2026, ca. 16:38 Uhr

Home-Assistant-Verlauf direkt per MCP ausgelesen:

- Verdichter erkannt von 15:08:38 bis 16:00:07 Uhr; Betriebsstatus in dieser
  Zeit fälschlich „Heizen“. Die Verdichtererkennung hat diesen Zyklus erfasst.
- Stromzähler Warmwasser heute stieg von 2,549 kWh (15:10:25) auf
  3,953 kWh (15:58:26): 1,404 kWh in 48 Minuten, entsprechend ca. 1,75 kW
  im Mittel; einzelne Drei-Minuten-Intervalle ergeben bis ca. 1,92 kW.
- Vorlauf WP erreichte mindestens 57,5 °C (15:57:56).
- Hauslast lag währenddessen häufig bei 1,8–2,1 kW und danach wieder
  bei ca. 0,35–0,48 kW. Das passt zum Warmwasserzyklus.
- Während der Warmwasserbereitung: Pumpenstatus 577 = 0x0241, Relaisstatus
  1 = 0x0001. Vorher Pumpenstatus 512 = 0x0200; beim Start zunächst
  513 = 0x0201. Nach Ende 65, dann 1, schließlich 0.
- Damit ist die bisher verwendete WW-Maske 0x0010 in Register 0x0a20
  für diese Anlage durch diesen Zyklus widerlegt. Die übrigen Relaismasken
  sind ebenfalls weiterhin unbestätigt. Bit 0x0200 in 0x01d2 war schon
  vor Verdichterstart gesetzt; es ist allein kein Nachweis laufender WW-Bereitung.
- Um 16:38 Uhr waren beide Statusregister null, Verdichter aus, Tagesenergie
  seit etwa 16 Uhr unverändert. Kein Hinweis auf einen noch laufenden
  Verdichter zu diesem Abfragezeitpunkt.

An diesem Tag wurden für diese Diagnose keine Firmware-, Dashboard- oder
Heizungsparameter geändert. Vor einem weiteren Firmware-Fix muss die
Betriebsartenzuordnung korrigiert werden; insbesondere darf das Fehlen
vermuteter WW-/Kühlbits nicht automatisch „Heizen“ beweisen.


## Korrektur vom 22.10.2026

Eine 30-Tage-Historienabfrage lieferte verfügbare Rohdaten vom 12.-22.10.
Die Heizungszähler zeigen nur ca. 0,04-0,09 kWh Strom pro Tag, vor allem
kurze Zunahmen unmittelbar am Ende der WW-Zyklen. Ein unabhängig bestätigter
langer Heizzyklus zur vollständigen CAN-Bitzuordnung fehlt. Im vollständigen
72-Stunden-Abgleich sind sechs vollständige WW-Zyklen und ein bereits
laufender Zyklus am Anfang des Zeitfensters enthalten.

Belege: `backups/statusabgleich-2026-10-22.json` und
`backups/heizungszaehler-historie-2026-10-22.json`.

Die aktuelle Server-YAML wurde vor der Änderung mit der lokalen Datei
verglichen (identisch) und unter
`backups/heatingpump-vor-ww-fix-2026-10-22.yml` gesichert.

Aktuelle Auswertung:

- Verdichter: weiterhin frischer WPM-Pumpenstatus `0x01d2`, Bit `0x0001`.
- Betriebsart anhand positiver Differenzen der beiden bestehenden, getrennten
  Anlagenzähler `daily_electric_energy_water` und `daily_electric_energy_heating`.
  Nur WW-Zähler steigt: Warmwasser. Nur Heizungszähler steigt: Heizen.
  Beide steigen im selben Auswertungsschritt: Betriebsart unklar.
- Die Energiezähler werden alle 3 Minuten abgefragt. Bis zum ersten Anstieg
  nach Verdichterstart bleibt die Betriebsart unklar. Der erste Sensorwert
  nach Neustart/Unbekannt und eine Tagesrücksetzung zählen nicht als Anstieg.
- Evidenz gilt maximal 4 Minuten ohne weiteren Anstieg und wird beim
  Verdichterstopp, Verlust frischer Pumpenwerte oder neuen Zyklus verworfen.
  Dadurch kann ein alter WW-Zyklus keinen neuen Heizzyklus vorab festlegen.
- Ohne Verdichter: Standby, Heizbetrieb und WW aus. Mit frischem Verdichter
  ohne eindeutige Zählerevidenz: „Verdichter aktiv (Betriebsart unklar)“,
  beide Betriebsart-Binärsensoren unbekannt. Kein pauschales Heizen mehr.
- Bit `0x0200` ist keine Grundlage für die Betriebsart: es kam auch
  stundenlang ohne Verdichter vor; eine gleichzeitige Heizung während dieses
  Musters wurde im Zeitraum nicht ausgeschlossen. Es bleibt diagnostisch.
- Die nicht bestätigten Relaismasken werden nicht weiter für Pumpen-, Ventil-
  oder Kühlzustände verwendet. Diese Sensoren sind vorerst unbekannt.
  Beide Rohwertsensoren und deren Polling bleiben erhalten. Eine sichere
  Kühlklassifikation benötigt weitere direkte Statusdaten.
- Dashboard: Hinweis erklärt die verzögerte Erkennung, unbekannte Zustände
  und die unveränderte fehlerhafte frühere Historie.

Validierung: ESPHome-Konfigurationsprüfung 2026.9.1 erfolgreich. Der
C++-Replay-Test führt die tatsächlichen YAML-Lambdas aus und prüft die
WW-Energiezunahmen vom 22.10., Heizungszunahmen trotz gesetztem Bit 9,
beide Zähler gleichzeitig, Tagesrücksetzung, NaN, fehlende/veraltete Evidenz,
Zykluswechsel, fremde Sender, ungültige Telegramme und Zeitüberlauf.

Die Anzeige folgt Zählerzunahmen und kann dadurch bis zum nächsten
Drei-Minuten-Intervall hinter einem tatsächlichen Betriebsartwechsel liegen.
Die direkte CAN-Betriebsartzuordnung ist damit noch nicht vollständig gelöst.

Installation: vollständiger Build mit ESPHome 2026.10.0 erfolgreich,
OTA auf homeassistant.local erfolgreich und Wiederverbindung bestätigt.
Firmware config_hash 0x4a56bb08, Buildzeit 22.10.2026 16:49:01 +0200.
Aktuell Standby; ein neuer aktiver Zyklus wurde nach der Installation
noch nicht beobachtet. Metadaten und Statusabfrage siehe
`backups/heatingpump-ww-fix-2026-10-22.json`.


## Erster bestätigter Heizstart nach dem Update, 22.10.2026

Der Nutzer bestätigte direkt am Gerät das aktive Heizsymbol und den laufenden
Verdichter. Zeitnah aus Home Assistant gelesene Werte (ca. 17:08 Uhr):

- Verdichter an seit 17:06:57 Uhr.
- Status „Heizen“ und Heizbetrieb an seit 17:07:48 Uhr; WW aus.
- Heizungs-Stromzähler von 0,092 auf 0,093 kWh um 17:07:43 Uhr,
  WW-Stromzähler weiterhin 3,953 kWh.
- Pumpenstatus 17 = 0x0011, Relaisstatus 1 = 0x0001.
- Vorlauf WP 28,4 °C, Rücklauf 24,8 °C, Volumenstrom 12,71 l/min;
  Hauslast ca. 1,53 kW.
- Zuvor schon 0x0010 bei ausgeschaltetem Verdichter: Bit 0x0010 allein
  belegt also ebenfalls keinen laufenden Verdichter.

Die neue zählerbasierte Heizklassifikation stimmt bei diesem Start mit der
Gerätebeobachtung überein, ca. 52 Sekunden nach erkanntem Verdichterstart.
Das ist die erste Live-Bestätigung für Heizen nach der Installation.
0x0a20=1 tritt sowohl im bestätigten Heizbetrieb als auch bei WW auf und
kann diese Betriebsarten für diese Anlage allein nicht unterscheiden.
Die CAN-Muster werden gesammelt; keine erneute Firmwareänderung erfolgt.
Beleg: `backups/heizbetrieb-vom-nutzer-bestaetigt-2026-10-22.json`.


## Direkte Bitzuordnung: Vergleich Heizbetrieb/WW/Sommerlogs

Liveprotokoll um ca. 17:11 Uhr bestätigt wiederholt WPM 0x180,
Antworten und Broadcasts, 0x01d2=0x0011 und 0x0a20=0x0001 im
vom Nutzer am Gerät bestätigten Heizbetrieb.

Beobachtete Muster des Pumpenregisters:

| Beobachtung | 0x01d2 | gesetzte relevante Masken |
| --- | --- | --- |
| Vor Heizstart, Verdichter aus | 0x0010 | 0x0010 |
| Bestätigtes Heizen, Verdichter an | 0x0011 | 0x0010 + 0x0001 |
| WW-Anlauf | 0x0201 | 0x0200 + 0x0001 |
| Längere durch WW-Zähler bestätigte WW-Phase | 0x0241 | 0x0200 + 0x0040 + 0x0001 |
| WW-Anforderungsfenster ohne Verdichter | 0x0200 | 0x0200 |
| Alte Sommerlogs mit nicht unabhängig bestätigter Betriebsart | 0x0019 | 0x0010 + 0x0008 + 0x0001 |

Bit 0 (0x0001) ist weiterhin das direkt verwendete Verdichter-Statusbit.
Der Wechsel 0x0010 -> 0x0011 stimmt mit dem bestätigten Heizstart überein.
Eine Aussage über elektrische Schützrückmeldung vs. Freigabe ist dadurch
noch nicht bewiesen: 0x0a20 wechselte erst ca. 24 Sekunden später auf 1.

0x0010 ist ein Kandidat für einen Heizkreis-/Heizanforderungszustand,
0x0040 ein Kandidat für einen WW-Pumpen-/Ventilzustand, 0x0200 für
einen WW-Anforderungs-/Zeitprogrammzustand. Diese Bedeutung folgt NICHT
eindeutig aus Korrelation allein. Die Sommerlogs haben ebenfalls 0x0010
gesetzt; deshalb wäre „Bit 4 und Verdichter = immer Heizen“ ungesichert.
0x0008 könnte Sommer-/Kühlbetrieb unterscheiden, ist aber ohne passende
unabhängige Beobachtung kein bestätigtes Kühlbit.

0x0a20=1 kommt bei Heizen und WW vor und liefert keine direkte
Betriebsartenunterscheidung. Im kurzen Liveprotokoll erschienen keine
zusätzlichen 0x06aa/0x06eb-Antworten als unabhängige Laufbestätigung.
Die Zählerklassifikation bleibt deshalb aktiv; keine weitere Firmwareänderung.
Belege: `backups/can-heizstart-historie-2026-10-22.json` und
`backups/can-heizbetrieb-live-2026-10-22.txt`.


## Prüfung der Tages-Energiezähler am 22.10.2026

Geprüfte Zuordnung in bestehender YAML und info/ElsterTable.h:

- Außeneinheit CAN 0x500: WW Strom 0x091a (Wh-Anteil), 0x091b (kWh-Anteil).
- Heizung Strom: 0x091e (Wh-Anteil), 0x091f (kWh-Anteil).
- Umrechnung Tageswert = kWh-Anteil + Wh-Anteil / 1000.
- Die Zähler werden aus CAN-Antworten gelesen, nicht aus den neuen
  Heiz-/WW-Binärsensoren berechnet. Es besteht kein solcher Zirkelschluss.
- Beispiel aus altem CAN-Log3: WW 0x091a=476 und 0x091b=2 => 2,476 kWh;
  Heizung 0x091e=817 und 0x091f=1 => 1,817 kWh.
- Im am Gerät bestätigten Heizbetrieb stieg der Heizungs-Tageszähler von
  0,093 kWh (17:07:43) über 0,143 (17:10:43) auf 0,216 (17:13:43).
  WW blieb bei 3,953 kWh. Das stützt die Betriebsartenzuordnung unabhängig
  von den neuen Binärsensoren. Es ist keine Kalibrierung der Absolutenergie.

Offene Robustheitsmängel im schon vorher vorhandenen Energieparser:
Die 0x500-Auswertung prüft Telegrammlänge, Antworttyp und ungültige
Sentinelwerte nicht durchgehend vor dem Energie-Decoding. Wh-/kWh-Anteile
werden getrennt mit Flags übernommen, ohne vollständige zeitliche
Paarprüfung. Fehlende Antworten verhindern grundsätzlich die Veröffentlichung
(benötigt beide Flags), schließen jedoch alle Misch-/Fehlerfälle nicht aus.
Aus den geprüften Livewerten ergibt sich kein Nachweis solcher fehlerhaften
Energieantworten. Absolute Messgenauigkeit und Abdeckung von Nebenverbrauchern
sind ohne Abgleich am Anlagen-Energiemenü bzw. separaten Stromzähler offen.
Bei dieser Prüfung wurde die Firmware nicht geändert.


## Zusätzlicher Abgleich mit Warmwasserspeicher-Temperatur

Historie am 22.10.2026 nach Nutzerhinweis geprüft: Speicher IST 42,8 °C
um 15:15 Uhr, 43,4 °C um 15:25, 44,5 °C um 15:35, 45,6 °C um
15:45, 46,8 °C um 15:55 und 47,9 °C um 16:05. Dazu stieg der
WW-Energiezähler während der zuvor erfassten WW-Phase auf 3,953 kWh.
Das ist ein zusätzliches Indiz für tatsächliche Warmwassererwärmung,
unabhängig von der Beschriftung des Energiezählers.
Während des am Display bestätigten Heizzyklus ab 17:07 Uhr blieb der
Warmwasserspeicher dagegen etwa bei 47 °C; kein entsprechender anhaltender
Anstieg. Puffertemperatur ist ein anderer Sensor und separat zu behandeln.

„Warmwassertemperatur“ und „Speicher IST Temperatur“ dekodieren in der
vorliegenden YAML beide WPM-Register 0x000e. Die beiden HA-Entitäten sind
also keine zwei unabhängigen Temperaturmessungen. Speicher IST wird durch
zusätzliche Empfängerfilter seltener aktualisiert. Der Temperaturanstieg
kann WW plausibilisieren, ein hoher Temperaturwert allein beweist keinen
aktiven WW-Betrieb und liefert keinen sekundengenauen Start-/Stoppstatus.
Firmware und beendete Live-Aufzeichnung wurden bei diesem Abgleich nicht
verändert bzw. nicht neu gestartet.


## Hohe Verbrauchsanzeige am 29.10.2026: Batterieleistungsbilanz

Die Wärmepumpenanzeige meldet Heizen, 0x01d2=0x0011, 0x0a20=1,
ca. 30,6 °C Vorlauf, 27 °C Rücklauf und 11,66 l/min. Direkte
ESPHome-API-Verbindung erfolgreich; kurze Logaufnahme automatisch beendet.
Heizungszähler in CAN-Antwort um 08:37:42 Uhr: 0x091e=697 und 0x091f=1,
also 1,697 kWh; nächste Veröffentlichung um 08:40:54: 1,722 kWh.
Zuwachs ca. 0,025 kWh pro 3 Minuten, entsprechend ca. 0,5 kW elektrische
Leistung laut Anlagenzähler. WW-Zähler konstant 4,033 kWh.

Gleichzeitig zeigt die PV-Ansicht beispielhaft 3517 W PV, 1009 W
Hauslast, 2374 W Batterieladung und 0 W Netz. Das Energie-Dashboard
zeigt dagegen rund 3,6 kW Gesamtverbrauch.

In den Energie-Einstellungen wurde im Batteriedialog folgender Fehler
gesehen: Art der Leistungsmessung „Standard“ mit „Battery discharging power“.
Das UI erwartet dabei einen vorzeichenbehafteten Sensor (positiv Entladen,
negativ Laden). Der konfigurierte reine Entladesensor erfasst die Ladung
nicht; sie wird dadurch in der aktuellen Bilanz nicht vom Hausverbrauch
abgezogen. Korrektur auf zwei getrennte Leistungssensoren mit
„Battery discharging power“ und „Battery charging power“ wurde vorbereitet,
aber noch nicht gespeichert. Nutzerfreigabe steht aus. Energiezähler,
Ladezustand und Kapazität bleiben im Formular erhalten. Sicherung der
sichtbaren Ausgangskonfiguration und Screenshot in backups/energie-batterie-*.
Der frühere HA-MCP-Port 9583 war nicht erreichbar; Diagnose über
HA-Oberfläche und native ESPHome-API. Keine Heizungsparameter geändert.

Nutzer hat die vorbereitete Batteriekorrektur selbst gespeichert. Danach
Energie-Dashboard ca. 1,26 kW statt zuvor 3,6 kW; kurz danach PV-Ansicht
966 W Hauslast und 2618 W Batterieladung. Der große Fehlanteil in der
aktuellen Bilanz ist damit beseitigt; ein exakter zeitgleicher Abgleich
der verbleibenden Differenz wurde hier nicht durchgeführt.


## Leistungsintegration und robustere Energieabfrage, 29.10.2026

Vorherigen Serverstand mit lokaler YAML verglichen (identisch) und unter
`backups/heatingpump-vor-leistungsintegration-2026-10-29.yml` gesichert.
Dashboard vor Änderung als YAML gesichert, siehe
`backups/dashboard-vor-leistungsintegration-2026-10-29.yaml`.

Implementiert und per OTA installiert:

- Abfrage der vier Tages-Energiezähler alle 60 statt 180 Sekunden.
- Je Kanal kWh/Wh/kWh lesen; die beiden kWh-Worte müssen übereinstimmen.
  So entsteht beim Übertrag kein zusammengesetzter 1-kWh-Sprung.
- Nur vollständige Antwort-/Broadcasttelegramme des Außenmoduls werden
  verarbeitet. Unvollständige Frames, Requests, Fehlerwerte ab 0x8000 und
  Wh-Anteile über 999 werden verworfen.
- Zeitlich begrenzte Abfragefenster, keine über Neustarts gespeicherten
  Teilwerte oder Teilwert-Flags. Ungültige/unvollständige Zyklen werden
  unbekannt, nicht mit alten Teilwerten ergänzt.
- Leistung = Energiezuwachs / tatsächlich verstrichene Zeit. Getrennte
  W-Sensoren für Heizen und WW und deren Summe. Erster gültiger Wert nur
  Baseline; Leistung erst mit zweitem gültigen Wert. Bei Tagesrücksetzung,
  Ausfall oder unplausiblem Sprung erneut Baseline bilden.
- 30-kW-Plausibilitätsgrenze pro Kanal verwirft Ausreißer; sie ist keine
  kalibrierte Leistungsgrenze der Anlage und schneidet Werte nicht ab.
- Nach spätestens 150 Sekunden ohne gültige Daten werden Energie und
  Leistung unbekannt. Diagnosesensoren „Energiedaten aktuell“ und
  „Energieabfrage Alter“ machen Aktualität sichtbar.
- Alte Automatik entfernt, die bei nicht lesbarem Raumsoll-Kühlen
  selbstständig einen Ersatz-Sollwert per CAN schrieb. Ungültiges Lesen
  setzt den Messwert nun auf unbekannt; manuelle Bedienelemente bleiben.

Home Assistant: Den bereits bestehenden Energieeinträgen für Heizungs- und
WW-Strom die jeweils passenden neuen W-Sensoren zugeordnet; keine zusätzliche
Energiequelle und keine Zuordnung des Gesamt-W-Sensors als dritter Verbraucher.
Einträge heißen jetzt „Wärmepumpe Heizen“ und „Wärmepumpe Warmwasser“.
Im aktuellen Leistungsfluss ist der Heizungszweig sichtbar.
WP-Dashboard zeigt Summe, Heizen, WW, Datenqualität und Alter. Hinweis auf
Minutenmittel aktualisiert. Die Leistungswerte sind aus den Anlagenzählern
berechnet, nicht mit einem externen Stromzähler gemessen. Vollständige
Erfassung von Zusatzheizung und Pumpen bleibt unbestätigt.

Prüfung: Drei Tests führen die tatsächlichen YAML-C++-Lambdas aus (Energie,
Betriebsstatus und Kühl-Sollwert-Lesehandler). Geprüft u.a. Requests/kurze
Frames, Fehlerwerte, fehlende Teilantworten, Überträge, Tagesrücksetzung,
Ausfall/Wiederanlauf, Zeitüberlauf und fehlende CAN-Schreibaktionen beim
Kühl-Lesefehler. ESPHome 2026.10.1 Konfiguration und vollständiger Build
erfolgreich. Finale Firmware config_hash 0x44127756, Build 29.10.2026
08:59:37 +0100, OTA erfolgreich und Wiederverbindung bestätigt.
Live-Abgleich über mehrere Minuten: Daten gültig, Heizen ca. 480/540/480 W,
WW 0 W, Alter zyklisch zurückgesetzt; dieselben Werte in HA sichtbar.
Metadaten: `backups/heatingpump-leistungsintegration-2026-10-29.json`.

Weiter offen: unabhängige elektrische Gesamtmessung, direkte belastbare
Betriebsart-/Pumpen-/Ventil-Bitzuordnung, Kühlzyklus und vollständige
Robustheitsprüfung der übrigen alten Temperatur-/Bedienparser. Die hier
ergänzten Guards beziehen sich vor allem auf den Energiedecoder.
