// Abwehr · Mission 4: Die Antikörper (spezifische Abwehr, Teil 2: B-Zellen, Plasmazellen, Antikörper)
(function () {
'use strict';
const $ = id => document.getElementById(id);
const NET = window.AbwehrNet, PROG = window.AbwehrProgress, MID = 'm4', RANK_MID = 2100, RANK_HI = 2900;
const KEY = 'abwehr-m4';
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

wallCalm.setHex(0x3a2a52); wallInfl.setHex(0x6a2a5c);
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

// Antikörper: Y-Form. Auf den B-Zellen zeigt die Form an den Spitzen, zu welchem Antigen sie passen.
function drawY(g, s, col, w) { const c = s / 2; g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(c, s * 0.9); g.lineTo(c, s * 0.52); g.lineTo(s * 0.2, s * 0.14); g.moveTo(c, s * 0.52); g.lineTo(s * 0.8, s * 0.14); g.stroke(); }
const yTex = canvasTex(64, (g, s) => { g.shadowColor = '#ffe27a'; g.shadowBlur = 6; drawY(g, s, '#fff2b0', 9); });
const abTex = [0, 1, 2, 3, 4].map(i => canvasTex(160, (g, s) => { const c = s / 2; g.fillStyle = 'rgba(20,10,40,.85)'; g.beginPath(); g.arc(c, c, s * 0.48, 0, 6.283); g.fill();
  g.strokeStyle = '#ffe27a'; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(c, s * 0.9); g.lineTo(c, s * 0.62); g.lineTo(s * 0.29, s * 0.4); g.moveTo(c, s * 0.62); g.lineTo(s * 0.71, s * 0.4); g.stroke();
  [0.29, 0.71].forEach(x => { g.save(); g.translate(s * x - c * 0.46, s * 0.25 - c * 0.46); g.scale(0.46, 0.46); shapePath(g, i, s); g.restore(); g.lineWidth = 5; g.lineJoin = 'round'; g.strokeStyle = '#fff6c8'; g.stroke(); }); }));
const AN = 200, aGeo = new THREE.BufferGeometry(), aPos = new Float32Array(AN * 3), aVel = new Float32Array(AN * 2), aLife = new Float32Array(AN); let aIdx = 0, emitA = 0, emitT = 0;
for (let i = 0; i < AN; i++) aPos[i * 3 + 2] = 999;
aGeo.setAttribute('position', new THREE.BufferAttribute(aPos, 3));
const aPts = new THREE.Points(aGeo, new THREE.PointsMaterial({ map: yTex, color: 0xffffff, size: 0.62, transparent: true, depthWrite: false })); aPts.frustumCulled = false; aPts.renderOrder = 4; scene.add(aPts);
// Antikörper strömen von der Plasmazelle aus: rundum oder gebündelt in die Richtung ang
function emit(x, y, dt, ang) { emitT += dt * 16; while (emitT >= 1) { emitT -= 1; emitA += 2.39996; const j = aIdx, a = ang === undefined ? emitA : ang + (Math.random() - .5) * 0.7; aIdx = (aIdx + 1) % AN;
  aPos[j * 3] = x + Math.cos(a) * 1.1; aPos[j * 3 + 1] = y + Math.sin(a) * 1.1; aPos[j * 3 + 2] = 0.3; aVel[j * 2] = Math.cos(a) * 5.5; aVel[j * 2 + 1] = Math.sin(a) * 5.5; aLife[j] = 3.4; } }
function clearAb() { for (let i = 0; i < AN; i++) { aLife[i] = 0; aPos[i * 3 + 2] = 999; } aGeo.attributes.position.needsUpdate = true; }


/* ---------- Spielzustand ---------- */
let S, cells = [], viruses = [], bacts = [], ths = [], fzs = [], aks = [], spawnQ = 0, spawnT = 0, bactQ = 0, shake = 0, shock = 0, beatT = 0, pushT = 0, noteT = 0, hintT = 0, plasmaAi = null;
const target = new THREE.Vector2(0, -2);
const PHASES = {
  p1: { label: 'Teil 1 von 3', obj: 'Finde die B-Zelle mit der gleichen Form wie deine.', title: 'Die passende B-Zelle', inc: 30 },
  p2: { label: 'Teil 2 von 3', obj: 'Ziele mit dem Finger auf die Viren. Dorthin fliegen die Antikörper.', title: 'Antikörper-Fabrik', inc: 16 },
  p3: { label: 'Teil 3 von 3', obj: 'Friss die blockierten Viren. Klumpen bringen viele Punkte!', title: 'Aufräumen!', inc: 16 }
};
function blank() { return { phase: 'p1', pt: 0, score: 0, eaten: 0, killed: 0, mine: 0, marked: 0, burst: 0, combo: 0, lastHit: -9, win: 1.4, paused: true, quizErr: 0, t: 0, role: 'helfer', shape: Math.floor(Math.random() * 5), tries: 0, total: 0, saved: 0, hot: 0.4, endT: 0, sawBurst: false, wave: 1, sawNo: false, sawMark: false, aimed: false }; }
function clearScene() {
  cells.forEach(dropCell); viruses.concat(bacts).forEach(v => scene.remove(v.g)); ths.concat(fzs, aks).forEach(h => { scene.remove(h.c.g); h.c.mat.dispose(); });
  if (plasmaAi) { scene.remove(plasmaAi.c.g); plasmaAi.c.mat.dispose(); plasmaAi = null; }
  cells = []; viruses = []; bacts = []; ths = []; fzs = []; aks = []; clearAb();
}
const ROLES = {
  helfer: { n: 'T-Helferzelle', sub: 'Berühre die B-Zelle mit der gleichen Form.', inner: 0x1c7a60, rimc: 0x9fffd0, glow: 0x7fffc0, sc: 1.1 },
  plasma: { n: 'Plasmazelle', sub: 'Sie bleibt an ihrem Platz. Tippe dorthin, wo Viren sind.', inner: 0x9a6a14, rimc: 0xfff0a0, glow: 0xffe27a, sc: 1.5 },
  fress: { n: 'Fresszelle', sub: 'Berühre blockierte Viren, um sie zu fressen.', inner: 0x1f6fb0, rimc: 0x9fe8ff, glow: 0x7fe3ff, sc: 1.3 }
};
function setRole(r) {
  S.role = r; const R = ROLES[r], u = P.mat.uniforms; u.uInner.value.setHex(R.inner); u.uRim.value.setHex(R.rimc); glow.color.setHex(R.glow); player.scale.setScalar(R.sc); P.r = R.sc;
  $('role-n').textContent = R.n; $('role-sub').textContent = R.sub;
  pBadge.visible = r !== 'fress'; pBadge.material.map = r === 'plasma' ? abTex[S.shape] : recTex[S.shape]; P.nuc.visible = r === 'fress';
}
function reset() {
  clearScene(); S = blank(); layout(); S.total = cells.length;
  player.position.set(0, -2, 0); player.visible = true; target.set(0, -2); setRole('helfer');
  setPhase('p1'); spawnQ = Q(5); spawnT = 1; hud();
  const order = [0, 1, 2, 3, 4].sort(() => Math.random() - .5); order.forEach((sh, i) => addB(i, sh)); hintT = 0;
  addAi(aks, 0xb0481a, 0xffc890, killTex[S.shape]);
}
function setPhase(p) {
  S.phase = p; S.pt = 0; $('phase-label').textContent = PHASES[p].label; $('objective').textContent = PHASES[p].obj;
  const b = $('banner'); b.firstElementChild.textContent = PHASES[p].label; b.lastElementChild.textContent = PHASES[p].title;
  b.classList.remove('on'); void b.offsetWidth; b.classList.add('on'); $('toast').classList.remove('on');
}
function addB(i, shape) {
  const c = makeCell(1.0, cellGeoLow, 0x5a3aa8, 0xd0b8ff), side = i % 2 ? 1 : -1; c.nuc.visible = false;
  c.g.position.set(side * (HW + 2 + i * 0.7), (Math.random() * 2 - 1) * (HH - 3.5), 0.2); c.g.add(badge(abTex[shape], 1.35)); scene.add(c.g);
  ths.push({ c: c, shape: shape, a: (side > 0 ? Math.PI : 0) + (Math.random() - .5) * 0.8, cool: 0, leave: false });
}
function spawnBact() {
  const g = new THREE.Group(), body = new THREE.Mesh(bactGeo, bactMat), f1 = new THREE.Mesh(flagGeo, flagMat); f1.position.y = -0.55; g.add(body, f1);
  const left = Math.random() < .5; g.position.set(left ? -HW - 0.8 : HW + 0.8, (Math.random() * 2 - 1) * (HH - 3), 0.2); scene.add(g);
  bacts.push({ g: g, a: (left ? 0 : Math.PI) + (Math.random() - .5), eater: null, et: 0, off: null, claimed: null });
}
function eatVirus(v, cell, isPlayer) {
  v.eater = cell; v.et = 0; v.off = new THREE.Vector2((Math.random() - .5) * 0.9, (Math.random() - .5) * 0.9);
  const x = v.g.position.x, y = v.g.position.y; cell.mat.uniforms.uPulse.value = 1;
  if (isPlayer) { const combo = comboUp(1.6), pts = (v.marked ? 30 : 10) * combo; S.score += pts; S.eaten++;
    floater(v.g.position, '+' + pts, combo >= 3); gulp(combo); shake = Math.min(0.3, shake + 0.07); shock = Math.min(1, shock + 0.2);
    ring(x, y, v.marked ? 0xffe27a : 0xff8ae6, 3 + combo * 0.5); burst(x, y, 10 + combo * 2, 1); bump();
  } else { ring(x, y, 0x9fe8ff, 2.2); burst(x, y, 6, 0.7); }
}
function mark(v) {
  v.marked = true; v.tgt = null; S.marked++; S.score += 15; bump(); ring(v.g.position.x, v.g.position.y, 0xffe27a, 3.2); tone(880, 1320, 0.1, 'triangle', 0.07);
  for (let k = 0; k < 3; k++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: yTex, transparent: true, depthWrite: false })); const a = k * 2.094 + Math.random();
    sp.position.set(Math.cos(a) * 0.5, Math.sin(a) * 0.5, 0.12); sp.scale.set(0.34, 0.34, 1); sp.userData.a = a; v.g.add(sp); (v.abs = v.abs || []).push(sp); }
  v.g.rotation.set(0, 0, 0);
  floater(v.g.position, 'blockiert +15', false);
  if (!S.sawMark && S.marked >= 5) { S.sawMark = true; showInfo('schloss'); }
}
function startP2(b) {
  setPhase('p2'); if (b) { player.position.set(Math.max(-HW + 4, Math.min(HW - 4, b.c.g.position.x)) * 0.5, Math.max(-HH + 4, Math.min(HH - 4, b.c.g.position.y)) * 0.5, 0); target.set(player.position.x, player.position.y); scene.remove(b.c.g); b.c.mat.dispose(); ths.splice(ths.indexOf(b), 1); }
  ths.forEach(h => { h.leave = true; }); setRole('plasma'); shock = 1; spawnQ = Q(10); spawnT = 1; bactQ = 3; S.hot = 0.6; S.aimed = false;
  viruses.forEach(v => { if (!v.tgt) v.seek = 5 + Math.random() * 5; });
  addAi(fzs, 0x2a7ab8, 0xb8f0ff); fzs[fzs.length - 1].kind = 'b'; addAi(fzs, 0x2a7ab8, 0xb8f0ff);
}
function startP3() {
  setPhase('p3'); const x = player.position.x, y = player.position.y;
  const c = makeCell(1.5, cellGeoLow, 0x9a6a14, 0xfff0a0); c.nuc.visible = false; c.g.position.set(x, y, 0.1); c.g.add(badge(abTex[S.shape], 0.9)); scene.add(c.g); plasmaAi = { c: c };
  setRole('fress'); player.position.set(x, -HH - 2, 0); target.set(x, y - 2.5); ring(x, -HH + 1, 0x9fe8ff, 5); shock = 1; spawnQ = Q(14); spawnT = 0.8; S.wave = 3;
}

