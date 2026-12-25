/* Wildwuchs · Rahmen für alle Minispiele: Regelkarte, Probezug, Uhr, Punkte, Serie, Grund bei Fehlern, Zwischenfragen, Setzlinge, Ende.
   Ein Spiel meldet sich an mit WW.SPIELE.<id> = {block, titel, kurz, satz, dauer:[s,s,s], sterne:[[a,b,c],…], stufen:[…], regeln:[[motiv,text],…], start:function(S){…}}
   satz: ein Satz für die Regelkarte (satzS: je Stufe). Mit vor: true gibt es beim ersten Mal einen Probezug; S.zug() liefert dafür die Punkte des nächsten richtigen Zugs: [[x,y]] tippen, [[x,y],[x,y],…] ziehen.
   Setzlinge zählen Können und nicht Tempo: min: [12,12,12] heißt, 3 Setzlinge gibt es ab 12 Richtigen, wenn mindestens 85 % stimmen (2 ab 70 %, 1 ab 60 %). qu: [a, b, c] setzt eigene Anteile.
   In den letzten 15 Sekunden zählen Punkte doppelt (Schlussspurt). Für Setzlinge ändert das nichts.
   Mit S.oben = true steht die Tafel mit dem Grund oben, damit unten nichts verdeckt ist.
   Ohne min gelten die Punktgrenzen in sterne. S.zahl ersetzt die Zahl der Richtigen, S.deckel setzt eine eigene Obergrenze. */
