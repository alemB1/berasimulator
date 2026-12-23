// Mini-igre za game night. Ista pravila kao u igre.js.
const NOCNE = ['vatra', 'guzva', 'vozi', 'racun', 'parking', 'policija', 'cevapi', 'rodjak', 'neceauto', 'nijemac', 'slikaj', 'baba', 'pekara'];
const NOCNE_APSURDNE = ['medvjed', 'dino', 'leti', 'mjesec', 'disko', 'golubovi', 'gravitacija', 'sfinga'];
const NOCNI_PRVI = 'dim';
function nocnoNebo(dno = 250, tlo = '#1d3322') { pod('#101030', tlo, dno); for (let i = 0; i < 34; i++) R((i * 53) % W, 44 + (i * 37) % 170, 1, 1, i % 3 ? '#fff' : '#8d8dcf'); }
const gubi = g => { g.zivot--; Zvuk.bad(); if (g.zivot <= 0 && g.res === undefined) g.res = false; };

IGRE.vatra = () => {
  const g = { time: 9, kraj: true, prezivi: true, v: 0.56, t: 0, van: 0, vj: 2.2, puh: 0 };
  const A = 0.4, B = 0.76, MAX = 2;
  g.update = dt => {
    g.t += dt; g.puh = Math.max(0, g.puh - dt);
    g.v = clamp(g.v - dt * (0.27 + g.t * 0.022), 0, 1);
    if (g.t > g.vj) { g.vj += rnd(1.7, 2.4); g.puh = 0.6; g.v = clamp(g.v + pick([-0.15, 0.15]), 0, 1); Zvuk.tone(300, 0.3, 'sine', 0.06, 0, -200); }
    if (g.v < A || g.v > B) { g.van += dt; if (g.van > MAX) g.res = false; }
  };
  g.down = () => { g.v = clamp(g.v + 0.12, 0, 1); Zvuk.tone(140, 0.06, 'triangle', 0.2); };
  g.draw = () => {
    nocnoNebo(236); const sv = g.v; ctx.globalAlpha = 0.12 + sv * 0.12; for (let i = 0; i < 5; i++) R(84 - 20 - i * 14, 236 - 30 - i * 18, 40 + i * 28, 60 + i * 24, '#e8752f'); ctx.globalAlpha = 1;
    plamen(84, 250, g.v, g.t);
    stoji('berun', 26, 290, 3); stoji('jaran', 134, 290, 3, {});
    for (let i = 0; i < 7; i++) { const k = (g.t * 0.7 + i / 7) % 1; R(84 + Math.sin(i * 5 + k * 6) * 24, 230 - k * 150, 2, 2, '#ffd84a'); }
    if (g.puh > 0) for (let i = 0; i < 6; i++) R((i * 40 + g.t * 260) % 180, 110 + i * 14, 26, 1, '#fff');
    box(164, 64, 12, 170, '#fff', '#401818'); R(166, 66 + (1 - B) * 166, 8, (B - A) * 166, '#5fae4b'); R(161, 65 + (1 - g.v) * 166, 18, 3, '#ffd84a');
    T('PAŽNJA', 6, 48, '#fff'); box(46, 46, 90, 11, '#fff', '#111', 1); R(48, 48, 86 * clamp(1 - g.van / MAX, 0, 1), 7, g.van > MAX * 0.6 ? '#d43a3a' : '#5fae4b');
    T(g.v < A ? 'GASI SE! DODAJ!' : g.v > B ? 'PREVIŠE! ČEKAJ!' : 'PREDIVNO...', W / 2, 304, g.v < A || g.v > B ? '#ff7a7a' : '#ffd84a', { a: 'c' });
  };
  return g;
};

IGRE.guzva = () => {
  const g = { time: 15, zivot: 3, raz: 34, v: 0, vf: 0, ide: true, ft: 0.9, put: 0, cilj: 400, gas: false, bol: 0, ubac: 0, boja: '#d43a3a', trub: 1 };
  g.update = dt => {
    g.bol = Math.max(0, g.bol - dt); g.ubac = Math.max(0, g.ubac - dt);
    g.ft -= dt; if (g.ft <= 0) { g.ide = !g.ide; g.ft = g.ide ? rnd(0.8, 1.5) : rnd(0.45, 0.85); }
    g.vf = g.ide ? Math.min(78, g.vf + 190 * dt) : Math.max(0, g.vf - 230 * dt);
    g.v = g.gas && !g.bol ? Math.min(100, g.v + 170 * dt) : Math.max(0, g.v - 260 * dt);
    g.raz += (g.vf - g.v) * dt; g.put += g.v * dt;
    if (g.raz <= 0) { g.raz = 24; g.v = 0; g.bol = 0.6; gubi(g); }
    if (g.raz > 88) { g.raz = 26; g.ubac = 0.9; g.boja = pick(['#d43a3a', '#6fa8e8', '#5fae4b', '#c9ccd6']); Zvuk.tone(420, 0.25, 'sawtooth', 0.08); }
    g.trub -= dt; if (g.trub < 0) { g.trub = rnd(1, 2.4); Zvuk.tone(pick([310, 370, 440]), 0.14, 'sawtooth', 0.05); }
    if (g.put >= g.cilj && g.res === undefined) g.res = true;
  };
  g.down = () => { g.gas = true; }; g.up = () => { g.gas = false; };
  g.draw = () => {
    R(0, 0, W, H, '#1d3322'); R(30, 0, 120, H, '#2c2c38'); const s = g.put % 40;
    for (let y = -40; y < H; y += 40) { R(88, y + s, 4, 20, '#c9ccd6'); R(8, y + s, 12, 12, '#2f5a38'); R(160, y + s + 14, 12, 16, '#5f3b20'); R(163, y + s + 18, 5, 5, '#ffd84a'); }
    for (let i = 0; i < 5; i++) autoGore(62, ((i * 70 + g.put * 0.75) % 350) - 10, ['#6fa8e8', '#c9ccd6', '#8d59c9', '#5fae4b', '#d43a3a'][i], true, '#3a3a46');
    const y = 226, fy = y - 54 - g.raz; autoGore(118, fy, g.boja, !g.ide, '#3a3a46'); autoGore(118, fy - 64, '#c9ccd6', !g.ide, '#6b7080');
    if (!g.bol || Math.floor(g.bol * 12) % 2) autoGore(118, y, '#ffd84a', !g.gas);
    R(0, 40, W, 20, '#000'); srca(g.zivot, 46); box(48, 45, 124, 10, '#fff', '#111', 1); R(50, 47, 120 * clamp(g.put / g.cilj, 0, 1), 6, '#5fae4b');
    if (g.ubac > 0) T('UBACIO SE!', 90, 74, '#ffd84a', { a: 'c', sc: 2, sh: '#000' }); else if (g.bol > 0) T('TRAS!', 90, 74, '#ff7a7a', { a: 'c', sc: 3, sh: '#000' });
    R(0, 292, W, 28, '#000'); T(g.gas ? 'GAAAS!' : 'KOČNICA', 90, 300, g.gas ? '#8dffb0' : '#ff7a7a', { a: 'c', sh: '#000' });
  };
  return g;
};

const UPUTE = [['LIJEVO!', 0], ['DESNO!', 1], ['NE LIJEVO!', 1], ['NE DESNO!', 0], ['LIJEVO... NE, DESNO!', 1], ['DESNO... NE, LIJEVO!', 0], ['DRUGO LIJEVO!', 1], ['DRUGO DESNO!', 0], ['SAMO NEMOJ DESNO!', 0], ['SAMO NEMOJ LIJEVO!', 1]];
IGRE.vozi = () => {
  const g = { time: 17, n: 0, cilj: 8, zivot: 3, rok: 2.6, x: 90, sk: 0, s: 0, t: 0 };
  const nova = () => { let q; do q = pick(g.n < 2 ? UPUTE.slice(0, 2 + g.n * 2) : UPUTE); while (q === g.q); g.q = q; g.rok = g.max = 2.6 - g.n * 0.12; Zvuk.blip(0.7); };
  nova();
  g.update = dt => { g.t += dt; g.sk = Math.max(0, g.sk - dt); g.rok -= dt; if (g.rok <= 0) { gubi(g); nova(); } };
  g.down = x => { if (g.sk > 0.12) return; const s = x < W / 2 ? 0 : 1; g.s = s; g.sk = 0.3; if (s === g.q[1]) { Zvuk.ok(); if (++g.n >= g.cilj) return void (g.res = true); } else { gubi(g); if (g.res === false) return; } nova(); };
  g.key = k => { if (k === 'ArrowLeft') g.down(0); if (k === 'ArrowRight') g.down(W); };
  g.draw = () => {
    R(0, 0, W, H, '#16281c'); R(0, 150, W, 56, '#2c2c38'); R(62, 150, 56, 170, '#2c2c38');
    [[8, 116, '#7a4a3a'], [128, 112, '#5a5a7a'], [8, 226, '#5a6a4a'], [132, 230, '#7a5a3a']].forEach(([x, y, c]) => { R(x, y, 40, 28, c); R(x + 6, y + 8, 8, 8, '#ffd84a'); R(x + 24, y + 8, 8, 8, '#ffd84a'); });
    for (let i = 0; i < 5; i++) { R(6 + i * 36, 176, 18, 3, '#c9ccd6'); R(88, 214 + ((i * 24 + g.t * 90) % 120), 4, 12, '#c9ccd6'); }
    autoGore(90 + (g.sk > 0 ? (g.s ? 1 : -1) * Math.sin(g.sk / 0.3 * Math.PI) * 34 : 0), 214 - (g.sk > 0 ? 22 : 0));
    const L = wrap(g.q[0], 13); box(6, 62, W - 12, 20 + L.length * 22, '#fff', '#000', 3); T('JARAN VIČE:', 14, 70, '#ffd84a'); L.forEach((l, i) => T(l, 90, 86 + i * 20, '#fff', { a: 'c', sc: 2 }));
    R(9, 60, 162 * clamp(g.rok / g.max, 0, 1), 2, '#ffd84a');
    tacke(g.n, g.cilj, 46); srca(g.zivot, 46);
    [0, 1].forEach(i => { box(6 + i * 88, 278, 80, 34, '#6fa8e8', '#111'); T(i ? 'DESNO' : 'LIJEVO', 46 + i * 88, 292, '#6fa8e8', { a: 'c' }); });
  };
  return g;
};

