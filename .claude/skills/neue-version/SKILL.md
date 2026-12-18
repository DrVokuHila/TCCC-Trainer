---
name: neue-version
description: Bringt Änderungen am Design-Entwurf in die Test-Web-App und veröffentlicht sie über einen Pull Request.
disable-model-invocation: true
---
1. Neue Entwurfs-Dateien (Main.dc.html, Karteikarten.dc.html) nach `tools/src/` kopieren, falls vorhanden.
2. `python3 tools/build.py` ausführen. Bricht es mit "nicht gefunden" ab, hat sich der Entwurf an dieser Stelle geändert: `tools/patch_main.py` bzw. `tools/build.py` passend anpassen.
3. Skill `/testen` ausführen.
4. Auf einem eigenen Branch committen und einen Pull Request nach `main` öffnen. Erst nach dem Zusammenführen ist die neue Version live.
5. Hauke in einfachen Worten sagen, was sich für die Nutzer ändert.
