// Tok igre: naslov -> poruke -> (dvorište -> kartica -> mini-igra -> rezultat) x6 -> vožnja -> kraj
const tipke = {};
let igra = null, scena = null, brojac = 0;
const sat = m => { m = Math.floor(m); return String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
const KRENI_DO = POSTAVKE.kafa - POSTAVKE.voznja;
const idi = s => { scena = s; s.dob = 0; };
const trep = () => Math.floor(brojac * 2.5) % 2 === 0;

function citajRekord() { try { const v = localStorage.getItem('berun-rekord'); return v === null ? null : +v; } catch (e) { return null; } }
function pisiRekord(v) { try { localStorage.setItem('berun-rekord', v); } catch (e) {} }

function novaIgra() {
  const o = shuffle(OBICNE).slice(0, POSTAVKE.obicnih), a = shuffle(APSURDNE).slice(0, POSTAVKE.apsurdnih);
  // prvi zadatak je uvijek običan, apsurd dolazi poslije
  igra = { vrijeme: POSTAVKE.pocetak, lista: [o[0], ...shuffle([...o.slice(1), ...a])], i: 0, gresaka: 0 };
}

function hud() {
  R(0, 0, W, 40, '#000'); R(0, 39, W, 1, '#fff');
  const kasno = igra.vrijeme > KRENI_DO, malo = igra.vrijeme > KRENI_DO - 10;
  T(sat(igra.vrijeme), 6, 8, kasno ? '#d43a3a' : malo ? '#ffd84a' : '#fff', { sc: 2 });
  T('KRENI DO ' + sat(KRENI_DO), W - 6, 7, kasno ? '#d43a3a' : '#fff', { a: 'r' });
  T(`ZADATAK ${Math.min(igra.i + 1, igra.lista.length)}/${igra.lista.length}`, W - 6, 20, '#9aa0ad', { a: 'r' });
}

// ---------- dijalog u stilu starih RPG igara ----------
function dijalog(linije, gotovo) {
  const d = { i: 0, n: 0, t: 0 };
  d.update = dt => { d.t += dt; const pun = linije[d.i][1].length; if (d.n < pun) { const p = Math.floor(d.n); d.n = Math.min(pun, d.n + dt * 42); if (Math.floor(d.n) > p && Math.floor(d.n) % 2) Zvuk.blip(linije[d.i][0] === 'BERUN' ? 1.2 : 0.8); } };
  d.down = () => {
    if (d.t < 0.25) return;
    if (d.n < linije[d.i][1].length) { d.n = linije[d.i][1].length; return; }
    d.t = 0; if (++d.i >= linije.length) { d.i--; gotovo(); } else d.n = 0;
  };
  d.draw = (y = 236) => {
    box(6, y, W - 12, 78, '#fff', '#000', 3);
    const [ko, sta] = linije[d.i];
    T(ko, 15, y + 11, '#ffd84a');
    let ost = Math.floor(d.n);
    wrap(sta, 25).forEach((l, i) => { T(l.slice(0, Math.max(0, ost)), 15, y + 27 + i * 12); ost -= l.length + 1; });
    if (d.n >= sta.length && trep()) R(W - 20, y + 66, 6, 4, '#fff');
  };
  return d;
}

// ---------- naslov ----------
function naslov() {
  Zvuk.music = false;
  const r = citajRekord();
  idi({
    draw() {
      pod('#101026', '#24482a', 236);
      for (let i = 0; i < 40; i++) if ((i + Math.floor(brojac)) % 9) R((i * 47) % W, (i * 31) % 180, 1, 1, '#fff');
      R(0, 206, W, 30, '#1b3320'); for (let i = 0; i < 9; i++) R(i * 22 - 6, 196 + (i * 7) % 11, 22, 20, '#1b3320');
      T('BERUN', W / 2, 36, '#ffd84a', { a: 'c', sc: 5, sh: '#8f1f2b' });
      T('KASNI NA KAFU', W / 2, 84, '#fff', { a: 'c', sc: 2, sh: '#27356b' });
      T('OD DIVIČANA DO JAJCA', W / 2, 110, '#9aa0ad', { a: 'c' });
      S('auto', 92, 206, 2);
      stoji('berun', 54, 250 + (trep() ? 1 : 0), 4);
      if (trep()) T('TAPNI ZA POČETAK', W / 2, 272, '#fff', { a: 'c' });
      if (r !== null) T(r <= 0 ? `REKORD: ${-r} MIN RANIJE!` : `REKORD: KASNI ${r} MIN`, W / 2, 290, '#ffd84a', { a: 'c' });
      T(Zvuk.mute ? 'ZVUK: NE' : 'ZVUK: DA', W / 2, 307, '#6fa8e8', { a: 'c' });
    },
    down(x, y) {
      if (y > 299) { Zvuk.mute = !Zvuk.mute; try { localStorage.setItem('berun-mute', Zvuk.mute ? '1' : '0'); } catch (e) {} Zvuk.ok(); return; }
      Zvuk.ok(); novaIgra(); chat();
    },
  });
}

// ---------- poruke ----------
function chat() {
  let n = 1, t = 0;
  const C = pick(TEKST.chat);
  idi({
    update(dt) { t += dt; if (t > 1.1 && n < C.length) { n++; t = 0; Zvuk.tone(n % 2 ? 880 : 740, 0.08); } },
    down() { if (this.dob < 0.3) return; if (n < C.length) { n++; t = 0; Zvuk.blip(2); } else if (t > 0.3) { Zvuk.music = true; dvoriste(); } },
    draw() {
      R(0, 0, W, H, '#3a2a20'); box(8, 8, W - 16, H - 16, '#6b7080', '#e4ddd0', 5);
      // stare poruke klize gore kad ponestane mjesta
      let y = Math.min(50, 286 - C.slice(0, n).reduce((v, m) => v + wrap(m[1], 19).length * 12 + 15, 0));
      for (const [ko, s] of C.slice(0, n)) {
        const L = wrap(s, 19), w = Math.max(...L.map(l => textW(l))) + 12, h = L.length * 12 + 9, ja = ko === 'BERUN', x = ja ? W - 20 - w : 20;
        R(x, y, w, h, ja ? '#c8ecb0' : '#fff'); L.forEach((l, i) => T(l, x + 6, y + 7 + i * 12, '#111')); y += h + 6;
      }
      R(13, 13, W - 26, 28, '#3c7a34'); ctx.drawImage(spr('belko'), 0, 0, 18, 16, 18, 19, 18, 16); T('BELKO', 44, 19); T('16:00', W - 20, 19, '#fff', { a: 'r' }); T('ČEKA KAFU', 44, 31, '#c8ecc0');
      R(0, 0, W, 8, '#3a2a20'); R(8, 8, W - 16, 5, '#6b7080');
      if (n >= C.length && trep()) T('TAPNI DA KRENEŠ', W / 2, 294, '#3a2a20', { a: 'c' });
    },
  });
}

// ---------- dvorište u Divičanima ----------
function crtajDvoriste(k) {
  R(0, 0, W, H, '#8fd0f0'); R(130, 52, 20, 20, '#ffe98a');
  const o = k * 6; [[10, 60], [90, 84], [160, 66]].forEach(([x, y]) => { const q = (x - o + 400) % 220 - 30; R(q, y, 30, 8, '#fff'); R(q + 7, y - 5, 16, 6, '#fff'); });
  for (let i = 0; i < 14; i++) { const h = 30 + Math.sin(i * 1.3 + k * 0.4) * 16; R(i * 14, 164 - h, 14, 60, '#6aa56a'); }
  for (let i = 0; i < 20; i++) { const h = 18 + Math.sin(i * 0.9 + 2 + k * 0.8) * 9; R(i * 9, 172 - h, 9, 40, '#4c8a50'); }
  R(0, 172, W, 148, '#5fae4b'); R(0, 204, W, 32, '#c9a26a'); R(0, 204, W, 2, '#a37a4c');
  if (k % 3 === 0) { R(8, 118, 70, 56, '#f2ead8'); for (let i = 0; i < 9; i++) R(2 + i * 4, 118 - i * 4, 82 - i * 8, 4, '#b5432f'); R(34, 142, 18, 32, '#8a5a34'); R(14, 130, 13, 13, '#6fa8e8'); R(58, 130, 13, 13, '#6fa8e8'); }
  else if (k % 3 === 1) { R(4, 112, 78, 62, '#9a4a2f'); for (let i = 0; i < 8; i++) R(i * 5 - 2, 112 - i * 4, 90 - i * 10, 4, '#5f3b20'); box(28, 136, 30, 38, '#f2ead8', '#5f2a1a', 3); }
  else { R(34, 126, 10, 48, '#6b4327'); R(10, 86, 58, 42, '#3c7a34'); R(20, 76, 38, 12, '#4c8a50'); [[20, 100], [44, 94], [54, 114], [30, 116]].forEach(([x, y]) => R(x, y, 5, 5, '#8d59c9')); }
  for (let i = 0; i < 11; i++) { R(90 + i * 9, 158, 4, 18, '#d9c29a'); } R(88, 164, 92, 3, '#d9c29a');
}
function dvoriste() {
  const zadnji = igra.i >= igra.lista.length, z = zadnji ? null : TEKST.zadaci[igra.lista[igra.i]];
  let x = -30, usao = false;
  const cilj = zadnji ? 96 : 44;
  const d = zadnji ? dijalog([['BERUN', pick(TEKST.doAuta)]], () => voznja()) : dijalog(z.kaze, () => kartica());
  let upozori = 0;
  idi({
    update(dt) {
      if (x < cilj) { x = Math.min(cilj, x + 95 * dt); if (x >= cilj && !zadnji) Zvuk.lik(z.ko); }
      else if (upozori < 0.45) upozori += dt;
      else if (!usao) { d.update(dt); }
    },
    down() { if (x >= cilj && upozori >= 0.45) d.down(); else if (this.dob > 0.3) x = cilj; },
    draw() {
      crtajDvoriste(igra.i); hud();
      if (zadnji) S('auto', 92, 188, 2);
      else {
        if (z.ko === 'nlo') S('nlo', 100, 84 + Math.sin(brojac * 3) * 4, 2);
        else if (z.ko === 'krava') S('krava', 92, 188, 2.5);
        else if (z.ko === 'koza') S('koza', 96, 171, 3);
        else if (z.ko === 'pijetao') S('pijetao', 90, 170, 3);
        else stoji(z.ko, 128, 228, 3);
      }
      const hoda = x < cilj; S(hoda && Math.floor(brojac * 9) % 2 ? 'hod1' : 'hod0', x - 24, 150, 3);
      if (!hoda && upozori < 0.45 && !zadnji) T('!', x - 4, 126, '#d43a3a', { sc: 3, sh: '#fff' });
      if (!hoda && upozori >= 0.45) d.draw();
    },
  });
}

function kartica() {
  const z = TEKST.zadaci[igra.lista[igra.i]];
  idi({
    down() { if (this.dob > 0.35) { Zvuk.ok(); mini(); } },
    draw() {
      R(0, 0, W, H, '#000'); hud();
      const L = wrap(z.naslov, 13); L.forEach((l, i) => T(l, W / 2, 84 + i * 25, '#ffd84a', { a: 'c', sc: 2 }));
      box(10, 146, W - 20, 82, '#fff', '#111', 3); TW(z.uputa, W / 2, 164, 24, '#fff', { a: 'c' });
      if (trep()) T('TAPNI KAD SI SPREMAN', W / 2, 258, '#fff', { a: 'c' });
      T('SAT STOJI DOK ČITAŠ', W / 2, 276, '#6b7080', { a: 'c' });
    },
  });
}

// ---------- mini-igra ----------
function mini() {
  const g = IGRE[igra.lista[igra.i]]();
  let ost = g.time, dolje = null, svajp = false;
  const zavrsi = () => { if (g.res === undefined) return; if (!g.res) { igra.vrijeme += POSTAVKE.kazna; igra.gresaka++; } rezultat(g); };
  idi({
    g,
    update(dt) { igra.vrijeme += dt * POSTAVKE.minutaPoSekundi; ost -= dt; g.update(dt); if (ost <= 0 && g.res === undefined) g.res = !!g.kraj; zavrsi(); },
    down(x, y) { dolje = [x, y]; svajp = false; if (g.down) g.down(x, y); zavrsi(); },
    move(x, y) {
      if (!dolje) return; if (g.move) g.move(x, y);
      if (g.swipe && !svajp) { const dx = x - dolje[0], dy = y - dolje[1]; if (Math.max(Math.abs(dx), Math.abs(dy)) > 14) { svajp = true; g.swipe(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'd' : 'l') : (dy > 0 ? 'o' : 'g')); zavrsi(); } }
    },
    up(x, y) { dolje = null; if (g.up) g.up(x, y); zavrsi(); },
    key(k) { if (k === ' ' || k === 'Enter') { if (g.down) g.down(W / 2, 200); } else if (g.key) g.key(k); zavrsi(); },
    keyup(k) { if ((k === ' ' || k === 'Enter') && g.up) { g.up(); zavrsi(); } },
    draw() { g.draw(); hud(); R(0, 35, W, 4, '#333'); R(0, 35, W * clamp(ost / g.time, 0, 1), 4, ost < 3 && !g.prezivi ? '#d43a3a' : '#5fae4b'); },
  });
}
function rezultat(g) {
  const z = TEKST.zadaci[igra.lista[igra.i]]; g.res ? Zvuk.win() : Zvuk.lose();
  const dalje = () => { igra.i++; dvoriste(); };
  idi({
    update() { if (this.dob > 2) dalje(); },
    down() { if (this.dob > 0.8) dalje(); },
    draw() {
      g.draw(); hud(); ctx.globalAlpha = 0.6; R(0, 40, W, H - 40, '#000'); ctx.globalAlpha = 1;
      box(8, 112, W - 16, 86, g.res ? '#5fae4b' : '#d43a3a', '#000', 3);
      T(g.res ? 'SREĐENO!' : 'KATASTROFA!', W / 2, 128, g.res ? '#8dffb0' : '#ff7a7a', { a: 'c', sc: 2 });
      TW(g.res ? z.da : z.ne, W / 2, 156, 25, '#fff', { a: 'c' });
      if (!g.res) T(`+${POSTAVKE.kazna} MINUTA`, W / 2, 180, '#ffd84a', { a: 'c' });
    },
  });
}

