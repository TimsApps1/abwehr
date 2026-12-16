// Abwehr · Mission 3: Der Steckbrief (spezifische Abwehr, Teil 1: T-Helferzellen und Killerzellen)
(function () {
'use strict';
const $ = id => document.getElementById(id);
const NET = window.AbwehrNet, PROG = window.AbwehrProgress, MID = 'm3', RANK_MID = 1900, RANK_HI = 2600;
const KEY = 'abwehr-m3';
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
cover.onload = () => { $('start').style.backgroundImage = 'linear-gradient(180deg,rgba(12,1,4,.25),rgba(12,1,4,.82)),url(images/m3-cover.jpg)'; };
cover.src = 'images/m3-cover.jpg';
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

wallCalm.setHex(0x4a2a46); wallInfl.setHex(0x7a2a4c);
points.material.color.setHex(0xffd6f2);

/* ---------- Figuren von Mission 3 ---------- */
function mergeGeos(list) {
  const pos = [], nor = [];
  list.forEach(it => { const ng = it[0].index ? it[0].toNonIndexed() : it[0].clone(); ng.applyMatrix4(it[1]);
    const p = ng.attributes.position.array, n = ng.attributes.normal.array; for (let i = 0; i < p.length; i++) { pos.push(p[i]); nor.push(n[i]); } });
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); return out;
}
const UP = new THREE.Vector3(0, 1, 0), ONE = new THREE.Vector3(1, 1, 1);
// Virus: Kugel mit Stacheln
const virusGeo = (function () {
  const L = [[new THREE.IcosahedronGeometry(0.2, 1), new THREE.Matrix4()]], ico = new THREE.IcosahedronGeometry(1, 0).attributes.position, seen = {}, q = new THREE.Quaternion(), v = new THREE.Vector3();
  const stem = new THREE.CylinderGeometry(0.018, 0.028, 0.13, 5), knob = new THREE.SphereGeometry(0.05, 6, 5);
  for (let i = 0; i < ico.count; i++) { v.set(ico.getX(i), ico.getY(i), ico.getZ(i)).normalize();
    const k = Math.round(v.x * 50) + '/' + Math.round(v.y * 50) + '/' + Math.round(v.z * 50); if (seen[k]) continue; seen[k] = 1;
    q.setFromUnitVectors(UP, v);
    L.push([stem, new THREE.Matrix4().compose(v.clone().multiplyScalar(0.25), q, ONE)]);
    L.push([knob, new THREE.Matrix4().makeTranslation(v.x * 0.33, v.y * 0.33, v.z * 0.33)]); }
  return mergeGeos(L); })();
const virusMat = new THREE.ShaderMaterial({
  uniforms: { uTime: { value: 0 } },
  vertexShader: 'varying vec3 vN;varying vec3 vV;varying vec3 vP;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.0);vV=normalize(-mv.xyz);vP=position;gl_Position=projectionMatrix*mv;}',
  fragmentShader: [
    'uniform float uTime;varying vec3 vN;varying vec3 vV;varying vec3 vP;',
    'void main(){',
    ' float f=pow(1.0-max(dot(normalize(vN),normalize(vV)),0.0),1.5);',
    ' float t=0.5+0.5*sin(vP.y*40.0+uTime*2.0)*sin(vP.x*37.0+vP.z*33.0);',
    ' vec3 col=mix(vec3(0.50,0.08,0.62),vec3(0.78,0.16,0.86),t*0.6)+vec3(1.0,0.50,0.95)*f*1.2;',
    ' gl_FragColor=vec4(col,1.0);',
    '}'].join('\n')
});
// Bruchstücke des Virus auf der Oberfläche einer befallenen Zelle
const markGeo = (function () {
  const L = [], k = new THREE.SphereGeometry(0.085, 7, 5), st = new THREE.CylinderGeometry(0.03, 0.03, 0.14, 5), q = new THREE.Quaternion();
  for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283 + (i % 2) * 0.4, r = i < 7 ? 0.82 : 0.42, v = new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, Math.sqrt(Math.max(0.05, 1 - r * r)) * 0.85), n = v.clone().normalize();
    q.setFromUnitVectors(UP, n);
    L.push([st, new THREE.Matrix4().compose(v.clone().addScaledVector(n, 0.05), q, ONE)]);
    L.push([k, new THREE.Matrix4().makeTranslation(v.x + n.x * 0.15, v.y + n.y * 0.15, v.z + n.z * 0.15)]); }
  return mergeGeos(L); })();
// Formen: Bruchstück (gefüllt) und passende Erkennungsstelle der T-Helferzelle (Umriss)
function shapePath(g, i, s) { const c = s / 2, r = s * 0.3; g.beginPath();
  if (i === 0) g.arc(c, c, r, 0, 6.283);
  else if (i === 1) { g.moveTo(c, c - r * 1.1); g.lineTo(c + r * 1.05, c + r * 0.8); g.lineTo(c - r * 1.05, c + r * 0.8); g.closePath(); }
  else if (i === 2) g.rect(c - r * 0.85, c - r * 0.85, r * 1.7, r * 1.7);
  else if (i === 3) { for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * 0.5 : r * 1.2; g[k ? 'lineTo' : 'moveTo'](c + Math.cos(a) * rr, c + Math.sin(a) * rr); } g.closePath(); }
  else { g.moveTo(c, c - r * 1.25); g.lineTo(c + r * 0.8, c); g.lineTo(c, c + r * 1.25); g.lineTo(c - r * 0.8, c); g.closePath(); } }
const fragTex = [0, 1, 2, 3, 4].map(i => canvasTex(128, (g, s) => { shapePath(g, i, s); g.fillStyle = '#ff5ad8'; g.shadowColor = '#ff5ad8'; g.shadowBlur = 14; g.fill(); g.shadowBlur = 0; g.lineWidth = 5; g.strokeStyle = '#fff'; g.stroke(); }));
const recTex = [0, 1, 2, 3, 4].map(i => canvasTex(128, (g, s) => { g.fillStyle = 'rgba(6,26,22,.8)'; g.beginPath(); g.arc(s / 2, s / 2, s * 0.47, 0, 6.283); g.fill(); shapePath(g, i, s); g.lineWidth = 8; g.lineJoin = 'round'; g.strokeStyle = '#9fffd0'; g.stroke(); }));
const killTex = [0, 1, 2, 3, 4].map(i => canvasTex(128, (g, s) => { g.fillStyle = 'rgba(34,12,2,.8)'; g.beginPath(); g.arc(s / 2, s / 2, s * 0.47, 0, 6.283); g.fill(); shapePath(g, i, s); g.lineWidth = 8; g.lineJoin = 'round'; g.strokeStyle = '#ffc890'; g.stroke(); }));
function badge(tex, size) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, fog: false })); s.renderOrder = 6; s.scale.set(size, size, 1); s.position.z = 0.9; return s; }
const pBadge = badge(fragTex[0], 0.85); pBadge.visible = false; player.add(pBadge);
const scan = new THREE.Sprite(new THREE.SpriteMaterial({ map: ringTex, color: 0xffb060, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false })); scan.visible = false; scene.add(scan);
const hI = new THREE.Color(0xa8485a), hR = new THREE.Color(0xffb4a8), sI = new THREE.Color(0x4a1466), sR = new THREE.Color(0xff5ad0);
const BODY_R = 1.35;