IGRE.racun = () => {
  const g = { time: 14, n: 0, cilj: 6, zivot: 3, t: 0, st: 0 };
  const nov = () => {
    g.t = 0; g.rok = 1.35 - g.n * 0.07; const m = shuffle([0, 1, 2, 3, 4, 5]).map(i => [14 + (i % 2) * 88 + rnd(0, 24), 84 + Math.floor(i / 2) * 58 + rnd(0, 10)]);
    g.p = m[0]; g.laz = m.slice(1, g.n < 2 ? 2 : 3); g.str = pick([0, 1]);
  };
  nov();
  g.update = dt => { g.st += dt; g.t += dt; if (g.t >= g.rok) { gubi(g); nov(); } };
  const u = (x, y, q) => x > q[0] - 5 && x < q[0] + 45 && y > q[1] - 5 && y < q[1] + 49;
  g.down = (x, y) => { if (u(x, y, g.p)) { Zvuk.ok(); if (++g.n >= g.cilj) g.res = true; else nov(); } else if (g.laz.some(q => u(x, y, q))) { gubi(g); if (g.res === undefined) nov(); } };
  g.draw = () => {
    R(0, 0, W, H, '#4a2c1a'); R(4, 66, W - 8, 206, '#8a5a34'); for (let i = 0; i < 5; i++) R(4, 86 + i * 42, W - 8, 2, '#7a4a26');
    salica(20, 74); salica(140, 250); salica(80, 160);
    g.laz.forEach(([x, y]) => { R(x + 2, y + 2, 40, 44, '#3a2212'); R(x, y, 40, 44, '#8f1f2b'); T('MENI', 20 + x, y + 10, '#ffd84a', { a: 'c' }); for (let i = 0; i < 3; i++) R(x + 8, y + 24 + i * 5, 24, 1, '#ffd84a'); });
    const [x, y] = g.p; R(x + 2, y + 2, 40, 44, '#3a2212'); R(x, y, 40, 44, '#fff'); T('RAČUN', x + 20, y + 5, '#111', { a: 'c' }); for (let i = 0; i < 3; i++) { R(x + 5, y + 17 + i * 5, 18, 1, '#6b7080'); R(x + 28, y + 17 + i * 5, 7, 1, '#6b7080'); } T('48 KM', x + 20, y + 34, '#d43a3a', { a: 'c' });
    const k = clamp(g.t / g.rok, 0, 1), hx = g.str ? W - k * (W - x - 36) : k * (x + 6); // jaranova ruka
    if (g.str) { R(hx + 14, y + 16, W, 14, '#5fae4b'); R(hx, y + 14, 16, 18, '#e3b184'); } else { R(-2, y + 16, hx - 12, 14, '#5fae4b'); R(hx - 14, y + 14, 16, 18, '#e3b184'); }
    tacke(g.n, g.cilj, 46); srca(g.zivot, 46);
    stoji('berun', 34, 340, 2.5); stoji('jaran', 146, 340, 2.5); T(['JA ĆU!', 'NE DAM!', 'SKLONI SE!'][g.n % 3], 90, 292, '#ffd84a', { a: 'c' });
  };
  return g;
};

IGRE.parking = () => {
  const g = { time: 14, n: 0, zivot: 2, x: -30, v: 0, koci: false, st: 0, kraj2: 0 };
  const nova = () => { g.x = -30; g.v = 100 + g.n * 26; g.koci = false; g.st = 0; g.mj = rnd(84, 146); }; nova();
  g.koc = 300;
  g.update = dt => {
    if (g.st > 0) { g.st -= dt; if (g.st <= 0) { if (g.dobro) { if (g.n >= 3) return void (g.res = true); } nova(); } return; }
    if (g.koci) g.v = Math.max(0, g.v - g.koc * dt); g.x += g.v * dt;
    if (g.v === 0 || g.x > W + 30) { g.dobro = g.v === 0 && Math.abs(g.x - g.mj) <= 11; g.st = 0.5; if (g.dobro) { g.n++; Zvuk.ok(); } else gubi(g); }
  };
  g.down = () => { if (!g.koci && g.st <= 0 && g.x > 0) { g.koci = true; Zvuk.tone(900, 0.18, 'sawtooth', 0.04, 0, 300); } };
  g.draw = () => {
    nocnoNebo(150, '#2c2c38'); for (let i = 0; i < 6; i++) { const h = 40 + (i * 23) % 34; R(i * 32, 150 - h, 28, h, '#2a2a4a'); for (let j = 0; j < 4; j++) R(i * 32 + 5 + (j % 2) * 11, 156 - h + Math.floor(j / 2) * 14, 6, 7, (i + j) % 3 ? '#ffd84a' : '#1a1a30'); }
    R(0, 150, W, 8, '#6b7080');
    const m = g.mj; [[-84, '#6fa8e8'], [-168, '#c9ccd6'], [84, '#5fae4b'], [168, '#d43a3a']].forEach(([d, c]) => { const x = m + d * 0.76; R(x - 21, 178, 42, 14, c); R(x - 13, 168, 26, 11, c); R(x - 10, 170, 9, 8, '#bfe3ff'); R(x + 2, 170, 9, 8, '#bfe3ff'); R(x - 16, 188, 9, 9, '#17171d'); R(x + 8, 188, 9, 9, '#17171d'); });
    R(m - 32, 200, 64, 3, '#ffd84a'); R(m - 32, 194, 3, 8, '#ffd84a'); R(m + 29, 194, 3, 8, '#ffd84a'); T('P', m, 180, '#6fa8e8', { a: 'c' });
    S('auto', g.x - 20, 212 - (g.st > 0 && g.dobro ? 24 : 0)); if (g.koci && g.st <= 0) for (let i = 0; i < 3; i++) R(g.x - 30 - i * 8, 224 - i * 3, 6, 5, '#c9ccd6');
    stoji('parkingas', 30, 304, 2); T(g.st > 0 ? (g.dobro ? 'STOP! TAKO!' : 'JOJ! JOJ! JOJ!') : 'DAJ! DAJ! DAJ!', 60, 270, '#ffd84a'); T('TAPNI ZA KOČNICU', 60, 288, '#fff');
    tacke(g.n, 3); srca(g.zivot);
  };
  return g;
};

IGRE.policija = () => {
  const g = { time: 9, kraj: true, prezivi: true, zivot: 2, a: 0.08 * pick([-1, 1]), v: 0, t: 0, pad: 0, tr: 0 };
  g.update = dt => {
    g.t += dt; if (g.pad > 0) { g.pad -= dt; if (g.pad <= 0) { g.a = 0.08 * pick([-1, 1]); g.v = 0; } return; }
    g.tr -= dt; if (g.tr <= 0) { g.tr = rnd(0.5, 1); g.v += rnd(-0.45, 0.45); }
    g.v += g.a * (3 + g.t * 0.22) * dt; g.a += g.v * dt;
    if (Math.abs(g.a) > 1) { g.pad = 0.8; g.a = Math.sign(g.a); gubi(g); }
  };
  g.down = x => { if (g.pad > 0) return; g.v += x < W / 2 ? -0.62 : 0.62; Zvuk.blip(x < W / 2 ? 0.8 : 1); };
  g.key = k => { if (k === 'ArrowLeft') g.down(0); if (k === 'ArrowRight') g.down(W); };
  g.draw = () => {
    nocnoNebo(176, '#2c2c38'); const p = Math.floor(g.t * 5) % 2;
    S('auto', 98, 144, 2, { pal: { Y: '#fff', y: '#3d6fb5', R: '#d43a3a' } }); R(126, 138, 12, 6, p ? '#d43a3a' : '#3a1010'); R(138, 138, 12, 6, p ? '#10103a' : '#3d6fff'); stoji('policajac', 24, 214, 2.5);
    for (let i = 0; i < 9; i++) { const w = 4 + i * 2, y = 176 + i * 16; R(90 - w / 2, y + (g.pad ? 0 : (g.t * 30) % 16), w, 9, '#fff'); }
    ctx.save(); ctx.translate(90, 272); ctx.rotate(g.a * 0.95); S('berun', -24, -78 + Math.abs(Math.sin(g.t * 7)) * -3, 3); ctx.restore();
    if (g.pad > 0) T('BUM!', 90, 100, '#ff7a7a', { a: 'c', sc: 3, sh: '#000' }); else if (Math.abs(g.a) > 0.45) T(g.a > 0 ? 'TAPNI LIJEVO!' : 'TAPNI DESNO!', 90, 104, '#ffd84a', { a: 'c' });
    srca(g.zivot); box(30, 288, 120, 12, '#fff', '#401818'); R(66, 290, 48, 8, '#5fae4b'); R(88 + clamp(g.a, -1, 1) * 56, 285, 4, 18, '#ffd84a');
    T('LIJEVO', 6, 306, '#6fa8e8'); T('DESNO', 174, 306, '#6fa8e8', { a: 'r' });
  };
  return g;
};

