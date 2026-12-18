---
name: testen
description: Prüft die TCCC-App im Handy-Browser (Start, Lernkarten, 9-Liner, NDC) auf Fehler und zeigt Bildschirmfotos. Vor jedem Commit oder wenn gefragt wird, ob die App noch läuft.
---
1. `node tools/smoke.js` ausführen.
2. Bei `FEHLER`: Ursache suchen und beheben, dann erneut ausführen.
3. Die Bilder in `tools/shots/` ansehen und kurz auf Deutsch sagen, ob alle vier Bildschirme richtig aussehen.