// ---------- vožnja ----------
function voznja() {
  const poc = igra.vrijeme, P = pick(TEKST.porukeUVoznji); let kraj = false;
  idi({
    update() { const k = clamp(this.dob / 5, 0, 1); igra.vrijeme = poc + POSTAVKE.voznja * k; if (k >= 1 && !kraj) { kraj = true; zavrsetak(); } },
    down() { if (this.dob > 0.6) this.dob = Math.max(this.dob, 5); },
    draw() {
      const t = this.dob;
      R(0, 0, W, H, '#f2a65a'); R(0, 90, W, 60, '#f7c98a'); R(120, 96, 24, 24, '#fff1b8');
      for (let i = 0; i < 24; i++) { const h = 40 + Math.sin(i * 0.8 + Math.floor(t * 3) * 0.12) * 18; R(i * 8, 176 - h, 8, 80, '#7a5a7a'); }
      // Jajce, tvrđava i vodopad se približavaju
      const jx = 190 - t * 24; R(jx, 122, 60, 70, '#5a4a62'); R(jx + 14, 104, 32, 20, '#8f8f99'); R(jx + 10, 98, 10, 26, '#a5a5b0'); R(jx + 40, 98, 10, 26, '#a5a5b0');
      R(jx + 20, 150, 22, 42, '#cfeaf5'); for (let i = 0; i < 5; i++) R(jx + 22 + i * 4, 150 + (t * 60 + i * 11) % 36, 2, 6, '#fff');
      R(0, 190, W, 130, '#4c8a50'); R(0, 216, W, 48, '#3a3a46');
      for (let i = 0; i < 6; i++) R(((i * 40 - t * 180) % 240 + 240) % 240 - 30, 239, 20, 3, '#fff');
      for (let i = 0; i < 4; i++) { const x = ((i * 70 - t * 120) % 280 + 280) % 280 - 40; R(x + 10, 192, 5, 16, '#5f3b20'); R(x, 172, 25, 22, '#2f6a34'); }
      S('auto', 50, 212 + (Math.floor(t * 12) % 2), 2);
      for (let i = 0; i < 3; i++) { const q = (t * 2 + i / 3) % 1; R(44 - q * 34, 234 - q * 12, 4 + q * 5, 4 + q * 5, '#c9ccd6'); }
      igra.i = igra.lista.length - 1; hud(); R(80, 0, 100, 38, '#000'); T('KAFA U ' + sat(POSTAVKE.kafa), W - 6, 13, '#fff', { a: 'r' });
      P.forEach((p, i) => { if (t > 0.3 + i * 1.1) { const w = textW(p) + 10, ja = p.startsWith('BERUN'); R(ja ? W - 6 - w : 6, 46 + i * 18, w, 15, ja ? '#c8ecb0' : '#fff'); T(p, ja ? W - 1 - w : 11, 51 + i * 18, '#111'); } });
    },
  });
}

