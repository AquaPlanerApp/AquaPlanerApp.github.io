// Stationen je Etage. inc = Grundeinnahme, t = Arbeitszeit (s), cost = Freischaltpreis, up = erster Ausbaupreis
export const FLOORS = [
  { id: 'basic', de: 'Basic Garage', en: 'Basic Garage', cost: 0, hire: [0, 60, 1500, 20000], st: [
    { id: 'oil', de: 'Ölwechsel', en: 'Oil change', icon: 'drop', inc: 6, t: 3, cost: 0, up: 6, tool: 'wrench' },
    { id: 'engine', de: 'Motorcheck', en: 'Engine check', icon: 'engine', inc: 24, t: 3.6, cost: 110, up: 60, tool: 'wrench' },
    { id: 'weld', de: 'Reparatur', en: 'Repairs', icon: 'spark', inc: 100, t: 4.2, cost: 2600, up: 700, tool: 'torch' },
    { id: 'scan', de: 'Diagnose', en: 'Diagnostics', icon: 'scan', inc: 420, t: 4.6, cost: 38000, up: 9000, tool: 'tablet' }] },
  { id: 'tire', de: 'Tire Center', en: 'Tire Center', cost: 400000, hire: [0, 600000, 7e6, 6e7], st: [
    { id: 'tire', de: 'Reifenwechsel', en: 'Tire change', icon: 'tire', inc: 1900, t: 4, cost: 0, up: 26000, tool: 'gun' },
    { id: 'brake', de: 'Bremsen', en: 'Brakes', icon: 'brake', inc: 8000, t: 4.4, cost: 2.2e6, up: 200000, tool: 'gun' },
    { id: 'rims', de: 'Sportfelgen', en: 'Sport rims', icon: 'rim', inc: 34000, t: 4.8, cost: 1.8e7, up: 1.8e6, tool: 'gun' },
    { id: 'align', de: 'Achsvermessung', en: 'Alignment', icon: 'laser', inc: 150000, t: 5.2, cost: 1.4e8, up: 1.7e7, tool: 'tablet' }] },
  { id: 'detail', de: 'Detailing Center', en: 'Detailing Center', cost: 1.1e9, hire: [0, 1.4e9, 1.6e10, 1.6e11], st: [
    { id: 'wash', de: 'Autowäsche', en: 'Car wash', icon: 'wash', inc: 800000, t: 4.6, cost: 0, up: 4e7, tool: 'sponge' },
    { id: 'interior', de: 'Innenraum', en: 'Interior', icon: 'vacuum', inc: 3.4e6, t: 4.8, cost: 5e9, up: 3.4e8, tool: 'hose' },
    { id: 'polish', de: 'Politur', en: 'Polish', icon: 'sparkle', inc: 1.5e7, t: 5.2, cost: 4.5e10, up: 3.2e9, tool: 'polisher' },
    { id: 'paint', de: 'Lackieren', en: 'Paint shop', icon: 'paint', inc: 6.5e7, t: 5.6, cost: 4.5e11, up: 3e10, tool: 'spray' }] }
];
export const TIERS = [1, 10, 25, 50, 75, 100, 150, 200, 250, 300, 400, 500]; // Meilensteine: Einnahmen ×2, Optik bei 10 und 25
export const GROW = 1.16;
