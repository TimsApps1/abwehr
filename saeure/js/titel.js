// Titelschriftzug: Aus SÄUREREST ätzt sich das Wort SÄURE weg. Was bleibt, ist der REST.
window.SR = window.SR || {};
(function () {
  'use strict';
  function rauschfeld(w, h) { // geglättetes Zufallsfeld aus vier Größen
    var f = new Float32Array(w * h), s, a, gx, gy, i, j, x, y, t, u, k = 0, ga = [[46, 0.5], [20, 0.28], [9, 0.15], [4, 0.07]];
    ga.forEach(function (o) { s = o[0]; gx = Math.ceil(w / s) + 2; gy = Math.ceil(h / s) + 2; a = new Float32Array(gx * gy); for (i = 0; i < a.length; i++) a[i] = Math.random(); for (y = 0; y < h; y++) for (x = 0; x < w; x++) { i = (x / s) | 0; j = (y / s) | 0; t = x / s - i; u = y / s - j; t = t * t * (3 - 2 * t); u = u * u * (3 - 2 * u); k = i + j * gx; f[x + y * w] += o[1] * ((a[k] * (1 - t) + a[k + 1] * t) * (1 - u) + (a[k + gx] * (1 - t) + a[k + gx + 1] * t) * u); } });
    return f;
  }
  SR.titel = function (c) {
    var los = function () {
      var W = Math.min(1100, Math.round((c.clientWidth || 600) * Math.min(window.devicePixelRatio || 1, 2))), H = Math.round(W * 250 / 900), g = c.getContext('2d'), m = document.createElement('canvas'), q = m.getContext('2d'), gr, b1, b2, x0; c.width = W; c.height = H; m.width = W; m.height = H;
      gr = H * 0.84; function setze() { q.font = '900 ' + gr + 'px Schild,"Arial Narrow",Impact,sans-serif'; b1 = q.measureText('SÄURE').width; b2 = q.measureText('REST').width; } setze(); while (b1 + b2 > W * 0.985) { gr *= 0.985; setze(); }
      q.textBaseline = 'alphabetic'; q.fillStyle = '#fff'; q.fillText('SÄURE', W * 0.004, H * 0.93); var id = q.getImageData(0, 0, Math.ceil(b1 + W * 0.01), H), A = id.data, w = id.width, h = H, n = rauschfeld(w, h), out = g.createImageData(w, h), O = out.data, i, x, y; x0 = W * 0.004 + b1;
      for (y = 0; y < h; y++) for (x = 0; x < w; x++) n[x + y * w] = n[x + y * w] * 0.78 + (y / h) * 0.30; // oben zuerst
      // Die Punkte vom Ä bleiben stehen, sonst liest man SAURE
      var kap = h; for (y = 0; y < h && kap === h; y++) for (x = 0; x < w * 0.16; x++) if (A[(x + y * w) * 4 + 3] > 128) { kap = y; break; } for (y = 0; y < kap - 1; y++) for (x = 0; x < w; x++) n[x + y * w] = 9;
      var blasen = [], t0 = null, ende = 0.455;
      function bild(s, t) {
        for (i = 0; i < w * h; i++) { var a = A[i * 4 + 3], d = n[i] - s, k = i * 4; if (!a) { O[k + 3] = 0; continue; } if (d < 0) { O[k] = 255; O[k + 1] = 63; O[k + 2] = 104; O[k + 3] = a * 0.085; } else if (d < 0.035) { O[k] = 255; O[k + 1] = 214; O[k + 2] = 222; O[k + 3] = a; } else if (d < 0.085) { O[k] = 255; O[k + 1] = 92; O[k + 2] = 126; O[k + 3] = a; } else { O[k] = 236; O[k + 1] = 40; O[k + 2] = 82; O[k + 3] = a; } }
        g.clearRect(0, 0, W, H); g.putImageData(out, 0, 0); g.font = '900 ' + gr + 'px Schild,"Arial Narrow",Impact,sans-serif'; g.textBaseline = 'alphabetic'; g.fillStyle = '#f2e9da'; g.fillText('REST', x0, H * 0.93);
        for (var j = blasen.length - 1; j >= 0; j--) { var b = blasen[j]; b.y -= b.v; b.x += Math.sin(t * 6 + b.p) * 0.5; b.l -= 0.02; if (b.l <= 0) { blasen.splice(j, 1); continue; } g.beginPath(); g.arc(b.x, b.y, b.r, 0, 6.3); g.strokeStyle = 'rgba(255,190,204,' + b.l * 0.8 + ')'; g.lineWidth = Math.max(1, W / 700); g.stroke(); }
      }
      if (SR.ruhig) { bild(ende, 0); return; }
      bild(0, 0); var ab = SR.uhr.an(function (dt, t) {
        if (!document.body.contains(c) || SR.wo() !== 'start') { bild(ende, 0); ab(); return; } if (t0 === null) t0 = t; var z = t - t0 - 0.7; if (z < 0) return; var s = ende * (1 - Math.pow(1 - Math.min(1, z / 4.6), 2.2));
        if (z < 5.2) for (var j = 0; j < 3; j++) { x = (Math.random() * w) | 0; y = (Math.random() * h) | 0; i = x + y * w; if (A[i * 4 + 3] > 128 && Math.abs(n[i] - s) < 0.03) blasen.push({ x: x, y: y, r: W * (0.002 + Math.random() * 0.006), v: H * 0.004 + Math.random() * H * 0.006, l: 1, p: Math.random() * 6 }); }
        bild(s, t); if (z > 7) ab();
      });
    };
    if (document.fonts && document.fonts.load) document.fonts.load('900 100px Schild', 'SÄUREREST').then(los, los); else los();
  };
})();
