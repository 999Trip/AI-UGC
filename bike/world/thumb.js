// the YouTube thumbnail. One still picture, drawn by tools/thumb.py. Not part of the film
window.thumb = () => {
  X.fillStyle = '#ffd36b'; X.fillRect(0, 0, 1920, 1080); rays(620, 560, 24, '#ffb43c', .85, .1);
  X.save(); X.globalAlpha = .6; ell(1440, 700, 560, 480, '#fff2b8', { line: 0 }); X.restore();
  rect(-40, 950, 2000, 200, '#7fa35a', { line: 13 });
  // the house, all lit up, with its plug in the bike
  house(1440, 985, .84, 1);
  const P = [[640, 1000], [820, 1050], [1010, 1035], [1150, 930]]; line(P, 30, C.ink, { sm: true }); line(P, 17, I.yel, { sm: true });
  // him on the whole bike
  ride(440, 1045, 1.4, .1, { h: .35, lx: .8, ly: 0, lid: 0, by: 14, m: 'yell' }, 1);
  for (const [x, y, s, r] of [[90, 420, 2.8, 20], [110, 620, 2.2, 10], [690, 130, 2.8, -20], [800, 420, 2.4, -12], [150, 200, 2.4, 24]]) at(x, y, s, r, () => shape([[0, -20], [6, -7], [11, 4], [7, 12], [0, 15], [-7, 12], [-11, 4], [-6, -7]], '#e6f6ff', { sm: true, line: 4 }));
  text('$0 BILL?', 1330, 180, 300, C.paper, { stroke: C.ink, sw: 58, rot: -4 });
};
