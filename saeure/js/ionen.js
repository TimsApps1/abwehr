// Blick auf die Teilchen: Ionen schwimmen zwischen blass gezeichneten Wassermolekülen.
// Wird im Spiel und in der Lehrkraft-Ansicht benutzt.
window.SR = window.SR || {};
(function () {
  'use strict';
  var T = SR.TEILCHEN = {
    H: { t: 'H', l: '+', q: 1, r: 0.66, c: [255, 84, 122], n: 'Wasserstoff-Ion' }, OH: { t: 'OH', l: '−', q: -1, r: 0.95, c: [52, 208, 182], n: 'Hydroxid-Ion' },
    Cl: { t: 'Cl', l: '−', q: -1, r: 1.1, c: [160, 214, 86], n: 'Chlorid-Ion' }, NO3: { t: 'NO₃', l: '−', q: -1, r: 1.18, c: [128, 170, 255], n: 'Nitrat-Ion' }, SO4: { t: 'SO₄', l: '2−', q: -2, r: 1.28, c: [246, 200, 74], n: 'Sulfat-Ion' },
    Na: { t: 'Na', l: '+', q: 1, r: 0.88, c: [200, 160, 255], n: 'Natrium-Ion' }, K: { t: 'K', l: '+', q: 1, r: 1.04, c: [238, 164, 236], n: 'Kalium-Ion' }, Ca: { t: 'Ca', l: '2+', q: 2, r: 0.94, c: [255, 182, 112], n: 'Calcium-Ion' },
    Zn: { t: 'Zn', l: '2+', q: 2, r: 0.84, c: [188, 200, 220], n: 'Zink-Ion' }, Mg: { t: 'Mg', l: '2+', q: 2, r: 0.8, c: [226, 226, 200], n: 'Magnesium-Ion' }, W: { t: '', l: '', q: 0, r: 0.8, c: [255, 110, 110], n: 'Wassermolekül' }
  };
  var lager = {};
  function hoch(g, txt, l, x, y, gr, farbe) {      // Zeichen mit hochgestellter Ladung
    g.fillStyle = farbe; g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = '700 ' + gr + 'px Atkinson,sans-serif';
    var teile = txt.replace(/₃/g, '|3|').replace(/₄/g, '|4|').split('|').filter(Boolean), br = 0, i, k = gr * 0.66, m = [];
    for (i = 0; i < teile.length; i++) { var zi = /^\d$/.test(teile[i]); g.font = '700 ' + (zi ? k : gr) + 'px Atkinson,sans-serif'; m.push(g.measureText(teile[i]).width); br += m[i]; }
    g.font = '700 ' + k + 'px Atkinson,sans-serif'; var lb = g.measureText(l).width, px = x - (br + lb) / 2;
    for (i = 0; i < teile.length; i++) { zi = /^\d$/.test(teile[i]); g.font = '700 ' + (zi ? k : gr) + 'px Atkinson,sans-serif'; g.fillText(teile[i], px, y + (zi ? gr * 0.26 : gr * 0.05)); px += m[i]; }
    g.font = '700 ' + k + 'px Atkinson,sans-serif'; g.fillText(l, px + 1, y - gr * 0.3);
  }
  SR.kugel = function (g, x, y, r, c) { var f = 'rgb(' + c.join(','), gr = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.08, x, y, r); gr.addColorStop(0, 'rgb(' + c.map(function (v) { return Math.min(255, v + 70); }).join(',') + ')'); gr.addColorStop(0.55, f + ')'); gr.addColorStop(1, 'rgb(' + c.map(function (v) { return Math.round(v * 0.52); }).join(',') + ')'); g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.fillStyle = gr; g.fill(); };
  // Wassermolekül: Sauerstoff mit zwei Wasserstoff-Atomen im Winkel
  SR.wasser = function (g, x, y, r, w, ladung) {
    g.save(); g.translate(x, y); g.rotate(w || 0);
    [-0.91, 0.91].forEach(function (a) { SR.kugel(g, Math.sin(a) * r * 1.0, Math.cos(a) * r * 1.0, r * 0.56, [236, 238, 246]); }); SR.kugel(g, 0, 0, r * 0.86, [238, 74, 74]);
    if (ladung) { g.font = '700 ' + r * 0.62 + 'px Atkinson,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; [[0, -0.2, 'δ−', '#fff'], [Math.sin(-0.91), Math.cos(0.91), 'δ+', '#2a1420'], [Math.sin(0.91), Math.cos(0.91), 'δ+', '#2a1420']].forEach(function (z, i) { g.save(); g.translate(z[0] * r * (i ? 1.05 : 1), z[1] * r * (i ? 1.05 : 1)); g.rotate(-(w || 0)); g.fillStyle = z[3]; g.fillText(z[2], 0, 0); g.restore(); }); }
    g.restore();
  };
  function bildVon(typ, R) {
    var key = typ + '|' + Math.round(R); if (lager[key]) return lager[key]; var d = T[typ], r = d.r * R, s = Math.ceil(r * 2.7), c = document.createElement('canvas'), g; c.width = c.height = s; g = c.getContext('2d');
    if (typ === 'W') SR.wasser(g, s / 2, s / 2 - r * 0.25, r * 0.86, 0); else { SR.kugel(g, s / 2, s / 2, r, d.c); hoch(g, d.t, d.l, s / 2, s / 2, r * (d.t.length > 2 ? 0.74 : 0.92), '#1c0f24'); }
    if (document.fonts && document.fonts.status !== 'loaded') return c; return lager[key] = c;
  }
  SR.teilchenBild = bildVon;
  // Kleines Bild eines Teilchens für Knöpfe und Tabellen
  SR.teilchenKnopf = function (typ, px) { var c = document.createElement('canvas'), r = Math.min(window.devicePixelRatio || 1, 2), d = T[typ]; c.width = c.height = px * r; c.style.width = c.style.height = px + 'px'; function los() { var g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); var b = bildVon(typ, px * r / 2.7 / d.r); g.drawImage(b, (c.width - b.width) / 2, (c.height - b.height) / 2); } los(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(los); return c; };

  // o: { gross, wasser, ziehbar(ion), tipp(ion), treffen(a, b), grund(g, w, h), vorne(g, w, h), rand:[l,o,r,u], tempo }
  SR.Ionen = function (canvas, o) {
    this.c = canvas; this.g = canvas.getContext('2d'); this.o = Object.assign({ gross: 0.075, wasser: 22, tempo: 1, rand: [0.03, 0.05, 0.03, 0.04] }, o || {}); this.liste = []; this.hg = []; this.funken = []; this.zeit = 0; this.auto = false; this.groesse();
    for (var i = 0; i < this.o.wasser; i++) this.hg.push({ x: Math.random(), y: Math.random(), w: Math.random() * 6.3, vx: (Math.random() - 0.5) * 0.03, vy: (Math.random() - 0.5) * 0.03, vw: (Math.random() - 0.5) * 0.7 });
    this.finger();
  };
  var P = SR.Ionen.prototype;
  P.groesse = function () { var r = this.c.getBoundingClientRect(), pr = Math.min(window.devicePixelRatio || 1, 2), w = Math.max(10, Math.round(r.width * pr)), h = Math.max(10, Math.round(r.height * pr)); if (this.c.width !== w || this.c.height !== h) { this.c.width = w; this.c.height = h; } this.W = w; this.H = h; this.pr = pr; this.R = Math.max(15 * pr, Math.min(w * 1.15, h) * this.o.gross); var a = this.o.rand; this.B = { l: a[0] * w, o: a[1] * h, r: w - a[2] * w, u: h - a[3] * h }; };
  P.rein = function (typ, x, y, z) { var B = this.B, r = T[typ].r * this.R, i = Object.assign({ typ: typ, r: r, x: x === undefined ? B.l + r + Math.random() * (B.r - B.l - 2 * r) : x * this.W, y: y === undefined ? B.o + r + Math.random() * (B.u - B.o - 2 * r) : y * this.H, vx: (Math.random() - 0.5) * 40 * this.pr, vy: (Math.random() - 0.5) * 40 * this.pr, a: 0, ziel: 1 }, z || {}); this.liste.push(i); return i; };
  P.raus = function (i) { var k = this.liste.indexOf(i); if (k >= 0) this.liste.splice(k, 1); };
  P.zahl = function (typ) { return this.liste.filter(function (i) { return i.typ === typ && !i.tot; }).length; };
  P.blitz = function (x, y, c) { for (var i = 0; i < 12; i++) { var a = Math.random() * 6.3, v = 60 + Math.random() * 160; this.funken.push({ x: x, y: y, vx: Math.cos(a) * v * this.pr, vy: Math.sin(a) * v * this.pr, t: 0, c: c || '255,240,190' }); } };
  // H⁺ und OH⁻ werden zu einem Wassermolekül
  P.verbinden = function (a, b) { var x = (a.x + b.x) / 2, y = (a.y + b.y) / 2; this.raus(a); this.raus(b); this.blitz(x, y); SR.klang && SR.klang('plopp'); return this.rein('W', x / this.W, y / this.H, { a: 1, ziel: 0.42, neuW: true, dreh: Math.random() * 6.3 }); };
  P.bei = function (px, py) { var best = null, d0 = 1e9, i, k, d; for (k = this.liste.length - 1; k >= 0; k--) { i = this.liste[k]; if (i.typ === 'W') continue; d = Math.hypot(i.x - px, i.y - py); if (d < Math.max(i.r, 24 * this.pr) && d < d0) { d0 = d; best = i; } } return best; };
  P.finger = function () {
    var self = this, c = this.c, zug = null, start = null;
    function pos(e) { var r = c.getBoundingClientRect(); return { x: (e.clientX - r.left) * self.pr, y: (e.clientY - r.top) * self.pr }; }
    c.addEventListener('pointerdown', function (e) { var p = pos(e), i = self.bei(p.x, p.y); if (!i) return; start = { x: p.x, y: p.y, i: i }; if (self.o.ziehbar && self.o.ziehbar(i)) { zug = i; i.fest = true; try { c.setPointerCapture(e.pointerId); } catch (x) {} } e.preventDefault(); });
    c.addEventListener('pointermove', function (e) { if (!zug) return; var p = pos(e), B = self.B; zug.x = Math.max(B.l + zug.r, Math.min(B.r - zug.r, p.x)); zug.y = Math.max(B.o + zug.r, Math.min(B.u - zug.r, p.y)); });
    function los(e) { var z = zug, s = start; zug = start = null; if (z) z.fest = false; if (!s) return; var p = pos(e), kurz = Math.hypot(p.x - s.x, p.y - s.y) < 9 * self.pr; if (kurz && self.o.tipp) { self.o.tipp(s.i); return; } if (z && self.o.treffen) { for (var k = 0; k < self.liste.length; k++) { var i = self.liste[k]; if (i !== z && Math.hypot(i.x - z.x, i.y - z.y) < (i.r + z.r) * 1.12) { if (self.o.treffen(z, i)) break; } } } }
    c.addEventListener('pointerup', los); c.addEventListener('pointercancel', los);
  };
  P.takt = function (dt) {
    dt = Math.min(dt, 0.04); this.zeit += dt; this.groesse(); var g = this.g, W = this.W, H = this.H, B = this.B, L = this.liste, i, j, a, b, d, m, f, pr = this.pr, self = this;
    for (i = 0; i < L.length; i++) { a = L[i]; a.r = T[a.typ].r * this.R; a.a += (a.ziel - a.a) * Math.min(1, dt * 5); if (a.fest) { a.vx = a.vy = 0; continue; } if (a.fluss) a.vx += a.fluss * dt * 260 * pr; a.vx += (Math.random() - 0.5) * 150 * dt * pr * this.o.tempo; a.vy += (Math.random() - 0.5) * 150 * dt * pr * this.o.tempo; f = Math.hypot(a.vx, a.vy); m = (a.fluss ? 130 : 46) * pr * this.o.tempo; if (f > m) { a.vx *= 0.94; a.vy *= 0.94; } a.x += a.vx * dt; a.y += a.vy * dt; if (a.dreh !== undefined) a.dreh += dt * 0.5;
      if (a.x < B.l + a.r) { a.x = B.l + a.r; a.vx = Math.abs(a.vx); } if (a.x > B.r - a.r) { a.x = B.r - a.r; a.vx = -Math.abs(a.vx); } if (a.y < B.o + a.r) { a.y = B.o + a.r; a.vy = Math.abs(a.vy); } if (a.y > B.u - a.r) { a.y = B.u - a.r; a.vy = -Math.abs(a.vy); } }
    for (i = 0; i < L.length; i++) for (j = i + 1; j < L.length; j++) { a = L[i]; b = L[j]; if (a.typ === 'W' || b.typ === 'W') continue; d = Math.hypot(b.x - a.x, b.y - a.y) || 1; m = a.r + b.r + 3 * pr; if (this.auto && ((a.typ === 'H' && b.typ === 'OH') || (a.typ === 'OH' && b.typ === 'H'))) { if (d < m * 1.05) { this.verbinden(a, b); if (this.o.neutral) this.o.neutral(); return this.takt(0); } f = 9000 * pr * dt / Math.max(d, 40); if (!a.fest) { a.vx += (b.x - a.x) / d * f; a.vy += (b.y - a.y) / d * f; } if (!b.fest) { b.vx -= (b.x - a.x) / d * f; b.vy -= (b.y - a.y) / d * f; } continue; }
      if (d < m && !(a.fest || b.fest)) { f = (m - d) / 2; a.x -= (b.x - a.x) / d * f; a.y -= (b.y - a.y) / d * f; b.x += (b.x - a.x) / d * f; b.y += (b.y - a.y) / d * f; f = 30 * dt * pr * 8; a.vx -= (b.x - a.x) / d * f; a.vy -= (b.y - a.y) / d * f; b.vx += (b.x - a.x) / d * f; b.vy += (b.y - a.y) / d * f; } }
    g.clearRect(0, 0, W, H); if (this.o.grund) this.o.grund(g, W, H, B, this);
    g.save(); g.globalAlpha = 0.13; for (i = 0; i < this.hg.length; i++) { a = this.hg[i]; a.x = (a.x + a.vx * dt + 1) % 1; a.y = (a.y + a.vy * dt + 1) % 1; a.w += a.vw * dt; SR.wasser(g, B.l + a.x * (B.r - B.l), B.o + a.y * (B.u - B.o), this.R * 0.62, a.w); } g.restore();
    L.slice().sort(function (p, q) { return (p.fest ? 1 : 0) - (q.fest ? 1 : 0); }).forEach(function (a) {
      var im = bildVon(a.typ, self.R); g.save(); g.globalAlpha = Math.max(0, Math.min(1, a.a)) * (a.blass ? 0.25 : 1); if (a.marke) { g.beginPath(); g.arc(a.x, a.y, a.r + 5 * pr + Math.sin(self.zeit * 5) * 1.5 * pr, 0, 6.3); g.lineWidth = 4 * pr; g.strokeStyle = a.marke === true ? '#ffd21f' : a.marke; g.stroke(); }
      g.translate(a.x, a.y); if (a.fest) g.scale(1.12, 1.12); if (a.dreh !== undefined) g.rotate(a.dreh); g.drawImage(im, -im.width / 2, -im.height / 2); g.restore();
    });
    for (i = this.funken.length - 1; i >= 0; i--) { a = this.funken[i]; a.t += dt * 2; if (a.t > 1) { this.funken.splice(i, 1); continue; } a.x += a.vx * dt; a.y += a.vy * dt; g.beginPath(); g.arc(a.x, a.y, 3.4 * pr * (1 - a.t), 0, 6.3); g.fillStyle = 'rgba(' + a.c + ',' + (1 - a.t) + ')'; g.fill(); }
    if (this.o.vorne) this.o.vorne(g, W, H, B, this);
  };
})();
