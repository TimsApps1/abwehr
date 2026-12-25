/* Wildwuchs · Grundlagen: kleine Helfer, Speicher, Klang, Vorlesen */
(function () {
  'use strict';
  var WW = window.WW = window.WW || {};

  /* ---------- Helfer ---------- */
  WW.$ = function (s, e) { return (e || document).querySelector(s); };
  WW.$$ = function (s, e) { return [].slice.call((e || document).querySelectorAll(s)); };
  // h('button.kn.gross', {onclick: f}, 'Text', kind) baut ein Element. Text wird immer als Text eingesetzt, nie als HTML.
  WW.h = function (was, attr) {
    var m = was.split('.'), e = document.createElement(m[0] || 'div'); if (m.length > 1) e.className = m.slice(1).join(' ');
    var a = arguments, i = 2; if (attr && (attr.nodeType || typeof attr !== 'object' || Array.isArray(attr))) i = 1;
    else if (attr) Object.keys(attr).forEach(function (k) { var v = attr[k]; if (v === null || v === undefined || v === false) return; if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v); else if (k === 'stil') e.style.cssText = v; else if (k === 'html') e.innerHTML = v; else e.setAttribute(k, v === true ? '' : v); });
    (function dazu(l) { l.forEach(function (x) { if (x === null || x === undefined || x === false) return; if (Array.isArray(x)) dazu(x); else e.appendChild(x.nodeType ? x : document.createTextNode(String(x))); }); })([].slice.call(a, i));
    return e;
  };
  WW.leer = function (e) { while (e.firstChild) e.removeChild(e.firstChild); return e; };
  WW.zufall = function (n) { return Math.floor(Math.random() * n); };
  WW.eins = function (l) { return l[Math.floor(Math.random() * l.length)]; };
  WW.misch = function (l, r) { var a = l.slice(), z = r || Math.random; for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(z() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  WW.saat = function (s) { var z = (s % 2147483646) + 1; return function () { z = (z * 16807) % 2147483647; return (z - 1) / 2147483646; }; };
  WW.grenze = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  WW.zahl = function (n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
  WW.uhr = function (s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); };
  WW.warte = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  WW.bild = function (k, q) { return (WW.BILDPFAD || 'bilder/') + k + (q ? '_q' : '') + '.webp'; };
  if (window.WW_BILDER) WW.bild = function (k, q) { return window.WW_BILDER[k + (q ? '_q' : '')] || ''; };

  /* ---------- Speicher ---------- */
  var KEY = 'wildwuchs1', mem = null;
  // st Setzlinge je Block, vm/vn Vermutung vorher und nachher, wald eigene Hänge, ges gepflanzt, ang drei Karten zur Wahl, lern Wiederholen über Tage [Fach, Tag],
  // lv richtig/gesamt je Block und Stufe (nur Fragen), sq richtig/gesamt je Minispiel, qt Tag eines Quiz mit Fehlern, pz Probezug gemacht, fw gewählte falsche Antwort je Frage, ruhe ohne Uhr, ef eigene Fragen (eigene.js), ml Tag, an dem der Merksatz zuletzt saß
  var LEER = function () { return { name: '', code: '', ton: null, st: {}, best: {}, karten: [], tr: {}, falsch: [], punkte: 0, gr: 0, h: [], log: {}, mf: [], vm: {}, vn: {}, wald: null, ges: 0, ang: null, lern: {}, lv: {}, sq: {}, qt: {}, pz: {}, fw: {}, ruhe: false, post: '', pause: '', ef: [], ml: {} }; };
  WW.stand = function () { if (mem) return mem; try { mem = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {} var l = LEER(); mem = mem || {}; Object.keys(l).forEach(function (k) { if (mem[k] === undefined || mem[k] === null && l[k] !== null) mem[k] = l[k]; }); return mem; };
  WW.merke = function () { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) {} if (WW.nachMerken) WW.nachMerken(); };
  // Tagebuch für die Auswertung der Lehrkraft: je Spieltag [richtig, gesamt, Sekunden]
  WW.tag = function (t) { t = t || new Date(); return 'd' + (t.getFullYear() * 10000 + (t.getMonth() + 1) * 100 + t.getDate()); };
  WW.tagbuch = function (r, g, s) { var l = WW.stand().log, k = WW.tag(), x = l[k] = l[k] || [0, 0, 0], a; x[0] += r; x[1] += g; x[2] += s; a = Object.keys(l).sort(); while (a.length > 60) delete l[a.shift()]; };
  var tipp = 0; ['pointerdown', 'pointermove', 'keydown'].forEach(function (e) { document.addEventListener(e, function () { tipp = Date.now(); }, true); });
  setInterval(function () { if (document.hidden || Date.now() - tipp > 40000 || document.body.classList.contains('lk')) return; WW.tagbuch(0, 0, 10); try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) {} }, 10000);   // zählt nur, solange wirklich gespielt wird
  WW.tagnr = function () { return Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5); };
  WW.vergiss = function () { mem = LEER(); WW.merke(); };
  WW.lies = function (k) { try { return JSON.parse(localStorage.getItem(KEY + '-' + k) || 'null'); } catch (e) { return null; } };
  WW.schreib = function (k, v) { try { if (v === null) localStorage.removeItem(KEY + '-' + k); else localStorage.setItem(KEY + '-' + k, JSON.stringify(v)); } catch (e) {} };

  /* ---------- Klang (alles im Browser erzeugt, keine Dateien) ---------- */
  var ac = null, aus = null, an = true;
  function ctx() { if (!ac) { var A = window.AudioContext || window.webkitAudioContext; if (!A) return null; ac = new A(); aus = ac.createDynamicsCompressor(); var g = ac.createGain(); g.gain.value = .55; aus.connect(g); g.connect(ac.destination); } if (ac.state === 'suspended') ac.resume(); return ac; }
  function ton(f, d, o) { if (!an) return; var c = ctx(); if (!c) return; o = o || {}; var t = (o.t || c.currentTime) + (o.w || 0), s = c.createOscillator(), g = c.createGain(); s.type = o.a || 'sine'; s.frequency.setValueAtTime(f, t); if (o.nach) s.frequency.exponentialRampToValueAtTime(o.nach, t + d); if (o.vib) { var l = c.createOscillator(), lg = c.createGain(); l.frequency.value = o.vib; lg.gain.value = f * .025; l.connect(lg); lg.connect(s.frequency); l.start(t); l.stop(t + d + .1); } g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(o.v || .3, t + (o.an || .008)); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(g); g.connect(o.ziel || aus); s.start(t); s.stop(t + d + .05); }
  function marimba(f, o) { o = o || {}; ton(f, .42, { v: o.v || .34, w: o.w, t: o.t }); ton(f * 4, .1, { v: (o.v || .34) * .28, w: o.w, t: o.t }); }
  var rb = null;
  function rauschen(d, o) { if (!an) return; var c = ctx(); if (!c) return; o = o || {}; if (!rb) { rb = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); var x = rb.getChannelData(0); for (var i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; } var t = (o.t || c.currentTime) + (o.w || 0), s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = rb; s.loop = true; f.type = o.a || 'bandpass'; f.frequency.setValueAtTime(o.f || 900, t); if (o.nach) f.frequency.exponentialRampToValueAtTime(o.nach, t + d); f.Q.value = o.q || .8; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(o.v || .2, t + (o.an || .01)); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(f); f.connect(g); g.connect(aus); s.start(t); s.stop(t + d + .05); }
  var PENTA = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.7, 1318.5, 1568, 1760];
  WW.klang = {
    tipp: function () { ton(620, .06, { v: .12, a: 'triangle' }); },
    richtig: function (n) { n = Math.min(n || 0, 7); marimba(PENTA[n]); marimba(PENTA[n + 2], { w: .09 }); },
    falsch: function () { ton(210, .16, { v: .26, a: 'triangle' }); ton(150, .26, { v: .28, a: 'triangle', w: .12 }); },
    wachs: function () { ton(280, .22, { v: .22, nach: 900 }); rauschen(.25, { f: 2600, v: .07, w: .05 }); },
    weg: function () { ton(500, .2, { v: .16, nach: 140 }); },
    serie: function () { [0, 2, 4, 5].forEach(function (i, k) { marimba(PENTA[i], { w: k * .07, v: .26 }); }); },
    stern: function () { [3, 5, 7, 9].forEach(function (i, k) { marimba(PENTA[i], { w: k * .09, v: .3 }); }); },
    fanfare: function () { [[0, 0], [2, .14], [3, .28], [5, .42], [3, .62], [5, .76], [7, .9]].forEach(function (x) { marimba(PENTA[x[0]], { w: x[1], v: .34 }); ton(PENTA[x[0]] / 2, .3, { w: x[1], v: .12, a: 'triangle' }); }); },
    tick: function () { ton(1200, .03, { v: .1, a: 'square' }); },
    gong: function () { ton(196, 1.6, { v: .3 }); ton(294, 1.2, { v: .16 }); ton(588, .7, { v: .07 }); },
    kauz: function () { ton(760, .75, { v: .22, vib: 6, an: .08 }); ton(740, .16, { v: .16, w: 1.25, an: .03 }); ton(780, 1.1, { v: .24, w: 1.5, vib: 11, an: .06, nach: 700 }); },
    specht: function () { for (var i = 0; i < 13; i++) rauschen(.03, { f: 1500, q: 3, v: .26 * (1 - i * .045), w: i * .045 }); },
    sturm: function () { rauschen(3.2, { f: 300, nach: 1100, q: .5, v: .5, an: .9, a: 'lowpass' }); rauschen(2.4, { f: 1800, nach: 700, q: 2, v: .1, an: 1, w: .4 }); },
    kaefer: function () { for (var i = 0; i < 34; i++) rauschen(.02, { f: 2500 + Math.random() * 2500, q: 5, v: .18, w: Math.random() * 2 }); },
    knack: function () { rauschen(.06, { f: 900, q: 1.5, v: .35 }); ton(110, .2, { v: .3, a: 'triangle' }); },
    plopp: function () { ton(340, .1, { v: .24, nach: 760 }); },
    wasser: function () { ton(900, .09, { v: .15, nach: 1500 }); },
    zisch: function () { rauschen(.25, { f: 5200, q: .7, v: .12 }); }
  };
  WW.ton = function (v) { if (v === undefined) return an; an = !!v; if (an) ctx(); if (!an) WW.musik.aus(); };
  document.addEventListener('pointerdown', function f() { if (an) ctx(); }, { passive: true });

  // Musik für den Beamer: Holz-Groove, erzeugt aus wenigen Tönen, wird zum Ende schneller
  var mu = null;
  WW.musik = {
    an: function (tempo) {
      if (!an || mu) { if (mu) mu.tempo = tempo || mu.tempo; return; } var c = ctx(); if (!c) return; mu = { tempo: tempo || 104, n: 0, t: c.currentTime + .1 };
      var bass = [130.8, 130.8, 174.6, 174.6, 146.8, 146.8, 196, 196], mel = [[0, 2, 3, 5], [2, 3, 5, 3], [1, 3, 4, 6], [3, 4, 6, 4], [0, 1, 3, 4], [1, 3, 4, 3], [2, 3, 5, 7], [5, 3, 2, 1]];
      mu.id = setInterval(function () { if (!mu || !an) return; while (mu.t < c.currentTime + .28) { var s = mu.n % 16, tk = Math.floor(mu.n / 16) % 8, d = 60 / mu.tempo / 4, t = mu.t + (s % 2 ? d * .12 : 0); if (s % 8 === 0) ton(74, .22, { t: t, v: .34, nach: 46 }); if (s % 8 === 4) rauschen(.07, { t: t, f: 1900, q: 1.2, v: .12 }); if (s % 2 === 0) rauschen(.03, { t: t, f: 6500, q: 1, v: .035 }); if (s % 4 === 0 || s === 6 || s === 14) ton(bass[tk] / (s % 8 === 4 ? .75 : 1), .2, { t: t, v: .13, a: 'triangle' }); if ([0, 3, 6, 8, 11, 14].indexOf(s) >= 0) marimba(PENTA[mel[tk][[0, 3, 6, 8, 11, 14].indexOf(s) % 4]] / 2, { t: t, v: .1 }); mu.n++; mu.t += d; } }, 90);
    },
    tempo: function (t) { if (mu) mu.tempo = t; }, aus: function () { if (mu) { clearInterval(mu.id); mu = null; } }, laeuft: function () { return !!mu; }
  };

  /* ---------- Vorlesen ---------- */
  var sp = window.speechSynthesis, stimme = null;
  function waehle() { if (!sp) return; var l = sp.getVoices().filter(function (v) { return /^de/i.test(v.lang); }); stimme = l.filter(function (v) { return /anna|petra|helena|katja|siri|google/i.test(v.name); })[0] || l[0] || null; }
  if (sp) { waehle(); sp.onvoiceschanged = waehle; }
  // Den Pfeil richtig vorlesen: in einer Gleichung „wird zu“, in einer Nahrungskette „wird gefressen von“, sonst als Pause.
  // offen: Die Frage ist noch nicht beantwortet, dann nur „Pfeil“, damit das Vorlesen nichts verrät.
  WW.pfeile = function (t, offen) { return t.replace(/\s*→\s*/g, function (m, i) { var v = t.charAt(i - 1), n = t.charAt(i + m.length); return / \+ /.test(t) ? ' wird zu ' : !v || /[.\d)?!“]/.test(v) || /\d/.test(n) ? ', ' : offen ? ', Pfeil, ' : ' wird gefressen von '; }); };
  WW.vorlesen = function (text, offen) { if (!sp || !window.SpeechSynthesisUtterance) return false; sp.cancel(); var u = new SpeechSynthesisUtterance(WW.pfeile(String(text), offen).replace(/·/g, ',').replace(/„|“/g, '')); u.lang = 'de-DE'; if (stimme) u.voice = stimme; u.rate = .95; sp.speak(u); return true; };
  WW.stille = function () { if (sp) sp.cancel(); };
  WW.kannLesen = !!(sp && window.SpeechSynthesisUtterance);

  /* ---------- Oberfläche ---------- */
  WW.toast = function (t, art) { var alt = document.querySelector('.toast'), ms = Math.max(2200, 900 + 45 * String(t).length); if (alt) alt.remove(); var e = WW.h('div.toast' + (art ? '.' + art : ''), { role: 'status' }, t); document.body.appendChild(e); setTimeout(function () { e.classList.add('raus'); }, ms); setTimeout(function () { e.remove(); }, ms + 500); };
  WW.icon = function (n, s) { var p = WW.ICON[n] || ''; var e = document.createElement('span'); e.className = 'ic'; e.innerHTML = '<svg viewBox="0 0 24 24" width="' + (s || 24) + '" height="' + (s || 24) + '" aria-hidden="true">' + p + '</svg>'; return e; };
  var L = 'fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"';
  WW.ICON = {
    qr: '<path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4z"/><path fill="currentColor" d="M13 13h3v3h-3zM18 13h3v3h-3zM15.500 18h3v3h-3z"/>',
    stift: '<path ' + L + ' d="M4 20l1-4.500L16.500 4a2.100 2.100 0 013 0l.5.5a2.100 2.100 0 010 3L8.500 19 4 20zM14 6.500l3.500 3.500"/>',
    zurueck: '<path ' + L + ' d="M15 5l-7 7 7 7"/>', weiter: '<path ' + L + ' d="M9 5l7 7-7 7"/>', x: '<path ' + L + ' d="M6 6l12 12M18 6L6 18"/>', ok: '<path ' + L + ' d="M4.5 12.5l5 5 10-11"/>',
    ton: '<path ' + L + ' d="M4 10v4h4l5 4V6L8 10zM16.5 9a4.5 4.5 0 010 6M19 6.5a8 8 0 010 11"/>', stumm: '<path ' + L + ' d="M4 10v4h4l5 4V6L8 10zM17 9.5l5 5M22 9.5l-5 5"/>',
    buch: '<path ' + L + ' d="M12 6.5C10 5 7 4.500 3.500 5v13.500c3.500-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500zM12 6.500V20"/>',
    lesen: '<path ' + L + ' d="M4 12h2M8 8v8M12 5v14M16 8v8M20 11v2"/>', stern: '<path fill="currentColor" d="M12 2.600l2.900 6 6.600.9-4.800 4.600 1.200 6.500L12 17.500l-5.900 3.100 1.200-6.500L2.500 9.500l6.600-.9z"/>',
    uhr: '<circle ' + L + ' cx="12" cy="13" r="8"/><path ' + L + ' d="M12 9v4l2.500 2M9 2h6"/>', schloss: '<path ' + L + ' d="M7 11V8a5 5 0 0110 0v3"/><rect x="4.500" y="11" width="15" height="10" rx="2.500" fill="currentColor"/>',
    wuerfel: '<rect ' + L + ' x="4" y="4" width="16" height="16" rx="3.500"/><circle cx="8.800" cy="8.800" r="1.500" fill="currentColor"/><circle cx="15.200" cy="15.200" r="1.500" fill="currentColor"/><circle cx="12" cy="12" r="1.500" fill="currentColor"/>',
    pfeil: '<path ' + L + ' d="M4 12h15M13 6l6 6-6 6"/>', rauf: '<path fill="currentColor" d="M12 4l8 10h-5v6H9v-6H4z"/>', runter: '<path fill="currentColor" d="M12 20L4 10h5V4h6v6h5z"/>', bogen: '<path ' + L + ' d="M4 15c2-7 11-9 15-3M19 5v7h-7"/>',
    blatt: '<path fill="currentColor" d="M20.500 3.500C10 3 4 8 4 15c0 1.500.3 2.800.8 4C8 13 11.500 10.500 15.500 9 11 12 8 15.500 6.500 21c8.500 1 14.500-5.500 14-17.500z"/>', flamme: '<path fill="currentColor" d="M12.500 2c.5 4-4.500 5.500-4.500 10 0-1.500-.8-2.500-1.800-3C5 11 4.500 13 4.500 15a7.500 7.500 0 0015 0c0-5-4.500-7-7-13z"/>',
    setzling: '<path fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" d="M12 21.500V11"/><path fill="currentColor" stroke="currentColor" stroke-width=".8" stroke-linejoin="round" d="M11.800 13.500C11.800 9 8.300 6 2.500 6c0 5.200 3.700 8.300 9.300 7.500zM12.200 11C12.200 5.600 15.800 2.500 21.500 2.500c0 5.900-3.600 9.200-9.300 8.500z"/>',
    krone: '<path fill="currentColor" d="M3 7l4.500 4L12 4l4.500 7L21 7l-2 12H5z"/>', pause: '<path fill="currentColor" d="M6 4h4v16H6zM14 4h4v16h-4z"/>', los: '<path fill="currentColor" d="M7 4l13 8-13 8z"/>', team: '<circle cx="8" cy="8" r="3.500" fill="currentColor"/><circle cx="16.500" cy="9" r="3" fill="currentColor"/><path fill="currentColor" d="M1.500 20c0-4 3-6.500 6.500-6.500s6.500 2.500 6.500 6.500zM16 13.500c3.500 0 6 2.300 6 6h-5.800c0-2.300-.7-4.300-2-5.600.6-.3 1.200-.4 1.800-.4z"/>',
    neu: '<path ' + L + ' d="M19 12a7 7 0 11-2.500-5.400M19 3v5h-5"/>', hilfe: '<path ' + L + ' d="M9 9a3 3 0 115 2.200c-1.200 1-2 1.600-2 3.300"/><circle cx="12" cy="18.500" r="1.600" fill="currentColor"/>', zahnrad: '<path ' + L + ' d="M4 7h10M18 7h2M4 17h2M10 17h10M14 4.500v5M10 14.500v5"/>', beamer: '<rect ' + L + ' x="3" y="4" width="18" height="12" rx="2"/><path ' + L + ' d="M12 16v4M8 20h8"/>'
  };
  // Setzlinge sind die Belohnung. Sterne stehen nur für die drei Niveaus.
  WW.setzl = function (n, max) { var e = WW.h('span.setzl', { 'aria-label': n + ' von ' + (max || 3) + ' Setzlingen' }); for (var i = 0; i < (max || 3); i++) { var s = WW.icon('setzling', 20); if (i < n) s.classList.add('voll'); e.appendChild(s); } return e; };
  WW.setzt = function (n) { return n === 1 ? '1 Setzling' : n + ' Setzlinge'; };
  WW.sterne = function (n, max) { var e = WW.h('span.sterne', { 'aria-label': n + ' von ' + (max || 3) + ' Sternen' }); for (var i = 0; i < (max || 3); i++) { var s = WW.icon('stern', 20); if (i < n) s.classList.add('voll'); e.appendChild(s); } return e; };

  // Konfetti aus Blättern über dem ganzen Bild
  WW.blaetter = function (n, farben, wo) {   // wo: Dann fällt das Laub hinter der Tafel
    var c = document.createElement('canvas'); c.className = 'konfetti'; if (wo) { c.style.zIndex = 0; wo.insertBefore(c, wo.firstChild); } else document.body.appendChild(c); var d = Math.min(2, window.devicePixelRatio || 1), W = c.width = innerWidth * d, H = c.height = innerHeight * d, x = c.getContext('2d'), l = [], f = farben || ['#a9dc5c', '#ffc928', '#e8437f', '#6aa842', '#ff8a3c'];
    for (var i = 0; i < (n || 70); i++) l.push({ x: Math.random() * W, y: -Math.random() * H * .6, s: (7 + Math.random() * 9) * d, v: (2.2 + Math.random() * 3) * d, p: Math.random() * 6, r: Math.random() * 6, c: f[i % f.length] });
    var t0 = performance.now(); (function z(t) { var a = (t - t0) / 1000; if (a > 4.2 || !c.parentNode) { c.remove(); return; } x.clearRect(0, 0, W, H); x.globalAlpha = a > 3.4 ? Math.max(0, (4.2 - a) / .8) : 1; l.forEach(function (p) { p.y += p.v; var X = p.x + Math.sin(a * 2.4 + p.p) * 34 * d; x.save(); x.translate(X, p.y); x.rotate(p.r + a * 2.2); x.scale(1, Math.abs(Math.cos(a * 3 + p.p)) * .8 + .2); x.fillStyle = p.c; x.beginPath(); x.moveTo(0, -p.s); x.quadraticCurveTo(p.s * .85, 0, 0, p.s); x.quadraticCurveTo(-p.s * .85, 0, 0, -p.s); x.fill(); x.restore(); }); requestAnimationFrame(z); })(t0);
  };

  /* ---------- iPad: kein Zoomen durch schnelles Tippen ---------- */
  ['gesturestart', 'gesturechange'].forEach(function (n) { document.addEventListener(n, function (e) { e.preventDefault(); }, { passive: false }); });
  // Schnelles Doppeltippen soll nicht zoomen, aber jeder Tipp soll zählen. Ein Wischen darf nichts auslösen.
  var lt = 0, sx = 0, sy = 0;
  document.addEventListener('touchstart', function (e) { var t = e.changedTouches[0]; sx = t.clientX; sy = t.clientY; }, { passive: true });
  document.addEventListener('touchend', function (e) {
    var n = Date.now(), t = e.changedTouches[0], b = e.target.closest && e.target.closest('button,a,input,textarea,select'), schnell = n - lt < 320; lt = n;
    if (!schnell || !e.cancelable || (b && /INPUT|TEXTAREA|SELECT/.test(b.tagName))) return;
    e.preventDefault(); if (b && !b.disabled && Math.abs(t.clientX - sx) + Math.abs(t.clientY - sy) < 14) b.click();
  }, { passive: false });
  document.addEventListener('touchmove', function (e) { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
  document.addEventListener('contextmenu', function (e) { if (!e.target.closest('input')) e.preventDefault(); });
})();
