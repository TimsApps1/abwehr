// Statistik für die ganze Klasse: Stand, Themen, Klassenrunden, Spieltage, Gruppen. Dazu: Was wird wie viel gespielt?
window.SR = window.SR || {};
(function () {
  'use strict';
  var esc = SR.esc, KAP = SR.KAP, H = SR.S_;
  function n1(x) { return (Math.round(x * 10) / 10).toString().replace('.', ','); }
  function thema(id) { return SR.kap(id).th; }

  // Die Klasse auf einen Blick. o.druck = Fassung für Papier
  SR.klasse = function (S, o) {
    var k = S.k, l = S.l, h = '', n = l.length, ab = SR.tag(Date.now() - 6 * 864e5), da = l.filter(function (w) { return w.tage.some(function (t) { return t.t >= ab; }); }).length; if (!n) return '<p class="leise">Noch niemand angemeldet.</p>';
    var fert = H.mittel(l.map(function (w) { return w.fertig; })), alle = l.filter(function (w) { return w.fertig === KAP.length; }).length, qs = l.filter(function (w) { return w.q !== null; }).map(function (w) { return w.q; }), sum = l.reduce(function (s, w) { return s + w.min; }, 0), th = KAP.filter(function (K) { return k.kap[K.id].n >= Math.max(3, n / 2); }).map(function (K) { return { id: K.id, q: k.kap[K.id].q }; }).sort(function (a, b) { return b.q - a.q; }), rd = Object.keys(k.rd).sort(function (a, b) { return b - a; }), r0 = rd.length ? H.mittel(k.rd[rd[0]]) : null, r1 = rd.length > 1 ? H.mittel(k.rd[rd[1]]) : null;
    h += '<p class="kd-satz">' + (n === 1 ? 'Ein Kind spielt mit.' : n + ' Kinder spielen mit.') + ' Im Schnitt sind ' + n1(fert) + ' von ' + KAP.length + ' Kapiteln gelöst' + (k.q === null ? '.' : ', und ' + H.pz(k.q) + ' der Fragen am Kapitelende und in der Klassenrunde waren sofort richtig.') + (th.length > 1 ? ' Am sichersten sitzt „' + esc(thema(th[0].id)) + '“, am meisten hakt es bei „' + esc(thema(th[th.length - 1].id)) + '“.' : '') + ' In den letzten sieben Tagen ' + (da === 1 ? 'hat ein Kind' : 'haben ' + (da || 'keine') + ' Kinder') + ' gespielt.</p>' + (function () { var a = l.filter(function (w) { return w.hast.length; }); return a.length ? '<p class="kd-satz hast">' + (a.length === 1 ? 'Ein Kind tippt' : a.length + ' Kinder tippen') + ' oft schneller, als man die Fragen lesen kann: ' + a.map(function (w) { return o && o.druck ? esc(w.name) : '<button type="button" class="weg" data-kind="' + esc(w.id) + '">' + esc(w.name) + '</button>'; }).join(o && o.druck ? ', ' : ' ') + '</p>' : ''; })();
    h += '<div class="kzl">' + H.kachel('Kinder', n, da + ' in den letzten 7 Tagen da') + H.kachel('Kapitel im Schnitt', n1(fert) + ' von ' + KAP.length, alle ? (alle === 1 ? 'ein Kind hat alle' : alle + ' Kinder haben alle') : 'noch niemand hat alle') + H.kachel('Kann es', k.q === null ? '…' : H.pz(k.q), qs.length ? 'von ' + H.pz(Math.min.apply(0, qs)) + ' bis ' + H.pz(Math.max.apply(0, qs)) : '') + (function () { var a = l.reduce(function (s, w) { return s + w.sn; }, 0), b = l.reduce(function (s, w) { return s + w.sok; }, 0); return H.kachel('Tage später', a > 5 ? H.pz(b / a) : '…', a > 5 ? 'saßen alte Fragen noch' : 'noch zu wenig alte Fragen'); })() + H.kachel('Spielzeit je Kind', k.min ? H.zeit(k.min) : '…', sum ? 'zusammen ' + H.zeit(sum) : '') + H.kachel('Letzte Klassenrunde', r0 === null ? '…' : H.pz(r0), r1 === null ? '' : 'davor ' + H.pz(r1)) + '</div>';
    h += '<div class="kd-zwei"><div class="kd-sp"><section><h3>Wie weit ist die Klasse?</h3><p class="leise"><span class="fleck g"></span> gelöst <span class="fleck m"></span> angefangen <span class="fleck"></span> noch nicht begonnen</p><ul class="mzl">' + KAP.map(function (K, i) {
      var f = 0, d = 0, m = []; l.forEach(function (w) { var x = w.kap[K.id]; if (x.v >= 100) f++; else if (x.v > 0) d++; if (x.min) m.push(x.min); });
      return '<li class="mz"><span class="mn">' + (i + 1) + '. ' + esc(K.n) + '</span><span class="mb seg">' + (f ? '<i class="g" style="width:' + f / n * 100 + '%"></i>' : '') + (d ? '<i class="m" style="width:' + d / n * 100 + '%"></i>' : '') + '</span><b class="mw">' + f + ' von ' + n + '</b><span class="mu">' + (d ? (d === 1 ? 'ein Kind ist dabei' : d + ' sind dabei') + (m.length ? ' · ' : '') : '') + (m.length ? 'im Schnitt ' + H.zeit(H.mittel(m)) : f + d ? '' : 'noch niemand') + '</span></li>'; }).join('') + '</ul></section>';
    h += '<section class="spaet"><h3>Wann gespielt wird</h3>' + tage(l) + '</section>';
    var vor = Object.keys(k.vf).map(function (id) { var x = k.vf[id], t = Object.keys(x.txt).sort(function (a, b) { return x.txt[b] - x.txt[a]; })[0]; return { id: id, n: x.n, f: x.n - x.ok, t: t }; }).filter(function (x) { return x.n >= 4 && x.f / x.n >= 0.3; }).sort(function (a, b) { return b.f / b.n - a.f / a.n; }).slice(0, 5), tk = Object.keys(k.tk).map(function (id) { return { t: (window.SAEURE_TASKS || []).filter(function (x) { return x.id === id; })[0], q: k.tk[id].ok / k.tk[id].n, n: k.tk[id].n }; }).filter(function (x) { return x.t && x.n >= 4 && x.q < 0.6; }).sort(function (a, b) { return a.q - b.q; }).slice(0, 3);
    if (vor.length) h += '<section class="spaet"><h3>Was die Klasse vorher dachte</h3><p class="leise">Vermutungen vor dem Versuch. Kein Fehler, aber gut zu wissen für den Einstieg.</p><ul class="frl">' + vor.map(function (x) { var F = SR.FRAGEN[x.id]; return '<li><b>' + SR.tx(F[1]) + '</b><span>' + x.f + ' von ' + x.n + ' lagen anders' + (x.t ? ': ' + SR.tx('„' + x.t + '“') : '') + '</span></li>'; }).join('') + '</ul></section>';
    if (tk.length) h += '<section class="spaet"><h3>Schwer in der Klassenrunde</h3><ul class="frl">' + tk.map(function (x) { return '<li><b>' + SR.tx(x.t.text) + '</b><span>' + H.pz(x.q) + ' richtig, Kapitel ' + x.t.k + '</span></li>'; }).join('') + '</ul></section>';
    h += '</div>';
    h += '<div class="kd-sp"><section><h3>Nach Themen</h3><p class="leise">Durchschnitt aller Kinder: Fragen am Kapitelende und in der Klassenrunde.</p>' + SR.themen(k.kap, null, function (a, s) { return a.n ? s[1] + ' · ' + a.n + (a.n === 1 ? ' Kind' : ' Kinder') : 'noch keine Antworten'; }) + '</section>';
    h += '<section class="spaet"><h3>Klassenrunden</h3>' + (rd.length ? '<ul class="mzl">' + rd.slice(0, 6).map(function (id) { var a = k.rd[id], q = H.mittel(a); return H.zeile(new Date(+id).toLocaleDateString('de-DE', { day: 'numeric', month: 'long' }), q, null, H.pz(q), a.length + (a.length === 1 ? ' Kind' : ' Kinder'), H.stufe(q)[0]); }).join('') + '</ul>' : '<p class="leise">Noch keine gespielt.</p>') + '</section></div></div>'; return h;
  };
  function tage(l) { var m = {}, n = 0; l.forEach(function (w) { w.tage.forEach(function (t) { m[t.t] = (m[t.t] || 0) + 1; }); }); n = Math.max(1, l.length); return H.kalender(m, [n * 0.25, n * 0.6]) + '<p class="leise">Zahl der Kinder, die an dem Tag gespielt haben.</p>'; }

  /* ----- Drei Gruppen zu einem Thema ----- */
  var GR = [['★ Basis', 'Unter 50 %. In Ruhe, „Schritt für Schritt“, und am besten zusammen mit dir üben.', 'r'], ['★★ Mittel', '50 bis 74 %. Die Regelaufgabe passt.', 'm'], ['★★★ Erweiterung', 'Ab 75 %. Transferaufgabe, oder sie erklären es den anderen.', 'g']];
  SR.gruppen = function (S, id, druck) {
    var g = [[], [], [], []]; S.l.slice().sort(function (a, b) { return a.name.localeCompare(b.name, 'de'); }).forEach(function (w) { var q = w.kap[id].q; g[q === null ? 3 : q < 0.5 ? 0 : q < 0.75 ? 1 : 2].push(w); });
    function namen(a) { return a.map(function (w) { return druck ? esc(w.name) : '<button type="button" class="weg" data-kind="' + esc(w.id) + '">' + esc(w.name) + '</button>'; }).join(druck ? ', ' : ''); }
    return '<div class="grp">' + GR.map(function (x, i) { return '<div class="' + x[2] + '"><h3>' + x[0] + '</h3><p class="leise">' + x[1] + '</p><div class="nam">' + (namen(g[i]) || '<span class="leise">niemand</span>') + '</div></div>'; }).join('') + '</div>' + (g[3].length ? '<p class="leise">Noch zu wenig Antworten: ' + g[3].map(function (w) { return esc(w.name); }).join(', ') + '</p>' : '');
  };
  // Thema, bei dem es im Kurs am meisten hakt
  SR.schwach = function (S) { var a = KAP.filter(function (K) { return S.k.kap[K.id].n >= 3; }).sort(function (x, y) { return S.k.kap[x.id].q - S.k.kap[y.id].q; })[0]; return a ? a.id : 'k1'; };

  /* ----- Teile der App: Was wird wie viel gespielt? ----- */
  // Alle Labore des Kurses in der Reihenfolge des Falls
  SR.labore = function (kurs) { var l = []; KAP.forEach(function (K, i) { K.s.forEach(function (s) { if (s.labor && (!s.nur || !kurs || s.nur === kurs)) l.push({ id: s.labor, k: K.id, i: i + 1, n: SR.k(s.n) }); }); }); return l; };
  // Wie oft ein Labor gespielt wurde und wie gut es klappt: wer = Kinder, je = Male je Kind, b = bestes Ergebnis im Schnitt
  SR.laborWert = function (S, id) { var l = S.l.map(function (w) { return w.lz[id]; }).filter(Boolean), n = 0; l.forEach(function (z) { n += z.n; }); return { wer: l.length, n: n, je: l.length ? n / l.length : 0, b: H.mittel(l.filter(function (z) { return z.b; }).map(function (z) { return z.b; })) }; };
  // Die letzten sieben Tage: Zeilen nach Spielzeit. art: neu = im Fall unterwegs, kap = gelöstes Kapitel noch einmal, labor = Labor noch einmal, teil = Duell oder Kalte Fälle
  SR.teile = function (S, kurs) {
    var m = {}, lab = {}, ges = 0, l; SR.labore(kurs).forEach(function (x) { lab[x.id] = x; }); S.l.forEach(function (w) { Object.keys(w.tw).forEach(function (t) { var e = m[t] = m[t] || { id: t, min: 0, wer: 0 }; e.min += w.tw[t]; e.wer++; ges += w.tw[t]; }); });
    l = Object.keys(m).map(function (t) {
      var e = m[t], K = SR.kap(t.replace(/w$/, '')), w, st; e.teil = ges ? e.min / ges : 0;
      if (t === 'duell' || t === 'kalt') { e.art = 'teil'; e.n = t === 'duell' ? 'Duell: Punktlandung' : 'Kalte Fälle'; e.u = t === 'kalt' ? 'im Schnitt ' + n1(H.mittel(S.l.map(function (x) { return x.kalt; }))) + ' von ' + (SR.KALT || []).length + ' gelöst' : ''; return e; }
      if (lab[t]) { w = SR.laborWert(S, t); e.art = 'labor'; e.n = '„' + lab[t].n + '“ noch einmal'; e.b = w.b; e.je = w.je; e.u = 'Labor aus Kapitel ' + lab[t].i + (w.b === null ? '' : ' · bestes Ergebnis im Schnitt ' + Math.round(w.b) + '\u00a0%') + ' · ' + n1(w.je) + '\u00a0× je Kind'; return e; }
      if (!K) return null; if (/w$/.test(t)) { st = H.mittel(S.l.filter(function (x) { return x.kap[K.id].v >= 100; }).map(function (x) { return x.kap[K.id].s; })); e.art = 'kap'; e.k = K.id; e.b = st === null ? null : st / 3 * 100; e.n = 'Kapitel ' + H.NR[K.id] + ' noch einmal'; e.u = 'schon gelöst' + (st === null ? '' : ', im Schnitt ' + n1(st) + ' von 3 Sternen'); return e; }
      e.art = 'neu'; e.k = K.id; e.n = 'Kapitel ' + H.NR[K.id] + ' im Fall'; e.u = esc(K.th); return e;
    }).filter(Boolean).sort(function (a, b) { return b.min - a.min; }); return { l: l, ges: ges };
  };
  // Was die Klasse längst kann und trotzdem viel spielt. zu(e) sagt, ob es schon gesperrt ist
  SR.ausgereizt = function (T, S, zu) { return T.l.filter(function (e) { return e.art !== 'neu' && e.teil >= 0.15 && e.wer >= Math.max(2, S.l.length * 0.2) && (e.id === 'duell' || (e.id === 'kalt' ? false : e.b !== null && e.b >= 85)) && !zu(e); }).slice(0, 2); };
  // Offene Kapitel, die kaum jemand angefangen hat, obwohl das Kapitel davor viele gelöst haben
  SR.liegt = function (S, offen) { return KAP.filter(function (K, i) { var n = S.l.length, an = S.l.filter(function (w) { return w.kap[K.id].v > 0; }).length, vor = i ? S.l.filter(function (w) { return w.kap[KAP[i - 1].id].v >= 100; }).length : n; return n >= 4 && offen(K.id) && vor >= n * 0.5 && an < vor * 0.5; }); };
})();
