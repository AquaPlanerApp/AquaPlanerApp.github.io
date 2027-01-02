# Spiele

Alle Spiele, gehostet über GitHub Pages unter https://aquaplanerapp.github.io/

| Ordner | Spiel | Status |
|---|---|---|
| `monsterfaenger/` | Monsterfänger | Live, auch als Android-App im Play Store |
| `golem-master/` | Golem Master – Schmiede- und Kampfspiel (PWA, Play-Store-Vorbereitung in `golem-master/store/`) | Neu |
| `choo-chomp/` | Choo Chomp – 3D-Zugspiel im Querformat (PWA, installierbar über Chrome) | Neu |
| `lindental/` | Lindental: Railway Adventures – Eisenbahn-Abenteuer im Querformat (PWA, installierbar über Chrome) | Testversion |

## Website (Hauptordner)

- `index.html`: Startseite mit allen Spielen (enthält den AdSense-Code)
- `ratgeber/monsterfaenger.html`: ausführlicher Monsterfänger-Ratgeber
- `ueber-uns.html`, `impressum.html`, `datenschutz.html`, gemeinsames `style.css`
- `ads.txt`: AdSense-Freigabe, muss im Hauptordner bleiben

## Wichtig

- `monsterfaenger/` darf **nicht** umbenannt oder verschoben werden: Die Play-Store-App (`io.github.aquaplanerapp.monsterfaenger`) lädt das Spiel von genau dieser Adresse.
- `.well-known/assetlinks.json` muss im Hauptordner bleiben, sonst verliert die Android-App die Verknüpfung zur Webseite.
- Jedes Spiel bekommt einen eigenen Ordner direkt im Hauptordner, mit eigenem `manifest.json`, `sw.js`, `datenschutz.html` und `impressum.html`.
