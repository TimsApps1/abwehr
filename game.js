// Abwehr · Mission 2: Die Soforthilfe (unspezifische Abwehr)
(function () {
'use strict';
const $ = id => document.getElementById(id);
const NET = window.AbwehrNet, PROG = window.AbwehrProgress, MID = 'm2';
const KEY = 'abwehr-m2';
function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {} }
const saved = load();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- Anmeldung ---------- */
const qs = new URLSearchParams(location.search);
if (PROG.name()) $('sysname').value = PROG.name();
if (NET.on) { $('code-row').hidden = false; $('code').value = (qs.get('code') || PROG.code() || '').replace(/\D/g, '').slice(0, 5); }
if (saved.best) $('best-line').textContent = 'Rekord auf diesem Gerät: ' + saved.best + ' Punkte';
const cover = new Image();
cover.onload = () => { $('start').style.backgroundImage = 'linear-gradient(180deg,rgba(12,1,4,.25),rgba(12,1,4,.82)),url(images/cover.jpg)'; };
cover.src = 'images/cover.jpg';
let room = null, pid = null, roomBest = 0, playerName = '';

function fail(msg) { $('best-line').textContent = msg; $('go').disabled = true; }
if (!window.THREE) { fail('Die 3D-Grafik konnte nicht geladen werden. Prüfe die Internetverbindung und lade die Seite neu.'); return; }
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas: $('gl'), antialias: false, powerPreference: 'high-performance' }); }
catch (e) { fail('Dieses Gerät kann die 3D-Grafik nicht anzeigen.'); return; }

/* ---------- Szene ---------- */
let quality = 2;                       // 2: Leuchten + Nachbearbeitung, 1: nur Nachbearbeitung, 0: direkt
let pr = Math.min(window.devicePixelRatio || 1, 1.5);
renderer.setPixelRatio(pr);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x12030a);
scene.fog = new THREE.Fog(0x1c040a, 18, 62);
const CAMZ = 16, camera = new THREE.PerspectiveCamera(50, 1, 0.1, 220);
camera.position.set(0, 0, CAMZ);
const HH = Math.tan(25 * Math.PI / 180) * CAMZ; let HW = HH, camK = 1;

scene.add(new THREE.HemisphereLight(0xffc8bc, 0x2a0308, 1.0));
const sun = new THREE.DirectionalLight(0xffd8c4, 1.1); sun.position.set(-4, 9, 8); scene.add(sun);
const rim = new THREE.DirectionalLight(0xff5a4a, 0.9); rim.position.set(6, -4, -8); scene.add(rim);

// Nachbearbeitung: Leuchten (Bloom) + Farbstimmung, Hitzeflimmern, Randabdunklung
const GradeShader = {
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uHeat: { value: 0 }, uInflame: { value: 0 }, uShock: { value: 0 }, uPulse: { value: 0 } },
  vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
  fragmentShader: [
    'uniform sampler2D tDiffuse;uniform float uTime,uHeat,uInflame,uShock,uPulse;varying vec2 vUv;',
    'void main(){',
    ' vec2 uv=vUv;',
    ' uv+=vec2(sin(uv.y*36.0+uTime*3.1)+0.5*sin(uv.y*91.0-uTime*4.7),cos(uv.x*29.0+uTime*2.6))*0.0034*uHeat;',
    ' vec2 c=uv-0.5;float r=length(c);',
    ' float ab=0.0012+0.007*uShock+0.002*uHeat;',
    ' vec3 col;col.r=texture2D(tDiffuse,uv+c*ab).r;col.g=texture2D(tDiffuse,uv).g;col.b=texture2D(tDiffuse,uv-c*ab).b;',
    ' col=mix(col,col*vec3(1.32,0.80,0.78)+vec3(0.035,0.0,0.0),uInflame*0.7);',
    ' col=mix(col,col*vec3(1.20,0.95,0.62)+vec3(0.05,0.015,0.0),uHeat*0.85);',
    ' float vig=smoothstep(0.86,0.22,r);col*=mix(0.30,1.0,vig);',
    ' col+=vec3(0.55,0.04,0.03)*(1.0-vig)*uPulse*(0.25+uInflame);',
    ' col+=vec3(0.60,0.20,0.02)*(1.0-vig)*uHeat*(0.30+0.12*sin(uTime*2.0));',
    ' gl_FragColor=vec4(col,1.0);',
    '}'].join('\n')
};
let composer = null, bloom = null, grade = null;
try {
  if (THREE.EffectComposer && THREE.UnrealBloomPass && THREE.ShaderPass) {
    composer = new THREE.EffectComposer(renderer);
    composer.addPass(new THREE.RenderPass(scene, camera));
    bloom = new THREE.UnrealBloomPass(new THREE.Vector2(512, 512), 0.85, 0.6, 0.5);
    composer.addPass(bloom);
    grade = new THREE.ShaderPass(GradeShader);
    composer.addPass(grade);
  }
} catch (e) { composer = null; }
if (!composer) { quality = 0; document.body.classList.add('lowfx'); }
const GU = grade ? grade.uniforms : GradeShader.uniforms;

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setPixelRatio(pr); renderer.setSize(w, h, false);
  if (composer) { composer.setPixelRatio(pr); composer.setSize(w, h); }
  camera.aspect = w / h; camera.updateProjectionMatrix();
  // Das Spielfeld ist immer gleich groß (Seitenverhältnis 4:3 bis 3:2). Ist der Bildschirm schmaler, rückt die Kamera zurück.
  const fa = Math.max(4 / 3, Math.min(1.5, camera.aspect)); HW = HH * fa; camK = camera.aspect < 4 / 3 ? (4 / 3) / camera.aspect : 1;
}
window.addEventListener('resize', resize); resize();
function lowerQuality() {
  if (quality === 2) { quality = 1; if (bloom) bloom.enabled = false; pr = Math.min(pr, 1.25); }
  else if (quality === 1) { quality = 0; pr = 1; document.body.classList.add('lowfx'); }
  resize();
}

// Hilfstexturen
function canvasTex(size, draw) { const c = document.createElement('canvas'); c.width = c.height = size; draw(c.getContext('2d'), size); return new THREE.CanvasTexture(c); }
const dotTex = canvasTex(64, (g, s) => { const gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.3, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, s, s); });
const ringTex = canvasTex(128, (g, s) => { const gr = g.createRadialGradient(s / 2, s / 2, s * 0.30, s / 2, s / 2, s / 2); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.72, 'rgba(255,255,255,.95)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, s, s); });

// Gewebe-Hintergrund (Bild), atmet leicht und schwillt bei der Entzündung an
const wallMat = new THREE.MeshBasicMaterial({ color: 0x8a6f6f, fog: false });
wallMat.map = canvasTex(64, (g, s) => { const gr = g.createRadialGradient(s / 2, s / 2, 2, s / 2, s / 2, s * 0.7); gr.addColorStop(0, '#2a0810'); gr.addColorStop(1, '#6a1420'); g.fillStyle = gr; g.fillRect(0, 0, s, s); });
const wall = new THREE.Mesh(new THREE.PlaneGeometry(116, 65), wallMat); wall.position.z = -36; scene.add(wall);
// zweite, aufhellende Schicht: das Bild ist sehr dunkel
const wallAdd = new THREE.MeshBasicMaterial({ color: 0x000000, fog: false, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false });
const wall2 = new THREE.Mesh(wall.geometry, wallAdd); wall2.position.z = 0.01; wall.add(wall2);
new THREE.TextureLoader().load('images/hintergrund.jpg', t => { wallMat.map = t; wallMat.color.setHex(0xffffff); wallMat.needsUpdate = true; wallAdd.map = t; wallAdd.needsUpdate = true; wallReady = true; });
let wallReady = false;
const wallCalm = new THREE.Color(0x5a2a2a), wallInfl = new THREE.Color(0x8a3030), wallHot = new THREE.Color(0x8a4616);

// Lichtschein an der Wunde (oben)
const shaft = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: 0xff7a66, opacity: 0.28, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
shaft.position.set(0, HH + 3, -3); shaft.scale.set(46, 14, 1); scene.add(shaft);

// Rote Blutkörperchen
const RBC_N = 130, rbcGeo = new THREE.SphereGeometry(1, 22, 14);
(function () { const p = rbcGeo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), r2 = x * x + z * z; p.setY(i, p.getY(i) * 0.3 * (0.35 + 1.3 * r2)); } rbcGeo.computeVertexNormals(); })();
const rbc = new THREE.InstancedMesh(rbcGeo, new THREE.MeshStandardMaterial({ color: 0x7c1420, emissive: 0x1c0204, roughness: 0.5, metalness: 0.05 }), RBC_N);
scene.add(rbc);
const rbcD = [], dummy = new THREE.Object3D();
for (let i = 0; i < RBC_N; i++) rbcD.push({ x: (Math.random() * 2 - 1) * 46, y: (Math.random() * 2 - 1) * 24, z: -3.5 - Math.random() * 26, rx: Math.random() * 6, ry: Math.random() * 6, rz: Math.random() * 6, sx: (Math.random() - .5) * .6, sy: (Math.random() - .5) * .6, v: 1.0 + Math.random() * 1.6, s: .8 + Math.random() * .5 });

