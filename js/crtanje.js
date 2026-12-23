// Platno, pravougaonici i piksel font.
const W = 180, H = 320;
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
ctx.imageSmoothingEnabled = false;

const rnd = (a, b) => a + Math.random() * (b - a);
const irnd = (a, b) => Math.floor(rnd(a, b + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = irnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function R(x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
function box(x, y, w, h, border = '#fff', fill = '#000', t = 2) { R(x, y, w, h, border); R(x + t, y + t, w - 2 * t, h - 2 * t, fill); }

// Svaki znak: 7 redova po 5 bita.
const FONT = {};
`A 0E11111F111111
B 1E11111E11111E
C 0E11101010110E
D 1E11111111111E
Đ 0E09091D09090E
E 1F10101E10101F
F 1F10101E101010
G 0E11101711110E
H 1111111F111111
I 0E04040404040E
J 0702020202120C
K 11121418141211
L 1010101010101F
M 111B1515111111
N 11191513111111
O 0E11111111110E
P 1E11111E101010
Q 0E11111115120D
R 1E11111E141211
S 0F10100E01011E
T 1F040404040404
U 1111111111110E
V 11111111110A04
W 11111115151B11
X 11110A040A1111
Y 11110A04040404
Z 1F01020408101F
0 0E11131519110E
1 040C040404040E
2 0E11010204081F
3 1F02040201110E
4 02060A121F0202
5 1F101E0101110E
6 0608101E11110E
7 1F010204080808
8 0E11110E11110E
9 0E11110F01020C
. 00000000000C0C
, 000000000C0408
! 04040404040004
? 0E110102040004
: 000C0C000C0C00
; 000C0C000C0408
- 0000001F000000
+ 0004041F040400
' 04040800000000
" 0A0A0A00000000
/ 01010204081010
( 02040808080402
) 08040202020408
% 18190204081303
* 000A1F1F0E0400
# 0A1F0A0A0A1F0A
_ 0000000000001F`.split('\n').forEach(l => { const [k, h] = [l[0], l.slice(2)]; FONT[k] = h.match(/../g).map(x => parseInt(x, 16)); });
const KVAKE = { 'Č': ['C', 0x0A, 0x04], 'Ž': ['Z', 0x0A, 0x04], 'Š': ['S', 0x0A, 0x04], 'Ć': ['C', 0x02, 0x04], 'Ä': ['A', 0x0A, 0], 'Ö': ['O', 0x0A, 0], 'Ü': ['U', 0x0A, 0] };

const textW = (s, sc = 1) => (s.length * 6 - 1) * sc;
function T(s, x, y, c = '#fff', { a = 'l', sc = 1, sh } = {}) {
  s = String(s).toUpperCase();
  if (sh) T(s, x + sc, y + sc, sh, { a, sc });
  if (a === 'c') x -= textW(s, sc) / 2; else if (a === 'r') x -= textW(s, sc);
  x = Math.round(x); y = Math.round(y);
  ctx.fillStyle = c;
  for (const ch of s) {
    let g = FONT[ch];
    const k = KVAKE[ch];
    if (k) { g = FONT[k[0]]; row(k[1], x, y - 3 * sc, sc); row(k[2], x, y - 2 * sc, sc); }
    if (g) for (let r = 0; r < 7; r++) row(g[r], x, y + r * sc, sc);
    x += 6 * sc;
  }
}
function row(bits, x, y, sc) { for (let b = 0; b < 5; b++) if (bits & (16 >> b)) ctx.fillRect(x + b * sc, y, sc, sc); }
function wrap(s, chars) {
  const out = ['']; 
  for (const w of s.split(' ')) {
    const l = out[out.length - 1];
    if (l && (l + ' ' + w).length > chars) out.push(w); else out[out.length - 1] = l ? l + ' ' + w : w;
  }
  return out;
}
function TW(s, x, y, chars, c, o = {}) { const L = wrap(s, chars); L.forEach((l, i) => T(l, x, y + i * 12 * (o.sc || 1), c, o)); return L.length; }
