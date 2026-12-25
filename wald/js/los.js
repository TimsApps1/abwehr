/* Wildwuchs · Start. Ein Link mit ?block=kette öffnet gleich den Themenblock, ?code=12345 tritt der Klasse bei. */
(function () {
  'use strict';
  var WW = window.WW, s = WW.stand(), q = {}; location.search.slice(1).split('&').forEach(function (p) { var x = p.split('='); q[x[0]] = decodeURIComponent(x[1] || ''); });
  WW.ton(s.ton === true);
  setTimeout(function () { Object.keys(WW.KARTEN).forEach(function (k, i) { setTimeout(function () { new Image().src = WW.bild(k, true); }, i * 60); }); }, 1500);
  var c = (q.code || '').replace(/\D/g, '');
  if (s.code && s.name && (c === s.code || (!c && !q.block)) && WW.klasseWeiter && WW.klasseWeiter()) { /* wieder dabei */ }
  else if (c && WW.beitreten) WW.beitreten(c); else if (q.block && WW.BL[q.block]) WW.block(q.block); else WW.start();
})();
