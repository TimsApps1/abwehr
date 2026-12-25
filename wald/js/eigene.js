/* Wildwuchs · Eigene Fragen: Ein Kind baut zu einem Block eine Frage mit drei Antworten und einem Warum.
   Mit Klasse liest sie zuerst die Lehrkraft (lehrer.js, Gemeinsam). Erst nach der Freigabe sieht sie jemand anders.
   Gespeichert in stand().ef = [{i: Kennung, b: Block, f: Frage, a: [richtig, falsch, falsch], w: Warum, st: 0 neu, 1 frei, 2 frei mit Änderung, -1 bis -4 zurück}] */
(function () {
  'use strict';
  var WW = window.WW, h = WW.h, MAX = 6, LANG = { f: 90, a: 45, w: 110 }, ANF = ['Warum', 'Was passiert, wenn', 'Wer', 'Woran erkennt man'];
  // Rückmeldungen der Lehrkraft: [Knopf vorn, was das Kind liest]
  WW.KF_GRUND = { '-1': ['Fachlich falsch', 'Fast fertig. Eine Sache stimmt fachlich noch nicht. Schau in deinem Heft nach.'], '-2': ['Unklar', 'Fast fertig. Deine Frage ist noch schwer zu verstehen. Sag es einfacher.'], '-3': ['Zwei stimmen', 'Fast fertig. Zwei Antworten könnten stimmen. Mach die falschen eindeutig falsch.'], '-4': ['Passt nicht', 'Diese Frage passt nicht zu diesem Block. Bau eine, die zum Thema gehört.'] };
  // Aus dem Gespeicherten wird eine Aufgabe, gebaut wie alle anderen. kind: wer sie gebaut hat
  WW.kfAufgabe = function (id, b, f, a, w, von, u) { return { id: id, b: b, n: 1, t: 'wahl', f: f, a: a, w: w, von: von, kind: u || 'ich' }; };
  function meine(id) { return WW.stand().ef.filter(function (q) { return q.b === id; }); }
  WW.eigenKnopf = function (id) { var l = meine(id), z = l.filter(function (q) { return q.st < 0; }).length; return h('button.kn.klein' + (z ? '.gelb' : '.hell') + '.eigk', { onclick: function () { WW.klang.tipp(); WW.eigene(id); } }, WW.icon('stift', 20), z ? 'Tipp zu deiner Frage' : l.length ? 'Meine Fragen (' + l.length + ')' : 'Eigene Frage bauen'); };
  function kopf(id, zu, t) { return h('div.oben', h('button.kn.hell.rund', { 'aria-label': 'Zurück', onclick: zu }, WW.icon('zurueck')), h('h1.kt', t), h('div.mitte'), h('span.marke.gelb.eblock', 'Block ' + WW.BL[id].nr + ': ' + WW.BL[id].titel), WW.tonKnopf()); }

  WW.eigene = function (id) { if (meine(id).length) liste(id); else bauen(id); };

  /* ---------- Meine Fragen zu diesem Block ---------- */
  function liste(id) {
    var l = meine(id), zurueck = function () { WW.block(id); }, kl = !!WW.klasse;
    function stand(q) { return q.st > 0 ? ['.gut', 'Freigegeben. ' + (q.st === 2 ? 'Deine Lehrkraft hat noch etwas verbessert. ' : '') + 'Sie kommt in der Klasse dran.'] : q.st < 0 ? ['.tipp', (WW.KF_GRUND[q.st] || WW.KF_GRUND[-2])[1]] : ['', kl ? 'Deine Lehrkraft liest sie zuerst.' : 'Nur auf deinem Gerät.']; }
    WW.zeig(h('div.schirm.rein', kopf(id, zurueck, 'Meine Fragen'), h('div.block.rollt', h('div.innen.eig', l.map(function (q) { var s = stand(q); return h('div.tafel.ezeile', h('div', h('b', q.f), h('p.estat' + s[0], s[1])), h('div.zeile', q.st > 0 ? null : h('button.kn.klein' + (q.st < 0 ? '' : '.hell'), { onclick: function () { bauen(id, q); } }, 'Ändern'), h('button.kn.klein.hell', { onclick: function () { weg(q); } }, 'Löschen'))); }),
      h('div.zeile', h('button.kn.hell', { onclick: function () { if (WW.stand().ef.length >= MAX) { WW.toast('Mehr als ' + MAX + ' Fragen gehen nicht. Lösch erst eine alte.'); return; } bauen(id); } }, WW.icon('stift', 22), 'Noch eine bauen'), h('button.kn.gruen', { onclick: function () { weitergeben(id); } }, 'Jemanden neben dir fragen', WW.icon('weiter', 22)))))));
    function weg(q) { var v = h('div.vorh.dunkel', h('div.tafel.ende', h('h2', 'Frage löschen?'), h('p.fett', q.f), h('div.zeile', h('button.kn.hell', { onclick: function () { v.remove(); } }, 'Behalten'), h('button.kn', { onclick: function () { v.remove(); var s = WW.stand(); s.ef = s.ef.filter(function (x) { return x !== q; }); WW.merke(); if (meine(id).length) liste(id); else WW.block(id); } }, 'Löschen')))); document.body.appendChild(v); }
  }
  function weitergeben(id) {
    var zu = function () { liste(id); };
    WW.quiz({ titel: 'Fragen von ' + (WW.stand().name || 'dir'), liste: WW.misch(meine(id)).map(function (q) { return WW.kfAufgabe('eigen_' + q.i, q.b, q.f, q.a, q.w); }), zu: zu, ende: function (e) { WW.klang.stern(); WW.zeig(h('div.schirm.rein', h('div.mittig.wartet', h('div.disp.gross2', e.geschafft + ' von ' + e.gesamt), h('p.fett', 'Gib das Gerät zurück und erzähl, was schwer war.'), h('button.kn.gross', { onclick: zu }, 'Fertig')))); } });
    WW.toast('Gib dein Gerät weiter.');
  }

  /* ---------- Bauen: links die Felder, rechts sieht man sofort, wie die Frage für andere aussieht ---------- */
  function bauen(id, alt) {
    var d = alt ? { f: alt.f, a: alt.a.slice(), w: alt.w } : { f: '', a: ['', '', ''], w: '' }, zu = function () { if (meine(id).length) liste(id); else WW.block(id); }, schau = h('div.tafel.eprobe'), tipps = h('ul.etipps'), kn = h('button.kn.gross', { onclick: sichern }, WW.icon('ok', 24), 'Speichern'), t = null, erste = null;
    function feld(name, hilfe, lang, wert, setze, kl, zeilen) {
      var z = h('em'), e = h(zeilen ? 'textarea' : 'input', { maxlength: lang, autocomplete: 'off', oninput: function () { setze(e.value.replace(/\s+/g, ' ')); rest(); clearTimeout(t); t = setTimeout(mal, 250); }, onkeydown: function (x) { if (x.key === 'Enter') { x.preventDefault(); e.blur(); } } }); if (!zeilen) e.type = 'text'; else e.rows = zeilen; e.value = wert; function rest() { var r = lang - e.value.length; z.textContent = r < 16 ? 'noch ' + r : ''; } rest(); if (!erste) erste = e;
      var b = h('label.qfeld' + (kl || ''), h('span', h('b', name), z), hilfe ? h('small', hilfe) : null, e); b._e = e; return b;
    }
    var fr = feld('Deine Frage', WW.stand().code ? 'Schreib einfach los. Rechtschreibung ist nicht wichtig: Deine Lehrkraft verbessert Fehler, bevor andere die Frage sehen.' : null, LANG.f, d.f, function (v) { d.f = v; }, '', 2);
    var anf = h('div.eanf', ANF.map(function (a) { return h('button.eanfk', { type: 'button', onclick: function () { var e = fr._e, r = e.value; ANF.forEach(function (x) { if (r.indexOf(x) === 0) r = r.slice(x.length); }); e.value = (a + ' ' + r.replace(/^\s+/, '')).slice(0, LANG.f); d.f = e.value; WW.klang.tipp(); mal(); e.focus(); } }, a + ' …'); }));
    WW.zeig(h('div.schirm.rein', kopf(id, zu, alt ? 'Frage ändern' : 'Eigene Frage'), h('div.block.rollt', h('div.innen.eig.ebau', h('div.tafel.eform', alt && alt.st < 0 ? h('p.estat.tipp', (WW.KF_GRUND[alt.st] || WW.KF_GRUND[-2])[1]) : null, fr, anf,
      feld('Richtige Antwort', null, LANG.a, d.a[0], function (v) { d.a[0] = v; }, '.gut'), feld('Zwei falsche Antworten', 'Was könnte jemand glauben, der es noch nicht weiß?', LANG.a, d.a[1], function (v) { d.a[1] = v; }, '.falsch'), feld('', null, LANG.a, d.a[2], function (v) { d.a[2] = v; }, '.falsch.f2'), feld('Warum ist das so?', null, LANG.w, d.w, function (v) { d.w = v; }, '', 2)),
      h('div.eneben', h('p.fett', 'So sehen es die anderen:'), schau, tipps, kn)))));
    function mal() {
      var a = WW.kfAufgabe('probe', id, d.f.trim() || 'Deine Frage?', d.a.map(function (x, i) { return x.trim() || (i ? 'falsche Antwort' : 'richtige Antwort'); }), d.w.trim() || 'Hier steht dein Warum.'); WW.aufgabe(schau, a, { eng: true, rng: WW.saat(11), fertig: function (q) { schau.appendChild(WW.warumBox(a, q, null)); } });
      var x = d.a.map(function (y) { return y.trim().toLowerCase(); }), voll = x.every(Boolean), ok = [d.f.trim().length > 11, voll && x[0] !== x[1] && x[0] !== x[2] && x[1] !== x[2], d.w.trim().length > 14 && d.w.trim().toLowerCase() !== x[0]], lang = voll && x[0].length > 18 && x[0].length > 1.6 * Math.max(x[1].length, x[2].length);
      WW.leer(tipps); ['Eine ganze Frage', 'Drei verschiedene Antworten', 'Ein Warum, das es erklärt'].forEach(function (y, i) { tipps.appendChild(h('li' + (ok[i] ? '.da' : ''), WW.icon(ok[i] ? 'ok' : 'weiter', 20), y)); }); if (lang) tipps.appendChild(h('li.tipp', WW.icon('hilfe', 20), 'Deine richtige Antwort ist viel länger als die anderen. Daran erkennt man sie.')); kn.disabled = !(ok[0] && ok[1] && ok[2]);
    }
    function sichern() {
      var s = WW.stand(), f = d.f.trim(); if (!/\?$/.test(f)) f = f.replace(/[\s.!,;:]+$/, '').slice(0, LANG.f - 1) + '?'; var w = d.w.trim(); if (!/[.!?]$/.test(w)) w += '.'; s.efn = (s.efn || 0) + 1; var q = { i: 'n' + s.efn, b: id, f: f.charAt(0).toUpperCase() + f.slice(1), a: d.a.map(function (x) { return x.trim(); }), w: w.charAt(0).toUpperCase() + w.slice(1), st: 0 }, k = alt ? s.ef.indexOf(alt) : -1;
      if (k >= 0) s.ef[k] = q; else s.ef.push(q); WW.merke(); WW.klang.stern(); WW.toast(WW.klasse ? 'Gespeichert. Deine Lehrkraft liest sie zuerst.' : 'Gespeichert. Jetzt kannst du jemanden damit fragen.'); liste(id);
    }
    mal(); if (!alt && WW.stand().ef.length >= MAX) { WW.toast('Mehr als ' + MAX + ' Fragen gehen nicht. Lösch erst eine alte.'); WW.block(id); }
  }

  // Die Lehrkraft hat entschieden: x = {Kennung: Zahl}. Für eine freigegebene Frage gibt es einen Setzling, höchstens sechsmal.
  WW.efStand = function (x) {
    var s = WW.stand(), gut = 0, tipp = null; s.ef.forEach(function (q) { var v = x[q.i]; if (q.st !== 0 || !v) return; q.st = v; if (v > 0) { gut++; if ((s.efl || 0) < 6) { s.efl = (s.efl || 0) + 1; s.gr = (s.gr || 0) + 1; } } else tipp = q; }); if (!gut && !tipp) return; WW.merke();
    if (gut) WW.toast(gut === 1 ? 'Deine Frage ist freigegeben. Dafür gibt es 1 Setzling.' : gut + ' deiner Fragen sind freigegeben. Dafür gibt es Setzlinge.'); else WW.toast('Zu deiner Frage gibt es einen Tipp. Er steht im Block „' + WW.BL[tipp.b].titel + '“.');
  };
})();
