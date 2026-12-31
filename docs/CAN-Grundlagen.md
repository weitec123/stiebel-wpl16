# Stiebel Eltron CAN-Bus Dokumentation (WPL 16S Trend + WPM3)

Diese Dokumentation fasst alle Erkenntnisse, funktionierenden Register und Best Practices für die Anbindung einer Stiebel Eltron Wärmepumpe (WPL 16S Trend, HM Trend Hydraulikmodul, WPM3 Display) über den CAN-Bus (Elster-Protokoll) mittels ESPHome zusammen.

Für die Anlage mit physischer FEK 2 gelten die fortlaufend gepflegten [CAN-Zuordnungen und offenen Anzeigen](CAN-Register.md) und die [Live- und historischen CAN-Antworten](CAN-Antworten.md). Dort stehen die im November 2026 abgeglichenen Zuordnungen und die Korrekturen zu den älteren Einträgen in diesem Dokument.

## 1. System & Architektur
* **Hardware:** WPL 16S Trend, HM Trend Hydraulikmodul, Steuerung: WPM3 (laut Display, jedoch mit leichten Abweichungen im Verhalten).
* **Protokoll:** Elster CAN (proprietär).
* **Betriebsmodi des ESP:**
  * **Modus A: FEK-Simulation** (Datei: `esphome:stibel-heizung-kuehlen.yml`):
    Der ESP simuliert eine Fernbedienung (FEK) mit der Sender-ID 3. Raumwerte (Temperatur, Feuchte) werden über Home Assistant geliefert. Da physisch keine echte FEK verbaut ist, gibt es keine CAN-Kollisionen.
  * **Modus B: Passive FEK-Nutzung (Read-Only)** (Datei: `esphome:stibel-heizung-ohne-simulation-fek.yml`):
    Eine echte physische FEK2 ist im System verbaut. Der ESP hört den CAN-Bus nur passiv mit, um Raum-Istwerte und Solltemperaturen in Home Assistant darzustellen. Es werden keine Schreibbefehle bezüglich der FEK gesendet.
* **Wichtige CAN-Adressen:**
  * `0x100`: Manager (MGR)
  * `0x180`: Wärmepumpen-Manager (WPM)
  * `0x601`: Heizkreis 1 / Manager 2
  * `0x680`: Abfrage-ID (Poll) für den WPM (`0x500 + 0x180`)

## 2. Erkenntnisse & Best Practices (Was geht, was geht nicht)

### Lesen (Polling)
* **Was funktioniert:** Standard-Parameter (Komfort-Temp, Eco-Temp, Betriebsart) lassen sich problemlos beim WPM (`0x680`) abfragen.
* **Was NICHT funktioniert:** Spezifische Parameter des Managers (z.B. Steigung Heizkurve, Kühl-Grenzen). Fragt man den WPM danach, antwortet dieser mit Dummy-Werten wie `0.00` oder `0x8000` (Elster-Code für "Unbekannt / Nicht konfiguriert"). Direkte Abfragen an den Manager (`0x600`) werden oft komplett ignoriert.

### Schreiben (Setzen von Werten)
* **Was funktioniert:** Das Senden von Schreibbefehlen über die WPM-Abfrage-ID (`0x680`) mit dem Ziel-Receiver `0` (Manager) funktioniert exzellent. Der WPM nimmt den Befehl an und reicht ihn intern an den Manager weiter.

### Passives Lauschen (Broadcasts)
* Ändert man Werte direkt am physischen Display der Wärmepumpe, sendet der Manager (`0x100` oder `0x601`) die neuen Werte sofort als Broadcast auf den Bus.
* Der ESPHome-Code fängt diese Broadcasts ab, wodurch Home Assistant auch bei manuellen Änderungen an der Anlage sofort synchronisiert wird.

### Workaround für nicht-lesbare Parameter (Die "Königsklasse")
Für Parameter, die sich nicht verlässlich per Polling beim Systemstart auslesen lassen (z.B. Steigung, Kühl-Limits), wird folgende Architektur verwendet:
1. **Kein Polling:** Beim Booten werden diese Register nicht abgefragt (verhindert Bus-Spam und `0x8000` Fehler).
2. **Lokaler Cache:** In ESPHome wird `optimistic: true` und `restore_value: true` gesetzt. Der ESP speichert den letzten eingestellten Wert lokal im Flash-Speicher und stellt ihn nach einem Neustart sofort wieder in Home Assistant dar.
3. **Zwei-Wege-Sync:** Änderungen in HA schreiben den Wert auf den Bus. Änderungen an der Anlage werden als Broadcast empfangen und updaten den lokalen Cache.

