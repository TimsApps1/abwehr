/* Wildwuchs · Versuche: Frage, Vermutung, Messung, Ergebnis. Zwei gleiche Ansätze, in einem fehlt genau eine Sache.
   Neuer Versuch: Eintrag in WW.VERSUCH. y(t) liefert den Messwert zur Zeit t (0 bis 12), wahl[].r ist die passende Vermutung in tipps. */
(function () {
  'use strict';
  var WW = window.WW, h = WW.h;
  function kurve(a, b) { return function (t) { return a * Math.pow(b / a, t / 12); }; }   // von a nach b, gleichmäßig schneller oder langsamer
  WW.VERSUCH = {
    boden: {
      titel: 'Die Laubkiste', kurz: 'Zwei Kisten voll Laub. In einer fehlt eine Gruppe Zersetzer. Was passiert?', ding: ['Kiste\u00a01', 'Kiste\u00a02'], zeit: 'Monat', einheit: 'g Laub', max: 100, start: 100, y: kurve(100, 10), art: 'kiste',
      frage: 'Wer baut das Laub ab?', aufbau: 'In jeder Kiste liegen 100 g Laub von der Erle, das verrottet schnell. In Kiste 1 leben alle drei Gruppen. In Kiste 2 fehlt eine. Welche lässt du weg?', alles: ['Pilze und Bakterien', 'Asseln und Schnecken', 'Springschwänze'],
      tippfrage: 'Wie viel Laub liegt nach einem Jahr noch in Kiste 2?', tipps: ['Fast alles, mehr als 80 g.', 'Ein Teil, 20 bis 80 g.', 'Fast nichts, weniger als 20 g.'],
      masse: { f: 'In Kiste 1 fehlen jetzt 90 g Laub. Wo sind die Stoffe?', a: ['In der Luft, im Boden und in den Körpern der Zersetzer.', 'Nirgends. Die Blätter haben sich in nichts aufgelöst.', 'In Kiste 2. Dort liegt deshalb mehr Laub.'], w: 'Stoffe verschwinden nie. Zersetzer atmen Kohlenstoffdioxid aus, wachsen und machen Mineralstoffe frei.' },
      fuss: 'Die Zahlen sind gerechnet. Buchenlaub braucht mehrere Jahre. In echt lassen sich nicht alle Gruppen einzeln weglassen.',
      wahl: [
        { k: 'pilz', n: 'Pilze und Bakterien', foto: 'pilz', y: kurve(100, 85), r: 0, w: 'Ohne Pilze und Bakterien wird kein Blatt weich. Asseln und Schnecken lassen das harte Laub fast ganz liegen.' },
        { k: 'assel', n: 'Asseln und Schnecken', foto: 'kellerassel', y: kurve(100, 45), r: 1, w: 'Pilze und Bakterien arbeiten weiter. Aber niemand macht große Blätter klein, deshalb dauert es viel länger.' },
        { k: 'spring', n: 'Springschwänze', foto: 'springschwanz', y: kurve(100, 25), r: 1, w: 'Die großen Stücke verschwinden. Reste und Kot bleiben länger liegen, denn die fressen sonst die Springschwänze.' }],
      woran: { f: 'Woher weißt du, dass es an der fehlenden Gruppe lag?', a: ['Nur das war anders. Alles sonst war gleich.', 'In Kiste 2 war mehr Laub drin.', 'Das Wetter war in Kiste 2 schlechter.'], w: 'Wer nur eine Sache ändert, weiß hinterher, woran es lag.' },
      schluss: 'Alle drei zusammen sind am schnellsten. Jede Gruppe macht weiter, wo die andere aufhört.'
    },
    foto: {
      titel: 'Zwei Bäumchen', kurz: 'Zwei gleiche Bäumchen. Einem nimmst du etwas weg. Was passiert?', ding: ['Bäumchen\u00a01', 'Bäumchen\u00a02'], zeit: 'Woche', einheit: 'g', max: 50, start: 20, y: kurve(20, 45), art: 'baum',
      frage: 'Was braucht ein Baum wirklich zum Wachsen?', aufbau: 'Jedes Bäumchen wiegt 20 g. Das erste bekommt alles. Dem zweiten nimmst du eine Sache weg. Welche?', alles: ['Licht', 'Wasser', 'Kohlenstoffdioxid', 'Erde'],
      fuss: 'Die Zahlen sind gerechnet. Versuche mit echten Pflanzen zeigen dasselbe Muster.', tippfrage: 'Was passiert mit Bäumchen 2?', tipps: ['Es wächst fast genauso weiter.', 'Es wächst nicht und wird leichter.', 'Es wird schwerer als Bäumchen\u00a01.'],
      wahl: [
        { k: 'licht', n: 'Licht', foto: 'sonne', y: kurve(20, 11), r: 1, w: 'Ohne Licht gibt es keine Fotosynthese. Das Bäumchen atmet aber weiter und verbraucht seinen Vorrat. Darum wird es leichter.' },
        { k: 'wasser', n: 'Wasser', foto: 'quelle', y: function (t) { return 7 + 13 * Math.exp(-.55 * t); }, r: 1, w: 'Wasser ist eine Zutat für Traubenzucker. Ohne Wasser vertrocknet das Bäumchen schon nach wenigen Wochen.' },
        { k: 'co', n: 'Kohlenstoffdioxid', foto: 'luft', y: kurve(20, 13), r: 1, w: 'Aus Kohlenstoffdioxid und Wasser entsteht Traubenzucker. Fehlt das Gas, hilft auch das beste Licht nicht.' },
        { k: 'erde', n: 'Erde', foto: 'waldboden', y: kurve(20, 43), r: 0, vor: 'Bäumchen 2 steht jetzt in Wasser mit ein paar Mineralstoffen.', w: 'Es steht in Wasser mit ein paar Mineralstoffen und wächst fast genauso. Sein Holz kommt also nicht aus der Erde.' }],
      woran: { f: 'Woher weißt du, dass es an der fehlenden Sache lag?', a: ['Nur das war anders. Alles sonst war gleich.', 'Bäumchen 2 war von Anfang an kleiner.', 'Bäumchen 1 hatte einfach Glück.'], w: 'Wer nur eine Sache ändert, weiß hinterher, woran es lag.' },
      schluss: 'Aus Wasser und Kohlenstoffdioxid baut der Baum sein Holz, das Licht liefert die Energie. In der Erde hält er sich fest und holt sich Mineralstoffe.'
    }
  };
  function weich(t) { return t.replace('Springschwänze', 'Spring\u00adschwänze').replace('Kohlenstoffdioxid', 'Kohlenstoff\u00addioxid'); }
  var SCHRITT = ['Aufbau', 'Vermutung', 'Messung', 'Ergebnis'];

  WW.versuch = function (id, zu) {
    var V = WW.VERSUCH[id], lk = document.body.classList.contains('lk'), s = lk ? { vs: {} } : WW.stand(), weg = null, tipp = null, raf = 0, tot = false; s.vs = s.vs || {}; var fertig = s.vs[id] = s.vs[id] || {};
    var leiste = h('div.vschritt', SCHRITT.map(function (n, i) { return h('span', h('b', i + 1), n); })), feld = h('div.vfeld'), kurven = h('div.vkurven'), tafel = h('div.tafel.vtafel');
    function raus() { tot = true; cancelAnimationFrame(raf); WW.stille(); zu(); }
    WW.zeig(h('div.schirm.rein.versu', h('div.oben', h('button.kn.hell.rund', { 'aria-label': 'Zurück', onclick: raus }, WW.icon('zurueck')), h('h1.kt', V.titel), h('div.mitte'), WW.tonKnopf ? WW.tonKnopf() : null), leiste, h('div.vkoerper.rollt', h('div.vlinks', feld, kurven), tafel)));
    function schritt(n) { [].forEach.call(leiste.children, function (e, i) { e.className = i === n ? 'an' : i < n ? 'war' : ''; }); }
    function lesen(t) { return WW.kannLesen ? h('button.kn.hell.rund.vor', { 'aria-label': 'Vorlesen', onclick: function () { WW.vorlesen(t); } }, WW.icon('lesen')) : null; }

    /* ----- die beiden Ansätze ----- */
    function ansatz(i) {
      var e = h('div.vding.v-' + V.art + (i && weg ? '.o-' + weg.k : '')), innen = h('div.vinnen'), wa = h('b.vwaage', V.start + ' g'), fehlt = i && weg ? weg.k : '';
      if (V.art === 'kiste') { var r = WW.saat(7 + i), l = []; for (var k = 0; k < 40; k++) { var b = h('i', WW.sy('laubb')), z = Math.floor(k / 8), x = (k % 8) * 11 + (z % 2) * 4 - 2 + r() * 3; b.style.cssText = 'left:' + x + '%;bottom:' + (3 + z * 15 + r() * 6) + '%;transform:rotate(' + Math.round(r() * 300) + 'deg)'; innen.appendChild(b); l.push(b); } var humus = h('div.vhumus'); innen.appendChild(humus); e._set = function (y) { var n = Math.round(y / 100 * 40); l.forEach(function (q, j) { q.classList.toggle('weg', j >= n); }); humus.style.height = (100 - y) * .17 + '%'; }; }
      else { var topf = h('div.vtopf'), baum = h('div.vbaum', WW.sy('buche')); innen.appendChild(topf); innen.appendChild(baum); if (fehlt !== 'licht') innen.appendChild(h('div.vsonne', WW.sy('sonne'))); if (fehlt === 'co') innen.appendChild(h('div.vglocke')); e._set = function (y) { baum.style.height = 22 + y / 45 * 50 + '%'; baum.classList.toggle('welk', y < 15.5); baum.classList.toggle('hin', y < 8.5); }; }
      e.appendChild(h('h3', V.ding[i])); e.appendChild(innen); e.appendChild(wa); e._waage = wa;
      e.appendChild(h('div.vwer', V.wahl.map(function (w) { return h('span.rb' + (w.k === fehlt ? '.fehlt' : ''), { title: w.n }, h('img', { src: WW.bild(w.foto, true), alt: w.n + (w.k === fehlt ? ' fehlt' : '') })); }))); e._set(V.start); return e;
    }
    var A, B; function aufbau() { WW.leer(kurven); WW.leer(feld); A = ansatz(0); B = ansatz(1); feld.appendChild(A); feld.appendChild(B); }

    /* ----- 1 Aufbau ----- */
    function eins() {
      weg = null; tipp = null; aufbau(); schritt(0); WW.leer(tafel).appendChild(h('div.bkopfv', h('h2', V.frage), lesen(V.frage + ' ' + V.aufbau))); tafel.appendChild(h('p', V.aufbau));
      tafel.appendChild(h('div.vwahlk' + (V.wahl.length > 3 ? '.vier' : ''), V.wahl.map(function (w) { return h('button.pkarte' + (fertig[w.k] ? '.war' : ''), { onclick: function () { WW.klang.plopp(); weg = w; zwei(); } }, h('span.pbild', h('img', { src: WW.bild(w.foto, true), alt: '' })), h('b', weich(w.n)), fertig[w.k] ? h('small', 'schon gemessen') : null); })));
    }
    /* ----- 2 Vermutung ----- */
    function zwei() {
      aufbau(); schritt(1); WW.leer(tafel).appendChild(h('div.bkopfv', h('h2', 'Ohne ' + weg.n + ': ' + V.tippfrage), lesen('Ohne ' + weg.n + '. ' + V.tippfrage + ' ' + V.tipps.join(' Oder: ')))); if (weg.vor) tafel.appendChild(h('p.fett', weg.vor)); tafel.appendChild(h('p', lk ? 'Fragt in der Klasse ab und tippt an, was die meisten glauben.' : 'Tipp an, was du glaubst.'));
      tafel.appendChild(h('div.vwahl', V.tipps.map(function (t, i) { return h('button.karte', { onclick: function () { WW.klang.tipp(); tipp = i; drei(); } }, t); }))); tafel.appendChild(h('button.still', { onclick: eins }, 'Etwas anderes weglassen')); tafel.parentNode.scrollTop = 0;
    }
    /* ----- 3 Messung ----- */
    function diagramm() {
      var gr = window.innerWidth > 760, W = lk ? 640 : gr ? 595 : 420, H = 230, l = lk ? 76 : gr ? 62 : 52, r = lk ? 165 : gr ? 122 : 96, o = 14, u = 34, x = function (t) { return l + t / 12 * (W - l - r); }, y = function (v) { return H - u - v / V.max * (H - u - o); }, g = '', i, st = V.max / 2;
      for (i = 0; i <= 2; i++) g += '<path d="M' + l + ' ' + y(i * st) + 'H' + (W - r) + '" stroke="#10261c" stroke-opacity="' + (i ? .14 : .8) + '" stroke-width="' + (i ? 1.5 : 2.5) + '"/><text x="' + (l - 7) + '" y="' + (y(i * st) + 5) + '" text-anchor="end">' + i * st + (i === 2 ? ' g' : '') + '</text>'; [0, 3, 6, 9, 12].forEach(function (t) { g += '<text x="' + x(t) + '" y="' + (H - 10) + '" text-anchor="middle">' + t + (t === 12 ? V.zeit === 'Monat' ? ' Monate' : ' Wochen' : '') + '</text>'; });
      var e = h('div.vdia', { html: '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Messwerte beider Ansätze über zwölf ' + (V.zeit === 'Monat' ? 'Monate' : 'Wochen') + '">' + g + '<path class="k1" fill="none" stroke="#2c8138" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path class="k2" fill="none" stroke="#e23b79" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 9"/><text class="l1" fill="#1d6b2d"></text><text class="l2" fill="#b3205a"></text></svg>' });
      e._mal = function (t) { [[V.y, 1], [weg.y, 2]].forEach(function (q) { var d = '', k; for (k = 0; k <= t + .001; k += .25) d += (d ? 'L' : 'M') + x(k).toFixed(1) + ' ' + y(q[0](k)).toFixed(1); e.querySelector('.k' + q[1]).setAttribute('d', d); }); var a = y(V.y(t)), b = y(weg.y(t)); if (Math.abs(a - b) < 19) { var m = (a + b) / 2, up = a <= b ? -1 : 1; a = m + up * 9.5; b = m - up * 9.5; } [['.l1', a, V.ding[0]], ['.l2', b, V.ding[1]]].forEach(function (q) { var n = e.querySelector(q[0]); n.setAttribute('x', x(t) + 9); n.setAttribute('y', q[1] + 5); n.textContent = q[2]; }); };
      return e;
    }
    function drei() {
      schritt(2); var uh = h('b.vuhr', V.zeit + ' 0'), D = diagramm(), zeit = 0, letzt = 0, tempo = 1, alt = -1; WW.leer(tafel).appendChild(h('div.bkopfv', h('h2', 'Es wird gemessen'), uh)); WW.leer(kurven).appendChild(D); tafel.appendChild(h('p', 'Alles ist gleich, nur ' + weg.n + (/ und |ze$/.test(weg.n) ? ' fehlen' : ' fehlt') + (V.art === 'kiste' ? ' in ' : ' bei ') + V.ding[1] + '.')); tafel.appendChild(h('p.fett', (lk ? 'Eure' : 'Deine') + ' Vermutung: „' + V.tipps[tipp] + '“')); tafel.appendChild(h('button.still', { onclick: function (e) { tempo = 4; e.currentTarget.remove(); } }, 'Schneller messen')); feld.onclick = function () { tempo = 4; }; tafel.parentNode.scrollTop = 0; WW.klang.wachs();
      function bild(n) { if (tot) return; if (letzt) zeit += Math.min(100, n - letzt) * tempo; letzt = n; var t = Math.min(12, zeit / 750), m = Math.floor(t); D._mal(t); [[A, V.y], [B, weg.y]].forEach(function (q) { var v = q[1](t); q[0]._set(v); q[0]._waage.textContent = Math.round(v) + ' g'; }); if (m !== alt) { alt = m; uh.textContent = V.zeit + ' ' + m; if (m) WW.klang.tick(); } if (t < 12) raf = requestAnimationFrame(bild); else { feld.onclick = null; setTimeout(function () { if (!tot) vier(D); }, 900); } }
      raf = requestAnimationFrame(bild);
    }
    /* ----- 4 Ergebnis ----- */
    function vier(D) {
      schritt(3); var a = Math.round(V.y(12)), b = Math.round(weg.y(12)), passt = tipp === weg.r, erst = !fertig[weg.k], alle; fertig[weg.k] = 1; alle = V.wahl.every(function (w) { return fertig[w.k]; });
      var plus = false; if (!lk) { if (alle && !fertig.fertig) { fertig.fertig = 1; plus = true; WW.hang(); s.gr = Math.min(60, (s.gr || 0) + 1); } WW.merke(); }
      var t1 = V.ding[0] + ': ' + a + ' ' + V.einheit + '. ' + V.ding[1] + ': ' + b + ' ' + V.einheit + '.', t2 = passt ? 'Das Ergebnis passt zu ' + (lk ? 'eurer' : 'deiner') + ' Vermutung.' : 'Es kam anders, als ' + (lk ? 'ihr' : 'du') + ' vermutet ' + (lk ? 'habt' : 'hast') + '. Genau dafür macht man Versuche.';
      function ende() {
        WW.leer(tafel).appendChild(h('div.bkopfv', h('h2', 'Ohne ' + weg.n), lesen(t1 + ' ' + weg.w))); D._mal(12); tafel.appendChild(h('p.fett', t1)); tafel.appendChild(h('p', t2)); tafel.appendChild(h('div.merke', h('p', weg.w)));
        if (alle) tafel.appendChild(h('p.fett', V.schluss)); if (plus) tafel.appendChild(h('p.fett.kneu', WW.icon('setzling', 22), 'Alles gemessen: 1 Setzling für deinen Hang.')); var rest = V.wahl.filter(function (w) { return !fertig[w.k]; }).length;
        tafel.appendChild(h('div.zeile', h('button.kn' + (rest ? '' : '.hell'), { onclick: eins }, rest ? 'Weiter testen' : 'Noch einmal messen'), h('button.kn' + (rest ? '.hell' : '.gruen'), { onclick: raus }, 'Fertig'))); tafel.appendChild(h('p.leise.vfuss', V.fuss)); tafel.parentNode.scrollTop = 0; if (passt) WW.klang.stern(); else WW.klang.richtig(1); if (plus) WW.blaetter(50); void erst;
      }
      // Je Messung höchstens eine Frage: erst, wo die Stoffe geblieben sind (Laubkiste), dann, woher man weiß, dass es daran lag
      var was = V.masse && !fertig.masse ? 'masse' : !fertig.woran ? 'woran' : ''; if (!was) { ende(); return; } var q = V[was], zu2 = false;
      WW.leer(tafel).appendChild(h('div.bkopfv', h('h2', t1), lesen(q.f + ' ' + q.a.join(' Oder: ')))); tafel.appendChild(h('p.fett', q.f)); tafel.parentNode.scrollTop = 0;
      var wl = h('div.vwahl', WW.misch([0, 1, 2]).map(function (i) { return h('button.karte', { onclick: function (e) { if (zu2) return; if (i) { e.currentTarget.classList.add('nein'); e.currentTarget.disabled = true; WW.klang.falsch(); return; } zu2 = true; fertig[was] = 1; if (!lk) WW.merke(); e.currentTarget.classList.add('ok'); WW.klang.richtig(2); wl.appendChild(h('div.merke', h('p', q.w))); wl.appendChild(h('button.kn.gross', { onclick: ende }, 'Weiter', WW.icon('weiter', 24))); setTimeout(function () { var k = tafel.parentNode; k.scrollTop = k.scrollHeight; }, 60); } }, q.a[i]); })); tafel.appendChild(wl);
    }
    eins();
  };
})();