// Schwebeteilchen im Plasma; bei Fieber werden daraus aufsteigende Funken
const MOTES = 240, moteGeo = new THREE.BufferGeometry(), motePos = new Float32Array(MOTES * 3), moteV = new Float32Array(MOTES);
for (let i = 0; i < MOTES; i++) { motePos[i * 3] = (Math.random() * 2 - 1) * 30; motePos[i * 3 + 1] = (Math.random() * 2 - 1) * 16; motePos[i * 3 + 2] = -18 + Math.random() * 22; moteV[i] = 0.3 + Math.random(); }
moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
const moteMat = new THREE.PointsMaterial({ map: dotTex, color: 0xffb8a8, size: 0.22, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false });
const motes = new THREE.Points(moteGeo, moteMat); motes.frustumCulled = false; scene.add(motes);
const moteCalm = new THREE.Color(0xffb8a8), moteHot = new THREE.Color(0xff8a1e);

// Zell-Material: durchscheinende Membran mit leuchtendem Rand, verformt sich im Shader
const CELL_VS = [
  'uniform float uTime,uReach,uSeed,uPulse,uWobble;uniform vec3 uDir;varying vec3 vN;varying vec3 vV;varying vec3 vP;',
  'void main(){',
  ' vec3 n=normalize(position);',
  ' float d=0.10*sin(3.0*n.x+uTime*2.1+uSeed)+0.08*sin(4.0*n.y+uTime*1.7+1.0+uSeed)+0.07*sin(5.0*n.z+uTime*2.6+2.0);',
  ' d+=0.035*sin(9.0*n.x+7.0*n.y+uTime*3.3+uSeed);d*=uWobble;',
  ' float k=max(dot(n,uDir),0.0);float k2=k*k;k2*=k2;d+=uReach*0.8*k2*k2;',
  ' d+=uPulse*0.16;',
  ' vec3 p=n*(1.0+d);p.z*=0.85;',
  ' vN=normalize(normalMatrix*n);vec4 mv=modelViewMatrix*vec4(p,1.0);vV=normalize(-mv.xyz);vP=n;',
  ' gl_Position=projectionMatrix*mv;',
  '}'].join('\n');
const CELL_FS = [
  'uniform float uTime,uFade,uPulse,uAlpha;uniform vec3 uInner,uRim;varying vec3 vN;varying vec3 vV;varying vec3 vP;',
  'void main(){',
  ' float f=pow(1.0-max(dot(normalize(vN),normalize(vV)),0.0),2.0);',
  ' float g=sin(vP.x*19.0+uTime*0.9)*sin(vP.y*23.0-uTime*0.7)*sin(vP.z*17.0+uTime*0.5);',
  ' vec3 col=mix(uInner,uRim,f)+uRim*f*f*0.9+uRim*max(g,0.0)*0.22+uRim*uPulse*0.5;',
  ' float a=mix(uAlpha,1.0,f)*uFade;',
  ' gl_FragColor=vec4(col,a);',
  '}'].join('\n');
function cellMaterial(inner, rimCol, alpha) {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uReach: { value: 0 }, uSeed: { value: Math.random() * 10 }, uPulse: { value: 0 }, uWobble: { value: 1 }, uFade: { value: 1 }, uAlpha: { value: alpha },
      uDir: { value: new THREE.Vector3(0, 1, 0) }, uInner: { value: new THREE.Color(inner) }, uRim: { value: new THREE.Color(rimCol) } },
    vertexShader: CELL_VS, fragmentShader: CELL_FS, transparent: true, depthWrite: false
  });
}
const cellGeo = new THREE.SphereGeometry(1, 48, 32), cellGeoLow = new THREE.SphereGeometry(1, 28, 18);
const nucMat = new THREE.MeshStandardMaterial({ color: 0x5a2a9a, emissive: 0x30106a, emissiveIntensity: 0.9, roughness: 0.6 });
const granMat = new THREE.MeshBasicMaterial({ color: 0xbff2ff, transparent: true, opacity: 0.55 });
const nucGeo = new THREE.SphereGeometry(0.4, 18, 12), granGeo = new THREE.SphereGeometry(0.07, 8, 6);
function makeCell(radius, geo, inner, rimCol) {
  const g = new THREE.Group(), mat = cellMaterial(inner, rimCol, 0.34);
  const nuc = new THREE.Mesh(nucGeo, nucMat); nuc.scale.set(1.25, 0.85, 0.8); nuc.position.set(-0.18, 0.12, 0);
  g.add(nuc);
  for (let i = 0; i < 7; i++) { const s = new THREE.Mesh(granGeo, granMat), a = Math.random() * 6.283, r = 0.3 + Math.random() * 0.4; s.position.set(Math.cos(a) * r, Math.sin(a) * r, (Math.random() - .5) * 0.5); g.add(s); }
  const mem = new THREE.Mesh(geo, mat); mem.renderOrder = 2; g.add(mem);
  g.scale.setScalar(radius);
  return { g: g, mat: mat, nuc: nuc, r: radius };
}
const P = makeCell(1.3, cellGeo, 0x1f6fb0, 0x9fe8ff);
const player = P.g; scene.add(player);
const glow = new THREE.PointLight(0x7fe3ff, 1.6, 15); glow.position.set(0, 0, 3); player.add(glow);

// Bakterien: Stäbchen mit Leuchtrand und schlagenden Geißeln
const bactGeo = (function () { const pts = [], r = 0.24, h = 0.36; let i, a;
  for (i = 0; i <= 8; i++) { a = -Math.PI / 2 + i / 8 * Math.PI / 2; pts.push(new THREE.Vector2(Math.cos(a) * r, -h + Math.sin(a) * r)); }
  for (i = 0; i <= 8; i++) { a = i / 8 * Math.PI / 2; pts.push(new THREE.Vector2(Math.cos(a) * r, h + Math.sin(a) * r)); }
  return new THREE.LatheGeometry(pts, 16); })();
const bactMat = new THREE.ShaderMaterial({
  uniforms: { uTime: { value: 0 }, uDull: { value: 0 } },
  vertexShader: 'varying vec3 vN;varying vec3 vV;varying vec3 vP;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.0);vV=normalize(-mv.xyz);vP=position;gl_Position=projectionMatrix*mv;}',
  fragmentShader: [
    'uniform float uTime,uDull;varying vec3 vN;varying vec3 vV;varying vec3 vP;',
    'void main(){',
    ' float f=pow(1.0-max(dot(normalize(vN),normalize(vV)),0.0),1.6);',
    ' float t=0.5+0.5*sin(vP.y*26.0)*sin(vP.x*31.0+vP.z*29.0);',
    ' vec3 base=mix(vec3(0.28,0.62,0.04),vec3(0.50,0.86,0.10),t*0.5);',
    ' vec3 col=base+vec3(0.72,1.0,0.25)*f*1.15;',
    ' vec3 sick=vec3(0.36,0.34,0.14)+vec3(0.30,0.28,0.10)*f;',
    ' gl_FragColor=vec4(mix(col,sick,uDull),1.0);',
    '}'].join('\n')
});
const flagGeo = new THREE.PlaneGeometry(0.05, 1.1, 1, 14); flagGeo.translate(0, -0.55, 0);
const flagMat = new THREE.ShaderMaterial({
  uniforms: { uTime: { value: 0 }, uSpeed: { value: 1 }, uDull: { value: 0 } },
  vertexShader: 'uniform float uTime,uSpeed;varying float vT;void main(){vec3 p=position;float t=-p.y;vT=t;p.x+=sin(t*9.0-uTime*16.0*uSpeed)*0.10*t;p.z+=cos(t*7.0-uTime*13.0*uSpeed)*0.06*t;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}',
  fragmentShader: 'uniform float uDull;varying float vT;void main(){vec3 c=mix(vec3(0.75,1.0,0.3),vec3(0.4,0.38,0.16),uDull);gl_FragColor=vec4(c,(1.0-vT*0.85)*0.9);}',
  transparent: true, depthWrite: false, side: THREE.DoubleSide
});

