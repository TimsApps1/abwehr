// Reaktionsgleichungen ausgleichen (nur E-Kurs). Die Zahl vor einer Formel ändert sofort die Zahl der Teilchen im Bild.
window.SR = window.SR || {}; SR.LAB = SR.LAB || {};
(function () {
  'use strict';
  var FARBE = { H: '#eceef6', Cl: '#8ccd50', O: '#f0605c', Zn: '#9fb0cc', Mg: '#d8c48a', Al: '#cfd5e2', Ca: '#eaa866', C: '#7d7488', Na: '#b48aea', S: '#f0cf3a' }, R = { H: 0.42, O: 0.6, C: 0.58, Cl: 0.72, Zn: 0.8, Mg: 0.8, Al: 0.78, Ca: 0.85, Na: 0.78, S: 0.74 };
  // Bauplan der Teilchen zum Zählen: Atom, x, y
  var MOL = {
    Zn: [['Zn', 0, 0]], Al: [['Al', 0, 0]], HCl: [['Cl', -0.82, 0, '−'], ['H', 0.78, 0, '+']], H2: [['H', -0.36, 0], ['H', 0.36, 0]], H2O: [['O', 0, -0.12], ['H', -0.62, 0.38], ['H', 0.62, 0.38]], CO2: [['O', -0.98, 0], ['O', 0.98, 0], ['C', 0, 0]],
    // Säuren in Wasser, Laugen und Salze bestehen aus einzelnen Ionen: mit Abstand und Ladung gezeichnet
    ZnCl2: [['Cl', -1.72, 0, '−'], ['Cl', 1.72, 0, '−'], ['Zn', 0, 0, '2+']], MgCl2: [['Cl', -1.72, 0, '−'], ['Cl', 1.72, 0, '−'], ['Mg', 0, 0, '2+']], CaCl2: [['Cl', -1.77, 0, '−'], ['Cl', 1.77, 0, '−'], ['Ca', 0, 0, '2+']], AlCl3: [['Cl', 0, -1.7, '−'], ['Cl', -1.47, 0.85, '−'], ['Cl', 1.47, 0.85, '−'], ['Al', 0, 0, '3+']],
    CaCO3: [['Ca', -1.62, 0, '2+'], ['O', 0.35, -0.86], ['O', 0.35, 0.86], ['O', 1.62, 0, '2−'], ['C', 0.72, 0]], 'Mg(OH)2': [['O', -1.62, 0.1, '−'], ['O', 1.62, 0.1, '−'], ['H', -2.22, -0.42], ['H', 2.22, -0.42], ['Mg', 0, 0, '2+']], NaOH: [['Na', -1.42, 0, '+'], ['O', 0.2, 0, '−'], ['H', 0.92, -0.35]],
    H2SO4: [['H', -2.15, 0, '+'], ['H', 2.15, 0, '+'], ['O', -0.78, -0.78], ['O', 0.78, -0.78, '2−'], ['O', -0.78, 0.78], ['O', 0.78, 0.78], ['S', 0, 0]], Na2SO4: [['Na', -2.42, 0, '+'], ['Na', 2.42, 0, '+'], ['O', -0.78, -0.78], ['O', 0.78, -0.78, '2−'], ['O', -0.78, 0.78], ['O', 0.78, 0.78], ['S', 0, 0]]
  };
  function zaehl(f) { var z = {}; MOL[f].forEach(function (a) { z[a[0]] = (z[a[0]] || 0) + 1; }); return z; }
  function kasten(f) { var x0 = 9, x1 = -9, y0 = 9, y1 = -9; MOL[f].forEach(function (a) { var r = R[a[0]]; x0 = Math.min(x0, a[1] - r); x1 = Math.max(x1, a[1] + r); y0 = Math.min(y0, a[2] - r); y1 = Math.max(y1, a[2] + r); }); return [x0 - 0.06, y0 - 0.06, x1 - x0 + 0.12, y1 - y0 + 0.12]; }
  function bild(f) { return '<svg viewBox="' + kasten(f).join(' ') + '" aria-hidden="true">' + MOL[f].map(function (a) { var r = R[a[0]]; return '<circle cx="' + a[1] + '" cy="' + a[2] + '" r="' + r + '" fill="' + FARBE[a[0]] + '" stroke="#1c0f24" stroke-width=".06"/><text x="' + a[1] + '" y="' + (a[2] + r * 0.36) + '" font-size="' + r * (a[0].length > 1 ? 0.92 : 1.08) + '" text-anchor="middle" font-weight="700" fill="#1c0f24">' + a[0] + (a[3] ? '<tspan dy="-' + r * 0.36 + '" font-size="' + r * 0.62 + '">' + a[3] + '</tspan>' : '') + '</text>'; }).join('') + '</svg>'; }

  var G = {
    zn: { l: ['Zn', 'HCl'], r: ['ZnCl2', 'H2'], ok: [1, 2, 1, 1], t: '**Zink** reagiert mit **Salzsäure**. Kein Atom geht verloren. Ändere die Zahlen, bis links und rechts **gleich viele Atome** jeder Sorte stehen.', g: 'Zwei {HCl} für ein Zink-Atom. Denn das Ion {Zn^2+} braucht zwei {Cl^-}.', h: ['Zähl zuerst die Chlor-Atome: links 1, rechts 2.', 'Setz eine 2 vor {HCl}.'] },
    ca: { l: ['CaCO3', 'HCl'], r: ['CaCl2', 'H2O', 'CO2'], ok: [1, 2, 1, 1, 1], t: '**Kalkstein** reagiert mit **Salzsäure**. Gleiche auch diese Gleichung aus.', g: 'Das Kohlenstoff-Atom aus dem Kalkstein steckt jetzt im {CO2}. Das ist das Gas, das sprudelt.', h: ['Wieder fehlt links etwas: Vergleiche Cl und H.', 'Setz eine 2 vor {HCl}. Dann stimmt alles.'] },
    al: { l: ['Al', 'HCl'], r: ['AlCl3', 'H2'], ok: [2, 6, 2, 3], t: 'Zum Knobeln: **Aluminium** und **Salzsäure**. Das Aluminium-Ion ist {Al^3+}.', g: 'Stark! 6 ist durch 2 und durch 3 teilbar. Darum passt es genau mit 6 {HCl}.', h: ['Rechts kommen H-Atome immer zu zweit, Chlor-Atome immer zu dritt.', 'Such eine Zahl, die durch 2 und durch 3 teilbar ist. Setz sie vor {HCl}.'] },
    mg: { l: ['Mg(OH)2', 'HCl'], r: ['MgCl2', 'H2O'], ok: [1, 2, 1, 2], t: 'In der Tablette steckt **Magnesiumhydroxid** {Mg(OH)2}. Wie viele {HCl} neutralisiert **ein** Teilchen davon? Gleiche aus.', g: 'Eins neutralisiert zwei. Denn {Mg(OH)2} bringt zwei {OH^-} mit.', h: ['Rechts braucht jedes Magnesium zwei Chlor-Atome.', 'Setz eine 2 vor {HCl} und zähl dann H und O.'] },
    so: { l: ['H2SO4', 'NaOH'], r: ['Na2SO4', 'H2O'], ok: [1, 2, 1, 2], t: 'Und wenn im Becken **Schwefelsäure** gewesen wäre? Gleiche die Neutralisation mit Natronlauge aus.', g: '{H2SO4} gibt zwei {H^+} ab. Darum braucht es zwei {NaOH}. Merk dir das, du brauchst es noch.', h: ['Rechts stehen zwei Natrium-Atome im Salz.', 'Setz eine 2 vor {NaOH} und zähl dann H und O.'] }
  };

  async function runde(L, id, nr, von) {
    var a = G[id], alle = a.l.concat(a.r), nl = a.l.length, z = alle.map(function () { return 1; }), v = 0, el = [], offen = L.stufe === 1;   // Zahlen je Sorte: Schritt für Schritt immer zu sehen, Normal erst nach „Prüfen“, Profi nie
    el = ['Zn', 'Mg', 'Al', 'Ca', 'Na', 'C', 'S', 'Cl', 'O', 'H'].filter(function (e) { return alle.some(function (f) { return zaehl(f)[e]; }); });
    var box = SR.el('<div class="gle"><div class="gle-k"><div class="gle-s"></div><b>→</b><div class="gle-s"></div></div><div class="gle-a"></div><div class="gle-g">' + alle.map(function (f, i) { return (i === nl ? '<i>→</i>' : i ? '<i>+</i>' : '') + '<div class="gle-t" data-i="' + i + '"><button type="button" data-d="1" aria-label="mehr">+</button><span><b>1</b>' + SR.formel(f) + '</span><button type="button" data-d="-1" aria-label="weniger">−</button></div>'; }).join('') + '</div></div>'), s = box.querySelectorAll('.gle-s'), at = box.querySelector('.gle-a');
    L.leer(); L.feld.appendChild(box); L.modell(box, 'Im Bild liegen zusammengehörige Ionen nebeneinander, damit du zählen kannst. In der Lösung schwimmen sie in echt einzeln herum.'); L.auftrag(a.t, nr, von); L.tipps(a.h);
    function summe(e, rechts) { return alle.reduce(function (n, f, i) { return n + ((i >= nl) === rechts ? z[i] * (zaehl(f)[e] || 0) : 0); }, 0); }
    // Alle Teilchen einer Seite so groß wie möglich zeichnen, ohne dass etwas übersteht
    function seite(q, rechts) {
      var liste = []; alle.forEach(function (f, i) { if ((i >= nl) === rechts) for (var k = 0; k < z[i]; k++) liste.push(f); });
      var W = q.clientWidth - 16, H = q.clientHeight - 12, u, passt = false; for (u = 56; u > 7 && !passt; u -= 1) { var x = 0, y = 0, h = 0, breit = 0; liste.forEach(function (f) { var b = kasten(f), w = b[2] * u + 10, hh = b[3] * u + 10; breit = Math.max(breit, w); if (x + w > W) { x = 0; y += h; h = 0; } x += w; h = Math.max(h, hh); }); passt = y + h <= H * 0.94 && breit <= W; }
      q.innerHTML = liste.map(function (f) { var b = kasten(f); return '<span style="width:' + b[2] * u + 'px;height:' + b[3] * u + 'px">' + bild(f) + '</span>'; }).join('');
    }
    function mal() { seite(s[0], false); seite(s[1], true); at.innerHTML = el.map(function (e) { var x = summe(e, false), y = summe(e, true), g = x === y; return '<span class="' + (!offen ? '' : g ? 'ok' : 'nein') + '"><i style="background:' + FARBE[e] + '">' + e + '</i>' + (!offen ? '?' : x + (g ? ' = ' : ' ≠ ') + y) + '</span>'; }).join(''); [].forEach.call(box.querySelectorAll('.gle-t'), function (t) { t.querySelector('b').textContent = z[+t.dataset.i]; t.classList.toggle('eins', z[+t.dataset.i] === 1); }); }
    mal(); requestAnimationFrame(mal); function neu() { mal(); } window.addEventListener('resize', neu); var ab = L.auf(function () { window.removeEventListener('resize', neu); });
    SR.gleichTest = function () { return { ok: a.ok, z: z.slice() }; };
    await new Promise(function (r) {
      var zu = false; box.addEventListener('click', function (e) { var b = e.target.closest('[data-d]'); if (!b || zu) return; var i = +b.parentNode.dataset.i, n = z[i] + +b.dataset.d; if (n < 1 || n > 9) return; z[i] = n; SR.klang('tipp'); L.meldung(''); offen = L.stufe === 1; mal(); });
      L.knoepfe([['Prüfen', function () {
        var un = el.filter(function (e) { return summe(e, false) !== summe(e, true); });
        if (un.length) { SR.merkeErst('gl-' + id, false); v++; offen = L.stufe < 3; mal(); L.meldung('Noch nicht ausgeglichen. ' + (un.length === 1 ? 'Zähl noch einmal: **' + un[0] + '**.' : 'Zähl noch einmal: **' + un.join('** und **') + '**.'), 'nein'); return; }
        if (z[0] !== a.ok[0]) { L.meldung('Ausgeglichen! Aber es geht auch mit kleineren Zahlen. Teile alle durch ' + z[0] / a.ok[0] + '.'); return; }
        zu = true; offen = true; mal(); SR.merkeErst('gl-' + id, v === 0); L.punkte('gl-' + id, 30, v); box.classList.add('fertig'); L.knoepfe([]); L.meldung(a.g, 'ok'); L.weiter(nr < von ? 'Nächste Gleichung' : 'Fertig').then(r);
      }]]);
    }); ab();
  }
  function lab(liste) { return async function (L) { for (var i = 0; i < liste.length; i++) await runde(L, liste[i], i + 1, liste.length); }; }
  SR.LAB.gleichung = lab(['zn', 'ca', 'al']); SR.LAB.gleichung2 = lab(['mg', 'so']);
})();
