# Tools

Kleine Web-Tools, jeweils in einem eigenen Ordner. Reine statische Seiten ohne Build-Schritt, auslieferbar über GitHub Pages (Settings → Pages → Branch `main`, Ordner `/`).

## Familien-Wichteln (`wichteln/`)

Gemeinsame Wunschzettel für mehrere Familien: https://elitepole92.github.io/Tools/wichteln/

- Hauptmenü mit allen Runden; neue Runde starten, umbenennen oder aus dem Menü entfernen. Direktlink auf eine Runde: `…/wichteln/#<runden-id>`.
- In einer Runde ohne Anmeldung den eigenen Namen antippen oder eintragen, dann beliebig viele Wünsche hinzufügen: Freitext oder Link in ein Feld, optional ein Kommentar.
- Lässt sich als App auf den Home-Bildschirm legen (`icon-*.png`, `manifest.webmanifest`).
- Speicher: Firestore im Projekt `posmaster-1fb94`, per REST ohne Schlüssel. Index der Runden in `sync/vrzsr9en5wk2`, jede Runde in `sync/<runden-id>` (erste Runde: `hvfygadkm8jt`). Abgleich alle 12 s; Änderungen werden pro Eintrag zusammengeführt (neuester gewinnt).
- Wer den Link kennt, kann schreiben. Nicht öffentlich teilen.
