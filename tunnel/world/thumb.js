// the YouTube thumbnail. One still picture, drawn by tools/thumb.py. Not part of the film
window.thumb = () => {
  // above: the traffic he is trying to avoid
  X.fillStyle = '#ffdf9a'; X.fillRect(0, 0, 1920, 330); rays(960, 300, 22, '#ffc65c', .75, .1);
  rect(-40, 262, 2000, 70, '#8c857b', { line: 11 });
  [[150, I.red], [590, I.yel], [1030, I.sage], [1470, C.coral], [1910, I.red]].forEach(([x, c], i) => bigcar(x, 306, .5, c, () => folk([1, 4, 5, 2, 3][i], 30, [60, 60, 60, -40, 60][i], [.72, .78, .74, .95, .74][i], { legs: 0, d: 1, lid: .55, m: 'flat' }, 1), 0));
  // below: the ground, and the tunnel with one lamp
  X.fillStyle = '#b06f3f'; X.fillRect(0, 330, 1920, 760); line([[-20, 332], [1940, 332]], 13, C.ink);
  for (let i = 0; i < 46; i++) ell(hsh(i, 2) * 1920, 360 + hsh(i, 3) * 710, 9 + hsh(i, 4) * 20, 7 + hsh(i, 5) * 12, ['#d9a066', '#8a5836'][i & 1], { line: 5 });
  shape([[-40, 440], [500, 420], [1100, 436], [1660, 410], [1770, 560], [1750, 800], [1790, 1120], [-40, 1120]], '#3a2114', { sm: true, line: 16 });
  glow(1180, 700, 800, '255,206,110', .62);
  // him, much too pleased
  yo({ x: 1240, y: 1660, s: 2.55, legs: 0, h: .3, lx: -.35, ly: -.1, lid: 0, by: 16, m: 'grin', tilt: -6, L: [1010, 1120], lh: 'fist', R: [1610, 850], rh: 'grip' }, 1, { top: (l, r) => { at(r[0][0], r[0][1], 1, -76, () => shovel(8, 0, 1.12, 1)); refinger(r); } });
  for (const [x, y, r, i] of [[1560, 480, 34, 1], [1010, 500, 26, 4], [1690, 760, 26, 2], [840, 560, 20, 5]]) lump(x, y, r, i);
  text('2 MILES', 470, 600, 262, C.paper, { stroke: C.ink, sw: 48, rot: -4 });
  text('BY HAND', 450, 832, 190, '#ffb42e', { stroke: C.ink, sw: 44, rot: -4 });
};