/* ---------- Spielzustand ---------- */
let S, cells = [], viruses = [], ths = [], fzs = [], aks = [], spawnQ = 0, spawnT = 0, shake = 0, shock = 0, beatT = 0, pushT = 0, dwellCell = null, dwell = 0, noteT = 0, hintT = 0;
const target = new THREE.Vector2(0, -2);
const PHASES = {
  p1: { label: 'Teil 1 von 3', obj: 'Friss die Viren, bevor sie in deine Zellen eindringen!', title: 'Viren im Anflug!', inc: 15 },
  p2: { label: 'Teil 2 von 3', obj: 'Finde die T-Helferzelle mit der passenden Form.', title: 'Der Steckbrief', inc: 26 },
  p3: { label: 'Teil 3 von 3', obj: 'Bleib kurz auf einer Zelle. So prüfst du, ob sie befallen ist.', title: 'T-Killerzellen los!', inc: 15 }
};
function blank() { return { phase: 'p1', pt: 0, score: 0, eaten: 0, killed: 0, mine: 0, burst: 0, combo: 0, lastHit: -9, win: 1.4, paused: true, quizErr: 0, t: 0, role: 'fress', shape: Math.floor(Math.random() * 5), tries: 0, total: 0, saved: 0, hot: 0, endT: 0, sawBurst: false, ak: 0, sneak: 0, wave: 1, sawInf: false, sawKill: false }; }
function dropCell(c) { scene.remove(c.c.g); c.c.mat.dispose(); c.mk.material.dispose(); }
function clearScene() {
  cells.forEach(dropCell); viruses.forEach(v => scene.remove(v.g)); ths.concat(fzs, aks).forEach(h => { scene.remove(h.c.g); h.c.mat.dispose(); });
  cells = []; viruses = []; ths = []; fzs = []; aks = []; dwellCell = null; scan.visible = false;
}
function makeBody(x, y) {
  const c = makeCell(BODY_R, cellGeoLow, 0xa8485a, 0xffb4a8); c.mat.uniforms.uAlpha.value = 0.5; c.mat.uniforms.uWobble.value = 0.35;
  c.g.position.set(x, y, -0.7);
  const mk = new THREE.Mesh(markGeo, new THREE.MeshBasicMaterial({ color: 0xff4fd8, transparent: true, opacity: 0 })); mk.visible = false; c.g.add(mk); scene.add(c.g);
  cells.push({ c: c, mk: mk, x: x, y: y, st: 0, inf: 0, kt: 0, cool: 0, seed: Math.random() * 10 });
}
function layout() {
  const cols = 4, rows = 3, gx = (2 * HW - 1.5) / cols, y0 = -HH + 1.7, gy = (2 * HH - 4.6) / rows;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++)
    makeBody(-HW + 0.75 + gx * (c + 0.5) + (Math.random() - .5) * 0.6 + (r % 2 ? 0.35 : -0.35), y0 + gy * (r + 0.5) + (Math.random() - .5) * 0.4);
}
function setRole(r) {
  S.role = r; const u = P.mat.uniforms, k = r === 'killer';
  u.uInner.value.setHex(k ? 0xb0481a : 0x1f6fb0); u.uRim.value.setHex(k ? 0xffc890 : 0x9fe8ff); glow.color.setHex(k ? 0xffa860 : 0x7fe3ff);
  $('role-n').textContent = k ? 'T-Killerzelle' : 'Fresszelle';
  $('role-sub').textContent = k ? 'Bleib auf einer Zelle stehen, um sie zu prüfen.' : 'Berühre freie Viren, um sie zu fressen.';
  if (k) { pBadge.material.map = killTex[S.shape]; pBadge.visible = true; }
}
function reset() {
  clearScene(); S = blank(); layout(); S.total = cells.length;
  player.position.set(0, -2, 0); player.visible = true; target.set(0, -2); pBadge.visible = false; setRole('fress');
  setPhase('p1'); spawnQ = Q(13); spawnT = 0.8; hud();
}
function setPhase(p) {
  S.phase = p; S.pt = 0; $('phase-label').textContent = PHASES[p].label; $('objective').textContent = PHASES[p].obj;
  const b = $('banner'); b.firstElementChild.textContent = PHASES[p].label; b.lastElementChild.textContent = PHASES[p].title;
  b.classList.remove('on'); void b.offsetWidth; b.classList.add('on'); $('toast').classList.remove('on');
}
function count(st) { let n = 0; for (let i = 0; i < cells.length; i++) if (cells[i].st === st) n++; return n; }
function spawnVirus(x, y, a) {
  const m = new THREE.Mesh(virusGeo, virusMat); m.position.set(x, y, 0.15); m.scale.setScalar(0.01); scene.add(m);
  const v = { g: m, a: a, seek: 2.5 + Math.random() * 3, tgt: null, eater: null, enter: null, et: 0, grow: 0, seed: Math.random() * 10, off: null, claimed: null }; if (S && S.phase === 'p3') v.seek = 1.5 + Math.random() * 2.5; viruses.push(v); return v;
}
function spawnEdge() { const e = Math.random();
  if (e < 0.5) spawnVirus((Math.random() * 2 - 1) * (HW - 2), HH + 0.8, -Math.PI / 2 + (Math.random() - .5));
  else if (e < 0.75) spawnVirus(-HW - 0.8, (Math.random() * 2 - 1) * (HH - 2), (Math.random() - .5));
  else spawnVirus(HW + 0.8, (Math.random() * 2 - 1) * (HH - 2), Math.PI + (Math.random() - .5)); }
function bump() { const sc = $('score'); sc.classList.remove('bump'); void sc.offsetWidth; sc.classList.add('bump'); }
function comboUp(win) { const combo = (S.t - S.lastHit < win) ? Math.min(S.combo + 1, 5) : 1; S.combo = combo; S.lastHit = S.t; S.win = win;
  if (combo >= 2) { const c = $('combo'); c.textContent = 'Serie ×' + combo; c.classList.add('on'); } return combo; }