function dropCell(c) { scene.remove(c.c.g); c.c.mat.dispose(); c.mk.material.dispose(); }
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
function count(st) { let n = 0; for (let i = 0; i < cells.length; i++) if (cells[i].st === st) n++; return n; }
function spawnVirus(x, y, a) {
  const m = new THREE.Mesh(virusGeo, virusMat); m.position.set(x, y, 0.15); m.scale.setScalar(0.01); scene.add(m);
  const v = { g: m, a: a, seek: 2.5 + Math.random() * 3, tgt: null, eater: null, enter: null, et: 0, grow: 0, seed: Math.random() * 10, off: null, claimed: null }; v.seek = 7 + Math.random() * 6; viruses.push(v); return v;
}
function spawnEdge() { const e = Math.random();
  if (e < 0.5) spawnVirus((Math.random() * 2 - 1) * (HW - 2), HH + 0.8, -Math.PI / 2 + (Math.random() - .5));
  else if (e < 0.75) spawnVirus(-HW - 0.8, (Math.random() * 2 - 1) * (HH - 2), (Math.random() - .5));
  else spawnVirus(HW + 0.8, (Math.random() * 2 - 1) * (HH - 2), Math.PI + (Math.random() - .5)); }
function bump() { const sc = $('score'); sc.classList.remove('bump'); void sc.offsetWidth; sc.classList.add('bump'); }
function comboUp(win) { const combo = (S.t - S.lastHit < win) ? Math.min(S.combo + 1, 5) : 1; S.combo = combo; S.lastHit = S.t; S.win = win;
  if (combo >= 2) { const c = $('combo'); c.textContent = 'Serie ×' + combo; c.classList.add('on'); } return combo; }