const JELA = [['ĆEVAPI', '#a8583f', 262], ['LUK', '#c9a2e0', 330], ['KAJMAK', '#fff1b8', 392], ['JOGURT', '#6fa8e8', 523]];
function jelo(i, x, y) { // ikona 30x20
  if (i === 0) { R(x, y + 6, 30, 13, '#e0b070'); for (let j = 0; j < 4; j++) R(x + 3 + j * 6, y + 2, 5, 11, '#7a3a24'); }
  else if (i === 1) { R(x + 7, y + 4, 16, 14, '#c9a2e0'); R(x + 11, y, 8, 5, '#5fae4b'); R(x + 11, y + 4, 1, 14, '#8d59c9'); R(x + 18, y + 4, 1, 14, '#8d59c9'); }
  else if (i === 2) { R(x + 3, y + 12, 24, 7, '#8a5a34'); R(x + 5, y + 5, 20, 8, '#fff1b8'); R(x + 10, y + 1, 10, 5, '#fff'); }
  else { R(x + 9, y, 12, 20, '#fff'); R(x + 9, y + 7, 12, 7, '#3d6fb5'); R(x + 8, y - 2, 14, 3, '#6fa8e8'); }
}
IGRE.cevapi = () => {
  const g = { time: 17, zivot: 2, niz: [], i: 0, t: -0.3, faza: 'slusaj', sv: -1, svt: 0 };
  while (g.niz.length < 5) { const q = irnd(0, 3); if (g.niz.length < 2 || g.niz[g.niz.length - 1] !== q || g.niz[g.niz.length - 2] !== q) g.niz.push(q); }
  const K = 0.6;
  g.update = dt => {
    g.t += dt; g.svt = Math.max(0, g.svt - dt);
    if (g.faza === 'slusaj') { const k = Math.floor(g.t / K); if (g.t >= 0 && k !== g.zad && k < 5) { g.zad = k; Zvuk.tone(JELA[g.niz[k]][2], 0.25); } if (g.t >= K * 5) { g.faza = 'ponovi'; g.i = 0; } }
  };
  g.biraj = q => {
    if (g.faza !== 'ponovi') return; g.sv = q; g.svt = 0.18;
    if (q === g.niz[g.i]) { Zvuk.tone(JELA[q][2], 0.15); if (++g.i >= 5) g.res = true; } else { gubi(g); g.faza = 'slusaj'; g.t = -0.6; g.zad = -1; }
  };
  g.down = (x, y) => { if (y > 196) g.biraj((x < 90 ? 0 : 1) + (y < 254 ? 0 : 2)); };
  g.key = k => { if ('1234'.includes(k)) g.biraj(+k - 1); };
  g.draw = () => {
    R(0, 0, W, H, '#5a2a1a'); for (let i = 0; i < 9; i++) R(i * 20, 40, 10, 12, '#d43a3a'), R(i * 20 + 10, 40, 10, 12, '#fff');
    stoji('cevapdzija', 34, 182, 4); R(0, 180, W, 10, '#c9ccd6');
    box(74, 74, 98, 62, '#fff', '#111', 3); const s = g.faza === 'slusaj', k = Math.floor(g.t / K);
    if (s && g.t >= 0 && k < 5 && g.t % K < K * 0.82) { jelo(g.niz[k], 108, 84); T(JELA[g.niz[k]][0], 123, 118, '#ffd84a', { a: 'c' }); } else if (!s) { T('PONOVI!', 123, 92, '#8dffb0', { a: 'c' }); T(`${g.i}/5`, 123, 110, '#fff', { a: 'c' }); }
    tacke(s ? Math.max(0, Math.min(5, k + 1)) : g.i, 5, 144 - 84); srca(g.zivot, 60);
    JELA.forEach(([n], i) => { const x = 6 + (i % 2) * 86, y = 198 + Math.floor(i / 2) * 58, on = g.sv === i && g.svt > 0; box(x, y, 82, 54, s ? '#6b7080' : '#fff', on ? '#5fae4b' : '#2a1610'); jelo(i, x + 26, y + 10); T(n, x + 41, y + 40, s ? '#9aa0ad' : '#fff', { a: 'c' }); });
  };
  return g;
};

IGRE.medvjed = () => {
  const g = { time: 14, n: 0, cilj: 20, zivot: 2, f: 0, ft: 1.3, t: 0, bol: 0 }; // f: 0 spava, 1 mrda se, 2 budan
  g.update = dt => { g.t += dt; g.bol = Math.max(0, g.bol - dt); g.ft -= dt; if (g.ft <= 0) { g.f = (g.f + 1) % 3; g.ft = [rnd(0.9, 1.7), 0.42, rnd(0.7, 1.1)][g.f]; if (g.f === 2) Zvuk.tone(110, 0.4, 'sawtooth', 0.12, 0, -50); if (g.f === 1) Zvuk.tone(700, 0.08); } };
  g.down = () => { if (g.bol) return; if (g.f === 2) { g.bol = 0.6; g.n = Math.max(0, g.n - 3); gubi(g); } else { g.n++; Zvuk.tone(180 + g.n * 6, 0.03, 'triangle', 0.1); if (g.n >= g.cilj) g.res = true; } };
  g.draw = () => {
    nocnoNebo(200); for (let i = 0; i < 7; i++) { R(i * 28 + 8, 120, 8, 84, '#2a1d14'); R(i * 28 - 4, 86 + (i * 13) % 20, 32, 52, '#17301f'); }
    R(0, 230, W, 46, '#5a4a34'); S('auto', 138, 216, 2);
    if (g.f === 2) S('medvjed', 62, 100, 4); else S('medvjedSpava', 62, 156 + (g.f === 1 ? Math.sin(g.t * 50) * 2 : 0), 3);
    if (g.f === 0) [0, 1, 2].forEach(i => { const k = (g.t * 0.6 + i / 3) % 1; T('Z', 128 + k * 16, 150 - k * 40, '#8d8dcf', { sc: 1 + Math.round(k) }); }); else if (g.f === 1) T('?', 134, 118, '#ffd84a', { sc: 3, sh: '#000' });
    S(g.n % 2 ? 'hod1' : 'hod0', -4 + g.n / g.cilj * 120, 206, 3);
    srca(g.zivot); box(48, 47, 124, 10, '#fff', '#111', 1); R(50, 49, 120 * g.n / g.cilj, 6, '#5fae4b');
    T(['TAPKAJ!', 'PAZI...', 'STOJ!!!'][g.f], 90, 296, ['#8dffb0', '#ffd84a', '#ff5a5a'][g.f], { a: 'c', sc: 2, sh: '#000' });
  };
  return g;
};

IGRE.dino = () => {
  const G = 244, g = { time: 10, kraj: true, prezivi: true, zivot: 3, y: 0, v: 0, zrak: false, bafer: 0, o: [], t: 0, st: 0.9, bol: 0, dx: 0 };
  const skok = () => { g.v = 272; g.zrak = true; g.bafer = 0; Zvuk.tone(300, 0.12, 'square', 0.05, 0, 400); };
  g.update = dt => {
    g.t += dt; g.bol = Math.max(0, g.bol - dt); g.bafer = Math.max(0, g.bafer - dt); g.dx += ((3 - g.zivot) * 15 - g.dx) * dt * 4;
    if (g.zrak) { g.v -= 820 * dt; g.y += g.v * dt; if (g.y <= 0) { g.y = 0; g.zrak = false; if (g.bafer > 0) skok(); } }
    const br = 140 + g.t * 7; g.st -= dt; if (g.st <= 0 && g.t < 8.8) { g.st = rnd(0.86, 1.3); g.o.push({ x: 196, vr: irnd(0, 2) }); }
    for (const p of g.o) { p.x -= br * dt; const [w, h] = [[16, 20], [22, 16], [14, 24]][p.vr]; if (!g.bol && Math.abs(p.x - 98) < w / 2 + 7 && g.y < h - 3) { g.bol = 0.8; gubi(g); } }
    g.o = g.o.filter(p => p.x > -20);
  };
  g.down = () => { if (!g.zrak) skok(); else g.bafer = 0.14; };
  g.draw = () => {
    nocnoNebo(G, '#3a3a46'); R(130, 60, 22, 22, '#e9e6d2'); for (let i = 0; i < 8; i++) { const x = ((i * 34 - g.t * 40) % 272 + 272) % 272 - 34, h = 50 + (i * 29) % 50; R(x, G - h, 30, h, '#22223e'); R(x + 6, G - h + 10, 6, 7, '#ffd84a'); R(x + 18, G - h + 26, 6, 7, '#ffd84a'); }
    for (let i = 0; i < 7; i++) R(((i * 34 - g.t * 150) % 238 + 238) % 238 - 30, G + 24, 18, 3, '#c9ccd6');
    S('dino', -40 + g.dx, G - 92 + Math.abs(Math.sin(g.t * 9)) * -4, 4);
    g.o.forEach(p => { const x = p.x; if (p.vr === 0) { R(x - 8, G - 20, 16, 20, '#8a5a34'); R(x - 8, G - 14, 16, 2, '#5f3b20'); R(x - 8, G - 6, 16, 2, '#5f3b20'); } else if (p.vr === 1) S('kokos', x - 10, G - 16, 2); else { R(x - 7, G - 6, 14, 6, '#e8752f'); R(x - 5, G - 14, 10, 8, '#fff'); R(x - 3, G - 24, 6, 10, '#e8752f'); } });
    if (!g.bol || Math.floor(g.bol * 12) % 2) S(g.zrak || Math.floor(g.t * 10) % 2 ? 'hod1' : 'hod0', 82, G - 52 - g.y, 2);
    srca(g.zivot); T('SKAČI!', 90, 290, '#ffd84a', { a: 'c', sc: 2, sh: '#000' });
  };
  return g;
};

