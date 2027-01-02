(()=>{
'use strict';
/* ================= Daten ================= */
const ORES=[
 {id:'kupfer',n:'Kupfer',c:'#d8783e',l:'#f6b07a',d:'#7e3812',m:1,v:1,s:1,w:10},
 {id:'zinn',n:'Zinn',c:'#b8c4c8',l:'#eef4f6',d:'#56646a',m:1.3,v:2,s:1.4,w:8},
 {id:'eisen',n:'Eisen',c:'#9aa7b4',l:'#e1e8ef',d:'#4c5763',m:1.6,v:3,s:2,w:6},
 {id:'silber',n:'Silber',c:'#cbd5e3',l:'#ffffff',d:'#6f7a8c',m:2.4,v:8,s:3.2,w:3.5},
 {id:'gold',n:'Gold',c:'#f2c230',l:'#fff3a8',d:'#8e630a',m:3.4,v:20,s:5,w:2},
 {id:'kobalt',n:'Kobalt',c:'#3f72ff',l:'#a8c2ff',d:'#12307a',m:4.2,v:35,s:6.5,w:1.4},
 {id:'mithril',n:'Mithril',c:'#45d9cb',l:'#c9fff8',d:'#0e6c68',m:5,v:50,s:8,w:1},
 {id:'rubinit',n:'Rubinit',c:'#e8304a',l:'#ffa0ae',d:'#7a0a1a',m:6.2,v:80,s:10,w:.75},
 {id:'obsidian',n:'Obsidian',c:'#5a3f78',l:'#a888d0',d:'#1a0e28',m:7.6,v:120,s:12.5,w:.55},
 {id:'adamant',n:'Adamant',c:'#4fe07a',l:'#c8ffd4',d:'#146a2a',m:9.2,v:200,s:15,w:.4},
 {id:'sternenstahl',n:'Sternenstahl',c:'#8ad0ff',l:'#ffffff',d:'#24467a',m:11,v:350,s:18,w:.3},
 {id:'drachenerz',n:'Drachenerz',c:'#ff6a1a',l:'#ffd08a',d:'#7a1a00',m:13.5,v:600,s:22,w:.22},
 {id:'leerenstein',n:'Leerenstein',c:'#9a4aff',l:'#dcb8ff',d:'#2a0a5a',m:16.5,v:1000,s:27,w:.16},
 {id:'aetherium',n:'Ätherium',c:'#fff0a0',l:'#ffffff',d:'#b08a20',m:20,v:1800,s:33,w:.12},
 {id:'frostquarz',n:'Frostquarz',c:'#a8e6ff',l:'#ffffff',d:'#2a6a90',m:21.2,v:2700,s:36,w:0.096},
 {id:'eisblut',n:'Eisblut',c:'#5ac8ff',l:'#d0f4ff',d:'#0a4a7a',m:22.5,v:4000,s:39,w:0.0768},
 {id:'polarsilber',n:'Polarsilber',c:'#dff4ff',l:'#ffffff',d:'#7a9ab0',m:23.8,v:6100,s:42,w:0.0614},
 {id:'gletscher',n:'Gletscherkristall',c:'#7af0ff',l:'#e0ffff',d:'#107a8a',m:25.2,v:9100,s:45,w:0.0492},
 {id:'nordlicht',n:'Nordlichterz',c:'#6affc0',l:'#d8fff0',d:'#0a7a5a',m:26.8,v:14000,s:48,w:0.0393},
 {id:'permafrost',n:'Permafrost-Kern',c:'#b0c8ff',l:'#ffffff',d:'#3a4a9a',m:28.4,v:20000,s:51,w:0.0315},
 {id:'magmastein',n:'Magmastein',c:'#ff4a1a',l:'#ffb080',d:'#6a1000',m:30.1,v:31000,s:54,w:0.0252},
 {id:'glutjaspis',n:'Glutjaspis',c:'#ff7a2a',l:'#ffd0a0',d:'#7a2a00',m:31.9,v:46000,s:57,w:0.0201},
 {id:'feueropal',n:'Feueropal',c:'#ffa020',l:'#fff0b0',d:'#8a4a00',m:33.8,v:69000,s:60,w:0.0161},
 {id:'lavaglas',n:'Lavaglas',c:'#3a1010',l:'#ff6a3a',d:'#100000',m:35.8,v:100000,s:63,w:0.0129},
 {id:'phoenix',n:'Phönixerz',c:'#ffd040',l:'#fff8c0',d:'#a04000',m:38.0,v:160000,s:66,w:0.0103},
 {id:'hoellenkern',n:'Höllenkern',c:'#ff2050',l:'#ffa0b8',d:'#600018',m:40.2,v:230000,s:69,w:0.0082},
 {id:'amethystin',n:'Amethystin',c:'#b060ff',l:'#e8c8ff',d:'#40107a',m:42.7,v:350000,s:72,w:0.0066},
 {id:'prismenstein',n:'Prismenstein',c:'#ff80d0',l:'#ffe0f4',d:'#8a2a6a',m:45.2,v:530000,s:75,w:0.0053},
 {id:'mondopal',n:'Mondopal',c:'#e8e0ff',l:'#ffffff',d:'#6a5a9a',m:47.9,v:790000,s:78,w:0.0042},
 {id:'glimmerquarz',n:'Glimmerquarz',c:'#ffe8a0',l:'#ffffff',d:'#9a7a2a',m:50.8,v:1200000,s:81,w:0.0034},
 {id:'regenbogen',n:'Regenbogenerz',c:'#40ffd0',l:'#ffffff',d:'#a020a0',m:53.9,v:1800000,s:84,w:0.0027},
 {id:'kristallherz',n:'Kristallherz',c:'#ff60a0',l:'#ffffff',d:'#7a0040',m:57.1,v:2700000,s:87,w:0.0022},
 {id:'meteoreisen',n:'Meteoreisen',c:'#7a6a8a',l:'#d0c0e0',d:'#201828',m:60.5,v:4000000,s:90,w:0.0017},
 {id:'kometenerz',n:'Kometenerz',c:'#80c0ff',l:'#ffffff',d:'#1a3a7a',m:64.1,v:6000000,s:93,w:0.0014},
 {id:'nebelstein',n:'Nebelstein',c:'#c080ff',l:'#f0d8ff',d:'#3a1a6a',m:68.0,v:9000000,s:96,w:0.0011},
 {id:'sonnenerz',n:'Sonnenerz',c:'#ffe040',l:'#ffffff',d:'#b06000',m:72.1,v:13000000,s:99,w:0.0009},
 {id:'galaxit',n:'Galaxit',c:'#5040ff',l:'#c8c0ff',d:'#100840',m:76.4,v:20000000,s:102,w:0.0007},
 {id:'urknall',n:'Urknall-Kristall',c:'#ffffff',l:'#ffffff',d:'#8a80ff',m:81.0,v:30000000,s:105,w:0.0006}];
const RAR=[{n:'Gewöhnlich',c:'#cfc8ba',fx:''},{n:'Ungewöhnlich',c:'#6bdc6f',fx:''},{n:'Selten',c:'#55a8ff',fx:''},{n:'Episch',c:'#c77dff',fx:''},{n:'Legendär',c:'#ffb020',fx:''},{n:'Mythisch',c:'#ff4d6d',fx:''},{n:'Uralt',c:'#d9b27a',fx:''},{n:'Heroisch',c:'#ff7a1a',fx:''},{n:'Glorreich',c:'#ffe14a',fx:''},{n:'Exotisch',c:'#1fe0b0',fx:''},{n:'Kosmisch',c:'#6a7bff',fx:''},{n:'Stellar',c:'#9fe8ff',fx:''},{n:'Astral',c:'#c59cff',fx:''},{n:'Galaktisch',c:'#ff5ae0',fx:''},{n:'Ätherisch',c:'#e8fdff',fx:''},{n:'Göttlich',c:'#fff3a0',fx:'gd'},{n:'Himmlisch',c:'#aee9ff',fx:'gd'},{n:'Unsterblich',c:'#ff3b3b',fx:'gd'},{n:'Transzendent',c:'#ffffff',fx:'gd'},{n:'Chaos',c:'#ff2a00',fx:'gl'},{n:'Ewig',c:'#ffd700',fx:'gd'},{n:'Omega',c:'#ff0055',fx:'rb'},{n:'Abyss',c:'#8a4aff',fx:'ab'},{n:'Leere',c:'#b07aff',fx:'ab'},{n:'Pixel',c:'#00ff66',fx:'px'},{n:'Verpixelt',c:'#ff00ff',fx:'px2'},{n:'Glitch',c:'#00ffff',fx:'gl'},{n:'Secret',c:'#e8e8e8',fx:'sc'},{n:'Digga',c:'#ff9900',fx:'dg'},{n:'Unendlich',c:'#ffffff',fx:'rb'}];
RAR.forEach((r,i)=>r.m=i<5?[1,1.3,1.7,2.2,3][i]:3*Math.pow(1.13,i-4));
const RTOP=RAR.length-1;
const SLOTS=[['waffe','Waffe'],['schild','Schild'],['helm','Helm'],['ruestung','Rüstung'],['beine','Beine'],['amulett','Amulett']];
const BPS=[
 {id:'kurzschwert',n:'Kurzschwert',slot:'waffe',dmg:8,cd:600,min:3,max:6,un:'s',info:'Schnell und handlich'},
 {id:'rundschild',n:'Rundschild',slot:'schild',hp:10,block:.55,min:3,max:6,un:'s',info:'Blockt Schaden'},
 {id:'helm',n:'Helm',slot:'helm',hp:18,min:3,max:6,un:'s',info:'Mehr Leben'},
 {id:'langschwert',n:'Langschwert',slot:'waffe',dmg:13,cd:850,min:4,max:8,un:{c:300},info:'Ausgewogen'},
 {id:'axt',n:'Axt',slot:'waffe',dmg:14,cd:950,crit:.15,min:4,max:8,un:{c:400},info:'Kritische Treffer'},
 {id:'brust',n:'Brustpanzer',slot:'ruestung',hp:32,min:5,max:9,un:{c:450},info:'Viel mehr Leben'},
 {id:'speer',n:'Speer',slot:'waffe',dmg:11,cd:700,min:4,max:7,un:{c:550},info:'Schnell mit Reichweite'},
 {id:'dolche',n:'Zwillingsdolche',slot:'waffe',dmg:6,cd:380,crit:.12,min:4,max:7,un:{c:750},info:'Extrem schnell'},
 {id:'saebel',n:'Krummsäbel',slot:'waffe',dmg:10,cd:540,crit:.22,min:4,max:8,un:{c:1100},info:'Schnell und kritisch'},
 {id:'doppelaxt',n:'Doppelaxt',slot:'waffe',dmg:22,cd:1300,crit:.15,min:6,max:10,un:{b:0},info:'Langsam, brutal'},
 {id:'kolben',n:'Streitkolben',slot:'waffe',dmg:16,cd:1000,stun:.2,min:5,max:9,un:{b:0},info:'Kann betäuben'},
 {id:'turmschild',n:'Turmschild',slot:'schild',hp:28,block:.7,min:6,max:10,un:{b:1},info:'Blockt fast alles'},
 {id:'hammer',n:'Kriegshammer',slot:'waffe',dmg:28,cd:1600,stun:.35,min:7,max:12,un:{b:1},info:'Riesenschaden, betäubt'},
 {id:'hoerner',n:'Hörnerhelm',slot:'helm',hp:26,crit:.05,min:5,max:9,un:{b:1},info:'Leben + Krit'},
 {id:'hellebarde',n:'Hellebarde',slot:'waffe',dmg:20,cd:1150,crit:.1,min:6,max:11,un:{b:2},info:'Stark und weit'},
 {id:'morgenstern',n:'Morgenstern',slot:'waffe',dmg:19,cd:1100,stun:.25,min:6,max:11,un:{b:2},info:'Stachelig, betäubt'},
 {id:'platte',n:'Plattenpanzer',slot:'ruestung',hp:50,min:8,max:13,un:{b:2},info:'Die dickste Rüstung'},
 {id:'sense',n:'Seelensense',slot:'waffe',dmg:26,cd:1300,crit:.15,leech:.15,min:8,max:14,un:{b:3},info:'Heilt dich bei Treffern'},
 {id:'katana',n:'Katana',slot:'waffe',dmg:12,cd:620,crit:.2,min:5,max:9,un:{c:1600},info:'Schnell und tödlich'},
 {id:'flegel',n:'Streitflegel',slot:'waffe',dmg:21,cd:1250,stun:.3,min:6,max:10,un:{c:2400},info:'Wuchtig, betäubt oft'},
 {id:'dreizack',n:'Dreizack',slot:'waffe',dmg:18,cd:900,crit:.12,min:6,max:11,un:{b:3},info:'Drei Spitzen, viel Reichweite'},
 {id:'runenklinge',n:'Runenklinge',slot:'waffe',dmg:24,cd:900,crit:.15,min:8,max:14,un:{b:4},info:'Uralte Runen glühen auf'},
 {id:'drachenschild',n:'Drachenschild',slot:'schild',hp:40,block:.78,min:8,max:13,un:{b:4},info:'Der beste Block'},
 {id:'schattendolch',n:'Schattendolch',slot:'waffe',dmg:13,cd:420,crit:.3,leech:.08,min:8,max:14,un:{b:5},info:'Blitzschnell, heilt etwas'},
 {id:'drachenhelm',n:'Drachenhelm',slot:'helm',hp:36,crit:.08,min:8,max:13,un:{b:5},info:'Viel Leben + Krit'},
 {id:'schuppen',n:'Schuppenpanzer',slot:'ruestung',hp:70,min:10,max:15,un:{b:5},info:'Aus Drachenschuppen'},
 {id:'lederbeine',n:'Lederschienen',slot:'beine',hp:14,min:3,max:6,un:{c:350},info:'Schützt die Beine'},
 {id:'kettenbeine',n:'Kettenschienen',slot:'beine',hp:24,min:5,max:9,un:{c:2200},info:'Mehr Leben'},
 {id:'plattenbeine',n:'Plattenschienen',slot:'beine',hp:36,min:7,max:12,un:{b:2},info:'Schwer gepanzert'},
 {id:'drachenbeine',n:'Drachenschienen',slot:'beine',hp:52,min:9,max:15,un:{b:5},info:'Aus Drachenschuppen'},
 {id:'zahnkette',n:'Zahnkette',slot:'amulett',hp:6,crit:.04,min:2,max:5,un:{c:700},info:'Mehr Krit-Chance'},
 {id:'herzstein',n:'Herzstein',slot:'amulett',hp:16,leech:.04,min:4,max:8,un:{b:1},info:'Heilt bei Treffern'},
 {id:'runenamulett',n:'Runenamulett',slot:'amulett',hp:12,crit:.07,min:5,max:9,un:{c:6000},info:'Krit + Leben'},
 {id:'sternenamulett',n:'Sternenamulett',slot:'amulett',hp:24,crit:.09,leech:.03,min:8,max:13,un:{b:4},info:'Das mächtigste Amulett'}];
BPS.push({id:'sturmklinge',n:'Sturmklinge',slot:'waffe',dmg:34,cd:800,crit:.18,min:10,max:16,un:{b:6},info:'Schnell wie der Wind'},{id:'tiefseedreizack',n:'Tiefsee-Dreizack',slot:'waffe',dmg:44,cd:950,stun:.25,min:11,max:17,un:{b:7},info:'Betäubt oft'},{id:'magmahammer',n:'Magmahammer',slot:'waffe',dmg:68,cd:1400,stun:.35,min:12,max:18,un:{b:8},info:'Unglaublich wuchtig'},{id:'sternenschild',n:'Sternenschild',slot:'schild',hp:70,block:.84,min:11,max:17,un:{b:9},info:'Fast unzerstörbar'},{id:'leerenkrone',n:'Leerenkrone',slot:'helm',hp:60,crit:.12,min:11,max:17,un:{b:9},info:'Krone der Leere'});
BPS.forEach(b=>{b.min=Math.max(1,Math.ceil(b.min/2));b.soft=b.min+4;b.hard=b.soft+6;b.max=b.min+20});
const effN=(n,b)=>n<=b.soft?n:n<=b.hard?b.soft+(n-b.soft)*.3:b.soft+(b.hard-b.soft)*.3+(n-b.hard)*.08;
const nextEff=(n,b)=>n<b.soft?1:n<b.hard?.3:.08;
const WORLDS=[
 {n:'Felsenhöhle',bg:['#2b2420','#4b3b2e'],fl:'#33291f',acc:'#6e5e4a',foes:[['Schleim','schleim','#7fcf5a'],['Höhlengoblin','goblin','#6aa84f'],['Felsfledermaus','bat','#8a7a9a'],['Kisten-Mimik','mimic','#9a6a3a']],boss:['Felstroll','troll','#7b8a5a']},
 {n:'Lavagrube',bg:['#2a0f0a','#6b1e0e'],fl:'#3a140c',acc:'#ff6a2b',foes:[['Magmaschleim','schleim','#ff7a30'],['Glutkobold','goblin','#d9462b'],['Feuerfledermaus','bat','#ff9a3a'],['Feuer-Imp','imp','#ff4a2a']],boss:['Lavaspinne','spider','#d8402a']},
 {n:'Eiskluft',bg:['#0e2030','#2d5a78'],fl:'#1d3b50',acc:'#9fe3ff',foes:[['Frostschleim','schleim','#8fd8ff'],['Eisskelett','skel','#d8f0ff'],['Schneefledermaus','bat','#b8d8f0'],['Frostkrabbe','crab','#9ad8ff']],boss:['Eiskoloss','colossus','#8fd2ff']},
 {n:'Kristallnest',bg:['#160c2a','#3e1f6b'],fl:'#24143e',acc:'#c77dff',foes:[['Kristallschleim','schleim','#c77dff'],['Splitterskelett','skel','#e3c8ff'],['Kristallgoblin','goblin','#9b6dff'],['Kristallkrabbe','crab','#c8a8ff']],boss:['Kristalldrache','dragon','#b47dff']},
 {n:'Pilzgrotte',bg:['#0c1a10','#24502a'],fl:'#162a14',acc:'#9be36a',foes:[['Sporenschleim','schleim','#9be36a'],['Pilzling','pilz','#e05a5a'],['Giftfledermaus','bat','#7ac04a']],boss:['Pilzkönig','mycel','#c8402a']},
 {n:'Schattenschlund',bg:['#07060c','#24193c'],fl:'#120e1c',acc:'#8a6aff',foes:[['Schattengeist','geist','#7a6ac8'],['Schattenskelett','skel','#6a5a8a'],['Nachtpilz','pilz','#5a4aa8'],['Schatten-Mimik','mimic','#4a3a6a']],boss:['Schattenlord','shadow','#3a2a6a']},
 {n:'Himmelsburg',bg:['#2a5a98','#9ac8ee'],fl:'#b8c8d8',acc:'#ffffff',foes:[['Wolkengeist','geist','#e8f4ff'],['Sturmfalke','bat','#9ab8d8'],['Himmelsritter','skel','#ffe8a0'],['Blitz-Imp','imp','#ffe85a']],boss:['Sturmdrache','dragon','#6ab0ff']},
 {n:'Tiefsee',bg:['#031420','#0a4a5a'],fl:'#0e3440',acc:'#3affd8',foes:[['Quallenschleim','schleim','#ff8ad8'],['Tiefseekrabbe','crab','#ff6a4a'],['Irrlicht','geist','#3affd8']],boss:['Krakenkönig','kraken','#8a4ac8']},
 {n:'Vulkankern',bg:['#1a0400','#5a1000'],fl:'#2a0a04',acc:'#ffb020',foes:[['Magmatroll','troll','#c8401a'],['Feuerdämon','imp','#ff4a1a'],['Glutschleim','schleim','#ffb020']],boss:['Lavatitan','colossus','#ff6a2a']},
 {n:'Sternenleere',bg:['#000005','#14082a'],fl:'#0a0614',acc:'#c8d8ff',foes:[['Leerenwanderer','shadow','#3a2a7a'],['Sternengeist','geist','#c8d8ff'],['Kometenskelett','skel','#a8b8ff']],boss:['Der Verschlinger','shadow','#4a2aa8']},
 {n:'Uhrwerk-Festung',bg:['#1a1408','#5a4418'],fl:'#2a2010',acc:'#e8b84a',foes:[['Zahnrad-Spinne','spider','#c8a040'],['Messing-Imp','imp','#e8b84a'],['Uhrwerk-Ritter','skel','#d8c080'],['Tresor-Mimik','mimic','#8a7a5a']],boss:['Der Uhrmacher','colossus','#c8983a']},
 {n:'Giftsumpf',bg:['#0a1408','#2a4a14'],fl:'#16240c',acc:'#aaff3a',foes:[['Sumpfschleim','schleim','#7ab83a'],['Moorkrabbe','crab','#5a7a2a'],['Giftpilz','pilz','#b8e83a'],['Sumpfgeist','geist','#9ad86a']],boss:['Die Hydra','dragon','#4a9a3a']},
 {n:'Knochengruft',bg:['#0e0c0a','#3a342a'],fl:'#1a1814',acc:'#f0e8d0',foes:[['Knochenritter','skel','#f0e8d0'],['Gruftgeist','geist','#b8b0a0'],['Knochen-Mimik','mimic','#d8ccb0'],['Gruftfledermaus','bat','#5a5048']],boss:['Der Lichkönig','shadow','#c8c0a8']},
 {n:'Wüstentempel',bg:['#3a2410','#b8884a'],fl:'#5a4020',acc:'#ffd890',foes:[['Sandschleim','schleim','#e8c07a'],['Skarabäus-Krabbe','crab','#d8a02a'],['Mumie','skel','#e8d8b0'],['Wüsten-Imp','imp','#ff9a3a']],boss:['Sphinx-Koloss','colossus','#e8b86a']},
 {n:'Drachenhort',bg:['#200400','#6a1a04'],fl:'#2a0a04',acc:'#ffd23a',foes:[['Drachling','dragon','#ff6a2a'],['Hort-Mimik','mimic','#ffd23a'],['Glut-Imp','imp','#ff3a1a'],['Goldkrabbe','crab','#ffc83a']],boss:['Der Urdrache','dragon','#d8341a']}];
const SKINS=[
 {id:'granit',n:'Granit',b:'#8d8577',d:'#5c554a',l:'#b9b0a0',core:'#ffb347',un:'s'},
 {id:'moos',n:'Moos',b:'#7a8866',d:'#4b563c',l:'#a6b58c',core:'#9dff6a',moss:'#4f8a2e',un:{b:0}},
 {id:'lava',n:'Lava',b:'#3c2b26',d:'#1d1311',l:'#5c4239',core:'#ff5a1a',crack:'#ff7a2a',un:{b:1}},
 {id:'frost',n:'Frost',b:'#a3c7de',d:'#5c87a6',l:'#e3f4ff',core:'#4fd2ff',un:{b:2}},
 {id:'obsidian',n:'Obsidian',b:'#2b2535',d:'#13101a',l:'#4c425c',core:'#c77dff',crack:'#9a5cff',un:{c:6000}},
 {id:'kristall',n:'Kristall',b:'#5cc9d6',d:'#2a7d98',l:'#c4fcff',core:'#ffffff',crack:'#e8ffff',un:{b:3}},
 {id:'pilz',n:'Pilz',b:'#c8b89a',d:'#6a5a3a',l:'#efe3c8',core:'#ff4a4a',moss:'#c8402a',un:{b:4}},
 {id:'jade',n:'Jade',b:'#4aa88a',d:'#1f5a48',l:'#8ae0c4',core:'#e0fff4',un:{c:9000}},
 {id:'goldskin',n:'Gold',b:'#e3b23a',d:'#8a5a06',l:'#ffe08a',core:'#ff5a3a',crack:'#fff3b0',un:{c:20000}},
 {id:'schatten',n:'Schatten',b:'#231c36',d:'#0a0712',l:'#3e3260',core:'#b48cff',crack:'#7a5cff',un:{b:5}},
 {id:'himmel',n:'Himmel',b:'#e8eef8',d:'#8a98b8',l:'#ffffff',core:'#ffd23a',crack:'#ffe8a0',un:{b:6}},
 {id:'tiefsee',n:'Tiefsee',b:'#2a8a9a',d:'#0e3a48',l:'#6ae0e8',core:'#3affd8',un:{b:7}},
 {id:'magma',n:'Magma',b:'#4a1a10',d:'#1a0804',l:'#7a3a20',core:'#ffb020',crack:'#ff6a1a',un:{b:8}},
 {id:'sterne',n:'Sternenstaub',b:'#141432',d:'#05050f',l:'#2e2e5a',core:'#ffffff',crack:'#8ab0ff',un:{b:9}},
 {id:'frostbart',n:'Frostbart',ev:1,b:'#e8f2fa',d:'#c03a3a',l:'#ffffff',core:'#ff3a3a',crack:'#ffffff',moss:'#2a8a4a',un:{ev:'Frostfest'}},
 {id:'kuerbis',n:'Kürbis',ev:1,b:'#e8761a',d:'#7a3a08',l:'#ffb04a',core:'#ffe23a',crack:'#3a1a04',moss:'#3a6a1a',un:{ev:'Gruselnacht'}},
 {id:'bluete',n:'Blütenzauber',ev:1,b:'#f4c8e0',d:'#a85a88',l:'#ffe8f4',core:'#ff6ac8',crack:'#ffffff',moss:'#7ad36a',un:{ev:'Blütenfest'}},
 {id:'sonne',n:'Sonnengolem',ev:1,b:'#f0c860',d:'#a86a10',l:'#fff0b0',core:'#ff8a1a',crack:'#fff6c0',un:{ev:'Sonnenfest'}},
 {id:'basalt',n:'Basalt',gt:'granit',b:'#4a4a52',d:'#242428',l:'#74747e',core:'#ff8a2a',crack:'#ffb04a',un:{gl:15}},
 {id:'urgestein',n:'Urgestein',gt:'granit',b:'#a08a5a',d:'#5a4a2a',l:'#d8c08a',core:'#7affd8',moss:'#3a8a5a',un:{gl:30}},
 {id:'nacht',n:'Nachtklinge',gt:'schatten',b:'#2a2a3a',d:'#101018',l:'#4a4a6a',core:'#ff3a5a',crack:'#ff5a7a',un:{gl:15}},
 {id:'mondklinge',n:'Mondklinge',gt:'schatten',b:'#c8d0e8',d:'#6a7090',l:'#f4f8ff',core:'#8ab8ff',crack:'#b8d8ff',un:{gl:30}},
 {id:'eisenwall',n:'Eisenwall',gt:'bollwerk',b:'#7a848e',d:'#3a4048',l:'#b0bac4',core:'#ffd23a',un:{gl:15}},
 {id:'festung',n:'Festung',gt:'bollwerk',b:'#8a3a2a',d:'#4a1a10',l:'#c86a4a',core:'#ffe8a0',crack:'#ffd23a',un:{gl:30}},
 {id:'arkan',n:'Arkan',gt:'runen',b:'#3a2a6a',d:'#1a1036',l:'#6a5aa8',core:'#4affe8',crack:'#7affff',un:{gl:15}},
 {id:'sternrune',n:'Sternenrune',gt:'runen',b:'#1a2a5a',d:'#080e24',l:'#3a5aa8',core:'#ffd23a',crack:'#ffe88a',un:{gl:30}},
 {id:'vulkan',n:'Vulkan',gt:'titan',b:'#3a2420',d:'#1a0e0a',l:'#6a3a2a',core:'#ff3a1a',crack:'#ff6a1a',un:{gl:15}},
 {id:'urtitan',n:'Urtitan',gt:'titan',b:'#5a5040',d:'#2a2418',l:'#9a8a6a',core:'#ffd23a',crack:'#ffb020',un:{gl:30}}];
const golLv=id=>id===(S.golem||'granit')?S.lvl:((S.gol||{})[id]||{}).lvl||0;
const skinOk=x=>S.skins.has(x.id)||(x.un.gl&&golLv(x.gt)>=x.un.gl);
const PETS=[
 {id:'funki',n:'Funki',k:'Feuer-Salamander',un:{b:0},d:lv=>`Spuckt alle 4,5 s Feuer: ${Math.round((60+10*lv))} % deines Schadens, setzt Gegner manchmal in Brand.`},
 {id:'glitzer',n:'Glitzer',k:'Heil-Fee',un:{b:1},d:lv=>`Heilt dich alle 6 s um ${(4+.6*lv).toFixed(1)} % deines Lebens.`},
 {id:'kiesel',n:'Kiesel',k:'Mini-Golem',un:{b:2},d:lv=>`Fängt ${Math.round(6+1.5*lv)} % von jedem Treffer ab.`},
 {id:'schnuffel',n:'Schnuffel',k:'Maulwurf',un:{b:3},d:lv=>`Miner graben ${10+5*lv} % schneller. Beißt im Kampf alle 3,5 s zu.`},
 {id:'wolki',n:'Wolki',k:'Wolkengeist',un:{b:6},d:lv=>`Alle ${Math.max(4,8-lv*.3).toFixed(1).replace('.',',')} s ein Wolkenschild, das einen Treffer komplett abfängt.`},
 {id:'blubb',n:'Blubb',k:'Mini-Krake',un:{b:7},d:lv=>`Spritzt alle 5 s Tinte: ${30+6*lv} % Schaden, Gegner wird langsamer.`},
 {id:'sternchen',n:'Sternchen',k:'Glücksstern',un:{b:8},d:lv=>`+${3+lv} % Krit und +${5+2*lv} % Münzen.`},
 {id:'drachi',n:'Drachi',k:'Babydrache',un:{b:9},d:lv=>`Feueratem alle 5 s: ${100+15*lv} % deines Schadens.`},
 {id:'pieks',n:'Pieks',k:'Stachel-Igel',un:{b:4},d:lv=>`Stacheln: wirft ${8+2*lv} % von jedem Treffer auf den Gegner zurück.`},
 {id:'uhu',n:'Uhu',k:'Nacht-Eule',un:{b:5},d:lv=>`Markiert alle 6 s den Gegner: dein nächster Treffer macht +${40+6*lv} % Schaden.`},
 {id:'hops',n:'Hops',k:'Kristall-Hase',un:{tw:25},d:lv=>`Gibt dir alle 5 s ${10+2*lv} Ausdauer und lädt dein Spezial auf.`}];
const PEVO=['','+20 % Wirkung, 10 % schneller','+40 % Wirkung, 20 % schneller, leuchtende Aura'];
const petEvo=lv=>lv>=10?2:lv>=5?1:0,EVON=['','Entwickelt','Meister'];
const petMood=id=>{S.pm=S.pm||{};const m=S.pm[id]||{m:50,t:Date.now()};const dec=Math.floor((Date.now()-m.t)/600000);if(dec>0){m.m=Math.max(0,m.m-dec);m.t+=dec*600000}S.pm[id]=m;return m},petHappy=id=>petMood(id).m>=60;
const PET=id=>PETS.find(p=>p.id===id),petLv=id=>(S.pets[id]||0),petCost=id=>Math.round(300*Math.pow(1.7,petLv(id)-1)*(1+PETS.indexOf(PET(id))*.3));
function petG(id,p=''){if(['wolki','blubb','sternchen','drachi'].includes(id)){const c={wolki:'#eef6ff',blubb:'#a06ad8',sternchen:'#ffd23a',drachi:'#e05a2a'}[id];return `<g id="${p}pet"><ellipse cx="40" cy="68" rx="22" ry="4" fill="#0005"/>${id==='sternchen'?`<path d="M40 6 L50 30 L76 32 L56 48 L62 72 L40 58 L18 72 L24 48 L4 32 L30 30Z" fill="${c}" stroke="#8a5a06" stroke-width="3"/>`:id==='wolki'?`<circle cx="28" cy="42" r="16" fill="${c}"/><circle cx="48" cy="34" r="20" fill="${c}"/><circle cx="60" cy="46" r="14" fill="${c}"/>`:id==='blubb'?`<ellipse cx="40" cy="34" rx="22" ry="24" fill="${c}"/>${[0,1,2,3].map(i=>`<path d="M${26+i*9} 52 q-4 12 2 18" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('')}`:`<ellipse cx="40" cy="46" rx="24" ry="18" fill="${c}"/><circle cx="60" cy="30" r="14" fill="${c}"/><path d="M24 36 L10 14 L34 30Z" fill="#ffb03a"/>`}<circle cx="34" cy="38" r="4" fill="#111"/><circle cx="48" cy="38" r="4" fill="#111"/></g>`}
 const E=(x,y,r=3.2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#1a1010"/><circle cx="${x+1}" cy="${y-1.2}" r="${r*.35}" fill="#fff"/>`;
 if(id==='funki')return `<g id="${p}pet"><path d="M10 52 Q2 44 8 36 Q12 46 20 48Z" fill="#e0502a"/><path d="M4 40 Q-2 30 6 28 Q6 36 10 40Z" fill="#ffb03a" class="core"/><ellipse cx="34" cy="50" rx="20" ry="11" fill="#ff7a3a" stroke="#8a2a10" stroke-width="2"/><path d="M22 58 l-3 8 h6Z M42 58 l-2 8 h6Z" fill="#e0502a"/><ellipse cx="54" cy="40" rx="15" ry="12" fill="#ff8a4a" stroke="#8a2a10" stroke-width="2"/><path d="M26 40 Q34 34 42 40" stroke="#ffd06a" stroke-width="3" fill="none"/>${E(56,37)}<path d="M62 46 q4 2 6 -1" stroke="#8a2a10" stroke-width="2" fill="none"/><circle cx="34" cy="48" r="3" fill="#ffd06a"/></g>`;
 if(id==='glitzer')return `<g id="${p}pet"><ellipse cx="22" cy="30" rx="16" ry="10" fill="#bfe8ff" opacity=".75" transform="rotate(-25 22 30)"/><ellipse cx="58" cy="30" rx="16" ry="10" fill="#bfe8ff" opacity=".75" transform="rotate(25 58 30)"/><ellipse cx="40" cy="48" rx="9" ry="13" fill="#ff9ad5" stroke="#9a3a7a" stroke-width="2"/><circle cx="40" cy="28" r="12" fill="#ffe0c8" stroke="#9a5a3a" stroke-width="2"/><path d="M28 24 Q40 8 52 24 Q46 18 40 20 Q34 18 28 24Z" fill="#ffd23a"/>${E(35,29,2.4)}${E(45,29,2.4)}<path d="M37 35 q3 2 6 0" stroke="#9a3a3a" stroke-width="1.5" fill="none"/><path d="M40 10 l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2Z" fill="#fff6a0" class="core" transform="translate(-2 0) scale(.7) translate(17 0)"/></g>`;
 if(id==='pieks')return `<g id="${p}pet"><ellipse cx="40" cy="66" rx="24" ry="4" fill="#0005"/>${Array.from({length:11},(_,i)=>{const a=Math.PI*(1.05+i*.09);return `<path d="M${40+Math.cos(a)*14} ${46+Math.sin(a)*12} L${40+Math.cos(a)*32} ${46+Math.sin(a)*28}" stroke="#4a3424" stroke-width="5" stroke-linecap="round"/>`}).join('')}<ellipse cx="38" cy="48" rx="24" ry="16" fill="#8a6a4a" stroke="#3a2414" stroke-width="2"/><ellipse cx="58" cy="52" rx="12" ry="10" fill="#e8c8a0" stroke="#6a4a2a" stroke-width="2"/><circle cx="69" cy="53" r="3" fill="#1a1010"/>${E(58,48,2.6)}</g>`;
 if(id==='uhu')return `<g id="${p}pet"><ellipse cx="40" cy="68" rx="20" ry="4" fill="#0005"/><ellipse cx="40" cy="46" rx="20" ry="22" fill="#7a5a3a" stroke="#3a2414" stroke-width="2"/><ellipse cx="40" cy="50" rx="12" ry="14" fill="#e8d0a8"/><path d="M24 18 L28 30 L34 26Z M56 18 L52 30 L46 26Z" fill="#5a3e24"/><circle cx="32" cy="32" r="8" fill="#f4e8c8"/><circle cx="48" cy="32" r="8" fill="#f4e8c8"/><circle cx="32" cy="32" r="4" fill="#ffb020" class="core"/><circle cx="48" cy="32" r="4" fill="#ffb020" class="core"/><path d="M38 38 L42 38 L40 44Z" fill="#e0a020"/></g>`;
 if(id==='hops')return `<g id="${p}pet"><ellipse cx="40" cy="68" rx="20" ry="4" fill="#0005"/><ellipse cx="34" cy="14" rx="5" ry="14" fill="#dfe8ff" stroke="#7a8aa8" stroke-width="2" transform="rotate(-12 34 14)"/><ellipse cx="48" cy="14" rx="5" ry="14" fill="#dfe8ff" stroke="#7a8aa8" stroke-width="2" transform="rotate(12 48 14)"/><ellipse cx="40" cy="52" rx="20" ry="16" fill="#dfe8ff" stroke="#7a8aa8" stroke-width="2"/><circle cx="41" cy="32" r="13" fill="#eef4ff" stroke="#7a8aa8" stroke-width="2"/>${E(36,31,2.4)}${E(46,31,2.4)}<path d="M20 46 l6 -6 l6 6 l-6 6Z" fill="#7ad8ff" class="core"/><circle cx="41" cy="37" r="2" fill="#ff9ab8"/></g>`;
 if(id==='kiesel')return `<g id="${p}pet"><rect x="22" y="22" width="36" height="30" rx="8" fill="#8a8478" stroke="#3a362e" stroke-width="2.5"/><rect x="26" y="8" width="28" height="20" rx="6" fill="#9a948a" stroke="#3a362e" stroke-width="2.5"/><rect x="31" y="14" width="6" height="5" rx="1.5" fill="#6fd0ff" class="core"/><rect x="43" y="14" width="6" height="5" rx="1.5" fill="#6fd0ff" class="core"/><rect x="12" y="26" width="11" height="20" rx="5" fill="#7a746a" stroke="#3a362e" stroke-width="2"/><rect x="57" y="26" width="11" height="20" rx="5" fill="#7a746a" stroke="#3a362e" stroke-width="2"/><rect x="26" y="50" width="11" height="14" rx="4" fill="#6a645a" stroke="#3a362e" stroke-width="2"/><rect x="43" y="50" width="11" height="14" rx="4" fill="#6a645a" stroke="#3a362e" stroke-width="2"/><circle cx="40" cy="36" r="5" fill="#6fd0ff" class="core"/></g>`;
 return `<g id="${p}pet"><ellipse cx="40" cy="64" rx="26" ry="5" fill="#5a3a1a"/><ellipse cx="40" cy="44" rx="22" ry="20" fill="#6a5a6a" stroke="#2a2030" stroke-width="2.5"/><ellipse cx="40" cy="52" rx="13" ry="10" fill="#a898a8"/><ellipse cx="40" cy="44" rx="7" ry="5" fill="#ff8aa8" stroke="#8a3a5a" stroke-width="1.5"/>${E(31,35,2.6)}${E(49,35,2.6)}<path d="M14 56 l-6 4 M14 60 l-5 6 M66 56 l6 4 M66 60 l5 6" stroke="#ffc8b0" stroke-width="3" stroke-linecap="round"/><path d="M28 20 Q40 12 52 20" stroke="#ffc24a" stroke-width="4" fill="none"/><rect x="34" y="12" width="12" height="7" rx="2" fill="#ffc24a" stroke="#8a5a06"/><circle cx="40" cy="15" r="2.4" fill="#fff6a0" class="core"/></g>`}
const petSVG=id=>`<svg viewBox="-4 0 88 72" aria-hidden="true">${petG(id,'v'+(U++))}</svg>`;
const PICKS=[['Holz',1,0],['Stein',1.5,150],['Eisen',2.2,700],['Gold',3.2,2800],['Diamant',4.6,10000],['Mithril',6.5,40000],['Drachen',9,160000],['Leere',13,650000],['Götter',18,2.6e6]];
const DEPTH=[0,120,400,1200,3500,8000,15000,35000,70000,140000,280000,550000,1.1e6,2.5e6];
const depthC=g=>g<3?DEPTH[g]:Number((300*Math.pow(3,Math.min(g,14)-1)*Math.pow(1.6,Math.max(0,g-14))).toPrecision(2));
const MINES=[{id:'alt',n:'Alte Mine',ic:'⛏',o:0,len:14,d:'Kupfer bis Ätherium'},
 {id:'frost',n:'Frostgrube',ic:'❄️',o:14,len:6,d:'Eisige Erze tief im Gletscher',th:{bg:'#0b1424',sky:'#bfe2ff',rock:'#8eb4dc',lamp:'#9fe6ff',helm:'#7ad0ff'}},
 {id:'vulkan',n:'Vulkanschlund',ic:'🌋',o:20,len:6,d:'Glühende Erze direkt an der Lava',th:{bg:'#220a04',sky:'#ffa070',rock:'#d07050',lamp:'#ff7a2a',helm:'#ff5a2a'}},
 {id:'kristall',n:'Kristallhöhle',ic:'💎',o:26,len:6,d:'Funkelnde Erze in leuchtenden Kristallen',th:{bg:'#170b26',sky:'#e6b8ff',rock:'#b08ae0',lamp:'#e08aff',helm:'#c07aff'}},
 {id:'stern',n:'Sternengrube',ic:'🌌',o:32,len:6,d:'Erze aus gefallenen Sternen',th:{bg:'#05051c',sky:'#a8b8ff',rock:'#7080c0',lamp:'#fff0a0',helm:'#f4f0ff'}}];
MINES.forEach(m=>{m.cm=m.o?Math.round(ORES[m.o].v/2):1;m.cost=depthC(m.o)});
const perfLv=()=>{try{return +(localStorage.getItem('gm-perf')||0)}catch(e){return 0}};
const nightF=()=>{if(window.__TEST&&window.__TEST.night!=null)return window.__TEST.night;const d=new Date(),h=d.getHours()+d.getMinutes()/60;return h>=21||h<5?1:h>=19?(h-19)/2:h<7?(7-h)/2:0};
const dur=sec=>{sec=Math.max(1,Math.round(sec));const d=Math.floor(sec/86400),h=Math.floor(sec%86400/3600),m=Math.floor(sec%3600/60);return d?d+' Tg. '+h+' Std.':h?h+' Std. '+m+' Min.':m?m+' Min.':sec+' Sek.'};
const incPS=()=>{let s=0;for(const m of MINES){const M=S.mines&&S.mines[m.id];if(!M)continue;let r=0,v=0;M.sh.forEach((x,i)=>{if(x.off||x.lv<=0)return;const q=shRate(i,x.lv,m.o);r+=q;v+=q*ORES[m.o+i].v});const e=elRate(M.el.lv)/prodMult();s+=r>0?v*Math.min(1,e/r):0}return s*prodMult()};
const oresOpen=()=>MINES.flatMap(m=>{const M=S.mines&&S.mines[m.id];return M?ORES.slice(m.o,m.o+M.sh.length):[]});
const MI=()=>MINES.find(m=>m.id===(S.mi||'alt'))||MINES[0],mo=()=>MI().o,cmul=()=>MI().cm;
const mineObj=()=>({sh:[{lv:1,st:0}],el:{lv:1},la:{lv:1,st:{}},mgr:0,mgrOn:true});
const mineOpen=m=>{const i=MINES.indexOf(m);if(i<=0)return true;const pv=S.mines&&S.mines[MINES[i-1].id];return !!(pv&&pv.sh.length>=MINES[i-1].len)};
function mineGo(id){if(!S.mines[id])return;S.mi=id;S.mn=S.mines[id];render();mbScroll()}
function mbScroll(){const e=document.querySelector('.mb.on'),p=e&&e.parentElement;if(p)p.scrollLeft=e.offsetLeft-p.clientWidth/2+e.clientWidth/2}
const NAMES=['Felsbrecher','Erzwolf','Glutfaust','Steinherz','Ambossa','Kieselkönig','Donnerhuf','Mira_77','Grubenhund','Lavaling','Hammerzeh','Funkenflug'];

/* ================= Helfer ================= */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const R=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const ORE=id=>ORES.find(o=>o.id===id),BP=id=>BPS.find(b=>b.id===id),SK=id=>SKINS.find(s=>s.id===id);
const fmt=n=>{n=Math.floor(n);return n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e4?(n/1e3).toFixed(1)+'k':String(n)};
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
const gemI=c=>`<i class="gem"><svg viewBox="0 0 20 20"><path d="M10 1 18 7 10 19 2 7Z" fill="${c}" stroke="${shade(c,-.5)}" stroke-width="1.3" stroke-linejoin="round"/><path d="M2 7h16M6 7l4 12 4-12M6 7l4-6 4 6" fill="none" stroke="${shade(c,.55)}" stroke-width=".9" opacity=".8"/></svg></i>`;
const emptyM=()=>Object.fromEntries(ORES.map(o=>[o.id,0]));
const wOre=w=>ORES[Math.min(13,2+w*2)];
const barI=c=>`<i class="gem"><svg viewBox="0 0 20 20"><path d="M2 14 L6 7 H14 L18 14Z" fill="${c}" stroke="${shade(c,-.5)}" stroke-width="1.3" stroke-linejoin="round"/><path d="M6 7 L7 9.5 H13 L14 7" fill="${shade(c,.45)}"/><path d="M4 13 H16" stroke="${shade(c,.6)}" stroke-width=".8" opacity=".7"/></svg></i>`;
let U=0;

/* ================= Icons ================= */
const ICO={
 gem:'<svg viewBox="0 0 24 24"><path d="M6 3h12l4 6-10 12L2 9z" fill="#3ad6ff" stroke="#0a5a7a" stroke-width="1.6" stroke-linejoin="round"/><path d="M2 9h20M8 3l-2 6 6 12 6-12-2-6" fill="none" stroke="#0a5a7a" stroke-width="1.1"/><path d="M6 9l2-6h4z" fill="#bff4ff"/></svg>',
 shop:'<svg viewBox="0 0 24 24"><path d="M3 9l2-5h14l2 5" fill="#e0502a" stroke="#5a1a0a" stroke-width="1.5" stroke-linejoin="round"/><path d="M3 9q2.2 3 4.5 0q2.2 3 4.5 0q2.2 3 4.5 0q2.2 3 4.5 0" fill="#fff3e0" stroke="#5a1a0a" stroke-width="1.3"/><rect x="5" y="11" width="14" height="10" rx="1.5" fill="#a0602a" stroke="#4a2a0e" stroke-width="1.5"/><rect x="10" y="14" width="4" height="7" fill="#5a3412"/><path d="M15 13l1.5-2 1.5 2-1.5 2z" fill="#3ad6ff" stroke="#0a5a7a" stroke-width=".8"/></svg>',
 coin:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5" fill="#f2b51f" stroke="#8a5a06" stroke-width="1.8"/><circle cx="12" cy="12" r="7" fill="#ffcf4a" stroke="#d48e0c" stroke-width="1.2"/><path d="M8.5 9.5 12 6.8l3.5 2.7-3.5 7.7z" fill="#fff3b0" stroke="#b07208" stroke-width="1.1" stroke-linejoin="round"/></svg>',
 scroll:'<svg viewBox="0 0 24 24"><path d="M6 3h11a2 2 0 012 2v13a3 3 0 01-3 3H7" fill="#f3e2b8" stroke="#7a5a2a" stroke-width="1.6"/><path d="M6 3a2 2 0 00-2 2v2h4V5a2 2 0 00-2-2z" fill="#e0c88e" stroke="#7a5a2a" stroke-width="1.6"/><path d="M9 8h7M9 11.5h7M9 15h5" stroke="#7a5a2a" stroke-width="1.6" stroke-linecap="round"/><path d="M7 21a3 3 0 01-3-3h9a3 3 0 003 3" fill="#e0c88e" stroke="#7a5a2a" stroke-width="1.6"/></svg>',
 gift:'<svg viewBox="0 0 24 24"><rect x="3" y="9" width="18" height="12" rx="2" fill="#e8402a" stroke="#7a1a0e" stroke-width="1.6"/><rect x="2" y="7" width="20" height="4" rx="1.5" fill="#ff6a4a" stroke="#7a1a0e" stroke-width="1.6"/><path d="M12 7v14" stroke="#ffd24a" stroke-width="3"/><path d="M12 7C9 2 5 4 7.5 7M12 7c3-5 7-3 4.5 0" fill="none" stroke="#ffd24a" stroke-width="2"/></svg>',
 gear:'<svg viewBox="0 0 24 24"><path d="M10.3 2h3.4l.5 2.6 2 .9 2.3-1.5 2.4 2.4-1.5 2.3.9 2 2.6.5v3.4l-2.6.5-.9 2 1.5 2.3-2.4 2.4-2.3-1.5-2 .9-.5 2.6h-3.4l-.5-2.6-2-.9-2.3 1.5-2.4-2.4 1.5-2.3-.9-2L2 13.7v-3.4l2.6-.5.9-2L4 5.5l2.4-2.4 2.3 1.5 2-.9z" fill="#b7aa98" stroke="#4a3e32" stroke-width="1.4" stroke-linejoin="round"/><circle cx="12" cy="12" r="3.6" fill="#3a2e25" stroke="#4a3e32" stroke-width="1.4"/></svg>',
 heart:'<svg viewBox="0 0 24 24"><path d="M12 21S3 15 3 8.8A4.8 4.8 0 0112 6a4.8 4.8 0 019 2.8C21 15 12 21 12 21z" fill="#ff4a5a" stroke="#7a0e1a" stroke-width="1.6"/><path d="M7 8.5a2.4 2.4 0 012.4-2" stroke="#ffb0b8" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>',
 sword:'<svg viewBox="0 0 24 24"><path d="M20 3l-1 4-9.5 9.5-2-2L17 5z" fill="#dfe6ee" stroke="#4c5763" stroke-width="1.4" stroke-linejoin="round"/><path d="M5 13l6 6M7.5 18.5l-3 3-2-2 3-3" stroke="#7a4a1a" stroke-width="2.2" stroke-linecap="round"/></svg>',
 bolt:'<svg viewBox="0 0 24 24"><path d="M13 2 4 14h6l-1 8 9-12h-6z" fill="#ffd23a" stroke="#8a5a06" stroke-width="1.5" stroke-linejoin="round"/></svg>',
 target:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" fill="#ff5a4a" stroke="#7a1a0e" stroke-width="1.5"/><circle cx="12" cy="12" r="6" fill="#fff"/><circle cx="12" cy="12" r="3" fill="#ff5a4a"/></svg>',
 shield:'<svg viewBox="0 0 24 24"><path d="M12 2l8 3v6c0 5.5-3.5 9.2-8 11-4.5-1.8-8-5.5-8-11V5z" fill="#4a90d9" stroke="#123a6a" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 5v14M7 10h10" stroke="#bfe0ff" stroke-width="2" stroke-linecap="round"/></svg>',
 burst:'<svg viewBox="0 0 24 24"><path d="M12 1l2.6 6.4L21 5l-3 6.2 5 2.8-6.6 1.6L18 22l-6-4.2L6 22l1.6-6.4L1 14l5-2.8L3 5l6.4 2.4z" fill="#ffb03a" stroke="#7a2a04" stroke-width="1.4" stroke-linejoin="round"/><circle cx="12" cy="12" r="3.5" fill="#fff3b0"/></svg>',
 wind:'<svg viewBox="0 0 24 24"><path d="M3 8h11a3 3 0 10-3-3M3 13h16a3 3 0 11-3 3M3 18h7" fill="none" stroke="#e6ffd8" stroke-width="2.4" stroke-linecap="round"/></svg>',
 fire:'<svg viewBox="0 0 24 24"><path d="M12 2c1 4 6 6 6 12a6 6 0 01-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z" fill="#ff7a1a" stroke="#7a2a04" stroke-width="1.5" stroke-linejoin="round"/><path d="M12 13c1 1.5 3 2.5 3 5a3 3 0 01-6 0c0-1.6 1-2.5 1.5-3 .2 1 .8 1.5 1.5 1.5 0-1.5-.5-2.5 0-3.5z" fill="#ffe07a"/></svg>',
 potion:'<svg viewBox="0 0 24 24"><path d="M9 2h6v2h-1v4l5 6a6 6 0 01-14 0l5-6V4H9z" fill="#ff4a8a" stroke="#6a0a30" stroke-width="1.5" stroke-linejoin="round"/><path d="M6.5 14h11" stroke="#ffb0d0" stroke-width="1.5"/><circle cx="10" cy="16.5" r="1.2" fill="#ffd0e4"/></svg>',
 pick:'<svg viewBox="0 0 24 24"><path d="M4 21l9-9" stroke="#8a5a2a" stroke-width="2.6" stroke-linecap="round"/><path d="M6 5c5-3 11-2 14 3-4-1.5-8-1.5-12 .5z" fill="#c9d3dd" stroke="#4c5763" stroke-width="1.5" stroke-linejoin="round"/></svg>',
 anvil:'<svg viewBox="0 0 24 24"><path d="M2 8h15l-3 4H9v3h6v3H4v-3h3v-3z" fill="#9aa7b4" stroke="#3a4450" stroke-width="1.5" stroke-linejoin="round"/><path d="M17 8c2 0 4-1 5-3" stroke="#3a4450" stroke-width="1.5" fill="none"/><circle cx="18" cy="3" r="1.5" fill="#ffb04a"/></svg>',
 golem:'<svg viewBox="0 0 24 24"><rect x="8" y="2" width="8" height="7" rx="2" fill="#a89c8a" stroke="#4a4036" stroke-width="1.4"/><rect x="9.6" y="4.6" width="1.8" height="1.4" fill="#ffb347"/><rect x="12.6" y="4.6" width="1.8" height="1.4" fill="#ffb347"/><rect x="5" y="10" width="14" height="8" rx="3" fill="#a89c8a" stroke="#4a4036" stroke-width="1.4"/><circle cx="12" cy="14" r="1.8" fill="#ffb347"/><rect x="2" y="10.5" width="3" height="7" rx="1.5" fill="#8d8577" stroke="#4a4036" stroke-width="1.2"/><rect x="19" y="10.5" width="3" height="7" rx="1.5" fill="#8d8577" stroke="#4a4036" stroke-width="1.2"/><rect x="7" y="18.5" width="4" height="4" rx="1" fill="#8d8577" stroke="#4a4036" stroke-width="1.2"/><rect x="13" y="18.5" width="4" height="4" rx="1" fill="#8d8577" stroke="#4a4036" stroke-width="1.2"/></svg>',
 swords:'<svg viewBox="0 0 24 24"><path d="M3 3l11 11M21 3L10 14" stroke="#dfe6ee" stroke-width="2.6" stroke-linecap="round"/><path d="M3 3l11 11M21 3L10 14" stroke="#4c5763" stroke-width=".8"/><path d="M6 15l3 3M18 15l-3 3M4.5 19.5l2.5-2.5M19.5 19.5L17 17" stroke="#8a5a2a" stroke-width="2.4" stroke-linecap="round"/></svg>',
 star:'<svg viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.5 5.7 21l1.5-7L2 9.3l7-.8z" fill="#ffd23a" stroke="#8a5a06" stroke-width="1.5" stroke-linejoin="round"/></svg>',
 trophy:'<svg viewBox="0 0 24 24"><path d="M7 3h10v5a5 5 0 01-10 0z" fill="#ffd23a" stroke="#8a5a06" stroke-width="1.5"/><path d="M7 5H3a4 4 0 004 5M17 5h4a4 4 0 01-4 5" fill="none" stroke="#8a5a06" stroke-width="1.5"/><path d="M10 13h4v4h3v4H7v-4h3z" fill="#e0a81a" stroke="#8a5a06" stroke-width="1.5"/></svg>',
 chest:'<svg viewBox="0 0 24 24"><rect x="3" y="10" width="18" height="11" rx="2" fill="#a0602a" stroke="#4a2a0e" stroke-width="1.5"/><path d="M3 10a9 6 0 0118 0z" fill="#c07a3a" stroke="#4a2a0e" stroke-width="1.5"/><path d="M3 12h18" stroke="#ffd23a" stroke-width="2"/><rect x="10" y="11" width="4" height="5" rx="1" fill="#ffd23a" stroke="#4a2a0e"/></svg>',
 lock:'<svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="2.5" fill="#b7aa98" stroke="#4a3e32" stroke-width="1.5"/><path d="M8 10V7a4 4 0 018 0v3" fill="none" stroke="#4a3e32" stroke-width="2.2"/><circle cx="12" cy="15.5" r="1.8" fill="#4a3e32"/></svg>',
 medal:'<svg viewBox="0 0 24 24"><path d="M7 2h4l1 6-3 1zM17 2h-4l-1 6 3 1z" fill="#3b8bd4" stroke="#123a6a" stroke-width="1.2"/><circle cx="12" cy="15" r="7" fill="#ffd23a" stroke="#8a5a06" stroke-width="1.5"/><path d="M12 11l1.2 2.5 2.7.3-2 1.9.5 2.7-2.4-1.3-2.4 1.3.5-2.7-2-1.9 2.7-.3z" fill="#fff3b0"/></svg>'};
try{window.__ICO=ICO}catch(e){}
const ic=(n,c='')=>`<span class="ic ${c}">${ICO[n]}</span>`;

/* ================= Spielstand (immer neu) ================= */
const S={coins:15,ore:emptyM(),bar:emptyM(),furn:{lv:1,q:[],p:0},miners:0,pick:0,depth:1,acc:0,mn:{sh:[{lv:0,st:0}],el:{lv:1},la:{lv:1,st:{}}},
 items:[],eq:{waffe:null,schild:null,helm:null,ruestung:null,beine:null,amulett:null},lvl:1,skin:'granit',
 bps:new Set(BPS.filter(b=>b.un==='s').map(b=>b.id)),skins:new Set(['granit']),
 w:0,st:1,trophies:0,tab:'mine',tut:0,id:1,gift:false,cleared:false,name:'',tips:new Set(),quests:[],stars:{},potions:0,tw:{floor:1,best:0,hp:null},tal:{str:0,skin:0,end:0,luck:0},ach:{},achSeen:{},cnt:{},pity:0,vib:true,pets:{},pet:null,xp:0,plv:1,daily:{last:'',streak:0,claimed:''},runes:{},dg:{d:'',free:1,keys:0,wins:0,act:null},prof:{t:'neuling',f:'holz'},free:{t:0,n:1},wheel:{d:'',free:1,extra:0},dgx:{max:0,sel:0,clr:{},eb:0},dgy:{d:0,t:{},clr:{},st:{}},dch:'',col:{},colGot:{},gems:0,ads:{d:'',n:0},noAds:false,boost:0,starter:false,pass:{xp:0,prem:false,got:{}}};
S.mines={alt:S.mn};S.mi='alt';
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const GN=()=>esc(S.name||'Golem');
const item=id=>S.items.find(i=>i.id===id);

/* ================= Item-Zeichnungen ================= */
function metal(o){const id='m'+(U++);return{id,u:`url(#${id})`,def:`<linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="${o.d}"/><stop offset=".42" stop-color="${o.l}"/><stop offset=".58" stop-color="${o.c}"/><stop offset="1" stop-color="${o.d}"/></linearGradient>`}}
const H='#6b4426',HD='#3b2413';
function dagger(cx,M,o,g){return `<path d="M${cx} 30 L${cx+4} 38 L${cx+4} 66 L${cx-4} 66 L${cx-4} 38Z" fill="${M}" stroke="${o.d}"/><rect x="${cx-8}" y="65" width="16" height="4" rx="2" fill="${o.d}"/><rect x="${cx-2}" y="69" width="4" height="15" rx="2" fill="${H}"/><circle cx="${cx}" cy="87" r="3.2" fill="${g}"/>`}
const DRAW={
 kurzschwert:(M,o,g)=>`<path d="M20 24 L25 33 L25 72 L15 72 L15 33Z" fill="${M}" stroke="${o.d}"/><path d="M20 29 V69" stroke="${o.l}" stroke-width="1.3" opacity=".8"/><rect x="7" y="71" width="26" height="5" rx="2.5" fill="${o.d}"/><rect x="17.5" y="76" width="5" height="14" rx="2" fill="${H}"/><path d="M17.5 80h5M17.5 84h5" stroke="${HD}"/><circle cx="20" cy="93" r="4.2" fill="${g}" stroke="${o.d}"/>`,
 langschwert:(M,o,g)=>`<path d="M20 0 L24.5 11 L24.5 67 L15.5 67 L15.5 11Z" fill="${M}" stroke="${o.d}"/><path d="M20 9 V63" stroke="${o.d}" stroke-width="1.6" opacity=".55"/><path d="M3 68 Q3 63 8 65.5 L32 65.5 Q37 63 37 68 Q37 72.5 32 70.5 L8 70.5 Q3 72.5 3 68Z" fill="${o.d}"/><circle cx="20" cy="68" r="3" fill="${g}"/><rect x="17.5" y="71" width="5" height="19" rx="2" fill="${H}"/><path d="M17.5 75h5M17.5 79h5M17.5 83h5" stroke="${HD}"/><circle cx="20" cy="93" r="4" fill="${o.c}" stroke="${o.d}"/>`,
 axt:(M,o,g)=>`<rect x="18" y="12" width="4.5" height="86" rx="2" fill="${H}"/><path d="M22 14 C35 5 43 20 40 44 C34 35 28 35 22 39Z" fill="${M}" stroke="${o.d}"/><path d="M24 18 C33 13 38 24 37 36" stroke="${o.l}" fill="none" opacity=".7"/><path d="M18 18 L9 23 L18 30Z" fill="${o.d}"/><rect x="16.5" y="10" width="7.5" height="7" rx="2" fill="${o.d}"/><circle cx="26" cy="27" r="2.6" fill="${g}"/>`,
 doppelaxt:(M,o,g)=>`<rect x="18" y="6" width="4.5" height="92" rx="2" fill="${H}"/><path d="M22 12 C33 3 41 18 40 42 C34 33 28 33 22 37Z" fill="${M}" stroke="${o.d}"/><path d="M18.5 12 C7.5 3 -.5 18 .5 42 C6.5 33 12.5 33 18.5 37Z" fill="${M}" stroke="${o.d}"/><rect x="15" y="3" width="10.5" height="10" rx="3" fill="${o.d}"/><circle cx="20.25" cy="8" r="3.2" fill="${g}"/><path d="M18 30h4.5" stroke="${o.d}" stroke-width="3"/>`,
 kolben:(M,o,g)=>`<rect x="18" y="30" width="4.5" height="68" rx="2" fill="${H}"/><ellipse cx="20.25" cy="19" rx="11" ry="15" fill="${M}" stroke="${o.d}"/><path d="M7 8 L13 13M33.5 8 L27.5 13M7 30 L13 25M33.5 30 L27.5 25M20.25 1 V6" stroke="${o.c}" stroke-width="3.5" stroke-linecap="round"/><path d="M20.25 6 V32M10 19 H30.5" stroke="${o.d}" stroke-width="1.6"/><circle cx="20.25" cy="19" r="3.4" fill="${g}"/><rect x="15.5" y="32" width="9.5" height="5" rx="2" fill="${o.d}"/>`,
 hammer:(M,o,g)=>`<rect x="18" y="24" width="4.5" height="74" rx="2" fill="${H}"/><path d="M15.5 8 L20.25 -4 L25 8Z" fill="${o.c}" stroke="${o.d}"/><rect x="2" y="7" width="36.5" height="19" rx="3" fill="${M}" stroke="${o.d}"/><rect x="2" y="7" width="6" height="19" fill="${o.d}" opacity=".45"/><rect x="32.5" y="7" width="6" height="19" fill="${o.d}" opacity=".45"/><rect x="13" y="12" width="14.5" height="9" rx="2" fill="${g}" stroke="${o.d}"/><path d="M18 40h4.5M18 46h4.5" stroke="${HD}" stroke-width="2"/>`,
 speer:(M,o,g)=>`<rect x="18.8" y="16" width="3" height="82" rx="1.5" fill="${H}"/><path d="M20.3 -2 L26.5 14 L20.3 25 L14.1 14Z" fill="${M}" stroke="${o.d}"/><path d="M20.3 2 V21" stroke="${o.l}"/><rect x="17.3" y="23" width="6" height="4" rx="1" fill="${o.d}"/><circle cx="20.3" cy="30" r="2.5" fill="${g}"/><path d="M22 29 q7 7 2 16M19 29 q-6 8 -1 15" stroke="#c2312b" stroke-width="2" fill="none"/>`,
 dolche:(M,o,g)=>`<g transform="rotate(-17 20 72)">${dagger(14,M,o,g)}</g><g transform="rotate(17 20 72)">${dagger(26,M,o,g)}</g>`,
 saebel:(M,o,g)=>`<path d="M17 70 C13 50 15 24 32 3 C27 24 27 48 24.5 70Z" fill="${M}" stroke="${o.d}"/><path d="M19.5 66 C17 47 19 28 29 10" stroke="${o.l}" fill="none" opacity=".8"/><path d="M7 73 Q20.5 66 34 73" stroke="${o.d}" stroke-width="4.5" fill="none" stroke-linecap="round"/><rect x="18.3" y="73" width="5" height="17" rx="2" fill="${H}"/><path d="M23.5 76 q8 4 2 15" stroke="${o.d}" stroke-width="2.5" fill="none"/><circle cx="20.8" cy="92" r="3.6" fill="${g}"/>`,
 hellebarde:(M,o,g)=>`<rect x="18.8" y="10" width="3" height="88" rx="1.5" fill="${H}"/><path d="M20.3 -4 L23.8 11 L20.3 18 L16.8 11Z" fill="${M}" stroke="${o.d}"/><path d="M22 16 C35 11 41 22 39 42 C33 35 27 35 22 37Z" fill="${M}" stroke="${o.d}"/><path d="M18.8 21 L7 16 L11 25 L18.8 28Z" fill="${o.d}"/><circle cx="27" cy="27" r="2.6" fill="${g}"/><path d="M18.8 42h3" stroke="${o.d}" stroke-width="3"/>`,
 morgenstern:(M,o,g)=>`<rect x="18" y="42" width="4.5" height="56" rx="2" fill="${H}"/><path d="M20.25 42 V31" stroke="${o.d}" stroke-width="3" stroke-dasharray="3 2"/>${[0,45,90,135,180,225,270,315].map(a=>`<path d="M17.5 7 L20.25 -1 L23 7Z" fill="${o.c}" stroke="${o.d}" transform="rotate(${a} 20.25 18)"/>`).join('')}<circle cx="20.25" cy="18" r="12" fill="${M}" stroke="${o.d}"/><circle cx="20.25" cy="18" r="3.8" fill="${g}"/><rect x="15.5" y="40" width="9.5" height="5" rx="2" fill="${o.d}"/>`,
 sense:(M,o,g)=>`<rect x="24.5" y="6" width="3.5" height="92" rx="1.6" fill="${HD}" transform="rotate(5 26 50)"/><path d="M27 8 C17 -1 1 1 -8 18 C5 9 17 11 27 19Z" fill="${M}" stroke="${o.d}"/><path d="M22 9 C13 5 4 8 -2 14" stroke="${o.l}" fill="none" opacity=".7"/><circle cx="26.5" cy="13" r="3.4" fill="${g}"/><path d="M-4 24 q6 -5 12 0M2 30 q5 -4 10 0" stroke="${g}" stroke-width="1.6" fill="none" opacity=".75"/>`,
 rundschild:(M,o,g)=>`<circle cx="30" cy="30" r="27" fill="${M}" stroke="${o.d}" stroke-width="3"/><circle cx="30" cy="30" r="19" fill="none" stroke="${o.d}" stroke-width="2" opacity=".7"/>${[0,45,90,135,180,225,270,315].map(a=>`<circle cx="30" cy="7" r="1.8" fill="${o.l}" transform="rotate(${a} 30 30)"/>`).join('')}<circle cx="30" cy="30" r="8" fill="${o.l}" stroke="${o.d}" stroke-width="2"/><circle cx="30" cy="30" r="3.6" fill="${g}"/>`,
 turmschild:(M,o,g)=>`<path d="M10 3 H50 Q55 3 55 8 V38 Q55 52 30 59 Q5 52 5 38 V8 Q5 3 10 3Z" fill="${M}" stroke="${o.d}" stroke-width="3"/><path d="M30 10 V50M15 24 H45" stroke="${g}" stroke-width="5" stroke-linecap="round"/><path d="M30 10 V50M15 24 H45" stroke="${o.d}" stroke-width="1.5" opacity=".4"/><circle cx="30" cy="24" r="4.5" fill="${o.l}" stroke="${o.d}"/>`,
 helm:(M,o,g)=>`<path d="M9 38 Q9 7 30 7 Q51 7 51 38 V48 H41 V34 H19 V48 H9Z" fill="${M}" stroke="${o.d}" stroke-width="2.5"/><path d="M30 7 V34" stroke="${o.d}" stroke-width="3" opacity=".6"/><rect x="27" y="30" width="6" height="18" rx="2" fill="${o.d}"/><path d="M9 30 H19M41 30 H51" stroke="${o.d}" stroke-width="2"/><circle cx="30" cy="17" r="3.4" fill="${g}"/>`,
 hoerner:(M,o,g)=>`<path d="M12 24 Q-2 20 0 0 Q7 14 18 17Z" fill="#efe4cc" stroke="#8f7f5f" stroke-width="1.5"/><path d="M48 24 Q62 20 60 0 Q53 14 42 17Z" fill="#efe4cc" stroke="#8f7f5f" stroke-width="1.5"/><path d="M9 38 Q9 7 30 7 Q51 7 51 38 V48 H41 V34 H19 V48 H9Z" fill="${M}" stroke="${o.d}" stroke-width="2.5"/><path d="M9 26 H51" stroke="${o.d}" stroke-width="4"/><rect x="27" y="30" width="6" height="18" rx="2" fill="${o.d}"/><circle cx="30" cy="17" r="3.6" fill="${g}"/>`,
 brust:(M,o,g)=>`<path d="M7 9 Q30 1 53 9 L49 44 Q30 59 11 44Z" fill="${M}" stroke="${o.d}" stroke-width="2.5"/><path d="M21 6 Q30 15 39 6" fill="${o.d}"/><path d="M30 15 V52" stroke="${o.d}" stroke-width="1.6" opacity=".6"/><path d="M14 30 Q30 38 46 30" stroke="${o.d}" fill="none" stroke-width="1.6" opacity=".6"/>${[[13,14],[47,14],[16,40],[44,40]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="${o.l}"/>`).join('')}<circle cx="30" cy="27" r="4" fill="${g}" stroke="${o.d}"/>`,
 platte:(M,o,g)=>`<ellipse cx="8" cy="12" rx="10" ry="8" fill="${M}" stroke="${o.d}" stroke-width="2"/><ellipse cx="52" cy="12" rx="10" ry="8" fill="${M}" stroke="${o.d}" stroke-width="2"/><path d="M8 10 Q30 2 52 10 L49 46 Q30 60 11 46Z" fill="${M}" stroke="${o.d}" stroke-width="2.5"/><path d="M21 7 Q30 15 39 7" fill="${o.d}"/><path d="M12 24 H48M12 34 H48" stroke="${o.d}" stroke-width="2" opacity=".55"/><rect x="11" y="44" width="38" height="6" rx="2" fill="${HD}"/><rect x="26" y="43" width="8" height="8" rx="1" fill="${o.l}"/><circle cx="30" cy="18" r="4.4" fill="${g}" stroke="${o.d}"/>`};
Object.assign(DRAW,{
 katana:(M,o,g)=>`<path d="M19 66 C17 44 18 20 25 0 C27 20 25 44 23 66Z" fill="${M}" stroke="${o.d}"/><path d="M20.5 62 C19.5 42 20.5 22 24.5 4" stroke="${o.l}" stroke-width="1" fill="none"/><ellipse cx="21" cy="67.5" rx="8" ry="3" fill="${o.d}"/><circle cx="21" cy="67.5" r="2" fill="${g}"/><rect x="18.5" y="70" width="5" height="22" rx="2" fill="#2a2a3a"/><path d="M18.5 73l5 3M23.5 73l-5 3M18.5 79l5 3M23.5 79l-5 3M18.5 85l5 3M23.5 85l-5 3" stroke="${g}" stroke-width="1"/><rect x="18" y="92" width="6" height="3" rx="1" fill="${o.d}"/>`,
 flegel:(M,o,g)=>`<rect x="18" y="52" width="4.5" height="46" rx="2" fill="${H}"/><rect x="16" y="50" width="8.5" height="5" rx="2" fill="${o.d}"/><path d="M20.25 50 Q22 40 28 30" stroke="${o.d}" stroke-width="2.5" stroke-dasharray="3 2" fill="none"/>${[0,60,120,180,240,300].map(a=>`<path d="M27 8 L30 0 L33 8Z" fill="${o.c}" stroke="${o.d}" transform="rotate(${a} 30 18)"/>`).join('')}<circle cx="30" cy="18" r="11" fill="${M}" stroke="${o.d}"/><circle cx="30" cy="18" r="3.5" fill="${g}"/>`,
 dreizack:(M,o,g)=>`<rect x="18.8" y="18" width="3" height="80" rx="1.5" fill="${H}"/><path d="M8 2 L10 22 Q20 30 30 22 L32 2 L28 8 L27 20 Q20 24 13 20 L12 8Z" fill="${M}" stroke="${o.d}"/><path d="M20.3 -6 L23 10 L20.3 26 L17.6 10Z" fill="${M}" stroke="${o.d}"/><circle cx="20.3" cy="29" r="3" fill="${g}"/>`,
 runenklinge:(M,o,g)=>`<path d="M20 -2 L27 10 L26 66 L14 66 L13 10Z" fill="${M}" stroke="${o.d}"/><path d="M20 6 V62" stroke="${o.d}" stroke-width="2" opacity=".5"/>${[16,28,40,52].map(y=>`<path d="M17 ${y} l3 -4 l3 4 l-3 4z" fill="${g}" opacity=".9"/>`).join('')}<path d="M2 66 L38 66 L34 72 L6 72Z" fill="${o.d}"/><circle cx="20" cy="69" r="3.5" fill="${g}"/><rect x="17.5" y="72" width="5" height="18" rx="2" fill="${HD}"/><path d="M14 92 L20 98 L26 92 L20 88Z" fill="${g}" stroke="${o.d}"/>`,
 schattendolch:(M,o,g)=>`<path d="M22 70 C14 52 16 34 26 14 C26 34 28 50 28 70Z" fill="${M}" stroke="${o.d}"/><path d="M24 64 C19 50 20 36 25 22" stroke="${g}" stroke-width="1.6" fill="none" opacity=".85"/><path d="M12 72 Q25 64 36 72 Q25 78 12 72Z" fill="#2a2040" stroke="${o.d}"/><rect x="22.5" y="74" width="5" height="16" rx="2" fill="#2a2040"/><circle cx="25" cy="93" r="4" fill="${g}" stroke="#2a2040" stroke-width="1.5"/>`,
 drachenschild:(M,o,g)=>`<path d="M30 2 L56 10 Q56 40 30 58 Q4 40 4 10Z" fill="${M}" stroke="${o.d}" stroke-width="3"/><path d="M30 14 Q18 18 14 30 Q24 26 30 30 Q36 26 46 30 Q42 18 30 14Z" fill="${g}" opacity=".9"/><path d="M30 30 V46" stroke="${g}" stroke-width="3"/><circle cx="30" cy="24" r="3" fill="${o.l}"/>`,
 drachenhelm:(M,o,g)=>`<path d="M30 0 L34 10 L30 8 L26 10Z M18 4 L24 12 L18 12Z M42 4 L36 12 L42 12Z" fill="${g}"/><path d="M9 38 Q9 9 30 9 Q51 9 51 38 V48 H41 V34 H19 V48 H9Z" fill="${M}" stroke="${o.d}" stroke-width="2.5"/><path d="M14 24 Q30 16 46 24" stroke="${o.d}" stroke-width="2" fill="none"/><path d="M9 34 L2 40 M51 34 L58 40" stroke="${o.d}" stroke-width="3"/><rect x="27" y="30" width="6" height="18" rx="2" fill="${o.d}"/><circle cx="30" cy="20" r="3.4" fill="${g}"/>`,
 schuppen:(M,o,g)=>`<path d="M7 9 Q30 1 53 9 L49 46 Q30 60 11 46Z" fill="${M}" stroke="${o.d}" stroke-width="2.5"/>${[14,22,30,38].map((y,r)=>[0,1,2,3].map(i=>`<path d="M${12+i*9+(r%2?4.5:0)} ${y} q4.5 7 9 0" fill="none" stroke="${o.d}" stroke-width="1.5" opacity=".7"/>`).join('')).join('')}<path d="M21 6 Q30 14 39 6" fill="${o.d}"/><circle cx="30" cy="28" r="4.5" fill="${g}" stroke="${o.d}"/>`});
Object.assign(DRAW,{
 lederbeine:(M,o,g)=>`<path d="M12 6 H48 L46 30 L38 58 H30 L30 30 L30 58 H22 L14 30Z" fill="#8a5a2a" stroke="#3a2412" stroke-width="2.5" stroke-linejoin="round"/><rect x="12" y="6" width="36" height="7" rx="2" fill="${M}" stroke="${o.d}" stroke-width="2"/><circle cx="30" cy="9.5" r="3" fill="${g}"/><path d="M18 36 h8 M34 36 h8" stroke="${M}" stroke-width="4"/>`,
 kettenbeine:(M,o,g)=>`<path d="M12 6 H48 L46 30 L38 58 H31 V30 H29 V58 H22 L14 30Z" fill="${M}" stroke="${o.d}" stroke-width="2.5" stroke-linejoin="round"/>${[14,22,30,38,46].map(y=>`<path d="M14 ${y} q4 3 8 0 q4 3 8 0 q4 3 8 0 q4 3 8 0" stroke="${o.d}" stroke-width="1.2" fill="none" opacity=".7"/>`).join('')}<rect x="12" y="4" width="36" height="7" rx="2" fill="${o.d}"/><circle cx="30" cy="7.5" r="3" fill="${g}"/>`,
 plattenbeine:(M,o,g)=>`<path d="M11 5 H49 L47 30 L40 58 H31 V30 H29 V58 H20 L13 30Z" fill="${M}" stroke="${o.d}" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="21" cy="32" rx="6" ry="5" fill="${o.l}" stroke="${o.d}" stroke-width="1.5"/><ellipse cx="39" cy="32" rx="6" ry="5" fill="${o.l}" stroke="${o.d}" stroke-width="1.5"/><path d="M15 18 H45" stroke="${o.d}" stroke-width="2"/><rect x="11" y="3" width="38" height="8" rx="2" fill="${o.d}"/><circle cx="30" cy="7" r="3.2" fill="${g}"/>`,
 drachenbeine:(M,o,g)=>`<path d="M11 5 H49 L47 30 L41 58 H31 V30 H29 V58 H19 L13 30Z" fill="${M}" stroke="${o.d}" stroke-width="2.5" stroke-linejoin="round"/>${[16,26,40,50].map((y,r)=>`<path d="M${15+(r%2)*3} ${y} q3 5 6 0 q3 5 6 0 M${35+(r%2)*3} ${y} q3 5 6 0" stroke="${o.d}" fill="none" stroke-width="1.4"/>`).join('')}<path d="M21 30 l-6 -6 l7 2Z M39 30 l6 -6 l-7 2Z" fill="${g}"/><rect x="11" y="3" width="38" height="8" rx="2" fill="${o.d}"/><circle cx="30" cy="7" r="3.4" fill="${g}"/>`,
 zahnkette:(M,o,g)=>`<path d="M8 8 Q30 44 52 8" stroke="#6a4a2a" stroke-width="3" fill="none"/>${[[14,20],[20,28],[40,28],[46,20]].map(([x,y])=>`<path d="M${x-3} ${y} l3 9 l3 -9Z" fill="#f2ead8" stroke="#8a7a5a"/>`).join('')}<path d="M24 34 L30 56 L36 34Z" fill="#f8f2e2" stroke="#8a7a5a" stroke-width="2"/><circle cx="30" cy="36" r="5" fill="${M}" stroke="${o.d}" stroke-width="2"/><circle cx="30" cy="36" r="2.4" fill="${g}"/>`,
 herzstein:(M,o,g)=>`<path d="M10 6 Q30 34 50 6" stroke="${M}" stroke-width="3" fill="none"/><path d="M30 56 L12 36 Q6 24 18 20 Q26 18 30 26 Q34 18 42 20 Q54 24 48 36Z" fill="${M}" stroke="${o.d}" stroke-width="2.5"/><path d="M30 48 L19 36 Q16 29 22 27 Q27 26 30 32 Q33 26 38 27 Q44 29 41 36Z" fill="#ff3b5b" class="core"/><circle cx="25" cy="31" r="2" fill="#fff" opacity=".8"/>`,
 runenamulett:(M,o,g)=>`<path d="M10 4 Q30 30 50 4" stroke="${o.d}" stroke-width="3" fill="none"/><circle cx="30" cy="38" r="17" fill="${M}" stroke="${o.d}" stroke-width="3"/><circle cx="30" cy="38" r="11" fill="${o.d}"/><path d="M30 29 v18 M24 33 l12 10 M36 33 l-12 10" stroke="${g}" stroke-width="2.4" stroke-linecap="round" class="core"/><rect x="27" y="17" width="6" height="6" rx="1.5" fill="${M}" stroke="${o.d}"/>`,
 sternenamulett:(M,o,g)=>`<path d="M10 4 Q30 28 50 4" stroke="${M}" stroke-width="3" fill="none"/><path d="M30 18 L35 31 L49 32 L38 41 L42 55 L30 47 L18 55 L22 41 L11 32 L25 31Z" fill="${M}" stroke="${o.d}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="30" cy="38" r="6" fill="${g}" class="core"/><circle cx="30" cy="38" r="10" fill="${g}" opacity=".25"/>`});
const DRAWAL={sturmklinge:'runenklinge',tiefseedreizack:'dreizack',magmahammer:'hammer',sternenschild:'drachenschild',leerenkrone:'drachenhelm'};
function drawItem(it){const o=ORE(it.mat),m=metal(o);return `<defs>${m.def}</defs>`+DRAW[DRAWAL[it.bp]||it.bp](m.u,o,it.gem&&JW[it.gem]?JW[it.gem].c:RAR[it.rar].c)}
function itemSVG(it){const arm=BP(it.bp).slot!=='waffe';return `<svg class="g${it.rar}${it.gem?' gm gm-'+it.gem:''}" style="${it.gem&&JW[it.gem]?'--gc:'+JW[it.gem].c:''}" viewBox="${arm?'-2 -2 64 64':'-9 -6 58 106'}" overflow="visible" aria-hidden="true"><defs><filter id="irim" x="-20%" y="-20%" width="140%" height="140%"><feMorphology operator="dilate" radius=".9" in="SourceAlpha" result="d"/><feFlood flood-color="#120a04"/><feComposite in2="d" operator="in" result="o"/><feGaussianBlur in="SourceAlpha" stdDeviation="1.2" result="b"/><feSpecularLighting in="b" surfaceScale="2.5" specularConstant=".9" specularExponent="18" lighting-color="#fff" result="sp"><fePointLight x="-30" y="-40" z="60"/></feSpecularLighting><feComposite in="sp" in2="SourceAlpha" operator="in" result="sp2"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/><feMergeNode in="sp2"/></feMerge></filter></defs><g filter="url(#irim)">${drawItem(it)}</g></svg>`}

/* ================= Golem ================= */
function golemG(skinId,eq,p='pl',arm=0,block=false,lv=0){
 const k=SK(skinId),it=s=>eq[s]?(typeof eq[s]==='object'?eq[s]:item(eq[s])):null;
 const W=it('waffe'),Sh=it('schild'),Hm=it('helm'),A=it('ruestung'),Bn=it('beine'),Am=it('amulett'),bo=Bn?ORE(Bn.mat):null,ao=Am?ORE(Am.mat):null;
 const legA=x=>bo?`<rect x="${x+1}" y="116" width="22" height="34" rx="6" fill="${bo.c}" stroke="${bo.d}" stroke-width="2.5"/><ellipse cx="${x+12}" cy="132" rx="7" ry="5" fill="${bo.l}" stroke="${bo.d}" stroke-width="1.5"/><rect x="${x-1}" y="148" width="26" height="6" rx="2" fill="${bo.d}"/>`:'';
 const crack=k.crack||k.d;
 return `<defs><linearGradient id="${p}gb" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="${k.l}"/><stop offset=".45" stop-color="${k.b}"/><stop offset="1" stop-color="${k.d}"/></linearGradient><radialGradient id="${p}cg"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="${k.core}"/><stop offset="1" stop-color="${k.core}" stop-opacity="0"/></radialGradient></defs>${lv>=5?`<ellipse cx="70" cy="96" rx="74" ry="86" fill="${k.core}" opacity=".16" class="core"/>`:''}<ellipse cx="70" cy="164" rx="50" ry="7" fill="#0006"/>
 <g id="${p}LL"><rect x="40" y="114" width="24" height="46" rx="7" fill="url(#${p}gb)" stroke="${k.d}" stroke-width="3"/><rect x="38" y="150" width="28" height="12" rx="4" fill="${k.d}"/>${legA(40)}</g>
 <g id="${p}LR"><rect x="76" y="114" width="24" height="46" rx="7" fill="url(#${p}gb)" stroke="${k.d}" stroke-width="3"/><rect x="74" y="150" width="28" height="12" rx="4" fill="${k.d}"/>${legA(76)}</g>
 <rect x="15" y="62" width="24" height="56" rx="10" fill="url(#${p}gb)" stroke="${k.d}" stroke-width="3"/><circle cx="27" cy="120" r="11" fill="${k.d}"/>
 <rect x="30" y="56" width="80" height="66" rx="20" fill="url(#${p}gb)" stroke="${k.d}" stroke-width="3"/>
 <path d="M38 64 Q70 54 102 64" stroke="${k.l}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>
 <path d="M44 72 L52 84 L48 96M96 76 L88 88 L94 104M60 108 L70 100 L80 110" stroke="${crack}" stroke-width="2.5" fill="none" opacity="${k.crack?.95:.6}"/>
 ${k.moss?`<path d="M32 70 Q40 58 56 60 Q48 66 40 74Z M92 112 Q104 104 108 92 Q108 108 96 118Z M46 152 Q52 144 60 150Z" fill="${k.moss}"/>`:''}
 ${A?`<g transform="translate(34 50) scale(1.2)">${drawItem(A)}</g>`:''}
 ${lv>=10?`<path d="M40 70 l6 6 l-4 8 M100 70 l-6 6 l4 8 M56 112 h28" stroke="${k.core}" stroke-width="3" fill="none" class="core" stroke-linecap="round"/>`:''}<circle cx="70" cy="86" r="13" fill="${k.d}"/><circle cx="70" cy="86" r="9" fill="${k.core}" class="core"/><circle cx="70" cy="86" r="24" fill="url(#${p}cg)" opacity=".55" class="core"/>
 ${Am?`<path d="M52 56 Q70 74 88 56" stroke="${ao.l}" stroke-width="2.5" fill="none"/><circle cx="70" cy="68" r="7" fill="${ao.c}" stroke="${ao.d}" stroke-width="2"/><circle cx="70" cy="68" r="3.5" fill="${RAR[Am.rar].c}" class="core"/>`:''}
 <rect x="46" y="16" width="48" height="42" rx="11" fill="url(#${p}gb)" stroke="${k.d}" stroke-width="3"/>
 <path d="M50 22 Q70 16 90 22" stroke="${k.l}" stroke-width="4" fill="none" opacity=".8"/>
 ${Hm?`<g transform="translate(41 1) scale(.97)">${drawItem(Hm)}</g>`:''}
 <rect x="53" y="32" width="13" height="9" rx="3" fill="${k.core}" opacity=".3"/><rect x="74" y="32" width="13" height="9" rx="3" fill="${k.core}" opacity=".3"/>
 <rect x="54" y="33" width="11" height="7" rx="2" fill="${k.core}"/><rect x="75" y="33" width="11" height="7" rx="2" fill="${k.core}"/>
 <path d="M60 49 H80" stroke="${k.d}" stroke-width="3" stroke-linecap="round"/>
 ${lv>=15&&!Hm?`<path d="M50 16 L54 2 L62 12 L70 -2 L78 12 L86 2 L90 16Z" fill="#ffd23a" stroke="#8a5a06" stroke-width="2"/><circle cx="70" cy="8" r="3" fill="#ff4a5a"/>`:''}
 <g id="${p}Sh" transform="${block?'translate(56 52) scale(.85)':'translate(1 74) scale(.78)'}">${Sh?drawItem(Sh):''}</g>
 <ellipse id="${p}Bar" cx="128" cy="96" rx="14" ry="54" fill="#6fd0ff" opacity="${block?.45:0}"/>
 <g id="${p}Arm" transform="rotate(${arm} 113 66)">
  <rect x="101" y="62" width="24" height="56" rx="10" fill="url(#${p}gb)" stroke="${k.d}" stroke-width="3"/>
  ${W&&W.el?`<g transform="translate(113 120) rotate(24) scale(1.05) translate(-20 -86)"><ellipse cx="20" cy="34" rx="20" ry="56" fill="${EL[W.el.k].c}" opacity=".45" class="elg"/></g>`:''}${W?`<g transform="translate(113 120) rotate(24) scale(1.05) translate(-20 -86)">${drawItem(W)}</g>`:''}
  <circle cx="113" cy="120" r="10" fill="${k.d}"/><path d="M106 116 h14" stroke="${k.b}" stroke-width="2"/>
 </g>`}
function golemSVG(skin=S.skin,eq=S.eq,lv){return `<svg viewBox="0 -8 140 180" overflow="visible" aria-hidden="true"><defs><filter id="grim" x="-10%" y="-10%" width="120%" height="120%"><feMorphology operator="dilate" radius="1.3" in="SourceAlpha" result="d"/><feFlood flood-color="#0e0804"/><feComposite in2="d" operator="in" result="o"/><feGaussianBlur in="SourceAlpha" stdDeviation="1.1" result="b"/><feSpecularLighting in="b" surfaceScale="2" specularConstant=".32" specularExponent="24" lighting-color="#ffe8c8" result="sp"><fePointLight x="20" y="-60" z="90"/></feSpecularLighting><feComposite in="sp" in2="SourceAlpha" operator="in" result="sp2"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/><feMergeNode in="sp2"/></feMerge></filter></defs><g filter="url(#grim)">${golemG(skin,eq,'v'+(U++),0,false,lv===undefined?(eq===S.eq?S.lvl:0):lv)}</g></svg>`}

/* ================= Monster ================= */
function shade(h,f){const n=parseInt(h.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const t=f<0?0:255,a=Math.abs(f);r=Math.round(r+(t-r)*a);g=Math.round(g+(t-g)*a);b=Math.round(b+(t-b)*a);return '#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1)}
const SH='<ellipse cx="70" cy="164" rx="50" ry="7" fill="#0006"/>';
const MON={
 mimic:(c,d,l)=>`${SH}<rect x="26" y="104" width="90" height="58" rx="6" fill="${c}" stroke="${d}" stroke-width="3"/><rect x="26" y="126" width="90" height="8" fill="${d}"/><rect x="64" y="122" width="14" height="16" rx="3" fill="#ffd23a" stroke="#8a5a10" stroke-width="2"/><path d="M24 104 L30 62 Q71 48 112 62 L118 104Z" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M30 64 Q71 52 112 64" stroke="${d}" stroke-width="5" fill="none"/>${[34,48,62,76,90,104].map(x=>`<path d="M${x} 104 l6 -14 l6 14Z" fill="#fff" stroke="#888" stroke-width="1"/>`).join('')}${[40,54,68,82,96].map(x=>`<path d="M${x} 104 l6 12 l6 -12Z" fill="#fff" stroke="#888" stroke-width="1"/>`).join('')}<path d="M60 106 Q72 132 86 112" fill="#ff4a6a" stroke="#a01a3a" stroke-width="2"/><circle cx="52" cy="80" r="8" fill="#ffe14a"/><circle cx="90" cy="80" r="8" fill="#ffe14a"/><circle cx="53" cy="81" r="3.5" fill="#111"/><circle cx="89" cy="81" r="3.5" fill="#111"/>`,
 imp:(c,d,l)=>`${SH}<path d="M50 96 Q14 70 8 102 Q26 98 32 112Z M92 96 Q128 70 134 102 Q116 98 110 112Z" fill="${d}" stroke="${shade(d,-.4)}" stroke-width="2"/><path d="M96 140 Q126 146 122 120 L130 116 L118 112" stroke="${d}" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="56" y="136" width="10" height="26" rx="4" fill="${d}"/><rect x="76" y="136" width="10" height="26" rx="4" fill="${d}"/><ellipse cx="71" cy="120" rx="26" ry="24" fill="${c}" stroke="${d}" stroke-width="3"/><circle cx="71" cy="84" r="24" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M52 66 L44 40 L62 62Z M90 66 L98 40 L80 62Z" fill="#2a1a10" stroke="#000" stroke-width="2"/><circle cx="62" cy="82" r="6" fill="#ffe14a"/><circle cx="80" cy="82" r="6" fill="#ffe14a"/><circle cx="62" cy="83" r="2.6" fill="#111"/><circle cx="80" cy="83" r="2.6" fill="#111"/><path d="M60 96 Q71 104 82 96" stroke="#111" stroke-width="3" fill="none"/><path d="M64 97 l3 4 l3 -4 M74 97 l3 4 l3 -4" fill="#fff"/><path d="M71 112 q-6 -10 0 -18 q6 8 0 18Z" fill="#ffd23a" opacity=".85"/>`,
 crab:(c,d,l)=>`${SH}${[-1,1].map(s=>[0,1,2].map(i=>`<path d="M${71+s*30} ${132+i*4} q${s*20} ${-8+i*4} ${s*30} ${22+i*4}" stroke="${d}" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('')).join('')}<ellipse cx="71" cy="128" rx="44" ry="26" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M36 120 Q71 104 106 120" stroke="${l}" stroke-width="5" fill="none" opacity=".7"/>${[-1,1].map(s=>`<path d="M${71+s*36} 116 Q${71+s*52} 90 ${71+s*50} 76" stroke="${d}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M${71+s*50} 78 q${s*16} -18 ${s*4} -32 q${-s*6} 14 ${-s*14} 10 q${s*2} 14 ${s*10} 22Z" fill="${c}" stroke="${d}" stroke-width="3"/>`).join('')}<path d="M60 104 V90 M82 104 V90" stroke="${d}" stroke-width="4"/><circle cx="60" cy="88" r="7" fill="#fff" stroke="${d}" stroke-width="2"/><circle cx="82" cy="88" r="7" fill="#fff" stroke="${d}" stroke-width="2"/><circle cx="60" cy="89" r="3" fill="#111"/><circle cx="82" cy="89" r="3" fill="#111"/>`,
 schleim:(c,d,l)=>`${SH}<path d="M18 162 Q10 120 42 102 Q58 66 86 84 Q126 100 124 162Z" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M38 116 Q48 98 62 94" stroke="${l}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/><circle cx="50" cy="124" r="10" fill="#fff"/><circle cx="80" cy="124" r="10" fill="#fff"/><circle cx="46" cy="126" r="5" fill="#111"/><circle cx="76" cy="126" r="5" fill="#111"/><path d="M52 146 Q64 154 78 146" stroke="#111" stroke-width="3" fill="none"/><circle cx="104" cy="140" r="5" fill="${l}" opacity=".6"/>`,
 goblin:(c,d,l)=>`${SH}<rect x="56" y="128" width="13" height="32" rx="4" fill="${d}"/><rect x="76" y="128" width="13" height="32" rx="4" fill="${d}"/><path d="M44 96 Q72 84 100 96 L102 138 Q72 148 42 138Z" fill="#6b4a2b" stroke="#3d2914" stroke-width="3"/><path d="M44 116 H102" stroke="#3d2914" stroke-width="4"/><rect x="92" y="98" width="13" height="34" rx="6" fill="${c}" stroke="${d}" stroke-width="2"/><path d="M40 122 L16 66 Q12 52 25 50 Q37 52 34 66 L48 120Z" fill="#7a5230" stroke="#3d2914" stroke-width="2.5"/><circle cx="22" cy="60" r="2.5" fill="#bbb"/><circle cx="30" cy="68" r="2.5" fill="#bbb"/><rect x="34" y="100" width="14" height="30" rx="6" fill="${c}" stroke="${d}" stroke-width="2"/><path d="M50 64 L14 48 L50 82Z" fill="${c}" stroke="${d}" stroke-width="2.5"/><path d="M92 64 L124 52 L92 82Z" fill="${c}" stroke="${d}" stroke-width="2.5"/><ellipse cx="71" cy="72" rx="25" ry="23" fill="${c}" stroke="${d}" stroke-width="3"/><ellipse cx="60" cy="68" rx="6" ry="5" fill="#ffe14a"/><ellipse cx="82" cy="68" rx="6" ry="5" fill="#ffe14a"/><circle cx="58" cy="69" r="2.6" fill="#111"/><circle cx="80" cy="69" r="2.6" fill="#111"/><path d="M60 84 Q71 92 82 84" fill="#2a1a10"/><path d="M63 85 l3 5 l3 -5M75 85 l3 5 l3 -5" fill="#fff"/>`,
 bat:(c,d,l)=>`<ellipse cx="70" cy="164" rx="26" ry="5" fill="#0005"/><path d="M70 92 Q40 46 2 70 Q20 78 18 94 Q34 86 40 102 Q54 90 70 102Z" fill="${d}" stroke="${shade(d,-.4)}" stroke-width="2"/><path d="M70 92 Q100 46 138 70 Q120 78 122 94 Q106 86 100 102 Q86 90 70 102Z" fill="${d}" stroke="${shade(d,-.4)}" stroke-width="2"/><path d="M22 78 L40 98M118 78 L100 98" stroke="${shade(d,-.4)}" stroke-width="1.5"/><path d="M58 72 L56 56 L66 70Z M82 72 L84 56 L74 70Z" fill="${c}"/><ellipse cx="70" cy="96" rx="19" ry="24" fill="${c}" stroke="${d}" stroke-width="2.5"/><circle cx="62" cy="88" r="8" fill="#ff3b3b" opacity=".25"/><circle cx="78" cy="88" r="8" fill="#ff3b3b" opacity=".25"/><circle cx="62" cy="88" r="4.5" fill="#ff3b3b"/><circle cx="78" cy="88" r="4.5" fill="#ff3b3b"/><path d="M63 102 l3 6 l3 -6M71 102 l3 6 l3 -6" fill="#fff"/>`,
 skel:(c,d,l)=>`${SH}<path d="M60 160 V124 M82 160 V124" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M56 124 Q71 116 86 124" stroke="${c}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M71 120 V78" stroke="${c}" stroke-width="6"/>${[84,94,104].map(y=>`<path d="M52 ${y} Q71 ${y-8} 90 ${y}" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}<path d="M88 82 L100 104 L96 124" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M54 82 L42 100 L36 104" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M38 106 L8 60" stroke="${d}" stroke-width="7" stroke-linecap="round"/><path d="M38 106 L8 60" stroke="${l}" stroke-width="2"/><path d="M30 110 L46 98" stroke="#5a3a1c" stroke-width="5"/><circle cx="71" cy="56" r="21" fill="${c}" stroke="${d}" stroke-width="2.5"/><rect x="60" y="70" width="22" height="12" rx="3" fill="${c}" stroke="${d}" stroke-width="2"/><path d="M65 72v8M71 72v8M77 72v8" stroke="${d}"/><ellipse cx="62" cy="56" rx="6" ry="7" fill="#111"/><ellipse cx="80" cy="56" rx="6" ry="7" fill="#111"/><circle cx="61" cy="57" r="2.2" fill="#6fd0ff"/><circle cx="79" cy="57" r="2.2" fill="#6fd0ff"/>`,
 troll:(c,d,l)=>`${SH}<rect x="40" y="124" width="26" height="38" rx="8" fill="${d}"/><rect x="80" y="124" width="26" height="38" rx="8" fill="${d}"/><path d="M24 140 Q10 84 50 62 Q86 44 114 68 Q136 96 124 140 Q74 154 24 140Z" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M50 98 Q76 88 104 100 Q102 126 76 130 Q52 126 50 98Z" fill="${l}" opacity=".45"/><path d="M28 128 L4 40 Q0 22 16 20 Q30 22 28 40 L42 124Z" fill="#6b4a2b" stroke="#3a2614" stroke-width="3"/>${[[10,34],[20,44],[12,52]].map(([x,y])=>`<path d="M${x} ${y} l-6 -3 l2 6Z" fill="#ccc"/>`).join('')}<rect x="20" y="90" width="22" height="44" rx="10" fill="${c}" stroke="${d}" stroke-width="3"/><ellipse cx="54" cy="58" rx="28" ry="24" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M34 50 Q46 42 58 48" stroke="${d}" stroke-width="4" fill="none"/><circle cx="42" cy="56" r="4" fill="#ff3b2b"/><circle cx="58" cy="56" r="4" fill="#ff3b2b"/><path d="M38 70 Q50 78 64 70" stroke="#2a1a10" stroke-width="4" fill="none"/><path d="M40 72 l-2 -12 l6 9Z M60 72 l2 -12 l-6 9Z" fill="#f5efe0"/>`,
 spider:(c,d,l)=>`${SH}${[[40,150,30,120],[30,128,16,96],[104,150,124,126],[112,134,134,100]].map(([x1,y1,x2,y2])=>`<path d="M70 112 Q${x2} ${y2-30} ${x2} ${y2} L${x1} ${y1+12}" stroke="${d}" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}<ellipse cx="94" cy="96" rx="38" ry="32" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M70 84 Q94 74 120 88M66 100 Q94 92 126 104M74 118 Q96 112 118 120" stroke="#ffb070" stroke-width="4" fill="none" opacity=".85"/><ellipse cx="48" cy="114" rx="22" ry="18" fill="${d}" stroke="${shade(d,-.4)}" stroke-width="3"/>${[[38,106],[46,104],[54,106],[42,114],[50,113]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.2" fill="#ffdf4a"/>`).join('')}<path d="M34 126 q-4 10 4 12M46 128 q-2 10 6 10" stroke="${l}" stroke-width="4" fill="none"/>`,
 colossus:(c,d,l)=>`${SH}<rect x="40" y="118" width="26" height="44" rx="4" fill="${d}"/><rect x="78" y="118" width="26" height="44" rx="4" fill="${d}"/><path d="M28 60 L112 56 L120 124 L24 126Z" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M36 70 L56 66 L50 90Z M84 70 L104 68 L98 96Z" fill="${l}" opacity=".7"/><path d="M28 60 L22 30 L40 56Z M112 56 L122 22 L104 54Z M64 58 L70 34 L78 58Z" fill="${l}" stroke="${d}" stroke-width="2"/><rect x="6" y="62" width="26" height="70" rx="6" fill="${c}" stroke="${d}" stroke-width="3"/><rect x="2" y="124" width="34" height="28" rx="6" fill="${l}" stroke="${d}" stroke-width="3"/><rect x="50" y="26" width="40" height="34" rx="6" fill="${c}" stroke="${d}" stroke-width="3"/><rect x="56" y="38" width="10" height="6" fill="#4fd2ff"/><rect x="74" y="38" width="10" height="6" fill="#4fd2ff"/>`,
 dragon:(c,d,l)=>`${SH}<path d="M96 120 Q140 122 136 160 Q124 134 100 140Z" fill="${d}"/><path d="M84 84 Q110 10 140 30 Q122 40 128 56 Q112 52 112 70 Q100 64 96 86Z" fill="${d}" stroke="${shade(d,-.4)}" stroke-width="2"/><ellipse cx="88" cy="118" rx="34" ry="30" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M70 130 Q88 140 108 128" stroke="${l}" stroke-width="5" fill="none" opacity=".6"/><rect x="66" y="136" width="16" height="26" rx="6" fill="${d}"/><rect x="96" y="136" width="16" height="26" rx="6" fill="${d}"/><path d="M66 104 Q50 70 40 58" stroke="${c}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M42 40 L48 24 L50 42Z M54 42 L64 28 L60 46Z" fill="${l}"/><path d="M50 44 Q30 38 10 52 Q12 64 26 64 L22 70 Q40 72 56 64Z" fill="${c}" stroke="${d}" stroke-width="3"/><circle cx="38" cy="50" r="4.5" fill="#fff36a"/><circle cx="37" cy="50" r="2" fill="#111"/><path d="M12 60 l4 4 l3 -4 l3 4 l3 -4" stroke="#fff" stroke-width="2" fill="none"/><path d="M92 92 L98 82 L102 94Z M104 98 L112 90 L112 102Z" fill="${l}"/>`};
MON.kraken=(c,d,l)=>`${SH}${[0,1,2,3,4,5].map(i=>`<path d="M${40+i*12} 120 Q${20+i*20} ${150+(i%2)*10} ${10+i*24} 164" stroke="${d}" stroke-width="10" fill="none" stroke-linecap="round"/>`).join('')}<ellipse cx="70" cy="80" rx="46" ry="52" fill="${c}" stroke="${d}" stroke-width="3"/><circle cx="52" cy="88" r="10" fill="#ffe14a"/><circle cx="88" cy="88" r="10" fill="#ffe14a"/><circle cx="52" cy="90" r="4" fill="#111"/><circle cx="88" cy="90" r="4" fill="#111"/><path d="M46 36 L54 16 L62 34 L70 12 L78 34 L86 16 L94 36Z" fill="#ffd23a" stroke="#8a5a06" stroke-width="2"/><circle cx="60" cy="58" r="6" fill="${l}" opacity=".6"/>`;
MON.pilz=(c,d,l)=>`${SH}<rect x="52" y="98" width="36" height="60" rx="14" fill="#f1e4c8" stroke="#8a7a5a" stroke-width="3"/><path d="M36 128 q-12 4 -14 16M104 128 q12 4 14 16" stroke="#8a7a5a" stroke-width="7" stroke-linecap="round" fill="none"/>
 <path d="M12 104 Q18 38 70 34 Q122 38 128 104 Q70 120 12 104Z" fill="${c}" stroke="${d}" stroke-width="3"/>${[[40,70,8],[70,54,10],[100,72,7],[56,92,5],[90,94,6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".85"/>`).join('')}
 <ellipse cx="62" cy="124" rx="5" ry="7" fill="#111"/><ellipse cx="80" cy="124" rx="5" ry="7" fill="#111"/><circle cx="60" cy="121" r="1.8" fill="#fff"/><circle cx="78" cy="121" r="1.8" fill="#fff"/><path d="M54 113 l12 5 M88 113 l-12 5" stroke="#111" stroke-width="3"/><path d="M62 142 Q71 136 80 142" stroke="#111" stroke-width="3" fill="none"/>`;
MON.geist=(c,d,l)=>`<ellipse cx="70" cy="164" rx="30" ry="5" fill="#0005"/><path d="M28 150 Q18 58 70 38 Q122 58 112 150 L100 136 L88 152 L76 136 L64 152 L52 136 L40 152Z" fill="${c}" opacity=".88" stroke="${l}" stroke-width="2"/>
 <path d="M38 96 Q30 120 18 112 M102 96 Q110 120 122 112" stroke="${c}" stroke-width="10" stroke-linecap="round" fill="none" opacity=".8"/><ellipse cx="58" cy="82" rx="8" ry="11" fill="#e8dcff"/><ellipse cx="82" cy="82" rx="8" ry="11" fill="#e8dcff"/><circle cx="57" cy="84" r="4" fill="#2a1a4a"/><circle cx="81" cy="84" r="4" fill="#2a1a4a"/><ellipse cx="70" cy="110" rx="8" ry="10" fill="#1a1030"/>`;
MON.mycel=(c,d,l)=>`${SH}<path d="M6 160 q6 -18 16 -2Z M118 160 q8 -22 16 0Z" fill="#e05a5a"/><rect x="38" y="94" width="64" height="66" rx="18" fill="#efe0c4" stroke="#8a7a5a" stroke-width="3"/>
 <path d="M30 128 q-18 6 -20 26M110 128 q18 6 20 26" stroke="#8a7a5a" stroke-width="10" stroke-linecap="round" fill="none"/>
 <path d="M-2 104 Q6 16 70 12 Q134 16 142 104 Q70 124 -2 104Z" fill="${c}" stroke="${d}" stroke-width="4"/>${[[30,70,11],[70,44,14],[110,68,10],[48,92,7],[94,94,8],[20,94,5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".9"/>`).join('')}
 <path d="M46 14 L52 -8 L62 8 L70 -12 L78 8 L88 -8 L94 14Z" fill="#ffd23a" stroke="#8a5a06" stroke-width="2"/><circle cx="70" cy="0" r="3" fill="#ff4a5a"/>
 <ellipse cx="58" cy="122" rx="6" ry="8" fill="#ff3b2b"/><ellipse cx="82" cy="122" rx="6" ry="8" fill="#ff3b2b"/><path d="M52 112 l14 6 M88 112 l-14 6" stroke="#2a1a10" stroke-width="4"/><path d="M54 142 Q70 132 86 142 L82 148 L76 142 L70 148 L64 142 L58 148Z" fill="#2a1a10"/>`;
MON.shadow=(c,d,l)=>`${SH}<path d="M24 120 L-10 36 L4 32 L36 112Z" fill="#d8ccff" stroke="#4a3a7a" stroke-width="2"/><path d="M20 162 Q28 72 70 50 Q112 72 120 162Z" fill="${c}" stroke="#0a0712" stroke-width="3"/>
 <path d="M44 66 Q46 20 70 12 Q94 20 96 66 Q70 82 44 66Z" fill="#0a0712"/><path d="M50 30 L30 2 L60 22Z M90 30 L110 2 L80 22Z" fill="#2a2040" stroke="#7a5cff" stroke-width="1.5"/>
 <ellipse cx="60" cy="48" rx="6" ry="4" fill="#c8a8ff"/><ellipse cx="80" cy="48" rx="6" ry="4" fill="#c8a8ff"/><ellipse cx="70" cy="48" rx="22" ry="10" fill="#b48cff" opacity=".18"/>
 <path d="M34 110 q-14 10 -6 24M106 110 q14 10 6 24" stroke="#0a0712" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M50 160 l6 -30 M90 160 l-6 -30 M70 160 V120" stroke="#7a5cff" stroke-width="2" opacity=".6"/>`;
let MGN=0;function monG(type,c){const id='mg'+(MGN++);return `<defs><linearGradient id="${id}" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="${shade(c,.32)}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${shade(c,-.35)}"/></linearGradient></defs>`+MON[type](`url(#${id})`,shade(c,-.42),shade(c,.45))}
function monSVG(f){return `<svg viewBox="0 -10 140 180" overflow="visible" aria-hidden="true"><defs><radialGradient id="mhl" cx=".38" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient><filter id="mrim"><feMorphology operator="dilate" radius="1.2" in="SourceAlpha" result="d"/><feFlood flood-color="#1a0e06"/><feComposite in2="d" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter><mask id="mmk${f.type}"><g style="filter:brightness(100)">${monG(f.type,'#fff')}</g></mask></defs><g filter="url(#mrim)">${monG(f.type,f.c)}</g><rect x="-20" y="-20" width="180" height="200" fill="url(#mhl)" mask="url(#mmk${f.type})" style="mix-blend-mode:soft-light" pointer-events="none"/></svg>`}

/* ================= Werte ================= */
const ROM=['','I','II','III','IV','V'];
const xpNeed=l=>Math.round(60*Math.pow(1.3,l-1));
const enSlots=()=>S.lvl>=30?3:S.lvl>=15?2:S.lvl>=5?1:0,enMax=()=>S.lvl>=35?5:S.lvl>=22?4:S.lvl>=12?3:2;
function screenBurst(col='#ffd23a'){const f=document.createElement('div');f.className='sburst';f.style.setProperty('--bc',col);document.body.append(f);setTimeout(()=>f.remove(),900)}
function gainXp(n){}
const ENCH={scharf:{n:'Schärfe',d:l=>`+${l*8} % Schaden`,sl:['waffe'],ic:'⚔'},eile:{n:'Eile',d:l=>`+${l*5} % Tempo`,sl:['waffe','beine'],ic:'⚡'},
 wucht:{n:'Wucht',d:l=>`+${l*3} % Krit`,sl:['waffe','helm','amulett'],ic:'💥'},feuer:{n:'Feueraspekt',d:l=>`${l*6} % Brand-Chance`,sl:[],ic:'🔥'},
 raub:{n:'Lebensraub',d:l=>`+${l*2} % Lebensraub`,sl:['waffe','amulett'],ic:'🩸'},schutz:{n:'Schutz',d:l=>`+${l*7} % Leben`,sl:['helm','ruestung','beine','schild'],ic:'🛡'},
 dornen:{n:'Dornen',d:l=>`wirft ${l*6} % Schaden zurück`,sl:['schild','ruestung'],ic:'🌵'},bollwerk:{n:'Bollwerk',d:l=>`+${l*3} % Blocken`,sl:['schild'],ic:'🧱'},
 ausdauer:{n:'Ausdauer',d:l=>`+${l*8} % Ausdauer`,sl:['beine','ruestung','amulett'],ic:'💨'},glueck:{n:'Glück',d:l=>`+${l*6} % Münzen`,sl:['helm','amulett','beine'],ic:'🍀'}};
const EL={feuer:{n:'Feuer',c:'#ff6a1a',ic:'🔥',d:l=>`${12*l} % Chance: Gegner brennt · +${4*l} % Schaden`},
 wasser:{n:'Wasser',c:'#3ab8ff',ic:'💧',d:l=>`Treffer verlangsamen den Gegner · heilt ${3*l} % vom Schaden`},
 erde:{n:'Erde',c:'#b8863a',ic:'🪨',d:l=>`${8*l} % Chance zu betäuben · bricht Deckung ab Stufe 3`},
 luft:{n:'Luft',c:'#d8fbff',ic:'🌪',d:l=>`${10*l} % Chance auf einen Extra-Schlag · +${3*l} % Tempo`},
 schatten:{n:'Schatten',c:'#a35aff',ic:'🌑',d:l=>`+${15*l} % Krit-Schaden · Krits heilen ${5*l} %`},
 blitz:{n:'Blitz',c:'#ffe14a',ic:'⚡',d:l=>`${10*l} % Chance auf Blitzschlag (80 % Extra-Schaden)`}};
const elB=it=>it&&it.el?`<b class="elb" style="--ec:${EL[it.el.k].c}">${EL[it.el.k].ic}</b>`:'';
const RUNES={kraft:{n:'Kraft',c:'#ff4a3a',d:'Schaden',v:.06,k:'dmg'},leben:{n:'Leben',c:'#5ad86a',d:'Leben',v:.08,k:'hp'},wut:{n:'Wut',c:'#ff9a2a',d:'Krit',v:.03,k:'crit'},gold:{n:'Glück',c:'#ffd23a',d:'Münzen',v:.08,k:'coin'}};
const RMIG={fels:'leben',blut:'kraft'},rMig=k=>{if(!k)return k;const[a,l]=k.split(':');return (RMIG[a]||a)+':'+l};
function runeAuto(){let m=0;for(const k of Object.keys(RUNES))for(const l of [1,2]){const key=k+':'+l;while((S.runes[key]||0)>=3){S.runes[key]-=3;const nk=k+':'+(l+1);S.runes[nk]=(S.runes[nk]||0)+1;m++}}return m}
const RLM=[0,1,2.5,5],runeV=(key)=>{const [k,l]=key.split(':');return RUNES[k].v*RLM[+l]};
const runeI=(key,sz=18)=>{const [k,l]=key.split(':'),r=RUNES[k];return `<i class="rune" style="--rc:${r.c};width:${sz}px;height:${sz}px">${'I'.repeat(+l)}</i>`};
const sockets=it=>it.rar>=8?2:it.rar>=2?1:0;
let RBC=null;function RB(k){if(!RBC){RBC={};for(const id of Object.values(S.eq)){const it=item(id);if(!it||!it.ru)continue;it.ru.forEach(r=>{if(r){const kk=RUNES[r.split(':')[0]].k;RBC[kk]=(RBC[kk]||0)+runeV(r)}})}}return RBC[k]||0}
function setInfo(eq=S.eq){const m={};for(const id of Object.values(eq)){const it=id&&(typeof id==='object'?id:item(id));if(it)m[it.mat]=(m[it.mat]||0)+1}let best=null,n=0;for(const k in m)if(m[k]>n){n=m[k];best=k}return{mat:best,n,b:n>=6?.4:n>=5?.25:n>=3?.1:0}}
const evo=(lv=S.lvl)=>lv>=40?2:lv>=20?1:0,EVOS=['Steingolem','Titangolem','Urgolem'];
const enSum=(eqI,k)=>eqI.reduce((a,x)=>a+((x&&x.en||[]).filter(e=>e.k===k).reduce((b,e)=>b+e.l,0)),0);
function stats(eq=S.eq,lvl=S.lvl,gtid){
 const it=k=>eq[k]?(typeof eq[k]==='object'?eq[k]:item(eq[k])):null;
 const w=it('waffe'),sh=it('schild'),h=it('helm'),a=it('ruestung'),bn=it('beine'),am=it('amulett'),all=[w,sh,h,a,bn,am],E=k=>enSum(all,k);
 RBC=null;const isMe=eq===S.eq,st_=setInfo(eq),ev=[1,1.1,1.25][evo(lvl)],rb=k=>isMe?RB(k):0,pc=isMe&&S.pet==='sternchen'?petLv('sternchen'):-1;
 let hp=100+(lvl-1)*15;[sh,h,a,bn,am].forEach(x=>{if(x)hp+=x.hp});const tl=talEff(),T_=k=>isMe?(tl[k]||0):0,gt=GOLS[gtid||S.golem||'granit']||GOLS.granit,cH=gt.hp||1,cD=gt.dmg||1;hp=Math.round(hp*cH*(1+.05*(tl.skin||0))*(1+.07*E('schutz'))*(1+st_.b)*ev*(1+rb('hp'))*(isMe?1+.1*(S.pr||0):1));
 const wl=w&&w.el?w.el:{k:'',l:0};
 return{hp,set:st_,dmg:Math.round((w?w.dmg:4)*(1+(lvl-1)*.1)*(1+.04*(tl.str||0))*cD*(1+.08*E('scharf'))*(wl.k==='feuer'?1+.04*wl.l:1)*(1+st_.b)*ev*(1+rb('dmg'))*(isMe?1+.15*(S.pr||0):1)),cd:Math.round((gt.cd||1)*(w?w.cd:700)/(1+.05*E('eile'))/(1+.03*T_('spd'))/(wl.k==='luft'?1+.03*wl.l:1)),
  crit:Math.min(.75,.05+(w?w.crit:0)+(h?h.crit||0:0)+(am?am.crit||0:0)+.015*(tl.luck||0)+.015*T_('kr')+(gt.crit||0)+.03*E('wucht')+rb('crit')+(pc>=0?(3+pc)/100:0)),stun:w?w.stun:0,leech:(w?w.leech:0)+(am?am.leech||0:0)+.02*E('raub')+rb('leech'),
  block:Math.min(.92,(sh?sh.block:.35)+.03*E('bollwerk')+rb('block')+.02*T_('blk')+(gt.blk||0)),critM:1.8+.1*T_('kd'),exe:.25*T_('exe'),rgn:.004*T_('rg'),last:T_('last'),spm:(1+.1*T_('spm'))*(gt.spm||1),spx:(1+.15*T_('spx'))*(gt.spx||1),dw:gt.dw||0,rage:gt.rage||0,refl:gt.refl||0,potH:.35*(1+.2*T_('pot')),el:w&&w.el?w.el:null,reg:(1+.07*(tl.end||0))*(1+.08*E('ausdauer')),burn:.06*E('feuer'),thorns:.06*E('dornen')+.05*T_('thr'),coinM:(1+.06*E('glueck')+rb('coin'))*(pc>=0?1+(5+2*pc)/100:1)}}
function rarP(sc){const mu=.4+Math.pow(Math.max(0,sc),.6)*.12,G=i=>i<=0?1:Math.exp(-Math.pow(i/mu,1.3));return RAR.map((r,i)=>Math.max(0,G(i)-G(i+1)))}
function roll(sc){const p=rarP(sc);let r=Math.random();for(let i=0;i<RAR.length;i++){if((r-=p[i])<0)return i}return 0}
function matInfo(mats,bp){const n=sum(mats);let mm=0,sc=0,dom='kupfer',dv=-1;
 for(const o of ORES){const c=mats[o.id]||0;mm+=c*o.m;sc+=c*o.s*2;if(c&&c*o.s>dv){dv=c*o.s;dom=o.id}}
 const en=n?effN(n,bp):0;return{n,en,mm:n?mm/n*(1+.06*(en-bp.min)):1,sc:n?sc*en/n:0,dom}}
function makeItem(bpId,mats,q){const bp=BP(bpId),mi=matInfo(mats,bp),r=roll(mi.sc*(.85+.3*q)),k=mi.mm*RAR[r].m*(.85+.3*q);
 return{id:S.id++,up:0,bp:bp.id,slot:bp.slot,mat:mi.dom,rar:r,q,name:ORE(mi.dom).n+'-'+bp.n,cd:bp.cd||0,
  dmg:bp.dmg?Math.round(bp.dmg*k):0,hp:bp.hp?Math.round(bp.hp*k):0,
  block:bp.block?Math.min(.92,bp.block+Math.min(r,10)*.035+Math.min(8,mi.mm-1)*.012):0,
  crit:(bp.crit||0)+Math.min(.25,(r>=3?.05:0)+(r>=4?.05:0)+Math.max(0,r-4)*.006),stun:bp.stun||0,leech:bp.leech||0,
  val:Math.max(1,Math.round(ORES.reduce((s,o)=>s+(mats[o.id]||0)*o.v,0)*RAR[r].m*.6))}}
function statLines(it){const L=[];
 if(it.dmg)L.push(['Schaden',it.dmg],['Tempo',(1000/it.cd).toFixed(1)+' Schläge/s']);
 if(it.hp)L.push(['Leben','+'+it.hp]);if(it.block)L.push(['Blocken',Math.round(it.block*100)+' %']);
 if(it.crit)L.push(['Krit-Chance','+'+Math.round(it.crit*100)+' %']);if(it.stun)L.push(['Betäuben',Math.round(it.stun*100)+' %']);
 if(it.leech)L.push(['Lebensraub',Math.round(it.leech*100)+' %']);(it.en||[]).forEach(e=>L.push([`✨ ${ENCH[e.k].n} ${ROM[e.l]}`,ENCH[e.k].d(e.l)]));if(it.el)L.push([`${EL[it.el.k].ic} Element ${EL[it.el.k].n} ${ROM[it.el.l]}`,EL[it.el.k].d(it.el.l)]);(it.ru||[]).forEach(r=>{if(r){const R_=RUNES[r.split(':')[0]];L.push([`${R_.n}-Rune ${'I'.repeat(+r.split(':')[1])}`,`+${Math.round(runeV(r)*100)} % ${R_.d}`])}});return L}
const power=it=>it.dmg?it.dmg/it.cd*1000:it.hp+(it.block||0)*100;

/* ================= Mine (Produktion) ================= */
const mevOn=k=>S.mev&&S.mev.k===k&&Date.now()<S.mev.until;
const prodMult=()=>(EIFER.v>0&&!window.__off?1.5:1)*(Date.now()<(NUG.rush||0)?2:1)*furnB()*(mevOn('gold')?2:1)*(1+.25*(S.pr||0))*(tutOn()?3:1)*(Date.now()<S.boost?2:1)*(isWE()&&!tutOn()?2:1)*(S.pet==='schnuffel'?1+(10+5*petLv('schnuffel'))/100:1);
const shRate=(i,lv,o=mo())=>lv<=0?0:.4*lv*(1+Math.floor(lv/10)*.25)/(1+(i+o)*.45);
const shMin=lv=>lv<=0?0:Math.min(6,1+Math.floor((lv-1)/5));
const shCap=(i,lv,o=mo())=>Math.max(15,Math.round(shRate(i,lv,o)*120));
const shCost=(i,lv,o=mo())=>Math.round(15*Math.pow(1+i+o,2.3)*Math.pow(1.16,lv));
const elRate=lv=>1.2*Math.pow(lv,1.2)*prodMult(),elCost=lv=>Math.round(40*Math.pow(1.22,lv-1)*cmul());
const laCap=lv=>Math.round(80*Math.pow(1.45,lv-1)),laCost=lv=>Math.round(60*Math.pow(1.5,lv-1)*cmul());
const mgrCost=()=>4000*cmul(),mgrLeft=()=>{const r=Math.max(0,300-(S.mn.mgrAcc||0));return Math.floor(r/60)+':'+String(Math.floor(r%60)).padStart(2,'0')};
const laSum=(M=S.mn)=>Object.values(M.la.st).reduce((a,b)=>a+b,0);
const totMiners=()=>S.mn.sh.reduce((a,x)=>a+shMin(x.lv),0);
const minerRate=()=>S.mn.sh.reduce((a,x,i)=>a+shRate(i,x.lv),0)*prodMult();
const mineLv=()=>Math.floor(Object.values(S.mines||{alt:S.mn}).reduce((a,M)=>a+M.sh.reduce((b,x)=>b+x.lv,0),0)/12);
const potCost=()=>Math.round(45*(1+S.w*.8));
const minerCost=()=>shCost(0,S.mn.sh[0].lv);
let popAcc=0;

const EXPS=[{id:'pilz',n:'Pilzwald',ic:'🍄',min:15,d:'Ein kurzer Spaziergang zwischen Riesenpilzen',ch:null},
 {id:'ruine',n:'Alte Ruinen',ic:'🏛',min:60,d:'Verfallene Hallen voller vergessener Schätze',ch:'holz'},
 {id:'gipfel',n:'Donnergipfel',ic:'⛰',min:240,d:'Ein langer Aufstieg durch Blitz und Sturm',ch:'eisen'},
 {id:'tiefe',n:'Vergessene Tiefe',ic:'🕳',min:480,d:'Perfekt über Nacht – tief, dunkel, reich',ch:'gold'}];
const EXPST=['hat einen versteckten Tunnel entdeckt','hat mit einem freundlichen Troll Erz getauscht','ist über eine Schatzkiste gestolpert','hat einen glitzernden Bach voller Erz gefunden','hat sich verlaufen und dabei eine Höhle voller Schätze gefunden','hat einem Händler beim Tragen geholfen','hat eine alte Karte gefunden und ist ihr gefolgt'];
const expOk=()=>dgClr(0,0)&&!tutOn(),expOn=()=>S.exp&&S.exp.t1,expDone=()=>expOn()&&Date.now()>=S.exp.t1;
function expRew(e){const k=e.min/60,o=bestOre();return {c:Math.round(e.min*30*(1+S.lvl)*(1+S.w*.6)),o:o.id,on:Math.max(4,Math.round(e.min*(1+S.w)*.5)),ch:e.ch}}
function expTile(){if(!expOk())return '';const on=expOn(),dn=expDone();return `<button id="expB" class="htile${dn?' hot':''}"><span class="hti">🧭</span><b>Expedition</b><small>${dn?'zurück – abholen!':on?'unterwegs · '+dur((S.exp.t1-Date.now())/1000):'Golem losschicken'}</small>${on&&!dn?`<span class="hbar"><i style="width:${Math.min(100,(Date.now()-S.exp.t0)/(S.exp.t1-S.exp.t0)*100)}%"></i></span>`:''}</button>`}
function expModal(){if(expDone())return expClaim();const on=expOn();
 if(on){const e=EXPS.find(x=>x.id===S.exp.id)||EXPS[0];const d=modal(`<h2>🧭 ${e.ic} ${e.n}</h2><div class="expgo"><div class="expg">${golemSVG()}</div><div class="exptrail"><i style="width:${Math.min(100,(Date.now()-S.exp.t0)/(S.exp.t1-S.exp.t0)*100)}%"></i></div></div><p style="text-align:center">${GN()} ist unterwegs. Zurück in <b id="expL">${dur((S.exp.t1-Date.now())/1000)}</b></p><p class="mut" style="font-size:12.5px;text-align:center">Solange ${GN()} unterwegs ist, kann er nicht in den Dungeon. Die Mine arbeitet ganz normal weiter.</p><button class="go big-btn" id="expX" style="width:100%">Okay</button><button class="mini" id="expBack" style="width:100%;margin-top:8px">↩ Zurückrufen (ohne Beute)</button>`);
  const iv=setInterval(()=>{if(!d.isConnected){clearInterval(iv);return}if(expDone()){clearInterval(iv);d.remove();expModal();return}const l=d.querySelector('#expL');if(l)l.textContent=dur((S.exp.t1-Date.now())/1000);const tr=d.querySelector('.exptrail i');if(tr)tr.style.width=Math.min(100,(Date.now()-S.exp.t0)/(S.exp.t1-S.exp.t0)*100)+'%'},1000);
  d.querySelector('#expX').onclick=()=>d.remove();d.querySelector('#expBack').onclick=()=>{S.exp=null;d.remove();toast(`${GN()} ist wieder da.`);render();saveGame(true)};return}
 const d=modal(`<h2>🧭 Expedition</h2><p class="mut" style="text-align:center;font-size:13px;margin-top:-4px">Schick ${GN()} auf Reisen. Er kommt mit Beute zurück – auch wenn das Spiel zu ist!</p><div class="explist">${EXPS.map(e=>{const r=expRew(e);return `<button class="expi" data-exp="${e.id}"><span class="expic">${e.ic}</span><span class="expt"><b>${e.n}</b><small>${e.d}</small><span class="expr">+${fmt(r.c)}<i class="co"></i> · ${gemI(ORE(r.o).c)} ${fmt(r.on)}${r.ch?` · 📦 ${CT[r.ch].n}`:''}</span></span><span class="expd">${e.min<60?e.min+' Min.':e.min/60+' Std.'}</span></button>`}).join('')}</div><button class="mini" id="expX" style="width:100%;margin-top:10px">Später</button>`);
 d.querySelector('#expX').onclick=()=>d.remove();
 d.querySelectorAll('[data-exp]').forEach(b=>b.onclick=()=>{if(S.dg.act){toast('Erst den laufenden Dungeon beenden!');return}const e=EXPS.find(x=>x.id===b.dataset.exp);const ms=window.__TEST?e.min*1000:e.min*60000;S.exp={id:e.id,t0:Date.now(),t1:Date.now()+ms};sfx.lvl();d.remove();toast(`🧭 ${GN()} bricht auf: ${e.n}!`);render();saveGame(true)})}
function expClaim(){const e=EXPS.find(x=>x.id===S.exp.id)||EXPS[0],r=expRew(e),st=EXPST[Math.floor(Math.random()*EXPST.length)];S.exp=null;S.coins+=r.c;S.ore[r.o]=(S.ore[r.o]||0)+r.on;let gem='';if(e.min>=240&&Math.random()<.5){const ks=Object.keys(JW),k=ks[Math.floor(Math.random()*ks.length)];S.jw=S.jw||{};S.jw[k]=(S.jw[k]||0)+1;gem=`<div class="lcard"><div class="lic">${jwI(k,30)}</div><b>+1</b><small class="mut">${JW[k].n}</small></div>`}
 cnt('exp',1);sfx.coin();saveGame(true);
 const d=modal(`<h2>🧭 ${GN()} ist zurück!</h2><p style="text-align:center">${e.ic} <b>${e.n}</b>: ${GN()} ${st}!</p><div class="loot"><div class="lcard"><div class="lic"><i class="co" style="width:28px;height:28px"></i></div><b>+${fmt(r.c)}</b><small class="mut">Münzen</small></div><div class="lcard"><div class="lic">${gemI(ORE(r.o).c)}</div><b>+${fmt(r.on)}</b><small class="mut">${ORE(r.o).n}</small></div>${gem}</div><button class="go big-btn" id="expOk" style="width:100%;margin-top:10px">${r.ch?'📦 Kiste ansehen':'Super!'}</button>`);
 d.querySelector('#expOk').onclick=()=>{d.remove();if(r.ch)chest('Expedition: '+e.n,r.ch);render()}}
function expTick(){if(expDone()&&!S.exp.ntf){S.exp.ntf=1;notify('exp','🧭 Expedition zurück!',`${GN()} ist mit Beute zurück. Komm abholen!`);if(!document.hidden&&!F)toast(`🧭 ${GN()} ist zurück von der Expedition!`)}}

// Anfeuern & Goldfunde in der Mine
const EIFER={v:0},NUG={next:0,el:null,rush:0};
function eiferTap(x,y){if(tutOn())return;EIFER.v=Math.min(100,EIFER.v+7);sfx.tap&&sfx.tap();const box=document.querySelector('.mine');if(!box)return;const r=box.getBoundingClientRect(),f=document.createElement('div');f.className='eifp';f.textContent=['💪','🔥','⛏','✨'][Math.floor(Math.random()*4)];f.style.left=(x-r.left)+'px';f.style.top=(y-r.top)+'px';box.appendChild(f);setTimeout(()=>f.remove(),700);eiferUI()}
function eiferUI(){const b=document.getElementById('eifB');if(!b)return;b.style.transform=`scaleX(${EIFER.v/100})`;const w=document.getElementById('eifW');if(w)w.classList.toggle('on',EIFER.v>0)}
function nugTick(dt){if(EIFER.v>0){EIFER.v=Math.max(0,EIFER.v-dt*5);eiferUI()}
 const box=document.querySelector('.mine');if(!box||S.tab!=='mine'||document.hidden||F||tutOn()||document.querySelector('.modal')){return}
 const now=Date.now();if(!NUG.next)NUG.next=now+(window.__TEST?4000:60000+Math.random()*60000);
 if(NUG.el&&!NUG.el.isConnected)NUG.el=null;
 if(!NUG.el&&now>=NUG.next){const n=document.createElement('button');n.className='nug';n.innerHTML='<span>💰</span>';n.style.left=(12+Math.random()*70)+'%';n.style.top=(18+Math.random()*50)+'%';n.setAttribute('aria-label','Goldfund');n.onclick=e=>{e.stopPropagation();nugGet(n)};box.appendChild(n);NUG.el=n;NUG.t=now;sfx.coin&&sfx.coin()}
 if(NUG.el&&now-NUG.t>9000){NUG.el.classList.add('gone');const e=NUG.el;setTimeout(()=>e.remove(),400);NUG.el=null;NUG.next=now+(window.__TEST?4000:150000+Math.random()*150000)}}
function nugGet(n){const r=Math.random(),ip=Math.max(5,incPS());let t='';
 if(r<.5){const c=Math.round(Math.max(50,ip*(90+Math.random()*150)));S.coins+=c;t=`+${fmt(c)} Münzen!`}
 else if(r<.8){NUG.rush=Date.now()+30000;t='⚡ Goldrausch! 30 Sek. doppelt so schnell'}
 else if(r<.96){const o=bestOre(),k=Math.max(5,Math.round(20*(1+S.w)));S.ore[o.id]=(S.ore[o.id]||0)+k;t=`+${k} ${o.n}!`}
 else{S.gems=(S.gems||0)+3;t='💎 +3 Kristalle!'}
 cnt('nug',1);sfx.lvl&&sfx.lvl();buzz&&buzz(30);n.classList.add('got');n.style.left='50%';n.innerHTML=`<b>${t}</b>`;setTimeout(()=>n.remove(),1400);NUG.el=null;NUG.next=Date.now()+(window.__TEST?4000:150000+Math.random()*150000);toast('💰 Goldfund! '+t)}
const MSTN=[100,1e3,1e4,1e5,1e6,1e7,1e8,1e9,1e10];
function mstnChk(){if(tutOn()||F||document.querySelector('.modal'))return;if(S.mst==null){let k=0;const p=incPS()*60;while(k<MSTN.length&&p>=MSTN[k])k++;S.mst=k;return}const i=S.mst;if(i>=MSTN.length)return;const pm=incPS()*60;if(pm<MSTN[i])return;S.mst=i+1;const g=5*(i+1);S.gems+=g;sfx.lvl();try{confetti(50)}catch(e){}
 note('🏆 Neuer Mine-Rekord!',`Deine Minen bringen jetzt über <b>${fmt(MSTN[i])} Münzen pro Minute</b>!<br><br>Belohnung: ${ic('gem')} <b>+${g} Kristalle</b>${MSTN[i+1]?`<br><small class="mut">Nächster Rekord: ${fmt(MSTN[i+1])}/Min</small>`:''}`)}

// Nächstes Ziel
let goalLast='';
const AM=()=>S.mines&&S.mines.alt||S.mn;
const GOALS=[
 ['Sammle 30 Erz ein','📦',()=>[S.cnt.ore||0,30],'mine',{c:80}],
 ['Bring Schacht 1 auf Level 5','⛏',()=>[AM().sh[0].lv,5],'mine',{c:150}],
 ['Grabe Schacht 2','🕳',()=>[AM().sh.length,2],'mine',{g:3}],
 ['Schmelze 6 Barren im Ofen','🔥',()=>[S.cnt.bar||0,6],'forge',{c:200}],
 ['Schmiede deinen ersten Gegenstand','⚒',()=>[S.cnt.forge||0,1],'forge',{g:5}],
 ['Gewinne 3 Kämpfe','⚔',()=>[S.cnt.win||0,3],'fight',{c:300}],
 ['Schaffe den ersten Dungeon','🏆',()=>[dgClr(0,0)?1:0,1],'fight',{g:10}],
 ['Grabe Schacht 3','🕳',()=>[AM().sh.length,3],'mine',{c:500}],
 ['Bring deinen Golem auf Level 5','⭐',()=>[S.lvl,5],'golem',{g:5}],
 ['Öffne 3 Kisten','🎁',()=>[S.cnt.chest||0,3],'shop',{c:800}],
 ['Hol dir einen Schicht-Manager','👷',()=>[AM().mgr?1:0,1],'mine',{g:8}],
 ['Grabe Schacht 5','🕳',()=>[AM().sh.length,5],'mine',{g:10}],
 ['Schaffe den zweiten Dungeon','🏆',()=>[dgClr(1,0)?1:0,1],'fight',{g:10}],
 ['Schick deinen Golem auf Expedition','🧭',()=>[S.cnt.exp||0,1],'fight',{g:5}],
 ['Schmiede 10 Gegenstände','⚒',()=>[S.cnt.forge||0,10],'forge',{g:8}],
 ['Grabe Schacht 7','🕳',()=>[AM().sh.length,7],'mine',{g:15}],
 ['Schaffe den dritten Dungeon','🏆',()=>[dgClr(2,0)?1:0,1],'fight',{g:15}],
 ['Bring deinen Golem auf Level 15','⭐',()=>[S.lvl,15],'golem',{g:10}],
 ['Grabe Schacht 10','🕳',()=>[AM().sh.length,10],'mine',{g:20}],
 ['Schaffe den fünften Dungeon','🏆',()=>[dgClr(4,0)?1:0,1],'fight',{g:20}]];
const GCYC=[['Gewinne {n} Kämpfe','⚔','win',12,'fight'],['Öffne {n} Kisten','🎁','chest',3,'shop'],['Schmiede {n} Gegenstände','⚒','forge',5,'forge'],['Schmelze {n} Barren','🔥','bar',40,'forge'],['Finde {n} Goldklumpen','💰','nug',3,'mine']];
function goalCur(){const i=S.gq?S.gq.i:0;if(i<GOALS.length){const [t,ic,p,go,rw0]=GOALS[i];const rw=rw0.c?{c:Math.max(rw0.c,Math.round(cpm()*3/100)*100)}:rw0;return {t,ic,p:p(),go,rw}}
 const k=i-GOALS.length,c=GCYC[k%GCYC.length],n=Math.round(c[3]*(1+Math.floor(k/GCYC.length)*.5)),b=S.gq.b||0;return {t:c[0].replace('{n}',n),ic:c[1],p:[Math.max(0,(S.cnt[c[2]]||0)-b),n],go:c[4],rw:{g:8+Math.min(12,Math.floor(k/GCYC.length)*2)}}}
function goalNext(){S.gq.i++;const i=S.gq.i;if(i>=GOALS.length){const c=GCYC[(i-GOALS.length)%GCYC.length];S.gq.b=S.cnt[c[2]]||0}}
function goalMig(){if(S.gq)return;S.gq={i:0};while(S.gq.i<GOALS.length){const g=goalCur();if(g.p[0]>=g.p[1])goalNext();else break}}
function goalBar(){if(tutOn())return '';if(!S.gq)goalMig();const g=goalCur(),d=g.p[0]>=g.p[1],pc=Math.min(100,g.p[0]/g.p[1]*100),rw=g.rw.g?`${ic('gem')}${g.rw.g}`:`${fmt(g.rw.c)}<i class="co"></i>`;
 return `<div class="goalb${d?' done':''}" id="goalBar"><span class="gli">${g.ic}</span><div class="glt"><small>${d?'Geschafft!':'Nächstes Ziel'}</small><b>${g.t}</b><div class="glp"><i style="width:${pc}%"></i><em>${fmt(Math.min(g.p[0],g.p[1]))}/${fmt(g.p[1])}</em></div></div><button id="goalB" class="${d?'go':'mini'}">${d?'Abholen':'Los'}<span class="glr">${rw}</span></button></div>`}
function goalClick(){const g=goalCur();if(g.p[0]>=g.p[1]){if(g.rw.c)S.coins+=g.rw.c;if(g.rw.g)S.gems+=g.rw.g;sfx.lvl();buzz(40);try{confetti(35)}catch(e){}toast(`🎯 Ziel geschafft! +${g.rw.g?g.rw.g+' Kristalle':fmt(g.rw.c)+' Münzen'}`);goalNext();render();saveGame(true);return}
 if(g.go===S.tab){toast('🎯 '+g.t);return}go(g.go)}
function helpTips(){const T=[];const it=id=>S.items.find(i=>i.id===id);
 if(SLOTS.some(([sl])=>{const c=S.items.filter(i=>i.slot===sl).sort((a,b)=>power(b)-power(a))[0];return c&&(!S.eq[sl]||power(c)>power(it(S.eq[sl])||{q:0}))}))T.push(['🛡','Bessere Ausrüstung anlegen','Du hast stärkere Teile im Inventar!','heq']);
 if(S.coins>=lvlCost())T.push(['⭐','Golem leveln',`Du kannst dir Level ${S.lvl+1} leisten`,'hlv']);
 if(talFree()>0)T.push(['🌟','Talentpunkte verteilen',`${talFree()} Punkt${talFree()>1?'e':''} frei`,'htal']);
 if(ORES.some(o=>S.bar[o.id]>=2))T.push(['⚒','Neue Ausrüstung schmieden','Du hast Barren im Lager','hfg']);
 T.push(['⛏','Mine ausbauen','Mehr Münzen = schneller stärker','hmn']);
 return T.slice(0,3)}
function helpHTML(){return `<div class="htips"><div class="mut" style="font-size:12px;margin-bottom:4px">Das hilft dir jetzt am meisten:</div>${helpTips().map(([i,t,d,id])=>`<button class="htip" data-help="${id}"><span>${i}</span><span><b>${t}</b><small>${d}</small></span><em>›</em></button>`).join('')}</div>`}
function helpDo(id){document.querySelectorAll('.modal').forEach(m=>m.remove());if(id==='heq'){bestEquip();gtab='aus';go('golem');toast('🛡 Beste Ausrüstung angelegt!')}else if(id==='hlv'){gtab='aus';go('golem')}else if(id==='htal'){gtab='kraft';go('golem')}else if(id==='hfg'){ftab='schmiede';go('forge')}else{mtab='mine';go('mine')}render()}
const SAYS=['Steine sind meine Lieblingssnacks.','Ich bin nicht dick – ich bin aus Granit!','Hast du heute schon geschmiedet?','Mein Kern leuchtet nur für dich. ✨','Wer hämmert hier so laut? Ach, das war ich.','Ich träume von goldenen Erzadern…','Bereit für den nächsten Dungeon!','Einmal ölen, bitte. Es quietscht.','Ich zähle meine Steine… 1… 2… viele!','Die Miner graben, ich posiere. Faire Arbeitsteilung.','Kitzel mich nicht! … Okay, doch.','Ein Golem braucht keinen Schlaf. Nur Erz.','Heute fühle ich mich besonders steinig.','Ich habe einen Stein im Schuh. Ich BIN der Stein.'];
const GS={t:0};
function golemSay(){if(S.tab!=='golem'||tutOn()||document.hidden||document.querySelector('.modal'))return;const now=Date.now();if(now<GS.t)return;GS.t=now+(window.__TEST?3000:20000+Math.random()*15000);const box=document.getElementById('g3d');if(!box)return;
 let t;if(expDone())t='Ich bin zurück! Wo bleibt meine Beute? 🧭';else if(talFree()>0&&Math.random()<.6)t=`Ich spüre neue Kraft… ${talFree()} Talentpunkt${talFree()>1?'e':''} frei! 🌟`;else if(S.coins>=lvlCost()&&Math.random()<.5)t='Ein Level-Up wäre jetzt richtig toll! ⭐';else t=SAYS[Math.floor(Math.random()*SAYS.length)];
 box.querySelectorAll('.gsay').forEach(e=>e.remove());const b=document.createElement('div');b.className='gsay';b.textContent=t;box.appendChild(b);setTimeout(()=>{b.classList.add('out');setTimeout(()=>b.remove(),400)},4200)}
function bkChk(){if(tutOn()||F||!dgClr(0,0)||document.querySelector('.modal')||S.tab==='fight')return;const now=Date.now();if(!S.bkT){S.bkT=now-5*864e5;return}if(now-S.bkT<7*864e5)return;S.bkT=now;
 const d=modal(`<h2>💾 Spielstand sichern</h2><p style="text-align:center">Du hast schon richtig viel geschafft! Damit beim <b>Handywechsel</b> oder <b>Löschen des Browsers</b> nichts verloren geht, kopier dir deinen Speicher-Code und heb ihn gut auf (z. B. in einer Notiz).</p><button class="go big-btn" id="bkC" style="width:100%">📋 Code kopieren</button>${navigator.share?'<button class="mini" id="bkS" style="width:100%;margin-top:8px">📤 Teilen / an mich schicken</button>':''}<button class="mini" id="bkX" style="width:100%;margin-top:8px">Später</button><p class="mut" style="font-size:11.5px;text-align:center;margin-top:8px">Einspielen kannst du ihn jederzeit in den Einstellungen.</p>`);
 d.querySelector('#bkX').onclick=()=>{S.bkT=Date.now()-5*864e5;d.remove()};
 d.querySelector('#bkC').onclick=()=>{saveGame(true);const c=saveCode();d.remove();try{navigator.clipboard.writeText(c).then(()=>toast('📋 Speicher-Code kopiert! Gut aufbewahren.'),()=>codeModal(c))}catch(e){codeModal(c)}};
 const sh=d.querySelector('#bkS');if(sh)sh.onclick=()=>{saveGame(true);d.remove();navigator.share({title:'Golem Master Spielstand',text:saveCode()}).catch(()=>{})}}

// Segen (Lauf-Kräfte) & Wegwahl
const BOONS={wut:['🔥','Wut','+25 % Schaden',1],raub:['🩸','Lebensraub','Jeder Treffer heilt dich ein wenig',1],krit:['🎯','Präzision','+12 % kritische Treffer',1],dorn:['🌵','Dornen','Angreifer bekommen 25 % Schaden zurück',1],
 eile:['⚡','Eile','15 % schnellere Angriffe',2],fels:['🪨','Felshaut','+30 % Leben',1],heil:['💚','Erholung','Sofort 40 % Leben zurück',1],gier:['💰','Gier','+50 % Münzen am Ende',1],
 kern:['✨','Kernkraft','Spezialangriff lädt 50 % schneller',2],regen:['🌿','Moos-Panzer','Du heilst dich langsam selbst',2],glueck:['🍀','Glücksgolem','+1 Beutestück am Ende',3],titan:['🗿','Titanenschlag','+50 % Schaden, aber −15 % Leben',3]};
const BRAR=['','Normal','Episch','Legendär'],BCOL=['','#9fc8e8','#c77dff','#ffb43a'];
function boonApply(ps){const A=S.dg.act;if(!A||!A.bn)return;const n=k=>A.bn[k]||0;
 ps.dmg=Math.round(ps.dmg*(1+.25*n('wut'))*(1+.5*n('titan')));ps.leech=(ps.leech||0)+.05*n('raub');ps.crit=Math.min(.85,(ps.crit||0)+.12*n('krit'));ps.thorns=(ps.thorns||0)+.25*n('dorn');
 ps.cd=Math.round(ps.cd*Math.pow(.87,n('eile')));ps.hp=Math.round(ps.hp*(1+.3*n('fels'))*Math.pow(.85,n('titan')));ps.spm=(ps.spm||1)*(1+.5*n('kern'));ps.rgn=(ps.rgn||0)+.004*n('regen')}
function boonPick(A,cb){A.bn=A.bn||{};const ks=Object.keys(BOONS),pool=[];for(const k of ks){const r=BOONS[k][3];for(let i=0;i<(r===1?6:r===2?3:1);i++)pool.push(k)}
 const ch=[];while(ch.length<3){const k=pool[Math.floor(Math.random()*pool.length)];if(!ch.includes(k))ch.push(k)}
 if(A.auto){boonGet(A,ch[0]);return cb()}
 const d=modal(`<h2>✨ Wähle einen Segen</h2><p class="mut" style="text-align:center;font-size:13px;margin-top:-4px">Gilt für den Rest dieses Laufs – mehrfach stapelbar!</p><div class="boons">${ch.map(k=>{const [i,n,t,r]=BOONS[k],have=A.bn[k]||0;return `<button class="boon r${r}" data-bn="${k}"><span class="bi">${i}</span><b>${n}${have?` <em>×${have+1}</em>`:''}</b><small>${t}</small><i style="color:${BCOL[r]}">${BRAR[r]}</i></button>`}).join('')}</div>`,'bnm');
 sfx.reveal&&sfx.reveal(2);d.querySelectorAll('[data-bn]').forEach(b=>b.onclick=()=>{boonGet(A,b.dataset.bn);sfx.lvl();d.remove();cb()})}
function boonGet(A,k){A.bn[k]=(A.bn[k]||0)+1;if(k==='heil'){const mx=stats().hp;A.hp=Math.min(mx,(A.hp===null?mx:A.hp)+Math.round(mx*.4))}cnt('boon')}
function boonBar(A){if(!A||!A.bn)return '';const ks=Object.keys(A.bn).filter(k=>BOONS[k]&&k!=='heil');return ks.length?`<div class="bnbar">${ks.map(k=>`<span title="${BOONS[k][1]}">${BOONS[k][0]}${A.bn[k]>1?`<sub>${A.bn[k]}</sub>`:''}</span>`).join('')}</div>`:''}
const DOORS={kampf:['⚔','Kampf','Normaler Gegner'],elite:['💀','Elite','Starker Gegner – danach ein extra Segen!'],quelle:['❤️','Heilquelle','40 % Leben zurück, kein Kampf'],schatz:['💰','Schatzkammer','Münzen & Barren, kein Kampf']};
function doorPick(A,cb){if(A.auto||A.f>=DGF||A.f===A.trap||A.f===A.rune||A.f===A.shop||A.f===A.sec)return cb();
 const opts=['kampf'];const pool=['elite','quelle','schatz'].filter(k=>!(k==='quelle'&&(A.hp===null||A.hp>=stats().hp*.95)));opts.push(pool[Math.floor(Math.random()*pool.length)]);if(Math.random()<.5)opts.reverse();
 const d=modal(`<h2>🚪 Wohin als Nächstes?</h2><p class="mut" style="text-align:center;font-size:13px;margin-top:-4px">Raum ${A.f}/${DGF} – du entscheidest!</p><div class="doors">${opts.map(k=>`<button class="door d-${k}" data-door="${k}"><span>${DOORS[k][0]}</span><b>${DOORS[k][1]}</b><small>${DOORS[k][2]}</small></button>`).join('')}</div>`,'bnm');
 d.querySelectorAll('[data-door]').forEach(b=>b.onclick=()=>{const k=b.dataset.door;d.remove();sfx.tap();
  if(k==='elite'){A.elite=A.elite||[];if(!A.elite.includes(A.f))A.elite.push(A.f);A.eB=A.eB||[];A.eB.push(A.f);return cb()}
  if(k==='quelle'){const mx=stats().hp;A.hp=Math.min(mx,(A.hp===null?mx:A.hp)+Math.round(mx*.4));A.f++;sfx.lvl();toast('❤️ Du trinkst aus der Heilquelle: +40 % Leben');return doorPick(A,cb)}
  if(k==='schatz'){const c=Math.max(Math.round(dgPrice(A)*4),Math.round(cpm()*2)),o=ORES[dgOre(A.d,A.t,'kampf')],br=Math.round(R(2,5)*(1+A.t*.5));S.coins+=c;S.bar[o.id]=(S.bar[o.id]||0)+br;A.f++;sfx.coin();try{confetti(30)}catch(e){}toast(`💰 Schatzkammer: +${fmt(c)} Münzen, +${br} ${o.n}-Barren`);return doorPick(A,cb)}
  cb()})}
function dgAfter(A,msg){const go=()=>doorPick(A,()=>dgModal(msg));const wasE=A.eB&&A.eB.includes(A.f-1);if(!A.bnF)A.bnF={};const f0=A.f-1;if((f0===1||f0===3||wasE)&&!A.bnF[f0]){A.bnF[f0]=1;return boonPick(A,go)}go()}
function digChk(){if(tutOn()||!S.mines)return;const M=S.mn,m=MI(),nx=M.sh.length;let k='',c=0,txt='';if(nx<m.len){c=depthC(m.o+nx);k=m.id+nx;txt=`Du kannst jetzt Schacht ${nx+1} graben: ${ORES[m.o+nx].n}!`}else{const nm=MINES[MINES.indexOf(m)+1];if(nm&&!S.mines[nm.id]&&mineOpen(nm)){c=nm.cost;k='M'+nm.id;txt=`Du kannst jetzt die ${nm.n} öffnen!`}}
 if(!k||S.coins<c||S.digN===k)return;S.digN=k;if(!document.hidden&&!F)toast('⛏ '+txt);notify('dig','⛏ Genug Münzen!',txt)}
function mineTick(dt){if(!S.mines)S.mines={alt:S.mn};for(const m of MINES){const M=S.mines[m.id];if(M)mineTick1(M,m.o,dt)}}
function mineTick1(M,o,dt){const pm=prodMult(),act=M===S.mn;
M.sh.forEach((x,i)=>{if(x.lv>0&&!x.off&&!(act&&mevOn('fall')&&S.mev.i===i))x.st=Math.min(shCap(i,x.lv,o),x.st+shRate(i,x.lv,o)*pm*dt)});
 const free=laCap(M.la.lv)-laSum(M),tot=M.sh.reduce((a,x)=>a+(x.off?0:x.st),0);let mv=Math.min(elRate(M.el.lv)*dt,free,tot);
 if(mv>0){M.sh.forEach((x,i)=>{if(!x.st||x.off)return;const t=Math.min(x.st,mv*x.st/tot),od=ORES[o+i].id;x.st=Math.max(0,x.st-t);const b=M.la.st[od]||0;M.la.st[od]=b+t;
  if(act&&Math.floor(b+t)>Math.floor(b)&&popAcc<4){popAcc++;popOre(ORES[o+i])}})}popAcc=Math.max(0,popAcc-dt*4);
 if(M.mgr&&M.mgrOn!==false&&!tutOn())M.mgrAcc=(M.mgrAcc||0)+dt;
 if(M.mgr&&M.mgrOn!==false&&!tutOn()&&M.mgrAcc>=(window.__off?900:300)){M.mgrAcc=0;const k=collect(M);M.mgrN=(M.mgrN||0)+k;if(act&&S.tab==='mine'&&!F&&document.visibilityState!=='hidden'){const now=Date.now();if(!M.mgrT||now-M.mgrT>8000){M.mgrT=now;toast(`👷 Schicht-Manager hat ${fmt(Math.floor(k))} Erz eingesammelt`);live&&live()}}}}
const JW={rubin:{n:'Rubin',c:'#ff3a4a',r:'kraft'},smaragd:{n:'Smaragd',c:'#3ad86a',r:'leben'},topas:{n:'Topas',c:'#ff9a2a',r:'wut'},saphir:{n:'Saphir',c:'#3a8aff',r:'gold'},diamant:{n:'Diamant',c:'#e8faff',r:null}};
const JWF={rubin:{d:'+8 % Schaden (Waffe) oder +4 % Leben',dm:1.08,hm:1.04},smaragd:{d:'+8 % Leben (Rüstung) oder +4 % Schaden',dm:1.04,hm:1.08},topas:{d:'+5 % Schaden und Leben',dm:1.05,hm:1.05},saphir:{d:'+3 % Werte und doppelter Verkaufswert',dm:1.03,hm:1.03,v:2},diamant:{d:'+10 % Schaden und Leben, funkelt!',dm:1.1,hm:1.1}};
const jwI=(k,sz=22)=>`<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" aria-hidden="true"><path d="M5 9 9 4h6l4 5-7 11Z" fill="${JW[k].c}" stroke="#0008" stroke-width="1.2"/><path d="M5 9h14M9 4l3 5 3-5M12 9v11" stroke="#fff6" stroke-width="1" fill="none"/></svg>`;
function jwFind(n){if(tutOn()||n<8||Math.random()>Math.min(.35,.05+n/1500))return null;const k=Math.random()<.08?'diamant':pick(['rubin','smaragd','topas','saphir']);S.jw=S.jw||{};S.jw[k]=(S.jw[k]||0)+1;cnt('jw');return k}
function collect(M=S.mn){let n=0;setTimeout(()=>cnt('ore',n),0);const got={};let asv=0;for(const o in M.la.st){const k=Math.floor(M.la.st[o]);if(k>0){if(S.as&&S.as.on&&S.as.o&&S.as.o[o]){const c=k*ORE(o).v;S.coins+=c;asv+=c;S.as.n=(S.as.n||0)+c}else S.ore[o]+=k;M.la.st[o]-=k;n+=k;got[o]=k}}if(asv&&S.tab==='mine'&&!window.__off)setTimeout(()=>toast(`🤖 Auto-Verkäufer: +${fmt(asv)}<i class="co"></i>`),200);
 {const jk=jwFind(n);if(jk&&Date.now()-(window.__jwT||0)>4000&&(window.__jwT=Date.now()))setTimeout(()=>{toast(`${jwI(jk,18)} Edelstein gefunden: ${JW[jk].n}!`);sfx.lucky()},350)}
 if(n&&!tutOn()&&Math.random()<.08){const o=ORE(pick(Object.keys(got))),b=Math.round(R(4,10)*(1+mineLv()*.3));S.ore[o.id]+=b;toast(`💎 Glücksfund im Lager! +${b} ${o.n}`);sfx.lucky()}
 return n}
const barTime=o=>(2+ORES.indexOf(o)*.7)/(1+(S.furn.lv-1)*.45)/(tutOn()?8:1);
const slCost=()=>[0,3000,30000][S.furn.sl||1]||0;
const furnCost=()=>Math.round(180*Math.pow(2.1,S.furn.lv-1));
const qBars=id=>S.furn.q.filter(j=>j.o===id).reduce((a,j)=>a+j.n,0);
function smeltTick(dt){const f=S.furn;let got=0;if(S.aof&&!f.q.length&&!tutOn()){for(const o of ORES)if(S.ore[o.id]>=2)smeltAdd(o.id,'all')}dt*=(f.sl||1)*(mevOn('glut')?3:1);
 while(dt>0&&f.q.length){const j=f.q[0],o=ORE(j.o),bt=barTime(o),need=bt-f.p;
  if(dt>=need){dt-=need;f.p=0;S.bar[j.o]++;got++;S.cnt.bar=(S.cnt.bar||0)+1;S.xp+=1+Math.floor(ORES.indexOf(ORE(j.o))/3);j.n--;if(j.n<=0){f.q.shift();if(!f.q.length&&!window.__off)notify('ofen','🔥 Ofen fertig!','Alle Barren sind geschmolzen. Leg neues Erz nach!')}}else{f.p+=dt;dt=0}}
 if(!f.q.length)f.p=0;if(got&&S.tab==='forge'&&ftab==='ofen'&&!F){const fe=$('.fdrop');if(fe){fe.classList.remove('go');void fe.offsetWidth;fe.classList.add('go')}}return got}
function smeltAdd(id,n){const have=Math.floor(S.ore[id]/2),k=Math.min(have,n==='all'?have:+n);if(k<1)return 0;
 const f=S.furn,same=f.q.find(j=>j.o===id);if(same)same.n+=k;else f.q.push({o:id,n:k});
 S.ore[id]-=k*2;return k}
function mineLive(){if(S.tab!=='mine')return;{const e=$('[data-mevt]');if(e&&S.mev){const l=Math.max(0,Math.ceil((S.mev.until-Date.now())/1000));e.textContent=Math.floor(l/60)+':'+String(l%60).padStart(2,'0')}}{const e=$('[data-mgrt]');if(e)e.textContent=mgrLeft()}const M=S.mn,cap=laCap(M.la.lv),ls=laSum();const w=$('[data-l2=lagw]');if(w){w.style.width=Math.min(100,ls/cap*100)+'%';w.parentNode.classList.toggle('full',ls>=cap-.5)}const n=$('[data-l2=lagn]');if(n)n.textContent=fmt(Math.floor(ls));
 M.sh.forEach((x,i)=>{const e=$(`[data-shs="${i}"]`);if(e)e.style.width=(x.lv?x.st/shCap(i,x.lv)*100:0)+'%';const t=$(`[data-shst="${i}"]`);if(t){const h=shStat(i);if(t.dataset.h!==h){t.dataset.h=h;t.innerHTML=h}}});{const el=$('.elev'),nk=M.sh.some((x,i)=>x.lv&&x.st>=shCap(i,x.lv)-.5)&&ls<cap-.5;if(el)el.classList.toggle('neck',nk);const lg=$('.card.lager');if(lg)lg.classList.toggle('lfull',ls>=cap-.5)}}
const minerX=i=>30+i*40;
const S_minerShow=()=>Math.min(8,totMiners());
function popOre(o){if(S.tab!=='mine')return;if(M3&&M3.alive&&$('#m3d.on')){M3.pop(o.c);return}const g=$('#pops');if(!g||!totMiners())return;const x=minerX(Math.floor(Math.random()*S_minerShow()));
 const e=document.createElementNS('http://www.w3.org/2000/svg','g');e.innerHTML=`<g class="opop"><rect x="${x+13}" y="112" width="11" height="11" fill="${o.c}" stroke="${o.d}" transform="rotate(45 ${x+18.5} 117.5)"/></g>`;g.append(e);setTimeout(()=>e.remove(),1100)}

/* ================= Header / Live ================= */
function header(){
 $('#ores').innerHTML=`<button id="plvB" class="plv" aria-label="Golem-Level">${GOLS[S.golem||'granit'].ic} Lv <b>${S.lvl}</b></button>`+ORES.filter((o,i)=>i<2||oresOpen().includes(o)||S.ore[o.id]).map((o,i)=>`<span class="ore" title="${o.n}">${gemI(o.c)}<span data-l="ore-${o.id}">${fmt(S.ore[o.id])}</span></span>`).join('');
 dailyRoll();golCheck();if(!tutOn())twWeek();$('#quests').disabled=tutOn();live()}
let lastC=null;
function live(){
 if(!tutOn()&&!S.quests.length)initQuests();
 const cc=Math.floor(S.coins);if(lastC!==null&&cc>lastC){const sp=document.createElement('span');sp.className='cpop';sp.textContent='+'+fmt(cc-lastC);$('#coins').append(sp);setTimeout(()=>sp.remove(),900);sfx.coin()}lastC=cc;
 $('#cv').textContent=fmt(S.coins);
 const qn=S.quests.filter(q=>q.p>=q.n).length+achReady(),qb=$('#qb');qb.textContent=qn;qb.style.display=qn?'grid':'none';
 for(const o of ORES)$$(`[data-l="ore-${o.id}"]`).forEach(e=>e.textContent=fmt(S.ore[o.id]));
 $$('[data-cost]').forEach(b=>{b.disabled=S.coins<+b.dataset.cost});
 $$('button.plus').forEach(b=>{const o=b.dataset.o;b.disabled=fm[o]>=S.bar[o]||sum(fm)>=BP(fsel).max});
 {const ft=$('[data-l="freeT"]');if(ft){const n0=S.free.n;freeTick();if(S.free.n!==n0&&!F)render();else ft.textContent=tLeft(S.free.t-Date.now())}}
 for(const o of ORES)$$(`[data-l="bar-${o.id}"]`).forEach(e=>e.textContent=fmt(S.bar[o.id]));
 $$('[data-smelt]').forEach(b=>{const o=b.dataset.smelt,n=b.dataset.n;b.disabled=S.ore[o]<(n==='all'?2:2*n)});
 digChk();expTick();nugTick(.25);golemSay();if(Math.random()<.01)bkChk();{const gb=$('#goalBar');if(gb&&!tutOn()){const h=goalBar();if(h!==goalLast){goalLast=h;const tp=document.createElement('template');tp.innerHTML=h;gb.replaceWith(tp.content.firstChild)}}}if(Math.random()<.05)mstnChk();
 {const de=$('#digEta');if(de){const c=+($('#dig')||{}).dataset?.cost||0,need=c-S.coins,ip=incPS();const tx=need<=0?'✅ Du kannst graben!':ip>0?`⏱ ca. <b>${dur(need/ip)}</b>`:'';if(de.innerHTML!==tx)de.innerHTML=tx}}
 {const fb=$('#fbar');if(fb){const j=S.furn.q[0];fb.style.width=j?Math.min(100,S.furn.p/barTime(ORE(j.o))*100)+'%':'0%';const ft=$('#ftxt');const tot=S.furn.q.reduce((a,x)=>a+x.n,0);const txt=j?`${ORE(j.o).n}-Barren · noch ${tot}`:'Ofen ist leer';if(ft.textContent!==txt)ft.textContent=txt;const fr=$('#frest');if(fr){const sp=(S.furn.sl||1)*(mevOn('glut')?3:1),sec=Math.max(0,(S.furn.q.reduce((a,x)=>a+x.n*barTime(ORE(x.o)),0)-S.furn.p)/sp),h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),z=Math.ceil(sec%60);const rt=j?`⏱ Alles fertig in <b>${h?h+' Std. '+m+' Min.':m?m+' Min. '+z+' Sek.':Math.ceil(sec)+' Sek.'}</b>`:'';if(fr.innerHTML!==rt)fr.innerHTML=rt}
  const fq=$('#fq'),qh=S.furn.q.map((x,i)=>`<button class="fqi" data-fqdel="${x.o}" aria-label="${ORE(x.o).n} aus dem Ofen nehmen">${barI(ORE(x.o).c)}${x.n}×${tutOn()?'':'<i>✕</i>'}</button>`).join('');if(fq&&fq.dataset.h!==qh){fq.dataset.h=qh;fq.innerHTML=qh}
  const fu=$('.furnace');if(fu)fu.classList.toggle('on',!!j);const mc=$('#fmelt');if(mc&&j)mc.setAttribute('fill',ORE(j.o).c)}}
 $$('[data-l="sellv"]').forEach(e=>e.textContent=fmt(ORES.reduce((s,o)=>s+S.ore[o.id]*o.v,0)));
 $$('[data-sell]').forEach(b=>{const o=ORE(b.dataset.sell);b.disabled=!S.ore[o.id];b.querySelector('span').innerHTML=`${fmt(S.ore[o.id])} → ${fmt(S.ore[o.id]*o.v)}<i class="co"></i>`});
 mineLive();
 const fg=$('#forgeGo');if(fg)fg.disabled=sum(fm)<BP(fsel).min;
 tutHL()}

/* ================= Navigation ================= */
const IC={mine:'<path d="M4 20 14 10M9 4c5 0 10 3 11 8-3-2-7-3-11-3z" stroke="currentColor" stroke-width="2.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
 forge:'<path d="M2 9h15l-3 4H8v3h7v3H4v-3h2v-3zM18 3l4 4" stroke="currentColor" stroke-width="1.6" fill="currentColor" stroke-linejoin="round"/>',
 golem:'<rect x="8" y="2" width="8" height="7" rx="2" fill="currentColor"/><rect x="5" y="10" width="14" height="8" rx="3" fill="currentColor"/><rect x="7" y="19" width="4" height="4" rx="1" fill="currentColor"/><rect x="13" y="19" width="4" height="4" rx="1" fill="currentColor"/>',
 fight:'<path d="M4 3l9 9M3 6l3-3M20 3l-9 9M21 6l-3-3M7 14l-3 3 3 3 3-3M17 14l3 3-3 3-3-3" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/>'};
const TABS=[['mine','Mine','pick'],['forge','Schmiede','anvil'],['golem','Golem','golem'],['fight','Dungeon','swords'],['shop','Shop','shop']];
function navDots(){if(tutOn())return{};const d={};d.mine=giftOpen()||S.free.n>0||achReady()>0||laSum()>=laCap(S.mn.la.lv)*.9||S.coins>=minerCost();d.golem=S.coins>=lvlCost()||talFree()>0||S.items.some(i=>i.nw);d.shop=chCount()>0;d.fight=expDone()||(S.dg.act&&!F);return d}
function nav(){const al=tutAllowed(),dt=navDots();$('#nav').innerHTML=TABS.map(([id,n,i])=>`<button data-tab="${id}" class="${S.tab===id?'on':''}" ${al&&!al.includes(id)?'disabled':''}>${ICO[i]}${n}${dt[id]&&S.tab!==id?'<i class="dot"></i>':''}</button>`).join('')}
function go(t){if(t==='fight')setTimeout(dgScroll,30);if(t==='mine')setTimeout(mbScroll,30);if(t==='forge'&&S.tab!=='forge'&&(!tutOn()||(!S.items.length&&S.bar.kupfer+qBars('kupfer')<2)))ftab='ofen';if(F)musicStop();F=null;document.body.classList.remove('infight');S.tab=t;nav();render();const v=$('#view');v.scrollTop=0;v.classList.remove('enter');void v.offsetWidth;v.classList.add('enter');tutCheck()}

/* ================= Ansicht: Mine ================= */
function mineScene(){const n=S_minerShow();
 const veins=ORES.slice(0,S.depth).map((o,i)=>[[(40+i*97)%380,48+(i%3)*4],[(80+i*83)%380,74],[(20+i*71)%380,92-(i%2)*6]].map(([x,y])=>`<path d="M${x} ${y} l8 -6 l9 4 l-3 9 l-10 2Z" fill="${o.c}" stroke="${o.d}"/>`).join('')).join('');
 const miners=Array.from({length:n},(_,i)=>{const x=minerX(i);return `<g transform="translate(${x} 130)"><ellipse cx="18" cy="38" rx="14" ry="3" fill="#0006"/><rect x="10" y="22" width="6" height="16" rx="2" fill="#3b3b52"/><rect x="19" y="22" width="6" height="16" rx="2" fill="#3b3b52"/><rect x="8" y="6" width="20" height="20" rx="6" fill="#4b6fa8"/><circle cx="18" cy="2" r="9" fill="#f0c9a0"/><path d="M8 0 Q18 -12 28 0Z" fill="#ffcc33"/><circle cx="18" cy="-5" r="2.5" fill="#fff8b0"/><circle cx="21" cy="3" r="1.4" fill="#222"/><g class="pk" style="animation-delay:${-i*.27}s"><path d="M24 12 L36 -4" stroke="#7a5230" stroke-width="3.5" stroke-linecap="round"/><path d="M28 -10 Q37 -9 43 0" stroke="${['#8a5a2a','#9a9a9a','#cfd8e6','#f2c230','#6fe3ff'][Math.min(4,Math.floor(mineLv()/3))]}" stroke-width="4" fill="none" stroke-linecap="round"/></g></g>`}).join('');
 return `<svg viewBox="0 0 400 200"><defs><linearGradient id="cvg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1410"/><stop offset="1" stop-color="#4a372a"/></linearGradient><linearGradient id="mfl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3727"/><stop offset="1" stop-color="#1e1611"/></linearGradient><linearGradient id="mry" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd8a0" stop-opacity=".22"/><stop offset="1" stop-color="#ffd8a0" stop-opacity="0"/></linearGradient><radialGradient id="mlg"><stop offset="0" stop-color="#ffc26a" stop-opacity=".6"/><stop offset="1" stop-color="#ff8a2a" stop-opacity="0"/></radialGradient><radialGradient id="mvg" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>
 <rect width="400" height="200" fill="url(#cvg)"/><path d="M0 0 H400 V30 L380 46 L360 28 L330 50 L300 26 L260 44 L230 22 L190 40 L150 24 L120 48 L80 26 L40 42 L0 24Z" fill="#1a1310"/>
 <path d="M0 96 L30 60 L60 80 L100 40 L140 70 L180 50 L220 76 L260 44 L300 70 L340 50 L400 74 V110 H0Z" fill="#1f1712" opacity=".8"/>${[70,200,320].map((x,i)=>`<path class="ray" style="animation-delay:-${i*2}s" d="M${x} 0 L${x+22} 0 L${x+60} 170 L${x+6} 170Z" fill="url(#mry)"/>`).join('')}
 <path d="M0 110 Q100 96 200 108 T400 104 V200 H0Z" fill="url(#mfl)"/>${veins}
 ${[[16,70],[384,70]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="34" fill="url(#mlg)" class="tglow"/><path d="M0 -14 V-30" stroke="#3a2a1a" stroke-width="2"/><rect x="-7" y="-14" width="14" height="18" rx="3" fill="#3a2a1a"/><rect x="-5" y="-11" width="10" height="12" rx="2" fill="#ffd27a" class="flame"/></g>`).join('')}
 <path d="M0 178 H400" stroke="#6b5440" stroke-width="4"/><path d="M0 186 H400" stroke="#6b5440" stroke-width="3"/>${Array.from({length:20},(_,i)=>`<rect x="${i*20+4}" y="174" width="8" height="16" fill="#4a3826"/>`).join('')}
 <g transform="translate(360 150)"><g class="cart"><rect x="-26" y="0" width="52" height="26" rx="4" fill="#5a4636" stroke="#2a1f17" stroke-width="2"/>${ORES.slice(Math.max(0,S.depth-5),S.depth).map((o,i)=>`<rect x="${-20+i*9}" y="-6" width="10" height="10" fill="${o.c}" transform="rotate(45 ${-15+i*9} -1)"/>`).join('')}<circle cx="-14" cy="28" r="6" fill="#222"/><circle cx="14" cy="28" r="6" fill="#222"/></g></g>
 ${miners}${totMiners()>8?`<text x="352" y="134" text-anchor="end" fill="#fff" font-size="16" font-weight="800">+${totMiners()-8}</text>`:''}
 ${totMiners()?'':`<text x="180" y="150" text-anchor="middle" fill="#ffffffaa" font-size="15">Noch keine Miner. Kauf deinen ersten!</text>`}
 <g id="pops"></g><rect width="400" height="200" fill="url(#mvg)" pointer-events="none"/></svg>`}
const asCost=()=>12000;
function asCard(){const A=S.as||{};if(!A.own)return `<div class="card asc"><div class="row" style="flex-wrap:nowrap;gap:10px;align-items:center"><span style="font-size:34px">🤖</span><div style="flex:1"><b>Auto-Verkäufer</b><div class="mut" style="font-size:12px">Verkauft ausgewählte Erze sofort beim Einsammeln – ideal für Erz, das du nicht brauchst.</div></div><button class="go" id="asBuy" ${S.coins<asCost()?'disabled':''}>${fmt(asCost())}<i class="co"></i></button></div></div>`;
 const os=oresOpen();return `<div class="card asc on"><div class="sec"><h3>🤖 Auto-Verkäufer</h3><button class="mini" id="asTg">${A.on?'An':'Aus'}</button></div><p class="mut" style="font-size:12px;margin:2px 0 6px">Tippe Erze an, die automatisch verkauft werden sollen.${A.n?` Schon verdient: <b>${fmt(A.n)}</b><i class="co"></i>`:''}</p><div class="aso">${os.map(o=>`<button data-aso="${o.id}" class="${A.o&&A.o[o.id]?'on':''}">${gemI(o.c)}<span>${o.n}</span></button>`).join('')}</div></div>`}
function shStat(i){const M=S.mn,x=M.sh[i],cp=shCap(i,x.lv);if(x.off)return '⏸ aus';if(x.st<cp-.5)return `Kiste <b data-shn="${i}">${fmt(Math.max(0,Math.floor(x.st)))}</b>/${fmt(cp)}`;return laSum()>=laCap(M.la.lv)-.5?'<b class="shfull">voll – Lager leeren</b>':'<b class="shfull">voll – Aufzug ausbauen</b>'}
function shBulk(i){const x=S.mn.sh[i],m=tutOn()||!x.lv?1:(S.bm||1);let n=0,c=0,lv=x.lv;const cap=m==='max'?999:m;while(n<cap){const k=shCost(i,lv+n);if(m==='max'&&n>0&&c+k>S.coins)break;c+=k;n++;if(m==='max'&&c>S.coins)break}if(m==='max'&&c>S.coins&&n>1){n--;c-=shCost(i,lv+n)}return{n:Math.max(1,n),c}}
function mineBar(){if(tutOn())return '';const A=S.mines.alt;if(A.sh.length<10&&Object.keys(S.mines).length<2)return '';
 return `<div class="mbar">${MINES.map((m,i)=>{const M=S.mines[m.id],on=S.mi===m.id;if(M){const full=laSum(M)>=laCap(M.la.lv)*.9;return `<button class="mb${on?' on':''}" data-mine="${m.id}"><span class="mi">${m.ic}</span><b>${m.n}</b><small>${M.sh.length}/${m.len} Schächte</small>${full&&!on?'<i class="dot hot"></i>':''}</button>`}
  const op=mineOpen(m),pv=MINES[i-1];return `<button class="mb lock${op?' buy':''}" data-mine="${m.id}" ${op?'':'disabled'}><span class="mi">${op?m.ic:'🔒'}</span><b>${m.n}</b><small>${op?`${fmt(m.cost)}<i class="co"></i>`:`Erst alle ${pv.len} Schächte: ${pv.n}`}</small></button>`}).join('')}</div>`}
function vMine(){const M=S.mn,cap=laCap(M.la.lv);
 const shafts=M.sh.map((x,i)=>{const o=ORES[mo()+i],lv=x.lv,bk=shBulk(i),c=bk.c,mn=shMin(lv),cp=shCap(i,lv),nm=shMin(lv+bk.n)>mn;
  return `<div class="shaft${x.off?' off':''}" style="--oc:${o.c}"><div class="shl"><b>${i+1}</b><small>${o.n}</small>${lv&&M.sh.filter(y=>y.lv).length>1?`<button class="shtg" data-shtg="${i}" aria-label="${x.off?'Schacht einschalten':'Schacht ausschalten'}">${x.off?'▶ An':'⏸ Aus'}</button>`:''}</div>
  <div class="shw">${lv?Array.from({length:mn},(_,k)=>`<span class="mnr" style="animation-delay:${-k*.37}s">⛏</span>`).join(''):'<span class="mut" style="font-size:12px">Noch kein Miner</span>'}<span class="vein">${gemI(o.c)}</span></div>
  <div class="shs"><div class="sbar"><i data-shs="${i}" style="width:${lv?x.st/cp*100:0}%"></i></div><small>${!lv?'Hol einen Miner!':x.off?'<b class="shoff">⏸ Ausgeschaltet – baut nichts ab</b>':`⛏ ${(shRate(i,lv)*prodMult()*60).toFixed(0)}/Min · <span data-shst="${i}">${shStat(i)}</span>`}</small></div>
  <button class="go shup" ${i===0&&lv===0?'id="buyMiner"':''} data-shup="${i}" data-cost="${c}"><small>${lv?`Lv ${lv}→${lv+bk.n}`:'Miner holen'}${nm&&lv?' · +⛏':''}</small>${fmt(c)}<i class="co"></i></button></div>`}).join('');
 const nx=M.sh.length,dig=nx<MI().len?`<div class="shaft dig" style="--oc:${ORES[mo()+nx].c}"><div class="shl"><b>${nx+1}</b><small>${ORES[mo()+nx].n}</small></div><div class="shw mut" style="font-size:13px">Neuer Schacht<div class="dgn">${gemI(ORES[mo()+nx].c)} <b>${ORES[mo()+nx].n}</b></div><div class="deta" id="digEta"></div></div><button class="go shup" id="dig" data-cost="${depthC(mo()+nx)}"><small>Graben</small>${fmt(depthC(mo()+nx))}<i class="co"></i></button></div>`:(()=>{const nm=MINES[MINES.indexOf(MI())+1];return nm&&!S.mines[nm.id]?`<div class="shaft dig mdone"><div class="shw" style="font-size:13px">✅ <b>Alle Schächte offen!</b> Oben wartet eine neue Mine: ${nm.ic} <b>${nm.n}</b> mit ${nm.len} neuen Erzen.</div></div>`:''})();
 const mT=mtab==='tag'&&!tutOn(),mdot=!tutOn()&&(giftOpen()||colClaimable());const seg=tutOn()?'':`<div class="seg" style="grid-template-columns:1fr 1fr">${[['mine','Mine','pick'],['tag','Aufgaben','scroll']].map(([id,nm,i])=>`<button data-mtb="${id}" class="${mtab===id?'on':''}">${ICO[i]}<span>${nm}</span>${id==='tag'&&mdot?'<i class="dot hot"></i>':''}</button>`).join('')}</div>`;
 return `${seg}<div class="mpart${mT?' mhide':''}">${mineBar()}<div class="mine"><div class="eifw" id="eifW"><span>🔥 Anfeuern ×1,5</span><i><b id="eifB" style="transform:scaleX(${EIFER.v/100})"></b></i></div>${(()=>{const n=nightF();return `<div class="todb">${n>.5?'🌙 Nachtschicht':n>0?'🌆 Dämmerung':'☀️ Tagschicht'}</div>`})()}<div id="m3d" class="g3d m3d${G3fail?' fail':''}" ${G3fail?'':'data-keep'}>${mineScene()}</div></div>
 <div class="card lager"><div class="lgh"><h3 style="margin:0">🏠 Lager <small class="mut">Lv ${M.la.lv}</small></h3>
  <button class="mini" id="laUp" data-cost="${laCost(M.la.lv)}">Ausbauen ${fmt(laCost(M.la.lv))}<i class="co"></i></button></div><small class="mut hlp">Der Aufzug bringt alles hierher. Ist es voll, stoppt die Mine.</small>
  <div class="sbar big"><i data-l2="lagw" style="width:${laSum()/cap*100}%"></i><span><b data-l2="lagn">${fmt(Math.floor(laSum()))}</b> / ${fmt(cap)}</span></div>
  <button id="collect" class="go big-btn" style="width:100%;margin-top:8px">📦 ${Object.keys(S.mines).length>1?'Alle Minen einsammeln':'Einsammeln'}</button>${tutOn()||M.sh.length<2?'':M.mgr?`<div class="mgr on"><span>👷</span><div><b>Schicht-Manager</b><small class="mut">sammelt alle 5 Min. ein (offline alle 30 Min.)${M.mgrOn===false?'':` · nächstes Mal in <b data-mgrt>${mgrLeft()}</b>`}${M.mgrN?' · schon '+fmt(Math.floor(M.mgrN))+' Erz':''}</small></div><button class="mini" id="mgrT">${M.mgrOn===false?'Aus':'An'}</button></div>`:`<div class="mgr"><span>👷</span><div><b>Schicht-Manager</b><small class="mut hlp">sammelt alle 5 Min. automatisch ein, offline alle 30 Min.</small></div><button class="go mini" id="mgrBuy" data-cost="${mgrCost()}" ${S.mn.sh.length<3?'disabled':''}>${S.mn.sh.length<3?'ab 3 Schächten':fmt(mgrCost())+'<i class="co"></i>'}</button></div>`}</div>
 ${mevCard()}<div class="tyc"><div class="elev"><div class="eshaft"><i class="ecab" style="animation-duration:${Math.max(.8,3/Math.sqrt(M.el.lv))}s"></i></div>
  <div class="row" style="justify-content:space-between;align-items:center;flex:1"><div><b>🛗 Aufzug</b> <small class="mut">Lv ${M.el.lv}</small><div class="mut" style="font-size:12px">${(elRate(M.el.lv)*60).toFixed(0)} Erz/Min nach oben</div><div class="necktip">⚠ Engpass – ausbauen!</div></div>
  <button class="mini" id="elUp" data-cost="${elCost(M.el.lv)}">Schneller ${fmt(elCost(M.el.lv))}<i class="co"></i></button></div></div>
  ${tutOn()?'':`<div class="bmode"><span class="mut">Ausbauen:</span>${[1,10,'max'].map(m=>`<button data-bm="${m}" class="${(S.bm||1)==m?'on':''}">${m==='max'?'MAX':'×'+m}</button>`).join('')}</div>`}${shafts}${dig}</div>
 <p class="mut" style="font-size:12px;margin:6px 2px 0">${totMiners()} Miner · ${(minerRate()*60).toFixed(0)} Erz/Min${prodMult()>1&&!tutOn()?` · <b style="color:#ffd23a">×${prodMult().toFixed(1)} Bonus</b>`:''}. Alle 5 Level kommt ein Miner dazu.</p>
</div> ${!mT?'':todayCard()}
 ${!mT?'':asCard()}
 ${!mT?'':`<div class="card" style="margin-top:12px"><h3>Händler</h3><p class="mut">Erz, das du nicht zum Schmieden brauchst, kannst du verkaufen.</p>
 <div class="sell">${ORES.filter(o=>Math.floor(S.ore[o.id]||0)>0).map(o=>`<button data-sell="${o.id}">${gemI(o.c)}<span></span></button>`).join('')||'<p class="mut" style="grid-column:1/-1;font-size:13px">Noch kein Erz da – erst in der Mine einsammeln!</p>'}</div>
 <button id="sellAll" style="margin-top:8px;width:100%">Alles verkaufen (<span data-l="sellv"></span><i class="co"></i>)</button>
 <h3 style="margin-top:14px">Erz kaufen</h3><p class="mut" style="margin:2px 0 8px">Dir fehlt was zum Schmieden? Kauf 10 Stück.</p><div class="sell">${ORES.slice(0,S.mines.alt.sh.length).map(o=>`<button data-buyore="${o.id}" data-cost="${o.v*40}">${gemI(o.c)}<span>10 ${o.n}<br>${fmt(o.v*40)}<i class="co"></i></span></button>`).join('')}</div>
 <div class="sec" style="margin-top:14px"><b>${ic('potion')} Heiltrank <span class="mut">(du hast ${S.potions})</span></b><button class="go" id="buyPot" data-cost="${potCost()}" style="min-height:40px">${fmt(potCost())}<i class="co"></i></button></div><div class="mut">Heilt im Kampf 35 % und löscht Brennen und Frost.</div></div>`}`}

/* ================= Ansicht: Schmiede ================= */
let fsel='kurzschwert',fm=emptyM(),bpCat='waffe';
const SLOTN={waffe:'Waffe',schild:'Schild',helm:'Helm',ruestung:'Rüstung',beine:'Beine',amulett:'Amulett'};
function baseChips(b){const c=[];
 if(b.dmg)c.push(`⚔ ${b.dmg} Schaden`,`⚡ ${(1000/b.cd).toFixed(1)}/s`);
 if(b.hp)c.push(`❤️ +${b.hp} Leben`);if(b.block)c.push(`🛡 ${Math.round(b.block*100)} % Block`);
 if(b.crit)c.push(`🎯 +${Math.round(b.crit*100)} % Krit`);if(b.stun)c.push('💫 Betäubt');if(b.leech)c.push('🩸 Heilt');
 c.push(`${b.min}–${b.max} Barren`);return c.map(x=>`<span>${x}</span>`).join('')}
let ftab='schmiede',pcat='all',gtab='aus',stab='kis',mtab='mine';
const pct=x=>x>=.995?'100 %':x>=.1?Math.round(x*100)+' %':x>=.01?(x*100).toFixed(1).replace('.',',')+' %':x>=.0001?(x*100).toFixed(2).replace('.',',')+' %':'< 0,01 %';
const rName=i=>`<b class="rt${i}">${RAR[i].n}</b>`;
function furnSVG(){const j=S.furn.q[0],c=j?ORE(j.o).c:'#5a3a2a';
 return `<svg viewBox="0 0 300 150" class="fsvg"><defs><radialGradient id="fmo"><stop offset="0" stop-color="#fff2a0"/><stop offset=".45" stop-color="#ff8a1a"/><stop offset="1" stop-color="#5a1a04"/></radialGradient></defs>
 <rect x="128" y="0" width="30" height="40" fill="#3a2e28" stroke="#1a1310" stroke-width="3"/><g class="smoke"><circle cx="143" cy="-6" r="8" fill="#ffffff22"/><circle cx="150" cy="-18" r="11" fill="#ffffff18"/></g>
 <path d="M60 150 V60 Q60 30 150 30 Q240 30 240 60 V150Z" fill="#4a3c33" stroke="#1a1310" stroke-width="4"/>
 ${[0,1,2,3].map(r=>[0,1,2,3,4,5].map(k=>`<rect x="${64+k*30+(r%2?15:0)}" y="${66+r*20}" width="28" height="18" rx="3" fill="#5a4a3e" opacity=".55"/>`).join('')).join('')}
 <path d="M105 150 V105 Q105 78 150 78 Q195 78 195 105 V150Z" fill="#120806" stroke="#1a1310" stroke-width="3"/>
 <g class="fire"><path d="M115 150 Q118 120 132 112 Q128 130 140 126 Q138 104 152 96 Q150 118 162 120 Q166 108 172 110 Q182 126 185 150Z" fill="url(#fmo)"/><path d="M130 150 Q134 132 146 126 Q146 138 154 136 Q160 128 166 134 Q172 142 170 150Z" fill="#fff3b0" opacity=".85"/></g>
 <path d="M122 72 L178 72 L172 92 L128 92Z" fill="#2a2a2a" stroke="#111" stroke-width="3"/><ellipse id="fmelt" cx="150" cy="74" rx="26" ry="5" fill="${c}" class="core"/>
 <g class="fdrop"><path d="M150 92 q-5 9 0 14 q5 -5 0 -14Z" fill="${c}"/></g>
 <rect x="232" y="118" width="54" height="30" rx="4" fill="#2a1f17" stroke="#120d0a" stroke-width="2"/>${ORES.filter(o=>S.bar[o.id]).slice(-4).map((o,i)=>`<path d="M${236+i*12} 116 l3 -7 h7 l3 7Z" fill="${o.c}" stroke="${o.d}"/>`).join('')}</svg>`}
function vOfen(){const f=S.furn,avail=ORES.filter((o,i)=>S.ore[o.id]>=1||S.furn.q.some(q=>q.o===o.id)||(i<2&&S.depth<3)),bars=ORES.filter(o=>S.bar[o.id]>0);
 return `<div class="card furnace ${f.q.length?'on':''}">${furnSVG()}<div class="fprog"><i id="fbar"></i><span id="ftxt"></span></div><div class="frest" id="frest"></div><div class="fq" id="fq"></div>${f.q.length&&!tutOn()?'<div class="mut" style="font-size:11px;text-align:center;margin-top:6px">Tippe auf ein Erz, um es aus dem Ofen zu werfen.</div>':''}<div class="mut hlp" style="font-size:11px;text-align:center;margin-top:4px">🔥 Der Ofen schmilzt auch weiter, wenn das Spiel zu ist.</div></div>
 <div class="card"><div class="sec"><h3>${ic('fire')} Erz einschmelzen</h3><span class="mut">2 Erz = 1 Barren</span></div>${tutOn()?'':`<button class="go" id="smAll" style="width:100%;margin:6px 0" ${ORES.some(o=>S.ore[o.id]>=2)?'':'disabled'}>🔥 Alles einschmelzen</button><div class="aofr"><span>🤖 <b>Auto-Ofen</b><small class="hlp">Ist der Ofen leer, kommt automatisch alles Erz hinein</small></span><button class="mini" id="aof">${S.aof?'An':'Aus'}</button></div>`}
 <div class="smelt">${avail.map(o=>`<div class="srow">${gemI(o.c)}<div><b>${o.n}</b><small class="mut"> <span data-l="ore-${o.id}">${fmt(S.ore[o.id])}</span> Erz</small></div><button data-smelt="${o.id}" data-n="1">×1</button><button data-smelt="${o.id}" data-n="5">×5</button><button class="go" data-smelt="${o.id}" data-n="all">Alle</button></div>`).join('')}</div>
 <p class="mut" style="margin:8px 0 0;font-size:13px">Der Ofen arbeitet auch, wenn du woanders bist. Bessere Erze brauchen länger.</p></div>
 <div class="card"><h3>${barI('#ffc24a')} Barren-Lager</h3>${bars.length?`<div class="blager">${bars.map(o=>`<span>${barI(o.c)}<b data-l="bar-${o.id}">${fmt(S.bar[o.id])}</b><small>${o.n}</small></span>`).join('')}</div><button class="go" data-ft="schmiede" style="width:100%;margin-top:10px">⚒ Zum Schmieden</button>`:'<p class="mut">Noch keine Barren. Schmelz oben dein Erz ein!</p>'}</div>
 <div class="up" style="margin-bottom:8px"><b>🔥 Schmelz-Plätze: ${f.sl||1}/3</b><span class="mut">${(f.sl||1)<3?`Ein weiterer Platz: der Ofen schmilzt ${(f.sl||1)+1}× so viel gleichzeitig.`:'Alle Plätze ausgebaut!'}</span>${(f.sl||1)<3&&!tutOn()?`<button class="go" id="furnSl" data-cost="${slCost()}">${fmt(slCost())}<i class="co"></i></button>`:''}</div>
 <div class="up" style="margin-bottom:12px"><b>${ic('bolt')} Ofen Stufe ${f.lv}</b><span class="mut">${f.lv<12?`Stufe ${f.lv+1}: schmilzt ${Math.round(((1+f.lv*.45)/(1+(f.lv-1)*.45)-1)*100)} % schneller.`:'Maximale Stufe!'}</span>${f.lv<12&&!tutOn()?`<button class="go" id="furnUp" data-cost="${furnCost()}">${fmt(furnCost())}<i class="co"></i></button>`:''}</div>${barSellCard()}`}
const barV=o=>o.v*2*1.25;
function barSellCard(){if(tutOn())return'';const bs=ORES.filter(o=>S.bar[o.id]>0);return `<div class="card bsell"><div class="sec"><h3>💰 Barren verkaufen</h3><span class="tag" style="background:#7ad36a;color:#0a1a06">1 Barren = 2,5 Erz</span></div><p class="mut" style="font-size:12px;margin:2px 0 8px">Aus 2 Erz wird 1 Barren – verkauft bringt er aber so viel wie <b>2,5 Erz</b>. Schmelzen vor dem Verkaufen lohnt sich!</p>${bs.length?`<div class="sell">${bs.map(o=>`<button data-sellbar="${o.id}">${barI(o.c)}<span>${fmt(S.bar[o.id])} → ${fmt(Math.floor(S.bar[o.id]*barV(o)))}<i class="co"></i></span></button>`).join('')}</div>`:'<p class="mut" style="font-size:13px">Noch keine Barren.</p>'}</div>`}
function vSchmiede(){const bp=BP(fsel),mi=matInfo(fm,bp),p=rarP(mi.sc),n=mi.n,o=ORE(mi.dom),base=bp.dmg||bp.hp;
 const bars=ORES.filter(x=>S.bar[x.id]>0||fm[x.id]>0),best=p.reduce((a,x,i)=>x>=1e-5?i:a,0),show=p.map((x,i)=>[i,x]).filter(([i,x])=>x>=5e-5);
 return `<div class="card fhero"><div class="fpic ${n?'r'+best:''}">${itemSVG({bp:bp.id,mat:n?mi.dom:'eisen',rar:0})}</div><div><div class="mut" style="font-size:13px">${SLOTN[bp.slot]} · Bauplan</div><h2 style="font-size:23px;line-height:1.1">${n?o.n+'-':''}${bp.n}</h2><div class="mut" style="font-size:13px">${bp.info}</div><div class="chips">${baseChips(bp)}</div></div>
 <button data-ft="plaene" id="bpOpen" class="wide" ${tutOn()?'disabled':''}>📜 Bauplan wechseln · ${S.bps.size}/${BPS.length}</button></div>
 ${!bars.length?`<div class="card empty"><div style="font-size:42px">🔥</div><h3>Keine Barren</h3><p class="mut">Zum Schmieden brauchst du Barren. Schmelz im Ofen Erz ein.</p><button class="go" data-ft="ofen" style="width:100%">Zum Ofen</button></div>`:
 `<div class="card"><div class="sec"><h3>Barren einlegen</h3><span class="mut">${n} Barren · mind. ${bp.min}</span></div>
 <div class="row" style="margin-bottom:8px"><button id="fMax" style="flex:1;min-height:38px;padding:6px" ${tutOn()?'disabled':''}>⬆ Beste Barren</button><button id="fClr" style="flex:1;min-height:38px;padding:6px" ${n&&!tutOn()?'':'disabled'}>✕ Leeren</button></div>
 ${effBar(bp,n)}<div class="mats">${bars.map(x=>`<div class="mrow">${barI(x.c)}<span>${x.n} <small class="mut">(<span data-l="bar-${x.id}">${fmt(S.bar[x.id])}</span>)</small></span><button class="minus" data-o="${x.id}" ${fm[x.id]?'':'disabled'} aria-label="weniger ${x.n}">−</button><b>${fm[x.id]}</b><button class="plus" data-o="${x.id}" aria-label="mehr ${x.n}">+</button></div>`).join('')}</div></div>`}
 <div class="card"><div class="sec"><h3>${ic('star')} Chancen</h3><button id="rarList" class="sm">Alle ${RAR.length} Seltenheiten</button></div>
 ${n?`<div class="chance">${p.map((x,i)=>x>.002?`<i style="width:${x*100}%;background:${RAR[i].c}"></i>`:'').join('')}</div>
 ${nextDelta(bp,mi,fm)}<div class="rlist">${show.map(([i,x])=>`<span style="--rc:${RAR[i].c}"><i></i>${rName(i)}<em>${pct(x)}</em></span>`).join('')}</div>
 <div class="mut" style="font-size:13px;margin-top:6px">${bp.dmg?'Schaden':'Leben'} etwa ${Math.round(base*mi.mm*.85)} bis ${fmt(Math.round(base*mi.mm*RAR[best].m*1.15))}. Bessere Barren = seltener.</div>`
 :'<p class="mut" style="margin:6px 0 0">Leg Barren ein, dann siehst du hier deine Chancen. Es gibt <b>'+RAR.length+' Seltenheiten</b>, von '+rName(0)+' bis '+rName(RTOP)+'!</p>'}
 <p class="mut" style="margin:8px 0 0;font-size:13px">${ic('star')} Glücksgarantie: spätestens in <b class="num" style="color:var(--glow)">${10-S.pity}</b> Schmiedungen kommt mindestens ${rName(2)}.</p></div>
 ${fgemRow()}<button class="go big-btn" id="forgeGo" ${n<bp.min?'disabled':''}>🔥 Schmieden${S.fgem&&S.jw&&S.jw[S.fgem]>0?' mit '+JW[S.fgem].n:''}</button>`}
function fgemRow(){const own=Object.keys(JW).filter(k=>(S.jw||{})[k]>0);if(!own.length)return'';return `<div class="card fgem"><div class="sec"><b>💎 Edelstein einsetzen</b><span class="mut" style="font-size:12px">optional</span></div><div class="fgl"><button data-fgem="" class="${S.fgem?'':'on'}">Ohne</button>${own.map(k=>`<button data-fgem="${k}" class="${S.fgem===k?'on':''}" style="--gc:${JW[k].c}">${jwI(k,24)}<small>×${S.jw[k]}</small></button>`).join('')}</div>${S.fgem&&S.jw[S.fgem]>0?`<div class="mut" style="font-size:12px;margin-top:4px"><b style="color:${JW[S.fgem].c}">${JW[S.fgem].n}:</b> ${JWF[S.fgem].d} · Farbe & Glanz-Effekt</div>`:''}</div>`}
function nextDelta(bp,mi,fm){if(!mi.n||mi.n>=bp.max)return '';const p0=rarP(mi.sc),avg=mi.sc/Math.max(.001,mi.en),sc1=avg*effN(mi.n+1,bp),p1=rarP(sc1);
 let t=3;for(let i=RAR.length-1;i>=2;i--){if(p0.slice(i).reduce((a,b)=>a+b,0)>=.05){t=i;break}}const a=p0.slice(t).reduce((x,y)=>x+y,0),b=p1.slice(t).reduce((x,y)=>x+y,0);
 return `<div class="ndel">+1 Barren: Chance auf ${rName(t)} oder besser <b>${pct(a)}</b> → <b class="${b-a>.01?'g':'y'}">${pct(b)}</b></div>`}
function effBar(bp,n){const ne=nextEff(n,bp),cells=Array.from({length:Math.max(bp.hard+2,n+1)},(_,i)=>{const e=nextEff(i,bp);return `<i class="${i<n?'f':''} ${e===1?'g':e>.1?'y':'r'} ${i===bp.min-1?'mn':''}"></i>`}).join('');
 return `<div class="eff"><div class="effc">${cells}</div><div class="effl"><span>Wirkung vom nächsten Barren:</span><b class="${ne===1?'g':ne>.1?'y':'r'}">${n>=bp.max?'Voll':Math.round(ne*100)+' %'}</b></div>${n>=bp.soft?`<div class="effw ${n>=bp.hard?'r':'y'}">${n>=bp.hard?'⚠ Ab jetzt bringt jeder Barren fast nichts mehr (8 %).':`⚠ Ab ${bp.soft} Barren steigt die Chance nur noch langsam (30 %).`}</div>`:''}</div>`}
const statShort=b=>b.dmg?`⚔ ${b.dmg} · ⚡ ${(1000/b.cd).toFixed(1)}/s`:b.block?`🛡 ${Math.round(b.block*100)} % · ❤️ +${b.hp}`:`❤️ +${b.hp}`;
function vPlaene(){const all=BPS.filter(b=>pcat==='all'||b.slot===pcat).sort((a,b)=>(S.bps.has(b.id)?1:0)-(S.bps.has(a.id)?1:0)||((a.un.c||(a.un.b+1)*1e6)-(b.un.c||(b.un.b+1)*1e6)));
 return `<div class="pcats">${[['all','Alle'],...SLOTS].map(([id,nm])=>{const l=BPS.filter(b=>id==='all'||b.slot===id);return `<button data-pc="${id}" class="${pcat===id?'on':''}">${nm}<small>${l.filter(b=>S.bps.has(b.id)).length}/${l.length}</small></button>`}).join('')}</div>
 <div class="pgrid">${all.map(b=>{const has=S.bps.has(b.id),on=fsel===b.id;return `<button class="pcard ${has?'':'lock'} ${on?'on':''}" data-bp="${b.id}" ${!has&&b.un.c?`data-cost="${b.un.c}"`:''} ${!has&&!b.un.c?'disabled':''}>
  <div class="pp">${itemSVG({bp:b.id,mat:has?'silber':'eisen',rar:0})}</div><b>${b.n}</b><small class="mut">${SLOTN[b.slot]} · ${b.min}–${b.max} Barren</small><div class="pst">${statShort(b)}</div>
  <span class="pbadge ${has?(on?'sel':''):'lk'}">${has?(on?'✓ Gewählt':'Wählen'):b.un.c?fmt(b.un.c)+'<i class="co"></i>':'🔒 Boss: '+WORLDS[b.un.b].boss[0]}</span></button>`}).join('')}</div>`}
function vForge(){if(tutOn()&&ftab==='plaene')ftab='schmiede';
 return `<div class="seg">${[['ofen','Ofen','fire'],['schmiede','Schmieden','anvil'],['plaene','Baupläne','scroll']].map(([id,nm,i])=>`<button data-ft="${id}" class="${ftab===id?'on':''}" ${tutOn()&&id==='plaene'?'disabled':''}>${ICO[i]}<span>${nm}</span>${id==='ofen'&&S.furn.q.length?'<i class="dot hot"></i>':''}</button>`).join('')}</div>
 ${ftab==='schmiede'&&!tutOn()?ordCard():''}${ftab==='ofen'?vOfen():ftab==='plaene'?vPlaene():vSchmiede()}`}
const NPC=[['👨‍🌾','Bauer Hans'],['🛡','Ritterin Mira'],['🧔','Zwerg Bolli'],['🧙‍♀️','Hexe Ronja'],['💂','Wache Kurt'],['👩‍💼','Händlerin Lea'],['🏹','Jägerin Tilda'],['👑','König Bertram']];
function ordRoll(){const d=dStr();if(S.ord&&S.ord.day===d)return S.ord;const bps=[...S.bps].map(BP).filter(Boolean),mats=ORES.slice(0,Math.max(1,Math.min(S.mines.alt.sh.length,14)));const l=[];
 for(let i=0,tr=0;i<3;i++){let bp=pick(bps),mt=mats[Math.min(mats.length-1,Math.floor(Math.random()*mats.length))];while(tr++<20&&l.some(x=>x.bp===bp.id&&x.mat===mt.id)){bp=pick(bps);mt=pick(mats)}const rar=Math.min(3,Math.floor(Math.random()*(1+S.w*.5))),n=pick(NPC),v=Math.round(40*(1+ORES.indexOf(mt)*.9)*(1+rar*.6)*(1+S.w*.5));
  l.push({id:i,npc:n,bp:bp.id,mat:mt.id,rar,c:v*4,g:3+rar*2+Math.floor(Math.random()*3),ch:i===2?(rar>=2?'gold':'eisen'):null,done:false})}S.ord={day:d,l};return S.ord}
const ordMatch=o=>{const eq=Object.values(S.eq);return S.items.filter(i=>i.bp===o.bp&&i.mat===o.mat&&i.rar>=o.rar&&!eq.includes(i.id)).sort((a,b)=>power(a)-power(b))};
function ordCard(){const O=ordRoll(),dn=O.l.filter(o=>o.done).length;return `<div class="card ordc"><div class="sec"><h3>📜 Schmiede-Aufträge</h3><span class="mut">${dn}/3 heute</span></div><div class="ordl">${O.l.map(o=>{const bp=BP(o.bp),mt=ORE(o.mat),m=ordMatch(o);return `<div class="ord${o.done?' done':''}"><div class="ordn"><span>${o.npc[0]}</span><small>${o.npc[1]}</small></div><div class="ordw"><div class="ordi">${itemSVG({bp:o.bp,mat:o.mat,rar:o.rar})}</div><div><b>${bp.n}</b><small>aus ${mt.n}${o.rar?` · mind. <span style="color:${RAR[o.rar].c}">${RAR[o.rar].n}</span>`:''}</small><small class="ordr">🎁 ${fmt(o.c)}<i class="co"></i> · ${o.g} ${ic('gem')}${o.ch?' · '+CT[o.ch].n:''}</small></div></div>${o.done?'<span class="orddn">✓ Geliefert</span>':`<button class="go" data-ord="${o.id}" ${m.length?'':'disabled'}>${m.length?'Liefern':'Fehlt'}</button>`}</div>`}).join('')}</div><p class="mut" style="font-size:12px;margin:6px 0 0">Schmiede das Gewünschte und liefere es ab. Jeden Tag gibt es neue Aufträge.</p></div>`}
function rarModal(){const d=modal(`<h2>Seltenheiten</h2><p class="mut" style="margin-top:-4px">Je besser deine Barren und dein Schmieden, desto höher kannst du kommen.</p><p style="margin:0 0 8px">Dein Rekord: ${S.cnt.bestR0>=0?rName(S.cnt.bestR0):'<span class="mut">noch nichts</span>'}</p><div class="rall">${RAR.map((r,i)=>`<div class="r${i}"><span class="num">${i+1}</span>${rName(i)}<small>${i<=(S.cnt.bestR0??-1)?'✓ ':''}×${r.m<10?r.m.toFixed(1).replace('.',','):Math.round(r.m)}</small></div>`).join('')}</div><button class="big-btn" id="rlC" style="margin-top:12px">Schließen</button>`);d.querySelector('#rlC').onclick=()=>d.remove()}
function bpModal(){bpCat=BP(fsel).slot;
 const d=modal(`<h2>Baupläne</h2><div class="tabs" id="bpTabs"></div><div class="bplist" id="bpList"></div><button id="bpClose" class="big-btn" style="margin-top:12px">Schließen</button>`);
 const draw=()=>{
  d.querySelector('#bpTabs').innerHTML=SLOTS.map(([id,nm])=>{const all=BPS.filter(b=>b.slot===id);return `<button data-c="${id}" class="${bpCat===id?'on':''}">${nm}<small>${all.filter(b=>S.bps.has(b.id)).length}/${all.length}</small></button>`}).join('');
  const list=BPS.filter(b=>b.slot===bpCat).sort((a,b)=>(S.bps.has(b.id)?0:1)-(S.bps.has(a.id)?0:1)||((a.un.c||(a.un.b+1)*1e6)-(b.un.c||(b.un.b+1)*1e6)));
  d.querySelector('#bpList').innerHTML=list.map(b=>{const has=S.bps.has(b.id);
   const right=has?(fsel===b.id?'<span class="tag" style="color:var(--hot)">Gewählt</span>':`<button class="go" data-pick="${b.id}">Wählen</button>`)
    :b.un.c?`<button data-buy="${b.id}" ${S.coins<b.un.c?'disabled':''}>Kaufen<br>${fmt(b.un.c)}<i class="co"></i></button>`:`<span class="tag">🔒 Boss<br>${WORLDS[b.un.b].boss[0]}</span>`;
   return `<div class="bprow ${has?'':'lock'} ${fsel===b.id?'on':''}"><div class="bpic sm">${itemSVG({bp:b.id,mat:'eisen',rar:0})}</div><div><b>${b.n}</b><div class="mut" style="font-size:13px">${b.info}</div><div class="chips">${baseChips(b)}</div></div><div>${right}</div></div>`}).join('')};
 draw();
 d.addEventListener('click',e=>{const t=e.target.closest('button');if(!t||t.disabled)return;e.stopPropagation();const ds=t.dataset;
  if(ds.c){bpCat=ds.c;draw()}
  else if(ds.pick){fsel=ds.pick;if(sum(fm)>BP(fsel).max)fm=emptyM();d.remove();render()}
  else if(ds.buy){const b=BP(ds.buy);if(S.coins>=b.un.c){S.coins-=b.un.c;S.bps.add(b.id);live();draw()}}
  else if(t.id==='bpClose'){d.remove();render()}})}

/* ================= Ansicht: Golem ================= */
let invF='all',invS='rar',invSel=null;
const lvlCost=()=>Math.round(70*Math.pow(1.5,S.lvl-1));
const SLOTI={waffe:'🗡',schild:'🛡',helm:'⛑',ruestung:'🦺',beine:'👖',amulett:'📿'};
const fuS=it=>(it.up?`<b class="fub up${it.up>=6?' hi':''}">+${it.up}</b>`:'')+elB(it);
const enC=it=>it.en&&it.en.length?'ench':'';
function slotBtn(id){const it=item(S.eq[id]);return it?`<button class="eqs full r${it.rar} ${enC(it)}" data-item="${it.id}" aria-label="${esc(SLOTN[id]+': '+it.name)}">${itemSVG(it)}${fuS(it)}<small>${SLOTN[id]}</small></button>`:`<button class="eqs" data-f="${id}" aria-label="${SLOTN[id]} leer"><span class="ph">${SLOTI[id]}</span><small>${SLOTN[id]}</small></button>`}
function vGolem(){const s=stats(),k=SK(S.skin);
 const inv=S.items.filter(i=>invF==='all'||i.slot===invF).sort(invS==='new'?(a,b)=>(b.nw?1:0)-(a.nw?1:0)||S.items.indexOf(b)-S.items.indexOf(a):invS==='pow'?(a,b)=>power(b)-power(a):(a,b)=>b.rar-a.rar||power(b)-power(a));
 const eqIds=Object.values(S.eq);
 const tf=talFree();const seg=`<div class="seg">${[['aus','Ausrüstung','sword'],['kraft','Fähigkeiten','star'],['sam','Sammlung','golem']].map(([id,nm,i])=>`<button data-gt="${id}" class="${gtab===id?'on':''}" ${tutOn()&&id!=='aus'?'disabled':''}>${ICO[i]}<span>${nm}</span>${id==='kraft'&&tf>0?'<i class="dot hot"></i>':''}</button>`).join('')}</div>`;
 if(tutOn())gtab='aus';
 if(gtab==='kraft')return seg+clsCard()+talCard()+runeCard();
 const expBn=expOn()?`<button class="expban" id="expB">🧭 ${expDone()?`<b>${GN()} ist zurück!</b> Beute abholen`:`${GN()} ist auf Expedition · noch ${dur((S.exp.t1-Date.now())/1000)}`}</button>`:'';
 if(gtab==='sam')return seg+`<div class="gquick"><button id="baseB">🏠 <b>Golem-Basis</b><small>${furnN()}/${FURN.length} Möbel</small></button><button id="paB">🏟 <b>Haustier-Arena</b><small>${paLeft()} Kämpfe übrig</small></button></div>`+petCard()+skinCard();
 return seg+expBn+`<div class="gquick" style="display:none"><button id="baseB">🏠 <b>Golem-Basis</b><small>${furnN()}/${FURN.length} Möbel</small></button><button id="paB">🏟 <b>Haustier-Arena</b><small>${paLeft()} Kämpfe übrig</small></button></div><div class="card gcard fr-${S.prof.f}"><div class="eqgrid"><div class="eqcol">${['helm','ruestung','beine'].map(slotBtn).join('')}</div>
 <div class="gmid"><div class="gstage"><div id="g3d" class="g3d${G3fail?' fail':''}" ${G3fail?'':'data-keep'}>${golemSVG()}<span class="g3hint">Ziehen zum Drehen · Tippen</span></div>${S.pet?`<div class="gpet">${petSVG(S.pet)}</div>`:''}</div></div>
 <div class="eqcol">${['waffe','schild','amulett'].map(slotBtn).join('')}</div></div>
 <div class="gname"><h2>${GN()}</h2><button id="rename" aria-label="Namen ändern">✏️</button><button id="profB" aria-label="Profil">🏅</button><span class="ptitle">${titleN()}</span><span class="mut">${GOLS[S.golem||'granit'].ic} ${GOLS[S.golem||'granit'].n} · ${EVOS[evo()]} · Golem-Lv ${S.lvl} · ${k.n}</span></div>
 <div class="chips2">${s.set.n>=2?`<span class="chip ${s.set.b?'on':''}">${gemI(ORE(s.set.mat).c)} ${ORE(s.set.mat).n}-Set ${s.set.n}/6 ${s.set.b?`· +${Math.round(s.set.b*100)} %`:`· ab 3: +10 %`}</span>`:'<span class="chip">Set-Bonus: 3 Teile aus gleichem Erz</span>'}<span class="chip ${evo()?'on':''}">🧬 ${evo()<2?`Evolution bei Lv ${evo()?40:20}`:'Voll entwickelt'}</span></div>
 <div class="kraft"><span>⚡ Kampfkraft</span><b>${fmt(kraft(s))}</b></div>
 <div class="stats st5"><div><span>${ic('heart')}</span><b>${fmt(s.hp)}</b><small>Leben</small></div><div><span>${ic('sword')}</span><b>${fmt(s.dmg)}</b><small>Schaden</small></div><div><span>${ic('bolt')}</span><b>${(1000/s.cd).toFixed(1)}</b><small>Tempo/s</small></div><div><span>${ic('target')}</span><b>${Math.round(s.crit*100)}%</b><small>Krit</small></div><div><span>${ic('shield')}</span><b>${Math.round(s.block*100)}%</b><small>Blocken</small></div></div>
 <div class="row" style="flex-wrap:nowrap;gap:8px;margin-top:10px"><button id="bestEq" style="flex:1" ${S.items.length?'':'disabled'}>⚡ Bestes anlegen</button><button class="go" id="lvlUp" data-cost="${lvlCost()}" style="flex:1.3">Golem-Lv ${S.lvl+1}: ${fmt(lvlCost())}<i class="co"></i></button></div>
 <div class="mut" style="font-size:12px;margin-top:4px;text-align:center">Golem-Level: +15 Leben, +10 % Schaden, +1 Talent${S.lvl<5?' · Ab Lv 5 leuchtet er':S.lvl<10?' · Ab Lv 10 Runen':S.lvl<15?' · Ab Lv 15 Krone':''}</div></div>
 <div class="card"><div class="sec"><h3>Inventar (${S.items.length})</h3>${S.items.some(junk)?`<span class="row" style="gap:6px"><button id="sellJunk" style="min-height:36px;padding:6px 10px">🧹 Verkaufen</button><button id="salvJunk" style="min-height:36px;padding:6px 10px">🔨 Zerlegen</button></span>`:''}</div>
 <div class="pcats" style="margin:8px 0">${[['all','Alle'],...SLOTS].map(([id,n])=>`<button data-f="${id}" class="${invF===id?'on':''}">${n}<small>${S.items.filter(i=>id==='all'||i.slot===id).length}</small></button>`).join('')}</div>
 <div class="invbar"><span class="mut">Sortieren:</span>${[['rar','Seltenheit'],['pow','Stärke'],['new','Neu']].map(([k,n])=>`<button data-invs="${k}" class="${invS===k?'on':''}">${n}</button>`).join('')}<button data-invsel="1" class="${invSel?'on sel':''}">${invSel?'✓ Fertig':'☑ Auswählen'}</button></div>
 ${invSel?`<div class="invsel"><span><b>${invSel.size}</b> gewählt · ${fmt([...invSel].reduce((a,id)=>a+(item(id)?item(id).val:0),0))}<i class="co"></i></span><button class="go" id="invSell" ${invSel.size?'':'disabled'}>Verkaufen</button><button id="invSalv" ${invSel.size?'':'disabled'}>🔨 Zerlegen</button></div>`:''}
 ${inv.length?`<div class="inv${invSel?' selm':''}">${inv.map(i=>`<button class="r${i.rar} ${eqIds.includes(i.id)?'eq':''} ${enC(i)}${invSel&&invSel.has(i.id)?' picked':''}" data-item="${i.id}" aria-label="${esc(i.name)}">${itemSVG(i)}${fuS(i)}${i.nw&&!eqIds.includes(i.id)?'<span class="nwb">NEU</span>':''}</button>`).join('')}</div>`:`<p class="mut">${invF==='all'?'Noch nichts geschmiedet.':'Davon hast du noch nichts. Schmiede es in der Schmiede!'}</p>`}</div>
 `}
function skinCard(){return `<div class="card"><div class="sec"><h3>Golem-Skins</h3><span class="mut" style="font-size:12px">jeder Golem merkt sich seinen Skin</span></div><div class="skins" style="margin-top:8px">${[...SKINS.filter(x=>x.gt===(S.golem||'granit')),...SKINS.filter(x=>!x.gt&&(!x.ev||S.skins.has(x.id)))].map(x=>{const has=skinOk(x);return `<button class="${S.skin===x.id?'on':''}" data-skin="${x.id}" ${!has&&x.un.c?`data-cost="${x.un.c}"`:''} ${!has&&(x.un.b!==undefined||x.un.gl)?'disabled':''}>${snapImg('skin:'+x.id,()=>golemSVG(x.id,{}))}<b>${x.n}</b><small class="mut">${has?(S.skin===x.id?'aktiv':'wählen'):'🔒 '+(x.un.gl?GOLS[x.gt].n+' Lv '+x.un.gl:x.un.c?fmt(x.un.c)+'<i class="co"></i>':'Boss: '+WORLDS[x.un.b].boss[0])}</small>${x.gt?`<span class="skex">${GOLS[x.gt].ic} exklusiv</span>`:''}</button>`}).join('')}</div></div>`}

/* ================= Ansicht: Kampf (Karte) ================= */
const MOVES={mimic:{n:3,c:2,h:2},imp:{n:4,f:2,c:1},crab:{n:3,g:2,h:2},kraken:{n:3,c:3,h:2,g:1},pilz:{n:4,h:2,f:1},geist:{n:3,f:3,c:2},mycel:{n:3,h:2,c:2,g:1},shadow:{n:2,c:3,f:2,h:2},schleim:{n:5,h:1},goblin:{n:4,c:2,f:1},bat:{n:4,c:3},skel:{n:3,g:3,h:1},troll:{n:3,h:3,g:1,c:1},spider:{c:4,n:2,h:2,f:1},colossus:{h:3,g:3,n:2},dragon:{n:2,c:3,h:3,g:1,f:1},arena:{n:3,c:2,g:2,h:1,f:1}};
const SPD={mimic:1.1,imp:.85,crab:1.05,kraken:.9,pilz:1.05,geist:.85,mycel:1,shadow:.8,schleim:1.15,goblin:.95,bat:.8,skel:1,troll:1,spider:.85,colossus:1.1,dragon:.9,arena:.95};
const MV={x:['Spezial','#ff6ad8'],n:['Normal','#ffc24a'],c:['Kombo','#ffa04a'],h:['Schwer','#ff4b3b'],g:['Deckung','#55a8ff'],f:['Finte','#c77dff']};
function foe(wi=S.w,st=S.st){const w=WORLDS[wi],idx=wi*10+st-1,boss=st===10,f=boss?w.boss:w.foes[(st-1)%3];
 return{n:f[0],type:f[1],c:f[2],boss,idx,hp:idx?Math.round(eHP(idx)*(boss?2.4:1)):55,dmg:idx?Math.round(eDMG(idx)*(boss?1.3:1)):9,sc:boss?1.05:.8}}
function moveSet(type,idx){const m={...MOVES[type]};if(idx>=5)m.m=1;if(idx>=12)m.d=1;if(idx<3)delete m.h;if(idx<4)delete m.c;if(idx<7)delete m.f;if(idx<9)delete m.g;if(!m.n)m.n=2;return m}
const rank=t=>t<100?['Bronze','#cd8a4a']:t<300?['Silber','#cfd8e6']:t<700?['Gold','#f2c230']:['Diamant','#6fe3ff'];
const eHP=i=>205*Math.pow(1.17,Math.min(i,30))*Math.pow(1.09,Math.max(0,i-30)),eDMG=i=>15*Math.pow(1.13,Math.min(i,30))*Math.pow(1.06,Math.max(0,i-30));
const prevStage=()=>S.st>1?[S.w,S.st-1]:S.w>0?[S.w-1,9]:null;
/* ================= Dungeons (pro Welt 5 Stufen) ================= */
const TIERN=['Leicht','Mittel','Schwer','Elite','Albtraum'],TIERC=['#7ad36a','#4ab8ff','#ff8a3a','#c77dff','#ff3a5a'],TIERI=[0,4,8,13,18];
const tierN=t=>TIERN[t],tierC=t=>TIERC[t],DGN=WORLDS.length,DGF=6;
const dk=(d,t)=>d+'-'+t,dgClr=(d,t)=>(S.dgy.clr[dk(d,t)]||0)>0,dgStars=(d,t)=>S.dgy.st[dk(d,t)]||0;
const dgOpenD=d=>d===0||dgClr(d-1,2),dgOpenT=(d,t)=>dgOpenD(d)&&(t===0||dgClr(d,t-1));
const dgTotStars=()=>Object.values(S.dgy.st).reduce((a,b)=>a+b,0);
const dgOre=(d,t,k)=>Math.max(0,Math.min(13,Math.round(d*1.35+t*.45)+(k==='boss'?1:0)));
const towerOpen=()=>!tutOn()&&(dgClr(0,0)||S.cleared);
const dgOpen=()=>!tutOn();
const starStr=n=>'★'.repeat(n)+'☆'.repeat(3-n);
function dgScroll(){requestAnimationFrame(()=>{const c=$('.dgc.on'),w=$('#dgcards');if(c&&w)w.scrollTo({left:c.offsetLeft-w.clientWidth/2+c.clientWidth/2,behavior:'smooth'})})}
function vFight(){
 if(tutOn()){const f=foe(0,1);return `<div class="card dghero"><div class="mut">Eingang der Gruft</div><h2 style="font-size:26px">Probekampf</h2>
 <div class="next">${monSVG(f)}<div><h3 style="font-size:22px">${f.n}</h3><div class="mut">❤️ ${fmt(f.hp)} Leben · ⚔ ${f.dmg} pro Schlag</div>
 <button class="go big-btn" id="startFight" style="margin-top:10px">⚔ Kämpfen</button></div></div></div>`}
 const Y=S.dgy,d=Math.min(Y.d,DGN-1),W=WORLDS[d],t=dgOpenT(d,Y.t[d]||0)?(Y.t[d]||0):0,A=S.dg.act;
 return `${A?`<div class="card dgrun"><b>Du bist noch unterwegs:</b> ${WORLDS[A.d].n} · ${tierN(A.t)} · Raum ${A.ar||A.f}/${A.arena?AR_ROOMS:DGF}<button id="dgGo" class="go" style="width:100%;margin-top:8px">Weiter ▶</button></div>`:''}
 ${wkCard()}<div class="dgcards" id="dgcards">${WORLDS.map((w,i)=>{const op=dgOpenD(i),st=[0,1,2,3,4].reduce((a,k)=>a+dgStars(i,k),0),cl=[0,1,2,3,4].filter(k=>dgClr(i,k)).length;
  return `<button class="dgc${i===d?' on':''}${op?'':' lk'}" data-dgd="${i}" style="--a:${w.acc};--b0:${w.bg[0]};--b1:${w.bg[1]}" ${op?'':'disabled'}>
  <span class="dgn">${i+1}</span><span class="dgmon">${monSVG({type:w.boss[1],c:w.boss[2]})}</span>
  <b>${w.n}</b><small>${op?`Boss: ${w.boss[0]}`:`🔒 ${WORLDS[i-1].n} auf Schwer`}</small>
  ${op?`<span class="dgst"><i style="width:${st/15*100}%"></i></span><small class="dgsn">★ ${st}/15 · ${cl}/5 Stufen</small>`:''}${cl===5&&st===15?'<span class="dgcrown">👑</span>':''}${op&&i===dotd()?'<span class="dgday">🔥 Heute ×1,5</span>':''}</button>`}).join('')}</div>
 <div class="htiles">${(()=>{const kn=BEAST.filter(b=>(S.kills||{})[b.n]).length,c=S.starC||0,need=(c+1)*10,have=dgTotStars(),ok=have>=need;
  return `${expTile()}<button id="trainB" class="htile"><span class="hti">🎯</span><b>Übungsraum</b><small>ohne Risiko üben</small></button>
  <button id="beastB" class="htile"><span class="hti">📜</span><b>Bestiarium</b><small>${kn}/${BEAST.length} entdeckt</small><span class="hbar"><i style="width:${kn/BEAST.length*100}%"></i></span></button>
  ${prOk()||S.pr?`<button id="rbB" class="htile"><span class="hti">♻</span><b>Wiedergeburt</b><small>${S.pr?'Stufe '+S.pr:'bereit!'}</small></button>`:''}
  <button id="rushB" class="htile${rushList().length>=2&&!(S.br&&S.br.day===dStr())?' hot':''}"><span class="hti">👑</span><b>Boss-Rush</b><small>${rushList().length<2?'ab 2 Trophäen':S.br&&S.br.day===dStr()?'heute gespielt':'bereit!'}</small></button>
  <button id="troB" class="htile"><span class="hti">🏆</span><b>Trophäen</b><small>${Object.keys(S.troph||{}).length}/${DGN} Bosse</small><span class="hbar"><i style="width:${Object.keys(S.troph||{}).length/DGN*100}%"></i></span></button>
  <button id="starB" class="htile${ok?' ok':''}"><span class="hti">⭐</span><b>Sternen-Truhe</b><small>${Math.min(have,need)}/${need} Sterne</small><span class="hbar"><i style="width:${Math.min(100,(have-c*10)/10*100)}%"></i></span></button>`})()}</div>
 <div class="card dghero" style="background:linear-gradient(160deg,${W.bg[1]},${W.bg[0]})"><div class="mut">Dungeon ${d+1}</div><h2 style="font-size:26px">${W.n}</h2>
 <div class="mut" style="margin:-2px 0 8px">10 Räume voller Monster: ziehen zum Laufen, loslassen zum Werfen. Nach jedem Raum eine neue Fähigkeit. In Raum 5 ein Zwischenboss, am Ende ${W.boss[0]}.</div>
 <div class="tiers">${TIERN.map((n,k)=>{const op=dgOpenT(d,k);return `<button class="tier${k===t?' on':''}${op?'':' lk'}" data-tier="${k}" style="--tc:${TIERC[k]}" ${op?'':'disabled'}><b>${op?'':'🔒 '}${n}</b><small>${op?starStr(dgStars(d,k)):k===3?'nach Schwer':'nach '+TIERN[k-1]}</small></button>`}).join('')}</div>
 <div class="tinfo" style="--tc:${tierC(t)}">${reqTag(d,t)}<b>${tierN(t)}</b>${dgClr(d,t)?'':' · <span style="color:#ffd23a">Erstabschluss-Bonus!</span>'}<div class="mut">Beute am Ende: Ausrüstung bis ${ORES[dgOre(d,t,'boss')].n}, Münzen, Kristalle, Runen.</div>
 <div class="mut">★ = gewonnen · ★★ = mit über 30 % Leben · ★★★ = mit über 60 % Leben</div>${t>=2?`<div class="mut" style="margin-top:4px">${t>=3?'☠ Jeder Lauf hat einen <b>Fluch</b>: härter, aber mehr Beute.':'☠ Manchmal mit <b>Fluch</b>: härter, aber mehr Beute.'}</div>`:''}</div>
 <button id="dgGo" class="go big-btn" style="width:100%;margin-top:10px" ${A?'disabled':''}>${A?'Erst den laufenden Dungeon beenden':'⚔ Dungeon betreten'}</button>${!A&&dgClr(d,t)?`<button id="dgAutoT" class="mini dgauto${S.dgAuto?' on':''}" style="width:100%;margin-top:8px">${S.dgAuto?'🤖 Auto-Kampf: AN – dein Golem kämpft allein':'🤖 Auto-Kampf: aus (schon geschafft)'}</button>`:''}${!A&&dgStars(d,t)>=3?(()=>{const ok=kraft()>=dgReq(d,t)*1.3;return `<button id="dgSweep" style="width:100%;margin-top:8px" ${ok?'':'disabled'}>⏩ Schnell-Lauf <small>${ok?'(halbe Beute, sofort)':'(ab ⚡ '+fmt(Math.ceil(dgReq(d,t)*1.3))+')'}</small></button>`})():''}</div>
 <div class="card endl" style="background:linear-gradient(160deg,#2a1d3a,#15101e)"><div class="row" style="justify-content:space-between"><div><h3>🕳 Der Abgrund</h3><div class="mut">Raum für Raum tiefer, bis du fällst. Wie weit kommst du?</div></div>
 <div style="text-align:right"><b class="num" style="font-size:22px;color:var(--glow)">Tiefe ${S.tw.floor}</b><div class="mut">Rekord: ${S.tw.best}</div></div></div>
 <div class="twm">${[10,20,30,40,50].map(m=>`<span class="${S.tw.best>=m?'ok':''}${m===Math.ceil((S.tw.best+1)/10)*10?' nx':''}">👑${m}</span>`).join('')}</div>
 ${S.tw.hp!==null?`<div class="mut" style="margin-top:6px">Laufender Abstieg · ${ic('heart')} ${Math.round(S.tw.hp)} Leben übrig</div>`:''}
 ${towerOpen()?`<button id="twAuto" class="twauto2 ${S.twAuto?'on':''}">⚡ Auto-Kampf: <b>${S.twAuto?'AN':'AUS'}</b> <small>${S.twAuto?'dein Golem haut einfach drauf':'du kämpfst selbst'}</small></button>`:''}
 <button id="tower" class="${towerOpen()?'go':''}" style="width:100%;margin-top:10px" ${towerOpen()?'':'disabled'}>${towerOpen()?(S.tw.hp!==null?'Weiter hinab':'Abstieg starten'):'Schaffe zuerst Dungeon 1 auf Leicht'}</button>
 <p class="mut" style="font-size:12px;margin:6px 0 0">Boss + Meilenstein-Kiste alle 10 Tiefen · +20 % Leben pro Sieg · Diese Woche: Tiefe ${(S.tw.wk&&S.tw.wk.id===wkId())?S.tw.wk.best:0} (Belohnung am Montag)</p></div>`}

function wkCh(){const w=wkId();let h=w*2654435761>>>0;const rnd=()=>{h=(h*1103515245+12345)>>>0;return h/4294967296};let d=0;for(let i=0;i<DGN;i++)if(dgOpenD(i))d=i;
 const t=dgClr(d,1)?2:1,own=Object.keys(S.gol||{granit:1}),rules=['nopot','mut'];if(own.length>1)rules.push('golem');const r=rules[Math.floor(rnd()*rules.length)];
 return{w,d,t,r,g:own[Math.floor(rnd()*own.length)],mut:Object.keys(MUTS)[Math.floor(rnd()*6)]}}
const wkRuleTxt=c=>c.r==='nopot'?'🚫🧪 Ohne Tränke':c.r==='golem'?`${GOLS[c.g].ic} Nur mit ${GOLS[c.g].n}`:`${MUTS[c.mut].ic} Fluch „${MUTS[c.mut].n}“`;
function wkCard(){if(tutOn()||!dgClr(0,0))return '';const c=wkCh(),done=S.wkc===c.w,W=WORLDS[c.d];
 const left=((c.w+1)*7-3)*864e5-Date.now(),dd=Math.floor(left/864e5),hh=Math.floor(left%864e5/36e5);
 return `<div class="card wkc" style="--b0:${W.bg[0]};--b1:${W.bg[1]};--a:${W.acc}"><span class="wkmon">${monSVG({type:W.boss[1],c:W.boss[2]})}</span><div class="row" style="justify-content:space-between;align-items:flex-start"><div><h3 style="margin:0">🏆 Wochen-Herausforderung</h3><small class="mut">⏳ noch ${dd?dd+' Tag'+(dd>1?'e ':' '):''}${hh} Std.</small></div>${done?'<span class="pill" style="background:#2a4a1a">✓ Geschafft</span>':`<span class="pill">🎁 Kristall-Truhe + 40 ${ic('gem')}</span>`}</div>
 <div class="wkr"><b>${W.n} · <span style="color:${tierC(c.t)}">${tierN(c.t)}</span></b><span>Regel: ${wkRuleTxt(c)}</span></div>
 <button id="wkGo" class="${done?'':'go'}" style="width:100%;margin-top:8px" ${S.dg.act?'disabled':''}>${done?'Nochmal spielen (ohne Bonus)':'⚔ Herausforderung starten'}</button></div>`}
function wkStart(){if(S.dg.act)return;const c=wkCh();if(c.r==='golem'&&S.golem!==c.g)return toast(`Wechsle zuerst zu ${GOLS[c.g].n} (Golem-Tab).`);
 S.dg.act={d:c.d,t:c.t,f:1,hp:null,trap:3,rune:6,bonus:0,elite:[4,7],mut:c.r==='mut'?c.mut:null,dotd:false,wk:c.w,nopot:c.r==='nopot'};sfx.boss();cnt('dgrun');dgModal(`🏆 Wochen-Herausforderung! Regel: ${wkRuleTxt(c)}`)}
function dgStart(){const D=S.dg;if(D.act&&D.act.d===undefined)D.act=null;if(D.act){if(!D.act.arena){D.act.arena=1;D.act.ar=Math.max(1,Math.round((D.act.f||1)*1.6));D.act.sk={}}return arenaRun(D.act)}
 const d=Math.min(S.dgy.d,DGN-1),t=S.dgy.t[d]||0;if(!dgOpenT(d,t))return toast('Diese Stufe ist noch gesperrt.');
 const mg=2+Math.floor(Math.random()*3),trap=Math.random()<.5?mg:0,rune=trap?0:mg;
 const fr=[2,3,4,5].filter(x=>x!==mg),shop=fr.includes(4)?4:pick(fr),sec=Math.random()<.25?pick(fr.filter(x=>x!==shop)):0,arm=d||t?[1,2,3,4,5].filter(x=>Math.random()<(t>=3?.5:t>=1?.3:.15)||(x===3&&t>=2)):[];if(t>=3)arm.push(DGF);
 cnt('dgrun');D.act={auto:!!(S.dgAuto&&dgClr(d,t)),d,t,f:1,ar:1,sk:{},hp:null,trap,rune,shop,sec,arm,buf:0,bonus:0,elite:[3,t>=3?5:0],mut:t>=3||t===2&&Math.random()<.4?pick(Object.keys(MUTS)):null,dotd:d===dotd(),arena:1};sfx.boss();trk('dgrun',1);arIntro(D.act)}
function arIntro(A){const mu=A.mut?MUTS[A.mut]:null;if(A.auto||S.cnt.dgarena)return arenaRun(A);const d=modal(`<h2>⚔ ${WORLDS[A.d].n}</h2><p style="text-align:center;color:${tierC(A.t)}"><b>${tierN(A.t)}</b> · ${AR_ROOMS} Räume · Boss in Raum ${AR_ROOMS}</p><div class="arintro"><div>👆 <b>Ziehen</b> = laufen & ausweichen</div><div>✋ <b>Loslassen</b> = automatisch werfen</div><div>🟥 Rote Flächen = gleich kommt ein Angriff!</div><div>✨ Nach jedem Raum eine neue Fähigkeit</div><div>💥 Volle Ladung = Erdbeben (Knopf rechts)</div></div>${mu?`<p style="text-align:center;color:${mu.c}">${mu.ic} Fluch: <b>${mu.n}</b> – ${mu.d}</p>`:''}<button class="go big-btn" id="arGo" style="width:100%">Los geht’s!</button>`,'skm');d.querySelector('#arGo').onclick=()=>{d.remove();arenaRun(A)}}

/* ================= Dungeon-Arena ================= */
let ARm=null,ARc=null;const AR_ROOMS=10;
const arLoad=()=>ARm||(ARm=import('./arena.js').catch(e=>{ARm=null;throw e}));
function arFoe(A,room,kind,i){const d=A.d,t=A.t,W=WORLDS[d],boss=kind==='boss',mini=kind==='mini',elite=kind==='elite';
 const ff=boss?W.boss:W.foes[mini?(d+1)%W.foes.length:(room*2+i)%W.foes.length];
 const idx=Math.max(1,d*7+TIERI[t]+(boss?6:mini?4:Math.round(room*.35)));
 const hm=d||t?(d===1&&!t?.86:1):.72,dm=d||t?(d===1&&!t?.88:1):.75;
 const kf=boss?[2.75,1]:mini?[1.6,.9]:elite?[.68,.88]:[.33,.74];
 let hp=eHP(idx)*hm*kf[0],dmg=eDMG(idx)*dm*kf[1];
 const mu=A.mut;if(mu==='feuer')dmg*=1.25;if(mu==='glas')dmg*=1.5;if(mu==='stein')hp*=1.4;if(mu==='blut')hp*=1.15;
 if(!d&&!t&&!dgClr(0,0)){hp*=.8;dmg*=.75}
 const e={n:(boss?'👑 ':mini?'💀 ':elite?'Elite-':'')+ff[0],bn:ff[0],type:ff[1],c:ff[2],hp:Math.max(5,Math.round(hp)),dmg:Math.max(1,Math.round(dmg)),boss,mini,elite,spd:mu==='eile'?1.2:1};
 return e}
function arPlan(A,r){const W=WORLDS[A.d];if(r===AR_ROOMS)return [arFoe(A,r,'boss',0)];if(r===5)return [arFoe(A,r,'mini',0),...(A.t>=2?[arFoe(A,r,'kampf',1)]:[])];
 const n=Math.min(7,2+Math.floor(r/2.5)+(A.t>=2?1:0)),L=[];for(let i=0;i<n;i++){const k=(r===4||r===8)&&i===0||A.t>=3&&r>=6&&i===1?'elite':'kampf';const f=arFoe(A,r,k,i);f.wave=r>=6&&i>=Math.ceil(n/2)?1:0;L.push(f)}
 if(!tutOn()&&dgClr(0,0)&&Math.random()<.08){const g=arFoe(A,r,'kampf',0);g.gold=true;g.n='✨ Goldener '+g.bn;g.c='#ffd23a';g.hp=Math.round(g.hp*1.2);g.dmg=Math.round(g.dmg*.4);L.push(g)}
 return L}
function arBase(){const s=stats();return {dmg:Math.max(1,s.dmg*.95),cd:Math.max(300,s.cd*.78),crit:s.crit||0,critM:s.critM||1.8,leech:s.leech||0,thorns:s.thorns||0,rgn:s.rgn||0,hp:s.hp}}
function arSfx(k){try{({throw:()=>sfx.tap&&sfx.tap(),hurt:()=>sfx.hurt?sfx.hurt():sfx.bounce&&sfx.bounce(),rage:()=>sfx.boss&&sfx.boss(),special:()=>{sfx.boss&&sfx.boss();buzz([30,20,60])},rune:()=>{sfx.lucky&&sfx.lucky();buzz(30)},chest:()=>{sfx.chest&&sfx.chest();buzz(25)},spike:()=>sfx.swing&&sfx.swing(),coin:()=>sfx.coin&&sfx.coin()})[k]?.()}catch(e){}}
function arenaRun(A){if(ARc&&ARc.alive){try{ARc.destroy()}catch(e){}}ARc=null;$$('.modal').forEach(m=>m.remove());document.getElementById('arena')?.remove();
 A.ar=A.ar||1;A.sk=A.sk||{};if(!A.seed)A.seed=1+Math.floor(Math.random()*1e6);if(!A.tr)A.tr=Math.random()<.5?3:7;const box=document.createElement('div');box.id='arena';document.body.appendChild(box);document.body.classList.add('inarena');
 const no3d=A.no3d||G3fail||gfxLow()||(window.__TEST&&!window.__TEST.f3);
 arLoad().then(Mo=>{if(!box.isConnected)return;const mx=arBase().hp;
  ARc=Mo.startArena(box,{world:A.d,golem:no3d?null:g3cfg(),pet:S.pet,petEvo:S.pet?petEvo(petLv(S.pet)):0,use3d:!no3d,base:arBase(),hp:A.hp==null?mx:Math.min(mx,A.hp),max:mx,room:A.ar,rooms:AR_ROOMS,skills:A.sk,seed:A.seed,noHint:(S.cnt.dgarena||0)>2||A.auto,roomKind:r=>r>=AR_ROOMS?'boss':r===5?'mini':r===A.tr?'treasure':'fight',onRune:k=>{cnt('rune')},auto:!!A.auto,speed:window.__TEST&&window.__TEST.arsp||1,
   roomPlan:r=>arPlan(A,r),minion:r=>arFoe(A,r,'kampf',Math.floor(Math.random()*3)),potions:()=>S.potions||0,usePotion:()=>{S.potions--;cnt('potion')},fmt,sfx:arSfx,
   monSVG:e=>monSVG({type:e.type,c:e.c}),golemSVG:()=>golemSVG(),
   onKill:e=>{killReg(e);cnt('kill');if(e.gold){const gc=Math.max(Math.round(dgPrice(A)*8),Math.round(cpm()*3));S.coins+=gc;cnt('goldfoe');toast(`✨ Schatz-Gegner! +${fmt(gc)} Münzen`)}},
   onCoin:()=>{const c=Math.max(1,Math.round(cpm()*.15));S.coins+=c;A.cg=(A.cg||0)+c},onDodge:()=>{cnt('dodge');trk('dodge')},onSpecial:()=>{cnt('special');trk('special')},
   onRoomClear:(r,last)=>{cnt('win');trk('win');A.ar=r+1;saveGame(true)},
   onDoor:(r,hp,cb)=>{A.hp=hp.hp;arSkill(A,Mo,hp,r,cb)},
   onDeath:(rev,give)=>{if(A.rev||A.auto)return give();A.rev=1;const d=modal(`<div class="revw"><div class="revg">${golemSVG()}</div><h2>💥 Besiegt!</h2><p>Raum ${A.ar} von ${AR_ROOMS}. Noch ist nicht alles verloren!</p><button class="go big-btn" id="rvAd" style="width:100%">${S.noAds?'❤️ Wiederbeleben':'▶ Werbung ansehen & wiederbeleben'}</button><button class="big-btn" id="rvNo" style="width:100%;margin-top:8px">Aufgeben</button><p class="mut" style="text-align:center;font-size:12px;margin:6px 0 0">Geht einmal pro Lauf.</p>`,'skm');
    d.querySelector('#rvNo').onclick=()=>{d.remove();give()};d.querySelector('#rvAd').onclick=()=>{d.remove();adWatch(()=>{cnt('revive');sfx.lvl();rev()})}},
   onPause:(res,quit)=>{const d=modal(`<h2>⏸ Pause</h2><p style="text-align:center">${WORLDS[A.d].n} · ${tierN(A.t)} · Raum ${A.ar}/${AR_ROOMS}</p><button class="go big-btn" id="psGo" style="width:100%">▶ Weiter</button><button class="big-btn" id="psQ" style="width:100%;margin-top:8px">🏳 Lauf aufgeben</button>`,'skm');
    d.querySelector('#psGo').onclick=()=>{d.remove();res()};d.querySelector('#psQ').onclick=()=>{d.remove();quit()}},
   onLost:()=>{A.no3d=1;setTimeout(()=>arenaRun(A),300)},
   onEnd:r=>arEnd(A,r)})}).catch(e=>{console.warn('Arena',e);box.remove();document.body.classList.remove('inarena');A.arena=0;A.f=Math.max(1,Math.min(DGF,Math.ceil((A.ar||1)*.6)));dgModal()})}
function arSkill(A,Mo,hp,room,cb){const off=Mo.skillOffer(A.sk,hp.hp<hp.max*.75),bonusHeal=room===5?hp.max*.3:0;
 const take=k=>{A.sk[k]=(A.sk[k]||0)+1;cnt('boon');let heal=bonusHeal;if(k==='heal')heal+=hp.max*.45;if(k==='hp')heal+=hp.max*.25;ARc&&ARc.setSkills(A.sk);cb(heal)};
 if(A.auto){return setTimeout(()=>take(off[0]),200)}
 const SK=Mo.SK;const d=modal(`<h2>✨ Wähle eine Fähigkeit</h2><p class="mut" style="text-align:center;font-size:13px;margin-top:-4px">Raum ${room} geschafft!${bonusHeal?' Zwischenboss besiegt: +30 % Leben.':''} Gilt bis zum Ende des Laufs.</p><div class="sks">${off.map(k=>{const [i,n,t,r]=SK[k],have=A.sk[k]||0;return `<button class="skc r${r}" data-sk="${k}"><span class="si">${i}</span><b>${n}${have?` <em>×${have+1}</em>`:''}</b><small>${t}</small><i style="color:${Mo.SKC[r]}">${Mo.SKR[r]}</i></button>`}).join('')}</div>`,'skm');
 sfx.reveal&&sfx.reveal(2);d.querySelectorAll('[data-sk]').forEach(b=>b.onclick=()=>{d.remove();sfx.lvl();take(b.dataset.sk)})}
function arEnd(A,r){try{ARc&&ARc.destroy()}catch(e){}ARc=null;document.getElementById('arena')?.remove();document.body.classList.remove('inarena');
 A.bn={gier:A.sk&&A.sk.gier||0};
 if(r.win){A.hp=r.hp;S.dg.lastF=AR_ROOMS;cnt('dgarena');return A.auto?dgFinish(A,1):lockPick(A)}
 S.dg.act=null;trk('dgfail',1);const done=Math.max(0,r.room-1),tp=Math.max(Math.round(done*25*(1+A.d*.9)*(1+A.t*.5)),Math.round(cpm()*done*.25));S.coins+=tp;saveGame(true);
 note(r.quit?'Lauf aufgegeben 🏳':'Im Dungeon gefallen 💥',`<p>${WORLDS[A.d].n} (${tierN(A.t)}): ${done} von ${AR_ROOMS} Räumen geschafft.</p>${tp?`<p>Trostpreis: +${fmt(tp)}<i class="co"></i></p>`:''}${r.quit?'':helpHTML()}`,'Später',()=>render())}
function dgItem(d,t,kind){const own=[...S.bps];if(!own.length)return null;const bp=BP(pick(own)),oi=Math.max(0,dgOre(d,t,kind)-(Math.random()<.4?1:0)),span=bp.max-bp.min;
 return makeItem(bp.id,{[ORES[oi].id]:bp.min+Math.round(span*Math.min(1,.2+t*.1+d*.04)*R(.5,1))},kind==='boss'?R(.6,.95):R(.35,.8))}
const MUTS={feuer:{n:'Feuerboden',ic:'🔥',c:'#ff6a1a',d:'Gegner +25 % Schaden · +1 Beute-Teil'},glas:{n:'Glaskanone',ic:'💥',c:'#ff4bd8',d:'Alle machen +50 % Schaden · +60 % Münzen'},
 stein:{n:'Steinhaut',ic:'🪨',c:'#b09a7a',d:'Gegner +40 % Leben · +1 Beute-Teil'},gold:{n:'Goldfieber',ic:'💰',c:'#ffd23a',d:'Doppelte Münzen'},
 blut:{n:'Blutdurst',ic:'🩸',c:'#e0304a',d:'Du heilst 6 % deines Schadens · Gegner +15 % Leben'},eile:{n:'Hektik',ic:'⚡',c:'#4ab8ff',d:'Gegner greifen schneller an · +1 Rune, +50 % Kristalle'}};
const BEAST=(()=>{const L=[],seen=new Set();WORLDS.forEach((w,wi)=>{[...w.foes.map(f=>[f,0]),[w.boss,1]].forEach(([f,b])=>{if(!seen.has(f[0])){seen.add(f[0]);L.push({n:f[0],type:f[1],c:f[2],w:wi,b})}})});return L})();
const BMS=[[1,5],[10,15],[50,40]];
function killReg(e){if(!e||!e.bn)return;S.kills=S.kills||{};const k=e.bn,n=(S.kills[k]||0)+1;S.kills[k]=n;const m=BMS.find(x=>x[0]===n);if(m){S.gems+=m[1];setTimeout(()=>toast(`📜 Bestiarium: ${n===1?k+' entdeckt!':n+'× '+k} +${m[1]} ${ic('gem')}`),700)}}
const MVN={n:'Schläge',c:'Kombos',h:'Schwere Hiebe',g:'Deckung',f:'Finten',m:'Mix-Kombos',d:'Doppelschläge',r:'Raserei'};
function beastInfo(nm){const b=BEAST.find(x=>x.n===nm);if(!b)return;const n=(S.kills||{})[b.n]||0,mv=MOVES[b.type]||{},tot=Object.values(mv).reduce((a,x)=>a+x,0)||1;
 const tips=[];if((mv.h||0)/tot>.25)tips.push('Viele schwere Hiebe: achte auf ⬅ und ⬆ und weiche richtig aus.');if(mv.g)tips.push('Geht oft in Deckung: mit einem <b>schweren Angriff</b> brichst du sie.');if(mv.f)tips.push('Täuscht gern an: nicht zu früh blocken!');if((mv.c||0)/tot>.25)tips.push('Kombo-Spezialist: im Takt blocken.');if(!tips.length)tips.push('Blocke die Schläge perfekt und konter dann.');
 const bx=b.b&&BOSSX[b.type]?`<p>Spezialangriff: <b>${XN[BOSSX[b.type]]||BOSSX[b.type]}</b></p>`:'';
 note(n?b.n:'???',`<div class="golnew">${monSVG(b)}</div><p class="mut" style="text-align:center">${WORLDS[b.w].n}${b.b?' · Boss':''} · ${n}× besiegt</p>${n>=10?`<div class="bknow"><b>Angriffe</b><div class="mvb">${Object.entries(mv).sort((a,c)=>c[1]-a[1]).map(([k,v])=>`<span style="--p:${Math.round(v/tot*100)}%">${MVN[k]||XN[k]||k} <i>${Math.round(v/tot*100)} %</i></span>`).join('')}</div>${bx}<b>Tipp</b><p>${tips.join('<br>')}</p></div>`:`<p class="mut" style="text-align:center">🔒 Besiege dieses Monster ${10-n} weitere Male, dann kennst du seine Angriffe.</p>`}`,'Zurück',()=>beastModal())}
function beastModal(){const K=S.kills||{},got=BEAST.filter(b=>K[b.n]).length,cell=b=>{const n=K[b.n]||0;return `<div class="bcell${n?'':' unk'}${b.b?' bb':''}${n>=10?' kn':''}" data-beast="${esc(b.n)}" role="button"><div class="bmon">${monSVG(b)}</div><b>${n?b.n:'???'}</b><small>${n?`${n}× besiegt`:'unbekannt'}</small><span class="bst">${BMS.map(([t])=>n>=t?'★':'☆').join('')}</span>${n>=10?'<i class="bkn">📖</i>':''}</div>`};
 const d=modal(`<h2>📜 Bestiarium</h2><div class="btop"><span>${got}/${BEAST.length} entdeckt</span><span class="hbar"><i style="width:${got/BEAST.length*100}%"></i></span></div><p class="mut" style="margin:4px 0 6px;font-size:12.5px">Belohnung beim 1., 10. und 50. Sieg. Ab 10 Siegen (📖) kennst du die Angriffe. Antippen für Details.</p>
 <div class="bscroll">${WORLDS.map((w,wi)=>{const L=BEAST.filter(b=>b.w===wi);if(!L.length)return '';const g=L.filter(b=>K[b.n]).length;return `<div class="bsec" style="--a:${w.acc}"><div class="bsh"><b>${wi+1}. ${w.n}</b><span>${g}/${L.length}</span></div><div class="bgrid">${L.map(cell).join('')}</div></div>`}).join('')}</div>
 <button class="big-btn" id="bX" style="margin-top:10px;width:100%">Schließen</button>`);d.querySelector('#bX').onclick=()=>d.remove();d.querySelectorAll('[data-beast]').forEach(c=>c.onclick=()=>{d.remove();beastInfo(c.dataset.beast)})}
const dotd=()=>{let n=0;for(let i=0;i<DGN;i++)if(dgOpenD(i))n=i+1;let h=0;for(const ch of dStr())h=(h*31+ch.charCodeAt(0))>>>0;return n?h%n:0};
const curMut=()=>F&&F.en&&F.en.dung&&S.dg.act?S.dg.act.mut:null;
const kraft=(s=stats())=>Math.round(Math.sqrt(s.dmg*1000/s.cd*(1+(s.crit||0)*((s.critM||1.8)-1))*s.hp/(1-Math.min(.9,s.block||0)*.6))*10);
function dgReq(d,t){const i=Math.max(1,d*7+TIERI[t]+6),e2=d===1&&!t,mh=d||t?(e2?1.85*.86:2.1):1.6*.72,md=d||t?(e2?1.2*.88:1.2):.9;return Math.round(Math.sqrt(eHP(i)*mh*eDMG(i)*md)*10*.62*(d||t?1:.75))}
function reqTag(d,t){const k=kraft(),r=dgReq(d,t),q=k/r,c=q>=1?'#7ad36a':q>=.7?'#ffd23a':q>=.5?'#ff9a3a':'#ff5a4a';return `<div class="reqt"><span>Empfohlen <b>⚡ ${fmt(r)}</b></span><span>Du <b style="color:${c}">⚡ ${fmt(k)}</b></span><span style="color:${c}">${q>=1.4?'Leicht für dich':q>=1?'Gut machbar':q>=.7?'Knapp':q>=.5?'Schwer':'Zu stark'}</span></div>`}
const PATHP=[[150,520],[66,436],[214,352],[86,268],[206,182],[150,64]];
function dgModal(msg){const D=S.dg,A=D.act;if(!A)return;$$('.modal.dgfull').forEach(m=>m.remove());const mx=stats().hp,hp=A.hp===null?mx:A.hp,W=WORLDS[A.d];
 const kind=A.f>=DGF?'boss':A.elite.includes(A.f)?'elite':'kampf',e=dungeonFoe(kind),pf=Math.max(1,A.pf||A.f),M=A.mut?MUTS[A.mut]:null;
 const node=(i)=>{const n=i+1,[x,y]=PATHP[i],done=n<A.f,cur=n===A.f,ic=n===DGF?'👑':A.elite.includes(n)?'💀':'⚔';
  return `<g class="pn${done?' done':''}${cur?' cur':''}${n===DGF?' boss':''}" transform="translate(${x},${y})"><circle r="${n===DGF?30:22}"/><text y="${n===DGF?9:7}" font-size="${n===DGF?26:19}" text-anchor="middle">${done?'✓':ic}</text></g>`};
 const evs=[[A.trap,'⚠'],[A.rune,'❓'],[A.shop,'🛒']].filter(([f])=>f&&f>1&&f<=DGF).map(([f,ic])=>{const[a,b]=PATHP[f-2],[c,d_]=PATHP[f-1];return `<text class="pev${f<=A.f?' done':''}" x="${(a+c)/2+18}" y="${(b+d_)/2+6}" font-size="18">${ic}</text>`}).join('');
 const line=PATHP.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(' '),[tx,ty]=PATHP[A.f-1],[px,py]=PATHP[pf-1];
 const d=modal(`<div class="dgtop"><div><small>Dungeon ${A.d+1} · <b style="color:${tierC(A.t)}">${tierN(A.t)}</b></small><h2>${W.n}</h2></div><button id="dgOut" class="mini">Aufgeben</button></div>
 ${M?`<div class="mutb" style="--mc:${M.c}">${M.ic} <b>${M.n}</b> · ${M.d}</div>`:''}${A.wk?`<div class="mutb" style="--mc:#ffd23a">🏆 <b>Wochen-Herausforderung</b>${A.nopot?' · 🚫🧪 Ohne Tränke':''}${(()=>{const c=wkCh();return c.r==='golem'?` · ${GOLS[c.g].ic} Nur ${GOLS[c.g].n}`:''})()}</div>`:''}
 <div class="dgpath"><svg viewBox="0 0 300 580" aria-hidden="true"><defs><radialGradient id="torch"><stop offset="0" stop-color="#ffcf6a" stop-opacity=".9"/><stop offset="1" stop-color="#ff8a1a" stop-opacity="0"/></radialGradient></defs>
  ${[[20,300],[280,420],[28,100],[272,200]].map(([x,y])=>`<g class="torch" transform="translate(${x},${y})"><circle r="34" fill="url(#torch)"/><rect x="-3" y="2" width="6" height="18" rx="2" fill="#5a3a22"/><path d="M0-12C6-4 5 2 0 4-5 2-6-4 0-12Z" fill="#ffb53a"/></g>`).join('')}
  <path d="${line}" class="pl"/><path d="${line}" class="pl2" style="stroke-dasharray:${A.f>1?'2000':'0 2000'};stroke-dashoffset:0"/>
  ${PATHP.map((_,i)=>node(i)).join('')}${evs}
  <g class="ptok" style="--fx:${px-tx}px;--fy:${py-ty}px" transform="translate(${tx},${ty})"><g class="ptoki"><circle r="17" fill="${(SK(S.skin)||{}).c||'#8a7a6a'}" stroke="#fff" stroke-width="3"/><rect x="-9" y="-5" width="6" height="4" rx="1" fill="#ffd23a"/><rect x="3" y="-5" width="6" height="4" rx="1" fill="#ffd23a"/><rect x="-7" y="5" width="14" height="3" rx="1" fill="#1a120c"/></g></g>
 </svg>${msg?`<div class="dgmsg">${msg}</div>`:''}</div>
 <div class="dgbot"><div class="xpb hpb"><i style="width:${hp/mx*100}%"></i><span>${ic('heart')} ${fmt(Math.round(hp))} / ${fmt(mx)}</span></div>${boonBar(A)}
 <div class="dgfoe${kind!=='kampf'?' '+kind:''}${e.gold?' goldf':''}">${monSVG(e)}<div style="flex:1;min-width:0"><div class="mut">Raum ${A.f}/${DGF}${kind==='boss'?' · Endboss':kind==='elite'?' · Elite':''}</div><b style="font-size:18px">${e.n}</b>${e.easy?'<div class="mut" style="font-size:12px;color:#7ad36a">🛡 Anfänger-Schutz: Gegner sind beim ersten Mal schwächer</div>':''}<div class="mut">❤️ ${fmt(e.hp)} · ⚔ ${fmt(e.dmg)}${e.arm?` · <b style="color:#9fd8ff">🛡 Rüstung ${e.arm}</b>`:''}</div>${e.arm?'<div class="mut" style="font-size:12px;color:#9fd8ff">Knacke die Rüstung mit schweren Schlägen!</div>':''}${A.buf?`<div class="mut" style="font-size:12px;color:#ff9a5a">💪 Kraft-Elixier: +${Math.round(A.buf*100)} % Schaden</div>`:''}</div></div>
 <button id="dgFight" class="go big-btn" style="width:100%;margin-top:8px">⚔ ${kind==='boss'?'Zum Boss':'Kämpfen'}</button>${dgClr(A.d,A.t)?`<button id="dgAuto" class="mini dgauto${A.auto?' on':''}" style="width:100%;margin-top:6px">${A.auto?'⏸ Auto-Kampf stoppen':'🤖 Auto-Kampf – schon geschafft, Golem kämpft allein'}</button>`:''}
 <div class="row" style="gap:8px;margin-top:6px;align-items:center"><span class="mut" style="font-size:12px;flex:1">${A.nopot?'🚫 Keine Tränke erlaubt':'🧪 '+S.potions+' Tränke'} · Beute nach dem Endboss</span></div></div>`,'dgfull');
 d.style.setProperty('--b0',W.bg[0]);d.style.setProperty('--b1',W.bg[1]);A.pf=A.f;
 d.querySelector('#dgFight').onclick=()=>{d.remove();sfx.tap();A.kind=kind;startFight(false,false,false,false,true)};
 const au=d.querySelector('#dgAuto');if(au)au.onclick=()=>{A.auto=!A.auto;dgModal(A.auto?'⚡ Auto-Kampf an: dein Golem kämpft allein.':'Auto-Kampf aus.')};
 if(A.auto)setTimeout(()=>{if(d.isConnected&&S.dg.act===A&&A.auto)d.querySelector('#dgFight').click()},1300);
 d.querySelector('#dgOut').onclick=()=>{const b=d.querySelector('#dgOut');if(b.dataset.c){D.act=null;d.remove();toast('Dungeon verlassen.');render()}else{b.dataset.c=1;b.textContent='Sicher? Beute weg!';b.classList.add('danger')}}}
function dungeonFoe(kind){const A=S.dg.act,d=A.d,t=A.t,W=WORLDS[d],boss=kind==='boss',ff=boss?W.boss:W.foes[A.f%W.foes.length],idx=Math.max(1,d*7+TIERI[t]+(boss?6:Math.round(A.f*.6)));
 const z=season(),sf=!boss&&kind!=='elite'&&z&&!tutOn()&&((A.f*7+A.d*3+A.t)%5===2);const fz=sf?z.foe:ff;
 const e={sea:sf,n:(boss?'Wächter: ':kind==='elite'?'Elite-':'')+fz[0],bn:fz[0],type:fz[1],c:fz[2],boss,idx,hp:Math.round(eHP(idx)*(boss?(d||t?(d===1&&!t?1.85:2.1):1.6):1)*(d||t?(d===1&&!t?.86:1):.72)),dmg:Math.round(eDMG(idx)*(boss?1.2:1)*(d||t?(d===1&&!t?.88:1):.75)),sc:boss?1.05:.8,dung:true,tw:d};
 if(kind==='elite'){e.hp=Math.round(e.hp*1.45);e.dmg=Math.round(e.dmg*1.15);e.elite=true}
 if(kind==='kampf'&&!tutOn()&&dgClr(0,0)){A.gfm=A.gfm||{};if(A.gfm[A.f]==null)A.gfm[A.f]=Math.random()<.07;if(A.gfm[A.f]){e.gold=true;e.n='✨ Goldener '+fz[0];e.c='#ffd23a';e.hp=Math.round(e.hp*.7);e.dmg=Math.round(e.dmg*.5)}}
 const mu=A.mut;if(mu==='feuer')e.dmg=Math.round(e.dmg*1.25);if(mu==='glas')e.dmg=Math.round(e.dmg*1.5);if(mu==='stein')e.hp=Math.round(e.hp*1.4);if(mu==='blut')e.hp=Math.round(e.hp*1.15);if(mu==='eile')e.spdM=.82;if(!d&&!t&&!dgClr(0,0)){e.hp=Math.round(e.hp*.85);e.dmg=Math.round(e.dmg*.8);e.easy=1}if((A.arm||[]).includes(boss?DGF:A.f)){e.arm=e.armMax=boss?4:kind==='elite'?3:2}return e}
function dgRevive(A,f){const mx=stats().hp,eh=f.en.hp;sfx.bounce();
 const d=modal(`<div class="revw"><div class="revg">${golemSVG()}</div><h2>💥 Besiegt!</h2><p>Dein Golem liegt am Boden… aber noch ist nicht alles verloren!</p>
 <div class="revinfo">❤️ Wiederbeleben mit <b>halbem Leben</b> (${fmt(Math.round(mx/2))})<br>👹 Der Gegner behält seinen Schaden (${fmt(Math.max(1,Math.round(eh)))} Leben übrig)</div></div>
 <button class="go big-btn" id="rvAd" style="width:100%">${S.noAds?'❤️ Wiederbeleben':'▶ Werbung ansehen & wiederbeleben'}</button>
 <button class="big-btn" id="rvNo" style="width:100%;margin-top:8px">Aufgeben</button><p class="mut" style="text-align:center;font-size:12px;margin:6px 0 0">Geht einmal pro Dungeon-Lauf.</p>`,'revm');
 d.querySelector('#rvNo').onclick=()=>{d.remove();A.rev=1;dgResult(f)};
 d.querySelector('#rvAd').onclick=()=>{d.remove();adWatch(()=>{A.rev=1;A.hp=Math.round(mx/2);A.enHp=Math.max(1,eh);cnt('revive');sfx.lvl();screenBurst('#7ad36a');toast('❤️ Wiederbelebt mit halbem Leben!');startFight(false,false,false,false,true)})}}
function dgResult(f){const A=S.dg.act;if(!A)return;if(f.win&&f.en&&f.en.sea)A.seaK=(A.seaK||0)+1;A.hp=Math.max(0,f.P.hp);S.dg.lastF=A.f;
 if(!f.win&&!A.rev&&!A.auto&&f.en&&f.en.hp>0)return dgRevive(A,f);
 if(!f.win){S.dg.act=null;trk('dgfail',1);const tp=Math.max(Math.round((A.f-1)*25*(1+A.d*.9)*(1+A.t*.5)),Math.round(cpm()*(A.f-1)*.35));S.coins+=tp;note('Im Dungeon gefallen 💥',`<p>${WORLDS[A.d].n} (${tierN(A.t)}) war zu stark. Die Beute ist verloren.</p>${tp?`<p>Trostpreis für ${A.f-1} geschaffte Räume: +${fmt(tp)}<i class="co"></i></p>`:''}${helpHTML()}`,'Später',()=>render());return}
 if(A.kind==='boss')return A.auto?dgFinish(A,1):lockPick(A);
 if(f.en&&f.en.gold){const gc=Math.max(Math.round(dgPrice(A)*8),Math.round(cpm()*3));S.coins+=gc;cnt('goldfoe');A.f++;sfx.lvl();try{confetti(60)}catch(e){}toast(`✨ Schatz-Gegner besiegt! +${fmt(gc)} Münzen`);const ck=A.d>=3?'gold':'eisen';S.chs=S.chs||{};S.chs[ck]=(S.chs[ck]||0)+1;setTimeout(()=>toast(`📦 ${CT[ck].n} gespeichert – öffnen im Shop!`),900);return dgAfter(A,'✨ Schatz-Gegner! +'+fmt(gc)+' Münzen & eine Kiste')}
 A.f++;
 if(!A.auto&&A.f===A.trap)return trapGame(A);
 if(!A.auto&&A.f===A.rune)return runeGame(A);
 if(!A.auto&&A.f===A.sec&&!A.secD){A.secD=1;return secretRoom(A)}
 if(!A.auto&&A.f===A.shop&&!A.shopD){A.shopD=1;return dgShop(A)}
 dgAfter(A,A.kind==='elite'?'💀 Elite besiegt!':'⚔ Sieg! Weiter geht’s.')}
/* ---- Minigame: Fallen-Gang ---- */
const MGS={
 trap:{ic:'⚙',n:'Fallen-Gang',c:'#ff8a3a',st:[['👆','Tippe auf eine der 3 Spuren, um dorthin zu gehen.'],['🔴','Rot leuchtende Spuren schnappen gleich zu – weg da!'],['⏱','Bevor der Balken leer ist, musst du sicher stehen.']],win:'5 Runden überstehen. Jeder Treffer kostet Leben.'},
 rune:{ic:'ᚱ',n:'Runen-Rätsel',c:'#4ab8ff',st:[['👀','Erst leuchten Runen nacheinander auf – gut merken!'],['👆','Dann tippst du sie in genau der gleichen Reihenfolge.'],['❌','Ein Fehler und die Tür bleibt zu.']],win:'Geschafft = Bonus-Beute am Ende des Dungeons.'},
 lock:{ic:'🔒',n:'Schloss knacken',c:'#7ad36a',st:[['↔','Eine Nadel wandert hin und her.'],['🟩','Tippe „Jetzt!“, wenn sie im grünen Bereich ist.'],['🔑','3 Versuche – jeder Treffer öffnet ein Schloss.']],win:'Mehr Treffer = mehr Beute aus der Schatzkammer.'}};
function mgIntro(k,cb){const g=MGS[k];sfx.warnH&&sfx.warnH();buzz([40,60,40]);
 const d=modal(`<div class="mgi" style="--mc:${g.c}"><div class="mgwarn">⚠ ACHTUNG – MINISPIEL! ⚠</div><div class="mgic">${g.ic}</div><h2>${g.n}</h2>
 <div class="mgst">${g.st.map(([i,t],n)=>`<div><span>${n+1}</span><b>${i}</b><p>${t}</p></div>`).join('')}</div><div class="mgwin">🏆 ${g.win}</div>
 <button class="go big-btn" id="mgGo" style="width:100%">Verstanden – Los!</button></div>`,'mgim');
 d.querySelector('#mgGo').onclick=()=>{const b=d.querySelector('.mgi');let n=3;b.innerHTML=`<div class="mgcd">${n}</div><p class="mut" style="text-align:center">${g.n}</p>`;sfx.tap();
  const iv=setInterval(()=>{n--;if(n<=0){clearInterval(iv);d.remove();cb();return}b.querySelector('.mgcd').textContent=n;b.querySelector('.mgcd').style.animation='none';void b.offsetWidth;b.querySelector('.mgcd').style.animation='';sfx.tap()},(window.__TEST&&window.__TEST.ad)||650)}}
const trapGame=A=>mgIntro('trap',()=>trapGame0(A)),runeGame=A=>mgIntro('rune',()=>runeGame0(A)),lockPick=A=>mgIntro('lock',()=>lockPick0(A));
function trapGame0(A){const mx=stats().hp;let r=0,hits=0,lane=1,busy=false;const R_=5;
 const d=modal(`<h2>⚙ Fallen-Gang</h2><p class="mut" style="margin-top:-4px">Weg von den <b style="color:#ff6a5a">roten</b> Spuren!</p>
 <div class="trap"><div class="tlanes">${[0,1,2].map(i=>`<button class="tl" data-l="${i}"><span class="tw">⚙</span></button>`).join('')}</div><div class="tbar"><i></i></div></div><div class="mut" id="tInfo" style="text-align:center;margin-top:6px">Runde 1/${R_}</div>`);
 const ls=[...d.querySelectorAll('.tl')],bar=d.querySelector('.tbar i'),inf=d.querySelector('#tInfo');let danger=[],tm=null;
 const mark=()=>ls.forEach((b,i)=>{b.classList.toggle('me',i===lane);b.classList.toggle('dz',danger.includes(i))});
 function round(){if(r>=R_)return end();r++;inf.textContent=`Runde ${r}/${R_}`;const k=r>3?2:1;danger=[];while(danger.length<k){const x=Math.floor(Math.random()*3);if(!danger.includes(x))danger.push(x)}
  mark();bar.style.transition='none';bar.style.width='100%';void bar.offsetWidth;const ms=Math.max(700,1500-r*120-A.t*60);bar.style.transition=`width ${ms}ms linear`;bar.style.width='0%';busy=false;
  tm=setTimeout(snap,ms)}
 function snap(){busy=true;ls.forEach((b,i)=>b.classList.toggle('snap',danger.includes(i)));if(danger.includes(lane)){hits++;sfx.hit&&sfx.hit();buzz(60);d.classList.add('shake');setTimeout(()=>d.classList.remove('shake'),300)}else sfx.tap();
  setTimeout(()=>{ls.forEach(b=>b.classList.remove('snap'));round()},450)}
 ls.forEach((b,i)=>b.onclick=()=>{if(busy)return;lane=i;mark()});
 function end(){const loss=mx*.08*hits;A.hp=Math.max(1,(A.hp===null?mx:A.hp)-loss);d.remove();dgModal(hits?`⚠ Fallen-Gang: ${hits}× getroffen, −${fmt(Math.round(loss))} Leben.`:'⚠ Fallen-Gang ohne Kratzer geschafft! 💪')}
 lane=1;mark();setTimeout(round,600)}
/* ---- Minigame: Runen-Rätsel ---- */
function runeGame0(A){const n=4+Math.min(2,Math.floor(A.t/2)),seq=Array.from({length:n},()=>Math.floor(Math.random()*4)),RC=['#ff6a3a','#4ab8ff','#7ad36a','#ffd23a'];let pos=0,show=true;
 const d=modal(`<h2>ᚱ Runen-Rätsel</h2><p class="mut" style="margin-top:-4px">Merken – dann nachtippen.</p>
 <div class="rpz">${RC.map((c,i)=>`<button class="rg" data-r="${i}" style="--rc:${c}">${['ᚠ','ᚱ','ᛟ','ᛉ'][i]}</button>`).join('')}</div><div class="mut" id="rInfo" style="text-align:center;margin-top:8px">Pass auf…</div>
 <button id="rSkip" style="width:100%;margin-top:8px">Überspringen</button>`);
 const bs=[...d.querySelectorAll('.rg')],inf=d.querySelector('#rInfo');
 const fl=(i,ms)=>{bs[i].classList.add('lit');sfx.tap();setTimeout(()=>bs[i].classList.remove('lit'),ms)};
 seq.forEach((x,k)=>setTimeout(()=>fl(x,420),700+k*650));setTimeout(()=>{show=false;inf.textContent='Jetzt du!'},700+n*650);
 const fin=ok=>{d.remove();if(ok){A.bonus++;sfx.lucky();confetti(20)}dgModal(ok?'❓ Rätsel gelöst! Bonus-Beute wartet am Ende. ✨':'❓ Falsch… die Geheimtür bleibt zu.')};
 bs.forEach((b,i)=>b.onclick=()=>{if(show)return;fl(i,200);if(i!==seq[pos])return fin(false);pos++;inf.textContent=`${pos}/${n}`;if(pos>=n)setTimeout(()=>fin(true),300)});
 d.querySelector('#rSkip').onclick=()=>{d.remove();dgModal()}}
/* ---- Minigame: Schloss knacken (nach dem Boss) ---- */
function lockPick0(A){let pin=0,ok=0,x=0,dir=1,raf=0,last=performance.now();const P=3,zw=Math.max(.1,.2-A.t*.02);let zs=R(.2,.75-zw);
 const d=modal(`<h2>🔒 Schloss knacken</h2><p class="mut" style="margin-top:-4px">Tippe im <b style="color:#7ad36a">grünen Bereich</b>!</p>
 <div class="lock"><div class="lz"></div><div class="ln"></div></div><div class="pins">${Array.from({length:P},(_,i)=>`<i data-p="${i}"></i>`).join('')}</div>
 <button id="lTap" class="go big-btn" style="width:100%;margin-top:10px">Jetzt!</button>`);
 const z=d.querySelector('.lz'),nd=d.querySelector('.ln'),pins=[...d.querySelectorAll('.pins i')];const place=()=>{z.style.left=zs*100+'%';z.style.width=zw*100+'%'};place();
 const sp=1.1+A.t*.18;function tick(now){if(!d.isConnected)return;const dt=Math.min(.05,(now-last)/1000);last=now;x+=dir*sp*dt;if(x>1){x=1;dir=-1}if(x<0){x=0;dir=1}nd.style.left=x*100+'%';raf=requestAnimationFrame(tick)}raf=requestAnimationFrame(tick);
 d.querySelector('#lTap').onclick=()=>{if(pin>=P)return;const hit=x>=zs&&x<=zs+zw;pins[pin].classList.add(hit?'ok':'no');if(hit){ok++;sfx.coin()}else{sfx.bounce();buzz(40)}pin++;zs=R(.1,.9-zw);place();
  if(pin>=P){cancelAnimationFrame(raf);setTimeout(()=>{d.remove();dgFinish(A,ok)},500)}}}
const dgPrice=A=>Math.round(60*(1+A.d*.9)*(1+A.t*.4));
function dgShop(A,disc){const mx=stats().hp,hp=A.hp===null?mx:A.hp,c=Math.round(dgPrice(A)*(disc?.5:1)),W=WORLDS[A.d];A.bought=A.bought||{};
 const offs=[['heal','🍖','Heilmahlzeit','Heilt 50 % deines Lebens',c,hp>=mx],['pot','🧪','Heiltrank','+1 Trank für Kämpfe',Math.round(c*1.5),A.nopot],['buf','💪','Kraft-Elixier','+20 % Schaden bis zum Endboss',c*2,A.buf>0],['arm','🔨','Rüstungsbrecher',(A.arm||[]).some(x=>x>=A.f)?'Entfernt alle Rüstungen vor dir':'Keine gepanzerten Gegner mehr',Math.round(c*1.2),A.armB||!(A.arm||[]).some(x=>x>=A.f)]];
 const d=modal(`<div class="shoph"><div class="shopk">${monSVG({type:'goblin',c:'#c8a050'})}</div><div><h2>${disc?'Geheimer Händler':'Wandernder Händler'}</h2><p class="mut" style="margin:0">${disc?'Psst… alles zum halben Preis!':'Frische Ware für tapfere Golems!'}</p></div></div>
 <div class="xpb hpb" style="margin:8px 0"><i style="width:${hp/mx*100}%"></i><span>${ic('heart')} ${fmt(Math.round(hp))} / ${fmt(mx)}</span></div>
 <div class="shopl">${offs.map(([k,i,n,dd,pr,dis])=>`<button data-sh="${k}" data-pr="${pr}" ${dis||A.bought[k]||S.coins<pr?'disabled':''}><span class="shi">${i}</span><span><b>${n}</b><small>${dd}</small></span><em>${A.bought[k]?'✓':fmt(pr)+'<i class="co"></i>'}</em></button>`).join('')}</div>
 <p class="mut" style="text-align:center;margin:6px 0">Du hast ${fmt(S.coins)}<i class="co"></i></p><button class="go big-btn" id="shGo" style="width:100%">Weiter ➜</button>`,'dgshop');
 d.style.setProperty('--b0',W.bg[0]);
 d.querySelectorAll('[data-sh]').forEach(b=>b.onclick=()=>{const k=b.dataset.sh,pr=+b.dataset.pr;if(S.coins<pr)return;S.coins-=pr;A.bought[k]=1;sfx.buy();buzz(30);
  if(k==='heal')A.hp=Math.min(mx,hp+mx*.5);if(k==='pot')S.potions++;if(k==='buf')A.buf=.2;if(k==='arm'){A.armB=1;A.arm=(A.arm||[]).filter(x=>x<A.f)}cnt('shop');d.remove();dgShop(A,disc)});
 d.querySelector('#shGo').onclick=()=>{d.remove();dgModal('🛒 Gut ausgerüstet weiter!')}}
function secretRoom(A){cnt('secret');sfx.reveal(5);const W=WORLDS[A.d];
 const d=modal(`<div class="secw"><div class="secwall"><i></i><i></i><i></i><i></i><i></i><i></i></div><h2>🕳 Ein Geheimraum!</h2><p>Eine Wand bröckelt… dahinter ist ein versteckter Gang.</p></div>
 <div class="row" style="gap:8px"><button id="seNo" style="flex:1">Weitergehen</button><button id="seGo" class="go" style="flex:2">Hineinschleichen</button></div>`,'dgshop');
 d.style.setProperty('--b0',W.bg[0]);
 d.querySelector('#seNo').onclick=()=>{d.remove();dgModal()};
 d.querySelector('#seGo').onclick=()=>{d.remove();if(Math.random()<.4)return dgShop(A,true);const g=5+A.t*3+A.d,co=dgPrice(A)*3;S.gems+=g;S.coins+=co;A.bonus=1;confetti(50);sfx.win&&sfx.win();
  note('💎 Schatzkammer!',`<div class="sectre">${chestSVG('gold')}</div><p style="text-align:center">+${fmt(co)}<i class="co"></i> · +${g} ${ic('gem')}<br><b style="color:#ffd23a">+1 Extra-Teil</b> nach dem Endboss!</p>`,'Weiter',()=>dgModal('💎 Schatz eingesteckt!'))}}
const prOk=()=>S.cleared||dgClr(9,0);
function rebirthModal(){const pr=S.pr||0,ok=prOk();
 const d=modal(`<h2>♻ Wiedergeburt</h2><div class="rbhero"><span>${pr?'♻'.repeat(Math.min(5,pr)):'🗿'}</span><b>${pr?`Stufe ${pr}`:'Noch nie wiedergeboren'}</b></div>
 <p style="text-align:center;margin:4px 0 10px">Fang nochmal von vorne an – aber stärker als je zuvor!</p>
 <div class="rbcols"><div><b style="color:#7ad36a">Du bekommst dauerhaft</b><ul><li>+15 % Schaden</li><li>+10 % Leben</li><li>+25 % Münzen & Mine</li><li>Startgeld + 3 Tränke</li></ul><small class="mut">pro Wiedergeburt, stapelt sich</small></div>
 <div><b style="color:#ffd23a">Du behältst</b><ul><li>Kristalle, Skins, Titel</li><li>Begleiter & Golems</li><li>Trophäen & Erfolge</li><li>Schicht-Manager</li></ul></div>
 <div><b style="color:#ff8a7a">Wird zurückgesetzt</b><ul><li>Münzen, Erz, Barren</li><li>Ausrüstung & Baupläne</li><li>Dungeons & Mine</li><li>Golem-Level & Talente</li></ul></div></div>
 ${ok?`<button class="big-btn danger" id="rbGo" style="width:100%;margin-top:10px">♻ Wiedergeburt ${pr+1} starten</button>`:`<p class="mut" style="text-align:center">🔒 Schalte das frei, indem du <b>Dungeon 10</b> schaffst.</p>`}<button class="big-btn" id="rbX" style="width:100%;margin-top:8px">Zurück</button>`);
 d.querySelector('#rbX').onclick=()=>d.remove();const g=d.querySelector('#rbGo');
 if(g)g.onclick=()=>{if(!g.dataset.c){g.dataset.c=1;g.textContent='Wirklich? Tippe nochmal zum Bestätigen';return}d.remove();doRebirth()}}
function doRebirth(){const pr=(S.pr||0)+1,mgr=S.mn.mgr;golSave();
 Object.assign(S,{pr,coins:500*pr,ore:emptyM(),bar:emptyM(),furn:{lv:1,q:[],p:0,sl:1},depth:1,mn:{sh:[{lv:1,st:0}],el:{lv:1},la:{lv:1,st:{}},mgr,mgrOn:true},mi:'alt',items:[],eq:{waffe:null,schild:null,helm:null,ruestung:null,beine:null,amulett:null},lvl:1,
  bps:new Set(BPS.filter(b=>b.un==='s').map(b=>b.id)),w:0,cleared:false,tw:{...S.tw,floor:1,hp:null},tal:{},runes:{},potions:(S.potions||0)+3,stars:{},dgy:{d:0,t:{},clr:{},st:{}},dg:{...S.dg,act:null},skill:'waffe'});
 S.mines={alt:S.mn};
 for(const id in S.gol)S.gol[id]={...S.gol[id],lvl:1,tal:{},skill:'waffe',eq:{}};cnt('rebirth');
 saveGame();render();go('mine');screenBurst('#7ad36a');confetti(120);sfx.lvl();
 note(`♻ Wiedergeburt ${pr}!`,`<p style="text-align:center">Dein Golem ist neu geboren und dauerhaft stärker:</p><p style="text-align:center;font-size:18px"><b>+${15*pr} % Schaden · +${10*pr} % Leben · +${25*pr} % Münzen</b></p>`,'Los geht’s!')}
function trophyModal(){const tr=S.troph||{},n=Object.keys(tr).length;
 const d=modal(`<h2>🏆 Trophäenregal</h2><p class="mut" style="text-align:center;margin:0 0 8px">${n}/${DGN} Endbosse besiegt · jede Trophäe: <b style="color:#ffd23a">+2 % Dungeon-Münzen</b> (jetzt +${n*2} %)</p><div class="trshelf">${WORLDS.slice(0,DGN).map((W,i)=>`<div class="trs${tr[i]?' on':''}"><div class="trped">${tr[i]?monSVG({type:W.boss[1],c:W.boss[2]}):'<span>?</span>'}</div><b>${tr[i]?W.boss[0]:'???'}</b><small>${W.n}</small></div>`).join('')}</div><button class="big-btn" id="trC" style="width:100%;margin-top:10px">Schließen</button>`);
 d.querySelector('#trC').onclick=()=>d.remove()}
function dgFinish(A,picks){const d=A.d,t=A.t,k=dk(d,t),first=!dgClr(d,t),mx=stats().hp,hp=A.hp===null?mx:A.hp,r=hp/mx,stars=r>.6?3:r>.3?2:1;
 S.dg.wins++;S.dgy.clr[k]=(S.dgy.clr[k]||0)+1;if(!A.sweep){S.golW=S.golW||{};const gi=S.golem||'granit';S.golW[gi]=Math.max(S.golW[gi]||0,t+1)}const newStar=stars>(S.dgy.st[k]||0);S.dgy.st[k]=Math.max(S.dgy.st[k]||0,stars);gainXp(100+d*40+t*30);
 const m=(1+d*.9)*(1+t*.5),its=[];const mu=A.mut,ni=A.sweep?1:1+(first?1:0)+(A.bonus?1:0)+(picks>=3?1:0)+(mu==='feuer'||mu==='stein'?1:0)+(A.dotd?1:0);for(let i=0;i<ni;i++){const it=dgItem(d,t,i===0||picks>=3&&i===ni-1?'boss':'kampf');if(it)its.push(it)}
 let coins=Math.round(R(190,270)*m*(first?2:1)*(1+picks*.15)*(mu==='gold'?2:mu==='glas'?1.6:1)*(A.dotd?1.5:1)*(A.sweep?.5:1)*(1+.25*(S.pr||0))*(1+.02*Object.keys(S.troph||{}).length)*(isWE()&&!A.sweep?2:1)*furnB()),gems=Math.round((8+t*4+d*2)*(isWE()&&!A.sweep?2:1)*(first?2:1)*(mu==='eile'?1.5:1)*(A.dotd?1.5:1)*(A.sweep?.5:1))+(newStar?5*stars:0),rn=1+(A.bonus?1:0)+(t>=3?1:0)+(mu==='eile'?1:0)+(isWE()&&!A.sweep?1:0);
 const bnG=1+.5*((A.bn&&A.bn.gier)||0);for(let i=0;i<((A.bn&&A.bn.glueck)||0);i++){const it=dgItem(d,t,'boss');if(it)its.push(it)}
 const coinsM=Math.round(bnG*cpm()*(5+t*2+d*.4)*(first?2:1)*(1+picks*.1)*(mu==='gold'?2:mu==='glas'?1.6:1)*(A.dotd?1.5:1)*(A.sweep?.4:1)*(isWE()&&!A.sweep?2:1));coins=Math.max(Math.round(coins*bnG),coinsM);
 const seaN=season()?seaGive(Math.round((6+t*3+d)*(A.sweep?.5:1)+(A.seaK||0)*4)):0;
 S.coins+=coins;S.gems+=gems;for(let i=0;i<rn;i++){const r_=pick(Object.keys(RUNES))+':'+(t>=3?2:1);S.runes[r_]=(S.runes[r_]||0)+1}
 const o=ORES[dgOre(d,t,'kampf')];const bars=Math.round(R(2,4)*(1+t*.5));S.bar[o.id]+=bars;
 its.forEach(it=>{it.nw=1;S.items.push(it);S.cnt.bestR=Math.max(S.cnt.bestR||0,it.rar);S.col[it.bp]=Math.max(S.col[it.bp]??-1,it.rar)});
 let un='';if(first&&t===0)un=dgUnlock(d);let wkb='';if(A.wk&&S.wkc!==A.wk){S.wkc=A.wk;S.gems+=40;S.wkw=(S.wkw||0)+1;wkb=`<p style="text-align:center;color:#ffd23a;margin:4px 0">🏆 Wochen-Herausforderung geschafft! +40 ${ic('gem')} + Kristall-Truhe</p>`}const nextD=first&&t===2&&d+1<DGN,nextT=first&&t<4;
 S.troph=S.troph||{};const nTro=!A.sweep&&!S.troph[d];if(nTro)S.troph[d]=Date.now();
 S.dg.act=null;S.dg.lastItems=its;trk('dgwin',1);if(t>=2)trk('dghard',1);
 dgWin(d,t,`${WORLDS[d].n} · ${tierN(t)} geschafft!`,`<div class="stars3">${[0,1,2].map(i=>`<span class="${i<stars?'on':''}" style="animation-delay:${.15+i*.25}s">★</span>`).join('')}</div>
 ${first?`<p style="color:#ffd23a;text-align:center;margin:4px 0">🏅 Erstabschluss-Bonus: doppelte Münzen & Kristalle!</p>`:''}${wkb}${A.dotd?`<p style="text-align:center;margin:4px 0;color:#ffb34a">🔥 Dungeon des Tages: ×1,5 Beute + 1 Extra-Teil!</p>`:''}${mu?`<p style="text-align:center;margin:4px 0;color:${MUTS[mu].c}">${MUTS[mu].ic} Fluch „${MUTS[mu].n}“ überstanden: Bonus kassiert!</p>`:''}
 <div class="loot stg">${its.slice(0,6).map((it,i)=>`<div class="lcard r${it.rar}" style="--i:${i}"><div class="lic">${itemSVG(it)}</div><b class="rt${it.rar}">${RAR[it.rar].n}</b><small class="mut">${it.name}</small></div>`).join('')}</div>
 <p class="mut" style="text-align:center">+${fmt(coins)}<i class="co"></i> · +${gems} ${ic('gem')}${seaN?` · <b style="color:${season().c}">+${seaN} ${season().ic}</b>`:''} · +${bars} ${o.n}-Barren · ${rn} Rune${rn>1?'n':''} · Schloss: ${picks}/3</p>${un}
 ${nTro?`<div class="trnew"><div class="trped">${monSVG({type:WORLDS[d].boss[1],c:WORLDS[d].boss[2]})}</div><b>🏆 Neue Trophäe: ${WORLDS[d].boss[0]}!</b><small class="mut">steht jetzt in deinem Trophäenregal</small></div>`:''}${nextT?`<p style="text-align:center">Neue Stufe frei: <b style="color:${tierC(t+1)}">${tierN(t+1)}</b></p>`:''}${nextD?`<p style="text-align:center">Neuer Dungeon frei: <b>${WORLDS[d+1].n}</b>! 🗝</p>`:''}`,'Super!',()=>{if(nextT)S.dgy.t[d]=t+1;render();if(wkb)chest('Wochen-Truhe','sternen')});sfx.win&&sfx.win();confetti(40);saveGame()}
function dgWin(d,t,title,html,btn,cb){const W=WORLDS[d];
 const m=modal(`<div class="wrays"></div><div class="wglow"></div><div class="wsieg">SIEG!</div><div class="wgol">${snapImg('gt:'+(S.golem||'granit')+'|'+S.skin,()=>golemSVG())}</div><h2>${title}</h2><div class="wbody">${html}</div><button class="go big-btn" id="wOk" style="width:100%;margin-top:10px">${btn}</button>`,'dgwin');
 m.style.setProperty('--b0',W.bg[0]);m.style.setProperty('--b1',W.bg[1]);m.style.setProperty('--tc',tierC(t));buzz([40,60,40,60,120]);
 m.querySelector('#wOk').onclick=()=>{m.remove();cb&&cb()}}
function dgUnlock(d){S.w=Math.max(S.w,Math.min(WORLDS.length-1,d+1));if(d>=DGN-1)S.cleared=true;
 const nb=BPS.filter(b=>b.un.b===d&&!S.bps.has(b.id)),ns=SKINS.filter(s=>s.un.b===d&&!S.skins.has(s.id));nb.forEach(b=>S.bps.add(b.id));ns.forEach(s=>S.skins.add(s.id));const np=PETS.filter(p=>p.un.b===d&&givePet(p.id));
 return (nb.length?`<p><b>Neue Baupläne:</b> ${nb.map(b=>b.n).join(', ')}</p>`:'')+(ns.length?`<p><b>Neuer Golem-Skin:</b> ${ns.map(s=>s.n).join(', ')}</p>`:'')+(np.length?`<p><b>Neuer Begleiter:</b> ${np[0].n}!</p>`:'')}
function towerFoe(f){const wi=Math.floor((f-1)/3)%WORLDS.length,W=WORLDS[wi],boss=f%10===0,ff=boss?W.boss:pick(W.foes),idx=Math.round(5+f*1.35);
 return{n:ff[0],bn:ff[0],type:ff[1],c:ff[2],boss,tower:wi,idx,hp:Math.round(eHP(idx)*(boss?2:1)*.8),dmg:Math.round(eDMG(idx)*(boss?1.25:1)*.85),sc:boss?1.05:.8}}

/* ================= Kampf-Engine ================= */
let F=null;
const COST={l:12,h:30,b:8,d:22};
const WCLS={sturmklinge:'schwert',tiefseedreizack:'stich',magmahammer:'wucht',katana:'schwert',flegel:'wucht',runenklinge:'schwert',schattendolch:'klinge',dreizack:'stich',kurzschwert:'schwert',langschwert:'schwert',axt:'axt',doppelaxt:'axt',kolben:'wucht',hammer:'wucht',morgenstern:'wucht',speer:'stich',hellebarde:'stich',dolche:'klinge',saebel:'klinge',sense:'sense'};
const SPEC={
 faust:['Golemfaust','Ein gewaltiger Faustschlag.'],
 schwert:['Klingenwirbel','3 blitzschnelle Hiebe.'],
 axt:['Spalter','Riesiger Hieb, der Gegner blutet danach.'],
 wucht:['Erdbeben','Bebt den Boden, Gegner lange betäubt.'],
 stich:['Durchbohren','Durchschlägt jede Deckung, immer kritisch.'],
 klinge:['Schattentanz','5 schnelle Stiche mit hoher Krit-Chance.'],
 sense:['Seelenernte','Starker Hieb, heilt dich kräftig.']};
const wclass=()=>{const w=item(S.eq.waffe);return w?WCLS[w.bp]:'faust'};
const BOSSX={troll:'rock',spider:'web',colossus:'slam',dragon:'breath',mycel:'spore',shadow:'blink',kraken:'web'};
const XN={rock:'Felsbrocken',web:'Netz',slam:'Frost-Stampfer',breath:'Feueratem',spore:'Sporenwolke',blink:'Schattensprung'};
const TGI={n:['!','#ffc24a'],f:['!','#ffc24a'],h:['!!','#ff4b3b'],rock:['🪨','#ff4b3b'],web:['🕸','#ff4b3b'],slam:['❄','#ff4b3b'],breath:['🔥','#ff9a2a'],spore:['☁','#ff4b3b'],blink:['⚡','#ff4b3b']};
const DODGE=k=>k==='h'||k==='rock'||k==='web'||k==='slam'||k==='spore'||k==='blink';
const TIPS={jump:['Fegen am Boden!','Zeigt das Zeichen einen <b>⬆ Pfeil</b>, fegt der Gegner über den Boden: <b>⬆ Springen</b>! Beim <b>⬅ Pfeil</b> schlägt er von oben: <b>⬅ Ausweichen</b>.'],m:['Mix-Kombo','Erst ein normaler Schlag (<b>Blocken</b>), dann sofort ein schwerer (<b>Ausweichen</b>)! Schau genau auf das Zeichen.'],d:['Doppelschlag','Zwei schwere Schläge hintereinander: <b>zweimal ausweichen</b>!'],r:['Raserei','Der Boss dreht durch: viele schnelle Schläge. <b>Blocke</b> im Takt und weiche am Ende aus!'],
 fin:['Finisher!','Der Gegner ist fast besiegt. Drück jetzt <b>Schwer</b> für einen <b>Finisher</b>: ein Sprung-Angriff, der ihn sofort erledigt!'],
 chain:['Ketten-Angriff','Wenn <b>Leicht</b> golden leuchtet, tipp genau dann wieder. 3 Treffer im Takt = <b>KETTE x3</b> mit viel mehr Schaden!'],
 start:['So kämpfst du','<b>Leicht</b> ist schnell, <b>Schwer</b> ist langsam, aber stark und unterbricht den Gegner.<br><br>Mit <b>💨 Ausweichen</b> entkommst du starken Angriffen. Dein Golem springt oder weicht zurück, ganz von allein.<br><br>Alles kostet <b>Ausdauer</b> (gelber Balken).'],
 n:['Angriff kommt!','Gelbes <b>!</b> über dem Gegner = er holt aus. Der Ring zeigt, wann er zuschlägt.<br><br>Drück <b>Blocken</b>, kurz bevor der Ring leer ist. <b>Perfekt geblockt</b> = kein Schaden, er ist betäubt und du darfst <b>kontern</b>.'],
 ko:['Konter!','Nach einem perfekten Block oder Ausweichen leuchtet <b>Leicht</b> golden. Schlag jetzt sofort zu: doppelter Schaden, immer kritisch!'],
 h:['Schwerer Angriff!','Zu stark zum Blocken: <b>💨 Ausweichen</b>, kurz bevor der Ring leer ist!'],
 c:['Kombo!','Der Gegner schlägt mehrmals schnell hintereinander. Blocke <b>jeden</b> Schlag einzeln.'],
 f:['Finte!','Er hat nur so getan! Wer zu früh blockt, verschwendet Ausdauer. Warte, bis der Ring fast leer ist.'],
 g:['Deckung!','Blaues Schild = der Gegner blockt. <b>Leichte</b> Schläge prallen ab und bringen dich aus dem Takt.<br><br><b>Schwer</b> bricht die Deckung.'],
 sp:['Spezial bereit!','Deine Spezialleiste ist voll. Jede Waffenart hat ihre <b>eigene Spezialattacke</b>: Schwerter wirbeln, Hämmer lassen die Erde beben, Sensen heilen dich.'],
 rage:['Er wird wütend!','Ab der Hälfte seiner Leben greift der Boss schneller und härter an.'],
 rock:['Felsbrocken!','Der Troll wirft einen Felsen. Den kannst du nicht blocken: <b>Ausweichen</b>, kurz bevor er dich trifft!'],
 web:['Netz!','Die Spinne schießt ein Netz. <b>Ausweichen!</b> Erwischt es dich, tippe so schnell du kannst auf irgendeinen Kampfknopf, um dich zu befreien.'],
 slam:['Frost-Stampfer!','Der Koloss stampft. <b>Ausweichen!</b> Sonst wirst du eingefroren: Ausdauer und Angriffe werden langsamer.'],
 breath:['Feueratem!','Der Drache speit lange Feuer. <b>Blocken</b>, immer wieder, solange das Feuer brennt!'],
 burn:['Du brennst!','Brennen kostet dich jede halbe Sekunde Leben. Ein <b>Heiltrank</b> löscht das Feuer.'],
 frost:['Eingefroren!','Frost macht deine Ausdauer und Angriffe langsamer. Ein <b>Heiltrank</b> taut dich auf.'],
 pot:['Heiltränke','Mit <b>Trank</b> heilst du 35 % deiner Leben und entfernst Brennen und Frost. Das Trinken dauert kurz, du bist dabei angreifbar!'],
 spore:['Sporenwolke!','Der Pilzkönig bläst eine Giftwolke. <b>Ausweichen!</b> Sonst wirst du vergiftet.'],
 blink:['Schattensprung!','Der Schattenlord springt blitzschnell auf dich zu. Der Ring ist sehr kurz: <b>sofort ausweichen!</b>'],
 poison:['Vergiftet!','Gift kostet dich jede halbe Sekunde Leben, mehr als Brennen. Ein <b>Heiltrank</b> heilt dich davon.'],
 drain:['Schattenhand!','Treffer aus dem Schattenschlund saugen dir Ausdauer ab. Teil sie dir gut ein!'],
 tower:['Der Abgrund','Kämpfe Raum für Raum tiefer. Deine Leben bleiben zwischen den Räumen erhalten, nach jedem Sieg heilst du nur ein bisschen. Alle 5 Räume gibt es eine Kiste.'],
 arm:['Gepanzerter Gegner! 🛡','Leichte Schläge prallen fast ab. Knacke die <b>Rüstung</b> mit <b>schweren Schlägen</b> oder deinem <b>Spezial</b> – danach ist der Gegner kurz betäubt!'],
 elite:['Elite-Gegner!','Goldene Gegner sind viel stärker, geben aber doppelte Beute und eine Kiste.']};
function tip(k){S.tips.add(k);if(!F||F.auto)return;F.paused=true;const el=$('#ftip');el.hidden=false;el.innerHTML=`<div><b class="t">${TIPS[k][0]}</b>${TIPS[k][1]}<button class="go" id="tipOk" style="width:100%;margin-top:12px">Verstanden</button></div>`}
function bgScene(w){const W=WORLDS[w];const deco=[
 `<path d="M30 176 l10 -30 l12 30Z M330 176 l14 -40 l14 40Z" fill="#4a3d30"/><path d="M0 120 Q60 100 120 118 L120 176 L0 176Z M300 130 Q360 110 420 126 L420 176 L300 176Z" fill="#2a221c" opacity=".7"/>`,
 `<path d="M0 130 Q80 100 160 126 L160 176 L0 176Z M260 120 Q340 96 420 122 L420 176 L260 176Z" fill="#2a0c06" opacity=".8"/><ellipse cx="80" cy="214" rx="50" ry="6" fill="#ff6a2b" opacity=".8"/><ellipse cx="330" cy="220" rx="40" ry="5" fill="#ffb020" opacity=".7"/><circle cx="360" cy="70" r="40" fill="#ff6a2b" opacity=".12"/>`,
 `<path d="M0 126 Q70 96 150 122 L150 176 L0 176Z M270 118 Q350 92 420 120 L420 176 L270 176Z" fill="#cdefff" opacity=".15"/><path d="M20 176 l10 -40 l10 40Z M44 176 l7 -26 l7 26Z M350 176 l12 -50 l12 50Z" fill="#cdefff" opacity=".7"/>`,
 `<path d="M0 126 Q70 96 150 122 L150 176 L0 176Z M270 118 Q350 92 420 120 L420 176 L270 176Z" fill="#c77dff" opacity=".12"/><path d="M24 176 l12 -46 l12 46Z M352 176 l10 -38 l10 38Z M372 176 l7 -24 l7 24Z" fill="#c77dff" opacity=".8"/><circle cx="60" cy="80" r="30" fill="#c77dff" opacity=".1"/>`,
 `<path d="M0 126 Q70 96 150 122 L150 176 L0 176Z M270 118 Q350 92 420 120 L420 176 L270 176Z" fill="#1f4a1c" opacity=".7"/><path d="M30 176 q4 -30 -6 -34 q22 -4 18 34Z M350 176 q4 -40 -8 -44 q28 -4 22 44Z" fill="#e05a5a"/><circle cx="24" cy="144" r="3" fill="#fff"/><circle cx="346" cy="138" r="4" fill="#fff"/><circle cx="200" cy="60" r="50" fill="#9be36a" opacity=".07"/>`,
 `<path d="M0 126 Q70 96 150 122 L150 176 L0 176Z M270 118 Q350 92 420 120 L420 176 L270 176Z" fill="#000" opacity=".5"/><circle cx="330" cy="60" r="24" fill="#d8ccff" opacity=".25"/><circle cx="330" cy="60" r="16" fill="#efe8ff" opacity=".35"/><path d="M20 176 l6 -60 l6 60Z M370 176 l5 -50 l5 50Z" fill="#2a2040"/>`][w%6];
 return `<defs><linearGradient id="sk${w}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${W.bg[0]}"/><stop offset="1" stop-color="${W.bg[1]}"/></linearGradient><radialGradient id="lt${w}" cx=".5" cy=".9" r=".7"><stop offset="0" stop-color="${W.acc}" stop-opacity=".35"/><stop offset="1" stop-color="${W.acc}" stop-opacity="0"/></radialGradient></defs>
 <rect x="-20" y="-220" width="440" height="680" fill="url(#sk${w})"/><rect x="-20" y="-220" width="440" height="680" fill="url(#lt${w})"/><path d="M-20 0 H420 V22 L370 40 L345 18 L300 44 L270 16 L230 36 L200 14 L160 40 L120 18 L80 38 L40 16 L-20 30Z" fill="${W.fl}"/>
 ${arenaBack(w)}${deco}${arenaFloor(w)}${ambient(w)}${arenaFront(w)}`}
function arenaBack(w){const W=WORLDS[w],a=W.acc;
 const far=`<path d="M-20 150 L20 96 L48 120 L90 70 L130 112 L170 84 L210 120 L250 78 L292 116 L330 66 L372 104 L420 80 V176 H-20Z" fill="${shade(W.bg[0],-.35)}" opacity=".85"/>`;
 const mid=[[22,50,26],[378,40,30]].map(([x,y,wd])=>`<g opacity=".9"><path d="M${x-wd/2} 176 L${x-wd/2+4} ${y} L${x+wd/2-4} ${y} L${x+wd/2} 176Z" fill="url(#pl${w})"/><rect x="${x-wd/2-5}" y="${y-8}" width="${wd+10}" height="10" rx="2" fill="${shade(W.fl,.15)}"/><rect x="${x-wd/2-4}" y="166" width="${wd+8}" height="10" rx="2" fill="${shade(W.fl,.1)}"/></g>`).join('');
 const rays=[90,170,250,320].map((x,i)=>`<path class="ray" style="animation-delay:-${i*1.3}s" d="M${x} -20 L${x+26} -20 L${x+70} 180 L${x+10} 180Z" fill="url(#ry${w})"/>`).join('');
 const torch=x=>`<g transform="translate(${x} 92)"><circle r="40" fill="url(#tg${w})" class="tglow"/><rect x="-3" y="0" width="6" height="22" rx="2" fill="#3a2616"/><path d="M-6 0 h12 l-2 4 h-8Z" fill="#5a3a1e"/><g class="flame"><path d="M0 -22 Q8 -8 5 -1 Q0 3 -5 -1 Q-8 -8 0 -22Z" fill="#ff8a1a"/><path d="M0 -14 Q4 -6 2.5 -1 Q0 1 -2.5 -1 Q-4 -6 0 -14Z" fill="#ffe08a"/></g></g>`;
 return `<defs><linearGradient id="pl${w}" x1="0" x2="1"><stop offset="0" stop-color="${shade(W.fl,.25)}"/><stop offset=".45" stop-color="${shade(W.fl,.05)}"/><stop offset="1" stop-color="${shade(W.fl,-.45)}"/></linearGradient>
 <linearGradient id="ry${w}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(a,.5)}" stop-opacity=".28"/><stop offset="1" stop-color="${a}" stop-opacity="0"/></linearGradient>
 <radialGradient id="tg${w}"><stop offset="0" stop-color="#ffb35a" stop-opacity=".55"/><stop offset="1" stop-color="#ff6a1a" stop-opacity="0"/></radialGradient>
 <linearGradient id="fl${w}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(W.fl,.18)}"/><stop offset="1" stop-color="${shade(W.fl,-.55)}"/></linearGradient>
 <radialGradient id="vg${w}" cx=".5" cy=".55" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs>
 ${far}${rays}${mid}${torch(22)}${torch(378)}`}
function arenaFloor(w){const W=WORLDS[w];let g='';for(let i=-6;i<=6;i++)g+=`<path d="M${200+i*20} 176 L${200+i*70} 256" stroke="${shade(W.fl,.3)}" stroke-width="1.2" opacity=".35"/>`;
 for(const y of [186,200,220,246])g+=`<path d="M-20 ${y} H420" stroke="${shade(W.fl,.3)}" stroke-width="1" opacity="${(.15+(y-176)/300).toFixed(2)}"/>`;
 const st=[[60,204,9],[330,212,12],[140,236,7],[270,240,10],[18,232,14]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.45}" fill="${shade(W.fl,-.4)}"/><ellipse cx="${x-r*.2}" cy="${y-r*.15}" rx="${r*.6}" ry="${r*.22}" fill="${shade(W.fl,.3)}" opacity=".5"/>`).join('');
 return `<rect x="-20" y="176" width="440" height="80" fill="url(#fl${w})"/>${g}${st}<path d="M-20 176 H420" stroke="${W.acc}" stroke-width="3" opacity=".55"/><ellipse cx="200" cy="200" rx="230" ry="26" fill="${W.acc}" opacity=".08"/>`}
function arenaFront(w){const W=WORLDS[w];return `<g class="fog" opacity=".5"><ellipse cx="60" cy="210" rx="120" ry="14" fill="${shade(W.bg[1],.25)}" opacity=".35"/><ellipse cx="320" cy="214" rx="140" ry="16" fill="${shade(W.bg[1],.25)}" opacity=".3"/></g><path d="M-20 256 L-20 200 Q10 190 26 210 Q40 196 52 214 L60 256Z M420 256 L420 196 Q392 188 378 206 Q364 194 352 214 L346 256Z" fill="${shade(W.fl,-.6)}"/><rect x="-20" y="-220" width="440" height="680" fill="url(#vg${w})" pointer-events="none"/>`}
/* ================= Shop (TESTMODUS – kein echtes Geld) ================= */
const today=()=>new Date().toDateString();
const adsLeft=()=>{if(S.ads.d!==today())S.ads={d:today(),n:0};return 3-S.ads.n};
const cpm=()=>{try{return Math.max(1,incPS()*60)}catch(e){return 1}};
const sack=()=>Math.max(Math.round(400*(1+S.w*1.5)),Math.round(cpm()*4));
const PASS=Array.from({length:20},(_,i)=>{const l=i+1;return{l,f:l%5===0?['chest',l>=15?'gold':'eisen']:l%2?['coins',120*l]:['pot',1],p:l%5===0?['chest',l===20?'kristall':'gold']:l%2?['gems',15]:['coins',250*l]}});
const passLv=()=>Math.min(20,Math.floor(S.pass.xp/10));
function passXp(n){}
const rwName=r=>r[0]==='coins'?fmt(r[1])+'<i class="co"></i>':r[0]==='gems'?r[1]+' '+ic('gem'):r[0]==='pot'?r[1]+'× '+ic('potion'):ic('chest')+' '+CT[r[1]].n;
function giveRw(r,src){if(r[0]==='coins')S.coins+=r[1];else if(r[0]==='gems')S.gems+=r[1];else if(r[0]==='pot')S.potions+=r[1];else{chest(src,r[1]);return true}sfx.coin();return false}
const GSHOP=[
 {id:'sack',n:'Münzsack',d:()=>`${fmt(sack())}<i class="co"></i> sofort`,p:50,ic:'coin'},
 {id:'pots',n:'3 Heiltränke',d:()=>'Für schwere Bosse',p:30,ic:'potion'},
 {id:'boost',n:'Turbo-Miner',d:()=>Date.now()<S.boost?`Läuft noch ${Math.ceil((S.boost-Date.now())/60000)} Min`:'2× Erz für 30 Minuten',p:40,ic:'bolt'},
 {id:'c_eisen',n:'Eisen-Kiste',d:()=>'Gute Chance auf Ausrüstung',p:60,ic:'chest'},
 {id:'c_gold',n:'Gold-Kiste',d:()=>'Seltene Teile garantiert',p:150,ic:'chest'},
 {id:'c_kristall',n:'Kristall-Kiste',d:()=>'Mind. episch + Begleiter-Chance',p:400,ic:'chest'},
 {id:'egg',n:'Begleiter-Ei',d:()=>PETS.some(p=>!S.pets[p.id])?'Ein neuer Begleiter schlüpft':'Du hast alle Begleiter!',p:300,ic:'star'}];
const PACKS=[[80,'0,99 €'],[500,'4,99 €',' +25 % extra'],[1200,'9,99 €',' Beliebt!'],[6500,'49,99 €',' Bester Wert']];
function vShop(){const al=adsLeft(),pl=passLv();
 const seg=`<div class="seg" style="grid-template-columns:1fr 1fr">${[['kis','Kisten & Gratis','chest'],['kri','Kristall-Laden','gem']].map(([id,nm,i])=>`<button data-stb="${id}" class="${stab===id?'on':''}">${ICO[i]}<span>${nm}</span>${id==='kis'&&(adsLeft()>0||chCount()>0)?'<i class="dot hot"></i>':''}</button>`).join('')}</div>`;
 if(stab==='kis')return seg+`${chestCard()}
 <div class="card"><div class="sec"><h3>${ic('bolt')} Gratis-Belohnung</h3><span class="mut">${al}/3 heute</span></div>
 <div class="mut" style="font-size:13px;margin:4px 0 8px">${S.noAds?'Werbefrei aktiv: Belohnung sofort abholen.':'Kurzes Video ansehen und Belohnung bekommen.'}</div>
 <div class="row" style="gap:8px"><button class="go" data-ad="sack" style="flex:1" ${al?'':'disabled'}>${S.noAds?'':'▶ '}${fmt(Math.round(sack()/2))}<i class="co"></i></button><button class="go" data-ad="gems" style="flex:1" ${al?'':'disabled'}>${S.noAds?'':'▶ '}5 ${ic('gem')}</button><button class="go" data-ad="chest" style="flex:1" ${al?'':'disabled'}>${S.noAds?'':'▶ '}${ic('chest')}</button></div></div>`;
 return seg+`<div class="testbar">🧪 <b>Testmodus:</b> Hier wird kein echtes Geld abgebucht. Alle Käufe sind nur zum Ausprobieren.</div>
 <div class="card gemhead"><span class="gbig">${ICO.gem}</span><div><div class="mut" style="font-size:13px">Deine Kristalle</div><b class="num" style="font-size:30px">${fmt(S.gems)}</b></div><div class="mut" style="font-size:12px;flex:1;text-align:right">Gratis aus Aufträgen (+3)<br>und Erfolgen (+10)</div></div>
 ${S.starter?'':`<div class="card offer"><div class="ribbon">Einmaliges Angebot</div><div class="row" style="flex-wrap:nowrap;gap:10px;align-items:center"><div style="width:78px;flex:none">${golemSVG('obsidian',{},0)}</div><div style="flex:1"><h3 style="margin:0">Starter-Paket</h3><div style="font-size:13px">300 ${ic('gem')} · Obsidian-Skin · Gold-Kiste · 5 Heiltränke</div></div></div><button class="go big-btn" data-buy="starter" style="margin-top:8px">2,99 € <span class="tst">TEST</span></button></div>`}
 <div class="card"><h3>${ic('gem')} Mit Kristallen kaufen</h3><div class="gshop">${GSHOP.map(g=>`<button data-g="${g.id}" ${S.gems<g.p||(g.id==='egg'&&!PETS.some(p=>!S.pets[p.id]))||(g.id==='boost'&&Date.now()<S.boost)?'disabled':''}><span class="gi">${ICO[g.ic]}</span><b>${g.n}</b><small class="mut">${g.d()}</small><span class="gp">${g.p} ${ic('gem')}</span></button>`).join('')}</div></div>
 <div class="card"><h3>${ic('gem')} Kristalle kaufen</h3><div class="gshop">${PACKS.map(([n,pr,x],i)=>`<button data-pack="${i}"><span class="gi" style="transform:scale(${1+i*.15})">${ICO.gem}</span><b>${fmt(n)} Kristalle</b><small class="mut">${x||'&nbsp;'}</small><span class="gp">${pr} <span class="tst">TEST</span></span></button>`).join('')}</div>
 ${S.noAds?'<div class="tag" style="margin-top:8px">Werbefrei ✓</div>':`<button data-buy="noads" style="width:100%;margin-top:8px">🚫 Werbefrei für immer: 3,99 € <span class="tst">TEST</span></button>`}</div>
 <p class="mut" style="font-size:12px;text-align:center;padding:0 12px">Im echten Spiel laufen Käufe über Google Play. Bis dahin ist alles hier ein Test.</p>`}
function testBuy(what,price,cb){const d=modal(`<h2>Testkauf</h2><p><b>${what}</b></p><p>Preis im echten Spiel: <b>${price}</b></p><div class="testbar" style="margin:8px 0">🧪 Testmodus: Es wird <b>kein Geld</b> abgebucht.</div><div class="row" style="gap:8px;flex-wrap:nowrap"><button id="tbNo" style="flex:1">Abbrechen</button><button class="go" id="tbOk" style="flex:1">Kaufen (Test)</button></div>`);
 d.querySelector('#tbNo').onclick=()=>d.remove();d.querySelector('#tbOk').onclick=()=>{d.remove();sfx.buy();confetti(40);cb();saveGame(true);render()}}
function adWatch(cb){if(S.noAds){cb();return}let left=5;const d=modal(`<div class="admock"><div class="mut" style="font-size:12px">WERBUNG · Testmodus</div><div style="width:90px;margin:10px auto">${golemSVG(pick(SKINS).id,{},20)}</div><b>Hier läuft später ein echtes Werbevideo.</b><div class="adt num" id="adT">5</div></div><button id="adX" class="big-btn" disabled>Belohnung in 5 s</button>`);
 const iv=setInterval(()=>{if(!d.isConnected){clearInterval(iv);return}left--;d.querySelector('#adT').textContent=Math.max(0,left);const b=d.querySelector('#adX');if(left<=0){clearInterval(iv);b.disabled=false;b.classList.add('go');b.textContent='Belohnung abholen'}else b.textContent=`Belohnung in ${left} s`},(window.__TEST&&window.__TEST.ad)||1000);
 d.querySelector('#adX').onclick=()=>{d.remove();cb()}}
function shopClick(t,ds){
 if(chestClick(t,ds))return true;
 if(ds.ad){if(adsLeft()<1)return true;adWatch(()=>{S.ads.n++;if(ds.ad==='sack'){S.coins+=Math.round(sack()/2);sfx.coin();toast(`+${fmt(Math.round(sack()/2))}<i class="co"></i>`)}else if(ds.ad==='gems'){S.gems+=5;sfx.coin();toast(`${ic('gem')} +5 Kristalle`)}else{const r=Math.random();chest('Gratis-Kiste',r<.1?'gold':r<.4?'eisen':'holz');return}render()});return true}
 if(ds.pack){const [n,pr]=PACKS[+ds.pack];testBuy(fmt(n)+' Kristalle',pr,()=>{S.gems+=n;toast(`${ic('gem')} +${fmt(n)} Kristalle`)});return true}
 if(ds.buy==='starter'){testBuy('Starter-Paket','2,99 €',()=>{S.starter=true;S.gems+=300;S.potions+=5;S.skins.add('obsidian');setTimeout(()=>chest('Starter-Paket','gold'),300)});return true}
 if(ds.buy==='pass'){testBuy('Premium Golem-Pass','4,99 €',()=>{S.pass.prem=true});return true}
 if(ds.buy==='noads'){testBuy('Werbefrei','3,99 €',()=>{S.noAds=true});return true}
 if(ds.pass){const k=ds.pass,x=PASS[+k.slice(1)-1];if(S.pass.got[k]||passLv()<x.l||(k[0]==='p'&&!S.pass.prem))return true;S.pass.got[k]=1;if(!giveRw(k[0]==='f'?x.f:x.p,'Pass-Kiste'))render();return true}
 if(ds.g){const g=GSHOP.find(x=>x.id===ds.g);if(S.gems<g.p)return true;
  if(g.id==='egg'){const np=PETS.filter(p=>!S.pets[p.id]);if(!np.length)return true;S.gems-=g.p;const p=pick(np);givePet(p.id);note('Ein Begleiter ist geschlüpft! 🥚',`<div class="bpic" style="width:110px;margin:0 auto">${petSVG(p.id)}</div><p><b>${p.n}</b> · ${p.k}</p><p class="mut">${p.d(1)}</p>`);confetti(50);return true}
  if(g.id==='boost'&&Date.now()<S.boost)return true;
  S.gems-=g.p;sfx.buy();
  if(g.id==='sack'){S.coins+=sack();toast(`+${fmt(sack())}<i class="co"></i>`)}else if(g.id==='pots')S.potions+=3;else if(g.id==='boost'){S.boost=Date.now()+30*60000;toast(`${ic('bolt')} Turbo-Miner für 30 Minuten!`)}
  else{chest(g.n,g.id.slice(2));return true}
  render();return true}
 return false}
/* ===== Haustier-Arena ===== */
const PAL=[[0,'Bronze','#cd7f32'],[60,'Silber','#c0c8d8'],[150,'Gold','#ffd23a'],[300,'Diamant','#7ad8ff'],[500,'Meister','#ff7aff']];
const paRoll=()=>{const d=dStr();if(!S.pa||S.pa.day!==d)S.pa={day:d,n:0,lp:(S.pa&&S.pa.lp)||0,w:(S.pa&&S.pa.w)||0};return S.pa},paLeft=()=>Math.max(0,5-paRoll().n),paLg=lp=>PAL.filter(x=>lp>=x[0]).pop();
const paStat=(id,lv,hap)=>{const ev=petEvo(lv),k=(1+.2*ev)*(hap?1.15:1);return{hp:Math.round((120+lv*22)*k),atk:Math.round((14+lv*3.2)*k),cr:.08+ev*.04}};
function paModal(){const P=paRoll(),own=PETS.filter(p=>petLv(p.id)),lg=paLg(P.lp),nx=PAL.find(x=>x[0]>P.lp);
 if(!own.length)return note('Haustier-Arena 🏟','<p>Du brauchst zuerst einen Begleiter. Begleiter bekommst du von Bossen oder aus Kisten.</p>','Okay');
 const d=modal(`<h2>🏟 Haustier-Arena</h2><div class="palg" style="--lc:${lg[2]}"><b>Liga: ${lg[1]}</b><small>${P.lp} Punkte${nx?` · ${nx[1]} ab ${nx[0]}`:''}</small><div class="qbar"><i style="width:${nx?Math.min(100,(P.lp-lg[0])/(nx[0]-lg[0])*100):100}%"></i></div></div>
 <p class="mut" style="text-align:center;margin:4px 0 8px">Dein Begleiter kämpft allein! Noch <b>${paLeft()}</b> von 5 Kämpfen heute.</p>
 <div class="papick">${own.map(p=>{const lv=petLv(p.id),st=paStat(p.id,lv,petHappy(p.id));return `<button data-pap="${p.id}" ${paLeft()?'':'disabled'}><span class="pp">${snapImg('pet:'+p.id+(petEvo(lv)?':'+petEvo(lv):''),()=>petSVG(p.id))}</span><b>${p.n} <small>Lv ${lv}</small></b><small>❤ ${st.hp} · ⚔ ${st.atk}${petHappy(p.id)?' · 😊':''}</small></button>`}).join('')}</div>
 <button class="big-btn" id="paX" style="width:100%;margin-top:8px">Zurück</button>`,'pam');
 d.querySelector('#paX').onclick=()=>d.remove();d.querySelectorAll('[data-pap]').forEach(b=>b.onclick=()=>{d.remove();paFight(b.dataset.pap)})}
function paFight(id){const P=paRoll();if(paLeft()<=0)return;P.n++;const lv=petLv(id),me={id,n:PET(id).n,lv,...paStat(id,lv,petHappy(id))},op0=pick(PETS.filter(p=>p.id!==id)),olv=Math.max(1,Math.min(10,lv+Math.round(R(-1.4,1.2)+P.lp/250))),op={id:op0.id,n:'Wilder '+op0.n,lv:olv,...paStat(op0.id,olv,false)};me.max=me.hp;op.max=op.hp;
 const d=modal(`<h2>🏟 ${me.n} gegen ${op.n}</h2><div class="pafield"><div class="paf me"><div class="pahp"><i></i><span></span></div><div class="papic">${petSVG(id)}</div><b>${me.n} · Lv ${me.lv}</b></div><div class="pavs">VS</div><div class="paf op"><div class="pahp"><i></i><span></span></div><div class="papic">${petSVG(op.id)}</div><b>${op.n} · Lv ${op.lv}</b></div></div><div class="palog" id="palog">Los geht's!</div><div id="paend"></div>`,'pam');
 const el=k=>d.querySelector('.paf.'+k),upd=()=>{for(const [k,x] of [['me',me],['op',op]]){const e=el(k);e.querySelector('.pahp i').style.width=Math.max(0,x.hp/x.max*100)+'%';e.querySelector('.pahp span').textContent=Math.max(0,Math.round(x.hp))+' / '+x.max}};upd();
 let turn=Math.random()<.5?0:1;sfx.boss();const step=()=>{if(!d.isConnected)return;const [a,b,ka,kb]=turn?[op,me,'op','me']:[me,op,'me','op'];const cr=Math.random()<a.cr,dmg=Math.round(a.atk*R(.8,1.2)*(cr?1.8:1));b.hp-=dmg;
  const ea=el(ka),eb=el(kb);ea.classList.remove('lunge');void ea.offsetWidth;ea.classList.add('lunge');setTimeout(()=>{eb.classList.remove('hurt');void eb.offsetWidth;eb.classList.add('hurt');const n=document.createElement('span');n.className='padmg'+(cr?' cr':'');n.textContent=(cr?'💥':'-')+dmg;eb.append(n);setTimeout(()=>n.remove(),900);(cr?sfx.heavy:sfx.hit)();upd()},220);
  d.querySelector('#palog').textContent=`${a.n} greift an${cr?' – Volltreffer!':''}`;turn=1-turn;
  if(b.hp<=0)return setTimeout(()=>end(a===me),700);setTimeout(step,window.__TEST?120:900)};setTimeout(step,window.__TEST?100:900);
 function end(win){const c=win?Math.max(Math.round(150*(1+S.w*.8)*(1+lv*.1)),Math.round(cpm()*1.5)):Math.round(30*(1+S.w*.5)),g=win?3:0,lp=win?10:2;S.coins+=c;S.gems+=g;P.lp+=lp;if(win){P.w++;cnt('pawin')}const lg0=paLg(P.lp-lp),lg1=paLg(P.lp);if(win){confetti(50);sfx.win&&sfx.win()}else sfx.bounce();
  d.querySelector('#paend').innerHTML=`<div class="pares ${win?'w':'l'}"><b>${win?'🏆 Gewonnen!':'💥 Verloren'}</b><span>+${fmt(c)}<i class="co"></i>${g?` +${g} ${ic('gem')}`:''} · +${lp} Liga-Punkte</span>${lg1!==lg0?`<b style="color:${lg1[2]}">⬆ Aufstieg in Liga ${lg1[1]}!</b>`:''}</div><div class="row" style="gap:8px;margin-top:8px;flex-wrap:nowrap"><button id="paB2" style="flex:1">Zur Arena</button><button class="go" id="paOk" style="flex:1">Fertig</button></div>`;
  d.querySelector('#paOk').onclick=()=>{d.remove();render()};d.querySelector('#paB2').onclick=()=>{d.remove();render();paModal()}}}
/* ===== Golem-Basis ===== */
const FURN=[['fackel','🔥','Fackeln',800,0,[8,30]],['teppich','🟥','Teppich',1500,0,[50,86]],['erz','💎','Erzhaufen',3000,0,[14,78]],['regal','📚','Bücherregal',6000,0,[86,40]],['banner','🚩','Banner',0,25,[30,18]],['brunnen','⛲','Kristallbrunnen',0,40,[84,76]],['thron','👑','Thron',15000,0,[50,40]],['amboss','⚒','Gold-Amboss',40000,0,[22,60]]];
const furnN=()=>FURN.filter(f=>(S.furn2||{})[f[0]]).length,furnB=()=>1+.01*furnN();
function baseModal(){const own=S.furn2||{},tr=S.troph||{};
 const d=modal(`<h2>🏠 Golem-Basis</h2><div class="base"><div class="bwall2"></div><div class="bshelf">${WORLDS.slice(0,DGN).map((W,i)=>tr[i]?`<span title="${W.boss[0]}">${monSVG({type:W.boss[1],c:W.boss[2]})}</span>`:'').join('')||'<small class="mut">Trophäen-Regal – noch leer</small>'}</div>${FURN.map(f=>own[f[0]]?`<span class="bf bf-${f[0]}" style="left:${f[5][0]}%;top:${f[5][1]}%">${f[1]}</span>`:'').join('')}<div class="bgol">${snapImg('gt:'+(S.golem||'granit')+'|'+S.skin,()=>golemSVG())}</div></div>
 <p class="mut" style="text-align:center;font-size:12px;margin:6px 0">Jedes Möbel: <b style="color:#ffd23a">+1 % Münzen</b> in Mine & Dungeons (jetzt +${furnN()} %)</p>
 <div class="bshop">${FURN.map(f=>{const h=own[f[0]];return `<button data-furn="${f[0]}" ${h||(f[3]&&S.coins<f[3])||(f[4]&&S.gems<f[4])?'disabled':''} class="${h?'own':''}"><span>${f[1]}</span><b>${f[2]}</b><small>${h?'✓ steht':f[3]?fmt(f[3])+'<i class="co"></i>':f[4]+' '+ic('gem')}</small></button>`}).join('')}</div><button class="big-btn" id="bsX" style="width:100%;margin-top:8px">Zurück</button>`,'basem');
 d.querySelector('#bsX').onclick=()=>{d.remove();render()};d.querySelectorAll('[data-furn]').forEach(b=>b.onclick=()=>{const f=FURN.find(x=>x[0]===b.dataset.furn);if(!f||own[f[0]])return;if(f[3]){if(S.coins<f[3])return;S.coins-=f[3]}else{if(S.gems<f[4])return;S.gems-=f[4]}S.furn2=S.furn2||{};S.furn2[f[0]]=1;cnt('furn');sfx.buy();confetti(30);toast(`${f[1]} ${f[2]} aufgestellt! +1 % Münzen`);d.remove();baseModal()})}
function petCard(){return `<div class="card"><h3>${ic('star')} Begleiter</h3><div class="mut" style="font-size:13px;margin:2px 0 8px">Kämpft an der Seite von ${GN()}.</div><div class="pets">${PETS.filter(p=>petLv(p.id)).map(p=>{const lv=petLv(p.id),on=S.pet===p.id;
 const ev_=petEvo(lv);return lv?`<div class="pt ${on?'on':''} ${ev_?'evo'+ev_:''}"><div class="pic">${snapImg('pet:'+p.id+(ev_?':'+ev_:''),()=>petSVG(p.id))}${ev_?`<span class="pevb">${'★'.repeat(ev_)}</span>`:''}</div><div><b>${p.n} <span class="mut">Lv ${lv}</span>${ev_?` <span class="evt">★ ${EVON[ev_]}</span>`:''}</b><div class="mut" style="font-size:12px">${p.k}</div><div style="font-size:13px;margin-top:2px">${p.d(lv)}</div><div class="pevo">${[[5,1],[10,2]].map(([l,e])=>`<span class="${lv>=l?'ok':''}" title="${PEVO[e]}">${lv>=l?'★':'☆'} Lv ${l}: ${EVON[e]}</span>`).join('')}</div>${ev_?`<div class="mut" style="font-size:11px;color:#ffd23a">✨ ${PEVO[ev_]}</div>`:''}${on?petMoodRow(p.id):''}<div class="row" style="margin-top:6px;gap:6px"><button data-pet="${p.id}" style="min-height:36px;padding:4px 12px" ${on?'disabled':''}>${on?'Dabei':'Mitnehmen'}</button>${lv<10?`<button class="go" data-petup="${p.id}" data-cost="${petCost(p.id)}" style="min-height:36px;padding:4px 12px">Lv ${lv+1}: ${fmt(petCost(p.id))}<i class="co"></i></button>`:'<span class="mut">Max!</span>'}</div></div></div>`
 :''}).join('')||'<p class="mut">Noch kein Begleiter. Besiege Bosse oder öffne Kisten!</p>'}</div>${PETS.some(p=>!petLv(p.id))?`<div class="mut" style="font-size:12px;margin:10px 0 6px">Noch zu finden (Boss oder Ei aus Kiste):</div><div class="plk">${PETS.filter(p=>!petLv(p.id)).map(p=>`<div class="plt"><div class="pic">${snapImg('pet:'+p.id,()=>petSVG(p.id))}</div><b>${p.n}</b><small>🔒 ${p.un.tw?'Abgrund '+p.un.tw:WORLDS[p.un.b].boss[0]}</small></div>`).join('')}</div>`:''}</div>`}
function petMoodRow(id){const m=petMood(id),cd=Math.max(0,1800000-(Date.now()-(m.s||0))),fc=Math.round(80*(1+S.w*1.2));return `<div class="pmood"><div class="pmh">${Array.from({length:5},(_,i)=>`<i class="${m.m>=(i+1)*20?'on':''}">❤</i>`).join('')}<small>${m.m>=60?'😊 Glücklich: +15 % Kraft im Kampf':m.m>=30?'🙂 Zufrieden':'😢 Traurig – kümmere dich um mich!'}</small></div><div class="row" style="gap:6px;margin-top:4px"><button class="pmb" data-pstroke="${id}" ${cd?'disabled':''}>🤚 ${cd?'in '+Math.ceil(cd/60000)+' Min.':'Streicheln'}</button><button class="pmb" data-pfeed="${id}" data-cost="${fc}">🍖 Füttern ${fmt(fc)}<i class="co"></i></button></div></div>`}
function petLove(id,n,el){const m=petMood(id);m.m=Math.min(100,m.m+n);sfx.reveal(2);buzz(25);const pic=document.querySelector('.pt.on .pic');if(pic){pic.classList.remove('pet-love');void pic.offsetWidth;pic.classList.add('pet-love');for(let i=0;i<5;i++){const h=document.createElement('span');h.className='pheart';h.textContent='❤';h.style.left=(20+Math.random()*60)+'%';h.style.animationDelay=(i*.12)+'s';pic.append(h);setTimeout(()=>h.remove(),1400)}}setTimeout(render,900)}
function givePet(id){if(S.pets[id])return false;S.pets[id]=1;if(!S.pet)S.pet=id;return true}
let TRAIN=false,RUSH=null;
const rushList=()=>Object.keys(S.troph||{}).map(Number).sort((a,b)=>a-b);
function rushModal(){const L=rushList(),done=S.br&&S.br.day===dStr(),best=(S.br&&S.br.best)||0;
 const d=modal(`<div class="rushh"><div class="rushc">👑</div><h2>Boss-Rush</h2><p class="mut">Alle Bosse, die du schon besiegt hast – hintereinander! Zwischen den Kämpfen heilst du nur 30 %.</p></div>
 <div class="rushl">${L.map((x,i)=>`<div><span>${i+1}</span>${monSVG({type:WORLDS[x].boss[1],c:WORLDS[x].boss[2]})}<small>${WORLDS[x].boss[0]}</small></div>`).join('')}</div>
 <div class="rushrw">🎁 Pro Boss: Münzen & Kristalle · Alle geschafft: <b>${CT.drachen.n}</b>${done?'<br><span style="color:#ffb03a">Heute schon gespielt – jetzt nur noch zum Üben (ohne Beute).</span>':''}</div>
 <p class="mut" style="text-align:center;font-size:12px;margin:4px 0">Rekord: ${best}/${L.length} Bosse</p>
 <button class="go big-btn" id="rsGo" style="width:100%" ${L.length<2?'disabled':''}>${L.length<2?'🔒 Besiege mindestens 2 Endbosse':'⚔ Boss-Rush starten'}</button><button class="big-btn" id="rsX" style="width:100%;margin-top:8px">Zurück</button>`,'rushm');
 d.querySelector('#rsX').onclick=()=>d.remove();d.querySelector('#rsGo').onclick=()=>{if(L.length<2)return;d.remove();RUSH={list:L,i:0,hp:null,won:0,rw:!done,c:0,g:0};if(!done)S.br={day:dStr(),best};cnt('rush');rushNext()}}
function rushNext(){RUSH.go=true;try{startFight(false,false,false,false,false)}finally{RUSH.go=false}if(F){big('BOSS '+(RUSH.i+1)+'/'+RUSH.list.length,'#ffd23a')}}
function rushResult(f){const R_=RUSH;if(!R_)return render();const d=R_.list[R_.i],mx=f.P.max;
 if(f.win){R_.won++;if(R_.rw){const c=Math.max(Math.round(300*(1+d*1.2)*(1+S.w*.3)),Math.round(cpm()*(2+d*.3))),g=5+d;S.coins+=c;S.gems+=g;R_.c+=c;R_.g+=g}R_.hp=Math.min(mx,Math.max(0,f.P.hp)+mx*.3);R_.i++;
  if(R_.i<R_.list.length){const nx=R_.list[R_.i];const dd=modal(`<h2>👑 ${WORLDS[d].boss[0]} besiegt!</h2><p style="text-align:center">${R_.won}/${R_.list.length} geschafft${R_.rw?` · bisher +${fmt(R_.c)}<i class="co"></i> +${R_.g} ${ic('gem')}`:''}</p><div class="rushnx"><small>Nächster Boss</small>${monSVG({type:WORLDS[nx].boss[1],c:WORLDS[nx].boss[2]})}<b>${WORLDS[nx].boss[0]}</b></div><div class="xpb hpb"><i style="width:${R_.hp/mx*100}%"></i><span>❤️ ${fmt(Math.round(R_.hp))} / ${fmt(mx)} (+30 % geheilt)</span></div><button class="go big-btn" id="rsN" style="width:100%;margin-top:8px">Weiter ⚔</button><button class="big-btn" id="rsQ" style="width:100%;margin-top:8px">Aufhören & Beute nehmen</button>`,'rushm');sfx.win&&sfx.win();confetti(40);
   dd.querySelector('#rsN').onclick=()=>{dd.remove();rushNext()};dd.querySelector('#rsQ').onclick=()=>{dd.remove();rushEnd(false)};return}
  return rushEnd(true)}
 rushEnd(false)}
function rushEnd(all){const R_=RUSH;RUSH=null;S.br=S.br||{day:dStr(),best:0};S.br.best=Math.max(S.br.best||0,R_.won);render();
 note(all?'👑 Boss-Rush geschafft!':'Boss-Rush vorbei',`<p style="text-align:center;font-size:18px"><b>${R_.won}/${R_.list.length}</b> Bosse besiegt</p>${R_.rw?`<p style="text-align:center">+${fmt(R_.c)}<i class="co"></i> · +${R_.g} ${ic('gem')}${all?'<br><b style="color:#ffd23a">+ Drachenkiste!</b>':''}</p>`:'<p class="mut" style="text-align:center">Übungslauf – keine Beute.</p>'}`,'Super!',()=>{if(all&&R_.rw)chest('Boss-Rush','drachen')});if(all){confetti(120);cnt('rushwin')}}
function startTraining(){TRAIN=true;try{startFight(false,false,false,false,false)}finally{TRAIN=false}if(F){F.train=true;F.trainT0=Date.now();const sw=$('.swrap');if(sw)sw.insertAdjacentHTML('beforeend','<div class="trc"><span>🛡 <b id="trP">0</b></span><span>💨 <b id="trD">0</b></span><span>❌ <b id="trW">0</b></span></div><div class="trcoach" id="trC"></div>');
  const iv=setInterval(()=>{if(!F||!F.train){clearInterval(iv);return}const st=F.stat||{},E=F.E,c=$('#trC');$('#trP').textContent=st.perf||0;$('#trD').textContent=st.dok||0;$('#trW').textContent=st.wrong||0;
   if(!c)return;let t='',cl='';if(E.st==='wind'&&E.cur){const k=E.cur.k;if(k==='f'){t='Finte! Nicht reagieren';cl='f'}else if(DODGE(k)){t=S.one!==false?'💨 AUSWEICHEN!':E.cur.dir==='u'?'⬆ SPRINGEN!':'⬅ ZURÜCK!';cl=E.cur.dir==='u'?'u':'b'}else{t='🛡 BLOCKEN!';cl='k'}}else if(E.st==='stun'){t='⚔ KONTER!';cl='c'}
   c.textContent=t;c.className='trcoach'+(t?' on '+cl:'')},90)}}
function trainResult(f){const s=f.stat||{};render();const good=(s.perf||0)+(s.dok||0),bad=(s.wrong||0)+Math.round((s.taken||0)/Math.max(1,f.P.max)*10),sc=good/(good+bad||1),gr=good<3?'–':sc>.85?'S':sc>.7?'A':sc>.5?'B':sc>.3?'C':'D',mins=Math.max(1,Math.round((Date.now()-(f.trainT0||Date.now()))/60000));
 if(good>=3){S.trainBest=Math.max(S.trainBest||0,good)}
 note('🎯 Training beendet',`<div class="trgrade g${gr}">${gr}</div><p class="mut" style="text-align:center;margin:0 0 6px">${gr==='–'?'Zu kurz für eine Note':'Deine Note'} · ca. ${mins} Min.</p><div class="twres"><div><span>Perfekt geblockt</span><b>${s.perf||0}</b></div><div><span>Ausgewichen</span><b>${s.dok||0}</b></div><div><span>Falsche Richtung</span><b>${s.wrong||0}</b></div><div><span>Beste Combo</span><b>x${s.maxC||0}</b></div></div><p class="mut">Tipp: Beim ⬅ zurückweichen, beim ⬆ springen. Perfekt blocken = ganz kurz bevor der Ring leer ist.</p>`,'Super')}
function startFight(arena,farm,tower,daily,dung){
 const ps=stats();let en;if(dung&&S.dg.act&&S.dg.act.buf)ps.dmg=Math.round(ps.dmg*(1+S.dg.act.buf));if(dung&&S.dg.act)boonApply(ps);
 if(RUSH&&RUSH.go){const d=RUSH.list[RUSH.i],W=WORLDS[d],idx=Math.max(1,d*7+TIERI[1]+6);en={n:'Boss-Rush: '+W.boss[0],bn:W.boss[0],type:W.boss[1],c:W.boss[2],boss:true,idx,hp:Math.round(eHP(idx)*2.1*(1+RUSH.i*.08)),dmg:Math.round(eDMG(idx)*1.2*(1+RUSH.i*.05)),sc:1.05,dung:true,tw:d,rush:true}}
 else if(TRAIN){en={n:'Trainingsgolem',type:'troll',c:'#8a7a5a',boss:false,idx:6,hp:99999,dmg:1,sc:.85,train:true,tw:0}}
 else if(arena){const sk=pick(SKINS).id,lvl=Math.max(1,S.lvl+Math.round(R(-1,1)));
  const bpw=pick(BPS.filter(b=>b.slot==='waffe'&&(S.bps.has(b.id)||Math.random()<.3)));
  const mo=ORES[Math.min(13,Math.max(0,S.depth-1+Math.round(R(-1,0))))].id;
  const keep=S.id,eq={waffe:makeItem(bpw.id,{[mo]:bpw.min+2},R(.3,.9))};
  if(Math.random()<.8)eq.schild=makeItem(pick(['rundschild','turmschild']),{[mo]:6},.5);
  if(Math.random()<.7)eq.helm=makeItem(pick(['helm','hoerner']),{[mo]:6},.5);
  if(Math.random()<.5)eq.ruestung=makeItem(pick(['brust','platte']),{[mo]:9},.5);
  S.id=keep;
  en={n:pick(NAMES),arena:true,skin:sk,eq,lvl,type:'arena',idx:99,hp:Math.round(ps.dmg*R(40,52)),dmg:Math.round(ps.hp*R(.09,.12)),sc:.8}}
 else if(tower){en=towerFoe(S.tw.floor);en.n=`Tiefe ${S.tw.floor}: ${en.n}`}
 else if(daily){en=dailyFoe()}
 else if(dung){en=dungeonFoe(S.dg.act.kind);if(S.dg.act.enHp){en.hpLeft=S.dg.act.enHp;delete S.dg.act.enHp}}
 else{en=farm?foe(...prevStage()):foe();if(!en.boss&&en.idx>=3&&!tutOn()&&Math.random()<.15){en.elite=true;en.n='Elite-'+en.n;en.hp=Math.round(en.hp*1.8);en.dmg=Math.round(en.dmg*1.3)}}
 en.max=en.hp;if(en.hpLeft){en.hp=Math.min(en.max,en.hpLeft);delete en.hpLeft}en.moves=en.train?{n:3,c:2,h:4,m:1,d:1}:moveSet(en.type,en.idx);if(en.boss)en.moves.x=2;en.spd=SPD[en.type]*(en.spdM||1);
 const wi=tower?en.tower:dung?en.tw:F0w(arena,farm);
 F={arena,farm,tower,daily:!!daily,dung:!!dung,ps,en,wi,t:0,paused:false,ev:[],shake:0,flash:0,hurt:0,hold:0,bigT:-1e9,pet:S.pet?{id:S.pet,lv:petLv(S.pet),next:2500,act:-1e9,hap:petHappy(S.pet)}:null,pots:0,slowU:0,zoom:1,zt:1,zx:200,chain:0,finT:-1e9,stat:{perf:0,dodge:0,maxC:0,taken:0,crit:0,ko:0},phase:'walk',last:performance.now(),
  P:{x:-80,hp:ps.hp,max:ps.hp,sta:100,spent:-1e9,busy:0,stag:0,cdL:0,cdH:0,cdB:0,cdD:0,blockT:-1e9,dodgeT:-1e9,swingT:-1e9,heavyT:-1e9,spinT:-1e9,kb:0,meter:0,combo:0,ko:0,burn:0,frost:0,poison:0,web:null,tick:0,potT:-1e9},
  E:{x:440,st:'walk',t:0,q:[],cur:null,wS:0,kb:0,ph:1,bleed:0,btick:0,bite:0}};
 if(tower&&S.twAuto)F.auto='simple';if(dung&&S.dg.act&&S.dg.act.auto)F.auto='simple';
 if(en.rush){F.rush=true;if(RUSH.hp!==null)F.P.hp=Math.min(F.P.max,Math.max(1,RUSH.hp))}
 if(tower&&S.tw.hp!==null)F.P.hp=Math.min(F.P.max,Math.max(1,S.tw.hp));
 if(dung&&S.dg.act&&S.dg.act.hp!==null)F.P.hp=Math.min(F.P.max,Math.max(1,S.dg.act.hp));
 S.tab='fight';nav();$('#view').innerHTML=fightView();tutHL();$('#view').scrollTop=0;joyBind();arenaFit();
 if(F.auto==='simple'){const sw=$('.swrap');if(sw)sw.insertAdjacentHTML('beforeend','<button id="autoOff" class="autooff">⚡ AUTO · tippen zum Selberkämpfen</button>')}
 if(dung&&S.dg.act){const A=S.dg.act,M=A.mut?MUTS[A.mut]:null;const sw=$('.swrap');if(sw)sw.insertAdjacentHTML('beforeend',`<div class="fbadge"><span style="color:${tierC(A.t)}">${tierN(A.t)}</span> · Raum ${A.f}/${DGF}${M?` · <span style="color:${M.c}">${M.ic} ${M.n}</span>`:''}${A.auto?' · ⚡ Auto':''}</div>`)}
 if(tower&&!S.tips.has('tower'))tip('tower');else if(!S.tips.has('start'))tip('start');else if(S.potions>0&&!S.tips.has('pot'))tip('pot');
 musicStart(wi,en.boss);
 mountF3();
 if(!farm&&!tutOn()){const sw=$('.swrap');if(sw){sw.insertAdjacentHTML('beforeend',`<div class="vs ${en.boss?'boss':''}" id="vsO"><div class="vsl"><div class="vp">${golemSVG()}</div><b>${esc(GN())}</b></div><span class="vsx">VS</span><div class="vsr"><div class="vp">${en.arena?golemSVG(en.skin,en.eq,en.lvl):monSVG(en)}</div><b>${esc(en.n)}</b></div></div>`);tone(180,.4,{type:'sawtooth',vol:.06,slide:2});setTimeout(()=>{const v=$('#vsO');if(v)v.remove()},1700)}}
 requestAnimationFrame(loop)}
const F0w=(arena,farm)=>arena?S.w:(farm?prevStage()[0]:S.w);
const enY=e=>e.arena?98:(230-164*e.sc);
const ecx=()=>F.en.arena?F.E.x+56:F.E.x+70*F.en.sc;
function arenaFit(){const sw=$('.swrap'),sv=sw&&sw.querySelector('svg.scene');if(!sv)return;const f=()=>{if(!sw.isConnected)return;const w=sw.clientWidth,h=sw.clientHeight;if(!w||!h)return;const Hs=Math.max(240,Math.min(440,400*h/w));sv.setAttribute('viewBox',`0 ${(120-Hs/2).toFixed(1)} 400 ${Hs.toFixed(1)}`)};f();if(window.ResizeObserver){const ro=new ResizeObserver(f);ro.observe(sw)}}
function joyBind(){const j=$('#bd'),k=$('#jk');if(!j||!k)return;let id=null,cx=0,cy=0,fired=false,t0=0;
 const reset=()=>{id=null;k.style.transform='';j.classList.remove('hold','fl','fu')};
 j.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();ac&&ac();id=e.pointerId;j.setPointerCapture(id);const r=j.getBoundingClientRect();cx=r.left+r.width/2;cy=r.top+r.height/2;fired=false;t0=performance.now();j.classList.add('hold')});
 j.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;let dx=e.clientX-cx,dy=e.clientY-cy;const l=Math.hypot(dx,dy),m=34;if(l>m){dx*=m/l;dy*=m/l}k.style.transform=`translate(${dx}px,${dy}px)`;
  if(!fired&&l>22){fired=true;if(-dy>Math.abs(dx)*.8){j.classList.add('fu');act('j')}else{j.classList.add('fl');act('d')}}});
 const up=e=>{if(e.pointerId!==id)return;if(!fired&&performance.now()-t0<350)act('d');reset()};j.addEventListener('pointerup',up);j.addEventListener('pointercancel',up)}
function fightView(){const e=F.en,sp=S.skill&&S.skill!=='waffe'&&S.lvl>=SKL[S.skill].lv?[SKL[S.skill].n,SKL[S.skill].d]:SPEC[wclass()];
 return `<div class="fhud"><div><div class="fname"><b>${GN()}</b> <small class="ftitle fr-${S.prof.f}">${titleN()}</small></div><div class="hp"><i id="plB"></i><span class="hpt num" id="plT"></span></div><div class="sta"><i id="plS"></i></div><div class="fx-st" id="pst"></div></div>
 <div><div class="fname r"><b>${esc(e.n)}${e.boss?' <span style="color:var(--hot)">BOSS</span>':''}${e.arena?` <span class="mut">Lv ${e.lvl}</span>`:''}</b></div><div class="hp en"><i id="enB"></i><span class="hpt num" id="enT"></span></div><div class="earm" id="eArm"></div><div class="fx-st" id="est" style="justify-content:flex-end"></div></div></div>
 <div class="swrap"><svg class="scene" viewBox="0 0 400 240"><g id="world"><g id="bg2d">${bgScene(F.wi)}</g>
 <g id="plG" transform="translate(-80 98) scale(.8)">${golemG(S.skin,S.eq,'pl',0,false,S.lvl)}<ellipse id="frz" cx="70" cy="96" rx="62" ry="78" fill="#9fe3ff" opacity="0"/><g id="webO" opacity="0"><path d="M10 40 L130 150 M130 40 L10 150 M70 20 V170 M0 96 H140" stroke="#fff" stroke-width="3" opacity=".9"/><ellipse cx="70" cy="96" rx="40" ry="50" fill="none" stroke="#fff" stroke-width="2.5"/><ellipse cx="70" cy="96" rx="64" ry="78" fill="#ffffff22" stroke="#fff" stroke-width="2"/></g></g>
 ${S.pet?`<g id="petG" transform="translate(-140 190) scale(.62)">${petG(S.pet,'f')}</g>`:''}<ellipse id="gd" cx="0" cy="168" rx="13" ry="54" fill="#55a8ff" opacity="0"/>
 <g id="enG" transform="translate(440 ${enY(e)})"><ellipse id="enGlow" cx="70" cy="100" rx="72" ry="82" fill="#ffc24a" opacity="0"/>${e.elite?'<ellipse cx="70" cy="100" rx="78" ry="88" fill="none" stroke="#ffd23a" stroke-width="5" opacity=".7" class="core"/>':''}<g id="enBody">${e.arena?golemG(e.skin,e.eq,'en',0,false,e.lvl):monG(e.type,e.c)}</g></g>
 <path id="brth" d="" fill="#ff8a2a" opacity="0"/><g id="rock" opacity="0"><circle r="16" fill="#7a6a58" stroke="#3a3026" stroke-width="3"/><path d="M-8 -4 l6 -6 l6 4 M2 6 l5 -3" stroke="#3a3026" stroke-width="2" fill="none"/></g><path id="shock" d="" fill="#cdefff" opacity="0"/>
 <circle id="chg" r="0" fill="#ffd23a" opacity="0" class="chgc"/><g id="fx"></g></g>
 <g id="spv" opacity="0" pointer-events="none"><rect x="-20" y="-220" width="440" height="680" fill="#000" opacity=".55"/>${Array.from({length:22},(_,i)=>{const a=i/22*Math.PI*2;return `<path d="M${(200+Math.cos(a)*130).toFixed(0)} ${(120+Math.sin(a)*130).toFixed(0)} L${(200+Math.cos(a)*260).toFixed(0)} ${(120+Math.sin(a)*260).toFixed(0)}" stroke="#fff" stroke-width="${(1+i%3).toFixed(0)}" opacity=".7"/>`}).join('')}</g>
 <g id="tg" opacity="0"><circle r="25" fill="#0008"/><circle id="tgR" r="24" fill="none" stroke-width="5" stroke-dasharray="151" transform="rotate(-90)"/><circle id="tgBg" r="17"/><text id="tgT" y="7" text-anchor="middle" font-size="20" font-weight="800" fill="#1d0d04"></text></g>
 <text id="combo" x="110" y="34" text-anchor="middle" font-size="18" class="num" fill="#ffc24a" stroke="#000" stroke-width="4" paint-order="stroke"></text>
 <text id="big" x="200" y="118" text-anchor="middle" font-size="40" class="num" fill="#fff" stroke="#000" stroke-width="6" paint-order="stroke" opacity="0"></text>
 <text id="mash" x="110" y="64" text-anchor="middle" font-size="20" class="num" fill="#fff" stroke="#000" stroke-width="5" paint-order="stroke"></text>
 <defs><radialGradient id="vg"><stop offset=".55" stop-color="#ff0000" stop-opacity="0"/><stop offset="1" stop-color="#ff1a1a" stop-opacity=".85"/></radialGradient></defs><rect id="hurtV" x="-20" y="-220" width="440" height="680" fill="url(#vg)" opacity="0" pointer-events="none"/><rect id="flash" x="-20" y="-220" width="440" height="680" fill="#fff" opacity="0" pointer-events="none"/></svg>
 <div id="ftip" class="ftip" hidden></div></div>
 <div class="fspace"></div>
 <div class="fctl${S.one!==false?' one':''}">${S.one!==false?`<button class="fside" id="fSide" aria-label="Knöpfe auf die andere Seite">⇄<small>Seite</small></button>`:''}${S.one!==false?'':`<div class="joyw"><div class="joy" id="bd"><i class="jring"></i><i class="jarr jl">⬅</i><i class="jarr ju">⬆</i><i class="jknob" id="jk"></i><i class="cd"></i></div><small>Ausweichen<br><span class="mut">⬅ zurück · ⬆ springen</span></small></div>`}
 <div class="abtns">${S.one!==false?`<button class="act dge rnd" id="bd" data-a="d"><span>💨</span><small>Ausweichen</small><i class="cd"></i></button>`:''}<button class="act sp rnd" id="bs" data-a="s"><i class="m" id="mB"></i><span>${ic('fire')}</span><small>${sp[0]}</small></button>
 <button class="act hvy rnd" id="bh" data-a="h"><span>${ic('burst')}</span><small>Schwer</small><i class="cd"></i></button>
 <button class="act blk rnd" id="bb" data-a="b"><span>${ic('shield')}</span><small>Block</small><i class="cd"></i></button>
 <button class="act atk rnd big" id="bl" data-a="l"><span>${ic('sword')}</span><small>Leicht</small><i class="chd"><i></i><i></i><i></i></i><i class="cd"></i></button>
 <button class="act pot rnd sm" id="bp" data-a="p"><span>${ic('potion')}<b class="num" id="potN">${S.potions}</b></span><i class="cd"></i></button></div></div>
 <div class="keys">Tastatur: A Leicht · D Schwer · S Block · Leertaste Ausweichen · F Spezial · Q Trank</div>
 <button id="flee" class="fflee" ${tutOn()?'disabled':''} aria-label="Aufgeben">✕</button>`}
function coinFly(){const g=$('#fx');if(!g)return;const e=document.createElementNS(NS,'g');e.innerHTML=Array.from({length:10},(_,i)=>`<circle class="cfly" cx="${(ecx()+R(-20,20)).toFixed(0)}" cy="${R(110,150).toFixed(0)}" r="6" fill="#ffc94a" stroke="#8a5a06" stroke-width="2" style="animation-delay:${(i*.06).toFixed(2)}s;--tx:${(-ecx()+R(330,380)).toFixed(0)}px;--ty:${R(-170,-150).toFixed(0)}px"/>`).join('');g.append(e);setTimeout(()=>e.remove(),1400)}
function fxT(x,y,txt,col,size){const g=$('#fx');if(!g)return;const t=document.createElementNS(NS,'text');t.setAttribute('x',x);t.setAttribute('y',y);t.setAttribute('text-anchor','middle');t.setAttribute('class','fn');t.setAttribute('fill',col);if(size)t.style.fontSize=size+'px';t.textContent=txt;g.append(t);setTimeout(()=>t.remove(),900)}
function slash(bg){const g=$('#fx');if(!g)return;const x=ecx(),el=F.ps.el?EL[F.ps.el.k].c:null,c1=el||(bg?'#ffc24a':'#ffffff'),v=Math.random()<.5,e=document.createElementNS(NS,'g');
 const d=v?`M${x-40} 66 Q${x+26} 118 ${x-18} 198`:`M${x-46} 160 Q${x+4} 70 ${x+30} 86`;
 e.innerHTML=`<path class="slash" d="${d}" stroke="${c1}" stroke-width="${bg?18:10}" fill="none" stroke-linecap="round" opacity=".35"/><path class="slash" d="${d}" stroke="#fff" stroke-width="${bg?7:3.5}" fill="none" stroke-linecap="round"/>${bg?`<circle class="slash" cx="${x-20}" cy="130" r="34" fill="${c1}" opacity=".45"/>`:''}`;g.append(e);setTimeout(()=>e.remove(),320)}
const canFin=()=>F&&F.phase==='fight'&&F.en.hp>0&&F.en.hp/F.en.max<=(F.en.boss?.08:.15)&&!tutOn()&&F.E.st!=='guard';
function slowmo(ms,z,x){if(!F)return;F.slowU=performance.now()+ms;if(z){F.zt=z;F.zx=x||200;setTimeout(()=>{if(F)F.zt=1},ms+150)}}
function big(txt,col){F.bigT=F.t;const b=$('#big');b.textContent=txt;b.setAttribute('fill',col)}
function swingA(t){return t<0?0:t<90?-55*t/90:t<200?-55+140*(t-90)/110:t<380?85-85*(t-200)/180:0}
const at=(t,f)=>F.ev.push({t,f});
const frozen=()=>F.t<F.P.frost;
function loop(now){if(!F||F.phase==='done'||!$('#plG'))return;
 const sub=window.__TEST&&window.__TEST.sub;
 if(sub){F.last=now;for(let i=0;i<sub&&F&&F.phase!=='done';i++){if(F.hold>0)F.hold-=16;else if(!F.paused&&!$('.modal')){F.t+=16;step(16)}if(F.phase==='end'&&F.t-F.endT>(F.tower?450:1200))break}if(!F)return}
 else{const dt=Math.min(100,(now-F.last)*((window.__TEST&&window.__TEST.ts)||1))*(now<F.slowU?.3:1);F.last=now;
 if(F.hold>0)F.hold-=dt;else if(!F.paused&&!$('.modal')){F.t+=dt;step(dt)}}
 document.body.classList.toggle('infight',F.phase!=='done');
 if(!(window.__TEST&&window.__TEST.nodraw))draw();
 if(F.phase==='end'&&F.t-F.endT>(F.tower?450:1200)){F.phase='done';result();return}
 requestAnimationFrame(loop)}
function step(dt){const T=F.t,P=F.P,E=F.E,en=F.en;
 const due=F.ev.filter(v=>T>=v.t);F.ev=F.ev.filter(v=>T<v.t);due.forEach(v=>v.f());
 if(!F||F.phase==='done')return;
 P.sta=Math.min(100,P.sta+dt*(T-P.spent>450?.03:.012)*(frozen()?.5:1)*F.ps.reg);if(F.ps.rgn&&P.hp>0&&P.hp<P.max)P.hp=Math.min(P.max,P.hp+P.max*F.ps.rgn*dt/1000);
 P.kb*=.85;E.kb*=.85;F.shake*=.85;F.flash*=.9;
 const meet=en.arena?224:212;
 if(F.phase==='walk'){const ws=F.tower?.45:.17;P.x=Math.min(88,P.x+dt*ws);E.x=Math.max(meet,E.x-dt*ws);if(P.x>=88&&E.x<=meet){F.phase='fight';E.st='idle';E.t=T+1000;
   if(en.boss&&!F.farm){big(en.n.toUpperCase(),'#ff4b3b');F.shake=14;sfx.boss();buzz(120);E.t=T+1600}else if(en.gold){big('✨ SCHATZ!','#ffd23a');sfx.coin()}else if(en.elite){big('ELITE!','#ffd23a');sfx.boss();if(!S.tips.has('elite'))tip('elite')}if(en.arm){fxT(ecx(),40,'🛡 Gepanzert!','#9fd8ff',18);if(!S.tips.has('arm'))setTimeout(()=>F&&tip('arm'),700)}}return}
 if(F.phase!=='fight')return;
 // Statuseffekte
 if(T>=P.tick){P.tick=T+500;
  if(T<P.burn){const d=Math.max(1,Math.round(P.max*.02));P.hp-=d;fxT(118,150,'-'+d,'#ff9a3a',15);F.stat.taken+=d}
  if(T<P.poison){const d=Math.max(1,Math.round(P.max*.03));P.hp-=d;fxT(124,140,'-'+d,'#9be36a',15);F.stat.taken+=d}
  if(T<E.bleed){const d=Math.max(1,Math.round(F.ps.dmg*.35));en.hp-=d;fxT(ecx()+10,150,'-'+d,'#ff4a5a',15)}}
 if(F.pet&&T>=F.pet.next)petAct();
 if(F.auto&&!F.paused)autoAI();
 if(P.web){if(T>=E.bite){E.bite=T+700;const d=Math.max(1,Math.round(en.dmg*.25));P.hp-=d;F.stat.taken+=d;fxT(140,110,'-'+d,'#ff5d5d',17);F.hurt=.6}
  if(T>=P.web.until){P.web=null}}
 if(en.boss&&E.ph===2&&en.hp<=en.max*.2){E.ph=3;en.spd*=.85;en.moves.r=(en.moves.r||0)+3;big('LETZTE KRAFT!','#ff2a1a');sfx.boss();F.shake=14;F.flash=.5}
 if(en.boss&&E.ph===1&&en.hp<=en.max/2){E.ph=2;en.spd*=.72;en.dmg=Math.round(en.dmg*1.25);en.moves.r=1;big('WÜTEND!','#ff4b3b');sfx.boss();F.shake=10;if(!S.tips.has('rage')){tip('rage');return}}
 if(P.meter>=100&&!S.tips.has('sp')){tip('sp');return}
 if(E.st==='idle'&&T>=E.t)pickMove();
 else if(E.st==='wind'){if(E.cur.k==='f'&&T>=E.wS+E.cur.w*.7){E.st='idle';E.t=T+R(500,900);E.q=[];fxT(ecx(),70,'Finte!','#c77dff',20);if(!S.tips.has('f'))tip('f')}else if(T>=E.t){E.cur.k==='breath'?startBreath():eStrike()}}
 else if(E.st==='breath'){if(T>=E.nb&&E.nt>0){E.nt--;E.nb=T+260;breathTick()}if(T>=E.t){E.st='recover';E.t=T+R(500,800)}}
 else if(E.st==='strike'&&T>=E.t){if(E.q.length){E.cur=E.q.shift();E.st='wind';E.wS=T;E.t=T+E.cur.w;sfx.warn()}else{E.st='recover';E.t=T+R(350,650)}}
 else if(E.st==='recover'&&T>=E.t){E.st='idle';E.t=T+(tutOn()?R(630,1800):R(250,800))*en.spd}
 else if((E.st==='guard'||E.st==='stun')&&T>=E.t){E.st='idle';E.t=T+400}
 if(en.boss&&!F.enr&&en.hp>0&&en.hp<en.max*.5&&!F.train){F.enr=1;en.spd*=.82;en.dmg=Math.round(en.dmg*1.2);big('😡 WÜTEND!','#ff3a3a');F.shake=16;sfx.boss();buzz([60,30,60]);try{screenBurst('#ff3a3a')}catch(e){}const sw=$('.swrap');if(sw)sw.classList.add('enr')}
 if(en.hp<=0)fin(true);else if(P.hp<=0){if(F.ps.last&&!P.lastU){P.lastU=1;P.hp=P.max*.2;big('LETZTER HALT!','#4ab8ff');F.flash=.6;sfx.lvl();sparks(110,120,'#9fd8ff',20)}else fin(false)}}
function autoAI(){const T=F.t,P=F.P,E=F.E,a=k=>act(k);if(F.aiT&&T<F.aiT)return;F.aiT=T+40;
 if(F.auto==='simple'){if(P.web){a('l');return}if(E&&E.st==='wind'&&E.cur&&E.cur.k!=='f'&&E.t-T<320){if(!F.aiW||F.aiW!==E.t){F.aiW=E.t;if(Math.random()<.8){a(DODGE(E.cur.k)?'d':'b');return}}}if(P.hp<P.max*.3&&S.potions>0&&T>(F.aiP||0)){F.aiP=T+4000;a('p');return}if(P.meter>=100){a('s');return}if(P.sta>45&&Math.random()<.3)a('h');else if(P.sta>12)a('l');return}
 if(P.web){a('b');return}if(T<P.ko){a('l');return}if(P.hp<P.max*.33&&S.potions>0&&T>(F.aiP||0)){F.aiP=T+4000;a('p');return}
 if(E.st==='wind'&&E.cur){const left=E.t-T,k=E.cur.k;if(k==='f')return;if(F.aiMiss===undefined)F.aiMiss=Math.random()<(window.__aiMiss??.12);
  if(!F.aiMiss&&left<(DODGE(k)?190:140)&&left>0){a(DODGE(k)?(E.cur.dir==='u'?'j':'d'):'b');F.aiMiss=undefined}return}
 F.aiMiss=undefined;if(E.st==='breath'){a('b');return}
 if(E.st==='guard'){if(P.sta>32)a('h');return}
 if(P.meter>=100){a('s');return}if(P.sta>30)a('l')}
function pickMove(){const T=F.t,E=F.E,en=F.en,m=en.moves;let tot=0;for(const k in m)tot+=m[k];let r=Math.random()*tot,k;for(k in m){if((r-=m[k])<0)break}
 if(k==='g'){E.st='guard';E.t=T+R(1600,2600);sfx.guard();if(!S.tips.has('g'))tip('g');return}
 const w=(tutOn()?950*1.5:840)*en.spd,mk=(kk,ww)=>({k:kk,w:ww,dir:kk==='h'&&!tutOn()&&en.idx>=2&&Math.random()<.45?'u':DODGE(kk)?'b':null});
 if(k==='x')k=BOSSX[en.type]||'h';
 const q=k==='m'?[mk('n',w),mk('h',w*.85)]:k==='d'?[mk('h',w*1.1),mk('h',w*.75)]:k==='r'?[mk('n',w*.9),mk('n',w*.42),mk('n',w*.42),mk('n',w*.42),mk('h',w*.7)]:k==='c'?[mk('n',w),mk('n',w*.5),mk('n',w*.5)]:k==='h'?[mk('h',w*1.2)]:k==='f'?[mk('f',w)]:XN[k]?[mk(k,w*(k==='rock'?1.5:k==='blink'?.62:1.3))]:[mk('n',w)];
 E.cur=q.shift();E.q=q;E.st='wind';E.wS=T;if(T<E.slowU)E.cur={...E.cur,w:E.cur.w*1.3};E.t=T+E.cur.w;sfx.mon(F.en.type,'atk');DODGE(E.cur.k)?sfx.warnH():sfx.warn();
 if(XN[k])fxT(ecx(),20,XN[k]+'!','#ff8a7a',18);else if(k==='r')fxT(ecx(),20,'RASEREI!','#ff4b3b',20);else if(k==='d')fxT(ecx(),20,'Doppelschlag!','#ff8a7a',17);
 const tk=k==='f'?'n':k;if(TIPS[tk]&&!S.tips.has(tk))tip(tk);else if(S.one===false&&E.cur.dir==='u'&&!S.tips.has('jump'))tip('jump')}
function startBreath(){const T=F.t,E=F.E;E.st='breath';E.t=T+1350;E.nb=T;E.nt=5;sfx.special()}
function breathTick(){const T=F.t,P=F.P,en=F.en;
 if(T<P.dodgeT+460+((F&&F.ps&&F.ps.dw)||0)){fxT(150,80,'Ausgewichen!','#9be37a',16);return}
 let d=en.dmg*.45;if(T<P.blockT+520){d*=.2;sfx.block()}else{if(Math.random()<.35)setBurn()}
 d=Math.max(1,Math.round(d));if(F.train)d=Math.min(d,Math.max(0,P.hp-P.max*.2));P.hp-=d;F.stat.taken+=d;P.kb=-6;F.hurt=Math.max(F.hurt,.5);fxT(150,104,'-'+d,'#ff9a3a',18)}
function setBurn(){F.P.burn=F.t+4000;fxT(120,60,'Brennt!','#ff9a3a',18);if(!S.tips.has('burn'))at(F.t+50,()=>tip('burn'))}
function setPoison(){F.P.poison=F.t+5000;fxT(120,60,'Vergiftet!','#9be36a',18);if(!S.tips.has('poison'))at(F.t+50,()=>tip('poison'))}
function setFrost(){F.P.frost=F.t+5000;fxT(120,60,'Eingefroren!','#9fe3ff',18);tone(1800,.4,{type:'sine',vol:.06,slide:.5});if(!S.tips.has('frost'))at(F.t+50,()=>tip('frost'))}
function eStrike(){const T=F.t,E=F.E,P=F.P,en=F.en,k=E.cur.k,hv=DODGE(k);E.st='strike';E.t=T+230;
 let d=en.dmg*(k==='h'?1.8:k==='rock'?2.2:k==='slam'?1.7:k==='blink'?2.4:k==='web'?.3:k==='spore'?.8:1)*R(.9,1.1);
 if(k==='slam'){F.shake=16;sfx.heavy()}
 const wrong=T<P.dodgeT+460+((F&&F.ps&&F.ps.dw)||0)&&hv&&E.cur.dir&&P.ddir!==E.cur.dir;if(wrong){fxT(150,62,E.cur.dir==='u'?'Springen! ⬆':'Zurück! ⬅','#ff6a4a',20);F.stat.wrong=(F.stat.wrong||0)+1}
 if(!wrong&&T<P.dodgeT+460+((F&&F.ps&&F.ps.dw)||0)){F.stat.dok=(F.stat.dok||0)+1;fxT(150,80,P.ddir==='u'&&hv?'Übersprungen!':'Ausgewichen!','#9be37a',19);ghost();if(hv)slowmo(300,1.08,170);P.meter=Math.min(100,P.meter+((hv?20:10)*(F.ps.spm||1)));sfx.dodge();F.stat.dodge++;trk('dodge');giveKo();return}
 const bl=T<P.blockT+520;
 if(bl&&!hv){if(T-P.blockT<=(tutOn()?320:175)){fxT(150,70,'PERFEKT!','#6fd0ff',24);buzz([25,25,50]);slowmo(380,1.12,170);E.st='stun';E.t=T+850;E.q=[];E.kb=22;P.meter=Math.min(100,P.meter+(25)*(F.ps.spm||1));F.shake=5;F.hold=90;sfx.perfect();sparks(140,120,'#9fe3ff',12);F.stat.perf++;trk('perfect');if(F.ps.refl){const rd=Math.round(d);F.en.hp-=rd;F.E.flashT=F.t;fxT(ecx(),60,'💎 Spiegel '+rd,'#9fefff',19)}giveKo();return}
  if(F.ps.refl){const rd=Math.max(1,Math.round(d*F.ps.refl));F.en.hp-=rd;F.E.flashT=F.t;fxT(ecx(),70,'💎 '+rd,'#9fefff',16)}d*=1-F.ps.block;P.meter=Math.min(100,P.meter+(8)*(F.ps.spm||1));fxT(150,82,'Geblockt','#6fd0ff',17);sfx.block();sparks(140,120,'#cfe8ff',6)}
 else if(bl&&hv){d*=.75;fxT(150,70,'Zu stark zum Blocken!','#ff8a7a',16)}
 if(k==='web'){P.web={until:T+3600,need:8,got:0};E.bite=T+700;fxT(120,60,'Gefangen!','#ffffff',20)}
 if(k==='slam')setFrost();
 if(k==='spore')setPoison();
 if(!bl&&!P.web){if(F.wi===8&&Math.random()<.32)setBurn();if(F.wi===7&&Math.random()<.2)setPoison();if(F.wi===9&&Math.random()<.35){P.sta=Math.max(0,P.sta-25);fxT(120,80,'-25 Ausdauer','#b48cff',15)}if(F.wi===1&&Math.random()<.3)setBurn();if(F.wi===2&&Math.random()<.22&&!frozen())setFrost();if(F.wi===4&&Math.random()<.25)setPoison();if(F.wi===5&&Math.random()<.35){P.sta=Math.max(0,P.sta-25);fxT(120,80,'-25 Ausdauer','#b48cff',15);if(!S.tips.has('drain'))at(F.t+50,()=>tip('drain'))}}
 if(F.pet&&F.pet.id==='kiesel')d*=1-(.06+.015*F.pet.lv)*(1+.2*petEvo(F.pet.lv));
 if(F.pet&&F.pet.id==='pieks'&&d>0){const pe=petEvo(F.pet.lv),td=Math.max(1,Math.round(d*(.08+.02*F.pet.lv)*(1+.2*pe)));at(T+120,()=>{if(!F||F.phase!=='fight')return;F.en.hp-=td;F.E.flashT=F.t;F.pet.act=F.t;fxT(ecx(),110,'🦔 '+td,'#ffb06a',16)})}
 if(P.shield){P.shield--;fxT(120,80,P.shield>=0&&P.crys?'💎 Abgefangen!':'☁ Abgefangen!','#e8f4ff',19);sparks(120,120,'#ffffff',12);return}
 d=Math.max(1,Math.round(d));if(F.train)d=Math.min(d,Math.max(0,P.hp-P.max*.2));P.hp-=d;P.combo=0;if(F.rc>=3)fxT(100,46,'Rhythmus weg','#aaa',13);F.rc=0;buzz(d>P.max*.15?[40,20,40]:20);if(F.ps.thorns){const td=Math.max(1,Math.round(d*F.ps.thorns));en.hp-=td;E.flashT=T;fxT(ecx(),120,'🌵 '+td,'#9be37a',15)}P.kb=-16;P.hurtT=T;F.shake=Math.max(F.shake,hv?13:6);F.hurt=1;F.stat.taken+=d;sfx.hurt();buzz(hv?90:45);fxT(150,112,'-'+d,'#ff5d5d',23)}
function petAct(){const T=F.t,P=F.P,E=F.E,en=F.en,pt=F.pet,ev=petEvo(pt.lv),lv=(pt.lv*(1+.2*ev)+ev*2)*(pt.hap?1.15:1);pt.act=T;const nx0=pt.next;
 if(pt.id==='uhu'){pt.next=T+6000*(F.tower?.7:1);E.mark=1+(.4+.06*lv);fxT(ecx(),40,'🦉 Markiert!','#ffb020',16);tone(700,.12,{type:'sine',vol:.05,slide:.6})}
 else if(pt.id==='hops'){pt.next=T+5000*(F.tower?.7:1);const st=Math.round(10+2*lv);P.sta=Math.min(100,P.sta+st);P.meter=Math.min(100,P.meter+6+ev*2);fxT(100,96,'💎 +'+st+' Ausdauer','#7ad8ff',15);sparks(100,130,'#bfefff',8)}
 else if(pt.id==='pieks'){pt.next=1e12}
 else 
 if(pt.id==='funki'){pt.next=T+4500*(F.tower?.7:1);at(T+250,()=>{if(!F||F.phase!=='fight')return;const d=Math.max(1,Math.round(F.ps.dmg*(.6+.1*lv)));en.hp-=d;E.flashT=F.t;sparks(ecx()-20,140,'#ff8a2a',12);fxT(ecx(),128,'🔥 '+d,'#ff9a3a',19);tone(220,.18,{type:'sawtooth',vol:.05,slide:.5});if(Math.random()<.3){E.bleed=F.t+3000;fxT(ecx(),56,'Brennt!','#ff9a3a',16)}})}
 else if(pt.id==='glitzer'){pt.next=T+6000*(F.tower?.7:1);const h=Math.round(P.max*(.04+.006*lv));if(P.hp<P.max){P.hp=Math.min(P.max,P.hp+h);fxT(100,110,'✨ +'+h,'#9be37a',18);sparks(100,130,'#fff6a0',10);tone(900,.15,{type:'sine',vol:.04,slide:1.5})}}
 else if(pt.id==='schnuffel'){pt.next=T+3500*(F.tower?.7:1);at(T+200,()=>{if(!F||F.phase!=='fight')return;const d=Math.max(1,Math.round(F.ps.dmg*(.3+.05*lv)));en.hp-=d;E.flashT=F.t;fxT(ecx(),140,'-'+d,'#ffd6a0',16);sparks(ecx()-24,170,'#c8a080',6)})}
 else if(pt.id==='wolki'){pt.next=T+Math.max(4000,8000-lv*300);P.shield=1;fxT(100,90,'☁ Schild','#e8f4ff',17);sparks(100,120,'#ffffff',10)}
 else if(pt.id==='blubb'){pt.next=T+5000*(F.tower?.7:1);at(T+250,()=>{if(!F||F.phase!=='fight')return;const d=Math.max(1,Math.round(F.ps.dmg*(.3+.06*lv)));en.hp-=d;E.flashT=F.t;E.slowU=F.t+3000;fxT(ecx(),130,'🦑 '+d,'#c8a8ff',18);sparks(ecx()-20,130,'#2a1a4a',12)})}
 else if(pt.id==='drachi'){pt.next=T+5000*(F.tower?.7:1);at(T+300,()=>{if(!F||F.phase!=='fight')return;const d=Math.max(1,Math.round(F.ps.dmg*(1+.15*lv)));en.hp-=d;E.flashT=F.t;fxT(ecx(),120,'🐉 '+d,'#ff8a2a',22);sparks(ecx()-20,130,'#ff6a1a',18);sfx.heavy()})}
 else pt.next=1e12;if(ev&&pt.next<1e11)pt.next=T+(pt.next-T)*(1-.1*ev)}
function giveKo(){F.P.ko=F.t+(tutOn()?1500:950);if(!S.tips.has('ko'))at(F.t+300,()=>{if(F&&F.phase==='fight')tip('ko')})}
function act(k){if(F&&k==='j'){F.ddir='u';k='d'}else if(F&&k==='d'&&F.ddir!=='u_'){const E_=F.E;F.ddir=S.one!==false&&E_&&E_.cur&&E_.cur.dir==='u'&&(E_.st==='wind'||E_.st==='strike')?'u':'b'}if(!F||F.phase!=='fight'||F.paused)return;const T=F.t,P=F.P;
 if(P.web){P.web.got++;P.kb=(P.web.got%2?-6:6);tone(300+P.web.got*60,.06,{type:'square',vol:.05});if(P.web.got>=P.web.need){P.web=null;fxT(120,60,'Befreit!','#9be37a',20);sfx.dodge()}return}
 if(k==='p'){if(F.dung&&S.dg.act&&S.dg.act.nopot){fxT(110,60,'Keine Tränke erlaubt!','#ff8a7a',16);return}if(S.potions<1||T<P.busy||T<P.potT+900)return;S.potions--;F.pots++;P.potT=T;P.busy=T+900;tone(500,.3,{type:'sine',vol:.08,slide:2});
  at(T+650,()=>{const h=Math.round(P.max*(F.ps.potH||.35));P.hp=Math.min(P.max,P.hp+h);P.burn=0;P.frost=0;P.poison=0;fxT(110,120,'+'+h,'#7ee08a',24);sparks(110,120,'#7ee08a',14);sfx.lvl()});return}
 if(k==='s'){if(P.meter<100||T<P.busy)return;P.meter=0;F.flash=1;F.spT=T;slowmo(450,1.18,P.x+60);ring(P.x+60,130,'#ffd23a',70,10);const c=wclass(),sk=S.skill&&S.skill!=='waffe'&&S.lvl>=SKL[S.skill].lv?S.skill:null;big((sk?SKL[sk].n:SPEC[c][0]).toUpperCase()+'!','#ffc24a');sfx.special();trk('special');buzz(60);F.stat.sp=(F.stat.sp||0)+1;
  if(sk==='beben'){P.busy=T+800;P.heavyT=T;at(T+480,()=>{pHit(2.5,true,true);if(F&&F.phase==='fight'){F.E.st='stun';F.E.t=F.t+2500;F.E.q=[];F.shake=20;dust(ecx(),196,10);debris(ecx(),180,'#6a5a48',14)}});return}
  if(sk==='kristall'){P.busy=T+500;P.shield=2;P.crys=1;const h=Math.round(P.max*.1);P.hp=Math.min(P.max,P.hp+h);fxT(110,90,'💎 Schild ×2 · +'+h,'#9ff4ff',20);sparks(110,120,'#9ff4ff',22);return}
  if(sk==='lava'){P.busy=T+800;P.heavyT=T;at(T+480,()=>{pHit(3,true,true);if(F&&F.phase==='fight'){F.E.bleed=F.t+4000;fxT(ecx(),56,'Brennt!','#ff9a3a',18);sparks(ecx(),130,'#ff6a1a',24)}});return}
  if(sk==='kern'){P.busy=T+500;const h=Math.round(P.max*.35);P.hp=Math.min(P.max,P.hp+h);P.burn=0;P.frost=0;P.poison=0;P.web=null;fxT(110,110,'+'+h,'#7ee08a',26);sparks(110,120,'#7ee08a',24);sfx.lvl();return}
  if(c==='schwert'){P.busy=T+700;P.spinT=T;[200,380,560].forEach(o=>at(T+o,()=>pHit(1.6,true,true)))}
  else if(c==='klinge'){P.busy=T+800;P.spinT=T;[150,280,410,540,670].forEach(o=>at(T+o,()=>pHit(1,false,true,{crit:.5})))}
  else{P.busy=T+800;P.heavyT=T;at(T+480,()=>pHit(c==='axt'||c==='sense'?3.5:c==='stich'?4.5:3,true,true,{cls:c}))}
  return}
 const cd={l:'cdL',h:'cdH',b:'cdB',d:'cdD'}[k];
 if(T<P.busy||T<P.stag||P.sta<COST[k]||T<P[cd])return;
 P.sta-=COST[k];P.spent=T;const fz=frozen()?1.35:1;
 if(k==='l'){const ko=T<P.ko,rdy=P[cd];if(rdy>0&&T>=rdy-30&&T<=rdy+320){F.rc=Math.min(10,(F.rc||0)+1);if(F.rc>=2)fxT(100,46,'♪ Rhythmus x'+F.rc,'#ffd23a',15+Math.min(6,F.rc))}else F.rc=0;F.chain=(T<=rdy+600&&F.chain<2&&T-P.spentL<rdy-P.spentL+600)?F.chain+1:0;P.spentL=T;const ch=F.chain;P[cd]=T+F.ps.cd*fz;P.busy=T+200;if(ch===2)P.heavyT=T-300;else P.swingT=T;sfx.swing();if(ch)tone(520+ch*160,.08,{type:'triangle',vol:.05});
  if(ko){P.ko=0;F.stat.ko++;at(T+140,()=>pHit(2,false,false,{ko:1}))}else at(T+140,()=>{pHit(ch===2?1.7:ch===1?1.2:1,false,false,{ch});if(ch===2&&F){fxT(ecx(),46,'KETTE x3!','#ffd23a',22);F.E.kb=26;F.shake=Math.max(F.shake,8);F.chain=0}})}
 if(k==='h'){if(canFin()){P[cd]=T+1200;P.busy=T+1100;P.finT=T;F.finT=T;big('FINISHER!','#ff4b3b');slowmo(900,1.25,(P.x+ecx())/2);sfx.special();buzz(80);at(T+520,()=>{if(!F||F.phase!=='fight')return;const d=Math.ceil(F.en.hp);F.en.hp=0;F.flash=1;F.shake=26;ring(ecx(),150,'#ffffff',80,12);ring(ecx(),150,'#ffd23a',60,8);debris(ecx(),180,'#6a5a48',14);dust(ecx(),196,8);if(F.ps.el)elFx(F.ps.el.k,ecx()-10,125);sfx.heavy();sfx.crit();sparks(ecx(),110,'#ffd23a',30);sparks(ecx(),130,F.en.c||'#ff6a3a',24);fxT(ecx(),96,'💥 '+fmt(d),'#ffd23a',32);F.stat.fin=1;trk('special')});return}
  P[cd]=T+(F.ps.cd*1.6+400)*fz;P.busy=T+650;P.heavyT=T;at(T+400,sfx.swing);at(T+480,()=>pHit(2.2,true))}
 if(k==='b'){P[cd]=T+650;P.busy=T+450;P.blockT=T;tone(500,.05,{type:'triangle',vol:.05})}
 if(k==='d'){P[cd]=T+800*fz;P.busy=T+420;P.dodgeT=T;P.ddir=F.ddir||'b';if(P.ddir==='u')sfx.swing();dust(P.x+50,196,4);noise(.15,{vol:.07,freq:900,slide:2})}}
const CDLEN=k=>({l:F.ps.cd,h:F.ps.cd*1.6+400,b:650,d:800,p:900})[k]*(frozen()&&k!=='b'&&k!=='p'?1.35:1);
function pHit(mult,hv,sp,o={}){if(!F||F.phase!=='fight')return;const T=F.t,P=F.P,E=F.E,en=F.en,s=F.ps;
 if(E.st==='guard'&&!hv&&!o.ko&&!sp&&!(s.el&&s.el.k==='erde'&&s.el.l>=3)){fxT(ecx(),92,'Abgeprallt!','#55a8ff',19);P.stag=T+420;P.combo=0;P.kb=-10;F.shake=3;sfx.bounce();sparks(E.x+4,150,'#9fd8ff',7);return}
 let brk=false;if(E.st==='guard'){E.st='stun';E.t=T+1300;brk=true;fxT(ecx(),62,'Deckung gebrochen!','#ffc24a',18)}
 let armM=1;if(en.arm>0){if(hv||sp||o.ko||o.fin){en.arm=Math.max(0,en.arm-(sp?2:1));sfx.bounce();sparks(E.x+4,140,'#cfe8ff',12);F.shake=Math.max(F.shake,7);if(en.arm<=0){fxT(ecx(),50,'🛡 Rüstung zerschmettert!','#9fd8ff',20);E.st='stun';E.t=T+1100;E.q=[];debris(ecx(),150,'#9aa8b8',12);trk('armor',1)}else fxT(ecx(),50,'🛡 Rüstung −1','#9fd8ff',17)}else{armM=.25;if(!F.armTip||T-F.armTip>2500){F.armTip=T;fxT(ecx(),50,'🛡 Rüstung! Schwer schlagen','#9fd8ff',15)}}}
 const crit=o.ko||o.cls==='stich'||Math.random()<s.crit+(o.crit||0),stn=E.st==='stun'&&!brk&&!o.ko&&!sp;
 const d=Math.round(s.dmg*mult*R(.9,1.1)*(crit?(s.critM||1.8)+(s.el&&s.el.k==='schatten'?.15*s.el.l:0):1)*(s.exe&&en.hp<en.max*.3?1+s.exe:1)*(sp?(s.spx||1):1)*(1+Math.min(P.combo,10)*.05)*(1+.05*(F.rc||0))*(stn?1.3:1)*(curMut()==='glas'?1.5:1)*(F.ps.rage&&P.hp<P.max*.5?1+F.ps.rage:1)*armM*(E.mark||1));
 if(E.mark){E.mark=0;fxT(ecx(),70,'🦉 Volltreffer!','#ffb020',17)}
 en.hp-=d;S.cnt.dmg=(S.cnt.dmg||0)+d;if(curMut()==='blut'&&P.hp>0)P.hp=Math.min(P.max,P.hp+d*.06);P.combo++;F.stat.maxC=Math.max(F.stat.maxC,P.combo);E.sqT=T;if(crit){F.zoom=Math.min(1.3,F.zoom+.06)}if(hv||sp||o.ko){ring(ecx()-10,130,crit?'#ffd23a':'#ffffff',46,hv?8:5);debris(ecx()-10,170,'#6a5a48',hv?7:4);dust(ecx(),196,4)}
 const el=s.el;if(el&&!o.extra){const ex=ecx()-10,ey=125;elFx(el.k,ex,ey);
  if(el.k==='feuer'&&Math.random()<.12*el.l){E.bleed=T+3000;fxT(ecx(),56,'🔥 Brennt!','#ff9a3a',16)}
  if(el.k==='wasser'){E.slowU=T+2500;const h=Math.max(1,Math.round(d*.03*el.l));P.hp=Math.min(P.max,P.hp+h)}
  if(el.k==='erde'&&Math.random()<.08*el.l&&E.st!=='breath'){E.st='stun';E.t=T+900;E.q=[];fxT(ecx(),56,'🪨 Betäubt!','#d8a860',16)}
  if(el.k==='luft'&&Math.random()<.1*el.l)at(T+130,()=>{if(F&&F.phase==='fight'){slash(false);pHit(.5,false,false,{extra:1});fxT(ecx(),80,'🌪 Extra!','#e8fdff',15)}});
  if(el.k==='schatten'&&crit){const h=Math.max(1,Math.round(d*.05*el.l));P.hp=Math.min(P.max,P.hp+h);fxT(110,120,'+'+h,'#c8a8ff',15)}
  if(el.k==='blitz'&&Math.random()<.1*el.l)at(T+90,()=>{if(!F||F.phase!=='fight')return;const bd=Math.round(s.dmg*.8);F.en.hp-=bd;elFx('blitz',ecx()-6,130);sfx.crit();fxT(ecx(),70,'⚡ '+fmt(bd),'#ffe14a',22)})}if(P.combo>=5)trk('combo',P.combo);if(crit)F.stat.crit++;if(!sp)P.meter=Math.min(100,P.meter+((o.ko?10:hv?9:5)*(F.ps.spm||1)));
 (sp||hv||o.ko?sfx.heavy:sfx.hit)();sfx.mon(en.type,'hurt');if(hv||sp)sfx.grunt();if(crit){sfx.crit();buzz([12,20,18]);F.hold=Math.max(F.hold,60)}if(hv||sp||o.ko)F.hold=Math.max(F.hold,sp?110:75);sparks(ecx()-20,120,crit||sp?'#ffc24a':'#ffffff',sp?18:hv?14:8);
 const heal=(s.leech||0)+(o.cls==='sense'?.4:0);if(heal){const h=Math.max(1,Math.round(d*heal));P.hp=Math.min(P.max,P.hp+h);fxT(110,130,'+'+h,'#7ee08a',16)}
 if(o.cls==='axt'){E.bleed=T+4000;fxT(ecx(),60,'Blutet!','#ff4a5a',18)}
 else if(s.burn&&Math.random()<s.burn){E.bleed=T+3000;fxT(ecx(),60,'Brennt!','#ff9a3a',17)}
 if(o.cls==='wucht'){E.st='stun';E.t=T+2500;E.q=[];F.shake=22;fxT(ecx(),60,'Erdbeben!','#ffc24a',20)}
 else if(sp&&!o.crit&&E.st!=='breath'){E.st='stun';E.t=T+1500;E.q=[]}
 else if(E.st==='wind'&&!DODGE(E.cur.k)&&E.cur.k!=='breath'&&(hv||Math.random()<s.stun)){E.st='stun';E.t=T+800;E.q=[];fxT(ecx(),62,'Unterbrochen!','#ffc24a',18)}
 E.kb=sp?24:hv?20:10;E.flashT=T;F.shake=Math.max(F.shake,sp?12:hv?8:2);slash(hv||sp||o.ko);
 fxT(ecx(),102,(o.ko?'KONTER! ':crit?'KRIT! ':'')+d,crit||o.ko?'#ffc24a':'#fff',crit||hv?27:21)}
function draw(){const T=F.t,P=F.P,E=F.E,en=F.en;
 F.zoom+=(F.zt-F.zoom)*.15;const zx=F.zx,zy=150,shx=(Math.random()-.5)*F.shake,shy=(Math.random()-.5)*F.shake;$('#world').setAttribute('transform',`translate(${shx.toFixed(1)} ${shy.toFixed(1)}) translate(${zx} ${zy}) scale(${F.zoom.toFixed(3)}) translate(${-zx} ${-zy})`);
 const dg=T<P.dodgeT+460+((F&&F.ps&&F.ps.dw)||0)&&T>=P.dodgeT?Math.sin(Math.PI*(T-P.dodgeT)/460):0;
 const walk=F.phase==='walk',wv=walk?Math.sin(T/70):0,won=F.phase==='end'&&F.win,jump=won?Math.abs(Math.sin((T-F.endT)/160))*14:0;
 const ft=T-P.finT,fj=ft>=0&&ft<700?Math.sin(Math.PI*Math.min(1,ft/520))*60:0,fx_=ft>=0&&ft<700?Math.min(1,ft/520)*50:0;
 const ju=P.ddir==='u';$('#plG').setAttribute('transform',`translate(${P.x+P.kb-(ju?4:44)*dg+fx_} ${98-(ju?70:16)*dg+Math.sin(T/450)*1.5-Math.abs(wv)*3-jump-fj}) scale(.8)`);$('#plG').setAttribute('opacity',dg?.6:1);
 $('#plLL').setAttribute('transform',`translate(0 ${(wv>0?-wv*6:0).toFixed(1)})`);$('#plLR').setAttribute('transform',`translate(0 ${(wv<0?wv*6:0).toFixed(1)})`);
 const pg=$('#petG');if(pg){const pa=T-F.pet.act,hop=pa>=0&&pa<400?Math.sin(Math.PI*pa/400)*14:0,lunge=(F.pet.id==='funki'||F.pet.id==='schnuffel')&&pa>=0&&pa<400?Math.sin(Math.PI*pa/400)*18:0;pg.setAttribute('transform',`translate(${(P.x-40+lunge).toFixed(1)} ${(190-hop-Math.abs(wv)*4-jump*.6-Math.abs(Math.sin(T/300))*2).toFixed(1)}) scale(.62)`)}
 $('#plG').style.filter=T-(P.hurtT||-1e9)<110?'sepia(1) saturate(6) hue-rotate(-50deg) brightness(.9)':'';
 $('#enG').style.filter=T-(E.flashT||-1e9)<90?'brightness(2.6)':'';
 const bl=T<P.blockT+520;let a=swingA(T-P.swingT);const ht=T-P.heavyT,spn=T-P.spinT;
 if(ft>=0&&ft<700)a=ft<400?-140:ft<560?-140+240*(ft-400)/160:100;else if(ht>=0&&ht<800)a=ht<420?-110*ht/420:ht<520?-110+205*(ht-420)/100:95-95*Math.min(1,(ht-520)/250);
 if(spn>=0&&spn<800)a=Math.sin(spn/45)*90;
 if(bl)a=-20;
 if(won)a=-125+Math.sin((T-F.endT)/160)*10;
 $('#plArm').setAttribute('transform',`rotate(${a.toFixed(1)} 113 66)`);
 {const ar=a*Math.PI/180,hx=113-54*Math.sin(ar),hy=66+54*Math.cos(ar),wx=P.x+P.kb+hx*.8,wy=98+hy*.8,cg=$('#chg');
  if(cg){const ch=ht>=0&&ht<480&&!(ft>=0&&ft<700)?ht/480:0;cg.setAttribute('cx',wx.toFixed(0));cg.setAttribute('cy',(wy-30).toFixed(0));cg.setAttribute('r',(6+ch*24).toFixed(1));cg.setAttribute('opacity',ch?(.35+ch*.5).toFixed(2):0);cg.setAttribute('fill',F.ps.el?EL[F.ps.el.k].c:'#ffd23a')}
  if(F.ps.el&&F.phase!=='end'&&Math.random()<.18){const c=EL[F.ps.el.k].c;fxAdd(`<circle class="ept" cx="${(wx+R(-8,8))|0}" cy="${(wy-R(10,50))|0}" r="${R(1.5,3.5).toFixed(1)}" fill="${c}"/>`,700)}}
 {const sp_=T-(F.spT||-1e9),so=sp_>=0&&sp_<650?Math.sin(Math.PI*sp_/650):0;const sv=$('#spv');if(sv)sv.setAttribute('opacity',(so*.85).toFixed(2))}
 $('#plSh').setAttribute('transform',bl?'translate(56 52) scale(.85)':'translate(1 74) scale(.78)');
 $('#plBar').setAttribute('opacity',bl?.45:0);
 $('#frz').setAttribute('opacity',frozen()?.28:0);$('#webO').setAttribute('opacity',P.web?1:0);
 $('#mash').textContent=P.web?`Schnell tippen! ${P.web.got}/${P.web.need}`:'';
 let off=0,rot=0,ey=enY(en),sy=1;
 if(E.st==='wind'){const k=Math.min(1,(T-E.wS)/E.cur.w);off=14*k;rot=en.arena?0:8*k}
 if(E.st==='strike'){const k=Math.max(0,(E.t-T)/230);off=-42*Math.sin(k*Math.PI)}
 if(E.st==='breath')rot=-6;
 if(E.st==='stun')rot=Math.sin(T/60)*5;
 if(E.st==='guard')sy=.94;
 if(en.type==='bat'||en.type==='geist')ey+=Math.sin(T/220)*8-(en.type==='bat'?28:14);
 if(F.phase==='walk')ey-=Math.abs(Math.sin(T/90))*6;
 if(F.phase==='end'&&F.win){ey+=Math.min(60,(T-F.endT)/8);rot=-Math.min(80,(T-F.endT)/5)}
 const ex=E.x+off+E.kb,sc=en.arena?.8:en.sc;
 $('#enG').setAttribute('transform',en.arena?`translate(${ex+112} ${ey}) scale(-.8 .8)`:`translate(${ex} ${ey+(1-sy)*164*sc}) scale(${sc} ${sc*sy})`);
 if(F.phase==='end'&&F.win)$('#enG').setAttribute('opacity',Math.max(0,1-(T-F.endT)/600));
 const br=1+Math.sin(T/380)*.018,sqt=T-(E.sqT||-1e9),sq=sqt>=0&&sqt<200?Math.sin(Math.PI*sqt/200):0;$('#enBody').setAttribute('transform',`rotate(${rot} 70 160) translate(70 160) scale(${((2-br)*(1+sq*.14)).toFixed(3)} ${(br*(1-sq*.14)).toFixed(3)}) translate(-70 -160)`);F.hurt*=.9;$('#hurtV').setAttribute('opacity',(F.hurt*.6).toFixed(2));
 if(en.arena){$('#enArm').setAttribute('transform',`rotate(${E.st==='wind'?-60:E.st==='strike'?80:0} 113 66)`);$('#enSh').setAttribute('transform',E.st==='guard'?'translate(56 52) scale(.85)':'translate(1 74) scale(.78)')}
 const ck=E.st==='wind'?E.cur.k:'',red=DODGE(ck);
 $('#enGlow').setAttribute('fill',red?'#ff2b2b':'#ffc24a');$('#enGlow').setAttribute('opacity',E.st==='wind'?Math.max(0,(red?.3:.12)+.1*Math.sin(T/50)):0);
 $('#gd').setAttribute('opacity',E.st==='guard'?.55:0);$('#gd').setAttribute('cx',E.x+2);
 // Fels
 if(ck==='blink'){$('#enG').setAttribute('opacity',(Math.random()<.5?.25:.8).toFixed(2))}else if(F.phase!=='end')$('#enG').setAttribute('opacity',1);
 const rk=$('#rock');if(ck==='spore'){const left=E.t-T,fl=Math.min(1,Math.max(0,1-left/600));rk.setAttribute('opacity',left<600?.85:0);if(rk.dataset.m!=='s'){rk.dataset.m='s';rk.innerHTML='<circle r="26" fill="#7ac04a" opacity=".7"/><circle cx="-14" cy="-8" r="16" fill="#9be36a" opacity=".7"/><circle cx="14" cy="6" r="18" fill="#5a9a2a" opacity=".7"/>'}rk.setAttribute('transform',`translate(${(ecx()-20-(ecx()-150)*fl).toFixed(0)} 120) scale(${(.6+fl*.8).toFixed(2)})`)}else if(ck==='rock'){if(rk.dataset.m!=='r'){rk.dataset.m='r';rk.innerHTML='<circle r="16" fill="#7a6a58" stroke="#3a3026" stroke-width="3"/><path d="M-8 -4 l6 -6 l6 4 M2 6 l5 -3" stroke="#3a3026" stroke-width="2" fill="none"/>'}const left=E.t-T,fl=Math.min(1,Math.max(0,1-left/480));const x0=ecx()-10,x1=150,y=120-Math.sin(fl*Math.PI)*60;rk.setAttribute('opacity',left<480?1:0);rk.setAttribute('transform',`translate(${(x0+(x1-x0)*fl).toFixed(0)} ${(left<480?y:90).toFixed(0)}) rotate(${(T/3)%360})`)}else rk.setAttribute('opacity',0);
 // Feueratem
 const bt=$('#brth');if(E.st==='breath'){const fl=Math.sin(T/40)*6;bt.setAttribute('d',`M${ecx()-36} 112 L118 ${92+fl} Q100 120 118 ${150-fl} Z`);bt.setAttribute('opacity',(.75+Math.sin(T/30)*.15).toFixed(2))}else bt.setAttribute('opacity',0);
 // Stampfer-Welle
 const sh=$('#shock');if(ck==='slam'){const left=E.t-T;if(left<300){const p=1-left/300,x=ecx()-(ecx()-130)*p;sh.setAttribute('d',`M${x-30} 196 Q${x} ${160-20*p} ${x+30} 196Z`);sh.setAttribute('opacity',.8)}else sh.setAttribute('opacity',0)}else sh.setAttribute('opacity',0);
 const tg=$('#tg');
 if(F.phase==='fight'&&(E.st==='wind'||E.st==='guard'||E.st==='stun'||E.st==='breath')){
  const k=E.st==='wind'?E.cur.k:E.st,ti=TGI[k]||(k==='guard'?['🛡','#55a8ff']:k==='breath'?['🔥','#ff9a2a']:['💫','#f3eee4']);
  tg.setAttribute('opacity',1);tg.setAttribute('transform',`translate(${ecx().toFixed(0)} 36)`);
  const dr=E.st==='wind'&&E.cur.dir;$('#tgBg').setAttribute('fill',dr==='u'?'#ffb21a':ti[1]);$('#tgT').textContent=dr==='u'?'⬆':dr==='b'?'⬅':ti[0];
  const p=E.st==='wind'?Math.min(1,(T-E.wS)/E.cur.w):1;$('#tgR').setAttribute('stroke',ti[1]);$('#tgR').setAttribute('stroke-dashoffset',(151*p).toFixed(1));$('#tgR').setAttribute('opacity',E.st==='wind'?1:0)}
 else tg.setAttribute('opacity',0);
 $('#plB').style.width=Math.max(0,P.hp/P.max*100)+'%';$('#plT').textContent=`${fmt(Math.max(0,Math.ceil(P.hp)))} / ${fmt(P.max)}`;$('#plS').style.width=P.sta+'%';
 $('#enB').style.width=Math.max(0,en.hp/en.max*100)+'%';{const ea=$('#eArm');if(ea){const k=en.armMax?en.arm+'/'+en.armMax:'';if(ea.dataset.k!==k){ea.dataset.k=k;ea.innerHTML=en.armMax?Array.from({length:en.armMax},(_,i)=>`<i class="${i<en.arm?'on':''}">🛡</i>`).join(''):''}}}$('#enT').textContent=en.train?'∞ Trainingsgolem':`${fmt(Math.max(0,Math.ceil(en.hp)))} / ${fmt(en.max)}`;if(en.train)en.hp=en.max;
 const ps=[];if(T<P.poison)ps.push(`☠ ${Math.ceil((P.poison-T)/1000)}s`);if(T<P.burn)ps.push(`🔥 ${Math.ceil((P.burn-T)/1000)}s`);if(frozen())ps.push(`❄ ${Math.ceil((P.frost-T)/1000)}s`);if(P.web)ps.push('🕸 Gefangen');
 const pst=ps.map(x=>`<span>${x}</span>`).join('');if($('#pst').innerHTML!==pst)$('#pst').innerHTML=pst;
 const es=T<E.bleed?`<span>🩸 ${Math.ceil((E.bleed-T)/1000)}s</span>`:'';if($('#est').innerHTML!==es)$('#est').innerHTML=es;
 $('#combo').textContent=P.combo>=3?`Combo x${P.combo}`:'';
 $('#big').setAttribute('opacity',Math.max(0,1-(T-F.bigT)/1100));
 $('#flash').setAttribute('opacity',(F.flash*.6).toFixed(2));
 {const bj=$('#bj');if(bj){bj.querySelector('.cd').style.setProperty('--p',Math.max(0,Math.min(1,(P.cdD-T)/CDLEN('d'))).toFixed(3));bj.classList.toggle('low',P.sta<COST.d)}}
 for(const k of ['l','h','b','d']){const b=$('#b'+k),cd={l:'cdL',h:'cdH',b:'cdB',d:'cdD'}[k];if(!b)continue;b.querySelector('.cd').style.setProperty('--p',Math.max(0,Math.min(1,(P[cd]-T)/CDLEN(k))).toFixed(3));b.classList.toggle('low',P.sta<COST[k]||!!P.web&&false)}
 $('#bl').classList.toggle('ko',T<P.ko);
 {const bl_=$('#bl'),win=F.phase==='fight'&&T>=P.cdL&&T<=P.cdL+600&&F.chain<2&&T-P.spentL<3000;bl_.classList.toggle('chn',win);const cd_=bl_.querySelector('.chd');if(cd_)cd_.dataset.n=T-P.spentL<P.cdL-P.spentL+600?F.chain+1:0;
  const fin_=canFin();$('#bh').classList.toggle('fin',fin_);if(fin_&&!S.tips.has('fin')&&!$('.modal'))at(F.t+1,()=>tip('fin'));if(win&&F.t>6000&&!S.tips.has('chain')&&!tutOn())at(F.t+1,()=>tip('chain'));const hs=$('#bh span');if(hs){const tx=fin_?'FINISHER!':'Schwer';const lb=hs.childNodes[1];if(lb&&lb.nodeValue!==tx)lb.nodeValue=tx}}
 $('#mB').style.width=P.meter+'%';{const bl=$('#bl');if(bl)bl.classList.toggle('beat',(F.rc||0)>0&&F.t>=P.cdL-30&&F.t<=P.cdL+320)}$('#bs').classList.toggle('ready',P.meter>=100);
 const pb=$('#bp');pb.classList.toggle('low',S.potions<1);$('#potN').textContent=S.potions;pb.querySelector('.cd').style.setProperty('--p',Math.max(0,Math.min(1,(P.potT+900-T)/900)).toFixed(3));
 if(F.f3){let petx=0,pety=0;if(F.pet){const pa=T-F.pet.act,hop=pa>=0&&pa<400?Math.sin(Math.PI*pa/400)*14:0,lu=(F.pet.id==='funki'||F.pet.id==='schnuffel')&&pa>=0&&pa<400?Math.sin(Math.PI*pa/400)*18:0;petx=P.x-40+lu+25;pety=190-hop-Math.abs(wv)*4-jump*.6+45}
  const eo=+($('#enG').getAttribute('opacity')??1);
  try{F.f3.sync({px:P.x+P.kb-(P.ddir==='u'?4:44)*dg+fx_+56,pfeet:98-(P.ddir==='u'?70:16)*dg-Math.abs(wv)*3-jump-fj+131,dg,walk,wv,arm:a,block:bl,won,hurt:T-(P.hurtT||-1e9)<110,frozen:frozen(),charge:ht>=0&&ht<480&&!(ft>=0&&ft<700)?ht/480:0,dead:F.phase==='end'&&!F.win,deadK:(T-F.endT)/600,
   ex:en.arena?ex+56:ex+70*sc,efeet:en.arena?ey+131:ey+164*sc,erot:rot,esy:sy,sq,eop:isNaN(eo)?1:eo,wind:E.st==='wind',wk:E.st==='wind'?Math.min(1,(T-E.wS)/E.cur.w):0,strike:E.st==='strike',breath:E.st==='breath',guard:E.st==='guard',
   eflash:T-(E.flashT||-1e9)<90,glowC:red?'#ff2b2b':'#ffc24a',elC:F.ps.el?EL[F.ps.el.k].c:null,glowO:E.st==='wind'?Math.max(0,(red?.3:.12)+.1*Math.sin(T/50)):0,petx,pety,zoom:F.zoom,zx:F.zx,shx,shy})}catch(e){console.warn(e);F.f3=null;$('.swrap').classList.remove('f3d')}}}
function fin(win){F.phase='end';F.win=win;F.endT=F.t;F.P.web=null;buzz(win?[40,40,90]:[250]);if(win){ring(ecx(),130,'#ffd23a',70,9);ring(ecx(),130,'#ffffff',50,5);debris(ecx(),150,F.en.c||'#8a6a4a',12);slowmo(650,1.15,ecx());F.flash=.8;sparks(ecx(),110,F.en.c||'#ff8a3a',22);sparks(ecx(),120,'#ffd23a',26);sparks(ecx(),140,'#ffffff',14);coinFly()}big(win?(F.stat.fin?'FINISHER K.O.!':F.en.boss?'BOSS K.O.!':'K.O.!'):'BESIEGT',win?'#ffc24a':'#ff5d5d');musicStop();setTimeout(win?sfx.win:sfx.lose,150);if(win)setTimeout(()=>confetti(60),400)}
const wkId=()=>Math.floor((Date.now()/864e5+3)/7);
function twWeek(){const T_=S.tw,w=wkId();if(!T_.wk)T_.wk={id:w,best:0};if(T_.wk.id===w)return;const b=T_.wk.best;T_.wk={id:w,best:0};if(b<=0)return;
 const g=Math.min(200,5+b*3),c=b>=30?'kristall':b>=20?'gold':b>=10?'eisen':'holz';S.gems+=g;note('Wochen-Rekord 🏆',`<p>Letzte Woche bist du bis <b>Tiefe ${b}</b> gekommen!</p><p>Belohnung: +${g} ${ic('gem')} und eine Kiste.</p>`,'Kiste öffnen',()=>chest('Wochen-Belohnung',c))}
function twStat(fl){S.tw.best=Math.max(S.tw.best,fl);PETS.filter(p=>p.un.tw&&fl>=p.un.tw).forEach(p=>{if(givePet(p.id))setTimeout(()=>note(`Neuer Begleiter: ${p.n}! 🐾`,`<div class="bpic" style="width:110px;margin:0 auto">${petSVG(p.id)}</div><p>${p.d(1)}</p>`,'Super!'),600)});twWeek();S.tw.wk.best=Math.max(S.tw.wk.best,fl)}
function towerResult(f,stars){const fl=S.tw.floor;if(f.win&&season()){seaGive(2+(f.en&&f.en.boss?8:0))}
 if(!f.win){twStat(fl-1);S.tw.floor=1;S.tw.hp=null;
  const d=modal(`<h2>Gefallen auf Tiefe ${fl} 💥</h2><div class="twres"><div><span>Rekord</span><b>${S.tw.best}</b></div><div><span>Diese Woche</span><b>${S.tw.wk.best}</b></div></div>
  <button class="go big-btn" id="twAgain" style="width:100%">Neuer Abstieg ▶</button><button id="twBack" style="width:100%;margin-top:8px">Zurück</button>`);
  d.querySelector('#twAgain').onclick=()=>{d.remove();startFight(false,false,true)};d.querySelector('#twBack').onclick=()=>{d.remove();render()};return}
 const c=Math.round(12*Math.pow(1.12,Math.min(fl,60))*(1+.04*(talEff().luck||0)));S.coins+=c;twStat(fl);S.tw.floor=fl+1;S.tw.hp=Math.min(f.P.max,f.P.hp+f.P.max*.2);trk('tower',1);
 const ms=fl%10===0;let extra='';
 if(S.pet&&fl%5===0){const P_=PET(S.pet);const h=f.P.max*(ms?.3:.15);S.tw.hp=Math.min(f.P.max,S.tw.hp+h);extra+=`<p style="text-align:center;margin:2px 0;color:#9fe89f">${P_?P_.n:'Dein Begleiter'} heilt dich: +${fmt(Math.round(h))} Leben 💚</p>`}
 if(ms){const t=fl>=40?'kristall':fl>=20?'gold':'eisen',L=chestLoot(t),g=5+fl;S.gems+=g;L.unshift({ic:ICO.gem||ic('gem'),t:'+'+g,s:'Kristalle',r:2});
  extra+=`<p style="text-align:center;color:#ffd23a;margin:4px 0">🏆 Meilenstein Tiefe ${fl}!</p><div class="loot">${L.map(l=>`<div class="lcard r${l.r}"><div class="lic">${l.ic}</div><b>${l.t}</b><small class="mut">${l.s}</small></div>`).join('')}</div>`;sfx.lucky();confetti(40)}
 else if(fl%5===0){S.gems+=3;extra+=`<p class="mut" style="text-align:center;margin:2px 0">+3 ${ic('gem')} Zwischenbonus</p>`}
 const d=modal(`<div class="twq"><div class="twh"><b>Tiefe ${fl} ✓</b><span>+${fmt(c)}<i class="co"></i></span></div>
  <div class="xpb hpb"><i style="width:${S.tw.hp/f.P.max*100}%"></i><span>${ic('heart')} ${fmt(Math.round(S.tw.hp))} / ${fmt(f.P.max)} (+20 %)</span></div>${extra}
  <button class="go big-btn twgo" id="twNext" style="width:100%">Weiter ▶ Tiefe ${fl+1}${(fl+1)%10===0?' 👑':''}</button>${ms?'':'<div class="twauto"><i></i></div>'}
  <div class="row" style="gap:6px;margin-top:6px"><button id="twA2" class="${S.twAuto?'on':''}" style="flex:1;font-size:13px">⚡ Auto ${S.twAuto?'AN':'AUS'}</button><button id="twLater" style="flex:1;font-size:13px">Pause</button></div></div>`);
 d.querySelector('#twA2').onclick=e=>{e.stopPropagation();S.twAuto=!S.twAuto;const b=e.currentTarget;b.classList.toggle('on',S.twAuto);b.textContent='⚡ Auto '+(S.twAuto?'AN':'AUS')};
 let gone=false;const go_=()=>{if(gone)return;gone=true;d.remove();startFight(false,false,true)};
 d.querySelector('#twNext').onclick=go_;d.querySelector('#twLater').onclick=()=>{gone=true;d.remove();render()};
 if(ms&&S.twAuto)setTimeout(()=>{if(d.isConnected&&S.twAuto)go_()},3200);
 if(!ms){const bar=d.querySelector('.twauto i');requestAnimationFrame(()=>{bar.style.transition='width 2.2s linear';bar.style.width='0%'});setTimeout(()=>{if(d.isConnected)go_()},2200)}}
function summary(f,stars){const st=f.stat,secs=Math.round(f.t/1000);
 return `<div class="stars">${[1,2,3].map(i=>`<i class="${i<=stars?'':'off'}" style="animation-delay:${i*.18}s">⭐</i>`).join('')}</div>
 <div class="sl" style="text-align:left"><div><span>Zeit</span><b>${secs} s</b></div><div><span>Perfekt geblockt</span><b>${st.perf}</b></div><div><span>Ausgewichen</span><b>${st.dodge}</b></div><div><span>Konter</span><b>${st.ko}</b></div><div><span>Beste Combo</span><b>x${st.maxC}</b></div><div><span>Schaden erlitten</span><b>${Math.round(st.taken)}</b></div></div>`}
function result(){const f=F,e=f.en;F=null;document.body.classList.remove('infight');
 const hpP=Math.max(0,f.P.hp)/f.P.max,stars=hpP>=.7?3:hpP>=.35?2:1;
 if(f.win&&(f.dung||f.tower))killReg(e);
 if(f.win){gainXp(e.boss&&!f.farm&&!f.arena?40:f.arena?10:8);passXp(e.boss&&!f.farm&&!f.arena?6:2);trk('win');cnt('win');if(f.arena)cnt('arena');if(e.boss&&!f.farm&&!f.arena)cnt('boss');if(stars===3)trk('stars')}
 cnt('perfect',f.stat.perf);cnt('ko',f.stat.ko);cnt('combo',f.stat.maxC,1);
 if(f.train)return trainResult(f);
 if(f.rush)return rushResult(f);
 if(f.tower){towerResult(f,stars);return}
 if(f.dung){dgResult(f);return}
 if(f.daily){if(!f.win){note('Tages-Boss zu stark 💥','<p>Kein Problem: Du kannst es heute noch so oft versuchen, wie du willst.</p>','Okay');return}
  S.dch=dStr();S.gems+=15;const c=Math.round(6*Math.pow(1.14,e.idx)*4);S.coins+=c;gainXp(60);
  note('Tages-Boss besiegt! 🏆',`${summary(f,stars)}<p>+${fmt(c)}<i class="co"></i> · +15 ${ic('gem')} · +1 Glücksrad-Dreh</p><p class="mut">Morgen wartet ein neuer Tages-Boss.</p>`,isWE()?'Kristallkiste öffnen':'Goldkiste öffnen',()=>chest('Tages-Boss',isWE()?'kristall':'gold'));return}
 if(!f.win){if(f.arena)S.trophies=Math.max(0,S.trophies-10);
  note('Besiegt 💥',`<p>${esc(e.n)} war zu stark.</p><p class="mut" style="font-size:12.5px">Blocke gelbe Angriffe, weiche roten aus.</p>${helpHTML()}`,'Später');return}
 if(f.arena){const t=Math.round(R(18,30)),c=15+(S.trophies/5|0),r0=rank(S.trophies)[0];S.trophies+=t;S.coins+=c;const r1=rank(S.trophies)[0];if(r1!==r0){note(`Aufstieg: ${r1}! 🏆`,`${summary(f,stars)}<p>+${t} Trophäen · +${c}<i class="co"></i></p><p>Du bist jetzt in der Liga <b>${r1}</b>!</p>`,'Liga-Kiste öffnen',()=>chest('Liga-Kiste '+r1,r1==='Silber'?'eisen':r1==='Gold'?'gold':'kristall'));return}note('Arena-Sieg! 🏆',`${summary(f,stars)}<p>+${t} Trophäen · +${c}<i class="co"></i></p>`);return}
 if(f.farm){const c=Math.round(6*Math.pow(1.14,e.idx)*(e.boss?5:1)*.6*(1+.25*(stars-1)));S.coins+=c;let ex='';if(Math.random()<.3){const o=wOre(Math.floor(e.idx/10)),n=Math.round(R(1,3));S.ore[o.id]+=n;ex=` · ${gemI(o.c)} +${n} ${o.n}`}note('Gefarmt! 🔁',`${summary(f,stars)}<p>+${fmt(c)}<i class="co"></i>${ex}</p>`);return}
 S.stars[e.idx]=Math.max(S.stars[e.idx]||0,stars);
 const c=Math.max(Math.round(6*Math.pow(1.14,e.idx)*(e.boss?5:1)*(1+.25*(stars-1))*(1+.04*(talEff().luck||0))*f.ps.coinM),Math.round(cpm()*(e.boss?2:.5)));S.coins+=c;let extra='';
 if(!e.boss&&Math.random()<.35){const o=wOre(S.w),n=Math.round(R(1,4));S.ore[o.id]+=n;extra=`<br>${gemI(o.c)} +${n} ${o.n}`}
 if(e.boss){const nb=BPS.filter(b=>b.un.b===S.w&&!S.bps.has(b.id)),ns=SKINS.filter(s=>s.un.b===S.w&&!S.skins.has(s.id));
  nb.forEach(b=>S.bps.add(b.id));ns.forEach(s=>S.skins.add(s.id));const np=PETS.filter(p=>p.un.b===S.w&&givePet(p.id));
  extra=(nb.length?`<p><b>Neue Baupläne:</b> ${nb.map(b=>b.n).join(', ')}</p>`:'')+(ns.length?`<p><b>Neuer Golem-Skin:</b> ${ns.map(s=>s.n).join(', ')}</p>`:'')+(np.length?`<div class="bpic" style="width:90px;margin:6px auto 0">${petSVG(np[0].id)}</div><p><b>Neuer Begleiter:</b> ${np[0].n} (${np[0].k})! Schau im Golem-Tab.</p>`:'');
  giveRune(.3);if(S.w<WORLDS.length-1){S.w++;S.st=1}else S.cleared=true;
  note(`${e.n} besiegt! 👑`,`${summary(f,stars)}<p>+${fmt(c)}<i class="co"></i></p>${extra}${S.cleared?'':`<p>Neue Welt: <b>${WORLDS[S.w].n}</b></p>`}`,'Boss-Kiste öffnen',()=>chest('Boss-Kiste'));return}
 if(e.elite){S.coins+=c;S.st++;note('Elite besiegt! ⭐',`${summary(f,stars)}<p>+${fmt(c*2)}<i class="co"></i> (doppelt)${extra}</p>`,'Kiste öffnen',()=>chest('Elite-Kiste','holz'));return}
 S.st++;note('Sieg! ⚔',`${summary(f,stars)}<p>+${fmt(c)}<i class="co"></i>${extra}</p><p class="mut" style="font-size:13px">Mehr Leben übrig = mehr Sterne = mehr Münzen.</p>`,'Weiter',()=>{render();tutCheck()})}

/* ================= Schmiede-Minispiel ================= */
const HAMMER=`<svg viewBox="0 0 80 80"><rect x="36" y="22" width="9" height="56" rx="3" fill="#7a4a24" stroke="#3a2010" stroke-width="2"/><rect x="14" y="8" width="54" height="22" rx="4" fill="#6a7480" stroke="#2a3038" stroke-width="3"/><rect x="14" y="8" width="54" height="7" rx="3" fill="#a8b4c0"/></svg>`;
function forgeGame(){
 const bp=BP(fsel),mats={...fm},tier=Math.max(...ORES.map((o,i)=>mats[o.id]?i:0)),mi=matInfo(mats,bp),tu=tutOn()?.65:1;
 for(const o in mats)S.bar[o]-=mats[o];fm=emptyM();
 const pv={bp:bp.id,mat:mi.dom,rar:0},mc=ORE(mi.dom).c;
 const d=modal(`<div class="fgsteps"><span class="on">1 Gießen</span><span>2 Hämmern</span><span>3 Abkühlen</span></div><h2 id="fgT">Gießen</h2><p class="mut" id="fgH">Drück und halte, um das flüssige Metall in die Form zu gießen. <b>Lass an der goldenen Linie los!</b></p>
 <div class="fgs" id="fgS" style="--mc:${mc}"><div class="fgi mold">${itemSVG(pv)}</div><div class="fgi melt" id="melt">${itemSVG(pv)}</div><div class="fgi hot" id="hot">${itemSVG(pv)}</div><div class="fline" id="fline"></div><div class="pourS" id="pourS"></div><div class="hamr" id="hamr">${HAMMER}</div><div class="tub" id="tub"></div><div class="steam" id="steam"></div></div>
 <div class="heat" id="gauge"><div class="zone" id="zone"></div><div class="nd" id="nd"></div></div><button class="go big-btn" id="fgTap">GIESSEN</button>`,'mg');
 tutHL();
 const $d=q=>d.querySelector(q),box=d.querySelector('.box'),btn=$d('#fgTap'),nd=$d('#nd'),zone=$d('#zone'),gauge=$d('#gauge'),fgS=$d('#fgS');
 let ph='pour',fill=0,pouring=false,downT=0,tog=false,pour=0,hits=[],quench=0,zc=0,zw=0,pos=0,t0=0,lock=false,last=performance.now();
 const target=R(.66,.86);$d('#fline').style.bottom=(18+target*200)+'px';
 const setZone=(c,w)=>{zc=c;zw=w;zone.style.left=((c-w/2)*100)+'%';zone.style.width=(w*100)+'%'};setZone(target,.1);
 const step=(i)=>$$('.fgsteps span').forEach((e,k)=>e.classList.toggle('on',k<=i));
 function pop(a,txt){const p=document.createElement('div');p.className='pop';p.style.color=a>.55?'var(--glow)':'#ff8a7a';p.textContent=txt||(a>.85?'PERFEKT!':a>.55?'Gut!':a>.2?'Naja…':'Daneben!');box.append(p);setTimeout(()=>p.remove(),900)}
 function frame(now){if(!d.isConnected||ph==='done')return;const dt=Math.min(50,now-last)/1000;last=now;
  if(ph==='pour'){if(pouring){fill=Math.min(1,fill+dt*.4*(1+tier*.03)*tu);if(Math.random()<.3)noise(.05,{vol:.03,freq:300});if(fill>=1)stopPour()}
   $d('#melt').style.clipPath=`inset(${((1-fill)*100).toFixed(1)}% 0 0 0)`;nd.style.left=(fill*100)+'%';fgS.classList.toggle('pouring',pouring)}
  else if(ph==='hammer'&&!lock){const sp=(1.1+tier*.06+hits.length*.25)*tu;pos=(Math.sin((now-t0)/1000*sp*Math.PI)+1)/2;nd.style.left=(pos*100)+'%'}
  else if(ph==='quench'&&!lock){pos=Math.min(1,(now-t0)/((2000-tier*40)/tu));nd.style.left=(pos*100)+'%';if(pos>=1)dip()}
  requestAnimationFrame(frame)}
 requestAnimationFrame(frame);
 function stopPour(){if(ph!=='pour'||!pouring)return;pouring=false;ph='wait';fgS.classList.remove('pouring');const dv=Math.abs(fill-target);pour=fill>=1?.1:Math.max(0,1-dv/.18);pop(pour,fill>=1?'Übergelaufen!':null);sfx.fire();
  setTimeout(()=>{$d('#melt').style.clipPath='';fgS.classList.add('solid');startHammer()},650)}
 function startHammer(){ph='hammer';step(1);$d('#fgT').textContent=`Hämmern ${hits.length+1}/3`;$d('#fgH').innerHTML='Tippe, wenn der Zeiger im <b>weißen Feld</b> ist. Jeder Schlag macht das Teil besser!';btn.textContent='HAMMER!';gauge.className='heat';
  setZone(R(.3,.7),Math.max(.07,(.2-hits.length*.04-tier*.005))*(tutOn()?1.5:1));t0=performance.now()-R(0,800);lock=false;$d('#hot').style.opacity=(1-hits.length*.28).toFixed(2)}
 function hammerHit(){lock=true;const dv=Math.abs(pos-zc),a=dv<=zw/2?1:Math.max(0,1-(dv-zw/2)/(zw*1.2));hits.push(a);
  const h=$d('#hamr');h.classList.remove('hit');void h.offsetWidth;h.classList.add('hit');
  setTimeout(()=>{sfx.anvil(.6+a*.6);if(a>.85)setTimeout(sfx.tick,60);pop(a);buzz(a>.5?40:15);box.classList.remove('shk');void box.offsetWidth;box.classList.add('shk');
   const sp=document.createElement('div');sp.className='fsp';sp.innerHTML=Array.from({length:8+Math.round(a*10)},()=>`<i style="--dx:${R(-110,110)|0}px;--dy:${R(-100,-10)|0}px"></i>`).join('');fgS.append(sp);setTimeout(()=>sp.remove(),650)},140);
  setTimeout(()=>hits.length<3?startHammer():startQuench(),700)}
 function startQuench(){ph='quench';step(2);$d('#fgT').textContent='Abkühlen';$d('#fgH').innerHTML='Das Metall kühlt ab. Tauch es ins Wasser, wenn der Zeiger im <b>blauen Feld</b> ist!';btn.textContent='EINTAUCHEN!';
  fgS.classList.add('qn');gauge.className='heat cold';$d('#hot').style.opacity='.25';setZone(R(.62,.8),(.14-tier*.004)*(tutOn()?1.5:1));t0=performance.now();lock=false}
 function dip(){if(lock)return;lock=true;const dv=Math.abs(pos-zc);quench=pos>=1?.15:dv<=zw/2?1:Math.max(0,1-(dv-zw/2)/(zw*1.2));fgS.classList.add('dipped');$d('#hot').style.opacity='0';
  noise(1.1,{vol:.16,freq:5000,type:'highpass'});pop(quench,pos>=1?'Zu spät!':null);setTimeout(fin,900)}
 btn.onpointerdown=ev=>{ev.preventDefault();
  if(ph==='pour'){if(!pouring&&fill===0){pouring=true;downT=performance.now();btn.textContent='LOSLASSEN!';sfx.fire()}else if(pouring&&performance.now()-downT>150)stopPour()}
  else if(ph==='hammer'&&!lock)hammerHit();else if(ph==='quench'&&!lock)dip()};
 const up=()=>{if(ph==='pour'&&pouring){if(performance.now()-downT<250&&!tog){tog=true;btn.textContent='STOPP!'}else stopPour()}};
 btn.onpointerup=up;btn.onpointerleave=e=>{if(e.buttons)up()};
 function fin(){ph='done';const avg=hits.reduce((a,b)=>a+b,0)/3,q=Math.min(1,pour*.3+avg*.5+quench*.2),it=makeItem(bp.id,mats,q);
  {const gk=S.fgem;if(gk&&S.jw&&S.jw[gk]>0){S.jw[gk]--;const f=JWF[gk];it.gem=gk;if(it.dmg)it.dmg=Math.round(it.dmg*f.dm);if(it.hp)it.hp=Math.round(it.hp*f.hm);it.val=Math.round(it.val*(f.v||1.15));cnt('gemforge')}if(!(S.jw&&S.jw[gk]>0))S.fgem=null}
  if(it.rar<2){S.pity++;if(S.pity>=10){const k=RAR[2].m/RAR[it.rar].m;it.dmg=Math.round(it.dmg*k);it.hp=Math.round(it.hp*k);if(it.block)it.block=Math.min(.92,it.block+.05);it.rar=2;it.val=Math.round(it.val*1.4);S.pity=0;setTimeout(()=>toast(`${ic('star')} Glücksgarantie! Dein Teil wurde selten.`),2400)}}else S.pity=0;
  gainXp(15+it.rar*4+Math.round(effN(sum(mats),bp)*2));if(S.col[it.bp]===undefined){S.col[it.bp]=it.rar;setTimeout(()=>toast(`📖 Neu im Sammelbuch: ${BP(it.bp).n}!`),2900)}else S.col[it.bp]=Math.max(S.col[it.bp],it.rar);
  it.nw=1;S.items.push(it);S.cnt.bestR=Math.max(S.cnt.bestR||0,it.rar);if(it.rar>(S.cnt.bestR0??-1)){S.cnt.bestR0=it.rar;if(it.rar>=5)setTimeout(()=>toast(`${ic('medal')} Neuer Rekord: ${RAR[it.rar].n}!`),2600)}trk('forge');cnt('forge');if(it.rar>=3)cnt('epic');if(it.rar>=4)cnt('legend');if(it.rar>=2)trk('rare');
  d.remove();render();reveal(it,q)}}
const HYPE=r=>r>=28?'DIGGAAA! 🤯':r>=27?'WAS?! SECRET!':r>=24?'KRASS!!':r>=20?'UNFASSBAR!':r>=15?'WAHNSINN!':r>=10?'MEGA!':'';
function reveal(it,q){const R0=it.rar;
 const d=modal(`<h2>Geschmiedet!</h2><div class="reveal" id="rv">${itemSVG(it)}</div><div class="rladder" id="rl"></div><div class="rn" id="rn" style="color:#888">…</div><div style="font-size:18px"><b>${it.name}</b></div>
 <div class="mut">Schmiede-Qualität ${Math.round(q*100)} % · Seltenheit ${R0+1} von ${RAR.length}</div>
 <div class="sl">${statLines(it).map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>
 <div class="row" style="justify-content:center"><button class="go" id="equipNow">Ausrüsten</button><button id="keep">Ins Inventar</button><button id="again" ${tutOn()?'hidden':''}>Nochmal</button></div>`);
 const rv=d.querySelector('#rv'),rn=d.querySelector('#rn'),box=d.querySelector('.box');item3d(rv,it);let i=0,tm=null,done=false;sfx.riser(Math.min(3,.9+R0*.07));
 const show=k=>{rv.className='reveal r'+k+(rv.querySelector('.i3d')?' has3d':'');rn.className='rn rt'+k;rn.textContent=RAR[k].n;rn.style.color=RAR[k].c};
 function fx(){done=true;show(R0);sfx.reveal(R0);
  if(R0>=3)rv.insertAdjacentHTML('afterbegin',`<div class="rays" style="--rc:${RAR[R0].c}"></div>`);
  if(R0>=4){confetti(Math.min(170,40+R0*5));buzz(Math.min(250,60+R0*6))}
  if(R0>=10){const f=document.createElement('div');f.className='sflash';f.style.background=RAR[R0].c;document.body.append(f);setTimeout(()=>f.remove(),700)}
  if(R0>=15){box.classList.remove('shk');void box.offsetWidth;box.classList.add('shk')}
  const h=HYPE(R0);if(h){const b=document.createElement('div');b.className='rban rt'+R0;b.textContent=h;box.append(b);setTimeout(()=>b.remove(),2200)}}
 function stepR(){if(!d.isConnected||done)return;show(i);if(i>0&&i%5===0)tone(400+i*30,.12,{type:'triangle',vol:.05});else tone(300+i*25,.04,{type:'square',vol:.02});
  if(i>=R0){fx();return}i++;const left=R0-i;tm=setTimeout(stepR,left<2?320:left<4?190:Math.max(40,Math.min(110,2600/(R0+1))))}
 tm=setTimeout(stepR,250);
 const skip=()=>{clearTimeout(tm);if(!done)fx()};rv.onclick=skip;
 d.querySelector('#equipNow').onclick=()=>{skip();S.eq[it.slot]=it.id;d.remove();render();tutCheck()};
 d.querySelector('#keep').onclick=()=>{skip();d.remove();render();tutCheck()};
 d.querySelector('#again').onclick=()=>{skip();d.remove();ftab='schmiede';go('forge')};
 tutCheck()}

/* ================= Modals ================= */
function modal(html,cls=''){const d=document.createElement('div');d.className='modal '+cls;d.innerHTML=`<div class="box">${html}</div>`;document.body.append(d);return d}
function note(t,body,btn='Weiter',cb){const d=modal(`<h2>${t}</h2><div>${body}</div><button class="go big-btn" style="margin-top:14px">${btn}</button>`);d.querySelector('.box>button.big-btn').onclick=()=>{d.remove();(cb||render)()}}
const mainV=it=>it.dmg||it.hp;
const fuCost=it=>({c:Math.round(250*Math.pow(1.7,it.fu||0)*(1+it.rar*.3)*(1+S.w*.6)),b:((it.fu||0)+1)*2});
function fuGain(it,x){return Math.max(1,Math.round(mainV(x)*.25*(x.rar>=it.rar?1:.6)))}
function enOffers(it){if(!it.of){const ks=Object.keys(ENCH).filter(k=>ENCH[k].sl.includes(it.slot)),mx=enMax();
  const pool=[...ks].sort(()=>Math.random()-.5);it.of=[0,1,2].map(i=>{const k=pool[i%pool.length],l=Math.max(1,Math.min(mx,1+i+Math.floor(Math.random()*2)-(Math.random()<.4?1:0)));return{k,l,c:Math.round(180*Math.pow(l,1.7)*(1+it.rar*.15)*(1+S.w*.7))}})}return it.of}
const salvN=it=>Math.max(1,Math.round(1+it.rar*.7+(it.fu||0)*.5));
function salv(it){const n=salvN(it);S.bar[it.mat]=(S.bar[it.mat]||0)+n;(it.ru||[]).forEach(r=>{if(r)S.runes[r]=(S.runes[r]||0)+1});S.items=S.items.filter(x=>x!==it);cnt('salv');return n}
function itemModal(it){if(it.nw){delete it.nw}const isEq=S.eq[it.slot]===it.id,ench=it.en||[];
 const d=modal(`<div class="reveal r${it.rar} ${enC(it)}">${it.rar>=3?`<div class="rays" style="--rc:${RAR[it.rar].c}"></div>`:''}${itemSVG(it)}</div><div class="rn rt${it.rar}">${RAR[it.rar].n}</div><h2 style="font-size:22px">${esc(it.name)} ${fuS(it)}</h2>
 <div class="sl">${statLines(it).map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>
 ${isEq?'':(()=>{const k0=kraft(stats({...S.eq})),k1=kraft(stats({...S.eq,[it.slot]:it.id})),dd=k1-k0;return `<div class="kdiff ${dd>0?'up':dd<0?'dn':''}">⚡ Kampfkraft beim Anlegen: ${dd>0?'+':''}${fmt(dd)}</div>`})()}
 ${sockets(it)?`<div class="socks"><b>Runen-Sockel</b><div>${Array.from({length:sockets(it)},(_,i)=>{const r=(it.ru||[])[i];return `<button class="sock ${r?'full':''}" data-sock="${i}">${r?runeI(r,30):'+'}</button>`}).join('')}</div></div>`:''}
 <div class="row it3"><button class="tool" id="fuse"><span>⬆</span><b>Verstärken</b><small>${(it.up||0)>=10?'Maximum +10':'+'+(it.up||0)+' → +'+((it.up||0)+1)}</small></button><button class="tool" id="ench" ${S.lvl<5?'disabled':''}><span>✨</span><b>Verzaubern</b><small>${S.lvl<5?'ab Golem-Lv 5':(ench.length+(it.el?1:0))+' Zauber'}</small></button></div>
 <div class="row" style="justify-content:center">${isEq?`<button id="unq">Ablegen</button>`:`<button class="go" id="eq">Ausrüsten</button>`}<button id="sell" ${isEq?'disabled':''}>Verkaufen ${fmt(it.val)}<i class="co"></i></button><button id="salv" ${isEq?'disabled':''}>🔨 Zerlegen <small>+${salvN(it)} ${ORE(it.mat).n}-Barren</small></button><button id="cl" aria-label="Schließen">✕</button></div>`);
 const c=()=>{d.remove();render()};item3d(d.querySelector('.reveal'),it);
 d.querySelector('#cl').onclick=c;
 d.querySelector('#fuse').onclick=()=>{d.remove();upModal(it)};
 d.querySelectorAll('[data-sock]').forEach(b=>b.onclick=()=>{const i=+b.dataset.sock;it.ru=it.ru||[];if(it.ru[i]){const k=it.ru[i];S.runes[k]=(S.runes[k]||0)+1;it.ru[i]=null;sfx.tap();d.remove();itemModal(it);return}d.remove();runePick(it,i)});d.querySelector('#ench').onclick=()=>{d.remove();enchModal(it)};
 if(isEq)d.querySelector('#unq').onclick=()=>{S.eq[it.slot]=null;c()};else d.querySelector('#eq').onclick=()=>{S.eq[it.slot]=it.id;c()};
 d.querySelector('#sell').onclick=()=>{S.coins+=it.val;S.items=S.items.filter(x=>x!==it);c()};
 d.querySelector('#salv').onclick=()=>{const n=salv(it);toast(`🔨 Zerlegt: +${n} ${ORE(it.mat).n}-Barren`);sfx.heavy();c()}}
function runePick(it,i){const have=Object.entries(S.runes).filter(([k,n])=>n>0).sort((a,b)=>b[0].split(':')[1]-a[0].split(':')[1]);
 const d=modal(`<h2>Rune einsetzen</h2>${have.length?`<div class="rlist2">${have.map(([k,n])=>{const R_=RUNES[k.split(':')[0]];return `<button data-rk="${k}">${runeI(k,34)}<span><b>${R_.n}-Rune ${'I'.repeat(+k.split(':')[1])}</b><small>+${Math.round(runeV(k)*100)} % ${R_.d}</small></span><em>×${n}</em></button>`}).join('')}</div>`:'<p class="mut">Du hast noch keine Runen. Runen gibt es in Kisten, von Bossen und im Dungeon.</p>'}<button class="big-btn" id="rpX" style="margin-top:10px">Zurück</button>`);
 d.querySelector('#rpX').onclick=()=>{d.remove();itemModal(it)};
 d.querySelectorAll('[data-rk]').forEach(b=>b.onclick=()=>{const k=b.dataset.rk;if(!(S.runes[k]>0))return;S.runes[k]--;it.ru=it.ru||[];it.ru[i]=k;sfx.reveal(3);buzz(40);d.remove();itemModal(it)})}
function runeCard(){const all=Object.keys(RUNES);return `<div class="card"><div class="sec"><h3>🔮 Runen</h3><span class="mut">3 gleiche verschmelzen von selbst</span></div>
 <div class="rgrid">${all.map(k=>[1,2,3].map(l=>{const key=k+':'+l,n=S.runes[key]||0;return `<div class="rcell ${n?'':'no'}">${runeI(key,30)}<b>${n}</b></div>`}).join('')).join('')}</div>
 <p class="mut" style="font-size:12px;margin:6px 0 0">Runen setzt du in die Sockel deiner Ausrüstung (Teil antippen). Ab Selten 1 Sockel, sehr seltene Teile 2.</p>
 <div class="sec" style="margin-top:12px"><b>💎 Edelsteine</b><span class="mut" style="font-size:12px">findest du beim Einsammeln in der Mine</span></div><div class="jwl">${Object.keys(JW).map(k=>{const n=(S.jw||{})[k]||0;return `<button data-jw="${k}" ${n?'':'disabled'}>${jwI(k,26)}<b>${n}</b><small>${JW[k].r?'→ '+RUNES[JW[k].r].n:'→ Rune II'}</small></button>`}).join('')}</div><div class="row" style="justify-content:space-between;align-items:center;margin-top:4px"><p class="mut" style="font-size:12px;margin:0">Antippen = zu einer Rune schleifen.</p>${Object.values(S.jw||{}).reduce((a,b)=>a+b,0)>1?'<button class="mini go" id="jwAll">Alle schleifen</button>':''}</div></div>`}
const UPCH=[1,1,1,1,1,.85,.7,.55,.4,.3];
const upCost=it=>{const u=it.up||0;return{c:Math.round(120*Math.pow(1.55,u)*(1+it.rar*.25)*(1+ORES.findIndex(o=>o.id===it.mat)*.35)),b:2+u*2}};
function upBase(it){if(it.base===undefined)it.base=Math.round((it.dmg||it.hp||0)/(1+.08*(it.up||0)))}
function upModal(it){upBase(it);const u=it.up||0,full=u>=10,c=upCost(it),o=ORE(it.mat),ch=full?0:Math.min(1,UPCH[u]+(it.upF||0)*.05),can=!full&&S.coins>=c.c&&S.bar[it.mat]>=c.b,k=it.dmg?'Schaden':'Leben',cur=it.dmg||it.hp,nxt=Math.round(it.base*(1+.08*(u+1)));
 const d=modal(`<h2>⬆ Verstärken</h2><div class="upbox r${it.rar}"><div class="uppic">${itemSVG(it)}</div><div class="uplv">+${u}</div></div>
 <div class="upstat"><span>${k}</span><b>${fmt(cur)}</b>${full?'':`<i>→</i><b class="g">${fmt(nxt)}</b>`}</div>
 <div class="uptrack">${Array.from({length:10},(_,i)=>`<i class="${i<u?'ok':''}${i>=5?' rk':''}"></i>`).join('')}</div>
 ${full?'<p style="text-align:center">Maximal verstärkt! 💪</p>':`<div class="upinfo"><span>Kosten</span><b>${fmt(c.c)}<i class="co"></i> + ${c.b}× ${barI(o.c)} ${o.n}</b><span class="mut">(du hast ${S.bar[it.mat]})</span></div>
 <div class="upinfo"><span>Erfolgschance</span><b style="color:${ch>=1?'#7ad36a':ch>=.55?'#ffd23a':'#ff6a5a'}">${Math.round(ch*100)} %</b><span class="mut">${ch<1?'Misslingt es, sind Münzen und Barren weg, das Teil bleibt aber gleich. Jeder Fehlschlag gibt +5 % Glücksbonus.':'Sicher!'}${it.upF?` <b style="color:#7ad36a">🍀 Glücksbonus +${it.upF*5} %</b>`:''}</span></div>`}
 <div class="row" style="gap:8px;margin-top:10px"><button id="upB" style="flex:1">Zurück</button>${full?'':`<button id="upGo" class="go" style="flex:2" ${can?'':'disabled'}>⬆ Verstärken</button>`}</div>`);
 d.querySelector('#upB').onclick=()=>{d.remove();itemModal(it)};const g=d.querySelector('#upGo');
 if(g)g.onclick=()=>{if(!(S.coins>=c.c&&S.bar[it.mat]>=c.b))return;S.coins-=c.c;S.bar[it.mat]-=c.b;g.disabled=true;sfx.riser(.8);const bx=d.querySelector('.upbox');bx.classList.add('shk');
  setTimeout(()=>{bx.classList.remove('shk');const ok=Math.random()<ch;if(ok){it.up=u+1;it.upF=0;const v=Math.round(it.base*(1+.08*it.up));if(it.dmg)it.dmg=v;else it.hp=v;it.val=Math.round(it.val*1.12);trk('upgrade');bx.classList.add('okfx');sfx.reveal(Math.min(8,3+it.up/2));confetti(it.up>=6?50:20);buzz(60)}
   else{it.upF=(it.upF||0)+1;bx.classList.add('failfx');sfx.bounce();buzz([30,40,30])}
   d.querySelector('.uplv').textContent='+'+(it.up||0);setTimeout(()=>{d.remove();upModal(it);toast(ok?`⬆ Verstärkt auf +${it.up}!`:'💥 Misslungen! Versuch es nochmal.')},900)},900)}}
const GLY='ᔑʖᓵ↸ᒷ⎓⊣⍑╎⋮ꖌꖎᒲリ𝙹!¡ᑑ∷ᓭℸ⚍⍊∴ ̇/||⨅';
function elOffer(it){if(it.slot!=='waffe')return null;if(!it.ofE){const k=pick(Object.keys(EL)),l=Math.max(1,Math.min(enMax(),1+Math.floor(Math.random()*enMax())));it.ofE={k,l,c:Math.round(400*Math.pow(l,1.8)*(1+it.rar*.15)*(1+S.w*.7))}}return it.ofE}
function enchModal(it){const ens=it.en||(it.en=[]),of=enOffers(it),eo=elOffer(it),slots=enSlots(),rr=Math.round(60*(1+S.w*.5));
 const lbl=o=>{const has=ens.find(e=>e.k===o.k);if(has)return has.l>=o.l?'<small class="mut">hast du schon</small>':`<small>verbessert ${ROM[has.l]} → ${ROM[o.l]}</small>`;if(ens.length<slots)return '<small>neuer Zauber</small>';const lo=[...ens].sort((a,b)=>a.l-b.l)[0];return `<small class="warn">ersetzt ${ENCH[lo.k].n} ${ROM[lo.l]}</small>`};
 const d=modal(`<h2>Zaubertisch ✨</h2><div class="etable"><div class="glyphs">${Array.from({length:14},(_,i)=>`<i style="--d:${(i*.37).toFixed(2)}s;--x:${R(-120,120)|0}px">${GLY[Math.floor(Math.random()*GLY.length)]}</i>`).join('')}</div>
 <svg viewBox="0 0 160 90" class="ebook"><rect x="20" y="58" width="120" height="30" rx="6" fill="#4a1a1a" stroke="#1a0a0a" stroke-width="3"/><path d="M28 60 h104" stroke="#c8a040" stroke-width="3"/><g class="pages"><path d="M80 52 Q58 30 30 38 L34 60 Q58 52 80 60Z" fill="#f2e6c8" stroke="#6a4a2a" stroke-width="2"/><path d="M80 52 Q102 30 130 38 L126 60 Q102 52 80 60Z" fill="#f2e6c8" stroke="#6a4a2a" stroke-width="2"/><path d="M40 46 h28 M40 51 h24 M92 46 h28 M96 51 h24" stroke="#8a7a5a" stroke-width="1.5"/></g></svg>
 <div class="mini r${it.rar} ${enC(it)}">${itemSVG(it)}</div></div>
 <div class="ecur">${it.el?`<span class="on" style="color:${EL[it.el.k].c}">${EL[it.el.k].ic} ${EL[it.el.k].n} ${ROM[it.el.l]}</span>`:''}${slots?Array.from({length:slots},(_,i)=>{const e=ens[i];return e?`<span class="on">${ENCH[e.k].ic} ${ENCH[e.k].n} ${ROM[e.l]}</span>`:'<span>leerer Platz</span>'}).join(''):''}</div>
 <div class="eoff">${eo?`<button class="eloff" id="eEl" style="--ec:${EL[eo.k].c}" ${S.coins<eo.c?'disabled':''}><span class="eli">${EL[eo.k].ic}</span><b>Element: ${EL[eo.k].n} ${ROM[eo.l]}</b><span>${EL[eo.k].d(eo.l)}</span><small>${it.el?(it.el.k===eo.k&&it.el.l>=eo.l?'hast du schon':`ersetzt ${EL[it.el.k].n} ${ROM[it.el.l]}`):'nur für Waffen'}</small><em>${fmt(eo.c)}<i class="co"></i></em></button>`:''}${of.map((o,i)=>`<button data-eo="${i}" ${S.coins<o.c?'disabled':''}><span class="eg">${GLY.slice(i*3,i*3+3)}</span><b>${ENCH[o.k].ic} ${ENCH[o.k].n} ${ROM[o.l]}</b><span>${ENCH[o.k].d(o.l)}</span>${lbl(o)}<em>${fmt(o.c)}<i class="co"></i></em></button>`).join('')}</div>
 
 <div class="row" style="gap:8px;flex-wrap:nowrap;margin-top:10px"><button id="eRe" style="flex:1" ${S.coins<rr?'disabled':''}>🎲 Neu würfeln ${fmt(rr)}<i class="co"></i></button><button id="eBk" style="flex:1">Zurück</button></div>
 <p class="mut" style="font-size:12px;margin:8px 0 0">Zauber-Plätze und höchste Stufe steigen mit dem Golem-Level (jetzt bis Stufe ${ROM[enMax()]}).</p>`);
 d.querySelector('#eBk').onclick=()=>{d.remove();itemModal(it)};
 const eEl=d.querySelector('#eEl');if(eEl)eEl.onclick=()=>{if(S.coins<eo.c)return;if(it.el&&it.el.k===eo.k&&it.el.l>=eo.l)return toast('Das Element hast du schon so stark.');S.coins-=eo.c;it.el={k:eo.k,l:eo.l};it.ofE=null;gainXp(20+eo.l*8);trk('upgrade');
  const bx=d.querySelector('.box');bx.style.setProperty('--ec',EL[eo.k].c);bx.classList.add('elfx');sfx.reveal(4+eo.l);noise(.9,{vol:.12,freq:eo.k==='wasser'?900:eo.k==='erde'?300:5000,type:eo.k==='erde'?'lowpass':'highpass'});confetti(30);setTimeout(()=>{d.remove();toast(`${EL[eo.k].ic} Element ${EL[eo.k].n} ${ROM[eo.l]}!`);enchModal(it)},1200)};
 d.querySelector('#eRe').onclick=()=>{if(S.coins<rr)return;S.coins-=rr;it.of=null;it.ofE=null;sfx.tick();d.remove();enchModal(it)};
 d.querySelectorAll('[data-eo]').forEach(b=>b.onclick=()=>{const o=of[+b.dataset.eo];if(S.coins<o.c)return;const has=ens.find(e=>e.k===o.k);if(has&&has.l>=o.l)return toast('Den Zauber hast du schon so stark.');
  S.coins-=o.c;if(has)has.l=o.l;else if(ens.length<slots)ens.push({k:o.k,l:o.l});else{const lo=[...ens].sort((a,b)=>a.l-b.l)[0];Object.assign(lo,{k:o.k,l:o.l})}
  it.of=null;gainXp(12+o.l*6);trk('upgrade');const bx=d.querySelector('.box');bx.classList.add('enfx');sfx.reveal(3+o.l);noise(.8,{vol:.1,freq:7000,type:'highpass'});
  setTimeout(()=>{d.remove();toast(`✨ ${ENCH[o.k].n} ${ROM[o.l]}!`);enchModal(it)},1100)})}
/* ================= Tagesbelohnung ================= */
const DAYS=[['holz','Holzkiste'],['holz','Holzkiste'],['eisen','Eisenkiste'],['eisen','Eisenkiste'],['eisen','Eisenkiste'],['gold','Goldkiste'],['kristall','Kristallkiste']];
/* ================= Tägliche Motivation ================= */
function notify(k,title,body){if(!S.ntf||!document.hidden||typeof Notification==='undefined'||Notification.permission!=='granted')return;S.ntfT=S.ntfT||{};if(Date.now()-(S.ntfT[k]||0)<15*60000)return;S.ntfT[k]=Date.now();const o={body,icon:'icon-192.png',badge:'icon-192.png',tag:'gm-'+k};try{if(navigator.serviceWorker&&navigator.serviceWorker.controller)navigator.serviceWorker.ready.then(r=>r.showNotification(title,o));else new Notification(title,o)}catch(e){}}
const isWE=()=>{const d=new Date().getDay();return d===0||d===6},isFri=()=>new Date().getDay()===5;
const dStr=(o=0)=>{const d=new Date();d.setDate(d.getDate()+o);return d.toDateString()};
function dailyRoll(){const D=S.daily,t=dStr();if(D.last===t)return;D.streak=D.last===dStr(-1)?D.streak+1:1;D.last=t}
const giftOpen=()=>S.daily.claimed!==dStr()&&!tutOn();
const streakMult=()=>1+Math.min(S.daily.streak,30)*.05;
function giftModal(){dailyRoll();const day=(S.daily.streak-1)%7,can=giftOpen(),bonus=Math.max(Math.round(80*(1+S.w)*streakMult()),Math.round(cpm()*5*streakMult()));
 const d=modal(`<h2>Tagesbelohnung</h2><div class="streak"><span class="fl">🔥</span><b class="num">${S.daily.streak}</b><span>Tage in Folge<br><small class="mut">Bonus: ×${streakMult().toFixed(2).replace('.',',')} auf die Münzen</small></span></div>
 <div class="cal">${DAYS.map(([t,n],i)=>`<div class="${i===day?'now':''} ${i<day||(i===day&&!can)?'done':''}"><b>Tag ${i+1}</b><span class="ic" style="filter:${t==='holz'?'none':t==='eisen'?'grayscale(1) brightness(1.3)':t==='gold'?'saturate(2) brightness(1.2)':'hue-rotate(220deg) saturate(2)'}">${ICO.chest}</span>${i===6?'<small>+50 💎</small>':''}</div>`).join('')}</div>
 <p class="mut" style="font-size:13px">Verpasst du einen Tag, beginnt die Serie von vorne.</p>
 <button class="go big-btn" id="gOk" ${can?'':'disabled'}>${can?`Tag ${day+1} abholen (+${fmt(bonus)})`:'Morgen wieder!'}</button><button id="gX" style="width:100%;margin-top:8px">Schließen</button>`);
 d.querySelector('#gX').onclick=()=>d.remove();
 d.querySelector('#gOk').onclick=e=>{e.stopPropagation();if(!giftOpen())return;S.daily.claimed=dStr();S.coins+=bonus;if(day===6)S.gems+=50;gainXp(25);d.remove();header();render();chest(`Tagesbelohnung Tag ${day+1}`,DAYS[day][0])}}
// Gratis-Kiste alle 4 Stunden (max. 2 gespeichert)
const FREE_MS=4*3600*1000;
function freeTick(){const f=S.free,now=Date.now();if(f.n>=2){f.t=0;return}if(!f.t)f.t=now+FREE_MS;while(f.n<2&&now>=f.t){f.n++;f.t=f.n<2?f.t+FREE_MS:0}}
const tLeft=ms=>{const s_=Math.max(0,Math.ceil(ms/1000)),h=Math.floor(s_/3600),m=Math.floor(s_%3600/60),x=s_%60;return h?`${h}h ${String(m).padStart(2,'0')}m`:`${m}:${String(x).padStart(2,'0')}`};
function freeClaim(){freeTick();if(S.free.n<1)return;S.free.n--;if(!S.free.t)S.free.t=Date.now()+FREE_MS;gainXp(10);chest('Gratis-Kiste',Math.random()<.22?'eisen':'holz')}
// Glücksrad
const WHEEL=[['coins',1,'Münzen','#ffb23a',24],['gems',5,'5 💎','#3ad6ff',16],['bars',5,'Barren','#c8a06a',16],['pots',2,'2 Tränke','#ff5ab0',14],['coins',3,'Viele Münzen','#ffd23a',12],['chest','eisen','Eisenkiste','#9fb8d0',10],['gems',25,'25 💎','#6af0ff',5],['chest','gold','GOLDKISTE','#ffe14a',3]];
const dchOpen=()=>S.dch!==dStr()&&!tutOn()&&(S.w>0||S.st>3);
function dailyFoe(){const st=Math.max(1,Math.min(9,S.st===10?9:S.st)),e=foe(S.w,st);e.n='Tages-Boss: '+e.n;e.hp=Math.round(e.hp*3.2);e.dmg=Math.round(e.dmg*1.35);e.elite=true;e.daily=true;return e}
// Sammelbuch
const COLM=[[3,'3 verschiedene Teile geschmiedet',['gems',10]],[8,'8 verschiedene Teile',['gems',25]],[15,'15 verschiedene Teile',['chest','gold']],[25,'25 verschiedene Teile',['gems',80]],[BPS.length,'Alle Teile geschmiedet!',['chest','kristall']]];
const RARM=[[4,'Legendär erreicht',['gems',15]],[8,'Glorreich erreicht',['gems',30]],[12,'Astral erreicht',['chest','gold']],[15,'Göttlich erreicht',['gems',100]],[20,'Ewig erreicht',['chest','kristall']],[25,'Verpixelt erreicht',['gems',300]]];
const colN=()=>Object.keys(S.col).length;
const colClaimable=()=>COLM.filter(([n],i)=>colN()>=n&&!S.colGot['c'+i]).length+RARM.filter(([r],i)=>(S.cnt.bestR0??-1)>=r&&!S.colGot['r'+i]).length;
function colModal(){const best=S.cnt.bestR0??-1;
 const row=(k,ok,txt,rw,prog)=>`<div class="cm ${ok?'ok':''} ${S.colGot[k]?'got':''}"><span>${txt}${prog?`<small class="mut"> ${prog}</small>`:''}</span><button class="go" data-colget="${k}" ${ok&&!S.colGot[k]?'':'disabled'}>${S.colGot[k]?'✓':rwName(rw)}</button></div>`;
 const d=modal(`<h2>Sammelbuch</h2><div class="xpb"><i style="width:${colN()/BPS.length*100}%"></i><span>${colN()} / ${BPS.length} Teile entdeckt</span></div>
 <div class="colgrid">${BPS.map(b=>{const r=S.col[b.id];return `<div class="cg ${r===undefined?'no':'r'+r}" title="${b.n}">${r===undefined?'<span class="q">?</span>':itemSVG({bp:b.id,mat:'silber',rar:r})}<small>${r===undefined?'???':b.n}</small></div>`}).join('')}</div>
 <h3 style="margin:12px 0 6px">Meilensteine</h3><div class="cms">${COLM.map(([n,t,rw],i)=>row('c'+i,colN()>=n,t,rw,`${Math.min(colN(),n)}/${n}`)).join('')}${RARM.map(([r,t,rw],i)=>row('r'+i,best>=r,t,rw,'')).join('')}</div>
 <button class="big-btn" id="colX" style="margin-top:10px">Schließen</button>`);
 d.querySelector('#colX').onclick=()=>{d.remove();render()};
 d.querySelectorAll('[data-colget]').forEach(b=>b.onclick=e=>{e.stopPropagation();const k=b.dataset.colget,i=+k.slice(1),m=(k[0]==='c'?COLM:RARM)[i];if(S.colGot[k])return;S.colGot[k]=1;sfx.quest();confetti(40);d.remove();if(!giveRw(m[2],'Sammelbuch-Kiste')){toast(`📖 ${rwName(m[2])}`);colModal()}})}
const SEAS=[{id:'winter',n:'Frostfest',ic:'❄',cur:'Schneeflocken',c:'#bfe8ff',from:[11,1],to:[0,6],foe:['Schneemann-Schleim','schleim','#f4fbff'],skin:'frostbart'},
 {id:'halloween',n:'Gruselnacht',ic:'🎃',cur:'Kürbisse',c:'#ff9a2a',from:[9,15],to:[10,2],foe:['Kürbis-Goblin','goblin','#ff8a1a'],skin:'kuerbis',pt:'🦇'},
 {id:'fruehling',n:'Blütenfest',ic:'🌸',cur:'Blüten',c:'#ff9ad8',from:[2,20],to:[3,25],foe:['Blüten-Schleim','schleim','#ffb0e0'],skin:'bluete',pt:'🌸'},
 {id:'sommer',n:'Sonnenfest',ic:'☀',cur:'Sonnensteine',c:'#ffd23a',from:[6,1],to:[7,31],foe:['Sand-Goblin','goblin','#e8c06a'],skin:'sonne',pt:'✦'}];
function seaLeft(){const z=season();if(!z)return 0;const d=new Date(),y=d.getFullYear()+(z.to[0]<d.getMonth()?1:0),e=new Date(y,z.to[0],z.to[1],23,59);return Math.max(0,Math.ceil((e-d)/864e5))}
function season(){const d=new Date(),m=d.getMonth(),day=d.getDate(),v=m*40+day;for(const z of SEAS){const a=z.from[0]*40+z.from[1],b=z.to[0]*40+z.to[1];if(a<=b?v>=a&&v<=b:v>=a||v<=b)return z}return null}
function seaGive(n){const z=season();if(!z||tutOn())return 0;if(!S.sea||S.sea.k!==z.id)S.sea={k:z.id,n:0,b:{}};S.sea.n+=n;cnt('sea',n);return n}
const SEAOFF=z=>[['skin',`${z.ic} Event-Skin`,'Exklusiver Golem-Skin',150],['chest','Event-Truhe','Kristall-Truhe',80],['gems','50 Kristalle','',60],['pot','3 Heiltränke','',30]];
function seasonCard(){const z=season();if(!z||tutOn())return'';const n=(S.sea&&S.sea.k===z.id)?S.sea.n:0;
 return `<div class="card seac" style="--sc:${z.c}"><div class="seasnow">${Array.from({length:14},(_,i)=>`<i style="--x:${(i*7.3)%100}%;--d:${(i*.61)%4}s;--t:${5+(i*.7)%4}s">${z.pt||'❄'}</i>`).join('')}</div>
 <div class="sec"><h3>${z.ic} Event: ${z.n}</h3><b style="color:var(--sc)">${z.ic} ${fmt(Math.floor(n))}</b></div><div class="mut" style="font-size:12px;margin-top:-2px">⏳ noch ${seaLeft()} ${seaLeft()===1?'Tag':'Tage'}</div>
 <p class="mut" style="margin:2px 0 8px;font-size:13px">${z.cur} bekommst du für Dungeon-Siege und Abgrund-Tiefen. Spezial-Gegner geben extra!</p>
 <button class="big-btn go" id="seaShop" style="width:100%">${z.ic} Event-Laden</button></div>`}
function seaShop(){const z=season();if(!z)return;const n=S.sea&&S.sea.k===z.id?S.sea.n:0,b=(S.sea&&S.sea.b)||{};
 const d=modal(`<h2>${z.ic} ${z.n}-Laden</h2><p style="text-align:center;margin:0 0 8px">Du hast <b style="color:${z.c}">${z.ic} ${fmt(Math.floor(n))}</b> ${z.cur}</p><div class="shopl">${SEAOFF(z).map(([k,t,dd,c])=>{const own=k==='skin'&&S.skins.has(z.skin);return `<button data-so="${k}" data-c="${c}" ${own||n<c?'disabled':''}><span class="shi">${k==='skin'?snapImg('skin:'+z.skin,()=>golemSVG(z.skin,{})):k==='chest'?'🎁':k==='gems'?'💎':'🧪'}</span><span><b>${t}</b><small>${own?'schon freigeschaltet':dd}</small></span><em>${z.ic} ${c}</em></button>`}).join('')}</div><button class="big-btn" id="soX" style="width:100%;margin-top:8px">Schließen</button>`);
 d.querySelector('#soX').onclick=()=>{d.remove();render()};
 d.querySelectorAll('[data-so]').forEach(x=>x.onclick=()=>{const k=x.dataset.so,c=+x.dataset.c;if(S.sea.n<c)return;S.sea.n-=c;sfx.buy();d.remove();
  if(k==='skin'){S.skins.add(z.skin);S.skin=z.skin;confetti(60);toast(`${z.ic} Event-Skin freigeschaltet!`);render()}else if(k==='chest'){render();chest(z.n+'-Truhe','kristall')}else if(k==='gems'){S.gems+=50;toast('+50 Kristalle');render()}else{S.potions+=3;toast('+3 Heiltränke');render()}if(k!=='chest')seaShop()})}
function todayCard(){return todayCard0()+dqCard()+seasonCard()}
function todayCard0(){dailyRoll();freeTick();const fc=S.free.n,g=giftOpen(),cc=colClaimable();
 const tile=(id,ic_,t,sub,on)=>`<button class="tday ${on?'on':''}" id="${id}"><span class="ti">${ic_}</span><b>${t}</b><small>${sub}</small></button>`;
 const ev=isWE()?'<div class="evbanner">🎉 <b>Wochenend-Event!</b> Doppelte Dungeon-Beute (Münzen, Kristalle, +1 Teil) und doppelte Mine-Ausbeute.</div>':'';
 if(!fc&&!g&&!cc)return `${ev}<div class="todayS"><span>☀️ Alles abgeholt · 🔥 ${S.daily.streak} Tag${S.daily.streak===1?'':'e'} Serie</span><span class="mut">Kiste in <span data-l="freeT">${tLeft(S.free.t-Date.now())}</span></span><button id="tCol" class="mini">📖 ${colN()}/${BPS.length}</button></div>`;
 return `${ev}<div class="card today"><div class="sec"><h3>☀️ Heute</h3><span class="mut">🔥 ${S.daily.streak} Tag${S.daily.streak===1?'':'e'} Serie</span></div><div class="tgrid t3">
 ${tile('tGift',ICO.gift,'Tagesbonus',g?'Abholen!':'Morgen',g)}
 ${tile('tFree',ICO.chest,'Gratis-Kiste',fc?`${fc}× bereit`:`<span data-l="freeT">${tLeft(S.free.t-Date.now())}</span>`,fc>0)}
 ${tile('tBadge','🏅','Abzeichen',achReady()?`${achReady()} abholen!`:`${Object.keys(S.ach).length}/${ACH.length}`,achReady()>0)}</div></div>`}
function giftModalLegacy(){giftModal()}
const GOLS_T={kristall:'Spiegelherz',granit:'Granit-Meister',schatten:'Schattenmeister',bollwerk:'Unbezwingbar',runen:'Runenweiser',titan:'Vulkanherz'};
const TITLES=[['neuling','Neuling',()=>true,'Von Anfang an'],['schmied','Schmied',()=>(S.cnt.forge||0)>=10,'10 Teile geschmiedet'],['meisterschmied','Meisterschmied',()=>(S.cnt.forge||0)>=100,'100 Teile geschmiedet'],['legende','Legendenschmied',()=>(S.cnt.bestR0??-1)>=4,'Legendär geschmiedet'],['goettlich','Göttlicher Schmied',()=>(S.cnt.bestR0??-1)>=15,'Göttlich geschmiedet'],['drachen','Drachentöter',()=>S.w>=4||S.cleared,'Kristalldrache besiegt'],['turm','Abgrundtaucher',()=>S.tw.best>=10,'Abgrund Tiefe 10'],['sammler','Sammler',()=>colN()>=15,'15 Teile im Sammelbuch'],['dungeon','Dungeon-Meister',()=>S.dg.wins>=1,'Einen Dungeon geschafft'],['treu','Treue Seele',()=>S.daily.streak>=7,'7 Tage Serie'],['wurm','Edelstein-Jäger',()=>(S.cnt.gemev||0)+(S.cnt.worm||0)>=10,'10 seltene Edelsteine gefunden'],['retter','Weltenretter',()=>S.cleared,'Alle Welten geschafft']];
TITLES.push(['phoenix','Phönix',()=>(S.pr||0)>=1,'Einmal wiedergeboren'],['ewig','Ewiger Golem',()=>(S.pr||0)>=5,'5× wiedergeboren']);
Object.entries(GOLS_T).forEach(([id,n])=>TITLES.push(['gm'+id,n,()=>((S.golW||{})[id]||0)>=3,'Mit diesem Golem einen Dungeon auf Schwer geschafft']));TITLES.push(['wkc3','Wochen-Champion',()=>(S.wkw||0)>=3,'3 Wochen-Herausforderungen geschafft']);TITLES.push(['gall','Golem-Flüsterer',()=>Object.keys(GOLS_T).every(id=>((S.golW||{})[id]||0)>=1),'Mit allen 5 Golems einen Dungeon geschafft']);
WORLDS.forEach((w,d)=>TITLES.push(['dgb'+d,w.n+'-Bezwinger',()=>dgClr(d,2),w.n+' auf Schwer geschafft'],['dgl'+d,w.n+'-Legende',()=>dgStars(d,4)>=3,w.n+' auf Albtraum mit 3 Sternen']));
const FRAMES=[['holz','Holz','#8a6a4a',()=>true,'Standard'],['bronze','Bronze','#cd7f32',()=>S.lvl>=10,'Golem-Lv 10'],['silber','Silber','#d8e0ea',()=>S.lvl>=20,'Golem-Lv 20'],['gold','Gold','#ffd23a',()=>S.lvl>=35,'Golem-Lv 35'],['feuer','Feuer','#ff5a1a',()=>S.w>=2||S.cleared,'Lavaspinne besiegt'],['kristall','Kristall','#c77dff',()=>(S.cnt.bestR0??-1)>=10,'Kosmisch geschmiedet'],['leere','Leere','#8a6aff',()=>S.w>=9||S.cleared,'Sternenleere erreicht'],['regenbogen','Regenbogen','#ff4a9a',()=>(S.cnt.bestR0??-1)>=21,'Omega geschmiedet']];
const titleN=()=>(TITLES.find(t=>t[0]===S.prof.t)||TITLES[0])[1];
function histRec(){if(tutOn())return;const d=new Date().toISOString().slice(0,10);S.hist=S.hist||[];let h=S.hist[S.hist.length-1];if(!h||h.d!==d){h={d};S.hist.push(h);if(S.hist.length>90)S.hist.shift()}
 h.k=kraft();h.l=S.lvl;h.dg=S.dg.wins||0;h.tw=S.tw.best||0;h.it=S.cnt.bestR||0}
function sparkC(key,lbl,col){const H=(S.hist||[]).filter(h=>h[key]!==undefined),v=H.map(h=>h[key]);if(!v.length)return'';const W=300,Hh=70,mx=Math.max(...v,1),mn=Math.min(...v,0),sx=i=>v.length<2?W/2:8+i*(W-16)/(v.length-1),sy=x=>Hh-6-(x-mn)/(mx-mn||1)*(Hh-14);
 const pts=v.map((x,i)=>sx(i)+','+sy(x)).join(' '),last=v[v.length-1],first=v[0],gr=last-first;
 return `<div class="hspk"><div class="hspkh"><b>${lbl}</b><span><b style="color:${col}">${fmt(last)}</b>${v.length>1&&gr>0?` <small style="color:#7ad36a">▲ ${fmt(gr)}</small>`:''}</span></div><svg viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="none"><defs><linearGradient id="sg${key}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".45"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>${v.length>1?`<polygon points="${sx(0)},${Hh} ${pts} ${sx(v.length-1)},${Hh}" fill="url(#sg${key})"/><polyline points="${pts}" fill="none" stroke="${col}" stroke-width="2.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`:''}${v.map((x,i)=>`<circle cx="${sx(i)}" cy="${sy(x)}" r="${i===v.length-1?4:2.5}" fill="${col}"/>`).join('')}</svg><div class="hspkx"><span>${H[0].d.slice(8,10)}.${H[0].d.slice(5,7)}.</span><span>${v.length>1?'heute':'Komm morgen wieder, dann siehst du die Kurve!'}</span></div></div>`}
function histCard(){histRec();return `<h3 style="margin:12px 0 6px">📈 Dein Fortschritt</h3><div class="hspks">${sparkC('k','⚡ Kampfkraft','#ffb34a')}${sparkC('l','🗿 Golem-Level','#9be37a')}${sparkC('dg','⚔ Dungeon-Siege','#7ab8ff')}${sparkC('tw','🕳 Abgrund-Rekord','#c88aff')}</div>`}
function statTable(){const c=S.cnt,h=Math.floor((c.time||0)/3600),m=Math.floor((c.time||0)%3600/60);
 const rows=[['⏱ Spielzeit',`${h} Std. ${m} Min.`],['⚔ Kämpfe gewonnen',fmt(c.win||0)],['💥 Schaden insgesamt',fmt(c.dmg||0)],['👑 Bosse besiegt',fmt(c.boss||0)],
  ['🗝 Dungeons gestartet',fmt(c.dgrun||0)],['🏆 Dungeons geschafft',fmt(S.dg.wins||0)],['★ Sterne',`${dgTotStars()} / ${DGN*15}`],['♾ Endlos-Rekord',`Tiefe ${S.tw.best}`],
  ['🛡 Perfekt geblockt',fmt(c.perfect||0)],['↩ Konter',fmt(c.ko||0)],['🔥 Beste Combo',`x${c.combo||0}`],['🔨 Geschmiedet',fmt(c.forge||0)],['♻ Zerlegt',fmt(c.salv||0)],
  ['⛏ Erz eingesammelt',fmt(c.ore||0)],['👷 Miner',totMiners()],['🌟 Beste Seltenheit',RAR[c.bestR||0].n]];
 return `<div class="stt">${rows.map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>`}
function profModal(){const d=modal(`<h2>Profil</h2><div class="pframe fr-${S.prof.f}"><div class="pfg">${golemSVG()}</div></div><div class="pname">${esc(GN())}</div><div class="ptitle">${titleN()}</div>
 <h3 style="margin:10px 0 6px">Titel</h3><div class="plist">${TITLES.map(([id,n,ok,how])=>{const u=ok();return `<button data-pt="${id}" class="${S.prof.t===id?'on':''}" ${u?'':'disabled'}><b>${n}</b><small>${u?(S.prof.t===id?'gewählt':'wählen'):'🔒 '+how}</small></button>`}).join('')}</div>
 <h3 style="margin:10px 0 6px">Rahmen</h3><div class="plist fr">${FRAMES.map(([id,n,c,ok,how])=>{const u=ok();return `<button data-pf="${id}" class="${S.prof.f===id?'on':''}" ${u?'':'disabled'} style="--fc:${c}"><i class="fdot fr-${id}"></i><b>${n}</b><small>${u?(S.prof.f===id?'gewählt':'wählen'):'🔒 '+how}</small></button>`}).join('')}</div>
 ${S.pr?`<div class="prb">♻ Wiedergeburt ${S.pr}: <b>+${15*S.pr} % Schaden · +${10*S.pr} % Leben · +${25*S.pr} % Münzen</b></div>`:''}${histCard()}<h3 style="margin:12px 0 6px">📊 Statistik</h3>${statTable()}
 <button class="big-btn" id="pfX" style="margin-top:10px">Schließen</button>`);
 d.querySelector('#pfX').onclick=()=>{d.remove();render()};
 d.querySelectorAll('[data-pt]').forEach(b=>b.onclick=()=>{S.prof.t=b.dataset.pt;sfx.tap();d.remove();profModal()});
 d.querySelectorAll('[data-pf]').forEach(b=>b.onclick=()=>{S.prof.f=b.dataset.pf;sfx.tap();d.remove();profModal()})}
/* ================= Kisten ================= */
const CT={
 holz:{n:'Holzkiste',b:'#a0602a',d:'#4e2a0c',l:'#d08a4a',band:'#7d8894',bl:'#c9d3dd',glow:'#ffb04a',cards:[2,3]},
 eisen:{n:'Eisenkiste',b:'#7d8894',d:'#323a44',l:'#b8c4d0',band:'#c9a227',bl:'#ffe58a',glow:'#9fd8ff',cards:[3,3]},
 gold:{n:'Goldkiste',b:'#e3a51c',d:'#7a4e04',l:'#ffd86a',band:'#fff3c0',bl:'#ffffff',glow:'#ffd23a',cards:[3,4]},
 smaragd:{n:'Smaragdkiste',b:'#2aa85a',d:'#0a4a24',l:'#6ae89a',band:'#d8ffe8',bl:'#ffffff',glow:'#5aff9a',cards:[4,4]},
 kristall:{n:'Kristallkiste',b:'#6a3aa8',d:'#26104a',l:'#a77ae8',band:'#6fe3ff',bl:'#e0fbff',glow:'#c77dff',cards:[4,4]},
 drachen:{n:'Drachenkiste',b:'#c83a14',d:'#4a0a04',l:'#ff7a3a',band:'#ffb020',bl:'#fff0a0',glow:'#ff6a1a',cards:[4,5]},
 sternen:{n:'Sternenkiste',b:'#2a2a7a',d:'#0a0a30',l:'#5a6ad8',band:'#c8d4ff',bl:'#ffffff',glow:'#a8b8ff',cards:[5,5]}};
const CHO=['holz','eisen','gold','smaragd','kristall','drachen','sternen'];
const CBUY={holz:150,eisen:400,gold:1200,smaragd:3200,kristall:8000,drachen:20000};
const cPrice=t=>Math.round(CBUY[t]*(1+S.w*1.3)/10)*10,cSell=t=>Math.round((CBUY[t]||40000)*(1+S.w*1.3)*.4/10)*10;
const CTAB={mult:{holz:1,eisen:1.7,gold:3,smaragd:4,kristall:5,drachen:7,sternen:9},pot:{holz:.2,eisen:.45,gold:.7,smaragd:.85,kristall:1,drachen:1,sternen:1},bp:{holz:.12,eisen:.25,gold:.45,smaragd:.5,kristall:.6,drachen:.7,sternen:.8},
 pet:{holz:0,eisen:.03,gold:.1,smaragd:.14,kristall:.22,drachen:.3,sternen:.4},it:{holz:.08,eisen:.25,gold:.6,smaragd:.85,kristall:1,drachen:1,sternen:1},fl:{holz:1,eisen:1,gold:2,smaragd:2,kristall:3,drachen:4,sternen:5},
 ru:{holz:.25,eisen:.45,gold:.75,smaragd:.9,kristall:1,drachen:1,sternen:1},ru2:{holz:0,eisen:0,gold:.15,smaragd:.25,kristall:.35,drachen:.5,sternen:.7},gem:{drachen:10,sternen:25}};
function chestSVG(t){const c=CT[t];return `<svg viewBox="0 0 200 190" aria-hidden="true">
 <ellipse cx="100" cy="176" rx="86" ry="10" fill="#0008"/>
 <ellipse class="cglow" cx="100" cy="84" rx="70" ry="16" fill="${c.glow}" opacity=".0"/>
 <rect x="18" y="82" width="164" height="90" rx="12" fill="${c.b}" stroke="${c.d}" stroke-width="5"/>
 <path d="M24 108h152M24 134h152" stroke="${c.d}" stroke-width="3" opacity=".45"/>
 <rect x="18" y="158" width="164" height="14" rx="6" fill="${c.d}"/>
 <rect x="40" y="82" width="16" height="90" fill="${c.band}" stroke="${c.d}" stroke-width="3"/><rect x="144" y="82" width="16" height="90" fill="${c.band}" stroke="${c.d}" stroke-width="3"/>
 ${[[48,96],[48,150],[152,96],[152,150]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="${c.bl}"/>`).join('')}
 <rect x="84" y="84" width="32" height="38" rx="6" fill="${c.band}" stroke="${c.d}" stroke-width="3"/><path d="M100 96a5 5 0 015 5c0 3-3 4-3 7h-4c0-3-3-4-3-7a5 5 0 015-5z" fill="${c.d}"/>
 ${t==='kristall'?`<path d="M30 172l8-22 8 22zM160 172l8-26 8 26z" fill="#6fe3ff" stroke="#e0fbff" stroke-width="1.5"/>`:''}
 <g class="lid"><path d="M14 86 Q14 30 100 26 Q186 30 186 86 Z" fill="${c.b}" stroke="${c.d}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M30 60 Q100 40 170 60" stroke="${c.l}" stroke-width="6" fill="none" opacity=".6" stroke-linecap="round"/>
  <path d="M40 84 Q40 40 48 34 L64 31 Q56 44 56 84Z M144 84 Q144 44 136 31 L152 34 Q160 40 160 84Z" fill="${c.band}" stroke="${c.d}" stroke-width="3"/>
  <rect x="12" y="78" width="176" height="12" rx="5" fill="${c.d}"/>
  ${t==='gold'||t==='kristall'?`<path d="M100 34l6 10h-12z" fill="${c.bl}"/><circle cx="100" cy="52" r="7" fill="${t==='gold'?'#ff4a5a':'#6fe3ff'}" stroke="${c.d}" stroke-width="2"/>`:''}</g></svg>`}
function bestOre(){return ORES[Math.min(13,Math.max(S.depth-1,S.w*2))]}
function chestLoot(t){const w=S.w,L=[],X=CTAB,mult=X.mult[t];
 const coins=Math.max(Math.round(R(22,48)*(1+w*1.3)*mult),Math.round(cpm()*R(.6,1.1)*mult));S.coins+=coins;L.push({ic:ICO.coin,t:fmt(coins),s:'Münzen',r:0,k:'coin',n:coins});
 const bo=bestOre(),lo=ORES[Math.max(0,ORES.indexOf(bo)-1)];
 const n1=Math.round(R(6,12)*mult*.7);S.ore[lo.id]+=n1;L.push({ic:gemI(lo.c),t:'+'+n1,s:lo.n,r:0,k:'ore:'+lo.id,n:n1});
 if(t!=='holz'||Math.random()<.5){const n2=Math.max(2,Math.round(R(2,5)*mult*.6));S.ore[bo.id]+=n2;L.push({ic:gemI(bo.c),t:'+'+n2,s:bo.n,r:1,k:'ore:'+bo.id,n:n2})}
 if(Math.random()<X.pot[t]){const np=t==='sternen'?3:CHO.indexOf(t)>=4?2:1;S.potions+=np;L.push({ic:ICO.potion,t:'+'+np,s:'Heiltrank',r:1,k:'pot',n:np})}
 if(X.gem[t]){S.gems+=X.gem[t];L.push({ic:ICO.gem,t:'+'+X.gem[t],s:'Kristalle',r:2,k:'gem',n:X.gem[t]})}
 const buy=BPS.filter(b=>!S.bps.has(b.id)&&b.un.c);
 if(buy.length&&Math.random()<X.bp[t]){const b=pick(buy);S.bps.add(b.id);L.push({ic:itemSVG({bp:b.id,mat:'gold',rar:3}),t:'Bauplan',s:b.n,r:3})}
 const np=PETS.filter(p=>!S.pets[p.id]);
 if(np.length&&Math.random()<X.pet[t]){const p=pick(np);givePet(p.id);L.push({ic:petSVG(p.id),t:'Begleiter!',s:p.n,r:4})}
 if(Math.random()<X.it[t]){const floor=X.fl[t],bp=BP(pick([...S.bps])),mo=bestOre().id;
  const it=makeItem(bp.id,{[mo]:Math.min(bp.max,bp.min+2)},R(.5,.9));
  if(it.rar<floor){const k=RAR[floor].m/RAR[it.rar].m;it.dmg=Math.round(it.dmg*k);it.hp=Math.round(it.hp*k);it.rar=floor}
  it.nw=1;S.items.push(it);L.push({ic:itemSVG(it),t:RAR[it.rar].n,s:it.name,r:it.rar})}
 if(Math.random()<X.ru[t]){const k=giveRune(X.ru2[t]);L.push({ic:runeI(k,40),t:RUNES[k.split(':')[0]].n+'-Rune',s:'Stufe '+k.split(':')[1],r:2,k:'rune:'+k,n:1})}
 const max=CT[t].cards[1];return L.sort((a,b)=>a.r-b.r).slice(-max)}
function cOdds(t){const X=CTAB,p=v=>Math.round(v*100)+' %';return [[ICO.coin,'Münzen & Erz','100 %'],[ICO.potion,'Heiltrank',p(X.pot[t])],...(X.gem[t]?[[ICO.gem,X.gem[t]+' Kristalle','100 %']]:[]),[runeI('kraft:'+(X.ru2[t]>.3?2:1),22),'Rune',p(X.ru[t])],[itemSVG({bp:'kurzschwert',mat:'gold',rar:X.fl[t]}),'Ausrüstung'+(X.fl[t]>1?' (mind. '+RAR[X.fl[t]].n+')':''),p(X.it[t])],[ICO.chest,'Bauplan',p(X.bp[t])],...(X.pet[t]?[[ICO.star,'Begleiter',p(X.pet[t])]]:[])]}
function decoy(t){const r=Math.random(),X=CTAB;if(r<.3)return{ic:ICO.coin,t:'Münzen',r:0};if(r<.45)return{ic:gemI(pick(ORES).c),t:'Erz',r:0};if(r<.55)return{ic:ICO.potion,t:'Trank',r:1};if(r<.7)return{ic:runeI(pick(Object.keys(RUNES))+':1',40),t:'Rune',r:2};if(r<.8)return{ic:itemSVG({bp:pick(BPS).id,mat:'gold',rar:3}),t:'Bauplan',r:3};
 if(r<.95){const rr=Math.min(RAR.length-1,X.fl[t]+Math.floor(Math.random()*3));return{ic:itemSVG({bp:pick(BPS).id,mat:pick(ORES).id,rar:rr}),t:RAR[rr].n,r:rr}}return{ic:'<span class="unk">?</span>',t:'Begleiter',r:4}}
function giveRune(up=0){const k=pick(Object.keys(RUNES))+':'+(Math.random()<up?2:1);S.runes[k]=(S.runes[k]||0)+1;return k}
const cTier=(src,tier)=>tier||(/Boss/.test(src||'')?(S.cleared?'kristall':'gold'):/Tages/.test(src||'')?'eisen':/Auftrag/.test(src||'')?(Math.random()<.35?'eisen':'holz'):'holz');
const chCount=()=>CHO.reduce((a,t)=>a+((S.chs||{})[t]||0),0);
function chest(src,tier){const t=cTier(src,tier);if(tutOn()||/Tutorial/.test(src||''))return chestOpen(src,t);const c=CT[t];sfx.reveal(2);
 const d=modal(`<div class="cget" style="--cc:${c.glow}"><div class="cgetb">${esc(src||'Kiste')}</div><div class="cgimg">${chestSVG(t)}</div><h2>${c.n}</h2><p class="mut">Ausrüstung, Runen, Baupläne & mehr</p>
 <button class="go big-btn" id="cNow" style="width:100%">🔓 Jetzt öffnen</button><button class="big-btn" id="cLater" style="width:100%;margin-top:8px">📦 Später öffnen</button></div>`,'cmodal');confetti(25);
 d.querySelector('#cNow').onclick=()=>{d.remove();chestOpen(src,t)};
 d.querySelector('#cLater').onclick=()=>{d.remove();S.chs=S.chs||{};S.chs[t]=(S.chs[t]||0)+1;sfx.tap();toast(`📦 ${c.n} eingelagert – öffnen im Shop bei „Deine Kisten“`);render();nav()}}
function chestOpen(src,t,after){const c=CT[t];let taps=0,opened=false;
 const d=modal(`<h2>${esc(src||c.n)}</h2><div class="mut" style="margin-top:-4px">${c.n}</div><div class="cstage" style="--cc:${c.glow}"><div class="crays"></div><div class="cflash"></div><button class="chest-hit" aria-label="Kiste antippen">${chestSVG(t)}</button></div>
 <div id="cbot"><div class="codds">${cOdds(t).map(([i,n,p])=>`<span><i>${i}</i>${n} <b>${p}</b></span>`).join('')}</div><div class="tapc">Tippe 3× auf die Kiste!</div></div>`,'cmodal');
 const hit=d.querySelector('.chest-hit'),st=d.querySelector('.cstage'),bot=d.querySelector('#cbot'),gl=d.querySelector('.cglow');let c3=null;
 if(G3&&G3.mountChest&&!(window.__TEST&&!window.__TEST.f3)){try{const h=document.createElement('div');h.className='c3d';hit.append(h);c3=G3.mountChest(h,c);hit.classList.add('has3d')}catch(e){console.warn(e)}}
 hit.onclick=e=>{e.stopPropagation();if(opened)return;taps++;
  hit.classList.remove('sh1','sh2','sh3');void hit.offsetWidth;hit.classList.add('sh'+Math.min(3,taps));if(c3)c3.hit(taps);
  tone(80+taps*40,.18,{type:'square',vol:.12,slide:.6});noise(.1,{vol:.25,freq:400+taps*300});buzz(30*taps);gl.setAttribute('opacity',(.25*taps).toFixed(2));
  if(taps<3){bot.querySelector('.tapc').textContent=['','Noch 2×!','Noch 1×!'][taps];return}
  opened=true;cnt('chest');if(c3)c3.open();setTimeout(()=>{st.classList.add('open');sfx.chest();buzz(120);
   const L=chestLoot(t),best=L[L.length-1];d._L=L;saveGame(true);
   bot.innerHTML=`<div class="reel"><div class="strip"></div><div class="mark"></div></div><button class="big-btn" id="cSkip" style="width:100%;margin-top:8px">Überspringen</button>`;
   reelSpin(bot.querySelector('.reel'),best,t)},260)};
 // loot reveal
 const reveal=L=>{sfx.reveal(t==='sternen'?6:t==='drachen'||t==='kristall'?4:t==='gold'||t==='smaragd'?3:2);confetti(t==='holz'?40:90);
  bot.innerHTML=`<div class="loot">${L.map((x,i)=>`<div class="lcard" style="--lc:${x.r?RAR[x.r].c:'#5e4a39'};--lg:${x.r>=2?RAR[x.r].c+'88':'transparent'};animation-delay:${.1+i*.2}s"><div class="lic">${x.ic}</div><b>${x.t}</b><small class="mut">${esc(x.s)}</small></div>`).join('')}</div><button class="go big-btn" id="cOk" style="animation:lc .4s ${.2+L.length*.2}s backwards">Einsammeln</button>`;
  L.forEach((x,i)=>setTimeout(()=>tone(600+x.r*180,.12,{type:'triangle',vol:.07}),200+i*200));
  bot.querySelector('#cOk').onclick=()=>{d.remove();render();nav();after&&after()}};
 function reelSpin(el,win,t,cb){const N=42,WI=36,CW=92,items=[];for(let i=0;i<N;i++)items.push(i===WI?win:decoy(t));
  const sp=el.querySelector('.strip');sp.innerHTML=items.map(x=>`<div class="ci" style="--rc:${x.r?RAR[x.r].c:'#8a7a64'}"><div class="cii">${x.ic}</div><span>${x.t}</span></div>`).join('');
  const dur=(window.__TEST?300:3200+CHO.indexOf(t)*350);let t0=0,last=-1,done=false;const rw=el.clientWidth,tg=WI*CW+CW/2-rw/2+R(-.3,.3)*CW*.7;
  const fin=()=>{if(done)return;done=true;sp.style.transform=`translateX(${-tg}px)`;const w=sp.children[WI];w.classList.add('win');sfx.reveal(Math.min(8,2+win.r/2));buzz(60);setTimeout(()=>reveal(d._L),700)};
  const fr=now=>{if(done||!d.isConnected)return;if(!t0)t0=now;const p=Math.min(1,(now-t0)/dur),x=tg*(1-Math.pow(1-p,4));sp.style.transform=`translateX(${-x}px)`;const ix=Math.floor((x+rw/2)/CW);if(ix!==last){last=ix;tone(900+Math.random()*200,.03,{type:'square',vol:.03})}if(p>=1)fin();else requestAnimationFrame(fr)};requestAnimationFrame(fr);
  d.querySelector('#cSkip').onclick=fin}
}
function chestMany(t,n){n=Math.min(n,(S.chs||{})[t]||0);if(!n)return;S.chs[t]-=n;cnt('chest',n);const all=[];for(let i=0;i<n;i++)all.push(...chestLoot(t));saveGame(true);
 const sum={},big=[];for(const x of all){if(x.k){const k=x.k;if(!sum[k])sum[k]={...x,n:0};sum[k].n+=x.n}else big.push(x)}
 const sm=Object.values(sum).map(x=>({...x,t:(x.k==='coin'?fmt(x.n):'+'+fmt(x.n))}));big.sort((a,b)=>b.r-a.r);
 sfx.chest();sfx.reveal(5);confetti(100);
 const d=modal(`<h2>${n}× ${CT[t].n}</h2><div class="loot many">${[...big,...sm].map((x,i)=>`<div class="lcard" style="--lc:${x.r?RAR[x.r].c:'#5e4a39'};--lg:${x.r>=2?RAR[x.r].c+'88':'transparent'};animation-delay:${Math.min(2,.05+i*.08)}s"><div class="lic">${x.ic}</div><b>${x.t}</b><small class="mut">${esc(x.s)}</small></div>`).join('')}</div><button class="go big-btn" id="cOk" style="width:100%;margin-top:10px">Super!</button>`,'cmodal');
 d.querySelector('#cOk').onclick=()=>{d.remove();render();nav()}}
function chestCard(){const own=CHO.filter(t=>(S.chs||{})[t]>0);
 return `<div class="card kist"><div class="sec"><h3>📦 Kisten</h3><span class="mut">${chCount()} gelagert</span></div>
 ${own.length?`<div class="kgrid">${own.map(t=>{const n=S.chs[t];return `<div class="kc" style="--rc:${CT[t].glow}"><button class="kimg" data-kopen="${t}" aria-label="${CT[t].n} öffnen">${chestSVG(t)}</button><b>${CT[t].n}</b><span class="kn">×${n}</span><button class="go" data-kopen="${t}">Öffnen</button><div class="kmore">${n>=3?`<button data-kmany="${t}" data-n="3">3×</button>`:''}${n>=10?`<button data-kmany="${t}" data-n="10">10×</button>`:''}<button data-ksell="${t}" title="Verkaufen">${fmt(cSell(t))}<i class="co"></i></button></div></div>`}).join('')}</div>`:'<p class="mut hlp" style="font-size:13px;margin:4px 0">Noch keine Kisten gelagert. Kisten bekommst du von Bossen, Aufträgen, Erfolgen und hier im Laden.</p>'}
 <h3 style="margin:12px 0 6px">Kisten kaufen</h3><div class="kgrid2">${CHO.map(t=>{const p=CBUY[t]?cPrice(t):0,X=CTAB;return `<div class="kt" style="--rc:${CT[t].glow}"><button class="kimg" data-kinfo="${t}" aria-label="${CT[t].n} Inhalt">${chestSVG(t)}</button><b>${CT[t].n}</b><small>${X.fl[t]>1?'mind. '+RAR[X.fl[t]].n:'Für den Anfang'}</small>${p?`<button class="go" data-kbuy="${t}" ${S.coins<p?'disabled':''}>${fmt(p)}<i class="co"></i></button>`:'<span class="kpill">Nur von Bossen</span>'}</div>`}).join('')}</div>
 <p class="mut" style="font-size:12px;margin:6px 0 0">Tippe auf eine Kiste, um zu sehen, was drin sein kann.</p></div>`}
function chestInfo(t){const d=modal(`<h2>${CT[t].n}</h2><div class="cgimg" style="--cc:${CT[t].glow}">${chestSVG(t)}</div><div class="codds big">${cOdds(t).map(([i,n,p])=>`<span><i>${i}</i>${n} <b>${p}</b></span>`).join('')}</div><p class="mut" style="font-size:12px;text-align:center">Je besser die Kiste, desto mehr Karten und desto seltener die Ausrüstung.</p><button class="big-btn" id="kiX" style="width:100%">Schließen</button>`);d.querySelector('#kiX').onclick=()=>d.remove()}
function chestClick(t,ds){
 if(ds.kopen){const k=ds.kopen;if(!(S.chs[k]>0))return true;S.chs[k]--;chestOpen(CT[k].n,k);return true}
 if(ds.kmany){chestMany(ds.kmany,+ds.n);return true}
 if(ds.kinfo){chestInfo(ds.kinfo);return true}
 if(ds.ksell){const k=ds.ksell;if(!(S.chs[k]>0))return true;const v=cSell(k);S.chs[k]--;S.coins+=v;sfx.coin();toast(`${CT[k].n} verkauft: +${fmt(v)}<i class="co"></i>`);render();nav();return true}
 if(ds.kbuy){const k=ds.kbuy,p=cPrice(k);if(S.coins<p)return true;S.coins-=p;sfx.buy();S.chs=S.chs||{};S.chs[k]=(S.chs[k]||0)+1;toast(`📦 ${CT[k].n} gekauft!`);render();nav();return true}
 return false}
/* ================= Tutorial ================= */
const TUT=[
 {t:'Hol deinen ersten <b>Miner</b>. Er baut ab jetzt ganz von allein Kupfer ab.',tabs:['mine'],el:'#buyMiner',ok:()=>S.mn.sh[0].lv>0},
 {t:'Der Aufzug bringt das Erz ins <b>Lager</b>. Tippe auf <b>Einsammeln</b>, bis du <b>4 Kupfer</b> hast.',tabs:['mine'],el:'#collect',ok:()=>S.ore.kupfer>=4||S.bar.kupfer+qBars('kupfer')>=2||S.items.length>0},
 {t:'Genug Kupfer! Ab in die <b>Schmiede</b>.',tabs:['mine','forge'],el:'[data-tab=forge]',ok:()=>S.tab==='forge'||S.items.length>0},
 {t:'Im <b>Ofen</b> wird aus 2 Erz 1 Barren. Tippe bei Kupfer auf <b>Alle</b> und warte kurz.',tabs:['forge'],el:()=>S.furn.q.length?'.furnace':'[data-smelt=kupfer][data-n=all]',ok:()=>S.bar.kupfer>=2||S.items.length>0,fix:()=>{if(S.tab==='forge'&&ftab!=='ofen'){ftab='ofen';render()}}},
 {t:'Barren fertig! Leg mit <b>+</b> zwei Kupfer-Barren in dein <b>Kurzschwert</b>.',tabs:['forge'],el:'.plus[data-o=kupfer]',ok:()=>fm.kupfer>=2||S.items.length>0,fix:()=>{if(S.tab==='forge'&&ftab!=='schmiede'){ftab='schmiede';render()}}},
 {t:'Es gibt 30 Seltenheiten – mit Glück wird es was Besonderes. <b>Schmieden!</b>',tabs:['forge'],el:'#forgeGo',ok:()=>S.items.length>0},
 {t:()=>`Deine erste Waffe! Drück <b>Ausrüsten</b>, damit ${GN()} sie in die Hand nimmt.`,tabs:['forge','golem'],el:'#equipNow',ok:()=>!!S.eq.waffe,fix:()=>{if(!$('#equipNow')&&!$('.mg')&&S.items[0]){S.eq.waffe=S.items[0].id}}},
 {t:()=>S.tab==='fight'?'Zeit für einen <b>Probekampf</b>! Im Kampf zeige ich dir Angriff, Block und Ausweichen.':`${GN()} ist bewaffnet. Ab in den <b>Dungeon</b>!`,tabs:['forge','golem','fight'],el:()=>S.tab==='fight'?'#startFight':'[data-tab=fight]',ok:()=>S.st>1}];
const tutOn=()=>S.tut<TUT.length;
function tutAllowed(){return tutOn()?TUT[S.tut].tabs:null}
let tutLast=-1,typeT=null;
function typeIn(el){clearInterval(typeT);
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[];let n;
 while(n=w.nextNode())if(!n.parentElement.closest('small'))nodes.push(n);
 const chars=[];
 for(const t of nodes){const f=document.createDocumentFragment();for(const c of t.textContent){const sp=document.createElement('span');sp.className='tc';sp.textContent=c;f.append(sp);chars.push(sp)}t.replaceWith(f)}
 let i=0;typeT=setInterval(()=>{for(let k=0;k<1&&i<chars.length;k++){const sp=chars[i++];sp.classList.add('on');if(sp.textContent===' '&&i<chars.length)chars[i++].classList.add('on')}if(i>=chars.length)clearInterval(typeT)},32)}
function tutHL(){const b=$('#tut'),ar=$('#arrow');
 const off=()=>{b.style.display='none';ar.style.display='none';$$('.hl').forEach(e=>e.classList.remove('hl'))};
 if(!tutOn()||$('.mg')||F||($('.modal')&&!$('#equipNow')))return off();
 const s=TUT[S.tut],e=s.el?$(typeof s.el==='function'?s.el():s.el):null;
 $$('.hl').forEach(x=>{if(x!==e)x.classList.remove('hl')});
 b.style.display='block';const html=`<small>Tutorial ${S.tut+1}/${TUT.length}</small>${typeof s.t==='function'?s.t():s.t}`;if(b.dataset.k!==html){b.dataset.k=html;b.innerHTML=html;typeIn(b)}
 const vh=innerHeight,bh=b.offsetHeight;let cy=vh/2;
 if(e){if(!e.classList.contains('hl'))e.classList.add('hl');
  if(tutLast!==S.tut&&!e.closest('nav,header')){const r0=e.getBoundingClientRect();if(r0.top<90||r0.bottom>vh-90)e.scrollIntoView({block:'center',behavior:'smooth'})}
  const r=e.getBoundingClientRect(),down=r.top>130;
  ar.style.display='block';ar.style.left=(r.left+r.width/2)+'px';
  ar.style.top=(down?r.top-62:r.bottom+6)+'px';ar.style.transform=down?'':'rotate(180deg)';
  const t0=down?r.top-70:r.top,b0=down?r.bottom:r.bottom+70;
  if(cy+bh/2+12>t0&&cy-bh/2-12<b0){
   const above=(t0-12)/2+40, below=(b0+12+vh-70)/2;
   cy=(t0-bh-20>90)?Math.max(bh/2+90,Math.min(above,t0-bh/2-16)):Math.min(vh-bh/2-80,Math.max(below,b0+bh/2+16))}
  if($('.modal'))cy=bh/2+6}
 else ar.style.display='none';
 b.style.top=cy+'px';tutLast=S.tut}
$('#view').addEventListener('scroll',()=>tutHL(),{passive:true});addEventListener('resize',()=>{setHud();tutHL()});
function setHud(){const h=$('header');if(h)document.documentElement.style.setProperty('--hud',h.offsetHeight+'px')}
let tutDoneShown=false;
function tutCheck(){if(!tutOn())return;let ch=false;while(tutOn()&&TUT[S.tut].ok()){S.tut++;ch=true}
 if(tutOn()&&TUT[S.tut].fix)TUT[S.tut].fix();
 if(ch){nav();if(!tutOn()&&!tutDoneShown){tutDoneShown=true;initQuests();header();confetti(80);sfx.win();
  note('Tutorial geschafft! 🎉','<p>Du kennst jetzt alles: <b>Miner</b> sammeln Erz, in der <b>Schmiede</b> machst du Waffen und Rüstung, und in den <b>Dungeons</b> kämpfst du dich Raum für Raum zum Boss.</p><p class="mut">Ab jetzt ist alles offen: Dungeon 1 auf Leicht, Golem leveln, Talente und der Abgrund. Tipp: Im <b>🎯 Übungsraum</b> (Dungeon-Seite) übst du Blocken und Ausweichen ganz ohne Risiko.</p>','Kiste holen',()=>{S.coins+=20;chest('Tutorial-Kiste')})}}
 tutHL()}

/* ================= Sound ================= */
const SND={on:true,mus:true,ctx:null,m:null,mm:null,vol:.7,mvol:.5,last:{}};
function ac(){if(!SND.ctx){try{const C=window.AudioContext||window.webkitAudioContext;SND.ctx=new C();const out=SND.ctx.createDynamicsCompressor();out.connect(SND.ctx.destination);SND.m=SND.ctx.createGain();SND.m.gain.value=.45*SND.vol;SND.m.connect(out);SND.mm=SND.ctx.createGain();SND.mm.gain.value=.4*SND.mvol;SND.mm.connect(out)}catch(e){return null}}
 if(SND.ctx.state==='suspended')SND.ctx.resume().catch(()=>{});return SND.ctx}
function tone(f,d,o={}){if(!SND.on)return;const c=ac();if(!c)return;try{const{type='sine',vol=.2,slide=0,delay=0,attack=.005,bus}=o,t=c.currentTime+delay,os=c.createOscillator(),g=c.createGain();
 os.type=type;os.frequency.setValueAtTime(f,t);if(slide)os.frequency.exponentialRampToValueAtTime(Math.max(20,f*slide),t+d);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+attack);g.gain.exponentialRampToValueAtTime(.0008,t+d);os.connect(g);g.connect(bus||SND.m);os.start(t);os.stop(t+d+.03)}catch(e){}}
let NB=null;
function noise(d,o={}){if(!SND.on)return;const c=ac();if(!c)return;try{const{vol=.2,freq=1000,q=1,type='bandpass',delay=0,slide=0,bus}=o,t=c.currentTime+delay;
 if(!NB){NB=c.createBuffer(1,c.sampleRate,c.sampleRate);const ch=NB.getChannelData(0);for(let i=0;i<ch.length;i++)ch[i]=Math.random()*2-1}
 const s=c.createBufferSource();s.buffer=NB;const f=c.createBiquadFilter();f.type=type;f.frequency.setValueAtTime(freq,t);if(slide)f.frequency.exponentialRampToValueAtTime(freq*slide,t+d);f.Q.value=q;
 const g=c.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(f);f.connect(g);g.connect(bus||SND.m);s.start(t,Math.random()*.5);s.stop(t+d+.03)}catch(e){}}
function thr(k,ms){const n=performance.now();if(n-(SND.last[k]||0)<ms)return false;SND.last[k]=n;return true}
const sfx={
 tap:()=>tone(660,.05,{type:'triangle',vol:.05}),
 coin:()=>{if(!thr('coin',90))return;tone(988,.07,{type:'square',vol:.04});tone(1319,.13,{type:'square',vol:.04,delay:.06})},
 ore:()=>{if(thr('ore',140))tone(1500+Math.random()*600,.05,{type:'triangle',vol:.02})},
 lucky:()=>[1047,1319,1568,2093].forEach((f,i)=>tone(f,.15,{type:'triangle',vol:.06,delay:i*.06})),
 swing:()=>noise(.13,{vol:.12,freq:2600,slide:.35,q:.8}),
 hit:()=>{noise(.08,{vol:.3,freq:900,q:.7});noise(.05,{vol:.18,freq:3200,q:1.2,delay:.01});tone(170,.12,{type:'square',vol:.1,slide:.5});tone(95,.09,{type:'sine',vol:.18,slide:.6})},
 heavy:()=>{noise(.28,{vol:.45,freq:520,q:.6,slide:.3});noise(.12,{vol:.25,freq:2400,q:.9,delay:.02,slide:.4});tone(85,.32,{type:'sawtooth',vol:.2,slide:.45});tone(55,.4,{type:'sine',vol:.28,slide:.5})},
 grunt:()=>{if(!thr('grunt',700))return;const b=70+Math.random()*25;tone(b,.22,{type:'sawtooth',vol:.07,slide:.8,attack:.03});tone(b*1.5,.18,{type:'sawtooth',vol:.04,slide:.75,attack:.03});noise(.18,{vol:.06,freq:420,q:2,slide:.7})},
 mon:(ty,k)=>{if(!thr('mon'+k,k==='hurt'?260:500))return;const M_={schleim:()=>{noise(.18,{vol:.12,freq:500,q:3,slide:.35});tone(260,.14,{type:'sine',vol:.06,slide:k==='hurt'?.5:1.6})},bat:()=>{tone(2400,.09,{type:'square',vol:.03,slide:k==='hurt'?.6:1.3});tone(2900,.07,{type:'square',vol:.025,delay:.06,slide:.8})},goblin:()=>{tone(520,.08,{type:'square',vol:.05,slide:1.4});tone(410,.1,{type:'square',vol:.05,delay:.08,slide:k==='hurt'?.6:1.2})},skel:()=>{for(let i=0;i<3;i++)noise(.03,{vol:.12,freq:2800+i*400,q:4,delay:i*.04})},geist:()=>tone(330,.35,{type:'sine',vol:.05,slide:k==='hurt'?.6:1.4,attack:.08}),spider:()=>{noise(.14,{vol:.1,freq:5200,type:'highpass'});tone(180,.08,{type:'square',vol:.04,delay:.05})}},big=()=>{tone(60+Math.random()*15,.4,{type:'sawtooth',vol:.09,slide:k==='hurt'?.7:1.2,attack:.05});noise(.35,{vol:.1,freq:260,q:2,slide:.6})};(M_[ty]||big)()},
 crit:()=>{tone(1250,.09,{type:'square',vol:.07});tone(1880,.16,{type:'square',vol:.06,delay:.05})},
 block:()=>{tone(1750,.18,{type:'triangle',vol:.11});noise(.06,{vol:.2,freq:4200,type:'highpass'})},
 perfect:()=>{tone(1568,.25,{type:'triangle',vol:.13});tone(2093,.4,{type:'triangle',vol:.11,delay:.07});noise(.1,{vol:.25,freq:5200,type:'highpass'})},
 dodge:()=>noise(.24,{vol:.16,freq:600,slide:3.5,q:.6}),
 hurt:()=>{tone(230,.22,{type:'sawtooth',vol:.14,slide:.5});noise(.14,{vol:.28,freq:320});tone(65,.25,{type:'sawtooth',vol:.06,slide:.7,attack:.02,delay:.04})},
 warn:()=>tone(900,.08,{type:'square',vol:.05}),
 warnH:()=>{tone(420,.13,{type:'sawtooth',vol:.09});tone(420,.13,{type:'sawtooth',vol:.09,delay:.15})},
 guard:()=>tone(300,.18,{type:'triangle',vol:.08,slide:1.6}),
 bounce:()=>tone(720,.1,{type:'square',vol:.07,slide:.55}),
 special:()=>{noise(.7,{vol:.4,freq:250,slide:7,q:.5});tone(110,.8,{type:'sawtooth',vol:.18,slide:4})},
 win:()=>[523,659,784,1047,1319].forEach((f,i)=>tone(f,.28,{type:'square',vol:.06,delay:i*.1})),
 lose:()=>[392,330,262,196].forEach((f,i)=>tone(f,.34,{type:'triangle',vol:.1,delay:i*.17})),
 anvil:(g=1)=>{tone(2100,.4,{type:'triangle',vol:.1*g});tone(3150,.3,{type:'sine',vol:.05*g});noise(.05,{vol:.3*g,freq:3000})},
 fire:()=>noise(.55,{vol:.13,freq:380,slide:2.2,q:.4}),
 miss:()=>tone(190,.18,{type:'square',vol:.06,slide:.7}),
 tick:()=>tone(1150,.03,{type:'square',vol:.03}),
 riser:d=>{tone(220,d,{type:'triangle',vol:.05,slide:4,attack:.3});noise(d,{vol:.05,freq:500,slide:8,q:.4})},
 reveal:r=>{const b=[523,587,659,784,1047][Math.min(4,r)]*(r>4?Math.pow(1.03,r-4):1);[1,1.25,1.5,2,2.5,3].slice(0,2+Math.min(4,Math.floor(r/3))).forEach((m,i)=>tone(b*m,.3+Math.min(r,12)*.1,{type:r>=3?'sawtooth':'triangle',vol:.06,delay:i*.09}));if(r>=3)noise(.9,{vol:.12,freq:6500,type:'highpass',delay:.25});if(r>=15)[0,1,2].forEach(k=>tone(b*4*(1+k*.25),.6,{type:'sine',vol:.04,delay:.5+k*.12}))},
 chest:()=>{noise(.16,{vol:.22,freq:600});[784,988,1175,1568].forEach((f,i)=>tone(f,.22,{type:'triangle',vol:.07,delay:.12+i*.07}))},
 lvl:()=>[523,659,784,1047,1319].forEach((f,i)=>tone(f,.18,{type:'square',vol:.05,delay:i*.07})),
 buy:()=>{tone(660,.08,{type:'triangle',vol:.08});tone(990,.13,{type:'triangle',vol:.08,delay:.07})},
 boss:()=>{tone(55,1.3,{type:'sawtooth',vol:.22,slide:1.6});noise(1.1,{vol:.2,freq:180})},
 type:()=>{if(thr('type',45))tone(1100+Math.random()*250,.02,{type:'square',vol:.012})},
 quest:()=>[784,1047,1319].forEach((f,i)=>tone(f,.2,{type:'triangle',vol:.07,delay:i*.08}))};
const buzz=ms=>{try{S.vib&&navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};
const MUS={t:null};
// Musik pro Dungeon: Tonleiter, Grundton, Tempo, Lead-Klang, Rhythmus, Atmosphäre
const MTH=[{sc:[0,3,7,10,12],r:55,bpm:112,ld:'triangle',pat:[0,0,2,1,0,3,2,4],amb:'drip'},
 {sc:[0,1,5,7,8],r:49,bpm:128,ld:'sawtooth',pat:[0,2,1,3,0,4,3,1],amb:'fire'},
 {sc:[0,2,7,9,14],r:61.74,bpm:100,ld:'sine',pat:[4,2,3,1,4,2,0,1],amb:'wind'},
 {sc:[0,3,5,10,12],r:58.27,bpm:118,ld:'triangle',pat:[0,4,3,4,1,4,2,4],amb:'drip'},
 {sc:[0,2,3,7,10],r:51.91,bpm:108,ld:'square',pat:[0,1,0,2,0,3,4,3],amb:'spore'},
 {sc:[0,1,6,7,10],r:46.25,bpm:96,ld:'sine',pat:[0,3,0,2,1,4,1,3],amb:'echo'},
 {sc:[0,2,4,7,9],r:65.41,bpm:122,ld:'triangle',pat:[0,2,4,2,1,3,4,3],amb:'wind'},
 {sc:[0,2,3,7,8],r:43.65,bpm:104,ld:'sine',pat:[0,0,3,2,0,4,3,1],amb:'bubble'},
 {sc:[0,1,4,7,8],r:41.2,bpm:134,ld:'sawtooth',pat:[0,1,3,1,0,4,2,1],amb:'fire'},
 {sc:[0,3,6,9,12],r:36.71,bpm:90,ld:'sine',pat:[0,2,4,3,1,3,0,4],amb:'echo'}];
const MMUS={alt:{sc:[0,2,4,7,9],r:55,bpm:84,ld:'triangle',pat:[0,2,1,3,2,4,3,1],amb:'drip',calm:1},
 frost:{sc:[0,2,7,9,14],r:65.41,bpm:76,ld:'sine',pat:[4,3,2,0,4,2,1,0],amb:'wind',calm:1},
 vulkan:{sc:[0,1,5,7,8],r:41.2,bpm:88,ld:'triangle',pat:[0,0,2,1,0,3,2,4],amb:'fire',calm:1},
 kristall:{sc:[0,4,7,11,14],r:61.74,bpm:80,ld:'sine',pat:[0,2,4,3,1,4,2,3],amb:'spore',calm:1},
 stern:{sc:[0,2,6,9,13],r:49,bpm:70,ld:'sine',pat:[0,3,1,4,2,4,3,0],amb:'echo',calm:1}};
function mineMusic(){const want=S.tab==='mine'&&!F&&!document.hidden&&!tutOn()?'m:'+(S.mi||'alt'):null;if(want&&MUS.cur!==want){musicStart(MMUS[S.mi||'alt']||MMUS.alt,false);MUS.cur=MUS.t?want:null}else if(!want&&MUS.cur&&MUS.cur[0]==='m'){musicStop();MUS.cur=null}}
function musicStart(w,boss){musicStop();MUS.cur='f';if(!SND.mus||!SND.on)return;const c=ac();if(!c)return;
 const th=typeof w==='object'?w:MTH[((w%MTH.length)+MTH.length)%MTH.length],sc=th.sc,root=th.r,sp=60/((boss?th.bpm*1.2:th.bpm))/2,pat=th.pat;
 let step=0,next=c.currentTime+.1;
 MUS.t=setInterval(()=>{if(!SND.mus||!SND.on)return;while(next<c.currentTime+.25){const d=next-c.currentTime;
  const B=SND.mm;if(!th.calm&&step%4===0)tone(th.amb==='fire'?90:110,.2,{type:'sine',vol:.22,slide:.35,delay:d,bus:B});if(th.calm&&step%16===0)tone(th.r*2,sp*6,{type:'sine',vol:.05,attack:.3,delay:d,bus:B});
  if(!th.calm&&step%4===2)noise(.04,{vol:.035,freq:8000,type:'highpass',delay:d,bus:B});
  if(!th.calm&&step%8===4)noise(.12,{vol:.08,freq:th.amb==='echo'?900:1600,delay:d,bus:B});
  if(boss&&step%2===1)tone(root*2,.06,{type:'square',vol:.018,delay:d,bus:B});
  if(step%2===0)tone(root*Math.pow(2,sc[pat[(step/2)%8]]/12),sp*1.7,{type:th.ld,vol:th.ld==='sawtooth'||th.ld==='square'?.035:.06,delay:d,bus:B});
  if(step%16===0)tone(root*4*Math.pow(2,sc[(step/16)%sc.length]/12),sp*7,{type:boss?'sawtooth':'sine',vol:boss?.02:.025,delay:d,attack:.2,bus:B});
  // Atmosphäre
  if(th.amb==='drip'&&step%12===7&&Math.random()<.6)tone(1400+Math.random()*900,.08,{type:'sine',vol:.03,slide:.6,delay:d,bus:B});
  if(th.amb==='fire'&&Math.random()<.35)noise(.03,{vol:.03,freq:2500+Math.random()*2000,delay:d,bus:B});
  if(th.amb==='wind'&&step%32===0)noise(sp*28,{vol:.025,freq:500,attack:sp*8,delay:d,bus:B});
  if(th.amb==='bubble'&&step%6===3&&Math.random()<.5)tone(300+Math.random()*300,.12,{type:'sine',vol:.03,slide:2.2,delay:d,bus:B});
  if(th.amb==='spore'&&step%8===1)tone(root*8*Math.pow(2,sc[(step/8)%sc.length]/12),.15,{type:'triangle',vol:.012,delay:d,bus:B});
  if(th.amb==='echo'&&step%16===8)tone(root*2*Math.pow(2,sc[2]/12),sp*12,{type:'sine',vol:.02,attack:.6,delay:d,bus:B});
  step++;next+=sp}},60)}
function musicStop(){clearInterval(MUS.t);MUS.t=null}

/* ================= Effekte ================= */
const NS='http://www.w3.org/2000/svg';
function fxAdd(html,ms){const g=$('#fx');if(!g)return;const e=document.createElementNS(NS,'g');e.innerHTML=html;g.append(e);setTimeout(()=>e.remove(),ms||700)}
function ring(x,y,col,r=40,w=6){fxAdd(`<circle class="rng" cx="${x|0}" cy="${y|0}" r="${r}" fill="none" stroke="${col}" stroke-width="${w}"/>`,520)}
function debris(x,y,col,n=8){let h='';for(let i=0;i<n;i++){const dx=R(-70,70),dy=R(-90,-30),s_=R(4,9);h+=`<rect class="deb" x="${(x-s_/2)|0}" y="${(y-s_/2)|0}" width="${s_.toFixed(0)}" height="${s_.toFixed(0)}" rx="2" fill="${col}" stroke="#0006" style="--dx:${dx|0}px;--dy:${dy|0}px;--r:${R(-300,300)|0}deg"/>`}fxAdd(h,800)}
function dust(x,y,n=5){let h='';for(let i=0;i<n;i++)h+=`<circle class="dst" cx="${(x+R(-20,20))|0}" cy="${(y+R(-4,4))|0}" r="${R(6,12)|0}" fill="#c8b8a0" style="--dx:${R(-40,40)|0}px"/>`;fxAdd(h,700)}
function ghost(){const pg=$('#plG');if(!pg)return;for(let i=0;i<3;i++)setTimeout(()=>{if(!F)return;const c=pg.cloneNode(true);c.removeAttribute('id');c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));c.setAttribute('class','ghst');c.setAttribute('opacity','.45');c.style.filter='brightness(1.6) saturate(.3) hue-rotate(180deg)';$('#fx').append(c);setTimeout(()=>c.remove(),420)},i*60)}
function elFx(k,x,y){const c=EL[k].c;
 if(k==='feuer'){let h='';for(let i=0;i<10;i++)h+=`<circle class="flm" cx="${(x+R(-24,24))|0}" cy="${(y+R(-10,20))|0}" r="${R(5,11)|0}" fill="${pick(['#ff6a1a','#ffb23a','#ffe08a','#ff3a0a'])}" style="--dy:${R(-80,-40)|0}px"/>`;fxAdd(h,700);ring(x,y,'#ff8a2a',34,5)}
 else if(k==='wasser'){let h='';for(let i=0;i<12;i++){const a=R(-2.8,-.3),d=R(30,70);h+=`<ellipse class="hspk" cx="${x|0}" cy="${y|0}" rx="3" ry="5" fill="${pick(['#3ab8ff','#9ae0ff','#ffffff'])}" style="--dx:${(Math.cos(a)*d)|0}px;--dy:${(Math.sin(a)*d)|0}px"/>`}fxAdd(h+`<ellipse class="rng" cx="${x|0}" cy="${(y+40)|0}" rx="44" ry="10" fill="none" stroke="#9ae0ff" stroke-width="4"/>`,600)}
 else if(k==='erde'){debris(x,y+10,'#8a6a3a',10);fxAdd(`<path class="crk" d="M${(x-50)|0} 196 l14 -4 l10 6 l12 -7 l14 5 l12 -6 l14 4" stroke="#3a2a14" stroke-width="4" fill="none"/>`,900);dust(x,190,6)}
 else if(k==='luft'){let h='';for(let i=0;i<3;i++)h+=`<path class="swl" d="M${x-30} ${y-10+i*14} q30 -26 60 0" stroke="#e8fdff" stroke-width="${4-i}" fill="none" stroke-linecap="round" style="animation-delay:${i*60}ms"/>`;fxAdd(h,650)}
 else if(k==='schatten'){let h='';for(let i=0;i<7;i++)h+=`<circle class="smkp" cx="${(x+R(-30,30))|0}" cy="${(y+R(-30,30))|0}" r="${R(10,20)|0}" fill="${pick(['#5a1aa8','#2a0a4a','#a35aff'])}"/>`;fxAdd(h,800)}
 else if(k==='blitz'){let d=`M${(x+R(-30,30))|0} -20`,yy=-20,xx=x;while(yy<y){yy+=R(18,32);xx=x+R(-22,22);d+=` L${xx|0} ${yy|0}`}fxAdd(`<path class="bolt" d="${d}" stroke="#fff6a0" stroke-width="7" fill="none" stroke-linejoin="round"/><path class="bolt" d="${d}" stroke="#ffffff" stroke-width="2.5" fill="none"/>`,380);ring(x,y,'#ffe14a',30,4);F.flash=Math.max(F.flash,.5)}}
function sparks(x,y,col,n=9){const g=$('#fx');if(!g)return;const e=document.createElementNS(NS,'g');let h='';
 for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,d=R(22,60);h+=`<circle class="hspk" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${R(1.5,3.6).toFixed(1)}" fill="${col}" style="--dx:${(Math.cos(a)*d).toFixed(0)}px;--dy:${(Math.sin(a)*d-14).toFixed(0)}px"/>`}
 e.innerHTML=h;g.append(e);setTimeout(()=>e.remove(),550)}
function confetti(n=70){if(document.documentElement.classList.contains('lowfx'))n=Math.round(n*.3);const w=document.createElement('div');w.className='conf';const cs=['#ff6a2b','#ffc24a','#6bdc6f','#55a8ff','#c77dff','#ffffff'];let h='';
 for(let i=0;i<n;i++)h+=`<i style="left:${(Math.random()*100).toFixed(1)}%;background:${pick(cs)};animation-delay:${R(0,.5).toFixed(2)}s;animation-duration:${R(1.5,2.6).toFixed(2)}s;--r:${R(-720,720)|0}deg;--x:${R(-70,70)|0}px"></i>`;
 w.innerHTML=h;document.body.append(w);setTimeout(()=>w.remove(),3300)}
function toast(h){const box=$('#toasts');if(!box)return;while(box.children.length>=2)box.firstChild.remove();const t=document.createElement('div');t.className='toast';t.innerHTML=h;box.append(t);setTimeout(()=>t.classList.add('out'),2300);setTimeout(()=>t.remove(),2800)}
function ambient(w){const A=[['#d8c8a8',-1,.5],['#ffb04a',-1,.9],['#ffffff',1,.8],['#e6c2ff',-1,.9],['#c8ff8a',-1,.7],['#b48cff',-1,.6]][w%6];let h='';
 for(let i=0;i<16;i++){const x=R(0,400),y=A[1]<0?R(150,240):R(-10,80),dy=A[1]*R(120,220),dur=R(4,9);
  h+=`<circle class="ab" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${R(1,2.6).toFixed(1)}" fill="${A[0]}" style="--dx:${R(-40,40)|0}px;--dy:${dy|0}px;--o:${A[2]};animation-duration:${dur.toFixed(1)}s;animation-delay:-${R(0,dur).toFixed(1)}s"/>`}
 return `<g>${h}</g>`}

/* ================= Aufträge ================= */
const QP=[
 {k:'forge',t:n=>`Schmiede ${n} Teile`,n:[2,4]},{k:'perfect',t:n=>`Blocke ${n}× perfekt`,n:[3,6]},
 {k:'win',t:n=>`Gewinne ${n} Kämpfe`,n:[2,4]},{k:'dodge',t:n=>`Weiche ${n}× erfolgreich aus`,n:[3,6]},
 {k:'rare',t:()=>'Schmiede ein Teil ab Selten',n:[1,1]},{k:'combo',t:n=>`Schaffe eine Combo x${n}`,n:[6,10],max:1},
 {k:'sell',t:n=>`Verkaufe ${n} Erz`,n:[20,50]},{k:'miner',t:n=>`Verbessere ${n}× einen Schacht`,n:[2,4]},{k:'dgwin',t:n=>`Schaffe ${n} Dungeon${n>1?'s':''}`,n:[1,2]},{k:'tower',t:n=>`Schaffe ${n} Tiefen im Abgrund`,n:[3,6]},{k:'dghard',t:()=>'Schaffe einen Dungeon ab Schwer',n:[1,1]},
 {k:'special',t:n=>`Setze ${n}× Spezial ein`,n:[1,3]},{k:'upgrade',t:()=>'Verstärke oder verzaubere ein Teil',n:[1,1]},
 {k:'stars',t:()=>'Gewinne einen Kampf mit 3 Sternen',n:[1,1]}];
function newQuest(){const ks=S.quests.map(q=>q.k),d=pick(QP.filter(q=>!ks.includes(q.k)&&(q.k!=='dghard'||dgOpenT(0,2))&&(q.k!=='tower'||towerOpen()))),n=Math.round(R(d.n[0],d.n[1])),rw=pick(['coins','coins','ore','chest']);
 return{k:d.k,n,p:0,txt:d.t(n),rw,amt:rw==='coins'?Math.round(R(35,70)*(1+S.w*1.5)):rw==='ore'?Math.round(R(6,12)):1}}
const DQP=[['win',3,'Gewinne 3 Kämpfe'],['dgwin',1,'Schaffe einen Dungeon'],['forge',2,'Schmiede 2 Teile'],['miner',2,'Verbessere 2× einen Schacht'],['special',2,'Setze 2× Spezial ein'],['dodge',4,'Weiche 4× aus'],['tower',3,'Schaffe 3 Tiefen im Abgrund'],['upgrade',1,'Verstärke oder verzaubere ein Teil']];
function dqRoll(){const t=dStr();if(S.dq&&S.dq.day===t)return S.dq;const pool=DQP.filter(q=>q[0]!=='tower'||towerOpen()),out=[];while(out.length<3){const q=pick(pool);if(!out.some(x=>x.k===q[0]))out.push({k:q[0],n:q[1],p:0,t:q[2]})}S.dq={day:t,l:out,got:false};return S.dq}
function dqCard(){if(tutOn())return'';const D=dqRoll(),n=D.l.filter(q=>q.p>=q.n).length,all=n===3;
 return `<div class="card dqc${all&&!D.got?' rdy':''}"><div class="sec"><h3>📋 Tages-Kette</h3><span class="mut">${D.got?'✓ erledigt · morgen neu':n+'/3'}</span></div>
 <div class="dql">${D.l.map((q,i)=>`<div class="dqi${q.p>=q.n?' ok':''}"><span class="dqn">${q.p>=q.n?'✓':i+1}</span><span>${q.t}</span><small>${Math.min(q.p,q.n)}/${q.n}${!D.sw&&q.p<q.n&&!D.got?` <button class="dqsw" data-dqsw="${i}" aria-label="Aufgabe tauschen">🔄</button>`:''}</small></div>${i<2?'<i class="dqlink"></i>':''}`).join('')}</div>
 ${D.got?'':`<button class="${all?'go ':''}big-btn" id="dqGo" style="width:100%;margin-top:8px" ${all?'':'disabled'}>${all?'🎁 Bonus-Truhe öffnen!':'🎁 Alle 3 = Gold-Truhe'}</button>`}</div>`}
function initQuests(){if(!S.quests.length){for(let i=0;i<3;i++)S.quests.push(newQuest())}}
function trk(k,v=1){if(tutOn())return;{const D=dqRoll();for(const q of D.l)if(q.k===k&&q.p<q.n){q.p=Math.min(q.n,q.p+v);if(q.p>=q.n)setTimeout(()=>{toast(`📋 Tages-Kette: ${q.t} ✓`);if(D.l.every(x=>x.p>=x.n))setTimeout(()=>toast('🎁 Tages-Kette komplett! Truhe wartet.'),900)},600)}}for(const q of S.quests){if(q.k!==k||q.p>=q.n)continue;const d=QP.find(x=>x.k===k);q.p=d.max?Math.max(q.p,v):Math.min(q.n,q.p+v);
 if(q.p>=q.n){toast(`✅ Auftrag erledigt: ${q.txt}`);sfx.quest()}}}
const rwTxt=q=>(q.rw==='coins'?`${fmt(q.amt)}<i class="co"></i>`:q.rw==='ore'?`${q.amt}× ${bestOre().n}`:'Kiste 🧰')+' + 3 Kristalle';
let qTab='q';
function questModal(){const d=modal(`<h2>Aufträge</h2><div class="tabs" style="grid-template-columns:1fr 1fr" id="qTabs"></div><div id="ql" class="ql"></div><button id="qClose" class="big-btn" style="margin-top:12px">Schließen</button>`);
 const draw=()=>{const ar=achReady(),qr=S.quests.filter(q=>q.p>=q.n).length;
  d.querySelector('#qTabs').innerHTML=`<button data-qt="q" class="${qTab==='q'?'on':''}">Aufträge${qr?` (${qr})`:''}</button><button data-qt="a" class="${qTab==='a'?'on':''}">Erfolge${ar?` (${ar})`:''}<small>${Object.keys(S.ach).length}/${ACH.length}</small></button>`;
  if(qTab==='a'){d.querySelector('#ql').innerHTML=`<div class="ach">${ACH.map(a=>{const done=!!S.ach[a.k],rd=!done&&a.c();return `<div class="${done||rd?'done':''}"><span class="ic" style="${done||rd?'':'filter:grayscale(1) opacity(.4)'}">${ICO.medal}</span><div><b>${a.n}</b><br><small class="mut">${a.d} · ${achRw(a.r)}</small></div>${rd?`<button class="go" data-ach="${a.k}">Abholen</button>`:done?'<span class="tag">✓</span>':''}</div>`}).join('')}</div>`;return}
  d.querySelector('#ql').innerHTML=`<p class="mut" style="margin:0">Erledigte Aufträge abholen, dann kommt sofort ein neuer.</p>`+S.quests.map((q,i)=>`<div class="qrow ${q.p>=q.n?'done':''}"><div><b>${q.txt}</b><div class="qbar"><i style="width:${q.p/q.n*100}%"></i></div><small class="mut">${q.p} / ${q.n} · Belohnung: ${rwTxt(q)}</small></div>${q.p>=q.n?`<button class="go" data-claim="${i}">Abholen</button>`:''}</div>`).join('')};
 draw();
 d.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;e.stopPropagation();
  if(t.id==='qClose'){d.remove();render();return}
  if(t.dataset.qt){qTab=t.dataset.qt;draw();return}
  if(t.dataset.ach){const a=ACH.find(x=>x.k===t.dataset.ach);if(!a||S.ach[a.k]||!a.c())return;S.ach[a.k]=1;const r=a.r;sfx.quest();confetti(40);S.gems+=10;toast(`${ic('gem')} +10 Kristalle`);
   if(r[0]==='coins')S.coins+=r[1];else if(r[0]==='pot')S.potions+=r[1];else{d.remove();chest('Erfolg: '+a.n,r[1]);return}live();draw();return}
  if(t.dataset.claim){const i=+t.dataset.claim,q=S.quests[i];S.quests[i]=newQuest();S.gems+=3;S.cnt.qdone=(S.cnt.qdone||0)+1;if(S.cnt.qdone%3===0){S.gems+=10;setTimeout(()=>toast(`${ic('gem')} +10 Bonus für 3 Aufträge!`),400)}toast(`${ic('gem')} +3 Kristalle`);
   if(q.rw==='coins'){S.coins+=q.amt;sfx.coin()}else if(q.rw==='ore'){const o=bestOre();S.ore[o.id]+=q.amt;sfx.buy()}
   live();if(q.rw==='chest'){d.remove();chest('Auftrags-Kiste');return}draw()}})}

const junk=i=>!Object.values(S.eq).includes(i.id)&&i.rar<=1&&!i.up;
function bestEquip(){for(const[s] of SLOTS){const c=S.items.filter(i=>i.slot===s).sort((a,b)=>power(b)-power(a))[0];if(c)S.eq[s]=c.id}}

/* ================= Einstellungen ================= */
const HELP=[['⚔','Kämpfen','<b>Leicht</b> ist schnell, <b>Schwer</b> langsam aber stark und unterbricht. Jede Aktion kostet Ausdauer (gelber Balken).'],
 ['🛡','Blocken & Ausweichen','Gelbes <b>!</b> = blocken. Rotes <b>!!</b> = ausweichen. Blockst du genau im letzten Moment, gibt es einen <b>PERFEKT</b>-Block und der Gegner ist kurz betäubt. Dann konterst du!'],
 ['♪','Rhythmus-Kombo','Schläge genau im Takt (sobald der Leicht-Knopf wieder bereit ist) geben bis zu <b>+50 % Schaden</b>. Wirst du getroffen, ist der Rhythmus weg.'],
 ['🗝','Dungeons','10 Räume Action: Ziehe mit einem Finger, um zu laufen und auszuweichen. Lässt du los, wirft dein Golem automatisch. Rote Flächen warnen vor Angriffen. Nach jedem Raum wählst du eine Fähigkeit. Beute gibt es nach dem Boss im Schloss der Schatzkammer.'],
 ['⭐','Sterne & Stufen','Leicht → Mittel → Schwer → Elite → Albtraum. Schaffst du Schwer, öffnet sich der nächste Dungeon. Sterne gibt es für übrig gebliebenes Leben, alle 10 Sterne eine Sternen-Truhe.'],
 ['☠','Flüche','Elite und Albtraum haben immer einen Fluch: härter, aber mit Extra-Beute.'],
 ['⚡','Kampfkraft','Zeigt, wie stark dein Golem ist. Beim Dungeon steht die empfohlene Kraft. Grün = gut machbar, gelb = knapp, rot = zu stark.'],
 ['⏩','Schnell-Lauf','Mit 3 Sternen und genug Kampfkraft kannst du eine Dungeon-Stufe per <b>Schnell-Lauf</b> sofort abschließen (halbe Beute).'],
 ['⛏','Mine','Miner bauen Erz in Schächten ab, der Aufzug bringt es ins Lager. Ist das Lager voll, stoppt alles: einsammeln nicht vergessen! Im Ofen werden 2 Erz zu 1 Barren.'],
 ['🔨','Schmieden','Bauplan + Barren wählen, dann im Takt hämmern. Je besser du triffst, desto seltener wird das Teil. Alte Teile kannst du zerlegen.'],
 ['🌳','Golem','Du kannst 5 Golems freischalten: Granitwächter, Schattenklinge (Ninja), Bollwerk (Panzer), Runenseher (Magier) und Vulkantitan (Berserker). Jeder hat eigenes Level, eigene Talente und eine eigene Fähigkeit, die Ausrüstung teilen alle. Ab Lv 20 und 40 entwickelt sich dein Golem weiter.'],
 ['🕳','Der Abgrund','So tief wie möglich! Mit <b>Auto-Kampf</b> haut dein Golem einfach drauf, ohne zu blocken. Alle 10 Tiefen ein Boss mit Meilenstein-Kiste. Dein Wochen-Rekord bringt am Montag eine Belohnung.']];
function helpModal(){const d=modal(`<h2>📖 Spielhilfe</h2><div class="help">${HELP.map(([i,t,x])=>`<details><summary><span>${i}</span>${t}</summary><p>${x}</p></details>`).join('')}</div><button class="big-btn" id="hX" style="width:100%;margin-top:10px">Schließen</button>`);d.querySelector('#hX').onclick=()=>d.remove()}
function saveCode(){const j=localStorage.getItem(SAVE)||'';return 'GC1-'+btoa(unescape(encodeURIComponent(j)))}
function codeModal(c){const d=modal(`<h2>Dein Speicher-Code</h2><p class="mut">Markieren, kopieren und gut aufbewahren (z. B. in einer Notiz).</p><textarea class="svta" readonly>${c}</textarea><button class="big-btn" id="cdX" style="width:100%;margin-top:8px">Fertig</button>`);const ta=d.querySelector('textarea');ta.focus();ta.select();d.querySelector('#cdX').onclick=()=>d.remove()}
function loadCodeModal(){const d=modal(`<h2>Spielstand laden</h2><p class="mut">Füge deinen Speicher-Code ein. <b>Achtung:</b> Der jetzige Spielstand auf diesem Gerät wird dabei ersetzt.</p><textarea class="svta" placeholder="GC1-…"></textarea><div class="row" style="gap:6px;margin-top:8px"><button id="ldNo" style="flex:1">Abbrechen</button><button id="ldGo" class="go" style="flex:1">Laden</button></div>`);
 d.querySelector('#ldNo').onclick=()=>d.remove();d.querySelector('#ldGo').onclick=()=>{const v=d.querySelector('textarea').value.trim();try{if(!v.startsWith('GC1-'))throw 0;const j=decodeURIComponent(escape(atob(v.slice(4))));const o=JSON.parse(j);if(!o||!o.name||!o.mn&&!o.miners&&o.miners!==0)throw 0;window.__noSave=true;localStorage.setItem(SAVE,j);toast('✅ Spielstand geladen!');setTimeout(()=>location.reload(),600)}catch(e){toast('❌ Der Code ist ungültig.')}}}
function settingsModal(){const d=modal(`<h2>Einstellungen</h2><button id="helpB" class="go" style="width:100%;margin-bottom:10px">📖 Spielhilfe: So funktioniert alles</button><div class="sl" style="text-align:left">
 <div><span>🔊 Sounds</span><button id="tSnd">${SND.on?'An':'Aus'}</button></div>
 <div><span>🔈 Effekte-Lautstärke</span><input type="range" id="vS" min="0" max="100" value="${Math.round(SND.vol*100)}" aria-label="Sound-Lautstärke"></div>
 <div><span>🎵 Musik</span><button id="tMus">${SND.mus?'An':'Aus'}</button></div>
 <div><span>🎶 Musik-Lautstärke</span><input type="range" id="vM" min="0" max="100" value="${Math.round(SND.mvol*100)}" aria-label="Musik-Lautstärke"></div>
 <div><span>🔔 Benachrichtigungen<br><small class="mut">Ofen fertig, Lager voll, Mine-Ereignisse – solange die App im Hintergrund läuft</small></span><button id="tNtf">${S.ntf&&typeof Notification!=='undefined'&&Notification.permission==='granted'?'An':'Aus'}</button></div>
 <div><span>📳 Vibration</span><button id="tVib">${S.vib?'An':'Aus'}</button></div>
 <div><span>🖥 Grafik<br><small class="mut">Ruckelt es, stellt sich das Spiel selbst auf Mittel. Niedrig: ohne 3D, spart Akku</small></span><button id="tGfx">${gfxLow()?'Niedrig':perfLv()>=1?'Mittel':'Hoch'}</button></div>
 <div><span>👆 Ein-Finger-Steuerung (alle Knöpfe auf einer Seite)</span><button id="tOne">${S.one!==false?'An':'Aus'}</button></div>
 <div><span>🫲 Knöpfe links</span><button id="tLefty">${S.lefty?'An':'Aus'}</button></div>
 <div><span>✏️ Golem-Name</span><button id="tName">Ändern</button></div></div>
 <h3 style="margin:12px 0 4px">💾 Spielstand sichern</h3><p class="mut" style="margin:0 0 8px">Wird automatisch auf diesem Gerät gespeichert. Für ein neues Handy: Code kopieren und dort einfügen.</p>
 <div class="row" style="gap:6px;margin-bottom:10px;flex-wrap:wrap"><button id="svCopy" style="flex:1">📋 Kopieren</button>${navigator.share?'<button id="svShare" style="flex:1">📤 Teilen</button>':''}<button id="svPaste" style="flex:1">📥 Laden</button></div><button id="newGame" style="width:100%;margin-bottom:10px">Neues Spiel starten</button><button id="sClose" class="big-btn">Schließen</button><p class="mut" style="text-align:center;font-size:13px;margin:10px 0 0">${location.protocol.startsWith('http')&&!/claude/.test(location.host)?'<a href="datenschutz.html" style="color:var(--hot)">Datenschutz</a> · <a href="impressum.html" style="color:var(--hot)">Impressum</a> · ':''}Golem Master v9.8</p>`);
 d.querySelector('#vS').oninput=e=>{SND.vol=e.target.value/100;if(SND.m)SND.m.gain.value=.45*SND.vol};d.querySelector('#vS').onchange=()=>sfx.coin();
 d.querySelector('#vM').oninput=e=>{SND.mvol=e.target.value/100;if(SND.mm)SND.mm.gain.value=.4*SND.mvol};
 d.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;e.stopPropagation();
  if(t.id==='tSnd'){SND.on=!SND.on;t.textContent=SND.on?'An':'Aus';if(!SND.on)musicStop();else sfx.tap()}
  if(t.id==='tVib'){S.vib=!S.vib;t.textContent=S.vib?'An':'Aus';buzz(40)}
  if(t.id==='tMus'){SND.mus=!SND.mus;t.textContent=SND.mus?'An':'Aus';if(!SND.mus)musicStop()}
  if(t.id==='tName'){d.remove();nameModal(false)}
  if(t.id==='helpB'){d.remove();helpModal()}
  if(t.id==='tNtf'){if(S.ntf){S.ntf=false;t.textContent='Aus';saveGame(true);return}if(typeof Notification==='undefined'){toast('Dein Browser kann keine Benachrichtigungen');return}Notification.requestPermission().then(p=>{S.ntf=p==='granted';t.textContent=S.ntf?'An':'Aus';if(!S.ntf)toast('Benachrichtigungen wurden nicht erlaubt');else toast('🔔 Benachrichtigungen an!');saveGame(true)});return}
  if(t.id==='tGfx'){try{if(gfxLow()){localStorage.setItem('gm-gfx','high');localStorage.setItem('gm-perf','0')}else if(perfLv()>=1)localStorage.setItem('gm-gfx','low');else localStorage.setItem('gm-perf','2')}catch(e){}saveGame(true);t.textContent='Lädt neu …';setTimeout(()=>location.reload(),400);return}
  if(t.id==='tOne'){S.one=S.one===false;t.textContent=S.one!==false?'An':'Aus';saveGame(true)}
  if(t.id==='tLefty'){S.lefty=!S.lefty;t.textContent=S.lefty?'An':'Aus';document.body.classList.toggle('lefty',!!S.lefty);saveGame(true)}
  if(t.id==='svCopy'){S.bkT=Date.now();saveGame(true);const c=saveCode();const done=()=>toast('📋 Speicher-Code kopiert! Gut aufbewahren.');try{navigator.clipboard.writeText(c).then(done,()=>codeModal(c))}catch(e){codeModal(c)}}
  if(t.id==='svPaste'){d.remove();loadCodeModal()}
  if(t.id==='svShare'){S.bkT=Date.now();saveGame(true);navigator.share({title:'Golem Master Spielstand',text:saveCode()}).catch(()=>{})}
  if(t.id==='newGame'){d.remove();const c=modal(`<h2>Neues Spiel?</h2><p>Dein ganzer Fortschritt wird gelöscht: Golem, Ausrüstung, Erze und Münzen. Das kann man nicht rückgängig machen.</p><div class="row" style="justify-content:center"><button id="ngNo">Abbrechen</button><button class="go" id="ngYes">Ja, alles löschen</button></div>`);
   c.querySelector('#ngNo').onclick=()=>{c.remove();render()};c.querySelector('#ngYes').onclick=()=>{try{localStorage.removeItem(SAVE)}catch(e){}S.name='';location.reload()}}
  if(t.id==='sClose'){d.remove();render()}})}

/* ================= Talente ================= */
const TT=[
 {b:'Angriff',c:'#ff6a3a',n:[['a1','Stärke','+8 % Schaden',5],['a2','Präzision','+3 % Krit & +10 % Krit-Schaden',5],['a3','Vollstrecker','+25 % Schaden gegen schwache Gegner & +3 % Tempo',3]]},
 {b:'Verteidigung',c:'#4ab8ff',n:[['d1','Steinhaut','+10 % Leben',5],['d2','Bollwerk','+3 % Blocken & 5 % Dornen-Schaden',5],['d3','Zähigkeit','heilt 0,4 % Leben/Sek.; ab 1 Punkt: Letzter Halt',3]]},
 {b:'Spezial',c:'#ffd23a',n:[['s1','Glück','+3 % Krit & +8 % Münzen',5],['s2','Aufladen','Spezial 10 % schneller & +15 % Spezial-Schaden',5],['s3','Alchemist','Tränke +20 % & +14 % Ausdauer',3]]}];
const TCAP=39,TMAP={a1:{str:2},a2:{kr:2,kd:1},a3:{exe:1,spd:1},d1:{skin:2},d2:{blk:1.5,thr:1},d3:{rg:1},s1:{luck:2},s2:{spm:1,spx:1},s3:{pot:1,end:2}};
function talEff(t=S.tal){const o={};for(const k in t){const m=TMAP[k];if(!m)continue;for(const x in m)o[x]=(o[x]||0)+m[x]*t[k]}if(t.d3>0)o.last=1;return o}
function talMig(){const old=t=>t&&Object.keys(t).some(k=>!TMAP[k]);let m=false;if(old(S.tal)){S.tal={};m=true}for(const id in S.gol||{})if(old(S.gol[id].tal)){S.gol[id].tal={};m=true}if(m)setTimeout(()=>toast('🌳 Talente wurden vereinfacht – verteile deine Punkte neu!'),2500)}
const TL=k=>S.tal[k]||0,talFree=()=>Math.max(0,Math.min(TCAP,S.lvl-1)-sum(S.tal));
const ttReq=(b,i)=>i===0||TL(TT[b].n[i-1][0])>=2;
function talCard(){const f=talFree();return `<div class="card"><div class="sec"><h3>🌳 Talentbaum</h3><span class="pill">${f} Punkt${f===1?'':'e'} frei</span></div>
 <p class="mut" style="margin:0 0 8px">1 Punkt pro Golem-Level. Der nächste Talent öffnet sich, wenn das vorige 2 Punkte hat.${sum(S.tal)>=TCAP?' <b style="color:#7ad36a">Alle Talente gemeistert!</b>':''}</p>
 <div class="ttree">${TT.map((br,b)=>`<div class="tbr" style="--bc:${br.c}"><b class="tbh">${br.b}</b>${br.n.map(([k,n,d,mx],i)=>{const r=TL(k),op=ttReq(b,i),can=op&&f>0&&r<mx;return `<button class="tnode${r?' has':''}${op?'':' lk'}${r>=mx?' max':''}" data-tal="${k}" ${can?'':'disabled'}><b>${op?'':'🔒 '}${n}</b><small>${d}</small><span class="trk">${r}/${mx}</span></button>`}).join('<i class="tln"></i>')}</div>`).join('')}</div>
 <button id="talReset" style="width:100%;margin-top:8px;font-size:13px" ${sum(S.tal)?'':'disabled'}>Punkte zurücksetzen (kostenlos)</button></div>`}
const CLS={krieger:{n:'Krieger',ic:'⚔',d:'Ausgewogen: +10 % Schaden, +3 % Krit'},panzer:{n:'Panzer',ic:'🛡',d:'+35 % Leben, +6 % Blocken, −15 % Schaden'},magier:{n:'Runenmagier',ic:'🔮',d:'Spezial lädt 30 % schneller, +30 % Spezial-Schaden, −15 % Leben'}};
const SKL={waffe:{n:'Waffen-Spezial',lv:1,d:'Hängt von deiner Waffe ab'},beben:{n:'Erdstoß',lv:5,d:'2,5× Schaden und betäubt 2,5 Sekunden'},kristall:{n:'Kristallschild',lv:10,d:'Fängt die nächsten 2 Treffer ab und heilt 10 %'},lava:{n:'Lavafaust',lv:15,d:'3× Schaden, der Gegner brennt 4 Sekunden'},kern:{n:'Heilkern',lv:20,d:'Heilt 35 % und entfernt alle Effekte'}};
const GOLS={granit:{n:'Granitwächter',ic:'🗿',d:'Ausgewogen in allem. Der Klassiker.',un:()=>true},
 schatten:{n:'Schattenklinge',ic:'🥷',d:'Ninja: +30 % Tempo, +8 % Krit, längeres Ausweich-Fenster. −25 % Leben.',hp:.75,dmg:.95,cd:1/1.3,crit:.08,dw:130,un:()=>dgClr(0,2),how:'Felsenhöhle auf Schwer'},
 bollwerk:{n:'Bollwerk',ic:'🛡',d:'Panzer: +60 % Leben, +10 % Blocken. −30 % Schaden.',hp:1.6,dmg:.7,blk:.1,un:()=>dgClr(0,1),how:'Felsenhöhle auf Mittel'},
 runen:{n:'Runenseher',ic:'🔮',d:'Magier: Spezial lädt 50 % schneller, +50 % Spezial-Schaden. −15 % Leben.',hp:.85,spm:1.5,spx:1.5,un:()=>dgClr(1,2),how:'Lavagrube auf Schwer'},
 kristall:{n:'Kristallgolem',ic:'💎',d:'Spiegel: Blockst du, wirft er 35 % des Schadens zurück (perfekt geblockt: 100 %). +10 % Blocken.',hp:.95,dmg:.95,blk:.1,refl:.35,un:()=>dgClr(10,0),how:'Uhrwerk-Festung auf Leicht'},
 titan:{n:'Vulkantitan',ic:'🌋',d:'Berserker: +35 % Schaden, unter 50 % Leben +30 % Wut. −15 % Tempo.',hp:1.1,dmg:1.35,cd:1.15,rage:.3,un:()=>dgClr(3,2),how:'Kristallnest auf Schwer'}};
function golSave(){const id=S.golem||'granit',o=S.gol[id]||{};S.gol[id]={...o,lvl:S.lvl,tal:S.tal,skill:S.skill||'waffe',skin:S.skin,eq:{...S.eq}}}
function lvlFx(a,b){$$('.lvfx').forEach(x=>x.remove());const k=document.createElement('div');k.className='lvfx';const dH=b.hp-a.hp,dD=b.dmg-a.dmg;
 k.innerHTML=`<div class="lvring"><small>LEVEL</small><b>${S.lvl}</b></div><div class="lvst"><span>❤️ +${fmt(dH)}</span><span>⚔ +${fmt(dD)}</span><span>⭐ +1 Talentpunkt</span></div>`;document.body.append(k);setTimeout(()=>k.classList.add('out'),1500);setTimeout(()=>k.remove(),2000)}
function golCheck(){if(!S.chs)S.chs={};if(S.furn&&S.furn.q){const m=[];for(const j of S.furn.q){const x=m.find(y=>y.o===j.o);if(x)x.n+=j.n;else m.push({o:j.o,n:j.n})}S.furn.q=m}if(S.mn)S.mn.sh.forEach((x,i)=>{if(i>0&&!x.lv)x.lv=1});document.body.classList.toggle('lefty',!!S.lefty);if(!S.gol)S.gol={};if(!S.golem)S.golem='granit';if(!S.gol.granit)golSave();if(tutOn())return;
 const mx=Math.max(...Object.values(S.gol).map(g=>g.lvl||1),S.lvl);
 for(const [id,g] of Object.entries(GOLS))if(!S.gol[id]&&g.un()){S.gol[id]={lvl:Math.max(1,Math.floor(mx*.6)),tal:{},skill:'waffe'};
  setTimeout(()=>{if(F)return;const d=note(`Neuer Golem: ${g.n}! ${g.ic}`,`<div class="golnew">${snapImg('gt:'+id+'|'+S.skin,()=>golemSVG())}</div><p>${g.d}</p><p class="mut">Er startet auf Golem-Lv ${S.gol[id].lvl}. Jeder Golem hat sein eigenes Level, eigene Talente und eine eigene Fähigkeit. Beim Wechseln legt jeder Golem automatisch seine eigene Ausrüstung an.</p>`,'Zum Golem',()=>{go('golem')})},400)}}
function golSwitch(id){if(!S.gol[id]||id===S.golem)return;golSave();const g=S.gol[id];S.golem=id;S.lvl=g.lvl;S.tal=g.tal||{};S.skill=g.skill||'waffe';{const k=g.skin&&SK(g.skin);S.skin=k&&skinOk(k)&&(!k.gt||k.gt===id)?k.id:(SK(S.skin).gt?'granit':S.skin)}let eqN=0;if(g.eq){const ids=new Set(S.items.map(i=>i.id));for(const sl in g.eq){const v=g.eq[sl];if(v===null||ids.has(v)){if(S.eq[sl]!==v)eqN++;S.eq[sl]=v}}}if(eqN)setTimeout(()=>toast('🎒 Ausrüstung von '+GOLS[id].n+' angelegt'),500);sfx.lvl();screenBurst('#ffb34a');toast(`${GOLS[id].ic} ${GOLS[id].n} ist jetzt aktiv!`);render()}
function clsCard(){const sk=S.skill||'waffe';golSave();return `<div class="card"><div class="sec"><h3>Deine Golems</h3><span class="mut" style="font-size:12px">jeder merkt sich seine Ausrüstung</span></div>
 <div class="golc">${Object.entries(GOLS).map(([id,g])=>{const own=S.gol[id],on=id===(S.golem||'granit');return `<button class="golb${on?' on':''}${own?'':' lk'}" data-gol="${id}" ${own?'':'disabled'}>
  <span class="gimg">${own?snapImg('gt:'+id+'|'+(on?S.skin:own.skin||S.skin),()=>golemSVG()):`<span class="gq">${g.ic}</span>`}</span><b>${own?'':'🔒 '}${g.n}</b><small>${own?(on?'Aktiv · ':'')+'Lv '+(on?S.lvl:own.lvl):g.how}</small>${own?(()=>{const lv=on?S.lvl:own.lvl,w=(S.golW||{})[id]||0;return `<span class="gbad">${lv>=40?'<i title="Evolution 2">✦✦</i>':lv>=20?'<i title="Evolution 1">✦</i>':''}${w?`<i style="color:${tierC(w-1)}">🏆 ${tierN(w-1)}</i>`:''}</span>`})():''}</button>`}).join('')}</div>
 <p class="gdesc">${GOLS[S.golem||'granit'].ic} <b>${GOLS[S.golem||'granit'].n}:</b> ${GOLS[S.golem||'granit'].d}</p>
 <h3 style="margin:12px 0 6px">Spezial-Fähigkeit</h3><div class="sklg">${Object.entries(SKL).map(([k,x])=>{const op=S.lvl>=x.lv;return `<button class="sklb${k===sk?' on':''}${op?'':' lk'}" data-skl="${k}" ${op?'':'disabled'}><b>${op?'':'🔒 '}${x.n}</b><small>${op?(k==='waffe'?SPEC[wclass()][0]+': '+SPEC[wclass()][1]:x.d):'ab Golem-Lv '+x.lv}</small></button>`}).join('')}</div></div>`}
/* ================= Erfolge ================= */
const ACH=[
 {k:'w1',n:'Erster Sieg',d:'Gewinne deinen ersten Kampf',c:()=>S.cnt.win>=1,r:['coins',40]},
 {k:'w10',n:'Kämpfer',d:'Gewinne 10 Kämpfe',c:()=>S.cnt.win>=10,r:['coins',200]},
 {k:'w30',n:'Veteran',d:'Gewinne 30 Kämpfe',c:()=>S.cnt.win>=30,r:['chest','gold']},
 {k:'p10',n:'Meisterblocker',d:'Blocke 10× perfekt',c:()=>S.cnt.perfect>=10,r:['pot',2]},
 {k:'p50',n:'Unerschütterlich',d:'Blocke 50× perfekt',c:()=>S.cnt.perfect>=50,r:['coins',600]},
 {k:'k20',n:'Konterkünstler',d:'Lande 20 Konter',c:()=>S.cnt.ko>=20,r:['pot',3]},
 {k:'cb15',n:'Kombo-König',d:'Schaffe eine Combo x15',c:()=>S.cnt.combo>=15,r:['coins',250]},
 {k:'b1',n:'Trollbezwinger',d:'Besiege den ersten Boss',c:()=>S.cnt.boss>=1,r:['chest','eisen']},
 {k:'b4',n:'Drachentöter',d:'Besiege 4 Bosse',c:()=>S.cnt.boss>=4,r:['chest','kristall']},
 {k:'f10',n:'Schmied',d:'Schmiede 10 Teile',c:()=>S.cnt.forge>=10,r:['coins',120]},
 {k:'ep',n:'Episch!',d:'Schmiede ein episches Teil',c:()=>S.cnt.epic>=1,r:['coins',300]},
 {k:'lg',n:'Legende',d:'Schmiede ein legendäres Teil',c:()=>S.cnt.legend>=1,r:['chest','gold']},
 {k:'u5',n:'Meisterhand',d:'Werte ein Teil auf +5 auf',c:()=>S.items.some(i=>i.up>=5),r:['coins',800]},
 {k:'m10',n:'Bergwerksboss',d:'Habe 10 Miner',c:()=>totMiners()>=10,r:['coins',400]},
 {k:'l10',n:'Starker Golem',d:'Erreiche Level 10',c:()=>S.lvl>=10,r:['coins',500]},
 {k:'v10',n:'Goldsucher',d:'Finde 10 Goldadern',c:()=>S.cnt.vein>=10,r:['coins',300]},
 {k:'t10',n:'Abgrundtaucher',d:'Erreiche Tiefe 10 im Abgrund',c:()=>S.tw.best>=10,r:['chest','gold']},
 {k:'b6',n:'Schattenbezwinger',d:'Besiege 6 Dungeon-Wächter',c:()=>S.cnt.boss>=6,r:['chest','kristall']},
 {k:'g5',n:'Golem-Sammler',d:'Schalte alle 5 Golems frei',c:()=>Object.keys(S.gol||{}).length>=5,r:['chest','kristall']},{k:'g2',n:'Teamwechsel',d:'Gewinne mit 2 verschiedenen Golems einen Dungeon',c:()=>Object.keys(S.golW||{}).length>=2,r:['chest','gold']},{k:'a5',n:'Gruftmeister',d:'Schaffe einen Dungeon auf Schwer',c:()=>Object.keys(S.dgy.clr).some(k=>k.endsWith('-2')),r:['chest','kristall']}];
const achReady=()=>ACH.filter(a=>!S.ach[a.k]&&a.c()).length;
const BADGEI={w:'⚔',p:'🛡',k:'🔄',c:'⚡',f:'🔨',m:'⛏',r:'💎',d:'🏰',t:'🕳',g:'🗿',s:'⭐',e:'✨',b:'👑',l:'🍀',q:'📜',a:'🎯',h:'❤️',o:'🔥',u:'⬆',x:'💀',z:'🌟'};
function badgeWall(){const n=Object.keys(S.ach).length,rd=achReady();
 const d=modal(`<h2>🏅 Abzeichen-Wand</h2><p class="mut" style="text-align:center;margin:0 0 8px">${n}/${ACH.length} gesammelt${rd?` · <b style="color:#ffd23a">${rd} bereit zum Abholen!</b>`:''}</p>
 <div class="bwall">${ACH.map((a,i)=>{const done=!!S.ach[a.k],r=!done&&a.c(),tier=['#cd7f32','#c0c8d8','#ffd23a','#7ad8ff'][i%4];return `<button class="bdg${done?' on':''}${r?' rd':''}" data-bdg="${a.k}" style="--bc:${tier}"><span class="bdi">${done||r?(BADGEI[a.k[0]]||'🏅'):'?'}</span><b>${done||r?a.n:'???'}</b><small>${a.d}</small></button>`}).join('')}</div>
 ${rd?'<button class="go big-btn" id="bwGo" style="width:100%;margin-top:8px">🎁 Belohnungen abholen</button>':''}<button class="big-btn" id="bwX" style="width:100%;margin-top:8px">Schließen</button>`,'bwm');
 d.querySelector('#bwX').onclick=()=>d.remove();const g=d.querySelector('#bwGo');if(g)g.onclick=()=>{d.remove();qTab='a';questModal()};
 d.querySelectorAll('.bdg.rd').forEach(b=>b.onclick=()=>{d.remove();qTab='a';questModal()})}
function achCheck(){const nw=[];for(const a of ACH){if(!S.ach[a.k]&&a.c()&&!S.achSeen[a.k]){S.achSeen[a.k]=1;nw.push(a.n)}}if(!nw.length)return;sfx.quest();toast(nw.length===1?`${ic('medal')} Erfolg: ${nw[0]}!`:`${ic('medal')} ${nw.length} neue Erfolge! Abholen bei den Erfolgen`)}
const achRw=r=>r[0]==='coins'?`${fmt(r[1])}<i class="co"></i>`:r[0]==='pot'?`${r[1]}× Heiltrank`:CT[r[1]].n;
function cnt(k,v=1,max){if(max)S.cnt[k]=Math.max(S.cnt[k]||0,v);else S.cnt[k]=(S.cnt[k]||0)+v}

/* ================= Goldader ================= */
let veinT=0;
const MEV={gold:{ic:'⚡',n:'Goldrausch!',d:'2 Minuten doppelte Ausbeute in allen Schächten!',dur:120,c:'#ffd23a'},glut:{ic:'🌋',n:'Glutader!',d:'Der Ofen schmilzt 2 Minuten lang 3× so schnell!',dur:120,c:'#ff6a1a'},fall:{ic:'🪨',n:'Steinschlag!',d:'Ein Schacht ist verschüttet – tippe 5× zum Freiräumen!',dur:90,c:'#b8a890'},lore:{ic:'💰',n:'Schatz-Lore!',d:'Eine Lore voller Münzen rollt vorbei – schnell antippen!',dur:12,c:'#7ad36a'}};
let mevT=0;function mevTick(){if(!F&&!tutOn()&&laSum()>=laCap(S.mn.la.lv)-.5&&!(S.mn.mgr&&S.mn.mgrOn!==false))notify('lager','📦 Lager voll!','Deine Mine steht still – sammle das Erz ein.');if(F||tutOn()||!totMiners()||(window.__TEST&&!window.__TEST.mev))return;const sp=(window.__TEST&&window.__TEST.mev)||1;
 if(S.mev&&Date.now()>=S.mev.until){const k=S.mev.k;S.mev=null;if(k!=='lore'&&k!=='fall'||k==='fall'){toast(k==='fall'?'🪨 Der Schacht ist wieder frei.':MEV[k].ic+' '+MEV[k].n.replace('!','')+' ist vorbei.')}if(S.tab==='mine')render()}
 if(S.mev)return;if(!mevT)mevT=performance.now()+R(180000,360000)/sp;if(performance.now()<mevT)return;mevT=performance.now()+R(300000,600000)/sp;
 const act=S.mn.sh.map((x,i)=>x.lv&&!x.off?i:-1).filter(i=>i>=0),r=Math.random(),k=r<.35?'gold':r<.55&&S.furn.q.length?'glut':r<.75&&act.length?'fall':'lore';
 S.mev={k,until:Date.now()+MEV[k].dur*1000,i:k==='fall'?pick(act):0,hp:5};notify('mev',MEV[k].ic+' '+MEV[k].n,MEV[k].d);cnt('mev');sfx.lucky();buzz([30,30,30]);toast(`${MEV[k].ic} <b>${MEV[k].n}</b> ${MEV[k].d}`);if(S.tab==='mine')render()}
function mevCard(){if(!S.mev||Date.now()>=S.mev.until||tutOn())return'';const e=S.mev,m=MEV[e.k],left=Math.ceil((e.until-Date.now())/1000);
 return `<div class="mevc" style="--mc:${m.c}"><span class="mevi">${m.ic}</span><div><b>${m.n}</b><small>${e.k==='fall'?`Schacht ${e.i+1} (${ORES[e.i].n}) steht still`:m.d}</small></div>${e.k==='fall'?`<button class="go" id="mevTap">⛏ Freiräumen (${e.hp})</button>`:e.k==='lore'?`<button class="go" id="mevTap">💰 Antippen!</button>`:`<span class="mevt" data-mevt>${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}</span>`}</div>`}
let wormT=0;
function wormTick(){if(F||tutOn()||$('.modal')||!totMiners()||(window.__TEST&&!window.__TEST.worm))return;
 const sp=(window.__TEST&&window.__TEST.worm)||1;if(!wormT)wormT=performance.now()+R(150000,300000)/sp;if(performance.now()<wormT)return;wormT=performance.now()+R(240000,480000)/sp;
 const k=Math.random()<.1?'diamant':pick(['rubin','smaragd','topas','saphir']),g=JW[k];S.jw=S.jw||{};S.jw[k]=(S.jw[k]||0)+1;cnt('jw');cnt('gemev');saveGame(true);
 sfx.reveal(k==='diamant'?6:4);confetti(50);buzz([30,20,60]);
 note(`${k==='diamant'?'Ein Diamant!':'Seltener Fund!'} 💎`,`<div class="gemfind"><div class="gfm">⛏</div><div class="gemfound" style="--gc:${g.c}">${jwI(k,90)}</div></div><p style="text-align:center">Einer deiner Miner hat einen seltenen <b style="color:${g.c}">${g.n}</b> gefunden!</p><p style="text-align:center">Benutze ihn beim <b>Schmieden</b>, um deine Ausrüstung einzigartig zu machen: neue Farbe, Glanz-Effekt und <b style="color:${g.c}">${JWF[k].d}</b>.</p>`,'Super!');live()}
function veinTick(){if(S.tab!=='mine'||F||tutOn()||$('.modal'))return;const m=$('.mine');if(!m||$('#vein'))return;
 if(!veinT)veinT=performance.now()+R(15000,30000);if(performance.now()<veinT)return;veinT=performance.now()+R(25000,45000);
 const b=document.createElement('button');b.id='vein';b.setAttribute('aria-label','Goldader abbauen');b.style.left=R(8,72).toFixed(0)+'%';b.style.top=R(18,48).toFixed(0)+'%';
 b.innerHTML=gemI(bestOre().c).repeat(3);m.append(b);sfx.tick();const kill=setTimeout(()=>b.remove(),7000);
 b.onclick=e=>{e.stopPropagation();clearTimeout(kill);const o=bestOre(),n=Math.round(R(4,9)*(1+mineLv()*.35)),c=Math.round(R(10,25)*(1+S.w));S.ore[o.id]+=n;S.coins+=c;cnt('vein');
  b.classList.add('got');sfx.lucky();buzz(40);toast(`${gemI(o.c)} Goldader! +${n} ${o.n} und +${c}<i class="co"></i>`);setTimeout(()=>b.remove(),400);live()}}

/* ================= Render ================= */
function morph(a,b){
 if(a.nodeType===1&&b.nodeType===1&&a.hasAttribute('data-keep')&&b.hasAttribute('data-keep')&&a.id===b.id)return;
 if(a.nodeType!==b.nodeType||a.nodeName!==b.nodeName){a.replaceWith(b);return}
 if(a.nodeType!==1){if(a.nodeValue!==b.nodeValue)a.nodeValue=b.nodeValue;return}
 for(const at of [...a.attributes])if(!b.hasAttribute(at.name))a.removeAttribute(at.name);
 for(const at of [...b.attributes])if(a.getAttribute(at.name)!==at.value)a.setAttribute(at.name,at.value);
 if(a.tagName==='INPUT'&&a.value!==b.value&&document.activeElement!==a)a.value=b.value;
 morphKids(a,b)}
function morphKids(a,b){const ak=[...a.childNodes],bk=[...b.childNodes];
 for(let i=0;i<bk.length;i++){if(i<ak.length)morph(ak[i],bk[i]);else a.appendChild(bk[i])}
 for(let i=bk.length;i<ak.length;i++)ak[i].remove()}
/* ================= 3D-Golem ================= */
let G3=null,G3fail=false,G3p=null,F3m=null;
const gfxLow=()=>{try{return localStorage.getItem('gm-gfx')==='low'}catch(e){return false}};if(gfxLow())document.documentElement.classList.add('lowfx');
function loadG3(){if(G3p)return G3p;if(gfxLow()){G3fail=true;return G3p=Promise.resolve()}G3p=import('./golem3d.js').then(m=>{if(!m.supported())throw new Error('webgl');G3=m;return import('./fight3d.js').then(f=>{F3m=f}).then(()=>import('./mine3d.js')).then(mm=>{MN3=mm}).catch(e=>console.warn('Mine3D',e))}).catch(e=>{G3fail=true;console.warn('3D aus',e&&e.message)});return G3p}
function evoShow(){const e=evo(),fin=()=>note(`EVOLUTION! 🧬`,`<div class="evob">${golemSVG()}</div><p><b>${GN()}</b> ist jetzt ein <b style="color:var(--glow)">${EVOS[e]}</b>!</p><p>+${e===1?10:25} % Leben und Schaden, neues Aussehen.</p>`,'Mächtig!');
 const plain=()=>{confetti(140);sfx.reveal(15);buzz([60,40,120]);fin()};
 if(G3fail||gfxLow()||(window.__TEST&&!window.__TEST.f3))return plain();
 loadG3().then(()=>{if(!G3||!G3.evoCinematic)return plain();
  const ov=document.createElement('div');ov.id='evoCine';ov.innerHTML=`<div class="evT"><small>Evolution</small><b>${EVOS[e]}</b><em>${GN()}</em></div><div class="evTap">Tippe zum Fortfahren</div><button class="evSkip">Überspringen</button>`;document.body.append(ov);
  try{sfx.riser&&sfx.riser()}catch(x){}buzz([30,60,30,60,30,60]);let C=null;
  const close=()=>{if(!ov.isConnected)return;try{C&&C.destroy()}catch(x){}ov.remove();fin()};
  try{C=G3.evoCinematic(ov,{...g3cfg(),evo:e-1,pet:null},{...g3cfg(),pet:null},{onSwap:()=>{ov.classList.add('flash');try{sfx.reveal(15)}catch(x){}confetti(140);buzz([90,40,180])},onEnd:()=>ov.classList.add('done')})}catch(x){console.warn(x);ov.remove();return plain()}
  ov.querySelector('.evSkip').onclick=ev=>{ev.stopPropagation();close()};ov.onclick=()=>{if(ov.classList.contains('done'))close()}})}
function g3cfg(skin=S.skin,eq=S.eq,lv=S.lvl,body=S.golem||'granit'){const k=SK(skin),E={};
 for(const [sl] of SLOTS){const it=eq[sl]?(typeof eq[sl]==='object'?eq[sl]:item(eq[sl])):null;if(!it)continue;const o=ORE(it.mat);E[sl]={bp:it.bp,c:o.c,d:o.d,l:o.l,gem:it.gem&&JW[it.gem]?JW[it.gem].c:RAR[it.rar].c,el:it.el?{k:it.el.k,c:EL[it.el.k].c}:null,rar:it.rar||0,rc:(RAR[it.rar||0]||RAR[0]).c}}
 return{body,skinId:skin,skin:{b:k.b,d:k.d,l:k.l,core:k.core,crack:k.crack||null,moss:k.moss||null},lv,evo:evo(lv),eq:E,pet:eq===S.eq?S.pet:null,petEvo:eq===S.eq&&S.pet?petEvo(petLv(S.pet)):0}}
const SNP={};let snpQ=[],snpT=null;
function snapImg(key,fb){if(SNP[key])return `<img class="snap" src="${SNP[key]}" alt="">`;if(!G3fail&&!(window.__TEST&&!window.__TEST.f3)&&!snpQ.includes(key)){snpQ.push(key);if(!snpT)snpT=setTimeout(runSnaps,60)}return fb()}
function runSnaps(){loadG3().then(()=>{snpT=null;if(!G3||!G3.snapshot){snpQ=[];return}const q=snpQ;snpQ=[];let i=0;const step=()=>{const t0=performance.now();while(i<q.length&&performance.now()-t0<40){const k=q[i++],[kind,id]=k.split(':');try{SNP[k]=kind==='pet'?G3.snapshot('pet',id):kind==='gt'?G3.snapshot('golem',{...g3cfg(id.split('|')[1],{},1,id.split('|')[0]),pet:null}):G3.snapshot('golem',{...g3cfg(id,{},0),pet:null})}catch(e){console.warn(e)}}if(i<q.length)setTimeout(step,16);else if(!F)render()};step()})}
function g3el(id,cfg,opts){const el=document.getElementById(id);if(!el)return;if(G3fail){el.classList.add('fail');return}
 if(!el._g3to)el._g3to=setTimeout(()=>{if(!el.classList.contains('on'))el.classList.add('fail')},4000);
 if(!G3){loadG3().then(()=>{if(G3)g3el(id,cfg,opts);else{const e=document.getElementById(id);if(e){e.removeAttribute('data-keep');e.classList.add('fail')}}});return}
 const c=cfg();
 if(!el._g3||!el._g3.el.isConnected){try{el._g3=G3.mount(el,c,opts||{});requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('on')))}catch(e){G3fail=true;el.removeAttribute('data-keep');el.classList.add('fail');console.warn(e)}}else el._g3.update(c)}
function mountF3(){if(!F)return;if(!F3m){if(!G3fail&&(!window.__TEST||window.__TEST.f3))loadG3().then(()=>{if(F&&!F.f3&&F3m)mountF3()});return}if(window.__TEST&&!window.__TEST.f3)return;
 const sw=$('.swrap');if(!sw)return;const en=F.en;
 try{F.f3=F3m.mountFight(sw,{world:F.wi,golem:g3cfg(),pet:S.pet,petEvo:S.pet?petEvo(petLv(S.pet)):0,enemy:{type:en.type,c:en.c,sc:en.arena?1:en.sc,arena:!!en.arena,golem:en.arena?g3cfg(en.skin,en.eq,en.lvl):null}});sw.classList.add('f3d')}catch(e){console.warn('3D-Kampf aus',e);F.f3=null}}
function i3cfg(it){const o=ORE(it.mat);return{slot:it.slot,bp:it.bp,c:o.c,d:o.d,l:o.l,gem:it.gem&&JW[it.gem]?JW[it.gem].c:RAR[it.rar].c,el:it.el?{k:it.el.k,c:EL[it.el.k].c}:null}}
function item3d(box,it){if(!box||G3fail||(window.__TEST&&!window.__TEST.f3))return;const go=()=>{if(!G3||!box.isConnected)return;try{const h=document.createElement('div');h.className='i3d';box.append(h);G3.mountItem(h,i3cfg(it));box.classList.add('has3d')}catch(e){console.warn(e)}};G3?go():loadG3().then(go)}
let M3=null,MN3=null;const m3cfg=()=>({id:MI().id,sh:S.mn.sh.map(x=>x.lv),el:S.mn.el.lv,la:S.mn.la.lv,fill:laSum()/laCap(S.mn.la.lv),fx:mevOn('gold')?'gold':mevOn('glut')?'glut':'',miners:totMiners(),ores:ORES.slice(mo(),mo()+S.mn.sh.length).map(o=>o.c),th:MI().th?{...MI().th,id:MI().id}:null,night:nightF(),pickC:['#a0784a','#8a8a8a','#9aa7b4','#f2c230','#9ff4ff','#45d9cb','#ff6a1a','#9a4aff','#fff0a0'][Math.min(8,Math.floor(mineLv()/3))]||'#9aa7b4'});
window.__g3lost=(k,el)=>{try{if(!el||!el.isConnected)return;if(k==='m'){el._m3=null;m3el()}else{el._g3=null;if(!F)render()}}catch(e){}};
function m3el(){const el=document.getElementById('m3d');if(!el)return;if(G3fail||(window.__TEST&&!window.__TEST.f3)){el.classList.add('fail');el.removeAttribute('data-keep');return}
 if(!G3||!G3.mountMine){loadG3().then(()=>{if(G3)m3el();else{const e=document.getElementById('m3d');if(e){e.classList.add('fail');e.removeAttribute('data-keep')}}});return}
 if(!el._m3||!el._m3.alive){try{el._m3=M3=(MN3||G3).mountMine(el,m3cfg());requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('on')))}catch(e){console.warn(e);el.classList.add('fail')}}else el._m3.update(m3cfg())}
function render(){if(F)return;document.body.dataset.tab=S.tab;document.body.classList.toggle('pro',S.lvl>=8&&!tutOn());try{mineMusic()}catch(e){}try{if(!render.hT||Date.now()-render.hT>60000){render.hT=Date.now();histRec()}}catch(e){}{const z=season();document.body.dataset.sea=z&&!tutOn()?z.id:''}if(runeAuto())setTimeout(()=>toast('🔮 Runen verschmolzen!'),300);
 const v=goalBar()+{mine:vMine,forge:vForge,golem:vGolem,fight:vFight,shop:vShop}[S.tab]();
 const tp=document.createElement('template');tp.innerHTML=v+'';morphKids($('#view'),tp.content);
 header();if(S.tab==='mine')m3el();if(S.tab==='golem')g3el('g3d',()=>g3cfg(),{camY:2.3,lookY:1.85,fitFrac:()=>{const st=document.getElementById('g3d'),sl=document.querySelector('.eqgrid .slot');return st&&sl&&st.clientWidth?1-2*(sl.getBoundingClientRect().width*.55)/st.clientWidth:.9},onTap:a=>{a==='roar'?(sfx.boss(),buzz(80)):sfx.swing()}})}

/* ================= Eingaben ================= */
document.addEventListener('pointerdown',()=>ac(),{once:true});
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t||t.disabled)return;const ds=t.dataset;if(!ds.a)sfx.tap();
 if(t.id==='quests')return questModal();
 if(t.id==='settings')return settingsModal();
 if(t.id==='helpB'){$$('.modal').forEach(m=>m.remove());return helpModal()}
 if(ds.tal){const k=ds.tal;let ok=false;TT.forEach((br,b)=>br.n.forEach((x,i)=>{if(x[0]===k&&ttReq(b,i)&&TL(k)<x[3])ok=true}));if(ok&&talFree()>0){S.tal[k]=TL(k)+1;sfx.buy();render()}return}
 if(ds.gol){return golSwitch(ds.gol)}
 if(ds.skl){if(S.lvl>=SKL[ds.skl].lv){S.skill=ds.skl;sfx.tap();render()}return}
 if(t.id==='buyPot'){S.coins-=potCost();S.potions++;sfx.buy();toast(`${ic('potion')} Heiltrank gekauft (${S.potions})`);return render()}
 if(t.id==='bestEq'){bestEquip();sfx.buy();return render()}
 if(t.id==='salvJunk'){const js=S.items.filter(junk);const got={};js.forEach(it=>{got[it.mat]=(got[it.mat]||0)+salv(it)});toast(`🔨 ${js.length} Teile zerlegt: `+Object.entries(got).map(([k,n])=>`+${n} ${ORE(k).n}`).join(', '));sfx.heavy();return render()}
 if(t.id==='sellJunk'){const js=S.items.filter(junk),v=js.reduce((a,i)=>a+i.val,0);S.items=S.items.filter(i=>!junk(i));S.coins+=v;toast(`🧹 ${js.length} Teile (Gewöhnlich & Ungewöhnlich) für ${fmt(v)}<i class="co"></i> verkauft`);return render()}
 if(t.id==='fMax'){const b=BP(fsel);fm=emptyM();let left=b.max;left=Math.min(left,b.soft);for(const o of [...ORES].reverse()){const k=Math.min(S.bar[o.id],left);fm[o.id]=k;left-=k}return render()}
 if(t.id==='plvB')return go('golem');
 if(ds.rcomb){const k=ds.rcomb,[a,l]=k.split(':');if((S.runes[k]||0)<3)return;S.runes[k]-=3;const nk=a+':'+(+l+1);S.runes[nk]=(S.runes[nk]||0)+1;sfx.reveal(4);confetti(30);toast(`🔮 ${RUNES[a].n}-Rune Stufe ${+l+1}!`);return render()}
 if(ds.tier!==undefined){S.dgy.t[Math.min(S.dgy.d,DGN-1)]=+ds.tier;sfx.tap();return render()}
 if(ds.dgd!==undefined){S.dgy.d=+ds.dgd;sfx.tap();render();return dgScroll()}
 if(ds.ft){ftab=ds.ft;render();$('#view').scrollTop=0;return tutCheck()}
 if(ds.gt){gtab=ds.gt;render();$('#view').scrollTop=0;return}
 if(ds.mine){const m=MINES.find(x=>x.id===ds.mine);if(!m)return;if(S.mines[m.id]){if(S.mi!==m.id){sfx.tap();mineGo(m.id)}return}if(!mineOpen(m))return;if(S.coins<m.cost){toast(`Dir fehlen noch ${fmt(m.cost-S.coins)} Münzen`);return}S.coins-=m.cost;S.mines[m.id]=mineObj();sfx.lvl();confetti&&confetti(40);mineGo(m.id);note(`${m.ic} Neue Mine: ${m.n}!`,`${m.d}. Hier gibt es ${m.len} neue Erze, von ${gemI(ORES[m.o].c)} <b>${ORES[m.o].n}</b> bis ${gemI(ORES[m.o+m.len-1].c)} <b>${ORES[m.o+m.len-1].n}</b>. Die Mine hat ihren eigenen Aufzug und ihr eigenes Lager. Alle Minen arbeiten gleichzeitig weiter!`);return}
 if(ds.mtb){mtab=ds.mtb;render();$('#view').scrollTop=0;return}
 if(ds.stb){stab=ds.stb;render();$('#view').scrollTop=0;return}
 if(ds.pc){pcat=ds.pc;return render()}
 if(t.id==='rarList')return rarModal();
 if(ds.smelt){const k=smeltAdd(ds.smelt,ds.n);if(k){sfx.fire();toast(`${ic('fire')} ${k}× ${ORE(ds.smelt).n} in den Ofen`)}render();return tutCheck()}
 if(t.dataset.shtg!==undefined){const x=S.mn.sh[+t.dataset.shtg];if(!x)return;x.off=!x.off;sfx.tap();buzz(20);toast(x.off?`⏸ ${ORES[mo()+(+t.dataset.shtg)].n}-Schacht ausgeschaltet – der Aufzug holt nur noch die anderen`:`▶ ${ORES[mo()+(+t.dataset.shtg)].n}-Schacht läuft wieder`);return render()}
 if(t.id==='mgrBuy'){const c=mgrCost();if(S.coins<c||S.mn.sh.length<3)return;S.coins-=c;S.mn.mgr=1;S.mn.mgrOn=true;sfx.lvl();confetti(30);toast('👷 Schicht-Manager eingestellt!');return render()}
 if(t.id==='mgrT'){S.mn.mgrOn=S.mn.mgrOn===false;sfx.tap();return render()}
 if(t.id==='smAll'){let n=0;for(const o of ORES)n+=smeltAdd(o.id,'all');if(n){sfx.chest&&sfx.tap();toast(`🔥 ${fmt(n)} Barren kommen in den Ofen`)}return render()}
 if(ds.fqdel&&!tutOn()){const f=S.furn,js=f.q.filter(x=>x.o===ds.fqdel);if(!js.length)return;const j={o:ds.fqdel,n:js.reduce((a,x)=>a+x.n,0)},o=ORE(j.o);const d=modal(`<h2>${o.n} entfernen?</h2><p>Im Ofen schmelzen gerade <b>${fmt(j.n*2)} ${o.n}-Erz</b> (für ${fmt(j.n)} Barren).</p><p style="color:#ff8a5a"><b>Das gesamte ${o.n}-Erz im Ofen verbrennt.</b> Die anderen Erze schmelzen weiter, fertige Barren behältst du.</p><div class="row" style="gap:8px;flex-wrap:nowrap"><button id="fsNo" style="flex:1">Behalten</button><button class="go" id="fsYes" style="flex:1;background:linear-gradient(#ff6a5a,#c02a1a)">${o.n} verbrennen</button></div>`);d.querySelector('#fsNo').onclick=()=>d.remove();d.querySelector('#fsYes').onclick=()=>{d.remove();if(f.q[0]&&f.q[0].o===j.o)f.p=0;f.q=f.q.filter(x=>x.o!==j.o);noise(.4,{vol:.3,freq:300,slide:.3});buzz([40,30,40]);toast(`🔥 ${o.n} aus dem Ofen entfernt`);const fq=$('#fq');if(fq)fq.dataset.h='';render()};return}
 if(t.id==='furnStop'){const f=S.furn,n=f.q.reduce((a,j)=>a+j.n,0);if(!n)return;const d=modal(`<h2>⏹ Ofen stoppen?</h2><p>Im Ofen schmelzen gerade <b>${fmt(n*2)} Erz</b> (für ${fmt(n)} Barren).</p><p style="color:#ff8a5a"><b>Wenn du stoppst, verbrennt alles Erz im Ofen.</b> Fertige Barren behältst du.</p><div class="row" style="gap:8px;flex-wrap:nowrap"><button id="fsNo" style="flex:1">Weiterlaufen</button><button class="go" id="fsYes" style="flex:1;background:linear-gradient(#ff6a5a,#c02a1a)">Erz zerstören</button></div>`);d.querySelector('#fsNo').onclick=()=>d.remove();d.querySelector('#fsYes').onclick=()=>{d.remove();f.q=[];f.p=0;noise(.4,{vol:.3,freq:300,slide:.3});buzz([40,30,40]);toast('🔥 Ofen gestoppt – das Erz ist verbrannt');render()};return}
 if(t.id==='furnSl'){const c=slCost();if(!c||S.coins<c)return;S.coins-=c;S.furn.sl=(S.furn.sl||1)+1;sfx.lvl();confetti(30);toast(`🔥 Ofen hat jetzt ${S.furn.sl} Plätze!`);return render()}
 if(t.id==='jwAll'){let n=0;for(const k in S.jw||{})while(S.jw[k]>0){S.jw[k]--;const r=JW[k].r?JW[k].r+':1':pick(Object.keys(RUNES))+':2';S.runes[r]=(S.runes[r]||0)+1;n++}sfx.reveal(6);confetti(25);toast(`🔮 ${n} Edelsteine zu Runen geschliffen!`);return render()}
 if(t.dataset.jw){const k=t.dataset.jw;if(!(S.jw&&S.jw[k]>0))return;S.jw[k]--;const r=JW[k].r?JW[k].r+':1':pick(Object.keys(RUNES))+':2';S.runes[r]=(S.runes[r]||0)+1;sfx.reveal(4);buzz(30);toast(`🔮 ${JW[k].n} geschliffen: ${RUNES[r.split(':')[0]].n}-Rune ${'I'.repeat(+r.split(':')[1])}`);return render()}
 if(t.id==='furnUp'){const c=furnCost();if(S.coins<c)return;S.coins-=c;S.furn.lv++;sfx.lvl();toast(`${ic('fire')} Ofen Stufe ${S.furn.lv}!`);return render()}
 if(t.id==='fClr'){fm=emptyM();return render()}
 if(t.id==='farm')return startFight(false,true);
 if(ds.tab)return go(ds.tab);
 if(t.id==='beastB')return beastModal();
 if(t.id==='troB')return trophyModal();
 if(t.id==='baseB')return baseModal();
 if(t.id==='paB')return paModal();
 if(t.id==='rushB')return rushModal();
 if(t.id==='rbB')return rebirthModal();
 if(t.id==='trainB')return startTraining();
 if(t.id==='expB')return expModal();
 if(t.id==='wkGo')return wkStart();
 if(t.id==='dgSweep'){const d=Math.min(S.dgy.d,DGN-1),tt=S.dgy.t[d]||0;if(S.dg.act||dgStars(d,tt)<3||kraft()<dgReq(d,tt)*1.3)return;sfx.special();return dgFinish({d,t:tt,f:DGF,hp:null,bonus:0,mut:null,dotd:d===dotd(),elite:[],sweep:1},1)}
 if(t.id==='starB'){const c=S.starC||0;if(dgTotStars()<(c+1)*10)return toast(`Sammle ${(c+1)*10} Sterne in den Dungeons für die nächste Truhe.`);S.starC=c+1;S.gems+=10+c*5;return chest(`Sternen-Truhe ${c+1}`,c>=8?'sternen':c>=6?'drachen':c>=4?'kristall':c>=2?'gold':'eisen')}
 if(t.id==='talReset'){for(const k in S.tal)S.tal[k]=0;sfx.tap();return render()}
 if(t.id==='goalB')return goalClick();
 if(ds.help)return helpDo(ds.help);
 if(t.id==='aof'){S.aof=!S.aof;sfx.tap();toast(S.aof?'🤖 Auto-Ofen an':'Auto-Ofen aus');render();return}
 if(t.id==='collect'){const n=Object.keys(S.mines).length>1?MINES.reduce((a,m)=>a+(S.mines[m.id]?collect(S.mines[m.id]):0),0):collect();if(n){sfx.coin();toast(`📦 +${fmt(n)} Erz eingesammelt`)}else toast('Das Lager ist noch leer.');render();return tutCheck()}
 if(t.id==='laUp'||t.id==='elUp'){const M=S.mn,k=t.id==='laUp'?M.la:M.el,c=(t.id==='laUp'?laCost:elCost)(k.lv);if(S.coins<c)return;S.coins-=c;k.lv++;sfx.lvl();return render()}
 if(t.id==='dig'){const n=S.mn.sh.length,g=mo()+n;if(n>=MI().len||S.coins<depthC(g))return;S.coins-=depthC(g);S.mn.sh.push({lv:1,st:0});if(S.mi==='alt'||!S.mi)S.depth=S.mn.sh.length;sfx.lvl();note('Neuer Schacht! 🕳',`Schacht ${n+1} ist offen. Hier liegt ${gemI(ORES[g].c)} <b>${ORES[g].n}</b>. Ein Miner arbeitet schon für dich, verbessere ihn für mehr Erz!`);return render()}
 if(ds.ord!==undefined){const O=ordRoll(),o=O.l[+ds.ord];if(!o||o.done)return;const m=ordMatch(o);if(!m.length)return;const it=m[0];S.items=S.items.filter(x=>x!==it);o.done=true;S.coins+=o.c;S.gems+=o.g;cnt('ord');sfx.quest();confetti(50);toast(`${o.npc[0]} ${o.npc[1]}: „Danke!“ +${fmt(o.c)}<i class="co"></i> +${o.g} Kristalle`);render();if(o.ch)setTimeout(()=>chest(o.npc[1]+'s Belohnung',o.ch),500);return}
 if(ds.pstroke){const m=petMood(ds.pstroke);if(Date.now()-(m.s||0)<1800000)return;m.s=Date.now();cnt('pstroke');toast(`🤚 ${PET(ds.pstroke).n} schnurrt zufrieden!`);return petLove(ds.pstroke,20)}
 if(ds.pfeed){const c=+t.dataset.cost;if(S.coins<c)return;S.coins-=c;cnt('pfeed');toast(`🍖 ${PET(ds.pfeed).n} futtert glücklich!`);return petLove(ds.pfeed,35)}
 if(t.id==='asBuy'){if(S.coins<asCost())return;S.coins-=asCost();S.as={own:1,on:true,o:{},n:0};sfx.lvl();confetti(30);toast('🤖 Auto-Verkäufer eingestellt! Wähle die Erze aus.');return render()}
 if(t.id==='asTg'){S.as.on=!S.as.on;sfx.tap();return render()}
 if(ds.aso){S.as.o=S.as.o||{};S.as.o[ds.aso]=!S.as.o[ds.aso];sfx.tap();return render()}
 if(t.id==='mevTap'){const e=S.mev;if(!e)return;if(e.k==='lore'){const c=Math.max(Math.round(R(60,120)*(1+S.w*1.3)*(1+mineLv()*.05)),Math.round(cpm()*R(1,2)));S.coins+=c;S.mev=null;sfx.coin();confetti(40);toast(`💰 +${fmt(c)}<i class="co"></i> aus der Schatz-Lore!`);return render()}if(e.k==='fall'){e.hp--;noise(.12,{vol:.3,freq:500});buzz(20);if(e.hp<=0){S.mev=null;sfx.reveal(3);toast('⛏ Freigeräumt! Der Schacht läuft wieder.')}return render()}return}
 if(ds.bm){S.bm=ds.bm==='max'?'max':+ds.bm;sfx.tap();return render()}
 if(ds.shup!==undefined){const i=+ds.shup,x=S.mn.sh[i],bk=shBulk(i),c=bk.c;if(S.coins<c)return;S.coins-=c;const m0=shMin(x.lv);x.lv+=bk.n;sfx.buy();trk('miner',bk.n);if(shMin(x.lv)>m0&&x.lv>1)toast(`⛏ Schacht ${i+1}: neuer Miner!`);render();return tutCheck()}
 if(ds.sellbar){const o=ORE(ds.sellbar),n=S.bar[o.id];if(!n)return;S.coins+=Math.floor(n*barV(o));S.bar[o.id]=0;trk('sell',n*2);sfx.coin();toast(`${barI(o.c)} ${fmt(n)} Barren verkauft: +${fmt(Math.floor(n*barV(o)))}<i class="co"></i>`);return render()}
 if(ds.sell){const o=ORE(ds.sell);trk('sell',S.ore[o.id]);S.coins+=S.ore[o.id]*o.v;S.ore[o.id]=0;return render()}
 if(ds.buyore){const o=ORE(ds.buyore);if(S.coins<o.v*40)return;S.coins-=o.v*40;S.ore[o.id]+=10;sfx.buy();toast(`${gemI(o.c)} +10 ${o.n}`);return render()}
 if(t.id==='sellAll'){trk('sell',sum(S.ore));for(const o of ORES){S.coins+=S.ore[o.id]*o.v;S.ore[o.id]=0}return render()}
 if(ds.bp){const b=BP(ds.bp);if(!S.bps.has(b.id)){if(b.un.c&&S.coins>=b.un.c){S.coins-=b.un.c;S.bps.add(b.id);fsel=b.id;ftab='schmiede';note('Bauplan gekauft! 📜',`<div class="bpic" style="width:100px;margin:0 auto 6px">${itemSVG({bp:b.id,mat:'gold',rar:2})}</div><p>Du kannst jetzt <b>${b.n}</b> schmieden.</p>`)}return}
  if(tutOn())return;fsel=b.id;ftab='schmiede';if(sum(fm)>b.max)fm=emptyM();render();$('#view').scrollTop=0;return}
 if(t.classList.contains('plus')){{const b=BP(fsel),n0=sum(fm);if(n0+1===b.soft)setTimeout(()=>toast('⚠ Ab jetzt bringt jeder Barren nur noch 30 % Wirkung.'),50);if(n0+1===b.hard)setTimeout(()=>toast('⚠ Jetzt bringt es kaum noch was: nur 8 % pro Barren.'),50)}fm[ds.o]++;render();return tutCheck()}
 if(t.classList.contains('minus')){fm[ds.o]--;return render()}
 if(t.dataset.fgem!==undefined){S.fgem=t.dataset.fgem||null;sfx.tap();return render()}
 if(t.id==='forgeGo')return forgeGame();
  if(t.id==='tipOk'){if(F){F.paused=false;F.last=performance.now()}const ft=$('#ftip');ft.hidden=true;ft.innerHTML='';return}
 if(t.id==='lvlUp'){const s0=stats();S.coins-=lvlCost();S.lvl++;sfx.lvl();confetti(30);screenBurst();buzz([20,30,50]);lvlFx(s0,stats());{const sk=SKINS.find(x=>x.gt===(S.golem||'granit')&&x.un.gl===S.lvl);if(sk)setTimeout(()=>{confetti(60);sfx.reveal(8);note('Neuer Skin! 🎨',`<div class="evob">${golemSVG(sk.id,{})}</div><p><b>${sk.n}</b> ist jetzt für ${GOLS[S.golem||'granit'].n} freigeschaltet.</p>`,'Anziehen!',()=>{S.skin=sk.id;render()})},S.lvl===20||S.lvl===40?9500:400)}if(S.lvl===20||S.lvl===40)setTimeout(evoShow,300);return render()}
 if(ds.f){invF=ds.f;return render()}
 if(ds.invs){invS=ds.invs;sfx.tap();return render()}
 if(ds.invsel){invSel=invSel?null:new Set();sfx.tap();return render()}
 if(invSel&&ds.item){const id=+ds.item||ds.item,eq=Object.values(S.eq);if(eq.includes(id)||eq.includes(ds.item)){toast('Angelegte Teile kannst du nicht auswählen');return}const k=S.items.find(i=>String(i.id)===String(ds.item));if(!k)return;invSel.has(k.id)?invSel.delete(k.id):invSel.add(k.id);sfx.tap();return render()}
 if(t.id==='invSell'||t.id==='invSalv'){if(!invSel||!invSel.size)return;const its=S.items.filter(i=>invSel.has(i.id));const sv=t.id==='invSalv';const d=modal(`<h2>${its.length} Teile ${sv?'zerlegen':'verkaufen'}?</h2><p style="text-align:center">${sv?'Du bekommst Barren zurück.':'Du bekommst <b>'+fmt(its.reduce((a,i)=>a+i.val,0))+'<i class="co"></i></b>.'}</p><div class="row" style="gap:8px;flex-wrap:nowrap"><button id="mxNo" style="flex:1">Abbrechen</button><button class="go" id="mxYes" style="flex:1">${sv?'Zerlegen':'Verkaufen'}</button></div>`);d.querySelector('#mxNo').onclick=()=>d.remove();d.querySelector('#mxYes').onclick=()=>{d.remove();let c=0;for(const it of its){if(sv)salv(it);else{c+=it.val;S.items=S.items.filter(x=>x!==it)}}if(!sv){S.coins+=c;trk('sell',its.length);sfx.coin();toast(`💰 ${its.length} Teile verkauft: +${fmt(c)}<i class="co"></i>`)}else toast(`🔨 ${its.length} Teile zerlegt`);invSel=new Set();render()};return}
 if(ds.item){itemModal(item(+ds.item));return}
 if(S.tab==='shop'&&shopClick(t,ds))return;
 if(ds.pet){S.pet=ds.pet;sfx.buy();return render()}
 if(ds.petup){const c=petCost(ds.petup);if(S.coins<c)return;S.coins-=c;S.pets[ds.petup]++;sfx.lvl();if(S.pets[ds.petup]===5||S.pets[ds.petup]===10){const P_=PET(ds.petup);setTimeout(()=>{confetti(80);note(`${P_.n} entwickelt sich! ★`,`<p><b>${P_.n}</b> ist jetzt <b style="color:var(--glow)">${EVON[petEvo(S.pets[ds.petup])]}</b>: größer, stärker und leuchtet.</p>`,'Super!')},200)}toast(`${PET(ds.petup).n} ist jetzt Level ${S.pets[ds.petup]}!`);return render()}
 if(ds.skin){const k=SK(ds.skin);if(k.gt&&k.gt!==(S.golem||'granit'))return;if(!skinOk(k)){if(k.un.c&&S.coins>=k.un.c){S.coins-=k.un.c;S.skins.add(k.id)}else return}S.skin=k.id;return render()}
 if(t.id==='startFight')return startFight(false);
 if(t.id==='arena')return startFight(true);
 if(t.id==='autoOff'){S.twAuto=false;if(S.dg.act)S.dg.act.auto=false;if(F)F.auto=false;t.remove();toast('Auto-Kampf aus: jetzt kämpfst du!');return}
 if(t.id==='twAuto'){S.twAuto=!S.twAuto;sfx.tap();return render()}
 if(t.id==='tower'){$$('.modal').forEach(m=>m.remove());return startFight(false,false,true)}
 if(t.id==='twLater'){$$('.modal').forEach(m=>m.remove());return render()}
 if(t.id==='flee'&&!t.dataset.c&&!tutOn()){t.dataset.c=1;t.textContent='Aufgeben?';t.classList.add('cf');setTimeout(()=>{if(t.isConnected){delete t.dataset.c;t.textContent='✕';t.classList.remove('cf')}},2500);return}
 if(t.id==='flee'&&F&&F.rush){const f=F;F=null;musicStop();document.body.classList.remove('infight');return rushEnd(false)}
 if(t.id==='flee'&&F&&F.train){const f=F;F=null;musicStop();document.body.classList.remove('infight');return trainResult(f)}
 if(t.id==='flee'){if(F&&F.tower){twStat(S.tw.floor-1);S.tw.floor=1;S.tw.hp=null}F=null;musicStop();document.body.classList.remove('infight');return render()}
 if(t.id==='gift'||t.id==='tGift')return giftModal();
 if(t.id==='dgAutoT'){S.dgAuto=!S.dgAuto;sfx.tap();render();return}
 if(t.id==='dgGo'){if(expOn()){toast(`🧭 ${GN()} ist gerade auf Expedition!`);return expModal()}return dgStart()}
 if(t.id==='profB')return profModal();
 if(t.id==='tFree'){if(S.free.n<1)return toast('Die nächste Gratis-Kiste lädt noch.');freeClaim();return render()}
 if(t.id==='tCol')return colModal();
 if(t.id==='tBadge')return badgeWall();
 if(t.id==='seaShop')return seaShop();
 if(t.dataset.dqsw!==undefined){const D=dqRoll();if(D.sw)return;const i=+t.dataset.dqsw,pool=DQP.filter(q=>(q[0]!=='tower'||towerOpen())&&!D.l.some(x=>x.k===q[0]));if(!pool.length)return;const q=pick(pool);D.l[i]={k:q[0],n:q[1],p:0,t:q[2]};D.sw=1;sfx.tap();toast('🔄 Aufgabe getauscht (1× am Tag)');return render()}
 if(t.id==='dqGo'){const D=dqRoll();if(D.got||!D.l.every(q=>q.p>=q.n))return;D.got=true;cnt('dq');S.gems+=10;render();return chest('Tages-Kette','gold')}
 if(false){note('Tagesgeschenk 🎁','<p>+25<i class="co"></i> und eine Kiste!</p><p class="mut">Im echten Spiel gibt es jeden Tag ein Geschenk, das mit jedem Tag in Folge besser wird.</p>','Kiste öffnen',()=>chest('Tages-Kiste'))}
});
document.addEventListener('pointerdown',e=>{if(e.target.closest('#fSide')){e.preventDefault();S.lefty=!S.lefty;document.body.classList.toggle('lefty',!!S.lefty);sfx.tap();buzz(15);saveGame(true);return}const t=e.target.closest('[data-a]');if(!t)return;e.preventDefault();act(t.dataset.a)});
document.addEventListener('keydown',e=>{if(!F||e.repeat)return;const k={a:'l',d:'h',s:'b',' ':'d',arrowleft:'d',w:'j',arrowup:'j',f:'s',q:'p'}[e.key.toLowerCase()];if(k){e.preventDefault();act(k)}});

/* ================= Speichern ================= */
const SAVE='golemmaster-save-v1';let lastSave=0;
const canSave=()=>!window.__TEST||window.__TEST.save;
function saveGame(force){if(window.__noSave||!canSave()||!S.name)return;S.snd={on:SND.on,mus:SND.mus,vol:SND.vol,mvol:SND.mvol};const n=Date.now();if(!force&&n-lastSave<8000)return;lastSave=n;
 try{localStorage.setItem(SAVE,JSON.stringify({...S,bps:[...S.bps],skins:[...S.skins],tips:[...S.tips],t:n}))}catch(e){}}
function loadSave(){if(!canSave())return null;try{const o=JSON.parse(localStorage.getItem(SAVE)||'null');return o&&o.name?o:null}catch(e){return null}}
function applySave(o){const t=o.t||Date.now();delete o.t;Object.assign(S,o,{bps:new Set(o.bps||[]),skins:new Set(o.skins||['granit']),tips:new Set(o.tips||[])});
 {const r0=S.runes||{},r1={};for(const k in r0){const nk=rMig(k);r1[nk]=(r1[nk]||0)+r0[k]}S.runes=r1;(S.items||[]).forEach(it=>{if(it.ru)it.ru=it.ru.map(rMig).slice(0,sockets(it))})}talMig();if(S.snd){Object.assign(SND,S.snd);if(SND.m)SND.m.gain.value=.45*SND.vol;if(SND.mm)SND.mm.gain.value=.4*SND.mvol}
 S.ore={...emptyM(),...(o.ore||{})};S.bar={...emptyM(),...(o.bar||{})};S.eq={waffe:null,schild:null,helm:null,ruestung:null,beine:null,amulett:null,...S.eq};if(!o.plv){S.plv=1;S.xp=0;const x0=(S.cnt.forge||0)*15+(S.cnt.win||0)*8;S.xp=0;let x=x0;while(x>=xpNeed(S.plv)){x-=xpNeed(S.plv);S.plv++}S.xp=x}if(!o.bar&&o.depth)S.depth=[1,3,4,5,7][Math.min(5,o.depth)-1];S.furn={lv:1,q:[],p:0,...(o.furn||{})};for(const k in S.ore)if(!(S.ore[k]>=0))S.ore[k]=0;S.tab='mine';S.tab=tutOn()&&S.tab!=='fight'?S.tab:'mine';if(!o.dgx){S.dgx={max:S.cleared?10:S.w,sel:S.cleared?10:S.w,clr:{},eb:0}}if(!o.mn){const n=Math.max(1,S.depth||1),b=Math.max(1,Math.round((S.miners||0)*1.6));S.mn={sh:Array.from({length:n},(_,i)=>({lv:o.miners?Math.max(1,b-i*3):0,st:0})),el:{lv:1+(S.pick||0)*3},la:{lv:1+(S.pick||0)*2,st:{}}}}
 if(o.mines&&o.mines.alt){S.mines=o.mines;S.mi=S.mines[o.mi]?o.mi:'alt'}else{S.mines={alt:S.mn};S.mi='alt'}S.mn=S.mines[S.mi];
 for(const [k,v] of [['coins',0],['gems',0],['lvl',1],['xp',0]])if(typeof S[k]!=='number'||!isFinite(S[k]))S[k]=v;if(S.gq&&!(S.gq.i>=0&&S.gq.i<5000))S.gq={i:0};
 goalMig();
 if(o.mst==null){let k=0;const pm=incPS()*60;while(k<MSTN.length&&pm>=MSTN[k])k++;S.mst=k}
 if(!o.dgy){S.dgy={d:0,t:{},clr:{},st:{}};const mx=Math.min(DGN,S.dgx.max||0);for(let d=0;d<mx;d++)for(let t=0;t<3;t++){S.dgy.clr[dk(d,t)]=1;S.dgy.st[dk(d,t)]=1}S.dgy.d=Math.min(DGN-1,mx);if(S.dg.act&&S.dg.act.d===undefined)S.dg.act=null}return t}
function offlineGain(t){const raw=Math.max(0,(Date.now()-t)/1000),sec=Math.min(8*3600,raw);if(sec<60||(!totMiners()&&!S.furn.q.length)||tutOn())return null;
 const MS=Object.values(S.mines),before=MS.map(M=>({...M.la.st}));window.__off=1;let left=sec*.5;while(left>0){const st=Math.min(30,left);mineTick(st);left-=st}window.__off=0;const got={};MS.forEach((M,i)=>{for(const k in M.la.st){const d=Math.floor(M.la.st[k])-Math.floor(before[i][k]||0);if(d>0)got[k]=(got[k]||0)+d}})
 const b0={...S.bar};smeltTick(Math.min(24*3600,raw));const gotB={};for(const k in S.bar)if(S.bar[k]>b0[k])gotB[k]=S.bar[k]-b0[k];return{sec,got,gotB,full:laSum()>=laCap(S.mn.la.lv)-1}}
function welcomeBack(g){const h=Math.floor(g.sec/3600),m=Math.round(g.sec%3600/60);
 note('Willkommen zurück! ⛏',`<p>Du warst ${h?h+' Std. ':''}${m} Min. weg. Deine Miner haben weitergearbeitet. Neu im Lager (Einsammeln nicht vergessen!):</p>${g.full?'<p style="color:#ff8a5a">⚠ Dein Lager ist voll! Bau es aus, damit die Mine länger läuft.</p>':''}<div class="loot">${Object.entries(g.got).map(([k,v])=>`<div class="lcard"><div class="lic">${gemI(ORE(k).c)}</div><b>+${fmt(v)}</b><small class="mut">${ORE(k).n}</small></div>`).join('')}${Object.entries(g.gotB||{}).map(([k,v])=>`<div class="lcard"><div class="lic">${barI(ORE(k).c)}</div><b>+${fmt(v)}</b><small class="mut">${ORE(k).n}-Barren</small></div>`).join('')}</div><p class="mut" style="font-size:13px">Offline arbeiten sie halb so schnell, höchstens 8 Stunden.</p>`,'Einsammeln',()=>{sfx.coin();render()})}
addEventListener('visibilitychange',()=>{if(document.hidden)saveGame(true)});addEventListener('pagehide',()=>saveGame(true));

/* ================= Test-Zugang (nur in Tests aktiv) ================= */
if(window.__TEST)window.T={arc:()=>ARc,newsPopup,evoShow,lvlFx,chestOpen,dgModal,arenaRun,kraft,dgReq,bestEquip,monSVG,rushModal,chest,dgShop,secretRoom,trophyModal,itemModal,upModal,enchModal,runeAuto,applySave,saveCode,dgWin,dgUnlock,dgOre,BP,SLOTS,dgClr,dgOpenT,dgOpenD,DGN,lvlCost,talFree,laSum,laCap,minerRate,dgStart,towerFoe,S,get F(){return F},act,startFight,go,makeItem,BPS,chest,render,stats,ORES,RAR,rarP,smeltTick,reveal};
/* ================= Start ================= */
let lastT=performance.now();
setInterval(()=>{const n=performance.now();{let dt=(n-lastT)/1000*((window.__TEST&&window.__TEST.ms)||1);if(window.__TEST&&window.__TEST.sub){if(F&&F.phase!=='done'){dt=Math.max(0,(F.t-(window.__lft??F.t))/1000);window.__lft=F.t}else window.__lft=undefined;window.__simT=(window.__simT||0)+dt}if(!document.hidden&&!tutOn())S.cnt.time=(S.cnt.time||0)+(n-lastT)/1000;mineTick(dt);smeltTick(dt)}lastT=n;live();saveGame();veinTick();wormTick();mevTick();if(!tutOn()&&!F)achCheck();if(!$('.modal'))tutCheck()},250);
document.body.classList.add('booting');nav();render();
const IDEAS=['Granitor','Kraxx','Steinbart','Magmor','Felsi','Titanus','Rumbel','Kolossus','Obsidor','Krachbumm','Ambosso','Gromm'];
function nameModal(first){
 const d=modal(`${first?'<h2>Willkommen bei Golem Master! ⚒</h2>':'<h2>Neuer Name</h2>'}<div style="width:140px;margin:0 auto">${golemSVG()}</div>
 <p>${first?'Das ist <b>dein Golem</b>. Noch ist er schwach und hat nichts in der Hand. <b>Wie soll er heißen?</b>':'Wie soll dein Golem heißen?'}</p>
 <div class="row" style="flex-wrap:nowrap"><input id="gName" maxlength="16" autocomplete="off" placeholder="Name eingeben" value="${esc(S.name)}" style="flex:1;font:inherit;font-size:18px;padding:12px 14px;border-radius:14px;border:2px solid var(--line);background:var(--bg);color:var(--ink);min-width:0"><button id="dice" aria-label="Namen vorschlagen" style="font-size:22px">🎲</button></div>
 <p class="mut" style="margin:6px 0 0">Max. 16 Zeichen. Kein Plan? Tipp auf den Würfel.</p>
 ${first?'<p class="mut">Du lässt Miner Erz abbauen, schmiedest daraus Waffen und Rüstung und kämpfst dich mit deinem Golem durch 4 Welten voller Bosse. Ich zeig dir alles, Schritt für Schritt.</p>':''}
 <button class="go big-btn" id="nameOk" style="margin-top:12px" disabled>${first?'Los geht\'s':'Speichern'}</button>`);
 const inp=d.querySelector('#gName'),ok=d.querySelector('#nameOk');
 const upd=()=>{ok.disabled=!inp.value.trim()};upd();
 inp.addEventListener('input',upd);
 inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&!ok.disabled)ok.click()});
 d.querySelector('#dice').onclick=()=>{let n;do n=pick(IDEAS);while(n===inp.value&&IDEAS.length>1);inp.value=n;upd()};
 ok.onclick=()=>{S.name=inp.value.trim().slice(0,16);d.remove();render();tutHL();saveGame(true)};
 if(!first)setTimeout(()=>inp.focus(),50)}
document.addEventListener('click',e=>{if(e.target.closest('#rename'))nameModal(false)});
function splash(){const sp=document.createElement('button');sp.id='splash';sp.className='splashbtn';sp.setAttribute('aria-label','Spiel starten');
 sp.innerHTML=`<div><div class="logo">GOLEM<b>MASTER</b></div><div class="sgolem"><div id="g3s" class="g3d">${golemSVG('lava',{})}</div></div><div class="tap">Tippe zum Starten</div><div class="sub">Steig hinab. Kämpfe. Werde zur Legende.</div></div><div class="sbat" aria-hidden="true"><div class="sbg">${golemSVG('granit',{})}</div><div class="smon m1">${monSVG({type:'schleim',c:'#7fcf5a'})}</div><div class="smon m2">${monSVG({type:'bat',c:'#8a7a9a'})}</div><div class="smon m3">${monSVG({type:'goblin',c:'#6aa84f'})}</div><div class="sboom"></div><div class="sfloor"></div></div>`;
 const sv=loadSave();if(sv)sp.querySelector('.tap').textContent='Tippe zum Weiterspielen';
 setTimeout(()=>g3el('g3s',()=>({skinId:'lava',skin:{b:'#3c2b26',d:'#1d1311',l:'#5c4239',core:'#ff5a1a',crack:'#ff7a2a',moss:null},lv:15,eq:{waffe:{bp:'runenklinge',c:'#f2c230',d:'#8e630a',l:'#fff3a8',gem:'#ff4d6d',el:{k:'feuer',c:'#ff6a1a'}},schild:{bp:'drachenschild',c:'#9aa7b4',d:'#4c5763',l:'#e1e8ef',gem:'#ffb020',el:null},helm:{bp:'hoerner',c:'#5a3f78',d:'#1a0e28',l:'#a888d0',gem:'#c77dff',el:null},ruestung:{bp:'platte',c:'#5a3f78',d:'#1a0e28',l:'#a888d0',gem:'#c77dff',el:null}}}),{spin:true,rotY:-.35,camZ:9.4}),30);
 sp.onclick=e=>{e.stopPropagation();ac();sfx.lvl();sp.disabled=true;let t=null;if(sv){t=applySave(sv);nav();render();tutHL()}document.body.classList.remove('booting');sp.classList.add('out');setTimeout(()=>{sp.remove();
  if(sv){const g=offlineGain(t);if(g)welcomeBack(g);else tutHL();setTimeout(newsPopup,1800)}else{S.seenV=APPV;nameModal(true)}},450)};document.body.append(sp)}
const APPV=98;
const CHANGES=[
 {v:93,t:'Großer Bug-Check',it:[['🔍','Alles durchgetestet','Alle Bereiche, alte Spielstände und 3D wurden gründlich geprüft'],['👆','Größere Knöpfe','Kleine Knöpfe (Später, Aufgeben, An/Aus, ✕ …) sind jetzt leichter zu treffen'],['🎁','Tagesbonus wächst mit','Der Tagesbonus gibt jetzt Münzen passend zu deinem Einkommen'],['🛡','Robuster Spielstand','Beschädigte Werte im Spielstand werden automatisch repariert']]},
 {v:92,t:'Schwarze Mine behoben',it:[['🔧','3D-Mine bleibt sichtbar','Nach dem Verkaufen beim Händler oder vielen Wechseln wurde die Mine manchmal schwarz – behoben'],['♻️','Selbstheilung','Falls das Handy die 3D-Ansicht doch einmal verliert, startet sie automatisch neu']]},
 {v:91,t:'Dungeons mit Entscheidungen!',it:[['✨','Segen wählen','Nach Raum 1 und 3 (und nach jeder Elite) wählst du 1 von 3 Kräften für den Lauf: Wut, Lebensraub, Dornen, Eile, Titanenschlag … stapelbar!'],['🚪','Weg wählen','Nach jedem Kampf entscheidest du: Kampf, Elite (extra Segen), Heilquelle oder Schatzkammer'],['🍀','Seltene Segen','Epische und legendäre Segen sind besonders stark – jeder Lauf wird anders!']]},
 {v:98,t:'Jeder Bereich sein eigener Look',it:[['rock','Mine','Felsgestein im Holzrahmen mit Messingnieten.'],['anvil','Schmiede','Gehämmertes Eisen vor einer Ziegelwand, Glut von unten.'],['golem','Golem','Runen-Schiefer mit kühlem Leuchten.'],['swords','Dungeon','Alte Quadersteine mit blutrotem Schein.'],['shop','Shop','Marktstand aus Holzbrettern mit Goldkante.'],['book','Weniger Text','Erklärtexte für Neulinge blenden sich ab Level 8 aus.']]},
 {v:97,t:'Golem in Szene gesetzt',it:[['dna','Evolutions-Film','Bei Level 20 und 40 gibt es jetzt eine eigene 3D-Sequenz: Energie wird eingesogen, eine Lichtsäule bricht herein, Blitz – und dein Golem steht in neuer Gestalt da.'],['sparkle','Seltenheit sichtbar','Epische und bessere Ausrüstung leuchtet in ihrer Farbe am Golem: Klinge, Helmjuwel, Rüstungskante, Schild. Ein volles Set bekommt eine Bodenaura.'],['golem','Größer','Dein Golem steht größer und prominenter auf seiner Bühne.']]},
 {v:96,t:'Die neue Mine',it:[['lift','Förderturm & Aufzug','Die Mine ist jetzt ein Querschnitt: Der Aufzug fährt sichtbar durch alle Stollen und bringt das Erz nach oben.'],['worker','Arbeitende Golems','Kleine Stein-Golems schieben die Loren und tragen Kisten ins Lager. Die Bergleute hacken an leuchtenden Erzkristallen.'],['up','Ausbau sieht man','Stollen bekommen stärkere Stützen, mehr Lampen und größere Kristalle. Der Aufzug wird edler, das Lager wächst vom Schuppen zum Steinlager mit Türmen – und die Kisten stapeln sich.'],['mountain','Jede Mine anders','Alte Mine, Frostgrube, Vulkanschlund, Kristallhöhle und Sternengrube haben eigene Farben, Landschaft und Deko.']]},
 {v:95,t:'Lebendige Dungeons',it:[['rock','Echte Räume','Jede Welt hat eigene Böden, Wände, Fackeln und Hindernisse: Felsen, Basaltsäulen, Eiszapfen, Kristalle, Riesenpilze, Marmorsäulen. Nutze sie als Deckung!'],['spike','Fallen','Stachelplatten leuchten rot, bevor sie ausfahren. In Lava- und Giftwelten blubbern gefährliche Becken.'],['chest','Schatzkammer','In jedem Lauf wartet eine Schatzkammer mit drei Truhen voller Münzen.'],['orb','Runen','Besiegte Gegner lassen manchmal Runen fallen: Raserei, Steinsturm, Koloss, Meteorregen, Zeitlupe oder Felswirbel – für ein paar Sekunden richtig stark!'],['volcano','Bossarena','Der Boss kämpft in einer Arena mit glühendem Runenkreis und Feuerbecken.'],['sparkle','Neue Icons','Alle Symbole im Spiel sind jetzt eigens gezeichnet.']]},
 {v:94,t:'Neue Dungeons: Action-Arena!',it:[['🕹','Selbst kämpfen','Ziehe mit einem Finger, um deinen Golem zu steuern und Angriffen auszuweichen. Lässt du los, wirft er automatisch auf das nächste Monster.'],['🟥','Rote Warnungen','Jedes Monster kämpft anders: hüpfen, schießen, sprinten, stampfen. Rote Flächen zeigen, wo gleich ein Angriff einschlägt.'],['✨','19 Fähigkeiten','Nach jedem Raum wählst du eine von drei: Mehrfachwurf, Feuer, Blitz, Frost, Lebensraub und mehr. Jeder Lauf wird anders.'],['👹','10 Räume','Raum 5 hat einen Zwischenboss, Raum 10 den Boss mit eigenen Angriffsmustern. Beute und Kisten bleiben wie gewohnt.'],['💥','Erdbeben','Volle Ladung? Tippe rechts für ein gewaltiges Erdbeben.']]},
 {v:90,t:'Flottere Dungeons',it:[['⚡','Kürzere Läufe','Ein Dungeon hat jetzt 6 statt 8 Räume und nur noch ein Minispiel – gleiche Beute, weniger Warten'],['😡','Wütende Bosse','Unter halbem Leben werden Bosse wütend: schneller und stärker. Halte durch!']]},
 {v:89,t:'Belohnungen, die sich lohnen',it:[['💰','Münzen wachsen mit','Ziele, Kisten, Dungeons, Kämpfe & Funde geben jetzt Münzen passend zu deinem Mine-Einkommen'],['⚔','Dungeons lohnen sich richtig','Ein Dungeon-Lauf bringt jetzt so viel wie viele Minuten Mine-Arbeit – beim ersten Mal doppelt'],['🔧','Kleinigkeiten','Restzeit beim Graben aufgeräumt, Fehler „Kiste -1“ behoben']]},
 {v:88,t:'Nie mehr verloren!',it:[['🎯','Nächstes Ziel','Oben steht jetzt immer ein klares Ziel – mit Belohnung zum Abholen'],['💡','Hilfe nach Niederlagen','Dein Golem zeigt dir, was jetzt am meisten hilft – mit Knopf direkt dorthin'],['⚖','Dungeon 2 fairer','Der Sprung von Dungeon 1 zu Dungeon 2 ist jetzt sanfter'],['✨','Schatz-Gegner','Selten taucht ein goldener Gegner auf – schwach, aber mit viel Beute und einer Kiste!'],['💬','Dein Golem redet','Im Golem-Bereich sagt er ab und zu lustige Sachen – und gibt Tipps'],['💾','Spielstand-Sicherung','Einmal pro Woche erinnert dich das Spiel, deinen Speicher-Code zu sichern'],['🔕','Weniger Meldungen','Mehrere Erfolge auf einmal werden zusammengefasst']]},
 {v:87,t:'Jede Mine sieht anders aus',it:[['❄️','Eigene 3D-Deko pro Mine','Eiszapfen & Schnee, Lavarisse & Glut, leuchtende Kristalle, funkelnde Sterne – und Kisten & Goldbrocken in der Alten Mine'],['🔮','Runenkreis','Unter deinem Golem dreht sich jetzt ein leuchtender Runenkreis in der Farbe seines Kerns']]},
 {v:86,t:'Mehr Spaß in der Mine!',it:[['💰','Goldfunde','Ab und zu blitzt ein Goldklumpen in der Mine auf – schnell antippen! Münzen, Goldrausch (doppelt so schnell), Erz oder sogar Kristalle'],['🔥','Anfeuern','Tippe auf die Mine, um deine Miner anzufeuern: Solange der Balken voll ist, graben sie 1,5× so schnell'],['🏆','Mine-Rekorde','Schafft deine Mine 100, 1.000, 10.000 … Münzen pro Minute, gibt es Kristalle als Belohnung']]},
 {v:85,t:'Aufgeräumt',it:[['🧹','Weniger Durcheinander','Händler und Ofen zeigen nur noch Erze, die du wirklich hast'],['💬','Meldungen verdecken nichts mehr','Sie erscheinen jetzt unten über der Leiste'],['🧭','Expedition zurück?','Ein Punkt am Dungeon-Knopf zeigt es dir']]},
 {v:84,t:'Läuft viel flüssiger',it:[['⚡','Weniger Ruckeln','Hintergrund, Knöpfe und Mine brauchen viel weniger Leistung'],['🖥','Automatische Grafik','Ruckelt dein Handy, stellt sich die Grafik selbst auf „Mittel“. Ändern kannst du das in den Einstellungen']]},
 {v:83,t:'Expeditionen & viel Komfort!',it:[['🧭','Golem-Expeditionen','Schick deinen Golem auf Reisen (15 Min. bis 8 Std.) – er bringt Münzen, Erz, Kisten und Edelsteine mit. Klappt auch offline!'],['🤖','Auto-Kampf','Schon geschaffte Dungeons kann dein Golem allein durchspielen'],['🔥','Auto-Ofen','Ist der Ofen leer, füllt er sich selbst mit Erz'],['📦','Alle Minen einsammeln','Ein Knopf für alle Minen'],['⛏','Schacht-Meldung','Du bekommst Bescheid, sobald du dir den nächsten Schacht leisten kannst'],['🎵','Eigene Musik pro Mine','Jede Mine hat ihre eigene ruhige Melodie'],['🌙','Tag & Nacht','Das Licht in der Mine passt sich der echten Uhrzeit an'],['👷','Neue Miner','Helme in der Farbe der Mine, Rucksäcke, Jubel-Sprünge'],['💃','Siegestänze','Nach dem Sieg tanzt dein Golem – 5 verschiedene Tänze']]},
 {v:82,t:'Feinschliff',it:[['⏱','Wie lange bis zum nächsten Schacht?','Beim Graben steht jetzt, wann du dir den neuen Schacht leisten kannst'],['✨','Viele kleine Design-Verbesserungen','Saubere Reiter, Preise ohne Umbruch, Meldungen verdecken keine Knöpfe mehr']]},
 {v:81,t:'Längeres Abenteuer',it:[['⛏','Tiefer wird es teurer','Neue Schächte kosten jetzt deutlich mehr – jede Tiefe ist ein echtes Ziel'],['🏔','Neue Minen sind große Meilensteine','Die Frostgrube kostet 480 Mio. Münzen – spar und bau deine Mine voll aus!']]},
 {v:80,t:'4 neue Minen & 24 neue Erze!',it:[['❄️','Frostgrube','Gletscher-Erze wie Frostquarz und Nordlichterz'],['🌋','Vulkanschlund','Glühende Erze wie Magmastein und Phönixerz'],['💎','Kristallhöhle','Funkelnde Erze wie Mondopal und Regenbogenerz'],['🌌','Sternengrube','Erze aus dem All – bis zum Urknall-Kristall'],['⛏','Alle Minen arbeiten gleichzeitig','Jede Mine hat eigene Schächte, Aufzug, Lager und Schicht-Manager. Neue Mine öffnet sich, wenn alle Schächte der vorigen offen sind.']]},
 {v:79,t:'Ofen-Restzeit',it:[['⏱','Wie lange noch?','Der Ofen zeigt jetzt an, wann alle Barren fertig geschmolzen sind']]},
 {v:78,t:'Übersichtlicher & neue Kampf-Knöpfe',it:[['💨','Nur noch EIN Ausweich-Knopf','Dein Golem springt oder weicht zurück, ganz von allein – kein Springen-Knopf mehr'],['🎮','Aufgeräumte Kampf-Knöpfe','Alle Knöpfe in einem klaren Raster, nichts überlappt mehr'],['📑','Unter-Reiter','Mine, Golem und Shop sind in Bereiche aufgeteilt – viel weniger Scrollen']]},
 {v:77,t:'Kleinere Beute-Karten',it:[['📦','Übersichtlicher','Beute-Karten beim Willkommen, in Kisten & nach Dungeons sind jetzt kompakter']]},
 {v:76,t:'Großes Grafik-Update',it:[['✨','Leuchten in 3D','Golem-Kerne, Lava, Lampen & Kristalle strahlen jetzt richtig – mit Bloom-Effekt und Kino-Vignette'],['🎨','Neues Menü-Design','Steinplatten mit Goldkante, glänzende Knöpfe, bewegte Balken, Fackel-Licht im Hintergrund'],['👾','Plastische 2D-Grafik','Monster, Ausrüstung und Golem mit Umriss, Licht und Glanz']]},
 {v:75,t:'Riesen-Update!',it:[['🗺','Dungeon 11–15','Uhrwerk-Festung, Giftsumpf, Knochengruft, Wüstentempel und Drachenhort'],['💎','Kristallgolem','Neuer Golem mit Spiegel-Kraft: Blocken wirft Schaden zurück'],['🏟','Haustier-Arena','Dein Begleiter kämpft allein – steig in den Ligen auf'],['🏠','Golem-Basis','Richte deine Höhle mit Möbeln und Trophäen ein – jedes Möbel +1 % Münzen']]},
 {v:74,t:'Boss-Rush & neue Monster',it:[['👑','Boss-Rush','Alle besiegten Bosse hintereinander – mit großer Belohnung'],['📦','Kisten-Mimik, Imp & Krabbe','Drei neue Monster in den Dungeons'],['🕸','Dungeon-Deko','Fässer, Kisten, Banner, Ketten, Spinnweben und Knochen in den Kampfräumen'],['🎉','Sieges-Jubel','Dein Golem dreht sich und springt nach jedem Sieg']]},
 {v:73,t:'Events & Begleiter-Liebe',it:[['🎉','Wochenend-Event','Samstag & Sonntag: doppelte Dungeon-Beute und doppelte Mine-Ausbeute'],['🌸','Neue Saison-Events','Blütenfest im Frühling und Sonnenfest im Sommer – mit eigenen Skins'],['❤','Begleiter-Pflege','Streicheln & füttern: glückliche Begleiter kämpfen 15 % stärker'],['🔔','Benachrichtigungen','Meldung, wenn der Ofen fertig oder das Lager voll ist']]},
 {v:72,t:'Lebendige Mine & Aufträge',it:[['⚡','Mine-Ereignisse','Goldrausch, Glutader, Steinschlag und Schatz-Loren tauchen zufällig auf'],['📜','Schmiede-Aufträge','Jeden Tag 3 Bestellungen von Dorfbewohnern – liefern und Belohnung kassieren'],['🤖','Auto-Verkäufer','Verkauft gewählte Erze automatisch beim Einsammeln'],['✨','Mine-Licht','Bei Ereignissen leuchtet die Mine in Gold oder Glut']]},
 {v:71,t:'Aufgeräumt & bequemer',it:[['🏅','Abzeichen-Wand','Deine Erfolge als Abzeichen-Sammlung (ersetzt das Sammelbuch)'],['🌳','Einfachere Talente','9 starke Talente statt 15 – deine Punkte bekommst du zurück'],['🎒','Inventar','Sortieren nach Seltenheit, Stärke oder Neu – und mehrere Teile auf einmal verkaufen'],['🖥','Grafik-Einstellung','Niedrig für ältere Handys: ohne 3D, spart Akku'],['🔊','Lautstärke','Musik und Effekte getrennt – und sie werden jetzt gespeichert'],['🗑','Golem-Pass entfernt','Weniger Menüs, mehr Spiel']]},
 {v:69,t:'Ofen einzeln leeren',it:[['✕','Ein Erz entfernen','Tippe im Ofen auf ein Erz, um nur dieses rauszuwerfen – die anderen schmelzen weiter']]},
 {v:68,t:'Schicht-Manager neu',it:[['👷','Feste Schichten','Der Manager sammelt jetzt alle 5 Minuten ein – offline alle 30 Minuten'],['🏠','Lager lohnt sich wieder','Ein großes Lager fasst mehr Erz zwischen den Schichten']]},
 {v:67,t:'Großes Komfort-Update',it:[['⏩','×10 & MAX','Schächte jetzt 10 Stufen oder so viele wie möglich auf einmal ausbauen'],['🔥','Alles einschmelzen','Ein Knopf packt alles Erz in den Ofen'],['🆙','Level-Feier','Beim Level-Aufstieg siehst du groß, was dein Golem dazugewonnen hat'],['🛡','Anfänger-Schutz','Der allererste Dungeon ist beim ersten Mal etwas leichter']]},
 {v:66,t:'Ofen ohne Grenze',it:[['🔥','Alles rein!','Du kannst jetzt jedes Erz in den Ofen packen – die Warteschlange ist nie mehr voll'],['💰','Barren lohnen sich','1 Barren bringt beim Verkauf so viel wie 2,5 Erz']]},
 {v:64,t:'Miner finden Edelsteine',it:[['💎','Automatische Funde','Deine Miner finden von selbst seltene Edelsteine – kein Antippen mehr nötig'],['✨','Einzigartige Ausrüstung','Beim Schmieden einsetzen: Farbe, Glanz-Effekt & kleiner Bonus']]},
 {v:63,t:'Ofen läuft immer',it:[['🔥','Auch offline','Der Ofen schmilzt weiter, wenn das Spiel zu ist – in voller Geschwindigkeit'],['✕','Erz entfernen','Tippe ein Erz im Ofen an, um es rauszuwerfen – es verbrennt dabei']]},
 {v:62,t:'Kisten wie im Monsterfänger',it:[['📦','Kisten-Lager','Kisten jetzt öffnen oder für später aufheben – alle im Shop'],['🎰','Glücks-Streifen','Beim Öffnen rollt ein Streifen und landet auf deinem Hauptgewinn'],['🐉','3 neue Kisten','Smaragd-, Drachen- und Sternenkiste'],['💎','Edelstein-Funde','Deine Miner finden ab und zu seltene Edelsteine – beim Schmieden einsetzen für Farbe, Glanz & Bonus'],['💰','Barren verkaufen','1 Barren bringt so viel wie 2,5 Erz – Schmelzen lohnt sich'],['🔥','Schmiede öffnet den Ofen','Ein Tipp auf „Schmiede“ bringt dich direkt zum Ofen']]},
 {v:61,t:'Wieder Golem Master!',it:[['🗿','Alter Name zurück','Das Spiel heißt wieder Golem Master – Dungeons, Mine & alles andere bleiben gleich']]},
 {v:60,t:'Fehler behoben',it:[['🐞','Kein Tutorial-Blitzen','Beim Öffnen des Spiels taucht das Tutorial nicht mehr kurz auf'],['⚡','Schnellerer Start','Dein Spielstand ist schon geladen, wenn der Startbildschirm verschwindet']]},
 {v:59,t:'Ein-Finger-Steuerung',it:[['👆','Alles auf einer Seite','Angriff, Block, Ausweichen & Springen liegen im Bogen um den Daumen'],['⇄','Seite wechseln','Tippe im Kampf auf „Seite“ – die Knöpfe springen nach links oder rechts'],['⚙','Lieber Joystick?','In den Einstellungen kannst du die alte Steuerung zurückholen']]},
 {v:58,t:'Schächte ausschalten & Update-Hinweise',it:[['⏸','Schächte ausschalten','Tippe bei einem Schacht auf „Aus“ – dann holt der Aufzug nur noch die wertvollen Erze'],['🔔','Update-Hinweise','Ab jetzt siehst du sofort, wenn es ein neues Update gibt – und was neu ist']]},
 {v:57,t:'Zweite Chance & Minispiel-Ansage',it:[['❤️','Wiederbeleben','Im Dungeon gefallen? Einmal pro Lauf mit halbem Leben zurück'],['⚠','Minispiel-Ansage','Vor jedem Minispiel: Name, kurze Erklärung und Countdown']]},
 {v:56,t:'Mine verständlicher',it:[['🛗','Engpass-Anzeige','Die Mine zeigt jetzt, ob der Aufzug zu langsam oder das Lager voll ist'],['⚡','Schnellerer Aufzug','Der Aufzug schafft deutlich mehr Erz']]},
 {v:55,t:'Feinschliff',it:[['🍀','Glücksbonus','Jeder Fehlschlag beim Verstärken macht den nächsten Versuch leichter'],['🏆','Trophäen-Bonus','Jede Trophäe: +2 % Dungeon-Münzen'],['🔄','Aufgabe tauschen','1× am Tag eine Aufgabe der Tages-Kette tauschen']]},
 {v:53,t:'Neuer Look & Sound',it:[['🎬','Startbildschirm','Dein Golem kämpft im Hintergrund gegen Monster'],['🔊','Bessere Sounds','Wuchtige Treffer, Golem-Stimme und Monster-Geräusche'],['🎓','Kürzeres Tutorial','Mit Joystick-Erklärung']]},
 {v:52,t:'Wiedergeburt',it:[['♻','Prestige','Nach Dungeon 10 neu starten – mit dauerhaftem Bonus'],['📈','Diagramme','Dein Fortschritt als Kurven im Profil']]},
 {v:51,t:'Neue Begleiter',it:[['🦔','Pieks, Uhu & Hops','Drei neue Begleiter mit eigenen Kräften'],['✨','Evolution','Entwickelte Begleiter leuchten und werden stärker']]},
 {v:50,t:'Frostfest!',it:[['❄','Winter-Event','Schneeflocken sammeln, Event-Laden & Frostbart-Skin'],['📋','Tages-Kette','3 Aufgaben am Tag = Gold-Truhe']]}];
function newsPopup(){if(tutOn()||$('.modal')||F)return setTimeout(()=>{if(!tutOn())newsPopup()},4000);if(S.seenV==null)S.seenV=APPV-1;if(S.seenV>=APPV)return;
 const L=CHANGES.filter(c=>c.v>S.seenV).slice(0,8);S.seenV=APPV;saveGame(true);if(!L.length)return;
 const d=modal(`<div class="newsw"><div class="newsb">🔔 Update ist da!</div><h2>${L[0].t}</h2><div class="nlist">${L.map((c,i)=>`${i?`<div class="nver">Davor: ${c.t}</div>`:''}${c.it.map(x=>`<div class="nit"><span>${/^[@a-z]/.test(x[0])&&window.GMI?`<i class="ic">${GMI.icon(x[0])}</i>`:x[0]}</span><b>${x[1]}</b><small>${x[2]}</small></div>`).join('')}`).join('')}</div><button class="go big-btn" id="nwX" style="width:100%;margin-top:10px">Super!</button></div>`,'newsm');
 confetti(60);sfx.lvl();d.querySelector('#nwX').onclick=()=>d.remove()}
let UPD=0;function updCheck(){if(UPD||location.protocol==='file:'||window.__TEST)return;fetch('version.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.v>APPV&&!UPD){UPD=1;const b=document.createElement('button');b.className='updbar';b.innerHTML='🎉 <b>Neues Update ist da!</b><small>Tippen zum Laden</small>';b.onclick=()=>{try{saveGame()}catch(e){}location.reload()};document.body.appendChild(b);sfx.lvl()}}).catch(()=>{})}
setInterval(updCheck,4*60000);document.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('#m3d')&&!e.target.closest('button'))eiferTap(e.clientX,e.clientY)},{passive:true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)updCheck();try{mineMusic()}catch(e){}});setTimeout(updCheck,8000);
function embers(){const b=$('#bgfx');if(!b)return;b.innerHTML=Array.from({length:14},()=>`<i style="left:${R(0,100).toFixed(1)}%;--x:${R(-60,60)|0}px;animation-duration:${R(9,18).toFixed(1)}s;animation-delay:-${R(0,18).toFixed(1)}s;transform:scale(${R(.5,1.3).toFixed(2)})"></i>`).join('')}
function initHeader(){$('#qbI').innerHTML=ICO.scroll;$('#stI').innerHTML=ICO.gear;$('#coinI').innerHTML=ICO.coin;setHud()}
(()=>{const st=document.createElement('style');let c='';
 RAR.forEach((r,i)=>{c+=`.r${i}{--rc:${r.c};border-color:${r.c}!important;${i>=3?`box-shadow:0 0 ${Math.min(26,5+i)}px ${r.c}${i>=15?'bb':'66'}!important;`:''}}svg.g${i}{${i>=3?`filter:drop-shadow(0 0 ${Math.min(9,2+i*.35).toFixed(1)}px ${r.c})`:''}}.rt${i}{color:${r.c}}`;
  const f=r.fx;if(f==='gd')c+=`.r${i}{animation:gdp 1.6s ease-in-out infinite}`;if(f==='rb')c+=`.r${i}{animation:rbw 3s linear infinite}`;if(f==='gl')c+=`.r${i} svg{animation:glt 1.1s steps(1) infinite}.rt${i}{animation:glt 1.1s steps(1) infinite;display:inline-block}`;
  if(f==='ab')c+=`.r${i}{background:radial-gradient(circle,#3a0a6a,#06020c 75%)!important;animation:gdp 2s ease-in-out infinite}`;if(f==='px')c+=`.r${i} svg{filter:url(#pxf)!important}`;if(f==='px2')c+=`.r${i} svg{filter:url(#pxf2)!important;animation:glt 1.4s steps(1) infinite}`;
  if(f==='sc')c+=`.r${i}{background:#000!important;animation:rbw 2.2s linear infinite}`;if(f==='dg')c+=`.r${i}{animation:rbw 1s linear infinite,wob .7s ease-in-out infinite}`;
  if(f==='rb'||f==='sc'||f==='dg')c+=`.rt${i}{background:linear-gradient(90deg,#ff4a4a,#ffc23a,#4aff7a,#3ad6ff,#c84aff,#ff4a4a);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent!important;animation:rbt 1.6s linear infinite}`});
 st.textContent=c;document.head.append(st);
 document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="pxf" x="0" y="0" width="1" height="1"><feFlood x="2" y="2" height="2" width="2"/><feComposite width="6" height="6"/><feTile result="a"/><feComposite in="SourceGraphic" in2="a" operator="in"/><feMorphology operator="dilate" radius="3"/></filter><filter id="pxf2" x="0" y="0" width="1" height="1"><feFlood x="4" y="4" height="2" width="2"/><feComposite width="10" height="10"/><feTile result="a"/><feComposite in="SourceGraphic" in2="a" operator="in"/><feMorphology operator="dilate" radius="5"/></filter></svg>')})();
if(!window.__TEST||window.__TEST.f3)loadG3();
initHeader();embers();splash();
})();