function infect(c) { c.st = 1; c.inf = 0; c.mk.visible = true; ring(c.x, c.y, 0xff5ad8, 4.5); tone(180, 90, 0.3, 'sawtooth', 0.06); }
function burstCell(c) {
  c.st = 3; c.kt = 0; S.burst++; const n = S.phase === 'p3' ? 3 : 2;
  for (let i = 0; i < n; i++) if (viruses.length < 34) { const a = Math.random() * 6.283, v = spawnVirus(c.x + Math.cos(a) * 0.6, c.y + Math.sin(a) * 0.6, a); v.seek = 3 + Math.random() * 4; }
  ring(c.x, c.y, 0xff5ad8, 8); burst(c.x, c.y, 26, 1.2); shake = 0.45; shock = 1; tone(140, 50, 0.5, 'sawtooth', 0.12);
  if (!S.sawBurst) { S.sawBurst = true; toast('Eine befallene Zelle ist abgestorben. Neue Viren sind frei!'); }
}
function killCell(c, byPlayer) {
  c.st = 2; c.kt = 0; S.killed++; ring(c.x, c.y, 0xffb060, 5); tone(500, 120, 0.35, 'triangle', 0.13);
  if (byPlayer) { const combo = comboUp(5), pts = (c.inf < 0.5 ? 40 : 25) * combo; S.score += pts; S.mine++;
    floater(c.c.g.position, '+' + pts, combo >= 3); shake = 0.28; shock = 0.6; bump(); P.mat.uniforms.uPulse.value = 1; }
}
function floater(pos, text, big) {
  const v = new THREE.Vector3(pos.x, pos.y, pos.z || 0).project(camera);
  const el = document.createElement('div'); el.className = 'float' + (big ? ' big' : ''); el.textContent = text;
  el.style.left = ((v.x + 1) / 2 * window.innerWidth) + 'px'; el.style.top = ((1 - v.y) / 2 * window.innerHeight) + 'px';
  $('fx').appendChild(el); setTimeout(() => el.remove(), 950);
}
function addAi(list, inner, rimCol, tex) {
  const c = makeCell(0.95, cellGeoLow, inner, rimCol), side = Math.random() < .5 ? -1 : 1;
  c.g.position.set(side * (HW + 2.5), (Math.random() * 2 - 1) * (HH - 2), 0.1); if (tex) { c.nuc.visible = false; c.g.add(badge(tex, 1.1)); } scene.add(c.g);
  list.push({ c: c, tgt: null, dx: -side, dy: 0, near: 9, dw: 0 });
}