IGRE.leti = () => {
  const g = { time: 11, kraj: true, prezivi: true, zivot: 3, y: 150, v: -60, c: [], st: 0.6, t: 0, bol: 0, k: 0 }, R0 = 50;
  g.update = dt => {
    g.t += dt; g.bol = Math.max(0, g.bol - dt); g.k = Math.max(0, g.k - dt); g.v = Math.min(210, g.v + 440 * dt); g.y += g.v * dt;
    if (g.y < 54) { g.y = 54; g.v = 0; }
    if (g.y > 276) { g.y = 276; g.v = -185; if (!g.bol) { g.bol = 1; gubi(g); } }
    g.st -= dt; if (g.st <= 0) { g.st = 1.55; const pr = g.c.length ? g.c[g.c.length - 1].r : 160; g.c.push({ x: 200, r: clamp(pr + rnd(-62, 62), 104, 226) }); }
    for (const p of g.c) { p.x -= 88 * dt; if (!g.bol && Math.abs(p.x - R0) < 30 && Math.abs(g.y - p.r) > 38) { g.bol = 1.1; gubi(g); } }
    g.c = g.c.filter(p => p.x > -20);
  };
  g.down = () => { g.v = -152; g.k = 0.15; Zvuk.tone(420, 0.07, 'triangle', 0.14, 0, 200); };
  g.draw = () => {
    nocnoNebo(290); R(134, 56, 24, 24, '#e9e6d2'); for (let i = 0; i < 24; i++) { const h = 30 + Math.sin(i * 0.8 + 1) * 18; R(i * 8, 290 - h, 8, h, '#22223e'); }
    g.c.forEach(p => { [[40, p.r - 46 - 40], [p.r + 46, 290 - p.r - 46]].forEach(([y, h], i) => { R(p.x - 11, y, 22, h, '#8a8a99'); R(p.x - 11, y, 4, h, '#b5b5c2'); R(p.x - 14, i ? y : y + h - 8, 28, 8, '#a5a5b0'); }); });
    if (!g.bol || Math.floor(g.bol * 12) % 2) { const m = g.k > 0 ? 6 : -8; S('auto', R0 - 20, g.y - 8); R(R0 - 10, g.y - 8 + (m > 0 ? 0 : m), 14, 8, '#fff'); R(R0 - 14, g.y - 6 + (m > 0 ? 6 : m - 2), 10, 5, '#e9e6d2'); }
    srca(g.zivot); T('MAŠI KRILIMA!', 90, 302, '#ffd84a', { a: 'c' });
  };
  return g;
};

IGRE.mjesec = () => {
  const g = { time: 13, h: 0.5, t: 0, g: 0 }; // h: 0 = na nebu, 1 = pao
  g.update = dt => { g.t += dt; g.g = Math.max(0, g.g - dt); g.h += dt * (0.13 + g.t * 0.004); if (g.h >= 1) g.res = false; };
  g.swipe = s => { if (s !== 'g') return; g.h -= 0.072; g.g = 0.12; Zvuk.tone(160 + (1 - g.h) * 200, 0.1, 'triangle', 0.25, 0, 120); if (g.h <= 0) g.res = true; };
  g.key = k => { if (k === 'ArrowUp') g.swipe('g'); };
  g.draw = () => {
    nocnoNebo(262); R(0, 40, W, 224, `rgba(212,58,58,${clamp(g.h * 0.45, 0, 0.5)})`);
    for (let i = 0; i < 9; i++) { const h = 16 + (i * 17) % 26; R(i * 20, 262 - h, 18, h, '#22223e'); R(i * 20 + 5, 268 - h, 5, 5, '#ffd84a'); }
    mjesecLice(90 + Math.sin(g.t * 30) * (g.h > 0.7 ? 2 : 0), 84 + g.h * 92, 48);
    const y = 306; S('berun', 66, y - 78 + (g.g > 0 ? -5 : 0), 3); R(64, y - 66 - (g.g > 0 ? 12 : 0), 6, 26, '#27356b'); R(110, y - 66 - (g.g > 0 ? 12 : 0), 6, 26, '#27356b'); R(63, y - 72 - (g.g > 0 ? 12 : 0), 8, 8, '#f2c79b'); R(109, y - 72 - (g.g > 0 ? 12 : 0), 8, 8, '#f2c79b');
    strelica(24, 250 - (g.t * 40) % 24, 'g', '#ffd84a', 4); strelica(156, 250 - (g.t * 40) % 24, 'g', '#ffd84a', 4);
    box(6, 46, 168, 10, '#fff', '#111', 1); R(8, 48, 164 * clamp(g.h, 0, 1), 6, g.h > 0.7 ? '#d43a3a' : '#ffd84a'); T('GURAJ GORE!', 90, 309, '#fff', { a: 'c', sh: '#000' });
  };
  return g;
};

IGRE.disko = () => {
  const L = 256, X = [33, 90, 147], BR = 165, C = ['#d43a3a', '#ffd84a', '#6fa8e8'];
  const g = { time: 15, n: 0, cilj: 14, zivot: 4, o: [], st: 0.3, t: 0, bl: [0, 0, 0], ub: 0 };
  g.update = dt => {
    g.t += dt; g.bl = g.bl.map(b => Math.max(0, b - dt)); g.st -= dt;
    if (g.st <= 0) { g.st += Math.max(0.42, 0.56 - g.ub * 0.01); g.ub++; let i; do i = irnd(0, 2); while (i === g.z1 && i === g.z2); g.z2 = g.z1; g.z1 = i; g.o.push({ i, y: 60 }); }
    for (const p of g.o) { p.y += BR * dt; if (p.y > L + 28 && !p.x) { p.x = 1; gubi(g); } } g.o = g.o.filter(p => !p.x);
  };
  g.udari = i => { const p = g.o.filter(q => q.i === i && Math.abs(q.y - L) < 28).sort((a, b) => b.y - a.y)[0]; if (p) { p.x = 1; g.o = g.o.filter(q => q !== p); g.bl[i] = 0.15; g.n++; Zvuk.tone([440, 554, 659][i], 0.12); Zvuk.tone(90, 0.1, 'triangle', 0.3, 0, -40); if (g.n >= g.cilj) g.res = true; } else gubi(g); };
  g.down = x => g.udari(x < 61 ? 0 : x < 119 ? 1 : 2);
  g.key = k => { const i = { ArrowLeft: 0, ArrowDown: 1, ArrowUp: 1, ArrowRight: 2, 1: 0, 2: 1, 3: 2 }[k]; if (i !== undefined) g.udari(i); };
  g.draw = () => {
    R(0, 0, W, H, '#1a0f24'); for (let i = 0; i < 5; i++) { ctx.globalAlpha = 0.16; R(i * 40 + Math.sin(g.t * 3 + i) * 16, 40, 22, 240, ['#d43a3a', '#5fae4b', '#6fa8e8', '#ffd84a', '#8d59c9'][(i + Math.floor(g.t * 4)) % 5]); } ctx.globalAlpha = 1;
    S('krava', 58, 66 + (Math.floor(g.t * 4) % 2) * 3, 2); R(60, 66 + (Math.floor(g.t * 4) % 2) * 3 + 6, 5, 9, '#d43a3a'); R(40, 104, 100, 14, '#3a3a46'); R(52, 107, 18, 7, '#111'); R(110, 107, 18, 7, '#111');
    X.forEach((x, i) => { ctx.globalAlpha = 0.35; R(x - 27, 118, 54, 202, '#000'); ctx.globalAlpha = 1; box(x - 25, L - 12, 50, 24, g.bl[i] ? '#fff' : C[i], g.bl[i] ? C[i] : '#111'); });
    g.o.forEach(p => { if (p.y > 112) { R(X[p.i] - 20, p.y - 8, 40, 16, '#fff'); R(X[p.i] - 18, p.y - 6, 36, 12, C[p.i]); } });
    tacke(g.n, g.cilj, 46); srca(g.zivot, 58); stoji('berun', 90, 346 + (Math.floor(g.t * 4) % 2) * 3, 2);
  };
  return g;
};


