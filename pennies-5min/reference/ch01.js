// CHAPTER 1 and 2 of the script, lines 1 to 5: the jar, the pile, the trucks
'use strict';
// 1 the jar. It was for pizza
{ const de = say(1, 'tonight') - .1, wr = say(1, 'decide');
  const ch01wall = () => { BEDROOM(); };
  sh(1, de, (t, tt, a, b) => { const drop = say(1, 'jar') + .15; ck(t, [[a, 1040, 640, 1.25], [b, 1130, 700, 1.75]], () => {
    ch01wall(); plantP(560, 880, 1.2, tt); const f = seg(tt, drop, drop + .22), open = tt > drop;
    yo(act([[a, { m: 'smirk', lid: .2, lx: .8, ly: .2, h: .45 }, .01], [drop + .2, { m: 'grin', by: 10, lid: 0, tilt: 5 }, .2]], tt, { x: 945, y: 1235, s: 1.7, legs: 0, L: [780, 868], lh: 'flat', R: [1188, 512 - 20 * pulse(tt, drop, .4)], rh: open ? 'open' : 'grip', re: -1 }), tt, { top: (l, r) => { if (!open) { at(r[0][0] + 4, r[0][1] + 14, 1, 0, () => cent(0, 0, 23, 12)); refinger(r); } } });
    if (open && f < 1) cent(1206, lerp(545, 660, f * f), 36, 200 * f);
    table(960, 890, 2000, 1); rect(-300, 900, 2600, 300, I.wood2, { line: 7, dot: { a: .45, g0: .3, dir: [0, 1] } }); jar(1206, 878, 1, { r: spring(tt, drop + .22, 6, 34) * 3 }); shadow(1206, 884, 130, .2);
    for (const [x, y, r] of [[1420, 872, 10], [1500, 890, -20], [640, 888, 15]]) at(x, y, [1, .4], 0, () => cent(0, 0, 32, r)); beam(1000, 1160, 900, 560, -60, 1100, .18); }); });
  // the pen changes the plan. The hero comes up in the silence
  sh(de, 2, (t, tt, a, b) => { const ho = say(1, 'house') - .35, up = ln(1)[1] + .05; ck(t, [[a, 900, 660, 1.35], [ho, 930, 690, 1.5], [up, 960, 640, 1.35], [b, 1000, 560, 1.12]], () => {
    ch01wall(); const h = slide(tt, up, .3); yo({ x: 1330, y: lerp(1900, 1420, h) + spring(tt, up + .3, 6, 24) * 14, s: 2, legs: 0, h: -.4, lx: -.6 + .6 * go(tt, up + .4, up + .6), ly: .1, m: 'grin', by: 8, lid: .1, tilt: -6 * h }, tt);
    rect(-300, 1010, 2600, 300, I.wood, { line: 9, dot: { a: .4, g0: .3, dir: [0, 1] } }); const st = seg(tt, wr, wr + .35), w = seg(tt, ho, ho + .7);
    jar(900, 1030, 2.7, { lab: () => { text('PIZZA', 0, -25, 44, C.ink); penLine([[-60, -14], [-10, -34], [62, -30]], st, 7); penLine([[-58, -34], [0, -18], [60, -20]], seg(tt, wr + .2, wr + .5), 6); penText('HOUSE', 0, 27, 50, w); } });
    const px = 900 + 2.7 * (w > 0 ? lerp(-52, 60, w) : lerp(-60, 62, st)), py = 1030 - 2.7 * 128 + 2.7 * (w > 0 ? 30 + 9 * Math.sin(w * 34) : -24), gone = go(tt, up - .15, up + .15);
    if (gone < 1) { at(px + 44 + gone * 200, py + 40 + gone * 700, 1, 0, () => { line([[-44, -40], [96, 92]], 28, C.ink); line([[-26, -23], [96, 92]], 15, I.yel); arm(104, 110, 520, 640, 1.7, 'grip', { by: 70 }); }); } }); }); }

