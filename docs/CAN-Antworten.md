# CAN-Antworten der WPL 16S Trend

Zum [Registerhandbuch](CAN-Register.md). Neue Rohbeobachtungen am Ende des passenden Abschnitts mit Zeit, Sender, Empfänger, Register, Rohwort und Zustand ergänzen.

## Live-Antworten vom 28.11.2026

Home-Assistant-Recorder von 10:55:00 bis 11:44:24 Uhr (MEZ), sieben Entitäten `sensor.heatingpump_can_display_rohdaten_*`. Alle 314 gespeicherten Zustandszeilen im abgefragten Fenster wurden ausgewertet, einschließlich Zwischenständen der Diagnoseentitäten. Die Tabelle speichert pro Sender und Register jedes unterschiedliche Rohwort. Sie bildet die in HA sichtbaren Antworten ab. Ein Diagnosestand kann Rohwörter aus zeitversetzten Abfragen enthalten.

| Antwortsender | Register | Alle beobachteten Rohwörter | Upstream-Elster-Name | Anlagenbezug |
|---|---|---|---|---|
| `0x180` | `0x0002` | `012E`, `012F`, `0131`, `0133`, `0135`, `0137`, `0139` | `KESSELSOLLTEMP` | Bedeutung, Unterbits oder Anzeige offen |
| `0x180` | `0x0176` | `0041`, `4041` | `BETRIEBS_STATUS` | Bedeutung, Unterbits oder Anzeige offen |
| `0x180` | `0x01C0` | `9000` | `FESTWERT` | Bedeutung, Unterbits oder Anzeige offen |
| `0x180` | `0x01CB` | `010D` | `LAUFZEIT_2WE` | Zugeordneter CAN-Zähler; Display-Gegenstück offen |
| `0x180` | `0x01D2` | `0211`, `0251` | `PUMPENSTATUS` | Bedeutung, Unterbits oder Anzeige offen |
| `0x180` | `0x01D5` | `012E`, `012F`, `0131`, `0133`, `0135`, `0137`, `0139` | `PUFFERSOLL` | Zuordnung im Registerhandbuch |
| `0x180` | `0x01D7` | `012E`, `012F`, `0131`, `0133`, `0135`, `0137`, `0139` | `HILFSKESSELSOLL` | Zugeordnete Größe; FEK-Anzeige noch abzugleichen |
| `0x180` | `0x0A00` | `0028` | `AUSSEN_FROSTTEMP` | Zuordnung im Registerhandbuch |
| `0x301` | `0x0005` | `00D7` | `RAUMSOLLTEMP_I` | Zuordnung im Registerhandbuch |
| `0x301` | `0x0012` | `00E1` | `VERSTELLTE_RAUMSOLLTEMP` | Zuordnung im Registerhandbuch |
| `0x480` | `0x0002` | `012E`, `012F`, `0131`, `0133`, `0135`, `0137`, `0139` | `KESSELSOLLTEMP` | Bedeutung, Unterbits oder Anzeige offen |
| `0x480` | `0x0074` | `0001` | `EVU_SPERRE_AKTIV` | Bedeutung, Unterbits oder Anzeige offen |
| `0x480` | `0x01C0` | `9000` | `FESTWERT` | Bedeutung, Unterbits oder Anzeige offen |
| `0x480` | `0x01CB` | `010D` | `LAUFZEIT_2WE` | Zugeordneter CAN-Zähler; Display-Gegenstück offen |
| `0x480` | `0x01CC` | `0000` | `STILLSTANDZEIT_0` | Bedeutung, Unterbits oder Anzeige offen |
| `0x480` | `0x0A00` | `0028` | `AUSSEN_FROSTTEMP` | Zuordnung im Registerhandbuch |
| `0x500` | `0x0061` | `0200` | `ABTAUUNGAKTIV` | Bedeutung, Unterbits oder Anzeige offen |
| `0x500` | `0x0265` | `02A1`, `02A6`, `02B9`, `0334`, `0395`, `039A`, `03A0`, `03B3`, `03C0`, `03C4` | `HEISSGAS_TEMP` | Zuordnung im Registerhandbuch |
| `0x500` | `0x07A6` | `08A8`, `0B2C`, `0B37`, `0B9F`, `0BD8`, `0C06`, `0C57`, `0C79` | `ANZEIGE_HOCHDRUCK` | Zuordnung im Registerhandbuch |
| `0x500` | `0x07A7` | `023C`, `0240`, `0247`, `0269`, `026D` | `ANZEIGE_NIEDERDRUCK` | Zuordnung im Registerhandbuch |
| `0x500` | `0x07A8` | `0210` | `VERDICHTER` | Bedeutung, Unterbits oder Anzeige offen |
| `0x500` | `0x07CA` | `0078`, `00A4`, `00B8`, `00BA`, `00BC`, `00BE`, `00C0`, `0124`, `0126` | `EXV_OEFFNUNGSGRAD` | Zuordnung im Registerhandbuch |
| `0x500` | `0x07F3` | `003C` | `SOLLWERT_UEBERHITZUNG` | Zuordnung im Registerhandbuch |
| `0x500` | `0x07F4` | `0008`, `001A`, `0029`, `002D`, `0032`, `0034`, `003F`, `005E`, `008D` | `ISTWERT_UEBERHITZUNG_VERDAMPFER` | Zuordnung im Registerhandbuch |
| `0x500` | `0x07F6` | `0098`, `0099`, `009A`, `009B`, `009C`, `00A2`, `00A7`, `0129`, `012A` | `VORSTEUER_OEFFNUNGSGRAD` | Zuordnung im Registerhandbuch |
| `0x500` | `0x0807` | `0069`, `006E`, `0070`, `0075`, `007A`, `007F`, `0084`, `0089`, `008E` | `ZEITDAUER_LETZTE_ABTAUUNG` | Bedeutung, Unterbits oder Anzeige offen |
| `0x500` | `0x0833` | `002B`, `002C`, `0031`, `0032`, `0048`, `0049` | `LUEFTERDREHZAHL` | Zuordnung im Registerhandbuch |
| `0x500` | `0x0A36` | `0167`, `0168`, `01C8`, `01D3`, `01F0`, `01F9`, `0200`, `0206`, `020B`, `0212` | `EINGANG14`, `FROSTSCHUTZTEMPERATUR` | Zuordnung im Registerhandbuch |
| `0x500` | `0x0A39` | `027D`, `0288`, `028B`, `02E0`, `0363`, `0367`, `036F`, `0380`, `038E`, `0391` | `EINGANG17`, `OELSUMPFTEMP` | Zuordnung im Registerhandbuch |
| `0x514` | `0x0265` | `02A6`, `02C1`, `033B`, `0395`, `039B`, `03A0`, `03B3`, `03C0`, `03C4` | `HEISSGAS_TEMP` | Zuordnung im Registerhandbuch |
| `0x514` | `0x06D9` | `002B`, `FFA9`, `FFCD`, `FFD9`, `FFDF`, `FFE6`, `FFE8`, `FFF0` | `VERDICHTER_EINTRITTSTEMP` | Zuordnung im Registerhandbuch |
| `0x514` | `0x06EB` | `003C`, `0057` | `ISTDREHZAHL_VERDICHTER` | Zuordnung im Registerhandbuch |
| `0x514` | `0x06EC` | `003C`, `0056` | `SOLLDREHZAHL_VERDICHTER` | Zuordnung im Registerhandbuch |
| `0x514` | `0x07A6` | `08A8`, `0B4E`, `0B71`, `0B9F`, `0BD8`, `0C06`, `0C34`, `0C57`, `0C79` | `ANZEIGE_HOCHDRUCK` | Zuordnung im Registerhandbuch |
| `0x514` | `0x07A7` | `0235`, `0244`, `0247`, `0269`, `026D`, `0271` | `ANZEIGE_NIEDERDRUCK` | Zuordnung im Registerhandbuch |
| `0x514` | `0x07CA` | `0076`, `00A4`, `00BA`, `00BC`, `00BE`, `00C0`, `0124` | `EXV_OEFFNUNGSGRAD` | Zuordnung im Registerhandbuch |
| `0x514` | `0x07F3` | `003C` | `SOLLWERT_UEBERHITZUNG` | Zuordnung im Registerhandbuch |
| `0x514` | `0x07F4` | `0009`, `0019`, `0024`, `002D`, `0033`, `0035`, `003E`, `008D` | `ISTWERT_UEBERHITZUNG_VERDAMPFER` | Zuordnung im Registerhandbuch |
| `0x514` | `0x07F6` | `0098`, `0099`, `009A`, `009B`, `009C`, `00A1`, `00A2`, `012A` | `VORSTEUER_OEFFNUNGSGRAD` | Zuordnung im Registerhandbuch |
| `0x514` | `0x0807` | `0002` | `ZEITDAUER_LETZTE_ABTAUUNG` | Bedeutung, Unterbits oder Anzeige offen |
| `0x514` | `0x0833` | `002B`, `002C`, `0031`, `0032`, `0049` | `LUEFTERDREHZAHL` | Zuordnung im Registerhandbuch |
| `0x514` | `0x0A36` | `0167`, `01D7`, `01D8`, `01F0`, `01F9`, `0200`, `0206`, `020B`, `0212` | `EINGANG14`, `FROSTSCHUTZTEMPERATUR` | Zuordnung im Registerhandbuch |
| `0x514` | `0x0A39` | `0280`, `028B`, `02E5`, `0366`, `0367`, `036F`, `0380`, `038E`, `0391` | `EINGANG17`, `OELSUMPFTEMP` | Zuordnung im Registerhandbuch |