IGRE.golubovi = () => {
  const g = { time: 15, n: 0, cilj: 10, zivot: 4, mun: 16, o: [], st: 0.1, t: 0, b: [] };
  g.update = dt => {
    g.t += dt; g.st -= dt;
    if (g.st <= 0) { g.st = 0.62; const l = Math.random() < 0.5; g.o.push({ x: l ? -20 : 200, y0: rnd(84, 226), v: (l ? 1 : -1) * rnd(72, 108), f: rnd(0, 6), y: 100 }); }
    for (const p of g.o) { p.x += p.v * dt; p.y = p.y0 + Math.sin(g.t * 4 + p.f) * 14; if ((p.v > 0 && p.x > 200) || (p.v < 0 && p.x < -20)) { p.x = null; gubi(g); } }
    g.o = g.o.filter(p => p.x !== null); g.b.forEach(b => { b.t += dt; }); g.b = g.b.filter(b => b.t < 0.4);
  };
  g.down = (x, y) => {
    if (y < 60) return; g.mun--;
    const p = g.o.map(q => [Math.hypot(q.x - x, q.y - y), q]).sort((a, b) => a[0] - b[0])[0], ima = p && p[0] < 25;
    g.b.push({ x, y, t: 0, ima });
    if (ima) { g.o = g.o.filter(q => q !== p[1]); g.n++; Zvuk.ok(); if (g.n >= g.cilj) return void (g.res = true); } else Zvuk.bad();
    if (g.mun <= 0) g.res = false;
  };
  g.draw = () => {
    nocnoNebo(262, '#2c2c38'); for (let i = 0; i < 6; i++) { const h = 60 + (i * 37) % 70; R(i * 31, 262 - h, 28, h, '#22223e'); R(i * 31 + 5, 270 - h, 6, 8, '#ffd84a'); R(i * 31 + 17, 286 - h, 6, 8, '#ffd84a'); }
    g.o.forEach(p => { S('golubLeti', p.x - 20, p.y - 9, 2, { flip: p.v < 0 }); R(p.x - 4 + (p.v < 0 ? -12 : 6), p.y - 9, 14, 3, '#111'); });
    g.b.forEach(b => { if (b.ima) { R(b.x - 6, b.y - 6 + b.t * 60, 12, 10, '#d99a3d'); T('NJAM', b.x, b.y - 18 - b.t * 20, '#8dffb0', { a: 'c', sh: '#000' }); } else R(b.x - 6, b.y - 4 + b.t * 260, 12, 9, '#a8682a'); });
    stoji('berun', 90, 330, 3); tacke(g.n, g.cilj, 46); srca(g.zivot, 58); T('BUREK: ' + g.mun, 174, 60, g.mun < 5 ? '#ff7a7a' : '#ffd84a', { a: 'r' });
  };
  return g;
};

IGRE.gravitacija = () => {
  const D = 272, V = 76, X = 48;
  const g = { time: 10, kraj: true, prezivi: true, zivot: 3, y: D, dolje: true, v: 0, o: [], st: 0.7, t: 0, bol: 0, zad: 0, isto: 0 };
  g.update = dt => {
    g.t += dt; g.bol = Math.max(0, g.bol - dt); g.v += (g.dolje ? 1500 : -1500) * dt; g.y += g.v * dt;
    if (g.y > D) { g.y = D; g.v = 0; } if (g.y < V) { g.y = V; g.v = 0; }
    g.st -= dt; if (g.st <= 0 && g.t < 8.8) { g.st = rnd(0.72, 1) - g.t * 0.01; let s = Math.random() < 0.7 ? 1 - g.zad : g.zad; if (s === g.zad && ++g.isto > 1) s = 1 - s; if (s !== g.zad) g.isto = 0; g.zad = s; g.o.push({ x: 200, s, h: irnd(48, 84) }); }
    const lo = g.dolje ? g.y - 52 : g.y, hi = lo + 52; // tijelo je 52 px visoko
    for (const p of g.o) { p.x -= 125 * dt; if (!g.bol && Math.abs(p.x - X) < 17 && (p.s ? hi > D - p.h + 6 : lo < V + p.h - 6)) { g.bol = 1; gubi(g); } }
    g.o = g.o.filter(p => p.x > -20);
  };
  g.down = () => { g.dolje = !g.dolje; g.y = clamp(g.y + (g.dolje ? 52 : -52), V, D); g.v = 0; Zvuk.tone(g.dolje ? 500 : 250, 0.15, 'sine', 0.12, 0, g.dolje ? -250 : 300); };
  g.draw = () => {
    R(0, 0, W, H, '#2a1a4a'); for (let i = 0; i < 9; i++) { const x = ((i * 37 - g.t * 30) % 240 + 240) % 240 - 30, y = 110 + (i * 47) % 130 + Math.sin(g.t + i) * 8; if (i % 3 === 0) salica(x, y); else if (i % 3 === 1) S('kokos', x, y, 1); else R(x, y, 9, 9, '#8a5a34'); }
    R(0, D, W, H - D, '#3a3a46'); R(0, 40, W, V - 40, '#3a3a46'); R(0, D, W, 3, '#8a8a99'); R(0, V - 3, W, 3, '#8a8a99');
    g.o.forEach(p => { const y = p.s ? D - p.h : V; R(p.x - 7, y, 14, p.h, '#3c7a34'); R(p.x - 7, y, 4, p.h, '#5fae4b'); const r = p.s ? y + 14 : y + p.h - 26; R(p.x - 14, r, 7, 5, '#3c7a34'); R(p.x - 14, r - 5, 4, 10, '#3c7a34'); R(p.x + 7, r + 7, 7, 5, '#3c7a34'); R(p.x + 10, r + 2, 4, 10, '#3c7a34'); });
    if (!g.bol || Math.floor(g.bol * 12) % 2) { const f = Math.floor(g.t * 10) % 2 ? 'hod1' : 'hod0', y = Math.round(g.y); if (g.dolje) S(f, X - 16, y - 52, 2); else { ctx.save(); ctx.translate(0, y + 52); ctx.scale(1, -1); S(f, X - 16, 0, 2); ctx.restore(); } }
    srca(g.zivot); T(g.dolje ? 'TAPNI ZA GORE!' : 'TAPNI ZA DOLJE!', 90, 296, '#ffd84a', { a: 'c' });
  };
  return g;
};

IGRE.sfinga = () => {
  const g = { time: 22, n: 0, cilj: 4, zivot: 2, red: shuffle(SFINGA), rok: 0, st: 0, t: 0 };
  const nova = () => { const q = g.red.pop(); g.p = q[0]; g.tac = q[1]; g.o = shuffle(q.slice(1)); g.rok = g.max = 5 - g.n * 0.3; g.st = 0; }; nova();
  g.update = dt => { g.t += dt; if (g.st > 0) { g.st -= dt; if (g.st <= 0) { if (g.n >= g.cilj) g.res = true; else nova(); } return; } g.rok -= dt; if (g.rok <= 0) { g.iz = -1; g.st = 0.5; gubi(g); } };
  g.biraj = i => { if (g.st > 0) return; g.iz = i; g.st = 0.45; if (g.o[i] === g.tac) { g.n++; Zvuk.ok(); } else gubi(g); };
  g.down = (x, y) => { const i = Math.floor((y - 208) / 36); if (i >= 0 && i < 3) g.biraj(i); };
  g.key = k => { if ('123'.includes(k)) g.biraj(+k - 1); };
  g.draw = () => {
    pod('#2a1a3a', '#c9a24a', 170); R(20, 62, 20, 20, '#e9e6d2'); for (let i = 0; i < 8; i++) R(130 - i * 5, 118 + i * 7, i * 10 + 6, 7, '#8a6a3a');
    S('sfinga', 6, 100, 4); box(66, 58, 108, 68, '#fff', '#000', 2); TW(g.p, 120, 68, 17, '#fff', { a: 'c' }); R(68, 122, 104 * clamp(g.rok / g.max, 0, 1), 2, '#ffd84a');
    g.o.forEach((o, i) => { const v = g.st > 0, d = o === g.tac, c = v && d ? '#5fae4b' : v && g.iz === i ? '#d43a3a' : '#6fa8e8'; box(8, 208 + i * 36, 164, 32, c, v && d ? '#1b3a1b' : '#111'); T(o, 90, 220 + i * 36, '#fff', { a: 'c' }); });
    tacke(g.n, g.cilj, 46); srca(g.zivot, 46);
  };
  return g;
};


IGRE.rodjak = () => {
  const V = ['prica', 'sala', 'pitanje'], D = ['KLIMAJ GLAVOM', 'SMIJ SE', 'MIJENJAJ TEMU'];
  const g = { time: 22, n: 0, cilj: 6, zivot: 3, st: 0, t: 0, iz: -1, zad: -1, k: V.map(v => shuffle(RODJAK[v])) };
  const nova = () => { let i; do i = irnd(0, 2); while ((i === g.zad && Math.random() < 0.7) || !g.k[i].length); g.zad = g.i = i; g.p = g.k[i].pop(); g.rok = g.max = 4 - g.n * 0.2; g.st = 0; for (let j = 0; j < 4; j++) Zvuk.tone(rnd(140, 240), 0.05, 'sawtooth', 0.05, j * 0.07); }; nova();
  g.update = dt => { g.t += dt; if (g.st > 0) { g.st -= dt; if (g.st <= 0) { if (g.n >= g.cilj) g.res = true; else nova(); } return; } g.rok -= dt; if (g.rok <= 0) { g.iz = -1; g.st = 0.4; gubi(g); } };
  g.biraj = i => { if (g.st > 0) return; g.iz = i; g.st = 0.35; if (i === g.i) { g.n++; Zvuk.ok(); } else gubi(g); };
  g.down = (x, y) => { const i = Math.floor((y - 208) / 36); if (i >= 0 && i < 3) g.biraj(i); };
  g.key = k => { if ('123'.includes(k)) g.biraj(+k - 1); };
  g.draw = () => {
    nocnoNebo(176, '#2c2c38'); const pr = g.st <= 0, ok = g.st > 0 && g.iz === g.i;
    stoji('rodjak', 136, 204 - (pr ? Math.abs(Math.sin(g.t * 12)) * 2 : 0), 3); stoji('berun', 40, 204 + (ok && g.i === 0 ? Math.sin(g.st * 36) * 4 : 0), 3); if (ok && g.i === 1) T('HA HA', 40, 118, '#8dffb0', { a: 'c' }); if (ok && g.i === 2) T('LIJEPO VRIJEME!', 60, 118, '#8dffb0', { a: 'c' });
    box(6, 58, 168, 52, '#fff', '#000', 2); TW(g.p, 90, 68, 26, '#fff', { a: 'c' }); R(8, 106, 164 * clamp(g.rok / g.max, 0, 1), 2, '#ffd84a'); R(128, 110, 6, 6, '#fff');
    D.forEach((o, i) => { const v = g.st > 0, d = i === g.i, c = v && d ? '#5fae4b' : v && g.iz === i ? '#d43a3a' : '#6fa8e8'; box(8, 208 + i * 36, 164, 32, c, v && d ? '#1b3a1b' : '#111'); T(o, 90, 220 + i * 36, '#fff', { a: 'c' }); });
    tacke(g.n, g.cilj, 46); srca(g.zivot, 46);
  };
  return g;
};