// ---------- kraj ----------
function crtajKafic(kasno) {
  R(0, 0, W, H, kasno ? '#3a3040' : '#8a4f36'); for (let i = 0; i < 12; i++) R(i * 16, 0, 1, 214, kasno ? '#332a38' : '#7a4430');
  box(100, 46, 68, 62, '#5f3b20', kasno ? '#1a1a30' : '#8fd0f0', 4); // prozor s vodopadom
  R(104, 84, 60, 20, kasno ? '#22303a' : '#4c8a50'); R(124, 66, 18, 38, kasno ? '#55657a' : '#e4f6ff'); R(133, 50, 2, 54, '#5f3b20');
  box(10, 50, 66, 26, '#5f3b20', '#1b2a20', 3); T('KAFIĆ', 43, 60, '#fff', { a: 'c' });
  R(0, 214, W, 106, kasno ? '#2a2028' : '#5f3b20'); for (let i = 0; i < 4; i++) R(0, 222 + i * 14, W, 1, kasno ? '#221a20' : '#4f2f18');
}
function salica(x, y) { R(x, y, 14, 10, '#fff'); R(x + 14, y + 2, 4, 5, '#fff'); R(x + 2, y, 10, 2, '#5a3018'); R(x - 3, y + 10, 20, 2, '#c9ccd6'); }

