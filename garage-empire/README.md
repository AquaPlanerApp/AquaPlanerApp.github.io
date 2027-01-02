# Garage Empire – Idle Car Tycoon

3D-Idle-Spiel im Hochformat. Läuft ohne Build-Schritt direkt über GitHub Pages: `https://aquaplanerapp.github.io/garage-empire/`

## Inhalt von Version 1 (Vertical Slice)

- 3D-Vorstadt mit Verkehr, Passanten, Bäumen und Werkstattgebäude
- 3 Etagen: Basic Garage, Tire Center, Detailing Center (zwei davon freischaltbar), je 4 Stationen mit 3 sichtbaren Ausbaustufen
- 20 Fahrzeuge mit eigener Karosserie in 7 Seltenheitsstufen, Album mit drehbarer 3D-Ansicht
- Mechaniker (einstellen, verbessern, Outfits), Kunden, Einnahmen, Offline-Einnahmen
- 3 Minispiele: Autowäsche, Perfektes Timing, Überraschungs-Lieferung
- Aufgaben, Erfolge, Tagesgeschenk, Deutsch/Englisch, Geräusche und Musik getrennt abschaltbar
- Kurzes Tutorial zum Mitmachen mit Opa Kalle (`js/ui/tutorial.js`), überspringbar, in den Einstellungen erneut abspielbar
- Speichert automatisch im `localStorage` unter `garage-empire-save-v1`

## Noch nicht enthalten

- Etagen 3 bis 6 (Tuning, Supercar, Hypercar, Private Sammlung)
- Standorte 2 bis 8: auf der Weltkarte sichtbar und als „In Entwicklung“ gekennzeichnet
- Minispiele Paint Job, Wheel Match, Car Parking
- Werkstattdekoration
- Werbung und Echtgeldkäufe: bewusst nicht eingebaut. Vorher Google-Play-Familienrichtlinien und Datenschutz klären.

## Aufbau

| Pfad | Inhalt |
|---|---|
| `js/data/vehicles.js` | Fahrzeuge als Daten. Neues Auto = neuer Eintrag |
| `js/data/stations.js` | Etagen, Stationen, Preise |
| `js/data/layout.js` | Maße der Spielwelt |
| `js/gfx/carFactory.js` | baut aus den Fahrzeugdaten die 3D-Karosserie |
| `js/gfx/rigs.js` | Stationen mit Ausbaustufen und Arbeitsanimation |
| `js/gfx/building.js`, `world.js`, `people.js`, `fx.js` | Gebäude, Umgebung, Figuren, Partikel |
| `js/game/sim.js` | Ablauf von Kunden und Mechanikern |
| `js/game/economy.js`, `goals.js` | Rechenregeln, Aufgaben, Erfolge |
| `js/minigames/minigames.js` | Minispiele |
| `js/ui/ui.js`, `icons.js`, `css/style.css` | Oberfläche |
| `js/core/` | Spielstand, Sprache, Audio |

## Pflege

- Nach jeder Änderung in `sw.js` die Version `garageempire-vN` hochzählen. Neue Dateien dort in `CORE` eintragen.
- Lokal testen: im Ordner `python3 -m http.server` starten und im Browser öffnen. `index.html#dev` stellt `GE` (Spiel) und `GES` (Spielstand) in der Konsole bereit.
- Android: wie Monsterfänger als Trusted Web Activity verpackbar. Dafür muss der neue Paketname zusätzlich in `/.well-known/assetlinks.json` stehen.

Three.js: MIT-Lizenz (`lib/THREE-LICENSE.txt`). Schriften Lilita One und Rubik: SIL OFL 1.1 (`fonts/`).
