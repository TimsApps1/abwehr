// Der Rahmen für alle Labore: Kopfzeile, Auftrag, Tipps, Merkhilfe, Rückmeldung, Knöpfe.
// Jedes Labor steht in SR.LAB[name] = async function (L, p) { ... }.
window.SR = window.SR || {}; SR.LAB = SR.LAB || {};
(function () {
  'use strict';
  var $ = SR.$;
  SR.ZEICHEN = {
    zurueck: '<svg viewBox="0 0 24 24" width="26" height="26"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    zu: '<svg viewBox="0 0 24 24" width="24" height="24"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
    tipp: '<svg viewBox="0 0 24 24"><path d="M12 3a6.5 6.5 0 0 0-3.8 11.8c.7.5 1.1 1.3 1.1 2.2h5.4c0-.9.4-1.7 1.1-2.2A6.5 6.5 0 0 0 12 3zM9.6 19.2h4.8M10.4 21.6h3.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    buch: '<svg viewBox="0 0 24 24"><path d="M4 5.5C6.5 4 9.5 4 12 5.5 14.5 4 17.5 4 20 5.5V19c-2.5-1.5-5.5-1.5-8 0-2.5-1.5-5.5-1.5-8 0zM12 5.5V19" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    ton: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 9v6h4l5 4V5L7 9H3zm12.5 3a4 4 0 0 0-2.2-3.6v7.2a4 4 0 0 0 2.2-3.6zM13.3 3.6v2.1a6.5 6.5 0 0 1 0 12.6v2.1a8.6 8.6 0 0 0 0-16.8z"/></svg>',
    stumm: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 9v6h4l5 4V5L7 9H3z"/><path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    abspielen: '<svg viewBox="0 0 24 24" class="p1"><path fill="currentColor" d="M8 5l11 7-11 7z"/></svg><svg viewBox="0 0 24 24" class="p2"><path fill="currentColor" d="M7 6h4v12H7zM13 6h4v12h-4z"/></svg>',
    schloss: '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2" fill="currentColor"/><path d="M8 10.5V7.6a4 4 0 0 1 8 0v2.9" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>',
    stern: '<path d="M12 2.6l2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.9z"/>'
  };
  SR.stern = function (voll) { return '<svg class="stern' + (voll ? ' v' : '') + '" viewBox="0 0 24 24">' + SR.ZEICHEN.stern + '</svg>'; };

  // Punkte fliegen an der Stelle auf, an der man sie verdient hat
  SR.flug = function (text, x, y) { var d = SR.el('<div class="flug"></div>'); d.textContent = text; d.style.left = (x === undefined ? innerWidth / 2 : x) + 'px'; d.style.top = (y === undefined ? innerHeight * 0.42 : y) + 'px'; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 1350); };

  // Was ein Labor erst herausfinden lässt, steht vorher nicht in der Merkhilfe. frei = im laufenden Labor schon gefunden
  function merkhilfe(kap, frei, name) {
    var u = kap === 'k2' || name === 'titration' || name === 'becken' || name === 'magen' ? 'universal' : 'rotkohl', h = '<h3>Merkhilfe</h3>', L = (SR.S.kap[kap] || {}).lab || {}, sperre = { k1: 'indikator', k3: 'phantom', k4: 'saeuretest' }[kap];
    function da(x) { return SR.alleHilfe || L[x] || frei; }
    if (sperre && !da(sperre)) return h + '<p>Das findest du gleich selbst heraus. Danach steht es hier.</p>';
    if (kap === 'k1' || kap === 'k2' || kap === 'k5' || name === 'titration') h += '<p>So färbt sich ' + (u === 'universal' ? 'Universalindikator' : 'Rotkohlsaft') + ':</p><div class="phl" style="background:' + SR.farbe.verlauf(u) + '"></div><div class="phz"><span>0</span><span>7</span><span>14</span></div><div class="phz"><span>sauer</span><span>neutral</span><span>alkalisch</span></div>';
    if (kap === 'k2' && da('verduennen')) h += '<p style="margin-top:8px">Ein pH-Schritt ist Faktor <b>10</b>.</p>';
    if (kap === 'k3' || kap === 'k5' || kap === 'k7') h += '<p><b>Säure:</b> {H^+} und Säurerest-Ion<br><b>Lauge:</b> {OH^-} und Metall-Ion<br>Salzsäure: {Cl^-} Chlorid<br>Schwefelsäure: {SO4^2-} Sulfat<br>Salpetersäure: {NO3^-} Nitrat</p>';
    if (kap === 'k4') h += '<p><b>Unedel</b>, reagiert mit Säure: Magnesium, Zink, Eisen<br><b>Edel</b>, reagiert nicht: Kupfer, Gold<br><b>Metall + Säure</b> gibt Wasserstoff, <b>Kalk + Säure</b> gibt Kohlenstoffdioxid</p>';
    if (kap === 'k6') h += '<p>Gleiche Ladungen stoßen sich ab, verschiedene ziehen sich an.' + (da('molekuel') ? '<br>Wasser: am <b>Sauerstoff</b> leicht negativ (δ−), am <b>Wasserstoff</b> leicht positiv (δ+).' : '') + '</p>';
    if (kap === 'k7') h += '<p>Flammenfarben:<br>Calcium ziegelrot, Natrium gelb, Kalium violett</p>';
    if (name === 'protonen') h += '<p>{H^+} abgeben: <b>Säure</b>' + (SR.S.kurs === 'E' ? ', Donator' : '') + '<br>{H^+} aufnehmen: <b>Base</b>' + (SR.S.kurs === 'E' ? ', Akzeptor' : '') + '</p>';
    if (kap === 'k9') h += '<p>Lies die Aussage genau: Welches Wort ist falsch? Such dann den Beweis, der genau dazu passt.</p>';
    return h.replace(/\{([^}]+)\}/g, function (_, f) { return SR.formel(f); });
  }

  var MODELL = 'Echte Teilchen haben keine Farbe und keine Buchstaben. Und es fehlt viel Wasser: Bei pH 1 kommen auf jedes Wasserstoff-Ion mehr als 500 Wassermoleküle. Das Modell lässt sie weg, damit du die Ionen siehst.';
  // Öffnet ein Labor. Liefert true, wenn es zu Ende gespielt wurde, false beim Verlassen. wieder = schon gelöst, wird noch einmal gespielt
  SR.labor = function (name, s, kap, wieder) {
    return new Promise(function (aus) {
      var wurzel = $('labor'), weg = [], tot = false, tipps = [], tippF = null, fehlR = 0, fort = 0, merkt = false, probiert = true, tippT = 0, tn = 0, aktion = null, frei = false;
      wurzel.className = 'schirm l-' + name + (name === 'tatort' || name === 'stollen' ? ' foto' : '');
      wurzel.innerHTML = '<header class="lb-kopf"><button type="button" class="zur" aria-label="Zurück zum Fall">' + SR.ZEICHEN.zurueck + '<span>Fall</span></button><b></b><button type="button" class="chip vork" aria-label="Auftrag vorlesen">' + SR.ZEICHEN.ton + '</button><button type="button" class="chip merkk" aria-label="Merkhilfe">' + SR.ZEICHEN.buch + '<span class="nurbreit">Merkhilfe</span></button><button type="button" class="chip handk" aria-label="Hilfe" hidden>' + (SR.HAND || '') + '</button><button type="button" class="chip tippk">' + SR.ZEICHEN.tipp + 'Tipp</button></header>' +
        '<div class="lb-auftrag"><span class="nr" hidden></span><p></p></div><div class="lb-feld"></div><footer class="lb-fuss"><p class="lb-meld" role="status" aria-live="polite"></p><div class="lb-knoepfe"></div></footer>';
      var q = function (x) { return wurzel.querySelector(x); }; q('.lb-kopf b').textContent = SR.k(s.n);
      var L = {
        kap: kap, echt: !!(!wieder && kap && (SR.S.kap[kap] || {}).echt && SR.S.kap[kap].echt[name]), el: wurzel, feld: q('.lb-feld'), fuss: q('.lb-fuss'), E: SR.S.kurs === 'E', stufe: SR.S.stufe, tippZahl: 0,
        auftrag: function (t, i, von) { if (tot) return; q('.lb-auftrag p').innerHTML = SR.tx(SR.k(t)); q('.lb-auftrag .nr').hidden = !i; if (i) q('.lb-auftrag .nr').textContent = i + ' von ' + von; if (t) fort++; fehlR = 0; L.tippZahl = 0; L.meldung(''); L.vorText = SR.k(t); if (SR.S.vor) SR.lies(SR.k(t), 'aydin'); },
        meldung: function (t, art) { if (tot) return; var m = q('.lb-meld'); m.className = 'lb-meld' + (art ? ' ' + art : ''); m.innerHTML = t ? SR.tx(SR.k(t)) : ''; if (art === 'nein') { SR.klang('nein'); probiert = true; if (++fehlR === 3 || fehlR === 6) hilft(); } if (art === 'ok') fehlR = 0; if (art === 'ok') SR.klang('ok'); if (t && SR.S.vor) SR.lies(SR.k(t), 'aydin'); },
        tipps: function (l, fn) { if (tot) return; tipps = SR.k(l) || []; tippF = fn || null; tn = 0; aktion = null; q('.tippk').hidden = !tipps.length; knopfTipp(); }, tippen: function (f) { if (tot) return; aktion = f; q('.tippk').hidden = !f; },
        knoepfe: function (l) { if (tot) return []; var k = q('.lb-knoepfe'); k.innerHTML = ''; k.classList.remove('fragen'); if (SR.schuetze && l && l.length > 1) SR.schuetze(); return (l || []).map(function (x) { var b = SR.el('<button type="button" class="knopf ' + (x[2] || '') + '"></button>'); b.innerHTML = SR.tx(x[0]); b.addEventListener('click', function () { if (!b.disabled) { SR.klang('tipp'); x[1](b); } }); k.appendChild(b); return b; }); },
        weiter: function (t, art) { return new Promise(function (r) { L.knoepfe([[t || 'Weiter', function () { L.knoepfe([]); r(); }, art]]); }); },
        // Eine Frage mit Antworten im Labor: o = [[Text, Rückmeldung, richtig]], liefert die Zahl der Fehlversuche. opt.einmal = nach jeder Antwort geht es weiter
        frage: function (id, basis, t, o, opt) { return new Promise(function (r) { if (tot) return; var v = 0, l = SR.mischen(SR.k(o)); if (t) L.auftrag(t); var bs = L.knoepfe(l.map(function (x) { return [x[0], function (b) { if (x[2] || opt && opt.einmal) { if (x[2]) SR.merkeErst(id, v === 0); else SR.merkeErst(id, false, x[0]); bs.forEach(function (y) { y.disabled = true; }); b.disabled = false; if (x[2] || opt.tipp) L.punkte(id, basis, v > 1 ? 9 : v, b); if (x[2] && opt && opt.ja) opt.ja(); L.meldung(x[2] ? SR.lob(x[1]) : x[1], x[2] ? 'ok' : ''); SR.warte(300).then(function () { L.weiter().then(function () { r(v); }); }); } else { SR.merkeErst(id, false, x[0]); v++; b.disabled = true; L.meldung(x[1], 'nein'); if (opt && opt.nein) opt.nein(v); } }, 'zwei']; })); q('.lb-knoepfe').classList.add('fragen'); if (SR.test) bs.forEach(function (b, i) { if (l[i][2]) b.dataset.ok = 1; }); }); },
        // Vermutung vor dem Versuch: Es gibt kein Falsch. o = [[Text, stimmt], …]. Danach zeigt der Versuch, was stimmt.
        vermutung: function (id, t, o) { return new Promise(function (r) { if (tot) return; L.auftrag(t); var bs = L.knoepfe(SR.k(o).map(function (x) { return [x[0], function (b) { SR.merkeErst(id, !!x[1], x[1] ? undefined : x[0]); L.punkte('v-' + id, 10, 0, b); L.knoepfe([]); r({ ok: !!x[1], t: x[0].replace(/\.$/, '') }); }, 'zwei']; })); q('.lb-knoepfe').classList.add('fragen'); if (SR.test) bs.forEach(function (b, i) { if (SR.k(o)[i][1]) b.dataset.ok = 1; }); }); },
        punkte: function (id, basis, versuch, el) { if (tot) return { p: 0, neu: 0 }; var e = SR.werten(kap, id, basis, versuch, L.tippZahl), r = el && el.getBoundingClientRect ? el.getBoundingClientRect() : null; if (e.neu) SR.flug('+' + e.neu, r ? r.left + r.width / 2 : undefined, r ? r.top : undefined); if (SR.kopfPunkte) SR.kopfPunkte(); return e; },
        punkteZeigen: function (n) { if (n) SR.flug('+' + n); if (SR.kopfPunkte) SR.kopfPunkte(); },
        // Angefangenes merken: x = Nummer der Runde. Wer das Labor verlässt, macht dort weiter.
        stand: kap && !wieder && ((SR.S.kap[kap] || {}).ls || {})[name] || 0, merken: function (x) { if (tot || !kap || wieder) return; var k = SR.kapStand(kap); k.ls = k.ls || {}; k.ls[name] = x; merkt = true; SR.sichern(); },
        warte: function (ms) { return SR.warte(ms).then(function () { return tot ? new Promise(function () {}) : undefined; }); },
        auf: function (f) { weg.push(f); return f; }, uhr: function (f) { L.auf(SR.uhr.an(f)); }, lebt: function () { return !tot; },
        // Kleiner Knopf „Modell“ an einem Teilchenbild: sagt, was in echt anders ist
        modell: function (wo, t) { if (tot || !wo) return; var b = SR.el('<button type="button" class="modellk" aria-label="Modell: Was ist in echt anders?">Modell</button>'); b.addEventListener('click', function (e) { e.stopPropagation(); SR.klang('tipp'); SR.fenster('<div class="fe"><div class="anhaenger"><span class="nr">Modell</span><h2>Was ist in echt anders?</h2><p>' + SR.tx(t || MODELL) + '</p></div><button type="button" class="knopf zu">Alles klar</button></div>'); }); wo.appendChild(b); },
        // Kleines Schild an gefärbten Lösungen: Säuren und Laugen haben von sich aus keine Farbe
        gefaerbt: function (wo) { if (tot || !wo) return; var b = SR.el('<button type="button" class="modellk gefk" aria-label="Woher kommt die Farbe?">mit Indikator gefärbt</button>'); b.addEventListener('click', function (e) { e.stopPropagation(); SR.klang('tipp'); SR.fenster('<div class="fe"><div class="anhaenger"><span class="nr">Indikator</span><h2>Woher kommt die Farbe?</h2><p>Säuren und Laugen sind meistens klar wie Wasser. Hier ist überall Universalindikator dabei: Rot heißt sauer, Grün neutral, Blau alkalisch.</p></div><button type="button" class="knopf zu">Alles klar</button></div>'); }); wo.appendChild(b); },
        // Selbst rechnen und die Zahl eintippen. Eigener Ziffernblock, weil die Bildschirmtastatur das Labor verdecken würde.
        zahl: function (id, basis, t, soll, rueck, tipps, gut) { return new Promise(function (r) { if (tot) return; var w = '', v = 0, k = q('.lb-knoepfe'), z, komma = soll % 1 !== 0; L.auftrag(t); if (tipps) L.tipps(tipps); L.knoepfe([]); z = SR.el('<div class="zblock"><output aria-label="Deine Zahl">?</output>' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(function (n) { return '<button type="button" data-n="' + n + '">' + n + '</button>'; }).join('') + (komma ? '<button type="button" data-n=",">,</button>' : '') + '<button type="button" data-n="x" aria-label="Letzte Ziffer löschen">⌫</button><button type="button" class="knopf" data-n="ok">Prüfen</button></div>'); k.appendChild(z); function zeig() { z.querySelector('output').textContent = w || '?'; }
          function pruef() { var n = +w.replace(',', '.'); if (!w) { L.meldung('Tippe zuerst deine Zahl ein.'); return; } if (Math.abs(n - soll) > 1e-9) { SR.merkeErst(id, false, w); v++; w = ''; zeig(); L.meldung(rueck(n), 'nein'); return; } SR.merkeErst(id, v === 0); L.punkte(id, basis, v > 1 ? 9 : v, z); L.meldung(gut, 'ok'); SR.warte(300).then(function () { L.weiter().then(function () { r(v); }); }); }
          z.addEventListener('click', function (e) { var b = e.target.closest('[data-n]'); if (!b) return; SR.klang('tipp'); if (b.dataset.n === 'ok') pruef(); else { var zi = b.dataset.n; w = zi === 'x' ? w.slice(0, -1) : zi === ',' ? (w.indexOf(',') >= 0 ? w : (w || '0') + ',') : (w + zi).replace(/^0+(?=\d)/, '').slice(0, 6); zeig(); } }); SR.zahlTest = function (n) { w = String(n === undefined ? soll : n).replace('.', ','); zeig(); pruef(); }; }); },
        leer: function () { L.feld.innerHTML = ''; }, wissen: function () { frei = true; }, ende: function () { schluss(true); }
      };
      SR.teilAn(name, wieder); SR.laborZu = function () { schluss(false); };
      function schluss(fertig) { if (tot) return; tot = true; if (fertig && kap && !wieder && (SR.S.kap[kap] || {}).ls) delete SR.S.kap[kap].ls[name]; SR.laborZu = null; SR.teilAus(fertig && SR.laborMax ? SR.laborMax(name) : 0); SR.stille(); weg.forEach(function (f) { try { f(); } catch (e) {} }); wurzel.classList.remove('an'); document.body.classList.remove('im-labor'); [].forEach.call(document.querySelectorAll('.zugbild'), function (x) { x.remove(); }); setTimeout(function () { if (tot && !wurzel.classList.contains('an')) wurzel.innerHTML = ''; }, 380); aus(fertig); }
      // Nach drei Fehlern an derselben Stelle kommt der nächste Tipp von selbst
      function hilft() { setTimeout(function () { if (tot || !tipps.length) return; var t = tipps[Math.min(tn, tipps.length - 1)]; tn = Math.min(tipps.length, tn + 1); knopfTipp(); L.meldung('Die Stelle ist knifflig. Probier es so: ' + t); if (tippF) tippF(tn); }, SR.schnell ? 1 : 1900); }
      function knopfTipp() { q('.tippk').innerHTML = SR.ZEICHEN.tipp + 'Tipp'; }
      if (SR.raum && SR.raum.code() && name !== 'tatort') { q('.handk').hidden = false; SR.handZeigen(); q('.handk').addEventListener('click', function () { var m = !SR.gemeldet(); SR.klang('tipp'); SR.raum.hand(m); SR.handZeigen(); L.meldung(m ? 'Du hast dich leise gemeldet. Das sieht nur deine Lehrkraft.' : 'Die Meldung ist zurückgenommen.'); }); }
      q('.vork').addEventListener('click', function () { SR.lies(L.vorText || '', 'aydin', q('.vork')); });
      q('.zur').addEventListener('click', function () { if (fort < 2 || name === 'bericht' || name === 'nachricht') { schluss(false); return; } SR.klang('tipp'); SR.fenster('<div class="fe"><div class="anhaenger"><span class="nr">Labor verlassen?</span><h2>' + (merkt ? 'Dein Stand ist gemerkt' : 'Dann fängt es von vorn an') + '</h2><p>' + (merkt ? 'Beim nächsten Mal machst du an dieser Stelle weiter.' : 'Deine Punkte behältst du. Die Schritte im Labor beginnen beim nächsten Mal wieder am Anfang.') + '</p></div><button type="button" class="knopf zu" data-w="">Hier bleiben</button><button type="button" class="knopf zwei zu" data-w="weg">Verlassen</button></div>').then(function (w) { if (w === 'weg') schluss(false); }); });
      q('.tippk').addEventListener('click', function () { if (aktion) { SR.klang('tipp'); aktion(); return; } if (!tipps.length) return; if (tn > 0 && tn < tipps.length && !probiert && Date.now() - tippT < 15000 && !SR.test) { SR.klang('tipp'); L.meldung('Probier es erst einmal damit: ' + tipps[tn - 1]); return; } var t = tipps[Math.min(tn, tipps.length - 1)]; if (tn < tipps.length) { tn++; probiert = false; tippT = Date.now(); L.tippZahl++; SR.zaehlTipp(kap); } SR.klang('tipp'); knopfTipp(); L.meldung('Tipp: ' + t + (tn >= tipps.length && !q('.handk').hidden ? ' Hilft das nicht? Tippe oben auf die Hand.' : '')); if (tippF) tippF(tn); });
      function hilfe(auto) { var h = q('.lb-hilfe'); if (h) { h.remove(); return; } h = SR.el('<aside class="lb-hilfe">' + merkhilfe(kap, frei, name) + '<button type="button" class="weg" aria-label="Merkhilfe schließen">' + SR.ZEICHEN.zu + '</button></aside>'); wurzel.appendChild(h); h.querySelector('.weg').addEventListener('click', function () { h.remove(); }); }
      q('.merkk').hidden = SR.S.stufe === 3 || name === 'tatort' || name === 'stollen' || name === 'knie'; q('.merkk').addEventListener('click', function () { hilfe(); });
      q('.tippk').hidden = true;
      wurzel.classList.add('an'); document.body.classList.add('im-labor'); SR.stille();
      Promise.resolve().then(function () { return SR.LAB[name](L, s.p || {}, s); }).then(function () { schluss(true); }, function (e) { console.error(e); L.meldung('Hier ist etwas schiefgegangen. Geh zurück zum Fall und öffne das Labor noch einmal.', 'nein'); });
    });
  };

  // Fläche zum Zeichnen, die das ganze Feld füllt. zeichne(g, w, h, dt) läuft mit der gemeinsamen Uhr.
  SR.flaeche = function (L, zeichne) {
    var c = document.createElement('canvas'); c.className = 'flaeche'; L.feld.appendChild(c); var f = { c: c, g: c.getContext('2d'), pr: 1, w: 1, h: 1 };
    f.mass = function () { var pr = Math.min(window.devicePixelRatio || 1, 2), w = Math.max(10, Math.round(L.feld.clientWidth * pr)), h = Math.max(10, Math.round(L.feld.clientHeight * pr)); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } f.pr = pr; f.w = w; f.h = h; };
    f.pos = function (e) { var r = c.getBoundingClientRect(); return { x: (e.clientX - r.left) * f.pr, y: (e.clientY - r.top) * f.pr }; };
    f.mass(); if (zeichne) L.uhr(function (dt, t) { f.mass(); f.g.clearRect(0, 0, f.w, f.h); zeichne(f.g, f.w, f.h, dt, t); }); return f;
  };
  // Glas mit Schild. o enthält die Angaben für SR.Glas, dazu n = Aufschrift, k = zusätzliche Klasse
  SR.probe = function (L, wo, o) {
    var e = SR.el('<div class="probe ' + (o.k || '') + '"><div class="gl"><canvas></canvas></div>' + (o.n === undefined ? '' : '<div class="schild">' + SR.tx(o.n) + '</div>') + '</div>'); if (wo) wo.appendChild(e);
    e.glas = new SR.Glas(e.querySelector('canvas'), o); L.uhr(function (dt) { if (!e.isConnected) return; e.glas.groesse(); e.glas.takt(dt); }); return e;
  };
  // Blick auf die Teilchen in einem Rahmen mit Aufschrift
  SR.lupe = function (L, wo, o) {
    var e = SR.el('<div class="lupe ' + (o.k || '') + '"><canvas></canvas>' + (o.n === undefined ? '' : '<div class="schild">' + SR.tx(o.n) + '</div>') + '</div>'); if (wo) wo.appendChild(e);
    e.ionen = new SR.Ionen(e.querySelector('canvas'), o); L.uhr(function (dt) { if (e.isConnected) e.ionen.takt(dt); }); return e;
  };
  SR.pipette = function (farbe, text) { return '<div class="teil pipette"><svg viewBox="0 0 40 130" aria-hidden="true"><path d="M13 40V20c0-9 3-15 7-15s7 6 7 15v20z" fill="#c9334f"/><path d="M13 40V20c0-9 3-15 7-15" fill="none" stroke="#ff8ba1" stroke-width="2"/><rect x="11" y="38" width="18" height="6" rx="2" fill="#efe6f4"/><path d="M14 44h12v46l-4 14v18h-4v-18l-4-14z" fill="rgba(226,234,255,.25)" stroke="rgba(236,240,255,.8)" stroke-width="1.6"/><path d="M15.5 58h9v31l-3.6 13v17h-1.8v-17l-3.6-13z" fill="' + farbe + '"/></svg><span>' + (text || '') + '</span></div>'; };
  SR.schrift = function (g, px, dick) { g.font = (dick === 900 ? '900 ' + px + 'px Schild,sans-serif' : (dick || 400) + ' ' + px + 'px Atkinson,sans-serif'); };
  SR.rund = function (g, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
})();
