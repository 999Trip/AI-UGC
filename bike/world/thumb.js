// the YouTube thumbnail. One still picture, drawn by tools/thumb.py. Not part of the film
window.thumb = () => {
  X.fillStyle = '#ffd36b'; X.fillRect(0, 0, 1920, 1080); rays(620, 560, 24, '#ffb43c', .85, .1);
  rect(-40, 960, 2000, 200, '#9b6233', { line: 13 });
  // the cable from the bike to the toaster
  line([[640, 1130], [900, 1050], [1060, 1010], [1110, 940]], 26, C.ink, { sm: true }); line([[640, 1130], [900, 1050], [1060, 1010], [1110, 940]], 14, I.red, { sm: true });
  toastr(1330, 985, 2.5, { pop: .55, k: 0, hot: 0 });
  // him, soaked
  at(560, 2010, 2.6, 0, () => { bikeB(.1, { c: I.red }); yo({ x: -60, y: -140, s: 1, h: .35, lx: .7, ly: .1, lid: 0, by: 14, m: 'yell', lean: 30, L: [134, -450], R: [156, -452], lh: 'grip', rh: 'grip' }, 1); });
  for (const [x, y, s, r] of [[120, 330, 3.2, 20], [180, 560, 2.4, 10], [800, 210, 3, -20], [860, 420, 2.4, -12], [90, 120, 2.2, 24], [380, 60, 2, 5]]) at(x, y, s, r, () => shape([[0, -20], [6, -7], [11, 4], [7, 12], [0, 15], [-7, 12], [-11, 4], [-6, -7]], '#e6f6ff', { sm: true, line: 4 }));
  text('8 HOURS', 1390, 170, 212, C.paper, { stroke: C.ink, sw: 46, rot: -4 });
  text('11 CENTS', 1380, 420, 268, '#ff5a3c', { stroke: C.ink, sw: 52, rot: -4 });
};
