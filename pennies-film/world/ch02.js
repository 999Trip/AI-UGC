// lines 6 to 11 are not drawn yet: every line shows a card
'use strict';
for (let n = 6; n <= LN.length; n++) sh(n, n + 1, (t, tt, a, b) => { X.fillStyle = C.cream; X.fillRect(0, 0, W, H); const w = WD.filter(q => q[1] >= ln(n)[0] - .02 && q[1] < ln(n)[1]).map(q => q[0]); text('LINE ' + n, 960, 150, 70, C.coral); for (let i = 0; i * 6 < w.length; i++) text(w.slice(i * 6, i * 6 + 6).join(' '), 960, 330 + i * 110, 84, C.ink, { font: 'Pen' }); });