// 2 the lucky penny goes on the shelf
{ const be = say(2, 'because') - .1, ch01shelf = [1590, 500];
  sh(2, be, (t, tt, a, b) => { const pu = say(2, 'shelf'); ck(t, [[a, 1300, 640, 1.15], [pu, 1480, 520, 1.5], [b, 1520, 480, 1.65]], () => {
    BEDROOM(); nstand(...BR.ns, 1, 0); bed(800, 930, 1); const up = go(tt, a + .1, pu), [sx, sy] = ch01shelf; jar(1890, 960, .8, { lab: () => { text('PIZZA', 0, -25, 44, C.ink); penLine([[-60, -14], [62, -30]], 1, 7); text('HOUSE', 0, 27, 50, C.B1, { font: 'Pen' }); } });
    rect(sx - 170, sy, 380, 22, I.wood, { line: 7, dot: { a: .4 } }); for (const u of [-130, 170]) shape([[sx + u, sy + 24], [sx + u + 26, sy + 24], [sx + u, sy + 70]], I.wood2, { line: 5, sm: false }); at(sx - 120, sy, .55, 0, () => plantP(0, 0, 1, tt)); pillow(sx + 60, sy - 24, .6, 0); sign(sx + 150, sy - 34, 84, 50, 'LUCK', { size: 32 });
    shadow(1530, 1010, 110); stool(1530, 1010, 1); const wob = Math.sin(tt * 13) * 3 * (1 - go(tt, pu, pu + .3)), hx = lerp(1480, 1632, up), hy = lerp(700, 452, up), put = tt > pu + .35;
    yo(act([[a, { m: 'flat', lid: .2, h: .4, lx: .6, ly: -.7 }, .01], [pu - .3, { m: 'wob', by: 12, lid: 0 }, .2], [pu + .4, { m: 'smirk', lid: .35, by: 4 }, .25]], tt, { x: 1520 + wob, y: 846, s: 1, lean: 10 + wob, sq: 1.04, tilt: wob * 2, L: [1400, 640 + wob * 6], lh: 'open', R: [hx, hy + (put ? 60 * go(tt, pu + .35, pu + .8) : 0)], rh: put ? 'open' : 'grip' }), tt, { top: (l, r) => { if (!put) { at(r[0][0], r[0][1] - 22, 1, 0, () => cent(0, 0, 22, 0)); refinger(r); } } });
    if (put) cent(sx + 60, sy - 50, 22, 0); beam(980, 1120, 700, 420, 270, 1150, .16); }); });
  // very close: it falls over, a finger stands it up
  sh(be, 3, (t, tt, a, b) => { const f = say(2, 'you'), pk = say(2, 'spare'); push(t, a, b, 960, 560, 1.02, 1.14, () => {
    X.fillStyle = '#d9c6a0'; X.fillRect(-300, -60, 2600, 1300); X.fillStyle = '#d2bc92'; for (let i = 0; i < 9; i++) X.fillRect(-300 + i * 300, -60, 150, 1300); rays(960, 560, 20, '#fff3c8', .35, t * .12, 1500);
    rect(-300, 830, 2600, 110, I.wood, { line: 10, dot: { a: .4 } }); rect(-300, 936, 2600, 300, '#b79f73', { line: 0, off: 0 }); plantP(330, 836, 3, tt); at(960, 740, [3.2, 2.3], 0, () => pillow(0, 0, 1, 0)); at(1560, 640, 1, 3, () => { rect(-170, -190, 340, 380, I.wood2, { line: 9, dot: { a: .4 } }); rect(-140, -160, 280, 320, C.paper, { line: 6 }); text('LUCK', 0, -60, 100, I.red, { ls: 4 }); text('DO NOT', 0, 40, 50); text('SPEND', 0, 96, 50); });
    const fall = seg(tt, a + .15, a + .4), up = go(tt, pk - .25, pk + .05), an = 62 * fall * fall * (1 - up) + spring(tt, pk + .05, 5, 24) * 10; at(960, 690, 1, an, () => cent(0, -130, 130, 0)); 
    const k = go(tt, pk - .55, pk - .25), o = go(tt, pk + .15, pk + .45); arm(lerp(1500, 1120, k) + up * -26 + o * 420, lerp(1330, 720, k) - up * 130 + o * 760, 1640, 1360, 2, 'point', { by: 80 });
    if (tt > pk + .05) for (const [u, v, q] of [[790, 430, 0], [1130, 400, .1], [1100, 660, .2]]) { const z = pulse(tt, pk + .05 + q, .4) * 34; line([[u - z, v], [u + z, v]], 9, '#fff7da'); line([[u, v - z], [u, v + z]], 9, '#fff7da'); } }); }); }

