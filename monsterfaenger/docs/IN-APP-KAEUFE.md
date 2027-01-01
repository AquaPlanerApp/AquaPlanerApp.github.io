# Monsterfänger – In-App-Käufe

## Google Play Billing (seit v97)

Die Käufe laufen über die Digital Goods API und Payment Request (App-Bundle ab versionCode 10 mit `playBilling`).
`IAP` wird **automatisch** `true`, sobald die App aus dem Play Store läuft und Google Play mindestens ein Produkt liefert. Im Browser bleibt alles ausgeblendet.
Jeder Kauf wird nach der Gutschrift per `consume()` bestätigt (ohne Server). Premium-Käufe werden beim Start über `listPurchaseHistory()` wiederhergestellt, offene Käufe über `listPurchases()`.
„Keine Werbung“ bleibt ausgeblendet, solange `TBONUS=true` ist (es gibt dann ja keine Werbung).

| Produkt-ID | Was |
|---|---|
| diamanten_100 / _550 / _1200 / _2600 | Diamanten-Pakete |
| premium_autofischer, premium_muenzplus, premium_keine_werbung, premium_xpplus, premium_offline_plus, premium_kisten_meister, premium_pinnwand, premium_staffelpass | Premium |
| kiste_smaragd_1, kiste_smaragd_5, kiste_kristall_1, kiste_kristall_5, kiste_drache_1, kiste_monster_1 | Kisten-Angebote |
| paket_starter, paket_kraken, paket_weltraum, paket_ozean, paket_drache | Pakete |
| deal_kisten_kracher, deal_leben, deal_drachen, deal_monster_mega, deal_sparpaket | Tagesangebote |
| ei_sofort | Ei sofort ausbrüten |

Kaufoptions-ID in der Play Console jeweils `standard`.

---

# Alte Übersicht (Preise und Inhalte)

Stand: 17.12.2026 · Spielversion v43

Alle Käufe sind **im Code komplett vorhanden**, aber für die Testversion ausgeschaltet.
Wieder einschalten: in `game.js` ganz oben `const IAP=false;` auf `const IAP=true;` setzen.
Vor dem echten Start muss außerdem `buyPlaceholder()` durch **Google Play Billing** ersetzt werden
(dort steht heute nur ein Test-Dialog „In-App-Kauf (Platzhalter)“).

## Premium (einmal kaufen, für immer) – Shop
| Kauf-ID (Produkt-ID-Vorschlag) | Name | Preis | Wirkung |
|---|---|---|---|
| `autoF` | Auto-Fischer | 4,99 € | AUTO-Knopf: Angler fischt allein |
| `p2c` | Münz-Plus | 2,99 € | +50 % Münzen (Fische, Verkäufe, Aquarium) |
| `noAds` | Keine Werbung | 2,99 € | Werbe-Belohnungen sofort ohne Werbung |
| `p2x` | XP-Plus | 1,49 € | +50 % Erfahrung |
| `offPlus` | Längerer Offline-Verdienst | 4,99 € | 30 statt 15 Min. Offline-Einkommen |
| `multiOpen` | Kisten-Meister | 0,99 € | 10 Kisten auf einmal öffnen (Kisten-Bildschirm) |
| `bdPrem` | Pinnwand-Plätze | 1,99 € | +2 Premium-Aufträge an der Pinnwand |
| `sPass` | Premium-Staffelpass | 4,99 € | 2. Belohnungsreihe pro Staffel (Monat) |

## Kisten-Angebote (Shop, beliebig oft)
| Kisten | Preis | Tag |
|---|---|---|
| 1× Smaragdkiste | 0,99 € | |
| 5× Smaragdkiste | 3,99 € | -20 % |
| 1× Kristallkiste | 1,99 € | |
| 5× Kristallkiste | 7,99 € | -20 % |
| 1× Drachenkiste | 3,99 € | BELIEBT |
| 1× Monsterkiste | 7,99 € | BESTE |

## Pakete „Pay to be happy“ (Shop)
| ID | Name | Preis | Inhalt |
|---|---|---|---|
| `starter` | Starter-Paket (nur 1×) | 1,99 € | 3 Gold-, 1 Smaragd-, 1 Kristallkiste |
| `kraken` | Kraken-Paket | 4,99 € | Kraken-Schiff, Kraken-Lord, Mini-Kraken |
| `space` | Weltraum-Paket | 3,99 € | Luftschiff, Roboter, Mini-UFO |
| `ozean` | Ozean-König-Paket | 4,99 € | Hai-Boot, Neptun, Sternenwal |
| `drache` | Drachen-Paket | 3,99 € | Drachenboot, Samurai, Mini-Phönix |

## Tagesangebot „NUR HEUTE“ (Shop, ab Level 5, wechselt täglich)
| ID | Name | Preis | statt | Inhalt |
|---|---|---|---|---|
| `kk` | Kisten-Kracher | 1,99 € | 4,99 € | 2 Smaragd- + 1 Kristallkiste |
| `lb` | Leben-Paket | 0,99 € | 2,49 € | 10 Leben + 2 Goldkisten |
| `dr` | Drachen-Deal | 4,99 € | 9,99 € | 1 Drachen- + 3 Kristallkisten |
| `mm` | Monster-Mega | 7,99 € | 19,99 € | 1 Monster- + 2 Drachenkisten |
| `sp` | Sparpaket | 1,49 € | 3,99 € | 5 Goldkisten + 5 Leben |

## Sonstiges
| ID | Name | Preis | Wo |
|---|---|---|---|
| `buyHatch` | Ei sofort ausbrüten | 0,99 € | Aquarium → Zuchtbecken |

