/* Wildwuchs · Mit der Klasse spielen (Kinder-Seite): beitreten, Wettwachsen, Turnier, Fragerunde */
(function () {
  'use strict';
  var WW = window.WW, h = WW.h, $ = WW.$, N = WW.Netz, K = null, R = null, uhr = 0, letzt = '', gesendet = 0, sendT = null, U = WW.wuchs;

  /* ---------- Beitreten ---------- */
  WW.beitreten = function (code) {
    var s = WW.stand(), c = h('input', { type: 'tel', inputmode: 'numeric', maxlength: 5, placeholder: '5 Ziffern', value: code || s.code || '', 'aria-label': 'Spielcode', autocomplete: 'off' }), n = h('input', { type: 'text', maxlength: 16, placeholder: 'Spielname', value: s.name || '', 'aria-label': 'Spielname', autocomplete: 'off', autocapitalize: 'words', spellcheck: 'false' }), f = h('p.fett.rekord'), b = h('button.kn.gross', { onclick: los }, 'Mitmachen');
    function los() { var cc = c.value.replace(/\D/g, ''), nn = n.value.replace(/\s+/g, ' ').trim().slice(0, 16); f.textContent = ''; if (!N.okCode(cc)) { f.textContent = 'Der Spielcode hat 5 Ziffern.'; return; } if (nn.length < 2) { f.textContent = 'Gib dir einen Spielnamen.'; return; } b.disabled = true; b.textContent = 'Verbinde …';
      N.join().then(function (u) { return N.meta(cc).then(function (m) { if (!m) throw Object.assign(new Error(), { code: 'WEG' }); s.code = cc; s.name = nn; WW.merke(); dabei(u, m); }); }).catch(function (e) { b.disabled = false; b.textContent = 'Mitmachen'; f.textContent = e.code === 'WEG' ? 'Diesen Spielcode gibt es nicht. Schau noch einmal nach vorn.' : e.code === 'OFFLINE' ? 'Keine Verbindung. Ist das WLAN an?' : 'Das hat nicht geklappt. Versuch es gleich noch einmal.'; }); }
    WW.zeig(h('div.schirm.rein', h('div.oben', h('button.kn.hell.rund', { 'aria-label': 'Zurück', onclick: WW.start }, WW.icon('zurueck')), h('h1.kt', 'Mit der Klasse'), h('div.mitte'), WW.tonKnopf()), h('div.block.rollt', h('div.innen', !N.an ? h('div.tafel.wahl', h('h2', 'Spielcode'), h('p', 'In dieser Vorschau gibt es noch keinen Klassenraum. Spielcodes gehen, sobald das Spiel unter seiner eigenen Adresse liegt.')) : h('div.tafel.wahl', h('label', 'Spielcode von vorn', c), h('label', 'Spielname', h('div.zeile', n, h('button.kn.hell.rund.fest', { 'aria-label': 'Namen würfeln', onclick: function () { n.value = WW.wuerfelName(); WW.klang.tipp(); } }, WW.icon('wuerfel')))), h('p', 'Denk dir einen Namen aus, nicht deinen echten. Deine Lehrkraft weiß, wer du bist. Sie sieht deine Setzlinge, wie lange du spielst und was noch schwer für dich ist. Die anderen sehen nie, was du falsch hattest.'), f, b),
      h('div.tafel.wahl.obenan', h('h2', 'Ohne Klasse üben'), h('p', 'Spiel ein Wettwachsen gegen Computer-Kinder. So lernst du die Regeln kennen.'), h('button.kn.gruen', { onclick: function () { WW.uebung(); } }, 'Übungsrunde', WW.icon('los', 22)))))));
  };
  function dabei(u, m) { K = WW.klasse = { uid: u, code: WW.stand().code, name: WW.stand().name, offen: null, meta: null, netz: N }; letzt = ''; schick(true); empfang(m, true); takt(); }
  WW.klasseWeiter = function () { if (!N || !N.an) return false; var s = WW.stand(); WW.start(); N.join().then(function (u) { return N.meta(s.code).then(function (m) { if (!m) { s.code = ''; WW.merke(); WW.toast('Der Klassenraum ist geschlossen. Du spielst jetzt allein.'); return; } dabei(u, m); }); }).catch(function () { setTimeout(function () { if (!K && WW.stand().code) WW.klasseWeiter2(); }, 5000); }); return true; };
  WW.klasseWeiter2 = function () { var s = WW.stand(); if (K || !s.code) return; N.join().then(function (u) { return N.meta(s.code).then(function (m) { if (m) dabei(u, m); }); }).catch(function () { setTimeout(WW.klasseWeiter2, 6000); }); };
  function verlasse() { clearTimeout(uhr); if (R) R.schluss(); K = WW.klasse = null; R = null; WW.stand().code = ''; WW.merke(); WW.start(); }
  // kleine Leiste mit dem Namen der Klasse auf allen Seiten außerhalb einer Runde
  WW.klasseLeiste = function (e) { if (!K || R || K.probe) return; var o = $('.oben .mitte', e) || $('.sp-kopf .mitte', e); if (o && !$('.klchip', e) && $('.oben', e)) o.appendChild(h('button.marke.klchip', { onclick: function () { var v = h('div.vorh.dunkel', h('div.tafel.ende', h('h2', K.meta.name || 'Klasse'), h('p', 'Du bist als ' + K.name + ' dabei.' + (vorn() === K.name ? '' : abgelehnt() ? ' Vorn heißt du ' + vorn() + '.' : ' Vorn heißt du noch ' + vorn() + '. Deinen eigenen Namen gibt deine Lehrkraft frei.') + ' Spielcode ' + K.code + '.'), h('div.zeile', h('button.kn.hell', { onclick: function () { v.remove(); verlasse(); } }, 'Klasse verlassen'), h('button.kn.gruen', { onclick: function () { v.remove(); } }, 'Zurück')))); document.body.appendChild(v); } }, WW.icon('team', 20), h('span', K.name))); };

  // So heißt das Kind am Beamer: ein eigener Name erst nach der Freigabe
  function vorn() { var m = K.meta || {}; return K.probe || WW.istWuerfel(K.name) || (m.frei && m.frei[K.uid] === K.name) ? K.name : (m.wn && m.wn[K.uid]) || K.name; }

  function abgelehnt() { var m = K.meta || {}; return !!m.frei && m.frei[K.uid] === '!' + K.name; }

  /* ---------- Senden und Empfangen ---------- */
  WW.waldpunkte = function () { return WW.sternZahl() * 10 + (WW.stand().punkte || 0); };
  function letzte(o, n) { var x = {}; Object.keys(o).sort().slice(-n).forEach(function (k) { x[k] = o[k]; }); return x; }
  function paket() { var s = WW.stand(), st = {}; WW.BLOECKE.forEach(function (b) { var n = WW.sterneVon(b.id); if (n) st[b.id] = n; }); return { name: K.name, score: Math.min(99999, WW.waldpunkte()), t: Date.now(), st: st, tr: s.tr, h: s.h.slice(-12), fl: s.falsch.slice(-15), mf: s.mf.slice(-10), log: letzte(s.log, 40), k: s.karten.length, b: s.best, vm: s.vm, vn: s.vn, lv: s.lv, sq: s.sq, fw: s.fw, ef: R ? undefined : s.ef.filter(function (q) { return !q.st; }).map(function (q) { return [q.i, q.b, q.f].concat(q.a, [q.w]); }), r: R ? R.sendung() : null }; }
  function schick(sofort) { if (!K) return; clearTimeout(sendT); var w = sofort ? 0 : Math.max(0, gesendet + 2600 - Date.now()); sendT = setTimeout(function () { if (!K) return; gesendet = Date.now(); K.netz.schick(K.code, paket()).then(function () { netzOk(true); }, function () { netzOk(false); schick(); }); }, w); }
  WW.nachMerken = function () { if (K && !K.probe) schick(); };
  var weg = 0; function netzOk(ok) { weg = ok ? 0 : weg + 1; var e = $('#offline'); if (weg >= 3 && !e) document.body.appendChild(h('div', { id: 'offline' }, 'Keine Verbindung. Spiel ruhig weiter, es wird nachgeholt.')); if (ok && e) e.remove(); }
  function takt() { clearTimeout(uhr); if (!K) return; uhr = setTimeout(function () { if (!K) return; var k = K; if (document.hidden) { takt(); return; } K.netz.meta(K.code).then(function (m) { if (K !== k) return; netzOk(true); if (!m) { WW.toast('Der Klassenraum wurde geschlossen.'); verlasse(); return; } empfang(m); if (Date.now() - gesendet > 45000) schick(true); }, function () { netzOk(false); }).then(takt, takt); }, K.probe ? 500 : R ? 1700 : 2300); }
  function empfang(m, erst) {
    if (m.raus && m.raus[K.uid]) { var c = K.code; N.vergiss(); WW.stand().name = ''; verlasse(); WW.beitreten(c); WW.toast('Bitte such dir einen anderen Spielnamen.'); return; }
    K.meta = m; var vn1 = vorn(); if (K.sagt !== vn1) { if (K.sagt !== undefined && vn1 === K.name) WW.toast('Dein Name ist freigegeben. Vorn heißt du jetzt ' + K.name + '.'); else if (vn1 !== K.name) WW.toast('Vorn heißt du zuerst ' + vn1 + '.'); K.sagt = vn1; } var o = JSON.stringify(m.open || null), alt = JSON.stringify(K.offen); K.offen = m.open || null; var r = m.r && m.r.id ? m.r : null; if (!r && $('#leer')) $('#leer').remove(); if (!r && !K.probe && m.kfr && m.kfr[K.uid]) WW.efStand(m.kfr[K.uid]);
    // Runde vorbei: gutschreiben und zurück ins Revier. Wer schon selbst weitergespielt hat, wird nicht herausgerissen.
    if (!r) { if (R) { var f = K.frei; K.frei = false; if (R.d.q) buche(R); R.schluss(); R = null; if (!f) WW.heim(); schick(true); } else if (erst ? $('.start:not(.erg),.heim,[aria-label=Spielcode]') : o !== alt && $('.heim')) WW.heim(); return; }
    if (!R || R.id !== r.id) { if (R) R.schluss(); R = runde(r); schick(true); } R.neu(r); lebt(r);
  }
  // Meldet sich das Gerät vorn 45 Sekunden lang nicht (zugeklappt, Runde nie beendet), bekommt das Kind einen Ausgang
  function lebt(r) { var z = [r.id, r.st, r.k, r.live && r.live.puls].join(), j = performance.now(), e = $('#leer'); if (K.probe || K.frei || z !== K.puls || r.st === 'ende') { K.puls = z; K.pulsT = j; if (e) e.remove(); return; } if (j - K.pulsT < 45000 || e) return;
    document.body.appendChild(h('div', { id: 'leer' }, h('span', 'Vorn passiert gerade nichts.'), h('button.kn.klein.hell', { onclick: function () { $('#leer').remove(); if (R) R.schluss(); if (K) K.frei = true; WW.heim(); } }, 'Zum Revier'))); }

  // bester Wert der Klasse in einem Minispiel: [Name, Punkte]; die Lehrkraft-Seite schreibt ihn in den Raum
  WW.klassenrekord = function (id, st) { var r = K && K.meta && K.meta.rek && K.meta.rek[id + st]; return Array.isArray(r) ? r : null; };

  /* ---------- Rundenablauf ---------- */
  function teamvon(r) { var t = r.teams ? r.teams[K.uid] : undefined; return t === undefined ? -1 : t; }
  function runde(r) {
    var o = { id: r.id, r: r, st: '', d: null, sicht: null, rest: 0, um: performance.now() }, sp = WW.lies('runde'); o.d = sp && sp.id === r.id && sp.k === K.code ? sp : { id: r.id, k: K.code, p: 0, q: 0, ok: 0, s: 0, ser: 0, fl: [], w: U.neu(), ev: 0, lv: 1, ges: [], a: {}, fw: {}, mf: [], ff: 0, gebucht: false }; o.d.fw = o.d.fw || {}; o.d.mf = o.d.mf || [];
    // Fragen von Kindern kommen erst mit der laufenden Runde: kf = [Kennung, Block, Frage, Antworten, Warum, Name vorn, wer]
    o.d.kq = o.d.kq || {}; function kfda(x) { WW.A[x[0]] = WW.kfAufgabe.apply(null, x); } Object.keys(o.d.kq).forEach(function (i) { kfda(o.d.kq[i]); });
    o.merke = function () { WW.schreib('runde', o.d); schick(); };
    o.sendung = function () { var d = o.d, x = { id: d.id, p: d.p, q: d.q, ok: d.ok, s: d.s, fl: d.fl.slice(-12), fw: d.fw }; if (o.r.typ === 'wachsen') { if (d.gib) x.gib = d.gib; x.z = d.w.z; if (d.kf) x.kf = d.kf; } if (o.r.typ === 'turnier') x.mf = d.mf.slice(-6); if (o.r.typ === 'frage') { x.a = d.a; if (d.e1) x.e = d.e1; } return x; };
    o.zeitRest = function () { return Math.max(0, o.r.live && o.r.live.pause ? o.rest : o.rest - (performance.now() - o.um) / 1000); };
    o.schluss = function () { if (o.sicht && o.sicht.weg) o.sicht.weg(); };
    o.neu = function (n) {
      if (n.kf) { o.d.kq[n.kf[0]] = n.kf; kfda(n.kf); }
      if (n.st !== o.st) K.frei = false; var alt = o.r, st = o.st; o.r = n; if (n.typ === 'frage') Object.keys(o.d.a).forEach(function (k) { if (+k < n.k || /^(aus|ende)$/.test(n.st)) { if (buchFrage(o, +k)) o.merke(); } }); if (n.live && (n.live.rest !== o.lr || n.live.pause)) { o.lr = n.live.rest; o.rest = n.live.rest; o.um = performance.now(); } var tw = teamvon(alt) !== teamvon(n); o.st = n.st;
      if (n.typ === 'leit') { if (!o.sicht) o.sicht = leit(o); return; }
      if (n.st === 'lobby') { if (st !== 'lobby' || tw) { o.schluss(); o.sicht = lobby(o); } }
      else if (n.st === 'lauf') { if (st !== 'lauf') { o.rest = n.live ? n.live.rest : n.dauer; o.um = performance.now(); o.schluss(); o.sicht = n.typ === 'turnier' ? turnier(o) : wachsen(o); } else if (o.sicht.neu) o.sicht.neu(); else if (o.sicht.wartet && o.rest > 8) { o.schluss(); o.sicht = n.typ === 'turnier' ? turnier(o) : wachsen(o); } }
      else if (n.st === 'q' || n.st === 'a') { if (o.k !== n.k || st === 'lobby' || !st) { o.k = n.k; o.schluss(); o.sicht = frage(o); } if (n.zw && !o.sicht.auf && o.sicht.zwischen) o.sicht.zwischen(); if (n.st === 'a' && !o.sicht.auf) o.sicht.loese(); }
      else if (n.st === 'aus') { if (st !== 'aus') { o.schluss(); schick(true); o.sicht = warte('Zeit!', 'Die Punkte werden gezählt …'); } }
      else if (n.st === 'ende') { if (st !== 'ende') { o.schluss(); buche(o); o.sicht = ende(o); } }
    }; return o;
  }
  function buche(o) { if (o.d.gebucht) return; o.d.gebucht = true; var s = WW.stand(), d = o.d; if (K.probe || !d.q) { WW.schreib('runde', d); return; } s.h.push([o.r.typ[0], d.p, d.q ? Math.round(d.ok / d.q * 100) : 0, d.id]); if (s.h.length > 20) s.h.shift(); s.punkte += Math.min(60, d.ok * 2); WW.schreib('runde', d); WW.merke(); schick(true); }
  function warte(a, b) { WW.zeig(h('div.schirm.rein', h('div.mittig.wartet', h('div.disp.gross2', a), h('p', b), raus(60000)))); return { wartet: true }; }
  // Ausgang für den Fall, dass vorn niemand die Runde beendet hat (zum Beispiel abends zu Hause)
  function raus(ms) { if (K.probe) return null; var b = h('button.kn.hell', { onclick: function () { if (K) K.frei = true; WW.heim(); } }, 'Zum Revier'); b.style.visibility = 'hidden'; setTimeout(function () { b.style.visibility = ''; }, ms); return b; }
  function teamkopf(o, gross) { var t = teamvon(o.r); if (t < 0) return null; var T = WW.TEAMS[t]; return h('span.tkopf' + (gross ? '.gross' : ''), { stil: '--tf:' + T[1] }, h('span.dbild', WW.motiv(T[2])), h('b', 'Team ' + T[0])); }

  function lobby(o) {
    var r = o.r, t = teamvon(r), sp = r.typ === 'turnier' ? WW.SPIELE[r.spiel] : null, regeln = sp ? (sp.regelnS && sp.regelnS[r.stufe || 0]) || sp.regeln : r.typ === 'wachsen' ? [['setzling', 'Beantworte Fragen in deinem Tempo. Falsche Antworten kosten keine Punkte, nur etwas Zeit zum Lesen.'], ['buche', 'Richtig? Dann such dir eine Karte aus und pflanze sie in deinen Wald.'], ['habicht', 'Tiere brauchen Futter in deinem Wald. Viele Baumarten verteilen das Risiko bei Käfer und Sturm.'], ['moos', 'Unten stehen B, S, K, M und W für die fünf Stockwerke. Sind alle besetzt, gibt es 15 Extrapunkte.']] : [['blatt', 'Alle beantworten dieselbe Frage. Tempo zählt nicht.'], ['ok', 'Jede richtige Antwort gibt 100 Punkte. Sag dazu, ob du sicher bist oder rätst: Stimmt das, gibt es 20 Punkte extra.'], ['eiche', 'Danach seht ihr zusammen, warum es stimmt.']];
    WW.zeig(h('div.schirm.rein.lob', { stil: t >= 0 ? '--tf:' + WW.TEAMS[t][1] : '--tf:#8fd0e8' }, h('div.block.rollt', h('div.innen.eine', h('div.tafel.ende', teamkopf(o, true) || h('h2.gr', K.name), vorn() !== K.name ? h('p', 'Vorn heißt du ' + vorn() + '.') : null, h('p.fett', { wachsen: 'Wettwachsen', turnier: 'Turnier: ' + (sp ? sp.titel : ''), frage: 'Fragerunde' }[r.typ] + '. Gleich geht es los. Schau nach vorn!')), h('div.tafel', h('ul.regeln', regeln.map(function (x) { return h('li', h('span.rb', x[0] === 'ok' ? WW.icon('ok', 40) : WW.motiv(x[0])), h('span', x[1])); }))), h('div.zeile', raus(60000)))))); WW.klang.plopp(); return {};
  }

  /* ---------- Leitfrage: vermuten, bevor es losgeht, und danach noch einmal ---------- */
  function leit(o) {
    var r = o.r, b = WW.BL[r.b], s = WW.stand(), z = r.nach ? s.vn : s.vm, f = WW.misch([0, 1, 2], WW.saat(b.nr * 7 + 3)), hin = h('p.fett.mittig', r.nach ? 'Was sagst du jetzt?' : 'Was glaubst du? Es gibt kein Falsch, wir schauen nachher noch einmal.'), kn = f.map(function (i) { return h('button.karte' + (z[b.id] === i ? '.gewaehlt' : ''), { onclick: function () { z[b.id] = i; WW.klang.tipp(); kn.forEach(function (x, k) { x.classList.toggle('gewaehlt', f[k] === i); }); hin.textContent = 'Gemerkt. Schau nach vorn.'; WW.merke(); schick(); } }, h('span', b.v[i])); });
    WW.zeig(h('div.schirm.rein', h('div.block.rollt', h('div.innen.eine', h('div.tafel.ende.verm', h('span.marke.gelb', 'Baustein ' + b.nr + ': ' + b.titel), h('h2', b.frage), hin, h('div.vwahl', kn)), h('div.zeile', raus(60000)))))); WW.klang.plopp(); return { weg: function () {} };
  }

  /* ---------- Wettwachsen ---------- */
  function wachsen(o) {
    var d = o.d, w = d.w; if (!d.q && !d.ev) { var um0 = o.r.dauer - o.zeitRest(); d.ev = (o.r.ev || []).filter(function (e) { return um0 >= e[0]; }).length; }   // wer später kommt, erlebt alte Ereignisse nicht nachträglich
    var tot = false, zuEv = [], frei = false, t = teamvon(o.r), pool = WW.aufgabenVon(o.r.bl), uEl = h('b'), pEl = h('b', d.p), stw = h('div.stw', U.STW.map(function (n) { return h('i', { title: n }, n[0]); })), box = h('div.insel'), links = h('div.wlinks'), info = h('div.wteam');
    WW.zeig(h('div.schirm.wachs', { stil: t >= 0 ? '--tf:' + WW.TEAMS[t][1] : '--tf:#a9dc5c' }, links, h('div.wrechts', h('div.wtop', h('span.marke', WW.icon('blatt', 20), pEl), h('span.marke', WW.icon('uhr', 20), uEl), h('div.mitte'), WW.tonKnopf(), K.probe ? h('button.kn.hell.rund', { 'aria-label': 'Beenden', onclick: function () { o.schluss(); K.host.schliesse(); beende(); } }, WW.icon('x')) : null), box, h('div.wunten', stw, info)))); var insel = WW.inselFuer(box, w.z, gr()); mal();
    function gr() { return Math.min(1, U.wert(w) / 90); }
    function mal() { t = teamvon(o.r); if (t >= 0) info.closest('.wachs').style.setProperty('--tf', WW.TEAMS[t][1]); d.p = U.wert(w); pEl.textContent = d.p; U.stockwerke(w.z).forEach(function (a, i) { stw.children[i].className = a ? 'an' : ''; }); if (insel) insel.gruen(0, gr()); WW.leer(info); if (t >= 0) info.appendChild(h('b', 'Team ' + WW.TEAMS[t][0])); info.appendChild(h('span', ziel())); }
    // Kein Rang während der Runde. Stattdessen steht da, was als Nächstes etwas bringt.
    function ziel() { var s = U.stockwerke(w.z), f = ['ein Baum', 'ein Strauch', 'ein Kraut', 'Moos', 'ein Regenwurm'].filter(function (_, i) { return !s[i]; }); return f.length ? 'Noch ' + (f.length > 1 ? f.slice(0, -1).join(', ') + ' und ' : '') + f[f.length - 1] + ', dann gibt es +15.' : WW.naechstesTier ? WW.naechstesTier(w.z) : ''; }
    function naechste() {
      if (tot) return; if (zuEv.length) { zeigEv(zuEv.shift()); return; } frei = false;
      var l = pool.filter(function (a) { return a.n === d.lv && d.ges.indexOf(a.id) < 0; }); if (!l.length) l = pool.filter(function (a) { return d.ges.indexOf(a.id) < 0; }); if (!l.length) { d.ges = d.ges.slice(-3); l = pool.filter(function (a) { return d.ges.indexOf(a.id) < 0; }); if (!l.length) l = pool; }
      var a = WW.eins(l), blatt = h('div.qblatt.tafel'), mitte = h('div.qmitte.rollt', h('div.lvz', h('span.marke.gelb', '★★★'.slice(0, a.n), a.n === 3 ? h('small', ' Zwei Karten!') : null)), blatt), unten = h('div.qunten'); WW.leer(links).appendChild(mitte); links.appendChild(unten); d.ges.push(a.id);
      var wahl = /^(wahl|stimmt|warum|mehrere)$/.test(a.t), hilf = (d.ff || 0) > 1 && WW.TIPP[a.id], lz = Math.min(4200, 700 + 34 * a.f.length) + (hilf ? Math.min(3000, 600 + 34 * hilf.length) : 0), hell = performance.now() + (wahl ? lz : 0);
      WW.aufgabe(blatt, a, { fertig: function (q, c) {
        var gut = q >= .99, fast = !gut && q >= .6 && !/^(reihe|kette|paare)$/.test(a.t); var hastig = !gut && performance.now() - hell < 900; if (hastig) d.eil = (d.eil || 0) + 1; if (!gut) d.kr = 0; else if (d.kr) { d.kr = 0; setz('kraeuter', 'Dazu das Kraut von eben.'); }
        d.q++; WW.lernstand(a, q, false, c.gew); if (gut) { d.ok++; d.ser++; d.ff = 0; d.s = Math.max(d.s, d.ser); if (d.ser % 2 === 0) d.lv = Math.min(3, a.n + 1); WW.klang.richtig(d.ser); } else { d.ser = 0; d.ff = (d.ff || 0) + 1; d.lv = Math.max(1, a.n - 1); if (d.fl.indexOf(a.id) < 0) d.fl.push(a.id); if (a.t === 'wahl' && c.gew > 0) d.fw[a.id] = c.gew; WW.klang.falsch(); } o.merke();
        var bx = WW.warumBox(a, q, function () { if (gut) karten(a.n === 3 ? 2 : 1); else if (fast) { d.kr = 1; o.merke(); sage('Fast! Stimmt die nächste, wächst ein Kraut extra.'); setTimeout(naechste, 500); } else naechste(); }, null, c.gew), kn = $('.wk', bx);
        // Nach einem Fehler bleibt das Warum so lange stehen, wie man zum Lesen braucht, beim zweiten hintereinander doppelt so lange
        if (gut) { WW.leer(kn).appendChild(document.createTextNode('Pflanzen')); kn.appendChild(WW.icon('weiter', 22)); } else { kn.disabled = true; setTimeout(function () { kn.disabled = false; }, WW.lesezeit(WW.dagegen(a, c.gew) + a.w, 2600, 30) * (d.ff > 1 ? 2 : 1) * (hastig && d.eil > 1 ? 2.5 : 1)); if (hastig && d.eil > 1) bx.querySelector('.wt').appendChild(h('p.fett', 'Erst lesen, dann tippen.')); }
        unten.appendChild(bx); unten.classList.add('da'); setTimeout(function () { mitte.scrollTop = mitte.scrollHeight; }, 60); } });
      // Nach zwei Fehlern hintereinander steht die Denkhilfe gleich dabei
      if (hilf) blatt.appendChild(h('div.tippz.auf', h('div.tippt', WW.icon('hilfe', 20), h('p', h('b', 'Diesmal mit Tipp: '), hilf))));
      // Erst lesen: Die Antworten werden hell, wenn man die Frage lesen konnte
      if (wahl) { blatt.classList.add('liest'); setTimeout(function () { blatt.classList.remove('liest'); }, lz); }
    }
    function karten(n) { if (tot) return; var an = U.angebot(w.z, Math.random), zu = false, v = h('div.kwahl3', h('h2', n > 1 ? 'Such dir zwei Karten aus' : 'Was kommt in deinen Wald?'), h('div.k3', an.map(function (x) { var A = U.ART[x.a], b = h('button.pkarte' + (x.zu ? '.zu' : ''), { onclick: function () { if (zu || tot) return; if (x.zu) { b.classList.add('ruettel'); setTimeout(function () { b.classList.remove('ruettel'); }, 350); WW.toast(A.n + ' ' + U.braucht(x.a, w.z) + '.'); return; } zu = true; b.classList.add('nimm'); setz(x.a); setTimeout(function () { if (n > 1) karten(n - 1); else if (d.ser && d.ser % 3 === 0 && (d.gib || []).length < 2 && teamda()) schenk(); else naechste(); }, 620); } }, h('span.pbild', WW.motiv(x.a === 'assel' ? 'kellerassel' : x.a)), h('b', A.n), h('small', x.zu ? U.braucht(x.a, w.z) : A.t), h('span.pp', '+' + A.p)); return b; }))); WW.leer(links).appendChild(h('div.qmitte.rollt', v)); }
    function teamda() { var t = teamvon(o.r), x = o.r.teams || {}; return t >= 0 && Object.keys(x).some(function (u) { return u !== K.uid && x[u] === t; }); }
    // Drei richtige in Folge: Das Kind verschenkt eine Pflanze (höchstens zweimal je Runde). Sie geht an das Teammitglied mit dem kleinsten Wald, wer das ist, erfährt niemand.
    function schenk() { if (tot) return; var s = U.stockwerke(w.z), l = WW.misch(['buche', 'eiche', 'birke', 'hasel', 'moos', 'farn', 'kraeuter']).slice(0, 3), zu = false; void s; WW.leer(links).appendChild(h('div.qmitte.rollt', h('div.kwahl3', h('h2', '3 in Folge!'), h('p.fett.mittig', 'Verschenk eine Pflanze an dein Team.'), h('div.k3', l.map(function (a) { var A = U.ART[a], b = h('button.pkarte', { onclick: function () { if (zu || tot) return; zu = true; b.classList.add('nimm'); d.gib = (d.gib || []).concat([a]); o.merke(); WW.klang.stern(); var x = links.querySelector('.kwahl3 p'); if (x) x.textContent = 'Dein Geschenk ist unterwegs.'; setTimeout(naechste, 1100); } }, h('span.pbild', WW.motiv(a)), h('b', A.n), h('small', A.t)); return b; }))))); }
    function geschenke() { var g = o.r.ge && o.r.ge[K.uid]; if (!g) return; g = Array.isArray(g) ? g : Object.keys(g).map(function (i) { return g[i]; }); d.ga = d.ga || 0; while (d.ga < g.length) { var x = g[d.ga++]; if (x && U.ART[x[0]]) setz(x[0], x[1] + ' schenkt dir: ' + U.ART[x[0]].n + '.'); } }
    function setz(a, txt) { var e = U.pflanze(w, a); if (insel) insel.pflanze(0, a); WW.klang.wachs(); mal(); flug('+' + e.plus); if (e.text || txt) sage(e.text || txt); if (e.text) { WW.klang.fanfare(); WW.blaetter(40); } o.merke(); }
    // Meldungen stehen über der eigenen Insel, damit sie nie eine Antwort verdecken.
    function sage(s) { [].forEach.call(box.querySelectorAll('.sage'), function (x) { x.remove(); }); var m = h('div.sage', { role: 'status' }, s); box.appendChild(m); setTimeout(function () { m.classList.add('raus'); }, 3200); setTimeout(function () { m.remove(); }, 3700); }
    function flug(s) { var f = h('div.flott', { stil: 'left:50%;top:45%' }, s); box.appendChild(f); setTimeout(function () { f.remove(); }, 900); }
    function zeigEv(art) { var E = U.EV[art], f0 = w.z.fichte || 0, b0 = ['fichte', 'buche', 'eiche', 'birke'].reduce(function (a, k) { return a + (w.z[k] || 0); }, 0), r = U.ereignis(w, art); if (art === 'kaefer') d.kf = [f0 - (w.z.fichte || 0), f0, b0]; d.p = U.wert(w); if (insel) { if (Object.keys(r.weg).length || art === 'sturm' || art === 'kaefer') insel.ereignis(0, art === 'raupe' ? 'krank' : art, r.weg); Object.keys(r.dazu).forEach(function (k) { for (var i = 0; i < r.dazu[k]; i++) insel.pflanze(0, k); }); } WW.klang[art === 'kaefer' ? 'kaefer' : art === 'sturm' ? 'sturm' : art === 'mast' ? 'serie' : 'gong'](); mal(); o.merke();
      var kn = h('button.kn.gross', { disabled: true, onclick: naechste }, 'Weiter', WW.icon('weiter', 24)); setTimeout(function () { kn.disabled = false; }, 2400); WW.leer(links).appendChild(h('div.qmitte', h('div.tafel.ende.evk' + (r.gut ? '.gut' : ''), h('span.rb.grossrb', WW.motiv({ kaefer: 'kaefer', sturm: 'wind', mast: 'bucheckern', raupe: 'raupe' }[art])), h('h2.gr', E[0]), h('p.fett', r.text), kn))); }
    var id = setInterval(function () { if (tot) return; var rest = o.zeitRest(); uEl.textContent = WW.uhr(rest); uEl.parentNode.classList.toggle('knapp', rest < 15); var um = o.r.dauer - rest; (o.r.ev || []).forEach(function (e, i) { if (um >= e[0] && d.ev <= i) { d.ev = i + 1; zuEv.push(e[1]); } }); if (rest <= 0) { o.schluss(); o.sicht = warte('Zeit!', 'Die Punkte werden gezählt …'); } }, 300);
    naechste(); return { neu: function () { mal(); geschenke(); }, weg: function () { tot = true; clearInterval(id); } };
  }

  /* ---------- Turnier: alle spielen dasselbe Minispiel ---------- */
  function turnier(o) {
    var d = o.d, r = o.r, S = null, tot = false; function los() { var rest = Math.floor(o.zeitRest()); if (rest < 6) { o.sicht = warte('Zeit!', 'Schau nach vorn.'); return; }
      S = WW.spiele(r.spiel, { stufe: r.stufe, saat: r.saat, dauer: Math.min(rest, 600), turnier: true, ohneRegeln: true, zu: function () { S.stopp(); fertig(S.punkte); }, live: function (p) { if (p > d.p) { d.p = p; d.s = Math.max(d.s, S.serie); d.q = S.alle; d.ok = S.gutn; o.merke(); } }, ende: function (e) { var p = e.punkte; d.q = Math.max(d.q, e.alle); d.ok = Math.max(d.ok, e.gut); d.p = Math.max(d.p, p); e.fehler.forEach(function (t) { t = String(t).slice(0, 110); if (d.mf.indexOf(t) < 0) d.mf.push(t); }); o.merke(); fertig(p); } }); }   // wer zu hastig tippt, bekommt schon im Spiel nur halbe Punkte (S.plus)
    function fertig(p) { if (tot) return; var rest = o.zeitRest(); WW.zeig(h('div.schirm.rein', h('div.mittig.wartet', h('div.disp.gross2', WW.zahl(p) + ' Punkte'), h('p.fett', 'Dein bester Versuch: ' + WW.zahl(d.p)), h('div.tafel.eng', WW.bogen(WW.SPIELE[r.spiel].block)), rest > 14 ? h('button.kn.gross.puls', { onclick: los }, 'Noch einmal', WW.icon('neu', 24)) : null))); }
    los(); return { weg: function () { tot = true; if (S && !S.tot) { d.p = Math.max(d.p, S.punkte); S.fehler.forEach(function (t) { t = String(t).slice(0, 110); if (d.mf.indexOf(t) < 0) d.mf.push(t); }); S.stopp(); o.merke(); } } };
  }

  /* ---------- Fragerunde ---------- */
  // d.a[k] = [Antwort, richtig 1/0, sicher 1/0 oder nichts]. Jede Frage wird genau einmal gewertet, auch wenn das WLAN beim Auflösen weg war.
  function lohn(x) { return (x[1] === 1 ? 100 : 0) + (x[2] === x[1] ? 20 : 0); }
  // Haben die Kinder nach dem ersten Abstimmen beraten, steht ihre erste Antwort in d.e1[k] (0 = noch keine). Sie zählt für den Lernstand, die letzte für die Punkte.
  function buchFrage(o, k) {
    var d = o.d, x = d.a[k], a = WW.A[o.r.tasks[k]]; d.fg = d.fg || {}; if (d.fg[k] || !x || !a) return false; d.fg[k] = 1; if (a.kind && a.kind === K.uid) { d.p += 100; return true; } d.q++;
    var ok = x[1] === 1, e = d.e1 && d.e1[k] !== undefined ? d.e1[k] : x, s = WW.stand();
    if (e) { var eo = e[1] === 1; WW.lernstand(a, eo ? 1 : 0, false, a.t === 'wahl' ? e[0] : null); if (!eo && a.t === 'wahl' && e[0] > 0) d.fw[a.id] = e[0]; if (!eo && d.fl.indexOf(a.id) < 0) d.fl.push(a.id);
      if (!K.probe && !a.kind) { s.fe = s.fe || {}; if (s.fe[a.id] !== undefined) { d.vg = d.vg || [0, 0, 0]; d.vg[0]++; d.vg[1] += s.fe[a.id]; d.vg[2] += eo ? 1 : 0; } s.fe[a.id] = eo ? 1 : 0; WW.merke(); } }
    if (ok) { d.ok++; d.ser++; d.s = Math.max(d.s, d.ser); } else { d.ser = 0; if (d.fl.indexOf(a.id) < 0) d.fl.push(a.id); } d.p += lohn(x); return true;
  }
  // Die eigene Frage beantwortet man nicht selbst: Dafür gibt es Punkte, und man sieht vorn, wie die anderen sie lösen.
  function meineFrage(o, a, k) {
    var d = o.d, t = h('p.fett', 'Alle anderen überlegen gerade.'), s = { auf: false, zwischen: function () { t.textContent = 'Vorn siehst du, was die anderen denken.'; } };
    WW.zeig(h('div.schirm.rein', h('div.mittig.wartet', WW.icon('stift', 64), h('div.disp.gross2', 'Das ist deine Frage!'), h('div.tafel.eng.meinef', h('p.fett', a.f)), t)));
    d.a[k] = ['v', 1]; o.merke(); s.loese = function () { s.auf = true; if (buchFrage(o, k)) { WW.klang.stern(); o.merke(); } t.textContent = '+100 für dich. Schau nach vorn: Wie viele haben sie geschafft?'; }; return s;
  }
  function frage(o) {
    if (!WW.A[o.r.tasks[o.r.k]]) { warte('Schau nach vorn!', 'Diese Frage löst ihr zusammen.'); return { auf: false, loese: function () { this.auf = true; } }; } if (WW.A[o.r.tasks[o.r.k]].kind === K.uid) return meineFrage(o, WW.A[o.r.tasks[o.r.k]], o.r.k);
    var r = o.r, d = o.d, k = r.k, a = WW.A[r.tasks[k]], blatt = h('div.qblatt.tafel'), unten = h('div.qunten'), hin = h('div.fhin', h('p.fett.mittig', 'Deine Antwort kannst du ändern, bis vorn aufgelöst wird.')), mitte = h('div.qmitte.rollt', blatt, hin), c, tm = null, sicht = { auf: false };
    WW.zeig(h('div.schirm.quiz.rein', h('div.sp-kopf', teamkopf(o) || h('span.marke', K.name), h('div.mitte', h('span.marke', 'Frage ' + (k + 1) + ' von ' + r.tasks.length)), h('span.marke', WW.icon('blatt', 20), WW.zahl(d.p)), WW.tonKnopf()), h('div.hain'), mitte, unten));
    c = WW.aufgabe(blatt, a, { runde: true, rng: WW.saat(r.saat + k), gewaehlt: function () { if (sicht.auf) return; clearTimeout(tm); tm = setTimeout(gib, 500); } }); if (d.a[k]) sicher();
    function halte() { var v = c.wert(), x = d.a[k]; if (v === null) return false; d.a[k] = [v, c.pruefe()].concat(x && x[2] !== undefined && x[2] !== null ? [x[2]] : []); return true; }
    function gib() { if (sicht.auf || !halte()) return; sicher(); o.merke(); }
    function sicher() { var x = d.a[k], g = x[2]; WW.leer(hin); hin.appendChild(h('p.fett.mittig', 'Gespeichert. Wie sicher bist du?')); hin.appendChild(h('div.zeile.sicherz', [[1, 'Ich bin sicher'], [0, 'Ich rate']].map(function (y) { return h('button.kn.' + (g === y[0] ? 'gelb' : 'hell'), { onclick: function () { if (sicht.auf || !d.a[k]) return; d.a[k][2] = y[0]; WW.klang.tipp(); sicher(); o.merke(); } }, y[1]); }))); }
    // Vorn steht, was alle denken, aber noch nicht, was stimmt: überzeugen, neu entscheiden
    sicht.zwischen = function () { if (sicht.zw) return; sicht.zw = true; clearTimeout(tm); halte(); d.e1 = d.e1 || {}; if (d.e1[k] === undefined) { d.e1[k] = d.a[k] ? d.a[k].slice(0, 2) : 0; o.merke(); } WW.klang.plopp(); mitte.insertBefore(h('div.tafel.zwh', h('p.fett', 'Vorn siehst du, was alle denken. Überzeug deinen Nachbarn. Du kannst deine Antwort noch ändern.')), blatt); mitte.scrollTop = 0; };
    sicht.loese = function () { sicht.auf = true; clearTimeout(tm); if (!(d.fg && d.fg[k])) halte(); c.sperren(); c.loesen(); hin.remove(); var zh = $('.zwh', mitte); if (zh) zh.remove(); var x = d.a[k], ja = !!x && x[1] === 1; if (buchFrage(o, k)) { if (ja) WW.klang.richtig(d.ser); else WW.klang.falsch(); o.merke(); }
      var plus = x ? lohn(x) : 0; unten.appendChild(h('div.warum' + (ja || !x ? '' : '.nein'), h('div.wt', h('h3', ja ? 'Richtig! +' + plus : x ? 'Diesmal nicht.' + (plus ? ' Gut eingeschätzt: +' + plus : '') : 'Du warst noch am Überlegen.'), h('p', (x ? '' : 'Richtig ist, was grün ist. ') + (ja || !x || a.t !== 'wahl' ? '' : WW.dagegen(a, x[0])) + a.w)))); unten.classList.add('da'); setTimeout(function () { mitte.scrollTop = mitte.scrollHeight; }, 60); };
    return sicht;
  }

  /* ---------- Ende ---------- */
  function ende(o) {
    var r = o.r, d = o.d, t = teamvon(r), l = (r.live && r.live.t) || [], pl = t >= 0 && l.length ? 1 + l.filter(function (x) { return x > l[t]; }).length : 0, top = (r.live && r.live.top) || [], ich = top.filter(function (x) { return x[3] === K.uid; })[0], platz = ich ? 1 + Object.keys(top.reduce(function (s, x) { if (x[1] > ich[1]) s[x[1]] = 1; return s; }, {})).length : 0, box = h('div.insel'), wa = r.typ === 'wachsen', sp = K.probe ? '' : '.spaet';
    var schwer = wa ? d.fl.slice(-3).map(function (i) { return WW.A[i]; }).filter(Boolean) : [];
    WW.zeig(h('div.schirm.rein', h('div.start.erg', h('div.links', h('div.tafel.ende', platz ? h('span.marke.gelb' + sp, WW.icon('krone', 22), 'Platz ' + platz + ' der Klasse') : null, h('div.disp.gross', WW.zahl(d.p), h('small', ' Punkte')), pl === 1 && l[t] > 0 ? h('p.fett' + sp, 'Dein Team ' + WW.TEAMS[t][0] + ' hat gewonnen!') : null, h('p', d.ok + ' von ' + d.q + ' richtig' + (d.s > 2 ? ', längste Serie: ' + d.s : '') + '.'), wa && d.gib && d.gib.length ? h('p.fett', d.gib.length === 1 ? 'Du hast eine Pflanze verschenkt. Sie steht jetzt im Wald deines Teams.' : 'Du hast ' + d.gib.length + ' Pflanzen verschenkt. Sie stehen jetzt im Wald deines Teams.') : null, r.typ === 'frage' && d.vg && d.vg[0] > 2 && d.vg[2] > d.vg[1] ? h('p.fett', 'Dieselben Fragen: letztes Mal ' + d.vg[1] + ' richtig, heute ' + d.vg[2] + '.') : null, r.typ === 'turnier' ? WW.bogen(WW.SPIELE[r.spiel].block) : null, r.live && r.live.zu && r.live.zu[0] ? h('p.fett' + sp, 'Zusammen habt ihr ' + WW.zahl(r.live.zu[0]) + ' richtige Antworten geschafft.') : null,
      schwer.length ? h('div.knifflig', h('b', 'Das war knifflig:'), h('ul', schwer.map(function (a) { return h('li', a.t === 'wahl' && (a.f + a.a[0]).length < 130 ? [a.f + ' ', h('b', a.a[0])] : a.w); })), h('small', 'Diese Fragen kommen in deiner Großen Runde wieder.')) : null,
      K.probe ? h('div.zeile', h('button.kn.hell', { onclick: function () { K.host.schliesse(); beende(); } }, 'Fertig'), h('button.kn', { onclick: function () { beende(true); } }, WW.icon('neu', 22), 'Nochmal')) : [h('p.leise', 'Schau nach vorn: Dort kommt jetzt das Treppchen.'), h('div.zeile', raus(25000))])), box))); if (wa) { var i = WW.inselFuer(box, d.w.z, Math.min(1, d.p / 90)); void i; } else WW.insel(box); WW.klang.stern(); setTimeout(function () { if ($('.erg') && (pl === 1 || platz)) { WW.klang.fanfare(); WW.blaetter(80, null, $('.erg').parentNode); } }, K.probe ? 300 : 7400); return {};
  }

  /* ---------- Übungsrunde: Wettwachsen allein gegen Computer-Kinder ---------- */
  var up = null; function beende(noch) { if (up) clearInterval(up); up = null; clearTimeout(uhr); K = WW.klasse = null; R = null; WW.schreib('runde', null); if (noch) WW.uebung(); else if (WW.stand().code) { WW.start(); WW.klasseWeiter2(); } else WW.start(); }
  WW.uebung = function (dauer) {
    if (K) { clearTimeout(uhr); } var p = new WW.Probe({ bots: 11 }), ho = new WW.Host(p, 'probe'); WW.schreib('runde', null); R = null; K = WW.klasse = { uid: 'ich', code: 'probe', name: WW.stand().name || 'Du', offen: null, meta: null, netz: p, probe: true, host: ho }; schick(true);
    setTimeout(function () { ho.lade().then(function () { return ho.lobby({ typ: 'wachsen', bl: WW.BLOECKE.map(function (b) { return b.id; }), dauer: dauer || 240, tn: 3 }); }).then(function () { takt(); setTimeout(function () { if (K && K.host === ho) ho.los(); }, 5200); }); }, 120);
    var alt = performance.now(); up = setInterval(function () { var n = performance.now(), dt = Math.min(1.5, (n - alt) / 1000); alt = n; if (document.hidden) return; p.takt(dt); ho.takt(dt); }, 250);
  };
})();