### Hardware-Tipp
* Im `on_boot`-Block von ESPHome muss ein `delay: 15s` vor den ersten CAN-Abfragen stehen. Der CAN-Controller braucht nach einem Neustart der Anlage oder des ESPs einen Moment, um sich zu synchronisieren, ansonsten drohen "Error 2" (Arbitration/Bus-Off) Fehler.

---

## 3. Liste der funktionierenden Register (Nach zuständigem Modul)

### Modul: WPM (0x180) - Antwortet verlässlich auf Polling (Abfrage via 0x680)
Diese Werte können beim ESP-Start per Polling abgerufen werden.
* `0x0005`: Raumsolltemperatur Komfort (Lesen/Schreiben)
* `0x0008`: Raumsolltemperatur Eco (Lesen/Schreiben)
* `0x000e`: Warmwasser-Solltemperatur (Lesen/Schreiben)
* `0x0112`: Betriebsart (Lesen/Schreiben)
  * `0`: Notbetrieb
  * `1`: Bereitschaft
  * `2`: Programmbetrieb
  * `3`: Komfortbetrieb
  * `4`: Eco-Betrieb
  * `5`: Warmwasserbetrieb

### Modul: Manager (0x100 / 0x601) - Beantwortet KEIN Polling!
Diese Werte nutzen den Workaround (`restore_value: true` + Passiv lauschen).
* `0x010e`: Steigung Heizkurve HK1
* `0x0260`: Vorlaufsolltemperatur Kühlen
* `0x0261`: Raumsolltemperatur Kühlen
* `0x03dc`: Grenze Kühlen
* `0x06a4`: Kühlen Ein/Aus (Boolean Schalter)
* `0xc212`: Leistung Kühlen (Dynamisch)

### Weitere Sensoren (Read-Only Broadcasts)
(Diese Werte werden periodisch oder bei Änderung von der Anlage gesendet)
* `0x011a`: Heizungsdruck
* `0x06aa`: Status Kühlbetrieb (Lesen) - Liefert bei WPM-Polling `0x8000`, muss passiv vom MGR mitgehört werden.
* Diverse Ist-Temperaturen (Vorlauf, Rücklauf, WW-Ist, etc.)

### Ergänzung: Weitere erfasste Sensoren im ESPHome-Code (Auszug)
Zusätzlich zu den Steuerungsparametern wertet der Code viele Read-Only Sensordaten aus. 

**Vom WPM (0x180):**
* `0x000c`: Außentemperatur
* `0x0016`: Warmwassertemperatur (WW-Ist)
* `0x011a`: Heizungsdruck
* `0x0199`: Volumenstrom
* `0x06a0`: Vorlauf Fußbodenheizung (Mischerkreis/HK2 Ist)

**Von der Anlage (Außeneinheit / Energiezähler) via 0x500/0x700:**
* `0x01d6`: Vorlauf WP (Vorlauftemperatur Wärmepumpe Ist, direkt am Erzeuger)
* Diverse Zähler für Stromverbrauch (Heizung, Warmwasser, Laufzeiten Verdichter, COP-Werte) sind im Code integriert. Diese werden meist über spezifische Indizes `0x09xx` abgerufen (teilweise `0x091e`, `0x091f` etc.).

**FEK Sensoren (Lokale Raum-Werte):**
* `0x0011`: FEK Raumtemperatur (Ist)
* `0x0075`: FEK Raumfeuchte (Ist)
* `0x4ec9`: Taupunkttemperatur (Vom WPM aus Feuchte und Temp berechnet)
### 4. Komplette Liste aller in Home Assistant verfügbaren Entitäten
Zur besseren Übersicht sind hier alle Sensoren, Schalter und Eingabefelder aufgelistet, die in der aktuellen `esphome:stibel-heizung-kuehlen.yml` Konfiguration ausgelesen oder gesteuert werden:

