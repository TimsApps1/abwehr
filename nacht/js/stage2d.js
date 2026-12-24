/* Nachtdienst – bewegte Schaustücke für die Bühne.
   Alles auf einem 2D-Canvas, kein 3D nötig, läuft auf jedem iPad. */
(function () {
  'use strict';
  const A = window.ND;

  /* kleine Hilfe: Canvas in der richtigen Auflösung */
  function fit(cv, g) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = cv.clientWidth, h = cv.clientHeight;
    if (!w || !h) return false;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    }
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    cv.__w = w; cv.__h = h;
    return true;
  }
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };

  /* ============================================================
     Das Formen-Rennen: vier Arzneiformen laufen gegeneinander.
     ============================================================ */
  A.Race = function (host, opts) {
    const R = this;
    const forms = opts.forms;
    const TMAX = opts.tmax || 8, DUR = opts.dur || 15;

    host.innerHTML =
      '<div class="race">' +
      ' <div class="rcHead"><span class="rcK">Wirkstoff im Blut</span><b class="rcClock">0:00 h</b></div>' +
      ' <canvas class="rcCv"></canvas>' +
      ' <div class="rcBtns"><button class="btn gold" type="button" data-go>Rennen starten</button>' +
      '  <button class="btn ghost sm" type="button" data-again hidden>Noch einmal</button></div>' +
      '</div>';
    const cv = host.querySelector('.rcCv'), g = cv.getContext('2d');
    const clock = host.querySelector('.rcClock');
    const bGo = host.querySelector('[data-go]'), bAg = host.querySelector('[data-again]');

    // Kurven vorberechnen
    const data = forms.map(f => {
      const sim = A.simDose({ form: f.key });
      const N = 240, pts = [];
      let maxB = 0, maxC = 0;
      for (let i = 0; i <= N; i++) {
        const t = i / N * TMAX, s = sim(t);
        const c = s.B + s.R + s.U;          // alles, was es ins Blut geschafft hat
        pts.push({ t: t, b: s.B, c: c });
        if (s.B > maxB) maxB = s.B;
        if (c > maxC) maxC = c;
      }
      return { f: f, pts: pts, maxB: maxB, maxC: maxC, done: 0 };
    });
    const topB = Math.max(...data.map(d => d.maxB)) * 1.12;
    const topC = Math.max(...data.map(d => d.maxC));
    const val = (d, t, k) => {
      const x = Math.min(1, Math.max(0, t / TMAX)) * (d.pts.length - 1);
      const i = Math.floor(x), f2 = x - i, a = d.pts[i], b = d.pts[Math.min(d.pts.length - 1, i + 1)];
      return a[k] + (b[k] - a[k]) * f2;
    };
    // Zeit, zu der eine Form die Hälfte ihrer Aufnahme geschafft hat (= Zieleinlauf)
    data.forEach(d => {
      const ziel = topC * .5;
      d.tZiel = TMAX;
      for (const p of d.pts) if (p.c >= ziel) { d.tZiel = p.t; break; }
    });
    const order = data.slice().sort((a, b) => a.tZiel - b.tZiel);

    let t = 0, raf = 0, running = false, last = 0, winner = null;

    function draw() {
      if (!fit(cv, g)) return;
      const w = cv.__w, h = cv.__h;
      g.clearRect(0, 0, w, h);
      const n = data.length;
      const padL = 54, padR = 16;
      const trackH = Math.min(46, (h * .52) / n);
      const topPad = 8;
      const trackW = w - padL - padR;

      /* Laufbahnen */
      data.forEach((d, i) => {
        const y = topPad + i * (trackH + 7);
        g.fillStyle = 'rgba(255,255,255,.05)';
        rr(g, padL, y, trackW, trackH, trackH / 2); g.fill();
        // Ziellinie
        g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 2;
        g.setLineDash([4, 4]);
        g.beginPath(); g.moveTo(padL + trackW - 10, y + 2); g.lineTo(padL + trackW - 10, y + trackH - 2); g.stroke();
        g.setLineDash([]);
        // Läufer
        const c = val(d, t, 'c');
        const p = Math.min(1, c / (topC * .5));
        const x = padL + 14 + p * (trackW - 34);
        // Spur
        const grad = g.createLinearGradient(padL, 0, x, 0);
        grad.addColorStop(0, d.f.color + '00'); grad.addColorStop(1, d.f.color + 'cc');
        g.fillStyle = grad;
        rr(g, padL, y + trackH * .28, Math.max(0, x - padL), trackH * .44, trackH * .22); g.fill();
        // Kugel
        g.save();
        g.shadowColor = d.f.color; g.shadowBlur = 14;
        g.fillStyle = d.f.color;
        g.beginPath(); g.arc(x, y + trackH / 2, trackH * .33, 0, 6.3); g.fill();
        g.restore();
        g.font = (trackH * .42) + 'px system-ui';
        g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(d.f.icon, x, y + trackH / 2 + 1);
        // Name
        g.font = '600 12px system-ui'; g.textAlign = 'left'; g.fillStyle = d.f.color;
        g.fillText(d.f.name, 2, y + trackH / 2);
        if (p >= 1 && !d.done) { d.done = t; if (!winner) winner = d; }
        if (d.done) {
          g.font = '700 12px system-ui'; g.textAlign = 'right'; g.fillStyle = '#fff';
          g.fillText(A.clockStr(d.done) + ' h', x - trackH * .45, y + trackH / 2);
        }
      });

      /* Kurven darunter */
      const cy0 = topPad + n * (trackH + 7) + 14, ch = h - cy0 - 20;
      if (ch > 40) {
        g.strokeStyle = 'rgba(255,255,255,.14)'; g.lineWidth = 1;
        g.beginPath(); g.moveTo(padL, cy0 + ch); g.lineTo(w - padR, cy0 + ch); g.stroke();
        g.fillStyle = 'rgba(255,255,255,.45)'; g.font = '11px system-ui'; g.textAlign = 'left'; g.textBaseline = 'top';
        g.fillText('0', padL, cy0 + ch + 4);
        g.textAlign = 'right'; g.fillText(TMAX + ' h', w - padR, cy0 + ch + 4);
        data.forEach(d => {
          g.strokeStyle = d.f.color; g.lineWidth = 2.6; g.beginPath();
          let on = false;
          for (let i = 0; i < d.pts.length; i++) {
            const p = d.pts[i]; if (p.t > t) break;
            const x = padL + (p.t / TMAX) * (w - padL - padR);
            const y = cy0 + ch - (p.b / topB) * ch;
            if (!on) { g.moveTo(x, y); on = true; } else g.lineTo(x, y);
          }
          g.stroke();
        });
      }
      clock.textContent = A.clockStr(t) + ' h';
    }

    function loop(now) {
      if (!running) return;
      raf = requestAnimationFrame(loop);
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      t = Math.min(TMAX, t + dt * (TMAX / DUR));
      draw();
      if (t >= TMAX) { running = false; finish(); }
    }
    function finish() {
      bGo.hidden = true; bAg.hidden = false;
      opts.onEnd && opts.onEnd(order.map(d => d.f.key), order);
    }
    bGo.onclick = () => { if (running) return; t = 0; data.forEach(d => d.done = 0); winner = null; running = true; last = performance.now(); raf = requestAnimationFrame(loop); bGo.disabled = true; };
    bAg.onclick = () => { bGo.disabled = false; bGo.hidden = false; bAg.hidden = true; t = 0; data.forEach(d => d.done = 0); winner = null; draw(); };

    const ro = new ResizeObserver(() => draw());
    ro.observe(cv);
    draw();
    R.destroy = () => { running = false; cancelAnimationFrame(raf); ro.disconnect(); };
    R.order = order.map(d => d.f.key);
  };

  /* ============================================================
     Der Reaktionstest: groß, mit Balken aus den eigenen Werten.
     ============================================================ */
  /* Balken aus den eigenen Messwerten, auch ausserhalb des Tests nutzbar */
  A.reactBars = function (cv, res, need) {
    const g = cv.getContext('2d');
    if (!fit(cv, g)) return;
    const w = cv.__w, h = cv.__h;
    g.clearRect(0, 0, w, h);
    const all = res.ohne.concat(res.mit);
    if (!all.length) {
      g.fillStyle = 'rgba(255,255,255,.35)'; g.font = '13px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('Deine Zeiten erscheinen hier.', w / 2, h / 2); return;
    }
    const max = Math.max(450, Math.max.apply(null, all) * 1.12);
    const bw = Math.min(28, (w - 56) / (need * 2));
    const gap = 6, base = h - 24;
    const setW = need * (bw + gap);
    const x1 = 14, x2 = Math.max(x1 + setW + 24, w - setW - 14);
    const drawSet = (arr, x0, col) => arr.forEach((v, i) => {
      const bh = Math.max(3, (v / max) * (base - 16));
      const x = x0 + i * (bw + gap);
      g.fillStyle = col; rr(g, x, base - bh, bw, bh, 4); g.fill();
      g.fillStyle = 'rgba(255,255,255,.8)'; g.font = '10px system-ui'; g.textAlign = 'center'; g.textBaseline = 'bottom';
      g.fillText(v, x + bw / 2, base - bh - 3);
    });
    drawSet(res.ohne, x1, '#9fb4d8');
    drawSet(res.mit, x2, '#ffc24a');
    g.font = '600 11px system-ui'; g.textAlign = 'left'; g.textBaseline = 'top';
    g.fillStyle = '#9fb4d8'; g.fillText('ohne Band', x1, base + 6);
    g.fillStyle = '#ffc24a'; g.fillText('mit Band', x2, base + 6);
    const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
    [[res.ohne, x1, '#9fb4d8'], [res.mit, x2, '#ffc24a']].forEach(function (e) {
      const a = e[0], x0 = e[1], col = e[2];
      if (a.length < 2) return;
      const y = base - (avg(a) / max) * (base - 16);
      g.strokeStyle = col; g.lineWidth = 1.5; g.setLineDash([5, 4]);
      g.beginPath(); g.moveTo(x0 - 5, y); g.lineTo(x0 + setW, y); g.stroke(); g.setLineDash([]);
    });
  };

  A.React = function (host, opts) {
    const R = this;
    const need = opts.need || 5;
    const res = opts.res;           // {ohne:[], mit:[]}
    let round = res.ohne.length >= need ? 'mit' : 'ohne';

    host.innerHTML =
      '<div class="rt2">' +
      ' <div class="rt2head"><span class="rt2k" data-k>Durchgang 1 · ohne Band</span><b data-cnt>0 von ' + need + '</b></div>' +
      ' <button class="rt2pad" type="button" data-pad><span data-big>Tippen zum Starten</span><small data-sub>Tippe, sobald das Feld grün wird</small></button>' +
      ' <canvas class="rt2cv" data-cv></canvas>' +
      '</div>';
    const pad = host.querySelector('[data-pad]'), big = host.querySelector('[data-big]'),
      sub = host.querySelector('[data-sub]'), cnt = host.querySelector('[data-cnt]'),
      kk = host.querySelector('[data-k]'), cv = host.querySelector('[data-cv]'), g = cv.getContext('2d');

    function head() {
      kk.textContent = round === 'ohne' ? 'Durchgang 1 · ohne Band' : 'Durchgang 2 · mit Band';
      cnt.textContent = res[round].length + ' von ' + need;
    }
    const draw = () => A.reactBars(cv, res, need);

    let state = 'idle', t0 = 0, timer = 0;
    pad.addEventListener('pointerdown', ev => { ev.preventDefault(); pad.onclick(); }, {passive:false});
    pad.onclick = () => {
      if (state === 'idle') {
        if (res[round].length >= need) return;
        state = 'wait'; pad.dataset.s = 'wait'; big.textContent = 'Warte …'; sub.textContent = 'Noch nicht tippen';
        timer = setTimeout(() => { state = 'go'; t0 = performance.now(); pad.dataset.s = 'go'; big.textContent = 'JETZT!'; sub.textContent = ''; }, A.rand(1300, 3400));
        return;
      }
      if (state === 'wait') {
        clearTimeout(timer); state = 'idle'; pad.dataset.s = ''; big.textContent = 'Zu früh'; sub.textContent = 'Noch einmal tippen';
        return;
      }
      if (state === 'go') {
        const ms = Math.round(performance.now() - t0);
        state = 'idle'; pad.dataset.s = '';
        res[round].push(ms);
        big.textContent = ms + ' ms'; sub.textContent = 'Tippen für den nächsten Versuch';
        head(); draw();
        if (round === 'ohne' && res.ohne.length >= need) {
          round = 'mit'; head();
          big.textContent = 'Band anlegen'; sub.textContent = 'Nimm ein Haargummi, dann weiter tippen';
        }
        if (res.mit.length >= need) {
          big.textContent = 'Fertig'; sub.textContent = 'Alle Messungen sind da';
          pad.disabled = true;
          opts.onDone && opts.onDone();
        }
      }
    };
    head(); draw();
    const ro = new ResizeObserver(() => draw()); ro.observe(cv);
    R.redraw = draw;
    R.destroy = () => { clearTimeout(timer); ro.disconnect(); };
  };

  /* ============================================================
     Die Petrischale: zeigt eine Liste {res, dead} als lebende Schale.
     Die Spiellogik bleibt in der Station, hier wird nur gezeichnet.
     ============================================================ */
  A.Dish = function (host) {
    const D = this;
    host.innerHTML = '<canvas class="peCv" data-cv></canvas>';
    const cv = host.querySelector('[data-cv]'), g = cv.getContext('2d');
    let cells = [], raf = 0, t = 0, last = 0;

    function place(n) {
      // Punkte gleichmäßig auf der Schale verteilen (Sonnenblumenmuster)
      const out = [], ga = Math.PI * (3 - Math.sqrt(5));
      for (let i = 0; i < n; i++) {
        const r = Math.sqrt((i + .5) / n) * .86, a = i * ga;
        out.push([Math.cos(a) * r, Math.sin(a) * r]);
      }
      return out;
    }
    D.set = function (list) {
      const pos = place(list.length);
      const old = cells;
      cells = list.map((b, i) => {
        const was = old[i];
        return {
          x: pos[i][0], y: pos[i][1], res: !!b.res, dead: !!b.dead,
          a: was ? was.a : 0, want: b.dead ? 0 : 1,
          grow: was ? was.grow : 0, w: was ? was.w : .78 + Math.random() * .44,
          p: was ? was.p : Math.random() * 6.283
        };
      });
      run();
    };
    function run() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }
    function loop(now) {
      const dt = Math.min(.05, (now - last) / 1000); last = now; t += dt;
      let moving = false;
      cells.forEach(c => {
        const d = c.want - c.a;
        if (Math.abs(d) > .005) { c.a += d * Math.min(1, dt * 5); moving = true; }
        else c.a = c.want;
      });
      paint();
      raf = moving ? requestAnimationFrame(loop) : 0;
    }
    function paint() {
      if (!fit(cv, g)) return;
      const w = cv.__w, h = cv.__h, cx = w / 2, cy = h / 2, rad = Math.min(w, h) / 2 - 8;
      g.clearRect(0, 0, w, h);
      const gr = g.createRadialGradient(cx - rad * .32, cy - rad * .32, rad * .08, cx, cy, rad);
      gr.addColorStop(0, '#f8f2de'); gr.addColorStop(.74, '#e7ddbe'); gr.addColorStop(1, '#cbc098');
      g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, rad, 0, 6.3); g.fill();
      g.strokeStyle = 'rgba(255,255,255,.2)'; g.lineWidth = 6; g.stroke();
      g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 2; g.stroke();
      const rc = Math.max(7, rad / 8.5);
      cells.forEach(c => {
        if (c.a <= .02) return;
        const x = cx + c.x * rad * .9, y = cy + c.y * rad * .9;
        const sc = .5 + .5 * c.a;
        g.save(); g.globalAlpha = Math.min(1, c.a);
        g.translate(x, y); g.rotate(c.p + Math.sin(t * .8 + c.p) * .12);
        g.fillStyle = c.res ? '#d6263a' : '#3b82f6';
        g.beginPath(); g.ellipse(0, 0, rc * c.w * sc, rc * c.w * .68 * sc, 0, 0, 6.3); g.fill();
        if (c.res && c.a > .6) {
          g.rotate(-(c.p + Math.sin(t * .8 + c.p) * .12));
          g.fillStyle = '#fff'; g.font = '700 ' + Math.round(rc * .82) + 'px system-ui';
          g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('R', 0, 0);
        }
        g.restore();
      });
    }
    const ro = new ResizeObserver(() => paint()); ro.observe(cv);
    D.destroy = () => { cancelAnimationFrame(raf); ro.disconnect(); };
    paint();
  };
})();