Für `0x601` und `0x700` war im Recorder-Auszug kein gültiges Rohwort in diesen Diagnoseentitäten gespeichert. Die Entitäten bilden eine ausgewählte Abfrageliste ab.

### Weitere Rohdiagnosen aus der Anlage

| Quelle | Beobachtung | Offener Punkt |
|---|---|---|
| `0x180` und `0x480 / 0x05A0` | `001E` = 30 | Stufenzahl gegenüber Verzögerung |
| `0x0053` aus HA | `0100` | Sender und Polarität |
| `0x0004` aus HA | 5,0 °C | Sender und Displayzuordnung |
| NHZ-Anforderung aus HA | `0300` = 768 | Sender, Index und Aussage des Werts |
| `0x180 / 0x0A20` aus [Oktoberstatus](backups/can-heizbetrieb-live-2026-10-22.txt) | `0001` | Relaismaske und Betriebszustand |

## Historische Antworten

Index aus den drei Altlogs im Repo. Die Zeile `Antwort (type=2) an …` benennt den **Empfänger**. Der Antwortsender ist in diesen Zeilen unbekannt. Die Zeilen sind nach Empfänger und Register gruppiert. Abweichende Altbezeichnungen stehen separat. Ein Tabellenname ist ein Kandidat für die Zuordnung am konkreten Gerät.

Insgesamt **262** Empfänger/Register-Paare. **44** haben keinen fachlichen Tabellennamen, **93** haben mehrere Namen oder nur einen lokalen Treffer und **125** haben einen eindeutigen fachlichen Namen im Tabellenabgleich. Die tatsächliche Zuordnung zur Anlage hängt auch im letzten Fall vom Antwortsender ab.

### Ohne fachlichen Tabellentreffer

