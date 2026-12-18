# Quellen und Lizenzen – 3D-Thoraxmodell (NDC-Lernmodell)

Stand: 15.12.2026 · Gilt für `thorax.glb` und `structures.json`

## 1. Woher kommt das 3D-Modell?

Alle Knochen-, Muskel-, Haut- und Lungenoberflächen im Modell stammen aus **BodyParts3D**:

- **Datensatz:** BodyParts3D, Version 3.0 (Ausgabe `20110915`), männliches Modell
- **Bezugsquelle:** GitHub-Spiegel https://github.com/Kevin-Mattheus-Moerman/BodyParts3D (dort als STL-Dateien, aus den Original-OBJ-Dateien umgewandelt)
- **Herausgeber:** The Database Center for Life Science (DBCLS), Japan
- **Lizenz:** Creative Commons Namensnennung – Weitergabe unter gleichen Bedingungen 2.1 Japan (**CC BY-SA 2.1 JP**), https://creativecommons.org/licenses/by-sa/2.1/jp/
- **Vorgeschriebene Namensnennung (wörtlich):**

  > BodyParts3D, (c) The Database Center for Life Science licensed under CC Attribution-Share Alike 2.1 Japan

- **Wissenschaftliche Quelle:** Mitsuhashi N, Fujieda K, Tamura T, Kawamoto S, Takagi T, Okubo K. BodyParts3D: 3D structure database for anatomical concepts. *Nucleic Acids Res.* 2009;37(Database issue):D782-5. doi:10.1093/nar/gkn613
- **Archiv-DOI des Datensatzes:** 10.18908/lsdba.nbdc00837-000

## 2. Was bedeutet „Weitergabe unter gleichen Bedingungen" (Share-Alike) für uns?

In einfachen Worten:

1. **Namensnennung ist Pflicht.** Der Text aus Abschnitt 1 muss in der App sichtbar sein – im Bildschirm **„Quellen"** (Textvorschlag siehe Abschnitt 6).
2. **Die Modelldateien bleiben „offen".** Wir haben die Originalgeometrie verändert (zugeschnitten, vereinfacht, umbenannt, zusätzliche Lernflächen abgeleitet). Wenn wir `thorax.glb` oder andere daraus abgeleitete Modelldateien **weitergeben** (z. B. weil die Datei in der Web-App herunterladbar ist oder in der Apple-App steckt), müssen diese Dateien wieder unter **derselben Lizenz** (CC BY-SA 2.1 JP oder eine kompatible spätere BY-SA-Version) stehen. Jeder darf sie dann unter diesen Bedingungen weiterverwenden.
3. **Der App-Code ist nicht betroffen.** Der Programmcode der App (Viewer, Bedienoberfläche, Logik) ist ein eigenes Werk und darf unter beliebiger Lizenz stehen – auch geschlossen/kommerziell. Share-Alike betrifft nur das 3D-Modell selbst.
4. **Änderungen kennzeichnen.** Es muss erkennbar sein, dass das Modell gegenüber dem Original verändert wurde (siehe Abschnitt 4).
5. **Keine Zusatzsperren.** Die Modelldatei darf nicht mit technischen Sperren (DRM) versehen werden, die die Lizenzrechte der Nutzer aushebeln.

## 3. Prüfung: Steht BodyParts3D inzwischen unter CC BY 4.0?

Im Projektbrief steht, BodyParts3D sei unter CC BY 4.0 lizenziert. Das wurde am 15.12.2026 geprüft:

**Was bestätigt wurde:**
- Die offizielle Beschreibungsseite der aktuellen Ausgabe (`dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/README_e.html`, Release 4.0, Lizenzabschnitt aktualisiert am 25.02.2025) nennt laut abgerufener (zwischengespeicherter) Kopie: *„The license for this database is specified in the Creative Commons Attribution 4.0 International."* mit der Namensnennung *„BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International"*.
- Auch die offizielle Seite der von uns genutzten Ausgabe `20110915` (Version 3.0) nennt in der abgerufenen Kopie inzwischen *„Creative Commons Attribution 4.0 International (CC BY 4.0)"* für die gesamte Datenbank.
- Ein anderes Projekt (human-atlas, GitHub) dokumentiert ebenfalls: BodyParts3D 4.0 steht unter CC BY 4.0; ältere Hinweise auf CC BY-SA 2.1 JP in den Dateien seien überholt.

**Was nicht bestätigt werden konnte:**
- Die offiziellen Server (`dbarchive.biosciencedbc.jp`, `lifesciencedb.jp`) waren aus unserer Arbeitsumgebung **nicht direkt erreichbar** (Netzwerksperre). Die Aussagen oben beruhen auf zwischengespeicherten Kopien eines Suchdienstes, nicht auf einem eigenen Live-Abruf. Die eigentliche Lizenzseite (`/en/bodyparts3d/lic.html`) konnte nicht gelesen werden.
- Der von uns genutzte GitHub-Spiegel nennt weiterhin **CC BY-SA 2.1 JP** (Stand seiner Erstellung).

