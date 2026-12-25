/* Wildwuchs · Baumbuch: Steckbriefe der fünf Bäume im Förster-Spiel und die Seite „Mischen?“.
   Wer unten auf einen Baum tippt, sieht zuerst nur, was im Spiel zählt: Wurzeln und Gefahr. „Mehr über die Buche“ zeigt Holz, Tiere und „Wusstest du?“. „Mischen?“ zeigt dasselbe Unglück auf zwei Hängen: nur Fichten und Kiefern gegen gemischt.
   Beide Hänge haben Vorteile. In guten Jahren bringt der Nadelwald mehr Holz, und junge Laubbäume brauchen Schutz vor Rehen.
   Zahlen: Insekten- und Milbenarten nach Brändle und Brandl 2001; Erntealter nach Infotafel Zukunftsbäume (Bad Saulgau) und Merkblatt Eiche (NW-FVA 2021); Waldfläche nach der Bundeswaldinventur 2022. */
(function () {
  'use strict';
  var WW = window.WW, h = WW.h;
  // tl Taler, k1 und k2 kurz für die Anzeige neben dem Hang, hz Holz, wz Wurzeln, g [Bild, Gefahr, warum], t Tierarten, ab ab welcher Stufe pflanzbar
  var B = WW.BAUM = {
    fichte: { n: 'Fichte', art: 'Nadelbaum', tl: 5, k1: 'flache Wurzeln', k2: 'Borkenkäfer', ab: 0, t: 279,
      hz: 'Wächst schnell und gerade, gut für Balken und Papier. Erntereif nach 80 bis 120 Jahren.',
      wz: 'Flach wie ein Teller. An tiefes Wasser kommt sie nicht, und im Sturm kippt sie leicht um.',
      g: ['buchdrucker', 'Borkenkäfer', 'Ohne Wasser fehlt ihr das Harz zur Abwehr. Dann fliegt er von Fichte zu Fichte.'],
      wu: 'Von Natur aus wächst sie hoch in den Bergen. Ins Sauerland brachten sie Menschen, als Bauholz fehlte.' },
    kiefer: { n: 'Kiefer', art: 'Nadelbaum', tl: 4, k1: 'tiefe Wurzeln', k2: 'Waldbrand', ab: 1, t: 335,
      hz: 'Gut für Möbel, Fenster, Dachbalken und Papier. Erntereif nach 80 bis 140 Jahren.',
      wz: 'Eine dicke Wurzel geht senkrecht nach unten. Das hilft bei Sturm und Trockenheit.',
      g: ['waldbrand', 'Waldbrand', 'Nadeln und Harz brennen leicht. Das Feuer läuft von Kiefer zu Kiefer.'],
      wu: 'Sie wächst sogar auf Sand. Kein Baum bedeckt in Deutschland mehr Waldfläche.' },
    buche: { n: 'Buche', art: 'Laubbaum', tl: 3, k1: 'kräftige Wurzeln', k2: 'pralle Sonne', ab: 0, t: 275,
      hz: 'Hart und schwer, gut für Möbel und Spielzeug. Nach 80 Jahren ist sie noch dünn, erntereif erst nach 120 bis 160.',
      wz: 'Viele kräftige Wurzeln gehen schräg nach unten. Sie steht fester als die Fichte.',
      g: ['sonne', 'pralle Sonne', 'Ihre Rinde ist dünn. Am heißen Waldrand bekommt sie Sonnenbrand.'],
      wu: 'Ohne Menschen wäre das Sauerland fast überall Buchenwald.' },
    eiche: { n: 'Eiche', art: 'Laubbaum', tl: 3, k1: 'sehr tiefe Wurzeln', k2: 'Rehe', ab: 0, t: 699,
      hz: 'Sehr hart und haltbar, gut für Möbel, Fußböden und Fässer. Erntereif erst nach 160 bis 240 Jahren.',
      wz: 'Sehr tief. In trockenen Sommern findet sie meistens noch Wasser.',
      g: ['reh', 'Rehe', 'Junge Eichen schmecken ihnen besonders gut. Oft hilft nur ein Zaun.'],
      wu: 'Der Eichelhäher vergräbt Eicheln als Vorrat. Aus den vergessenen wachsen neue Eichen.' },
    birke: { n: 'Birke', art: 'Laubbaum', tl: 2, k1: 'mittlere Wurzeln', k2: 'Waldbrand', ab: 2, t: 499,
      hz: 'Gut für Möbel, Sperrholz und Brennholz. Erntereif schon nach 60 bis 80 Jahren.',
      wz: 'Viele Wurzeln in mittlerer Tiefe. Ihr reicht auch Boden mit wenig Mineralstoffen.',
      g: ['waldbrand', 'Waldbrand', 'Bei großer Trockenheit brennt sogar ihre Rinde.'],
      wu: 'Ihre Samen sind winzig und fliegen weit. Auf kahlen Hängen wächst sie oft als Erste.' }
  };
  function rund(n) { return Math.round(n / 10) * 10; }
  // Baum mit Wurzeln im Boden: Wer erreicht die feuchte Erde?
  var WZ = { fichte: [4.5, ['M100 72C84 82 58 84 24 85', 'M100 72C116 82 142 84 176 85', 'M100 74C90 86 72 93 50 95', 'M100 74C110 86 128 93 150 95']], kiefer: [7.5, ['M100 70V143'], 3.5, ['M100 88C88 95 76 97 62 102', 'M100 97C112 103 122 107 136 109', 'M100 112C92 118 86 124 80 131']],
    buche: [5, ['M100 72C84 86 64 96 48 108', 'M100 72C92 92 82 106 74 119', 'M100 72V123', 'M100 72C108 92 118 106 126 119', 'M100 72C116 86 136 96 152 108']], eiche: [6.5, ['M100 72C90 96 84 118 81 139', 'M100 72C96 100 93 124 92 144', 'M100 72L104 146', 'M100 72C108 100 114 124 118 144', 'M100 72C114 96 128 118 136 139', 'M100 74C88 84 70 98 56 114']], birke: [3.5, ['M100 72C88 84 70 91 54 97', 'M100 72C94 88 86 100 78 109', 'M100 72V113', 'M100 72C106 88 114 100 122 109', 'M100 72C112 84 130 91 146 97']] };
  function wurzelbild(k) {
    var w = WZ[k], s = '';
    function zieh(b, l) { [['#10261c', b + 4], ['#e6bd84', b]].forEach(function (f) { l.forEach(function (d) { s += '<path d="' + d + '" fill="none" stroke="' + f[0] + '" stroke-width="' + f[1] + '" stroke-linecap="round"/>'; }); }); }
    if (w[2]) zieh(w[2], w[3]); zieh(w[0], w[1]);
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -8 200 156" role="img" aria-label="' + B[k].n + ': ' + B[k].k1 + '"><rect y="-8" width="200" height="80" fill="#d5eef6"/><rect y="70" width="200" height="82" fill="#a9824f"/><rect y="124" width="200" height="26" fill="#4f7f97"/><path d="M0 71H200" stroke="#5b9a3a" stroke-width="7"/>' + s + '<svg x="72" y="-3" width="56" height="78" viewBox="-3 -3 106 146">' + WW.SY[k][1] + '</svg><text x="5" y="142" font-family="Atkinson,sans-serif" font-weight="700" font-size="11" fill="#fff">feuchte Erde</text></svg>';
  }

  /* „Mischen?“: acht Bäume nebeneinander, einmal nur Fichten und Kiefern, einmal gemischt */
  var REIN = ['fichte', 'fichte', 'fichte', 'fichte', 'kiefer', 'kiefer', 'kiefer', 'kiefer'], MIX = ['eiche', 'fichte', 'buche', 'kiefer', 'eiche', 'fichte', 'buche', 'eiche'];
  // r und m: Welche Bäume fallen aus? w: was man sieht, s: was daraus folgt
  var UN = [
    { k: 'gut', n: 'Gute Jahre', b: 'licht', r: [], m: [], s: 'Kein Unglück. Fichten und Kiefern bringen in 80 Jahren mehr Holz als die Mischung.' },
    { k: 'kaefer', n: 'Borkenkäfer', b: 'buchdrucker', r: [0, 1, 2, 3], m: [1], s: 'Steht Fichte neben Fichte, findet der Käfer sofort den nächsten Baum. In der Mischung muss er lange suchen.' },
    { k: 'sturm', n: 'Sturm', b: 'windwurf', r: [0, 1, 2, 3], m: [], s: 'Fichten wurzeln flach. Fällt die erste, trifft der Wind die nächste. In der Mischung bremsen Buchen und Eichen den Wind.' },
    { k: 'brand', n: 'Waldbrand', b: 'waldbrand', r: [3, 4, 2, 5, 1, 6, 0, 7], m: [3], s: 'Trockene Nadeln und Harz brennen leicht. Das Feuer läuft von Nadelbaum zu Nadelbaum. Bei Buchen und Eichen geht es meistens aus.' },
    { k: 'rehe', n: 'Rehe', b: 'reh', r: [], m: [0, 4], s: 'Rehe fressen am liebsten junge Laubbäume. Darum braucht ein Mischwald am Anfang oft einen Zaun. Der kostet Geld und Arbeit.' }
  ];
  var FAZIT = 'Welches Unglück kommt, weiß niemand. In der Mischung trifft es selten alle Bäume. Fichte und Kiefer gehören trotzdem dazu: Für Dächer, Möbel und Papier brauchen wir ihr Holz.';
  function summe(l, tot) { return l.reduce(function (s, a, i) { return s + (tot.indexOf(i) >= 0 ? 0 : B[a].tl); }, 0); }

  // start: Baumart oder 'mischen'; o: {stufe, pflanz(Baumart), un: Unglück, das gleich gezeigt wird, zu(), knopf: Aufschrift auf der Seite „Mischen?“}
  WW.baumbuch = function (el, start, o) {
    o = o || {}; var seite = h('div.bseite'), knopf = h('button.kn.gross'), text = '', jetzt = start, uhr = [], gesehen = {}, alles = !!o.alles;
    var tabs = h('div.btabs', Object.keys(B).concat('mischen').map(function (k) { return h('button.btab', { 'data-k': k, onclick: function () { if (k === jetzt) return; WW.stille(); WW.klang.tipp(); zeig(k); } }, WW.sy(k), h('small', k === 'mischen' ? 'Mischen' : B[k].n)); }));
    var v = h('div.vorh.bbv', h('div.tafel.baumbuch', tabs, seite, h('div.zeile', WW.kannLesen ? h('button.kn.hell.rund.fest', { 'aria-label': 'Vorlesen', onclick: function () { WW.vorlesen(text); } }, WW.icon('lesen')) : null, knopf)));
    function zu() { uhr.forEach(clearTimeout); WW.stille(); WW.klang.tipp(); v.remove(); if (o.zu) o.zu(); }
    v.addEventListener('click', function (e) { if (e.target === v) zu(); });
    function spaeter(ms, f) { uhr.push(setTimeout(f, ms)); }
    function zeile(bild, titel, t, dazu) { return h('div.bzeile', bild, h('span', h('b', titel + (/:/.test(titel) ? '. ' : ': ')), t, dazu)); }
    function steckbrief(k) {
      var b = B[k], kann = o.pflanz && (o.stufe === undefined || b.ab <= o.stufe), tz = 'Rund ' + rund(b.t) + ' Arten von Insekten und Milben leben von ihr. Sie sind Futter für viele Vögel.';
      seite.appendChild(h('div.bsteck' + (alles ? '' : '.kurz'),
        h('div.blinks', h('div.bfoto', WW.hatFoto(k) ? h('img', { src: WW.bild(k === 'buche' ? 'buchebaum' : k), alt: '', draggable: 'false' }) : WW.sy(k)), h('div.bwurz', { html: wurzelbild(k) })),
        h('div.brechts', h('div.bname', h('h2', b.n), h('span.leise', b.art), h('span.marke.gelb', o.pflanz && !kann ? 'ab ' + (b.ab === 1 ? '★★' : '★★★') : b.tl + ' Taler')),
          zeile(WW.motiv('bodenwasser'), 'Wurzeln', b.wz), zeile(WW.motiv(b.g[0]), 'Gefahr: ' + b.g[1].charAt(0).toUpperCase() + b.g[1].slice(1), b.g[2]),
          alles ? [zeile(WW.motiv('holz'), 'Holz', b.hz), zeile(WW.motiv('raupe'), 'Tiere', tz, h('span.bbalken', h('i', { stil: 'width:' + Math.round(b.t / 7) + '%' }))), h('p.bwuss', h('b', 'Wusstest du? '), b.wu)]
            : h('button.kn.hell.klein.bmehr', { onclick: function () { alles = true; WW.stille(); WW.klang.tipp(); zeig(k); } }, 'Mehr über die ' + b.n, WW.icon('weiter', 20)))));
      text = b.n + ', ein ' + b.art + '. ' + b.tl + ' Taler. Wurzeln: ' + b.wz + ' Gefahr: ' + b.g[1] + '. ' + b.g[2] + (alles ? ' Holz: ' + b.hz + ' ' + tz + ' ' + b.wu : '');
      WW.leer(knopf).appendChild(document.createTextNode(kann ? b.n + ' pflanzen' : o.knopf || 'Zum Hang'));
      knopf.onclick = function () { zu(); if (kann) o.pflanz(k); };
    }
    function mischen() {
      var satz = h('div.bsatz', 'Zwei Hänge, dasselbe Unglück. Tippe an, was passiert.'), fazit = h('p.fett.bfazit'), hg = [REIN, MIX].map(function (l, n) { var bz = l.map(function (a) { return h('div.zelle.voll', WW.sy(a)); }), tl = h('span.marke.gelb', summe(l, []) + ' Taler'); return { l: l, bz: bz, tl: tl, el: h('div.breihe', h('div.brkopf', h('b', n ? 'Gemischt' : 'Nur Fichten und Kiefern'), tl), h('div.brbaum', bz)) }; });
      var wahl = h('div.bwahl', UN.map(function (u) { return h('button.kn.hell.klein.bun', { 'data-un': u.k, onclick: function () { WW.stille(); WW.klang.tipp(); if (gesehen[u.k]) los(u); else frag(u); } }, WW.motiv(u.b), u.n); }));
      function an(u) { uhr.forEach(clearTimeout); uhr = []; seite.scrollTop = 0; WW.$$('.kn', wahl).forEach(function (e) { e.classList.toggle('an', e.getAttribute('data-un') === u.k); }); hg.forEach(function (x) { x.bz.forEach(function (e, i) { e.className = 'zelle voll'; WW.leer(e).appendChild(WW.sy(x.l[i])); }); x.tl.textContent = summe(x.l, []) + ' Taler'; x.tl.classList.remove('weniger'); }); }
      // Beim ersten Mal erst vermuten, dann sehen
      function frag(u) { an(u); var f = u.n + ': Welcher Hang bringt danach mehr Holz?'; text = f + ' Der obere oder der untere?'; WW.leer(satz).appendChild(h('div.bfrag', h('b', f), h('div.zeile', ['der obere', 'der untere'].map(function (t, i) { return h('button.kn.klein', { onclick: function () { WW.stille(); WW.klang.tipp(); los(u, i === (summe(REIN, u.r) > summe(MIX, u.m) ? 0 : 1)); } }, t); })))); }
      function los(u, recht) {
        an(u); gesehen[u.k] = 1; satz.textContent = (recht === undefined ? '' : recht ? 'Richtig vermutet. ' : 'Es kam anders. ') + u.s;
        hg.forEach(function (x, n) { var tot = n ? u.m : u.r, voll = summe(x.l, []), ziel = summe(x.l, tot);
          tot.forEach(function (i, nr) { spaeter(350 + nr * (tot.length > 4 ? 170 : 260), function () { var e = x.bz[i], wie = { kaefer: 'fichte_tot', brand: 'kohle', rehe: 'stumpf' }[u.k]; WW.klang.knack(); e.className = 'zelle tot' + (u.k === 'sturm' ? ' kippt' : ''); if (wie) WW.leer(e).appendChild(WW.sy(wie)); e.appendChild(h('span.tmarke', u.k === 'kaefer' ? WW.frei('kaefer') : u.k === 'rehe' ? WW.motiv('reh') : WW.sy({ sturm: 'wind', brand: 'feuer' }[u.k]))); x.tl.textContent = summe(x.l, tot.slice(0, nr + 1)) + ' Taler'; if (nr === tot.length - 1) x.tl.classList.add('weniger'); }); });
          if (ziel === voll) x.tl.textContent = voll + ' Taler'; });
        var n = Object.keys(gesehen).length; if (n >= 3 && !fazit.textContent) { fazit.textContent = FAZIT; seite.firstChild.classList.add('fertig'); spaeter(2200, function () { seite.scrollTo ? seite.scrollTo({ top: seite.scrollHeight, behavior: 'smooth' }) : 0; }); }; text = u.n + '. ' + u.s + ' Nur Fichten und Kiefern: ' + summe(REIN, u.r) + ' Taler. Gemischt: ' + summe(MIX, u.m) + ' Taler. ' + (n >= 3 ? FAZIT : '');
      }
      seite.appendChild(h('div.bmix', h('h2', 'Nur Fichten und Kiefern oder gemischt?'), wahl, satz, hg[0].el, hg[1].el, fazit)); text = 'Nur Fichten und Kiefern oder gemischt? Zwei Hänge, dasselbe Unglück. Tippe an, was passiert.';
      WW.leer(knopf).appendChild(document.createTextNode(o.knopf || 'Zum Hang')); knopf.onclick = zu; if (o.un) { var u = UN.filter(function (x) { return x.k === o.un; })[0]; if (u) frag(u); o.un = null; }
    }
    function zeig(k) { uhr.forEach(clearTimeout); uhr = []; jetzt = k; WW.leer(seite); seite.scrollTop = 0; WW.$$('.btab', tabs).forEach(function (e) { e.classList.toggle('an', e.getAttribute('data-k') === k); }); (k === 'mischen' ? mischen : steckbrief)(k); }
    zeig(start); el.appendChild(v); return v;
  };
  // Kurze Anzeige neben dem Hang: Foto, Wurzeln, Gefahr und der Knopf zum Steckbrief
  WW.baumkurz = function (el, k, mehr) { var b = B[k]; WW.leer(el); el.appendChild(h('button.bkurz', { 'aria-label': 'Steckbrief ' + b.n, onclick: mehr }, h('span.bkfoto', WW.hatFoto(k) ? WW.motiv(k) : WW.sy(k)), h('span.bktext', h('b', b.n), h('span', b.k1), h('span', 'Gefahr: ' + b.k2)), h('span.bkmehr', h('span.bkw', 'mehr'), WW.icon('weiter', 18)))); };
})();