// Treffer-Effekte
const PN = 220, pGeo = new THREE.BufferGeometry(), pPos = new Float32Array(PN * 3), pVel = new Float32Array(PN * 3), pLife = new Float32Array(PN); let pIdx = 0;
for (let i = 0; i < PN; i++) pPos[i * 3 + 2] = 999;
pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
const points = new THREE.Points(pGeo, new THREE.PointsMaterial({ map: dotTex, color: 0xd8ff7a, size: 0.34, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false }));
points.frustumCulled = false; scene.add(points);
function burst(x, y, n, speed) { for (let k = 0; k < n; k++) { const j = pIdx; pIdx = (pIdx + 1) % PN; const a = Math.random() * 6.283, s = (1.5 + Math.random() * 4) * (speed || 1);
  pPos[j * 3] = x; pPos[j * 3 + 1] = y; pPos[j * 3 + 2] = 0.4; pVel[j * 3] = Math.cos(a) * s; pVel[j * 3 + 1] = Math.sin(a) * s; pVel[j * 3 + 2] = (Math.random() - .5) * 3; pLife[j] = 0.5 + Math.random() * 0.5; } }
const rings = [];
for (let i = 0; i < 8; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: ringTex, color: 0xc8ff6a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); s.visible = false; scene.add(s); rings.push({ s: s, t: 1, max: 4 }); }
let ringI = 0;
function ring(x, y, col, max) { const r = rings[ringI]; ringI = (ringI + 1) % rings.length; r.t = 0; r.max = max || 4; r.s.material.color.setHex(col); r.s.position.set(x, y, 0.6); r.s.visible = true; }

/* ---------- Ton ---------- */
let AC = null, soundOn = true, master = null;
function initAudio() { try { if (!AC) { AC = new (window.AudioContext || window.webkitAudioContext)(); master = AC.createGain(); master.gain.value = 0.9; master.connect(AC.destination); } AC.resume(); } catch (e) {} }
function tone(f1, f2, dur, type, vol) { if (!AC || !soundOn) return; try { const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime;
  o.type = type || 'sine'; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
  g.gain.setValueAtTime(vol || 0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.02); } catch (e) {} }
function gulp(combo) { tone(300 + combo * 70, 90, 0.16, 'sine', 0.2); tone(700 + combo * 140, 1300 + combo * 160, 0.09, 'triangle', 0.08); }
$('sound').addEventListener('click', function () { soundOn = !soundOn; this.textContent = soundOn ? 'Ton: an' : 'Ton: aus'; this.setAttribute('aria-pressed', soundOn); if (!soundOn) stopClip(); });

// Eingesprochene Texte (audio/*.mp3); ohne Datei liest die Sprachausgabe des Geräts vor
let clip = null, clipBtn = null;
function stopClip() { if (clip) { clip.pause(); clip = null; } try { speechSynthesis.cancel(); } catch (e) {} if (clipBtn) { clipBtn.classList.remove('playing'); clipBtn.textContent = clipBtn.dataset.label; clipBtn = null; } }
function playClip(key, btn, fallbackText) {
  const wasMine = clipBtn === btn; stopClip(); if (wasMine) return;
  clipBtn = btn; btn.dataset.label = btn.dataset.label || btn.textContent; btn.classList.add('playing'); btn.textContent = 'Stopp';
  const a = new Audio('audio/' + key + '.mp3'); clip = a;
  a.onended = () => { if (clip === a) stopClip(); };
  a.onerror = () => { if (clip !== a) return; clip = null;
    try { const u = new SpeechSynthesisUtterance(fallbackText); u.lang = 'de-DE'; u.rate = 0.92; u.onend = () => stopClip(); speechSynthesis.speak(u); } catch (e) { stopClip(); } };
  const p = a.play(); if (p && p.catch) p.catch(() => { if (clip === a) a.onerror(); });
}

/* ---------- Spielzustand ---------- */
let S, bacteria = [], helpers = [], pus = [], spawnQ = 0, spawnT = 0, shake = 0, shock = 0, beatT = 0, pushT = 0;
const target = new THREE.Vector2(0, -2);
const SAT_MAX = 20;
const PHASES = {
  p1: { label: 'Teil 1 von 4', obj: 'Fang die Bakterien!', title: 'Eindringlinge!', div: 9, cap: 9, min: 3 },
  p2: { label: 'Teil 2 von 4', obj: 'Sie vermehren sich! Friss, so schnell du kannst.', title: 'Sie vermehren sich!', div: 3, cap: 32, min: 9 },
  p3: { label: 'Teil 3 von 4', obj: 'Verstärkung ist da. Kämpft zusammen!', title: 'Entzündung', div: 3, cap: 36, min: 16 },
  p4: { label: 'Teil 4 von 4', obj: 'Bei Fieber arbeitet deine Abwehr schneller. Räumt die Wunde leer!', title: 'Fieber!', div: 18, cap: 40, min: 0 }
};
function blank() { return { phase: 'p1', pt: 0, score: 0, eaten: 0, sat: 0, combo: 0, lastEat: -9, lost: 0, temp: 37, hot: 0, fever: false, paused: true, dead: 0, sawPus: false, quizErr: 0, t: 0, actionKind: null, actT: 0 }; }
function clearScene() {
  bacteria.forEach(b => scene.remove(b.g)); helpers.forEach(h => scene.remove(h.c.g)); pus.forEach(p => scene.remove(p.c.g));
  bacteria = []; helpers = []; pus = [];
}
function reset() {
  clearScene(); S = blank();
  player.position.set(0, -2, 0); player.visible = true; target.set(0, -2);
  $('heat').style.opacity = 0; setPhase('p1'); spawnQ = 5; spawnT = 0.6; hud();
}
function setPhase(p) {
  S.phase = p; S.pt = 0; $('phase-label').textContent = PHASES[p].label; $('objective').textContent = PHASES[p].obj; hideAction();
  const b = $('banner'); b.firstElementChild.textContent = PHASES[p].label; b.lastElementChild.textContent = PHASES[p].title;
  b.classList.remove('on'); void b.offsetWidth; b.classList.add('on');
}
function freeCount() { let n = 0; for (let i = 0; i < bacteria.length; i++) if (!bacteria[i].eater) n++; return n; }
function spawnBact(x, y, pop) {
  const g = new THREE.Group(), body = new THREE.Mesh(bactGeo, bactMat);
  const f1 = new THREE.Mesh(flagGeo, flagMat), f2 = new THREE.Mesh(flagGeo, flagMat);
  f1.position.y = f2.position.y = -0.55; f2.rotation.y = Math.PI / 2; f2.scale.y = 0.8;
  g.add(body, f1, f2); g.position.set(x, y, (Math.random() - .5) * 0.8); scene.add(g);
  const b = { g: g, body: body, a: Math.random() * 6.283, div: PHASES[S.phase].div * (0.6 + Math.random() * 0.8), eater: null, et: 0, grow: pop ? 0.5 : 1, split: 0, seed: Math.random() * 10, off: null };
  bacteria.push(b); return b;
}
function spawnFromWound() { const e = Math.random(); let b;
  if (e < 0.6) { b = spawnBact((Math.random() * 2 - 1) * (HW - 2), HH + 0.8, false); b.a = -Math.PI / 2 + (Math.random() - .5); }
  else if (e < 0.8) { b = spawnBact(-HW - 0.8, (Math.random() * 2 - 1) * (HH - 2), false); b.a = (Math.random() - .5); }
  else { b = spawnBact(HW + 0.8, (Math.random() * 2 - 1) * (HH - 2), false); b.a = Math.PI + (Math.random() - .5); } }