IGRE.neceauto = () => {
  const g = { time: 16, n: 0, zivot: 3, v: 0, nog: 0, put: 0, t: 0, dim: 0, kr: 0, por: '', pt: 0 };
  g.update = dt => { g.t += dt; g.v = clamp(g.v - 0.2 * dt, 0, 1); g.put += g.v * 130 * dt; g.dim = Math.max(0, g.dim - dt); g.pt = Math.max(0, g.pt - dt); };
  g.korak = i => { if (i === g.nog) { g.nog = 1 - i; g.kr++; g.v = Math.min(1, g.v + 0.085); Zvuk.tone(90 + g.v * 60, 0.05, 'triangle', 0.25); } else { g.v = Math.max(0, g.v - 0.08); g.por = 'SAPLEO SE!'; g.pt = 0.4; Zvuk.blip(0.5); } };
  g.druga = () => { g.dim = 0.8; if (g.v >= 0.75) { g.n++; Zvuk.tone(60, 0.5, 'sawtooth', 0.16, 0, 60); if (g.n >= 2) return void (g.res = true); g.v = 0.3; g.por = 'KRH! SKORO! JOŠ JEDNOM!'; g.pt = 1; } else { g.v = Math.min(g.v, 0.2); g.por = 'PRESPORO! PUF!'; g.pt = 0.9; gubi(g); } };
  g.down = (x, y) => { if (y === 200 && x === 90) return; if (x < 58) g.korak(0); else if (x > 122) g.korak(1); else if (y > 236) g.druga(); };
  g.key = k => { if (k === 'ArrowLeft') g.korak(0); if (k === 'ArrowRight') g.korak(1); if (k === 'ArrowUp') g.druga(); };
  g.draw = () => {
    nocnoNebo(150, '#2c2c38'); for (let i = 0; i < 7; i++) { const x = ((i * 38 - g.put * 0.5) % 266 + 266) % 266 - 38, h = 40 + (i * 29) % 40; R(x, 150 - h, 32, h, '#22223e'); R(x + 7, 158 - h, 6, 7, '#ffd84a'); R(x + 19, 170 - h, 6, 7, '#ffd84a'); }
    for (let i = 0; i < 6; i++) R(((i * 44 - g.put) % 264 + 264) % 264 - 40, 214, 24, 3, '#c9ccd6');
    S('auto', 58, 146 + (g.v > 0.4 ? Math.floor(g.t * 14) % 2 : 0), 3); S(g.kr % 2 ? 'hod1' : 'hod0', 10, 120, 3); R(44, 162, 18, 8, '#27356b'); R(58, 160, 8, 10, '#f2c79b');
    if (g.dim > 0) for (let i = 0; i < 6; i++) { const k = 1 - g.dim / 0.8; R(56 - i * 7 * k, 182 - i * 6 - k * 24, 8 + k * 6, 8 + k * 6, i % 2 ? '#6b7080' : '#9aa0ad'); }
    if (g.pt > 0) T(g.por, 90, 84, '#ffd84a', { a: 'c', sh: '#000' });
    const z = g.v >= 0.75; box(10, 64, 160, 12, '#fff', '#401818', 1); R(12 + 0.75 * 156, 66, 0.25 * 156, 8, '#5fae4b'); R(10 + g.v * 156, 61, 4, 18, '#ffd84a');
    ['LIJEVA', 'DESNA'].forEach((n, i) => { const on = g.nog === i; box(4 + i * 120, 238, 52, 76, on ? '#ffd84a' : '#6b7080', on ? '#4a3a10' : '#111'); T(n, 30 + i * 120, 272, on ? '#ffd84a' : '#6b7080', { a: 'c' }); });
    box(60, 238, 60, 76, z ? '#8dffb0' : '#6b7080', z ? '#1b5a2b' : '#111'); T('DRUGA!', 90, 272, z ? '#fff' : '#6b7080', { a: 'c' });
    tacke(g.n, 2); srca(g.zivot);
  };
  return g;
};

IGRE.nijemac = () => {
  const NR = NJEMACKI.map(([a, b]) => [a.split(' '), b]).sort((a, b) => a[0].length - b[0].length);
  const g = { time: 24, n: 0, zivot: 3, t: 0, los: 0, red: [NR[0], pick(NR.slice(1, 5)), pick(NR.slice(5))] };
  const nova = () => { g.r = g.red[g.n]; g.i = 0; g.uci = 1.3 + g.r[0].length * 0.25; g.pl = shuffle([...g.r[0], pick(['BUREK', 'SCHNITZEL', 'JAWOHL', 'ALTER'].filter(w => !g.r[0].includes(w)))]).map(w => ({ w, u: false })); }; nova();
  const poz = i => [6 + (i % 2) * 86, 200 + Math.floor(i / 2) * 39, 82, 35];
  g.update = dt => { g.t += dt; g.los = Math.max(0, g.los - dt); if (g.uci > 0) g.uci -= dt; };
  g.biraj = i => {
    const p = g.pl[i]; if (!p || p.u || g.uci > 0) return;
    if (p.w === g.r[0][g.i]) { p.u = true; Zvuk.tone(330 + g.i * 70, 0.1); if (++g.i >= g.r[0].length) { Zvuk.ok(); if (++g.n >= 3) g.res = true; else nova(); } }
    else { g.los = 0.4; g.lw = i; gubi(g); if (g.res === undefined) { g.uci = 0.9; } }
  };
  g.down = (x, y) => { for (let i = 0; i < g.pl.length; i++) { const [a, b, w, h] = poz(i); if (x >= a && x < a + w && y >= b && y < b + h) return g.biraj(i); } };
  g.key = k => { if (k >= '1' && k <= '6') g.biraj(+k - 1); };
  g.draw = () => {
    nocnoNebo(150, '#3a3a46'); [[0, '#17171d'], [8, '#d43a3a'], [16, '#ffd84a']].forEach(([y, c]) => R(150, 62 + y, 26, 8, c)); R(148, 60, 2, 60, '#9aa0ad');
    stoji('nijemac', 148, 192, 3); stoji('berun', 28, 192, 3);
    const u = g.uci > 0; box(6, 58, 138, 62, '#fff', '#000', 2);
    if (u) { TW(g.r[0].join(' '), 75, 66, 21, '#ffd84a', { a: 'c' }); TW(g.r[1], 75, 94, 21, '#9aa0ad', { a: 'c' }); }
    else { TW(g.r[0].map((w, i) => i < g.i ? w : '_'.repeat(Math.min(4, w.length))).join(' '), 75, 66, 21, '#8dffb0', { a: 'c' }); TW(g.r[1], 75, 94, 21, '#9aa0ad', { a: 'c' }); }
    T(u ? 'ZAPAMTI!' : 'SPRICH!', 90, 182, u ? '#ffd84a' : '#8dffb0', { a: 'c' });
    g.pl.forEach((p, i) => { const [a, b, w, h] = poz(i), l = g.los > 0 && g.lw === i; box(a, b, w, h, l ? '#d43a3a' : u ? '#6b7080' : '#6fa8e8', p.u ? '#1b3a1b' : '#111'); T(p.w, a + w / 2, b + 14, p.u ? '#5fae4b' : u ? '#6b7080' : '#fff', { a: 'c' }); });
    tacke(g.n, 3, 46); srca(g.zivot, 46);
  };
  return g;
};

