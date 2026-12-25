// Der Salzkristall in 3D: Wassermoleküle docken mit der passenden Seite an und ziehen die Ionen heraus.
window.SR = window.SR || {}; SR.LAB = SR.LAB || {};
(function () {
  'use strict';
  SR.LAB.gitter = async function (L) {
    // Die 3D-Bibliothek lädt im Hintergrund. Wer das Labor sofort öffnet (Zeigen am Beamer), wartet einen Moment auf sie.
    if (!window.THREE) await new Promise(function (r) { var n = 0, p = setInterval(function () { if (window.THREE || ++n > 80 || !L.lebt()) { clearInterval(p); r(); } }, 100); });
    var T = window.THREE, re; try { re = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { re = null; }
    if (!re) { L.meldung('Dein Gerät kann das 3D-Bild nicht zeigen. Beantworte die Frage trotzdem.'); await warum(); return; }
    var sz = new T.Scene(), ka = new T.PerspectiveCamera(36, 1, 0.1, 80), kr = new T.Group(), c = re.domElement, dreh = { x: 0.42, y: -0.6, vx: 0, vy: 0.10 }, frei = [], bew = [], ionen = [], zeit = 0, stick, aktiv = null, licht;
    L.modell(L.feld, 'Hier siehst du 44 Ionen. In einem einzigen Salzkorn stecken ungefähr eine Trillion, das ist eine 1 mit 18 Nullen. Der Stick wäre in echt viele Millionen Mal so groß wie ein Ion. Echte Ionen haben keine Farbe. Und echte Wassermoleküle drehen sich von allein richtig herum.');
    c.className = 'flaeche weich'; L.feld.appendChild(c); sz.add(kr); sz.add(new T.HemisphereLight(0xe9dcff, 0x2a1238, 0.85)); licht = new T.DirectionalLight(0xffffff, 1.05); licht.position.set(4, 7, 8); sz.add(licht); var l2 = new T.PointLight(0xff5c8a, 0.7, 30); l2.position.set(-7, -3, 5); sz.add(l2);
    L.auf(function () { c.remove(); re.dispose(); if (re.forceContextLoss) re.forceContextLoss(); });
    var kugel = new T.SphereGeometry(1, 28, 20), M = { Na: new T.MeshStandardMaterial({ color: 0xc09aff, roughness: 0.35, metalness: 0.05 }), Cl: new T.MeshStandardMaterial({ color: 0x9ad24e, roughness: 0.35, metalness: 0.05 }), O: new T.MeshStandardMaterial({ color: 0xee4a4a, roughness: 0.35 }), H: new T.MeshStandardMaterial({ color: 0xf2f3fa, roughness: 0.4 }) }, R = { Na: 0.37, Cl: 0.62 };
    function schild(t, l, px, oben, farbe) { var k = document.createElement('canvas'), g; k.width = k.height = 128; g = k.getContext('2d'); g.fillStyle = farbe || '#1c0f24'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 ' + px + 'px Atkinson,sans-serif'; g.fillText(t, 54, 70); g.font = '700 ' + px * 0.7 + 'px Atkinson,sans-serif'; g.fillText(l, 54 + g.measureText(t).width * 0.72 + px * 0.24, 44); var x = new T.CanvasTexture(k); return new T.SpriteMaterial({ map: x, transparent: true, depthWrite: false, depthTest: !oben }); }
    var S = { Na: schild('Na', '+', 58), Cl: schild('Cl', '−', 58), m: schild('δ−', '', 62, true, '#fff'), p: schild('δ+', '', 62, true) };
    function ion(typ, x, y, z) { var g = new T.Group(), m = new T.Mesh(kugel, M[typ].clone()), s = new T.Sprite(S[typ]); m.scale.setScalar(R[typ]); s.scale.setScalar(R[typ] * 1.55); g.add(m); g.add(s); g.position.set(x, y, z); g.typ = typ; g.m = m; g.s = s; g.heim = g.position.clone(); kr.add(g); ionen.push(g); return g; }
    var NX = 4, NY = 4, NZ = 3, x, y, z; for (x = 0; x < NX; x++) for (y = 0; y < NY; y++) for (z = 0; z < NZ; z++) { if (z === 1 && x > 0 && x < 3 && y > 0 && y < 3) continue; ion((x + y + z) % 2 ? 'Cl' : 'Na', x - 1.5, y - 1.5, z - 1).k = [x, y, z]; }
    // Der USB-Stick im Inneren
    stick = new T.Group(); var a1 = new T.Mesh(new T.BoxGeometry(1.15, 0.52, 0.24), new T.MeshStandardMaterial({ color: 0x23344f, roughness: 0.5 })), a2 = new T.Mesh(new T.BoxGeometry(0.5, 0.4, 0.16), new T.MeshStandardMaterial({ color: 0xd8dee8, roughness: 0.25, metalness: 0.8 })), a3 = new T.Mesh(new T.BoxGeometry(0.16, 0.16, 0.26), new T.MeshStandardMaterial({ color: 0x35e0a0, emissive: 0x35e0a0, emissiveIntensity: 0.9 })); a2.position.x = 0.8; a3.position.x = -0.35; stick.add(a1, a2, a3); stick.scale.setScalar(0.9); kr.add(stick);
    // Wassermolekül: der Sauerstoff sitzt im Ursprung, die Wasserstoff-Atome zeigen nach +y
    function wasser(mitSchild) { var g = new T.Group(), o = new T.Mesh(kugel, M.O), i, h; o.scale.setScalar(0.27); g.add(o); for (i = -1; i <= 1; i += 2) { h = new T.Mesh(kugel, M.H); h.scale.setScalar(0.165); h.position.set(Math.sin(0.912) * 0.27 * i, Math.cos(0.912) * 0.27, 0); g.add(h); } if (mitSchild) { var a = new T.Sprite(S.m); a.scale.setScalar(0.46); a.position.set(0, -0.06, 0); a.renderOrder = 3; g.add(a); var b = new T.Sprite(S.p); b.scale.setScalar(0.36); b.position.set(0, 0.17, 0); b.renderOrder = 3; g.add(b); } return g; }
    function lauf(dauer, f, ende) { bew.push({ t: 0, d: dauer, f: f, e: ende }); }
    function weich(t) { return t * t * (3 - 2 * t); }
    var OBEN = new T.Vector3(0, 1, 0), KAM = new T.Vector3(), HV = new T.Vector3();
    // Leuchtender Umriss für das Ion, das gerade dran ist
    var umriss = new T.Mesh(kugel, new T.MeshBasicMaterial({ color: 0xffd21f, side: T.BackSide })); umriss.visible = false; kr.add(umriss);
    // Wassermoleküle um ein Ion setzen. seite: 'O' oder 'H' zeigt zum Ion. start: Hier hat das Kind das erste Molekül losgelassen
    function andocken(g, seite, n, richtung, start) {
      return new Promise(function (r) {
        var w = [], i, basis = richtung.clone().normalize(), q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), basis), rad = R[g.typ] + (seite === 'O' ? 0.27 : 0.4);
        for (i = 0; i < n; i++) { var win = i / n * 6.283 + 0.4, kipp = i === 0 ? 0 : 1.05, v = new T.Vector3(Math.sin(kipp) * Math.cos(win), Math.sin(kipp) * Math.sin(win), Math.cos(kipp)).applyQuaternion(q), m = wasser(n <= 5), fern = !i && start ? start.clone() : v.clone().multiplyScalar(4.5).add(new T.Vector3((Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2, 1)), d = !i && start ? start.clone().normalize() : v; m.q0 = new T.Quaternion().setFromUnitVectors(OBEN, seite === 'O' ? d : d.clone().negate()); m.q1 = new T.Quaternion().setFromUnitVectors(OBEN, seite === 'O' ? v : v.clone().negate()); m.quaternion.copy(m.q0); m.position.copy(fern); m.z = v.clone().multiplyScalar(rad); m.f = fern; g.add(m); w.push(m); }
        lauf(0.95, function (t) { var e = weich(t); w.forEach(function (m) { m.position.lerpVectors(m.f, m.z, e); m.quaternion.copy(m.q0).slerp(m.q1, e); }); }, function () { r(w); });
      });
    }
    function wegschweben(g, richtung, weit) { var von = g.position.clone(), nach = von.clone().add(richtung.clone().normalize().multiplyScalar(weit)), rx = (Math.random() - 0.5) * 2, ry = (Math.random() - 0.5) * 2; lauf(2.6, function (t) { g.position.lerpVectors(von, nach, 1 - Math.pow(1 - t, 2)); g.rotation.x = rx * t; g.rotation.y = ry * t; if (t > 0.72) g.scale.setScalar(1 - (t - 0.72) / 0.28); }, function () { kr.remove(g); }); }
    L.uhr(function (dt) {
      zeit += dt; var b = L.feld.getBoundingClientRect(), w = Math.max(10, b.width), h = Math.max(10, b.height); if (re.w !== w || re.h !== h) { re.w = w; re.h = h; re.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); re.setSize(w, h, false); ka.aspect = w / h; ka.position.z = 9.8 * Math.max(1, 0.82 * h / w); ka.updateProjectionMatrix(); }
      for (var i = bew.length - 1; i >= 0; i--) { var q = bew[i]; q.t += dt / q.d; if (q.t >= 1) { bew.splice(i, 1); q.f(1); if (q.e) q.e(); } else q.f(q.t); }
      if (!dreh.zieht) { dreh.y += dreh.vy * dt; } kr.rotation.x = dreh.x; kr.rotation.y = dreh.y; ionen.forEach(function (g) { if (g === aktiv) return; var z = Math.sin(zeit * 9 + g.heim.x * 5 + g.heim.y * 3) * 0.008; g.m.position.x = z; });
      umriss.visible = !!aktiv; if (aktiv) { umriss.position.copy(aktiv.position); umriss.scale.setScalar(R[aktiv.typ] * (1.16 + Math.sin(zeit * 6) * 0.05)); }
      // Beschriftung immer auf der Seite des Ions, die man sieht
      kr.updateMatrixWorld(); kr.children.forEach(function (g) { if (!g.s) return; KAM.copy(ka.position); g.worldToLocal(KAM); g.s.position.copy(HV.copy(KAM).normalize().multiplyScalar(R[g.typ] * 1.03)); });
      re.render(sz, ka);
    });
    var fx, fy; c.addEventListener('pointerdown', function (e) { dreh.zieht = true; fx = e.clientX; fy = e.clientY; try { c.setPointerCapture(e.pointerId); } catch (x) {} }); c.addEventListener('pointermove', function (e) { if (!dreh.zieht) return; dreh.y += (e.clientX - fx) * 0.008; dreh.x = Math.max(-1.1, Math.min(1.1, dreh.x + (e.clientY - fy) * 0.008)); fx = e.clientX; fy = e.clientY; }); ['pointerup', 'pointercancel'].forEach(function (n) { c.addEventListener(n, function () { dreh.zieht = false; }); });

    // Ein Wassermolekül zum Anfassen: Antippen dreht es um, Ziehen bringt es ans Ion. Die gewählte Seite zeigt immer zum Ion.
    var MOL = '<svg viewBox="-50 -50 100 100" aria-hidden="true"><defs><radialGradient id="wmO" cx="38%" cy="32%"><stop offset="0" stop-color="#ff9a8f"/><stop offset=".45" stop-color="#ee4a4a"/><stop offset="1" stop-color="#8f1420"/></radialGradient><radialGradient id="wmH" cx="38%" cy="32%"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#e3e6f2"/><stop offset="1" stop-color="#8d93ab"/></radialGradient></defs><circle cx="-23" cy="-14" r="17" fill="url(#wmH)"/><circle cx="23" cy="-14" r="17" fill="url(#wmH)"/><circle cy="7" r="27" fill="url(#wmO)"/><text x="-25" y="-16" fill="#1c0f24">δ+</text><text x="25" y="-16" fill="#1c0f24">δ+</text><text y="12" fill="#fff" class="o">δ−</text></svg>';
    var wm = SR.el('<button type="button" class="wmol" aria-label="Wassermolekül umdrehen" hidden>' + MOL + '</button>'), WM = { x: 0, y: 0, w: 0, seite: 'H', griff: null, weg: 0, an: false, dock: null, stoss: 0 }, PV = new T.Vector3();
    L.feld.appendChild(wm); L.auf(function () { wm.remove(); });
    function umdrehen() { if (!WM.an) return; WM.seite = WM.seite === 'O' ? 'H' : 'O'; WM.stoss = 0; wm.classList.add('da'); SR.klang('dreh'); }
    wm.addEventListener('click', function () { if (WM.weg < 9) umdrehen(); WM.weg = 0; });
    wm.addEventListener('pointerdown', function (e) { var b = L.feld.getBoundingClientRect(); if (!WM.an) return; WM.griff = { dx: WM.x - (e.clientX - b.left), dy: WM.y - (e.clientY - b.top), x: WM.x, y: WM.y, ax: e.clientX, ay: e.clientY }; WM.weg = 0; try { wm.setPointerCapture(e.pointerId); } catch (x) {} });
    wm.addEventListener('pointermove', function (e) { var h = WM.griff, b; if (!h) return; b = L.feld.getBoundingClientRect(); WM.weg += Math.hypot(e.clientX - h.ax, e.clientY - h.ay); h.ax = e.clientX; h.ay = e.clientY; h.x = e.clientX - b.left + h.dx; h.y = e.clientY - b.top + h.dy; if (WM.weg > 9) wm.classList.add('da'); });
    ['pointerup', 'pointercancel'].forEach(function (n) { wm.addEventListener(n, function () { WM.griff = null; }); });
    L.uhr(function (dt) {
      if (!WM.an || !aktiv || !re.w) return; var w = re.w, h = re.h, ok = aktiv.typ === 'Na' ? 'O' : 'H', px, ix, iy, zx, zy, dx, dy, d, rad, nah, z; aktiv.getWorldPosition(PV); px = h / 2 / Math.tan(18 * Math.PI / 180) / Math.max(1, ka.position.z - PV.z); PV.project(ka); ix = (PV.x + 1) / 2 * w; iy = (1 - PV.y) / 2 * h; rad = (R[aktiv.typ] + (WM.seite === 'O' ? 0.27 : 0.4)) * px;
      if (WM.griff && WM.weg > 9) { zx = WM.griff.x; zy = WM.griff.y; } else if (WM.flug) { zx = ix; zy = iy; } else { zx = w < 620 ? w * 0.5 : w * (ix > w / 2 ? 0.84 : 0.16); zy = h - Math.max(58, px * 0.62); }
      dx = zx - ix; dy = zy - iy; d = Math.hypot(dx, dy) || 1; nah = Math.hypot(WM.x - ix, WM.y - iy);
      // Falsche Seite: Gleiche Ladungen stoßen sich ab, näher kommt das Molekül nicht heran
      if (WM.seite !== ok && d < rad * 1.75) { z = rad * (1.75 + Math.sin(zeit * 34) * 0.05); if (d < 4) { dx = WM.x - ix; dy = WM.y - iy; d = Math.hypot(dx, dy) || 1; } zx = ix + dx / d * z; zy = iy + dy / d * z; if (nah < rad * 2.1 && !WM.stoss) { WM.stoss = 1; WM.dock(false); } } else if (d > rad * 2.6) WM.stoss = 0;
      z = Math.min(1, dt * (WM.griff ? 26 : 7)); WM.x += (zx - WM.x) * z; WM.y += (zy - WM.y) * z;
      z = Math.atan2(ix - WM.x, WM.y - iy) + (WM.seite === 'O' ? Math.PI : 0); z += Math.round((WM.w - z) / 6.2832) * 6.2832; WM.w += (z - WM.w) * Math.min(1, dt * 11);
      wm.style.setProperty('--s', Math.round(px * (nah < rad * 3 ? 1.06 : 1.32)) + 'px'); wm.style.transform = 'translate(' + WM.x.toFixed(1) + 'px,' + WM.y.toFixed(1) + 'px)'; wm.style.setProperty('--w', WM.w.toFixed(3) + 'rad');
      if (WM.seite === ok && (WM.griff || WM.flug) && nah < rad * 1.5) { WM.an = false; WM.griff = null; WM.flug = false; wm.hidden = true; PV.set(WM.x / w * 2 - 1, 1 - WM.y / h * 2, PV.z).unproject(ka); aktiv.worldToLocal(PV); WM.dock(true, PV.clone()); }
    });
    var ziele = [[3, 3, 2], [0, 3, 2]], i;
    L.tipps(['Verschiedene Ladungen ziehen sich an: Plus und Minus. Antippen dreht das Molekül um.', 'Zum {Na^+} passt der Sauerstoff mit δ−. Zum {Cl^-} passen die Wasserstoff-Atome mit δ+.']);
    for (i = 0; i < ziele.length; i++) {
      var g = ionen.filter(function (q) { return q.k.join() === ziele[i].join(); })[0], v = 0, ok = g.typ === 'Na' ? 'O' : 'H'; aktiv = g; dreh.vy = 0; drehZu(g); L.auftrag('Das leuchtende Ion ist ' + (g.typ === 'Na' ? '{Na^+}' : '{Cl^-}') + '. **Dreh das Wassermolekül richtig herum** (antippen) und zieh es an das Ion.', i + 1, 2);
      await new Promise(function (r) {
        // Das Molekül beginnt immer mit dem Wasserstoff voran. Beim Na+ muss man es drehen, beim Cl- nicht. Weder blind ziehen noch immer drehen hilft also.
        WM.seite = 'H'; WM.x = L.feld.clientWidth / 2; WM.y = L.feld.clientHeight + 90; WM.stoss = 0; WM.flug = false; WM.an = true; wm.hidden = false; if (i) wm.classList.add('da');
        L.knoepfe([['Umdrehen', umdrehen, 'zwei'], ['Ans Ion bringen', function () { if (WM.an) { WM.stoss = 0; WM.flug = true; } }]]); SR.gitTest = function (s) { WM.seite = s ? (ok === 'O' ? 'H' : 'O') : ok; return ok; };
        WM.dock = async function (passt, wo) {
          if (!passt) { SR.klang('nein'); SR.merkeErst('git-' + i, false, WM.seite === 'O' ? 'Sauerstoff-Seite (δ−)' : 'Wasserstoff-Seite (δ+)'); v++; L.meldung(g.typ === 'Na' ? 'Es prallt ab! Der Wasserstoff ist leicht positiv, das {Na^+} auch. Gleiche Ladungen stoßen sich ab.' : 'Es prallt ab! Der Sauerstoff ist leicht negativ, das {Cl^-} auch. Gleiche Ladungen stoßen sich ab.', 'nein'); setTimeout(function () { WM.flug = false; }, 650); return; }
          L.knoepfe([]); L.meldung(''); var ri = g.heim.clone(); SR.klang('glas'); await andocken(g, ok, 5, ri, wo); SR.merkeErst('git-' + i, v === 0); L.punkte('git-' + i, 20, v); L.meldung(i === 0 ? 'Sofort kommen die nächsten. Die Wassermoleküle umgeben das Ion und ziehen es heraus. Diese Hülle heißt [[Hydrathülle]].' : 'Auch dieses Ion bekommt eine Hülle aus Wasser und schwimmt davon.', 'ok'); aktiv = null; ionen.splice(ionen.indexOf(g), 1); wegschweben(g, ri.clone().add(new T.Vector3(0, 0, 0.6)), 3.4); setTimeout(r, SR.schnell ? 60 : 1900);
        };
      });
    }
    function drehZu(g) { var zy = g.heim.x > 0 ? -0.62 : 0.62, zx = g.heim.y > 0 ? 0.42 : -0.42, ay = dreh.y, ax = dreh.x; zy += Math.round((ay - zy) / 6.2832) * 6.2832; lauf(0.8, function (t) { if (dreh.zieht) return; dreh.y = ay + (zy - ay) * weich(t); dreh.x = ax + (zx - ax) * weich(t); }); }
    L.knoepfe([]); L.auftrag('Jetzt sind Lücken im Gitter. Immer mehr Wasser kommt an die Ionen heran …'); L.tipps([]); await L.weiter('Weiter lösen'); dreh.vy = 0.5;
    var restl = ionen.slice().sort(function (a, b) { return b.heim.length() - a.heim.length(); }), n = restl.length; for (i = 0; i < n; i++) (function (q, i) { lauf(0.2 + i * 0.085, function () {}, function () { var ri = q.heim.clone().add(new T.Vector3((Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 0.6)); andocken(q, q.typ === 'Na' ? 'O' : 'H', 6, ri).then(function () { if (i % 4 === 0) SR.klang('tropfen'); ionen.splice(ionen.indexOf(q), 1); wegschweben(q, ri, 4.5); }); }); })(restl[i], i);
    await new Promise(function (r) { var z0 = zeit, p = setInterval(function () { if (!L.lebt() || (zeit - z0 > 2 && !ionen.length && bew.length < 6) || zeit - z0 > 14) { clearInterval(p); if (L.lebt()) r(); } }, 150); }); dreh.vy = 0.12; (function () { var a0 = dreh.y, a1 = Math.round(a0 / 6.2832) * 6.2832 + 0.35, b0 = dreh.x; lauf(1.4, function (t) { stick.scale.setScalar(0.9 + 1.4 * weich(t)); if (!dreh.zieht) { dreh.y = a0 + (a1 - a0) * weich(t); dreh.x = b0 + (0.3 - b0) * weich(t); } }); })(); SR.klang('fund'); L.meldung('Der Kristall ist weg, der Stick ist frei. Und das Salz? Es schwimmt noch immer im Wasser, Ion für Ion.', 'ok'); await L.warte(1500); await warum();
    function warum() { return L.frage('git-benzin', 20, 'Warum löst **Benzin** kein Salz?', [['Benzinmoleküle haben keine Plus- und Minus-Seite.', 'Genau. So können sie die Ionen nicht herausziehen. Ähnliches löst sich in Ähnlichem.', 1], ['Benzin ist zu dünnflüssig und läuft nur vorbei.', 'Auch dünnflüssiges Wasser löst Salz. Denk an den geladenen Stab.'], ['Benzin ist kälter als Wasser und löst langsamer.', 'Die Temperatur ist gleich. Denk an den geladenen Stab.']]); }
  };
})();
