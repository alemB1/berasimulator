// Mini-igre. Svaka vraća objekat: time (s), draw(), update(dt), down/up/move/swipe/key.
// Kad je gotova postavi g.res = true ili false. Ako istekne vrijeme: g.kraj (true samo za preživljavanje).
const IGRE = {};
const VRH = 40; // iznad je sat

function pod(nebo, tlo, y = 250) { R(0, 0, W, H, nebo); R(0, y, W, H - y, tlo); }
function tacke(n, max, y = 48) { for (let i = 0; i < max; i++) { box(W / 2 - max * 5 + i * 10, y, 8, 8, '#fff', i < n ? '#5fae4b' : '#000', 1); } }
function srca(n, y = 48) { for (let i = 0; i < n; i++) S('srce', 6 + i * 11, y); }

IGRE.sisanje = () => {
  const g = { time: 14, n: 0, zivot: 2, p: 0, d: 1, zona: rnd(0.2, 0.6), sir: 0.24, kosa: 3, flash: 0 };
  g.update = dt => {
    g.p += g.d * dt * (0.95 + g.n * 0.3);
    if (g.p > 1) { g.p = 1; g.d = -1; } if (g.p < 0) { g.p = 0; g.d = 1; }
    g.flash = Math.max(0, g.flash - dt);
  };
  g.down = () => {
    if (g.p >= g.zona - 0.015 && g.p <= g.zona + g.sir + 0.015) { g.n++; g.flash = 0.2; Zvuk.ok(); if (g.n >= 3) return void (g.res = true); g.sir -= 0.035; }
    else { g.zivot--; Zvuk.bad(); if (!g.zivot) return void (g.res = false); }
    g.zona = rnd(0.05, 0.93 - g.sir);
  };
  g.draw = () => {
    pod('#7fb8a8', '#5a4632', 236);
    for (let i = 0; i < 6; i++) R(i * 32, 236, 16, 84, '#6b543c');
    box(34, 72, 112, 130, '#8a5a34', '#cfeaf5', 5);
    const x = 58, y = 94;
    S('berun', x, y, 4);
    // višak kose koji nestaje sa svakim rezom
    if (g.n < 1) { R(x + 4, y - 14, 24, 18, '#4a2c1a'); R(x - 2, y - 6, 12, 14, '#4a2c1a'); }
    if (g.n < 2) { R(x + 34, y - 16, 22, 20, '#4a2c1a'); R(x + 54, y - 4, 12, 14, '#4a2c1a'); }
    if (g.n < 3) R(x + 22, y - 10, 18, 14, '#4a2c1a');
    R(x + 4, y + 52, 56, 52, '#fff'); R(x + 10, y + 52, 44, 4, '#c9ccd6');
    const sx = x + 66 - (g.flash > 0 ? 12 : 0), sy = y - 8; // makaze
    R(sx, sy, 16, 3, '#c9ccd6'); R(sx, sy + (g.flash > 0 ? 3 : 8), 16, 3, '#9aa0ad'); R(sx + 16, sy - 2, 8, 6, '#d43a3a'); R(sx + 16, sy + 7, 8, 6, '#d43a3a');
    tacke(g.n, 3); srca(g.zivot);
    box(14, 256, 152, 20, '#fff', '#401818');
    R(16 + g.zona * 148, 258, g.sir * 148, 16, '#5fae4b');
    const px = 16 + g.p * 148; R(px - 1, 252, 3, 28, '#ffd84a'); R(px - 3, 248, 7, 4, '#ffd84a');
  };
  return g;
};

