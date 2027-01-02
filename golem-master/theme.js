/* Golem Master – eigene Materialien je Bereich (prozedurale SVG-Texturen). Setzt CSS-Variablen, die style.css je Tab nutzt. */
(function () {
  'use strict';
  let seed = 7; const R = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const uri = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
  const f = n => n.toFixed(1);

  // Felsgestein: unregelmäßige Steine mit Fugen
  function rock(w, h, base, dark, light) {
    let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="${dark}"/>`;
    for (let y = 0; y < h; y += 26) for (let x = -20; x < w; x += 30 + R() * 14) {
      const pw = 24 + R() * 16, ph = 20 + R() * 6, j = () => (R() - .5) * 6;
      const pts = [[x + j(), y + j()], [x + pw + j(), y + j()], [x + pw + j(), y + ph + j()], [x + j(), y + ph + j()]].map(p => p.map(f).join(',')).join(' ');
      const k = .85 + R() * .3; s += `<polygon points="${pts}" fill="${base}" opacity="${f(k * .9)}"/>`;
      s += `<polyline points="${f(x + 2)},${f(y + ph - 2)} ${f(x + 2)},${f(y + 2)} ${f(x + pw - 3)},${f(y + 2)}" fill="none" stroke="${light}" stroke-width="1.2" opacity=".25"/>`;
    }
    for (let i = 0; i < 40; i++) s += `<circle cx="${f(R() * w)}" cy="${f(R() * h)}" r="${f(.6 + R() * 1.4)}" fill="${R() < .5 ? light : '#000'}" opacity="${f(.1 + R() * .15)}"/>`;
    return uri(s + '</svg>');
  }
  // Gehämmertes Eisen
  function iron(w, h) {
    let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#2a2a2e"/>`;
    for (let i = 0; i < 70; i++) { const x = R() * w, y = R() * h, r = 4 + R() * 9; s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(r)}" ry="${f(r * .8)}" fill="${R() < .5 ? '#3a3a40' : '#222226'}" opacity=".7"/><path d="M${f(x - r * .6)} ${f(y - r * .3)}q${f(r * .6)} ${f(-r * .5)} ${f(r * 1.2)} 0" stroke="#5a5a64" stroke-width="1" fill="none" opacity=".45"/>`; }
    for (let i = 0; i < 18; i++) { const y = R() * h; s += `<line x1="0" y1="${f(y)}" x2="${w}" y2="${f(y + (R() - .5) * 6)}" stroke="#4a4a52" stroke-width=".6" opacity=".35"/>`; }
    return uri(s + '</svg>');
  }
  // Ziegelwand
  function bricks(w, h) {
    let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#1a0e0a"/>`;
    const bh = 22, bw = 48;
    for (let r = 0; r * bh < h; r++) for (let x = (r % 2 ? -bw / 2 : 0); x < w; x += bw) { const c = ['#4a2418', '#552a1c', '#3e1e14', '#5a3020'][Math.floor(R() * 4)]; s += `<rect x="${f(x + 2)}" y="${f(r * bh + 2)}" width="${bw - 4}" height="${bh - 4}" rx="2" fill="${c}"/><rect x="${f(x + 3)}" y="${f(r * bh + 3)}" width="${bw - 8}" height="2" fill="#8a4a2a" opacity=".35"/>`; }
    return uri(s + '</svg>');
  }
  // Schiefer mit Runen
  function runes(w, h) {
    let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#1e2430"/>`;
    for (let i = 0; i < 24; i++) { const y = R() * h; s += `<path d="M0 ${f(y)}Q${f(w / 2)} ${f(y + (R() - .5) * 20)} ${w} ${f(y + (R() - .5) * 10)}" stroke="#2c3444" stroke-width="${f(2 + R() * 4)}" fill="none" opacity=".6"/>`; }
    const G = ['M0 -8V8M0 -8L6 -2', 'M-5 -8V8M-5 0L5 -8M-5 0L5 8', 'M-6 8L0 -8L6 8M-3 2H3', 'M0 -8V8M-6 -3L6 3', 'M-6 -8L6 8M6 -8L-6 8', 'M-5 -8H5L-5 8H5'];
    for (let i = 0; i < 9; i++) { const x = 20 + R() * (w - 40), y = 20 + R() * (h - 40), g = G[Math.floor(R() * G.length)], sc = .9 + R() * .6;
      s += `<g transform="translate(${f(x)} ${f(y)}) scale(${f(sc)}) rotate(${f((R() - .5) * 20)})"><path d="${g}" stroke="#000" stroke-width="3.2" fill="none" opacity=".35" stroke-linecap="round"/><path d="${g}" stroke="#6ad8ff" stroke-width="1.3" fill="none" opacity=".22" stroke-linecap="round"/></g>`; }
    return uri(s + '</svg>');
  }
  // Quadersteine (Dungeon)
  function ashlar(w, h) {
    let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#120c0c"/>`;
    const bh = 34;
    for (let r = 0; r * bh < h; r++) { let x = r % 2 ? -30 : 0; while (x < w) { const bw = 50 + R() * 40, c = ['#2a2222', '#302626', '#262020', '#2e2424'][Math.floor(R() * 4)];
      s += `<rect x="${f(x + 2)}" y="${f(r * bh + 2)}" width="${f(bw - 4)}" height="${bh - 4}" rx="3" fill="${c}"/><path d="M${f(x + 4)} ${f(r * bh + bh - 5)}V${f(r * bh + 4)}H${f(x + bw - 6)}" stroke="#4a3a3a" stroke-width="1.2" fill="none" opacity=".5"/>`;
      if (R() < .25) s += `<path d="M${f(x + 10 + R() * 20)} ${f(r * bh + 4)}l${f(R() * 8)} ${f(8 + R() * 8)}l${f(-R() * 6)} ${f(6 + R() * 6)}" stroke="#000" stroke-width="1.2" fill="none" opacity=".5"/>`;
      x += bw; } }
    return uri(s + '</svg>');
  }
  // Holzbretter (Shop)
  function planks(w, h) {
    let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#2a1a0e"/>`;
    const pw = 34;
    for (let x = 0; x < w; x += pw) { const c = ['#4a2e18', '#52341c', '#462a16', '#5a3a20'][Math.floor(R() * 4)]; s += `<rect x="${x + 1}" y="0" width="${pw - 2}" height="${h}" fill="${c}"/>`;
      for (let i = 0; i < 5; i++) { const gx = x + 4 + R() * (pw - 8); s += `<path d="M${f(gx)} 0C${f(gx + (R() - .5) * 8)} ${f(h * .3)} ${f(gx + (R() - .5) * 8)} ${f(h * .7)} ${f(gx)} ${h}" stroke="#2a1608" stroke-width="${f(.6 + R())}" fill="none" opacity=".45"/>`; }
      if (R() < .5) { const ky = R() * h; s += `<ellipse cx="${f(x + pw / 2)}" cy="${f(ky)}" rx="3" ry="5" fill="#2a1608" opacity=".55"/>`; }
      for (const ny of [8, h - 8]) s += `<circle cx="${f(x + pw / 2)}" cy="${ny}" r="1.6" fill="#9a8a70"/>`; }
    return uri(s + '</svg>');
  }
  const css = `:root{--tx-rock:${rock(180, 156, '#4a3a2c', '#1e1712', '#a08870')};--tx-rockbg:${rock(240, 208, '#2e241c', '#120d0a', '#806a54')};
  --tx-iron:${iron(160, 160)};--tx-brick:${bricks(192, 176)};--tx-rune:${runes(220, 220)};--tx-ashlar:${ashlar(220, 204)};--tx-plank:${planks(204, 240)}}`;
  const st = document.createElement('style'); st.id = 'gmTheme'; st.textContent = css; document.head.appendChild(st);
})();