// 3 the house and its price
{ const so = say(3, 'so') - .1;
  const ch01sale = (x, y, k = 1, kick = 0) => at(x, y, 1, kick * 4, () => { for (const u of [-120, 108]) rect(u, -10, 14, 170, I.wood2, { line: 5 }); rect(-170, -160, 340, 170, C.paper, { line: 8, dot: { a: .2, g0: .6 } }); rect(-170, -160, 340, 58, I.red, { line: 6 }); text('FOR SALE', 0, -129, 44, C.paper, { ls: 3 }); text(k ? '$400,000' : '?', 0, -44, 76, C.ink); });
  sh(3, so, (t, tt, a, b) => { const pr = say(3, 'four'), am = say(3, 'costs'); ck(t, [[a, 1240, 560, 1.12], [am, 1080, 640, 1.3], [b, 960, 660, 1.5]], () => {
    STREET(); house(1500, 930); ch01sale(1050, 830, 1, spring(tt, pr, 5, 26)); shadow(640, 985, 170);
    folk(0, 1400, 985, .95, { d: -1, m: 'smirk', lx: -.7, bob: Math.sin(tt * 5) * 2, L: [1262, 720 + Math.sin(tt * 9) * 14], lh: 'open' }, tt);
    yo(act([[a, { m: 'smirk', h: .6, lx: .8, ly: -.3, lid: .3, tilt: 8 }, .01], [am, { tilt: -6 }, .25], [pr, { m: 'o', by: 14, lid: 0, tilt: 0, lx: .8, ly: 0 }, .12], [pr + .75, { m: 'wob', lx: .3, ly: .5, by: 4, lid: .2 }, .25]], tt, { x: 640, y: 985, s: 1.15, L: [600, 700], lh: 'flat', R: [792, 690 + 40 * go(tt, pr, pr + .4)], rh: 'flat', re: 1 }), tt, { top: (l, r) => jar(r[0][0] + 4, r[0][1] - 12, .5, { lab: () => text('HOUSE', 0, 0, 58, C.B1, { font: 'Pen' }) }) });
    at(150, 1190, 1.8, 0, () => plantP(0, 0, 1.2, tt)); }); });
  // the real size of the pile: about 9 feet high next to somebody of 5 foot 7
  sh(so, 4, (t, tt, a, b) => { const e = say(3, 'pennies'), k = go(tt, a + .15, e), hh = Math.max(1, Math.round(k * 12)) / 12; ck(t, [[a, 600, 790, 1.9], [e, 880, 610, 1.08], [b, 900, 600, 1.16]], () => {
    STREET(); house(1640, 930); ch01sale(1140, 830); shadow(610, 990, 560); const hid = tt > e - .2;
    yo(act([[a, { m: 'wob', lx: 0, ly: -.8, lid: 0, by: 10 }, .01], [a + .7, { m: 'o', by: 16 }, .15]], tt, { x: 540, y: 985, s: .82, L: [450, 640 + Math.sin(tt * 12) * 12], R: [630, 640 - Math.sin(tt * 12) * 12], lh: 'open', rh: 'open' }), tt);
    X.save(); X.beginPath(); X.rect(-300, -200, 2600, 1200); X.clip(); at(610, 1000, [.55 + .45 * hh, hh], 0, () => heap(0, 0, 1180, 640, 15)); X.restore(); rain(tt, a, e - .15, 330, 900, 640, 16, 34);
    if (hid) { const p = pop(tt, e + .15, .3), q = Math.sin(tt * 3) * 3; X.save(); X.beginPath(); X.rect(0, -200, 1400, 600); X.clip(); yo({ x: 640, y: lerp(900, 700, p), s: .82, legs: 0, h: .1, lx: Math.sin(tt * 2) * .6, ly: .3, m: 'flat', lid: .35, by: 3, tilt: q }, tt); X.restore(); at(640, 400, 1, 0, () => { for (let i = 0; i < 15; i++) bit(-150 + i * 21, 8 + Math.abs(i - 7) * 5 + hsh(i, 4) * 14, 16, i); }); } });
    ticket(slide(t, a + .1), num(lerp(0, 40000000, k)), k >= 1 ? 'STILL NOT CRUSHED' : 'AND COUNTING', { head: 'PENNIES', t, kick: pulse(t, e, .3) }); }); }