IGRE.krava = () => {
  const g = { time: 11, n: 0, cilj: 22, str: 0, ljuta: 0, mlaz: 0 };
  g.update = dt => { g.ljuta = Math.max(0, g.ljuta - dt); g.mlaz = Math.max(0, g.mlaz - dt); };
  g.down = x => {
    if (g.ljuta > 0) return;
    const s = x < W / 2 ? 0 : 1;
    if (s === g.str) { g.n++; g.str = 1 - s; g.mlaz = 0.1; g.ml = s; Zvuk.tone(500 + g.n * 18, 0.05); if (g.n >= g.cilj) g.res = true; }
    else { g.ljuta = 0.45; g.n = Math.max(0, g.n - 2); Zvuk.bad(); }
  };
  g.draw = () => {
    pod('#6b4327', '#c9a24a', 230);
    for (let i = 0; i < 6; i++) R(i * 32 + 14, VRH, 2, 190, '#54331c');
    const j = g.ljuta > 0 ? Math.sin(g.ljuta * 60) * 3 : 0;
    S('krava', 10 + j, 76, 5);
    if (g.ljuta > 0) T('MUU!', 40, 62, '#ffd84a', { sc: 2, sh: '#000' });
    R(98, 210, 44, 34, '#9aa0ad'); R(102, 244, 36, 3, '#6b7080'); R(101, 213, 38, 28, '#4d5260');
    const h = 28 * g.n / g.cilj; R(101, 241 - h, 38, h, '#fff');
    if (g.mlaz > 0) R(g.ml ? 126 : 112, 160, 3, 60, '#fff');
    [0, 1].forEach(i => { const on = g.str === i; box(8 + i * 86, 262, 78, 46, on ? '#ffd84a' : '#6b7080', on ? '#4a3a10' : '#111'); T(i ? 'DESNO' : 'LIJEVO', 47 + i * 86, 282, on ? '#ffd84a' : '#6b7080', { a: 'c' }); });
  };
  g.key = k => { if (k === 'ArrowLeft') g.down(0); if (k === 'ArrowRight') g.down(W); };
  return g;
};

const SMJER = { l: [-1, 0], d: [1, 0], g: [0, -1], o: [0, 1] };
function strelica(cx, cy, s, c, k = 5) {
  const [dx, dy] = SMJER[s];
  for (let i = 0; i < 5; i++) { const w = (i * 2 + 1) * k, a = (4 - i) * k - 1 * k; dx ? R(cx + dx * a - k / 2, cy - w / 2, k + 1, w, c) : R(cx - w / 2, cy + dy * a - k / 2, w, k + 1, c); }
  dx ? R(cx - dx * 3 * k - 1.5 * k, cy - 1.5 * k, 4 * k, 3 * k, c) : R(cx - 1.5 * k, cy - dy * 3 * k - 1.5 * k, 3 * k, 4 * k, c);
}
IGRE.stala = () => {
  const g = { time: 12, n: 0, cilj: 9, zivot: 3, s: pick('ldgo'), let: null };
  g.update = dt => { if (g.let) { g.let.t += dt; if (g.let.t > 0.3) g.let = null; } };
  g.swipe = s => {
    if (s === g.s) { g.n++; g.let = { s, t: 0 }; Zvuk.ok(); if (g.n >= g.cilj) return void (g.res = true); g.s = pick([...'ldgo'].filter(c => c !== s)); }
    else { g.zivot--; Zvuk.bad(); if (!g.zivot) g.res = false; }
  };
  g.key = k => { const s = { ArrowLeft: 'l', ArrowRight: 'd', ArrowUp: 'g', ArrowDown: 'o' }[k]; if (s) g.swipe(s); };
  const bala = (x, y) => { R(x, y, 44, 28, '#d9b24a'); R(x, y + 22, 44, 6, '#b08a30'); R(x + 10, y, 3, 28, '#8f3a2a'); R(x + 31, y, 3, 28, '#8f3a2a'); for (let i = 0; i < 6; i++) R(x + 2 + i * 7, y + 4 + (i % 3) * 6, 5, 1, '#f2d67a'); };
  g.draw = () => {
    pod('#8f3a2a', '#7a5a34', 230);
    for (let i = 0; i < 9; i++) R(i * 20, VRH, 1, 190, '#6f2a1e');
    box(30, 78, 120, 104, '#fff', '#3a1a12', 3);
    strelica(90, 130, g.s, '#ffd84a', 7);
    tacke(g.n, g.cilj); srca(g.zivot, 60);
    stoji('berun', 42, 284, 3); bala(90, 256);
    for (let i = 0; i < Math.min(5, g.cilj - g.n - 1); i++) bala(126 - (i % 2) * 6, 228 + (i % 3) * 28);
    if (g.let) { const [dx, dy] = SMJER[g.let.s], k = g.let.t * 500; bala(68 + dx * k, 240 + dy * k); }
  };
  return g;
};