function eatVirus(v, cell, isPlayer) {
  v.eater = cell; v.et = 0; v.off = new THREE.Vector2((Math.random() - .5) * 0.9, (Math.random() - .5) * 0.9);
  const x = v.g.position.x, y = v.g.position.y; cell.mat.uniforms.uPulse.value = 1;
  if (isPlayer) { const combo = comboUp(1.4), pts = 10 * combo; S.score += pts; S.eaten++;
    floater(v.g.position, '+' + pts, combo >= 3); gulp(combo); shake = Math.min(0.3, shake + 0.07); shock = Math.min(1, shock + 0.2);
    ring(x, y, 0xff8ae6, 3 + combo * 0.5); burst(x, y, 10 + combo * 2, 1); bump();
  } else { ring(x, y, 0x9fe8ff, 2.2); burst(x, y, 6, 0.7); }
}
function infect(c) { c.st = 1; c.inf = 0; c.mk.visible = true; ring(c.x, c.y, 0xff5ad8, 4.5); tone(180, 90, 0.3, 'sawtooth', 0.06);
  if (S.phase === 'p1' && !S.sawInf) { S.sawInf = true; showInfo('virus'); } }
// Die Zelle hat neue Viren gebaut und geht daran zugrunde: Die Viren kommen frei.
function burstCell(c) {
  c.st = 3; c.kt = 0; S.burst++; const n = S.phase === 'p3' ? 3 : 2;
  for (let i = 0; i < n; i++) if (viruses.length < 34) { const a = Math.random() * 6.283, v = spawnVirus(c.x + Math.cos(a) * 0.6, c.y + Math.sin(a) * 0.6, a); v.seek = 3 + Math.random() * 4; }
  ring(c.x, c.y, 0xff5ad8, 8); burst(c.x, c.y, 26, 1.2); shake = 0.45; shock = 1; tone(140, 50, 0.5, 'sawtooth', 0.12);
  if (!S.sawBurst) { S.sawBurst = true; toast('Eine befallene Zelle ist abgestorben. Neue Viren sind frei!'); }
}
// Die Killerzelle gibt das Signal zum Selbstabbau (Apoptose): Die Zelle schrumpft, die Viren gehen mit kaputt.
function killCell(c, byPlayer) {
  c.st = 2; c.kt = 0; S.killed++; ring(c.x, c.y, 0xffb060, 5); tone(500, 120, 0.35, 'triangle', 0.13);
  if (byPlayer) { const combo = comboUp(5), pts = (c.inf < 0.5 ? 60 : 40) * combo; S.score += pts; S.mine++; S.hintK = 0;
    floater(c.c.g.position, '+' + pts, combo >= 3); shake = 0.28; shock = 0.6; bump(); P.mat.uniforms.uPulse.value = 1;
    if (!S.sawKill && S.mine >= 3) { S.sawKill = true; showInfo('killer'); } }
}
function floater(pos, text, big) {
  const v = new THREE.Vector3(pos.x, pos.y, pos.z || 0).project(camera);
  const el = document.createElement('div'); el.className = 'float' + (big ? ' big' : ''); el.textContent = text;
  el.style.left = ((v.x + 1) / 2 * window.innerWidth) + 'px'; el.style.top = ((1 - v.y) / 2 * window.innerHeight) + 'px';
  $('fx').appendChild(el); setTimeout(() => el.remove(), 950);
}
function addTh(i, shape) {
  const c = makeCell(1.0, cellGeoLow, 0x1c7a60, 0x9fffd0), side = i % 2 ? 1 : -1; c.nuc.visible = false;
  c.g.position.set(side * (HW + 2 + i * 0.7), (Math.random() * 2 - 1) * (HH - 3.5), 0.2); c.g.add(badge(recTex[shape], 1.25)); scene.add(c.g);
  ths.push({ c: c, shape: shape, a: (side > 0 ? Math.PI : 0) + (Math.random() - .5) * 0.8, cool: 0, leave: false, home: false, ringT: 0 });
}
function addAi(list, inner, rimCol, tex) {
  const c = makeCell(0.95, cellGeoLow, inner, rimCol), side = Math.random() < .5 ? -1 : 1;
  c.g.position.set(side * (HW + 2.5), (Math.random() * 2 - 1) * (HH - 2), 0.1); if (tex) { c.nuc.visible = false; c.g.add(badge(tex, 1.1)); } scene.add(c.g);
  list.push({ c: c, tgt: null, dx: -side, dy: 0, near: 9, dw: 0 });
}
function startP2() {
  setPhase('p2'); $('role-sub').textContent = 'Berühre die T-Helferzelle mit der gleichen Form.'; pBadge.material.map = fragTex[S.shape]; pBadge.visible = true; shock = 0.8;
  const order = [0, 1, 2, 3, 4].sort(() => Math.random() - .5); order.forEach((sh, i) => addTh(i, sh)); hintT = 0;
}
function startP3() {
  setPhase('p3'); setRole('killer'); S.hot = 0.6; shock = 1; spawnQ = Q(9); spawnT = 1.2;
  ths.forEach(h => { if (!h.home) h.leave = true; });
  addAi(fzs, 0x2a7ab8, 0xb8f0ff); addAi(fzs, 0x2a7ab8, 0xb8f0ff); if (HARD) addAi(fzs, 0x2a7ab8, 0xb8f0ff);
}