function eat(b, cell, isPlayer) {
  b.eater = cell; b.et = 0; b.off = new THREE.Vector2((Math.random() - .5) * 0.9, (Math.random() - .5) * 0.9);
  const x = b.g.position.x, y = b.g.position.y;
  cell.mat.uniforms.uPulse.value = 1;
  if (isPlayer) {
    const combo = (S.t - S.lastEat < 1.4) ? Math.min(S.combo + 1, 5) : 1; S.combo = combo; S.lastEat = S.t;
    const pts = S.actionKind ? 0 : 5 * combo; S.score += pts; S.eaten++; S.sat++;      // solange der Knopf wartet, gibt es keine Punkte: Warten darf sich nicht lohnen
    if (pts) floater(b.g.position, '+' + pts, combo >= 3); gulp(combo);
    shake = Math.min(0.35, shake + 0.08 + combo * 0.03); shock = Math.min(1, shock + 0.25 + combo * 0.08);
    ring(x, y, 0xc8ff6a, 3 + combo * 0.6); burst(x, y, 12 + combo * 3, 1 + combo * 0.15);
    const c = $('combo'); if (combo >= 2) { c.textContent = 'Serie ×' + combo; c.classList.add('on'); }
    const sc = $('score'); sc.classList.remove('bump'); void sc.offsetWidth; sc.classList.add('bump');
  } else { ring(x, y, 0x9fe8ff, 2.4); burst(x, y, 7, 0.8); }
}
function floater(pos, text, big) {
  const v = new THREE.Vector3(pos.x, pos.y, pos.z || 0).project(camera);
  const el = document.createElement('div'); el.className = 'float' + (big ? ' big' : ''); el.textContent = text;
  el.style.left = ((v.x + 1) / 2 * window.innerWidth) + 'px'; el.style.top = ((1 - v.y) / 2 * window.innerHeight) + 'px';
  $('fx').appendChild(el); setTimeout(() => el.remove(), 950);
}
function makePus(x, y, radius) {
  const c = makeCell(radius, cellGeoLow, 0x8a6a10, 0xffe27a); c.mat.uniforms.uAlpha.value = 0.75; c.mat.uniforms.uWobble.value = 1.6; c.nuc.visible = false;
  c.g.position.set(x, y, -0.3); scene.add(c.g); pus.push({ c: c, life: 9 });
}
function killPlayer() {
  S.lost++; S.sat = 0; S.dead = 1.8; player.visible = false; makePus(player.position.x, player.position.y, 1.3);
  burst(player.position.x, player.position.y, 40, 1.4); ring(player.position.x, player.position.y, 0xffe27a, 7); shake = 0.5; shock = 1;
  tone(300, 60, 0.6, 'sawtooth', 0.1);
  if (!S.sawPus) { S.sawPus = true; showInfo('eiter'); } else toast('Fresszelle voll. Eine neue übernimmt.');
}
function addHelper() {
  const c = makeCell(0.95, cellGeoLow, 0x2a7ab8, 0xb8f0ff), side = Math.random() < .5 ? -1 : 1;
  c.g.position.set(side * (HW + 2.5), (Math.random() * 2 - 1) * (HH - 2), 0); scene.add(c.g);
  helpers.push({ c: c, sat: 0, tgt: null, dx: -side, dy: 0 });
}

