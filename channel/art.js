// the pictures for the Teaplop Animations channel. Drawn by channel/art.py with the world of pennies-5min
const splash = (x, y, s) => { for (let i = 0; i < 7; i++) { const u = (i - 3) / 3, h = (1 - u * u) * 78 + 26 + (i % 2) * 24; ell(x + u * 96 * s, y - h * s, (9 + (i % 2) * 4) * s, (12 + (i % 2) * 5) * s, '#9a6136', { line: 4 * s }); } };
const cup = (x, y, s) => { splash(x, y - 64 * s, s * .42); cent(x + 2 * s, y - 60 * s, 25 * s, 12); mug(x, y, s); };
// profile: the middle 1080 x 1080 of the page is used, and YouTube cuts it to a circle
window.profile = () => {
  X.fillStyle = '#ffdf9a'; X.fillRect(0, 0, 1920, 1080); rays(960, 560, 22, '#ffc65c', .75, .1); glow(960, 480, 620, '255,250,220', .8);
  yo({ x: 885, y: 1580, s: 2.55, legs: 0, h: .15, lx: .5, ly: .45, lid: 0, by: 12, m: 'grin', tilt: -4, L: [625, 1350], lh: 'fist', R: [1215, 1350], rh: 'fist' }, 1);
  cup(1158, 975, 3.2); hand('grip', 1058, 888, 0, 2.4, C.B2, C.B0, 1, 9);
};
// banner: every screen shows x 380 to 1540, y 381 to 699. Computers show that strip at full width, televisions show it all
window.banner = () => {
  X.fillStyle = '#ffdf9a'; X.fillRect(0, 0, 1920, 1080); rays(960, 540, 30, '#ffc65c', .7, .1); glow(960, 520, 900, '255,250,220', .8);
  for (const [x, y, r, a, f] of [[150, 170, 40, 20, .6], [470, 90, 30, -30, .8], [880, 210, 36, 40, .5], [1240, 100, 32, 10, .7], [1790, 210, 44, -20, .6], [1560, 300, 28, 30, .8], [60, 480, 32, 10, .7], [1870, 520, 34, 60, .6]]) cent(x, y, r, a, { flip: f });
  yo({ x: 505, y: 985, s: .98, legs: 0, h: .4, lx: .8, ly: .2, lid: .05, by: 10, m: 'grin', tilt: -4, L: [405, 850], lh: 'fist', R: [610, 850], rh: 'fist' }, 1);
  cup(1420, 706, 1.95);
  heap(960, 1330, 5600, 655, 34, 3);
  text('TEAPLOP', 965, 492, 184, C.paper, { stroke: C.ink, sw: 34, rot: -2 }); text('ANIMATIONS', 965, 612, 84, '#ff9a4d', { stroke: C.ink, sw: 24, rot: -2, ls: 6 });
};