const REKLAME = ['OSVOJILI STE TRAKTOR!', 'VAŠ PC IMA 87 VIRUSA', 'KRAVE U VAŠOJ BLIZINI', 'BESPLATAN AJVAR!!!', 'AŽURIRAJ WINDOWS 98', 'PRINTER NE POSTOJI', 'KLIKNI OVDJE BRATE', '1000000. POSJETILAC', 'INSTALIRAJ TOOLBAR', 'OVAN VAM JE POSLAO MAIL'];
IGRE.komp = () => {
  const g = { time: 14, n: 0, cilj: 10, w: [], t: 0 }, red = [...shuffle(REKLAME), ...shuffle(REKLAME)];
  const novi = () => { const w = irnd(84, 108), h = 46; g.w.push({ x: irnd(14, W - 14 - w), y: irnd(66, 190), w, h, t: red.pop(), c: pick(['#27356b', '#8f1f2b', '#3c7a34', '#5f3591']) }); };
  for (let i = 0; i < 4; i++) novi();
  g.stvoreno = 4;
  g.update = dt => { g.t += dt; if (g.stvoreno < g.cilj && (g.t > 0.7 || !g.w.length)) { g.t = 0; g.stvoreno++; novi(); } };
  g.down = (x, y) => {
    for (let i = g.w.length - 1; i >= 0; i--) {
      const p = g.w[i];
      if (x < p.x - 2 || x > p.x + p.w + 5 || y < p.y - 5 || y > p.y + p.h) continue;
      if (x > p.x + p.w - 20 && y < p.y + 18) { g.w.splice(i, 1); g.n++; Zvuk.ok(); if (g.n >= g.cilj) g.res = true; }
      else { Zvuk.bad(); g.w.push(...g.w.splice(i, 1)); if (g.cilj < 14) { g.cilj++; g.stvoreno++; novi(); } }
      return;
    }
  };
  g.draw = () => {
    R(0, 0, W, H, '#4a3a2a'); box(4, 56, 172, 204, '#c9c3a8', '#2f8f8f', 6);
    R(10, 240, 160, 14, '#c9ccd6'); box(12, 242, 34, 10, '#fff', '#9aa0ad', 1); T('START', 14, 244, '#000');
    [70, 96, 122].forEach(y => R(18, y, 12, 12, '#ffd84a'));
    R(60, 260, 60, 10, '#a8a288'); R(30, 270, 120, 6, '#c9c3a8');
    for (const p of g.w) {
      R(p.x + 3, p.y + 3, p.w, p.h, '#0f4a4a'); box(p.x, p.y, p.w, p.h, '#fff', '#c9ccd6', 1); R(p.x + 1, p.y + 1, p.w - 2, 14, p.c);
      box(p.x + p.w - 15, p.y + 2, 13, 12, '#fff', '#d43a3a', 1); T('X', p.x + p.w - 11, p.y + 5, '#fff');
      TW(p.t, p.x + p.w / 2, p.y + 21, Math.floor((p.w - 6) / 6), '#000', { a: 'c' });
    }
    T(`ZATVORENO ${g.n}/${g.cilj}`, W / 2, 46, '#fff', { a: 'c' });
    stoji('komsija', 30, 330, 2); stoji('berun', 146, 330, 2);
  };
  return g;
};

