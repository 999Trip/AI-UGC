// The tall version: 1080 x 1920. Title on top, the film in the middle (1080 wide, 1230 high) with captions along its foot, and the tunnel growing underneath
'use strict';
const PT = 318, PH = 1232, WT = -88; // panel top, panel height, and which film line sits at the panel top
// camera across the wide picture, one path per shot of the film: shot number -> [second in the shot, middle x, zoom, y shift]
const PAN = {
  0: [[0, 850], [2.6, 960]], 1: [[0, 700, 1.08, 34], [1.0, 720, 1.08, 34], [2.4, 1230, 1.08, 34]], 6: [[0, 800]], 7: [[0, 1420, 1.08, 34], [.9, 1300, 1.08, 34]], 8: [[0, 1080], [3.5, 1040]],
  16: [[0, 800], [1.6, 830]], 17: [[0, 850]], 18: [[0, 860], [4, 1010]], 27: [[0, 850, 1.03, -6], [1.5, 1060, 1.03, -6]], 28: [[0, 930]], 29: [[0, 1200], [2.4, 1190], [4.2, 1090]],
  86: [[0, 940]], 88: [[0, 970, 1.05, 24]], 89: [[0, 1290]], 103: [[0, 1000], [2.4, 1075]], 104: [[0, 800], [2.5, 790], [3.4, 800, .9], [4.8, 815, .7]],
  105: [[0, 1040]], 106: [[0, 1085]], 107: [[0, 1000]],
};
paperPass = () => {}; // the film's own finish is for a wide page; the tall one is below
let PX = 540, TK = 0; // counters hang at the right of the tall picture, or TK further left
{ const old = ticket; ticket = (k, v, s, o) => { X.save(); X.translate(PX - 1315 - TK, 0); old(k, v, s, o); X.restore(); }; }
const camX = (i, u) => { const K = PAN[i] || [[0, 960]]; let a = K[0], b = a; for (const q of K) { if (q[0] <= u) a = b = q; else { b = q; break; } } const k = a === b ? 0 : ease((u - a[0]) / (b[0] - a[0])); return [lerp(a[1], b[1], k), lerp(a[2] || 1, b[2] || 1, k), lerp(a[3] || 0, b[3] || 0, k)]; };
const finish = fr => { const g = cached('grainT', 1024, 1024, () => { const im = X.createImageData(1024, 1024), r = R(5); for (let i = 0; i < im.data.length; i += 4) { const v = 118 + r() * 22; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } X.putImageData(im, 0, 0); });
  X.save(); X.globalCompositeOperation = 'overlay'; X.globalAlpha = .5; const k = Math.floor(fr / 3), ox = Math.floor(hsh(k, 1) * 900), oy = Math.floor(hsh(k, 2) * 900); for (let x = -ox; x < 1080; x += 1024) for (let y = -oy; y < 1920; y += 1024) X.drawImage(g, x, y); X.restore(); };
const FOOT = PT + PH; window.CAPS = CAP; const LINES = LNS;
const band = () => X.drawImage(cached('band', 1080, 1920, () => { X.fillStyle = '#ffdf9a'; X.fillRect(0, 0, 1080, 1920); rays(540, 220, 26, '#ffc65c', .7, .1, 1400); X.fillStyle = '#b06f3f'; X.fillRect(0, FOOT, 1080, 400); for (let i = 0; i < 40; i++) ell(hsh(i, 2) * 1080, FOOT + 24 + hsh(i, 3) * 340, 8 + hsh(i, 4) * 17, 6 + hsh(i, 5) * 10, ['#d9a066', '#8a5836'][i & 1], { line: 5 }); }), 0, 0);
// his tunnel under the film: it grows from the first second to the last, and never gets to the sign
const under = (t, tt) => { const x = lerp(150, 700, t / LEN), y = FOOT + 62; rrect(-60, y, x + 60, 150, 26, '#3a2114', { line: 9 }); const up = (tt * 3) % 1 > .5; X.save(); X.beginPath(); X.rect(0, y + 4, x - 5, 142); X.clip(); glow(x - 70, y + 50, 190, '255,206,110', .5); yo({ x: x - 78, y: y + 146, s: .25, h: .5, lx: .7, m: 'flat', L: [x - 60, up ? y + 82 : y + 100], R: [x - 45, up ? y + 74 : y + 104], lh: 'fist', rh: 'fist' }, tt); X.restore();
  sign(950, y + 72, 190, 92, 'WORK', { size: 64 }); };