// 4 the bedroom: it looks empty and it is full
{ const be = say(4, 'because') - .1;
  sh(4, be, (t, tt, a, b) => { const fu = say(4, 'full'), n8 = say(4, 'dollars'), k = go(tt, a, n8), over = t >= n8; ck(t, [[a, 1150, 640, 1.18], [fu, 1000, 610, 1.04], [b, 900, 700, 1.32]], () => {
    const j = over ? spring(tt, n8, 3, 40) * 5 : 0; at(0, j, 1, 0, () => { BEDROOM(); nstand(...BR.ns, 1, 0); bed(800, 930, 1); wardrobe(...BR.wd, 1, 0); shadow(1240, 1010, 150);
      const x = 1250 + Math.sin(tt * 3) * 24 * (over ? 0 : 1); yo(act([[a, { m: 'smirk', h: -.4, lx: -.4, ly: .7, lid: .3 }, .01], [fu, { m: 'grin', h: -.1, ly: 0, lx: 0, by: 6 }, .25], [n8, { m: 'wob', ly: .9, lid: 0, by: 14 }, .12]], tt, { x, y: 1010, s: 1.12, L: [x - 130, 790], R: [x + 10, 740], lh: 'grip', rh: 'grip' }), tt, { top: (l, r) => { const u = l[0], v = r[0]; line([[v[0] + 60, v[1] - 40], [u[0] - 120, u[1] + 78]], 17, C.ink); line([[v[0] + 60, v[1] - 40], [u[0] - 120, u[1] + 78]], 9, I.wood); rect(u[0] - 185, u[1] + 74, 130, 24, I.wood2, { line: 5 }); refinger(l); refinger(r); } });
      // the layer: two inches of pennies. It grows from the back to the front
      const lim = Math.floor(lerp(40, 620, k)); for (let q = 0; q < lim; q++) { const g = Math.floor(q / 62), y = 905 + g * 25 + hsh(q, 3) * 20; bit(-260 + (q % 62) * 41 + hsh(q, 2) * 30, y, 15 + g * .7, q); } });
    if (over) for (const [u, v] of [[720, 1060], [1050, 1090], [1480, 1050]]) line([[u - 60, v - 20], [u - 14, v + 8], [u + 20, v - 14], [u + 80, v + 16]], 8 * pop(tt, n8 + .1), C.ink, { sm: false }); });
    ticket(slide(t, a + .1), money(lerp(0, 7838, k)), over ? 'FLOOR IS FULL' : 'IN THE BEDROOM', { head: 'PENNIES', t, bad: over, kick: pulse(t, n8, .35) }); });
  // the room below. One penny finds the tea
  sh(be, 5, (t, tt, a, b) => { const z = ln(4)[1], dr = z + .12, hit = dr + .24; ck(t, [[a, 960, 300, 1.35], [say(4, 'weight'), 960, 480, 1.12], [z, 980, 560, 1.25], [b, 1000, 640, 1.6]], () => {
    LIVING(); const g = .35 + .65 * go(tt, a, z) + spring(tt, z, 4, 30) * .08, sag = u => 130 * g * Math.exp(-u * u * 3.2);
    const cl = Array.from({ length: 25 }, (_, i) => { const u = i / 12 - 1; return [960 + u * 1300, 150 + sag(u)]; }); shape([[-340, -100], [2260, -100], ...cl.reverse()], '#efe2c4', { line: 10, sm: false, dot: { a: .4, g0: .45, dir: [0, 1] } });
    const cy = 150 + sag(.05); for (const [m, n] of [[-1, 9], [1, 4]]) line([[960 + m * 30, cy - 24], [960 + m * 90, cy - 56 + n], [960 + m * 140, cy - 30], [960 + m * 230, cy - 74]], 7 * seg(tt, a + .4, z), C.ink, { sm: false }); for (let i = 0; i < 6; i++) { const q = (tt * .9 + i / 6) % 1; X.save(); X.globalAlpha *= (1 - q) * .8; ell(840 + i * 60, cy + q * 330, 6, 6, '#cbb98f', { line: 2 }); X.restore(); }
    const lx = 620, ly = 150 + sag((lx - 960) / 1300); at(lx, ly, 1, Math.sin(tt * 4) * 7, () => { line([[0, 0], [0, 120]], 6); glow(0, 160, 200, '255,222,140', .5); shape([[-30, 110], [30, 110], [74, 170], [-74, 170]], '#ffe7a6', { line: 6, dot: { a: .3 } }); });
    sofa(1000, 960, 1.35, I.green, () => { const p = act([[a, { lid: .3, ly: 0, lx: .3, m: 'flat', by: 0 }, .01], [a + .5, { ly: -.9, lid: .1, by: 8 }, .25], [hit + .05, { ly: .9, lid: .1, by: 12, m: 'o' }, .1], [hit + .5, { ly: 0, lx: 0, lid: .55, by: 0, m: 'flat' }, .2]], tt); folk(3, 0, 20, 1.02, { lx: p.lx, ly: p.ly, lid: p.lid, by: p.by, m: p.m, d: 1, legs: 0, L: [-60, -170], lh: 'fist', R: [92, -196], rh: 'grip', top: (n, f) => { at(f[0][0] + 16, f[0][1] + 26, 1, 0, () => mug(0, 0, 1)); refinger(f, CROWD[3].skin); } }, tt); });
    const mx = 1146, my = 640; if (tt > dr && tt < hit) cent(mx, lerp(cy, my, Math.pow(seg(tt, dr, hit), 2)), 20, tt * 500, { flip: .6 }); const s = seg(tt, hit, hit + .4); if (s > 0 && s < 1) for (let i = 0; i < 7; i++) { const u = (i - 3) * 26; ell(mx + u * s * 2, my - 90 * Math.sin(s * Math.PI) * (1 - Math.abs(i - 3) * .15) + s * 40, 10, 12, '#8a5a34', { line: 4 }); }
    at(230, 1160, 1.7, 0, () => plantP(0, 0, 1.1, tt)); }); }); }

