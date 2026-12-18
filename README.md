# TCCC Trainer – Testversion

Web-App zum Üben für TCCC (Tactical Combat Casualty Care) auf dem Handy.
Diese Testversion enthält: Nadeldekompression (NDC) mit 3D-Brustkorb, Lernkarten (Wiederholen wie Anki, mit Prüfungsdatum) und den 9-Liner-MEDEVAC-Trainer.

- Kein Server, keine Anmeldung. Der Lernstand bleibt im Browser des jeweiligen Geräts.
- Inhalte sind noch nicht fachlich abgenommen.

## Aufbau

- `index.html` lädt React und `dc-lite.js` und zeigt die Bildschirme aus `screens/`.
- `screens/Main.dc.html` und `screens/Karteikarten.dc.html` stammen aus dem Design-Entwurf und werden mit einem Bau-Skript für die Testversion angepasst.
- `lib/`: React 18.3.1 (MIT), three.js r149 (MIT).

## Lizenzen

3D-Modell `assets/thorax.glb`: BodyParts3D, (c) The Database Center for Life Science licensed under CC Attribution-Share Alike 2.1 Japan. Verändert (zugeschnitten, vereinfacht, Lernflächen ergänzt). Das veränderte Modell steht unter derselben Lizenz. Details: `assets/LIZENZ-3D-MODELL.md`.
