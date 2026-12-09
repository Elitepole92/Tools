# Tools

Kleine Web-Tools, jeweils in einem eigenen Ordner. Reine statische Seiten ohne Build-Schritt, auslieferbar über GitHub Pages (Settings → Pages → Branch `main`, Ordner `/`).

## Familien-Wichteln (`wichteln/`)

Gemeinsame Wunschzettel für mehrere Familien: https://elitepole92.github.io/Tools/wichteln/

- Hauptmenü mit allen Runden; neue Runde starten, umbenennen oder aus dem Menü entfernen. Direktlink auf eine Runde: `…/wichteln/#<runden-id>`.
- In einer Runde ohne Anmeldung den eigenen Namen antippen oder eintragen, dann beliebig viele Wünsche hinzufügen: Freitext oder Link in ein Feld, optional ein Kommentar.
- Lässt sich als App auf den Home-Bildschirm legen (`icon-*.png`, `manifest.webmanifest`).
- Speicher: Firestore im Projekt `posmaster-1fb94`, per REST ohne Schlüssel. Index der Runden in `sync/vrzsr9en5wk2`, jede Runde in `sync/<runden-id>` (erste Runde: `hvfygadkm8jt`). Abgleich alle 12 s; Änderungen werden pro Eintrag zusammengeführt (neuester gewinnt).
- Wer den Link kennt, kann schreiben. Nicht öffentlich teilen.
- Gemeinsamer Code für Speicher und Abgleich: `wichteln/shared.js`.

### Wichtel-Admin (`wichteln/admin.html`)

https://elitepole92.github.io/Tools/wichteln/admin.html

- Beim ersten Öffnen einen Admin-Bereich anlegen; der Admin-Code (12 Zeichen) öffnet ihn auf anderen Geräten. Gespeichert in `sync/<admin-code>`.
- Wichtelgruppen mit Teilnehmern (Name, E-Mail, Partner).
- Auslosung: jeder bekommt eine andere Person. Optional ziehen sich Partner nicht gegenseitig, und niemand zieht dieselbe Person wie bei der letzten Auslosung der Gruppe.
- Bestätigen legt im Wunschzettel eine neue Runde mit allen Namen (und Budget) an.
- Benachrichtigung per E-Mail über EmailJS (Service-ID, Template-ID und Public Key werden nur im Browser gespeichert, Vorlage mit `{{to_email}}`, `{{subject}}`, `{{message}}`), oder einzeln über das Mail-Programm.

## Einkaufsliste (`einkaufsliste/`)

Web-Version der Einkaufslisten-App zum Testen: https://elitepole92.github.io/Tools/einkaufsliste/

- Artikel eintippen, auch mehrere auf einmal („Milch, Brot und 6 Eier“, „2 kg Äpfel“). Warengruppe wird erraten und pro Artikel gemerkt.
- Autovervollständigung ab 2 Buchstaben: eigene Artikel zuerst, dazu rund 250 gängige Artikel (`COMMON_RAW`) mit passender Gruppe. Ergänzt auch den letzten Teil einer Mehrfach-Eingabe samt Menge.
- Läden mit eigenem Laufweg (Reihenfolge der Warengruppen), Vorlagen mit typischem Laufweg für Lidl, Rewe und Penny. Die Liste sortiert sich nach dem gewählten Laden, oben die Route mit den Stationen.
- Abhaken („Im Wagen“), Abgehakte entfernen, Einträge bearbeiten, Rückgängig.
- Verschieben per Drag & Drop am Griff (≡) rechts: Eintrag hängt am Finger, die anderen rutschen weich zur Seite; auch in eine andere Gruppe (wird gemerkt).
- Löschen per Wischen nach links (kurz oder halb: Knopf „Löschen“, weit oder mit Schwung: sofort). Touch-Events statt Pointer-Events für zuverlässiges Wischen auf dem iPhone.
- Abhaken mit Animation; umsortiert wird erst nach kurzer Pause. Haptik auf Android (Vibration) und iPhone ab iOS 18 (über einen versteckten Schalter).
- Warengruppen umbenennen, sortieren, anlegen, löschen.
- Speicher: nur lokal im Browser (`localStorage`, Schlüssel `einkaufsliste.v1`), kein Abgleich zwischen Geräten. Übertragen per „Daten sichern“ (Text kopieren/einfügen).
- Artikel per Link hinzufügen: `…/einkaufsliste/?add=Milch%20und%20Brot` (z. B. aus einem Kurzbefehl).
- Home-Bildschirm-fähig und offline nutzbar (`manifest.webmanifest`, `sw.js`).

## Companion-Taste (`companion-taste/`) – App für den M5StickS3

Löst per Tastendruck Buttons in **Bitfocus Companion** aus – kabellos übers WLAN.
Läuft als App im [Stick-Launcher](https://github.com/Elitepole92/stick-launcher)
(dort *Updates suchen* → *Companion-Taste*).

| Taste | Funktion |
|---|---|
| **A kurz** | Companion-Button 1 |
| **B kurz** | Companion-Button 2 |
| **A lang** | Companion-Button 3 |
| **B lang** | Menü: Einrichten, Verbindung testen, Apps, Ausschalten |

- Die Tasten wirken **auch bei ausgeschaltetem Display sofort**. Nach jedem Druck blitzt die
  Kachel grün (Companion hat angenommen) oder rot (Fehler, Grund steht unten).
- **Einrichten:** Menü → *Einrichten* → am Handy ins WLAN `Companion-Setup` → WLAN der
  Veranstaltung, IP des Companion-Rechners und die drei Buttons eintragen
  (Seite / Zeile / Spalte, wie in Companion am Button angezeigt, z. B. 1/0/3).
- **Protokoll:** HTTP (Port 8000, `POST /api/location/<Seite>/<Zeile>/<Spalte>/press`) oder
  UDP (Port 51235, `LOCATION <Seite>/<Zeile>/<Spalte> PRESS`, muss in Companion unter
  *Settings → Protocols* eingeschaltet werden). HTTP meldet zurück, ob es geklappt hat.
- Display aus nach 30 s, Tiefschlaf nach 30 min ohne Tastendruck (A/B weckt).
- Firmware: `companion-taste/firmware/companion/`. Bei jedem Push baut GitHub Actions sie
  und legt sie ins Release `companion-firmware` (dort holt sie der Launcher).
  Für ein Update die Version in `companion-taste/firmware/companion/VERSION` erhöhen.
