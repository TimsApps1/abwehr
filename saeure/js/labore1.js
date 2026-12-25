// Labore zu Kapitel 1 und 2: Tatort, Rotkohl-Indikator, pH messen, Verdünnen, Regenfass
window.SR = window.SR || {}; SR.LAB = SR.LAB || {};
(function () {
  'use strict';
  function tippWeg(L) { setTimeout(function () { function weg() { L.feld.removeEventListener('pointerdown', weg); if (L.lebt()) L.meldung(''); } L.feld.addEventListener('pointerdown', weg); }, 300); }
  /* ----- Der dunkle Tatort ----- */
  SR.LAB.tatort = async function (L) {
    var SP = [
      { id: 'handy', x: 0.256, y: 0.875, n: 0.86, name: 'Ein Handy', text: 'Das Display ist gesprungen. 38 verpasste Anrufe. Auf dem Sperrbild hält ein Mann eine alte Münze in die Kamera.' },
      { id: 'kanister', x: 0.47, y: 0.709, n: 0.7, name: 'Ein Kanister', text: 'Halb leer. Das Etikett hat jemand abgekratzt.' },
      { id: 'fass', x: 0.631, y: 0.654, n: 0.72, name: 'Das Fass', text: 'Innen ist es mit Kunststoff beschichtet. 200 Liter passen hinein. Jetzt sind etwa 40 Liter darin. Ganz leise sprudelt etwas.' },
      { id: 'pfuetze', x: 0.606, y: 0.897, n: 0.9, name: 'Der Abfluss', text: 'Hier hat jemand etwas weggeschüttet. Die Pfütze fühlt sich bestimmt glitschig an. Nicht anfassen!' },
      { id: 'kruste', x: 0.854, y: 0.883, n: 0.9, name: 'Weiße Kristalle', text: 'Neben dem Abfluss liegt ein weißes Pulver. Darin ist der Abdruck von einem Stiefel.' },
      { id: 'flasche', x: 0.926, y: 0.695, n: 0.7, name: 'Eine Flasche', text: 'Durchsichtig, kein Etikett. Ist das Wasser? Man sieht es nicht.' }], n = SP.length, T, offen = false, K = SR.kapStand('k1'), schon = K.sp = K.sp && K.sp.length < n ? K.sp : [];
    L.auftrag(schon.length ? 'Weiter geht’s. **' + schon.length + ' von 6 Spuren** hast du schon. Such die anderen.' : 'Zieh die Taschenlampe mit dem Finger über das Bild. Finde alle **6 Spuren** und tippe sie an.'); if (!L.wieder) L.merken(1);
    var pkt = SR.el('<div class="schrank">' + SP.map(function (x, i) { return '<i' + (i < schon.length ? ' class="v"' : '') + '></i>'; }).join('') + '</div>'), platz = SR.el('<div style="width:100%;display:grid;justify-items:center"></div>');
    L.fuss.insertBefore(platz, L.fuss.firstChild); L.fuss.insertBefore(pkt, L.fuss.firstChild); SR.raumklang('halle'); L.auf(function () { SR.raumklang(null); });
    await new Promise(function (fertig) {
      T = new SR.Tatort(L.feld, { spuren: SP, schon: schon.slice(), sperr: function () { return offen; }, fehler: function () { L.meldung('Das Bild lädt nicht. Prüf dein WLAN und öffne das Labor noch einmal.', 'nein'); }, beiFund: function (s, z) {
        if (offen) return; offen = true; if (schon.indexOf(s.id) < 0) { schon.push(s.id); SR.sichern(); } SR.klang('schalter'); [].forEach.call(pkt.children, function (i, k) { i.classList.toggle('v', k < z); }); L.meldung('');
        platz.innerHTML = '<div class="tt-karte"><h3>' + SR.esc(s.name) + '</h3><p>' + SR.esc(s.text) + '</p></div>'; if (SR.S.vor) SR.lies(s.text, 'aydin');
        L.weiter(z < n ? 'Weiter suchen' : 'Alle Spuren gesichert').then(function () { platz.innerHTML = ''; offen = false; if (z >= n && !SP.some(function (q) { return !q.weg && q !== s && false; })) fertig(); });
      } });
      L.auf(function () { T.weg(); });
      L.tippen(function () { if (offen) return; var s = T.hinweis(); L.meldung(s ? 'Leuchte einmal hierhin.' : 'Alle Spuren sind sichtbar. Tippe die Kreise an.'); tippWeg(L); });
    });
    await L.warte(500);
  };

  /* ----- Der Stollen: noch einmal die Taschenlampe. Diesmal sitzt am Ende jemand im Licht. ----- */
  SR.LAB.stollen = async function (L) {
    var SP = [
      { id: 'dosen', x: 0.79, y: 0.82, n: 0.9, name: 'Dosen und Kocher', text: 'Leere Raviolidosen. Und der Kocher ist noch warm.' },
      { id: 'fels', x: 0.13, y: 0.3, n: 0.6, name: 'Die Felswand', text: 'Grauer Kalkstein. Solche Steinchen steckten in Svens Stiefeln. Sie haben dir den Weg gezeigt.' },
      { id: 'falk', x: 0.585, y: 0.46, lx: 0.51, ly: 0.32, n: 0.84, name: 'Da ist jemand!', text: 'Er hält sich die Hand vor die Augen und grinst. In deinem Licht blitzen **zwei Goldkronen**. Robin Falk, 34, quicklebendig.' }], T, offen = false;
    L.auftrag('Es ist stockdunkel, und irgendwo tropft es. **Leuchte den Stollen ab** und tippe an, was du findest.'); var platz = SR.el('<div style="width:100%;display:grid;justify-items:center"></div>'); L.fuss.insertBefore(platz, L.fuss.firstChild); SR.raumklang('halle'); L.auf(function () { SR.raumklang(null); });
    await new Promise(function (fertig) {
      T = new SR.Tatort(L.feld, { spuren: SP, bild: 'img/stollen.jpg', tiefe: 'img/stollen-tiefe.jpg', asp: 1100 / 738, start: { x: 0.86, y: 0.84 }, sperr: function () { return offen; }, fehler: function () { L.meldung('Das Bild lädt nicht. Prüf dein WLAN und öffne das Labor noch einmal.', 'nein'); }, beiFund: function (s) {
        if (offen) return; offen = true; var er = s.id === 'falk'; SR.klang(er ? 'dreh' : 'schalter'); L.meldung(''); platz.innerHTML = '<div class="tt-karte"><h3>' + SR.esc(s.name) + '</h3><p>' + SR.tx(s.text) + '</p></div>'; if (SR.S.vor) SR.lies(s.text, 'aydin');
        L.weiter(er ? 'Hellwig rufen' : 'Weiter leuchten').then(function () { platz.innerHTML = ''; offen = false; if (er) fertig(); });
      } });
      L.auf(function () { T.weg(); }); L.tippen(function () { if (offen) return; var s = T.hinweis(); L.meldung(s ? 'Leuchte einmal hierhin.' : 'Tippe die Kreise an.'); tippWeg(L); });
    });
  };

  /* ----- Rotkohlsaft als Indikator ----- */
  var PROBEN = [
    { n: 'Zitronen\u00adsaft', kl: 'Zitronensaft', ph: 2, w: [226, 222, 170] }, { n: 'Essig', kl: 'Essig', ph: 3, w: [214, 210, 190] }, { n: 'Reines Wasser', kl: 'Reines Wasser', ph: 7 },
    { n: 'Natron', kl: 'Natron in Wasser', ph: 8.5 }, { n: 'Kern\u00adseife', kl: 'Kernseife', ph: 10, w: [206, 210, 214] }, { n: 'Rohr\u00adreiniger', kl: 'Rohrreiniger', ph: 14 }];
  // Drei Tropfen Rotkohlsaft: anfangs violett, dann nimmt er die Farbe der Probe an
  function faerben(e, d) { var i, g = e.glas; for (i = 0; i < 3; i++) (function (i) { setTimeout(function () { g.tropf(0.36 + i * 0.14, { d: d || 0.3, mild: 0.96, farbe: '#7a45be', r: 0.05, breit: 0.09, wucht: 110 }); SR.klang('tropfen'); }, i * 210); })(i); }
  SR.faerben = faerben;
  function glasVon(p, k) { return { n: p.n, k: k || '', nx: 34, ny: 60, form: 'rohr', rand: 0.17, s: p.ph === 7 ? 0 : p.ph < 7 ? 1 : -1, ph: p.ph === 7 ? function (s) { return 7 - s * 3; } : p.ph < 7 ? SR.phWeich(p.ph, 0.2) : SR.phWeich(14 - p.ph, 0.2), wasser: p.w || [176, 196, 214], fuell: 0.7 }; }

  SR.LAB.indikator = async function (L) {
    var box = SR.el('<div class="mitte"><div class="reihe" style="--n:6"></div><div class="unten" style="width:100%"></div><div class="werkzeug">' + SR.pipette('#7a45be', 'Rotkohlsaft') + '</div></div>'), reihe = box.querySelector('.reihe'), unten = box.querySelector('.unten'), wz = box.querySelector('.werkzeug'), P = SR.mischen(PROBEN), phase = 1, frei = null, offen = 6, versuch = 0;
    var war = !L.echt && L.stand >= 2;   // schon geordnet, dann das Labor verlassen
    if (L.echt || war) P = PROBEN; else if (P.every(function (p, i) { return p === PROBEN[i]; })) P.reverse();
    L.feld.appendChild(box); P.forEach(function (p) { var f = SR.el('<div class="fach"></div>'), e; reihe.appendChild(f); e = SR.probe(L, f, glasVon(p, 'platz teil')); e.p = p; });
    if (!L.echt && !war) L.auftrag({ G: 'Diese sechs Proben kennst du von zu Hause. Gib in jedes Glas **Rotkohlsaft**. Zieh die Pipette auf ein Glas oder tippe das Glas an.', E: 'Sechs Proben aus dem Haushalt. Gib in jedes Glas **Rotkohlsaft** und beobachte die Farbe.' }, 1, 4);
    function test(e) { if (phase !== 1 && phase !== 4) return; if (e.tat) return; e.tat = 1; faerben(e); offen--; var p = e.p; setTimeout(function () { if (!L.lebt()) return; e.querySelector('.schild').insertAdjacentHTML('beforeend', '<span class="farbn">' + SR.farbe.name(p.ph) + '</span>'); L.meldung(p.kl + ' wird **' + SR.farbe.name(p.ph) + '**.' + (p.ph === 14 ? ' Zu Hause nie damit experimentieren: Rohrreiniger verätzt Haut und Augen.' : '')); }, 900); if (!offen && frei) setTimeout(frei, 2300); }
    SR.ziehen(box, { teil: '.pipette', platz: '.probe', lege: function (t, p) { test(p); }, tipp: function () { L.meldung('Tippe jetzt ein Glas an.'); return true; } });
    // Gläser tauschen: eigenes Ziehen, nur in Phase 2
    SR.ziehen(reihe, { teil: '.probe', platz: '.fach', sperr: function (t) { return phase !== 2 || t && t.classList && t.classList.contains('fest'); }, lege: function (t, f) { var alt = t.parentNode, dort = f.firstElementChild; if (dort === t) return; if (f.classList.contains('fest')) { L.meldung('Dieses Glas steht schon richtig. Such einen anderen Platz.'); return; } f.appendChild(t); alt.appendChild(dort); [].forEach.call(reihe.querySelectorAll('.probe'), function (x) { x.classList.remove('falsch', 'richtig'); }); L.meldung(''); tippNeu(); } });
    var TIP = { 1: ['Welches Glas sieht dem Zitronensaft am ähnlichsten?', 'Pink liegt zwischen Rot und Violett. Es gehört an die zweite Stelle.'], 3: ['Welche Farbe ist dem Violett am ähnlichsten?', 'Rechts vom Wasser kommt Blau.'], 4: ['Was kommt gleich nach Blau: Blaugrün oder Gelb?', 'Blaugrün gehört neben Blau, Gelb ganz nach rechts.'] };
    function tippNeu() { var l = [].slice.call(reihe.querySelectorAll('.probe')), i = 0; while (i < 6 && l[i].p === PROBEN[i]) i++; L.tipps(TIP[Math.min(i, 4)] || ['Alles steht richtig. Tippe auf „Reihenfolge prüfen“.']); }
    box.addEventListener('click', function (e) { var p = e.target.closest('.probe'); if (p && (phase === 1 || phase === 4)) test(p); });
    // Die Klasse hat die Proben schon im echten Versuch getestet und geordnet: Dann stehen sie fertig da.
    if (L.echt || war) [].forEach.call(reihe.querySelectorAll('.probe'), function (e, i) { e.glas.D.fill(0.9); e.glas.dM = 0.9; e.glas.malen = true; e.tat = 1; e.querySelector('.schild').insertAdjacentHTML('beforeend', '<span class="farbn">' + SR.farbe.name(PROBEN[i].ph) + '</span>'); });
    else await selbst();
    async function selbst() {
      await new Promise(function (r) { frei = r; });

      // 2: nach Farbe ordnen
      phase = 2; wz.hidden = true; (function () { var fa = reihe.children, l = [].slice.call(reihe.querySelectorAll('.probe')); [0, 2].forEach(function (i) { var e = l.filter(function (x) { return x.p === PROBEN[i]; })[0], dort = fa[i].firstElementChild; if (dort !== e) { e.parentNode.appendChild(dort); fa[i].appendChild(e); } e.classList.add('fest'); fa[i].classList.add('fest'); }); })();
      L.auftrag('Zwei Gläser stehen schon richtig: Zitronensaft ist **sauer**, reines Wasser ist es nicht. Wo gehören die anderen hin? Zieh ein Glas auf ein anderes, dann tauschen sie.', 2, 4);
      tippNeu();
      await new Promise(function (fertig) {
        L.knoepfe([['Reihenfolge prüfen', function () {
          var l = [].slice.call(reihe.querySelectorAll('.probe')), ok = 0; l.forEach(function (e, i) { var g = e.p === PROBEN[i]; ok += g ? 1 : 0; e.classList.toggle('richtig', g); e.classList.toggle('falsch', !g); });
          if (ok < 6) { SR.merkeErst('ordnen', false); versuch++; L.meldung(ok === 2 ? 'Noch passt es nicht. Welches Glas sieht dem Zitronensaft am ähnlichsten?' : ok + ' von 6 Gläsern stehen richtig.', 'nein'); return; }
          SR.merkeErst('ordnen', versuch === 0); L.punkte('ordnen', 60, versuch); L.knoepfe([]); L.meldung('Du hast eine **Farbskala** gebaut. Links ist es sauer. Was ist wohl rechts?', 'ok'); setTimeout(fertig, 1700);
        }]]);
      });
    }
    // 3: Schilder sauer, neutral, alkalisch
    phase = 3; versuch = 0; if (L.stand < 3) { if (!L.echt) L.merken(2); [].forEach.call(reihe.querySelectorAll('.probe'), function (x) { x.classList.remove('richtig'); });
    unten.innerHTML = '<div class="zonen" style="grid-template-columns:2fr 1fr 3fr"><div class="zone platz" data-z="sauer">?</div><div class="zone platz" data-z="neutral">?</div><div class="zone platz" data-z="alkalisch">?</div></div>'; wz.hidden = false; wz.innerHTML = SR.mischen(['sauer', 'neutral', 'alkalisch']).map(function (x) { return '<div class="karteik teil" data-z="' + x + '">' + x + '</div>'; }).join('');
    L.auftrag((L.echt ? 'So sieht eure Reihe aus, wenn alles klappt. ' : '') + 'Zitronensaft und Essig schmecken sauer. Wasser ist **neutral**. Das Gegenteil von sauer heißt **alkalisch**. Zieh die Schilder unter die richtigen Gläser.', L.echt ? 1 : 3, L.echt ? 2 : 4);
    L.tipps(['Welche beiden Proben kennst du aus dem Salat?', 'Rot und Pink heißt sauer. Violett ist neutral.']);
    await new Promise(function (fertig) {
      var n = 0; SR.ziehen(box, { teil: '.karteik', platz: '.zone', lege: function (t, z) { if (z.classList.contains('voll')) return; if (t.dataset.z !== z.dataset.z) { SR.merkeErst('schilder', false); versuch++; L.meldung(z.dataset.z === 'sauer' ? 'Hier stehen Zitronensaft und Essig. Wie schmecken die?' : z.dataset.z === 'neutral' ? 'Hier steht reines Wasser. Es ist nicht sauer und nicht das Gegenteil.' : 'Hier stehen Natron, Seife und Rohrreiniger. Keins davon ist sauer.', 'nein'); return; } z.classList.add('voll'); z.textContent = t.dataset.z; t.remove(); SR.klang('ok'); if (n < 2) L.meldung(''); if (++n === 3) { SR.merkeErst('schilder', versuch === 0); L.punkte('schilder', 40, versuch); L.meldung('Rot heißt **sauer**, Violett heißt **neutral**, Blau bis Gelb heißt **alkalisch**. Alkalische Lösungen nennt man auch [[lauge|Laugen]].', 'ok'); fertig(); } } });
    });
    L.wissen(); await L.weiter('Jetzt die Spuren vom Tatort'); if (!L.echt) L.merken(3); } L.wissen();

    // 4: Proben vom Tatort
    phase = 4; offen = 4; var TP = [{ n: 'Fass', kl: 'Die Probe aus dem Fass', ph: 3, a: 'sauer' }, { n: 'Abfluss', kl: 'Die Probe vom Abfluss', ph: 13.8, a: 'alkalisch' }, { n: 'Kanister', kl: 'Die Probe aus dem Kanister', ph: 1, a: 'sauer' }, { n: 'Flasche', kl: 'Die Probe aus der Flasche', ph: 7, a: 'neutral' }];
    reihe.innerHTML = ''; reihe.style.setProperty('--n', 4); unten.innerHTML = '<div class="reihe" style="--n:4"></div>'; var ant = unten.firstElementChild; TP.forEach(function (p) { var e = SR.probe(L, reihe, glasVon(p)); e.p = p; e.tat = 0; });
    wz.innerHTML = SR.pipette('#7a45be', 'Rotkohlsaft'); L.auftrag('Vier Proben vom Tatort. Alle sind durchsichtig wie Wasser. Gib Rotkohlsaft dazu.', L.echt ? 2 : 4, L.echt ? 2 : 4); L.tipps([]);
    await new Promise(function (r) { frei = r; });
    wz.hidden = true; L.auftrag('Was bedeuten die Farben? Tippe unter jedem Glas das richtige Wort an.', L.echt ? 2 : 4, L.echt ? 2 : 4); L.tipps(['Vergleiche mit deiner Farbskala: Rot steht beim Zitronensaft.', 'Violett war das reine Wasser. Gelb war der Rohrreiniger.']);
    await new Promise(function (fertig) {
      var n = 0; TP.forEach(function (p) { var v = 0, d = SR.el('<div class="dreier">' + ['sauer', 'neutral', 'alkalisch'].map(function (x) { return '<button type="button" data-a="' + x + '">' + x + '</button>'; }).join('') + '</div>'); ant.appendChild(d); d.addEventListener('click', function (ev) { var b = ev.target.closest('button'); if (!b || b.disabled) return; if (b.dataset.a !== p.a) { SR.merkeErst('t-' + p.n, false, b.dataset.a); v++; b.disabled = true; b.classList.add('nein'); L.meldung('Diese Farbe ist ' + SR.farbe.name(p.ph) + '. Wo stand sie auf deiner Skala?', 'nein'); return; } SR.merkeErst('t-' + p.n, v === 0); [].forEach.call(d.children, function (x) { x.disabled = true; }); b.classList.add('ok'); L.punkte('t-' + p.n, 25, v, b); L.meldung(p.kl + ' ist **' + p.a + '**.', 'ok'); if (++n === 4) setTimeout(fertig, 1100); }); });
    });
    L.meldung('Säure im Fass. Und am Abfluss eine starke Lauge, so stark wie Rohrreiniger.', 'ok'); await L.weiter('Bericht an Aydin');
  };

  function halten(b, an) { function aus() { an(false); } b.addEventListener('pointerdown', function (e) { an(true); e.preventDefault(); }); ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { b.addEventListener(n, aus); }); b.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') an(true); }); b.addEventListener('keyup', aus); }
  /* ----- Hellwigs Knie: Erste Hilfe, wenn Lauge auf der Haut ist ----- */
  // Der Blick aufs Bein: Hosenbein, Knie, Lauge, Wasserstrahl. B.stoff = wie weit der Stoff reicht, B.lauge und B.rot = 0 bis 1
  function beinBild(L, c, B) {
    var tr = [], g = c.getContext('2d'), haar = []; for (var i = 0; i < 46; i++) haar.push([0.6 + Math.random() * 0.33, Math.random() * 1.5 - 0.75, Math.random()]);
    function misch(a, b, t) { return a + (b - a) * t; }
    function punkt(t, W, H) { var A = [-0.06, 0.47], K = [0.47, 0.37], C = [0.525, 0.5], D = [0.49, 1.12], Q = [0.545, 0.352], x, y, dx, dy, u; if (t < 0.5) { u = t / 0.5; x = misch(A[0], K[0], u); y = misch(A[1], K[1], u); dx = K[0] - A[0]; dy = K[1] - A[1]; } else if (t < 0.64) { u = (t - 0.5) / 0.14; x = (1 - u) * (1 - u) * K[0] + 2 * (1 - u) * u * Q[0] + u * u * C[0]; y = (1 - u) * (1 - u) * K[1] + 2 * (1 - u) * u * Q[1] + u * u * C[1]; dx = misch(Q[0] - K[0], C[0] - Q[0], u); dy = misch(Q[1] - K[1], C[1] - Q[1], u); } else { u = (t - 0.64) / 0.36; x = misch(C[0], D[0], u); y = misch(C[1], D[1], u); dx = D[0] - C[0]; dy = D[1] - C[1]; } dx *= W; dy *= H; var l = Math.hypot(dx, dy) || 1; return [x * W, y * H, dx / l, dy / l]; }
    function breit(t, s) { return s * (t < 0.5 ? misch(0.205, 0.155, t / 0.5) : t < 0.64 ? misch(0.155, 0.138, (t - 0.5) / 0.14) : t < 0.78 ? misch(0.138, 0.148, (t - 0.64) / 0.14) : misch(0.148, 0.086, (t - 0.78) / 0.22)); }
    function form(a, b, W, H, s, mehr) { var l = [], r = [], n = 130, i, t, p, w; for (i = 0; i <= n; i++) { t = misch(a, b, i / n); p = punkt(t, W, H); w = breit(t, s) * (1 + (mehr || 0)); l.push([p[0] - p[3] * -w, p[1] + p[2] * -w]); r.push([p[0] + p[3] * -w, p[1] - p[2] * -w]); } g.beginPath(); l.concat(r.reverse()).forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.closePath(); }
    function streif(a, b, W, H, s, seite, dick, farbe) { g.beginPath(); for (var i = 0; i <= 40; i++) { var t = misch(a, b, i / 40), p = punkt(t, W, H), w = breit(t, s) * seite; g[i ? 'lineTo' : 'moveTo'](p[0] + p[3] * w, p[1] - p[2] * w); } g.strokeStyle = farbe; g.lineWidth = dick * s; g.lineCap = 'round'; g.stroke(); }
    L.uhr(function (dt) {
      var r = c.getBoundingClientRect(), pr = Math.min(window.devicePixelRatio || 1, 2), W = Math.round(r.width * pr), H = Math.round(r.height * pr), s = Math.min(W, H * 1.15), kx = W * 0.527, ky = H * 0.4, i, p, w, q; if (!W || !H) return; if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } g.clearRect(0, 0, W, H);
      // Haut
      form(0, 1, W, H, s); w = g.createLinearGradient(W * 0.36, 0, W * 0.68, 0); w.addColorStop(0, '#b97c5a'); w.addColorStop(0.45, '#e2a983'); w.addColorStop(0.75, '#f0bd97'); w.addColorStop(1, '#cf906c'); g.fillStyle = w; g.fill(); g.save(); g.clip();
      streif(0.05, 0.98, W, H, s, -0.55, 0.1, 'rgba(120,66,44,.2)'); streif(0.05, 0.98, W, H, s, 0.45, 0.07, 'rgba(255,232,210,.2)'); g.strokeStyle = 'rgba(134,78,52,.42)'; g.lineWidth = s * 0.006; [[0.1, 0.3, 2.6], [0.075, 0.5, 2.9]].forEach(function (a) { g.beginPath(); g.arc(kx - s * 0.01, ky + s * 0.005, s * a[0], a[1], a[2]); g.stroke(); });
      haar.forEach(function (h) { if (h[0] < 0.68) return; var q = punkt(h[0], W, H), w = breit(h[0], s) * h[1]; g.strokeStyle = 'rgba(70,40,26,' + (0.25 + h[2] * 0.3) + ')'; g.lineWidth = s * 0.0035; g.beginPath(); g.moveTo(q[0] + w, q[1]); g.lineTo(q[0] + w + s * 0.01, q[1] + s * (0.018 + h[2] * 0.012)); g.stroke(); });
      // Rötung und Lauge auf dem Knie
      if (B.rot > 0) { w = g.createRadialGradient(kx, ky, s * 0.02, kx, ky, s * 0.19); w.addColorStop(0, 'rgba(206,44,40,' + 0.62 * B.rot + ')'); w.addColorStop(0.6, 'rgba(206,44,40,' + 0.34 * B.rot + ')'); w.addColorStop(1, 'rgba(206,44,40,0)'); g.fillStyle = w; g.fillRect(kx - s * 0.2, ky - s * 0.2, s * 0.4, s * 0.4); }
      if (B.lauge > 0.02) for (var sch = 0; sch < 4; sch++) { g.beginPath(); for (i = 0; i <= 44; i++) { q = i / 44 * 6.283; w = s * (0.118 - sch * 0.018 + 0.016 * Math.sin(q * 3 + 1) + 0.01 * Math.sin(q * 5)) * (0.5 + 0.5 * B.lauge); g[i ? 'lineTo' : 'moveTo'](kx + Math.cos(q) * w, ky + Math.sin(q) * w * 1.08); } g.closePath(); g.fillStyle = 'rgba(244,246,190,' + 0.13 * Math.min(1, B.lauge * 1.5) + ')'; g.fill(); if (sch === 3) { g.fillStyle = 'rgba(255,255,255,' + 0.75 * Math.min(1, B.lauge * 1.5) + ')'; g.beginPath(); g.ellipse(kx - s * 0.045, ky - s * 0.05, s * 0.026, s * 0.009, -0.6, 0, 6.3); g.fill(); g.beginPath(); g.ellipse(kx + s * 0.05, ky + s * 0.03, s * 0.008, s * 0.018, -0.3, 0, 6.3); g.fill(); } }
      g.restore();
      // Hose: reicht bis B.stoff. Nach dem Schnitt rutscht das untere Stück weg.
      function hose(a, b, dy) { g.save(); g.translate(0, dy); form(a, b, W, H, s, 0.13); w = g.createLinearGradient(0, H * 0.1, 0, H); w.addColorStop(0, '#4c5870'); w.addColorStop(1, '#2c3548'); g.fillStyle = w; g.fill(); g.clip(); streif(a, b, W, H, s, 0.75, 0.05, 'rgba(255,255,255,.08)'); streif(a, b, W, H, s, -0.7, 0.09, 'rgba(0,0,0,.24)'); if (b > 0.56) { w = g.createRadialGradient(kx, ky, s * 0.03, kx, ky, s * 0.22); w.addColorStop(0, 'rgba(10,14,26,.72)'); w.addColorStop(0.7, 'rgba(10,14,26,.45)'); w.addColorStop(1, 'rgba(10,14,26,0)'); g.fillStyle = w; g.fillRect(kx - s * 0.24, ky - s * 0.24, s * 0.48, s * 0.48); g.fillStyle = 'rgba(226,230,170,.28)'; g.beginPath(); g.ellipse(kx - s * 0.03, ky - s * 0.05, s * 0.055, s * 0.018, -0.5, 0, 6.3); g.fill(); } g.restore(); }
      if (B.schnitt) { hose(0, 0.34, 0); if (B.faellt < 1.6) { B.faellt += dt * (0.5 + B.faellt * 2.2); hose(0.35, 1, B.faellt * H * 0.9); } p = punkt(0.34, W, H); w = breit(0.34, s) * 1.13; g.strokeStyle = '#8f9bb4'; g.lineWidth = s * 0.012; g.setLineDash([s * 0.012, s * 0.016]); g.beginPath(); g.moveTo(p[0] + p[3] * w, p[1] - p[2] * w); g.lineTo(p[0] - p[3] * w, p[1] + p[2] * w); g.stroke(); g.setLineDash([]); }
      else { hose(0, 1, 0); if (B.linie) {
        // Die Schere fährt an der Linie entlang, was hinter ihr liegt, ist geschnitten
        p = punkt(0.34, W, H); w = breit(0.34, s) * 1.2; B.l = [p[0] + p[3] * w, p[1] - p[2] * w, p[0] - p[3] * w, p[1] + p[2] * w, pr, s]; var cx = misch(B.l[0], B.l[2], B.cut), cy = misch(B.l[1], B.l[3], B.cut), cw = Math.atan2(B.l[3] - B.l[1], B.l[2] - B.l[0]), kl = 0.16 + 0.16 * Math.abs(Math.sin(B.cut * 34)); if (B.cut > 0.01) { g.strokeStyle = '#0d101a'; g.lineWidth = s * 0.02; g.beginPath(); g.moveTo(B.l[0], B.l[1]); g.lineTo(cx, cy); g.stroke(); } p = punkt(0.34, W, H); w = breit(0.34, s) * 1.2; g.strokeStyle = 'rgba(255,214,60,' + (0.6 + 0.4 * Math.sin(Date.now() / 260)) + ')'; g.lineWidth = s * 0.013; g.setLineDash([s * 0.04, s * 0.03]); g.beginPath(); g.moveTo(cx, cy); g.lineTo(B.l[2], B.l[3]); g.stroke(); g.setLineDash([]);
        g.save(); g.translate(cx, cy); g.rotate(cw); g.scale(s * 0.42, s * 0.42); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 12 * pr; [-1, 1].forEach(function (m) { g.save(); g.rotate(m * kl); g.fillStyle = m > 0 ? '#cfd7e4' : '#f3f6fb'; g.beginPath(); g.moveTo(-0.06, -0.03); g.lineTo(0.4, m * 0.012); g.lineTo(0.42, m * -0.004); g.lineTo(-0.02, 0.034); g.closePath(); g.fill(); g.strokeStyle = '#e0263f'; g.lineWidth = 0.045; g.beginPath(); g.moveTo(-0.03, 0); g.lineTo(-0.14, m * -0.02); g.stroke(); g.beginPath(); g.ellipse(-0.24, m * -0.045, 0.1, 0.066, m * 0.25, 0, 6.3); g.stroke(); g.restore(); }); g.fillStyle = '#5b6478'; g.beginPath(); g.arc(0, 0, 0.022, 0, 6.3); g.fill(); g.restore(); } }
      // Wasser aus dem Schlauch
      if (B.schlauch) { var sx = W * 0.66, sy = H * 0.075; g.lineCap = 'round'; g.strokeStyle = '#1f7a4b'; g.lineWidth = s * 0.05; g.beginPath(); g.moveTo(W * 1.02, H * 0.02); g.quadraticCurveTo(W * 0.8, -H * 0.02, sx + s * 0.05, sy - s * 0.012); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = s * 0.012; g.stroke(); g.strokeStyle = '#c9a53c'; g.lineWidth = s * 0.062; g.beginPath(); g.moveTo(sx + s * 0.045, sy - s * 0.01); g.lineTo(sx, sy + s * 0.016); g.stroke();
        if (B.an) for (i = 0; i < 7; i++) tr.push([sx - s * 0.02, sy + s * 0.03, (kx - sx + s * 0.03) / 0.36 + (Math.random() - 0.5) * s * 0.16, (ky - sy) / 0.36 - s * 0.32 + (Math.random() - 0.5) * s * 0.1, 0, 0.9 + Math.random() * 0.5]);
        for (i = tr.length - 1; i >= 0; i--) { p = tr[i]; q = [p[0], p[1]]; p[3] += s * 1.8 * dt; p[0] += p[2] * dt; p[1] += p[3] * dt; p[5] -= dt; if (!p[4] && Math.hypot(p[0] - kx, (p[1] - ky) * 0.95) < s * 0.145) { p[4] = 1; if (Math.random() < 0.34) { p[2] = (Math.random() - 0.35) * s * 0.9; p[3] = -Math.random() * s * 0.55; } else { p[2] = (Math.random() - 0.5) * s * 0.12; p[3] = s * (0.35 + Math.random() * 0.4); } } if (p[5] <= 0 || p[1] > H * 1.05) { tr.splice(i, 1); continue; } g.strokeStyle = 'rgba(' + (p[4] ? '206,232,255,.55' : '190,224,255,.8') + ')'; g.lineWidth = s * (p[4] ? 0.007 : 0.011); g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo(p[0], p[1]); g.stroke(); } }
      if (B.dampf > 0) { B.dampf -= dt * 0.45; g.strokeStyle = 'rgba(255,255,255,' + Math.min(0.55, B.dampf * 0.5) + ')'; g.lineWidth = s * 0.014; for (i = -1; i < 2; i++) { g.beginPath(); for (q = 0; q <= 12; q++) g[q ? 'lineTo' : 'moveTo'](kx + i * s * 0.06 + Math.sin(q * 0.8 + Date.now() / 180 + i) * s * 0.014, ky - s * (0.12 + q * 0.014)); g.stroke(); } }
    });
  }
  var MITTEL = [
    ['essig', 'Essig', '<path d="M17 4h6v9l5 8v23a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3V21l5-8z" fill="#e9e2c4" stroke="#8a7d4a" stroke-width="2"/><rect x="16" y="2" width="8" height="5" rx="1" fill="#8a3324"/><path d="M12 27h16v11H12z" fill="#fff"/><path d="M15 32h10" stroke="#8a3324" stroke-width="2.4"/>'],
    ['wasser', 'Wasser\u00adschlauch', '<path d="M5 40c0-10 9-13 15-13s10-3 10-8" fill="none" stroke="#1f7a4b" stroke-width="6" stroke-linecap="round"/><path d="M26 10l9 5-4 7-9-5z" fill="#c9a53c"/><path d="M36 9l3-5M31 7l0-5M39 14l5-2" stroke="#7cc4f2" stroke-width="2.6" stroke-linecap="round"/>'],
    ['tuch', 'Handtuch', '<path d="M8 6h22v34H8z" fill="#d9e6f5" stroke="#6c86a8" stroke-width="2"/><path d="M8 13h22M8 33h22" stroke="#c9334f" stroke-width="3"/><path d="M8 40v5M13 40v5M18 40v5M23 40v5M28 40v5" stroke="#6c86a8" stroke-width="2"/>']];
  SR.LAB.knie = async function (L) {
    var B = { cut: 0, schnitt: false, faellt: 0, lauge: 1, rot: 0.55, schlauch: false, an: false, linie: true, dampf: 0 }, box = SR.el('<div class="kn"><div class="kn-b platz"><canvas class="flaeche"></canvas><div class="kn-uhr" hidden><b>0:00</b><span>Minuten</span></div><div class="kn-st" hidden><i></i><span>Rotkohl\u00adstreifen</span><b></b></div></div><div class="werkzeug kn-w" hidden></div></div>'), bild = box.querySelector('.kn-b'), wz = box.querySelector('.kn-w'), uhr = box.querySelector('.kn-uhr'), st = box.querySelector('.kn-st'), v = 0;
    L.feld.appendChild(box); beinBild(L, box.querySelector('canvas'), B);
    L.auftrag('Hellwigs Hose ist mit Lauge vollgesogen. **Der Stoff muss weg**, bevor sie weiter ätzt. Zieh die Schere an der gelben Linie entlang.', 1, 4); L.tipps(['Setz den Finger auf die Schere und zieh ihn quer über das Hosenbein.']);
    await new Promise(function (r) {
      var zug = false, laut = 0; function stelle(e) { var q = bild.querySelector('canvas').getBoundingClientRect(), l = B.l, x, y, dx, dy, t; if (!l) return null; x = (e.clientX - q.left) * l[4]; y = (e.clientY - q.top) * l[4]; dx = l[2] - l[0]; dy = l[3] - l[1]; t = ((x - l[0]) * dx + (y - l[1]) * dy) / (dx * dx + dy * dy); return { t: t, d: Math.abs((x - l[0]) * dy - (y - l[1]) * dx) / Math.hypot(dx, dy) / l[5] }; }
      function weiter(t) { if (B.schnitt) return; t = Math.min(1, t); if (t > B.cut) B.cut = t; if (B.cut - laut > 0.12) { laut = B.cut; SR.klang('schalter'); } if (B.cut > 0.92) { B.schnitt = true; ab(); r(); } }
      // Ziehen oder Stück für Stück antippen
      function an(e) { var p = stelle(e); if (!p || p.d > 0.24) return; e.preventDefault(); zug = true; try { bild.setPointerCapture(e.pointerId); } catch (x) {} if (p.t - B.cut > 0.02 && p.t - B.cut < 0.42) weiter(p.t); else if (p.t - B.cut >= 0.42) L.meldung('Fang bei der Schere an.'); }
      function zieh(e) { var p = zug && stelle(e); if (p && p.d < 0.24 && p.t - B.cut < 0.3) weiter(p.t); } function los() { zug = false; }
      function ab() { bild.removeEventListener('pointerdown', an); bild.removeEventListener('pointermove', zieh); bild.removeEventListener('pointerup', los); bild.removeEventListener('pointercancel', los); }
      bild.style.touchAction = 'none'; bild.addEventListener('pointerdown', an); bild.addEventListener('pointermove', zieh); bild.addEventListener('pointerup', los); bild.addEventListener('pointercancel', los); SR.schnittTest = function () { weiter(1); };
    }); L.meldung(''); await L.warte(900);
    // Was hilft?
    wz.innerHTML = SR.mischen(MITTEL).map(function (m) { return '<div class="teil mittel" data-m="' + m[0] + '"' + (SR.test && m[0] === 'wasser' ? ' data-ok="1"' : '') + '><svg viewBox="0 0 46 50" aria-hidden="true">' + m[2] + '</svg><span>' + m[1] + '</span></div>'; }).join(''); wz.hidden = false;
    L.auftrag('Auf der Haut ist noch Lauge. **Was hilft jetzt?** Zieh es auf das Knie oder tippe es an.', 2, 4); L.tipps(['Denk an das Etikett vom Rohrreiniger. Was stand dort bei „Haut“?', 'Die Lauge muss herunter von der Haut. Womit geht das am besten?']);
    await new Promise(function (r) {
      function nimm(t) { var m = t.dataset.m; if (t.classList.contains('raus')) return; if (m === 'wasser') { SR.merkeErst('kn-1', v === 0); L.punkte('kn-1', 40, v, t); wz.hidden = true; B.schlauch = true; r(); return; } SR.merkeErst('kn-1', false, SR.klar(t.textContent)); v++; t.classList.add('raus'); if (m === 'essig') { B.dampf = 1.4; B.rot = 0.9; } L.meldung(m === 'essig' ? 'Autsch! Säure und Lauge reagieren miteinander, dabei wird es **heiß**. Auf der Haut wird nie neutralisiert.' : 'Beim Reiben drückst du die Lauge tiefer in die Haut. Sie muss **herunter**.', 'nein'); }
      SR.ziehen(box, { teil: '.mittel', platz: '.kn-b', lege: nimm, tipp: function (t) { nimm(t); return true; } });
    });
    // Spülen: so lange halten, bis zehn Minuten um sind. Nach vier Minuten will Hellwig aufhören.
    var min = 0, gefragt = false; uhr.hidden = false; st.hidden = false; L.tipps([]); L.auftrag('Richtig: Wasser. **Halte den Schlauch fest**, bis die Uhr bei 10 Minuten steht. Der Streifen zeigt dir, ob noch Lauge auf der Haut ist.', 3, 4);
    function zeigen() { var ph = 13.4 - 6.2 * Math.pow(min / 10, 0.62); uhr.querySelector('b').textContent = Math.floor(min) + ':' + ('0' + Math.floor(min % 1 * 60)).slice(-2); uhr.style.setProperty('--z', min * 36 + 'deg'); st.querySelector('i').style.background = SR.farbe.css(ph); st.querySelector('b').textContent = SR.farbe.name(ph); B.lauge = Math.max(0, 1 - min / 9); B.rot = Math.min(B.rot, 0.55 - min * 0.022); } zeigen();
    await new Promise(function (r) {
      function an(x) { if (gefragt === 1) x = false; if (x && !B.an) SR.klang('tropfen'); B.an = x; }
      function halter() { var k = L.knoepfe([[min ? 'Weiter spülen (halten)' : 'Spülen (halten)', function () {}]])[0]; halten(k, an); k.dataset.halt = 1; } halter(); bild.addEventListener('pointerdown', function (e) { if (min < 10 && gefragt !== 1) { an(true); e.preventDefault(); } }); ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { bild.addEventListener(n, function () { an(false); }); });
      SR.knieTest = function (x) { an(x); return min; };
      L.uhr(function (dt) {
        if (!B.an || min >= 10) return; min = Math.min(10, min + dt * 1.35); if (Math.random() < dt * 5) SR.klang('tropfen'); zeigen();
        if (min >= 4 && !gefragt) { gefragt = 1; B.an = false; L.auftrag('Hellwig: „Es brennt nicht mehr. Das reicht doch!“ **Was sagst du?** Schau auf den Streifen.', 3, 4); var ks = L.knoepfe([['Weiter spülen', function (b) { wahl(true, b); }, 'zwei'], ['Aufhören', function (b) { wahl(false, b); }, 'zwei']]); if (SR.test) ks[0].dataset.ok = 1; }
        if (min >= 10) { B.an = false; r(); }
      });
      function wahl(ok, b) { SR.merkeErst('kn-2', ok, ok ? undefined : 'Aufhören'); L.punkte('kn-2', 20, ok ? 0 : 9, b); gefragt = 2; L.auftrag('**Halte den Schlauch weiter fest**, bis die Uhr bei 10 Minuten steht.', 3, 4); halter(); var fn = st.querySelector('b').textContent; L.meldung(ok ? 'Genau. Der Streifen ist noch **' + fn + '**, also ist noch Lauge da. Ein Streifen misst, ein Gefühl täuscht.' : 'Schau auf den Streifen: Er ist noch **' + fn + '**. Da ist noch Lauge auf der Haut, auch wenn es nicht mehr brennt.', ok ? 'ok' : 'nein'); }
    });
    L.knoepfe([]); L.meldung('Zehn Minuten! Der Streifen ist **violett**, die Haut ist sauber. Danach geht Hellwig noch zum Arzt.', 'ok'); await L.weiter();
    // Damit das nicht noch einmal passiert: Beide Proben bekommen ein Gefahrenzeichen
    L.leer(); v = 0; var ZE = [['aetzend', 'Ätzend'], ['flamme', 'Entzündbar', 'Diese Lösungen brennen nicht.'], ['umwelt', 'Umwelt', 'Das steht auf Stoffen, die Wasserlebewesen schaden. Wichtiger ist hier die Gefahr für deine Haut.']], zwei = 0;
    box = SR.el('<div class="mitte kn-z"><div class="reihe" style="--n:2"></div><div class="werkzeug"></div></div>'); L.feld.appendChild(box); [['Probe aus dem Fass', 3, 'pink'], ['Probe vom Abfluss', 14, 'gelb']].forEach(function (p) { SR.probe(L, box.querySelector('.reihe'), { n: p[0], k: 'platz', nx: 34, ny: 60, form: 'rohr', rand: 0.17, s: p[1] < 7 ? 1 : -1, ph: function () { return p[1]; }, d: 1, fuell: 0.7 }); });
    box.querySelector('.werkzeug').innerHTML = SR.mischen(ZE).map(function (z) { return '<div class="teil mittel ghst" data-z="' + z[0] + '"' + (SR.test && z[0] === 'aetzend' ? ' data-ok="1"' : '') + '>' + SR.ghs(z[0]) + '<span>' + z[1] + '</span></div>'; }).join('');
    L.auftrag('Damit das keinem mehr passiert: **Welches Zeichen gehört auf beide Proben**, auf die Säure und auf die Lauge?', 4, 4); L.tipps(['Hellwigs Knie zeigt dir, was die Lauge kann. Starke Säure kann das auch.']);
    await new Promise(function (r) {
      function kleb(t, p) { if (p.dataset.zu) return; if (t.dataset.z !== 'aetzend') { SR.merkeErst('kn-3', false, SR.klar(t.textContent)); v++; L.meldung(ZE.filter(function (z) { return z[0] === t.dataset.z; })[0][2], 'nein'); return; } p.dataset.zu = 1; p.querySelector('.gl').appendChild(SR.el('<div class="klebt">' + SR.ghs('aetzend') + '</div>')); SR.klang('stempel'); if (++zwei < 2) { L.meldung('Sitzt. Und die andere Probe?'); return; } SR.merkeErst('kn-3', v === 0); L.punkte('kn-3', 40, v, p); L.meldung('Solange wir nicht wissen, wie stark sie sind, behandeln wir beide als **ätzend**. Also immer mit Schutzbrille.', 'ok'); r(); }
      SR.ziehen(box, { teil: '.ghst', platz: '.probe', lege: kleb }); SR.knieKleb = kleb;
    });
    await L.weiter();
  };

  /* ----- pH-Wert mit Universalindikator messen ----- */
  SR.LAB.phmessen = async function (L) {
    var P = [{ id: 'kanister', n: 'Kanister', ph: 1, t: 'Säure aus dem Kanister vom Tatort' }, { id: 'wasser', n: 'Leitungswasser', ph: 7, t: 'Leitungswasser' }, { id: 'cola', n: 'Cola', ph: 2.5, t: 'Cola', w: [96, 48, 26], wort: '2,5' }, { id: 'seife', n: 'Seifenlauge', ph: 10, t: 'Seifenlauge' }, { id: 'magen', n: 'Magensaft', ph: 1.2, t: 'Dein Magensaft', m: 'dein Magensaft', w: [206, 206, 170], wort: '1' }, { id: 'fass', n: 'Fass', ph: 3, t: 'Die Probe aus dem Fass', m: 'die Probe aus dem Fass' }];
    var box = SR.el('<div class="phm"><div class="phm-oben"><div class="gp"></div></div><div class="skala"></div><div style="display:flex;justify-content:space-between;font-weight:700" class="klein leise"><span>sauer</span><span>neutral</span><span>alkalisch</span></div><div class="phm-liste"></div></div>'), sk = box.querySelector('.skala'), li = box.querySelector('.phm-liste'), gp = box.querySelector('.gp'), n = 7, i, probe, schaetzen = null;
    for (i = 0; i <= 14; i++) sk.insertAdjacentHTML('beforeend', '<b style="background:' + SR.farbe.css(i, 'universal') + '">' + i + '</b>'); var st = SR.el('<div class="streifen" hidden></div>'), mk = SR.el('<div class="schaetz" hidden></div>'); sk.appendChild(st); sk.appendChild(mk); L.feld.appendChild(box); P.forEach(function () { li.insertAdjacentHTML('beforeend', '<div></div>'); });
    function setze(x) { n = Math.max(0, Math.min(14, x)); [].forEach.call(sk.querySelectorAll('b'), function (b, j) { b.classList.toggle('an', j === n && !st.hidden); }); st.style.left = ((n + 0.5) / 15 * 100) + '%'; var k = L.el.querySelector('.lb-knoepfe .knopf'); if (k && k.dataset.m) k.textContent = 'Ablesen: pH ' + n + ' (' + SR.farbe.name(n, 'universal') + ')'; }
    function von(e) { var r = sk.getBoundingClientRect(); setze(Math.floor((e.clientX - r.left) / r.width * 15)); } var zieht = false;
    sk.addEventListener('pointerdown', function (e) { if (schaetzen) { var r = sk.getBoundingClientRect(); schaetzen(Math.max(0, Math.min(14, Math.floor((e.clientX - r.left) / r.width * 15)))); return; } if (st.hidden) return; zieht = true; try { sk.setPointerCapture(e.pointerId); } catch (x) {} von(e); SR.klang('tipp'); }); sk.addEventListener('pointermove', function (e) { if (zieht) von(e); }); sk.addEventListener('pointerup', function () { zieht = false; }); sk.addEventListener('pointercancel', function () { zieht = false; });
    for (i = 0; i < L.stand; i++) eintrag(P[i]); if (L.stand) L.meldung('Weiter mit Probe ' + (L.stand + 1) + '.');
    for (i = L.stand; i < P.length; i++) {
      if (i) L.merken(i); var p = P[i], v = 0; gp.innerHTML = '';  probe = SR.probe(L, gp, { n: p.t, nx: 40, ny: 50, form: 'becher', indikator: 'universal', fuell: 0.7, wasser: p.w || [176, 196, 214], rand: 0.12, unten: 0.08 }); st.hidden = true; mk.hidden = true; setze(7);
      if (i > 2) { await vorher(p); continue; }
      L.auftrag(i ? 'Nächste Probe: **' + p.t + '**. Tauche den Teststreifen ein.' : 'Tauche den Teststreifen ein. Er färbt sich. Such dann auf der Skala die gleiche Farbe.', i + 1, P.length); if (!i) L.tipps(['Schieb den Streifen über die Skala, bis beide Farben gleich aussehen.', 'Starke Säuren stehen ganz links, starke Laugen ganz rechts.']);
      await L.weiter('Streifen eintauchen'); await tauchen(p);
      L.meldung('Schieb den Streifen an die Stelle mit der gleichen Farbe.');
      await new Promise(function (r) {
        var k = L.knoepfe([['Ablesen: pH 7 (grün)', function () {
          var ab = Math.abs(n - p.ph); if (ab > 1.05) { SR.merkeErst('ph-' + p.id, false, 'pH ' + n); v++; L.meldung(n < p.ph ? 'Vergleiche noch einmal. Die richtige Farbe liegt weiter **rechts**.' : 'Vergleiche noch einmal. Die richtige Farbe liegt weiter **links**.', 'nein'); return; }
          SR.merkeErst('ph-' + p.id, v === 0); L.punkte('ph-' + p.id, 15, v, sk); eintrag(p);
          L.meldung((ab < 0.55 ? 'Genau abgelesen. ' : 'Fast genau. ') + p.t + ' hat **pH ' + (p.wort || p.ph) + '**.', 'ok'); L.weiter(i < P.length - 1 ? 'Nächste Probe' : 'Weiter').then(r);
        }]])[0]; k.dataset.m = 1; });
    }
    // Ab der vierten Probe: erst schätzen, dann messen. Vermuten kostet keine Punkte.
    async function vorher(p) {
      var t = null, da = false; L.auftrag('Erst schätzen, dann messen: Welchen pH-Wert hat **' + (p.m || p.t) + '**? Tippe auf die Skala.', i + 1, P.length); L.tipps(['Überleg zuerst: sauer, neutral oder alkalisch?', 'Vergleiche mit den Proben, die du schon gemessen hast.']); if (SR.test) SR.test.ph = Math.round(p.ph);
      await new Promise(function (r) { schaetzen = function (x) { t = x; mk.hidden = false; mk.style.left = ((x + 0.5) / 15 * 100) + '%'; SR.klang('tipp'); if (!da) { da = true; L.knoepfe([['Vermutung steht. Streifen eintauchen', r]]); } }; }); schaetzen = null; L.knoepfe([]);
      await tauchen(p); setze(Math.round(p.ph)); var ab = Math.abs(t - p.ph); SR.merkeErst('ph-' + p.id, ab <= 2.1, 'geschätzt: pH ' + Math.round(t)); L.punkte('ph-' + p.id, 15, 0, sk); eintrag(p);
      L.meldung(p.t + ' hat **pH ' + (p.wort || p.ph) + '**. ' + (ab <= 0.6 ? 'Genau geschätzt!' : ab <= 1.05 ? 'Nah dran.' : 'Du lagst ' + Math.round(ab) + ' Schritte daneben. Wie viel das ausmacht, siehst du gleich in der Verdünnungsreihe.'), ab <= 1.05 ? 'ok' : ''); await L.weiter(i < P.length - 1 ? 'Nächste Probe' : 'Weiter');
    }
    async function tauchen(p) { var ta = SR.el('<div class="tauch"></div>'); ta.style.setProperty('--sf', SR.farbe.css(p.ph, 'universal')); probe.querySelector('.gl').appendChild(ta); SR.klang('tropfen'); await L.warte(1450); ta.remove(); st.style.setProperty('--sf', SR.farbe.css(p.ph, 'universal')); st.dataset.f = SR.farbe.name(p.ph, 'universal'); st.hidden = false; setze(p.ph > 6 && p.ph < 8 ? 14 : 7); }
    function eintrag(p) { var z = p.wort || String(p.ph), x = (p.ph + 0.5) / 15 * 100, re = p.ph > 8, d = li.children[i]; d.innerHTML = '<i style="left:' + x + '%;background:' + SR.farbe.css(p.ph, 'universal') + '"></i><span style="' + (re ? 'right:calc(' + (100 - x) + '% + 14px)' : 'left:calc(' + x + '% + 14px)') + '">' + p.n + ': pH ' + z + '</span>'; }
    st.hidden = true; mk.hidden = true; setze(-1); L.tipps([]); L.auftrag('Schau dir deine Messwerte an.');
    await L.frage('ph-vergleich', 0, null, [['Kanister und Fass sind unterschiedlich sauer.', 'Genau. Beide sind sauer, aber der Kanister ist viel saurer.', 1], ['Kanister und Fass sind gleich sauer.', 'Schau auf die Zahlen: Kanister pH 1, Fass pH 3.'], ['Das Fass ist saurer, es hat die größere Zahl.', 'Umgekehrt: Je kleiner die Zahl, desto saurer.']]);
  };

  /* ----- Verdünnungsreihe ----- */
  SR.LAB.verduennen = async function (L) {
    var box = SR.el('<div class="mitte vd"><div class="vd-l"><canvas></canvas><p></p></div><div class="reihe" style="--n:7"></div></div>'), reihe = box.querySelector('.reihe'), PH = [1, 2, 3, 4, 5, 6, 6.8], G = [], i, lp = box.querySelector('.vd-l canvas'), lt = box.querySelector('.vd-l p'), punkte = [], zahl = 1000, akt = 0;
    L.feld.appendChild(box); PH.forEach(function (ph, i) { var e = SR.probe(L, reihe, { n: i ? 'Glas ' + (i + 1) : 'Säure', k: 'platz', nx: 28, ny: 62, form: 'rohr', rand: 0.16, indikator: 'universal', s: i ? 0 : 1, d: 0.9, ph: SR.phWeich(ph, 0.25), fuell: i ? 0.55 : 0.62 }); if (i) e.glas.o.ph = function (s) { return 7 - (7 - ph) * Math.pow(Math.max(0, Math.min(1, s)), 0.6); }; e.glas.lutBauen(); e.i = i; G.push(e); });
    for (i = 0; i < 1000; i++) { var a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * 0.94; punkte.push([Math.cos(a) * r, Math.sin(a) * r, Math.random() * 6, 0]); }
    L.uhr(function (dt, t) { var b = lp.getBoundingClientRect(), pr = Math.min(window.devicePixelRatio || 1, 2), w = Math.round(b.width * pr), g = lp.getContext('2d'), R = w / 2, j, p; if (lp.width !== w) { lp.width = w; lp.height = w; } g.clearRect(0, 0, w, w); g.beginPath(); g.arc(R, R, R * 0.97, 0, 6.3); g.fillStyle = '#1d1230'; g.fill(); for (j = 0; j < 1000; j++) { p = punkte[j]; p[3] += ((j < zahl ? 1 : 0) - p[3]) * Math.min(1, dt * 4); if (p[3] < 0.02) continue; g.beginPath(); g.arc(R + (p[0] + Math.sin(t * 1.3 + p[2]) * 0.012) * R * 0.95, R + (p[1] + Math.cos(t * 1.1 + p[2] * 2) * 0.012) * R * 0.95, R * (zahl > 200 ? 0.016 : zahl > 20 ? 0.026 : 0.045), 0, 6.3); g.fillStyle = 'rgba(255,84,122,' + p[3] + ')'; g.fill(); } g.beginPath(); g.arc(R, R, R * 0.97, 0, 6.3); g.lineWidth = R * 0.05; g.strokeStyle = 'rgba(242,233,218,.9)'; g.stroke(); });
    function lupe(i) { zahl = [1000, 100, 10, 1, 0, 0, 0][i]; lt.innerHTML = '<b>' + (i ? 'Glas ' + (i + 1) : 'Säure, pH 1') + '</b><br>' + (i < 4 ? '<span class="grosszahl">' + SR.esc(['1.000', '100', '10', '1'][i]) + '</span><br>' + (i === 3 ? 'saures Teilchen' : 'saure Teilchen') + ' in der Lupe' : 'In der Lupe ist meist keines mehr.'); }
    function schild(i) { var s = PH[i] === 6.8 ? 'fast 7' : PH[i]; G[i].insertAdjacentHTML('beforeend', '<div class="erg-schild">pH ' + s + '</div>'); }
    L.gefaerbt(box); L.modell(L.feld, 'Jeder Punkt steht für ein saures Teilchen. In echt sind es viel mehr: Ein einziger Tropfen mit pH 1 enthält rund drei Trillionen davon.');
    schild(0); lupe(0); [].forEach.call(G, function (e, j) { if (j) e.style.opacity = 0.35; });
    await L.frage('zuerst', 30, 'Du willst Säure verdünnen. Was kommt **zuerst** ins Glas?', [['Erst das Wasser, dann die Säure', 'Genau. Bei konzentrierter Säure wird es beim Mischen heiß. In viel Wasser verteilt sich die Wärme, nichts spritzt.', 1], ['Erst die Säure, dann das Wasser', 'Gefährlich! Das Wasser kann sofort kochen und Säure herausspritzen. Es ist umgekehrt.']]);
    var ziel = 0, nehmen = null; SR.ziehen(box, { teil: '.pipette', platz: '.probe', lege: function (t, z) { if (!nehmen) return; if (z === G[ziel]) nehmen(); else L.meldung('In Glas ' + (ziel + 1) + ' sind schon 9 ml Wasser. Gib den Milliliter dort hinein.'); }, tipp: function () { L.meldung('Tippe jetzt Glas ' + (ziel + 1) + ' an.'); return true; } });
    async function schritt(i, text, von_selbst) {
      G[i].style.opacity = 1; L.auftrag(text, i, 6); L.knoepfe([]); if (!von_selbst) { var p = SR.el('<div class="werkzeug vd-w">' + SR.pipette(SR.farbe.css(PH[i - 1], 'universal'), '1 ml') + '</div>'); p.style.left = 'calc(' + (i / 7 * 100) + '% - 34px)'; p.style.right = 'auto'; box.appendChild(p);
      await new Promise(function (r) { var ok = false; function los() { if (ok) return; ok = true; nehmen = null; p.remove(); r(); } G[i].classList.add('ziel2'); ziel = i; nehmen = los; G[i].addEventListener('click', los, { once: true }); }); }
      G[i].classList.remove('ziel2'); var g = G[i].glas; [0, 1, 2].forEach(function (k) { setTimeout(function () { g.tropf(0.35 + k * 0.15, { s: 1 / 3, farbe: SR.farbe.css(PH[i - 1], 'universal'), r: 0.06, breit: 0.1, wucht: 120 }); SR.klang('tropfen'); }, k * 190); }); g.fuellZiel = 0.62; await L.warte(1100); g.ruehren(1.6); await L.warte(1300); schild(i); lupe(i);
    }
    var vm = await L.vermutung('verd2', 'In Glas 2 sind 9 ml Wasser. Du gibst 1 ml Säure mit pH 1 dazu. Das ist eine **10-fache Verdünnung**. Was vermutest du?', [['Der pH-Wert steigt auf 2.', 1], ['Der pH-Wert steigt auf 10.'], ['Der pH-Wert sinkt auf 0.']]);
    await schritt(1, 'Gib 1 ml Säure in Glas 2.'); L.meldung((vm.ok ? '**pH 2**, wie du vermutet hast.' : '**pH 2.** Du hattest vermutet: ' + vm.t + '.') + ' In der Lupe sind nur noch 100 statt 1.000 saure Teilchen. Die anderen sind nicht weg, sie sind im Wasser verteilt.', vm.ok ? 'ok' : ''); await L.weiter();
    await L.frage('verd3', 20, 'Jetzt nimmst du 1 ml aus Glas 2 und gibst ihn zu 9 ml Wasser in Glas 3. Was kommt heraus?', [['pH 3', 'Genau so geht es weiter.', 1], ['pH 4', 'Eine 10-fache Verdünnung ist ein Schritt auf der Skala.'], ['pH 2, denn es ist dieselbe Menge', 'Du verdünnst die schon verdünnte Lösung noch einmal.']]);
    await schritt(2, 'Gib 1 ml aus Glas 2 in Glas 3.'); L.meldung('**pH 3**, so wie im Fass. In der Lupe sind jetzt **10 statt 1.000**.', 'ok'); await L.weiter();
    var echt = L.echt; for (i = 3; i < 7; i++) { await schritt(i, i === 3 && !echt ? 'Mach weiter: 1 ml aus Glas 3 in Glas 4.' : 'Den Rest macht der Automat: 1 ml aus Glas ' + i + ' in Glas ' + (i + 1) + '.', i > 3 || echt); L.meldung(i === 3 ? '**pH 4.** In der Lupe ist nur noch ein einziges saures Teilchen.' : i === 6 ? 'Jetzt sind es **fast 7**.' : '**pH ' + PH[i] + '**'); if (i === 3) await L.weiter(); else await L.warte(700); }
    await L.frage('verd8', 30, 'Und wenn du noch zehnmal weiter verdünnst?', [['Es bleibt bei pH 7.', 'Richtig. Irgendwann ist es fast nur noch Wasser. Und Wasser ist neutral.', 1], ['Es wird alkalisch: pH 8, 9 …', 'Für eine Lauge müsste etwas Alkalisches hinein. Du gibst aber nur Wasser dazu.'], ['Es wird wieder saurer.', 'Woher sollen neue saure Teilchen kommen? Du gibst nur Wasser dazu.']]);
  };

  /* ----- Kann Regen das Fass verdünnen? ----- */
  SR.LAB.regenfass = async function (L) {
    var box = SR.el('<div class="rf"><canvas class="flaeche"></canvas><div class="rf-g"></div><div class="rf-t"><div><span class="grosszahl" id="rf-l">40</span><br>Liter im Fass</div><div><span class="grosszahl" id="rf-p">1,0</span><br>pH-Wert</div></div></div>'); L.feld.appendChild(box);
    var e = SR.probe(L, box.querySelector('.rf-g'), { nx: 70, ny: 80, form: 'becher', schein: false, indikator: 'universal', s: 1, d: 0.85, fuell: 0.2, rand: 0.05, oben: 0.05, unten: 0.04, ph: function (s) { return 1 - Math.log10(Math.max(0.05, Math.min(1, s))) ; } }), g = e.glas, lit = 40, regnet = false, tr = [], c = box.querySelector('canvas.flaeche'), x = c.getContext('2d'), z = L.feld.querySelector('#rf-l'), pz = L.feld.querySelector('#rf-p'), i, voll = null;
    for (i = 0; i < 130; i++) tr.push({ x: Math.random(), y: Math.random(), v: 0.9 + Math.random() * 0.7 });
    L.uhr(function (dt) {
      var b = box.getBoundingClientRect(), pr = Math.min(window.devicePixelRatio || 1, 2), W = Math.round(b.width * pr), H = Math.round(b.height * pr), q = e.querySelector('canvas').getBoundingClientRect(), l = (q.left - b.left) * pr, r = (q.right - b.left) * pr; if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } x.clearRect(0, 0, W, H);
      x.strokeStyle = 'rgba(170,200,240,' + (regnet ? 0.55 : 0.1) + ')'; x.lineWidth = 1.6 * pr; tr.forEach(function (t) { t.y += t.v * dt * (regnet ? 1.5 : 0.5); if (t.y > 1.05) { t.y = -0.05; t.x = Math.random(); } var px = l + 0.05 * (r - l) + t.x * 0.9 * (r - l), sp = (q.top - b.top + q.height * (0.05 + 0.91 * (1 - g.fuell))) * pr; if (t.y * H < sp) { x.beginPath(); x.moveTo(px, t.y * H); x.lineTo(px - 2 * pr, t.y * H + 16 * pr); x.stroke(); } });
      if (regnet && lit < 200) { var n = Math.min(200, lit + dt * 34), alt = 40 / lit, neu = 40 / n; lit = n; g.fuellZiel = lit / 200; g.sM = neu; for (i = 0; i < g.S.length; i++) g.S[i] *= neu / alt; if (Math.random() < dt * 22) g.tropf(0.08 + Math.random() * 0.84, { mild: 0.5, farbe: 'rgba(190,214,250,.9)', r: 0.012, breit: 0.05, wucht: 60 }); g.ruhe = 0; g.malen = true; if (lit >= 200 && voll) { regnet = false; SR.raumklang(null); voll(); } }
      z.textContent = Math.round(lit); pz.textContent = SR.zahl(1 - Math.log10(40 / lit), 1);
    });
    L.gefaerbt(box); var vm = await L.vermutung('regen1', 'Im Fass sind 40 Liter mit pH 1. Es regnet, bis das Fass mit 200 Litern randvoll ist. Welchen pH-Wert erwartest du?', { G: [['Etwas über 1', 1], ['Etwa 3'], ['7']], E: [['Etwa 1,7', 1], ['Etwa 3'], ['5']] });
    L.auftrag('Halte den Knopf gedrückt und lass es regnen.'); var kn;
    await new Promise(function (r) { voll = r; kn = L.knoepfe([['Regen', function () {}]])[0]; function an(ev) { regnet = true; SR.raumklang('regen'); if (ev) ev.preventDefault(); } function aus() { if (regnet) { regnet = false; SR.raumklang(null); } } kn.addEventListener('pointerdown', an); ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { kn.addEventListener(n, aus); }); kn.addEventListener('keydown', function (ev) { if (ev.key === ' ' || ev.key === 'Enter') an(); }); kn.addEventListener('keyup', aus); L.auf(function () { SR.raumklang(null); }); SR.regenTest = function () { regnet = true; }; });
    L.knoepfe([]); L.meldung('Das Fass ist randvoll. Und der pH-Wert ist erst bei **1,7**. ' + (vm.ok ? 'Gut geschätzt!' : 'Du hattest ' + vm.t.charAt(0).toLowerCase() + vm.t.slice(1) + ' erwartet. Es ist ja nur 5-mal so viel Flüssigkeit.'), vm.ok ? 'ok' : ''); await L.weiter();
    if (L.E) await L.zahl('regen2', 40, 'Von pH 1 auf pH 3, nur mit Regen. Am Anfang waren es 40 Liter. **Wie viele Fässer zu 200 Litern wären am Ende voll?** Rechne auf Papier.', 20, function (n) { return n === 4000 ? 'So viele **Liter** sind es. Gefragt sind Fässer mit je 200 Litern.' : n === 2 || n === 4 || n === 6 ? 'Ein pH-Schritt ist nicht das Doppelte. Um welchen Faktor verdünnst du bei jedem Schritt?' : n === 100 ? '100 ist der Faktor. Was wird dann aus 40 Litern?' : n < 20 ? 'Das ist zu wenig. Um welchen Faktor musst du von pH 1 bis pH 3 verdünnen?' : 'Das ist zu viel. Rechne erst die Liter aus, dann die Fässer.'; }, ['Von pH 1 auf pH 3 sind es zwei Schritte. Jeder ist ein Faktor 10.', '40 Liter mal 100. Wie oft stecken darin 200 Liter?'], 'Richtig: 40 · 100 = 4.000 Liter, und 4.000 : 200 = **20 Fässer**.');
    else await L.frage('regen2', 40, 'Von pH 1 auf pH 3 musst du 100-fach verdünnen. Aus 40 Litern werden dann 40 · 100 Liter. Wie viele Fässer mit 200 Litern füllst du damit?', [['20 Fässer', 'Richtig: 4.000 Liter, das sind 20 volle Fässer.', 1], ['2 Fässer', '40 · 100 = 4.000 Liter. In ein Fass passen 200 Liter.'], ['100 Fässer', '100-fach verdünnen heißt: 40 · 100 Liter. Teile das durch 200.']]);
    box.innerHTML = '<div class="faesser">' + new Array(21).join('<svg viewBox="0 0 60 84"><path d="M6 8c0-4 48-4 48 0v68c0 5-48 5-48 0z" fill="#2563a8"/><path d="M6 8c0 5 48 5 48 0M6 30c0 5 48 5 48 0M6 54c0 5 48 5 48 0" fill="none" stroke="#0f3a6b" stroke-width="3"/><path d="M13 12v62" stroke="rgba(255,255,255,.35)" stroke-width="4"/></svg>') + '</div>';
    L.meldung('So viel Wasser wäre nötig. Das echte Fass müsste also randvoll sein. Darin stehen aber nur **40 Liter**, und innen ist kein höherer Rand. Der Regen war es nicht.', 'ok'); await L.weiter('Hellwig Bescheid geben');
  };
})();