IGRE.slikaj = () => {
  const LJ = ['turist1', 'jaran2', 'turist2', 'mama'], X = [32, 70, 110, 148];
  const g = { time: 15, n: 0, zivot: 2, dob: false, ft: 0.9, t: 0, bl: 0, los: [] };
  const lose = () => { g.dob = false; g.ft = rnd(0.6, 1.25); g.los = shuffle([0, 1, 2, 3]).slice(0, irnd(1, 2)).map(i => [i, irnd(0, 2)]); }; lose();
  g.update = dt => { g.t += dt; g.bl = Math.max(0, g.bl - dt); if (g.bl > 0) return; g.ft -= dt; if (g.ft <= 0) { if (g.dob) lose(); else { g.dob = true; g.los = []; g.ft = 0.95 - g.n * 0.1; } } };
  g.down = () => { if (g.bl > 0) return; Zvuk.tone(2200, 0.03); Zvuk.tone(1500, 0.05, 'square', 0.06, 0.06); g.bl = 0.55; g.uspj = g.dob; if (g.dob) { g.n++; Zvuk.ok(); if (g.n >= 3) return void (g.res = true); } else gubi(g); g.ft = 0; };
  g.draw = () => {
    nocnoNebo(196, '#3a4a40'); R(62, 78, 56, 118, '#55657a'); for (let i = 0; i < 6; i++) R(66 + i * 9, 78 + (g.t * 70 + i * 23) % 104, 3, 12, '#cfeaf5'); R(0, 72, 62, 124, '#2a3a2e'); R(118, 72, 62, 124, '#2a3a2e');
    X.forEach((x, i) => {
      const l = g.los.find(q => q[0] === i), y = 234;
      if (l && l[1] === 1) S('straga', x - 20, y - 65, 2.5); else stoji(LJ[i], x, y, 2.5);
      const vr = y - spr(M_IME(LJ[i])).height * 2.5; // vrh glave
      if (l && l[1] === 0) { R(x - 11, vr + 14, 22, 7, '#e3b184'); R(x - 9, vr + 18, 6, 1, '#17171d'); R(x + 3, vr + 18, 6, 1, '#17171d'); } if (l && l[1] === 2) S('golub', x - 14, vr - 18, 2);
    });
    [[10, 64], [158, 64], [10, 238], [158, 238]].forEach(([x, y], i) => { R(x, i < 2 ? y : y + 9, 12, 3, '#fff'); R(i % 2 ? x + 9 : x, y, 3, 12, '#fff'); }); R(84, 150, 12, 1, '#fff'); R(90, 144, 1, 12, '#fff'); if (trep()) R(26, 68, 5, 5, '#d43a3a');
    if (g.bl > 0.42) R(0, 40, W, H, '#fff'); else if (g.bl > 0) T(g.uspj ? 'PREDIVNO!' : 'OPET!', 90, 100, g.uspj ? '#8dffb0' : '#ff7a7a', { a: 'c', sc: 3, sh: '#000' });
    R(0, 262, W, 58, '#17171d'); box(66, 268, 48, 44, '#fff', '#d43a3a', 4); T('SLIKA', 34, 286, '#9aa0ad', { a: 'c' }); T(`${g.n}/3`, 146, 286, '#fff', { a: 'c' }); tacke(g.n, 3); srca(g.zivot);
  };
  return g;
};
const M_IME = n => LIK[n] ? LIK[n][0] : n;

IGRE.baba = () => {
  // redovi: 0 trotoar, 1-2 cesta, 3 ostrvo, 4-5 cesta, 6 cilj
  const Y = [292, 252, 214, 178, 142, 104, 70], L = [1, 2, 4, 5];
  const g = { time: 15, zivot: 3, r: 0, y: Y[0], bol: 0, t: 0, tr: {} };
  L.forEach((l, i) => { g.tr[l] = { v: [62, -78, 86, -70][i] * rnd(0.95, 1.1), o: rnd(0, 160), c: shuffle(['#d43a3a', '#6fa8e8', '#c9ccd6', '#8d59c9']) }; });
  const KRUG = 292, auta = l => [0, 1].map(j => { const q = g.tr[l]; return (((q.o + j * KRUG / 2 + q.v * g.t) % KRUG) + KRUG) % KRUG - 56; });
  g.auta = auta;
  g.update = dt => {
    g.t += dt; g.bol = Math.max(0, g.bol - dt); g.y += clamp(Y[g.r] - g.y, -320 * dt, 320 * dt);
    if (g.tr[g.r] && !g.bol && Math.abs(g.y - Y[g.r]) < 14 && auta(g.r).some(x => Math.abs(x - 90) < 32)) { g.r = g.r > 3 ? 3 : 0; g.bol = 0.5; Zvuk.tone(420, 0.3, 'sawtooth', 0.1); gubi(g); }
    if (g.r === 6 && Math.abs(g.y - Y[6]) < 2 && g.res === undefined) g.res = true;
  };
  g.down = () => { if (g.bol || g.r >= 6 || Math.abs(g.y - Y[g.r]) > 12) return; g.r++; Zvuk.tone(200, 0.05, 'triangle', 0.2); };
  g.key = k => { if (k === 'ArrowUp') g.down(); };
  g.draw = () => {
    R(0, 0, W, H, '#2c2c38'); [[272, 48], [160, 34], [40, 46]].forEach(([y, h]) => { R(0, y, W, h, '#6b7080'); R(0, y, W, 2, '#9aa0ad'); }); [234, 124].forEach(y => { for (let i = 0; i < 6; i++) R(i * 34 + 6, y, 18, 2, '#c9ccd6'); });
    [[86, 74], [194, 78]].forEach(([y, h]) => { for (let i = 0; i < 4; i++) R(66 + i * 13, y + 2, 7, h - 4, '#8a8a99'); }); // pješački prelaz
    L.forEach(l => auta(l).forEach((x, j) => S('auto', x - 30, Y[l] - 16, 1.5, { flip: g.tr[l].v < 0, pal: { Y: g.tr[l].c[j], y: '#3a3a46' } })));
    if (!g.bol || Math.floor(g.bol * 12) % 2) { const h = Math.abs(g.y - Y[g.r]) > 1 ? 2 : 0; stoji('berun', 82, g.y + 14 - h, 1.25); stoji('baba', 100, g.y + 14, 1.25); R(107, g.y + 4, 6, 8, '#e8752f'); }
    R(0, 40, W, 18, '#000'); srca(g.zivot, 45); T('CILJ GORE', 174, 45, '#8dffb0', { a: 'r' }); T('TAPNI ZA KORAK', 90, 308, '#ffd84a', { a: 'c', sh: '#000' });
  };
  return g;
};