**Temperaturen (Sensoren & Sollwerte):**
* `0x000c`: Außentemperatur
* `0x0016`: Warmwassertemperatur (WW-Ist)
* `0x000e`: Speicher Soll Temperatur / WW-Soll
* `0x0078`: Puffertemperatur
* `0x01d6`: Vorlauf WP (Erzeugungstemperatur am Ausgang des Verdichters)
* `0x06a0`: Vorlauf Fußbodenheizung (Verteilertemperatur hinter dem Puffer)
* `0x06a3`: Ist-Temperatur Fläche
* `0x06b8`: Soll-Temperatur Fläche
* `0x000f`: Rücklauf Heizung
* `0x0010`: Rücklauf Heizung Soll
* `0x0011`: FEK Raumtemperatur
* `0x0075`: FEK Raumfeuchte
* `0x4ec9` / `0x0264`: Taupunkttemperatur
* Komfort Speicher Soll Temperatur / Eco Speicher Soll Temperatur (Template-Felder in HA)
* `0x0261`: Raumsolltemperatur Kühlen
* `0x0260`: Vorlaufsolltemperatur Kühlen
* `0x03dc`: Grenze Kühlen
* `0x0005`: Komfort Temperatur (Heizen)
* `0x0008`: Eco Temperatur (Heizen)

**Anlagenstatus & Parameter:**
* `0x0112`: Betriebsart (Dropdown: Programm, Komfort, Eco, etc.)
* `0x010e`: Steigung Heizkurve HK1
* `0x011a`: Heizungsdruck
* `0x0199`: Volumenstrom (oft auch als Status 0x0199 für Verdichter genutzt)
* `0xc212`: Leistung Kühlen
* `0x06aa`: Status Kühlbetrieb (Nur Lesen)

**Verbrauch & Laufzeiten (Energie):**
(Diese Werte stammen meist aus der `0x500` / `0x700` Gruppe von der Außeneinheit)
* `0x0920` / `0x0921`: Stromverbrauch Heizung (kWh / MWh)
* `0x091c` / `0x091d`: Stromverbrauch Warmwasser (kWh / MWh)
* `0x0930` / `0x0931`: Wärmemenge (WM) Heizung total (kWh / MWh)
* `0x092c` / `0x092d`: Wärmemenge (WM) Warmwasser total (kWh / MWh)
* COP-Wert Heizung / COP-Wert Warmwasser / COP-Wert Gesamt (Werden vom ESPHome berechnet!)
* `0x0199`: Verdichterstarts
* `0x07fc`: VD Heizen Laufzeit
* `0x0802`: VD Warmwasser Laufzeit

**Schalter (Switches) & Helper:**
* Kühlen Ein-Aus
* Flächenkühlung Ein-Aus
* FEK Simulation Aktiv (nur bei FEK-Simulation / Modus A)
* Heizraum ESP restart (Neustart des ESP32)
* CAN-Befehl absetzen (Debugging)

---

## 5. Zukünftige Tests (Noch zu prüfende WPL-Register)
Aus den internen Elster-Listen (speziell dem WPL_17 / WPL_23 Profil) ergeben sich weitere, extrem spannende Sensordaten für die Kältekreis- und Hardware-Diagnose der WPL 16S Trend. Diese wurden noch nicht in ESPHome integriert, könnten aber beim Polling (Abfrage an 0x680 oder Lauschen an 0x180/0x500) Werte liefern:

**Kältekreis & Drücke (Diagnose)**
* `0x07a6`: Hochdruck (Kältekreisdruck)
* `0x07a7`: Niederdruck (Kältekreisdruck)
* `0x07a9`: Verdampfertemperatur
* `0x0a37`: Verflüssigertemperatur
* `0x0a39`: Ölsumpftemperatur
* `0x0265`: Heißgastemperatur
* `0x07ca`: Öffnungsgrad EXV (Elektronisches Expansionsventil)
* `0x07f4`: Ist-Überhitzung (Wichtig für die Kälteeffizienz)

**Inverter, Verdichter & Lüfter (Hardware)**
* `0x06eb`: Ist-Drehzahl Verdichter (Aktuelle Auslastung des Kompressors)
* `0xc283`: Ist-Drehzahl Lüfter (Drehzahl des Außenlüfters)
* `0x06b1`: Spannung Inverter
* `0x06b4`: Motorstrom (Aktueller elektrischer Strom des Verdichters)
* `0x06d9`: Verdichter Eintrittstemperatur

**Regelung & Bivalenz**
* `0x01ac`: Bivalenztemperatur Heizung (Einsatzgrenze elektrischer Heizstab)
* `0x01ad`: Bivalenztemperatur Warmwasser
* `0x4ebf`: Status "Leistungsreduzierung" (ob die WP gerade gedrosselt wird, z.B. EVU-Sperre oder Silent-Mode)
