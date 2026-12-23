// Mali 8-bitni zvuk, bez ijednog fajla.
const Zvuk = {
  ac: null, mute: false, next: 0, i: 0, music: false,
  init() {
    if (!this.ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; this.ac = new A(); }
    if (this.ac.state !== 'running') this.ac.resume().catch(() => {});
  },
  tone(f, d = 0.08, type = 'square', v = 0.06, at = 0, slide = 0) {
    if (!this.ac || this.mute) return;
    const t = this.ac.currentTime + at, o = this.ac.createOscillator(), g = this.ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f + slide), t + d);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g).connect(this.ac.destination); o.start(t); o.stop(t + d);
  },
  blip(p = 1) { this.tone(330 * p, 0.03, 'square', 0.025); },
  ok() { this.tone(660, 0.07); this.tone(990, 0.1, 'square', 0.06, 0.06); },
  bad() { this.tone(180, 0.18, 'sawtooth', 0.07, 0, -90); },
  win() { [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.13, 'square', 0.06, i * 0.09)); },
  lose() { [392, 349, 311, 196].forEach((f, i) => this.tone(f, 0.2, 'triangle', 0.12, i * 0.15)); },
  pljas() { this.tone(1800, 0.04, 'square', 0.12); this.tone(900, 0.06, 'sawtooth', 0.14, 0.01, -700); this.tone(160, 0.14, 'triangle', 0.35, 0.01, -90); },
  tap() { this.tone(120, 0.09, 'triangle', 0.4, 0, -60); },
  dap() { this.tone(140, 0.15, 'triangle', 0.35, 0, -80); this.tone(1200, 0.05, 'square', 0.06); },
  // smiješni zvukovi: ko te zaustavi, tako se i javi
  lik(ko) {
    const t = (...a) => this.tone(...a);
    if (ko === 'krava') { t(150, 0.35, 'sawtooth', 0.1, 0, 40); t(190, 0.6, 'sawtooth', 0.1, 0.3, -90); }
    else if (ko === 'pijetao') { t(600, 0.1, 'sawtooth', 0.06, 0, 200); t(700, 0.1, 'sawtooth', 0.06, 0.13, 200); t(800, 0.18, 'sawtooth', 0.07, 0.26, 400); t(1200, 0.5, 'sawtooth', 0.07, 0.44, -700); }
    else if (ko === 'koza') for (let i = 0; i < 9; i++) t(i % 2 ? 430 : 360, 0.07, 'sawtooth', 0.08, i * 0.06);
    else if (ko === 'golub') for (let i = 0; i < 4; i++) t(330, 0.16, 'sine', 0.14, i * 0.2, i % 2 ? -110 : 60);
    else if (ko === 'lebdi') t(200, 1, 'sine', 0.12, 0, 900);
    else if (ko === 'sfinga') [220, 233, 277, 233, 220].forEach((f, i) => t(f, 0.2, 'sawtooth', 0.06, i * 0.16));
    else if (ko === 'patka') [0, 0.16].forEach(a => t(420, 0.12, 'sawtooth', 0.12, a, -160));
    else if (ko === 'medvjed') { t(90, 0.7, 'sawtooth', 0.16, 0, -45); t(70, 0.5, 'sawtooth', 0.12, 0.75, 30); }
    else if (ko === 'dino') { t(300, 0.9, 'sawtooth', 0.16, 0, -250); t(180, 0.9, 'square', 0.08, 0.05, -140); }
    else if (ko === 'guzva') [0, 0.18, 0.5, 0.6].forEach((a, i) => t([370, 370, 440, 310][i], 0.15, 'sawtooth', 0.08, a));
    else if (ko === 'policajac') for (let i = 0; i < 4; i++) t(i % 2 ? 620 : 840, 0.22, 'square', 0.05, i * 0.22);
    else if (ko === 'velikakokos') for (let i = 0; i < 6; i++) t(i === 5 ? 700 : 480, i === 5 ? 0.3 : 0.06, 'sawtooth', 0.08, i * 0.11, i === 5 ? 300 : -100);
    else if (ko === 'mjesec') { t(80, 1.4, 'sine', 0.4, 0, -40); t(400, 1.2, 'sine', 0.07, 0, -300); }
    else if (ko === 'djkrava') { [0, 0.25, 0.5, 0.75].forEach(a => t(100, 0.12, 'triangle', 0.4, a, -60)); t(150, 0.4, 'sawtooth', 0.09, 0.1, 60); t(210, 0.5, 'sawtooth', 0.09, 0.5, -90); }
    else if (ko === 'pusaci') [0, 0.16, 0.45, 0.6].forEach(a => t(170, 0.12, 'sawtooth', 0.13, a, -70));
    else if (ko === 'mrtvoauto') { for (let i = 0; i < 7; i++) t(80 + (i % 2) * 25, 0.07, 'sawtooth', 0.13, i * 0.1); t(120, 0.5, 'sawtooth', 0.14, 0.75, -80); }
    else if (ko === 'nijemac') [130, 392, 392, 98, 370, 370].forEach((f, i) => t(f, 0.12, i % 3 ? 'square' : 'triangle', i % 3 ? 0.05 : 0.3, i * 0.15));
    else if (ko === 'nlo') for (let i = 0; i < 6; i++) t(i % 2 ? 900 : 500, 0.12, 'sine', 0.1, i * 0.1, i % 2 ? -400 : 400);
    else if (ko === 'traktorista') for (let i = 0; i < 9; i++) t(70 + i * 5, 0.06, 'sawtooth', 0.11, i * 0.075);
    else if (ko === 'vitez') { t(130, 0.5, 'sawtooth', 0.1, 0, -70); [392, 523, 659].forEach((f, i) => t(f, 0.14, 'square', 0.05, 0.5 + i * 0.13)); }
    else if (ko === 'zena') { t(500, 0.12, 'sine', 0.12, 0, 700); t(1200, 0.22, 'sine', 0.12, 0.15, -700); }
    else { t(1000, 0.12); }
  },
  kvak() { this.lik('patka'); },
  prijava() { this.tone(520, 0.09, 'sine', 0.14); this.tone(780, 0.14, 'sine', 0.14, 0.1); },
  bum() { this.tone(110, 0.9, 'sine', 0.5, 0, -75); this.tone(55, 1.1, 'triangle', 0.4); },
  // jednostavna petlja, A-mol
  tick(brzo) {
    if (!this.ac || this.mute || !this.music) { this.next = 0; return; }
    const now = this.ac.currentTime, step = brzo ? 0.115 : 0.15;
    if (this.next < now) this.next = now + 0.02;
    const mel = [69, 0, 72, 76, 0, 74, 72, 0, 71, 0, 74, 77, 0, 76, 74, 0, 72, 0, 76, 81, 0, 79, 76, 0, 71, 72, 71, 68, 0, 64, 68, 71];
    const bas = [45, 45, 52, 45, 43, 43, 50, 43, 41, 41, 48, 41, 40, 40, 47, 40];
    const hz = m => 440 * Math.pow(2, (m - 69) / 12);
    while (this.next < now + 0.2) {
      const n = mel[this.i % 32], at = this.next - now;
      if (n) this.tone(hz(n), 0.11, 'square', 0.018, at);
      if (this.i % 2 === 0) this.tone(hz(bas[(this.i / 2) % 16]), 0.16, 'triangle', 0.06, at);
      this.i++; this.next += step;
    }
  },
};
try { Zvuk.mute = localStorage.getItem('berun-mute') === '1'; } catch (e) {}