/* ---------- HUD ---------- */
let toastT = null;
function toast(msg) { const t = $('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), Math.max(4200, 1800 + msg.length * 115)); }
function hud() {
  const inf = count(1), ok = count(0), tot = S.total || 1;
  $('score').textContent = S.score; $('inf-n').textContent = inf; $('m-inf').firstElementChild.style.width = Math.min(100, inf / tot * 100) + '%';
  $('ok-n').textContent = ok + ' von ' + S.total; $('m-ok').firstElementChild.style.width = (ok / tot * 100) + '%';
  if (S.t - S.lastHit > S.win) $('combo').classList.remove('on');
}

/* ---------- Wissenstafeln ---------- */
const INFO = {
  virus: { img: 'm3-virus.jpg', eyebrow: 'Das ist gerade passiert', title: 'Ein Virus ist in eine Zelle eingedrungen',
    body: '<ul><li>Die Zelle muss jetzt neue Viren bauen. Am Ende stirbt sie und setzt viele neue Viren frei.</li><li>Viren können sich nicht selbst bewegen. Sie treiben mit der Flüssigkeit und bleiben an Zellen hängen.</li><li>Deine Fresszelle kommt an die Viren in der Zelle nicht heran.</li></ul><p class="dim"><b>Achtung, Maßstab:</b> Im Spiel sind Viren stark vergrößert. In echt ist ein Virus etwa hundertmal kleiner als eine Körperzelle und viel kleiner als ein Bakterium.</p>',
    merk: 'Viren vermehren sich nur in lebenden Zellen.' },
  steckbrief: { img: null, eyebrow: 'Neuer Auftrag', title: 'Deine Fresszelle zeigt einen Steckbrief',
    body: '<ul><li>Deine Fresszelle hat Viren gefressen. Ein Bruchstück davon zeigt sie jetzt außen auf ihrer Oberfläche.</li><li>So ein Erkennungsmerkmal heißt <b>Antigen</b>.</li><li>Es gibt verschiedene Fresszellen. Die großen sterben nicht so schnell und zeigen, was sie gefressen haben.</li><li>Es gibt Millionen verschiedene T-Helferzellen. Jede passt nur zu einem einzigen Antigen.</li></ul><p><b>Dein Auftrag:</b> Finde die T-Helferzelle, deren Form zu deinem Bruchstück passt.</p>',
    merk: 'Antigen: das Erkennungsmerkmal eines Erregers.' },
  helfer: { img: 'm3-helfer.jpg', eyebrow: 'Treffer', title: 'Die T-Helferzelle schlägt Alarm',
    body: '<ul><li>Sie hat das Antigen erkannt und teilt sich. Jetzt gibt es viele von ihr.</li><li>Mit Botenstoffen gibt sie den passenden <b>T-Killerzellen</b> das Startsignal. Auch sie vermehren sich.</li><li>Im Körper dauert das mehrere Tage. Deshalb bist du bei einer Grippe erst einmal krank.</li></ul><p><b>Dein Auftrag:</b> Du bist jetzt eine T-Killerzelle. Bleib kurz auf einer Zelle stehen. So prüfst du, ob sie befallen ist.</p>',
    merk: 'T-Helferzellen sind die Einsatzleitung der Abwehr.' },
  killer: { img: 'm3-killer.jpg', eyebrow: 'Das hast du gerade gemacht', title: 'So arbeitet eine T-Killerzelle',
    body: '<ul><li>Befallene Zellen zeigen Bruchstücke des Virus auf ihrer Oberfläche. Daran erkennt die T-Killerzelle sie.</li><li>Sie gibt der Zelle das Signal, sich selbst abzubauen. Die Zelle platzt nicht. Sie schrumpft, und die Viren darin gehen mit kaputt.</li><li>Gesunde Zellen lässt sie in Ruhe.</li></ul>',
    merk: 'T-Killerzellen zerstören befallene Körperzellen. Sie fressen keine Viren.' },
  win: { img: null, eyebrow: 'Gewebe gesichert', title: 'Das war die spezifische Abwehr, Teil 1',
    body: '<p class="lead">Steckbrief, T-Helferzelle, T-Killerzelle: Diese Abwehr passt genau zu <b>einem einzigen</b> Erreger. Deshalb heißt sie <b>spezifisch</b>.</p><p class="lead">Sie braucht länger als die Fresszellen. Dafür trifft sie sehr genau.</p>',
    merk: 'Spezifische Abwehr: braucht Zeit, passt genau zu einem Erreger.' }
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
$('info-read').addEventListener('click', function () { if (!infoOpen) return; playClip('m3-' + infoOpen.key, this, $('info-title').textContent + '. ' + $('info-body').textContent + ' Merke: ' + INFO[infoOpen.key].merk); });
$('intro-read').addEventListener('click', function () { playClip('m3-intro', this, $('intro-text').textContent); });

/* ---------- Quiz ---------- */
const QUIZ = [
  { q: 'Warum kommen Fresszellen an viele Viren nicht heran?', a: ['Weil sich die Viren in Körperzellen verstecken.', 'Weil Viren für Fresszellen zu schnell sind.', 'Weil Viren eine harte Schale um sich haben.'],
    hint: 'Wohin sind die Viren im ersten Teil verschwunden?', ok: 'Genau. In der Zelle sind die Viren für Fresszellen unsichtbar.' },
  { q: 'Was ist ein Antigen?', a: ['Ein Erkennungsmerkmal eines Erregers.', 'Ein Medikament gegen Viren.', 'Ein Abwehrstoff, den dein Körper herstellt.'],
    hint: 'Denk an das Bruchstück, das deine Fresszelle gezeigt hat.', ok: 'Richtig. Am Antigen erkennt die Abwehr den Erreger.' },
  { q: 'Welche Aufgabe hat die T-Helferzelle?', a: ['Sie erkennt das gezeigte Antigen und startet die passende Abwehr.', 'Sie frisst die Viren auf, die zu ihrer Form passen.', 'Sie zerstört die Zellen, die von Viren befallen sind.'],
    hint: 'Was ist passiert, als du die passende Form gefunden hast?', ok: 'Stimmt. Sie ist die Einsatzleitung.' },
  { q: 'Was macht eine T-Killerzelle?', a: ['Sie zerstört Körperzellen, die von Viren befallen sind.', 'Sie frisst die Viren auf, die frei herumtreiben.', 'Sie zerstört alle Zellen, die in ihrer Nähe liegen.'],
    hint: 'Welche Zellen hat deine T-Killerzelle in Ruhe gelassen?', ok: 'Genau. Mit der Zelle gehen auch die Viren darin kaputt.' },
  { q: 'Warum heißt diese Abwehr „spezifisch“?', a: ['Weil sie genau zu einem bestimmten Erreger passt.', 'Weil sie besonders schnell startet.', 'Weil sie gegen alle Erreger gleich wirkt.'],
    hint: 'Wie viele T-Helferzellen haben zu deinem Bruchstück gepasst?', ok: 'Richtig. Ein Erreger, eine passende Abwehr.' }
];
const QUIZ2 = [
  { q: 'Eine T-Killerzelle prüft eine gesunde Körperzelle. Was passiert?', a: ['Nichts. Die Zelle zeigt keine Virus-Bruchstücke.', 'Sie zerstört die Zelle zur Sicherheit.', 'Sie frisst die Zelle auf.'],
    hint: 'Woran erkennt die T-Killerzelle eine befallene Zelle?', ok: 'Genau. Ohne Virus-Bruchstücke bleibt die Zelle verschont.' },
  { q: 'Warum bist du bei einer Grippe mehrere Tage krank?', a: ['Weil die spezifische Abwehr einige Tage braucht, bis sie stark genug ist.', 'Weil die Fresszellen erst nach Tagen losgehen.', 'Weil das Fieber die Abwehr bremst.'],
    hint: 'Wie lange dauert es, bis genug T-Killerzellen da sind?', ok: 'Richtig. Die passenden Zellen müssen sich erst vermehren.' },
  { q: 'Eine T-Helferzelle für Grippeviren trifft auf eine Fresszelle, die ein Bruchstück eines Masernvirus zeigt. Was passiert?', a: ['Nichts. Sie passt nur zum Antigen des Grippevirus.', 'Sie schlägt genauso Alarm.', 'Sie verwandelt sich in eine T-Killerzelle.'],
    hint: 'Wie viele T-Helferzellen haben zu deinem Bruchstück gepasst?', ok: 'Stimmt. Jede T-Helferzelle passt nur zu einem Antigen.' },
  { q: 'Antibiotika wirken nur gegen Bakterien. Warum helfen sie nicht gegen Grippe?', a: ['Weil Grippe von Viren ausgelöst wird.', 'Weil Grippeviren zu groß sind.', 'Weil Antibiotika nur bei Fieber wirken.'],
    hint: 'Was löst die Grippe aus: Bakterien oder Viren?', ok: 'Genau. Gegen Viren helfen Antibiotika nicht.' },
  { q: 'Was passiert mit einer befallenen Zelle, die von keiner T-Killerzelle entdeckt wird?', a: ['Sie stirbt und setzt viele neue Viren frei.', 'Sie wird von selbst wieder gesund.', 'Sie verwandelt sich in ein Virus.'],
    hint: 'Was ist im Spiel passiert, wenn du zu langsam warst?', ok: 'Richtig. Deshalb müssen T-Killerzellen schnell sein.' }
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
$('q-read').addEventListener('click', function () { playClip((HARD ? 'pro-' : '') + 'm3-q' + (qi + 1), this, QZ()[qi].q); });

/* ---------- Rangliste ---------- */
let sendT = null, sentTotal = 0;
function starCount() { return S.quizErr === 0 ? 3 : S.quizErr <= 2 ? 2 : 1; }
function pushScore(done, strict) {
  if (!room) return Promise.resolve();
  const sc = Math.max(roomBest, S ? S.score : 0), mine = PROG.mine(MID), oth = PROG.others(MID);
  if (done) { roomBest = sc; PROG.record(MID, sc, starCount(), true); }
  sentTotal = sc + oth.b;
  const p = NET.putPlayer(room, { name: playerName, score: sentTotal, stars: Math.max(mine.s, done ? starCount() : 0) + oth.s, done: !!done || mine.d, t: Date.now() });
  return strict ? p : p.catch(() => {});
}
function drawBoard(rows, meId) {
  let html = ''; rows.slice(0, 8).forEach((r, i) => { html += '<li class="' + (r.id === meId ? 'me' : '') + '"><span class="pos">' + (i + 1) + '.</span><span class="nm">' + esc(r.name) + '</span><span class="pt">' + r.score + '</span></li>'; });
  $('board').innerHTML = html;
}
function refreshBoard() {
  const ol = $('board'), note = $('board-note');
  if (room) { $('board-title').textContent = 'Deine Punkte für die Klasse'; $('board-sub').textContent = 'Spielcode ' + room; ol.hidden = true; note.hidden = false; }
  else { $('board-title').textContent = 'Rangliste auf diesem Gerät'; $('board-sub').textContent = NET.on ? 'ohne Spielcode gespielt' : ''; ol.hidden = false; note.hidden = true;
    drawBoard((saved.local || []).map(r => ({ id: r.id, name: r.n, score: r.s })), saved.lastId); }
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
  const rank = S.score >= RANK_HI ? 'Abwehr-Profi' : S.score >= RANK_MID ? 'Wächter' : 'Rekrut';
  $('r-title').textContent = playerName + ': Dein Rang ist ' + rank;
  $('r-score').textContent = S.score; $('r-kill').textContent = S.mine; $('r-ok').textContent = S.saved + ' von ' + S.total;
  const glanz = stars === 3; document.querySelectorAll('.card').forEach(c => c.classList.toggle('glanz', glanz));
  $('r-cards-line').innerHTML = glanz ? '<b>Neue Sammelkarten, als Glanzkarten!</b> Du hast alle Fragen sofort gewusst.' : '<b>Neue Sammelkarten.</b> Glanzkarten gibt es, wenn du alle Fragen beim ersten Versuch schaffst.';
  $('r-eyebrow').textContent = (saved.best && S.score > saved.best) ? 'Mission 3 geschafft · Neuer Rekord' : 'Mission 3 geschafft'; if (HARD) $('r-eyebrow').textContent += ' · Profi-Runde';
  saved.best = Math.max(saved.best || 0, S.score);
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
  if (!code) { room = null; begin(); return; }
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
let last = performance.now(), fpsAcc = 0, fpsN = 0, fpsWarm = 0, hudT = 0, mvx = 0, mvy = 1, inflV = 0;
function chase(h, list, speed, dt, ok) {       // Helferzelle sucht sich das nächste freie Ziel
  const g = h.c.g; let d;
  if (!h.tgt || !ok(h.tgt) || list.indexOf(h.tgt) < 0) { h.tgt = null; h.dw = 0; let best = 1e9;
    for (let j = 0; j < list.length; j++) { const o = list[j]; if (!ok(o) || (o.claimed && o.claimed !== h && o.claimed.tgt === o)) continue;
      const p = o.g ? o.g.position : o.c.g.position; d = Math.hypot(p.x - g.position.x, p.y - g.position.y); if (d < best) { best = d; h.tgt = o; } }
    if (h.tgt) h.tgt.claimed = h; }
  if (!h.tgt) { h.near = 9; if (Math.abs(g.position.x) > HW - 2) g.position.x -= Math.sign(g.position.x) * dt * 2; return 9; }
  const p = h.tgt.g ? h.tgt.g.position : h.tgt.c.g.position, dx = p.x - g.position.x, dy = p.y - g.position.y; d = Math.hypot(dx, dy) || 1;
  if (d > 0.3) { g.position.x += dx / d * speed * dt; g.position.y += dy / d * speed * dt; } h.dx = dx / d; h.dy = dy / d; h.near = d; return d;
}
function update(dt) {
  if (S.phase === 'done') return;
  S.t += dt; S.pt += dt; noteT -= dt; const VS = HARD ? 1.2 : 1, inc = PHASES[S.phase].inc * (HARD ? 0.8 : 1); let i, v, c, h, dx, dy, d;
  if (spawnQ > 0) { spawnT -= dt; if (spawnT <= 0) { spawnEdge(); spawnQ--; spawnT = S.phase === 'p1' ? 1.0 : 1.5; } }
  // Spieler
  dx = target.x - player.position.x; dy = target.y - player.position.y; d = Math.hypot(dx, dy);
  if (d > 0.02) { const sp = Math.min(d * 6, 8.5); player.position.x += dx / d * sp * dt; player.position.y += dy / d * sp * dt; if (d > 0.3) { mvx = dx / d; mvy = dy / d; } }
  const px = player.position.x, py = player.position.y, nInf = count(1);
  // Viren
  for (i = viruses.length - 1; i >= 0; i--) {
    v = viruses[i];
    if (v.eater) { v.et += dt; const eg = v.eater.g, k = Math.min(1, v.et / 0.3), r = v.eater.r * 0.45;
      v.g.position.x += (eg.position.x + v.off.x * r * k - v.g.position.x) * Math.min(1, dt * 12); v.g.position.y += (eg.position.y + v.off.y * r * k - v.g.position.y) * Math.min(1, dt * 12);
      v.g.scale.setScalar(Math.max(0.01, 1.1 * (1 - v.et / 1.2))); v.g.rotation.z += dt * 5;
      if (v.et > 1.2 || !eg.parent) { scene.remove(v.g); viruses.splice(i, 1); } continue; }
    if (v.enter) { v.et += dt; c = v.enter; v.g.position.x += (c.x - v.g.position.x) * Math.min(1, dt * 5); v.g.position.y += (c.y - v.g.position.y) * Math.min(1, dt * 5); v.g.position.z = -0.6;
      v.g.scale.setScalar(Math.max(0.01, 1.3 * (1 - v.et / 0.7)));
      if (v.et > 0.7) { scene.remove(v.g); viruses.splice(i, 1); if (c.st === 0) infect(c); } continue; }
    if (v.grow < 1) v.grow = Math.min(1, v.grow + dt * 1.6);
    v.g.scale.setScalar(1.3 * v.grow); v.g.rotation.x += dt * 1.1; v.g.rotation.y += dt * 1.6;
    v.seek -= dt;
    if (v.tgt && v.tgt.st !== 0) { v.tgt = null; v.seek = 1 + Math.random() * 2; }
    if (!v.tgt && v.seek <= 0) {
      if (S.phase === 'p2' && nInf >= 3) v.seek = 4;
      else { let best = 1e9, pick = null; for (let j = 0; j < cells.length; j++) { c = cells[j]; if (c.st !== 0) continue; d = Math.hypot(c.x - v.g.position.x, c.y - v.g.position.y) * (0.6 + Math.random() * 0.8); if (d < best) { best = d; pick = c; } }
        v.tgt = pick; if (!pick) v.seek = 3; } }
    let speed = 1.25 * VS;
    if (v.tgt) { const ta = Math.atan2(v.tgt.y - v.g.position.y, v.tgt.x - v.g.position.x); let da = ta - v.a; da = Math.atan2(Math.sin(da), Math.cos(da)); v.a += da * Math.min(1, dt * 3.5); speed = 1.7 * VS;
      if (Math.hypot(v.tgt.x - v.g.position.x, v.tgt.y - v.g.position.y) < 0.95) { v.enter = v.tgt; v.et = 0; continue; } }
    else v.a += (Math.random() - .5) * 2.6 * dt;
    v.g.position.x += Math.cos(v.a) * speed * dt; v.g.position.y += Math.sin(v.a) * speed * dt;
    const bx = HW - 0.6, by = HH - 0.6;
    if (v.g.position.x > bx && Math.cos(v.a) > 0) v.a = Math.PI - v.a; if (v.g.position.x < -bx && Math.cos(v.a) < 0) v.a = Math.PI - v.a;
    if (v.g.position.y > by && Math.sin(v.a) > 0) v.a = -v.a; if (v.g.position.y < -by && Math.sin(v.a) < 0) v.a = -v.a;
    if (S.role === 'fress' && !(v.tgt && v.tgt.aimed && S.phase === 'p1')) { dx = v.g.position.x - px; dy = v.g.position.y - py; if (dx * dx + dy * dy < 2.1) eatVirus(v, P, true); }
  }
  // Körperzellen
  let over = null, overD = 1.25;
  for (i = 0; i < cells.length; i++) { c = cells[i]; if (c.cool > 0) c.cool -= dt;
    if (c.st === 1) { c.inf += dt / inc; if (S.phase !== 'p3' && S.burst >= 1) c.inf = Math.min(c.inf, 0.8); if (c.inf >= 1) { burstCell(c); continue; } }
    if (c.st > 1) continue;
    d = Math.hypot(c.x - px, c.y - py); if (d < overD) { overD = d; over = c; } }
  if (S.role === 'fress') { scan.visible = false;
    if (over && over.st === 1 && noteT <= 0) { noteT = 7; toast('Die Viren stecken in der Zelle. Da kommst du nicht ran.'); tone(200, 150, 0.2, 'sine', 0.08); } }
  else {
    // Killerzelle prüft die Zelle, auf der sie steht
    if (over !== dwellCell) { dwellCell = over; dwell = 0; }
    if (over && over.cool <= 0) { dwell += dt; const k = Math.min(1, dwell / 0.5), s = 5.2 - 1.6 * k;
      scan.visible = true; scan.position.set(over.x, over.y, 0.5); scan.scale.set(s, s, 1); scan.material.opacity = 0.35 + 0.6 * k;
      if (dwell >= 0.5) { dwell = 0; dwellCell = null;
        if (over.st === 1) killCell(over, true);
        else { over.cool = 3; floater(over.c.g.position, 'gesund', false); tone(700, 760, 0.12, 'sine', 0.07); over.c.mat.uniforms.uPulse.value = 0.6; } } }
    else scan.visible = false;
  }
  // T-Helferzellen
  for (i = ths.length - 1; i >= 0; i--) { h = ths[i]; const g = h.c.g; if (h.cool > 0) h.cool -= dt;
    if (h.leave) { g.position.x += Math.sign(g.position.x || 1) * 4 * dt; if (Math.abs(g.position.x) > HW + 3) { scene.remove(g); h.c.mat.dispose(); ths.splice(i, 1); } continue; }
    if (h.home) { g.position.x += (HW - 1.9 - g.position.x) * Math.min(1, dt * 1.5); g.position.y += (-HH + 3.4 - g.position.y) * Math.min(1, dt * 1.5);
      h.ringT -= dt; if (h.ringT <= 0) { h.ringT = 2.2; ring(g.position.x, g.position.y, 0x9fffd0, 3.5); } continue; }
    h.a += (Math.random() - .5) * 1.2 * dt; g.position.x += Math.cos(h.a) * 0.9 * dt; g.position.y += Math.sin(h.a) * 0.9 * dt;
    const bx = HW - 1.4, top = HH - 2.6, bot = -HH + 1.6;
    if (g.position.x > bx && Math.cos(h.a) > 0) h.a = Math.PI - h.a; if (g.position.x < -bx && Math.cos(h.a) < 0) h.a = Math.PI - h.a;
    if (g.position.y > top && Math.sin(h.a) > 0) h.a = -h.a; if (g.position.y < bot && Math.sin(h.a) < 0) h.a = -h.a;
    if (S.phase !== 'p2' || h.cool > 0 || infoOpen) continue;
    dx = g.position.x - px; dy = g.position.y - py; d = Math.hypot(dx, dy);
    if (d < 1.75) {
      if (h.shape === S.shape) { const pts = S.tries === 0 ? 150 : S.tries === 1 ? 90 : 50; S.score += pts; floater(g.position, '+' + pts, true); bump();
        ring(g.position.x, g.position.y, 0x9fffd0, 9); burst(g.position.x, g.position.y, 30, 1.2); shock = 1; h.home = true; h.c.mat.uniforms.uPulse.value = 1;
        tone(520, 1040, 0.3, 'triangle', 0.14); setTimeout(() => tone(780, 1560, 0.3, 'triangle', 0.1), 160);
        showInfo('helfer', startP3); }
      else { S.tries++; h.cool = 1.8; h.c.mat.uniforms.uPulse.value = 1; shake = 0.25; tone(220, 150, 0.25, 'square', 0.07);
        toast('Passt nicht. Jede T-Helferzelle erkennt nur ein einziges Merkmal.');
        target.set(px - dx / (d || 1) * 2.4, py - dy / (d || 1) * 2.4); h.a = Math.atan2(dy, dx); } }
  }
  if (S.phase === 'p2' && S.pt > 24) { hintT -= dt; if (hintT <= 0) { hintT = 1.4; h = ths.find(x => x.shape === S.shape); if (h) ring(h.c.g.position.x, h.c.g.position.y, 0xffffff, 4.5); } }
  // Helfer: Fresszellen fressen freie Viren, Killerzellen prüfen befallene Zellen
  for (i = 0; i < fzs.length; i++) { h = fzs[i]; d = chase(h, viruses, 3.2, dt, o => !o.eater && !o.enter); if (h.tgt && d < 1.0) { eatVirus(h.tgt, h.c, false); h.tgt = null; } }
  for (i = 0; i < aks.length; i++) { h = aks[i]; d = chase(h, cells, 3.0, dt, o => o.st === 1); if (h.tgt && d < 0.8) { h.dw += dt; if (h.dw > 0.8) { killCell(h.tgt, false); h.tgt = null; h.dw = 0; } } }
  // Phasen
  if (S.phase === 'p1') {
    // Zwei Viren schaffen es immer in eine Zelle: Sie tauchen weit weg von der Fresszelle auf.
    if (S.sneak < 2 && S.pt > 5 + S.sneak * 4) { S.sneak++; let far = null, fd = 0;
      for (i = 0; i < cells.length; i++) { c = cells[i]; if (c.st !== 0 || c.aimed) continue; d = Math.hypot(c.x - px, c.y - py); if (d > fd) { fd = d; far = c; } }
      if (far) { far.aimed = true; const a = Math.random() * 6.283; v = spawnVirus(far.x + Math.cos(a) * 1.25, far.y + Math.sin(a) * 1.25, a + Math.PI); v.tgt = far; v.grow = 1; ring(v.g.position.x, v.g.position.y, 0xff5ad8, 3); } }
    if (((S.eaten >= 8 && S.pt > 16) || S.pt > 34) && nInf + S.burst > 0 && !infoOpen) showInfo('steckbrief', startP2);
  } else if (S.phase === 'p3') {
    if (nInf > 0 && S.role === 'killer') { S.hintK = (S.hintK || 0) + dt; if (S.hintK > 9) { S.hintK = -8; toast('Tipp: Bleib kurz auf einer Zelle stehen. So prüfst du, ob sie befallen ist.'); } }
    if (S.ak === 0 && S.pt > 20) { S.ak = 1; addAi(aks, 0xb0481a, 0xffc890, killTex[S.shape]); addAi(aks, 0xb0481a, 0xffc890, killTex[S.shape]); toast('Verstärkung: Weitere T-Killerzellen haben das Startsignal bekommen.'); tone(520, 1040, 0.3, 'square', 0.06); }
    if (S.ak === 1 && S.pt > 40) { S.ak = 2; addAi(aks, 0xb0481a, 0xffc890, killTex[S.shape]); addAi(fzs, 0x2a7ab8, 0xb8f0ff); }
    if (S.wave === 1 && spawnQ === 0 && S.pt > 20) { S.wave = 2; spawnQ = HARD ? 12 : 10; spawnT = 0.5; toast('Zweite Welle: Noch mehr Viren!'); tone(180, 90, 0.4, 'sawtooth', 0.08); shock = 0.8; }
    else if (S.wave === 2 && spawnQ === 0 && (S.pt > 46 || (S.pt > 38 && nInf === 0 && viruses.length === 0))) { S.wave = 3; spawnQ = HARD ? 11 : 9; spawnT = 0.5; toast('Letzte Welle!'); tone(180, 90, 0.4, 'sawtooth', 0.08); shock = 0.8; }
    if (S.wave === 3 && nInf === 0 && viruses.length === 0 && spawnQ === 0 && !infoOpen) { S.endT += dt;
      if (S.endT > 1.2) { S.phase = 'done'; S.saved = count(0); const bonus = S.saved * 60; S.score += bonus; scan.visible = false;
        tone(392, 1175, 0.6, 'triangle', 0.12); pushScore(false);
        INFO.win.body = INFO.win.body.replace(/<p class="bonus">.*?<\/p>/, '') + '<p class="bonus"><b>' + S.saved + ' von ' + S.total + ' Körperzellen</b> sind gesund geblieben: +' + bonus + ' Punkte.</p>';
        showInfo('win', () => { $('hud').classList.remove('on'); infoQ.length = 0; startQuiz(); }); } }
    else S.endT = 0;
  }
  pushT += dt; if (pushT > 6) { pushT = 0; pushScore(false); }
}
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - last) / 1000); last = now; const t = now / 1000; let i;
  fpsWarm += dt; fpsAcc += dt; fpsN++;
  if (fpsAcc > 2.5) { if (fpsWarm > 4 && fpsN / fpsAcc < 30 && quality > 0 && !document.hidden) lowerQuality(); fpsAcc = 0; fpsN = 0; }
  if (S && !S.paused) update(dt);
  const hot = S ? S.hot : 0; inflV += (hot - inflV) * Math.min(1, dt * 0.9);
  const beatLen = hot ? 0.7 : 0.95; beatT += dt; const pulse = Math.max(0, 1 - beatT / 0.22);
  if (beatT >= beatLen) { beatT = 0; if (S && !S.paused && S.phase !== 'done') { tone(62, 40, 0.14, 'sine', 0.16 + 0.08 * inflV); setTimeout(() => tone(52, 36, 0.12, 'sine', 0.1), 130); } }
  // Umgebung
  const flow = 1 + inflV * 2.4;
  if (wallReady) wallAdd.color.copy(wallCalm).lerp(wallInfl, inflV);
  const sw = 1 + 0.012 * Math.sin(t * 0.8) + 0.05 * inflV + 0.012 * pulse; wall.scale.set(sw, sw, 1);
  wall.position.x = -player.position.x * 0.12; wall.position.y = -player.position.y * 0.12;
  shaft.material.opacity = 0.08 + 0.03 * Math.sin(t * 1.7);
  for (i = 0; i < RBC_N; i++) { const r = rbcD[i]; r.x += r.v * flow * dt; if (r.x > 46) r.x = -46; r.rx += r.sx * dt * flow; r.ry += r.sy * dt * flow;
    const vis = i < 60 || inflV > (i - 60) / 70;
    dummy.position.set(r.x, r.y + Math.sin(t * 0.5 + i) * 0.4, vis ? r.z : 500); dummy.rotation.set(r.rx, r.ry, r.rz); dummy.scale.setScalar(r.s); dummy.updateMatrix(); rbc.setMatrixAt(i, dummy.matrix); }
  rbc.instanceMatrix.needsUpdate = true;
  for (i = 0; i < MOTES; i++) { motePos[i * 3] += (0.25 * flow) * moteV[i] * dt; motePos[i * 3 + 1] += Math.sin(t * 0.7 + i) * 0.1 * dt; if (motePos[i * 3] > 30) motePos[i * 3] = -30; }
  moteGeo.attributes.position.needsUpdate = true;
  // Spielerzelle streckt sich zum nächsten Ziel
  let dx = mvx, dy = mvy, reach = 0.2, best = 20;
  if (S && S.role === 'fress') for (i = 0; i < viruses.length; i++) { const v = viruses[i]; if (v.eater || v.enter) continue; const ex = v.g.position.x - player.position.x, ey = v.g.position.y - player.position.y, dd = ex * ex + ey * ey; if (dd < best) { best = dd; dx = ex; dy = ey; } }
  if (best < 20) { const L = Math.sqrt(best) || 1; dx /= L; dy /= L; reach = Math.max(0.2, 1.1 - L / 4.4); }
  const pu = P.mat.uniforms; pu.uTime.value = t; pu.uDir.value.set(dx, dy, 0); pu.uReach.value += (reach - pu.uReach.value) * Math.min(1, dt * 8); pu.uPulse.value *= Math.pow(0.02, dt);
  P.nuc.position.x = -0.18 + Math.sin(t * 1.3) * 0.06; glow.intensity = 1.6 + 1.4 * pu.uPulse.value;
  pBadge.material.rotation = Math.sin(t * 1.2) * 0.12;
  // Körperzellen: gesund, befallen, Selbstabbau (Apoptose) oder von Viren zerstört
  for (i = cells.length - 1; i >= 0; i--) { const c = cells[i], u = c.c.mat.uniforms; u.uTime.value = t * 0.6 + c.seed;
    if (c.st === 0) u.uPulse.value *= Math.pow(0.02, dt);
    else if (c.st === 1) { const k = Math.min(1, c.inf * 1.3); u.uInner.value.copy(hI).lerp(sI, k); u.uRim.value.copy(hR).lerp(sR, k);
      u.uPulse.value = c.inf * 0.4 * Math.max(0, Math.sin(t * (3 + 9 * c.inf) + c.seed)); c.mk.material.opacity = Math.min(1, 0.2 + c.inf * 3); c.mk.scale.setScalar(0.94 + 0.08 * Math.min(1, c.inf * 2)); }
    else if (c.st === 2) { c.kt += dt / 1.1; c.c.g.scale.setScalar(BODY_R * Math.max(0.05, 1 - 0.8 * c.kt)); u.uWobble.value = 0.35 + 3.2 * c.kt; u.uFade.value = Math.max(0, 1 - c.kt * c.kt); u.uPulse.value = 0;
      u.uInner.value.lerp(sR, dt * 2); c.mk.material.opacity = Math.max(0, 1 - c.kt * 1.6);
      if (Math.random() < dt * 16) burst(c.x + (Math.random() - .5) * 1.6, c.y + (Math.random() - .5) * 1.6, 1, 0.22);
      if (c.kt >= 1) { dropCell(c); cells.splice(i, 1); } }
    else { c.kt += dt / 0.45; c.c.g.scale.setScalar(BODY_R * (1 + 0.6 * c.kt)); u.uFade.value = Math.max(0, 1 - c.kt); c.mk.material.opacity = Math.max(0, 1 - c.kt * 2); if (c.kt >= 1) { dropCell(c); cells.splice(i, 1); } } }
  const others = ths.concat(fzs, aks);
  for (i = 0; i < others.length; i++) { const h = others[i], u = h.c.mat.uniforms; u.uTime.value = t; u.uPulse.value *= Math.pow(0.02, dt); if (h.dx !== undefined) { u.uDir.value.set(h.dx, h.dy, 0); u.uReach.value = h.near < 3.5 ? 0.8 : 0.2; } }
  virusMat.uniforms.uTime.value = t;
  // Partikel und Ringe
  for (i = 0; i < PN; i++) if (pLife[i] > 0) { pLife[i] -= dt; pPos[i * 3] += pVel[i * 3] * dt; pPos[i * 3 + 1] += pVel[i * 3 + 1] * dt; pPos[i * 3 + 2] += pVel[i * 3 + 2] * dt; pVel[i * 3] *= 0.96; pVel[i * 3 + 1] *= 0.96; if (pLife[i] <= 0) pPos[i * 3 + 2] = 999; }
  pGeo.attributes.position.needsUpdate = true;
  for (i = 0; i < rings.length; i++) { const r = rings[i]; if (!r.s.visible) continue; r.t += dt / 0.45; if (r.t >= 1) { r.s.visible = false; continue; } const s = 0.6 + r.max * (1 - Math.pow(1 - r.t, 2)); r.s.scale.set(s, s, 1); r.s.material.opacity = 0.9 * (1 - r.t); }
  // Kamera
  shake *= Math.pow(0.004, dt); shock *= Math.pow(0.03, dt);
  camera.position.x += (player.position.x * 0.06 - camera.position.x) * Math.min(1, dt * 3) + (Math.random() - .5) * shake;
  camera.position.y += (player.position.y * 0.06 - camera.position.y) * Math.min(1, dt * 3) + (Math.random() - .5) * shake;
  camera.position.z = CAMZ * camK - 0.4 * inflV + 0.15 * Math.sin(t * 0.6);
  camera.lookAt(camera.position.x * 0.6, camera.position.y * 0.6, 0);
  hudT += dt; if (S && hudT > 0.1) { hudT = 0; hud(); }
  GU.uTime.value = t; GU.uHeat.value = 0; GU.uInflame.value = inflV * 0.6; GU.uShock.value = shock; GU.uPulse.value = pulse;
  if (bloom) bloom.strength = 0.85 + 0.1 * inflV;
  if (quality > 0 && composer) composer.render(); else renderer.render(scene, camera);
}
window.AbwehrGame = { pause: on => { if (!S || S.phase === 'done' || infoOpen || !$('hud').classList.contains('on')) return false; S.paused = !!on; return true; } };
// Ruhezustand hinter dem Startbild
S = blank(); layout(); S.total = cells.length;
for (let i = 0; i < 5; i++) { const v = spawnVirus((Math.random() * 2 - 1) * 7, (Math.random() * 2 - 1) * 4.5, Math.random() * 6.283); v.seek = 1e9; v.g.scale.setScalar(1.3); }
requestAnimationFrame(frame);
})();