| Empfänger | Register | Beobachtete Rohwörter | Upstream | Weitere lokale Namen | Altlog |
|---|---|---|---|---|---|
| `0x100` | `0x0662` | `00D3`, `00D9`, `00DA`, `0145`, `0146`, `0147` | `TEST_OBJEKT_33` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x068E` | `0008` | `TEST_OBJEKT_77` | — | [log2.log](log2.log) |
| `0x100` | `0x068F` | `0001` | `TEST_OBJEKT_78` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x06A3` | `8000` | `TEST_OBJEKT_98` | — | [log1.log](log1.log) |
| `0x100` | `0x06A4` | `0001` | `TEST_OBJEKT_99` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x06A5` | `8000` | `TEST_OBJEKT_100` | — | [log1.log](log1.log) |
| `0x100` | `0x06A6` | `8000` | `TEST_OBJEKT_101` | — | [log1.log](log1.log) |
| `0x100` | `0x06B8` | `8000` | `TEST_OBJEKT_119` | — | [log1.log](log1.log) |
| `0x100` | `0x06CE` | `8000` | `TEST_OBJEKT_141` | — | [log2.log](log2.log) |
| `0x100` | `0x06CF` | `8000` | `TEST_OBJEKT_142` | — | [log2.log](log2.log) |
| `0x100` | `0x06D0` | `8000` | `TEST_OBJEKT_143` | — | [log2.log](log2.log) |
| `0x100` | `0x06D1` | `8000` | `TEST_OBJEKT_144` | — | [log2.log](log2.log) |
| `0x100` | `0x06D2` | `8000` | `TEST_OBJEKT_145` | — | [log2.log](log2.log) |
| `0x100` | `0x06E4` | `8000` | `TEST_OBJEKT_163` | — | [log2.log](log2.log) |
| `0x100` | `0x06EA` | `8000` | `TEST_OBJEKT_169` | — | [log2.log](log2.log) |
| `0x100` | `0x0A38` | `8000` | `EINGANG16` | — | [log2.log](log2.log) |
| `0x100` | `0x0A3B` | `8000` | `EINGANG19` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x1387` | `8000` | — | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x4E64` | `00D7`, `00E1` | — | — | [log1.log](log1.log) |
| `0x100` | `0x4E65` | `8000` | — | — | [log2.log](log2.log) |
| `0x100` | `0x4E66` | `00C8`, `FE70` | — | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x4EBB` | `8000` | — | — | [log1.log](log1.log) |
| `0x100` | `0xC2BF` | `8000` | — | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x0669` | `0000`, `0D48` | `TEST_OBJEKT_40` | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0x06FF` | `0891` | `TEST_OBJEKT_190` | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0x0961` | `0009` | — | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0x4ED7` | `8000` | — | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0x4ED8` | `8000` | — | — | [log1.log](log1.log), [log3.log](log3.log) |
| `0x480` | `0x4ED9` | `8000` | — | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0xC1F1` | `0199`, `01A9` | — | — | [log1.log](log1.log), [log3.log](log3.log) |
| `0x480` | `0xC24C` | `8000` | — | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0xC24D` | `8000` | — | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0xC252` | `0000` | — | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0xC255` | `0003` | — | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0xC2C0` | `8000` | — | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0xC2C1` | `8000` | — | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0xC303` | `8000` | — | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0xFE09` | `00C8`, `00CC`, `00D1`, `00D3`, `00D4` | — | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0xFE1B` | `0000`, `0039`, `0064` | — | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0xFE1D` | `0002` | — | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0xFE1E` | `0000` | — | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0xFE4C` | `000E` | — | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x680` | `0x0662` | `0145` | `TEST_OBJEKT_33` | — | [log2.log](log2.log) |
| `0x680` | `0x06A4` | `0001` | `TEST_OBJEKT_99` | — | [log3.log](log3.log) |

### Mehrdeutig oder nur lokal benannt

