/* Wildwuchs · 3D-Wald. Baut Waldinseln aus einfachen Formen: Bäume, Kräuter, Tiere. Benötigt THREE (r128). */
(function () {
  'use strict';
  var WW = window.WW = window.WW || {};
  var T = window.THREE;
  if (!T) { WW.Wald = null; return; }
  var R = 10;                                        // Radius einer Insel

  /* ---------- Formen zusammensetzen ---------- */
  var tmpC = new T.Color(), seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed & 0xfffffff) / 0x10000000; }
  function bau(teile) {
    var pos = [], nor = [], col = [], fl = [];
    teile.forEach(function (t) {
      var g = t.g.index ? t.g.toNonIndexed() : t.g.clone();
      var m = new T.Matrix4().compose(new T.Vector3().fromArray(t.p || [0, 0, 0]), new T.Quaternion().setFromEuler(new T.Euler().fromArray(t.r || [0, 0, 0])), Array.isArray(t.s) ? new T.Vector3().fromArray(t.s) : new T.Vector3().setScalar(t.s || 1));
      g.applyMatrix4(m); g.computeVertexNormals();
      var P = g.attributes.position.array, N = g.attributes.normal.array;
      for (var i = 0; i < P.length; i += 9) {
        tmpC.set(t.c); var v = 1 + (rnd() - .5) * (t.v === undefined ? .16 : t.v);
        for (var k = 0; k < 9; k += 3) {
          pos.push(P[i + k], P[i + k + 1], P[i + k + 2]); nor.push(N[i + k], N[i + k + 1], N[i + k + 2]);
          var h = t.h ? 1 + (P[i + k + 1] - t.h[0]) / t.h[1] : 1;           // nach oben heller
          col.push(tmpC.r * v * h, tmpC.g * v * h, tmpC.b * v * h); fl.push(t.f || 0);
        }
      }
    });
    var o = new T.BufferGeometry();
    o.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    o.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
    o.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    o.setAttribute('flg', new T.Float32BufferAttribute(fl, 1));
    return o;
  }
  // Jahreszeiten: Laubbäume treiben aus, verfärben sich und werden kahl. Fichte und Moos bleiben grün.
  var JZ = 'sommer', LAUB = { fruehling: ['#dcef94', '#d0e884', '#e4f3a4', '#c8e276', '#d6ec8c', '#ebf6b2', '#dff09a'], herbst: ['#e08a2a', '#d2691e', '#eaa53a', '#c4552a', '#d97b25', '#f0b94a', '#e39732'], herbstB: ['#f2cf4a', '#e9bf3a', '#f6da66', '#e0b030', '#efc845', '#f8e27c', '#ecc640'], herbstE: ['#b5722e', '#a56426', '#c08038', '#95581f', '#ad6b2a', '#cb8c44', '#ba7833'] };
  // Krone aus Kugeln: g macht die Form, k sagt, wie weit die Blätter im Frühling schon sind
  function krone(t, l, farben, g, s, dreh, k, pal) { if (JZ === 'winter') return; l.forEach(function (b, i) { var q = JZ === 'fruehling' ? k : 1; t.push({ g: g(b[3] * q), c: JZ === 'sommer' ? farben[i] : (LAUB[JZ === 'herbst' && pal ? pal : JZ])[i % 7], p: b.slice(0, 3), s: s, r: dreh(i) }); }); }
  // kahle Zweige, solange keine oder kaum Blätter da sind
  function zweige(t, y, n, lang, c, weit) { if (JZ !== 'winter' && JZ !== 'fruehling') return; for (var i = 0; i < n; i++) { var a = i * 2.4, k = .45 + (i % 3) * .28, h = lang * (1 - i / n * .35), st = i / n; t.push({ g: cyl(.012, .05, h, 5), c: c, p: [Math.cos(a) * weit * k, y + st * .9 + h * .3, Math.sin(a) * weit * k], r: [Math.sin(a) * k * 1.15, 0, -Math.cos(a) * k * 1.15], v: .06 }); } }
  var ico = function (r) { return new T.IcosahedronGeometry(r, 0); }, ico1 = function (r) { return new T.IcosahedronGeometry(r, 1); };
  var cyl = function (a, b, h, n) { return new T.CylinderGeometry(a, b, h, n || 7); }, cone = function (r, h, n) { return new T.ConeGeometry(r, h, n || 8); };
  var box = function (x, y, z) { return new T.BoxGeometry(x, y, z); }, sph = function (r) { return new T.SphereGeometry(r, 8, 6); };

  var MODELL = {
    fichte: function () {
      var t = [{ g: cyl(.13, .2, 1.1), c: '#6b4a34', p: [0, .5, 0] }], y = 1.05;
      [1.35, 1.15, .95, .72, .46].forEach(function (r, i) { t.push({ g: cone(r, 1.45 - i * .09, 9), c: ['#1c4a3b', '#205341', '#255e49', '#2b6a50', '#357a5b'][i], p: [0, y + .55, 0], r: [0, i * .7, 0] }); if (JZ === 'winter') t.push({ g: cone(r * .74, (1.45 - i * .09) * .62, 9), c: '#f4f9fc', p: [0, y + .55 + (1.45 - i * .09) * .235, 0], r: [0, i * .7 + .2, 0], v: .04 }); y += .78 - i * .03; });
      return bau(t);
    },
    buche: function () {
      var t = [{ g: cyl(.13, .24, 2.6, 8), c: '#9a9b93', p: [0, 1.3, 0], v: .06 }, { g: cyl(.06, .1, 1.3), c: '#9a9b93', p: [.42, 2.5, .1], r: [0, 0, -.7] }, { g: cyl(.06, .1, 1.2), c: '#9a9b93', p: [-.4, 2.45, -.1], r: [0, 0, .7] }];
      zweige(t, 2.3, 16, 1.9, '#9a9b93', .95);
      krone(t, [[0, 4.0, 0, 1.25], [.95, 3.35, .2, .95], [-.95, 3.4, -.15, .98], [.15, 3.3, .95, .9], [-.1, 3.35, -.95, .9], [.45, 4.6, -.3, .72], [-.5, 4.5, .35, .7]], ['#8cc63f', '#79b534', '#9ad14c', '#6fa92f', '#84bf3a', '#a9dc5c', '#97cd49'], ico1, [1, .82, 1], function (i) { return [i, i * 2, 0]; }, .34);
      return bau(t);
    },
    eiche: function () {
      var t = [{ g: cyl(.24, .4, 1.9, 7), c: '#6d5038', p: [0, .95, 0] }, { g: cyl(.1, .17, 1.6), c: '#6d5038', p: [.65, 2.1, 0], r: [0, 0, -.9] }, { g: cyl(.1, .17, 1.6), c: '#6d5038', p: [-.6, 2.1, .2], r: [.2, 0, .85] }];
      zweige(t, 1.8, 15, 1.8, '#6d5038', 1.15);
      krone(t, [[0, 3.2, 0, 1.2], [1.35, 2.75, .15, .92], [-1.3, 2.8, .1, .95], [.3, 2.8, 1.1, .85], [-.2, 2.75, -1.15, .88], [.6, 3.75, -.2, .75], [-.65, 3.7, .2, .72]], ['#4f8f3a', '#458233', '#5a9c42', '#3f7a2f', '#4a8a36', '#66a84b', '#5d9f45'], ico, [1.05, .8, 1.05], function (i) { return [i * 2, i, i]; }, .3, 'herbstE');
      return bau(t);
    },
    birke: function () {
      var t = [{ g: cyl(.08, .14, 3.4, 7), c: '#f3f1e8', p: [0, 1.7, 0], v: .04 }];
      [.5, 1.05, 1.5, 2.1].forEach(function (y, i) { t.push({ g: cyl(.135, .137, .09, 7), c: '#3a3a38', p: [0, y, 0], r: [.1 * (i % 2 ? 1 : -1), i, 0] }); });
      zweige(t, 1.9, 14, 1.3, '#b9a58c', .5);
      krone(t, [[0, 4.1, 0, .62], [.35, 3.5, .1, .66], [-.35, 3.45, -.1, .64], [.1, 2.9, .35, .58], [-.1, 2.85, -.35, .56], [.05, 4.65, 0, .4]], ['#c3dd62', '#b4d254', '#aeca4e', '#bcd85b', '#a7c549', '#d2e878'], ico, [.85, 1.15, .85], function (i) { return [i, i * 2, 0]; }, .72, 'herbstB');
      return bau(t);
    },
    hasel: function () {
      var t = [];
      for (var i = 0; i < 6; i++) { var a = i * 1.05; t.push({ g: cyl(.04, .06, 1.3, 5), c: '#8a6a45', p: [Math.cos(a) * .22, .6, Math.sin(a) * .22], r: [Math.sin(a) * .3, 0, -Math.cos(a) * .3] }); }
      zweige(t, .9, 6, .8, '#8a6a45', .35);
      krone(t, [[0, 1.5, 0, .62], [.5, 1.2, .1, .5], [-.5, 1.25, 0, .5], [.05, 1.15, .5, .48], [0, 1.2, -.5, .48]], ['#a5cf55', '#96c149', '#b1d963', '#8db840', '#9dc84f'], ico, 1, function (i) { return [i, i, 0]; }, .6, 'herbstB');
      if (JZ === 'winter' || JZ === 'fruehling') for (var j = 0; j < 9; j++) t.push({ g: cyl(.035, .03, .3, 5), c: '#e2c64a', p: [Math.cos(j * 2.1) * (.35 + j % 3 * .14), 1.1 + j % 4 * .16, Math.sin(j * 2.1) * (.35 + j % 3 * .14)] });   // Kätzchen
      return bau(t);
    },
    kraeuter: function () {
      var t = [], fr = JZ === 'fruehling', wi = JZ === 'winter', he = JZ === 'herbst', bl = [[.1, .6, .1], [-.25, .52, .12], [.05, .56, -.26], [.32, .46, -.1], [-.12, .5, .36], [.36, .5, .24], [-.34, .46, -.2], [.12, .48, .42]];
      for (var i = 0; i < (wi ? 4 : 9); i++) { var a = i * .7 + .2, r = .12 + (i % 3) * .14; t.push({ g: cone(wi ? .04 : .11, wi ? .34 : .5, 4), c: wi ? '#b7a57c' : he ? (i % 2 ? '#a9984a' : '#93a04a') : i % 2 ? '#5fa53c' : '#77ba4a', p: [Math.cos(a) * r, wi ? .13 : .2, Math.sin(a) * r], r: [Math.sin(a) * .6, 0, -Math.cos(a) * .6], s: [1, 1, .4] }); }
      if (!wi && !he) bl.slice(0, fr ? 8 : 4).forEach(function (p, i) { t.push({ g: cyl(.012, .012, .45, 4), c: '#6fae44', p: [p[0], p[1] - .22, p[2]] }); t.push({ g: ico(.12), c: '#ffffff', p: p, s: [1.25, .5, 1.25], r: [0, i, 0], v: .05 }); t.push({ g: ico(.05), c: '#ffd23f', p: [p[0], p[1] + .06, p[2]] }); });
      return bau(t);
    },
    farn: function () {
      var t = [], f = { fruehling: ['#9ccf62', '#8cc354'], sommer: ['#4e9a3f', '#3f8736'], herbst: ['#b97a34', '#a4652a'], winter: ['#94714a', '#86643f'] }[JZ], q = { fruehling: .6, sommer: 1, herbst: .95, winter: .6 }[JZ];
      for (var i = 0; i < 9; i++) { var a = i * .698, n = JZ === 'winter' ? 1.4 : 1.05; t.push({ g: cone(.16 * q, .95 * q, 4), c: f[i % 2], p: [Math.cos(a) * .38 * q, .38 * q * (JZ === 'winter' ? .5 : 1), Math.sin(a) * .38 * q], r: [Math.sin(a) * n, 0, -Math.cos(a) * n], s: [1, 1, .3] }); }
      return bau(t);
    },
    moos: function () { return bau([[0, 0, 0, .42, '#86ad3f'], [.4, 0, .12, .3, '#94bb49'], [-.32, 0, .25, .28, '#789f36'], [.08, 0, -.36, .26, '#a1c653']].map(function (b) { return { g: ico1(b[3]), c: b[4], p: [b[0], 0, b[2]], s: [1, .5, 1] }; })); },
    fingerhut: function () {
      var t = [{ g: cyl(.025, .035, 1.5, 5), c: '#6a9a45', p: [0, .75, 0] }];
      for (var i = 0; i < 11; i++) { var a = i * 1.9, y = .65 + i * .075; t.push({ g: cone(.095 - i * .004, .2, 6), c: i % 2 ? '#d9367f' : '#ec5c9b', p: [Math.cos(a) * .1, y, Math.sin(a) * .1], r: [Math.sin(a) * .9, 0, -Math.cos(a) * .9] }); }
      for (var k = 0; k < 5; k++) { var b = k * 1.25; t.push({ g: cone(.12, .5, 4), c: '#5c8f3f', p: [Math.cos(b) * .22, .12, Math.sin(b) * .22], r: [Math.sin(b) * 1.2, 0, -Math.cos(b) * 1.2], s: [1, 1, .35] }); }
      return bau(t);
    },
    pilz: function () {
      var t = [];
      [[0, 0, .3, '#a9552b'], [.3, .16, .2, '#bb6636'], [-.24, .2, .17, '#9c4a24']].forEach(function (b) { t.push({ g: cyl(b[2] * .32, b[2] * .42, b[2] * 1.5, 7), c: '#f2e7cf', p: [b[0], b[2] * .7, b[1]], v: .05 }); t.push({ g: new T.SphereGeometry(b[2], 9, 5, 0, 6.3, 0, 1.6), c: b[3], p: [b[0], b[2] * 1.3, b[1]], s: [1, .75, 1] }); });
      return bau(t);
    },
    regenwurm: function () { return bau([{ g: new T.TorusGeometry(.26, .07, 6, 10, 3.3), c: '#d98a80', p: [0, .02, 0], r: [0, .5, 0] }, { g: new T.TorusGeometry(.16, .065, 6, 8, 3.2), c: '#cf7d74', p: [.4, .02, .2], r: [0, -.6, 0] }]); },
    assel: function () { var t = [{ g: sph(.24), c: '#5f6470', p: [0, .12, 0], s: [1.35, .7, .85] }]; for (var i = -3; i <= 3; i++) t.push({ g: new T.TorusGeometry(.2 - Math.abs(i) * .02, .025, 4, 9, 3.14), c: '#474b56', p: [i * .08, .1, 0], r: [0, 1.57, 0] }); return bau(t); },
    raupe: function () { var t = []; for (var i = 0; i < 6; i++) t.push({ g: ico1(.13), c: i % 2 ? '#d6dd42' : '#b5cf35', p: [i * .17 - .4, .14 + Math.sin(i * 1.1) * .07, 0] }); t.push({ g: ico1(.12), c: '#7a4a2a', p: [.62, .2, 0] }); return bau(t); },
    maus: function () { return bau([{ g: sph(.3), c: '#a9713f', p: [0, .26, 0], s: [1.35, .9, .9] }, { g: sph(.18), c: '#b57c48', p: [.42, .34, 0], s: [1.2, .95, .95] }, { g: cone(.07, .14, 6), c: '#e7b9a0', p: [.66, .32, 0], r: [0, 0, -1.57] }, { g: cyl(.12, .12, .03, 8), c: '#dca487', p: [.36, .52, .13], r: [1.3, 0, .3] }, { g: cyl(.12, .12, .03, 8), c: '#dca487', p: [.36, .52, -.13], r: [-1.3, 0, .3] }, { g: sph(.03), c: '#111111', p: [.53, .4, .12] }, { g: sph(.03), c: '#111111', p: [.53, .4, -.12] }, { g: cyl(.015, .035, .75, 5), c: '#d29a86', p: [-.7, .2, 0], r: [0, 0, 1.35] }]); },
    eichhoernchen: function () { var t = [{ g: sph(.28), c: '#b8481f', p: [0, .38, 0], s: [.95, 1.25, .85] }, { g: sph(.2), c: '#c4552a', p: [.16, .82, 0] }, { g: sph(.17), c: '#f4e3cd', p: [.15, .4, 0], s: [.8, 1.2, .8] }, { g: cone(.05, .2, 5), c: '#9d3a17', p: [.1, 1.06, .1] }, { g: cone(.05, .2, 5), c: '#9d3a17', p: [.1, 1.06, -.1] }, { g: sph(.03), c: '#111', p: [.3, .88, .11] }, { g: sph(.03), c: '#111', p: [.3, .88, -.11] }]; [[-.32, .3, .2], [-.46, .58, .23], [-.45, .88, .24], [-.32, 1.12, .19]].forEach(function (b) { t.push({ g: ico1(b[2]), c: '#a83f1a', p: [b[0], b[1], 0] }); }); return bau(t); },
    reh: function () { var t = [{ g: sph(.4), c: '#b7753f', p: [0, 1.02, 0], s: [1.6, .92, .85] }, { g: cyl(.13, .19, .72, 7), c: '#b7753f', p: [.62, 1.4, 0], r: [0, 0, -.5] }, { g: sph(.18), c: '#bd7d47', p: [.86, 1.78, 0], s: [1.35, .95, .85] }, { g: sph(.07), c: '#2d2320', p: [1.1, 1.74, 0] }, { g: cone(.07, .3, 5), c: '#a5672f', p: [.74, 2.02, .16], r: [.7, 0, .1] }, { g: cone(.07, .3, 5), c: '#a5672f', p: [.74, 2.02, -.16], r: [-.7, 0, .1] }, { g: sph(.16), c: '#fbf2e2', p: [-.6, 1.08, 0], s: [.6, 1, 1] }, { g: sph(.03), c: '#111', p: [.93, 1.84, .13] }, { g: sph(.03), c: '#111', p: [.93, 1.84, -.13] }]; [[.38, .17], [.38, -.17], [-.42, .17], [-.42, -.17]].forEach(function (b) { t.push({ g: cyl(.055, .04, .85, 5), c: '#99602f', p: [b[0], .42, b[1]] }); }); return bau(t); },
    fuchs: function () { var t = [{ g: sph(.32), c: '#e0702a', p: [0, .56, 0], s: [1.6, .9, .85] }, { g: sph(.24), c: '#e57a33', p: [.6, .82, 0], s: [1, .95, 1] }, { g: cone(.12, .32, 6), c: '#fbeedd', p: [.86, .75, 0], r: [0, 0, -1.6] }, { g: sph(.045), c: '#222', p: [1.03, .76, 0] }, { g: cone(.09, .24, 4), c: '#3c2a22', p: [.54, 1.1, .13] }, { g: cone(.09, .24, 4), c: '#3c2a22', p: [.54, 1.1, -.13] }, { g: sph(.2), c: '#fbeedd', p: [.32, .48, 0], s: [1, .9, .8] }, { g: ico1(.19), c: '#d8651f', p: [-.62, .55, 0], s: [1.5, .9, .9] }, { g: ico1(.2), c: '#e0702a', p: [-.92, .5, 0], s: [1.4, 1, 1] }, { g: ico1(.13), c: '#fff6ea', p: [-1.2, .47, 0], s: [1.4, 1, 1] }, { g: sph(.03), c: '#111', p: [.74, .9, .15] }, { g: sph(.03), c: '#111', p: [.74, .9, -.15] }]; [[.3, .14], [.3, -.14], [-.32, .14], [-.32, -.14]].forEach(function (b) { t.push({ g: cyl(.06, .05, .5, 5), c: '#4a2f22', p: [b[0], .24, b[1]] }); }); return bau(t); },
    waldkauz: function () { return vogel('#8a6844', '#d9c3a0', '#6d4f33', 1, function (t) { t.push({ g: sph(.3), c: '#9b7750', p: [.28, .24, 0], s: [.9, 1, 1.1] }, { g: cyl(.15, .15, .06, 10), c: '#e6d5b8', p: [.5, .27, .12], r: [0, .3, 1.57] }, { g: cyl(.15, .15, .06, 10), c: '#e6d5b8', p: [.5, .27, -.12], r: [0, -.3, 1.57] }, { g: sph(.065), c: '#17110d', p: [.55, .28, .13] }, { g: sph(.065), c: '#17110d', p: [.55, .28, -.13] }, { g: cone(.04, .12, 4), c: '#e8c14b', p: [.58, .19, 0], r: [0, 0, -2.2] }); }); },
    habicht: function () { return vogel('#5d6b78', '#e9e6de', '#4a5661', 1.15, function (t) { t.push({ g: sph(.17), c: '#46525e', p: [.42, .12, 0] }, { g: cone(.05, .14, 4), c: '#2b2b2b', p: [.6, .09, 0], r: [0, 0, -1.9] }, { g: sph(.035), c: '#ff9c2a', p: [.5, .17, .11] }, { g: sph(.035), c: '#ff9c2a', p: [.5, .17, -.11] }); }); },
    blaumeise: function () { return vogel('#5b8fd0', '#f2d43c', '#3f78c2', .55, function (t) { t.push({ g: sph(.2), c: '#ffffff', p: [.33, .16, 0] }, { g: sph(.17), c: '#3f78c2', p: [.32, .27, 0], s: [1, .6, 1] }, { g: cone(.035, .1, 4), c: '#222', p: [.55, .15, 0], r: [0, 0, -1.57] }, { g: sph(.03), c: '#111', p: [.45, .2, .12] }, { g: sph(.03), c: '#111', p: [.45, .2, -.12] }); }); },
    amsel: function () { return vogel('#23221f', '#2b2a27', '#1b1a18', .7, function (t) { t.push({ g: sph(.19), c: '#26251f', p: [.34, .17, 0] }, { g: cone(.045, .2, 5), c: '#ffa21f', p: [.6, .16, 0], r: [0, 0, -1.57] }, { g: sph(.035), c: '#ffb53d', p: [.45, .23, .12] }, { g: sph(.035), c: '#ffb53d', p: [.45, .23, -.12] }); }); },
    kaefer: function () { return bau([{ g: sph(.2), c: '#5a2f1a', p: [0, .14, 0], s: [1.5, .75, .85] }, { g: sph(.15), c: '#2f1a10', p: [.3, .14, 0] }, { g: box(.5, .02, .5), c: '#2f1a10', p: [0, .06, 0], r: [0, .3, 0] }]); },
    luchs: function () { var t = [{ g: sph(.42), c: '#b98f5f', p: [0, .9, 0], s: [1.6, .9, .85] }, { g: sph(.29), c: '#c39a6a', p: [.78, 1.18, 0] }, { g: cone(.09, .34, 4), c: '#7a5b3a', p: [.72, 1.54, .16] }, { g: cone(.09, .34, 4), c: '#7a5b3a', p: [.72, 1.54, -.16] }, { g: sph(.13), c: '#f3e6d0', p: [1.02, 1.08, 0] }, { g: sph(.03), c: '#111', p: [1.0, 1.25, .13] }, { g: sph(.03), c: '#111', p: [1.0, 1.25, -.13] }, { g: cyl(.08, .08, .26, 6), c: '#3b2c20', p: [-.76, 1.0, 0], r: [0, 0, 1.1] }]; [[.42, .2], [.42, -.2], [-.45, .2], [-.45, -.2]].forEach(function (b) { t.push({ g: cyl(.11, .1, .75, 6), c: '#ad8453', p: [b[0], .36, b[1]] }); }); return bau(t); },
    stumpf: function () { return bau([{ g: cyl(.28, .36, .42, 9), c: '#7a5b41', p: [0, .2, 0] }, { g: cyl(.27, .27, .03, 9), c: '#e3c592', p: [0, .42, 0], v: .05 }, { g: cyl(.13, .13, .035, 9), c: '#caa66f', p: [0, .425, 0], v: .05 }]); },
    totholz: function () { return bau([{ g: cyl(.2, .26, 2.2, 8), c: '#7d664f', p: [0, .22, 0], r: [0, 0, 1.52] }, { g: cyl(.04, .07, .5, 5), c: '#7d664f', p: [.4, .5, .1], r: [.4, 0, -.4] }]); },
    stein: function () { return bau([{ g: ico(.42), c: '#9aa0a0', p: [0, .15, 0], s: [1.2, .7, 1] }, { g: ico(.22), c: '#868d8d', p: [.45, .08, .2] }]); },
    schatten: function () { var g = new T.CircleGeometry(1, 14); return bau([{ g: g, c: '#0c2016', r: [-1.5708, 0, 0], v: 0 }]); }
  };
  function vogel(ruecken, bauch, fluegel, s, mehr) {
    var t = [{ g: sph(.3), c: ruecken, p: [0, 0, 0], s: [1.35, .85, .85] }, { g: sph(.27), c: bauch, p: [.05, -.07, 0], s: [1.25, .75, .8] }, { g: box(.34, .04, .28), c: fluegel, p: [-.5, .02, 0] }];
    [1, -1].forEach(function (k) { t.push({ g: box(.44, .05, .62), c: ruecken, p: [0, .1, k * .5], f: 1 }, { g: box(.3, .045, .55), c: fluegel, p: [-.05, .1, k * 1.05], f: 1 }); });
    mehr(t); var g = bau(t); g.scale(s, s, s); return g;
  }
  var ART = {   // l: Lage (b = Baumplatz, k = kleiner Platz, t = Tier am Boden, f = fliegt), s: Grundgröße, d: Schatten
    fichte: ['b', 1, 1.15], buche: ['b', 1, 1.45], eiche: ['b', .98, 1.7], birke: ['b', .95, .9], hasel: ['k', 1.1, .85], kraeuter: ['k', 1.35, .5], farn: ['k', 1.35, .7], moos: ['k', 1.5, 0], fingerhut: ['k', 1.35, .3], pilz: ['k', 1.5, .3], regenwurm: ['k', 1.5, 0], assel: ['t', 1.5, .3], raupe: ['t', 1.4, .3], maus: ['t', 1.35, .45], eichhoernchen: ['t', 1.2, .4], reh: ['t', 1.15, .7], fuchs: ['t', 1.2, .7], luchs: ['t', 1.15, .8], waldkauz: ['f', 1.4, 0], habicht: ['f', 1.35, 0], blaumeise: ['f', 1.5, 0], amsel: ['f', 1.4, 0], kaefer: ['x', 1, 0], stumpf: ['s', 1, .4], totholz: ['s', 1, .8], stein: ['s', 1, .5]
  };
  var VERSTECK = { raupe: 1, regenwurm: 1, assel: 1 }, GEO = {}, WECHSEL = { fichte: 1, buche: 1, eiche: 1, birke: 1, hasel: 1, kraeuter: 1, farn: 1 };
  function geo(a, j) { var k = j && j !== 'sommer' && WECHSEL[a] ? a + '_' + j : a; if (!GEO[k]) { JZ = k === a ? 'sommer' : j; GEO[k] = MODELL[a](); JZ = 'sommer'; } return GEO[k]; }

  /* ---------- Gelände ---------- */
  function hoehe(x, z) { var r = Math.sqrt(x * x + z * z) / R; return (1.9 * Math.exp(-((x + 2.5) * (x + 2.5) + (z + 4) * (z + 4)) / 34) + .22 * Math.sin(x * .9) * Math.cos(z * .8)) * (1 - r * r * r * .75); }
  function inselGeo() {
    var rs = [0, 1.6, 3.2, 4.8, 6.4, 7.9, 9.2, R], n = 30, v = [], tri = [], j, i;
    function P(r, a, dy) { var x = Math.cos(a) * r, z = Math.sin(a) * r; return [x, dy === undefined ? hoehe(x, z) : dy, z]; }
    var N = [0, 8, 13, 19, 25, 30, 30, 30], pkt = rs.map(function (r, j) { var o = []; if (!j) return [P(0, 0)]; for (var i = 0; i < N[j]; i++) { var w = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453; w -= Math.floor(w); var q = Math.sin(i * 39.346 + j * 11.135) * 24634.6345; q -= Math.floor(q); var f = j === rs.length - 1 ? 0 : 1; o.push(P(r + (q - .5) * .75 * f, (i + (w - .5) * .5 * f) / N[j] * 6.28319)); } return o; });
    for (j = 0; j < rs.length - 1; j++) {     // zwei Ringe mit verschieden vielen Punkten vernähen
      var u = pkt[j], w = pkt[j + 1], iu = 0, iw = 0, nu = u.length, nw = w.length;
      if (nu === 1) { for (i = 0; i < nw; i++) tri.push([u[0], w[(i + 1) % nw], w[i], 0]); continue; }
      while (iu < nu || iw < nw) { if (iw < nw && (iu >= nu || (iw + 1) / nw <= (iu + 1) / nu)) { tri.push([u[iu % nu], w[(iw + 1) % nw], w[iw % nw], 0]); iw++; } else { tri.push([u[iu % nu], u[(iu + 1) % nu], w[iw % nw], 0]); iu++; } }
    }
    // Rand: Humus, Boden, Gestein
    var ring = function (r, y, k) { var o = []; for (i = 0; i < n; i++) { var a = i / n * 6.28319, w = 1 + Math.sin(i * 2.7 + k * 3) * .035 * k; o.push([Math.cos(a) * r * w, y + (k > 1 ? Math.sin(i * 1.7 + k) * .28 : 0), Math.sin(a) * r * w]); } return o; };
    var r0 = []; for (i = 0; i < n; i++) r0.push(P(R, i / n * 6.28319));
    var ringe = [r0, ring(R * 1.0, -.55, 0), ring(R * .95, -1.7, 1), ring(R * .72, -3.6, 2), ring(R * .4, -5.6, 3), ring(.6, -7.2, 4)];
    for (j = 0; j < ringe.length - 1; j++) for (i = 0; i < n; i++) { var u = ringe[j], w = ringe[j + 1], i2 = (i + 1) % n; tri.push([u[i], u[i2], w[i], j + 1], [u[i2], w[i2], w[i], j + 1]); }
    var pos = [], art = [];
    tri.forEach(function (t) { for (var k = 0; k < 3; k++) { pos.push(t[k][0], t[k][1], t[k][2]); art.push(t[3]); } });
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(new Float32Array(pos.length), 3)); g.computeVertexNormals(); g.userData.art = art; return g;
  }
  var KAHL = ['#b3925c', '#ab8a56', '#ba9a65', '#a48350'], GRUEN = ['#6aa842', '#63a03d', '#72b04a', '#5d9939'], BODEN = { fruehling: ['#93c763', '#89be59', '#9ed06e', '#80b550'], herbst: ['#b98a3e', '#a3964a', '#c4783a', '#939a4a'], winter: ['#f1f6f9', '#e7eff4', '#f8fbfd', '#dfe9f0'] }, KAHLW = ['#e0d9ca', '#d8d0bf', '#e6dfd1', '#d0c8b6'], RAND = ['', '#4a3426', '#7b573b', '#8f7a66', '#7f7a75', '#6c6864'];
  var cA = new T.Color(), cB = new T.Color();
  function faerbe(g, v, j) { var KA = j === 'winter' ? KAHLW : KAHL, GR = BODEN[j] || GRUEN; var c = g.attributes.color, a = g.userData.art, i, k; for (i = 0; i < a.length; i += 3) { var z = (i / 3 * 7919) % 100 / 100; if (a[i] === 0) { cA.set(KA[(i / 3) % 4]); cB.set(GR[(i / 3) % 4]); var w = Math.min(1, Math.max(0, v * 1.6 - z * .6)); cA.lerp(cB, w); } else { cA.set(RAND[a[i]]); cA.multiplyScalar(.93 + z * .14); } for (k = 0; k < 3; k++) c.setXYZ(i + k, cA.r, cA.g, cA.b); } c.needsUpdate = true; }

  /* ---------- Plätze ---------- */
  function plaetze(n, r0, r1, dreh) { var o = []; for (var k = 0; k < n; k++) { var r = Math.sqrt((k + .5) / n) * (r1 - r0) + r0, a = k * 2.39996 + dreh; o.push([Math.cos(a) * r, Math.sin(a) * r]); } return o; }
  function gemischt(l, s) { var a = l.slice(), z = s; for (var i = a.length - 1; i > 0; i--) { z = (z * 16807) % 2147483647; var j = z % (i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------- Szene mit einer oder mehreren Inseln ---------- */
  function Wald(canvas, o) {
    o = o || {}; var self = this; this.c = canvas; this.o = o;
    this.r = new T.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.r.setPixelRatio(Math.min(window.devicePixelRatio || 1, o.dpr || 2)); this.r.setClearColor(0, 0);
    this.s = new T.Scene(); this.cam = new T.PerspectiveCamera(32, 1, .1, 400);
    this.s.add(new T.HemisphereLight('#fff3da', '#5d6f52', .66));
    var d = new T.DirectionalLight('#ffe9c2', .56); d.position.set(14, 22, 12); this.s.add(d);
    var d2 = new T.DirectionalLight('#a9ccff', .16); d2.position.set(-14, 8, -12); this.s.add(d2);
    this.u = { value: 0 };
    this.mat = new T.MeshLambertMaterial({ vertexColors: true });
    this.mat.onBeforeCompile = function (sh) {
      sh.uniforms.uZ = self.u;
      sh.vertexShader = 'uniform float uZ;attribute float flg;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef USE_INSTANCING\nfloat ph=instanceMatrix[3][0]*.7+instanceMatrix[3][2]*.45;\nfloat hh=max(0.,transformed.y);\ntransformed.x+=sin(uZ*1.4+ph)*hh*hh*.0045;\ntransformed.z+=cos(uZ*1.1+ph)*hh*hh*.003;\ntransformed.y+=flg*abs(transformed.z)*sin(uZ*9.+ph*3.)*.55;\n#endif');
    };
    this.matB = new T.MeshLambertMaterial({ vertexColors: true });
    this.matS = new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .2, depthWrite: false });
    this.netze = {}; this.inseln = []; this.partikel = []; this.max = o.max || 90;
    for (var i = 0; i < (o.inseln || 1); i++) this.neueInsel(i);
    this.az = o.az === undefined ? .55 : o.az; this.el = o.el || .42; this.ab = o.abstand || 36; this.ziel = new T.Vector3(0, o.zielY === undefined ? 1.2 : o.zielY, 0);
    this.laeuft = false; this.wackel = 0; this.t = 0; this.letzt = 0;
    if (o.drehen !== false) this.steuerung();
    this.groesse(); this.ro = window.ResizeObserver ? new ResizeObserver(function () { self.groesse(); }) : null; if (this.ro) this.ro.observe(canvas.parentElement || canvas);
  }
  Wald.prototype = {
    neueInsel: function (i) {
      var g = inselGeo(); faerbe(g, 0); var m = new T.Mesh(g, this.matB), gr = new T.Group(); gr.add(m); this.s.add(gr);
      var ins = { nr: i, g: g, m: m, gruppe: gr, gruen: 0, zielGruen: 0, wesen: [], x: 0, y: 0, z: 0, dreh: 0, skala: 1, bp: gemischt(plaetze(this.o.baeume || 34, 0, 9.0, .3), 11 + i * 7), kp: gemischt(plaetze(this.o.kleine || 40, 1.0, 9.3, 1.4), 23 + i * 5), nb: 0, nk: 0, alt: [] };
      this.inseln.push(ins);
      var self = this; [['stumpf', 1.5, 3], ['stumpf', -4, 4.5], ['stumpf', 5, -2], ['stumpf', -2.5, -3], ['stumpf', 3.4, 6.2], ['totholz', -5.6, -.5], ['stein', 6.6, 3.2], ['stumpf', -6.7, -4], ['stein', -1, 7.6], ['stumpf', .8, -6.8], ['fingerhut', 2.9, -.6], ['fingerhut', -3.2, 1.2]].forEach(function (a, k) { ins.alt.push(self.dazu(ins, a[0], { x: a[1], z: a[2], sofort: true, deko: true })); });
      return ins;
    },
    netz: function (a) {
      var n = this.netze[a]; if (n) return n;
      var m = new T.InstancedMesh(geo(a, this.jz), a === 'schatten' ? this.matS : this.mat, this.max * (a === 'schatten' ? 3 : 1)); m.frustumCulled = false; if (a !== 'schatten') m.setColorAt(0, new T.Color(1, 1, 1)); m.count = 0; if (a === 'schatten') m.renderOrder = -1;
      this.s.add(m); return (this.netze[a] = { m: m, frei: [], n: 0 });
    },
    platz: function (n) { if (n.frei.length) return n.frei.pop(); if (n.n >= n.m.instanceMatrix.count) return -1; n.m.count = n.n + 1; return n.n++; },
    // ein Lebewesen auf die Insel setzen
    dazu: function (ins, art, o) {
      o = o || {}; var A = ART[art]; if (!A) return null; var N = this.netz(art), id = this.platz(N); if (id < 0) return null;
      var x, z, p; if (o.x !== undefined) { x = o.x; z = o.z; } else if (A[0] === 'b') { p = ins.bp[ins.nb++ % ins.bp.length]; x = p[0]; z = p[1]; } else if (A[0] === 'k') { p = ins.kp[ins.nk++ % ins.kp.length]; x = p[0]; z = p[1]; } else { var a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * 7.5; x = Math.cos(a) * r; z = Math.sin(a) * r; }
      var w = { art: art, N: N, id: id, x: x, z: z, y: 0, ry: Math.random() * 6.28, s: A[1] * (.88 + Math.random() * .24), lage: A[0], t0: this.t, dauer: o.sofort ? 0 : .75, tod: 0, ph: Math.random() * 10, deko: !!o.deko, ins: ins, sch: -1, zx: x, zz: z };
      if (A[2]) { var S = this.netz('schatten'); w.sch = this.platz(S); w.S = S; w.sr = A[2]; }
      if (A[0] === 'f') { w.rad = 3 + Math.random() * 4.5; w.ho = 5.2 + Math.random() * 2; w.tempo = (.35 + Math.random() * .25) * (Math.random() < .5 ? 1 : -1); }
      N.m.setColorAt(id, cA.setRGB(1, 1, 1)); N.m.instanceColor.needsUpdate = true;
      ins.wesen.push(w); this.matrix(w); return w;
    },
    matrix: function (w) {
      var ins = w.ins, k = 1, kipp = 0, t = this.t; if (w.dauer) { var q = Math.min(1, (t - w.t0) / w.dauer); k = q >= 1 ? 1 : q <= 0 ? .0001 : 1 - Math.pow(2, -9 * q) * Math.cos(q * 9); if (q >= 1) w.dauer = 0; }
      if (w.tod) { var d = (t - w.tod); if (w.todart === 'kipp') { kipp = Math.min(1, Math.max(0, (d - w.warte) / .8)); kipp = kipp * kipp * 1.5; if (d - w.warte > 1.8) k = Math.max(.0001, 1 - (d - w.warte - 1.8) / .7); } else k = Math.max(.0001, 1 - Math.max(0, d - w.warte) / .5); if (k <= .0002 && d > w.warte + .4) w.weg = true; }
      if (this.jz === 'winter' && VERSTECK[w.art]) k = .0001;   // Raupe, Wurm und Assel sieht man im Winter nicht
      var x = w.x, z = w.z, y, ry = w.ry;
      if (w.lage === 'f') { var a = t * w.tempo + w.ph; x = Math.cos(a) * w.rad; z = Math.sin(a) * w.rad; y = w.ho + Math.sin(t * 1.3 + w.ph) * .35; ry = -a - (w.tempo > 0 ? 1.5708 : -1.5708); }
      else y = hoehe(x, z) + (w.hop || 0);
      M.compose(V.set(x, y, z), Q.setFromEuler(E.set(0, ry, kipp, 'YXZ')), S3.setScalar(w.s * k)); M2.multiplyMatrices(ins.mat || (ins.mat = new T.Matrix4()), M); w.N.m.setMatrixAt(w.id, M2); w.N.m.instanceMatrix.needsUpdate = true;
      if (w.sch >= 0) { M.compose(V.set(x, hoehe(x, z) + .05, z), Q.set(0, 0, 0, 1), S3.set(w.sr * w.s * k * (1 - kipp * .3), 1, w.sr * w.s * k * (1 - kipp * .3))); M2.multiplyMatrices(ins.mat, M); w.S.m.setMatrixAt(w.sch, M2); w.S.m.instanceMatrix.needsUpdate = true; }
    },
    loesche: function (w) { M.makeScale(0, 0, 0); w.N.m.setMatrixAt(w.id, M); w.N.m.instanceMatrix.needsUpdate = true; w.N.frei.push(w.id); if (w.sch >= 0) { w.S.m.setMatrixAt(w.sch, M); w.S.m.instanceMatrix.needsUpdate = true; w.S.frei.push(w.sch); } var i = w.ins.wesen.indexOf(w); if (i >= 0) w.ins.wesen.splice(i, 1); },
    farbe: function (w, r, g, b) { w.N.m.setColorAt(w.id, cA.setRGB(r, g, b)); w.N.m.instanceColor.needsUpdate = true; },
    // Insel auf einen Stand bringen: { fichte: 3, buche: 2, … }
    setze: function (i, stand, o) {
      o = o || {}; var ins = this.inseln[i], ist = {}, self = this, n = 0; ins.wesen.forEach(function (w) { if (!w.deko && !w.tod) (ist[w.art] = ist[w.art] || []).push(w); });
      Object.keys(ART).forEach(function (a) { var soll = stand[a] || 0, da = ist[a] || []; while (da.length > soll) self.stirb(da.pop(), o.tod || 'weg', o.sofort ? -9 : Math.random() * .6); for (var k = da.length; k < soll; k++) { var w = self.dazu(ins, a, { sofort: o.sofort }); if (w && !o.sofort) w.t0 += (n++) * .06; } });
      if (o.gruen !== undefined) { this.gruen(i, o.gruen); if (o.sofort) { ins.gruen = ins.gef = ins.zielGruen; faerbe(ins.g, ins.gruen, this.jz); this.neu = true; } }
    },
    pflanze: function (i, art) { var w = this.dazu(this.inseln[i || 0], art); if (w) this.funken(w, ART[art][0] === 'b' ? 16 : 9); return w; },
    stirb: function (w, wie, warte) { if (!w || w.tod) return; w.tod = this.t; w.warte = warte || 0; w.todart = wie; },
    // Jahreszeit wechseln: Pflanzen und Boden bekommen andere Formen und Farben, die Tiere bleiben
    jahr: function (j) { j = j || 'sommer'; if ((this.jz || 'sommer') === j) return; this.jz = j; var s = this; Object.keys(this.netze).forEach(function (a) { if (WECHSEL[a]) s.netze[a].m.geometry = geo(a, j); }); this.inseln.forEach(function (ins) { faerbe(ins.g, ins.gruen, j); }); this.neu = true; },
    flocke: function () { var w = this.jz === 'winter', a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * 9.5; this.partikel.push({ art: w ? 'schnee' : 'herbst', x: Math.cos(a) * r, y: w ? 9 : 4.5, z: Math.sin(a) * r, fall: w ? 1.5 + Math.random() : .8 + Math.random() * .5, t0: this.t, d: w ? 4.4 : 4, ph: Math.random() * 6, ins: this.inseln[0], id: -1 }); },
    gruen: function (i, v) { this.inseln[i].zielGruen = Math.max(0, Math.min(1, v)); },
    ereignis: function (i, typ, opfer) {   // opfer: { fichte: 3 } = so viele verschwinden
      var ins = this.inseln[i], self = this, k = 0; if (typ === 'sturm' || typ === 'kaefer') this.wackel = 1;
      Object.keys(opfer || {}).forEach(function (a) { var n = opfer[a]; ins.wesen.filter(function (w) { return w.art === a && !w.tod && !w.deko; }).slice(-n).forEach(function (w) { if (typ === 'kaefer') { w.braun = self.t + k * .12; w.tod = self.t; w.warte = 1.2 + k * .12; w.todart = 'kipp'; for (var b = 0; b < 3; b++) self.partikel.push({ art: 'kaefer', w: w, t0: self.t + b * .1, d: 1.6, id: -1, a: b * 2.1 }); } else self.stirb(w, typ === 'sturm' ? 'kipp' : 'weg', .3 + k * .1); k++; }); });
    },
    funken: function (w, n) { for (var i = 0; i < n; i++) this.partikel.push({ art: i % 3 ? 'blatt' : 'gold', x: w.x, y: hoehe(w.x, w.z) + .4 + (w.lage === 'f' ? 5 : 0), z: w.z, vx: (Math.random() - .5) * 5, vy: 3 + Math.random() * 4, vz: (Math.random() - .5) * 5, t0: this.t, d: .9 + Math.random() * .4, ins: w.ins, id: -1 }); },
    teilchen: function (dt) {
      var self = this; if (!this.pm) { this.pm = {}; }
      this.partikel = this.partikel.filter(function (p) {
        var a = self.t - p.t0; if (a < 0) return true; var N = self.netze['p_' + p.art] || self.pnetz(p.art); if (p.id < 0) { p.id = self.platz(N); if (p.id < 0) return false; }
        if (a > p.d) { M.makeScale(0, 0, 0); N.m.setMatrixAt(p.id, M); N.m.instanceMatrix.needsUpdate = true; N.frei.push(p.id); return false; }
        if (p.w) { var h = a / p.d; V.set(p.w.x + Math.cos(p.a + a * 7) * .5, hoehe(p.w.x, p.w.z) + .3 + h * 3, p.w.z + Math.sin(p.a + a * 7) * .5); M.compose(V, Q.setFromEuler(E.set(0, -p.a - a * 7, 1.2)), S3.setScalar(1.15)); M2.multiplyMatrices(p.w.ins.mat, M); }
        else if (p.fall) { M.compose(V.set(p.x + Math.sin(a * 1.6 + p.ph) * .7, Math.max(hoehe(p.x, p.z) + .08, p.y - a * p.fall), p.z + Math.cos(a * 1.3 + p.ph) * .5), Q.setFromEuler(E.set(a * 1.4 + p.ph, a, 0)), S3.setScalar(Math.min(1, (p.d - a) * 2))); M2.multiplyMatrices(p.ins.mat, M); }
        else { p.vy -= 9 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; M.compose(V.set(p.x, p.y, p.z), Q.setFromEuler(E.set(a * 5, a * 7, 0)), S3.setScalar(1 - a / p.d)); M2.multiplyMatrices(p.ins.mat, M); }
        N.m.setMatrixAt(p.id, M2); N.m.instanceMatrix.needsUpdate = true; return true;
      });
    },
    pnetz: function (a) { GEO['p_blatt'] = GEO['p_blatt'] || bau([{ g: ico(.2), c: '#a9dc5c' }]); GEO['p_gold'] = GEO['p_gold'] || bau([{ g: ico(.16), c: '#ffd23f' }]); GEO['p_kaefer'] = GEO['p_kaefer'] || geo('kaefer'); GEO['p_schnee'] = GEO['p_schnee'] || bau([{ g: ico(.09), c: '#ffffff', v: 0 }]); GEO['p_herbst'] = GEO['p_herbst'] || bau([{ g: ico(.2), c: '#e08a2a', s: [1, .25, .7] }]); var m = new T.InstancedMesh(GEO['p_' + a], this.mat, 80), ws = new T.Color(1, 1, 1); for (var i = 0; i < 80; i++) m.setColorAt(i, ws);   /* nötig: dasselbe Material wie die gefärbten Pflanzen */ m.frustumCulled = false; m.count = 0; this.s.add(m); return (this.netze['p_' + a] = { m: m, frei: [], n: 0 }); },
    groesse: function () { var p = this.c.parentElement || this.c, w = p.clientWidth || 300, h = p.clientHeight || 200; if (w === this.w && h === this.h) return; this.w = w; this.h = h; this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.neu = true; if (this.o.layout) this.o.layout(this); if (!this.laeuft) this.zeichne(0); },
    steuerung: function () { var self = this, x0 = null, a0 = 0, v = 0; this.c.style.touchAction = 'pan-y'; this.c.addEventListener('pointerdown', function (e) { x0 = e.clientX; a0 = self.az; self.hand = true; }); window.addEventListener('pointermove', function (e) { if (x0 === null) return; self.az = a0 - (e.clientX - x0) * .008; }); ['pointerup', 'pointercancel'].forEach(function (n) { window.addEventListener(n, function () { x0 = null; self.hand = false; }); }); },
    start: function () { if (this.ro) { this.ro.disconnect(); this.ro.observe(this.c.parentElement || this.c); } this.groesse(); if (this.laeuft) return; this.laeuft = true; var self = this; this.letzt = performance.now(); (function f(n) { if (!self.laeuft) return; self.raf = requestAnimationFrame(f); if (document.hidden) return; var dt = Math.min(.05, (n - self.letzt) / 1000); if (dt < .012) return; self.letzt = n; self.zeichne(dt); })(performance.now()); },
    stop: function () { this.laeuft = false; cancelAnimationFrame(this.raf); },
    weg: function () { this.stop(); if (this.ro) this.ro.disconnect(); this.r.dispose(); try { this.r.forceContextLoss(); } catch (e) {} },
    zeichne: function (dt) {
      var self = this; this.t += dt; this.u.value = this.t; if (!this.hand && this.o.auto !== false) this.az += dt * (this.o.auto || .09);
      this.inseln.forEach(function (ins) {
        if (ins.zielGruen !== ins.gruen) { var n = ins.gruen + Math.sign(ins.zielGruen - ins.gruen) * Math.min(dt * .5, Math.abs(ins.zielGruen - ins.gruen)); if (Math.abs(n - (ins.gef || 0)) > .02 || n === ins.zielGruen) { faerbe(ins.g, n, self.jz); ins.gef = n; ins.alt.forEach(function (w, k) { if (!w || w.weg) return; var soll = w.art === 'fingerhut' ? (n > .75) : n > .25 + k * .06; if (soll && !w.tod) self.stirb(w, 'weg', 0); }); } ins.gruen = n; }
        if (self.o.inselDreh) ins.dreh += dt * self.o.inselDreh;
        ins.gruppe.position.set(ins.x, ins.y + Math.sin(self.t * .8 + ins.nr) * (self.o.schweb === undefined ? .12 : self.o.schweb), ins.z); ins.gruppe.rotation.y = ins.dreh; ins.gruppe.scale.setScalar(ins.skala); ins.gruppe.updateMatrix(); ins.mat = ins.gruppe.matrix;
        var bewegt = self.o.inselDreh || self.o.schweb !== 0 || self.neu;
        ins.wesen.slice().forEach(function (w) {
          if (w.weg) { self.loesche(w); return; }
          if (w.lage === 't' && !w.tod) { if (!w.pause || w.pause < self.t) { if (!w.geht) { var a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * 7.8; w.zx = Math.cos(a) * r; w.zz = Math.sin(a) * r; w.geht = true; w.ry = Math.atan2(-(w.zz - w.z), w.zx - w.x); } var dx = w.zx - w.x, dz = w.zz - w.z, L = Math.sqrt(dx * dx + dz * dz), sp = ({ reh: 1.6, fuchs: 1.7, maus: 1.5, eichhoernchen: 1.8, luchs: 1.3, raupe: .18, assel: .3 }[w.art] || 1) * dt; if (L < .2) { w.geht = false; w.pause = self.t + 1 + Math.random() * 4; w.hop = 0; } else { w.x += dx / L * sp; w.z += dz / L * sp; w.hop = w.art === 'raupe' || w.art === 'assel' ? 0 : Math.abs(Math.sin(self.t * 7 + w.ph)) * .22; } } }
          if (w.braun && self.t > w.braun) { var q = Math.min(1, (self.t - w.braun) / .8); self.farbe(w, 1 + q * 2.6, 1 - q * .12, 1 - q * .55); if (q >= 1) w.braun = 0; }
          if (bewegt || w.dauer || w.tod || w.lage === 't' || w.lage === 'f') self.matrix(w);
        });
      });
      if (dt && this.jz && this.jz !== 'sommer' && this.jz !== 'fruehling' && Math.random() < dt * (this.jz === 'winter' ? 7 : 2.2)) this.flocke();
      this.teilchen(dt); this.neu = false; if (this.wackel > 0) this.wackel = Math.max(0, this.wackel - dt * .8);
      var sx = this.wackel ? Math.sin(this.t * 47) * this.wackel * .35 : 0, sy = this.wackel ? Math.cos(this.t * 39) * this.wackel * .25 : 0, a = this.ab * (this.w / this.h < 1 ? Math.min(1.5, 1.12 / Math.max(.55, this.w / this.h)) : 1); if (this.o.fest) a = this.ab;
      this.cam.position.set(this.ziel.x + Math.sin(this.az) * Math.cos(this.el) * a + sx, this.ziel.y + Math.sin(this.el) * a + sy, this.ziel.z + Math.cos(this.az) * Math.cos(this.el) * a); this.cam.lookAt(this.ziel); this.r.render(this.s, this.cam);
    },
    // Welches Lebewesen steht an dieser Stelle des Bildes? Liefert {art, w, x, y} oder nichts.
    nah: function (px, py) { var self = this, best = null; this.inseln[0].wesen.forEach(function (w) { if (w.deko || w.tod || (self.jz === 'winter' && VERSTECK[w.art])) return; var y = w.lage === 'f' ? w.ho : hoehe(w.x, w.z) + (w.lage === 'b' ? 2.4 : .5), x = w.x, z = w.z; if (w.lage === 'f') { var a = self.t * w.tempo + w.ph; x = Math.cos(a) * w.rad; z = Math.sin(a) * w.rad; } V.set(x, y, z).applyMatrix4(w.ins.mat).project(self.cam); var X = (V.x + 1) / 2 * self.w, Y = (1 - V.y) / 2 * self.h, d = Math.sqrt((X - px) * (X - px) + (Y - py) * (Y - py)) - (w.lage === 't' || w.lage === 'f' ? 14 : 0); if (d < 40 && (!best || d < best.d)) best = { d: d, art: w.art, w: w, x: X, y: Y }; }); return best; },
    huepf: function (w) { this.funken(w, 6); if (w.lage !== 'f') { w.t0 = this.t; w.dauer = .5; } },
    schirm: function (i, dy) { var n = this.inseln[i]; V.set(n.x, n.y + (dy || 0), n.z).project(this.cam); return { x: (V.x + 1) / 2 * this.w, y: (1 - V.y) / 2 * this.h }; }
  };
  var M = new T.Matrix4(), M2 = new T.Matrix4(), V = new T.Vector3(), S3 = new T.Vector3(), Q = new T.Quaternion(), E = new T.Euler();
  Wald.ART = ART; Wald.geo = geo; WW.Wald = Wald;
})();
