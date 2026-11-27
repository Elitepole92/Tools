# Tools

Kleine Web-Tools, jeweils in einem eigenen Ordner. Reine statische Seiten ohne Build-Schritt, auslieferbar über GitHub Pages (Settings → Pages → Branch `main`, Ordner `/`).

## Familien-Wichteln (`wichteln/`)

Gemeinsamer Wunschzettel für die Familie: https://elitepole92.github.io/Tools/wichteln/

- Ohne Anmeldung: Name antippen oder neu eintragen, dann beliebig viele Wünsche hinzufügen (Wunsch, Link, Kommentar).
- Lässt sich als App auf den Home-Bildschirm legen (Symbol: `icon-*.png`, `manifest.webmanifest`).
- Alle sehen und bearbeiten alles; Löschen und Entfernen fragen vorher nach. Das Budget steht oben im Kopf.
- Speicher: Firestore-Dokument `sync/hvfygadkm8jt` im Firebase-Projekt `posmaster-1fb94`, per REST ohne Schlüssel. Abgleich alle 12 s und beim Zurückkehren zur Seite; Änderungen werden pro Eintrag zusammengeführt (neuester gewinnt).
- Wer den Link kennt, kann schreiben. Nicht öffentlich teilen.
