// Verbindung zum Raum der Klasse: Stand melden, Freigaben und Klassenrunde empfangen, Bericht abgeben.
// Ohne Aktenzeichen ist alles offen, und nichts wird gesendet.
window.SR = window.SR || {};
(function () {
  'use strict';
  var NET = window.SaeureNet || { on: false }, code = '', open = null, aus = {}, sendT = null, wunsch = '', fehl = 0, nr = 0, nrOk = 0, schickt = false;
  // Was die Lehrkraft über den Stand sieht. Kurz gehalten, weil es oft übertragen wird:
  // zt = Minuten je Kapitel, dm = Minuten je Spieltag (Reihenfolge wie d), tp = Tipps je Kapitel, fa = falsche erste Antworten im Wortlaut,
  // rq = Aufgaben der Klassenrunden, o = wo das Kind gerade ist (Kapitel-Schritt), os = seit wie vielen Sekunden, u = Sekunden ohne Berührung,
  // ht = je Kapitel: Fragen und wie viele davon schneller beantwortet, als man sie lesen kann, kn = Lernziele am Kapitelende (1 sitzt, 0 noch nicht)
  // hn = seit wann das Kind mit der Lehrkraft reden möchte (Zeitpunkt, 0 = nein), sq = Fragen, die erst Tage nach dem Kapitel kamen
  // lz = je Teil: wie oft gespielt, Minuten, bestes Ergebnis in Prozent, tw = Minuten je Teil in den letzten 7 Tagen
  function min(s) { return Math.max(1, Math.round(s / 60)); }
  function mehr(S, d) {
    var o = SR.ort, f = Object.keys(S.fa).slice(-40), x = {}, tw = {}, ab = SR.tag(Date.now() - 6 * 864e5); Object.keys(S.tl).forEach(function (t) { if (t >= ab) Object.keys(S.tl[t]).forEach(function (p) { tw[p] = (tw[p] || 0) + S.tl[t][p]; }); });
    d.lz = Object.keys(S.lz).map(function (t) { var z = S.lz[t]; return t + '-' + z.n + '-' + min(z.s) + '-' + z.b; }).join('.'); d.tw = Object.keys(tw).map(function (t) { return t + '-' + min(tw[t]); }).join('.'); d.zt = Object.keys(S.zt).map(function (k) { return k + '-' + min(S.zt[k]); }).join('.'); d.tp = Object.keys(S.tp).map(function (k) { return k + '-' + S.tp[k]; }).join('.');
    if (f.length) { f.forEach(function (i) { x[i] = S.fa[i]; }); d.fa = x; } if (S.tage.length) d.dm = S.tage.slice(-30).map(function (t) { return S.tm[t] ? min(S.tm[t]) : 0; });
    d.rq = Object.keys(S.rq).slice(-70).map(function (i) { return i + ':' + S.rq[i]; }).join(','); d.wq = Object.keys(S.wq).slice(-70).map(function (i) { return i + ':' + S.wq[i]; }).join(','); d.se = SR.KAP.filter(function (K) { return S.kap[K.id] && S.kap[K.id].ant.se !== undefined; }).map(function (K) { return K.id + '-' + S.kap[K.id].ant.se; }).join('.'); d.ht = Object.keys(S.ht).map(function (i) { return i + '-' + S.ht[i].join('-'); }).join('.'); d.kn = SR.KAP.filter(function (K) { return S.kap[K.id] && S.kap[K.id].kn; }).map(function (K) { var a = S.kap[K.id].kn; return K.id + '-' + [0, 1].map(function (i) { return a[i] === undefined ? 'x' : a[i]; }).join(''); }).join('.'); d.vd = ['w34', 'w74'].map(function (v, i) { var k = S.kap[i ? 'k6' : 'k3']; return k && k.ant[v] !== undefined ? k.ant[v] : '-'; }).join(''); d.hn = S.nah || 0; d.sq = Object.keys(S.sq || {}).slice(-70).map(function (i) { return i + ':' + S.sq[i]; }).join(','); d.hi = S.hand && Date.now() - S.hand < 6e5 ? Math.round((Date.now() - S.hand) / 1000) + 1 : 0; d.pw = wochenstart(S); d.fl = S.flasche ? Math.max(S.flasche['fl-a'] || 0, S.flasche['fl-b'] || 0) : 0; d.o = o ? o.k + '-' + o.i : ''; d.os = o ? Math.round((Date.now() - o.t) / 1000) : 0; d.u = Math.min(9999, SR.still()); return d;
  }
  // Punkte zu Beginn dieser Woche: Daraus wird „diese Woche dazugewonnen“
  function wochenstart(S) { var d = new Date(), w; d.setDate(d.getDate() - (d.getDay() + 6) % 7); w = SR.tag(+d); if (!S.pw || S.pw.w !== w) S.pw = { w: w, p: SR.punkte() }; return S.pw.w + ':' + S.pw.p; }
  function stand() {
    var S = SR.S, kap = SR.KAP.map(function (K) { var k = S.kap[K.id]; return k ? K.id + ':' + (k.fertig ? 100 : Math.min(99, Math.round(k.i / K.s.length * 100))) + ':' + SR.sterne(K.id) + ':' + SR.kapPunkte(K.id) : ''; }).filter(Boolean).join(',');
    var e = Object.keys(S.erst).map(function (x) { return x + ':' + S.erst[x]; }).join(','), d = { name: S.name || 'ohne Name', score: Math.min(99999, SR.punkte()), kap: kap, lv: S.stufe, t: Date.now(), erst: e.slice(0, 2400), kalt: Object.keys(S.kalt).length, kd: Object.keys(S.kalt).map(function (x) { return x + '-' + (S.kalt[x].p || 0); }).join('.') };
    if (S.tage.length) d.d = S.tage.slice(-30); if (S.w.length) d.w = S.w.slice(-14); if (S.h.length) d.h = S.h.slice(-10); if (S.rd && S.rd.sent >= 0) d.r = { id: S.rd.id, k: S.rd.sent, ok: !!S.rd.lastOk, a: String(S.rd.a), n: S.rd.n, c: S.rd.c, p: S.rd.p, z: S.rd.zw === undefined ? -1 : S.rd.zw }; return mehr(S, d);
  }
  var gesendet = 0; function senden() { if (!code) return Promise.resolve(); gesendet = Date.now(); return NET.putPlayer(code, stand()); }
  function setzeOpen(m) { if (!m) return; if (m.kurs && m.kurs !== SR.S.kurs) { SR.S.kurs = m.kurs; } var o = m.open || {}, alt = JSON.stringify([open, aus]); open = o; aus = m.aus || {}; SR.S.frei = { c: code, o: o, a: aus }; pruefeOrt(); if (alt !== JSON.stringify([o, aus])) { if (SR.wo && SR.wo() === 'akte' && !SR.duellZu && !document.body.classList.contains('im-labor')) SR.akte(); if (SR.wdhMal) SR.wdhMal(); } }
  // Sperrt die Lehrkraft etwas, das gerade läuft, darf das Kind das Labor noch zu Ende spielen. Erst dann geht es zur Fallakte.
  var gewarnt = '';
  function pruefeOrt() {
    var o = SR.ort, v, im = document.body.classList.contains('im-labor'); if (!o || SR.halt || !code) { return; }
    function sanft(t) { if (gewarnt !== t) { gewarnt = t; SR.hinweis(t, 7000); } }
    if (SR.wieder && SR.raum.zu(SR.teil)) { sanft('Deine Lehrkraft hat dieses Labor gesperrt. Mach es noch fertig, danach ist es zu.'); return; }
    if (o.k === 'duell' || o.k === 'kalt') { if (!SR.raum.zu(o.k)) return; if (SR.duellZu) SR.duellZu(); else SR.akte(); SR.zettel('Gerade gesperrt', o.k === 'duell' ? 'Das Duell ist zu Ende' : 'Kalte Fälle', 'Das hat deine Lehrkraft gerade ausgeschaltet. Such dir etwas anderes aus.'); return; }
    v = +(open && open[o.k]) || 0; if (v && !(v === 3 && SR.nochmal)) { gewarnt = ''; return; } if (im) { sanft('Deine Lehrkraft macht gleich etwas mit euch. Spiel dieses Labor noch zu Ende.'); return; } gewarnt = ''; SR.akte(); SR.zettel('Gerade gesperrt', SR.kap(o.k).n, 'Deine Lehrkraft hat dieses Kapitel gerade gesperrt. Dein Stand ist gesichert.');
  }
  function takt() {
    if (!code) { if (wunsch && nr++ % 5 === 0 && !document.hidden) verbinden(wunsch).then(function (r) { if (r === 'gibtsnicht') { wunsch = ''; SR.S.code = ''; SR.sichern(); SR.hinweis('Den Raum gibt es nicht mehr. Du ermittelst allein weiter.'); if (SR.wo() === 'akte') SR.akte(); } if (r === 'ok') { SR.hinweis('Verbunden mit deiner Klasse.'); if (SR.wo() === 'akte') SR.akte(); } }); return; }
    if (document.hidden) return; var s = ++nr; if (SR.S.rd && SR.S.rd.dirty) nachsenden(); if (SR.S.berichtOffen) berichtSenden(); texteSenden(); if (SR.ort && Date.now() - gesendet > 25000) senden().catch(function () {});
    NET.getMeta(code).then(function (m) { if (s < nrOk) return; nrOk = s; fehl = 0; R.netz(true); if (!m) { R.zu(); SR.hinweis('Der Raum ist geschlossen. Dein Spielstand bleibt auf diesem Gerät.'); code = ''; SR.S.code = ''; SR.sichern(); open = null; if (SR.wo() === 'akte') SR.akte(); return; } setzeOpen(m); R.zeige(m.r || null); }, function () { if (++fehl >= 2) R.netz(false); });
  }
  function verbinden(c) { return NET.join().then(function () { return NET.getMeta(c); }).then(function (m) { if (!m) return 'gibtsnicht'; code = c; wunsch = ''; SR.S.code = c; setzeOpen(m); if (SR.S.berichtFertig && SR.S.berichtRaum !== c) SR.S.berichtOffen = 1; SR.sichern(); senden().catch(function () {}); berichtSenden(); holeBonus(); return 'ok'; }, function () { wunsch = c; return 'offline'; }); }
  // Eigene Antworten auf die Leitfragen: warten in S.texte, bis sie angekommen sind
  var tLauf = false; function texteSenden() { var S = SR.S, c = code, l = Object.keys(S.texte || {}), n; if (!c || !l.length || tLauf) return; n = l[0]; tLauf = true; var was = S.texte[n]; NET.putText(c, n, was).then(function () { tLauf = false; if (S.texte[n] === was) delete S.texte[n]; SR.sichern(); texteSenden(); }, function () { tLauf = false; }); }
  // Der Bericht bleibt vorgemerkt, bis er wirklich angekommen ist
  function berichtSenden() { var S = SR.S, c = code; if (!c || !S.berichtOffen || !S.bericht || schickt) return; schickt = true; NET.putText(c, 'bericht', (S.privat ? '§' : '') + S.bericht.slice(0, 690)).then(function () { schickt = false; S.berichtOffen = 0; S.berichtRaum = c; SR.sichern(); }, function () { schickt = false; }); }
  // Die Lehrkraft hat den Stand eines früheren Geräts übertragen. Es zählt immer, was mehr ist.
  function uebernehmen(u) {
    var S = SR.S; if (!u || !u.ts || S.ueb === u.ts) return false; S.ueb = u.ts;
    String(u.kap || '').split(',').forEach(function (x) {
      var t = x.split(':'), K = SR.kap(t[0]), k, bis; if (!K) return; k = SR.kapStand(K.id); k.alt = Math.max(k.alt || 0, +t[3] || 0); if (k.fertig) return;
      bis = +t[1] >= 100 ? K.s.length : Math.round(+t[1] * K.s.length / 100); if (bis <= k.i) return; k.i = bis; if (+t[1] >= 100) { k.fertig = true; k.st = Math.max(k.st || 0, +t[2] || 1); (SR.k(SR.LEXK[K.id]) || []).forEach(function (w) { S.lex[w] = 1; }); }
      K.s.slice(0, bis).forEach(function (q) { var o; if (q.beweis) S.bew[q.beweis] = 1; if (q.these) S.thes[q.these] = S.thes[q.these] || 1; if (q.weg) S.thes[q.weg] = 2; if (q.labor) { k.lab = k.lab || {}; k.lab[q.labor] = 1; } if (q.wahl && k.ant[q.wahl] === undefined && (!q.nur || q.nur === S.kurs)) { o = SR.k(q.o); k.ant[q.wahl] = Math.max(0, o.map(function (y) { return !!y[2]; }).indexOf(true)); } });
    });
    String(u.erst || '').split(',').forEach(function (x) { var i = x.lastIndexOf(':'), id = x.slice(0, i); if (i > 0 && S.erst[id] === undefined) { S.erst[id] = +x.slice(i + 1) ? 1 : 0; if (u.fa && u.fa[id]) S.fa[id] = String(u.fa[id]); } });
    [['zt', 60], ['tp', 1]].forEach(function (z) { String(u[z[0]] || '').split('.').forEach(function (x) { var t = x.split('-'); if (t[0]) S[z[0]][t[0]] = (S[z[0]][t[0]] || 0) + (+t[1] || 0) * z[1]; }); }); String(u.rq || '').split(',').forEach(function (x) { var i = x.lastIndexOf(':'); if (i > 0 && S.rq[x.slice(0, i)] === undefined) S.rq[x.slice(0, i)] = +x.slice(i + 1) ? 1 : 0; });
    (u.d || []).forEach(function (t, i) { if (S.tage.indexOf(t) < 0) S.tage.push(t); S.tm[t] = (S.tm[t] || 0) + (+(u.dm || [])[i] || 0) * 60; }); S.tage.sort(); (u.h || []).forEach(function (r) { if (!S.h.some(function (y) { return y.id === r.id; })) S.h.push(r); }); S.h.sort(function (a, b) { return a.id - b.id; }); (u.w || []).forEach(function (r) { if (!S.w.some(function (y) { return y.m === r.m; })) S.w.push(r); });
    String(u.lz || '').split('.').forEach(function (x) { var t = x.split('-'), z; if (!t[0]) return; z = S.lz[t[0]] = S.lz[t[0]] || { n: 0, s: 0, b: 0 }; z.n += +t[1] || 0; z.s += (+t[2] || 0) * 60; z.b = Math.max(z.b, +t[3] || 0); });
    String(u.kd || '').split('.').forEach(function (x) { var t = x.split('-'), a = S.kalt[t[0]]; if (t[0] && (!a || a.p < +t[1])) S.kalt[t[0]] = { p: +t[1] || 0, t: Date.now() }; }); if (u.lv) S.stufe = +u.lv; if (+u.hn) S.nah = Math.max(S.nah || 0, +u.hn); return true;
  }
  function brief(titel, text) { SR.fenster('<div class="fe"><div class="anhaenger"><span class="nr">Post von deiner Lehrkraft</span><h2>' + titel + '</h2><p>' + SR.esc(text || '') + '</p></div><button type="button" class="knopf zu" data-w="">Danke</button><button type="button" class="knopf zwei zu" data-w="hilfe">Ich brauche dabei Hilfe</button></div>').then(function (w) { if (w === 'hilfe') { SR.raum.hand(true); SR.hinweis('Deine Lehrkraft sieht jetzt, dass du Hilfe möchtest. Sonst niemand.', 5000); } }); }
  // Die Lehrkraft bittet um einen anderen Decknamen (unpassend oder doppelt vergeben)
  var nnOffen = 0; function neuerName(n) {
    var S = SR.S; if (!n || !n.ts || S.nameTs === n.ts || nnOffen === n.ts) return; if (n.alt && n.alt !== S.name) { S.nameTs = n.ts; return; } nnOffen = n.ts;
    SR.fenster('<div class="fe"><div class="anhaenger"><span class="nr">Bitte deiner Lehrkraft</span><h2>Such dir einen neuen Decknamen aus</h2><p>' + (n.g === 'doppelt' ? 'Den Namen „' + SR.esc(S.name) + '“ gibt es in deiner Klasse schon.' : '„' + SR.esc(S.name) + '“ passt hier nicht.') + ' Deine Punkte bleiben erhalten.</p><div class="feld" style="margin-top:12px"><input type="text" id="nn-feld" maxlength="16" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Neuer Deckname" placeholder="kein echter Name" style="color:var(--tinte);background:#fff"></div><button type="button" class="wort" id="nn-idee" style="margin-top:8px">Schlag mir einen vor</button><p class="fehler" id="nn-f" style="color:#a11a3b"></p></div><button type="button" class="knopf" id="nn-ok">So heiße ich jetzt</button></div>', function (f, zu) {
      f.querySelector('#nn-idee').addEventListener('click', function (e) { e.stopPropagation(); f.querySelector('#nn-feld').value = SR.nameIdee(); SR.klang('tipp'); });
      f.querySelector('#nn-ok').addEventListener('click', function () { var v = f.querySelector('#nn-feld').value.trim().replace(/\s+/g, ' ').slice(0, 16), alt = S.name; if (!v || v.toLowerCase() === alt.toLowerCase()) { f.querySelector('#nn-f').textContent = 'Trag einen anderen Namen ein.'; return; } if (!SR.nameTaugt(v)) { f.querySelector('#nn-f').textContent = SR.NAMENEIN; return; } if (SR.gibt(v)) { f.querySelector('#nn-f').textContent = 'So heißt auf diesem Gerät schon jemand.'; return; } SR.klang('tipp'); S.name = v; S.nameTs = n.ts; SR.sichern(); senden().catch(function () {}); zu(); if (SR.wo() === 'akte') SR.akte(); });
    });
  }
  function holeBonus() { if (!code) return; NET.myBonus(code).then(function (b) { if (b) { if (b.nah && SR.S.nah && b.nah >= SR.S.nah) { SR.S.nah = 0; SR.sichern(); if (SR.handZeigen) SR.handZeigen(); } neuerName(b.name); if (b.post && b.post.t && SR.S.postT !== b.post.t) { SR.S.postT = b.post.t; SR.sichern(); brief('Eine Nachricht für dich', b.post.c); } } if (b && uebernehmen(b.stand)) { SR.sichern(); SR.fenster('<div class="fe"><div class="anhaenger"><span class="nr">Gefunden</span><h2>Deine Fallakte ist wieder da</h2><p>' + SR.punkte() + ' Punkte und alle gelösten Kapitel sind zurück.</p></div><button type="button" class="knopf zu">Weiter ermitteln</button></div>').then(function () { if (!document.body.classList.contains('im-labor')) SR.akte(); }); } b = b && b.bericht; if (!b) return; var neu = JSON.stringify(b) !== JSON.stringify(SR.S.bonus || null); SR.S.bonus = b; if (neu) { SR.sichern(); brief(b.p ? '+' + b.p + ' Punkte für deinen Bericht' : 'Rückmeldung zu deinem Bericht', b.c); } }, function () {}); }
  SR.raum = {
    code: function () { return code; }, bonus: function () { return (SR.S.bonus && SR.S.bonus.p) || 0; },
    // 0 gesperrt, 1 bis zum Stopp, 2 offen. Die Lehrkraft kann auch 3 setzen: offen, bis das Kind das Kapitel gelöst hat.
    // Ohne Netz gilt die letzte bekannte Freigabe. Ist keine bekannt, bleibt Gelöstes offen.
    offen: function (k) { var g = (SR.S.kap[k] || {}).fertig, f = SR.S.frei, o = code ? open : wunsch ? (f && f.c === wunsch ? f.o : null) : 0, v; if (o === 0) return 2; if (!o) return !code && (g || k === 'k1') ? 2 : 0; v = +o[k] || 0; return v === 3 ? (g ? 0 : 2) : v; },
    einmal: function (k) { var f = SR.S.frei, o = code ? open : wunsch && f && f.c === wunsch ? f.o : null; return !!o && +o[k] === 3; },
    // Darf das Kind Labore dieses Kapitels wiederholen?
    wieder: function (k) { var f = SR.S.frei, a = code ? aus : wunsch && f && f.c === wunsch ? f.a || {} : {}; return !this.einmal(k) && !a.wdh; },
    // Ist ein Teil ausgeschaltet? t = 'kalt', 'duell' oder der Name eines Labors (dann geht es ums Wiederholen)
    zu: function (t) { var f = SR.S.frei, a = code ? aus : wunsch && f && f.c === wunsch ? f.a || {} : {}; return !!(a[t] || (SR.LAB[t] && a.wdh)); },
    // 1 = bis zum ersten Versuch, 4 = bis zum zweiten. nr = der wievielte Stopp im Kapitel
    amStopp: function (k, nr) { var v = this.offen(k); return !!code && (v === 1 || v === 4 && nr > 1); },
    warteAufStopp: function (k, lebt, nr) { return new Promise(function (r) { var i = setInterval(function () { if (!lebt()) { clearInterval(i); return; } if (!SR.raum.amStopp(k, nr)) { clearInterval(i); SR.klang('fund'); r(); } }, 500); }); },
    melden: function () { if (!code) return; clearTimeout(sendT); sendT = setTimeout(function () { senden().catch(function () {}); }, 1500); },
    beitreten: function (name, c) { if (SR.S.code && SR.S.code !== c) { SR.S.rd = null; SR.S.bonus = null; SR.S.ueb = 0; } SR.S.name = name; return verbinden(c); },
    verlassen: function () { code = ''; wunsch = ''; open = null; SR.S.code = ''; }, vergessen: function () { if (NET.forget) NET.forget(); code = ''; wunsch = ''; },
    start: function () { if (!NET.on) return; setInterval(takt, 2200); setInterval(holeBonus, 20000); },
    hand: function (an) { SR.S.hand = an ? Date.now() : 0; senden().catch(function () {}); },
    // „Die Geschichte geht mir nah“: Der Zeitpunkt bleibt gespeichert und wird mitgeschickt, bis die Lehrkraft „Erledigt“ tippt oder das Kind es zurücknimmt
    nah: function (an) { SR.S.nah = an ? Date.now() : 0; SR.sichern(); senden().catch(function () {}); },
    text: function (n, t) { SR.S.texte = SR.S.texte || {}; SR.S.texte[n] = (SR.S.privat ? '§' : '') + String(t).slice(0, 690); SR.sichern(); texteSenden(); },
    bericht: function () { SR.S.berichtOffen = 1; SR.sichern(); berichtSenden(); }
  };

  /* ----- Klassenrunde: alle bekommen dieselbe Aufgabe und geben einmal ab. Tempo zählt nicht. ----- */
  var TK = {}, el = null, sicht = '', auto = null; (window.SAEURE_TASKS || []).forEach(function (t) { TK[t.id] = t; });
  function nachsenden() { var d = SR.S.rd; if (!d || !d.dirty || !code) return; var w = d.id + ':' + d.sent; senden().then(function () { if (SR.S.rd && w === SR.S.rd.id + ':' + SR.S.rd.sent) { SR.S.rd.dirty = false; try { localStorage.setItem('saeurerest-v1', JSON.stringify(SR.S)); } catch (e) {} var x = el && el.querySelector('#rd-wart'); if (x) x.textContent = 'Abgegeben'; } }, function () {}); }
  function sicher() { try { localStorage.setItem('saeurerest-v1', JSON.stringify(SR.S)); } catch (e) {} }
  function schirm(h) { if (!el) { el = SR.el('<section class="schirm an rollt" id="runde" aria-live="polite"></section>'); document.body.appendChild(el); SR.stille(); } SR.halt = true; el.innerHTML = '<div class="rd">' + h + '<p class="rd-netz" hidden>Keine Verbindung. Prüf dein WLAN oder melde dich bei deiner Lehrkraft.</p></div>'; el.scrollTop = 0; return el; }
  function kopf(r) { return '<div class="rd-k"><span>Klassenrunde</span><span>Aufgabe ' + (r.k + 1) + ' von ' + r.tasks.length + '</span>' + (SR.S.rd.shown ? '<b>' + SR.S.rd.shown + ' richtig</b>' : '') + '</div>'; }
  function name(t) { return t.typ === 'salz' ? t.m + t.r : t.typ === 'skala' ? t.lsg : t.opts[0]; }
  var METALLE = ['Natrium', 'Magnesium', 'Calcium', 'Zink'], RESTE = ['chlorid', 'sulfat', 'nitrat'];
  var R = {
    netz: function (ok) { var n = el && el.querySelector('.rd-netz'); if (n) n.hidden = ok; },
    zu: function () { if (el) { el.remove(); el = null; } sicht = ''; auto = null; SR.halt = false; },
    zeige: function (r) {
      var S = SR.S; if (!r) { if (el) R.zu(); return; }
      if (!S.rd || S.rd.id !== r.id) { S.rd = { id: r.id, sent: -1, n: 0, c: 0, p: 0, shown: 0, lastOk: false, a: '', weg: false, dirty: false }; sicher(); sicht = ''; } if (S.rd.weg) return;
      var v = r.id + ':' + r.k + ':' + r.st + ':' + (S.rd.sent >= r.k) + (S.rd.zw === r.k); if (v === sicht && el) return; sicht = v; var t = TK[r.tasks[r.k]];
      if (r.st === 'end') return R.ende(r); if (!t) { schirm(kopf(r) + '<h2>Diese Aufgabe kennt dein Gerät noch nicht.</h2><p>Lade die Seite neu.</p>'); return; }
      // v = Verteilung steht vorn, die Kinder reden miteinander. z = noch einmal abstimmen, mit der ersten Antwort als Vorgabe
      if (r.st === 'v') { if (S.rd.sent < r.k && auto && auto.k === r.k) { var y = auto.f(); if (y) { R.merke(r, y[0], y[1]); nachsenden(); } } auto = null; return R.reden(r, t); }
      if (r.st === 'z') { if (S.rd.zw === r.k) return R.warte(r); SR.klang('fund'); return R.frage(r, t, true); }
      if (r.st === 'a') { if (S.rd.sent < r.k && auto && auto.k === r.k) { var x = auto.f(); if (x) { R.merke(r, x[0], x[1]); nachsenden(); } } auto = null; return R.loesung(r, t); }
      auto = null; if (S.rd.sent >= r.k) return R.warte(r); SR.klang('fund'); R.frage(r, t);
    },
    reden: function (r, t) { var d = SR.S.rd, da = d.sent >= r.k; SR.klang('nachricht'); schirm(kopf(r) + '<h2>Schau nach vorn und rede mit deinem Nachbarn</h2>' + (da ? '<p>Deine Antwort: <b>' + (t.typ === 'wahl' ? SR.tx(t.opts[+d.a]) : (t.typ === 'skala' ? 'pH ' : '') + SR.esc(d.a)) + '</b></p>' : '') + '<p>Warum hast du dich so entschieden? Überzeugt euch gegenseitig. Danach stimmt ihr noch einmal ab.</p>'); },
    frage: function (r, t, nochmal) {
      var w = null, w2 = null, alt = nochmal && SR.S.rd.sent === r.k ? SR.S.rd.a : null, h = kopf(r) + (nochmal ? '<p class="leise">Zweite Abstimmung: Bleibst du dabei, oder änderst du?</p>' : '') + '<h2>' + SR.tx(t.text) + '</h2>', e, los, i;
      if (t.typ === 'wahl') h += window.SAEURE_ORDER(r.id, r.k).map(function (j) { return '<button type="button" class="antw" data-j="' + j + '"><span>' + SR.tx(t.opts[j]) + '</span></button>'; }).join('');
      if (t.typ === 'skala') { h += '<div class="skala">'; for (i = 0; i <= 14; i++) h += '<b data-j="' + i + '" style="background:' + SR.farbe.css(i, 'universal') + '">' + i + '</b>'; h += '</div><div class="rd-s"><span>sauer</span><span>neutral</span><span>alkalisch</span></div>'; }
      if (t.typ === 'salz') h += '<div class="rd-z"><div data-a="m">' + METALLE.map(function (x) { return '<button type="button" data-j="' + x + '">' + x + '</button>'; }).join('') + '</div><div data-a="r">' + RESTE.map(function (x) { return '<button type="button" data-j="' + x + '">' + x + '</button>'; }).join('') + '</div></div><p class="rd-name">&nbsp;</p>';
      e = schirm(h + '<button type="button" class="knopf rot los" disabled>Abgeben</button><p class="leise">Du kannst einmal abgeben. Tempo bringt keine Punkte.</p>'); los = e.querySelector('.los');
      function richtig() { return t.typ === 'wahl' ? w === '0' : t.typ === 'skala' ? Math.abs(+w - t.ph) <= t.tol : w === t.m && w2 === t.r; } function wert() { return t.typ === 'salz' ? w + w2 : w; }
      if (alt !== null) setTimeout(function () { if (t.typ === 'salz') METALLE.forEach(function (x) { if (alt.indexOf(x) === 0) { var y = e.querySelector('[data-a="m"] [data-j="' + x + '"]'), q = e.querySelector('[data-a="r"] [data-j="' + alt.slice(x.length) + '"]'); if (y) y.click(); if (q) q.click(); } }); else { var b = e.querySelector('[data-j="' + alt + '"]'); if (b) b.click(); } }, 0);
      e.onclick = function (ev) {
        var b = ev.target.closest('[data-j]'); if (b) { SR.klang('tipp'); if (t.typ === 'salz') { if (b.parentNode.dataset.a === 'm') w = b.dataset.j; else w2 = b.dataset.j; [].forEach.call(b.parentNode.children, function (x) { x.classList.toggle('an', x === b); }); e.querySelector('.rd-name').textContent = (w || '…') + (w2 || ' …'); los.disabled = !(w && w2); } else { w = b.dataset.j; [].forEach.call(e.querySelectorAll('[data-j]'), function (x) { x.classList.toggle('an', x === b); }); los.disabled = false; } }
        if (ev.target.closest('.los') && !los.disabled) { auto = null; R.merke(r, richtig(), wert(), nochmal); sicht = r.id + ':' + r.k + ':' + r.st + ':true' + (SR.S.rd.zw === r.k); R.warte(r); nachsenden(); }
      };
      auto = { k: r.k, f: function () { return w === null || (t.typ === 'salz' && !w2) ? null : [richtig(), wert()]; } };
    },
    merke: function (r, ok, a, nochmal) { var d = SR.S.rd, ta = r.tasks[r.k]; if (nochmal) d.zw = r.k; else d.e1 = { k: r.k, ok: ok }; SR.S.wt[ta] = Date.now(); if (d.sent === r.k) { d.n--; if (d.lastOk) { d.c--; d.p -= 100; } } delete SR.S.rq[ta]; SR.S.rq[ta] = ok ? 1 : 0; d.sent = r.k; d.n++; d.lastOk = ok; d.a = a; if (ok) { d.c++; d.p += 100; SR.heute(); } d.dirty = true; sicher(); },
    warte: function (r) { schirm(kopf(r) + '<h2 id="rd-wart">' + (SR.S.rd.dirty ? 'Wird gesendet …' : 'Abgegeben') + '</h2><p>Gleich siehst du die Lösung. Schau nach vorn.</p>'); },
    // Für alle derselbe Klang und dieselbe Überschrift. Ob man richtig lag, steht klein darunter und nur auf dem eigenen Gerät.
    loesung: function (r, t) {
      var d = SR.S.rd, da = d.sent >= r.k, ok = da && d.lastOk, m = ''; d.shown = d.c; sicher(); SR.klang('dreh');
      if (da && !ok) { if (t.typ === 'wahl') m = 'Du hattest: ' + SR.tx(t.opts[+d.a]).replace(/\.$/, '') + '. ' + SR.tx((t.fehl || [])[+d.a - 1] || ''); else m = 'Du hattest: ' + (t.typ === 'skala' ? 'pH ' : '') + SR.esc(d.a) + '.'; }
      // Die erste Antwort nicht verschlucken: Wer sich hat umstimmen lassen, erfährt es leise
      var e1 = d.e1 && d.e1.k === r.k ? d.e1.ok : null; if (da && !ok && e1) m = '<b>Deine erste Antwort war richtig.</b> Trau ihr beim nächsten Mal ruhig.';
      schirm(kopf(r) + '<h2>Lösung: ' + SR.tx(name(t)) + '</h2><p>' + (ok ? e1 === false ? '<b>Erst anders, dann richtig.</b> Das Gespräch hat sich gelohnt.' : 'Das hattest du auch.' : da ? m : d.n ? 'Diesmal hast du nicht abgegeben.' : 'Du bist neu dabei. Gleich geht es für dich los.') + '</p><div class="buch" style="max-width:none"><h3>Darum</h3><p>' + SR.tx(t.warum) + '</p></div>');
    },
    ende: function (r) {
      var S = SR.S, d = S.rd, n = r.tasks.length, l = S.rdLetzt, h; d.shown = d.c; if (!d.done && d.n) { d.done = true; S.rp = (S.rp || 0) + d.c * 10; d.vor = l || null; S.rdLetzt = { c: d.c, n: n }; S.h = S.h.filter(function (x) { return x.id !== r.id; }); S.h.push({ id: r.id, c: d.c, n: n }); S.h = S.h.slice(-10); SR.sichern(); }
      // Oben steht für alle dasselbe: das Ergebnis der Klasse. Das eigene steht klein darunter, mit einem nächsten Schritt.
      var kz = {}, kap, lab; r.tasks.forEach(function (x) { if (S.rq[x] === 0 && TK[x]) kz[TK[x].k] = (kz[TK[x].k] || 0) + 1; }); kap = Object.keys(kz).sort(function (a, b) { return kz[b] - kz[a]; })[0]; kap = kap && SR.KAP[kap - 1]; lab = kap && kap.s.filter(function (x) { return x.labor === kap.kern; })[0];
      h = '<div class="rd-k"><span>Klassenrunde beendet</span></div><h2>' + (r.sum && r.sum.n ? 'Eure Klasse: ' + r.sum.c + ' von ' + r.sum.n + ' richtig' : 'Geschafft, das war die Runde') + '</h2>';
      if (d.n) h += '<p>' + (d.c ? 'Du: <b>' + d.c + ' von ' + n + '</b>, das sind +' + d.c * 10 + ' Punkte. ' : 'Dir lag diesmal keine davon. ') + (d.vor && d.vor.n && d.c / n > d.vor.c / d.vor.n ? '<b>Du hast dich verbessert!</b>' : d.c < n / 2 ? 'Solche Fragen begegnen dir im Fall wieder. Dann kennst du sie schon.' : d.c === n ? 'Alles richtig!' : '') + '</p>'; if (d.c === n) SR.klang('sieg');
      if (d.n && d.c < n && lab) h += '<p class="rd-w"><b>Das hilft dir jetzt am meisten:</b> „' + SR.esc(SR.k(lab.n)) + '“ in Kapitel ' + (SR.KAP.indexOf(kap) + 1) + '.</p>';
      if (r.top && r.top.length) h += '<div class="rd-t">' + r.top.map(function (x) { return '<p><b>' + x.r + '.</b> ' + SR.esc(x.n) + ' <span>' + x.c + ' richtig</span></p>'; }).join('') + '</div>'; if (r.up && r.up.length) h += '<p>Größte Steigerung: <b>' + r.up.map(function (x) { return SR.esc(x.n); }).join(', ') + '</b></p>';
      schirm(h + '<button type="button" class="knopf fort">Zurück zum Fall</button>').onclick = function (e) { if (e.target.closest('.fort')) { SR.klang('tipp'); d.weg = true; sicher(); R.zu(); } };
    }
  };
  SR.raumTest = R;
})();
