// Der Fall-Chat: spielt die Schritte eines Kapitels ab. Schon Gelesenes erscheint beim Wiederkommen sofort.
window.SR = window.SR || {};
(function () {
  'use strict';
  var $ = SR.$, Z = SR.ZEICHEN, lauf = 0;
  var GHS = {
    aetzend: '<path d="M22 37h18l6-9M22 37v5h26M40 37l7-8" /><path d="M20 20l12 7M24 16l12 7" stroke-width="4"/><circle cx="35" cy="30" r="1.8" fill="#1c0f24"/><circle cx="38" cy="33" r="1.6" fill="#1c0f24"/>',
    flamme: '<path d="M32 15c2 6 9 9 9 17a9 9 0 0 1-18 0c0-4 2-6 4-9 0 3 1 4 2 5 2-3 1-8 3-13zM22 46h20" fill="#1c0f24"/>',
    umwelt: '<path d="M16 42h30M22 42V24M22 30l-6-5M22 27l6-6M22 24l-4-6" /><path d="M31 37c4-5 11-5 15 0-4 4-11 4-15 0zM46 37l4-3v6z" fill="#1c0f24"/>'
  };
  SR.ghs = function (n) { return '<svg class="ghs" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 3l29 29-29 29L3 32z" fill="#fff" stroke="#e0182d" stroke-width="5"/><g fill="none" stroke="#1c0f24" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' + GHS[n] + '</g></svg>'; };

  function strom() { return $('strom'); }
  function runter(weich) { var s = strom(); if (!s) return; requestAnimationFrame(function () { s.scrollTo({ top: s.scrollHeight, behavior: weich && !SR.ruhig && !SR.schnell ? 'smooth' : 'auto' }); }); }
  function dazu(html, sofort) { var e = typeof html === 'string' ? SR.el(html) : html; strom().appendChild(e); runter(!sofort); return e; }
  function welle() { var s = ''; for (var i = 0; i < 26; i++) s += '<i style="height:' + (18 + Math.round(Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)) * 78)) + '%"></i>'; return '<div class="welle">' + s + '</div>'; }
  var zuletzt = null, stick = false;   // stick: Hellwigs Aufkleber kommt einmal je Kapitel
  function blase(wer, text, sofort, ton) {
    var p = SR.WER[wer], folgt = zuletzt === wer; zuletzt = wer;
    var e = dazu('<div class="zeile ' + wer + (folgt ? ' folgt' : '') + '"><div class="kopf" style="background-image:url(img/' + wer + '.jpg)"></div><div class="blase">' + (folgt ? '' : '<span class="wer">' + p.n + '</span>') + (ton ? sprach(ton) : '') + '<p>' + SR.tx(text) + '</p>' + (ton ? '' : '<button type="button" class="vor" aria-label="Vorlesen">' + Z.ton + '</button>') + '</div></div>', sofort);
    var v = e.querySelector('.vor'); if (v) v.addEventListener('click', function () { SR.lies(text, wer, v); });
    if (ton) hoer(e, ton, text, wer); return e;
  }
  function sprach() { return '<div class="sprach"><button type="button" aria-label="Sprachnachricht abspielen">' + Z.abspielen + '</button>' + welle() + '</div>'; }
  function hoer(e, ton, text, wer) { var b = e.querySelector('.sprach button'); b.addEventListener('click', function () { SR.spiel(ton, text, wer, b); }); }
  function ich(text, falsch, sofort) { zuletzt = null; return dazu('<div class="zeile ich' + (falsch ? ' falschw' : '') + '"><div class="blase"><p>' + SR.tx(text) + '</p></div></div>', sofort); }

  // Kurze Pause zwischen den Nachrichten. Antippen überspringt sie.
  var ueber = null;
  function pause(ms, id, lesen) { return new Promise(function (r) { if (SR.schnell) ms = 1; var t = setTimeout(fertig, ms), k = $('ch-weiter'); function fertig() { clearTimeout(t); if (ueber === fertig) { ueber = null; k.hidden = true; } if (id === lauf) r(); } ueber = fertig; k.hidden = !lesen; }); }
  // Zeit zum Lesen je nach Hilfe-Stufe. Mit „Weiter“ oder einem Tipp in den Chat geht es sofort weiter.
  function lesezeit(t) { return SR.S.tempo === 'tipp' || (SR.S.tempo !== 'auto' && SR.S.stufe === 1) ? 6e5 : Math.max(1200, Math.min(12000, SR.klar(t).length * [70, 80, 66, 52][SR.S.stufe])); }
  // Wartet, bis der Text gelesen ist. Wird er vorgelesen, wartet es auf das Ende der Stimme.
  function lesen(t, c, stimme) { var p = pause(stimme ? Math.max(4000, Math.min(6e5, lesezeit(t) * 2.4)) : lesezeit(t), c.id, true), meine = ueber; if (stimme) stimme.then(function () { setTimeout(function () { if (ueber === meine && meine) meine(); }, 400); }); return p; }
  function tippen(wer) { var folgt = zuletzt === wer; return dazu('<div class="zeile ' + wer + (folgt ? ' folgt' : '') + '" data-tippt="1"><div class="kopf" style="background-image:url(img/' + wer + '.jpg)"></div><div class="blase"><div class="tippt"><i></i><i></i><i></i></div></div></div>'); }

  // Doppeltipp-Schutz: Erscheint eine Auswahl, zählt ein Tippen erst nach einer halben Sekunde. Wer weiter trommelt, wartet weiter.
  var schutz = 0; SR.schuetze = function (ms, was) { var fe = was || document.querySelector('#labor.an') || $('antwort'); SR.frageT = Date.now(); SR.frageMin = Math.max(1500, Math.min(4000, (fe ? fe.textContent.length : 0) * 11)); schutz = SR.test || SR.schnell ? 0 : Date.now() + (ms || 550); };
  document.addEventListener('click', function (e) { if (Date.now() >= schutz || !e.target.closest || !e.target.closest('#antwort .antw, #antwort .knopf, #antwort .wk button, .lb-knoepfe.fragen .knopf, #fenster .antw, #fenster .wk button')) return; e.stopPropagation(); e.preventDefault(); schutz = Math.max(schutz, Date.now() + 320); }, true);
  // %N im Text wird zum Decknamen des Kindes
  function nm(t) { return String(t).replace(/%N/g, SR.S.name || 'Neue Hilfe'); } SR.nm = nm;
  // Lob nicht immer gleich anfangen lassen
  var LOB = ['Genau. ', '', 'Stimmt. ', 'So ist es. ', 'Richtig. ', '', 'Gut gesehen. '], lobN = 0; SR.lob = function (t) { return String(t).replace(/^(Genau|Richtig|Stimmt|Ja|So ist es)\. (?=[A-ZÄÖÜ{*])/, function () { return LOB[lobN++ % LOB.length]; }); };
  function antwort(html) { var a = $('antwort'); a.className = 'ch-antwort'; a.innerHTML = html || ''; if (/class="(antw|skala wk|rd-z wk)|data-w=/.test(html || '')) SR.schuetze(0, a); a.hidden = !html; strom().parentNode.classList.toggle('ohne', !html); if (html) runter(true); return a; }

  /* ----- Beweiswand: Auf breiten Bildschirmen hängen rechts die Frage und alle gesicherten Beweise ----- */
  var wandF = '';
  function wand(neu) {
    var w = $('ch-wand'), l = Object.keys(SR.BEW).filter(function (b) { return SR.S.bew[b]; }); if (!w) return;
    w.innerHTML = (wandF ? '<div class="wd-f"><span>Deine Frage</span><b>' + SR.esc(wandF) + '</b></div>' : '') + (l.length ? '<div class="wd-l">' + l.map(function (b, i) { var B = SR.BEW[b]; return '<button type="button" class="wd-p' + (b === neu ? ' neu' : '') + '" data-b="' + b + '" style="--w:' + [-3, 2.2, -1.4, 3, -2.4, 1.6][i % 6] + 'deg" aria-label="Beweis: ' + SR.esc(B.n) + '"><i style="background-image:url(img/' + B.f + '.jpg)"></i><b>' + SR.esc(B.n) + '</b></button>'; }).join('') + '</div>' : '');
  }
  $('ch-wand').addEventListener('click', function (e) { var b = e.target.closest('[data-b]'); if (b) SR.beweisZeigen(b.dataset.b); });
  /* ----- Die einzelnen Arten von Schritten ----- */
  var ART = {
    von: async function (s, c) { var t = nm(SR.k(s.t)); if (!c.sofort) { var e = tippen(s.von); await pause(Math.min(1100, 380 + t.length * 7), c.id); e.remove(); } var bl = blase(s.von, t, c.sofort, s.ton); if (!c.sofort) { SR.klang('nachricht'); await lesen(t, c, SR.S.vor ? (s.ton ? SR.spiel(s.ton, t, s.von, bl.querySelector('.sprach button')) : SR.lies(t, s.von)) : null); } },
    // Greift eine Vermutung von vorher wieder auf: § steht für die gewählte Antwort
    rueck: async function (s, c) { var rk = s.aus || c.kap, j = SR.kapStand(rk).ant[s.rueck], w = SR.kap(rk).s.filter(function (x) { return x.wahl === s.rueck; })[0]; if (j === undefined) return; if (!c.sofort) SR.zaehl[j === s.ok ? 'vm' : 'um']++; 
      var nam = function (n) { return SR.klar(SR.k(w.o)[n][0]).replace(/\.$/, ''); }, e = s.erst && SR.kapStand(s.erst[0]).ant[s.erst[1]], t = j === s.ok ? s.ja : s.nein;
      if (e !== undefined && s.sag) t = s.sag[e === s.ok ? (j === s.ok ? 0 : 2) : j === s.ok ? 1 : e === j ? 3 : 4];   // zwei Vermutungen aus verschiedenen Kapiteln
      await ART.von({ von: 'aydin', t: t.replace('‡', e === undefined ? '' : nam(e)).replace('§', nam(j)) }, c); },
    these: async function (s, c) {
      var t = SR.THESEN[s.these]; if (s.t) { await ART.von({ von: 'hellwig', t: s.t }, c); }
      SR.S.thes[s.these] = SR.S.thes[s.these] || 1; zuletzt = null;
      dazu('<div class="these strom-these" data-these="' + s.these + '"><b class="klein leise">Hellwig behauptet</b><br><q>' + SR.tx(t.q) + '</q></div>', c.sofort); if (!c.sofort) await lesen(t.q, c);
    },
    // Behauptung prüfen: Hat er recht? Und welche Beobachtung zeigt das? Drei wahre Sätze, nur einer passt.
    weg: async function (s, c) {
      var t = SR.THESEN[s.weg], id = 'weg-' + s.weg, e, st, stp = t.ja ? 'Stimmt!' : 'Widerlegt'; zuletzt = null;
      e = strom().lastElementChild; e = e && e.dataset.these === s.weg ? e : null; var gleich = !!e; if (gleich && c.sofort) { e.classList.add(t.ja ? 'ja' : 'weg'); e.insertAdjacentHTML('beforeend', '<span class="grund">' + SR.tx(t.g) + '</span>'); } if (!gleich) e = dazu('<div class="these strom-these' + (c.sofort ? t.ja ? ' ja' : ' weg' : '') + '"><b class="klein leise">Hellwig hat behauptet</b><br><q>' + SR.tx(t.q) + '</q>' + (c.sofort ? '<span class="grund">' + SR.tx(t.g) + '</span>' : '') + '</div>', c.sofort);
      if (!c.sofort && s.klar) { strom().appendChild(e); e.classList.add('weg'); e.insertAdjacentHTML('beforeend', '<span class="grund">' + SR.tx(t.g) + '</span>'); runter(true); await pause(700, c.id); }
      else if (!c.sofort) {
        var v = 0, ur = null, a = antwort('<p class="frage">' + (gleich ? 'Hat Hellwig recht?' : 'Hellwig behauptet: „' + SR.tx(t.q) + '“ Hat er recht?') + '</p>' + [['Ja, er hat recht.', 1], ['Nein, das stimmt nicht.', 0]].map(function (x) { return '<button type="button" class="antw" data-r="' + x[1] + '"' + (SR.test && x[1] === (t.ja ? 1 : 0) ? ' data-ok="1"' : '') + '><span>' + x[0] + '</span></button>'; }).join('')); if (SR.S.vor) SR.lies('Hellwig behauptet: ' + t.q + ' Hat er recht?', 'aydin');
        await new Promise(function (r) { a.onclick = function (ev) { var b = ev.target.closest('.antw'); if (!b || c.id !== lauf) return; a.onclick = null; ur = (b.dataset.r === '1') === !!t.ja; SR.merkeErst('ur-' + s.weg, ur, b.textContent); zuletzt = null; ich(b.textContent, !ur); SR.klang(ur ? 'ok' : 'nein'); if (ur) { var w0 = SR.werten(c.kap, 'ur-' + s.weg, 10, 0, 0), q0 = b.getBoundingClientRect(); if (w0.neu) SR.flug('+' + w0.neu, q0.left + q0.width / 2, q0.top); SR.kopfPunkte(); } antwort(''); r(); }; });
        if (c.id !== lauf) return; if (!ur) { await ART.von({ von: 'aydin', t: t.fa }, c); if (c.id !== lauf) return; }
        // Profi: erst selbst begründen, dann mit den drei Sätzen vergleichen
        if (SR.S.stufe === 3 && !SR.nochmal) { await gruende(s.weg, t, c); if (c.id !== lauf) return; }
        a = antwort('<p class="frage">Alle drei Sätze sind wahr. Welcher zeigt, dass er ' + (t.ja ? 'recht hat' : 'unrecht hat') + '?</p>' + SR.mischen([0, 1, 2]).map(function (j) { return '<button type="button" class="antw" data-j="' + j + '"' + (SR.test && !j ? ' data-ok="1"' : '') + '><span>' + SR.tx(t.bew[j]) + '</span></button>'; }).join('')); if (SR.S.vor) SR.lies('Alle drei Sätze sind wahr. Welcher passt als Beweis? ' + t.bew.join(' Oder: '), 'aydin');
        await new Promise(function (r) { a.onclick = function (ev) {
          var b = ev.target.closest('.antw'), j; if (!b || b.disabled || c.id !== lauf) return; j = +b.dataset.j; if (j) { SR.merkeErst(id, false, t.bew[j]); v++; b.disabled = true; b.classList.add('nein'); SR.klang('nein'); zuletzt = null; blase('aydin', t.nf[j - 1]); return; }
          a.onclick = null; SR.merkeErst(id, v === 0); if (!v && ur) SR.zaehl.wid++; b.classList.add('ok'); var w = SR.werten(c.kap, id, 20, v > 1 ? 9 : v), q = b.getBoundingClientRect(); if (w.neu) SR.flug('+' + w.neu, q.left + q.width / 2, q.top); SR.kopfPunkte(); SR.klang('ok'); setTimeout(r, SR.schnell ? 5 : 550);
        }; }); if (c.id !== lauf) return; if (SR.S.stufe === 3 && !SR.nochmal && SR.kapStand(c.kap).ant['wb-' + s.weg]) { await vergleiche(s.weg, c); if (c.id !== lauf) return; } antwort(''); strom().appendChild(e); e.classList.add(t.ja ? 'ja' : 'weg'); e.insertAdjacentHTML('beforeend', '<span class="grund">' + SR.tx(t.g) + '</span>'); runter(true); await pause(350, c.id);
      }
      SR.S.thes[s.weg] = 2; st = SR.el('<div class="stempel' + (t.ja ? ' gruen' : '') + '">' + stp + '</div>'); if (c.sofort) st.style.animation = 'none'; e.appendChild(st); if (!c.sofort) { SR.klang('stempel'); await pause(900, c.id); }
      zuletzt = null; if (!stick && !t.ja) { stick = true; dazu('<div class="zeile hellwig"><div class="kopf" style="background-image:url(img/hellwig.jpg)"></div><div class="aufkleber" role="img" aria-label="Hellwig fasst sich an die Stirn"></div></div>', c.sofort); zuletzt = 'hellwig'; if (!c.sofort) { SR.klang('nachricht'); await pause(1100, c.id); } }
      await ART.von({ von: 'hellwig', t: t.r }, c);
    },
    foto: async function (s, c) { zuletzt = null; s = Object.assign({}, s, { t: nm(s.t) }); var e = dazu('<div class="zeile ' + (s.von || '') + '"><div class="kopf" style="background-image:url(img/' + s.von + '.jpg)"></div><figure class="photo">' + (s.ausweis ? '<div class="aw-bild">' : '') + '<img src="img/' + s.foto + '.jpg" alt="' + SR.esc(SR.klar(s.t)) + '">' + (s.ausweis ? '<div class="aw-ecke">' + SR.abdruck(SR.S.name || 'x') + SR.esc(SR.S.name) + '</div></div>' : '') + '<span>' + SR.tx(s.t) + '</span></figure></div>', c.sofort); e.querySelector('img').onload = function () { runter(true); }; if (!c.sofort) { SR.klang('nachricht'); if (SR.S.vor) SR.lies(s.t, s.von); await pause(Math.max(1900, lesezeit(s.t)), c.id, true); } },
    // Etikett eines Gefahrstoffs zum Nachlesen
    etikett: async function (s, c) { var x = SR.ETIKETT[s.etikett]; zuletzt = null; dazu('<div class="etikett"><div class="et-k">' + SR.ghs('aetzend') + '<div><h3>' + x.n + '</h3><b>' + x.s + '</b><span>' + x.e + '</span></div></div>' + x.z.map(function (z) { return '<p>' + z + '</p>'; }).join('') + '</div>', c.sofort); if (!c.sofort) { SR.klang('nachricht'); await antippen('Gelesen', c); } },
    person: async function (s, c) {
      var p = SR.WER[s.person]; zuletzt = null; var e = dazu('<figure class="photo person"><img src="img/' + (s.bild || s.person) + '.jpg" alt="' + p.n + '"><div><b>' + p.n + '</b><span>' + SR.tx(p.r) + '</span></div></figure>', c.sofort); e.querySelector('img').onload = function () { runter(true); }; if (!c.sofort) { SR.klang('nachricht'); await pause(700, c.id); }
      if (s.ton) { blase(s.person, s.t, c.sofort, s.ton); if (!c.sofort) { SR.klang('nachricht'); await antippen('Weiter', c); } } else if (s.t) { e.querySelector('span').innerHTML += '<br>' + SR.tx(s.t); if (!c.sofort) await lesen(s.t, c, SR.S.vor ? SR.lies(s.t, 'aydin') : null); }
    },
    wort: async function (s, c) { var w = SR.LEX[s.wort]; SR.S.lex[s.wort] = 1; zuletzt = null; dazu('<div class="karte begriff"><span class="kl">Neues Wort</span><h3>' + SR.esc(w.a) + '</h3><p>' + SR.tx(w.t) + '</p></div>', c.sofort); if (!c.sofort) { if (SR.S.vor) SR.lies(w.a + '. ' + w.t, 'aydin'); await antippen('Verstanden', c); } },
    // Die Leitfrage des Kapitels. Der Merksatz am Ende ist die Antwort darauf.
    frage: async function (s, c) { var q = s.frage === 1 ? SR.kap(c.kap).frage : s.frage; zuletzt = null; wandF = q; wand(); dazu('<div class="karte leitf"><span class="kl">' + (SR.kap(c.kap).s.filter(function (x) { return x.frage && !x.wahl && !x.stopp; })[0] === s ? 'Deine Frage' : 'Die nächste Frage') + '</span><p>' + SR.esc(q) + '</p></div>', c.sofort); if (!c.sofort) { SR.klang('fund'); await lesen(q, c, SR.S.vor ? SR.lies('Deine Frage: ' + q, 'aydin') : null); } },
    // Echter Kriminalfall: Das Kind entscheidet selbst, ob es ihn hören will
    echt: async function (s, c) {
      var k = SR.kapStand(c.kap), a, w; zuletzt = null; if (c.sofort) { if (!k.ant.echt) return; } else {
        await ART.von({ von: 'aydin', t: s.vorher }, c); if (c.id !== lauf) return; a = antwort('<button type="button" class="antw" data-e="1" data-ok="1"><span>Ja, erzähl.</span></button><button type="button" class="antw" data-e="0"><span>Nein, lieber weiter.</span></button>'); if (!SR.test) a.querySelector('[data-ok]').removeAttribute('data-ok');
        w = await new Promise(function (r) { a.onclick = function (ev) { var b = ev.target.closest('[data-e]'); if (!b || c.id !== lauf) return; a.onclick = null; SR.klang('ich'); r(b.dataset.e === '1'); }; }); antwort(''); ich(w ? 'Ja, erzähl.' : 'Nein, lieber weiter.'); k.ant.echt = w ? 1 : 0; if (!w) return; }
      dazu('<div class="karte echt"><span class="kl">Echter Fall</span><h3>' + s.echt + '</h3><p>' + SR.tx(s.t) + '</p></div>', c.sofort); if (!c.sofort) await antippen('Weiter', c);
    },
    // Eigene Meinung: zwei Seiten lesen, sich entscheiden, mit „weil“ begründen. Kein Richtig, kein Falsch.
    meinung: async function (s, c) {
      var k = SR.kapStand(c.kap), eid = 'eig-' + s.meinung, karte = '<div class="karte mein"><span class="kl">Deine Meinung</span><h3>' + SR.esc(s.titel) + '</h3><ul>' + s.fuer.map(function (x) { return '<li>' + SR.tx(x) + '</li>'; }).join('') + '</ul></div>', a, j; zuletzt = null; dazu(karte, c.sofort);
      if (c.sofort) { if (k.ant[s.meinung] !== undefined) ich(s.o[k.ant[s.meinung]] + ', weil ' + (k.ant[eid] || '…'), false, true); return; } if (SR.S.vor) SR.lies(s.titel + ' ' + s.fuer.join(' '), 'aydin');
      a = antwort('<p class="frage">Wie würdest du entscheiden? Hier gibt es kein Richtig oder Falsch.</p>' + s.o.map(function (x, i) { return '<button type="button" class="antw" data-j="' + i + '"' + (SR.test ? ' data-ok="1"' : '') + '><span>' + SR.esc(x) + '</span></button>'; }).join(''));
      j = await new Promise(function (r) { a.onclick = function (ev) { var b = ev.target.closest('.antw'); if (!b || c.id !== lauf) return; a.onclick = null; SR.klang('ich'); r(+b.dataset.j); }; }); k.ant[s.meinung] = j; antwort(''); await selbst({ an: s.o[j] + ', weil …', bitte: 'Nenne mindestens einen Grund.', merk: s.meinung, bau: s.bau }, c, '<p class="mfrage">' + SR.esc(s.titel) + '</p>', eid); if (c.id !== lauf) return; await ART.von({ von: 'aydin', t: s.danach }, c);
    },
    // Pause für den echten Versuch: Frage, Vermutung, Auftrag und Tabelle fürs Heft. Danach fragt Dr. Aydin, was die Klasse gesehen hat.
    stopp: async function (s, c) {
      var k = SR.kapStand(c.kap), id = 'b-' + s.stopp.slice(0, 24), o = s.o || [], e, a, j, vm = '', w; zuletzt = null;
      if (c.sofort) { if (k.ant[id] === undefined) return; dazu('<div class="karte lab fertig"><div><span class="kl">Echter Versuch</span><h3>' + SR.esc(s.stopp) + '</h3></div></div>', true); if (o[k.ant[id]]) { ich(o[k.ant[id]][0], false, true); blase('aydin', o[k.ant[id]][1], true); } return; }
      var nr = SR.kap(c.kap).s.filter(function (x) { return x.stopp; }).indexOf(s) + 1; if (!SR.raum || !SR.raum.amStopp(c.kap, nr)) return;
      if (s.vor && k.ant[s.vor] !== undefined) { w = SR.kap(c.kap).s.filter(function (x) { return x.wahl === s.vor; })[0]; vm = SR.k(w.o)[k.ant[s.vor]][0]; }
      e = dazu('<div class="karte stopp"><span class="kl">Jetzt im echten Labor</span><h3>' + SR.esc(s.stopp) + '</h3><p><b>Eure Frage:</b> ' + SR.esc(SR.frageVor(SR.kap(c.kap), s)) + '</p>' + (vm ? '<p><b>Deine Vermutung:</b> ' + SR.tx(vm) + '</p>' : '') + '<ol>' + (s.auftrag || []).map(function (x) { return '<li>' + SR.tx(x) + '</li>'; }).join('') + '</ol><p class="klein"><b>Diese Tabelle kommt ins Heft:</b></p><table class="heft"><tr>' + (s.tab || []).map(function (x) { return '<th>' + SR.esc(x) + '</th>'; }).join('') + '</tr>' + new Array(4).join('<tr>' + (s.tab || []).map(function () { return '<td></td>'; }).join('') + '</tr>') + '</table><p class="klein leise">Danach gibt deine Lehrkraft den nächsten Teil frei.</p></div>'); SR.klang('fund'); requestAnimationFrame(function () { e.scrollIntoView({ block: 'start' }); });
      await SR.raum.warteAufStopp(c.kap, function () { return c.id === lauf; }, nr); if (c.id !== lauf) return; e.remove(); if (typeof k.echt !== 'object') k.echt = {}; k.echt[s.fuer || s.stopp] = 1;
      dazu('<div class="karte lab fertig"><div><span class="kl">Echter Versuch</span><h3>' + SR.esc(s.stopp) + '</h3></div></div>'); if (!s.frage) return;
      a = antwort('<p class="frage">' + SR.tx(s.frage) + '</p>' + o.map(function (x, i) { return '<button type="button" class="antw" data-j="' + i + '"' + (SR.test ? ' data-ok="1"' : '') + '><span>' + SR.tx(x[0]) + '</span></button>'; }).join('')); if (SR.S.vor) SR.lies(s.frage, 'aydin');
      j = await new Promise(function (r) { a.onclick = function (ev) { var b = ev.target.closest('.antw'); if (!b || c.id !== lauf) return; a.onclick = null; SR.klang('ich'); r(+b.dataset.j); }; }); k.ant[id] = j; antwort(''); ich(o[j][0]); await pause(350, c.id); await ART.von({ von: 'aydin', t: o[j][1] }, c);
    },
    // Neuer Beweis: Das Kind liest die Beobachtung und wählt den Schluss, den sie wirklich zulässt
    beweis: async function (s, c) {
      var b = SR.BEW[s.beweis], id = 'bw-' + s.beweis, neu = !SR.S.bew[s.beweis], kop = function (t) { return '<div class="fe"><div class="anhaenger' + (b.f ? ' mitb' : '') + '">' + (b.f ? '<img src="img/' + b.f + '.jpg" alt="">' : '') + '<span class="nr">Beweis Nr. ' + s.beweis.slice(1) + '</span><h2>' + SR.esc(b.n) + '</h2><p>' + SR.tx(t) + '</p>'; }; zuletzt = null;
      if (!c.sofort) { SR.klang('fund'); if (b.z && neu && !s.klar) await SR.fenster(kop(b.b) + '<p class="wasb">Was beweist das?</p><div class="schl">' + SR.mischen([0, 1, 2]).map(function (j) { return '<button type="button" class="antw" data-j="' + j + '"' + (SR.test && !j ? ' data-ok="1"' : '') + '><span>' + SR.tx(b.z[j][0]) + '</span></button>'; }).join('') + '</div><p class="warum" hidden></p></div><button type="button" class="knopf zu" hidden>Zur Akte legen</button></div>', function (f) {
        var v = 0, w = f.querySelector('.warum'), z = f.querySelector('.zu'); SR.schuetze(0, f.querySelector('.anhaenger')); if (SR.S.vor) SR.lies(b.b + ' Was beweist das? ' + b.z.map(function (x) { return x[0]; }).join(' Oder: '), 'aydin');
        f.querySelector('.schl').addEventListener('click', function (ev) { var a = ev.target.closest('.antw'), j; if (!a || a.disabled || !z.hidden) return; j = +a.dataset.j; w.hidden = false; if (j) { SR.merkeErst(id, false, b.z[j][0]); v++; a.disabled = true; a.classList.add('nein'); SR.klang('nein'); w.textContent = b.z[j][1]; return; }
          SR.merkeErst(id, v === 0); var e = SR.werten(c.kap, id, 20, v > 1 ? 9 : v), r = a.getBoundingClientRect(); if (e.neu) SR.flug('+' + e.neu, r.left + r.width / 2, r.top); SR.kopfPunkte(); SR.klang('stempel'); [].forEach.call(f.querySelectorAll('.schl .antw'), function (x) { if (x !== a) x.remove(); }); a.classList.add('ok'); w.hidden = true; f.querySelector('.anhaenger').insertAdjacentHTML('beforeend', '<div class="stempel gruen">Bewiesen</div>'); z.hidden = false; });
        if (SR.schnell) { f.querySelector('[data-j="0"]').click(); z.hidden = false; }
      }); else await SR.fenster(kop(b.t) + '<div class="stempel gruen">Bewiesen</div></div><button type="button" class="knopf zu">Zur Akte legen</button></div>'); if (c.id !== lauf) return; }
      SR.S.bew[s.beweis] = 1; wand(neu ? s.beweis : ''); dazu('<div class="karte lab fertig"><div><span class="kl">Beweis gesichert</span><h3>' + SR.esc(b.n) + '</h3></div></div>', c.sofort);
    },
    anruf: async function (s, c) { zuletzt = null; s = Object.assign({}, s, { t: nm(s.t) }); if (!c.sofort) await SR.anruf(s); blase(s.anruf, s.t, true, s.ton); if (!c.sofort) await pause(300, c.id); },
    wende: async function (s, c) { if (!c.sofort) { SR.klang('dreh'); document.body.classList.add('wende'); await pause(900, c.id); } blase(s.wende, s.t, c.sofort, s.ton); if (!c.sofort) { await antippen('Weiter', c); document.body.classList.remove('wende'); } },
    film: async function (s, c) { zuletzt = null; var e = dazu('<figure class="photo film"><div class="flm' + (s.foto2 ? ' eck' : '') + '" style="background-image:url(img/' + (s.foto2 || s.film) + '.jpg)"><div class="sprach"><button type="button" aria-label="Video abspielen">' + Z.abspielen + '</button></div></div><span>' + SR.esc(s.zeit) + '</span></figure>', c.sofort); hoer(e, s.ton, s.t, s.film); if (s.bild) SR.hinter(s.bild); blase(s.film, s.t, c.sofort); if (!c.sofort) { SR.klang('nachricht'); await antippen('Weiter', c); } },
    wahl: async function (s, c) {
      var k = SR.kapStand(c.kap), o = SR.k(s.o), offen = s.art === 'tipp' || s.art === 'frei', i;
      if (c.sofort && k.ant[s.wahl] === undefined) return;   // im anderen Kurs gespielt: Diese Frage kam nicht vor
      if (c.sofort) { ich(o[k.ant[s.wahl]][0], false, true); if (o[k.ant[s.wahl]][1]) blase(offen && o[k.ant[s.wahl]][3] || 'aydin', o[k.ant[s.wahl]][1], true); else if (s.danach) blase('aydin', s.danach, true); return; }
      var ord = offen || s.art === 'ghs' ? o.map(function (_, j) { return j; }) : SR.mischen(o.map(function (_, j) { return j; })), v = 0;
      var a = antwort('<p class="frage">' + SR.tx(SR.k(s.frage)) + '</p>' + ord.map(function (j) { return '<button type="button" class="antw" data-j="' + j + '">' + (s.art === 'ghs' && o[j][3] ? SR.ghs(o[j][3]) : '') + '<span>' + SR.tx(o[j][0]) + '</span></button>'; }).join('')); if (s.art === 'ghs') a.classList.add('ghsreihe'); if (SR.test) [].forEach.call(a.querySelectorAll('.antw'), function (b) { if (offen || o[+b.dataset.j][2]) b.dataset.ok = 1; });
      if (SR.S.vor) SR.lies(SR.k(s.frage) + ' ' + ord.map(function (j) { return o[j][0]; }).join(' Oder: '), 'aydin');
      await new Promise(function (fertig) {
        a.onclick = async function (ev) {
          var b = ev.target.closest('.antw'); if (!b || b.disabled || c.id !== lauf) return; var j = +b.dataset.j; SR.klang('ich');
          if (offen) { k.ant[s.wahl] = j; a.onclick = null; if (s.art === 'tipp') { var ti = SR.werten(c.kap, 'v-' + s.wahl, 10, 0, 0), tr = b.getBoundingClientRect(); if (ti.neu) SR.flug('+' + ti.neu, tr.left + tr.width / 2, tr.top); SR.kopfPunkte(); } antwort(''); ich(o[j][0]); await pause(450, c.id); if (o[j][1]) await ART.von({ von: o[j][3] || 'aydin', t: o[j][1] }, c); if (s.danach) await ART.von({ von: 'aydin', t: s.danach }, c); return fertig(); }
          if (o[j][2]) { SR.merkeErst(s.wahl, v === 0); var e = SR.werten(c.kap, s.wahl, s.p || 50, v > 1 ? 9 : v), r = b.getBoundingClientRect(); b.classList.add('ok'); a.onclick = null; SR.klang('ok'); if (e.neu) SR.flug('+' + e.neu, r.left + r.width / 2, r.top); SR.kopfPunkte(); k.ant[s.wahl] = j; await pause(650, c.id); antwort(''); ich(o[j][0]); await pause(300, c.id); await ART.von({ von: 'aydin', t: SR.lob(o[j][1]) }, c); return fertig(); }
          SR.merkeErst(s.wahl, false, o[j][0]); v++; b.disabled = true; b.classList.add('nein'); SR.klang('nein'); ich(o[j][0], true); await pause(250, c.id); blase('aydin', o[j][1]); SR.klang('nachricht');
        };
      });
    },
    merk: async function (s, c) {
      var roh = SR.k(s.t), woerter = [], teile = roh.split(/\{\{|\}\}/), ff = '<p class="mfrage">' + SR.esc(SR.frageVor(SR.kap(c.kap), s)) + '</p>', ks = SR.kapStand(c.kap), eid = 'eig-' + s.merk; zuletzt = null;
      function eigen() { return ks.ant[eid] ? '<p class="eigen">' + SR.esc(ks.ant[eid]) + '</p>' : ''; }
      teile.forEach(function (t, i) { if (i % 2) woerter.push(t); });
      function satz(voll) { var n = 0; return teile.map(function (t, i) { return i % 2 ? (voll ? '<b>' + SR.esc(t) + '</b>' : '<button type="button" class="luecke" data-n="' + (n++) + '">?</button>') : SR.tx(t); }).join(''); }
      if (c.sofort) { dazu('<div class="buch"><h3>Laborbuch</h3>' + ff + eigen() + '<p class="satz">' + satz(true) + '</p></div>', true); return; }
      // ohne = Das Kind hat zu dieser Frage gerade schon selbst geschrieben (Nachricht an Hellwig), einen zweiten eigenen Satz braucht es nicht
      if (!ks.ant[eid] && !s.ohne) { await selbst(s, c, s.auf ? '<p class="mfrage">' + SR.esc(s.auf) + '</p>' : ff, eid); if (c.id !== lauf) return; }
      var e, a, hf = SR.k(s.hf);
      await new Promise(function (fertig) {
        if (hf) mitschrift(); else luecken();
        function geloest(v) {
          SR.merkeErst(s.merk, v === 0); var w = SR.werten(c.kap, s.merk, 60, v, 0); if (w.neu) SR.flug('+' + w.neu); SR.kopfPunkte(); SR.klang('ok');
          if (s.ohne) { a = antwort('<p class="frage">' + SR.esc(s.ohne) + '</p><button type="button" class="knopf" data-a="ok">Steht im Heft</button>'); a.onclick = function (ev) { if (!ev.target.closest('[data-a]') || c.id !== lauf) return; a.onclick = null; SR.klang('tipp'); e.querySelector('.satz').innerHTML = satz(true); antwort(''); fertig(); }; return; }
          // Vergleichen: Dr. Aydin fragt nach dem Kern der Leitfrage. Fehlt er oder steckt noch ein Fehler im Satz, wird zuerst verbessert, dann kommt der Merksatz ins Heft.
          (function vergleich(neu) {
            var fe = SR.test ? '' : SR.satzFehler(s.merk, ks.ant[eid]), ke = SR.KERNSATZ[s.merk], drin = !!SR.test || SR.kernDrin(s.merk, ks.ant[eid]);
            function heft(vor) { a = antwort('<p class="frage">' + vor + 'Schreib jetzt den Merksatz ins Heft.</p><button type="button" class="knopf" data-a="ok">Steht im Heft</button>'); a.onclick = function (ev) { if (!ev.target.closest('[data-a]') || c.id !== lauf) return; a.onclick = null; SR.klang('tipp'); e.querySelector('.satz').innerHTML = satz(true); antwort(''); fertig(); }; }
            function besser(bitte) {
              var t; a = antwort('<p class="frage">' + bitte + '</p><textarea class="eigen tafel" rows="3" maxlength="260" aria-label="Deine Antwort">' + SR.esc(ks.ant[eid] || '') + '</textarea><div class="zweik"><button type="button" class="knopf" data-a="weg">Speichern</button></div>'); t = a.querySelector('textarea'); t.focus();
              a.onclick = function (ev2) { if (!ev2.target.closest('[data-a]') || c.id !== lauf) return; var x = t.value.trim().slice(0, 260), p; if (x.length < 8) { t.focus(); return; } if (SR.grob(x)) { a.querySelector('.frage').textContent = GROB; t.focus(); return; } a.onclick = null; t.blur(); SR.klang('ich'); ks.ant[eid] = x; SR.sichern(); if (SR.raum && SR.raum.text) SR.raum.text(s.merk, x); p = strom().querySelectorAll('.buch p.eigen'); if (p.length) p[p.length - 1].textContent = x; vergleich(true); };
            }
            if (neu) { heft('Gespeichert. ' + (fe ? SR.tx('Eine Frage bleibt: **' + fe + '** Der Merksatz hilft dir. ') : '')); return; }
            if (fe) { a = antwort('<p class="frage">In deinem Satz passt etwas nicht zum Merksatz. Findest du es?</p><button type="button" class="knopf" data-a="neu">Meinen Satz verbessern</button>'); a.onclick = function (ev) { if (!ev.target.closest('[data-a]') || c.id !== lauf) return; a.onclick = null; SR.klang('tipp'); besser(SR.tx('**' + fe + '** Schreib nicht ab, benutze eigene Worte.')); }; return; }
            if (!ke) { heft('Vergleiche ihn mit deiner Antwort. '); return; }
            a = antwort('<p class="frage">Vergleiche ihn mit deiner Antwort. ' + SR.esc(ke[0]) + '</p><div class="zweik"><button type="button" class="knopf" data-a="ja">Ja, steht drin</button><button type="button" class="knopf zwei" data-a="neu">Nein, ich ergänze es</button></div>');
            a.onclick = function (ev) { var b = ev.target.closest('[data-a]'); if (!b || c.id !== lauf) return; a.onclick = null; SR.klang('tipp'); if (b.dataset.a === 'ja' && drin) heft('Gut. '); else besser(b.dataset.a === 'ja' ? 'Ich finde das bei dir noch nicht. Schreib es dazu, in eigenen Worten.' : 'Ergänze deinen Satz. Schreib nicht ab, benutze eigene Worte.'); };
          })(false);
        }
        function luecken() {
          e = dazu('<div class="buch"><h3>Merksatz fürs Laborbuch</h3>' + (s.ohne ? ff : '') + '<p class="satz">' + satz(false) + '</p></div>'); var lk = [].slice.call(e.querySelectorAll('.luecke')), drin = woerter.map(function () { return null; }), akt = 0, v = 0, extra = SR.S.stufe > 1 ? SR.k(s.x) || [] : [], alle = woerter.concat(extra), ord = SR.mischen(alle.map(function (_, i) { return i; }));
          a = antwort('<p class="frage">Fülle die Lücken der Reihe nach.' + (extra.length ? ' Zwei Wörter bleiben übrig.' : '') + '</p><div class="woerter">' + ord.map(function (i) { return '<button type="button" data-i="' + i + '">' + SR.esc(alle[i]) + '</button>'; }).join('') + '</div>'); if (SR.test) SR.test.woerter = woerter;
          function mal() { lk.forEach(function (l, n) { l.textContent = drin[n] === null ? '?' : alle[drin[n]]; l.classList.toggle('voll', drin[n] !== null); l.classList.toggle('akt', n === akt); }); [].forEach.call(a.querySelectorAll('[data-i]'), function (b) { b.disabled = drin.indexOf(+b.dataset.i) >= 0; }); }
          function naechste() { var n = drin.indexOf(null); akt = n < 0 ? -1 : n; }
          mal(); runter(true);
          e.addEventListener('click', function (ev) { var l = ev.target.closest('.luecke'); if (!l || l.classList.contains('ok')) return; var n = +l.dataset.n; drin[n] = null; l.classList.remove('nein'); akt = n; mal(); SR.klang('tipp'); });
          a.onclick = function (ev) {
            var b = ev.target.closest('[data-i]'); if (!b || akt < 0 || c.id !== lauf) return; drin[akt] = +b.dataset.i; lk[akt].classList.remove('nein'); naechste(); mal(); SR.klang('tipp'); if (akt >= 0) return;
            var falsch = drin.filter(function (x, n) { return alle[x] !== woerter[n]; }).length;
            lk.forEach(function (l, n) { var ok = alle[drin[n]] === woerter[n]; l.classList.toggle('ok', ok); l.classList.toggle('nein', !ok); });
            if (falsch) { SR.merkeErst(s.merk, false); v++; SR.klang('nein'); a.querySelector('.frage').textContent = falsch === 1 ? 'Ein Wort passt noch nicht. Tippe auf die rote Lücke.' : falsch + ' Wörter passen noch nicht. Tippe auf die roten Lücken.'; lk.forEach(function (l, n) { if (l.classList.contains('nein')) drin[n] = null; }); naechste(); mal(); lk.forEach(function (l) { if (!l.classList.contains('ok')) l.classList.add('nein'); }); return; }
            a.onclick = null; geloest(v);
          };
        }
        // Hellwig hat mitgeschrieben, zwei Wörter sind falsch. Das Kind liest jeden Satz genau, findet sie und setzt die richtigen ein.
        function mitschrift() {
          var v = 0, da = {}, n = 0; hf.forEach(function (x) { da[x[0]] = x; });
          e = dazu('<div class="buch mits"><h3>Hellwigs Mitschrift</h3><p class="satz">' + teile.map(function (t, i) { if (!(i % 2)) return SR.tx(t); var k = n++; return '<button type="button" class="hw" data-n="' + k + '"' + (SR.test && da[k] ? ' data-ok="1"' : '') + '>' + SR.esc(da[k] ? da[k][1] : t) + '</button>'; }).join('') + '</p></div>');
          function suchen(t) { a = antwort('<p class="frage">' + t + '</p>'); }
          suchen('Hellwig hat den Merksatz mitgeschrieben. <b>Zwei der unterstrichenen Wörter sind falsch.</b> Tippe eins an.'); if (SR.S.vor) SR.lies('Hellwig hat den Merksatz mitgeschrieben. Zwei Wörter sind falsch. ' + SR.klar(e.querySelector('.satz').innerText), 'aydin'); runter(true);
          e.addEventListener('click', function (ev) {
            var b = ev.target.closest('.hw'), k, x, w, alt; if (!b || b.disabled || c.id !== lauf) return; k = +b.dataset.n; x = da[k]; [].forEach.call(e.querySelectorAll('.hw'), function (q) { q.classList.toggle('akt', !!x && q === b); });
            if (!x) { v++; SR.merkeErst(s.merk, false); b.disabled = true; b.classList.add('gut'); SR.klang('nein'); suchen('„' + SR.esc(b.textContent) + '“ stimmt. Lies den ganzen Satz und such weiter.'); if (v > 2) { for (alt in da) { e.querySelector('[data-n="' + alt + '"]').classList.add('zeig'); break; } } return; }
            SR.klang('tipp'); w = [woerter[k], x[2], x[3]]; alt = b.textContent;
            a = antwort('<p class="frage">Gefunden: „' + SR.esc(alt) + '“ ist falsch. Was gehört hierhin?</p><div class="woerter">' + SR.mischen([0, 1, 2]).map(function (j) { return '<button type="button" data-j="' + j + '"' + (SR.test && !j ? ' data-ok="1"' : '') + '>' + SR.esc(w[j]) + '</button>'; }).join('') + '</div>');
            a.onclick = function (ev2) {
              var q = ev2.target.closest('[data-j]'); if (!q || q.disabled || c.id !== lauf) return; if (+q.dataset.j) { v++; SR.merkeErst(s.merk, false, w[+q.dataset.j]); q.disabled = true; SR.klang('nein'); a.querySelector('.frage').textContent = '„' + q.textContent + '“ passt auch nicht. Lies den Satz mit jedem Wort einmal durch.'; return; }
              a.onclick = null; delete da[k]; b.disabled = true; b.className = 'hw neu'; b.innerHTML = '<s>' + SR.esc(alt) + '</s> ' + SR.esc(w[0]); SR.klang('ok'); if (Object.keys(da).length) suchen('Berichtigt. Ein falsches Wort steckt noch darin.'); else geloest(v);
            };
          });
        }
      });
    },
    labor: async function (s, c) {
      var k = SR.kapStand(c.kap); zuletzt = null;
      if (c.sofort) { var f = dazu('<div class="karte lab fertig"><div><span class="kl">' + (s.kl || 'Labor') + '</span><h3>' + SR.esc(SR.k(s.n)) + '</h3></div>' + WDH + '</div>', true); wdh(f, s, c); return; }
      var e = dazu('<div class="karte lab"><div><span class="kl">' + (s.kl || 'Labor') + '</span><h3>' + SR.esc(SR.k(s.n)) + '</h3></div><p>' + SR.tx(SR.k(s.t)) + '</p><button type="button" class="knopf">' + SR.esc(s.kn || 'Labor öffnen') + '</button></div>'); if (SR.S.vor) SR.lies(SR.k(s.t), 'aydin');
      await new Promise(function (fertig) { e.querySelector('.knopf').addEventListener('click', async function () { SR.klang('tipp'); var ok = await SR.labor(s.labor, s, c.kap); if (ok && c.id === lauf) { e.className = 'karte lab fertig'; e.innerHTML = '<div><span class="kl">' + (s.kl || 'Labor') + ' erledigt</span><h3>' + SR.esc(SR.k(s.n)) + '</h3></div>' + WDH; wdh(e, s, c); k.lab = k.lab || {}; k.lab[s.labor] = 1; fertig(); } }); });
    }
  };
  /* ----- Aufgaben aus dem Vorrat der Klassenrunde: Rückblick am Anfang, Kontrolle am Ende eines Kapitels ----- */
  // S.wq = Aufgabe: 1 beim ersten Mal richtig, 0 nicht. Neue Aufgaben zuerst, dann solche, die noch nicht saßen.
  function alleA() { return window.SAEURE_TASKS || []; }
  function aufg(id) { return alleA().filter(function (t) { return t.id === id; })[0]; }
  SR.knVon = function (t) { return (SR.S.kurs === 'E' && t.knE !== undefined ? t.knE : t.kn) || 0; };
  function vorrat(nr, ohne, kn, grund) {
    var S = SR.S, w = ohne || [], a = alleA().filter(function (t) { return t.k === nr && (!t.nv || t.nv === S.kurs) && w.indexOf(t.id) < 0 && (!grund || t.gr) && !w.some(function (x) { return (aufg(x) || {}).nie === t.id || t.nie === x; }); }), b = a.filter(function (t) { return SR.knVon(t) === kn; }), l; if (kn !== undefined && b.length) a = b;
    function teil(g) { return a.filter(g); } l = [teil(function (t) { return S.wq[t.id] === undefined && S.rq[t.id] === undefined; }), teil(function (t) { return !SR.frisch(t.id) && (S.wq[t.id] === 0 || S.rq[t.id] === 0); }), teil(function (t) { return !SR.frisch(t.id); }), a].filter(function (x) { return x.length; })[0]; return l && l[Math.floor(Math.random() * l.length)];
  }
  SR.vorrat = vorrat;
  // Vier Kontrollfragen: zwei zu jedem Satz aus „Das kannst du jetzt“. Die dritte fragt auch nach dem Grund.
  SR.kontrolle = function (nr, l, i) { var n = l.filter(function (x) { return SR.knVon(aufg(x)) === 0; }).length; return i === 2 && vorrat(nr, l, undefined, true) || vorrat(nr, l, i < 2 ? i : n < 2 ? 0 : 1); };
  // S.sq = Aufgabe: 1 saß noch, 0 nicht mehr. Zählt nur, wenn das Kapitel dazu mindestens eine Nacht her ist. Daran sieht die Lehrkraft, was geblieben ist.
  SR.spaeter2 = function (t, erg) { var S = SR.S, z = S.w.filter(function (x) { return x.m === 'k' + t.k; })[0]; if (erg === 1 || !z || Date.now() - z.t < 36e6) return; S.sq = S.sq || {}; S.sq[t.id] = erg ? 1 : 0; };
  // Eine Frage aus früheren Kapiteln, die beim letzten Mal falsch war und schon eine Nacht her ist. Sie kommt so lange wieder, bis sie sitzt.
  function offeneFrage(bis, ohne) { var S = SR.S, l = alleA().filter(function (t) { return t.k < bis && (!t.nv || t.nv === S.kurs) && ohne.indexOf(t.id) < 0 && !SR.frisch(t.id) && (S.wq[t.id] === 0 || (S.rq[t.id] === 0 && !S.wq[t.id])); }); return l[Math.floor(Math.random() * l.length)]; }
  // Früheres Kapitel, das dem Kind am schwersten fiel (stark = am leichtesten). 0 = noch keins gelöst
  function schwach(bis, stark) { var nr = 0, best = -1; SR.KAP.forEach(function (K, i) { var k = SR.S.kap[K.id], q; if (i + 1 >= bis || !k || !k.fertig) return; q = 1 - Math.min(1, SR.kapPunkte(K.id) / (SR.kapMax(K.id) || 1)); if (stark) q = 1 - q; q += Math.random() * 0.2; if (q > best) { best = q; nr = i + 1; } }); return nr; }
  var METALLE = ['Natrium', 'Magnesium', 'Calcium', 'Zink'], RESTE = ['chlorid', 'sulfat', 'nitrat'];
  SR.lsg = function (t) { return t.typ === 'salz' ? t.m + t.r : t.typ === 'skala' ? t.lsg : t.opts[0]; };
  // Zum Antippen: drei Antworten, pH-Skala oder Salzname. o = andere Antworten (die Gründe), die erste ist richtig
  SR.aufgabeHtml = function (t, o) {
    var i, h = ''; if (o || t.typ === 'wahl') return SR.mischen([0, 1, 2]).map(function (j) { return '<button type="button" class="antw" data-j="' + j + '"' + (SR.test && !j ? ' data-ok="1"' : '') + '><span>' + SR.tx((o || t.opts)[j]) + '</span></button>'; }).join('');
    if (t.typ === 'skala') { for (i = 0; i <= 14; i++) h += '<button type="button" data-s="' + i + '" aria-label="pH ' + i + '"' + (SR.test && i === t.ph ? ' data-ok="1"' : '') + ' style="background:' + SR.farbe.css(i, 'universal') + '">' + i + '</button>'; return '<div class="skala wk">' + h + '</div><div class="rd-s wk"><span>sauer</span><span>neutral</span><span>alkalisch</span></div>'; }
    function reihe(a, l, gut) { return '<div data-r="' + a + '">' + l.map(function (x) { return '<button type="button" data-n="' + x + '"' + (SR.test && x === gut ? ' data-ok="1"' : '') + '>' + x + '</button>'; }).join('') + '</div>'; }
    return '<div class="rd-z wk">' + reihe('m', METALLE, t.m) + reihe('r', RESTE, t.r) + '</div><button type="button" class="knopf" data-f="1" disabled>So heißt das Salz</button>';
  };
  // Wartet auf die richtige Antwort und liefert die Zahl der Fehlversuche. nein(Text, Rückmeldung) kommt bei jedem Fehler, lebt() = steht die Frage noch da?
  SR.aufgabeTippen = function (w, t, o, fehl, nein, lebt) {
    var v = 0, m = '', r = ''; return new Promise(function (fertig) {
      function gut(b) { w.onclick = null; if (!v) SR.zaehlAntwort(true); b.classList.add('ok'); SR.klang('ok'); fertig({ v: v, b: b }); }
      function schlecht(text, rueck) { if (!v) SR.zaehlAntwort(false); v++; SR.klang('nein'); nein(text, rueck); }
      w.onclick = function (ev) {
        var b = ev.target.closest('.antw,[data-s],[data-n],[data-f]'), j; if (!b || b.disabled || lebt && !lebt()) return; SR.klang('ich');
        if (b.dataset.n) { if (b.parentNode.dataset.r === 'm') m = b.dataset.n; else r = b.dataset.n; [].forEach.call(b.parentNode.children, function (x) { x.classList.toggle('an', x === b); }); w.querySelector('[data-f]').disabled = !(m && r); return; }
        if (b.dataset.f) { if (m === t.m && r === t.r) { gut(b); return; } schlecht(m + r, m !== t.m && r !== t.r ? 'Beides passt noch nicht. Der Vorname kommt vom Metall, der Nachname von der Säure.' : m !== t.m ? 'Der Nachname stimmt. Woher kommt der Vorname?' : 'Der Vorname stimmt. Welcher Säurerest gehört zu dieser Säure?'); if (v > 1) [].forEach.call(w.querySelectorAll('[data-n="' + t.m + '"],[data-n="' + t.r + '"]'), function (x) { x.classList.add('zeig'); }); return; }
        if (b.dataset.s) { j = +b.dataset.s; if (Math.abs(j - t.ph) <= t.tol) { gut(b); return; } b.disabled = true; b.classList.add('nein'); schlecht('pH ' + j, t.hin(j)); if (v > 1) w.querySelector('[data-s="' + t.ph + '"]').classList.add('zeig'); return; }
        j = +b.dataset.j; if (!j) { gut(b); return; } b.disabled = true; b.classList.add('nein'); schlecht((o || t.opts)[j], fehl[j - 1]);
      };
    });
  };
  // Für den schnellen Testlauf: tippt die richtige Antwort
  SR.aufgabeLoesen = function (w, t, grund) { setTimeout(function () { function k(q) { var b = w.querySelector(q); if (b) b.click(); } if (grund || t.typ === 'wahl') k('[data-j="0"]'); else if (t.typ === 'skala') k('[data-s="' + t.ph + '"]'); else { k('[data-n="' + t.m + '"]'); k('[data-n="' + t.r + '"]'); k('[data-f]'); } }, 5); };
  // Ergebnis: 2 = beim ersten Mal richtig, 1 = richtig, aber die Lösung war noch frisch, 0 = nicht beim ersten Mal. Bei Fragen mit Grund müssen beide stimmen.
  var GRUND = ['Stimmt beides. Damit überzeugst du auch ein Gericht.', 'Antwort richtig, Grund richtig. So sieht Verstehen aus.', 'Genau. Den Grund hätte ich auch genannt.', 'Richtig, und du weißt sogar, warum.', 'Beides stimmt. Erklär das bitte mal Hellwig.'];
  async function stelle(t, c, id, basis, vor) {
    var S = SR.S, w = null, x, y = { v: 0 }, a, v, zn, e, r; function lebt() { return c.id === lauf; }
    function nein(text, rueck) { ich(text, true); pause(250, c.id).then(function () { blase('aydin', rueck); SR.klang('nachricht'); }); }
    a = antwort((vor ? '<p class="klein leise">' + vor + '</p>' : '') + '<p class="frage">' + SR.tx(t.text) + '</p>' + SR.aufgabeHtml(t)); if (S.vor) SR.lies(t.text + (t.typ === 'wahl' ? ' ' + t.opts.join(' Oder: ') : ''), 'aydin');
    x = await SR.aufgabeTippen(a, t, null, t.fehl, nein, lebt); w = x.b;
    if (t.gr && basis === 15) {
      await pause(450, c.id); antwort(''); ich(SR.lsg(t)); await pause(350, c.id); a = antwort('<p class="frage">' + SR.esc(t.gq || 'Und warum?') + '</p>' + SR.aufgabeHtml(t, t.gr)); if (S.vor) SR.lies((t.gq || 'Und warum?') + ' ' + t.gr.join(' Oder: '), 'aydin');
      y = await SR.aufgabeTippen(a, t, t.gr, t.gf, nein, lebt); w = y.b;
    }
    v = x.v + y.v; zn = SR.frageZaehlt(t.id, !v); e = SR.werten(c.kap, id, basis, v > 1 ? 9 : v); r = w.getBoundingClientRect(); if (e.neu) SR.flug('+' + e.neu, r.left + r.width / 2, r.top); SR.kopfPunkte(); await pause(650, c.id); antwort('');
    ich(y.b ? t.gr[0] : SR.lsg(t)); await pause(300, c.id); await ART.von({ von: 'aydin', t: y.b ? !v ? GRUND[(S.gn = (S.gn || 0) + 1) % GRUND.length] : y.v ? 'Jetzt passt auch der Grund.' : 'Ja, das ist der Grund.' : t.warum }, c); return v ? 0 : zn ? 2 : 1;
  }
  /* ----- Die Hand oben rechts: Hilfe holen, ohne dass es jemand merkt ----- */
  SR.HAND = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 11V5.5a1.5 1.5 0 0 1 3 0V10V4a1.5 1.5 0 0 1 3 0v6V5.5a1.5 1.5 0 0 1 3 0V14c0 4-2.5 7-6 7-3 0-4.5-1.5-6-4l-2-3.5a1.5 1.5 0 0 1 2.6-1.5L8 13.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/></svg>';
  SR.gemeldet = function () { return !!(SR.S.hand && Date.now() - SR.S.hand < 6e5); };
  SR.handZeigen = function () { [].forEach.call(document.querySelectorAll('.handk'), function (b) { var g = SR.gemeldet() || !!SR.S.nah && !!(SR.raum && SR.raum.code()); b.classList.toggle('an', g); b.setAttribute('aria-label', g ? 'Du hast dich leise gemeldet' : 'Hilfe'); }); };
  SR.hilfeFenster = function () {
    var S = SR.S, da = SR.raum && SR.raum.code(), m = SR.gemeldet(), merk = ''; SR.klang('tipp');
    if (!strom().querySelector('.aktezu')) SR.KAP.forEach(function (K, i) { var k = S.kap[K.id]; if (k) K.s.forEach(function (s, j) { if (s.merk && j < k.i) merk += '<p><b>' + (i + 1) + '. ' + SR.esc(SR.frageVor(K, s)) + '</b><br>' + SR.tx(SR.k(s.t).replace(/\{\{|\}\}/g, '')) + '</p>'; }); });
    var n = da && !!S.nah;
    return SR.fenster('<div class="fe"><div class="anhaenger"><span class="nr">Hilfe</span><h2>' + (n ? 'Deine Lehrkraft weiß Bescheid' : 'Kommst du nicht weiter?') + '</h2><p>' + (n ? 'Du möchtest mit ihr reden. Sie sieht das, bis ihr geredet habt. Sonst sieht es niemand.' : da ? m ? 'Du hast dich leise gemeldet. Deine Lehrkraft sieht es und kommt zu dir.' : 'Melde dich leise. Das sieht nur deine Lehrkraft.' : strom().querySelector('.aktezu') ? 'Gerade ist die Akte zu. Antworte, so gut du kannst. Dr. Aydin erklärt dir danach jede Frage.' : 'Schau im Laborbuch nach, oder nimm dir mehr Hilfe dazu.') + '</p></div>' + (merk ? '<div class="hf-m" hidden>' + merk + '</div>' : '') +
      (da ? '<button type="button" class="knopf zu" data-w="hand">' + (m ? 'Meldung zurücknehmen' : 'Leise melden: Ich komme nicht weiter') + '</button>' : '') + (merk ? '<button type="button" class="knopf zwei" data-lb="1">Im Laborbuch nachsehen</button>' : '') + (S.stufe > 1 ? '<button type="button" class="knopf zwei zu" data-w="stufe">„Schritt für Schritt“ einschalten</button>' : '') + '<button type="button" class="knopf zwei zu" data-w="' + (n ? 'nahweg">Ich möchte doch nicht reden' : 'nah">Die Geschichte geht mir nah') + '</button><button type="button" class="knopf zwei zu" data-w="">Weiter ohne Hilfe</button></div>', function (f) { var b = f.querySelector('[data-lb]'); if (b) b.addEventListener('click', function () { SR.klang('tipp'); f.querySelector('.hf-m').hidden = false; b.remove(); }); }).then(function (w) {
      if (w === 'hand') { SR.raum.hand(!m); SR.handZeigen(); SR.hinweis(m ? 'Die Meldung ist zurückgenommen.' : 'Deine Lehrkraft sieht jetzt, dass du Hilfe möchtest. Sonst niemand.', 5000); }
      if (w === 'nahweg') { SR.raum.nah(false); SR.handZeigen(); SR.hinweis('Die Meldung ist zurückgenommen.'); } if (w === 'nah') { if (da) { SR.raum.nah(true); SR.handZeigen(); } return nahFenster(da); }
      if (w === 'stufe') { S.stufe = 1; SR.sichern(); SR.hinweis('Ab jetzt wartet der Chat auf dich, und du bekommst Satzanfänge. Das kostet keine Punkte.', 5000); } });
  };
  // Einem Kind geht die Geschichte nah: sofort eine Antwort, auch abends und ohne Klassenraum
  function nahFenster(da) {
    return SR.fenster('<div class="fe"><div class="anhaenger"><span class="nr">Kurz raus aus dem Fall</span><h2>Gut, dass du es sagst.</h2><p>Eins verrate ich dir: <b>In dieser Geschichte stirbt niemand.</b> Du kannst weiterlesen oder für heute aufhören. Dein Stand ist gemerkt.</p><p>' + (da ? 'Deine Lehrkraft sieht deine Meldung, bis ihr geredet habt. Sonst sieht sie niemand.' : 'Rede mit jemandem, dem du vertraust, zum Beispiel mit deiner Lehrkraft oder zu Hause.') + '</p><p>Reden kannst du auch anonym und kostenlos: <b>Nummer gegen Kummer, 116 111</b>, montags bis samstags von 14 bis 20 Uhr.</p></div><button type="button" class="knopf zu" data-w="">Weiterlesen</button><button type="button" class="knopf zwei zu" data-w="halt">Für heute aufhören</button></div>').then(function (w) { if (w === 'halt') SR.akte(); });
  }
  function nrVon(c) { return SR.KAP.indexOf(SR.kap(c.kap)) + 1; }
  // Am Anfang: zwei Fragen aus früheren Kapiteln, damit nichts verloren geht
  ART.zurueck = async function (s, c) {
    var k = SR.kapStand(c.kap), l = [], i, nr, t; if (c.sofort) { [].concat(k.ant.zr || []).forEach(function (id, n) { t = aufg(id); if (t) { if (!n) blase('aydin', nm(s.zurueck), true); ich(SR.lsg(t), false, true); } }); return; }
    nr = schwach(nrVon(c), true); if (!nr || !vorrat(nr, l)) return; await ART.von({ von: 'aydin', t: s.zurueck }, c); if (c.id !== lauf) return;   // wer später einsteigt, hat noch nichts zum Aufwärmen
    for (i = 0; i < 2; i++) { nr = schwach(nrVon(c), !i); var alt = i && offeneFrage(nrVon(c), l); t = alt || nr && vorrat(nr, l); if (!t) break; l.push(t.id); var sp = await stelle(t, c, 'zr' + i, 10, alt && 'Die war neulich noch offen.'); if (c.id !== lauf) return; SR.spaeter2(t, sp); k.ant.zr = l; SR.sichern(); }
  };
  var SELBST = ['Ja, locker.', 'So ungefähr.', 'Noch nicht.'], DARAUF = ['Gut. Dann kommt jetzt die Probe: vier Fragen.', 'Mach die Probe. Vier Fragen, danach weißt du es genauer.', 'Danke für die ehrliche Antwort. Vier Fragen, und dann sehen wir weiter.'];
  // Am Ende: Selbsteinschätzung, dann vier Fragen zum Kapitel, zwei je Lernziel. k.pq = wie viele davon beim ersten Mal richtig waren
  ART.pruef = async function (s, c) {
    var k = SR.kapStand(c.kap), nr = nrVon(c), l = [], ok = 0, i, a, j, t, lab, erg = [], se, gut = 0, hast = 0, streng = k.pv && Date.now() - k.pv < 36e6; if (c.sofort) { blase('aydin', 'Könntest du das jetzt jemandem erklären?', true); ich(SELBST[k.ant.se || 0], false, true); return; }
    await ART.von({ von: 'aydin', t: 'Könntest du das jetzt jemandem erklären?' }, c); if (c.id !== lauf) return;
    a = antwort(SELBST.map(function (x, i) { return '<button type="button" class="antw" data-j="' + i + '"' + (SR.test ? ' data-ok="1"' : '') + '><span>' + x + '</span></button>'; }).join(''));
    j = await new Promise(function (r) { a.onclick = function (ev) { var b = ev.target.closest('.antw'); if (!b || c.id !== lauf) return; a.onclick = null; SR.klang('ich'); r(+b.dataset.j); }; }); k.ant.se = se = j; antwort(''); ich(SELBST[j]); await pause(350, c.id);
    await ART.von({ von: 'aydin', t: DARAUF[j] }, c); if (c.id !== lauf) return;
    akteZu(); for (i = 0; i < 4; i++) { t = SR.kontrolle(nr, l, i); if (!t) break; l.push(t.id); j = await stelle(t, c, 'pr' + i, 15); if (j) ok++; if (j === 2) gut++; else if (j && SR.hast) hast++; erg.push([SR.knVon(t), j]); if (c.id !== lauf) return; }
    akteAuf(); k.pv = Date.now(); k.pq = Math.max(k.pq || 0, streng && gut < 4 ? Math.min(gut, 2) : gut); SR.lernziel(k, erg); SR.sichern(); lab = SR.kap(c.kap).kern; lab = lab && SR.kap(c.kap).s.filter(function (x) { return x.labor === lab; })[0];
    lab = lab ? [' Schau dir „' + SR.k(lab.n) + '“ noch einmal an.', ' „' + SR.k(lab.n) + '“ hilft dir dabei.', ' Am besten übst du das mit „' + SR.k(lab.n) + '“.'][nr % 3] : '';
    await ART.von({ von: 'aydin', t: ok >= 3 && k.pq < 3 ? (hast ? 'Richtig. Aber so schnell kann das niemand lesen. Für den zweiten Stern nimm dir Zeit: Tippe gleich auf „Vier Fragen noch einmal“.' : streng && ok === 3 ? 'Drei von vier. Beim zweiten Anlauf am selben Tag brauchst du alle vier. Morgen genügen wieder drei.' : 'Richtig. Die Lösungen hast du heute schon gesehen. An einem anderen Tag zählt es für den zweiten Stern.') : ok === 4 ? [['Viermal richtig. Das sitzt.', 'Vier von vier. Du hast dich nicht getäuscht.'], ['Viermal richtig. Du kannst mehr, als du denkst.', 'Alles richtig. Trau dir ruhig mehr zu.'], ['Viermal richtig, und du warst dir nicht sicher! Du kannst mehr, als du denkst.', 'Alles richtig. Das war kein Glück.']][se][nr % 2] : ok === 3 ? ['Drei von vier sofort richtig. Das reicht für den zweiten Stern.', 'Drei richtig, eine offen. Der zweite Stern gehört dir.'][nr % 2] : (se === 2 ? 'Du hast dich richtig eingeschätzt. Das ist auch eine Leistung.' : se === 1 ? 'Ein Teil sitzt, ein Teil noch nicht. Dafür fragen wir ja nach.' : 'Es fühlte sich sicherer an, als es ist. Das passiert jedem.') + lab }, c);
  };
  // Solange die vier Fragen laufen, ist die Akte zu: Sonst steht der Merksatz direkt darüber, und Ablesen ist kein Können.
  function akteZu() { $('ch-wand').hidden = true; [].forEach.call(strom().children, function (x) { x.classList.add('zugeklappt'); }); dazu('<div class="aktezu"><svg viewBox="0 0 64 52" aria-hidden="true"><path d="M4 10a5 5 0 0 1 5-5h16l6 7h24a5 5 0 0 1 5 5v26a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" fill="#c9a266"/><path d="M4 19h56v24a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" fill="#e0bd84"/><path d="M4 33h56v7H4z" fill="#ff3f68"/><circle cx="32" cy="36.500" r="7" fill="#ff3f68" stroke="#fff" stroke-width="2"/></svg><p><b>Die Akte ist zu.</b><br>Was weißt du noch? Nach den vier Fragen geht sie wieder auf.</p></div>'.replace('36.500', '36.5')); zuletzt = null; }
  function akteAuf() { $('ch-wand').hidden = false; [].forEach.call(strom().querySelectorAll('.zugeklappt'), function (x) { x.classList.remove('zugeklappt'); }); var z = strom().querySelector('.aktezu'); if (z) z.remove(); runter(); }
  // Profi: Stand der richtige Grund auch in der eigenen Begründung?
  function vergleiche(id, c) {
    var k = SR.kapStand(c.kap), W = [['Ja, genau das', 'Dann hast du ihn ganz allein widerlegt. Stark.'], ['So ähnlich', 'Das zählt. Beim nächsten Mal wird es noch genauer.'], ['Nein, das fehlte', 'Gut, dass du es merkst. Jetzt kennst du den besten Beweis.']], a = antwort('<p class="frage">Du hattest geschrieben: „' + SR.esc(k.ant['wb-' + id]) + '“ Stand der richtige Grund schon darin?</p>' + W.map(function (x, i) { return '<button type="button" class="antw" data-j="' + i + '"' + (SR.test && !i ? ' data-ok="1"' : '') + '><span>' + x[0] + '</span></button>'; }).join(''));
    return new Promise(function (r) { a.onclick = async function (ev) { var b = ev.target.closest('.antw'); if (!b || c.id !== lauf) return; a.onclick = null; SR.klang('ich'); k.ant['wv-' + id] = +b.dataset.j; SR.sichern(); antwort(''); zuletzt = null; ich(W[+b.dataset.j][0]); await ART.von({ von: 'aydin', t: W[+b.dataset.j][1].replace('ihn ganz allein widerlegt', SR.THESEN[id].ja ? 'es ganz allein begründet' : 'ihn ganz allein widerlegt') }, c); r(); }; });
  }
  // Eigene Antwort auf die Leitfrage: ein Satz mit eigenen Worten, auf liniertem Papier. Die Lehrkraft sieht ihn im Raum.
  function gruende(id, t, c) {
    var k = SR.kapStand(c.kap), a = antwort('<p class="frage">Welche Beobachtung zeigt, dass er ' + (t.ja ? 'recht hat' : 'unrecht hat') + '? Begründe erst selbst. Danach kommt die Auswahl.</p><textarea class="eigen tafel" rows="2" maxlength="260" aria-label="Deine Begründung"></textarea><div class="zweik"><button type="button" class="knopf" data-a="ok">Fertig</button></div>'), x = a.querySelector('textarea'); if (SR.test) x.value = 'Das zeigt die Beobachtung aus dem Test.';
    if (SR.S.vor) SR.lies('Welche Beobachtung zeigt das? Begründe erst selbst.', 'aydin');
    return new Promise(function (r) { a.onclick = function (ev) { var b = ev.target.closest('[data-a]'), w = x.value.trim(); if (!b || c.id !== lauf) return; SR.klang('tipp'); if ((w.match(/[a-zäöüß0-9]+/gi) || []).length < 4) { a.querySelector('.frage').textContent = 'Schreib einen ganzen Satz: Was hast du gesehen oder gemessen?'; x.focus(); return; } if (SR.grob(w)) { a.querySelector('.frage').textContent = GROB; x.focus(); return; } a.onclick = null; x.blur(); k.ant['wb-' + id] = w.slice(0, 260); SR.sichern(); if (SR.raum && SR.raum.text) SR.raum.text('wb-' + id, w.slice(0, 260)); antwort(''); zuletzt = null; ich(SR.esc(w)); setTimeout(r, SR.schnell ? 5 : 500); }; });
  }
  // Steckt mindestens ein Baustein im Satz? Die Endung ist egal.
  function chemie(x, s) { x = x.toLowerCase(); return !s.bau || SR.k(s.bau).concat(SR.k(s.x) || []).join(' ').toLowerCase().split(/[^a-zäöüß0-9]+/).some(function (w) { return w.length > 1 && x.indexOf(w.length > 5 ? w.slice(0, -2) : w) >= 0; }); }
  // Taugt ein eigener Satz als Baustein für den Bericht? Er braucht einen Fachbegriff und darf keinen typischen Fehler enthalten.
  SR.satzGut = function (s, x) { return !!x && chemie(x, s) && !SR.satzFehler(s.merk, x); };
  // Markiert die nächste Lücke „…“ aus dem Satzanfang. Was das Kind dann tippt, ersetzt sie.
  function luecke(t) { var i = t.value.indexOf('…'); if (i >= 0) { t.focus(); try { t.setSelectionRange(i, i + 1); } catch (e) {} } return i >= 0; }
  var GROB = 'Das lesen hier auch andere. Schreib es ohne Beleidigung.';
  function selbst(s, c, ff, eid) {
    var gebeten = !!SR.test, gestutzt = !!SR.test, stutz, k = SR.kapStand(c.kap), hilf = SR.S.stufe === 1, e = dazu('<div class="buch"><h3>Deine Antwort</h3>' + ff + '<textarea class="eigen" rows="3" maxlength="260" aria-label="Deine Antwort" placeholder="Hier tippen und schreiben">' + (hilf ? SR.esc(s.an) : '') + '</textarea></div>'), t = e.querySelector('textarea'), a = antwort('<p class="frage">' + SR.esc(s.bitte || 'Antworte mit eigenen Worten. Ein Satz reicht.') + '</p>' + (s.bau ? '<p class="klein bau">Bausteine: ' + SR.k(s.bau).map(function (x) { return '<button type="button" class="bst" data-b="1">' + SR.esc(x) + '</button>'; }).join(' ') + '</p>' : '') + (SR.raum && SR.raum.code() ? '<p class="klein leise liest">Deine Lehrkraft liest deinen Satz. Vielleicht zeigt sie ihn vorn, immer ohne deinen Namen. <button type="button" class="haken' + (SR.S.privat ? ' an' : '') + '" data-p="1" aria-pressed="' + !!SR.S.privat + '">Nicht vorn zeigen</button></p>' : '') + '<div class="zweik">' + (hilf ? '' : '<button type="button" class="knopf zwei" data-a="an">Satzanfang zeigen</button>') + '<button type="button" class="knopf" data-a="ok">Fertig</button></div>'); if (SR.S.vor) SR.lies(SR.klar(e.querySelector('.mfrage').textContent) + ' ' + (s.bitte || 'Antworte mit eigenen Worten. Ein Satz reicht.'), 'aydin');
    t.addEventListener('focus', function () { setTimeout(function () { e.scrollIntoView({ block: 'center' }); }, 280); }); if (hilf) t.addEventListener('focus', function () { setTimeout(function () { if (t.value === s.an) luecke(t); }, 60); }, { once: true }); if (SR.test) t.value = 'Das ist ein Satz aus dem Test, denn der Test schreibt ihn selbst.';
    return new Promise(function (r) { a.onclick = function (ev) {
      var bs = ev.target.closest('[data-b]'), pr = ev.target.closest('[data-p]'); if (bs) { SR.klang('tipp'); SR.einfuegen(t, bs.textContent); return; } if (pr) { SR.klang('tipp'); SR.S.privat = !SR.S.privat; pr.classList.toggle('an', !!SR.S.privat); pr.setAttribute('aria-pressed', !!SR.S.privat); SR.sichern(); return; }
      var b = ev.target.closest('[data-a]'), x = t.value.trim(), n; if (!b || c.id !== lauf) return; SR.klang('tipp'); if (b.dataset.a === 'an') { if (!x) t.value = s.an; b.remove(); if (!luecke(t)) t.focus(); return; }
      n = x.replace(s.an.replace(/ ?…$/, ''), ' ').replace(/…/g, ' ').split(/\s+/).filter(function (y) { return /[a-zäöü0-9]/i.test(y); }).length; if (n < 4 || x === s.an) { a.querySelector('.frage').textContent = 'Schreib einen ganzen Satz. Er muss nicht perfekt sein.'; t.focus(); return; }
      if (SR.grob(x)) { a.querySelector('.frage').textContent = GROB; t.focus(); return; }
      if (!SR.test && (n = SR.unfertig(x))) { a.querySelector('.frage').textContent = n; if (!luecke(t)) t.focus(); return; }
      if (!gebeten && !chemie(x, s)) { gebeten = true; a.querySelector('.frage').textContent = 'Da fehlt noch die Chemie. Bau mindestens einen Baustein ein. Oder tippe noch einmal auf „Fertig“.'; t.focus(); return; }
      if (!gestutzt && (stutz = SR.satzFehler(s.merk, x))) { gestutzt = true; a.querySelector('.frage').innerHTML = SR.tx('Dr. Aydin stutzt: **' + stutz + '** Ändere deinen Satz. Bist du sicher, tippe noch einmal auf „Fertig“.'); SR.klang('nein'); t.focus(); return; }
      a.onclick = null; k.ant[eid] = x.slice(0, 260); t.blur(); SR.sichern(); if (SR.raum && SR.raum.text) SR.raum.text(s.merk, k.ant[eid]); SR.klang('ich'); antwort(''); e.innerHTML = '<h3>Deine Antwort</h3>' + ff + '<p class="eigen">' + SR.esc(k.ant[eid]) + '</p>'; runter(true); setTimeout(r, SR.schnell ? 5 : 500);
    }; });
  }
  // Knopf „Noch einmal“ an einem erledigten Labor. Die Lehrkraft kann das Wiederholen sperren.
  var WDH = '<button type="button" class="wdh">Noch einmal</button>'; function best(l, vor) { var z = SR.S.lz[l]; if (l === 'vorhersage') return '<span class="best">festgelegt</span>'; if (/^(sieb|tatort|stollen)$/.test(l)) return ''; return z && z.b >= 100 ? '<span class="best">fehlerfrei</span>' : z && vor && z.b > vor ? '<span class="best">besser als vorhin</span>' : ''; }
  function wdh(e, s, c) { var b = e.querySelector('.wdh'); b.dataset.l = s.labor; e.querySelector('h3').insertAdjacentHTML('beforeend', best(s.labor)); b.addEventListener('click', function () { SR.klang('tipp'); if (gesperrt(s.labor)) { SR.hinweis('Dieses Labor hat deine Lehrkraft gerade gesperrt.'); return; } var vor = (SR.S.lz[s.labor] || {}).b || 0; SR.labor(s.labor, s, c.kap, true).then(function () { var x = e.querySelector('.best'); if (x) x.remove(); e.querySelector('h3').insertAdjacentHTML('beforeend', best(s.labor, vor)); }); }); SR.wdhMal(); }
  function gesperrt(l) { return !!(SR.raum && SR.raum.zu(l)); }
  SR.wdhMal = function () { [].forEach.call(document.querySelectorAll('.wdh[data-l]'), function (b) { var z = gesperrt(b.dataset.l); b.classList.toggle('zu', z); b.textContent = z ? 'Gesperrt' : 'Noch einmal'; }); };
  function antippen(text, c) { return new Promise(function (r) { var a = antwort('<button type="button" class="knopf zwei">' + text + '</button>'); a.querySelector('button').addEventListener('click', function () { if (c.id !== lauf) return; SR.klang('tipp'); SR.stille(); antwort(''); r(); }); if (SR.schnell) setTimeout(function () { a.querySelector('button') && a.querySelector('button').click(); }, 5); }); }
  var REIHE = ['anruf', 'labor', 'rueck', 'wahl', 'merk', 'beweis', 'these', 'weg', 'person', 'foto', 'film', 'wende', 'wort', 'echt', 'etikett', 'meinung', 'stopp', 'frage', 'zurueck', 'pruef', 'von'];

  // „Was bisher geschah“: am Anfang eines Kapitels, wenn das letzte einen Tag her ist oder das Kind etwas verpasst hat.
  // Das löst auch Aydins „Ich merke es mir“ ein: Der eigene Verdacht steht dabei.
  function bisher(K) {
    var S = SR.S, n = SR.KAP.indexOf(K), vor = SR.KAP.slice(0, n), da = function (V) { var k = S.kap[V.id]; return !!(k && k.fertig); }, fehlt = vor.some(function (V) { return !da(V); }), z = S.w.filter(function (x) { return n && x.m === vor[n - 1].id; }).pop(), l, v, w;
    if (!n || (!fehlt && z && Date.now() - z.t < 36e6)) return '';
    l = vor.filter(function (V, i) { return i >= n - 2 || (fehlt && (!i || V.id === 'k3' || V.id === 'k4')); });   // fehlt etwas, gehören der Anfang, die Verdächtigen und die Wende dazu
    v = n > 6 && n < 8 && (S.kap.k6 || { ant: {} }).ant.w74 !== undefined ? ['k6', 'w74'] : n > 2 && n < 8 && (S.kap.k3 || { ant: {} }).ant.w34 !== undefined ? ['k3', 'w34'] : null; if (v) w = SR.kap(v[0]).s.filter(function (x) { return x.wahl === v[1]; })[0].o[S.kap[v[0]].ant[v[1]]][0];
    return '<div class="buch bisher"><h3>Was bisher geschah</h3>' + (fehlt && !da(vor[0]) ? [['hellwig', 'Hellwig', 'Kommissar. Hat immer eine Meinung, selten einen Beweis.'], ['aydin', 'Dr. Aydin', 'Chemikerin im Labor der Polizei. Sie arbeitet mit dir.'], ['falk', 'Robin Falk', 'Schatzjäger. Seit Freitag verschwunden.']].map(function (p) { return '<div class="bi-p"><i style="background-image:url(img/' + p[0] + '.jpg)"></i><p><b>' + p[1] + '</b><br>' + p[2] + '</p></div>'; }).join('') : '') +
      '<p><b>Das wissen wir</b></p><ul>' + l.map(function (V) { return '<li>' + SR.esc(V.rb) + '</li>'; }).join('') + '</ul><p><b>Das ist offen</b><br>' + SR.esc(vor[n - 1].cliff) + '</p>' + (w ? '<p><b>Dein Verdacht</b><br>' + SR.esc(w) + '</p>' : '') + '</div>';
  }
  // Spielt ein Kapitel ab dem gespeicherten Schritt
  SR.kapitel = async function (id) {
    var K = SR.kap(id), k = SR.kapStand(id), mein = ++lauf, i, s, art; if (!K) return;
    var alt = k.fertig && k.i >= K.s.length;
    SR.zeig('kapitel'); $('ch-wand').hidden = false; SR.hinter(K.bild, 'rgba(20,10,26,.42)'); SR.akzent(K.ph); zuletzt = null; stick = false; $('ch-titel').textContent = K.n; strom().innerHTML = ''; strom().classList.add('sofort'); antwort(''); wandF = ''; wand();
    SR.ort = { k: id, i: k.i, t: Date.now() }; SR.kopfPunkte(); SR.nochmal = !!k.fertig; SR.zaehlNeu();
    for (i = 0; i < Math.min(k.i, K.s.length); i++) { s = K.s[i]; if (s.nur && s.nur !== SR.S.kurs || s.wenn && !k.ant[s.wenn] || s.raum && !(SR.raum && SR.raum.code())) continue; art = REIHE.filter(function (a) { return a in s; })[0]; await ART[art](s, { sofort: true, id: mein, kap: id }); if (mein !== lauf) return; }
    strom().classList.remove('sofort'); runter(); fort(K, i);
    if (alt) {   // schon gelöst: alles nachlesen, Labore wiederholen oder neu anfangen
      var st = SR.sterne(id), a = antwort('<p class="frage">' + 'Gelöst mit ' + st + (st === 1 ? ' Stern.' : ' Sternen.') + '' + '</p><button type="button" class="knopf" data-w="akte">Zur Fallakte</button><button type="button" class="knopf zwei" data-w="neu">Kapitel von vorn spielen</button>');
      a.onclick = function (e) { var b = e.target.closest('[data-w]'); if (!b) return; SR.klang('tipp'); a.onclick = null; if (b.dataset.w === 'akte') { SR.akte(); return; } k.i = 0; k.ant = {}; SR.sichern(); SR.kapitel(id); }; return;
    }
    var bi = !k.i && !SR.test && bisher(K); if (bi) { dazu(bi); if (SR.S.vor) SR.lies(SR.klar(strom().lastElementChild.innerText), 'aydin'); await antippen('Weiter', { id: mein }); if (mein !== lauf) return; }
    for (; i < K.s.length; i++) {
      s = K.s[i]; if (s.nur && s.nur !== SR.S.kurs || s.wenn && !k.ant[s.wenn] || s.raum && !(SR.raum && SR.raum.code())) { k.i = i + 1; continue; } art = REIHE.filter(function (a) { return a in s; })[0]; SR.ort = { k: id, i: i, t: Date.now() };
      await ART[art](s, { sofort: false, id: mein, kap: id }); if (mein !== lauf) return; k.i = i + 1; fort(K, i + 1); SR.sichern();
    }
    (SR.k(SR.LEXK[id]) || []).forEach(function (w) { SR.S.lex[w] = 1; });   // alle Fachwörter des Kapitels ins Laborbuch
    var neu = !k.fertig; k.fertig = true; if (SR.S.stufe === 3) k.profi = 1; if (neu) { SR.S.w.push({ m: id, t: Date.now() }); if (SR.S.w.length > 30) SR.S.w.shift(); } SR.sichern(); await SR.warte(500); if (mein !== lauf) return; await SR.ergebnis(K, neu);
  };
  function fort(K, i) { $('ch-fort').style.width = (i / K.s.length * 100) + '%'; }
  SR.kapitelZu = function () { lauf++; $('anruf').classList.remove('an'); ueber = null; document.body.classList.remove('wende'); $('ch-weiter').hidden = true; SR.stille(); };
  $('ch-weiter').addEventListener('click', function () { if (ueber) ueber(); });
  document.addEventListener('click', function (e) { if (ueber && e.target.closest && e.target.closest('#strom') && !e.target.closest('button')) ueber(); });
})();