## Was beim Ausschalten (IAP=false) versteckt wird
- Shop: Bereich „Premium“, „💎 Pakete“, „Kisten-Angebote“, Tagesangebot, „Längerer Offline-Verdienst“
- Kisten: „Kisten-Meister“
- Pinnwand: „+2 Premium-Plätze“
- Staffel: Premium-Staffelpass-Karte und die Spalte „👑 Premium“
- Aquarium: „Sofort 0,99 €“ beim Ei
- Angeln: AUTO-Knopf (gehört zum Auto-Fischer)

Werbe-Belohnungen (Platzhalter) sind davon **nicht** betroffen.

## 💎 Diamanten (seit v61) – ersetzt die Echtgeld-Preise einzelner Designs

Diamanten sind die Premium-Währung. Echtgeld gibt es nur noch für **Diamanten-Pakete**; alles Exklusive kostet Diamanten.
Die Pakete erscheinen im Shop → 💎 Extra automatisch, sobald `const IAP=true;` gesetzt ist (Code: `DPACKS`, `ACT.diaBuy`).

| Paket | Preis |
|---|---|
| 💎 100 | 0,99 € |
| 💎 550 | 4,99 € |
| 💎 1.200 | 9,99 € |
| 💎 2.600 | 19,99 € |

**Diamanten verdienen (bewusst schwer):** +5 pro Level-Up · +1 pro Secret-Fisch (neue Secret-Art +6) · +3 erster Sieg gegen einen Boss · +2 pro Kraken-Turm-Boss (jede 10. Etage).

**Extra-Shop (nur Diamanten):**

| Artikel | Preis |
|---|---|
| 💎 Kristallpalast (Hafen-Design, exklusiv) | 300 💎 |
| 👑 Goldener Hafen (Hafen-Design, exklusiv) | 400 💎 |
| 💠 Diamant-Rute (Skin) | 250 💎 |
| 🌌 Sternenstaub-Rute (Skin) | 350 💎 |
| Diamant-Teile für die Angel-Schmiede (Griff/Rute/Rolle/Staub, je +30 %) | je 200 💎 |
| 🧰 Hafen-Kiste | 30 💎 |
| 🐉 Drachenkiste | 45 💎 |

**Hafen-Designs mit Diamanten:** Ungewöhnlich 40 💎 · Selten 70 💎 · Episch 130 💎 · Legendär 220 💎 (zusätzlich weiter über Münzen bzw. Hafen-Kiste).

## Hafen-Designs (seit v59)

Im Spiel unter Hafen → 🎨 Design. Freischalten über Münzen, Hafen-Kiste oder Diamanten (die früheren 0,49 €/0,99 € Einzelpreise wurden durch Diamanten ersetzt).

| Design | Seltenheit | Münzen | Hafen-Kiste | Diamanten |
|---|---|---|---|---|
| ☀️ Sonniger Hafen | Standard | gratis | – | – |
| 🌅 Abendrot | Ungewöhnlich | ja | ja | 40 |
| 🌴 Tropenbucht | Ungewöhnlich | ja | ja | 40 |
| 🌙 Sternennacht | Selten | ja | ja | 70 |
| ❄️ Winterhafen | Selten | ja | ja | 70 |
| 🍂 Herbstküste | Selten | ja | ja | 70 |
| 🏴‍☠️ Piratenbucht | Episch | ja | ja | 130 |
| 🌃 Neon-Hafen | Episch | ja | ja | 130 |
| 🌋 Vulkanhafen | Legendär | nein | ja | 220 |
| 🌌 Polarlicht | Legendär | nein | ja | 220 |

Hafen-Kiste: Münzen, 30 💎 oder 10 % Chance pro erledigtem Pinnwand-Auftrag. Chancen: Ungewöhnlich 46 %, Selten 32 %, Episch 16 %, Legendär 6 % (exklusive Diamant-Designs sind nicht drin). Doppelte → Münzen.

## Tester-Bonus statt Werbung (`TBONUS`)

| Schalter in `index.html` | Wert jetzt | Was passiert |
|---|---|---|
| `const TBONUS=true;` | `true` | Alle Werbe-Knöpfe heißen „Tester-Bonus“ (🎁) und geben die Belohnung **sofort**, ohne Werbe-Platzhalter. Tageslimits bleiben. |

Vor dem Einbau echter Werbung: `TBONUS=false` setzen. Dann erscheinen wieder ▶-Knöpfe mit Werbung, und die Texte müssen von „Tester-Bonus“ zurück auf „Werbung“ geändert werden (Stellen: Fangkarte „Tester-Bonus: Wert x3“, Gratis-Kiste, Bauen per Tester-Bonus, Schiff „Tester-Bonus · 1× täglich“, Ausbrüten „🎁 BONUS“).

## Versteckte Werbe-Funktionen (für den Release)

| Funktion | Schalter in `game.js` | Was passiert |
|---|---|---|
| ⛵ Handelsschiff zurücksetzen (seit v82) | `const SHIPAD=false;` → beim Release auf `true` | **Testversion (`false`, seit v83):** 1× täglich gratis per Knopf „🔄 Neue Angebote holen“ / „🔄 Schiff jetzt rufen“. **Release (`true`):** Im Handelsschiff-Bildschirm erscheint 1× täglich ein Knopf „📺 Neue Angebote holen“ (Schiff im Hafen) bzw. „📺 Schiff jetzt rufen“ (Schiff auf See). Nach einer Werbung legt Kapitän Kalle sofort für 40 Minuten mit komplett neuen Angeboten an; bereits gekaufte Angebote zählen wieder. Tageslimit: `ADCAP.ship=1`. |

Solange der Schalter auf `false` steht, ist es für Tester gratis (ohne Werbung).