const caption = (t, cold) => { let c = null, e = 1e9; const CAP = cold ? CCAP : window.CAPS, LNS = cold ? [[.14, 1.4]] : LINES; for (let i = 0; i < CAP.length; i++) if (t >= CAP[i][0][1] - .06) { c = CAP[i]; e = i + 1 < CAP.length ? CAP[i + 1][0][1] : 1e9; } if (!c) return; const a0 = c[0][1], lnE = LNS.find(l => a0 >= l[0] - .05 && a0 <= l[1] + .05)[1]; if (t > Math.min(e, lnE + .35)) return;
  const s = c.map(q => q[0]), z = 104; X.save(); X.font = z + 'px "Sign"'; X.letterSpacing = '2px'; const sp = 30, w = s.map(q => X.measureText(q).width), tot = w.reduce((p, q) => p + q, 0) + sp * (s.length - 1), f = Math.min(1, 850 / tot), pp = back(seg(t, a0 - .06, a0 + .12)); X.restore();
  at(530, 1462, f * lerp(.8, 1, pp), 0, () => { let x = -tot / 2; const P = s.map((q, i) => { const r = [q, x + w[i] / 2]; x += w[i] + sp; return r; }); for (const [q, u] of P) text(q, u, 0, z, C.ink, { stroke: C.ink, sw: 30, ls: 2 }); P.forEach(([q, u], i) => { const a = c[i][1], b = i + 1 < c.length ? c[i + 1][1] : 1e9; text(q, u, 0, z, t >= a - .04 && t < b - .04 ? '#ffb42e' : C.paper, { ls: 2 }); }); }); };
const TITLE = t => { const z = LNS[LNS.length - 1][0] - .1, k = go(t, z, z + .4), o = { stroke: C.ink, sw: 26, ls: 2, rot: -1.5 };
  if (k < 1) at(540, -340 * k, 1, 0, () => { text('COULD YOU DIG', 0, 142, 104, C.paper, o); text('A TUNNEL TO WORK?', 0, 248, 104, '#ffb42e', { ...o, sw: 30 }); });
  if (k > 0) at(540, -340 * (1 - k), 1, 0, () => { text('DOES HE GET THERE?', 0, 142, 96, C.paper, o); text('FULL FILM ON THE CHANNEL', 0, 246, 78, '#ffb42e', { ...o, sw: 28 }); }); };
window.HOLE = null; // a test colour behind the film, to find uncovered edges
window.SHOTAT = f => { const s = [...SEG].reverse().find(q => f >= q[0]), t = (s[1] + f - s[0]) / 24; return [s, t, S.findIndex(q => t + 1e-6 >= q[0] && t < q[1] - 1e-6)]; };
const COLD = 60, CCAP = [[['YOU', .14], ['WERE', .3], ['TRYING', .45]], [['TO', .85], ['GET', .95], ['TO', 1.08], ['WORK', 1.18]]]; // the opening clip in front: the dentist's floor
const body = f => { const cold = f < COLD, f0 = f; if (!cold) f -= COLD; const st = f / 24, [, t, i] = cold ? [0, (8476 + Math.round(f * (f < 34 ? 1 : 1.35))) / 24, 89] : SHOTAT(f); X = ctx; X.setTransform(SS, 0, 0, SS, 0, 0); X.globalAlpha = 1; BOIL = 0; band();
  const q = ease(clamp(f0 / 24)), [cx, z, dy] = cold ? [1270, lerp(1.02, 1.2, q), lerp(0, -40, q)] : camX(i, t - S[i][0]), ff = Math.round(t * 24), tt = Math.floor(ff / 2) / 12; PX = cx; TK = 0; under(cold ? 0 : st, Math.floor(f / 2) / 12); X.save(); X.beginPath(); X.rect(0, PT, 1080, PH); X.clip(); X.fillStyle = HOLE || '#17111a'; X.fillRect(0, PT, 1080, PH); X.translate(540, PT - WT + 540); X.scale(z, z); X.translate(-cx, -540 + dy); S[i][2](t, tt, ff); X.restore();
  line([[-20, PT], [1100, PT]], 12, C.ink, { rough: 1 }); line([[-20, FOOT], [1100, FOOT]], 12, C.ink, { rough: 1 }); TITLE(cold ? 0 : st); caption(st, cold); finish(f0); };
window.draw = body;
window.frame = f => { draw(f); return cv.toDataURL('image/jpeg', .95); };