| Empfänger | Register | Beobachtete Rohwörter | Upstream | Weitere lokale Namen | Altlog |
|---|---|---|---|---|---|
| `0x100` | `0x0013` | `01E0` | `EINSTELL_SPEICHERSOLLTEMP` | `SPEICHERSOLLTEMP_TAG`, `WW_KOMF_TEMP` | [log1.log](log1.log) |
| `0x100` | `0x0078` | `00C0` | `PUFFERTEMP_UNTEN1` | `PUFFERISTTEMP`, `PUFFERISTTEMPERATUR` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x010E` | `8000` | `HEIZKURVE` | `STEIGUNG_HK1` | [log1.log](log1.log) |
| `0x100` | `0x019A` | `000B` | `SOFTWARE_VERSION` | `FIRMWARE_VERSION` | [log2.log](log2.log) |
| `0x100` | `0x01AC` | `FFD8` | `BIVALENTPARALLELTEMPERATUR_HZG` | `BIVALENZTEMPERATUR_HZG` | [log1.log](log1.log) |
| `0x100` | `0x01AD` | `FFCE` | `BIVALENTPARALLELTEMPERATUR_WW` | `BIVALENZTEMPERATUR_WW` | [log1.log](log1.log) |
| `0x100` | `0x01AE` | `FF60` | `BIVALENZALTERNATIVTEMPERATUR_HZG` | `EINSATZGRENZE_HZG` | [log1.log](log1.log) |
| `0x100` | `0x01AF` | `FF38` | `BIVALENZALTERNATIVTEMPERATUR_WW` | `EINSATZGRENZE_WW` | [log1.log](log1.log) |
| `0x100` | `0x01C0` | `9000` | `FESTWERT` | `FESTWERTBETRIEB` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x01D5` | `0032` | `PUFFERSOLL` | `PUFFERSOLLTEMP`, `PUFFERSOLLTEMPERATUR` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x01D6` | `00A6`, `00A7`, `01D1`, `01D2`, `01DA` | `WPVORLAUFIST` | `VORLAUFTEMP` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x01D7` | `0032` | `HILFSKESSELSOLL` | `HKSOLLTEMP` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x0259` | `0000` | `LAUFZEIT_DHC1` | `LAUFZEIT_NHZ1` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x025A` | `0000` | `LAUFZEIT_DHC2` | `LAUFZEIT_NHZ2` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x0264` | `007A`, `0083`, `008C` | `TAUPUNKT_TEMP` | `TAUPUNKT_HK1` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x02CA` | `00C0` | `MATERIALNUMMER_HIGH` | `HKISTTEMP` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x02E2` | `8000` | `WE_KONFIGURATION`, `WP_WASSERVOLUMENSTROM` | `WAERMEPUMPEN_STATUS` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x03DC` | `00CB` | `DURCHFLUSSMENGE_SOLAR2_SOLL` | `GRENZE_KUEHLEN` | [log1.log](log1.log) |
| `0x100` | `0x05D7` | `8000` | `LEISTUNGSREDUZIERUNG_KUEHLEN` | `ZWISCHENEINSPRITZUNGSTEMP` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x0673` | `0000`, `0C25` | `VOLUMENSTROM_WPC7` | `TEST_OBJEKT_50`, `VOLUMENSTROM` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x0691` | `0000` | `ZEITINTERVALL` | `TEST_OBJEKT_80`, `WW_LEISTUNG_WINTER` | [log2.log](log2.log) |
| `0x100` | `0x06A1` | `8000` | `VORLAUFISTTEMP_WPC7` | `MOTORSPANNUNG`, `TEST_OBJEKT_96`, `VORLAUFISTTEMP` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x071C` | `0008` | `VERDICHTER_STARTS_K` | `LEISTUNG_VOLT_X1_16`, `TEST_OBJEKT_219` | [log1.log](log1.log) |
| `0x100` | `0x071D` | `0179` | `VERDICHTER_STARTS` | `FUNKTION_X1_17`, `TEST_OBJEKT_220` | [log1.log](log1.log) |
| `0x100` | `0x07A3` | `8000` | `REKUPERATORISTTEMP` | `REKUPERATORTEMPERATUR` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x07A6` | `0583`, `058E`, `08A8`, `08B3`, `08BF` | `ANZEIGE_HOCHDRUCK` | `DRUCK_HOCHDRUCK` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x07A7` | `04B6`, `04BA`, `04C1`, `04C5`, `04C9`, `058F`, `059E`, `05A2` | `ANZEIGE_NIEDERDRUCK` | `DRUCK_NIEDERDRUCK` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x07A9` | `8000` | `VERDAMPFERISTTEMP_KOMPENSIERT` | `VERDAMPFERTEMP` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x07CA` | `03E8` | `EXV_OEFFNUNGSGRAD` | `OEFFNUNGSGRAD_EXV` | [log2.log](log2.log) |
| `0x100` | `0x07F6` | `0091` | `VORSTEUER_OEFFNUNGSGRAD` | `VORSTEUER_OEFFNUNGSGRAD_EXV` | [log2.log](log2.log) |
| `0x100` | `0x07FC` | `3D04` | `LZ_VERD_1_HEIZBETRIEB` | `LAUFZEIT_VD_HEIZEN` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x0802` | `1A86` | `LZ_VERD_1_WW_BETRIEB` | `LAUFZEIT_VD_WW` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x0805` | `0107` | `LZ_DHC12` | `LAUFZEIT_NHZ1_2` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x0806` | `8000` | `STARTS_ABTAUUNG` | `STARTS_ABTAUEN` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x0807` | `0000`, `0001` | `ZEITDAUER_LETZTE_ABTAUUNG` | `ZEIT_ABTAUEN` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x0808` | `8000` | `ABTAUZEIT_VERD1` | `LAUFZEIT_VD_ABTAUEN` | [log1.log](log1.log) |
| `0x100` | `0x0833` | `0000`, `0039`, `003A` | `LUEFTERDREHZAHL` | `LUEFTERLEISTUNG_REL` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x091A` | `03A9` | `EL_AUFNAHMELEISTUNG_WW_TAG_WH` | `EL_ENERGIEAUFNAHME_WW_TAG_WH` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x091B` | `0001` | `EL_AUFNAHMELEISTUNG_WW_TAG_KWH` | `EL_ENERGIEAUFNAHME_WW_TAG_KWH` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x091C` | `013D` | `EL_AUFNAHMELEISTUNG_WW_SUM_KWH` | `EL_ENERGIEAUFNAHME_WW_SUM_KWH` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x091D` | `0009` | `EL_AUFNAHMELEISTUNG_WW_SUM_MWH` | `EL_ENERGIEAUFNAHME_WW_SUM_MWH` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x091E` | `00CC`, `017A` | `EL_AUFNAHMELEISTUNG_HEIZ_TAG_WH` | `EL_ENERGIEAUFNAHME_HEIZ_TAG_WH` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x091F` | `0002`, `0003` | `EL_AUFNAHMELEISTUNG_HEIZ_TAG_KWH` | `EL_ENERGIEAUFNAHME_HEIZ_TAG_KWH` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x0920` | `002F` | `EL_AUFNAHMELEISTUNG_HEIZ_SUM_KWH` | `EL_ENERGIEAUFNAHME_HEIZ_SUM_KWH` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x0921` | `000E` | `EL_AUFNAHMELEISTUNG_HEIZ_SUM_MWH` | `EL_ENERGIEAUFNAHME_HEIZ_SUM_MWH` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x0A00` | `0028` | `AUSSEN_FROSTTEMP` | `ANLAGEFROST`, `ANLAGENFROST` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x0A06` | `01A4` | `EINSTELL_SPEICHERSOLLTEMP2` | `WW_ECO_TEMP` | [log1.log](log1.log) |
| `0x480` | `0x019A` | `0006` | `SOFTWARE_VERSION` | `FIRMWARE_VERSION` | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0x01D6` | `00A6`, `00A7`, `00C1`, `00C2`, `00C3`, `00C5`, `01CF`, `01D0`, `01D1`, `01D2`, `01DA`, `01DC` | `WPVORLAUFIST` | `VORLAUFTEMP` | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0x025A` | `8000` | `LAUFZEIT_DHC2` | `LAUFZEIT_NHZ2` | [log3.log](log3.log) |
| `0x480` | `0x05D7` | `8000` | `LEISTUNGSREDUZIERUNG_KUEHLEN` | `ZWISCHENEINSPRITZUNGSTEMP` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x07A6` | `0583`, `058E`, `08A8`, `08B3`, `08BF` | `ANZEIGE_HOCHDRUCK` | `DRUCK_HOCHDRUCK` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x07A7` | `04B6`, `04BA`, `04C1`, `04C5`, `04C9`, `058F`, `059E`, `05A2` | `ANZEIGE_NIEDERDRUCK` | `DRUCK_NIEDERDRUCK` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x07A9` | `8000` | `VERDAMPFERISTTEMP_KOMPENSIERT` | `VERDAMPFERTEMP` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x07CA` | `03E8` | `EXV_OEFFNUNGSGRAD` | `OEFFNUNGSGRAD_EXV` | [log2.log](log2.log) |
| `0x480` | `0x07F3` | `003C` | `SOLLWERT_UEBERHITZUNG` | `SOLL_UEBERHITZUNG` | [log2.log](log2.log) |
| `0x480` | `0x07F6` | `0091` | `VORSTEUER_OEFFNUNGSGRAD` | `VORSTEUER_OEFFNUNGSGRAD_EXV` | [log2.log](log2.log) |
| `0x480` | `0x07FC` | `3D04` | `LZ_VERD_1_HEIZBETRIEB` | `LAUFZEIT_VD_HEIZEN` | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0x0802` | `1A86`, `1A8A` | `LZ_VERD_1_WW_BETRIEB` | `LAUFZEIT_VD_WW` | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0x0805` | `8000` | `LZ_DHC12` | `LAUFZEIT_NHZ1_2` | [log3.log](log3.log) |
| `0x480` | `0x0806` | `8000` | `STARTS_ABTAUUNG` | `STARTS_ABTAUEN` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x0807` | `0000`, `0048`, `0053` | `ZEITDAUER_LETZTE_ABTAUUNG` | `ZEIT_ABTAUEN` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x0808` | `8000` | `ABTAUZEIT_VERD1` | `LAUFZEIT_VD_ABTAUEN` | [log3.log](log3.log) |
| `0x480` | `0x0833` | `0000`, `0039`, `003A` | `LUEFTERDREHZAHL` | `LUEFTERLEISTUNG_REL` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x091A` | `03A9` | `EL_AUFNAHMELEISTUNG_WW_TAG_WH` | `EL_ENERGIEAUFNAHME_WW_TAG_WH` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x091B` | `0001` | `EL_AUFNAHMELEISTUNG_WW_TAG_KWH` | `EL_ENERGIEAUFNAHME_WW_TAG_KWH` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x091C` | `013D` | `EL_AUFNAHMELEISTUNG_WW_SUM_KWH` | `EL_ENERGIEAUFNAHME_WW_SUM_KWH` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x091D` | `0009` | `EL_AUFNAHMELEISTUNG_WW_SUM_MWH` | `EL_ENERGIEAUFNAHME_WW_SUM_MWH` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x091E` | `00CC`, `017A` | `EL_AUFNAHMELEISTUNG_HEIZ_TAG_WH` | `EL_ENERGIEAUFNAHME_HEIZ_TAG_WH` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x091F` | `0002`, `0003` | `EL_AUFNAHMELEISTUNG_HEIZ_TAG_KWH` | `EL_ENERGIEAUFNAHME_HEIZ_TAG_KWH` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x0920` | `002F` | `EL_AUFNAHMELEISTUNG_HEIZ_SUM_KWH` | `EL_ENERGIEAUFNAHME_HEIZ_SUM_KWH` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x0921` | `000E` | `EL_AUFNAHMELEISTUNG_HEIZ_SUM_MWH` | `EL_ENERGIEAUFNAHME_HEIZ_SUM_MWH` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0xFE07` | `0000`, `0029`, `003B`, `003C`, `003D`, `003E`, `003F`, `0042` | `INFOBLOCK_6` | `FROSTSCHUTZ` | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x500` | `0x0673` | `0000`, `0BF1`, `0C25`, `0C5A`, `0C8E`, `0CC3` | `VOLUMENSTROM_WPC7` | `TEST_OBJEKT_50`, `VOLUMENSTROM` | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x680` | `0x0013` | `01E0` | `EINSTELL_SPEICHERSOLLTEMP` | `SPEICHERSOLLTEMP_TAG`, `WW_KOMF_TEMP` | [log2.log](log2.log), [log3.log](log3.log) |
| `0x680` | `0x010E` | `0028` | `HEIZKURVE` | `STEIGUNG_HK1` | [log3.log](log3.log) |
| `0x680` | `0x01D7` | `0032` | `HILFSKESSELSOLL` | `HKSOLLTEMP` | [log3.log](log3.log) |
| `0x680` | `0x02CA` | `00C0`, `00DC` | `MATERIALNUMMER_HIGH` | `HKISTTEMP` | [log2.log](log2.log), [log3.log](log3.log) |
| `0x680` | `0x03DC` | `00C8` | `DURCHFLUSSMENGE_SOLAR2_SOLL` | `GRENZE_KUEHLEN` | [log3.log](log3.log) |
| `0x680` | `0x0673` | `0000`, `0BF1`, `0C25`, `0C5A`, `0C8E` | `VOLUMENSTROM_WPC7` | `TEST_OBJEKT_50`, `VOLUMENSTROM` | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x680` | `0x071C` | `0008` | `VERDICHTER_STARTS_K` | `LEISTUNG_VOLT_X1_16`, `TEST_OBJEKT_219` | [log2.log](log2.log) |
| `0x680` | `0x071D` | `017A`, `0180` | `VERDICHTER_STARTS` | `FUNKTION_X1_17`, `TEST_OBJEKT_220` | [log2.log](log2.log), [log3.log](log3.log) |
| `0x680` | `0x0A06` | `01A4` | `EINSTELL_SPEICHERSOLLTEMP2` | `WW_ECO_TEMP` | [log2.log](log2.log), [log3.log](log3.log) |
| `0x680` | `0x0A20` | `0001` | `BETRIEBS_STATUS_WPC7`, `SAMMEL_RELAISSTATUS` | `BETRIEBS_STATUS` | [log3.log](log3.log) |
| `0x700` | `0x01D6` | `00C2` | `WPVORLAUFIST` | `VORLAUFTEMP` | [log3.log](log3.log) |
| `0x700` | `0x091A` | `01DC`, `03A9` | `EL_AUFNAHMELEISTUNG_WW_TAG_WH` | `EL_ENERGIEAUFNAHME_WW_TAG_WH` | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x700` | `0x091B` | `0001`, `0002` | `EL_AUFNAHMELEISTUNG_WW_TAG_KWH` | `EL_ENERGIEAUFNAHME_WW_TAG_KWH` | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x700` | `0x091C` | `013D`, `0142` | `EL_AUFNAHMELEISTUNG_WW_SUM_KWH` | `EL_ENERGIEAUFNAHME_WW_SUM_KWH` | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x700` | `0x091D` | `0009` | `EL_AUFNAHMELEISTUNG_WW_SUM_MWH` | `EL_ENERGIEAUFNAHME_WW_SUM_MWH` | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x700` | `0x091E` | `00CC`, `015E`, `0179`, `0331`, `0349`, `0361` | `EL_AUFNAHMELEISTUNG_HEIZ_TAG_WH` | `EL_ENERGIEAUFNAHME_HEIZ_TAG_WH` | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x700` | `0x091F` | `0001`, `0002`, `0003` | `EL_AUFNAHMELEISTUNG_HEIZ_TAG_KWH` | `EL_ENERGIEAUFNAHME_HEIZ_TAG_KWH` | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x700` | `0x0920` | `002F`, `0034` | `EL_AUFNAHMELEISTUNG_HEIZ_SUM_KWH` | `EL_ENERGIEAUFNAHME_HEIZ_SUM_KWH` | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x700` | `0x0921` | `000E` | `EL_AUFNAHMELEISTUNG_HEIZ_SUM_MWH` | `EL_ENERGIEAUFNAHME_HEIZ_SUM_MWH` | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |

### Eindeutiger Tabellenname

| Empfänger | Register | Beobachtete Rohwörter | Upstream | Weitere lokale Namen | Altlog |
|---|---|---|---|---|---|
| `0x100` | `0x0003` | `01A4` | `SPEICHERSOLLTEMP` | — | [log1.log](log1.log) |
| `0x100` | `0x0004` | `8000` | `VORLAUFSOLLTEMP` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x0008` | `8000` | `RAUMSOLLTEMP_NACHT` | — | [log1.log](log1.log) |
| `0x100` | `0x000F` | `8000` | `VORLAUFISTTEMP` | — | [log1.log](log1.log) |
| `0x100` | `0x0014` | `8000` | `VERDAMPFERTEMP` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x0074` | `0001` | `EVU_SPERRE_AKTIV` | — | [log2.log](log2.log) |
| `0x100` | `0x025B` | `0000` | `GEBLAESEKUEHLUNG` | — | [log1.log](log1.log) |
| `0x100` | `0x025C` | `8000` | `VORLAUFSOLL_GEBLAESE` | — | [log1.log](log1.log) |
| `0x100` | `0x025F` | `0000`, `0001` | `FLAECHENKUEHLUNG` | — | [log1.log](log1.log) |
| `0x100` | `0x0260` | `00C3` | `VORLAUFSOLL_FLAECHE` | — | [log1.log](log1.log) |
| `0x100` | `0x0261` | `00C8` | `RAUMSOLL_FLAECHE` | — | [log1.log](log1.log) |
| `0x100` | `0x0262` | `8000` | `HYSTERESE_FLAECHE` | — | [log1.log](log1.log) |
| `0x100` | `0x0265` | `01F6`, `01FD`, `021E`, `021F`, `0220`, `0222` | `HEISSGAS_TEMP` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x0287` | `8000` | `KUEHLMODE` | — | [log1.log](log1.log) |
| `0x100` | `0x0288` | `8000` | `KUEHLDYNAMIK_FLAECHE` | — | [log1.log](log1.log) |
| `0x100` | `0x03A3` | `0001` | `HD_EVE_GRENZWERT_VND` | — | [log1.log](log1.log) |
| `0x100` | `0x03E3` | `8000` | `HF_FELDSTAERKE` | — | [log1.log](log1.log) |
| `0x100` | `0x063B` | `8000` | `KUEHLFUNKTION` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x063C` | `8000` | `SOLLDREHZAHL_VERDICHTER_1` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x063D` | `8000` | `SOLLDREHZAHL_VERDICHTER_2` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x063E` | `8000` | `ISTDREHZAHL_VERDICHTER_1` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x063F` | `8000` | `ISTDREHZAHL_VERDICHTER_2` | — | [log2.log](log2.log) |
| `0x100` | `0x0674` | `009F`, `00B3` | `DRUCK_HEIZKREIS` | `TEST_OBJEKT_51` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x0692` | `0001` | `TEST_OBJEKT_81` | `LEISTUNG_AUSLEGUNG_KUEHLEN` | [log2.log](log2.log) |
| `0x100` | `0x069E` | `022B` | `TEST_OBJEKT_93` | `VERDICHTERDREHZAHL` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x069F` | `8000` | `TEST_OBJEKT_94` | `MOTORSTROM` | [log1.log](log1.log) |
| `0x100` | `0x06A0` | `00A8`, `00A9`, `00D7`, `0103` | `TEST_OBJEKT_95` | `MOTORLEISTUNG` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x06A2` | `00A7`, `01D1`, `01DC` | `TEST_OBJEKT_97` | `INVERTERTEMPERATUR` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x06B1` | `8000` | `SPANNUNG_INVERTER` | `TEST_OBJEKT_112` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x06B2` | `8000` | `STROM_INVERTER` | `TEST_OBJEKT_113` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x06B4` | `8000` | `STROM_MOTOR` | `TEST_OBJEKT_115` | [log2.log](log2.log) |
| `0x100` | `0x06D9` | `00C5`, `00C6`, `00C8`, `00C9`, `0195` | `VERDICHTER_EINTRITTSTEMP` | `TEST_OBJEKT_152` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x06EB` | `0000`, `001E` | `ISTDREHZAHL_VERDICHTER` | `TEST_OBJEKT_170` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x06EC` | `0000`, `001E` | `SOLLDREHZAHL_VERDICHTER` | `TEST_OBJEKT_171` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x07F5` | `8000` | `ISTWERT_UEBERHITZUNG_REKUPERATOR_KUEHLEN` | — | [log2.log](log2.log) |
| `0x100` | `0x07FF` | `8000` | `LZ_VERD_1_KUEHLBETRIEB` | — | [log1.log](log1.log) |
| `0x100` | `0x0819` | `8000` | `DRUCK_ZWISCHENEINSPRITZUNG` | — | [log2.log](log2.log) |
| `0x100` | `0x081A` | `8000` | `UEBERHITZUNG_IST_ZWISCHENEINSPRITZUNG` | — | [log2.log](log2.log) |
| `0x100` | `0x081B` | `8000` | `V_OEFFNUNGSGRAD_ZWISCHENEINSPRITZUNG` | — | [log2.log](log2.log) |
| `0x100` | `0x081C` | `8000` | `EXV_OEFFNUNGSGRAD_ZWISCHENEINSPRITZUNG` | — | [log2.log](log2.log) |
| `0x100` | `0x0832` | `8000` | `ANZEIGE_MITTELDRUCK` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x090A` | `8000` | `STROMAUFNAHME_WE1_STUFE_1` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x090B` | `8000` | `STROMAUFNAHME_WE1_STUFE_2` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x0923` | `0000` | `WAERMEERTRAG_2WE_WW_TAG_KWH` | — | [log1.log](log1.log) |
| `0x100` | `0x0924` | `006F` | `WAERMEERTRAG_2WE_WW_SUM_KWH` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x0925` | `0000` | `WAERMEERTRAG_2WE_WW_SUM_MWH` | — | [log1.log](log1.log) |
| `0x100` | `0x0927` | `0000` | `WAERMEERTRAG_2WE_HEIZ_TAG_KWH` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x0928` | `00EA` | `WAERMEERTRAG_2WE_HEIZ_SUM_KWH` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x0929` | `0002` | `WAERMEERTRAG_2WE_HEIZ_SUM_MWH` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x092A` | `0233` | `WAERMEERTRAG_WW_TAG_WH` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x092B` | `0007` | `WAERMEERTRAG_WW_TAG_KWH` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x092C` | `01CF` | `WAERMEERTRAG_WW_SUM_KWH` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x092D` | `001C` | `WAERMEERTRAG_WW_SUM_MWH` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x092E` | `0338`, `03D5`, `03DA` | `WAERMEERTRAG_HEIZ_TAG_WH` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x092F` | `0014`, `001D` | `WAERMEERTRAG_HEIZ_TAG_KWH` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x0930` | `0070` | `WAERMEERTRAG_HEIZ_SUM_KWH` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x0931` | `003E` | `WAERMEERTRAG_HEIZ_SUM_MWH` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x0945` | `8000` | `P_ANTEIL_EXV_ZE` | — | [log2.log](log2.log) |
| `0x100` | `0x0946` | `8000` | `I_ANTEIL_EXV_ZE` | — | [log2.log](log2.log) |
| `0x100` | `0x0947` | `8000` | `D_ANTEIL_EXV_ZE` | — | [log2.log](log2.log) |
| `0x100` | `0x0A36` | `00A6`, `00A7`, `01D1`, `01D2`, `01DA` | `EINGANG14`, `FROSTSCHUTZTEMPERATUR` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x0A39` | `0207`, `0208`, `0209`, `020A`, `02A6`, `02A7`, `02C2`, `02C4` | `EINGANG17`, `OELSUMPFTEMP` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0x0AFF` | `FFF7` | `UNTERK_COND` | — | [log2.log](log2.log) |
| `0x100` | `0x4EA7` | `9000` | `MINTEMP` | — | [log1.log](log1.log) |
| `0x100` | `0xC1E6` | `8000` | `UMGEBUNGSTEMPERATUR_INVERTER` | — | [log2.log](log2.log) |
| `0x100` | `0xC1E7` | `8000` | `TEMPERATUR_INV_VERDICHTER` | — | [log2.log](log2.log) |
| `0x100` | `0xC212` | `002B` | `KUEHLEN_LEISTUNG` | — | [log1.log](log1.log) |
| `0x100` | `0xC281` | `8000` | `SOLLDREHZAHL_LUEFTER` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0xC283` | `8000` | `ISTDREHZAHL_LUEFTER` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x100` | `0xC2C2` | `8000` | `TEMPERATUR_INV_LUEFTER` | — | [log2.log](log2.log) |
| `0x100` | `0xC2C3` | `8000` | `OEFFNUNGSGRAD_BYPASSVENT` | — | [log2.log](log2.log) |
| `0x100` | `0xFDB2` | `0000` | `PUMPENZYKLEN` | — | [log1.log](log1.log) |
| `0x100` | `0xFDB6` | `8000` | `IMPULSRATE` | — | [log1.log](log1.log) |
| `0x301` | `0x01D2` | `0019` | `PUMPENSTATUS` | — | [log3.log](log3.log) |
| `0x480` | `0x0265` | `01F6`, `01FD`, `021E`, `021F`, `0220`, `0222` | `HEISSGAS_TEMP` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x0359` | `8000` | `HARDWARE_NUMMER` | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0x063B` | `0000`, `001E` | `KUEHLFUNKTION` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x063D` | `0000`, `001E` | `SOLLDREHZAHL_VERDICHTER_2` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x063F` | `00C5`, `00C6`, `00C8`, `00C9`, `0195` | `ISTDREHZAHL_VERDICHTER_2` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x06B1` | `8000` | `SPANNUNG_INVERTER` | `TEST_OBJEKT_112` | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x07A8` | `0000`, `0310` | `VERDICHTER` | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0x07FD` | `8000` | `LZ_VERD_2_HEIZBETRIEB` | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0x07FE` | `8000` | `LZ_VERD_1_2_HEIZBETRIEB` | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0x07FF` | `004F`, `0052`, `005A` | `LZ_VERD_1_KUEHLBETRIEB` | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0x0800` | `8000` | `LZ_VERD_2_KUEHLBETRIEB` | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0x0801` | `8000` | `LZ_VERD_1_2_KUEHLBETRIEB` | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0x0803` | `8000` | `LZ_VERD_2_WW_BETRIEB` | — | [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0x0804` | `8000` | `LZ_VERD_1_2_WW_BETRIEB` | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0x0809` | `8000` | `ABTAUZEIT_VERD2` | — | [log3.log](log3.log) |
| `0x480` | `0x081A` | `8000` | `UEBERHITZUNG_IST_ZWISCHENEINSPRITZUNG` | — | [log2.log](log2.log) |
| `0x480` | `0x081B` | `8000` | `V_OEFFNUNGSGRAD_ZWISCHENEINSPRITZUNG` | — | [log2.log](log2.log) |
| `0x480` | `0x081C` | `8000` | `EXV_OEFFNUNGSGRAD_ZWISCHENEINSPRITZUNG` | — | [log2.log](log2.log) |
| `0x480` | `0x0832` | `8000` | `ANZEIGE_MITTELDRUCK` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x0835` | `8000` | `SOLLWERT_UEBERHITZUNG_ZWISCHENEINSPRITZUNG` | — | [log2.log](log2.log) |
| `0x480` | `0x092A` | `0233` | `WAERMEERTRAG_WW_TAG_WH` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x092B` | `0007` | `WAERMEERTRAG_WW_TAG_KWH` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x092C` | `01CF` | `WAERMEERTRAG_WW_SUM_KWH` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x092D` | `001C` | `WAERMEERTRAG_WW_SUM_MWH` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x092E` | `0338`, `03D5` | `WAERMEERTRAG_HEIZ_TAG_WH` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x092F` | `0014`, `001D` | `WAERMEERTRAG_HEIZ_TAG_KWH` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x0930` | `0070` | `WAERMEERTRAG_HEIZ_SUM_KWH` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x0931` | `003E` | `WAERMEERTRAG_HEIZ_SUM_MWH` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x0945` | `8000` | `P_ANTEIL_EXV_ZE` | — | [log2.log](log2.log) |
| `0x480` | `0x0946` | `8000` | `I_ANTEIL_EXV_ZE` | — | [log2.log](log2.log) |
| `0x480` | `0x0947` | `8000` | `D_ANTEIL_EXV_ZE` | — | [log2.log](log2.log) |
| `0x480` | `0x0A36` | `00A6`, `00A7`, `00C1`, `00C2`, `00C3`, `00C5`, `01CF`, `01D0`, `01D1`, `01D2`, `01DA`, `01DC` | `EINGANG14`, `FROSTSCHUTZTEMPERATUR` | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x480` | `0x0A39` | `0207`, `0208`, `0209`, `020A`, `02A6`, `02A7`, `02C2`, `02C4` | `EINGANG17`, `OELSUMPFTEMP` | — | [log1.log](log1.log), [log2.log](log2.log) |
| `0x480` | `0x0AFF` | `FFF7` | `UNTERK_COND` | — | [log2.log](log2.log) |
| `0x480` | `0xFDF5` | `00A8`, `00A9`, `00C2`, `00C3`, `00C4`, `00D6`, `00D7`, `00D9`, `00DA`, `00DB`, `00FE`, `0102`, `0103`, `0104`, `0105` | `ANTILEGIONELLEN_ZEITPUNKT` | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x600` | `0x06AA` | `8000` | `KUEHLEN_EINGESCHALTET` | `TEST_OBJEKT_105` | [log3.log](log3.log) |
| `0x680` | `0x0003` | `01A4` | `SPEICHERSOLLTEMP` | — | [log3.log](log3.log) |
| `0x680` | `0x0008` | `00A0` | `RAUMSOLLTEMP_NACHT` | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x680` | `0x025F` | `0001` | `FLAECHENKUEHLUNG` | — | [log3.log](log3.log) |
| `0x680` | `0x0260` | `00B9` | `VORLAUFSOLL_FLAECHE` | — | [log3.log](log3.log) |
| `0x680` | `0x0261` | `00C8` | `RAUMSOLL_FLAECHE` | — | [log3.log](log3.log) |
| `0x680` | `0x0674` | `00B0`, `00B3`, `00B5` | `DRUCK_HEIZKREIS` | `TEST_OBJEKT_51` | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x680` | `0xC212` | `0028` | `KUEHLEN_LEISTUNG` | — | [log3.log](log3.log) |
| `0x700` | `0x092A` | `01F8`, `0233` | `WAERMEERTRAG_WW_TAG_WH` | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x700` | `0x092B` | `0007`, `0009` | `WAERMEERTRAG_WW_TAG_KWH` | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x700` | `0x092C` | `01CF`, `01EC` | `WAERMEERTRAG_WW_SUM_KWH` | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x700` | `0x092D` | `001C` | `WAERMEERTRAG_WW_SUM_MWH` | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x700` | `0x092E` | `00A0`, `0172`, `0313`, `0338`, `03B6`, `03D5` | `WAERMEERTRAG_HEIZ_TAG_WH` | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x700` | `0x092F` | `0010`, `0011`, `0014`, `001D` | `WAERMEERTRAG_HEIZ_TAG_KWH` | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x700` | `0x0930` | `0070`, `009F` | `WAERMEERTRAG_HEIZ_SUM_KWH` | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |
| `0x700` | `0x0931` | `003E` | `WAERMEERTRAG_HEIZ_SUM_MWH` | — | [log1.log](log1.log), [log2.log](log2.log), [log3.log](log3.log) |

Tabellenstand und lokale Quellen im [Registerhandbuch](CAN-Register.md#quellen-für-die-fortschreibung).