// ---------- veliki dap: zalet, pljas, stisak, zagrljaj, šaka ----------
// [sekunda, zvuk, koliko trese ekran]
const DAP = [[1.15, 'pljas', 0.3], [1.8, 'tap', 0.05], [2.1, 'tap', 0.05], [3.0, 'tap', 0.1], [3.3, 'tap', 0.1], [3.6, 'tap', 0.1], [4.6, 'dap', 0.4], [4.62, 'bum', 0.4]];
const DAP_KRAJ = 5.6;
const KOZA_B = ['#f2c79b', '#d9a273', '#9a6440'], KOZA_K = ['#e3b184', '#c48c5c', '#865433']; // koža: svijetla, sjena, linija

// Crta se kao da ruka dolazi slijeva; za Belka se cijela slika okrene.
function strana(belko, crtaj) { ctx.save(); if (belko) { ctx.translate(W, 0); ctx.scale(-1, 1); } crtaj(belko ? KOZA_K : KOZA_B); ctx.restore(); }
function podlaktica(x, y, belko, [s, t, l]) { // x = zglob
  if (belko) { // gola ruka, kožna narukvica s nitnama
    R(x - 140, y - 15, 140, 30, l); R(x - 140, y - 13, 140, 26, s); R(x - 140, y + 6, 140, 7, t);
    for (let i = 0; i < 5; i++) R(x - 80 + i * 9, y - 6 + (i % 3) * 5, 4, 1, l);
    R(x - 26, y - 17, 16, 34, '#17171d'); for (let i = 0; i < 4; i++) { R(x - 21, y - 13 + i * 8, 5, 4, '#c9ccd6'); R(x - 21, y - 13 + i * 8, 2, 2, '#fff'); }
  } else { // sako, manžetna, sat
    R(x - 140, y - 20, 118, 40, '#1a2450'); R(x - 140, y - 18, 116, 34, '#27356b'); for (let i = 0; i < 3; i++) R(x - 34, y + 2 + i * 5, 3, 3, '#ffd84a');
    R(x - 22, y - 16, 10, 32, '#fff'); R(x - 22, y + 10, 10, 6, '#c9ccd6');
    R(x - 12, y - 13, 12, 26, s); R(x - 12, y + 7, 12, 6, t); R(x - 11, y - 14, 9, 28, '#d9a21f'); R(x - 12, y - 7, 11, 13, '#ffd84a'); R(x - 10, y - 5, 7, 9, '#fff'); R(x - 7, y - 4, 1, 4, '#111'); R(x - 7, y - 1, 3, 1, '#111');
  }
}
function otvorena(x, y, b, k) { // dlan s ispruženim prstima
  const [s, t, l] = k; podlaktica(x, y, b, k);
  R(x, y - 18, 30, 36, l); R(x, y - 16, 28, 32, s); R(x, y + 9, 28, 7, t);
  [[24, -17], [29, -8], [27, 1], [21, 10]].forEach(([d, o], i) => { R(x + 26, y + o - 1, d + 1, 10, l); R(x + 26, y + o, d, 8, s); R(x + 26, y + o + 6, d, 2, t); R(x + 26 + d - 6, y + o + 1, 5, 4, '#f7ddc0'); });
  R(x + 5, y - 31, 11, 18, l); R(x + 6, y - 30, 9, 18, s); R(x + 8, y - 29, 5, 4, '#f7ddc0');
}
function saka(x, y, b, k) { // stisnuta šaka
  const [s, t, l] = k; podlaktica(x, y, b, k);
  R(x, y - 19, 38, 38, l); R(x, y - 17, 36, 34, s); R(x, y + 11, 36, 6, t);
  for (let i = 0; i < 4; i++) { R(x + 24, y - 17 + i * 9, 14, 8, s); R(x + 24, y - 10 + i * 9, 14, 1, l); R(x + 35, y - 16 + i * 9, 2, 5, '#f7ddc0'); }
  R(x + 8, y - 5, 20, 11, l); R(x + 8, y - 4, 19, 9, s); R(x + 21, y - 3, 5, 4, '#f7ddc0');
}
function stisak(y) { // dlan u dlan, prsti preko tuđe ruke
  strana(true, k => { podlaktica(54, y, true, k); R(54, y - 19, 42, 38, k[2]); R(54, y - 17, 40, 34, k[0]); R(54, y + 10, 40, 7, k[1]); });
  strana(false, k => {
    podlaktica(54, y, false, k); R(54, y - 19, 32, 38, k[2]); R(54, y - 17, 32, 34, k[0]); R(54, y + 10, 32, 7, k[1]);
    for (let i = 0; i < 4; i++) { R(84, y - 16 + i * 9, 25 - i * 2, 9, k[2]); R(84, y - 15 + i * 9, 24 - i * 2, 7, k[0]); R(103 - i * 2, y - 14 + i * 9, 4, 4, '#f7ddc0'); }
  });
  strana(true, k => { R(82, y - 27, 11, 20, k[2]); R(83, y - 26, 9, 18, k[0]); R(85, y - 25, 5, 4, '#f7ddc0'); }); // Belkov palac
  strana(false, k => { R(76, y - 30, 11, 20, k[2]); R(77, y - 29, 9, 18, k[0]); R(79, y - 28, 5, 4, '#f7ddc0'); }); // Berunov palac
}
function zraci(boje, brzo) { // anime pozadina za krupni plan
  R(0, 0, W, H, boje[0]);
  for (let i = 0; i < 26; i++) { const y = (i * 37) % H, d = 40 + (i * 29) % 70, x = ((i * 61 + ft0 * brzo) % (W + d)) - d; R(x, y, d, 2, boje[1]); }
  R(0, 0, W, 34, '#000'); R(0, H - 34, W, 34, '#000');
}
let ft0 = 0;
function prasak(cx, cy, t, n = 12) { for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n, r = 24 + t * 190; for (let j = 0; j < 4; j++) R(cx + Math.cos(a) * (r + j * 7) - 3, cy + Math.sin(a) * (r + j * 7) - 3, 7 - j, 7 - j, i % 2 ? '#ffd84a' : '#fff'); } }
const DNO = 237; // pod na kojem stoje
function crtajDap(faza, t, bx) {
  ft0 = t;
  const hoda = Math.floor(brojac * 9) % 2 ? 'hod1' : 'hod0', belkoY = DNO - 87, Y = 160;
  if (faza < 2) { S('belko', 108, belkoY, 3); S(faza === 0 ? hoda : 'hod0', bx - 24, 158, 3); return; }
  if (faza === 3) { // završna poza
    S('belko', 98, belkoY, 3); S('hod0', 24, 158, 3);
    R(58, 200, 18, 8, '#27356b'); R(74, 198, 9, 11, '#f2c79b'); R(92, 200, 14, 8, '#e3b184'); R(84, 198, 9, 11, '#d9a273'); return;
  }
  if (t < 0.75) { // zalet: ruke idu nazad pa gore
    const k = t / 0.75, u = Math.sin(k * Math.PI / 2) * 34;
    S('belko', 108 - k * 6, belkoY, 3); S(hoda, 14 + k * 8, 158, 3);
    R(24 + k * 8, 198 - u, 8, 6 + u, '#27356b'); R(23 + k * 8, 190 - u, 10, 10, '#f2c79b');
    R(150 - k * 6, 198 - u, 8, 6 + u, '#e3b184'); R(149 - k * 6, 190 - u, 10, 10, '#d9a273');
  } else if (t < 1.6) { // PLJAS
    const k = clamp((t - 0.75) / 0.4, 0, 1), x = -40 + k * k * 88, sudar = t >= 1.15;
    zraci(sudar ? ['#d43a3a', '#ff7a5a'] : ['#27356b', '#3d57a8'], 420);
    if (sudar) prasak(90, Y, t - 1.15);
    strana(true, c => otvorena(x - 6, Y + 5, true, c)); strana(false, c => otvorena(x - 6, Y - 5, false, c));
    if (sudar) T('PLJAS!', 90, 70, '#fff', { a: 'c', sc: 4, sh: '#000' });
  } else if (t < 2.4) { // stisak
    zraci(['#5f3591', '#8d59c9'], 160);
    stisak(Y + Math.sin((t - 1.6) * 21) * 9);
    T('STISAK', 90, 70, '#ffd84a', { a: 'c', sc: 3, sh: '#000' });
    T('SNAGA PRIJATELJSTVA: 100%', 90, 262, '#fff', { a: 'c', sh: '#000' });
  } else if (t < 4) { // zagrljaj s tapšanjem
    const k = clamp((t - 2.4) / 0.3, 0, 1), udar = [3.0, 3.3, 3.6].filter(q => t >= q), z = udar.length && t - udar[udar.length - 1] < 0.12 ? 3 : 0;
    S('belko', 102 - k * 24, belkoY, 3); S('hod0', 22 + k * 20, 158, 3);
    if (k === 1) {
      R(60, 200, 48, 8, '#1a2450'); R(60, 200, 48, 6, '#27356b'); R(106, 199 , 9, 10, '#f2c79b'); // Berunova ruka oko Belka
      R(48 - z, 210, 40, 7, '#c48c5c'); R(48 - z, 210, 40, 5, '#e3b184'); R(42 - z, 208 , 10, 11, '#d9a273'); // Belko tapše
      udar.forEach((q, i) => T('TAP', [16, 148, 20][i], [186, 170, 146][i], '#ffd84a', { a: 'c', sc: 2, sh: '#000' }));
    }
  } else { // šaka o šaku
    const k = clamp((t - 4.1) / 0.5, 0, 1), sudar = t >= 4.6, x = 8 + k * k * k * 44 - (sudar ? Math.min(6, (t - 4.6) * 20) : 0);
    zraci(sudar ? ['#e8752f', '#ffd84a'] : ['#17171d', '#3a3a46'], 300);
    if (sudar) { prasak(90, Y, t - 4.6, 16); prasak(90, Y, (t - 4.6) * 0.5, 10); }
    strana(true, c => saka(x, Y, true, c)); strana(false, c => saka(x, Y, false, c));
    if (sudar) { T('BUUUM!', 90, 70, '#fff', { a: 'c', sc: 4, sh: '#8f1f2b' }); T('LEGENDARNI DAP', 90, 262, '#fff', { a: 'c', sh: '#000' }); if (t < 4.66) R(0, 0, W, H, '#fff'); }
  }
}
function zavrsetak() {
  const razlika = Math.floor(igra.vrijeme) - POSTAVKE.kafa, kasno = razlika > 0;
  const stari = citajRekord(), rekord = stari === null || razlika < stari; if (rekord) pisiRekord(razlika);
  Zvuk.music = false; kasno ? Zvuk.bum() : Zvuk.win();
  let faza = 0, ft = 0, tr = 0;
  const d = dijalog(pick(kasno ? TEKST.kasni : TEKST.stigao), () => { faza = 2; ft = 0; });
  const tekst = kasno ? `Berun je zakasnio na kafu ${razlika} min. Belko je sad kostur.` : `Berun je stigao na kafu NA VRIJEME! Belko mu je dao dap.`;
  idi({
    update(dt) {
      ft += dt; tr = Math.max(0, tr - dt);
      if (faza === 0 && ft > 1.3) { faza = 1; ft = 0; }
      if (faza === 1) d.update(dt);
      if (faza === 2 && !kasno) for (const [kad, zvuk, trese] of DAP) if (ft >= kad && ft - dt < kad) { Zvuk[zvuk](); tr = trese; }
      if (faza === 2 && ft > (kasno ? 0.4 : DAP_KRAJ)) { faza = 3; ft = 0; Zvuk[kasno ? 'lose' : 'win'](); }
    },
    down(x, y) {
      if (faza === 1) return d.down();
      if (faza !== 3 || ft < 0.5) return;
      if (y > 262 && y < 286) { this.podijeli = true; return; }
      if (y >= 286) { Zvuk.ok(); novaIgra(); Zvuk.music = true; dvoriste(); }
    },
    up() { if (this.podijeli) { this.podijeli = false; podijeli(tekst, m => { this.poruka = m; }); } },
    key(k) { if (faza === 3 && k === 'Enter') k = ' '; if (k === ' ') this.down(90, 300); },
    draw() {
      ctx.save(); if (tr > 0) ctx.translate(irnd(-3, 3), irnd(-3, 3));
      crtajKafic(kasno);
      const bx = faza === 0 ? -30 + clamp(ft / 1.2, 0, 1) * 68 : 38;
      if (kasno) {
        R(152, 172, 6, 64, '#5f3b20'); S('kostur', 100, 142, 3);
        R(109, 201, 36, 12, '#6d6b3c'); [109, 135].forEach(x => { R(x, 213, 10, 10, '#4f4e2a'); R(x + 3, 223, 4, 9, '#e9e6d2'); R(x - 2, 232, 12, 6, '#17171d'); });
        // paučina i prašina
        [[104, 46], [160, 50]].forEach(([x, y]) => { for (let i = 0; i < 5; i++) { R(x + i * 3, y + i * 3, 1, 1, '#aaa'); R(x + i * 4, y, 1, 1, '#aaa'); R(x, y + i * 4, 1, 1, '#aaa'); } });
        for (let i = 0; i < 6; i++) { R(100 + i * 2, 148 + i * 5, 1, 5, '#8a8a99'); R(146 + i, 168 + i * 4, 1, 4, '#8a8a99'); }
        const mx = 127 + Math.sin(brojac * 2) * 26, my = 130 + Math.sin(brojac * 5) * 8; R(mx, my, 2, 2, '#111');
        R(86, 194, 88, 7, '#8a5a34'); R(126, 201, 8, 36, '#5f3b20'); salica(96, 182);
        S(faza === 0 && Math.floor(brojac * 9) % 2 ? 'hod1' : 'hod0', bx - 24, 158, 3);
      } else {
        crtajDap(faza, ft, bx);
      }
      ctx.restore();
      if (faza === 1) d.draw();
      if (faza === 3) {
        if (!kasno) for (let i = 0; i < 24; i++) R((i * 37) % W, (i * 53 + brojac * 50) % 240, 3, 3, ['#ffd84a', '#d43a3a', '#6fa8e8', '#5fae4b'][i % 4]);
        box(6, 6, W - 12, 98, kasno ? '#d43a3a' : '#ffd84a', '#000', 3);
        T(kasno ? 'PREKASNO' : 'NA VRIJEME!', W / 2, 18, kasno ? '#ff7a7a' : '#ffd84a', { a: 'c', sc: 2 });
        T(`STIGAO U ${sat(igra.vrijeme)}`, W / 2, 42, '#fff', { a: 'c' });
        T(kasno ? `KASNI ${razlika} MIN` : razlika === 0 ? 'U MINUTU TAČNO' : `${-razlika} MIN RANIJE`, W / 2, 56, '#fff', { a: 'c' });
        T(kasno ? 'POČIVAJ U MIRU, BELKO' : 'NAGRADA: DAP OD BELKA', W / 2, 70, '#9aa0ad', { a: 'c' });
        T(rekord ? 'NOVI REKORD!' : `ZEZNUTIH ZADATAKA: ${igra.gresaka}`, W / 2, 86, rekord ? '#8dffb0' : '#9aa0ad', { a: 'c' });
        box(20, 264, W - 40, 20, '#6fa8e8', '#111'); T(this.poruka || 'PODIJELI', W / 2, 271, '#6fa8e8', { a: 'c' });
        box(20, 290, W - 40, 22, '#fff', '#111'); T('JOŠ JEDNA KAFA', W / 2, 298, '#fff', { a: 'c' });
      }
    },
  });
}
async function podijeli(text, javi) {
  const url = location.href.split(/[?#]/)[0];
  try { if (navigator.share) { await navigator.share({ title: document.title, text, url }); return; } } catch (e) { if (e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(text + ' ' + url); javi('KOPIRANO!'); } catch (e) { javi('NE MOŽE, SLIKAJ EKRAN'); }
}

// ---------- unos i petlja ----------
function velicina() { const k = Math.min(innerWidth / W, innerHeight / H); canvas.style.width = Math.floor(W * k) + 'px'; canvas.style.height = Math.floor(H * k) + 'px'; }
addEventListener('resize', velicina); velicina();
const tacka = e => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
let prst = null;
addEventListener('pointerdown', e => {
  e.preventDefault(); Zvuk.init();
  // drugi palac smije tapkati (muža, NLO), ali samo zadnji prst vuče
  prst = e.pointerId; if (scena.down) scena.down(...tacka(e));
}, { passive: false });
addEventListener('pointermove', e => { if (e.pointerId === prst && scena.move) scena.move(...tacka(e)); });
const pusti = e => { Zvuk.init(); if (e.pointerId !== prst) return; prst = null; if (scena.up) scena.up(...tacka(e)); };
addEventListener('pointerup', pusti); addEventListener('pointercancel', pusti);
addEventListener('contextmenu', e => e.preventDefault());
addEventListener('touchmove', e => e.preventDefault(), { passive: false });
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if ([' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) e.preventDefault();
  if (e.repeat) return; tipke[e.key] = true; Zvuk.init();
  if (scena.key) scena.key(e.key); else if ((e.key === ' ' || e.key === 'Enter') && scena.down) scena.down(W / 2, 200);
});
addEventListener('keyup', e => { delete tipke[e.key]; if (scena.keyup) scena.keyup(e.key); });
addEventListener('blur', () => { for (const k in tipke) delete tipke[k]; });

function korak(dt) { brojac += dt; scena.dob += dt; if (scena.update) scena.update(dt); }
let proslo = 0;
function petlja(t) {
  const dt = Math.min(0.05, (t - proslo) / 1000 || 0); proslo = t;
  korak(dt); scena.draw(); if (!document.hidden) Zvuk.tick(igra && igra.vrijeme > KRENI_DO - 10);
  requestAnimationFrame(petlja);
}
naslov(); requestAnimationFrame(petlja);