// 5 one truck is not enough
{ const we = say(5, 'weigh') - .1, th = say(5, 'and') < say(5, 'that') ? say(5, 'that') - .1 : say(5, 'that');
  sh(5, we, (t, tt, a, b) => { const tr = say(5, 'truck'), fo = say(5, 'forty'), k = go(tt, fo - .35, b - .3); ck(t, [[a, 700, 650, 1.35], [tr, 940, 680, 1.12], [b, 1000, 720, 1.12]], () => {
    STREET(); const s = k + spring(tt, b - .3, 6, 30) * .1, hh = Math.max(.02, k);
    truck(1130, 1045, 1.05, s, tt, { load: () => { X.save(); X.beginPath(); X.rect(-420, -600, 840, 606); X.clip(); at(0, 6, [1, hh], 0, () => heap(0, 0, 740, 260, 14)); X.restore(); }, who: () => folk(4, 385, 0, .62, { d: 1, legs: 0, noArms: 1, lid: k > .5 ? 0 : .4, m: k > .5 ? 'o' : 'flat' }, tt) }); rain(tt, fo - .35, b - .5, 720, 1200, 800, 15, 30);
    shadow(380, 1040, 130); yo(act([[a, { m: 'grin', h: .5, lx: .7, lid: .2, by: 6 }, .01], [tr, { tilt: 6, m: 'smirk' }, .2], [fo + .9, { m: 'wob', lid: 0, by: 14, tilt: -4 }, .2]], tt, { x: 380, y: 1040, s: 1.12, L: [300, 830], lh: 'fist', R: [530, 800 - 50 * pulse(tt, tr, .35)], rh: 'open' }), tt); }); });
  // the dial
  sh(we, th, (t, tt, a, b) => { const e = say(5, 'tons'), k = eout(seg(tt, a + .1, e)), v = 110 * k, an = q => -120 + q * 2; push(t, a, b, 960, 540, 1.0, 1.12, () => {
    X.fillStyle = I.sage; X.fillRect(-300, -100, 2600, 1400); rays(960, 560, 18, '#aabf9d', .8, 0, 1600); const sh1 = tt > a + .5 ? Math.sin(tt * 60) * 4 * k : 0; at(960 + sh1, 540, 1, 0, () => { rect(-90, 380, 180, 260, I.steel, { line: 9, dot: { a: .4 } }); ell(0, 0, 450, 450, I.red, { line: 12, dot: { a: .4, g0: .5 } }); ell(0, 0, 392, 392, C.paper, { line: 8 });
      X.save(); X.beginPath(); X.arc(0, 0, 360, rad(an(40) - 90), rad(an(120) - 90)); X.lineWidth = 34; X.strokeStyle = '#e9a48c'; X.stroke(); X.restore(); for (let q = 0; q <= 120; q += 5) at(0, 0, 1, an(q), () => rect(-4, -374, 8, q % 20 ? 22 : 44, C.ink, { line: 0, off: 0 })); for (let q = 0; q <= 120; q += 20) { const r = rad(an(q) - 90); text(String(q), Math.cos(r) * 288, Math.sin(r) * 288, 60, q > 40 ? I.red : C.ink); } text('TONS', 0, 130, 74, C.ink, { ls: 6 }); sign(0, 222, 330, 66, 'LIMIT 40', { fill: C.must, size: 50 });
      at(0, 0, 1, an(v) + spring(tt, e, 4, 34) * 8, () => shape([[-15, 50], [15, 50], [5, -330], [-5, -330]], C.ink, { line: 0, sm: false })); ell(0, 0, 36, 36, I.steel, { line: 7 }); });
    for (let i = 0; i < 5; i++) { const s = seg(tt, e + i * .03, e + .6); if (s > 0 && s < 1) at(960 + (i - 2) * 190 * (1 + s), 180 - 260 * Math.sin(s * 3) + s * 300, 1, s * 400, () => { ell(0, 0, 18, 18, I.steel, { line: 5 }); line([[-9, 0], [9, 0]], 4); }); }
    folk(4, 270, 1250, 1.5, { d: 1, lx: .8, ly: -.7, lid: 0, by: 12, m: 'o', legs: 0 }, tt); }); });
  // three trucks, one lost penny
  sh(th, 6, (t, tt, a, b) => { const T = say(5, 'three'); ck(t, [[a, 1150, 860, 1.65], [T, 960, 720, 1.12], [b, 830, 800, 1.42]], () => {
    STREET(); const v = q => (tt - a) * 330 + q; for (let i = 0; i < 3; i++) { const x = v(1080 - i * 640), bob = Math.abs(Math.sin(tt * 7 + i * 1.3)) * .12; truck(x, 1040, .56, .85 + bob, tt, { roll: 1, load: () => { X.save(); X.beginPath(); X.rect(-420, -400, 840, 406); X.clip(); at(0, 6, 1, 0, () => heap(0, 0, 740, 120, 14)); X.restore(); }, who: () => folk([4, 5, 7][i], 385, 0, .62, { d: 1, legs: 0, noArms: 1, lid: .5 }, tt) }); for (let j = 0; j < 3; j++) { const q = (tt * 1.6 + j / 3) % 1; X.save(); X.globalAlpha *= (1 - q) * .7; ell(x + 158 - q * 120, 770 - q * 90, 14 + q * 26, 12 + q * 20, '#b9b0a0', { line: 4 }); X.restore(); } }
    const c = v(-560), px = c + 250, hop = Math.abs(Math.sin(tt * 8)); cent(px, 1092 - hop * 60, 22, tt * 500); shadow(px, 1118, 22); shadow(c, 1130, 100); yo({ ...walk(tt, 2.1, 70), x: c, y: 1128, s: .86, h: .7, lx: .8, ly: .6, m: 'yell', lid: 0, by: 12, lean: 34, R: [c + 160, 900 + hop * 20], rh: 'open' }, tt); }); }); }