IGRE.poljubac = () => {
  const g = { time: 12, n: 0, zivot: 2, p: 0, drzi: false, zona: 0.62, sir: 0.2, cmok: 0 };
  const promasaj = () => { g.zivot--; g.p = 0; g.drzi = false; Zvuk.bad(); if (!g.zivot) g.res = false; };
  g.update = dt => {
    g.cmok = Math.max(0, g.cmok - dt);
    if (g.drzi) { g.p += dt * (0.62 + g.n * 0.25); if (g.p > 1) promasaj(); }
  };
  g.down = () => { g.drzi = true; g.p = 0; };
  g.up = () => {
    if (!g.drzi) return; g.drzi = false;
    if (g.p < 0.12) { g.p = 0; return; } // slučajan dodir
    if (g.p >= g.zona - 0.015 && g.p <= g.zona + g.sir + 0.015) { g.n++; g.cmok = 0.5; Zvuk.ok(); g.p = 0; if (g.n >= 2) return void (g.res = true); g.sir = 0.15; g.zona = rnd(0.4, 0.78); }
    else promasaj();
  };
  g.draw = () => {
    pod('#f3b8c4', '#a86a5a', 226);
    for (let i = 0; i < 12; i++) R((i % 4) * 48 + 14, 70 + Math.floor(i / 4) * 50, 4, 4, '#f7ced6');
    box(66, 56, 48, 50, '#fff', '#9fd4f2', 3); R(89, 56, 2, 50, '#fff');
    const m = g.cmok > 0 || g.res ? 28 : g.p * 23, prsti = Math.round(m / 28 * 10); // ona se propne na prste
    S('hod0', 8 + m, 122, 4); S('zenaProfil', 108 - m, 138 - prsti, 4);
    if (prsti > 2) { R(124 - m, 226 - prsti, 6, prsti, '#2b1a12'); R(140 - m, 226 - prsti, 6, prsti, '#2b1a12'); }
    if (g.cmok > 0) for (let i = 0; i < 5; i++) S('srce', 54 + i * 16, 112 - (0.5 - g.cmok) * 80 - (i % 2) * 14);
    tacke(g.n, 2); srca(g.zivot);
    box(14, 258, 152, 20, '#fff', '#401828');
    R(16, 260, g.p * 148, 16, '#d9738f');
    const zx = 16 + g.zona * 148, zw = g.sir * 148; ctx.globalAlpha = 0.55; R(zx, 260, zw, 16, '#d43a3a'); ctx.globalAlpha = 1;
    R(zx, 256, 1, 24, '#fff'); R(zx + zw, 256, 1, 24, '#fff'); S('srce', zx + zw / 2 - 4, 246);
    T(g.drzi ? 'PUSTI U SRCU!' : 'DRŽI...', W / 2, 294, '#fff', { a: 'c' });
  };
  return g;
};

IGRE.mama = () => {
  const g = { time: 15, n: 0, cilj: 7, zivot: 3, x: 90, tx: 90, tegle: [], t: 0.4, mrlje: [] };
  g.update = dt => {
    if (tipke.ArrowLeft) g.tx -= 190 * dt; if (tipke.ArrowRight) g.tx += 190 * dt;
    g.tx = clamp(g.tx, 18, W - 18);
    g.x += clamp(g.tx - g.x, -260 * dt, 260 * dt);
    g.t -= dt; if (g.t <= 0) { g.t = 0.92; g.zadnja = clamp((g.zadnja || 90) + rnd(-85, 85), 20, W - 20); g.tegle.push({ x: g.zadnja, y: 84, v: 30 }); }
    for (const j of g.tegle) {
      j.v += 185 * dt; j.y += j.v * dt;
      if (j.y > 212 && j.y < 236 && Math.abs(j.x - g.x) < 23) { j.x = -999; j.y = 999; g.n++; Zvuk.ok(); if (g.n >= g.cilj) g.res = true; }
      else if (j.y > 280 && j.x > 0) { g.mrlje.push(j.x); j.x = -999; j.y = 999; g.zivot--; Zvuk.bad(); if (!g.zivot && g.res === undefined) g.res = false; }
    }
    g.tegle = g.tegle.filter(j => j.y < 900);
  };
  g.down = g.move = x => { g.tx = x; };
  g.draw = () => {
    pod('#e8d9a8', '#9a6a44', 270);
    for (let y = VRH; y < 270; y += 20) for (let x = (y / 20 % 2) * 10; x < W; x += 20) R(x, y, 1, 1, '#c9b67a');
    const k = Math.sin(performance.now() / 90) * 1.5;
    R(6, 92 + k, 168, 6, '#8a5a34'); R(6, 98 + k, 168, 2, '#5f3b20');
    for (let i = 0; i < 11; i++) S('tegla', 12 + i * 15, 81 + k);
    g.mrlje.forEach(x => { R(x - 12, 284, 24, 5, '#d43a3a'); R(x - 7, 281, 12, 10, '#e8752f'); });
    g.tegle.forEach(j => S('tegla', j.x - 10, j.y - 11, 2));
    S('berun', g.x - 24, 226, 3); R(g.x - 24, 226, 5, 60, '#27356b'); R(g.x + 19, 226, 5, 60, '#27356b'); box(g.x - 25, 212, 50, 15, '#5f3b20', '#8a5a34', 2);
    tacke(g.n, g.cilj); srca(g.zivot, 60);
  };
  return g;
};