**Entscheidung für v1:** Wir bleiben **vorsichtshalber bei CC BY-SA 2.1 JP** und der zugehörigen Namensnennung. Das ist die strengere Variante; wer sie einhält, verstößt auch gegen CC BY 4.0 nicht. **Empfehlung:** Die Lizenzseite https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html einmal selbst im Browser öffnen, Bildschirmfoto mit Datum ablegen. Bestätigt sie CC BY 4.0 auch für Version 3.0, kann die Share-Alike-Pflicht später entfallen (Namensnennung dann gemäß CC BY 4.0).

## 4. Was haben wir selbst verändert bzw. erzeugt?

Aus BodyParts3D übernommen und bearbeitet (zugeschnitten, ausgedünnt, umbenannt, in Meter und Y-oben umgerechnet; Arme an der Schulter abgeschnitten):
Rippen, Rippenknorpel, Brustbein, Schlüsselbeine, Schulterblätter, Brustwirbel, Haut, Brust-/Schulter-/Rückenmuskeln, Zwischenrippenmuskeln.

**Eigene abgeleitete Darstellungen** – *„vereinfachte Lern-Darstellung, abgeleitet aus BodyParts3D-Geometrie"*. Diese Strukturen sind **nicht** anatomisch exakt, sondern schematische Lernhilfen:

| Struktur | Node-IDs | Wie entstanden |
|---|---|---|
| Unterhautgewebe | `subcutaneous_fat` | nach innen versetzte Hülle der Haut |
| Interkostalräume | `intercostal_space_01_left` … `_11_right` | Auswahlflächen zwischen Rippe n und n+1 |
| Interkostalnerven | `intercostal_nerve_01_left` … `_11_right` | schematische Röhren in der Rippenfurche |
| Interkostalarterien und -venen | `intercostal_artery_NN_side`, `intercostal_vein_NN_side` | schematische Röhren, Reihenfolge von oben V-A-N |
| Pleura parietalis | `parietal_pleura_left/right` | Lungenoberfläche nach außen versetzt |
| Pleura visceralis | `visceral_pleura_left/right` | Lungenoberfläche aus BodyParts3D |
| TCCC-Landmarken | `tccc_ndc_mcl_ics2_left/right`, `tccc_ndc_aal_ics5_left/right` | eigene Markierungsscheiben auf der Haut |

Da diese Darstellungen aus BodyParts3D-Geometrie abgeleitet sind, gelten für sie dieselben Lizenzbedingungen wie für das übrige Modell. Pro Struktur sind Quelle, Lizenz und „vereinfacht ja/nein" zusätzlich in `structures.json` bzw. in den Metadaten (`extras`) der GLB-Datei vermerkt.

## 5. Geprüfte, aber in v1 nicht verwendete Quellen

- **Z-Anatomy** (https://github.com/Z-Anatomy) – Lizenz CC BY-SA 4.0. Nicht verwendet.
- **Open Anatomy 3D** (https://github.com/MervinR07/open-anatomy-3d) – Modelllizenz laut Projekt CC BY 4.0. Nicht verwendet.

Falls diese später eingebunden werden, sind ihre Namensnennungen hier und im Quellen-Bildschirm zu ergänzen.

## 6. Textvorschlag für den Bildschirm „Quellen" in der App

Zum Einfügen:

> **3D-Anatomie:** BodyParts3D, (c) The Database Center for Life Science licensed under CC Attribution-Share Alike 2.1 Japan (https://creativecommons.org/licenses/by-sa/2.1/jp/). Mitsuhashi N et al., Nucleic Acids Res. 2009;37:D782-5, doi:10.1093/nar/gkn613; Datensatz doi:10.18908/lsdba.nbdc00837-000. Das Modell wurde verändert: zugeschnitten, vereinfacht und um schematische Lern-Darstellungen (Unterhautgewebe, Interkostalräume, -nerven, -gefäße, Pleura) ergänzt. Das veränderte Modell steht unter derselben Lizenz.
>
> **NDC-Landmarken:** Tactical Combat Casualty Care (TCCC) Guidelines, 01 May 2026, S. 4. Lern- und Visualisierungsmodell – kein Medizinprodukt, keine Behandlungsanweisung.

## 7. TCCC-Referenz und fachliche Prüfung

- Die Landmarken „2. Interkostalraum – Medioklavikularlinie" und „5. Interkostalraum – vordere Axillarlinie" beruhen auf: *Tactical Combat Casualty Care (TCCC) Guidelines*, 01 May 2026, PDF-Seite 4. Dies ist keine Bundeswehr-Dienstvorschrift.
- Die Landmarken sind links und rechts angelegt, aber als **nicht klinisch bestätigt** gekennzeichnet (`clinically_confirmed: false`, `review_status: "ungeprueft"`).
- **Wichtig:** Anatomie, vereinfachte Strukturen und TCCC-Landmarken müssen **vor jeder Verwendung in der Ausbildung** von einer qualifizierten medizinischen Ausbilderin bzw. einem qualifizierten medizinischen Ausbilder geprüft und freigegeben werden. Das Modell ist eine räumliche Lernhilfe und ersetzt keine autorisierte TCCC-Ausbildung.
