// The tall version: 1080 x 1920. Title on top, the film in the middle (1080 wide, 1230 high), captions along its foot
'use strict';
const PT = 318, PH = 1232, WT = -88; // panel top, panel height, and which film line sits at the panel top
// camera across the wide picture, one path per shot: [second in the shot, middle x, zoom, y shift]
const PAN = [
  [[0, 1010], [1.8, 930]], [[0, 960], [2.2, 990], [4.1, 1040]], [[0, 1160], [2.2, 1040]], [[0, 1296]],
  [[0, 1090], [1.9, 1060], [2.9, 770]], [[0, 690], [3.8, 625]], [[0, 1080], [3.9, 1250]], [[0, 1010, 1, -26], [3.6, 960]],
  [[0, 600, 1.06, 30], [.9, 640, 1.06, 30], [1.7, 1120, 1.06, 30], [3.1, 960, 1.06, 34]], [[0, 966]], [[0, 960, 1.06, 34], [1.4, 960, 1.06, 34], [2.1, 560, 1.06, 34]], [[0, 1240]],
  [[0, 1270], [1.6, 1230], [2.4, 860]], [[0, 1180]], [[0, 1130]], [[0, 790], [1.8, 880]],
  [[0, 850, .88, 72], [4.7, 805, .88, 72]], [[0, 1065, .88, 72], [1.8, 900, .94, 50]], [[0, 940], [.55, 900], [1.05, 560]], [[0, 900], [1.0, 1000], [2.2, 1380]],
  [[0, 865], [2.0, 880], [4.3, 1110]], [[0, 900], [6, 950]],
];
paperPass = () => {}; // the film's own finish is for a wide page; the tall one is below
let PX = 540, TK = 0; // counters hang at the right of the tall picture, or TK further left
{ const old = ticket; ticket = (k, v, s, o) => { X.save(); X.translate(PX - 1305 - TK, 0); old(k, v, s, o); X.restore(); }; }
const camX = (i, u) => { const K = PAN[i]; let a = K[0], b = a; for (const q of K) { if (q[0] <= u) a = b = q; else { b = q; break; } } const k = a === b ? 0 : ease((u - a[0]) / (b[0] - a[0])); return [lerp(a[1], b[1], k), lerp(a[2] || 1, b[2] || 1, k), lerp(a[3] || 0, b[3] || 0, k)]; };
const finish = fr => { const g = cached('grainT', 1024, 1024, () => { const im = X.createImageData(1024, 1024), r = R(5); for (let i = 0; i < im.data.length; i += 4) { const v = 118 + r() * 22; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } X.putImageData(im, 0, 0); });
  X.save(); X.globalCompositeOperation = 'overlay'; X.globalAlpha = .5; const k = Math.floor(fr / 3), ox = Math.floor(hsh(k, 1) * 900), oy = Math.floor(hsh(k, 2) * 900); for (let x = -ox; x < 1080; x += 1024) for (let y = -oy; y < 1920; y += 1024) X.drawImage(g, x, y); X.restore(); };
const band = () => X.drawImage(cached('band', 1080, 1920, () => { X.fillStyle = '#ffdf9a'; X.fillRect(0, 0, 1080, 1920); rays(540, 220, 26, '#ffc65c', .7, .1, 1400); X.save(); X.beginPath(); X.rect(0, PT + PH, 1080, 500); X.clip(); X.fillStyle = COP2; X.fillRect(0, PT + PH, 1080, 500); heap(540, 2560, 3400, 1010, 34, 3); X.restore(); }), 0, 0);
const caption = t => { let c = null, e = 0; for (let i = 0; i < CAP.length; i++) { const a = WD[CAP[i][0][0]][1]; if (t >= a - .06) { c = CAP[i]; e = i + 1 < CAP.length ? WD[CAP[i + 1][0][0]][1] : 1e9; } } if (!c) return; const a0 = WD[c[0][0]][1], ei = c[c.length - 1][0], lnE = LN.find(l => a0 >= l[0] - .03 && a0 <= l[1])[1]; if (t > Math.min(e, Math.max(lnE, 0) + .35)) return;
  const s = c.map(q => q[1]), z = 104; X.save(); X.font = z + 'px "Sign"'; X.letterSpacing = '2px'; const sp = 30, w = s.map(q => X.measureText(q).width), tot = w.reduce((p, q) => p + q, 0) + sp * (s.length - 1), f = Math.min(1, 850 / tot), pop = back(seg(t, a0 - .06, a0 + .12)); X.restore();
  at(530, 1462, f * lerp(.8, 1, pop), 0, () => { let x = -tot / 2; const P = s.map((q, i) => { const r = [q, x + w[i] / 2]; x += w[i] + sp; return r; }); for (const [q, u] of P) text(q, u, 0, z, C.ink, { stroke: C.ink, sw: 30, ls: 2 }); P.forEach(([q, u], i) => { const a = WD[c[i][0]][1], b = i + 1 < c.length ? WD[c[i + 1][0]][1] : 1e9; text(q, u, 0, z, t >= a - .04 && t < b - .04 ? '#ff9a4d' : C.paper, { ls: 2 }); }); }); };
const TITLE = t => { const k = go(t, 67.2, 67.6), o = { stroke: C.ink, sw: 26, ls: 2 };
  if (k < 1) at(540, -340 * k, 1, 0, () => { text('CAN YOU BUY A HOUSE', 0, 146, 88, C.paper, { ...o, rot: -1.5 }); text('IN PENNIES?', 0, 246, 112, '#ff9a4d', { ...o, sw: 30, rot: -1.5 }); });
  if (k > 0) at(540, -340 * (1 - k), 1, 0, () => { text('THE FULL 5 MINUTES', 0, 146, 88, C.paper, { ...o, rot: -1.5 }); text('IS ON THE CHANNEL', 0, 246, 96, '#ff9a4d', { ...o, sw: 30, rot: -1.5 }); }); };
window.HOLE = null; // a test colour behind the film, to find uncovered edges
window.draw = f => { const t = f / 24, i = S.findIndex(q => t >= q[0] && t < q[1]); X = ctx; X.setTransform(SS, 0, 0, SS, 0, 0); X.globalAlpha = 1; BOIL = 0; band();
  const [cx, z, dy] = camX(i, t - S[i][0]); PX = cx; TK = i === 14 ? 610 : i === 5 ? 620 : 0; X.save(); X.beginPath(); X.rect(0, PT, 1080, PH); X.clip(); X.fillStyle = HOLE || '#17111a'; X.fillRect(0, PT, 1080, PH); X.translate(540, PT - WT + 540); X.scale(z, z); X.translate(-cx, -540 + dy); const tt = Math.floor(f / 2) / 12; S[i][2](t, tt, f); X.restore();
  line([[-20, PT], [1100, PT]], 12, C.ink, { rough: 1 }); line([[-20, PT + PH], [1100, PT + PH]], 12, C.ink, { rough: 1 }); TITLE(t); caption(t); finish(f); };
window.frame = f => { draw(f); return cv.toDataURL('image/jpeg', .95); };