IGRE.nlo = () => {
  const g = { time: 12, h: 0.55, t: 0, trz: 0 };
  g.update = dt => { g.t += dt; g.trz = Math.max(0, g.trz - dt); g.h += dt * 0.2; if (g.h >= 1) g.res = false; };
  g.down = () => { g.h -= 0.05; g.trz = 0.06; Zvuk.tone(220 + (1 - g.h) * 300, 0.04); if (g.h <= 0) g.res = true; };
  g.draw = () => {
    pod('#141432', '#24482a', 262);
    for (let i = 0; i < 30; i++) R((i * 53) % W, 44 + (i * 37) % 200, 1, 1, i % 3 ? '#fff' : '#8d8dcf');
    const ux = 45 + Math.sin(g.t * 2) * 3;
    ctx.globalAlpha = 0.25 + Math.sin(g.t * 20) * 0.05;
    for (let i = 0; i < 19; i++) R(ux + 25 - i * 2, 88 + i * 10, 40 + i * 4, 10, '#8dffb0');
    ctx.globalAlpha = 1;
    S('nlo', ux, 56, 3);
    const ky = 212 - g.h * 120 + (g.trz > 0 ? 3 : 0);
    S('krava', 58 + Math.sin(g.t * 9) * 2, ky, 2);
    R(80, ky + 40, 1, Math.max(0, 258 - ky - 40), '#d9b24a');
    stoji('berun', 80, 296, 2);
    box(160, 90, 12, 170, '#fff', '#111'); R(162, 92 + (1 - g.h) * 164, 8, 4, '#ffd84a'); R(162, 92, 8, 3, '#d43a3a'); R(162, 255, 8, 3, '#5fae4b');
    if (Math.floor(g.t * 6) % 2) T('TAPKAJ!', W / 2, 304, '#ffd84a', { a: 'c' });
  };
  return g;
};

IGRE.pijetao = () => {
  const B = { x: 20, y: 156, w: 140, h: 130 };
  const g = { time: 9, kraj: true, prezivi: true, zivot: 3, x: 90, y: 230, tx: 90, ty: 230, m: [], t: 0.5, st: 0, bol: 0 };
  let od = null;
  g.update = dt => {
    g.st += dt; g.bol = Math.max(0, g.bol - dt);
    const v = 130 * dt;
    if (tipke.ArrowLeft) g.tx -= v; if (tipke.ArrowRight) g.tx += v; if (tipke.ArrowUp) g.ty -= v; if (tipke.ArrowDown) g.ty += v;
    g.tx = clamp(g.tx, B.x + 8, B.x + B.w - 8); g.ty = clamp(g.ty, B.y + 8, B.y + B.h - 8);
    g.x = g.tx; g.y = g.ty;
    g.t -= dt;
    if (g.t <= 0 && g.st < 8.3) {
      const faza = Math.floor(g.st / 3) % 3;
      if (faza === 0) { g.t = 0.26; g.m.push({ x: Math.random() < 0.4 ? g.x : rnd(B.x + 6, B.x + B.w - 6), y: B.y + 4, vx: 0, vy: 85, w: 4, h: 10, c: '#fff' }); }
      else if (faza === 1) { g.t = 0.42; const l = Math.random() < 0.5; g.m.push({ x: l ? B.x + 4 : B.x + B.w - 4, y: clamp(g.y + rnd(-9, 9), B.y + 6, B.y + B.h - 6), vx: l ? 95 : -95, vy: 0, w: 10, h: 4, c: '#ffd84a' }); }
      else { g.t = 0.9; const rupa = irnd(0, 4); for (let i = 0; i < 6; i++) if (i !== rupa && i !== rupa + 1) g.m.push({ x: B.x + 12 + i * 23.2, y: B.y + 6, vx: 0, vy: 78, w: 12, h: 10, c: '#e9e6d2' }); }
    }
    for (const p of g.m) {
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (!g.bol && Math.abs(p.x - g.x) < p.w / 2 + 3 && Math.abs(p.y - g.y) < p.h / 2 + 3) { g.zivot--; g.bol = 0.9; Zvuk.bad(); if (!g.zivot) g.res = false; }
    }
    g.m = g.m.filter(p => p.x > B.x && p.x < B.x + B.w && p.y > B.y && p.y < B.y + B.h);
  };
  // relativno povlačenje: prst ne prekriva srce
  g.down = (x, y) => { od = [x, y, g.tx, g.ty]; };
  g.move = (x, y) => { if (od) { g.tx = od[2] + (x - od[0]) * 1.2; g.ty = od[3] + (y - od[1]) * 1.2; } };
  g.up = () => { od = null; };
  g.draw = () => {
    R(0, 0, W, H, '#000');
    S('pijetao', 42, 52 + Math.sin(g.st * 4) * 3, 4);
    srca(g.zivot);
    box(B.x - 3, B.y - 3, B.w + 6, B.h + 6, '#fff', '#000', 3);
    g.m.forEach(p => R(p.x - p.w / 2, p.y - p.h / 2, p.w, p.h, p.c));
    if (!g.bol || Math.floor(g.bol * 12) % 2) S('srce', g.x - 4, g.y - 4);
    T('PREŽIVI!', W / 2, 302, '#ffd84a', { a: 'c' });
  };
  return g;
};

