# Monsterfänger – In-App-Käufe (gespeichert, für Tester ausgeblendet)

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

## Hafen-Designs (seit v59, für Testversion versteckt)

Im Spiel unter Hafen → 🎨 Design. Die Kauf-Knöpfe erscheinen automatisch, sobald `const IAP=true;` gesetzt ist (Code: `ACT.htIap`, Preise im Feld `iap` von `HTHEMES`).

| Design | Seltenheit | Echtgeld | Münzen | Hafen-Kiste |
|---|---|---|---|---|
| ☀️ Sonniger Hafen | Standard | – (gratis) | – | – |
| 🌅 Abendrot | Ungewöhnlich | 0,49 € | ja | ja |
| 🌴 Tropenbucht | Ungewöhnlich | 0,49 € | ja | ja |
| 🌙 Sternennacht | Selten | 0,49 € | ja | ja |
| ❄️ Winterhafen | Selten | 0,49 € | ja | ja |
| 🍂 Herbstküste | Selten | 0,49 € | ja | ja |
| 🏴‍☠️ Piratenbucht | Episch | 0,99 € | ja | ja |
| 🌃 Neon-Hafen | Episch | 0,99 € | ja | ja |
| 🌋 Vulkanhafen | Legendär | 0,99 € | nein | ja (nur Kiste/Kauf) |
| 🌌 Polarlicht | Legendär | 0,99 € | nein | ja (nur Kiste/Kauf) |

Hafen-Kiste: mit Münzen kaufbar oder 10 % Chance bei jedem erledigten Pinnwand-Auftrag. Chancen: Ungewöhnlich 46 %, Selten 32 %, Episch 16 %, Legendär 6 %. Doppelte → Münzen.