/* ---------- HUD ---------- */
let toastT = null;
function toast(msg) { const t = $('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), Math.max(4200, 1800 + msg.length * 115)); }
function freeN() { let n = 0; for (let i = 0; i < viruses.length; i++) if (!viruses[i].marked && !viruses[i].eater) n++; return n; }
function markedN() { let n = 0; for (let i = 0; i < viruses.length; i++) if (viruses[i].marked && !viruses[i].eater) n++; return n; }
function hud() {
  const fr = freeN(), mk = markedN(), ok = count(0), tot = S.total || 1;
  $('score').textContent = S.score; $('free-n').textContent = fr; $('m-free').firstElementChild.style.width = Math.min(100, fr / 14 * 100) + '%';
  $('mk-n').textContent = mk; $('ok-n').textContent = ok + ' von ' + S.total; $('m-ok').firstElementChild.style.width = (ok / tot * 100) + '%';
  if (S.t - S.lastHit > S.win) $('combo').classList.remove('on');
}


/* ---------- Wissenstafeln ---------- */
const INFO = {
  plasma: { img: 'm4-plasma.svg', eyebrow: 'Treffer', title: 'Aus der B-Zelle werden Plasmazellen',
    body: '<ul><li>Die passende B-Zelle hat das Virus selbst erkannt. Deine T-Helferzelle gibt ihr das Startsignal.</li><li>Die B-Zelle teilt sich viele Male. Aus den meisten werden <b>Plasmazellen</b>: Fabriken für Antikörper.</li></ul><p><b>Dein Auftrag:</b> Die Plasmazelle bleibt an ihrem Platz. Ziele mit dem Finger auf die Viren. Dorthin fliegen ihre Antikörper.</p>',
    merk: 'Plasmazellen stellen Antikörper her.' },
  schloss: { img: 'm4-antikoerper.svg', eyebrow: 'Das hast du gerade gemacht', title: 'Schlüssel und Schloss',
    body: '<ul><li>Antikörper sehen aus wie ein Y. Die Spitzen der beiden Arme passen genau auf das Antigen dieses Virus.</li><li>Zu anderen Erregern passen sie nicht. Probier es an den grünen Bakterien aus.</li><li>Im Körper verteilen Blut und Gewebeflüssigkeit die Antikörper überallhin.</li></ul><p class="dim"><b>Achtung, Maßstab:</b> Antikörper sind keine Zellen. Es sind winzige Eiweißteilchen, viel kleiner als ein Virus. Im Spiel sind Antikörper, Viren und Bakterien stark vergrößert.</p>',
    merk: 'Ein Antikörper passt nur zu einem einzigen Antigen: Schlüssel-Schloss-Prinzip.' },
  klumpen: { img: 'm4-klumpen.svg', eyebrow: 'Geschafft', title: 'Antikörper machen Viren unschädlich',
    body: '<ul><li>Antikörper heften sich an die Viren. Sie besetzen die Stellen, mit denen das Virus an Zellen andockt. Blockierte Viren können nicht mehr in Zellen eindringen.</li><li>Ein Antikörper hat zwei Arme. So kann er zwei Viren verbinden. Viele Antikörper verbinden viele Viren zu einem Klumpen.</li><li>Fresszellen erkennen die Klumpen sofort und fressen sie.</li></ul><p><b>Dein Auftrag:</b> Du bist jetzt wieder die Fresszelle. Friss die blockierten Viren. Klumpen bringen besonders viele Punkte.</p>',
    merk: 'Antikörper töten nicht selbst. Sie blockieren und markieren.' },
  win: { img: null, eyebrow: 'Infektion besiegt', title: 'Das war die spezifische Abwehr, Teil 2',
    body: '<p class="lead">T-Killerzellen zerstören befallene Zellen. Antikörper fangen freie Viren. <b>Beides zusammen</b> besiegt die Infektion.</p><p class="lead">Ein Teil der Abwehrzellen bleibt danach als <b>Gedächtniszellen</b> im Körper. Sie merken sich den Steckbrief dieses Virus.</p>',
    merk: 'Plasmazellen bauen Antikörper. Antikörper blockieren Erreger.' }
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
$('info-read').addEventListener('click', function () { if (!infoOpen) return; playClip('m4-' + infoOpen.key, this, $('info-title').textContent + '. ' + $('info-body').textContent + ' Merke: ' + INFO[infoOpen.key].merk); });
$('intro-read').addEventListener('click', function () { playClip('m4-intro', this, $('intro-text').textContent); });

/* ---------- Quiz ---------- */
const QUIZ = [
  { q: 'Welche Zelle baut die Antikörper?', a: ['Die Plasmazelle', 'Die T-Killerzelle', 'Die Fresszelle'],
    hint: 'Was ist aus der B-Zelle geworden?', ok: 'Genau. Die Plasmazelle ist eine Antikörper-Fabrik.' },
  { q: 'Was bedeutet das Schlüssel-Schloss-Prinzip?', a: ['Ein Antikörper passt nur zu einem bestimmten Antigen.', 'Ein Antikörper passt zu den Antigenen aller Erreger.', 'Eine Plasmazelle passt nur zu einer bestimmten B-Zelle.'],
    hint: 'Denk an die grünen Bakterien: Blieben deine Antikörper an ihnen hängen?', ok: 'Richtig. Nur der passende Schlüssel öffnet das Schloss.' },
  { q: 'Was machen Antikörper mit Viren?', a: ['Sie blockieren sie und verbinden sie zu Klumpen.', 'Sie fressen sie auf und verdauen sie.', 'Sie stechen Löcher in ihre Oberfläche.'],
    hint: 'Was ist mit den Viren passiert, die von Antikörpern getroffen wurden?', ok: 'Stimmt. Blockierte Viren können keine Zellen mehr befallen.' },
  { q: 'Wer beseitigt die verklumpten Viren am Ende?', a: ['Die Fresszellen', 'Die Antikörper selbst', 'Die roten Blutkörperchen'],
    hint: 'Welche Zelle hast du im letzten Teil gesteuert?', ok: 'Genau. Die Fresszellen räumen auf.' },
  { q: 'Warum blieben die Antikörper nicht an den grünen Bakterien hängen?', a: ['Weil sie nur zum Antigen dieses Virus passen.', 'Weil Bakterien zu schnell sind.', 'Weil Bakterien keine Krankheitserreger sind.'],
    hint: 'Schlüssel und Schloss: Passt jeder Schlüssel in jedes Schloss?', ok: 'Richtig. Für die Bakterien bräuchte es andere Antikörper.' }
];

const QUIZ2 = [
  { q: 'Was ist der Unterschied zwischen Antigen und Antikörper?', a: ['Das Antigen gehört zum Erreger. Den Antikörper baut dein Körper.', 'Beides sind Abwehrstoffe deines Körpers.', 'Das Antigen baut dein Körper. Der Antikörper gehört zum Erreger.'],
    hint: 'Antigen: Erkennungsmerkmal des Erregers. Wer baut die Antikörper?', ok: 'Genau. Antikörper passen auf das Antigen wie ein Schlüssel ins Schloss.' },
  { q: 'Antikörper gegen Grippeviren treffen auf ein Masernvirus. Was passiert?', a: ['Nichts. Sie passen nicht zu seinem Antigen.', 'Sie blockieren es genauso.', 'Sie verwandeln sich in passende Antikörper.'],
    hint: 'Was ist passiert, als deine Antikörper die Bakterien getroffen haben?', ok: 'Richtig. Schlüssel-Schloss-Prinzip.' },
  { q: 'Warum kann ein blockiertes Virus keine Zelle mehr befallen?', a: ['Die Antikörper besetzen die Stellen, mit denen es an der Zelle andockt.', 'Die Antikörper haben es aufgefressen.', 'Die Antikörper haben es vergiftet.'],
    hint: 'Antikörper töten nicht selbst. Wo sitzen sie auf dem Virus?', ok: 'Stimmt. Ohne freie Andockstellen kommt das Virus nicht in die Zelle.' },
  { q: 'Wie kommen die Antikörper im Körper zu den Viren?', a: ['Blut und Gewebeflüssigkeit verteilen sie überallhin.', 'Die Plasmazelle bringt jeden Antikörper einzeln hin.', 'Die Fresszellen tragen sie zu den Viren.'],
    hint: 'Die Plasmazelle bleibt an ihrem Platz.', ok: 'Genau. Die Plasmazelle bleibt, die Antikörper werden verteilt.' },
  { q: 'Wer bekämpft Viren, die schon in Körperzellen stecken?', a: ['Die T-Killerzellen', 'Die Antikörper', 'Die Plasmazellen'],
    hint: 'Antikörper kommen nur an freie Viren heran. Denk an Mission 3.', ok: 'Richtig. Antikörper und T-Killerzellen ergänzen sich.' }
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
$('q-read').addEventListener('click', function () { playClip((HARD ? 'pro-' : '') + 'm4-q' + (qi + 1), this, QZ()[qi].q); });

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
  $('r-score').textContent = S.score; $('r-kill').textContent = S.marked; $('r-ok').textContent = S.saved + ' von ' + S.total;
  const glanz = stars === 3; document.querySelectorAll('.card').forEach(c => c.classList.toggle('glanz', glanz));
  $('r-cards-line').innerHTML = glanz ? '<b>Neue Sammelkarten, als Glanzkarten!</b> Du hast alle Fragen sofort gewusst.' : '<b>Neue Sammelkarten.</b> Glanzkarten gibt es, wenn du alle Fragen beim ersten Versuch schaffst.';
  $('r-eyebrow').textContent = (saved.best && S.score > saved.best) ? 'Mission 4 geschafft · Neuer Rekord' : 'Mission 4 geschafft'; if (HARD) $('r-eyebrow').textContent += ' · Profi-Runde';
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
function digest(list, i, dt) { const v = list[i]; v.et += dt; const eg = v.eater.g, k = Math.min(1, v.et / 0.3), r = v.eater.r * 0.45;
  v.g.position.x += (eg.position.x + v.off.x * r * k - v.g.position.x) * Math.min(1, dt * 12); v.g.position.y += (eg.position.y + v.off.y * r * k - v.g.position.y) * Math.min(1, dt * 12);
  v.g.scale.setScalar(Math.max(0.01, 0.8 * (1 - v.et / 1.2))); v.g.rotation.z += dt * 5;
  if (v.et > 1.2 || !eg.parent) { scene.remove(v.g); list.splice(i, 1); } }
function update(dt) {
  if (S.phase === 'done') return;
  S.t += dt; S.pt += dt; noteT -= dt; const VS = HARD ? 1.3 : 1, inc = PHASES[S.phase].inc * (HARD ? 0.8 : 1); let i, j, v, c, h, dx, dy, d;
  if (spawnQ > 0) { spawnT -= dt; if (spawnT <= 0) { spawnEdge(); spawnQ--; spawnT = S.phase === 'p1' ? 2.5 : 1.1; if (bactQ > 0 && spawnQ % 3 === 0) { spawnBact(); bactQ--; } } }
  // Spieler
  dx = target.x - player.position.x; dy = target.y - player.position.y; d = Math.hypot(dx, dy);
  if (d > 0.02 && S.role !== 'plasma') { const sp = Math.min(d * 6, 8.5); player.position.x += dx / d * sp * dt; player.position.y += dy / d * sp * dt; if (d > 0.3) { mvx = dx / d; mvy = dy / d; } }
  const px = player.position.x, py = player.position.y, nInf = count(1);
  // Antikörper ausschütten
  if (S.role === 'plasma') { if (d > 1.2) S.aimed = true; emit(px, py, dt, S.aimed && d > 1.2 ? Math.atan2(dy, dx) : undefined); }
  if (plasmaAi) { const g = plasmaAi.c.g; let best = 1e9, bv = null; for (i = 0; i < viruses.length; i++) { v = viruses[i]; if (v.marked || v.eater || v.enter) continue; d = Math.hypot(v.g.position.x - g.position.x, v.g.position.y - g.position.y); if (d < best) { best = d; bv = v; } }
    emit(g.position.x, g.position.y, dt, bv ? Math.atan2(bv.g.position.y - g.position.y, bv.g.position.x - g.position.x) : undefined); }
  for (i = 0; i < AN; i++) { if (aLife[i] <= 0) continue; aLife[i] -= dt; const ax = aPos[i * 3] += aVel[i * 2] * dt, ay = aPos[i * 3 + 1] += aVel[i * 2 + 1] * dt; let hit = aLife[i] <= 0;
    if (!hit) for (j = 0; j < viruses.length; j++) { v = viruses[j]; if (v.marked || v.eater || v.enter) continue; dx = v.g.position.x - ax; dy = v.g.position.y - ay;
      if (dx * dx + dy * dy < 0.3) { hit = true; v.ab = (v.ab || 0) + 1; if (v.ab >= 2) mark(v); else burst(ax, ay, 2, 0.3); break; } }
    if (!hit) for (j = 0; j < bacts.length; j++) { v = bacts[j]; if (v.eater) continue; dx = v.g.position.x - ax; dy = v.g.position.y - ay;
      if (dx * dx + dy * dy < 0.35) { aVel[i * 2] *= -0.7; aVel[i * 2 + 1] *= -0.7; aPos[i * 3] -= dx * 0.6; aPos[i * 3 + 1] -= dy * 0.6;
        if (!S.sawNo) { S.sawNo = true; toast('Passt nicht: Diese Antikörper passen nur zu deinem Virus, nicht zu Bakterien.'); tone(220, 150, 0.2, 'square', 0.06); } break; } }
    if (hit) { aLife[i] = 0; aPos[i * 3 + 2] = 999; } }
  aGeo.attributes.position.needsUpdate = true;
  // Viren
  for (i = viruses.length - 1; i >= 0; i--) {
    v = viruses[i];
    if (v.eater) { digest(viruses, i, dt); continue; }
    if (v.enter) { v.et += dt; c = v.enter; v.g.position.x += (c.x - v.g.position.x) * Math.min(1, dt * 5); v.g.position.y += (c.y - v.g.position.y) * Math.min(1, dt * 5); v.g.position.z = -0.6;
      v.g.scale.setScalar(Math.max(0.01, 0.9 * (1 - v.et / 0.7)));
      if (v.et > 0.7) { scene.remove(v.g); viruses.splice(i, 1); if (c.st === 0) infect(c); } continue; }
    if (v.grow < 1) v.grow = Math.min(1, v.grow + dt * 1.6);
    v.g.scale.setScalar(0.9 * v.grow); if (v.marked) {            // blockiert: dreht sich nur noch in der Bildebene, damit die Antikörper immer mit den Armspitzen zum Virus zeigen
      v.g.rotation.z += dt * 0.35; if (v.abs) for (let q = 0; q < v.abs.length; q++) v.abs[q].material.rotation = v.abs[q].userData.a + v.g.rotation.z + Math.PI / 2;
    } else { v.g.rotation.x += dt * 1.1; v.g.rotation.y += dt * 1.6; }
    let speed = 1.25 * VS;
    if (v.marked) {            // blockiert: langsam, sucht andere blockierte Viren und verklumpt
      speed = 0.4; let best = 9, bo = null; for (j = 0; j < viruses.length; j++) { const o = viruses[j]; if (o === v || !o.marked || o.eater) continue; d = Math.hypot(o.g.position.x - v.g.position.x, o.g.position.y - v.g.position.y); if (d < best) { best = d; bo = o; } }
      if (bo && best < 3.2) { if (best > 0.55) { v.a = Math.atan2(bo.g.position.y - v.g.position.y, bo.g.position.x - v.g.position.x); speed = 0.9; } else speed = 0.1; }
      else v.a += (Math.random() - .5) * 2 * dt;
    } else {
      v.seek -= dt;
      if (v.tgt && v.tgt.st !== 0) { v.tgt = null; v.seek = 1 + Math.random() * 2; }
      if (!v.tgt && v.seek <= 0) { if (S.phase === 'p1' && nInf >= 1) v.seek = 5;
        else { let best = 1e9, pick = null; for (j = 0; j < cells.length; j++) { c = cells[j]; if (c.st !== 0) continue; d = Math.hypot(c.x - v.g.position.x, c.y - v.g.position.y) * (0.6 + Math.random() * 0.8); if (d < best) { best = d; pick = c; } } v.tgt = pick; if (!pick) v.seek = 3; } }
      if (v.tgt) { const ta = Math.atan2(v.tgt.y - v.g.position.y, v.tgt.x - v.g.position.x); let da = ta - v.a; da = Math.atan2(Math.sin(da), Math.cos(da)); v.a += da * Math.min(1, dt * 3.5); speed = 1.6 * VS;
        if (Math.hypot(v.tgt.x - v.g.position.x, v.tgt.y - v.g.position.y) < 0.95) { v.enter = v.tgt; v.et = 0; continue; } }
      else v.a += (Math.random() - .5) * 2.6 * dt;
    }
    v.g.position.x += Math.cos(v.a) * speed * dt; v.g.position.y += Math.sin(v.a) * speed * dt;
    const bx = HW - 0.6, by = HH - 0.6;
    if (v.g.position.x > bx && Math.cos(v.a) > 0) v.a = Math.PI - v.a; if (v.g.position.x < -bx && Math.cos(v.a) < 0) v.a = Math.PI - v.a;
    if (v.g.position.y > by && Math.sin(v.a) > 0) v.a = -v.a; if (v.g.position.y < -by && Math.sin(v.a) < 0) v.a = -v.a;
    if (S.role === 'fress') { dx = v.g.position.x - px; dy = v.g.position.y - py;
      if (dx * dx + dy * dy < 2.1) { const wasMarked = v.marked, vx = v.g.position.x, vy = v.g.position.y; eatVirus(v, P, true);
        if (wasMarked) { let n = 1; for (j = 0; j < viruses.length; j++) { const o = viruses[j]; if (o.eater || !o.marked) continue; if (Math.hypot(o.g.position.x - vx, o.g.position.y - vy) < 1.3) { eatVirus(o, P, true); n++; } }
          if (n >= 2) { floater({ x: vx, y: vy + 0.8, z: 0 }, 'Klumpen ×' + n, true); S.score += n * 20; } } } }
  }
  // Bakterien: treiben durch, Antikörper passen nicht
  for (i = bacts.length - 1; i >= 0; i--) { v = bacts[i]; if (v.eater) { digest(bacts, i, dt); continue; }
    v.a += (Math.random() - .5) * 2 * dt; v.g.position.x += Math.cos(v.a) * 1.1 * dt; v.g.position.y += Math.sin(v.a) * 1.1 * dt; v.g.rotation.z = v.a - Math.PI / 2; v.g.scale.setScalar(1.25);
    const bx = HW - 0.7, by = HH - 2;
    if (v.g.position.x > bx && Math.cos(v.a) > 0) v.a = Math.PI - v.a; if (v.g.position.x < -bx && Math.cos(v.a) < 0) v.a = Math.PI - v.a;
    if (v.g.position.y > by && Math.sin(v.a) > 0) v.a = -v.a; if (v.g.position.y < -by && Math.sin(v.a) < 0) v.a = -v.a;
    if (S.role === 'fress') { dx = v.g.position.x - px; dy = v.g.position.y - py; if (dx * dx + dy * dy < 2.1) { v.eater = P; v.et = 0; v.off = new THREE.Vector2(0.2, 0.1); S.score += 10; gulp(1); ring(v.g.position.x, v.g.position.y, 0xc8ff6a, 3); bump(); } } }
  // Körperzellen
  for (i = 0; i < cells.length; i++) { c = cells[i]; if (c.st === 1) { c.inf += dt / inc; if (S.phase === 'p1') c.inf = Math.min(c.inf, 0.7); if (c.inf >= 1) burstCell(c); } }
  // B-Zellen
  for (i = ths.length - 1; i >= 0; i--) { h = ths[i]; const g = h.c.g; if (h.cool > 0) h.cool -= dt;
    if (h.leave) { g.position.x += Math.sign(g.position.x || 1) * 4 * dt; if (Math.abs(g.position.x) > HW + 3) { scene.remove(g); h.c.mat.dispose(); ths.splice(i, 1); } continue; }
    h.a += (Math.random() - .5) * 1.2 * dt; g.position.x += Math.cos(h.a) * 0.9 * dt; g.position.y += Math.sin(h.a) * 0.9 * dt;
    const bx = HW - 1.4, top = HH - 2.6, bot = -HH + 1.6;
    if (g.position.x > bx && Math.cos(h.a) > 0) h.a = Math.PI - h.a; if (g.position.x < -bx && Math.cos(h.a) < 0) h.a = Math.PI - h.a;
    if (g.position.y > top && Math.sin(h.a) > 0) h.a = -h.a; if (g.position.y < bot && Math.sin(h.a) < 0) h.a = -h.a;
    if (S.phase !== 'p1' || h.cool > 0 || infoOpen || S.pt < 1.5) continue;
    dx = g.position.x - px; dy = g.position.y - py; d = Math.hypot(dx, dy);
    if (d < 1.75) {
      if (h.shape === S.shape) { const pts = S.tries === 0 ? 150 : S.tries === 1 ? 90 : 50; S.score += pts; floater(g.position, '+' + pts, true); bump();
        ring(g.position.x, g.position.y, 0xffe27a, 9); burst(g.position.x, g.position.y, 30, 1.2); shock = 1; h.cool = 99;
        tone(520, 1040, 0.3, 'triangle', 0.14); setTimeout(() => tone(780, 1560, 0.3, 'triangle', 0.1), 160);
        const hb = h; showInfo('plasma', () => startP2(hb)); }
      else { S.tries++; h.cool = 1.8; h.c.mat.uniforms.uPulse.value = 1; shake = 0.25; tone(220, 150, 0.25, 'square', 0.07);
        toast('Passt nicht. Die Antikörper dieser B-Zelle passen zu einem anderen Erreger.');
        target.set(px - dx / (d || 1) * 2.4, py - dy / (d || 1) * 2.4); h.a = Math.atan2(dy, dx); } }
  }
  if (S.phase === 'p1' && S.pt > 18) { hintT -= dt; if (hintT <= 0) { hintT = 1.4; h = ths.find(x => x.shape === S.shape); if (h) ring(h.c.g.position.x, h.c.g.position.y, 0xffffff, 4.5); } }
  // Helfer: Fresszellen fressen blockierte Viren und Bakterien, die T-Killerzelle kümmert sich um befallene Zellen
  for (i = 0; i < fzs.length; i++) { h = fzs[i];
    if (h.kind === 'b' && bacts.some(o => !o.eater)) { d = chase(h, bacts, 3.0, dt, o => !o.eater); if (h.tgt && d < 1.0) { h.tgt.eater = h.c; h.tgt.et = 0; h.tgt.off = new THREE.Vector2(0.2, 0.1); h.c.mat.uniforms.uPulse.value = 1; h.tgt = null; } }
    else if (S.phase === 'p2') { const anyM = viruses.some(o => o.marked && !o.eater);      // blockierte Viren zuerst, freie langsamer
      d = chase(h, viruses, anyM ? 2.6 : 1.5, dt, o => !o.eater && !o.enter && (o.marked || !anyM)); if (h.tgt && d < 1.0) { eatVirus(h.tgt, h.c, false); h.tgt = null; } }
    else chase(h, [], 2, dt, () => false); }
  for (i = 0; i < aks.length; i++) { h = aks[i]; d = chase(h, cells, 3.0, dt, o => o.st === 1 && (S.phase !== 'p1' || o.inf > 0.5)); if (h.tgt && d < 0.8) { h.dw += dt; if (h.dw > 0.8) { killCell(h.tgt, false); h.tgt = null; h.dw = 0; } } }
  // Phasen
  if (S.phase === 'p2') {
    if (S.wave === 1 && spawnQ === 0 && S.pt > 18) { S.wave = 2; spawnQ = Q(10); spawnT = 0.5; bactQ = 2; toast('Zweite Welle: Noch mehr Viren!'); tone(180, 90, 0.4, 'sawtooth', 0.08); shock = 0.8; }
    if (S.wave === 2 && spawnQ === 0 && !infoOpen && (freeN() === 0 || S.pt > 50) && S.pt > 30) showInfo('klumpen', startP3);
  } else if (S.phase === 'p3') {
    if (nInf === 0 && viruses.length === 0 && spawnQ === 0 && !infoOpen) { S.endT += dt;
      if (S.endT > 1.2) { S.phase = 'done'; S.saved = count(0); const bonus = S.saved * 40; S.score += bonus; clearAb();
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
  const others = ths.concat(fzs, aks, plasmaAi ? [plasmaAi] : []);
  for (i = 0; i < others.length; i++) { const h = others[i], u = h.c.mat.uniforms; u.uTime.value = t; u.uPulse.value *= Math.pow(0.02, dt); if (h.dx !== undefined) { u.uDir.value.set(h.dx, h.dy, 0); u.uReach.value = h.near < 3.5 ? 0.8 : 0.2; } }
  virusMat.uniforms.uTime.value = t; bactMat.uniforms.uTime.value = t; flagMat.uniforms.uTime.value = t;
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