// pecivo oko sredine (x, y), otprilike 34x22; zeleno = pokvareno
function pecivo(v, x, y, zeleno) {
  const [a, b, c] = zeleno ? ['#7fae3a', '#4f7a24', '#b5d96a'] : ['#d99a3d', '#a8682a', '#f2c46a'];
  if (v === 0) { R(x - 8, y - 9, 16, 9, a); R(x - 14, y - 5, 28, 9, a); R(x - 17, y, 9, 9, a); R(x + 8, y, 9, 9, a); R(x - 5, y - 9, 2, 12, b); R(x + 4, y - 9, 2, 12, b); R(x - 7, y - 8, 5, 2, c); } // kifla
  else if (v === 1) { R(x - 13, y - 8, 26, 18, a); R(x - 10, y - 11, 20, 24, a); R(x - 10, y - 11, 20, 8, zeleno ? '#5fae4b' : '#8f3a4a'); R(x - 13, y - 8, 26, 5, zeleno ? '#5fae4b' : '#8f3a4a'); R(x - 4, y - 3, 8, 7, b); R(x - 8, y - 9, 3, 2, '#fff'); R(x + 5, y - 7, 3, 2, '#fff'); } // krofna
  else if (v === 2) { R(x - 16, y - 6, 32, 15, a); R(x - 12, y - 10, 24, 5, a); R(x - 16, y + 6, 32, 3, b); [-9, -1, 7].forEach(d => R(x + d, y - 8, 3, 9, c)); } // hljeb
  else if (v === 3) { for (let i = 0; i < 4; i++) R(x - 16 + i * 4, y - 10 + i * 5, 32 - i * 8, 5, i % 2 ? b : a); R(x - 14, y - 9, 26, 2, c); } // parče bureka
  else { R(x - 11, y - 9, 22, 18, a); R(x - 14, y - 5, 28, 10, a); [-6, 1, 7].forEach((d, i) => R(x + d, y - 5 + (i % 2) * 6, 2, 2, '#fff')); R(x - 10, y + 7, 20, 2, b); } // pogačica
}
function otrov(z, x, y, t) { // znak da je otrovno (zeleno se crta u samom pecivu)
  if (z === 1) { R(x - 6, y - 7, 12, 9, '#fff'); R(x - 4, y + 2, 8, 4, '#fff'); R(x - 4, y - 4, 3, 3, '#111'); R(x + 1, y - 4, 3, 3, '#111'); R(x - 1, y + 3, 1, 3, '#111'); R(x + 1, y + 3, 1, 3, '#111'); }
  else if (z === 2) for (let i = 0; i < 3; i++) { const a = t * 5 + i * 2.1; R(x + Math.cos(a) * 17, y - 8 + Math.sin(a * 1.4) * 9, 3, 3, '#111'); R(x + Math.cos(a) * 17 - 1, y - 10 + Math.sin(a * 1.4) * 9, 2, 2, '#bfe3ff'); }
  else if (z === 3) for (let i = 0; i < 3; i++) { const k = (t * 0.8 + i / 3) % 1; R(x - 9 + i * 8 + Math.sin(k * 6) * 2, y - 12 - k * 10, 4, 4, '#a86ae0'); }
  else if (z === 4) { const zat = (t * 0.7 + x) % 1 < 0.12; R(x - 6, y - 5, 12, zat ? 2 : 9, '#fff'); if (!zat) R(x - 2 + Math.sin(t * 3) * 3, y - 3, 4, 5, '#d43a3a'); }
}
IGRE.pekara = () => {
  const g = { time: 20, n: 0, cilj: 5, zivot: 3, t: 0, st: 0, iz: -1 };
  const nova = () => {
    g.red = [2, 2, 3, 3, 3][g.n]; g.kol = [2, 3, 3, 3, 3][g.n]; g.br = g.red * g.kol; g.ok = irnd(0, g.br - 1); g.st = 0; g.iz = -1; g.rok = g.max = 4.4 - g.n * 0.15;
    // na početku očiti znakovi, kasnije i sitniji
    const zn = g.n < 1 ? [0, 1] : g.n < 2 ? [0, 1, 2] : [1, 2, 3, 4];
    g.p = Array.from({ length: g.br }, (_, i) => ({ v: irnd(0, 4), z: i === g.ok ? -1 : pick(zn) }));
  }; nova();
  g.poz = i => { const w = 164 / g.kol, h = 192 / g.red; return [8 + (i % g.kol) * w, 76 + Math.floor(i / g.kol) * h, w, h]; };
  g.update = dt => { g.t += dt; if (g.st > 0) { g.st -= dt; if (g.st <= 0) { if (g.n >= g.cilj) g.res = true; else nova(); } return; } g.rok -= dt; if (g.rok <= 0) { g.st = 0.5; gubi(g); } };
  g.biraj = i => { if (g.st > 0 || i < 0 || i >= g.br) return; g.iz = i; g.st = 0.4; if (i === g.ok) { g.n++; Zvuk.ok(); } else { Zvuk.tone(200, 0.4, 'sawtooth', 0.12, 0, -150); gubi(g); } };
  g.down = (x, y) => { for (let i = 0; i < g.br; i++) { const [a, b, w, h] = g.poz(i); if (x >= a && x < a + w && y >= b && y < b + h) return g.biraj(i); } };
  g.key = k => { if (k >= '1' && k <= '9') g.biraj(+k - 1); };
  g.draw = () => {
    R(0, 0, W, H, '#5a2f1a'); R(4, 58, W - 8, 14, '#d43a3a'); T(PEKARA, 90, 62, '#fff', { a: 'c' }); R(4, 72, W - 8, 200, '#ffe9b0');
    for (let r = 0; r < g.red; r++) { const [, b, , h] = g.poz(r * g.kol); R(4, b + h - 10, W - 8, 6, '#a8733f'); R(4, b + h - 4, W - 8, 2, '#7a4a26'); }
    g.p.forEach((p, i) => { const [a, b, w, h] = g.poz(i), x = a + w / 2, y = b + h - 20; if (g.st > 0 && (i === g.ok || i === g.iz)) { R(a + 2, b + 6, w - 4, h - 18, i === g.ok ? '#8dffb0' : '#ff7a7a'); } pecivo(p.v, x, y, p.z === 0); otrov(p.z, x, y, g.t + i); });
    R(4, 272, W - 8, 3, '#7a4a26'); R(4, 272, (W - 8) * clamp(g.rok / g.max, 0, 1), 3, '#ffd84a');
    ctx.save(); ctx.beginPath(); ctx.rect(0, 275, W, 45); ctx.clip(); stoji('berun', 26, 334, 2); stoji('pekar', 154, 334, 2); ctx.restore();
    T(g.st > 0 ? (g.iz === g.ok ? 'MLJAC!' : 'BLJAK!') : 'ŠTA JE JESTIVO?', 90, 294, g.st > 0 ? (g.iz === g.ok ? '#8dffb0' : '#ff7a7a') : '#ffd84a', { a: 'c' });
    tacke(g.n, g.cilj, 46); srca(g.zivot, 46);
  };
  return g;
};

function oblakDima(x, y, w, h, t) {
  for (let i = 0; i < w; i += 9) { const v = h * (0.62 + 0.38 * Math.sin(i * 0.23 + t * 1.7)), o = Math.sin(t * 2 + i) * 4; ctx.globalAlpha = 0.42; R(x + i, y + (h - v) / 2 + o, 14, v, '#c9ccd6'); ctx.globalAlpha = 0.3; R(x + i + 3, y + (h - v) / 2 + 10 + o, 9, Math.max(4, v - 26), '#fff'); }
  ctx.globalAlpha = 1;
}
IGRE.dim = () => {
  const BR = 78, LICE = 62, g = { time: 14, prezivi: true, put: 0, cilj: 10, zrak: 1, drzi: false, hvata: 0, dim: 0, o: [], t: 0, st: 0.7, u: false, kas: 0 };
  g.update = dt => {
    g.t += dt; g.put += dt; g.hvata = Math.max(0, g.hvata - dt); g.kas -= dt;
    g.st -= dt; if (g.st <= 0 && g.put < g.cilj - 3) { const w = rnd(52, 104); g.o.push({ x: 196, w }); g.st = w / BR + rnd(0.75, 1.2); }
    g.o.forEach(p => { p.x -= BR * dt; }); g.o = g.o.filter(p => p.x + p.w > -20);
    g.u = g.o.some(p => p.x < LICE + 4 && p.x + p.w > LICE - 4);
    if (g.drzi) { g.zrak -= 0.42 * dt; if (g.zrak <= 0) { g.zrak = 0; g.drzi = false; g.hvata = 0.5; Zvuk.tone(500, 0.3, 'sawtooth', 0.08, 0, 300); } }
    else { g.zrak = Math.min(1, g.zrak + 0.85 * dt); if (g.u) { g.dim += dt / 1.15; if (g.kas <= 0) { g.kas = 0.34; Zvuk.tone(170, 0.1, 'sawtooth', 0.12, 0, -60); Zvuk.tone(130, 0.12, 'sawtooth', 0.1, 0.12, -50); } if (g.dim >= 1) return void (g.res = false); } }
    if (g.put >= g.cilj) g.res = true;
  };
  g.down = () => { if (g.hvata > 0) return; g.drzi = true; Zvuk.blip(1.6); };
  g.up = () => { if (g.drzi) Zvuk.tone(260, 0.12, 'sine', 0.1, 0, -120); g.drzi = false; };
  g.draw = () => {
    R(0, 0, W, H, '#7a4430'); const s = g.put * BR; for (let i = 0; i < 13; i++) R(((i * 16 - s) % 208 + 208) % 208 - 16, 40, 1, 192, '#6a3a28'); R(0, 232, W, 88, '#5f3b20'); for (let i = 0; i < 4; i++) R(0, 240 + i * 13, W, 1, '#4f2f18');
    // stolovi s pušačima promiču iza njega
    for (let i = 0; i < 3; i++) { const x = ((i * 92 + 60 - s) % 276 + 276) % 276 - 48, n = ['jaran', 'jaran2', 'jaran3'][i]; stoji(n, x, 214, 2.5); R(x + 8, 174, 10, 2, '#fff'); R(x + 18, 174, 3, 2, Math.floor(g.t * 6 + i) % 2 ? '#ff5a2a' : '#d43a3a'); for (let j = 0; j < 3; j++) { const k = (g.t * 0.6 + j / 3 + i * 0.2) % 1; ctx.globalAlpha = 0.5 * (1 - k); R(x + 18 + Math.sin(k * 7) * 4, 170 - k * 44, 4 + k * 6, 4 + k * 6, '#e6e8f0'); } ctx.globalAlpha = 1; R(x - 26, 198, 52, 5, '#8a5a34'); R(x - 2, 203, 5, 30, '#4a2c1a'); salica(x - 18, 186); }
    const vx = LICE + 26 + (g.cilj - g.put) * BR; if (vx < 220) { R(vx, 134, 48, 104, '#3a2212'); R(vx + 4, 138, 40, 100, '#bfe3ff'); T('IZLAZ', vx + 24, 122, '#8dffb0', { a: 'c' }); }
    S(Math.floor(g.t * 8) % 2 ? 'hod1' : 'hod0', 24, 176, 3);
    if (g.drzi) { const c = g.zrak < 0.3 ? '#a86ae0' : g.zrak < 0.6 ? '#f08a7a' : '#f2c79b'; R(48, 203, 13, 9, c); R(58, 205, 5, 6, c); R(60, 206, 3, 3, '#a8483f'); } else if (g.hvata > 0 || !g.u) R(58, 205, 3, 5, '#5a1a12');
    g.o.forEach(p => oblakDima(p.x, 130, p.w, 116, g.t));
    if (g.u && !g.drzi) T('KHE! KHE!', 62, 158, '#ff7a7a', { a: 'c', sh: '#000' }); else if (g.hvata > 0) T('UUUH!', 62, 158, '#ffd84a', { a: 'c', sh: '#000' });
    T('ZRAK', 6, 48, '#bfe3ff'); box(34, 46, 140, 11, '#fff', '#111', 1); R(36, 48, 136 * g.zrak, 7, g.zrak < 0.3 ? '#a86ae0' : '#6fa8e8');
    T('DIM', 6, 64, '#c9ccd6'); box(34, 62, 140, 11, '#fff', '#111', 1); R(36, 64, 136 * clamp(g.dim, 0, 1), 7, g.dim > 0.6 ? '#d43a3a' : '#9aa0ad');
    R(6, 80, 168, 2, '#3a2212'); R(6, 80, 168 * clamp(g.put / g.cilj, 0, 1), 2, '#8dffb0');
    T(g.drzi ? 'NE DIŠEM...' : 'DRŽI ZA DAH', 90, 298, g.drzi ? '#6fa8e8' : '#ffd84a', { a: 'c', sh: '#000' });
  };
  return g;
};
