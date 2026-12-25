/* Wildwuchs · Aufgaben auf dem Bildschirm: elf Arten, eine Schnittstelle.
   WW.aufgabe(el, a, {fertig: f(q), rng, runde}) zeichnet die Aufgabe a in el. q geht von 0 bis 1.
   Mit runde: true wird nichts aufgelöst; wert() liefert dann die Antwort, loesen() zeigt die Lösung. */
(function () {
  'use strict';
  var WW = window.WW, h = WW.h;
  WW.LOB = ['Richtig!', 'Genau!', 'Stimmt!', 'Sitzt!', 'Volltreffer!']; WW.TROST = 'Noch nicht.';
  WW.RUNDENTYP = { wahl: 1, stimmt: 1, mehrere: 1, zahl: 1, folgen: 1, warum: 1 };
  function ruettel(e) { e.classList.remove('ruettel'); void e.offsetWidth; e.classList.add('ruettel'); }
  function flott(el, t, art) { var f = h('div.flott' + (art ? '.' + art : ''), { stil: 'left:50%;top:40%' }, t); el.appendChild(f); setTimeout(function () { f.remove(); }, 900); }

  // Text zum Vorlesen: genau das, was am Bildschirm steht, in dieser Reihenfolge (sonst verrät die Stimme die Lösung)
  WW.sprich = function (a, box) {
    if (a.t === 'luecke') return a.f + ' ' + a.satz.replace(/→ \((.*?)\) →/, ' wird mit $1 zu ').replace(/\[.*?\]/g, ' Lücke ').replace(/→/g, ' wird zu ').replace(/=/g, ' ergibt ').replace(/\+/g, ' und ') + ' Wörter: ' + (a.satz.match(/\[(.*?)\]/g) || []).map(function (x) { return x.slice(1, -1); }).concat(a.extra || []).sort().join(', ') + '.';
    var t = a.f + ' ' + [].map.call(box.querySelectorAll('.flug, .topf, .antw .karte, .paare .karte, .folge .z > span, .speicher .chip:not(.weg)'), function (e) { if (e.closest('[hidden]')) return ''; var z = e.querySelector('.zif'), b = z && z.textContent.trim(), r = (z ? e.lastChild : e).textContent.replace(/\s+/g, ' ').trim(); return (b ? b + ': ' : '') + r; }).filter(Boolean).join('. ') + '.';
    return /^(kette|netz|pyra)$/.test(a.b) ? t.replace(/\s*→\s*/g, ', Pfeil, ') : t;
  };

  // Fachwörter in Fragen sind antippbar: Artikel, kurze Erklärung, Vorlesen
  WW.wort = function (w) { WW.stille(); var v = h('div.vorh.dunkel', { onclick: function (e) { if (e.target === v) v.remove(); } }, h('div.tafel.ende.wortk', h('h2', w[0]), h('p.fett', w[1]), h('div.zeile', WW.kannLesen ? h('button.kn.hell.rund.fest', { 'aria-label': 'Vorlesen', onclick: function () { WW.vorlesen(w[0] + '. ' + w[1]); } }, WW.icon('lesen')) : null, h('button.kn', { onclick: function () { WW.stille(); v.remove(); } }, 'Verstanden')))); document.body.appendChild(v); };
  WW.mitWoertern = function (t) {
    if (/^(Was ist|Was bedeutet|Was heißt|Wie heißt|Welches Wort)|Wie heißt das\?$/.test(t)) return [t]; var l = [], n = 0, alle = WW._woerter = WW._woerter || [].concat.apply([], Object.keys(WW.WOERTER).map(function (k) { return WW.WOERTER[k]; })).filter(function (w) { return w[2]; }).map(function (w) { return [new RegExp('(^|[^A-Za-zÄÖÜäöüß-])((?:' + w[2] + ')[a-zäöüß]*)'), w]; }), da = [];
    while (n < 2) { var best = null; alle.forEach(function (x) { if (da.indexOf(x[1]) >= 0) return; var m = x[0].exec(t); if (m && (!best || m.index + m[1].length < best[0])) best = [m.index + m[1].length, m[2], x[1]]; }); if (!best) break; l.push(t.slice(0, best[0])); (function (w, s) { l.push(h('button.fw', { type: 'button', onclick: function (e) { e.stopPropagation(); WW.wort(w); } }, s)); })(best[2], best[1]); da.push(best[2]); t = t.slice(best[0] + best[1].length); n++; } l.push(t); return l;
  };

  WW.aufgabe = function (el, a, o) {
    o = o || {}; var rng = o.rng || Math.random, zu = false, c = WW.dran = { a: a, q: null };
    var box = h('div.aufg.t-' + a.t); WW.leer(el).appendChild(box);
    if (a.von) box.appendChild(h('span.vonk', WW.icon('stift', 18), 'Frage von ' + a.von));
    box.appendChild(h('div.fkopf', [h('div.frage', WW.mitWoertern(a.f)), a.bild && h('img.fbild' + (a.spaet ? '.spaetb' : ''), { src: WW.bild(a.bild), alt: '' }), WW.kannLesen && !o.beamer && h('button.kn.hell.rund.vor', { 'aria-label': 'Vorlesen', onclick: function (e) { e.stopPropagation(); WW.vorlesen(WW.sprich(a, box)); } }, WW.icon('lesen'))]));
    var feld = h('div.afeld'); feld.style.position = 'relative'; box.appendChild(feld);
    function ende(q) { if (zu) return; zu = true; c.q = q; c.zu = true; WW.stille(); if (!o.runde) { if (o.fertig) o.fertig(q, c); } }
    c.sperren = function () { zu = true; };
    c.wert = function () { return null; }; c.loesen = function () {};
    ({
      wahl: function () {
        var idx = WW.misch(a.a.map(function (_, i) { return i; }), rng), kurz = a.a.every(function (x) { return x.length < 26; }) && !o.eng, g = h('div.antw' + (kurz && a.a.length === 4 ? '.zwei' : '')), kn = [], gew = null; c.ordnung = idx;
        idx.forEach(function (i, p) { var b = h('button.karte', { onclick: function () { if (zu) return; if (o.runde) { gew = i; kn.forEach(function (x) { x.classList.toggle('gewaehlt', x === b); }); WW.klang.tipp(); if (o.gewaehlt) o.gewaehlt(); return; } gew = i; c.gew = i; zeig(); ende(i === 0 ? 1 : 0); } }, h('span.zif', 'ABCD'[p]), h('span', a.a[i])); b._i = i; kn.push(b); g.appendChild(b); });
        function zeig() { kn.forEach(function (x) { x.classList.remove('gewaehlt'); x.classList.add(x._i === 0 ? 'ok' : x._i === gew ? 'nein' : 'matt'); }); }
        c.wert = function () { return gew; }; c.pruefe = function () { return gew === 0 ? 1 : 0; }; c.loesen = zeig; feld.appendChild(g);
      },
      // Fehler aus einem Minispiel: erst überlegen, dann aufdecken, dann sich ehrlich einschätzen
      klapp: function () {
        var z = h('div.klz', '?'), kn = h('div.zeile.mittig', h('button.kn', { onclick: auf }, 'Aufdecken')); feld.appendChild(z); feld.appendChild(kn);
        function auf() { z.textContent = a.r; z.classList.add('auf'); if (a.r.length > 40) z.classList.add('lang'); WW.klang.plopp(); WW.leer(kn); [['Wusste ich noch nicht', 0, '.hell'], ['Wusste ich', 1, '.gruen']].forEach(function (x) { kn.appendChild(h('button.kn' + x[2], { onclick: function () { if (zu) return; kn.remove(); ende(x[1]); } }, x[0])); }); }
        c.loesen = auf;
      },
      // Erst die Antwort, dann der Grund. Richtig ist die Aufgabe nur, wenn beides stimmt.
      warum: function () {
        var gew = [null, null], g = [0, 1].map(function (t) { var l = t ? a.g : a.a, e = h('div.antw' + (t ? '.gruende' : '')), kn = []; WW.misch(l.map(function (_, i) { return i; }), rng).forEach(function (i, p) { var b = h('button.karte', { onclick: function () { if (zu || (!o.runde && gew[t] !== null)) return; gew[t] = i; WW.klang.tipp(); kn.forEach(function (x) { x.classList.toggle('gewaehlt', x === b); }); if (!t) { zwei.hidden = false; setTimeout(function () { var r = box.closest('.rollt'); if (r) r.scrollTop = r.scrollHeight; }, 60); } if (o.runde) { if (gew[0] !== null && gew[1] !== null && o.gewaehlt) o.gewaehlt(); return; } if (t) { zeig(); ende(gew[0] === 0 && gew[1] === 0 ? 1 : gew[0] === 0 || gew[1] === 0 ? .6 : 0); } } }, h('span.zif', 'ABCD'[p]), h('span', l[i])); b._i = i; kn.push(b); e.appendChild(b); }); e._kn = kn; return e; });
        var zwei = h('div.undwarum', { hidden: true }, h('p.fett', 'Und warum?'), g[1]); if (o.beamer) zwei.hidden = false;
        function zeig() { zwei.hidden = false; g.forEach(function (e, t) { e._kn.forEach(function (x) { x.classList.remove('gewaehlt'); x.classList.add(x._i === 0 ? 'ok' : x._i === gew[t] ? 'nein' : 'matt'); }); }); }
        c.wert = function () { return gew[0] === null || gew[1] === null ? null : gew[0] + '' + gew[1]; }; c.pruefe = function () { return gew[0] === 0 && gew[1] === 0 ? 1 : 0; }; c.loesen = zeig; feld.appendChild(g[0]); feld.appendChild(zwei);
      },
      stimmt: function () {
        var gew = null, g = h('div.antw.zwei'), kn = [true, false].map(function (v) { var b = h('button.karte.jn', { onclick: function () { if (zu) return; gew = v; if (o.runde) { kn.forEach(function (x) { x.classList.toggle('gewaehlt', x === b); }); WW.klang.tipp(); if (o.gewaehlt) o.gewaehlt(); return; } zeig(); ende(v === a.r ? 1 : 0); } }, WW.icon(v ? 'ok' : 'x', 34), h('span', v ? 'Stimmt' : 'Stimmt nicht')); b._v = v; g.appendChild(b); return b; });
        function zeig() { kn.forEach(function (x) { x.classList.remove('gewaehlt'); x.classList.add(x._v === a.r ? 'ok' : x._v === gew ? 'nein' : 'matt'); }); }
        c.wert = function () { return gew === null ? null : gew ? 1 : 0; }; c.pruefe = function () { return gew === a.r ? 1 : 0; }; c.loesen = zeig; feld.appendChild(g);
      },
      sortieren: function () {
        var k = WW.misch(a.k, rng), i = 0, gut = 0, st = h('div.stapel'), pk = h('div.punkte5'), tp = h('div.toepfe'), warte = false; k.forEach(function () { pk.appendChild(h('i')); });
        function karte() { WW.leer(st); if (i < k.length) st.appendChild(h('div.karte.flug', k[i][0])); }
        var TF = { abiotisch: 'blau', Biotop: 'blau', Wetter: 'blau', Atmung: 'blau', biotisch: 'gruen', 'Biozönose': 'gruen', Klima: 'gruen', Fotosynthese: 'gruen', 'Ökosystem': 'gelb' };   // dieselben Farben wie in den Spielen
        a.toepfe.forEach(function (n, t) { tp.appendChild(h('button.topf' + (TF[n] ? '.t-' + TF[n] : ''), { onclick: function () { if (zu || warte) return; var r = k[i][1] === t, z = tp.children[k[i][1]], kt = st.firstChild; pk.children[i].className = r ? 'ok' : 'nein'; warte = true; if (r) { gut++; WW.klang.plopp(); } else { WW.klang.falsch(); ruettel(tp.children[t]); }
          var A = kt.getBoundingClientRect(), B = z.getBoundingClientRect(); kt.classList.add(r ? 'ok' : 'nein'); kt.style.transition = 'transform .3s ' + (r ? '0s' : '.45s') + ' ease-in, opacity .3s ' + (r ? '.1s' : '.55s'); requestAnimationFrame(function () { kt.style.transform = 'translate(' + (B.left + B.width / 2 - A.left - A.width / 2) + 'px,' + (B.top + B.height / 2 - A.top - A.height / 2) + 'px) scale(.3)'; kt.style.opacity = 0; });
          if (!r) flott(feld, '→ ' + a.toepfe[k[i][1]], 'nein'); setTimeout(function () { i++; warte = false; if (i < k.length) karte(); else { WW.leer(st); uebersicht(); ende(gut / k.length); } }, r ? 310 : 1050); } }, n)); });
        function uebersicht() { [].forEach.call(tp.children, function (b, t) { b.classList.add('voll'); b.appendChild(h('small', a.k.filter(function (x) { return x[1] === t; }).map(function (x) { return x[0]; }).join(', '))); }); st.style.display = 'none'; }
        c.loesen = uebersicht; feld.appendChild(st); feld.appendChild(pk); feld.appendChild(tp); karte();
      },
      reihe: function () {
        var fertig = h('ol.reihez'), rest = h('div.antw'), n = 0, f = 0; a.k.forEach(function (t, i) { fertig.appendChild(h('li', h('span.zif', i + 1), h('span.rt'))); });
        WW.misch(a.k.map(function (t, i) { return [t, i]; }), rng).forEach(function (x) { var b = h('button.karte', { onclick: function () { if (zu || b.classList.contains('matt')) return; if (x[1] !== n) { f++; ruettel(b); WW.klang.falsch(); b.classList.add('nein'); setTimeout(function () { b.classList.remove('nein'); }, 500); return; } WW.klang.plopp(); fertig.children[n].lastChild.textContent = x[0]; fertig.children[n].classList.add('voll'); b.remove(); n++; if (n === a.k.length) ende(Math.max(0, 1 - f / a.k.length)); } }, x[0]); rest.appendChild(b); });
        feld.appendChild(h('div.reihebox', fertig, rest)); c.loesen = function () { a.k.forEach(function (t, i) { fertig.children[i].lastChild.textContent = t; fertig.children[i].classList.add('voll'); }); rest.remove(); };
      },
      kette: function () {
        var z = h('div.kettenz'), pool = h('div.speicher'), n = 0, f = 0;
        function leer() { WW.leer(z); a.k.forEach(function (k, i) { if (i) z.appendChild(WW.icon('pfeil', 26)); z.appendChild(i < n ? h('span.chip.ok', WW.motiv(k), WW.NAME[k]) : h('span.chip.offen', i === n ? '?' : '')); }); }
        WW.misch(a.k.concat(a.extra), rng).forEach(function (k) { var b = h('button.chip', { onclick: function () { if (zu || b.classList.contains('weg')) return; if (a.k[n] !== k) { f++; ruettel(b); WW.klang.falsch(); return; } n++; b.classList.add('weg'); WW.klang.plopp(); leer(); if (n === a.k.length) ende(Math.max(0, 1 - f / a.k.length)); } }, WW.motiv(k), WW.NAME[k]); pool.appendChild(b); });
        c.loesen = function () { n = a.k.length; leer(); pool.remove(); }; feld.appendChild(z); feld.appendChild(pool); leer();
      },
      luecke: function () {
        var s = h('div.satz'), sp = h('div.speicher'), gaps = [], akt = 0, richtig = [];
        a.satz.split(/(\S*\[.*?\]\S*)/).forEach(function (wort) { var ziel = /\[/.test(wort) ? h('span.zsm') : s; if (ziel !== s) s.appendChild(ziel); wort.split(/(\[.*?\])/).forEach(function (t) { if (t[0] === '[') { var i = gaps.length, g = h('button.luecke', { onclick: function () { if (zu) return; if (g._c) { g._c.classList.remove('weg'); g._c = null; g.textContent = ''; g.classList.remove('voll'); } akt = i; mark(); } }); gaps.push(g); richtig.push(t.slice(1, -1)); ziel.appendChild(g); } else if (t) ziel.appendChild(document.createTextNode(t)); }); });   // Klammer und Punkt bleiben an der Lücke
        function mark() { gaps.forEach(function (g, i) { g.classList.toggle('dran', !zu && i === akt && !g._c); }); }
        WW.misch(richtig.concat(a.extra || []), rng).forEach(function (w) { var b = h('button.chip', { onclick: function () { if (zu || b.classList.contains('weg')) return; if (gaps[akt]._c) akt = gaps.findIndex(function (g) { return !g._c; }); if (akt < 0) return; gaps[akt]._c = b; gaps[akt].textContent = w; gaps[akt].classList.add('voll'); b.classList.add('weg'); WW.klang.tipp(); var n = gaps.findIndex(function (g) { return !g._c; }); if (n < 0) pruef(); else { akt = n; mark(); } } }, w); sp.appendChild(b); });
        function pruef() { var g = 0; gaps.forEach(function (x, i) { var r = x.textContent === richtig[i]; if (r) g++; x.classList.add(r ? 'ok' : 'nein'); if (!r) setTimeout(function () { x.textContent = richtig[i]; }, 700); }); sp.style.visibility = 'hidden'; ende(g / gaps.length); mark(); }
        c.loesen = function () { gaps.forEach(function (x, i) { x.textContent = richtig[i]; x.classList.add('voll', 'ok'); }); sp.remove(); }; feld.appendChild(s); feld.appendChild(sp); mark();
      },
      zahl: function () {
        var v = '', z = h('div.zfeld'), t = h('div.tasten'); function m() { z.innerHTML = ''; z.appendChild(h('span', v ? WW.zahl(+v) : '?')); z.appendChild(h('small', a.e || '')); z.classList.toggle('leise', !v); if (o.runde && o.gewaehlt && v) o.gewaehlt(); }
        '1234567890'.split('').forEach(function (d) { t.appendChild(h('button.kn.hell', { onclick: function () { if (zu || v.length > 6) return; v = v === '0' ? d : v + d; WW.klang.tipp(); m(); } }, d)); });
        var ok = h('button.kn', { onclick: function () { if (zu || !v) return; var r = +v === a.r; z.classList.add(r ? 'ok' : 'nein'); if (!r) setTimeout(function () { v = String(a.r); m(); z.classList.remove('nein'); z.classList.add('ok'); }, 900); t.style.display = u.style.display = 'none'; ende(r ? 1 : 0); } }, 'Fertig'), u = h('div.zeile.zt', h('button.kn.hell', { onclick: function () { if (zu) return; v = v.slice(0, -1); m(); } }, 'Löschen'), !o.runde && ok);
        c.wert = function () { return v ? +v : null; }; c.pruefe = function () { return +v === a.r ? 1 : 0; }; c.loesen = function () { v = String(a.r); m(); z.classList.add('ok'); t.remove(); u.remove(); }; feld.appendChild(z); feld.appendChild(t); feld.appendChild(u); m();
      },
      folgen: function () {
        var w = a.k.map(function () { return 0; }), g = h('div.folge'), ok = h('button.kn.mitte', { disabled: true, onclick: function () { if (zu) return; ende(zeig()); } }, 'Fertig');
        a.k.forEach(function (x, i) { var r = h('div.z', h('span', x[0])); [1, -1].forEach(function (d) { r.appendChild(h('button.pf.' + (d > 0 ? 'rauf' : 'runter'), { 'aria-label': d > 0 ? 'wird mehr' : 'wird weniger', onclick: function () { if (zu) return; w[i] = d; WW.klang.tipp(); r.children[1].classList.toggle('an', d > 0); r.children[2].classList.toggle('an', d < 0); ok.disabled = w.indexOf(0) >= 0; if (o.runde && o.gewaehlt && !ok.disabled) o.gewaehlt(); } }, WW.icon(d > 0 ? 'rauf' : 'runter', 28))); }); g.appendChild(r); });
        function zeig() { var n = 0; a.k.forEach(function (x, i) { var r = g.children[i], s = w[i] === x[1]; if (s) n++; r.classList.add(s ? 'ok' : 'nein'); r.children[1].classList.toggle('an', x[1] > 0); r.children[2].classList.toggle('an', x[1] < 0); }); ok.style.display = 'none'; return n / a.k.length; }
        c.wert = function () { return w.indexOf(0) >= 0 ? null : w.map(function (x) { return x > 0 ? 'm' : 'w'; }).join(''); }; c.pruefe = function () { return a.k.every(function (x, i) { return x[1] === w[i]; }) ? 1 : 0; }; c.loesen = zeig; feld.appendChild(h('p.leise.mittig.fett', 'Pfeil nach oben: wird mehr. Pfeil nach unten: wird weniger.')); feld.appendChild(g); if (!o.runde) feld.appendChild(ok);
      },
      mehrere: function () {
        var idx = WW.misch(a.k.map(function (_, i) { return i; }), rng), an = {}, g = h('div.antw.zwei'), kn = {}, ok = h('button.kn.mitte', { disabled: true, onclick: function () { if (zu) return; ende(zeig()); } }, 'Fertig');
        idx.forEach(function (i) { kn[i] = h('button.karte.mk', { onclick: function () { if (zu) return; an[i] = !an[i]; WW.klang.tipp(); kn[i].classList.toggle('gewaehlt', an[i]); kn[i].firstChild.classList.toggle('voll', an[i]); ok.disabled = !idx.some(function (j) { return an[j]; }); if (o.runde && o.gewaehlt) o.gewaehlt(); } }, h('span.zif', WW.icon('ok', 18)), h('span', a.k[i][0])); g.appendChild(kn[i]); });
        function zeig() { var n = 0; idx.forEach(function (i) { var r = !!an[i] === !!a.k[i][1]; if (r) n++; kn[i].classList.remove('gewaehlt'); kn[i].firstChild.classList.toggle('voll', !!a.k[i][1]); kn[i].classList.add(a.k[i][1] ? 'ok' : an[i] ? 'nein' : 'matt'); if (a.k[i][1] && !an[i]) kn[i].classList.add('fehlte'); }); ok.style.display = 'none'; return n / idx.length; }
        c.wert = function () { var s = a.k.map(function (_, i) { return an[i] ? 1 : 0; }).join(''); return s.indexOf('1') < 0 ? null : s; }; c.pruefe = function () { return a.k.every(function (x, i) { return !!x[1] === !!an[i]; }) ? 1 : 0; }; c.loesen = zeig; feld.appendChild(g); if (!o.runde) feld.appendChild(ok);
      },
      paare: function () {
        var li = h('div.sp'), re = h('div.sp'), L = null, R = null, n = 0, f = 0, F = ['#ffe48f', '#bfe3f5', '#f6c7dc', '#cfeaae', '#e0d2f7'];
        function tip(b, s) { if (zu || b.classList.contains('fest')) return; WW.klang.tipp(); if (s) { if (R) R.classList.remove('gewaehlt'); R = b; } else { if (L) L.classList.remove('gewaehlt'); L = b; } b.classList.add('gewaehlt'); if (L && R) { if (L._i === R._i) { [L, R].forEach(function (x) { x.classList.remove('gewaehlt'); x.classList.add('fest'); x.style.background = F[n % 5]; }); WW.klang.plopp(); n++; if (n === a.k.length) ende(Math.max(0, 1 - f / a.k.length)); } else { f++; WW.klang.falsch(); [L, R].forEach(function (x) { x.classList.remove('gewaehlt'); ruettel(x); }); } L = R = null; } }
        var ix = a.k.map(function (_, i) { return i; }); WW.misch(ix, rng).forEach(function (i) { var b = h('button.karte', { onclick: function () { tip(b, 0); } }, a.k[i][0]); b._i = i; li.appendChild(b); }); WW.misch(ix, rng).forEach(function (i) { var b = h('button.karte', { onclick: function () { tip(b, 1); } }, a.k[i][1]); b._i = i; re.appendChild(b); });
        feld.appendChild(h('div.paare', li, re));
      }
    })[a.t]();
    return c;
  };

  // Satz, der genau die gewählte falsche Antwort widerlegt
  WW.dagegen = function (a, i) { return a.x && a.x[i] ? a.x[i] + ' ' : ''; };
  // Kasten mit dem Warum. gew: Nummer der gewählten Antwort bei Auswahlfragen
  WW.warumBox = function (a, q, weiter, extra, gew) {
    var gut = q >= .99, teil = !gut && q > 0, kl = gut ? '' : '.nein', t = (gut ? '' : WW.dagegen(a, gew)) + a.w;
    var b = h('div.warum' + kl, h('div.wt', h('h3', gut ? WW.eins(WW.LOB) : a.t === 'stimmt' ? 'Genau andersherum.' : teil ? 'Ein Teil stimmt.' : WW.TROST), a.spaet && a.bild ? h('img.wbild', { src: WW.bild(a.bild), alt: '' }) : null, h('p', t), extra), WW.kannLesen ? h('button.kn.hell.rund.vor', { 'aria-label': 'Vorlesen', onclick: function (e) { e.stopPropagation(); WW.vorlesen(t); } }, WW.icon('lesen')) : null, weiter && h('button.kn.wk' + (gut ? '.gruen' : ''), { onclick: function () { WW.stille(); weiter(); } }, 'Weiter', WW.icon('weiter', 22)));
    return b;
  };
  // So lange braucht man mindestens, um diesen Text zu lesen (ms)
  WW.lesezeit = function (t, grund, je) { return (grund || 900) + (je || 26) * String(t).length; };

  // Denkhilfe (tipps.js): hilft beim Überlegen und verrät keine Antwort
  WW.tippKnopf = function (a) {
    var t = WW.TIPP[a.id], e = h('div.tippz' + (/^(folgen|mehrere)$/.test(a.t) ? '.neben' : ''), h('button.tippk', { onclick: function () { WW.klang.tipp(); e.classList.add('auf'); WW.leer(e).appendChild(h('div.tippt', WW.icon('hilfe', 20), h('p', t), WW.kannLesen ? h('button.kn.hell.rund.vor', { 'aria-label': 'Tipp vorlesen', onclick: function (x) { x.stopPropagation(); WW.vorlesen(t); } }, WW.icon('lesen')) : null)); } }, WW.icon('hilfe', 20), h('b', 'Tipp'), h('small', 'kostet nichts'))); return e;
  };

  /* ---------- Fragenlauf für ein Kind allein ---------- */
  // o = {titel, liste: [Aufgaben], ende: f({richtig: sofort, geschafft: am Ende gelöst, gesamt, falsch: [ids]}), zu: f}
  var SORTEN = ['fichte', 'buche', 'eiche', 'birke', 'hasel', 'holunder', 'farn', 'kraut', 'buche', 'eiche'];
  WW.quiz = function (o) {
    var i = 0, gut = 0, spaet = 0, serie = 0, falsch = [], rest = o.liste.slice(), n = rest.length, nach = [], dran = null, zweit = {}, wieder = false;
    var hain = h('div.hain'); for (var x = 0; x < n; x++) hain.appendChild(h('span.platz'));
    var mitte = h('div.qmitte.rollt'), unten = h('div.qunten'), s = h('div.schirm.quiz.rein', h('div.sp-kopf', h('button.kn.hell.rund', { 'aria-label': 'Beenden', onclick: function () { WW.stille(); o.zu(); } }, WW.icon('x')), h('div.mitte', h('span.marke', o.titel)), WW.tonKnopf()), hain, mitte, unten);
    WW.zeig(s);
    function naechste() {
      WW.leer(unten); unten.className = 'qunten';
      if (!rest.length && nach.length) { rest = nach; nach = []; wieder = true; WW.toast('Noch einmal, was eben schwer war.'); }
      if (!rest.length) { o.ende({ richtig: gut, geschafft: gut + spaet, gesamt: n, falsch: falsch }); return; }
      dran = rest.shift(); mitte.scrollTop = 0; var wdh = wieder, blatt = h('div.qblatt.tafel'), hilfe = WW.TIPP[dran.id] ? WW.tippKnopf(dran) : null; WW.leer(mitte).appendChild(blatt);
      WW.aufgabe(blatt, dran, { fertig: function (q, c) {
        var mitTipp = hilfe && hilfe.classList.contains('auf'); if (hilfe) hilfe.remove();
        var r = q >= .99; if (!wdh) WW.lernstand(dran, q, false, c.gew); if (r && !wdh && mitTipp && !dran.kind && dran.t !== 'klapp') { WW.stand().lern[dran.id] = [1, WW.tagnr() + 1]; WW.merke(); }   // mit Tipp geschafft: morgen noch einmal ohne
        if (r) { serie++; WW.klang.richtig(serie); } else { serie = 0; WW.klang.falsch(); }
        if (!wdh) { var pl = hain.children[i++]; if (r) { gut++; pl.appendChild(WW.sy(SORTEN[(i * 7 + n) % SORTEN.length])); pl.className = 'platz voll'; WW.klang.wachs(); } else { falsch.push(dran.id); nach.push(dran); pl.appendChild(WW.sy('stumpf')); pl.className = 'platz stumpf'; } }
        else { if (!r && !zweit[dran.id]) { zweit[dran.id] = 1; nach.push(dran); } else if (r) { spaet++; WW.lernstand(dran, q, true); var p = hain.querySelector('.stumpf'); if (p) { WW.leer(p).appendChild(WW.sy('setzling')); p.className = 'platz voll'; } } }
        var wb = WW.warumBox(dran, q, naechste, null, c.gew), wk = WW.$('.wk', wb); if (!r) { wk.disabled = true; setTimeout(function () { wk.disabled = false; }, 2500); } if (r && !wdh) samen(blatt, hain.children[i - 1]); unten.appendChild(wb); unten.classList.add('da'); setTimeout(function () { mitte.scrollTop = mitte.scrollHeight; }, 60);
      } }); if (hilfe) blatt.appendChild(hilfe);
    }
    // Von der richtigen Antwort fliegt ein Samenkorn zum Platz im Hain
    function samen(von, zu) { var a = (WW.$('.karte.ok', von) || von).getBoundingClientRect(), b = zu.getBoundingClientRect(), e = h('div.samen', WW.sy('setzling')); document.body.appendChild(e); e.style.transform = 'translate(' + (a.left + a.width / 2 - 20) + 'px,' + (a.top + a.height / 2 - 20) + 'px)'; void e.offsetWidth; e.style.transform = 'translate(' + (b.left + b.width / 2 - 20) + 'px,' + (b.top + b.height - 50) + 'px) scale(.8)'; setTimeout(function () { e.remove(); }, 420); }
    naechste();
  };
  // die richtige Antwort als kurzer Text (für Listen der Lehrkraft)
  WW.loesung = function (a) {
    function ja(w) { return a.k.filter(function (x) { return x[1] === w; }).map(function (x) { return x[0]; }).join(', '); }
    return a.t === 'wahl' ? a.a[0] : a.t === 'warum' ? a.a[0] + ', denn: ' + a.g[0] : a.t === 'stimmt' ? (a.r ? 'Das stimmt.' : 'Das stimmt nicht.') : a.t === 'zahl' ? WW.zahl(a.r) + (a.e ? ' ' + a.e : '') : a.t === 'mehrere' ? ja(1) : a.t === 'reihe' ? a.k.join(' → ') : a.t === 'sortieren' ? a.toepfe.map(function (t, i) { return t + ': ' + ja(i); }).join('. ') : a.t === 'paare' ? a.k.map(function (x) { return x[0] + ': ' + x[1]; }).join(', ') : a.t === 'luecke' ? a.satz.replace(/[\[\]]/g, '') : a.t === 'folgen' ? a.k.map(function (x) { return x[0] + (x[1] > 0 ? ' steigt' : x[1] < 0 ? ' sinkt' : ' bleibt gleich'); }).join(', ') : a.t === 'kette' ? a.k.map(function (k) { return WW.NAME[k]; }).join(' → ') : '';
  };
  /* Merkt sich je Themenblock und Stufe richtig/gesamt, legt Falsches in die Wiederholungskiste und plant, wann eine Frage wieder dran ist:
     falsch heute noch, richtig nach 2, dann 7, dann 21 Tagen. nach: Berichtigung im selben Quiz, zählt nicht zur Quote. */
  WW.lernstand = function (a, q, nach, gew) {
    if (a.kind) return;   // Fragen von Kindern gehören nicht zum Lernstand
    if (a.t === 'klapp') { if (q >= .99) { var sm = WW.stand(); sm.mf = sm.mf.filter(function (x) { return x[0] !== a.mf[0] || x[1] !== a.mf[1]; }); WW.merke(); } return; }
    var s = WW.stand(), ok = q >= .99, j = WW.tagnr(), x = s.lern[a.id], k = s.falsch.indexOf(a.id);
    if (!nach) { var t = s.tr[a.b] = s.tr[a.b] || [0, 0], v = s.lv[a.b] = s.lv[a.b] || [0, 0, 0, 0, 0, 0], e = a.n * 2 - 2; if (v[e + 1] >= 8) { v[e] = Math.round(v[e] * 87.5) / 100; v[e + 1] = 7; }   // je Stufe zählen nur etwa die letzten acht Antworten, damit die Auswertung den heutigen Stand zeigt
      t[1]++; v[e + 1]++; if (ok) { t[0]++; v[e]++; } WW.tagbuch(ok ? 1 : 0, 1, 0); }
    if (ok) { if (!x) s.lern[a.id] = [1, j + 2]; else if (x[1] <= j) { x[0] = Math.min(3, x[0] + 1); x[1] = j + (nach ? 1 : [0, 2, 7, 21][x[0]]); } if (k >= 0) s.falsch.splice(k, 1); delete s.fw[a.id]; } else { s.lern[a.id] = [0, j]; if (k < 0) s.falsch.push(a.id); if (a.t === 'wahl' && gew > 0) s.fw[a.id] = gew; }
    if (s.falsch.length > 40) s.falsch.shift(); WW.merke();
  };
})();
