// Flüssigkeit im Glas: eine kleine Strömungsrechnung (Geschwindigkeit, Druck, Farbstoff).
// Drei Größen werden mitgetragen: s = Säure (plus) oder Lauge (minus), d = Indikator, w = weißer Niederschlag.
window.SR = window.SR || {};
(function () {
  'use strict';
  function klemm(x, a, b) { return x < a ? a : x > b ? b : x; }

  // o: { nx, ny, form, indikator, ph(s), s, d, w, fuell, wasser:[r,g,b], breite, hoehe }
  function Glas(canvas, o) {
    this.c = canvas; this.g = canvas.getContext('2d');
    o = this.o = Object.assign({ nx: 56, ny: 72, form: 'becher', indikator: 'rotkohl', ph: SR.phWeich(1), s: 0, d: 0, w: 0, fuell: 0.72, wasser: [176, 196, 214], dichte: 1, rand: 0.1 }, o || {});
    var nx = this.nx = o.nx, ny = this.ny = o.ny, n = (nx + 2) * (ny + 2);
    this.u = new Float32Array(n); this.v = new Float32Array(n); this.u0 = new Float32Array(n); this.v0 = new Float32Array(n);
    this.p = new Float32Array(n); this.div = new Float32Array(n);
    this.S = new Float32Array(n).fill(o.s); this.D = new Float32Array(n).fill(o.d); this.W = new Float32Array(n).fill(o.w);
    this.t1 = new Float32Array(n); this.t2 = new Float32Array(n); this.t3 = new Float32Array(n);
    this.sM = o.s; this.dM = o.d; this.wM = o.w;                // Mittelwerte: dahin gleicht sich alles aus
    this.fuell = o.fuell; this.fuellZiel = o.fuell;
    this.tropfen = []; this.blasen = []; this.ringe = []; this.rRest = 0; this.ruhe = 99; this.zeit = 0; this.blasRate = 0; this.blasStart = null;
    this.f = 2; this.img = document.createElement('canvas'); this.img.width = nx * this.f; this.img.height = ny * this.f;
    this.ig = this.img.getContext('2d'); this.id = this.ig.createImageData(nx * this.f, ny * this.f);
    this.lut = null; this.lutBauen(); this.malen = true; this.groesse();
  }
  var P = Glas.prototype;

  // Farbtabelle: Eingang t = s / (|s| + k), damit nahe null fein aufgelöst wird
  P.lutBauen = function () {
    var N = 1024, L = new Float32Array(N * 3), k = this.k = this.o.fein || 0.02, i, t, s, c;
    for (i = 0; i < N; i++) { t = (i / (N - 1)) * 2 - 1; t = klemm(t, -0.9999, 0.9999); s = k * t / (1 - Math.abs(t)); c = SR.farbe.rgb(this.o.ph(s), this.o.indikator || 'rotkohl'); L[i * 3] = c[0]; L[i * 3 + 1] = c[1]; L[i * 3 + 2] = c[2]; }
    this.lut = L; this.LN = N;
  };
  P.phJetzt = function () { return klemm(this.o.ph(this.sM), 0, 14); };
  P.farbeJetzt = function (a) { var c = this.mittelfarbe(); return 'rgba(' + c.map(Math.round).join(',') + ',' + (a === undefined ? 1 : a) + ')'; };
  P.mittelfarbe = function () { var c = SR.farbe.rgb(this.phJetzt(), this.o.indikator || 'rotkohl'), w = this.o.wasser, d = klemm(this.dM * this.o.dichte, 0, 1), m = klemm(this.wM, 0, 1) * 0.9, r = []; for (var i = 0; i < 3; i++) { r[i] = w[i] * 0.55 * (1 - d) + c[i] * d; r[i] += (245 - r[i]) * m; } return r; };

  P.groesse = function () {
    var r = this.c.getBoundingClientRect(), pr = Math.min(window.devicePixelRatio || 1, 2), w = Math.max(20, Math.round((r.width || this.c.clientWidth || 200) * pr)), h = Math.max(20, Math.round((r.height || this.c.clientHeight || 260) * pr));
    if (this.c.width !== w || this.c.height !== h) { this.c.width = w; this.c.height = h; this.malen = true; }
    this.W0 = w; this.H0 = h; this.pr = pr;
  };

  /* ----- Eingriffe ----- */
  // Mischt eine Menge zu: ds, dd, dw sind die Änderungen des Mittelwerts über das ganze Glas.
  P.zugabe = function (x, y, r, ds, dd, dw, vy, vx) {
    var nx = this.nx, ny = this.ny, st = nx + 2, i, j, k, q, sum = 0, cx = x * nx, cy = y * ny, R = r * nx, zellen = nx * ny;
    this.sM += ds; this.dM += dd || 0; this.wM += dw || 0;
    for (j = 1; j <= ny; j++) for (i = 1; i <= nx; i++) { q = ((i - cx) * (i - cx) + (j - cy) * (j - cy)) / (R * R); if (q < 4) sum += Math.exp(-q); }
    if (!sum) return;
    for (j = 1; j <= ny; j++) for (i = 1; i <= nx; i++) {
      q = ((i - cx) * (i - cx) + (j - cy) * (j - cy)) / (R * R); if (q >= 4) continue;
      k = i + j * st; q = Math.exp(-q);
      this.S[k] += ds * zellen * q / sum; this.D[k] += (dd || 0) * zellen * q / sum; this.W[k] += (dw || 0) * zellen * q / sum;
      this.v[k] += (vy || 0) * q; this.u[k] += (vx || 0) * q;
    }
    this.ruhe = 0; this.malen = true;
  };
  // Rund um die Tropfstelle ist die Lösung kurz neutral: So läuft die Farbe durch alle Zwischentöne.
  P.mild = function (x, y, r, m) { var nx = this.nx, ny = this.ny, st = nx + 2, i, j, k, q, cx = x * nx, cy = y * ny, R = r * nx; for (j = 1; j <= ny; j++) for (i = 1; i <= nx; i++) { q = ((i - cx) * (i - cx) + (j - cy) * (j - cy)) / (R * R); if (q > 6) continue; k = i + j * st; this.S[k] *= 1 - m * Math.exp(-q * 0.6); } };
  // Ein Tropfen fällt von oben. m = { s, d, w, farbe, fertig }
  P.tropf = function (x, m) { this.tropfen.push({ x: x, y: m.von === undefined ? -0.12 : m.von, v: 0.2, m: m, r: m.r || 0.028 }); this.malen = true; };
  P.ruehren = function (sek) { this.rRest = Math.max(this.rRest, sek); this.ruhe = 0; };
  P.leeren = function (s, d, w) { this.S.fill(s || 0); this.D.fill(d || 0); this.W.fill(w || 0); this.u.fill(0); this.v.fill(0); this.sM = s || 0; this.dM = d || 0; this.wM = w || 0; this.malen = true; };

  /* ----- Rechnung ----- */
  function randV(nx, ny, u, v) {
    var st = nx + 2, i, j;
    for (i = 0; i < nx + 2; i++) { v[i] = 0; u[i] = u[i + st]; v[i + (ny + 1) * st] = 0; v[i + ny * st] = Math.min(v[i + ny * st], 0); u[i + (ny + 1) * st] = u[i + ny * st] * 0.4; v[i + st] = Math.max(v[i + st], 0); }
    for (j = 0; j < ny + 2; j++) { u[j * st] = 0; u[1 + j * st] = Math.max(u[1 + j * st], 0); v[j * st] = v[1 + j * st] * 0.6; u[nx + 1 + j * st] = 0; u[nx + j * st] = Math.min(u[nx + j * st], 0); v[nx + 1 + j * st] = v[nx + j * st] * 0.6; }
  }
  function randS(nx, ny, a) {
    var st = nx + 2, i, j;
    for (i = 1; i <= nx; i++) { a[i] = a[i + st]; a[i + (ny + 1) * st] = a[i + ny * st]; }
    for (j = 0; j < ny + 2; j++) { a[j * st] = a[1 + j * st]; a[nx + 1 + j * st] = a[nx + j * st]; }
  }
  function tragen(nx, ny, ziel, q, u, v, dt) {
    var st = nx + 2, i, j, k, x, y, i0, j0, fx, fy, a;
    for (j = 1; j <= ny; j++) for (i = 1; i <= nx; i++) {
      k = i + j * st; x = i - dt * u[k]; y = j - dt * v[k];
      if (x < 0.5) x = 0.5; else if (x > nx + 0.5) x = nx + 0.5; if (y < 0.5) y = 0.5; else if (y > ny + 0.5) y = ny + 0.5;
      i0 = x | 0; j0 = y | 0; fx = x - i0; fy = y - j0; a = i0 + j0 * st;
      ziel[k] = (q[a] * (1 - fx) + q[a + 1] * fx) * (1 - fy) + (q[a + st] * (1 - fx) + q[a + st + 1] * fx) * fy;
    }
  }
  // Schärfere Farbschlieren: hin, zurück, Fehler abziehen (MacCormack), Ergebnis in den Grenzen der Nachbarn halten
  P.tragenScharf = function (feld, dt) {
    var nx = this.nx, ny = this.ny, st = nx + 2, a = this.t1, b = this.t2, c = this.t3, u = this.u, v = this.v, i, j, k, x, y, m, lo, hi, w;
    randS(nx, ny, feld); tragen(nx, ny, a, feld, u, v, dt); randS(nx, ny, a); tragen(nx, ny, b, a, u, v, -dt);
    for (j = 1; j <= ny; j++) for (i = 1; i <= nx; i++) {
      k = i + j * st; x = klemm(i - dt * u[k], 0.5, nx + 0.5) | 0; y = klemm(j - dt * v[k], 0.5, ny + 0.5) | 0; m = x + y * st;
      lo = Math.min(feld[m], feld[m + 1], feld[m + st], feld[m + st + 1]); hi = Math.max(feld[m], feld[m + 1], feld[m + st], feld[m + st + 1]);
      w = a[k] + 0.5 * (feld[k] - b[k]); c[k] = w < lo ? lo : w > hi ? hi : w;
    }
    feld.set(c);
  };
  P.druck = function (n) {
    var nx = this.nx, ny = this.ny, st = nx + 2, u = this.u, v = this.v, p = this.p, d = this.div, i, j, k, z;
    for (j = 1; j <= ny; j++) for (i = 1; i <= nx; i++) { k = i + j * st; d[k] = -0.5 * (u[k + 1] - u[k - 1] + v[k + st] - v[k - st]); p[k] *= 0.8; }
    for (z = 0; z < n; z++) { randS(nx, ny, p); for (j = 1; j <= ny; j++) for (i = 1; i <= nx; i++) { k = i + j * st; p[k] = (d[k] + p[k - 1] + p[k + 1] + p[k - st] + p[k + st]) * 0.25; } }
    randS(nx, ny, p);
    for (j = 1; j <= ny; j++) for (i = 1; i <= nx; i++) { k = i + j * st; u[k] -= 0.5 * (p[k + 1] - p[k - 1]); v[k] -= 0.5 * (p[k + st] - p[k - st]); }
    randV(nx, ny, u, v);
  };
  P.schritt = function (dt) {
    var nx = this.nx, ny = this.ny, st = nx + 2, u = this.u, v = this.v, i, j, k, a, x, y, e = 0, ruehrt = this.rRest > 0, m;
    // Kräfte: Zugaben sinken, Rührfisch dreht, feine Wirbel bleiben lebendig
    for (j = 1; j <= ny; j++) for (i = 1; i <= nx; i++) { k = i + j * st; a = (this.D[k] - this.dM) * 26 * this.o.sinkD0 + (this.W[k] - this.wM) * 40 + Math.min(1.5, Math.abs(this.S[k] - this.sM)) * (this.o.sinkS || 0); v[k] += a * dt; }
    if (ruehrt) { this.rRest -= dt; for (j = 1; j <= ny; j++) for (i = 1; i <= nx; i++) { k = i + j * st; x = i / nx - 0.5; y = j / ny - 0.86; a = Math.exp(-(x * x * 5 + y * y * 9)) * 190; u[k] += a * (x > 0 ? 1 : -1) * dt * (0.5 + Math.abs(x)); v[k] -= Math.exp(-((Math.abs(x) - 0.42) * (Math.abs(x) - 0.42) * 60)) * 90 * dt; v[k] += Math.exp(-(x * x * 40)) * 120 * dt; } }
    // Wirbelverstärkung
    m = this.t1; for (j = 1; j <= ny; j++) for (i = 1; i <= nx; i++) { k = i + j * st; m[k] = 0.5 * (v[k + 1] - v[k - 1] - u[k + st] + u[k - st]); } randS(nx, ny, m);
    for (j = 2; j < ny; j++) for (i = 2; i < nx; i++) { k = i + j * st; x = (Math.abs(m[k + 1]) - Math.abs(m[k - 1])) * 0.5; y = (Math.abs(m[k + st]) - Math.abs(m[k - st])) * 0.5; a = Math.sqrt(x * x + y * y) + 1e-5; x /= a; y /= a; u[k] += y * m[k] * dt * 5.5; v[k] -= x * m[k] * dt * 5.5; }
    randV(nx, ny, u, v); this.druck(SR.spar ? 8 : 16);
    this.u0.set(u); this.v0.set(v); tragen(nx, ny, u, this.u0, this.u0, this.v0, dt); tragen(nx, ny, v, this.v0, this.u0, this.v0, dt);
    a = Math.pow(ruehrt ? 0.75 : 0.42, dt); for (k = 0; k < u.length; k++) { u[k] *= a; v[k] *= a; }
    randV(nx, ny, u, v); this.druck(SR.spar ? 6 : 12);
    this.tragenScharf(this.S, dt); if (this.dM > 0 || this.o.d > 0) this.tragenScharf(this.D, dt); if (this.wM > 0) this.tragenScharf(this.W, dt);
    // Ausgleich: langsam von selbst, schnell beim Rühren
    a = 1 - Math.exp(-dt * (ruehrt ? 1.7 : 0.16 + Math.min(0.5, this.ruhe * 0.06)) * (this.o.mix || 1)); for (k = 0; k < u.length; k++) { this.S[k] += (this.sM - this.S[k]) * a; this.D[k] += (this.dM - this.D[k]) * a; this.W[k] += (this.wM - this.W[k]) * a * 0.4; }
  };
  P.takt = function (dt) {
    dt = Math.min(dt, 0.05); this.zeit += dt; this.ruhe += dt; var i, t, o = this.o; if (o.sinkD0 === undefined) o.sinkD0 = 1;
    if (Math.abs(this.fuell - this.fuellZiel) > 0.0005) { this.fuell += (this.fuellZiel - this.fuell) * Math.min(1, dt * 5); this.malen = true; }
    for (i = this.tropfen.length - 1; i >= 0; i--) { t = this.tropfen[i]; t.v += 3.4 * dt; t.y += t.v * dt; this.malen = true;
      if (t.y >= 1 - this.fuell - (o.luft || 0)) { this.tropfen.splice(i, 1); if (t.m.mild) this.mild(t.x, 0.03, (t.m.breit || 0.06) * 1.7, t.m.mild); this.zugabe(t.x, 0.03, (t.m.breit || 0.06), t.m.s || 0, t.m.d || 0, t.m.w || 0, t.m.wucht || 95, (Math.random() - 0.5) * 14); this.ringe.push({ x: t.x, t: 0 }); if (t.m.fertig) t.m.fertig(); } }
    if (this.blasRate > 0) { this.blasT = (this.blasT || 0) + dt * this.blasRate; while (this.blasT > 1) { this.blasT--; var b = this.blasStart ? this.blasStart() : [Math.random(), 0.97]; this.blasen.push({ x: b[0], y: b[1], r: 0.004 + Math.random() * 0.012, v: 0.18 + Math.random() * 0.25, p: Math.random() * 6 }); } }
    for (i = this.blasen.length - 1; i >= 0; i--) { t = this.blasen[i]; t.y -= t.v * dt; t.x += Math.sin(this.zeit * 5 + t.p) * 0.03 * dt; t.r *= 1 + dt * 0.25; if (t.y < 0) this.blasen.splice(i, 1); this.malen = true; }
    for (i = this.ringe.length - 1; i >= 0; i--) { this.ringe[i].t += dt * 1.6; if (this.ringe[i].t > 1) this.ringe.splice(i, 1); this.malen = true; }
    if (this.ruhe < 9 || this.rRest > 0) { this.schritt(dt); this.malen = true; }
    if (this.malen) { this.zeichnen(); this.malen = false; }
  };

  /* ----- Zeichnen ----- */
  P.bild = function () {
    var nx = this.nx, ny = this.ny, st = nx + 2, f = this.f, W = nx * f, H = ny * f, px = this.id.data, L = this.lut, N = this.LN, k0 = this.k, wa = this.o.wasser, S = this.S, D = this.D, Q = this.W, dichte = this.o.dichte, x, y, gx, gy, i, j, fx, fy, a, s, d, w, t, l, r, g, b, h, z = 0, q00, q10, q01, q11, tr = this.o.trueb || 0.55;
    for (y = 0; y < H; y++) {
      gy = (y + 0.5) / f + 0.5; j = gy | 0; fy = gy - j; h = 1.06 - 0.22 * (y / H);
      for (x = 0; x < W; x++) {
        gx = (x + 0.5) / f + 0.5; i = gx | 0; fx = gx - i; a = i + j * st; q00 = (1 - fx) * (1 - fy); q10 = fx * (1 - fy); q01 = (1 - fx) * fy; q11 = fx * fy;
        s = S[a] * q00 + S[a + 1] * q10 + S[a + st] * q01 + S[a + st + 1] * q11; d = (D[a] * q00 + D[a + 1] * q10 + D[a + st] * q01 + D[a + st + 1] * q11) * dichte; w = Q[a] * q00 + Q[a + 1] * q10 + Q[a + st] * q01 + Q[a + st + 1] * q11;
        t = s / (Math.abs(s) + k0); l = (((t + 1) * 0.5 * (N - 1)) | 0) * 3; d = d < 0 ? 0 : d > 1 ? 1 : d; w = w < 0 ? 0 : w > 1 ? 1 : w;
        r = wa[0] * tr * (1 - d) + L[l] * d; g = wa[1] * tr * (1 - d) + L[l + 1] * d; b = wa[2] * tr * (1 - d) + L[l + 2] * d;
        r += (246 - r) * w; g += (246 - g) * w; b += (250 - b) * w;
        px[z++] = r * h; px[z++] = g * h; px[z++] = b * h; px[z++] = 105 + 150 * Math.max(d, w);
      }
    }
    this.ig.putImageData(this.id, 0, 0);
  };
  // Innenform des Gefäßes in Einheiten 0..1 (x, y)
  var FORM = {
    becher: function (g, x, y, w, h) { var r = w * 0.09; g.moveTo(x, y); g.lineTo(x, y + h - r); g.quadraticCurveTo(x, y + h, x + r, y + h); g.lineTo(x + w - r, y + h); g.quadraticCurveTo(x + w, y + h, x + w, y + h - r); g.lineTo(x + w, y); },
    rohr: function (g, x, y, w, h) { var r = w / 2; g.moveTo(x, y); g.lineTo(x, y + h - r); g.arc(x + r, y + h - r, r, Math.PI, 0, true); g.lineTo(x + w, y); },
    kolben: function (g, x, y, w, h) { var n = w * 0.17, m = x + w / 2, r = w * 0.08, k = y + h * 0.3; g.moveTo(m - n, y); g.lineTo(m - n, k); g.lineTo(x + r * 0.3, y + h - r * 1.4); g.quadraticCurveTo(x, y + h, x + r * 1.6, y + h); g.lineTo(x + w - r * 1.6, y + h); g.quadraticCurveTo(x + w, y + h, x + w - r * 0.3, y + h - r * 1.4); g.lineTo(m + n, k); g.lineTo(m + n, y); },
    becken: function (g, x, y, w, h) { g.moveTo(x, y); g.lineTo(x, y + h); g.lineTo(x + w, y + h); g.lineTo(x + w, y); }
  };
  P.kasten = function () { var o = this.o, W = this.W0, H = this.H0, r = o.rand * W, oben = (o.oben === undefined ? 0.06 : o.oben) * H, unten = (o.unten === undefined ? 0.05 : o.unten) * H; return { x: r, y: oben, w: W - 2 * r, h: H - oben - unten }; };
  P.zeichnen = function () {
    var g = this.g, W = this.W0, H = this.H0, o = this.o, B = this.kasten(), i, t, pr = this.pr, sp, c = this.mittelfarbe(), hell = 'rgba(' + c.map(Math.round).join(',');
    g.clearRect(0, 0, W, H); if (o.form === 'eigen') { o.malen(this, g, B); return; }
    var form = FORM[o.form]; sp = B.y + B.h * (1 - this.fuell);
    // Schein auf dem Tisch
    if (o.schein !== false) { var gr = g.createRadialGradient(W / 2, B.y + B.h, 2, W / 2, B.y + B.h, B.w * 0.75); gr.addColorStop(0, hell + ',.5)'); gr.addColorStop(1, hell + ',0)'); g.save(); g.translate(0, B.y + B.h); g.scale(1, 0.22); g.translate(0, -(B.y + B.h)); g.fillStyle = gr; g.fillRect(0, B.y + B.h - B.w, W, B.w * 2); g.restore(); }
    // Glasrückwand
    g.beginPath(); form(g, B.x, B.y, B.w, B.h); g.fillStyle = 'rgba(214,226,255,.05)'; g.fill();
    // Flüssigkeit
    this.bild(); g.save(); g.beginPath(); form(g, B.x, B.y, B.w, B.h); g.clip(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    g.drawImage(this.img, B.x, sp, B.w, B.y + B.h - sp);
    if (o.imGlas) o.imGlas(g, B, sp, this);
    for (i = 0; i < this.blasen.length; i++) { t = this.blasen[i]; g.beginPath(); g.arc(B.x + t.x * B.w, sp + t.y * (B.y + B.h - sp), Math.max(1.2 * pr, t.r * B.w), 0, 6.3); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = pr * 0.9; g.stroke(); g.fillStyle = 'rgba(255,255,255,.14)'; g.fill(); }
    var ra = g.createLinearGradient(B.x, 0, B.x + B.w, 0); ra.addColorStop(0, 'rgba(10,4,16,.5)'); ra.addColorStop(0.12, 'rgba(255,255,255,.10)'); ra.addColorStop(0.28, 'rgba(255,255,255,.02)'); ra.addColorStop(0.8, 'rgba(10,4,16,.06)'); ra.addColorStop(1, 'rgba(10,4,16,.5)'); g.fillStyle = ra; g.fillRect(B.x, sp, B.w, B.y + B.h - sp); g.restore();
    // Oberfläche
    var br = this.breiteBei(1 - this.fuell, B), eh = Math.min(B.w * 0.06, B.h * 0.035); g.beginPath(); g.ellipse(B.x + B.w / 2, sp, br / 2, eh, 0, 0, 6.3); g.fillStyle = hell + ',.55)'; g.fill(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = pr; g.stroke();
    for (i = 0; i < this.ringe.length; i++) { t = this.ringe[i]; g.beginPath(); g.ellipse(B.x + t.x * B.w, sp, br * 0.42 * t.t, eh * 0.8 * t.t, 0, 0, 6.3); g.strokeStyle = 'rgba(255,255,255,' + (0.5 * (1 - t.t)) + ')'; g.stroke(); }
    // Glas vorne
    g.beginPath(); form(g, B.x, B.y, B.w, B.h); g.lineWidth = Math.max(2 * pr, B.w * 0.014); g.strokeStyle = 'rgba(226,234,255,.5)'; g.lineJoin = 'round'; g.stroke();
    if (o.form !== 'becken') { var rb = o.form === 'kolben' ? B.w * 0.36 : B.w; g.beginPath(); g.ellipse(B.x + B.w / 2, B.y, rb / 2 + pr, Math.max(2, rb * 0.045), 0, 0, 6.3); g.strokeStyle = 'rgba(226,234,255,.55)'; g.stroke(); }
    if (o.form === 'becher' || o.form === 'rohr') { g.fillStyle = 'rgba(255,255,255,.13)'; g.fillRect(B.x + B.w * 0.1, B.y + B.h * 0.06, B.w * 0.05, B.h * 0.74); }
    if (o.vorne) o.vorne(g, B, sp, this);
    // fallende Tropfen
    for (i = 0; i < this.tropfen.length; i++) { t = this.tropfen[i]; var ty = B.y + t.y * B.h, tx = B.x + t.x * B.w, tr = t.r * B.w; g.beginPath(); g.moveTo(tx, ty - tr * 2.2); g.quadraticCurveTo(tx + tr * 1.1, ty - tr * 0.4, tx + tr, ty + tr * 0.2); g.arc(tx, ty + tr * 0.2, tr, 0, Math.PI); g.quadraticCurveTo(tx - tr * 1.1, ty - tr * 0.4, tx, ty - tr * 2.2); g.fillStyle = t.m.farbe || 'rgba(214,228,255,.85)'; g.fill(); }
  };
  P.breiteBei = function (y, B) { if (this.o.form !== 'kolben') return B.w; return y < 0.3 ? B.w * 0.34 : B.w * (0.34 + (y - 0.3) / 0.7 * 0.64); };

  SR.Glas = Glas;
  // Ältere iPads: Läuft es zu langsam, rechnet die Flüssigkeit etwas gröber (SR.spar).
  // Eine gemeinsame Uhr für alle Gläser und Zeichnungen: SR.uhr.an(fn) liefert eine Funktion zum Abmelden
  var liste = [], laeuft = false, alt = 0, mittel = 0.016;
  function tick(t) { if (SR.halt) { alt = t; requestAnimationFrame(tick); return; }   // während einer Klassenrunde steht alles still
    var dt = Math.min(0.06, (t - alt) / 1000 || 0.016), i; alt = t; mittel += (dt - mittel) * 0.02; SR.spar = mittel > 0.03; for (i = liste.length - 1; i >= 0; i--) { if (liste[i]) liste[i](dt, t / 1000); } if (liste.length) requestAnimationFrame(tick); else laeuft = false; }
  SR.uhr = { an: function (fn) { liste.push(fn); if (!laeuft) { laeuft = true; alt = performance.now(); requestAnimationFrame(tick); } return function () { var i = liste.indexOf(fn); if (i >= 0) liste.splice(i, 1); }; } };
})();
