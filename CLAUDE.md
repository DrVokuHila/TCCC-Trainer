# TCCC Trainer – Hinweise für Claude

Test-Web-App zum Üben taktischer Verwundetenversorgung (TCCC, MARCH) auf dem Handy. Inhalt der Testversion: Nadeldekompression (NDC) mit 3D-Brustkorb, Lernkarten (wie Anki, mit Prüfungsdatum), 9-Liner-MEDEVAC-Trainer.

## Zusammenarbeit
- Auf Deutsch antworten. Der Auftraggeber (Hauke) programmiert nicht: einfach erklären, Schritte selbst ausführen statt Anleitungen zu geben.
- Medizinische Inhalte sind noch nicht fachlich abgenommen. Fachliche Aussagen nie still ändern, sondern Änderungen ausdrücklich nennen.
- Zielgruppe: Soldaten vom Rekruten bis zum Arzt (Lernstufen ASM, CLS, CMC, CPP).

## Aufbau
- Reine statische Seite, kein Server, kein npm. GitHub Pages veröffentlicht Branch `main` (Ordner `/`) unter https://drvokuhila.github.io/TCCC-Trainer/ (Groß-/Kleinschreibung im Pfad zählt).
- `index.html` lädt `lib/` (React 18, three.js r149, fremder Code, nicht bearbeiten) und `dc-lite.js`, das die Bildschirme in `screens/` darstellt.
- `screens/*.dc.html` werden NICHT von Hand bearbeitet: Quelle ist der Design-Entwurf (Kopie in `tools/src/`), Anpassungen für die Testversion in `tools/patch_main.py` und `tools/build.py`. Nach Änderungen: `python3 tools/build.py`.
- NDC-Lernpfad (Übersicht, Verstehen, Erkennen, Ort finden, Ablauf, Kurz-Quiz): Texte in `tools/src/Ndc.dc.html`, Film mit Zeichnung und Kapiteltexten in `tools/src/NdcFilm.dc.html`. Die 3D-Übung selbst steckt in `Main.dc.html`.
- `assets/thorax.glb`: 3D-Modell aus BodyParts3D (CC BY-SA 2.1 JP). Lizenzhinweis in `assets/LIZENZ-3D-MODELL.md` muss bleiben.
- Lernstand liegt nur im `localStorage` des Geräts.

## Prüfen
- `node tools/smoke.js` öffnet Start, Lernkarten, 9-Liner und NDC in einem Handy-Browser und meldet Skriptfehler; Bilder in `tools/shots/`. Vor jedem Commit laufen lassen (Skill `/testen`).
