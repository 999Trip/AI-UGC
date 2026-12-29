// the YouTube thumbnail. One still picture, drawn by tools/thumb.py. Not part of the film
window.thumb = () => {
  X.fillStyle = '#ffdf9a'; X.fillRect(0, 0, 1920, 1080); rays(1400, 560, 22, '#ffc65c', .75, .1); glow(1400, 480, 720, '255,250,220', .85);
  // falling pennies, behind the hero
  for (const [x, y, r, a, f] of [[1800, 170, 62, -20, .8], [1010, 70, 38, 40, .5], [1840, 520, 46, 10, .7], [90, 640, 50, -30, .65]]) cent(x, y, r, a, { flip: f });
  yo({ x: 1420, y: 1640, s: 2.6, legs: 0, h: -.15, lx: -.55, ly: .15, lid: 0, by: 16, m: 'wob', tilt: -5, L: [1250, 1180], lh: 'fist', R: [1590, 1180], rh: 'fist' }, 1);
  heap(1400, 1330, 2900, 560, 42, 3);
  hand('grip', 1150, 822, 90, 2.5, C.B2, C.B0, 1, 9); hand('grip', 1690, 822, 90, 2.5, C.B2, C.B0, -1, 9);
  text('40,000,000', 545, 270, 222, C.paper, { stroke: C.ink, sw: 44, rot: -4 });
  text('PENNIES', 500, 490, 190, '#ff9a4d', { stroke: C.ink, sw: 44, rot: -4 });
};
