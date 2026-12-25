// Statistik für die Lehrkraft: rechnet aus den Einträgen im Raum aus, was ein Kind kann, wo es hakt und wo es im Kurs steht.
// Gezählt wird immer nur die erste Antwort auf eine Frage. Was das Kind danach verbessert hat, steckt in den Punkten.
window.SR = window.SR || {};
(function () {
  'use strict';
  var esc = SR.esc, tx = SR.tx, KAP = SR.KAP, NR = {}, AUF = {}; KAP.forEach(function (K, i) { NR[K.id] = i + 1; }); (window.SAEURE_TASKS || []).forEach(function (t) { AUF[t.id] = t; });
  // Labor, das sich je Kapitel am besten zum gemeinsamen Ansehen eignet
  SR.VORN = { k1: 'indikator', k2: 'verduennen', k3: 'phantom', k4: 'saeuretest', k5: 'ionenglas', k6: 'gitter', k7: 'salzbau', k8: 'titration', k9: 'einspruch' };

  function liste(s, z) { return String(s || '').split(z).filter(Boolean); }
  function paar(x, z) { var i = x.lastIndexOf(z); return [x.slice(0, i), x.slice(i + 1)]; }
  function mittel(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : null; }
  function quote(r) { return r && r.n ? r.c / r.n : 0; }
  function pz(q) { return Math.round(q * 100) + '\u00a0%'; }   // geschütztes Leerzeichen: Zahl und Zeichen bleiben zusammen
  function zeit(m) { m = Math.round(m); return m < 60 ? m + '\u00a0min' : Math.floor(m / 60) + '\u00a0h' + (m % 60 ? '\u00a0' + m % 60 + '\u00a0min' : ''); }
  function mz(n, e, m) { return n + ' ' + (n === 1 ? e : m); }
  function stufe(q) { return q === null ? ['l', 'noch zu wenig Antworten'] : q >= 0.75 ? ['g', 'sitzt'] : q >= 0.5 ? ['m', 'wackelt noch'] : ['r', 'üben']; }
  function wann(ms) { if (!ms) return 'noch nie'; var a = new Date(ms), b = new Date(), t; a.setHours(0, 0, 0, 0); b.setHours(0, 0, 0, 0); t = Math.round((b - a) / 864e5); return t <= 0 ? 'heute' : t === 1 ? 'gestern' : t < 14 ? 'vor ' + t + ' Tagen' : 'am ' + new Date(ms).getDate() + '.' + (new Date(ms).getMonth() + 1) + '.'; }

  /* ----- Rechnen ----- */
  function werte(x) {
    var w = { x: x, id: x.id, name: x.name, kap: {}, fr: {}, spaet: {}, vf: {}, vm: { n: 0, ok: 0 }, en: 0, eok: 0, ueb: 0, n: 0, ok: 0, q: null, fertig: 0, sterne: 0, min: 0, tipps: 0 };
    KAP.forEach(function (K) { w.kap[K.id] = { v: -1, s: 0, p: 0, n: 0, ok: 0, q: null, min: 0, wn: 0, wok: 0, en: 0, eok: 0, se: -1 }; });
    liste(x.kap, ',').forEach(function (q) { var p = q.split(':'), k = w.kap[p[0]]; if (!k) return; k.v = +p[1] || 0; k.s = +p[2] || 0; k.p = +p[3] || 0; w.sterne += k.s; if (k.v >= 100) w.fertig++; });
    liste(x.erst, ',').forEach(function (q) { var p = paar(q, ':'), F = SR.FRAGEN[p[0]], ok = p[1] === '1' ? 1 : 0, art = SR.frageArt(p[0]); if (!F || !w.kap[F[0]]) return; if (art === 'v') { w.vf[p[0]] = ok; w.vm.n++; w.vm.ok += ok; return; } if (art) return; w.fr[p[0]] = ok; w.en++; w.eok += ok; w.kap[F[0]].en++; w.kap[F[0]].eok += ok; if (p[1] === '2') { w.spaet[p[0]] = 1; w.ueb++; } });
    liste(x.zt, '.').forEach(function (q) { var p = paar(q, '-'), m = +p[1] || 0; w.min += m; if (w.kap[p[0]]) w.kap[p[0]].min = m; }); liste(x.tp, '.').forEach(function (q) { w.tipps += +paar(q, '-')[1] || 0; });
    // Was ein Kind kann, zeigen die Fragen nach dem Lernen: am Kapitelende, beim Rückblick und in der Klassenrunde. wn gestellt, wok sofort richtig.
    // Die ersten Antworten im Spiel (en, eok) springen nur ein, solange es davon noch weniger als drei gibt. se = Selbsteinschätzung: 0 ja, 1 ungefähr, 2 noch nicht
    [x.wq, x.rq].forEach(function (s) { liste(s, ',').forEach(function (q) { var p = paar(q, ':'), t = AUF[p[0]], a = t && w.kap['k' + t.k]; if (!a) return; a.wn++; a.wok += p[1] === '1' ? 1 : 0; }); }); liste(x.se, '.').forEach(function (q) { var p = paar(q, '-'); if (w.kap[p[0]]) w.kap[p[0]].se = +p[1]; });
    // sq = Fragen aus früheren Kapiteln, die mindestens eine Nacht nach dem Lösen kamen
    w.sn = w.sok = 0; liste(x.sq, ',').forEach(function (q) { w.sn++; w.sok += paar(q, ':')[1] === '1' ? 1 : 0; });
    w.lz = {}; w.tw = {}; liste(x.lz, '.').forEach(function (q) { var p = q.split('-'); w.lz[p[0]] = { n: +p[1] || 0, m: +p[2] || 0, b: Math.min(100, +p[3] || 0) }; }); liste(x.tw, '.').forEach(function (q) { var p = paar(q, '-'); w.tw[p[0]] = +p[1] || 0; });
    // ht = Antworten, die schneller kamen, als man die Frage lesen kann. Ab gut einem Drittel ist es wohl Raten.
    w.ht = {}; w.hast = []; liste(x.ht, '.').forEach(function (q) { var p = q.split('-'); w.ht[p[0]] = { n: +p[1] || 0, x: +p[2] || 0 }; }); KAP.forEach(function (K) { var a = w.ht[K.id]; if (a && a.n >= 6 && a.x / a.n > 0.35) w.hast.push(K.id); });
    KAP.forEach(function (K) { var k = w.kap[K.id], v = k.wn < 3; k.n = k.wn + (v ? k.en : 0); k.ok = k.wok + (v ? k.eok : 0); k.vorl = v; if (k.n >= 3) k.q = k.ok / k.n; w.n += k.wn; w.ok += k.wok; }); if (w.n >= 4) w.q = w.ok / w.n; else if (w.en >= 4) { w.q = w.eok / w.en; w.vorl = true; }
    w.tage = x.d.map(function (t, i) { return { t: t, m: +x.dm[i] || 0 }; }); var kd = liste(x.kd, '.').map(function (q) { return paar(q, '-'); }); w.kalt = kd.length; w.kaltSofort = kd.filter(function (p) { return +p[1] >= 20; }).length; w.kd = {}; kd.forEach(function (p) { w.kd[p[0]] = 1; });
    w.up = x.h.length > 1 ? quote(x.h[x.h.length - 1]) - mittel(x.h.slice(-4, -1).map(quote)) : null; return w;
  }
  // l = alle Kinder, k = Durchschnitt des Kurses, nach = Kind zu einer Kennung
  SR.statistik = function (rows) {
    var l = rows.map(werte), k = { n: l.length, kap: {}, fr: {}, vf: {}, tk: {}, rd: {} }, nach = {}, pl = 0, s = null;
    l.forEach(function (w, i) { nach[w.id] = w; if (w.x.score !== s) { pl = i + 1; s = w.x.score; } w.platz = pl; });
    k.q = mittel(l.filter(function (w) { return w.q !== null; }).map(function (w) { return w.q; })); k.min = mittel(l.filter(function (w) { return w.min; }).map(function (w) { return w.min; }));
    KAP.forEach(function (K) { var a = l.map(function (w) { return w.kap[K.id].q; }).filter(function (q) { return q !== null; }); k.kap[K.id] = { q: mittel(a), n: a.length }; });
    l.forEach(function (w) { Object.keys(w.fr).forEach(function (id) { var f = k.fr[id] = k.fr[id] || { n: 0, ok: 0, wer: [], txt: {} }, t; f.n++; f.ok += w.fr[id]; if (!w.fr[id]) { f.wer.push(w); t = w.x.fa[id]; if (t) f.txt[t] = (f.txt[t] || 0) + 1; } }); Object.keys(w.vf).forEach(function (id) { var f = k.vf[id] = k.vf[id] || { n: 0, ok: 0, txt: {} }, t = w.x.fa[id]; f.n++; f.ok += w.vf[id]; if (!w.vf[id] && t) f.txt[t] = (f.txt[t] || 0) + 1; }); liste(w.x.rq, ',').forEach(function (q) { var p = paar(q, ':'), f = k.tk[p[0]] = k.tk[p[0]] || { n: 0, ok: 0 }; f.n++; f.ok += p[1] === '1' ? 1 : 0; }); w.x.h.forEach(function (r) { (k.rd[r.id] = k.rd[r.id] || []).push(quote(r)); }); });
    return { l: l, k: k, nach: nach };
  };

  /* ----- Wo ist das Kind gerade? an = spielt, lang = Minuten an derselben Stelle, fest = kommt nicht weiter, still = tut nichts ----- */
  SR.gerade = function (x, seit) {   // seit = Millisekunden seit dem letzten Lebenszeichen
    var o = { an: seit < 75000 && !!x.o, text: '', lang: 0, fest: false, still: false }, p = x.o.split('-'), K = SR.kap(p[0]), s; if (!o.an) return o; o.lang = Math.floor((x.os + seit / 1000) / 60);
    if (!K) { o.text = p[0] === 'duell' ? 'Duell' : 'Kalte Fälle'; return o; } s = K.s[+p[1]]; o.text = 'Kapitel ' + NR[K.id] + ', ' + (!s ? 'liest nach' : s.stopp ? 'wartet am Stopp' : s.labor ? 'Labor „' + SR.k(s.n) + '“' : s.wahl ? 'Frage „' + SR.klar(SR.k(s.frage)) + '“' : s.zurueck ? 'Frage aus einem früheren Kapitel' : s.pruef ? 'Kontrollfrage' : s.merk ? 'eigener Satz und Merksatz' : s.meinung ? 'begründet die eigene Meinung' : s.etikett ? 'liest ein Etikett' : s.weg ? 'widerlegt Hellwig' : 'liest den Fall');
    if (s && !s.stopp && !s.merk && !s.meinung && s.labor !== 'bericht' && s.labor !== 'nachricht') { o.still = x.u + seit / 1000 > 150; o.fest = !o.still && x.os > (s.labor ? 360 : 180); } return o;
  };

  /* ----- Bausteine der Anzeige ----- */
  // Zeile mit Balken. kurs = Durchschnitt als Strich
  function zeile(name, q, kurs, zahl, unten, art) { return '<li class="mz ' + art + '"><span class="mn">' + name + '</span><span class="mb">' + (q === null ? '' : '<i style="width:' + Math.max(1.5, q * 100) + '%"></i>') + (kurs === null || kurs === undefined ? '' : '<u style="left:' + kurs * 100 + '%"></u>') + '</span><b class="mw">' + zahl + '</b><span class="mu">' + unten + '</span></li>'; }
  SR.themen = function (kap, kurs, unten) {   // kap = { k1: { q, v, n, ok, ... } }
    return '<ul class="mzl">' + KAP.map(function (K, i) { var k = kap[K.id], st = stufe(k.q); return zeile((i + 1) + '. ' + esc(K.th), k.q, kurs && kurs[K.id].n >= 3 ? kurs[K.id].q : null, k.q === null ? '' : pz(k.q), unten(k, st, K), k.q === null ? 'l' : st[0]); }).join('') + '</ul>';
  };
  function kachel(t, w, u) { return '<div class="kz"><span>' + t + '</span><b>' + w + '</b><small>' + (u || '&nbsp;') + '</small></div>'; }
  // Die letzten vier Wochen. m = { Tag: Zahl }, g = Grenzen für die drei Farbstufen
  function kalender(m, g) {
    var h = new Date(), a, i, j, z = '', d, t, x, c; h.setHours(12, 0, 0, 0); a = new Date(h); a.setDate(a.getDate() - (a.getDay() + 6) % 7 - 21);
    for (i = 0; i < 4; i++) { z += '<tr><th>' + new Date(a.getFullYear(), a.getMonth(), a.getDate() + i * 7).toLocaleDateString('de-DE', { day: 'numeric', month: 'numeric' }) + '</th>'; for (j = 0; j < 7; j++) { d = new Date(a); d.setDate(a.getDate() + i * 7 + j); t = SR.tag(+d); x = m[t]; c = x === undefined ? (d > h ? 'z0' : '') : x < g[0] ? 'a1' : x < g[1] ? 'a2' : 'a3'; z += '<td class="' + c + '">' + (x === undefined ? '' : x || '•') + '</td>'; } z += '</tr>'; }
    return '<table class="kal"><thead><tr><th></th>' + ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map(function (q) { return '<th>' + q + '</th>'; }).join('') + '</tr></thead><tbody>' + z + '</tbody></table>';
  }
  function spieltage(w) { var m = {}, ab = SR.tag(Date.now() - 27 * 864e5), n = 0; w.tage.forEach(function (q) { m[q.t] = q.m; if (q.t >= ab) n++; }); return kalender(m, [6, 16]) + '<p class="leise">' + (n ? 'Minuten je Tag. ' + mz(n, 'Spieltag', 'Spieltage') + ' in den letzten vier Wochen.' : 'In den letzten vier Wochen nicht gespielt.') + '</p>'; }
  SR.S_ = { stufe: stufe, pz: pz, zeit: zeit, wann: wann, NR: NR, mittel: mittel, kachel: kachel, zeile: zeile, kalender: kalender };
  function thema(id) { return SR.kap(id).th; }
  function rang(w, auf) { return KAP.filter(function (K) { return w.kap[K.id].n >= 4; }).map(function (K) { return { id: K.id, q: w.kap[K.id].q }; }).sort(function (a, b) { return auf ? a.q - b.q : b.q - a.q; }); }
  function laborName(k) { var s = SR.kap(k).s.filter(function (q) { return q.labor === SR.VORN[k]; })[0]; return s ? SR.k(s.n) : ''; }

  function satz(w, S) {
    var k = S.k, b = rang(w)[0], s = rang(w, true)[0], t; if (!w.fertig && w.n < 4) return '<b>' + esc(w.name) + '</b> hat gerade erst angefangen.';
    t = '<b>' + esc(w.name) + '</b> hat ' + (w.fertig === KAP.length ? 'alle neun Kapitel' : w.fertig + ' von ' + KAP.length + ' Kapiteln') + ' gelöst.'; if (w.q !== null) t += ' ' + 'Von den Fragen am Kapitelende und in der Klassenrunde waren ' + pz(w.q) + ' sofort richtig' + (k.n >= 4 && k.q !== null ? ', im Kurs sind es ' + pz(k.q) : '') + '.';
    if (b && s && b.id !== s.id && b.q - s.q > 0.12) t += ' Am sichersten sitzt „' + esc(thema(b.id)) + '“, am meisten hakt es bei „' + esc(thema(s.id)) + '“.';
    if (w.up !== null && w.up >= 0.1) t += ' In der Klassenrunde ging es zuletzt nach oben.'; if (w.up !== null && w.up <= -0.15) t += ' Die letzte Klassenrunde lief schlechter als die davor.'; return (t + ' Zuletzt gespielt: ' + wann(w.x.t) + '.').replace(/\.\.$/, '.');
  }
  // Was könnte dem Kind jetzt helfen? Höchstens drei Vorschläge
  function tun(w) {
    var l = [], s = rang(w, true)[0], frei = (SR.KALT || []).filter(function (f) { return w.kap[f.k] && w.kap[f.k].v >= 100 && !w.kd[f.id]; }), nah, an = KAP.filter(function (K) { var v = w.kap[K.id].v; return v > 0 && v < 100; })[0], lv = w.x.lv;
    if (w.hast.length) l.push({ t: 'Tippt in ' + (w.hast.length === 1 ? '**Kapitel ' + NR[w.hast[0]] + '**' : '**' + w.hast.length + ' Kapiteln**') + ' oft schneller, als man die Fragen lesen kann. Oft steckt dahinter, dass das Lesen schwerfällt. Setz dich kurz dazu und schaltet zusammen „Vorlesen“ ein.' });
    if (s && s.q < 0.65) l.push({ t: '**' + thema(s.id) + '** noch einmal üben: Kapitel ' + NR[s.id] + ' öffnen und beim Labor „' + laborName(s.id) + '“ auf „Noch einmal“ tippen.', k: s.id });
    if (lv >= 2 && w.q !== null && w.q < 0.5 && w.n >= 8) l.push({ t: 'Auf **Schritt für Schritt** umstellen. Das geht in der Fallakte oben rechts und kostet keine Punkte.' });
    if (lv === 1 && w.q !== null && w.q >= 0.8 && w.fertig > 1) l.push({ t: 'Kommt gut allein zurecht. Kann auf **Normal** umstellen.' }); if (lv === 2 && w.q !== null && w.q >= 0.85 && w.fertig > 2 && !w.hast.length) l.push({ t: 'Bereit für **Profi**: ohne Merkhilfe, mit eigener Begründung vor jeder Auswahl.' });
    var irrt = KAP.filter(function (K) { var a = w.kap[K.id]; return a.se === 0 && a.wn && a.wok < a.wn / 2; })[0], kann = KAP.filter(function (K) { var a = w.kap[K.id]; return a.se === 2 && a.wn && a.wok === a.wn; })[0];
    if (irrt) l.push({ t: 'Hält **' + thema(irrt.id) + '** für verstanden, lag bei der Kontrollfrage aber daneben. Lass es dir kurz erklären.' }); else if (kann) l.push({ t: 'Traut sich bei **' + thema(kann.id) + '** wenig zu, hat die Kontrollfrage aber richtig. Sag es dem Kind.' });
    if (w.sn > 3 && w.q !== null && w.q >= 0.7 && w.sok / w.sn < 0.5) l.push({ t: 'Konnte es direkt danach, **Tage später nicht mehr**. Ein kurzer Rückblick zu Beginn der Stunde hilft.' });
    if (an) l.push({ t: '**Kapitel ' + NR[an.id] + '** zu Ende spielen, es ist zu ' + w.kap[an.id].v + ' % fertig.' });
    if (frei.length) { var pas = frei.filter(function (f) { return s && f.k === s.id; }); nah = (pas.length ? pas : frei).slice(0, 2); l.push({ t: (pas.length ? nah.length > 1 ? 'Passende **Kalte Fälle** dazu: ' : 'Passender **Kalter Fall** dazu: ' : nah.length > 1 ? 'Noch offene **Kalte Fälle**: ' : 'Noch offener **Kalter Fall**: ') + nah.map(function (f) { return '„' + f.n + '“'; }).join(' und ') + '.' }); }
    if (!l.length) l.push({ t: w.fertig === KAP.length ? 'Alles gelöst. Guter Partner für Kinder, die noch Hilfe brauchen.' : 'Weiterspielen, sobald das nächste Kapitel frei ist.' }); return l.slice(0, 3);
  }
  // Vorschläge für eine Nachricht an das Kind
  SR.textideen = function (w, S) {
    var g = S ? stark(w, S)[0] : null, l = g ? ['„' + SR.klar(SR.FRAGEN[g.id][1]).slice(0, 80) + '“ hattest du sofort richtig. Das ist keine leichte Frage. Erklärst du sie beim nächsten Mal jemandem?'] : [], b = rang(w)[0], s = rang(w, true)[0], an = KAP.filter(function (K) { var v = w.kap[K.id].v; return v > 0 && v < 100; })[0]; if (b && b.q >= 0.75) l.push('Stark! Das Thema ' + thema(b.id) + ' sitzt bei dir.'); if (w.up !== null && w.up >= 0.1) l.push('Du hast dich in der Klassenrunde verbessert. Weiter so!');
    if (s && s.q < 0.65) l.push('Spiel in Kapitel ' + NR[s.id] + ' das Labor „' + laborName(s.id) + '“ noch einmal. Danach fällt dir der Rest leichter.'); if (an) l.push('Kapitel ' + NR[an.id] + ' wartet noch auf dich. Du hast schon ' + w.kap[an.id].v + ' % geschafft.'); return l.slice(0, 4);
  };
  function schwer(w, S) { return Object.keys(w.fr).filter(function (id) { return !w.fr[id] && !w.spaet[id]; }).map(function (id) { var f = S.k.fr[id]; return { id: id, q: f.ok / f.n, n: f.n }; }).sort(function (a, b) { return b.q - a.q || b.n - a.n; }); }
  function stark(w, S) { return Object.keys(w.fr).filter(function (id) { return w.fr[id]; }).map(function (id) { var f = S.k.fr[id]; return { id: id, q: f.ok / f.n, n: f.n }; }).filter(function (e) { return e.n >= 4 && e.q <= 0.6; }).sort(function (a, b) { return a.q - b.q; }); }
  function eintrag(w, S, e) { var F = SR.FRAGEN[e.id], a = w.x.fa[e.id]; return '<li><b>' + tx(F[1]) + '</b>' + (a ? '<span>Antwort: ' + tx('„' + String(a).slice(0, 90) + '“') + '</span>' : '') + '<small>Kapitel ' + F[0].slice(1) + (F[2] === 'Frage im Chat' ? '' : ' · ' + tx(F[2])) + (S.k.n >= 4 && e.n >= 4 ? ' · im Kurs ' + pz(e.q) + ' richtig' : '') + '</small></li>'; }

  // Die ganze Seite eines Kindes. o: { alle: alle Schwierigkeiten zeigen, druck: für Papier }
  SR.kindSeite = function (w, S, o) {
    var k = S.k, h = '', sw = schwer(w, S), st = stark(w, S).slice(0, o.druck ? 3 : 4), zahl = o.alle ? 99 : o.druck ? 5 : 6, vgl = k.n >= 4, rd = w.x.h.slice(-6).reverse();
    h += '<p class="kd-satz">' + satz(w, S) + '</p>';
    h += '<div class="kzl">' + kachel('Punkte', w.x.score, 'Platz ' + w.platz + ' von ' + k.n + (w.x.bonus ? ', davon ' + w.x.bonus + ' Bonus' : '')) + kachel('Kapitel gelöst', w.fertig + ' von ' + KAP.length, w.sterne + ' von ' + KAP.length * 3 + ' Sternen') + kachel('Kann es', w.q === null ? '…' : pz(w.q), w.q === null ? 'noch zu wenig Antworten' : (w.vorl ? 'vorläufig, aus dem Spiel' : w.ok + ' von ' + w.n + ' Kontrollfragen') + (vgl && k.q !== null ? ', Kurs ' + pz(k.q) : '')) + kachel('Tage später', w.sn > 2 ? pz(w.sok / w.sn) : '…', w.sn > 2 ? w.sok + ' von ' + w.sn + ' alten Fragen saßen noch' : 'noch zu wenig alte Fragen') + kachel('Im Spiel auf Anhieb', w.en ? pz(w.eok / w.en) : '…', w.ueb ? w.ueb + ' weitere beim Üben geschafft' : 'erste Antworten in den Laboren') + kachel('Spielzeit', w.min ? zeit(w.min) : '…', w.tage.length ? 'an ' + w.tage.length + (w.tage.length === 1 ? ' Tag' : ' Tagen') + (vgl && k.min ? ', Kurs ' + zeit(k.min) : '') : '') + kachel('Hilfe', ['…', 'Schritt für Schritt', 'Normal', 'Profi'][w.x.lv] || '…', w.tipps ? mz(w.tipps, 'Tipp', 'Tipps') + ' genutzt' : 'keine Tipps genutzt') + kachel('Kalte Fälle', w.kalt + ' von ' + (SR.KALT || []).length, w.kalt ? w.kaltSofort + ' sofort gelöst' : '') + '</div>';
    h += '<div class="kd-tun"><h3>Als Nächstes</h3><ul>' + tun(w).map(function (t) { return '<li>' + tx(t.t) + (t.k && !o.druck ? ' <button type="button" class="weg" data-zeig="' + SR.VORN[t.k] + '">Labor zusammen ansehen</button>' : '') + '</li>'; }).join('') + '</ul></div>';
    h += '<div class="kd-zwei"><div class="kd-sp"><section><h3>Nach Themen</h3><p class="leise">Fragen am Kapitelende und in der Klassenrunde.' + (vgl ? ' <span class="strich"></span> Strich: Durchschnitt im Kurs' : '') + '</p>' + SR.themen(w.kap, vgl ? k.kap : null, function (a, s) { return a.v < 0 ? 'noch nicht begonnen' : (a.q === null ? '' : s[1] + (a.vorl ? ' · vorläufig' : ' · ' + a.ok + ' von ' + a.n) + ' · ') + (a.v >= 100 ? a.s + (a.s === 1 ? ' Stern' : ' Sterne') : 'zu ' + a.v + ' % gespielt') + (a.min ? ' · ' + zeit(a.min) : '') + (w.hast.some(function (i) { return w.kap[i] === a; }) ? ' · sehr schnell getippt' : ''); }) + '</section>';
    h += '<section class="spaet"><h3>Klassenrunden</h3>' + (rd.length ? '<ul class="mzl">' + rd.map(function (r) { var q = quote(r), m = mittel(k.rd[r.id] || []); return zeile(new Date(+r.id).toLocaleDateString('de-DE', { day: 'numeric', month: 'long' }), q, vgl ? m : null, r.c + ' von ' + r.n, '', stufe(q)[0]); }).join('') + '</ul>' : '<p class="leise">Noch keine mitgemacht.</p>') + '</section><section class="spaet"><h3>Spieltage</h3>' + spieltage(w) + '</section></div>';
    h += '<div class="kd-sp"><section><h3>Hier hakt es</h3>' + (sw.length ? '<p class="leise">Im Spiel zuerst falsch und beim Üben noch nicht geschafft. Oben steht, was die anderen meist konnten.</p><ul class="frl">' + sw.slice(0, zahl).map(function (e) { return eintrag(w, S, e); }).join('') + '</ul>' + (sw.length > zahl && !o.druck ? '<button type="button" class="weg" data-alle="1">Alle ' + sw.length + ' zeigen</button>' : sw.length > zahl ? '<p class="leise">Und ' + (sw.length - zahl) + ' weitere.</p>' : '') : '<p class="leise">' + (w.n ? 'Bisher war jede erste Antwort richtig.' : 'Noch keine Antworten.') + '</p>') + (st.length ? '<h3 style="margin-top:20px">Konnte, was vielen schwerfiel</h3><ul class="frl gut">' + st.map(function (e) { return eintrag(w, S, e); }).join('') + '</ul>' : '') + '</section></div></div>'; return h;
  };
})();