(function () {
  'use strict';
  var WW = window.WW, h = WW.h;
  WW.SPIELE = WW.SPIELE || {};
  var HAND = '<svg viewBox="0 0 100 100" width="72" height="72" aria-hidden="true"><path d="M38 12c5 0 8 4 8 9v23c1-4 5-6 9-5 4 0 6 3 7 6 2-3 5-4 8-3 4 0 6 3 7 7 2-2 5-3 8-2 4 1 6 4 6 9v14c0 13-8 23-21 23H57c-8 0-13-3-17-9L21 60c-3-5 0-9 4-10 3-1 6 0 8 3l-3 4V21c0-5 3-9 8-9Z" fill="#fff8e6" stroke="#10261c" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M46 44v12M62 45v11M77 49v9" stroke="#10261c" stroke-width="4" stroke-linecap="round" fill="none"/></svg>';

  // o = {stufe: 0..2, saat, dauer, ende: f(erg) → {plus}, zu: f, ohneRegeln, live: f(punkte), turnier: bool, ruhe: bool, vorn: bool}
  WW.spiele = function (id, o) {
    var d = WW.SPIELE[id], st = o.stufe || 0, lk = document.body.classList.contains('lk'), S = { stufe: st, id: id, punkte: 0, serie: 0, gutn: 0, alle: 0, fehler: [], tot: false, laeuft: false, turnier: !!o.turnier, seit: 0, hast: 0, raff: 1, haelt: false, probe: !!o.probe, ruhe: !!o.ruhe && !!d.dauer && !o.turnier };
    S.rng = WW.saat(o.saat || (Date.now() % 100000)); S.dauer = (o.dauer || (d.dauer ? d.dauer[st] : 0)) * (S.ruhe ? 2 : 1); S.rest = S.dauer; var lahm = S.ruhe ? .5 : 1;
    var pEl = h('b', S.probe ? 'Probe' : '0'), sEl = h('span.marke.gelb.mal', { hidden: true, 'aria-label': 'So viel zählt die nächste richtige Antwort' }), uEl = h('b'), balken = h('i'), info = h('div.sp-info'), feld = h('div.spielfeld.f-' + id), uhrAn = S.dauer && !S.ruhe && !S.probe;
    var schirm = h('div.schirm.spiel.rein', h('div.sp-kopf', h('button.kn.hell.rund', { 'aria-label': 'Beenden', onclick: function () { S.stopp(); o.zu(); } }, WW.icon('x')), h('div.mitte', h('span.marke', S.probe ? null : WW.icon('blatt', 20), pEl), sEl, uhrAn ? h('span.marke.uhr', WW.icon('uhr', 20), uEl) : null, S.ruhe ? h('span.marke.ruhm', 'In Ruhe') : null, S.probe ? null : info), S.probe ? h('button.kn.hell.klein.fest', { onclick: function () { echt(); } }, 'Kann ich schon') : h('button.kn.hell.rund.hilfk', { 'aria-label': 'Alle Regeln', onclick: regelblatt }, WW.icon('hilfe')), WW.tonKnopf()), uhrAn ? h('div.zeitb', balken) : null, S.probe && window.innerWidth < 1000 ? h('div.probz', d.probe || d.satz) : null, feld);   // Probezug: Der Satz steht über dem Feld und deckt nichts zu
    WW.zeig(schirm); WW.laufS = S; S.el = feld; S.info = info; S.schirm = schirm;
    function mass() { S.B = feld.clientWidth; S.H = feld.clientHeight; S.hoch = S.H > S.B * 1.05; S.eng = Math.min(S.B, S.H) < 430; } mass();
    var tm = [], raf = 0, fn = [], letzt = 0, sag = null, pausiert = false, gesagt = {}, halte = [];
    S.spaeter = function (ms, f) { var t = { rest: ms / 1000, f: f }; tm.push(t); return t; }; S.absagen = function (t) { var i = tm.indexOf(t); if (i >= 0) tm.splice(i, 1); };
    S.loop = function (f) { fn.push(f); };
    S.zuf = function (n) { return Math.floor(S.rng() * n); }; S.eins = function (l) { return l[S.zuf(l.length)]; };
    S.flott = function (x, y, t, art) { var e = h('div.flott' + (art ? '.' + art : ''), { stil: 'left:' + WW.grenze(x, 60, S.B - 60) + 'px;top:' + Math.max(44, y) + 'px' }, t); feld.appendChild(e); setTimeout(function () { e.remove(); }, 900); };
    var altRek = o.turnier || S.ruhe || lk ? 0 : WW.stand().best[id + st] || 0, rekDa = false;
    S.plus = function (n, x, y, t) { if (S.probe) return; if (S.spurt) { n *= 2; if (t) t = String(t).replace(/\+(\d+)/, function (m, z) { return '+' + 2 * z; }); } if (S.turnier && S.hast > 2) n = Math.max(1, Math.round(n / 2)); S.punkte += n; if (altRek && !rekDa && S.punkte > altRek) { rekDa = true; WW.klang.stern(); S.sag('Neuer Rekord!', 'ok', 1200); } pEl.textContent = S.punkte; pEl.classList.remove('hops'); void pEl.offsetWidth; pEl.classList.add('hops'); if (x !== undefined) S.flott(x, y, t || '+' + n); if (o.live) o.live(S.punkte); };
    // Serie sichtbar machen: so viel zählt die nächste richtige Antwort
    function zeigSerie(n) { sEl.hidden = n < 2; if (n < 2) return; sEl.textContent = '× ' + (1 + Math.min(10, n) / 10).toFixed(1).replace('.', ','); sEl.style.fontSize = 1 + Math.min(10, n) * .035 + 'em'; sEl.classList.remove('hops'); void sEl.offsetWidth; sEl.classList.add('hops'); }
    // Ein Spiel meldet mit S.neuDran(), dass eine neue Aufgabe dasteht. Wer danach schneller danebentippt, als man lesen kann, muss warten.
    S.neuDran = function () { S.seit = performance.now(); };

    /* ---------- Anhalten: Gründe und Zwischenfragen ---------- */
    function halt(e) { S.haelt = true; feld.classList.add('haelt'); halte.push(e); feld.appendChild(e); if (sag) { sag.remove(); sag = null; } }
    function lose(e) { WW.stille(); e.remove(); halte = halte.filter(function (x) { return x !== e; }); if (halte.length) return; S.haelt = false; feld.classList.remove('haelt'); letzt = performance.now(); if (S.seit) S.neuDran(); }
    function lesen(t) { return WW.kannLesen ? h('button.kn.hell.rund.vor', { 'aria-label': 'Vorlesen', onclick: function () { WW.vorlesen(t); } }, WW.icon('lesen')) : null; }
    // Der Grund bleibt stehen, bis das Kind weitertippt. Die Uhr steht so lange.
    function grund(t, titel, sperre, art, dann) {
      var zu = false, kn = h('button.kn' + (art === 'gut' ? '.gruen' : ''), { disabled: true, onclick: weiter }, 'Weiter', WW.icon('weiter', 22)), e = h('div.grund' + (art ? '.' + art : '') + (S.oben ? '.oben' : ''), h('div.gtafel', h('div.wt', titel ? h('h3', titel) : null, h('p', t)), lesen((titel ? titel + ' ' : '') + t), kn)); halt(e);
      setTimeout(function () { kn.disabled = false; }, sperre || 800); if (S.turnier) setTimeout(weiter, Math.max(5000, (sperre || 0) + 1500));
      function weiter() { if (zu) return; zu = true; lose(e); if (dann && !S.tot) dann(); }
    }
    S.erklaer = function (t, titel, dann, art) { if (S.tot) return; if (S.probe) { S.sag(t); if (dann) dann(); return; } grund(t, titel, 1100, art || 'gut', dann); };
    // Beim ersten Spiel einer Stufe kommt die feste Zwischenfrage, danach meist eine Auswahlfrage aus dem Block, die heute dran oder noch neu ist
    function zwischen(f) {
      if (lk || S.turnier) return f; var s = WW.stand(), z = s.zf = s.zf || {}, k = id + st, n = z[k] = (z[k] || 0) + 1; if (n % 3 === 1) return f;
      function passt(a) { return a && a.b === d.block && a.t === 'wahl' && !a.kind && a.n <= st + 1 && a.f.length <= 125 && a.a.every(function (x) { return x.length <= 66; }); }
      var l = WW.heuteDran().map(function (i) { return WW.A[i]; }).filter(passt); if (!l.length) l = WW.AUFGABEN.filter(function (a) { return passt(a) && !s.lern[a.id]; }); if (!l.length) return f; var a = S.eins(l); return { f: a.f, a: a.a, w: a.w, x: a.x, p: f.p, auf: a };
    }
    // Zwischenfrage: f = {f: Frage, a: [richtige Antwort zuerst, …], w: Warum, p: Punkte, was: kurzer Text für „Das war knifflig“}
    S.fragen = function (f, dann) {
      if (S.tot) return; f = zwischen(f); var fertig = false, t0 = performance.now(), fuss = h('div.gfuss'), kn = WW.misch(f.a.map(function (_, i) { return i; }), S.rng).map(function (i) { var b = h('button.karte', { onclick: function () { if (!fertig) wahl(i); } }, f.a[i]); b._i = i; return b; }), e = h('div.grund.frag', h('div.gtafel', h('div.wt', h('h3', f.f), h('div.gantw', kn), fuss), lesen(f.f + ' ' + f.a.join('. ') + '.'))); halt(e);
      function wahl(i) { fertig = true; var ok = i === 0; if (!ok && performance.now() - t0 < 700 && (!S.spurt || S.turnier)) S.hast++; kn.forEach(function (b) { b.classList.add(b._i === 0 ? 'ok' : b._i === i ? 'nein' : 'matt'); }); if (ok) S.gut(S.B / 2, S.H * .3, f.p || 10); else S.schlecht(null, null, null, f.auf ? null : f.was || f.f + ' ' + f.a[0]); if (f.auf) WW.lernstand(f.auf, ok ? 1 : 0, false, i); var w = h('button.kn', { disabled: true, onclick: raus }, 'Weiter', WW.icon('weiter', 22)), zu = false; fuss.appendChild(h('p', (f.x && f.x[i] ? f.x[i] + ' ' : '') + f.w)); fuss.appendChild(w); setTimeout(function () { w.disabled = false; }, ok ? 500 : 1100); if (S.turnier) setTimeout(raus, 5000); function raus() { if (zu) return; zu = true; lose(e); if (dann && !S.tot) dann(ok); } }
    };

    // richtig: Grundwert plus Serie (höchstens doppelt)
    S.gut = function (x, y, n, t) { if (S.probe) { WW.klang.richtig(1); S.getan(); return; } S.serie++; S.gutn++; S.alle++; var p = Math.round((n || 10) * (1 + Math.min(10, S.serie - 1) / 10)); zeigSerie(S.serie); WW.klang.richtig(S.serie - 1); S.plus(p, x, y, t); if (S.serie === 5 || S.serie === 10 || S.serie === 20) { WW.klang.serie(); S.sag(S.serie + ' in Folge!', 'ok', 900); } };
    // falsch: Beim ersten Mal hält das Spiel an und nennt den Grund, beim zweiten Mal reicht die kurze Einblendung
    S.schlecht = function (x, y, t, was) {
      var j = performance.now(), schnell = S.seit && j - S.seit < 600, key = was || t; WW.klang.falsch(); if (S.probe) { if (t) S.sag(t, 'nein'); return; } if (S.seit) S.seit = j; S.serie = 0; zeigSerie(0); S.alle++; if (x !== undefined && x !== null) S.flott(x, y, '✕', 'nein');
      if (was && S.fehler.length < 12 && S.fehler.indexOf(was) < 0) S.fehler.push(was);
      var h0 = !gesagt[key]; if (schnell) { if (!S.spurt || S.turnier) S.hast++; gesagt[key] = 1; grund(S.turnier && S.hast === 3 ? 'Ab jetzt zählt jede Antwort halb.' : 'Erst schauen, dann tippen.' + (lk || S.hast !== 2 || S.spurt && !S.turnier ? t ? ' ' + t : '' : S.turnier ? ' Noch einmal so schnell, dann zählt jede Antwort nur noch halb.' : ' Noch einmal so schnell, dann gibt es diesmal keinen Setzling.'), 'Langsam!', Math.min(6000, 1500 + 1000 * S.hast), 'lang'); } else if (t && !gesagt[key]) { gesagt[key] = 1; grund(t); } else if (t) S.sag(t, 'nein', 1700 + t.length * 22); return schnell || (!!t && h0);
    };
    // nach einem Fehler geht es weiter: sofort, wenn der Grund gerade gelesen wurde, sonst nach der kurzen Einblendung
    S.danach = function (angehalten, f) { S.spaeter(angehalten ? 250 : 1900, f); };
    // Hinweis ohne Wertung (zählt nicht als falsche Antwort)
    S.warn = function (t, was) { WW.klang.falsch(); if (S.probe) { S.sag(t, 'nein'); return; } S.serie = 0; zeigSerie(0); var key = was || t; if (was && S.fehler.length < 12 && S.fehler.indexOf(was) < 0) S.fehler.push(was); if (gesagt[key]) S.sag(t, 'nein', 1700 + t.length * 22); else { gesagt[key] = 1; grund(t); return true; } };
    S.warn2 = function (x, y, t, was) { return S.warn(t, was); };
    S.anhalten = halt; S.loslassen = lose;   // für eigene Tafeln in einem Spiel
    S.sag = function (t, art, ms) { ms = Math.max(ms || 1800, t.length > 28 ? 900 + t.length * 38 : 0); if (sag) sag.remove(); var e = sag = h('div.ansage' + (art ? '.' + art : ''), t); feld.appendChild(e); setTimeout(function () { e.remove(); if (sag === e) sag = null; }, ms); };
    S.xy = function (ev) { var r = feld.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top]; };
    S.mitte = function (e) { var r = e.getBoundingClientRect(), f = feld.getBoundingClientRect(); return [r.left + r.width / 2 - f.left, r.top + r.height / 2 - f.top]; };
    function zeit() { if (!uhrAn) return; uEl.textContent = WW.uhr(S.rest); balken.style.transform = 'scaleX(' + Math.max(0, S.rest / S.dauer) + ')'; uEl.parentNode.classList.toggle('knapp', S.rest < 10); }
    function takt(t) { if (S.tot) return; raf = requestAnimationFrame(takt); var dt = Math.max(0, Math.min(.05, (t - letzt) / 1000 || 0)); letzt = t; if (pausiert || !S.laeuft || S.haelt) return; var a = Math.ceil(S.rest); if (S.dauer && !S.probe && !S.steht) { S.rest -= dt; if (uhrAn && S.rest < 5.99 && Math.ceil(S.rest) !== a) WW.klang.tick(); if (uhrAn && !S.spurt && S.rest < 15 && S.dauer > 40 && !d.einheit) { S.spurt = true; uEl.parentNode.classList.add('spurt'); WW.klang.serie(); S.sag('Schlussspurt! Jede richtige Antwort zählt doppelt.', '', 1900); } zeit(); if (S.rest <= 0) { S.ende(); return; } } dt *= S.raff * lahm;
      for (var i = 0; i < tm.length; i++) { tm[i].rest -= dt; if (tm[i].rest <= 0) { var f = tm[i].f; tm.splice(i--, 1); f(); if (S.tot || !S.laeuft || S.haelt) return; } } for (i = 0; i < fn.length; i++) { fn[i](dt, t / 1000); if (S.tot || !S.laeuft || S.haelt) return; } }
    function sicht() { pausiert = document.hidden; letzt = performance.now(); }
    function neu() { mass(); if (S.passen) S.passen(); } window.addEventListener('resize', neu); document.addEventListener('visibilitychange', sicht);
    S.stopp = function () { S.tot = true; S.laeuft = false; cancelAnimationFrame(raf); clearInterval(handT); window.removeEventListener('resize', neu); document.removeEventListener('visibilitychange', sicht); if (S.aufraeumen) S.aufraeumen(); };
    S.ende = function () {
      if (S.tot) return; if (S.probe) { echt(); return; } S.stopp(); halte.forEach(function (e) { e.remove(); }); feld.classList.remove('haelt'); if (sag) sag.remove(); var qu = S.alle ? S.gutn / S.alle : d.min ? 0 : 1, z = S.zahl !== undefined ? S.zahl : S.gutn, m = d.min && d.min[st], g = d.sterne && d.sterne[st], Q = d.qu || [.85, .7, .6], n = m ? (qu >= Q[0] && z >= m ? 3 : qu >= Q[1] && z >= m * .6 ? 2 : qu >= Q[2] && z >= m * .3 ? 1 : 0) : S.punkte >= g[2] ? 3 : S.punkte >= g[1] ? 2 : S.punkte >= g[0] ? 1 : 0;
      var n0 = n; if (S.deckel !== undefined) n = Math.min(n, S.deckel); if (S.hast > 2) n = 0;
      var erg = { punkte: S.punkte, sterne: n, gut: S.gutn, alle: S.alle, id: id, stufe: st, fehler: S.fehler, zahl: z, min: m, quote: qu, qs: Q, deckel: n0 > n, hast: S.hast > 2, ruhe: S.ruhe }; WW.klang.gong();
      if (!lk) { var s = WW.stand(), mf = s.mf, q = s.sq[id] = s.sq[id] || [0, 0]; if (S.alle) { q[0] += S.gutn; q[1] += S.alle; if (q[1] > 400) { q[0] = Math.round(q[0] / 2); q[1] = Math.round(q[1] / 2); } } if (qu >= .85) mf = mf.filter(function (x) { return x[0] !== id; }); S.fehler.forEach(function (t) { t = String(t).slice(0, 150); mf = mf.filter(function (x) { return x[1] !== t; }); mf.push([id, t]); }); s.mf = mf.slice(-14); WW.merke(); }   // was gerade noch danebengeht, sieht auch die Lehrkraft
      if (o.turnier) { o.ende(erg, S); return; } setTimeout(function () { endkarte(erg); }, 500);
    };
    // Was fehlt zum nächsten Setzling? Die Karte nennt immer die wirkliche Hürde: den grünen Bereich, die Trefferquote oder die Zahl der Richtigen
    function huerde(erg, n) {
      var w = ['ersten', 'zweiten', 'dritten'][n], q = erg.qs[2 - n], z = Math.ceil(erg.min * [.3, .6, 1][n] - 1e-9), ruhig = S.ruhe || !d.dauer ? '' : ' In Ruhe hast du doppelt so viel Zeit.';
      if (erg.deckel && S.deckelT) return S.deckelT(w) + ruhig; if (!erg.alle) return 'Den ' + w + ' Setzling gibt es ab ' + z + ' ' + (d.zaehlt || 'Richtigen') + '.';
      if (erg.quote < q) return S.zahl !== undefined ? 'Für den ' + w + ' Setzling müssen ' + (q > .8 ? 'fast alle' : Math.round(q * 10) + ' von 10') + ' stimmen.' : 'Mit ' + Math.max(Math.ceil(q * erg.alle - 1e-9), z) + ' gibt es den ' + w + ' Setzling.';
      return 'Den ' + w + ' Setzling gibt es ab ' + z + ' ' + (d.zaehlt || 'Richtigen') + ', du hast ' + erg.zahl + '.' + ruhig;
    }
    function endkarte(erg) {
      var s = WW.stand(), key = id + st, alt = s.best[key] || 0, zaehlt = !S.ruhe && !lk, rek = zaehlt && erg.punkte > alt, n = erg.sterne, kr = zaehlt && WW.klassenrekord ? WW.klassenrekord(id, st) : null, kneu = kr && erg.punkte > kr[1], wl = d.sterne && d.sterne[st].filter(function (x) { return x > erg.punkte; })[0]; if (rek) s.best[key] = erg.punkte;
      var lohn = o.ende(erg, S) || {}, plus = lohn.plus || 0, off = lk || !WW.setzlinge ? 0 : WW.setzlinge(), bild = S.schluss ? S.schluss() : null, bild2 = S.schluss2 || null, fe = erg.fehler.length ? h('div.knifflig', h('b', 'Das war knifflig:'), h('ul', erg.fehler.slice(bild2 ? -1 : S.eng || S.notiz ? -2 : -3).map(function (x) { return h('li', x); }))) : null, mehr = [];
      if (lk) void 0; else if (erg.hast) mehr.push(h('p.fett', 'Diesmal ohne Setzling: Du warst schneller, als man lesen kann. Noch einmal in Ruhe?')); else if (plus) mehr.push(h('p.fett', plus === 1 ? '1 neuer Setzling für deinen Hang.' : plus + ' neue Setzlinge für deinen Hang.')); else if (n) mehr.push(h('p', 'Diese Setzlinge hast du schon.'));
      if (!lk && WW.karteKommt && lohn.karten && lohn.karten.length) mehr.push(WW.karteKommt(lohn.karten));
      if (kneu) mehr.push(h('p.fett.rekord', 'Klassenrekord! Vorher ' + WW.zahl(kr[1]) + ' von ' + kr[0] + '.')); else if (rek && alt) mehr.push(h('p.fett.rekord', 'Neuer Rekord! Vorher ' + WW.zahl(alt) + '.'));
      if (S.notiz) mehr.push(h('p', S.notiz)); var quote = erg.min && erg.alle ? erg.gut + ' von ' + erg.alle + ' waren richtig. ' : '';
      mehr.push(h('p.leise', quote + (lk || erg.hast || n > 2 ? '' : !erg.min ? (wl ? 'Noch ' + WW.zahl(wl - erg.punkte) + ' ' + (d.einheit || 'Punkte') + ' bis zum nächsten Setzling.' : '') : huerde(erg, n))));
      var erst = WW.erstKarte || function (f) { return f; };   // eine neue Sammelkarte kommt, bevor es weitergeht
      function noch(x) { return erst(function () { WW.spiele(id, Object.assign({}, o, { saat: null, ohneRegeln: true, probe: false }, x)); }); }
      var sorgsam = !lk && !S.ruhe && d.dauer && erg.min && n && n < 3 && !erg.hast && erg.alle && erg.quote >= erg.qs[2 - n];   // fast alles richtig, nur zu wenig geschafft
      var kn = h('div.zeile.eknopf' + (sorgsam ? '.vier' : ''), sorgsam ? [h('button.kn.hell.nochm', { onclick: noch({ ruhe: false }) }, WW.icon('neu', 22), 'Nochmal'), h('button.kn.hell', { onclick: noch({ ruhe: true }) }, 'In Ruhe')] : h('button.kn.hell', { onclick: noch({ ruhe: S.ruhe }) }, WW.icon('neu', 22), 'Nochmal'), erg.hast || (n === 0 && d.dauer && !S.ruhe && !lk) ? h('button.kn.hell', { onclick: noch({ ruhe: true }) }, 'In Ruhe') : null, n && st < 2 && !o.fest ? h('button.kn' + (off ? '.hell' : ''), { 'aria-label': 'Weiter mit Stufe ' + (st + 2), onclick: noch({ stufe: st + 1, ohneRegeln: false }) }, h('span.lw', 'Weiter mit '), '★★★'.slice(0, st + 2)) : null, off ? h('button.kn.gruen.puls', { onclick: erst(function () { WW.pflanzen(o.zu); }) }, WW.icon('setzling', 24), off === 1 ? 'Pflanzen' : off + ' pflanzen') : h('button.kn.gruen', { onclick: erst(function () { o.zu(); }) }, 'Fertig'));
      var k = h('div.vorh', h('div.tafel.ende.breit' + (bild2 ? '.zweib' : ''), h('div.esp', h('div.disp.gross', WW.zahl(erg.punkte), h('small', ' ' + (d.einheit || 'Punkte'))), lk ? null : WW.setzl(n), mehr, bild2 && !S.nurKurven ? fe : null), h('div.esp.epb', WW.bogen ? WW.bogen(d.block) : null, bild2 ? null : bild), fe || bild2 ? h('div.esp.epf', bild2 ? bild : fe, bild2) : null, kn));
      kn.addEventListener('click', function (ev) { var w = k.querySelector('.bogen .vwahl'); if (!w) return; ev.stopPropagation(); ev.preventDefault(); if (!w.querySelector('.erstw')) w.insertBefore(h('p.fett.erstw', 'Erst deine Antwort, dann geht es weiter.'), w.firstChild); w.classList.remove('ruettel'); void w.offsetWidth; w.classList.add('ruettel'); WW.klang.tipp(); if (w.scrollIntoView) w.scrollIntoView({ block: 'center' }); }, true);
      feld.appendChild(k); [].forEach.call(k.querySelectorAll('.setzl .voll'), function (e, i) { e.style.animation = 'popp .4s ' + (.25 + i * .24) + 's both cubic-bezier(.2,1.7,.4,1)'; if (!lk) setTimeout(function () { WW.klang.richtig(i * 2); }, 250 + i * 240); }); if (n) { WW.klang.stern(); WW.blaetter(30 + n * 30, null, k); }
    }

    /* ---------- Start: Regelkarte, Probezug, Countdown ---------- */
    var RG = d.regelnS && d.regelnS[st] || d.regeln, satz = d.satzS && d.satzS[st] || d.satz || d.kurz;
    function liste() { return h('ul.regeln', RG.map(function (r) { return h('li', h('span.rb', WW.motiv(r[0])), h('span', r[1])); })); }
    function regelblatt() { if (S.tot || S.haelt || !S.laeuft) return; var e = h('div.vorh', h('div.tafel', h('h2.gr', d.titel), liste(), h('div.zeile', lesen(RG.map(function (r) { return r[1]; }).join(' ')), h('button.kn.gross', { onclick: function () { lose(e); } }, 'Weiterspielen')))); halt(e); }
    function los() { S.laeuft = true; letzt = performance.now(); if (d.start) d.start(S); zeit(); raf = requestAnimationFrame(takt); }
    function zaehl(n) { var z = h('div.vorh.leicht', h('div.disp.count', n)); feld.appendChild(z); WW.klang.tick(); setTimeout(function () { z.remove(); if (S.tot) return; if (n > 1) zaehl(n - 1); else los(); }, 620); }
    function echt() { S.stopp(); WW.stand().pz[id] = 1; WW.merke(); WW.spiele(id, Object.assign({}, o, { probe: false, ohneRegeln: true })); }
    // Probezug: Die Uhr steht, eine Hand macht den ersten richtigen Zug vor. Nach dem ersten eigenen Treffer geht es los.
    var handT = 0, getan = false; S.getan = function () { if (!S.probe || getan) return; getan = true; clearInterval(handT); if (S.handE) S.handE.remove(); S.sag('Genau so! Jetzt zählt es.', 'ok', 1300); setTimeout(function () { if (!S.tot) echt(); }, 1350); };
    function hand(still) {
      var e = S.handE = h('div.hand', { html: '<i></i>' + HAND }), t0 = performance.now(), pfad = null, alt = ''; feld.appendChild(e); if (!still && window.innerWidth >= 1000) { pEl.textContent = 'Probe: ' + (d.probe || satz); pEl.parentNode.classList.add('pzeile'); }
      handT = setInterval(function () { if (S.tot) return; var p = null; try { p = S.haelt || !S.zug ? null : S.zug(); } catch (x) { p = null; } var k = p ? p.map(function (q) { return Math.round(q[0] / 12) + ',' + Math.round(q[1] / 12); }).join() : ''; if (!p || !p.length) { e.style.opacity = 0; alt = ''; return; } if (k !== alt) { if (p.length > 1 || alt === '') t0 = performance.now(); alt = k; } pfad = p; e.style.opacity = 1; var t = (performance.now() - t0) / 1000, x, y, dr = 1; if (p.length === 1) { x = p[0][0]; y = p[0][1]; var u = t % 1.3; dr = u < .15 ? 1 - u : u < .3 ? .7 + u : 1; e.classList.toggle('tupf', u > .12 && u < .75); } else { var g = p.length - 1, l = .7 * g + .9, v = t % l, w = Math.max(0, Math.min(g, (v - .3) / .7)), i = Math.min(g - 1, Math.floor(w)), f = w - i; x = p[i][0] + (p[i + 1][0] - p[i][0]) * f; y = p[i][1] + (p[i + 1][1] - p[i][1]) * f; dr = v > .2 && v < l - .3 ? .88 : 1; e.classList.toggle('tupf', v > .2 && v < .5); } e.style.transform = 'translate(' + (x - 27) + 'px,' + (y - 8) + 'px) scale(' + dr + ')'; }, 40);
    }
    S.hand = hand; S.handWeg = function () { clearInterval(handT); if (S.handE) S.handE.remove(); S.handE = null; };
    zeit(); if (d.kulisse) d.kulisse(S);
    if (S.probe) { los(); hand(); return S; } if (o.ohneRegeln) { zaehl(3); return S; }
    var erst = d.vor && !lk && !WW.stand().pz[id], alleR = h('div.allr', { hidden: true }, liste());
    function start(ruhe) { WW.stille(); if (!lk) { WW.stand().ruhe = ruhe; WW.merke(); } o.ruhe = ruhe; WW.klang.tipp(); if (erst) { S.stopp(); WW.spiele(id, Object.assign({}, o, { probe: true, ohneRegeln: true })); } else if (ruhe !== S.ruhe) { S.stopp(); WW.spiele(id, Object.assign({}, o, { ohneRegeln: true })); } else { v.remove(); zaehl(3); } }
    var ru = !!WW.stand().ruhe && !lk, v = h('div.vorh', h('div.tafel.regelk', h('h2.gr', d.titel), h('p.satz', satz), st ? h('p.fett.stz', '★★★'.slice(0, st + 1) + ' ' + d.stufen[st]) : null, alleR, h('div.zeile.rkn', lesen(satz + ' ' + (st ? d.stufen[st] : '')), h('button.kn.gross' + (ru ? '.hell' : '.puls'), { onclick: function () { start(false); } }, 'Los', WW.icon('los', 26)), d.dauer ? h('button.kn.gross' + (ru ? '.puls' : '.hell'), { onclick: function () { start(true); } }, h('span', 'In Ruhe', h('small', 'ohne Uhr'))) : null), h('button.still', { onclick: function (e) { alleR.hidden = false; v.querySelector('.regelk').classList.add('allesda'); e.currentTarget.remove(); } }, 'Alle Regeln')));
    feld.appendChild(v); return S;
  };
})();