/* ---------- HUD ---------- */
let toastT = null;
function toast(msg) { const t = $('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), Math.max(4200, 1800 + msg.length * 115)); }
function hud() {
  const n = freeCount();
  $('score').textContent = S.score; $('keim-n').textContent = n;
  $('m-keim').firstElementChild.style.width = Math.min(100, n / 32 * 100) + '%';
  const sp = Math.round(S.sat / SAT_MAX * 100); $('satt-n').textContent = sp + ' %'; $('m-satt').firstElementChild.style.width = sp + '%';
  $('temp-n').textContent = S.temp.toFixed(1).replace('.', ',') + ' °C';
  $('m-temp').firstElementChild.style.width = Math.max(8, Math.min(100, (S.temp - 36) / 3.5 * 100)) + '%';
  $('temp').classList.toggle('hot', S.temp > 37.6);
  if (S.t - S.lastEat > 1.4) $('combo').classList.remove('on');
}
function showAction(kind, text) { if (S.actionKind === kind) return; S.actionKind = kind; S.actT = S.t; const a = $('action'); a.textContent = text; a.classList.add('on'); tone(660, 880, 0.18, 'square', 0.06); }
function hideAction() { S.actionKind = null; $('action').classList.remove('on'); }
$('action').addEventListener('click', () => {
  const k = S.actionKind, quick = S.t - S.actT < 4; if (!k) return; hideAction();
  if (quick) { S.score += 100; floater(player.position, 'Schnell reagiert +100', true); }
  if (k === 'alarm') {
    tone(520, 1040, 0.35, 'square', 0.08); setTimeout(() => tone(520, 1040, 0.35, 'square', 0.08), 380);
    showInfo('entz', () => { setPhase('p3'); spawnQ = Q(10); S.hot = 1; shock = 1; for (let i = 0; i < 4; i++) addHelper(); });
  } else if (k === 'fieber') {
    tone(120, 520, 1.0, 'sawtooth', 0.09);
    showInfo('fieber', () => { setPhase('p4'); spawnQ = Q(12); S.fever = true; shock = 1; $('heat').style.opacity = 1;
      bacteria.forEach(b => { b.div = PHASES.p4.div * (0.6 + Math.random() * 0.8); }); });
  }
});

/* ---------- Wissenstafeln ---------- */
const INFO = {
  eat: { img: 'fresszelle.jpg', eyebrow: 'Das hast du gerade gemacht', title: 'So frisst eine Fresszelle',
    body: '<ol><li>Sie erkennt: Das gehört nicht zum Körper.</li><li>Sie umfließt das Bakterium.</li><li>Sie verdaut es in ihrem Inneren.</li></ol><p style="margin-top:14px"><b>Achtung:</b> Bakterien teilen sich. Aus einem werden zwei, aus zwei werden vier. Gleich wird es eng!</p><p class="dim"><b>Achtung, Maßstab:</b> Im Spiel sind Bakterien vergrößert. In echt sind sie viel kleiner als eine Fresszelle.</p>',
    merk: 'Fresszellen fressen alles Fremde. Sie sind immer als Erste da.' },
  eiter: { img: 'eiter.jpg', eyebrow: 'Das ist gerade passiert', title: 'Deine Fresszelle ist gestorben',
    body: '<p class="lead">Sie hat so viele Bakterien gefressen, wie sie konnte. Dann stirbt sie.</p><p class="lead" style="margin-top:10px">Der gelbe Klumpen ist <b>Eiter</b>. Du kennst ihn von entzündeten Wunden und Pickeln. Eine neue Fresszelle übernimmt jetzt.</p>',
    merk: 'Eiter besteht aus toten Fresszellen und Resten von Bakterien.' },
  entz: { img: 'entzuendung.jpg', eyebrow: 'Du hast Alarm ausgelöst', title: 'Die Entzündung beginnt',
    body: '<ul><li>Die Fresszellen senden Botenstoffe. Das ist ihr Hilferuf.</li><li>Die Adern an der Wunde werden weiter. Mehr Blut fließt hin.</li><li>Mit dem Blut kommen viele neue Fresszellen.</li><li>Flüssigkeit tritt aus den Adern ins Gewebe. Deshalb schwillt die Stelle an.</li></ul><p>Außen merkst du das so: Dein Knie wird <b>rot, warm und dick</b>.</p>',
    merk: 'Eine Entzündung ist eine Abwehrreaktion: Dein Körper wehrt sich.' },
  fieber: { img: 'fieber.jpg', eyebrow: 'Das Signal ist angekommen', title: 'Fieber: 39 °C',
    body: '<ul><li>Die Bakterien haben sich weiter ausgebreitet. Die Botenstoffe der Fresszellen erreichen das Gehirn.</li><li>Das Gehirn stellt die Körpertemperatur höher.</li><li>Bei Fieber arbeitet deine Abwehr schneller. Viele Bakterien vermehren sich langsamer.</li></ul><p class="dim">Sehr hohes Fieber ist trotzdem gefährlich. Dann hilft ein Arzt.</p>',
    merk: 'Fieber ist keine Krankheit. Fieber ist eine Abwehrreaktion deines Körpers.' },
  win: { img: null, eyebrow: 'Wunde gesichert', title: 'Das war die unspezifische Abwehr',
    body: '<p class="lead">Fresszellen, Entzündung und Fieber gehören zusammen. Sie starten schnell und wirken gegen <b>jeden</b> Erreger gleich.</p><p class="lead" style="margin-top:10px">Deshalb heißt diese Abwehr <b>unspezifisch</b>. Das bedeutet: nicht auf einen bestimmten Erreger eingestellt.</p>',
    merk: 'Unspezifische Abwehr: schnell, immer gleich, gegen alles Fremde.' }
};
const infoQ = []; let infoOpen = null, HARD = false;
function Q(n) { return HARD ? Math.round(n * 1.5) : n; }      // Profi-Runde: mehr Erreger
function showInfo(key, after) {
  if (HARD && key !== 'win') { if (after) after(); return; }      // Profi-Runde: ohne Wissenstafeln
  infoQ.push({ key: key, after: after }); if (!infoOpen) nextInfo(); }
function nextInfo() {
  const it = infoQ.shift(); if (!it) { infoOpen = null; $('info').classList.remove('on'); S.paused = S.phase === 'done'; return; }
  infoOpen = it; S.paused = true; const d = INFO[it.key], im = $('info-img');
  if (d.img) { im.hidden = false; im.onerror = () => { im.hidden = true; }; im.src = 'images/' + d.img; } else im.hidden = true;
  $('info-eyebrow').textContent = d.eyebrow; $('info-title').textContent = d.title; $('info-body').innerHTML = d.body;
  $('info-merk').innerHTML = '<small>Merke</small>' + d.merk;
  const s = $('info'); s.classList.remove('on'); void s.offsetWidth; s.classList.add('on'); s.scrollTop = 0;
}
$('info-ok').addEventListener('click', () => { stopClip(); const it = infoOpen; infoOpen = null; if (it && it.after) it.after(); if (!infoOpen) nextInfo(); });
$('info-read').addEventListener('click', function () { if (!infoOpen) return; playClip(infoOpen.key, this, $('info-title').textContent + '. ' + $('info-body').textContent + ' Merke: ' + INFO[infoOpen.key].merk); });
$('intro-read').addEventListener('click', function () { playClip('intro', this, 'Du bist mit dem Skateboard gestürzt. Dein Knie ist aufgeschürft. Durch die Wunde kommen Bakterien in deinen Körper. Du bist die Fresszelle. Halte sie auf!'); });

/* ---------- Quiz ---------- */
const QUIZ = [
  { q: 'Was macht eine Fresszelle mit einem Bakterium?', a: ['Sie umfließt es und verdaut es.', 'Sie schubst es aus der Wunde hinaus.', 'Sie sticht ein Loch in das Bakterium.'],
    hint: 'Denk an den Namen: Fress-Zelle.', ok: 'Genau. Umfließen, einschließen, verdauen.' },
  { q: 'Woraus besteht Eiter?', a: ['Aus toten Fresszellen und Bakterienresten.', 'Aus Schmutz, der in die Wunde gefallen ist.', 'Aus getrocknetem Blut.'],
    hint: 'Was ist aus deiner Fresszelle geworden, als sie voll war?', ok: 'Richtig. Eiter zeigt: Hier haben Fresszellen gekämpft.' },
  { q: 'Dein Knie wird rot, warm und dick. Warum?', a: ['Mehr Blut fließt zur Wunde. Flüssigkeit tritt ins Gewebe.', 'Die Bakterien färben die Haut rot und blähen sie auf.', 'Unter der Haut sammelt sich Blut, das nicht abfließt.'],
    hint: 'Was ist passiert, nachdem du Alarm ausgelöst hast?', ok: 'Stimmt. Das ist eine Entzündung.' },
  { q: 'Wie hilft Fieber deinem Körper?', a: ['Die Abwehr arbeitet schneller, viele Bakterien vermehren sich langsamer.', 'Die Hitze tötet alle Bakterien im Körper sofort ab.', 'Fieber hilft gar nicht. Es ist die eigentliche Krankheit.'],
    hint: 'Wie schnell waren deine Fresszellen nach dem Signal ans Gehirn?', ok: 'Genau. Fieber ist eine Abwehrreaktion.' },
  { q: 'Fresszellen greifen jeden Erreger gleich an. Wie heißt diese Abwehr?', a: ['Unspezifische Abwehr', 'Spezifische Abwehr', 'Impfung'],
    hint: 'Spezifisch bedeutet: genau auf einen Erreger eingestellt. Hier ist es das Gegenteil.', ok: 'Richtig. Schnell und gegen alles Fremde.' }
];
const QUIZ2 = [
  { q: 'Ein Pickel ist gelb und voller Eiter. Was zeigt das?', a: ['Dort haben Fresszellen Bakterien bekämpft.', 'Dort ist Schmutz unter die Haut gewandert.', 'Dort wachsen gerade neue Hautzellen.'],
    hint: 'Woraus besteht Eiter?', ok: 'Genau. Eiter besteht aus toten Fresszellen und Bakterienresten.' },
  { q: 'Warum kommen bei einer Entzündung mehr Fresszellen zur Wunde?', a: ['Weil die Adern weiter werden und mehr Blut hinfließt.', 'Weil die Haut an der Wunde neue Fresszellen bildet.', 'Weil sich die Fresszellen in der Wunde teilen.'],
    hint: 'Was machen die Botenstoffe mit den Adern?', ok: 'Richtig. Das Blut bringt die Verstärkung.' },
  { q: 'Wer stellt bei Fieber die Körpertemperatur höher?', a: ['Das Gehirn', 'Die Bakterien', 'Die Wunde am Knie'],
    hint: 'Wohin gehen die Botenstoffe der Fresszellen?', ok: 'Stimmt. Das Gehirn regelt die Körpertemperatur.' },
  { q: 'Du hast 38,5 °C Fieber. Was stimmt?', a: ['Dein Körper wehrt sich gerade gegen Erreger.', 'Fieber ist die eigentliche Krankheit.', 'Die Erreger heizen deinen Körper auf.'],
    hint: 'Wer hat die Temperatur höher gestellt, und wozu?', ok: 'Genau. Fieber ist eine Abwehrreaktion deines Körpers.' },
  { q: 'Ein völlig neuer Erreger dringt ein. Welche Abwehr reagiert zuerst?', a: ['Die unspezifische Abwehr mit den Fresszellen', 'Die spezifische Abwehr', 'Keine. Der Körper muss den Erreger erst kennenlernen.'],
    hint: 'Welche Abwehr wirkt gegen jeden Erreger gleich?', ok: 'Richtig. Fresszellen sind immer als Erste da.' }
];
function QZ() { return HARD ? QUIZ2 : QUIZ; }
let qi = 0, qTries = 0, qLock = 0;
function startQuiz() { qi = 0; $('quiz').classList.add('on'); renderQ(); }
function renderQ() {
  const Q = QZ()[qi]; qTries = 0; $('quiz').scrollTop = 0; stopClip();
  $('q-dots').innerHTML = QZ().map((_, i) => '<i class="' + (i < qi ? 'done' : i === qi ? 'now' : '') + '"></i>').join('');
  $('q-text').textContent = Q.q; $('q-feedback').textContent = ''; $('q-feedback').className = ''; $('q-next').style.display = 'none';
  const order = [0, 1, 2].sort(() => Math.random() - .5), box = $('q-answers'); box.innerHTML = '';
  order.forEach(k => { const b = document.createElement('button'); b.type = 'button'; b.className = 'ans'; b.textContent = Q.a[k];
    b.addEventListener('click', () => {
      if ($('q-next').style.display !== 'none' || b.disabled || Date.now() < qLock) return;
      if (k === 0) { b.classList.add('right'); const pts = qTries === 0 ? 250 : 80; S.score += pts; $('q-feedback').className = 'ok'; $('q-feedback').textContent = Q.ok + ' +' + pts + ' Punkte';
        tone(520, 1040, 0.2, 'triangle', 0.12); $('q-next').style.display = ''; $('q-next').textContent = qi === QZ().length - 1 ? 'Zum Ergebnis' : 'Weiter'; pushScore(false); }
      else { b.classList.add('wrong'); b.disabled = true; qTries++; S.quizErr++; qLock = Date.now() + 1500; box.classList.add('wait'); setTimeout(() => box.classList.remove('wait'), 1500); $('q-feedback').className = 'no'; $('q-feedback').textContent = 'Noch nicht. Lies erst den Tipp: ' + Q.hint; tone(220, 160, 0.2, 'sine', 0.1); }
    }); box.appendChild(b); });
}
$('q-next').addEventListener('click', () => { qi++; if (qi < QZ().length) renderQ(); else { stopClip(); $('quiz').classList.remove('on'); showResult(); } });
$('q-read').addEventListener('click', function () { playClip((HARD ? 'pro-' : '') + 'q' + (qi + 1), this, QZ()[qi].q); });

/* ---------- Rangliste ---------- */
// Schickt den eigenen Stand an die Rangliste der Klasse. Lesen kann sie nur die Lehrkraft.
function pushScore(done, strict) {
  if (!room) return Promise.resolve();
  const sc = Math.max(roomBest, S ? S.score : 0), mine = PROG.mine(MID), oth = PROG.others(MID);
  if (done) { roomBest = sc; PROG.record(MID, sc, starCount(), true); }
  sentTotal = sc + oth.b;
  const p = NET.putPlayer(room, { name: playerName, score: sentTotal, stars: Math.max(mine.s, done ? starCount() : 0) + oth.s, done: !!done || mine.d, t: Date.now() });
  return strict ? p : p.catch(() => {});
}
function starCount() { return S.quizErr === 0 ? 3 : S.quizErr <= 2 ? 2 : 1; }
function drawBoard(rows, meId) {
  const top = rows.slice(0, 8), meIdx = rows.findIndex(r => r.id === meId); let html = '';
  top.forEach((r, i) => { html += '<li class="' + (r.id === meId ? 'me' : '') + '"><span class="pos">' + (i + 1) + '.</span><span class="nm">' + esc(r.name) + (r.done === false ? '<small>spielt gerade</small>' : '') + '</span><span class="pt">' + r.score + '</span></li>'; });
  if (meIdx >= 8) { const r = rows[meIdx]; html += '<li class="gap">…</li><li class="me"><span class="pos">' + (meIdx + 1) + '.</span><span class="nm">' + esc(r.name) + '</span><span class="pt">' + r.score + '</span></li>'; }
  $('board').innerHTML = html;
}
let sendT = null, sentTotal = 0;
function refreshBoard() {
  const ol = $('board'), note = $('board-note');
  if (room) {
    $('board-title').textContent = 'Deine Punkte für die Klasse'; $('board-sub').textContent = 'Spielcode ' + room; ol.hidden = true; note.hidden = false;
  } else {
    $('board-title').textContent = 'Rangliste auf diesem Gerät'; $('board-sub').textContent = NET.on ? 'ohne Spielcode gespielt' : ''; ol.hidden = false; note.hidden = true;
    drawBoard((saved.local || []).map(r => ({ id: r.id, name: r.n, score: r.s })), saved.lastId);
  }
}
function sendFinal() {
  clearTimeout(sendT); const note = $('board-note'); note.className = 'small dim'; note.textContent = 'Deine Punkte werden gesendet …';
  pushScore(true, true).then(() => { note.className = 'small ok'; note.textContent = (S.score < roomBest ? 'Dein bestes Ergebnis zählt. ' : '') + 'Deine ' + sentTotal + ' Punkte sind angekommen' + (sentTotal > roomBest ? ' (alle Missionen zusammen)' : '') + '. Die Rangliste zeigt deine Lehrkraft vorne.'; })
    .catch(e => { note.className = 'small no';
      note.textContent = e && e.code === 'DENIED' ? 'Der Spielraum ist geschlossen. Deine Punkte wurden nicht gesendet.' : 'Deine Punkte konnten noch nicht gesendet werden. Neuer Versuch in 5 Sekunden.';
      if (!(e && e.code === 'DENIED')) sendT = setTimeout(sendFinal, 5000); });
}

/* ---------- Ergebnis ---------- */
function showResult() {
  const stars = starCount();
  $('r-stars').innerHTML = '<b>' + '★'.repeat(stars) + '</b>' + '★'.repeat(3 - stars);
  const rank = S.score >= 2900 ? 'Abwehr-Profi' : S.score >= 2000 ? 'Wächter' : 'Rekrut';
  $('r-title').textContent = playerName + ': Dein Rang ist ' + rank;
  $('r-score').textContent = S.score; $('r-eaten').textContent = S.eaten; $('r-lost').textContent = S.lost;
  const glanz = stars === 3; document.querySelectorAll('.card').forEach(c => c.classList.toggle('glanz', glanz));
  $('r-cards-line').innerHTML = glanz ? '<b>Neue Sammelkarten, als Glanzkarten!</b> Du hast alle Fragen sofort gewusst.' : '<b>Neue Sammelkarten.</b> Glanzkarten gibt es, wenn du alle Fragen beim ersten Versuch schaffst.';
  $('r-eyebrow').textContent = (saved.best && S.score > saved.best) ? 'Mission 2 geschafft · Neuer Rekord' : 'Mission 2 geschafft'; if (HARD) $('r-eyebrow').textContent += ' · Profi-Runde';
  saved.best = Math.max(saved.best || 0, S.score);
  // Rangliste auf dem Gerät: bester Wert je Name
  const list = saved.local || [], id = 'l-' + playerName.toLowerCase(); let mine = list.find(r => r.id === id);
  if (!mine) { mine = { id: id, n: playerName, s: 0 }; list.push(mine); }
  mine.s = Math.max(mine.s, S.score); list.sort((a, b) => b.s - a.s); saved.local = list.slice(0, 30); saved.lastId = id;
  PROG.finish(MID); save();
  $('result').classList.add('on'); $('result').scrollTop = 0; tone(392, 784, 0.5, 'triangle', 0.12);
  refreshBoard(); if (room) sendFinal();
  if (window.AbwehrExperte) window.AbwehrExperte.show(MID, room);
}
function replay(hard) { HARD = hard; clearTimeout(sendT); if (window.AbwehrExperte) window.AbwehrExperte.hide(); $('result').classList.remove('on'); reset(); S.paused = false; $('hud').classList.add('on'); if (hard) toast('Profi-Runde: mehr Erreger, schneller, keine Tafeln.'); }
$('again').addEventListener('click', () => replay(false));
$('again-pro').addEventListener('click', () => replay(true));

/* ---------- Start ---------- */
function startMsg(m) { $('start-msg').textContent = m || ''; }
function begin(note) {
  stopClip(); $('start').classList.remove('on'); $('hud').classList.add('on'); $('hud-name').textContent = playerName + ' · Punkte';
  reset(); S.paused = false; tone(330, 660, 0.25, 'triangle', 0.12); if (note) toast(note);
}
$('go').addEventListener('click', () => {
  const name = $('sysname').value.trim().replace(/\s+/g, ' ').slice(0, 16);
  if (!name) { startMsg('Gib dir zuerst einen Spielernamen.'); $('sysname').focus(); return; }
  initAudio(); playerName = name; PROG.setName(name); startMsg('');
  const code = NET.on ? $('code').value.trim() : '';
  if (!code) { room = null; save(); begin(); return; }
  if (!NET.okCode(code)) { startMsg('Der Spielcode hat 5 Ziffern.'); return; }
  $('go').disabled = true;
  NET.join().then(uid => { pid = uid; return NET.roomExists(code); }).then(ok => {
    $('go').disabled = false;
    if (!ok) { if (code === PROG.code()) PROG.forgetCode(); startMsg('Diesen Spielcode gibt es nicht. Frag deine Lehrkraft nach dem neuen Code.'); $('code').focus(); return; }
    PROG.enter(code); room = code; roomBest = PROG.mine(MID).b;
    pushScore(false); begin();
  }).catch(() => { $('go').disabled = false; room = null; begin('Keine Verbindung zur Rangliste der Klasse. Du spielst ohne sie.'); });
});

/* ---------- Steuerung ---------- */
const ray = new THREE.Vector3();
function aim(e) { ray.set(e.clientX / window.innerWidth * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1, 0.5).unproject(camera).sub(camera.position);
  const k = -camera.position.z / ray.z; target.set(camera.position.x + ray.x * k, camera.position.y + ray.y * k); }
let down = false; const cv = $('gl');
cv.addEventListener('pointerdown', e => { down = true; aim(e); });
cv.addEventListener('pointermove', e => { if (down || e.pointerType === 'mouse') aim(e); });
window.addEventListener('pointerup', () => { down = false; });

/* ---------- Spielschleife ---------- */
let last = performance.now(), fpsAcc = 0, fpsN = 0, fpsWarm = 0, hudT = 0, mvx = 0, mvy = 1, heatV = 0, inflV = 0;
function update(dt) {
  if (S.phase === 'done') return;
  S.t += dt; S.pt += dt; const PH = PHASES[S.phase]; let n = freeCount(), i, b, h, dx, dy, d;
  // Nachschub aus der Wunde
  if (spawnQ > 0) { spawnT -= dt; if (spawnT <= 0) { spawnFromWound(); spawnQ--; spawnT = S.phase === 'p1' ? 0.55 : 0.28; } }
  else if (n < PH.min && S.phase !== 'p4') { spawnT -= dt; if (spawnT <= 0) { spawnFromWound(); spawnT = 0.45; } }
  // Spieler
  if (S.dead > 0) { S.dead -= dt; if (S.dead <= 0) { player.visible = true; player.position.set(target.x, -HH - 2, 0); ring(target.x, -HH + 1, 0x9fe8ff, 5); } }
  else {
    dx = target.x - player.position.x; dy = target.y - player.position.y; d = Math.hypot(dx, dy);
    if (d > 0.02) { const sp = Math.min(d * 6, S.fever ? 10 : 8.5); player.position.x += dx / d * sp * dt; player.position.y += dy / d * sp * dt; if (d > 0.3) { mvx = dx / d; mvy = dy / d; } }
  }
  // Bakterien
  const speed = (S.fever ? 1.0 : 1.25) * (HARD ? 1.3 : 1); let canDiv = n < PH.cap && !(S.phase === 'p4' && S.pt > 40);
  for (i = bacteria.length - 1; i >= 0; i--) {
    b = bacteria[i];
    if (b.eater) {            // wird umflossen und im Inneren verdaut
      b.et += dt; const eg = b.eater.g, k = Math.min(1, b.et / 0.35), r = b.eater.r * 0.45;
      const tx = eg.position.x + b.off.x * r * k, ty = eg.position.y + b.off.y * r * k;
      b.g.position.x += (tx - b.g.position.x) * Math.min(1, dt * 12); b.g.position.y += (ty - b.g.position.y) * Math.min(1, dt * 12);
      b.g.position.z = -0.1; b.g.rotation.z += dt * (6 - 4 * k);
      b.g.scale.setScalar(Math.max(0.01, 0.75 * (1 - b.et / 1.8)));
      if (b.et > 1.8 || !eg.parent) { scene.remove(b.g); bacteria.splice(i, 1); }
      continue;
    }
    if (b.grow < 1) b.grow = Math.min(1, b.grow + dt * 1.5);
    const sick = 1;
    b.a += (Math.random() - .5) * 2.4 * dt;
    b.g.position.x += Math.cos(b.a) * speed * dt; b.g.position.y += Math.sin(b.a) * speed * dt;
    b.g.rotation.z = b.a - Math.PI / 2; b.g.rotation.x = Math.sin(S.t * 1.3 + b.seed) * 0.5; b.body.rotation.y += dt * 2;
    const bx = HW - 0.7, by = HH - 0.7;
    if (b.g.position.x > bx && Math.cos(b.a) > 0) b.a = Math.PI - b.a; if (b.g.position.x < -bx && Math.cos(b.a) < 0) b.a = Math.PI - b.a;
    if (b.g.position.y > by && Math.sin(b.a) > 0) b.a = -b.a; if (b.g.position.y < -by && Math.sin(b.a) < 0) b.a = -b.a;
    // Teilung: erst strecken, dann werden es zwei
    if (b.split > 0) {
      b.split -= dt; const st = 1 - Math.max(0, b.split) / 0.55;
      b.g.scale.set(1.2 * sick * (1 - 0.15 * st), 1.2 * sick * (1 + 0.8 * st), 1.2 * sick * (1 - 0.15 * st));
      if (b.split <= 0) { const nb = spawnBact(b.g.position.x - Math.cos(b.a) * 0.5, b.g.position.y - Math.sin(b.a) * 0.5, true); nb.a = b.a + Math.PI; b.grow = 0.6; burst(b.g.position.x, b.g.position.y, 4, 0.4); }
    } else {
      b.g.scale.setScalar(1.2 * b.grow * sick);
      b.div -= dt;
      if (b.div <= 0) { b.div = PH.div * (0.6 + Math.random() * 0.8); if (canDiv) { b.split = 0.55; n++; canDiv = n < PH.cap; } }
    }
    // Spieler frisst
    if (S.dead <= 0) { dx = b.g.position.x - player.position.x; dy = b.g.position.y - player.position.y;
      if (dx * dx + dy * dy < 2.3) { eat(b, P, true); if (S.sat >= SAT_MAX) killPlayer(); } }
  }
  // Helfer
  for (i = helpers.length - 1; i >= 0; i--) {
    h = helpers[i]; const hg = h.c.g;
    if (!h.tgt || h.tgt.eater || bacteria.indexOf(h.tgt) < 0) {
      h.tgt = null; let best = 1e9;
      for (let j = 0; j < bacteria.length; j++) { b = bacteria[j]; if (b.eater || (b.claimed && b.claimed !== h && helpers.indexOf(b.claimed) >= 0)) continue;
        d = Math.hypot(b.g.position.x - hg.position.x, b.g.position.y - hg.position.y); if (d < best) { best = d; h.tgt = b; } }
      if (h.tgt) h.tgt.claimed = h;
    }
    if (h.tgt) { dx = h.tgt.g.position.x - hg.position.x; dy = h.tgt.g.position.y - hg.position.y; d = Math.hypot(dx, dy) || 1;
      const hs = S.fever ? 4.6 : 2.6; hg.position.x += dx / d * hs * dt; hg.position.y += dy / d * hs * dt; h.dx = dx / d; h.dy = dy / d; h.near = d;
      if (d < 1.1) { eat(h.tgt, h.c, false); h.tgt = null; h.sat++;
        if (h.sat >= 9) { makePus(hg.position.x, hg.position.y, 0.95); scene.remove(hg); helpers.splice(i, 1); if (freeCount() > 0) addHelper(); } } }
    else { h.near = 9; if (Math.abs(hg.position.x) > HW - 2) hg.position.x -= Math.sign(hg.position.x) * dt * 2; }
  }
  // Phasen. Der Knopf wartet nicht ewig: Sonst könnte man hier endlos Punkte sammeln.
  if (S.actionKind && S.t - S.actT > 7 && !infoOpen) $('action').click();
  if (S.phase === 'p1' && S.eaten >= 8 && !infoOpen) showInfo('eat', () => { setPhase('p2'); spawnQ = Q(12); bacteria.forEach(x => { x.div = 1 + Math.random() * 2.5; }); });
  else if (S.phase === 'p2' && (n >= 20 || S.pt > 18)) showAction('alarm', 'Alarm! Hilfe rufen');
  else if (S.phase === 'p3' && S.pt > 20) showAction('fieber', 'Signal ans Gehirn senden');
  else if (S.phase === 'p4' && bacteria.length === 0 && spawnQ === 0 && !infoOpen) {
    S.phase = 'done'; tone(392, 1175, 0.6, 'triangle', 0.12); pushScore(false);
    showInfo('win', () => { $('hud').classList.remove('on'); infoQ.length = 0; startQuiz(); });
  }
  S.temp += ((S.fever ? 39 : 37) - S.temp) * Math.min(1, dt * 0.7);
  pushT += dt; if (pushT > 6) { pushT = 0; pushScore(false); }
}
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - last) / 1000); last = now; const t = now / 1000; let i;
  // Qualität anpassen, wenn das Gerät zu langsam ist
  fpsWarm += dt; fpsAcc += dt; fpsN++;
  if (fpsAcc > 2.5) { if (fpsWarm > 4 && fpsN / fpsAcc < 30 && quality > 0 && !document.hidden) lowerQuality(); fpsAcc = 0; fpsN = 0; }
  if (S && !S.paused) update(dt);
  const hot = S ? S.hot : 0, fever = S && S.fever ? 1 : 0;
  inflV += (hot - inflV) * Math.min(1, dt * 0.9); heatV += (fever - heatV) * Math.min(1, dt * 0.7);
  // Herzschlag: schneller bei Entzündung und Fieber
  const beatLen = fever ? 0.5 : hot ? 0.68 : 0.95; beatT += dt; let pulse = Math.max(0, 1 - beatT / 0.22);
  if (beatT >= beatLen) { beatT = 0; if (S && !S.paused && S.phase !== 'done') { tone(62, 40, 0.14, 'sine', 0.16 + 0.08 * inflV); setTimeout(() => tone(52, 36, 0.12, 'sine', 0.1), 130); } }
  // Umgebung
  const flow = 1 + inflV * 2.4 + heatV * 0.8;
  if (wallReady) wallAdd.color.copy(wallCalm).lerp(wallInfl, inflV).lerp(wallHot, heatV * 0.8);
  const sw = 1 + 0.012 * Math.sin(t * 0.8) + 0.07 * inflV + 0.012 * pulse * (0.3 + inflV); wall.scale.set(sw, sw, 1);
  wall.position.x = -player.position.x * 0.12; wall.position.y = -player.position.y * 0.12;
  shaft.material.opacity = 0.10 + 0.04 * Math.sin(t * 1.7) + 0.08 * inflV;
  rim.intensity = 0.9 + 1.2 * heatV; rim.color.setHex(fever ? 0xff8a2a : 0xff5a4a);
  for (i = 0; i < RBC_N; i++) { const r = rbcD[i]; r.x += r.v * flow * dt; if (r.x > 46) r.x = -46; r.rx += r.sx * dt * flow; r.ry += r.sy * dt * flow;
    const vis = i < 70 || inflV > (i - 70) / 60;      // bei Entzündung strömen mehr Blutkörperchen ein
    dummy.position.set(r.x, r.y + Math.sin(t * 0.5 + i) * 0.4, vis ? r.z : 500); dummy.rotation.set(r.rx, r.ry, r.rz); dummy.scale.setScalar(r.s); dummy.updateMatrix(); rbc.setMatrixAt(i, dummy.matrix); }
  rbc.instanceMatrix.needsUpdate = true;
  moteMat.color.copy(moteCalm).lerp(moteHot, heatV); moteMat.size = 0.22 + 0.2 * heatV; moteMat.opacity = 0.5 + 0.4 * heatV;
  for (i = 0; i < MOTES; i++) { motePos[i * 3] += (0.25 * flow) * moteV[i] * dt; motePos[i * 3 + 1] += (Math.sin(t * 0.7 + i) * 0.1 + heatV * 2.6 * moteV[i]) * dt;
    if (motePos[i * 3] > 30) motePos[i * 3] = -30; if (motePos[i * 3 + 1] > 16) motePos[i * 3 + 1] = -16; }
  moteGeo.attributes.position.needsUpdate = true;
  // Fresszelle streckt sich zum nächsten Bakterium
  let dx = mvx, dy = mvy, reach = 0.2, best = 20, bb = null;
  for (i = 0; i < bacteria.length; i++) { const b = bacteria[i]; if (b.eater) continue; const ex = b.g.position.x - player.position.x, ey = b.g.position.y - player.position.y, dd = ex * ex + ey * ey; if (dd < best) { best = dd; bb = b; dx = ex; dy = ey; } }
  if (bb) { const L = Math.sqrt(best) || 1; dx /= L; dy /= L; reach = Math.max(0.2, 1.1 - L / 4.4); }
  const pu = P.mat.uniforms; pu.uTime.value = t; pu.uDir.value.set(dx, dy, 0); pu.uReach.value += (reach - pu.uReach.value) * Math.min(1, dt * 8); pu.uPulse.value *= Math.pow(0.02, dt);
  P.nuc.position.x = -0.18 + Math.sin(t * 1.3) * 0.06; glow.intensity = 1.6 + 1.4 * pu.uPulse.value + 0.3 * heatV;
  for (i = 0; i < helpers.length; i++) { const h = helpers[i], u = h.c.mat.uniforms; u.uTime.value = t; u.uDir.value.set(h.dx, h.dy, 0); u.uReach.value = h.near < 3.5 ? 0.9 : 0.25; u.uPulse.value *= Math.pow(0.02, dt); }
  bactMat.uniforms.uTime.value = t; bactMat.uniforms.uDull.value = heatV * 0.2; flagMat.uniforms.uTime.value = t; flagMat.uniforms.uDull.value = heatV * 0.2; flagMat.uniforms.uSpeed.value = 1 - 0.2 * heatV;
  // Eiter
  for (i = pus.length - 1; i >= 0; i--) { const p = pus[i]; p.life -= dt; p.c.g.position.y -= dt * 0.3; p.c.mat.uniforms.uTime.value = t * 0.3; p.c.mat.uniforms.uFade.value = Math.min(1, p.life / 3);
    if (p.life <= 0) { scene.remove(p.c.g); p.c.mat.dispose(); pus.splice(i, 1); } }
  // Partikel und Ringe
  for (i = 0; i < PN; i++) if (pLife[i] > 0) { pLife[i] -= dt; pPos[i * 3] += pVel[i * 3] * dt; pPos[i * 3 + 1] += pVel[i * 3 + 1] * dt; pPos[i * 3 + 2] += pVel[i * 3 + 2] * dt; pVel[i * 3] *= 0.96; pVel[i * 3 + 1] *= 0.96; if (pLife[i] <= 0) pPos[i * 3 + 2] = 999; }
  pGeo.attributes.position.needsUpdate = true;
  for (i = 0; i < rings.length; i++) { const r = rings[i]; if (!r.s.visible) continue; r.t += dt / 0.45; if (r.t >= 1) { r.s.visible = false; continue; } const s = 0.6 + r.max * (1 - Math.pow(1 - r.t, 2)); r.s.scale.set(s, s, 1); r.s.material.opacity = 0.9 * (1 - r.t); }
  // Kamera: folgt leicht, wackelt bei Treffern
  shake *= Math.pow(0.004, dt); shock *= Math.pow(0.03, dt);
  camera.position.x += (player.position.x * 0.06 - camera.position.x) * Math.min(1, dt * 3) + (Math.random() - .5) * shake;
  camera.position.y += (player.position.y * 0.06 - camera.position.y) * Math.min(1, dt * 3) + (Math.random() - .5) * shake;
  camera.position.z = CAMZ * camK - 0.5 * inflV + 0.15 * Math.sin(t * 0.6);
  camera.lookAt(camera.position.x * 0.6, camera.position.y * 0.6, 0);
  hudT += dt; if (S && hudT > 0.1) { hudT = 0; hud(); }
  GU.uTime.value = t; GU.uHeat.value = heatV; GU.uInflame.value = inflV; GU.uShock.value = shock; GU.uPulse.value = pulse;
  if (bloom) bloom.strength = 0.85 + 0.12 * heatV + 0.1 * inflV;
  if (quality > 0 && composer) composer.render(); else renderer.render(scene, camera);
}
window.AbwehrGame = { pause: on => { if (!S || S.phase === 'done' || infoOpen || !$('hud').classList.contains('on')) return false; S.paused = !!on; return true; } };
// Ruhezustand hinter dem Startbild: ein paar Bakterien treiben schon
S = blank();
for (let i = 0; i < 6; i++) spawnBact((Math.random() * 2 - 1) * 7, (Math.random() * 2 - 1) * 4.5, false);
requestAnimationFrame(frame);
})();
