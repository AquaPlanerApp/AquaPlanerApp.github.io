# Golem Crawler – Play-Store-Texte und Anleitung

## App-Name (max. 30 Zeichen)
Golem Crawler: Schmiede & Kampf

## Kurzbeschreibung (max. 80 Zeichen)
Baue Erz ab, schmiede epische Waffen und kämpfe mit deinem Golem gegen Bosse!

## Vollständige Beschreibung
Werde zum Golem Crawler!

Dein Golem ist noch klein und schwach – aber das ändert sich schnell. Lass Miner ganz von allein Erz abbauen, schmiede daraus Waffen und Rüstungen und schick deinen Golem in spannende Kämpfe.

⛏ ENTSPANNT ABBAUEN
Kaufe Miner, verbessere deine Spitzhacke und grabe immer tiefer: Kupfer, Eisen, Silber, Gold und Mithril. Auch wenn du offline bist, wird weiter gegraben.

🔨 SCHMIEDEN MIT GLÜCK UND GESCHICK
26 Baupläne, 14 Erze, ein Schmelzofen und 30 Seltenheiten von Gewöhnlich bis Digga: Schwerter, Äxte, Katanas, Hämmer, Sensen, Dreizacke, Schilde, Helme und Rüstungen. Je besser deine Erze und dein Timing am Amboss, desto seltener das Teil – von Gewöhnlich bis Legendär.

⚔ ECHTE 2D-KÄMPFE
Angreifen, schwer zuschlagen, blocken, ausweichen. Perfekte Blocks lösen Konter aus, jede Waffenart hat einen eigenen Spezialangriff. Bosse speien Feuer, spinnen Netze, frieren dich ein oder verschwinden in den Schatten.

🌍 6 WELTEN VOLLER BOSSE
Felsenhöhle, Lavagrube, Eiskluft, Kristallnest, Pilzgrotte und Schattenschlund – jede Welt mit eigenen Gegnern und einem Endboss. Danach warten der endlose Turm und die Arena.

🐾 BEGLEITER
Funki der Feuer-Salamander, Glitzer die Heil-Fee, Kiesel der Mini-Golem und Schnuffel der Maulwurf kämpfen an deiner Seite.

🎁 KISTEN, AUFTRÄGE UND ERFOLGE
Tägliche Geschenke, Aufträge, Erfolge, Talente, Golem-Skins und der Golem-Pass.

Ohne Konto, ohne Internetzwang. Dein Spielstand bleibt auf deinem Gerät.

## Kategorie
Spiele → Rollenspiel (alternativ: Action)

## Tags / Stichworte
Schmiede, Golem, Idle, Kampf, Bosse, RPG, Offline

## Grafiken in diesem Ordner
- icon-512.png – App-Symbol (512 × 512)
- feature-1024x500.png – Vorstellungsgrafik
- screen-1.png bis screen-5.png – Handy-Screenshots (1080 × 1920)

## Links für die Play Console
- Spiel: https://aquaplanerapp.github.io/golem-master/
- Datenschutz: https://aquaplanerapp.github.io/golem-master/datenschutz.html

## Altersfreigabe (Fragebogen)
Fantasy-Gewalt ohne Blut gegen Monster → voraussichtlich USK 6 / PEGI 7.
Achtung: Sobald echte In-App-Käufe drin sind, im Fragebogen „In-App-Käufe“ angeben.

## So wird daraus eine App (wie beim Monsterfänger)
1. https://www.pwabuilder.com öffnen und `https://aquaplanerapp.github.io/golem-master/` eingeben.
2. „Package for stores“ → Android → Package-ID: `io.github.aquaplanerapp.golemmaster`.
3. Signierschlüssel: einen NEUEN Schlüssel erzeugen lassen und gut aufheben (nicht den vom Monsterfänger überschreiben).
4. Die .aab-Datei in der Play Console als neue App hochladen.
5. Der SHA-256-Fingerabdruck der neuen App muss zusätzlich in `/.well-known/assetlinks.json` eingetragen werden – als ZWEITER Eintrag, der Monsterfänger-Eintrag bleibt unverändert. Sonst zeigt die App oben eine Adressleiste.

## Echtes Geld (später)
Der Shop ist im Moment ein Testmodus. Für echte Einnahmen braucht es:
- Google-Play-Zahlungsprofil (Händlerkonto) in der Play Console
- In-App-Produkte anlegen (Kristall-Pakete, Starter-Paket, Pass, Werbefrei)
- Für Werbung ein AdMob-Konto
- Danach die Testkäufe im Code durch die echte Google-Play-Abrechnung ersetzen