IGRE.traktor = () => {
  const g = { time: 14, put: 0, cilj: 9, zivot: 3, tr: 1, x: 90, o: [], t: 0.5, bol: 0 };
  const X = [45, 90, 135];
  g.update = dt => {
    g.bol = Math.max(0, g.bol - dt);
    const v = g.bol > 0.5 ? 0.35 : 1; g.put += dt * v;
    g.x += clamp(X[g.tr] - g.x, -330 * dt, 330 * dt);
    g.t -= dt * v;
    if (g.t <= 0 && g.put < g.cilj - 1.3) {
      g.t = 0.88; const slob = Math.random() < 0.65 ? pick([0, 1, 2].filter(i => i !== g.tr)) : irnd(0, 2), dva = Math.random() < 0.45;
      const trake = [0, 1, 2].filter(i => i !== slob); (dva ? trake : [g.tr !== slob ? g.tr : pick(trake)]).forEach(i => g.o.push({ i, y: 20, vr: pick(['kokos', 'rupa', 'bala']) }));
    }
    for (const p of g.o) {
      p.y += 165 * v * dt;
      if (!g.bol && Math.abs(X[p.i] - g.x) < 26 && p.y > 208 && p.y < 262) { p.y = 999; g.zivot--; g.bol = 0.9; Zvuk.bad(); if (!g.zivot) g.res = false; }
    }
    g.o = g.o.filter(p => p.y < 340);
    if (g.put >= g.cilj && g.res === undefined) g.res = true;
  };
  g.down = x => { g.tr = clamp(g.tr + (x < W / 2 ? -1 : 1), 0, 2); Zvuk.blip(); };
  g.key = k => { if (k === 'ArrowLeft') g.down(0); if (k === 'ArrowRight') g.down(W); };
  g.draw = () => {
    R(0, 0, W, H, '#4f9440'); R(20, 0, 140, H, '#a37a4c');
    const s = (g.put * 165) % 40;
    for (let y = -40; y < H; y += 40) { R(66, y + s, 3, 20, '#8a6238'); R(111, y + s, 3, 20, '#8a6238'); R(6, y + s, 6, 6, '#3c7a34'); R(168, y + s + 16, 6, 6, '#3c7a34'); }
    const ky = 215 - (g.cilj - g.put) * 165; if (ky > -20) for (let i = 0; i < 14; i++) for (let j = 0; j < 2; j++) R(20 + i * 10, ky + j * 10, 10, 10, (i + j) % 2 ? '#fff' : '#111');
    g.o.forEach(p => { const x = X[p.i]; if (p.vr === 'kokos') S('kokos', x - 15, p.y - 12, 3); else if (p.vr === 'rupa') { R(x - 16, p.y - 7, 32, 14, '#5f3b20'); R(x - 12, p.y - 4, 24, 9, '#3a2212'); } else { R(x - 16, p.y - 11, 32, 22, '#d9b24a'); R(x - 9, p.y - 11, 3, 22, '#8f3a2a'); R(x + 6, p.y - 11, 3, 22, '#8f3a2a'); } });
    if (!g.bol || Math.floor(g.bol * 12) % 2) S('traktor', g.x - 20, 215, 2);
    R(0, 40, W, 20, '#000'); srca(g.zivot, 46);
    box(48, 45, 124, 10, '#fff', '#111', 1); R(50, 47, 120 * clamp(g.put / g.cilj, 0, 1), 6, '#5fae4b'); 
    T('LIJEVO', 30, 304, '#fff', { a: 'c', sh: '#000' }); T('DESNO', 150, 304, '#fff', { a: 'c', sh: '#000' });
  };
  return g;
};

