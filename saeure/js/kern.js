// Säurerest · Grundlagen: Spielstand, Punkte, Textauszeichnung, Klänge, Vorlesen, Ziehen und Ablegen
window.SR = window.SR || {};
(function () {
  'use strict';
  var KEY = 'saeurerest-v1';
  SR.$ = function (id) { return document.getElementById(id); };
  SR.esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  SR.el = function (html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  SR.warte = function (ms) { return new Promise(function (r) { setTimeout(r, SR.schnell ? Math.min(ms, 30) : ms); }); };
  SR.mischen = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; };
  SR.zahl = function (x, n) { return Number(x).toFixed(n === undefined ? 0 : n).replace('.', ','); };
  SR.ruhig = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ----- Text: **fett**, *neu eingeführtes Wort*, [[Lexikonwort]] oder [[schlüssel|Wort]], {Formel mit ^Ladung} ----- */
  SR.formel = function (f) {
    var t = String(f).split('^'), s = SR.esc(t[0]).replace(/([A-Za-z)])(\d+)/g, '$1<sub>$2</sub>');
    return '<span class="fo">' + s + (t[1] ? '<sup>' + SR.esc(t[1]).replace('-', '−') + '</sup>' : '') + '</span>';
  };
  SR.tx = function (s) {
    return SR.esc(s)
      .replace(/\{([^}]+)\}/g, function (_, f) { return SR.formel(f.replace(/&amp;/g, '&')); })
      .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '<button type="button" class="wort" data-w="$1">$2</button>')
      .replace(/\[\[([^\]]+)\]\]/g, function (_, w) { return '<button type="button" class="wort" data-w="' + w.toLowerCase() + '">' + w + '</button>'; })
      .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\*([^*]+)\*/g, '<i>$1</i>')
      .replace(/(pH-Werte?[ns]?|[A-Za-zäöüÄÖÜß]{2,12}-Ion(?:en)?)(?![^<]*>)/g, '<span class="nb">$1</span>');   // „pH-Wert“ und „Chlorid-Ion“ nie am Strich trennen
  };
  SR.klar = function (s) { return String(s).replace(/\[\[[^\]|]+\|([^\]]+)\]\]/g, '$1').replace(/\[\[([^\]]+)\]\]/g, '$1').replace(/\*/g, '').replace(/\{([^}]+)\}/g, function (_, f) { return SPR[f] || f.replace('^', ' ').replace('+', ' plus').replace('-', ' minus'); }); };
  var SPR = { 'H^+': 'H plus', 'OH^-': 'O H minus', 'Cl^-': 'C L minus', 'Na^+': 'N A plus', 'H2O': 'H 2 O', 'HCl': 'H C L' };
  // Fassung für den Kurs: { G: ..., E: ... } oder ein Wert für beide
  SR.k = function (x) { return x && typeof x === 'object' && !Array.isArray(x) && ('G' in x || 'E' in x) ? (SR.S.kurs in x ? x[SR.S.kurs] : x.G !== undefined ? x.G : x.E) : x; };

  /* ----- Spielstand ----- */
  function neu() { return { name: '', code: '', kurs: 'G', stufe: 2, kap: {}, bew: {}, thes: {}, lex: {}, kalt: {}, tage: [], h: [], w: [], erst: {}, zt: {}, tm: {}, tp: {}, fa: {}, rq: {}, wq: {}, wt: {}, ht: {}, lz: {}, tl: {}, ton: true, vor: false, duell: 0, abz: {} }; }
  var mem = null;
  SR.laden = function () { try { mem = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { mem = null; } SR.S = Object.assign(neu(), mem || {}); return SR.S; };
  SR.sichern = function () { try { localStorage.setItem(KEY, JSON.stringify(SR.S)); } catch (e) {} if (SR.raum) SR.raum.melden(); };
  // Baustein an der Schreibmarke einsetzen, mit Leerzeichen davor, wenn eins fehlt
  SR.einfuegen = function (t, x) { var a = t.selectionStart, v = t.value, vor, nach; if (document.activeElement !== t || a === undefined) a = v.length; vor = v.slice(0, a); nach = v.slice(t.selectionEnd > a && document.activeElement === t ? t.selectionEnd : a); if (vor && !/\s$/.test(vor)) vor += ' '; t.value = vor + x + (nach && !/^[\s.,!?]/.test(nach) && !/\s$/.test(x) ? ' ' : '') + nach; a = (vor + x).length; try { t.setSelectionRange(a, a); } catch (e) {} t.dispatchEvent(new Event('input')); };
  // Beim Schreiben längerer Texte: kurz nach dem letzten Buchstaben sichern
  var spaet = null; SR.spaeter = function () { clearTimeout(spaet); spaet = setTimeout(SR.sichern, 600); };
  window.addEventListener('pagehide', function () { if (SR.S && SR.S.name) SR.sichern(); });
  SR.vonVorn = function () { SR.S = neu(); try { localStorage.removeItem(KEY); } catch (e) {} };
  // Mehrere Kinder an einem Gerät: Jeder Name behält seinen Spielstand und seine Kennung im Raum.
  var ABL = 'saeurerest-ablage';
  function ablage() { try { return JSON.parse(localStorage.getItem(ABL) || 'null') || {}; } catch (e) { return {}; } }
  SR.gibt = function (name) { var x = ablage()[name]; return x ? { code: x.s.code || '' } : null; };
  SR.wechsel = function (name) {   // legt den jetzigen Stand ab und holt den von „name“, sonst einen neuen
    var a = ablage(), N = window.SaeureNet, S = SR.S, da, k; if (S.name) a[S.name] = { s: S, a: N && N.sitzung ? N.sitzung() : null, t: Date.now() };
    da = a[name]; delete a[name]; k = Object.keys(a).sort(function (x, y) { return a[y].t - a[x].t; }); k.slice(12).forEach(function (x) { delete a[x]; });
    try { localStorage.setItem(ABL, JSON.stringify(a)); } catch (e) {} if (N && N.sitzung) N.sitzung(da ? da.a : null);
    SR.S = Object.assign(neu(), da ? da.s : {}); SR.S.name = name || ''; try { localStorage.setItem(KEY, JSON.stringify(SR.S)); } catch (e) {} return !!da;
  };
  SR.laden();
  try { var hot = window.claude && window.claude.hot; if (hot && hot.snapshot) hot.snapshot(function () { return { s: SR.S }; }); if (hot && hot.data && hot.data.s && !mem) SR.S = Object.assign(neu(), hot.data.s); } catch (e) {}
  SR.kapStand = function (id) { return SR.S.kap[id] || (SR.S.kap[id] = { i: 0, pkt: {}, ant: {}, fertig: false }); };

  // Vorschlag für einen Decknamen, zum Beispiel „Kobaltluchs“
  SR.nameIdee = function () { function aus(a) { return a[Math.floor(Math.random() * a.length)]; } return aus(['Neon', 'Turbo', 'Nebel', 'Blitz', 'Frost', 'Laser', 'Kobalt', 'Kupfer', 'Zitronen', 'Magnet', 'Schatten', 'Funken', 'Kristall', 'Nacht', 'Sprudel', 'Brause', 'Radar', 'Puzzle']) + aus(['fuchs', 'panda', 'hai', 'dachs', 'falke', 'luchs', 'otter', 'krake', 'igel', 'wolf', 'rabe', 'gecko', 'biber', 'marder', 'eule', 'taube', 'keks']); };

  /* ----- Punkte: Stufe zählt, Raten bringt wenig, pro Aufgabe bleibt nur das beste Ergebnis ----- */
  // Alle Stufen bringen gleich viele Punkte, und Tipps kosten nichts. Wer Hilfe holt, soll nicht schlechter dastehen.
  SR.STUFEN = { 1: { n: 'Schritt für Schritt', f: 1, t: 'Der Chat wartet auf dich. Satzanfänge und Merkhilfe sind da.' }, 2: { n: 'Normal', f: 1, t: 'Merkhilfe und Tipps, wenn du sie brauchst.' }, 3: { n: 'Profi', f: 1, t: 'Ohne Merkhilfe. Du begründest zuerst selbst, dann kommt die Auswahl.' } };
  var VERSUCH = [1, 0.5, 0.25, 0.1];   // versuch = 9: Auswahl aus drei Antworten, die letzte war übrig. Das bringt nichts mehr.
  SR.werten = function (kap, aufgabe, basis, versuch) {
    var k = SR.kapStand(kap), p = Math.round(basis * (versuch === 9 ? 0 : VERSUCH[Math.min(versuch || 0, 3)]) / 5) * 5, alt = k.pkt[aufgabe] || 0;
    if (p > alt) k.pkt[aufgabe] = p; SR.teilP += p; SR.heute(); SR.sichern(); return { p: p, neu: Math.max(0, p - alt) };
  };
  // Erste Antworten merken: Daraus entsteht für die Lehrkraft die Diagnose. text = was das Kind falsch geantwortet hat
  // 1 = beim ersten Mal richtig, 0 = nicht, 2 = beim ersten Mal nicht, beim Üben später schon
  SR.zaehlNeu = function () { SR.zaehl = { n: 0, f: 0, fix: 0, um: 0, vm: 0, lab: {}, wid: 0 }; }; SR.zaehlNeu(); SR.frageT = 0; SR.frageMin = 1500;
  // fix = schneller geantwortet, als man die Frage lesen kann. frageMin hängt von der Länge des Textes ab.
  // Decknamen, die verletzen, auch das Kind selbst: Hellwig spricht den Namen aus, und er steht auf dem Ausweis und am Beamer.
  var BOESE = /(^|[^bm])arsch|fick|fotz|hure|nutte|schlamp|wichs|spast|behinder|mongo(?!l)|missgeb|schwuch|kanak|neger|nigg|hitler|adolf|nazi|penis|pimmel|titten|porno|bitch|fuck|shit|schei(ss|ß)|kacke|pisse|fettsack|fettwanst|fettes|idiot|versager|(^|[^lrt])opfer|(^|[^k])loser|dumm|doof|h(ä|ae)sslich|bastard|kr(ü|ue)ppel|vollpfosten|huso|selbstmord|amok|zyklonb|auschwitz|holocaust|himmler|goebbels/;
  SR.nameTaugt = function (n) { return !BOESE.test(String(n).toLowerCase().replace(/[013457$@!]/g, function (z) { return { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', $: 's', '@': 'a', '!': 'i' }[z]; }).replace(/[^a-zäöüß]/g, '').replace(/(.)\1{2,}/g, '$1')); };
  SR.NAMENEIN = 'Den drucke ich auf keinen Dienstausweis. Such dir einen besseren Namen aus.';
  SR.eilig = function () { return !SR.test && Date.now() - SR.frageT < SR.frageMin; };
  SR.zaehlAntwort = function (ok) {
    var z = SR.zaehl, o = SR.ort, schnell = SR.eilig(), h; z.n++; if (!ok) z.f++; if (schnell) z.fix++;
    if (o && /^k\d$/.test(o.k)) { h = SR.S.ht[o.k] = SR.S.ht[o.k] || [0, 0]; h[0]++; if (schnell) h[1]++; }
  };
  // Was von „Das kannst du jetzt“ sitzt. erg = [[Lernziel, Ergebnis], …], Ergebnis: 0 daneben, 1 richtig, aber die Lösung war noch frisch, 2 richtig
  SR.lernziel = function (k, erg) { k.kn = k.kn || []; [0, 1].forEach(function (z) { var a = erg.filter(function (e) { return e[0] === z && e[1] !== 1; }), g = a.filter(function (e) { return e[1] === 2; }).length; if (a.length) k.kn[z] = g > a.length - g ? 1 : 0; }); };
  // Kontrollfragen: Gleich nach der Lösung beweist eine richtige Antwort nichts. Darum zählt sie erst nach zehn Stunden wieder als gekonnt.
  var FRISCH = 36e6; SR.frisch = function (id) { return Date.now() - (SR.S.wt[id] || 0) < FRISCH; };
  // Dasselbe gilt für Antworten, die schneller kommen, als man die Frage lesen kann (SR.hast merkt sich das für die Rückmeldung).
  SR.frageZaehlt = function (id, ok) { var S = SR.S, f = SR.frisch(id), z; SR.hast = ok && SR.eilig(); z = (S.wq[id] === undefined || !f) && !SR.hast; if (z || !ok) S.wq[id] = ok ? 1 : 0; S.wt[id] = Date.now(); return z; };
  SR.merkeErst = function (id, ok, text) { var S = SR.S; if (S.erst[id] !== undefined) { if (ok && S.erst[id] === 0) S.erst[id] = 2; return; } SR.zaehlAntwort(ok); S.erst[id] = ok ? 1 : 0; if (!ok && text) S.fa[id] = kurz(text); };
  SR.kurz = kurz; function kurz(t) { t = String(t).replace(/\[\[(?:[^\]|]+\|)?([^\]]+)\]\]/g, '$1').replace(/[*\u00ad]/g, ''); return t.length > 84 ? t.slice(0, 82).replace(/\{[^}]*$/, '').replace(/\s+\S*$/, '') + ' …' : t; }
  SR.tag = function (ms) { var d = ms ? new Date(ms) : new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
  SR.heute = function () { var t = SR.tag(); if (SR.S.tage.indexOf(t) < 0) { SR.S.tage.push(t); if (SR.S.tage.length > 40) SR.S.tage.shift(); } };
  // Tipps je Kapitel zählen
  SR.zaehlTipp = function (kap) { SR.S.tp[kap] = (SR.S.tp[kap] || 0) + 1; };

  /* ----- Spielzeit: zählt nur, wenn die Seite zu sehen ist und das Kind in der letzten Minute etwas getan hat ----- */
  // SR.ort = wo das Kind gerade ist: { k: Kapitel, 'kalt' oder 'duell', i: Schritt, t: seit wann } oder null
  var tat = Date.now(), TAKT = 5; SR.ort = null;
  // SR.teil = Labor, 'duell' oder 'kalt', solange es läuft. SR.wieder = das Labor wird wiederholt. SR.nochmal = das Kapitel war beim Öffnen schon gelöst.
  // S.lz[teil] = { n: wie oft gespielt, s: Sekunden, b: bestes Ergebnis in Prozent }, S.tl[Tag][teil] = Sekunden (Kapitelnummer mit w = Kapitel wiederholt)
  SR.teil = ''; SR.wieder = false; SR.nochmal = false; SR.teilP = 0;
  SR.teilAn = function (t, wieder) { var z = SR.S.lz[t] = SR.S.lz[t] || { n: 0, s: 0, b: 0 }; z.n++; SR.teil = t; SR.wieder = !!wieder; SR.teilP = 0; };
  SR.teilAus = function (max) { var z = SR.S.lz[SR.teil]; if (z && max) { SR.zaehl.lab[SR.teil] = Math.min(100, Math.round(SR.teilP / max * 100)); z.b = Math.max(z.b, SR.zaehl.lab[SR.teil]); } SR.teil = ''; SR.wieder = false; };
  ['pointerdown', 'pointermove', 'keydown'].forEach(function (n) { document.addEventListener(n, function () { tat = Date.now(); }, { passive: true, capture: true }); });
  SR.still = function () { return Math.round((Date.now() - tat) / 1000); };
  setInterval(function () {
    var o = SR.ort, S = SR.S, d, a; if (document.hidden || !o || !S.name || SR.still() > 60) return;
    S.zt[o.k] = (S.zt[o.k] || 0) + TAKT; d = SR.tag(); if (!S.tm[d]) { a = Object.keys(S.tm).sort(); if (a.length > 40) delete S.tm[a[0]]; } S.tm[d] = (S.tm[d] || 0) + TAKT;
    var w = SR.wieder ? SR.teil : SR.kap && SR.kap(o.k) && SR.nochmal ? o.k + 'w' : o.k; if (!S.tl[d]) { a = Object.keys(S.tl).sort(); if (a.length > 7) delete S.tl[a[0]]; S.tl[d] = {}; } S.tl[d][w] = (S.tl[d][w] || 0) + TAKT; if (S.lz[SR.teil]) S.lz[SR.teil].s += TAKT;
  }, TAKT * 1000);
  // alt = übertragene Punkte von einem früheren Gerät. Es zählt, was mehr ist.
  SR.kapPunkte = function (id) { var k = SR.S.kap[id] || {}, p = k.pkt || {}, s = 0; for (var a in p) s += p[a]; return Math.max(s, k.alt || 0); };
  SR.punkte = function () { var s = 0, k; for (k in SR.S.kap) s += SR.kapPunkte(k); for (k in SR.S.kalt) s += SR.S.kalt[k].p || 0; return s + (SR.S.rp || 0); };
  // Ränge hängen an Sternen, also an Können, nicht an Punkten: gelöst, verstanden, angewendet (9 Kapitel, höchstens 27)
  SR.RAENGE = [[0, 'Praktikum'], [3, 'Spurensicherung'], [8, 'Laborteam'], [13, 'Kripo-Team'], [18, 'Laborleitung'], [24, 'Legende der Kriminaltechnik']];
  SR.rang = function (p) { var r = 0; for (var i = 0; i < SR.RAENGE.length; i++) if (p >= SR.RAENGE[i][0]) r = i; return r; };

  /* ----- Klänge, alle im Gerät erzeugt ----- */
  var AC = null, aus = null, rausch = null;
  function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); aus = AC.createGain(); aus.gain.value = 0.5; aus.connect(AC.destination); var b = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate), d = b.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; rausch = b; } catch (e) { return null; } } if (AC.state === 'suspended') AC.resume(); return AC; }
  // Ton an: eigener Schalter des Kindes, und die Lehrkraft hat die iPads nicht stumm geschaltet
  SR.tonAn = function () { return SR.S.ton && !(SR.raum && SR.raum.zu('ton')); };
  function ton(f, f2, dauer, art, laut, ab) { var c = ac(); if (!c || !SR.tonAn()) return; var o = c.createOscillator(), g = c.createGain(), t = c.currentTime + (ab || 0); o.type = art || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dauer); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(laut || 0.15, t + Math.min(0.012, dauer / 4)); g.gain.exponentialRampToValueAtTime(0.0008, t + dauer); o.connect(g); g.connect(aus); o.start(t); o.stop(t + dauer + 0.03); }
  function zisch(dauer, f, q, laut, ab, art) { var c = ac(); if (!c || !SR.tonAn()) return; var s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime + (ab || 0); s.buffer = rausch; s.loop = true; b.type = art || 'bandpass'; b.frequency.value = f; b.Q.value = q; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(laut, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0008, t + dauer); s.connect(b); b.connect(g); g.connect(aus); s.start(t, Math.random()); s.stop(t + dauer + 0.05); }
  var K = {
    tipp: function () { ton(520, 640, 0.05, 'triangle', 0.06); },
    nachricht: function () { ton(660, 0, 0.09, 'sine', 0.09); ton(880, 0, 0.12, 'sine', 0.08, 0.08); },
    ich: function () { ton(420, 560, 0.09, 'sine', 0.07); },
    ok: function () { ton(523, 0, 0.12, 'triangle', 0.13); ton(659, 0, 0.12, 'triangle', 0.13, 0.09); ton(784, 0, 0.26, 'triangle', 0.14, 0.18); },
    nein: function () { ton(190, 130, 0.22, 'sawtooth', 0.06); },
    fund: function () { ton(988, 0, 0.1, 'sine', 0.1); ton(1319, 0, 0.35, 'sine', 0.09, 0.08); },
    tropfen: function () { ton(900, 320, 0.09, 'sine', 0.16); ton(1500, 700, 0.06, 'sine', 0.05, 0.04); },
    zisch: function () { zisch(0.9, 5200, 0.7, 0.09); }, sprudel: function () { for (var i = 0; i < 9; i++) ton(500 + Math.random() * 900, 900 + Math.random() * 900, 0.05, 'sine', 0.035, i * 0.06 + Math.random() * 0.04); },
    stempel: function () { zisch(0.12, 180, 0.8, 0.5, 0, 'lowpass'); ton(95, 45, 0.16, 'square', 0.16); },
    plopp: function () { zisch(0.16, 900, 0.6, 0.5, 0, 'lowpass'); ton(240, 60, 0.14, 'triangle', 0.3); },
    glas: function () { ton(2100, 2060, 0.5, 'sine', 0.05); ton(3170, 3100, 0.3, 'sine', 0.03); },
    dreh: function () { [146.8, 155.6, 207.7, 293.7].forEach(function (f, i) { ton(f, f * 0.995, 2.4, 'sawtooth', 0.035, i * 0.05); }); zisch(1.6, 240, 0.8, 0.12, 0, 'lowpass'); },
    sieg: function () { [523, 659, 784, 1047, 1319].forEach(function (f, i) { ton(f, 0, 0.5, 'triangle', 0.1, i * 0.1); }); },
    alarm: function () { for (var i = 0; i < 3; i++) { ton(740, 0, 0.22, 'square', 0.045, i * 0.5); ton(560, 0, 0.22, 'square', 0.045, i * 0.5 + 0.24); } },
    klingel: function () { for (var i = 0; i < 2; i++) for (var j = 0; j < 6; j++) ton(j % 2 ? 960 : 770, 0, 0.055, 'triangle', 0.09, i * 0.62 + j * 0.055); },
    schalter: function () { zisch(0.03, 2600, 1.5, 0.25); }
  };
  SR.klang = function (n) { if (SR.tonAn() && K[n]) K[n](); };
  // Leises Hintergrundgeräusch: Halle (Brummen und Tropfen) oder Regen
  var rm = null;
  SR.raumklang = function (art) {
    if (rm) { var a = rm; rm = null; try { a.g.gain.linearRampToValueAtTime(0.0001, AC.currentTime + 0.8); } catch (e) {} clearInterval(a.i); setTimeout(function () { a.q.forEach(function (x) { try { x.stop(); } catch (e) {} }); }, 900); }
    if (!art || !SR.tonAn() || !ac()) return; var g = AC.createGain(), s = AC.createBufferSource(), f = AC.createBiquadFilter(), q = [s]; g.gain.value = 0.0001; g.connect(aus); s.buffer = rausch; s.loop = true; f.type = 'lowpass'; f.frequency.value = art === 'regen' ? 2600 : 260; s.connect(f); f.connect(g); s.start(); g.gain.linearRampToValueAtTime(art === 'regen' ? 0.05 : 0.14, AC.currentTime + 1.5);
    if (art === 'halle') [55, 82.5].forEach(function (h) { var o = AC.createOscillator(), z = AC.createGain(); o.frequency.value = h; z.gain.value = 0.16; o.connect(z); z.connect(g); o.start(); q.push(o); });
    rm = { g: g, q: q, i: setInterval(function () { if (art === 'halle' && Math.random() < 0.6) ton(1100 + Math.random() * 500, 420, 0.12, 'sine', 0.05); }, 1400) };
  };
  document.addEventListener('visibilitychange', function () { if (document.hidden) { SR.raumklang(null); SR.stille(); } });

  /* ----- Vorlesen mit der Stimme des Geräts, Sprachnachrichten aus Dateien ----- */
  var STIMME = { hellwig: [0.72, 0.98], aydin: [1.08, 0.98], mara: [1.12, 1.02], ising: [0.9, 0.92], sven: [0.86, 1.06], falk: [1.0, 1.1], cramer: [1.0, 0.95] }, MANN = /markus|martin|viktor|yannick|stefan|conrad|hans|daniel|male|reed|eddy|rocko/i, FRAU = /anna|petra|helena|katja|hedda|marlene|vicki|female|sandy|shelley|flo/i;
  var jetzt = null, klip = null;
  SR.stille = function () { try { speechSynthesis.cancel(); } catch (e) {} if (klip) { klip.pause(); klip = null; } if (jetzt) { jetzt.classList.remove('spricht'); jetzt = null; } };
  SR.lies = function (text, figur, knopf) {
    var selbst = jetzt && jetzt === knopf; SR.stille(); if (selbst || !text) return Promise.resolve();
    return new Promise(function (r) {
      try {
        var u = new SpeechSynthesisUtterance(SR.klar(text)), v = STIMME[figur] || [1, 0.96], l = speechSynthesis.getVoices().filter(function (x) { return /^de/i.test(x.lang); }), w = /hellwig|ising|sven|falk/.test(figur || '') ? MANN : FRAU, m = l.filter(function (x) { return w.test(x.name); })[0] || l[0];
        u.lang = 'de-DE'; u.pitch = v[0]; u.rate = v[1]; if (m) u.voice = m; if (knopf) { jetzt = knopf; knopf.classList.add('spricht'); }
        u.onend = u.onerror = function () { if (jetzt === knopf && knopf) { knopf.classList.remove('spricht'); jetzt = null; } r(); }; speechSynthesis.speak(u);
      } catch (e) { r(); }
    });
  };
  SR.spiel = function (datei, text, figur, knopf) {
    var selbst = jetzt && jetzt === knopf; SR.stille(); if (selbst) return Promise.resolve();
    return new Promise(function (r) {
      var a = new Audio('audio/' + datei + '.mp3'), aus = false; klip = a; if (knopf) { jetzt = knopf; knopf.classList.add('spricht'); }
      function ende() { if (aus) return; aus = true; if (klip === a) klip = null; if (jetzt === knopf && knopf) { knopf.classList.remove('spricht'); jetzt = null; } r(); }
      a.onended = ende; a.onpause = ende; a.onerror = function () { if (aus) return; aus = true; klip = null; jetzt = null; SR.lies(text, figur, knopf).then(r); };
      var p = a.play(); if (p && p.catch) p.catch(function () { if (!aus && klip === a) a.onerror(); });
    });
  };

  /* ----- Ziehen und Ablegen, mit Antippen als zweitem Weg ----- */
  // o: { teil: '.x', platz: '.y', lege(teil, platz), start(teil), sperr() }
  SR.ziehen = function (wurzel, o) {
    var zug = null, wahl = null;
    function frei() { if (wahl) wahl.classList.remove('gewaehlt'); wahl = null; wurzel.classList.remove('waehlt'); }
    function unter(x, y) { var l = document.elementsFromPoint(x, y), i, p; for (i = 0; i < l.length; i++) { p = l[i].closest && l[i].closest(o.platz); if (p && wurzel.contains(p)) return p; } return null; }
    wurzel.addEventListener('pointerdown', function (e) {
      if (zug) return; var t = e.target.closest(o.teil); if (!t || !wurzel.contains(t) || (o.sperr && o.sperr(t))) return; if (e.button) return;
      var r = t.getBoundingClientRect(); zug = { t: t, x: e.clientX, y: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top, w: r.width, h: r.height, id: e.pointerId, bild: null }; try { t.setPointerCapture(e.pointerId); } catch (x) {}
    });
    wurzel.addEventListener('pointermove', function (e) {
      if (!zug || e.pointerId !== zug.id) return;
      if (!zug.bild) { if (Math.hypot(e.clientX - zug.x, e.clientY - zug.y) < 7) return; frei(); var b = zug.t.cloneNode(true), a = zug.t.querySelectorAll('canvas'), c = b.querySelectorAll('canvas'); for (var i = 0; i < a.length; i++) { c[i].width = a[i].width; c[i].height = a[i].height; c[i].getContext('2d').drawImage(a[i], 0, 0); } b.classList.add('zugbild'); b.style.width = zug.w + 'px'; b.style.height = zug.h + 'px'; document.body.appendChild(b); zug.bild = b; zug.t.classList.add('weg'); wurzel.classList.add('zieht'); if (o.start) o.start(zug.t); }
      zug.bild.style.transform = 'translate(' + (e.clientX - zug.dx) + 'px,' + (e.clientY - zug.dy) + 'px)';
      var p = unter(e.clientX, e.clientY); if (p !== zug.p) { if (zug.p) zug.p.classList.remove('ziel'); if (p) p.classList.add('ziel'); zug.p = p; } e.preventDefault();
    });
    function los(e) {
      if (!zug || e.pointerId !== zug.id) return; var z = zug; zug = null; wurzel.classList.remove('zieht'); if (z.p) z.p.classList.remove('ziel');
      if (z.bild) { z.bild.remove(); z.t.classList.remove('weg'); if (e.type === 'pointerup') { var p = unter(e.clientX, e.clientY); if (p) { SR.klang('tipp'); o.lege(z.t, p); } else if (o.daneben) o.daneben(z.t); } }
      else if (e.type === 'pointerup') { var q = z.t.closest(o.platz); if (wahl && wahl !== z.t && q && wurzel.contains(q)) { var a = wahl; frei(); SR.klang('tipp'); o.lege(a, q); return; }   // zweites Antippen: auf ein belegtes Feld legen
        var war = wahl === z.t; frei(); if (!war) { if (o.tipp && o.tipp(z.t) === true) return; wahl = z.t; wahl.classList.add('gewaehlt'); wurzel.classList.add('waehlt'); SR.klang('tipp'); } }
    }
    wurzel.addEventListener('pointerup', los); wurzel.addEventListener('pointercancel', los); wurzel.addEventListener('lostpointercapture', los);
    wurzel.addEventListener('click', function (e) { if (!wahl) return; var p = e.target.closest(o.platz); if (!p || !wurzel.contains(p) || (e.target.closest(o.teil) && e.target.closest(o.teil) === wahl)) return; var t = wahl; frei(); SR.klang('tipp'); o.lege(t, p); });
    return { frei: frei };
  };

  // Kein Vergrößern mit zwei Fingern: Sonst kommt man nicht mehr an die Knöpfe. Doppeltippen sperrt touch-action in style.css.
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(function (n) { document.addEventListener(n, function (e) { e.preventDefault(); }, { passive: false }); });
})();