IGRE.portal = () => {
  const X = [36, 90, 144];
  const g = { time: 14, poz: [0, 1, 2], prava: irnd(0, 2), t: 0, faza: 'pokazi', z: 0, zam: null, izbor: -1 };
  const N = 7;
  g.update = dt => {
    g.t += dt;
    if (g.faza === 'pokazi' && g.t > 1) { g.faza = 'mijesaj'; g.t = 0; }
    if (g.faza === 'mijesaj') {
      if (!g.zam) { const [a, b] = shuffle([0, 1, 2]); g.zam = [a, b]; g.t = 0; Zvuk.blip(0.8); }
      const tr = 0.46 - g.z * 0.022;
      if (g.t >= tr) { const [a, b] = g.zam; [g.poz[a], g.poz[b]] = [g.poz[b], g.poz[a]]; g.zam = null; if (++g.z >= N) { g.faza = 'biraj'; g.t = 0; } }
    }
    if (g.faza === 'otkrij' && g.t > 0.6) g.res = g.izbor === g.prava;
  };
  const xOd = i => {
    if (!g.zam || !g.zam.includes(i)) return [X[g.poz[i]], 0];
    const j = g.zam[0] === i ? g.zam[1] : g.zam[0], k = clamp(g.t / (0.46 - g.z * 0.022), 0, 1), e = k * k * (3 - 2 * k);
    return [X[g.poz[i]] + (X[g.poz[j]] - X[g.poz[i]]) * e, Math.sin(k * Math.PI) * (g.zam[0] === i ? 16 : -16)];
  };
  g.down = x => { if (g.faza !== 'biraj') return; const m = x < 63 ? 0 : x < 117 ? 1 : 2; g.izbor = g.poz.indexOf(m); g.faza = 'otkrij'; g.t = 0; Zvuk.blip(); };
  g.key = k => { const i = { ArrowLeft: 0, ArrowUp: 1, ArrowDown: 1, ArrowRight: 2, 1: 0, 2: 1, 3: 2 }[k]; if (i !== undefined) g.down(X[i]); };
  g.draw = () => {
    pod('#e0a55a', '#5d6b45', 210);
    // Jajačka tvrđava na brdu
    for (let i = 0; i < 10; i++) R(20 + i * 5, 200 - i * 9, 140 - i * 10, 10, '#74824f');
    R(62, 84, 56, 36, '#8f8f99'); for (let i = 0; i < 6; i++) R(62 + i * 10, 78, 6, 6, '#8f8f99');
    R(54, 68, 16, 54, '#a5a5b0'); R(110, 68, 16, 54, '#a5a5b0'); R(60, 80, 4, 8, '#333'); R(116, 80, 4, 8, '#333'); R(84, 102, 12, 18, '#4a3222');
    stoji('vitez', 26, 212, 2); stoji('berun', 156, 212, 2);
    R(8, 256, 164, 8, '#8a5a34'); R(8, 264, 164, 4, '#5f3b20'); R(16, 268, 8, 52, '#5f3b20'); R(156, 268, 8, 52, '#5f3b20');
    [0, 1, 2].map(i => [i, ...xOd(i)]).sort((a, b) => a[2] - b[2]).forEach(([i, x, y]) => {
      const vidi = i === g.prava && (g.faza === 'pokazi' || g.faza === 'otkrij');
      S('pehar', x - 18, 220 + y, 3);
      if (vidi) { R(x - 15, 214 + y, 30, 9, '#8dffb0'); R(x - 9, 208 + y, 4, 4, '#8dffb0'); R(x + 3, 204 + y, 4, 4, '#8dffb0'); }
      if (g.faza === 'otkrij' && i === g.izbor) R(x - 18, 260, 36, 2, '#ffd84a');
    });
    T({ pokazi: 'OVO JE RAKIJA!', mijesaj: 'PRATI PEHAR...', biraj: 'KOJI JE?', otkrij: '...' }[g.faza], W / 2, 290, '#fff', { a: 'c', sh: '#000' });
  };
  return g;
};
const OBICNE = ['sisanje', 'krava', 'stala', 'komp', 'poljubac', 'mama'];
const APSURDNE = ['nlo', 'pijetao', 'traktor', 'portal'];
