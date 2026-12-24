/* Der Wirkstoff-Ritt — die Reise durch den Körper in 3D.
   Du bist der Wirkstoff und steuerst dich selbst durch Magen, Darm, Leber,
   Blutbahn, Wirkort und Niere. Technik: three.js + UnrealBloom, genau wie
   in der Abwehr-App, damit es auf den Schul-iPads läuft. */
(function () {
  const A = window.ND;

  /* ---------- three.js bei Bedarf nachladen ---------- */
  const FILES = ['vendor/three.min.js', 'vendor/CopyShader.js', 'vendor/LuminosityHighPassShader.js',
    'vendor/EffectComposer.js', 'vendor/RenderPass.js', 'vendor/ShaderPass.js', 'vendor/UnrealBloomPass.js'];
  let loading = null;
  A.need3D = function () {
    if (window.THREE && window.THREE.UnrealBloomPass) return Promise.resolve(true);
    if (loading) return loading;
    loading = FILES.reduce((p, f) => p.then(() => new Promise((ok, bad) => {
      const s = document.createElement('script');
      s.src = f; s.onload = ok; s.onerror = () => bad(new Error(f));
      document.head.appendChild(s);
    })), Promise.resolve()).then(() => true).catch(() => false);
    return loading;
  };

  /* ---------- Abschnitte der Reise ---------- */
  // s = zurückgelegter Weg. Jeder Abschnitt hat eine eigene Welt.
  const SEC = [
    { id: 'magen', name: 'Magen', to: 70, t0: 22.0, tipT: 'Zieh mit dem Finger',
      tip: 'Du bist der Wirkstoff. Leg den Finger auf den Bildschirm und zieh — dahin fliegst du. Im Magen kommst du durch die Wand nicht durch. Flieg einfach weiter bis zum Tor.', wall: 0x7d8420, fog: 0x161a06, rib: 0xd8e24a,
      lit: 0xe8f08a, say: ['Du bist der Wirkstoff.', 'Die Tablette ist zerfallen. Jetzt schwimmst du im Magen.', 'Zieh mit dem Finger — so steuerst du.'] },
    { id: 'darm', name: 'Dünndarm', to: 180, t0: 22.4, tipT: 'Flieg in die grünen Stellen',
      tip: 'Hier wirst du aufgenommen — aber nur an den grün leuchtenden Stellen an der Wand. Flieg mitten hinein. Es gibt elf davon, jede gibt dir Punkte.', wall: 0xc06a4e, fog: 0x200a06, rib: 0xffc07a,
      lit: 0xffc2a0, say: ['Im Magen wird fast nichts aufgenommen. Hier im Darm schon.', 'Flieg in die leuchtenden Stellen an der Wand. Nur so kommst du ins Blut.'] },
    { id: 'leber', name: 'Leber', to: 280, t0: 22.9, tipT: 'Weich den Scheren aus',
      tip: 'Alles Blut aus dem Darm läuft zuerst durch die Leber. Die roten Enzym-Arme drehen sich durch den Gang. In der ruhigen Mitte und hinter dem Arm bist du sicher. Jeder Treffer kostet dich eines deiner sechs Teilchen — und was hier verloren geht, kommt oben nie an.', wall: 0x7a1f2e, fog: 0x1a0308, rib: 0xff6b5a,
      lit: 0xff9c86, say: ['Alles Blut aus dem Darm läuft zuerst durch die Leber.', 'Die Enzym-Arme zerlegen, was sie erwischen. Bleib in der Mitte oder weich zur freien Seite aus.'] },
    { id: 'blut', name: 'Blutbahn', to: 400, t0: 23.4, tipT: 'Drück JETZT zur richtigen Zeit',
      tip: 'Jetzt geht es schnell. Schau unten auf den Balken „im Blut“. Drück auf JETZT, wenn du glaubst, dass gerade am meisten von dir im Blut ist. Du hast nur einen Versuch.', wall: 0x8f1b26, fog: 0x14030a, rib: 0xff9aa6,
      lit: 0xffb8bd, say: ['Jetzt bist du im großen Kreislauf. Jede Minute einmal durch den ganzen Körper.', 'Pass auf, wann am meisten von dir im Blut ist, und drück dann JETZT.'] },
    { id: 'kopf', name: 'Wirkort im Kopf', to: 500, t0: 0.4, tipT: 'Flieg durch die blauen Ringe',
      tip: 'Hier tut es weh. Jeder blaue Ring ist ein Andockplatz. Flieg mitten durch — bei jedem Andocken dockt eines deiner Teilchen an und das Fieber oben rechts sinkt.', wall: 0x2d3f8a, fog: 0x050818, rib: 0x8fd4ff,
      lit: 0xbfe4ff, say: ['Hier tut es weh. An diesen Stellen kannst du andocken.', 'Jedes Andocken senkt das Fieber. Flieg durch die Ringe.'] },
    { id: 'niere', name: 'Niere', to: 610, t0: 3.2, tipT: 'Jetzt nur noch zuschauen',
      tip: 'Du hast es geschafft. Die Niere filtert dich wieder heraus. Schau zu, wie der Balken fällt und das Fieber wieder steigt — genau das hat Frau Bergmann um 2 Uhr gemerkt.', wall: 0x2a6a63, fog: 0x04120f, rib: 0x7ef0d8,
      lit: 0xa8f2e2, say: ['Die Niere filtert dich wieder heraus.', 'Was verbraucht ist, geht in den Urin. Deshalb lässt die Wirkung nach.'] }
  ];
  (function () { let f = 0; SEC.forEach(s => { s.from = f; f = s.to; }); })();
  const END = SEC[SEC.length - 1].to;
  const secAt = s => SEC.find(x => s < x.to) || SEC[SEC.length - 1];
  // Uhrzeit: an die echte Zeitachse geknüpft. Spitze im Blut rund zwei Stunden nach der Gabe.
  const KEY = [[0, 0], [70, .5], [180, 1.2], [280, 1.7], [400, 2.0], [500, 3.2], [610, 8.0]];
  const clockAt = s => {
    for (let i = 1; i < KEY.length; i++) {
      if (s <= KEY[i][0] || i === KEY.length - 1) {
        const a = KEY[i - 1], b = KEY[i];
        const x = Math.min(1, Math.max(0, (s - a[0]) / (b[0] - a[0])));
        return 22 + a[1] + (b[1] - a[1]) * x;
      }
    }
    return 30;
  };
  const hhmm = h => {
    h = ((h % 24) + 24) % 24;
    const m = Math.floor((h % 1) * 60);
    return String(Math.floor(h)).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  };

  /* ---------- die Welt ---------- */
  function Ride(opts) {
    const R = this;
    R.opts = opts || {};
    R.done = false;

    /* Hülle */
    const el = document.createElement('div');
    el.className = 'ride';
    el.innerHTML =
      '<canvas class="rcv"></canvas>' +
      '<div class="rfade"></div>' +
      '<div class="rhud">' +
      ' <div class="rtop">' +
      '  <div class="rbox rclock"><b class="rt">22:00</b><span class="rs">Magen</span></div>' +
      '  <div class="rbox rpts"><span class="rl">Punkte</span><b class="rp">0</b></div>' +
      '  <div class="rbox rfev"><span class="rl">Fieber</span><b class="rf">39,4</b><span class="ru">°C</span>' +
      '   <div class="rtherm"><i></i></div></div>' +
      ' </div>' +
      ' <div class="rorbs"><span class="rl">Wirkstoff <b class="rn">6/6</b></span><div class="rdots"></div></div>' +
      ' <div class="rblood"><span class="rl">im Blut</span><div class="rbar"><i></i></div></div>' +
      ' <div class="rsay"></div>' +
      ' <div class="rpop"></div>' +
      ' <div class="rbrief"><div class="rbin"><span class="rbk"></span><h3 class="rbt"></h3><p class="rbp"></p>' +
      '  <button class="btn gold big rbgo" type="button">Los!</button></div></div>' +
      ' <button class="rnow" type="button">JETZT</button>' +
      ' <button class="rquit" type="button" aria-label="Reise verlassen">✕</button>' +
      '</div>' +
      '<div class="rend"></div>';
    document.body.appendChild(el);
    R.el = el;
    const q = c => el.querySelector(c);
    const cv = q('.rcv'), hud = { t: q('.rt'), s: q('.rs'), f: q('.rf'), p: q('.rp'), th: q('.rtherm i'), dots: q('.rdots'), n: q('.rn'), pop: q('.rpop'), brief: q('.rbrief'), bar: q('.rbar i'), say: q('.rsay'), now: q('.rnow'), fade: q('.rfade') };

    /* Renderer */
    const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: false, alpha: false, powerPreference: 'high-performance' });
    renderer.setClearColor(0x05060a, 1);
    let pr = Math.min(window.devicePixelRatio || 1, 1.6), quality = 2;
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0603, 0.055);
    const camera = new THREE.PerspectiveCamera(74, 1, 0.1, 260);
    camera.position.set(0, 0, 6);

    let composer = null, bloom = null;
    try {
      if (THREE.EffectComposer && THREE.UnrealBloomPass) {
        composer = new THREE.EffectComposer(renderer);
        composer.addPass(new THREE.RenderPass(scene, camera));
        bloom = new THREE.UnrealBloomPass(new THREE.Vector2(512, 512), 1.15, 0.65, 0.62);
        composer.addPass(bloom);
      }
    } catch (e) { composer = null; }
    if (!composer) quality = 0;

    function resize() {
      const w = el.clientWidth || window.innerWidth, h = el.clientHeight || window.innerHeight;
      renderer.setPixelRatio(pr); renderer.setSize(w, h, false);
      if (composer) { composer.setPixelRatio(pr); composer.setSize(w, h); }
      camera.aspect = w / h; camera.updateProjectionMatrix();
    }
    window.addEventListener('resize', resize);
    R._resize = resize;

    function lower() {
      if (quality === 2) { quality = 1; if (bloom) bloom.enabled = false; pr = Math.min(pr, 1); }
      else if (quality === 1) { quality = 0; pr = 0.8; }
      resize();
    }

    /* Texturen */
    function canvasTex(size, draw) {
      const c = document.createElement('canvas'); c.width = c.height = size;
      draw(c.getContext('2d'), size);
      const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
    }
    const dotTex = canvasTex(64, (g, s) => {
      const gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
      gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.3, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0, 0, s, s);
    });
    // Gewebe: unruhige Flecken, damit die Wand lebt
    const wallTex = canvasTex(256, (g, s) => {
      g.fillStyle = '#6a6a6a'; g.fillRect(0, 0, s, s);
      for (let i = 0; i < 900; i++) {
        const x = Math.random() * s, y = Math.random() * s, r = 2 + Math.random() * 16;
        const v = 70 + Math.random() * 150;
        g.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',.16)';
        g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill();
      }
      for (let i = 0; i < 26; i++) { // Adern
        g.strokeStyle = 'rgba(40,40,40,.12)'; g.lineWidth = 1 + Math.random() * 2;
        g.beginPath(); let x = Math.random() * s, y = Math.random() * s; g.moveTo(x, y);
        for (let k = 0; k < 6; k++) { x += (Math.random() - .5) * 60; y += (Math.random() - .5) * 60; g.lineTo(x, y); }
        g.stroke();
      }
    });
    wallTex.repeat.set(5, 12);

    /* Tunnel: drei Röhren, die recycelt werden */
    const RAD = 5.2, SEGL = 70;
    const tubeMat = new THREE.MeshStandardMaterial({ map: wallTex, color: 0x7d8420, roughness: 1, metalness: 0, side: THREE.BackSide });
    const tubeGeo = new THREE.CylinderGeometry(RAD, RAD, SEGL, 26, 1, true);
    tubeGeo.rotateX(Math.PI / 2);
    const tubes = [];
    for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(tubeGeo, tubeMat); m.userData.s = i * SEGL; scene.add(m); tubes.push(m); }

    /* Rippen — sie verkaufen das Tempo */
    const RIB_N = 34, ribGeo = new THREE.TorusGeometry(RAD - .18, .075, 5, 26);
    const ribMat = new THREE.MeshBasicMaterial({ color: 0xd8e24a, transparent: true, opacity: .4, fog: true });
    const ribs = new THREE.InstancedMesh(ribGeo, ribMat, RIB_N);
    ribs.frustumCulled = false; scene.add(ribs);
    const RIBD = 7.5;

    /* Schwebeteilchen */
    const MOT = 320, motGeo = new THREE.BufferGeometry(), motP = new Float32Array(MOT * 3);
    for (let i = 0; i < MOT; i++) {
      const a = Math.random() * 6.283, r = Math.random() * RAD * .95;
      motP[i * 3] = Math.cos(a) * r; motP[i * 3 + 1] = Math.sin(a) * r; motP[i * 3 + 2] = -Math.random() * 120;
    }
    motGeo.setAttribute('position', new THREE.BufferAttribute(motP, 3));
    const motMat = new THREE.PointsMaterial({ map: dotTex, color: 0xffe3b0, size: .19, transparent: true, opacity: .7, blending: THREE.AdditiveBlending, depthWrite: false });
    const motes = new THREE.Points(motGeo, motMat); motes.frustumCulled = false; scene.add(motes);

    /* Rote Blutkörperchen */
    const RBC_N = 70, rbcGeo = new THREE.SphereGeometry(.42, 16, 10);
    (function () { const p = rbcGeo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), r2 = x * x + y * y; p.setZ(i, p.getZ(i) * .32 * (.4 + 1.4 * r2 / .18)); } rbcGeo.computeVertexNormals(); })();
    const rbcMat = new THREE.MeshStandardMaterial({ color: 0x8e1522, emissive: 0x2a0306, roughness: .45 });
    const rbc = new THREE.InstancedMesh(rbcGeo, rbcMat, RBC_N);
    rbc.frustumCulled = false; rbc.visible = false; scene.add(rbc);
    const rbcD = [];
    for (let i = 0; i < RBC_N; i++) {
      const a = Math.random() * 6.283, r = 1.1 + Math.random() * (RAD * .85);
      rbcD.push({ a: a, r: r, s: -Math.random() * 130, rx: Math.random() * 6, ry: Math.random() * 6, sp: .3 + Math.random() * .8, sc: .8 + Math.random() * .7 });
    }

    /* Licht */
    scene.add(new THREE.AmbientLight(0xffffff, .13));
    const key = new THREE.PointLight(0xffd9a0, 3.2, 34); key.position.set(0, 0, 3); scene.add(key);
    const far = new THREE.PointLight(0xffd9a0, 1.1, 60); far.position.set(0, 0, -26); scene.add(far);

    /* ---------- der Spieler: ein glühendes Wirkstoff-Teilchen ---------- */
    const MOL_VS = [
      'uniform float uTime,uWob;varying vec3 vN;varying vec3 vV;varying vec3 vP;',
      'void main(){vec3 n=normalize(position);',
      ' float d=0.10*sin(3.0*n.x+uTime*2.4)+0.09*sin(4.0*n.y+uTime*1.9+1.0)+0.07*sin(5.0*n.z+uTime*2.8+2.0);',
      ' d*=uWob;vec3 p=n*(1.0+d);',
      ' vN=normalize(normalMatrix*n);vec4 mv=modelViewMatrix*vec4(p,1.0);vV=normalize(-mv.xyz);vP=n;',
      ' gl_Position=projectionMatrix*mv;}'].join('\n');
    const MOL_FS = [
      'uniform float uTime,uGrey;uniform vec3 uInner,uRim;varying vec3 vN;varying vec3 vV;varying vec3 vP;',
      'void main(){float f=pow(1.0-max(dot(normalize(vN),normalize(vV)),0.0),1.8);',
      ' float g=sin(vP.x*17.0+uTime)*sin(vP.y*21.0-uTime*0.8)*sin(vP.z*15.0+uTime*0.6);',
      ' vec3 col=mix(uInner,uRim,f)+uRim*f*f*1.1+uRim*max(g,0.0)*0.25;',
      ' col=mix(col,vec3(0.42,0.40,0.38)*(0.4+f),uGrey);',
      ' gl_FragColor=vec4(col,mix(0.42,1.0,f));}'].join('\n');
    function molMat(inner, rim) {
      return new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 }, uWob: { value: .5 }, uGrey: { value: 0 }, uInner: { value: new THREE.Color(inner) }, uRim: { value: new THREE.Color(rim) } },
        vertexShader: MOL_VS, fragmentShader: MOL_FS, transparent: true, depthWrite: false
      });
    }
    const player = new THREE.Group(); scene.add(player);
    const pMat = molMat(0xd9731f, 0xfff0c4);
    const pBall = new THREE.Mesh(new THREE.SphereGeometry(1, 36, 24), pMat);
    pBall.scale.setScalar(.6); pBall.renderOrder = 3; player.add(pBall);
    const pGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: 0xffb257, transparent: true, opacity: .5, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    pGlow.scale.set(3.1, 3.1, 1); player.add(pGlow);
    const pLight = new THREE.PointLight(0xffb964, 2.6, 13); player.add(pLight);
    // Schweif: ein paar Punkte auf den letzten Plätzen, damit man das Fliegen sieht
    const TAIL = 9, tail = [], tailP = [];
    for (let i = 0; i < TAIL; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: 0xffb257, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      scene.add(sp); tail.push(sp); tailP.push({ x: 0, y: 0, z: 0 });
    }

    /* Die Teilchen, die du trägst: sechs Kugeln auf einer Bahn um dich */
    const DOSE = 6;
    const orbGeo = new THREE.SphereGeometry(.125, 12, 9);
    const orbMat = new THREE.MeshBasicMaterial({ color: 0xffcf7a });
    const orbGrey = new THREE.MeshBasicMaterial({ color: 0x6d6a66 });
    const orbs = [];
    for (let i = 0; i < DOSE; i++) {
      const m = new THREE.Mesh(orbGeo, orbMat);
      m.userData = { a: i / DOSE * 6.283, alive: true, docked: false, fly: 0 };
      player.add(m); orbs.push(m);
    }

    /* ---------- Gegenstände auf der Strecke ---------- */
    const items = [];
    const ringGeo = new THREE.TorusGeometry(1.25, .12, 8, 28);
    const discGeo = new THREE.CircleGeometry(.9, 20);
    function addItem(o) { items.push(o); if (o.obj) scene.add(o.obj); }

    // Magen: Pförtner-Tor
    (function () {
      const g = new THREE.Group();
      const m = new THREE.Mesh(new THREE.TorusGeometry(1.5, .18, 10, 32), new THREE.MeshBasicMaterial({ color: 0xf2ff7a }));
      g.add(m);
      const h = new THREE.Mesh(new THREE.CircleGeometry(1.5, 28), new THREE.MeshBasicMaterial({ color: 0xf2ff7a, transparent: true, opacity: .13, side: THREE.DoubleSide }));
      g.add(h);
      addItem({ type: 'gate', s: 62, x: 1.1, y: -.8, rr: 1.5, obj: g, hit: false, label: 'Pförtner' });
    })();

    // Darm: Zotten an der Wand + Aufnahmestellen
    const VIL_N = 760, vilGeo = new THREE.ConeGeometry(.1, .62, 5);
    vilGeo.translate(0, .31, 0); vilGeo.rotateX(Math.PI / 2);
    const vilMat = new THREE.MeshStandardMaterial({ color: 0xe0a07e, emissive: 0x521a10, emissiveIntensity: .55, roughness: .9 });
    const vil = new THREE.InstancedMesh(vilGeo, vilMat, VIL_N);
    vil.frustumCulled = false; scene.add(vil);
    const vilD = [];
    const VILW = 52;
    for (let i = 0; i < VIL_N; i++) vilD.push({ a: Math.random() * 6.283, o: Math.random() * VILW, p: Math.random() * 6.283, sc: .7 + Math.random() * .8 });
    const UP_N = 11;
    for (let i = 0; i < UP_N; i++) {
      const a = (i * 2.4) % 6.283, s = SEC[1].from + 10 + i * ((SEC[1].to - SEC[1].from - 18) / (UP_N - 1));
      const g = new THREE.Group();
      const d = new THREE.Mesh(discGeo, new THREE.MeshBasicMaterial({ color: 0x4fe08a, transparent: true, opacity: .32, side: THREE.DoubleSide }));
      g.add(d);
      const rg = new THREE.Mesh(new THREE.TorusGeometry(.95, .1, 6, 24), new THREE.MeshBasicMaterial({ color: 0xaaffc0 }));
      g.add(rg);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: 0x6effa6, transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      sp.scale.set(4.2, 4.2, 1); g.add(sp);
      addItem({ type: 'up', s: s, a: a, r: RAD - .8, obj: g, hit: false });
    }

    // Leber: Enzym-Scheren
    const BL_N = 6;
    for (let i = 0; i < BL_N; i++) {
      const s = SEC[2].from + 14 + i * ((SEC[2].to - SEC[2].from - 24) / (BL_N - 1));
      const g = new THREE.Group();
      /* Nur ein Arm, von der Mitte zur Wand. Die gegenueberliegende Haelfte
         ist frei - so ist zu sehen, wohin man ausweichen muss. */
      const bar = new THREE.Mesh(new THREE.BoxGeometry(RAD * .98, .38, .38), new THREE.MeshStandardMaterial({ color: 0x2a0c12, emissive: 0xff3a2a, emissiveIntensity: 1, roughness: .5 }));
      bar.position.x = RAD * .5; g.add(bar);
      const e1 = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: 0xff6b4a, transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      e1.scale.set(2.2, 2.2, 1); e1.position.x = RAD * .95; g.add(e1);
      const kern = new THREE.Mesh(new THREE.CircleGeometry(1.25, 20), new THREE.MeshBasicMaterial({ color: 0x6effa6, transparent: true, opacity: .16, side: THREE.DoubleSide }));
      g.add(kern);
      addItem({ type: 'blade', s: s, rot: Math.random() * 3.14, spd: (i % 2 ? 1 : -1) * (.5 + Math.random() * .5), obj: g, hit: false });
    }

    // Wirkort: Rezeptoren
    const REC_N = 8;
    for (let i = 0; i < REC_N; i++) {
      const a = (i * 2.1) % 6.283, s = SEC[4].from + 12 + i * ((SEC[4].to - SEC[4].from - 26) / (REC_N - 1));
      const g = new THREE.Group();
      const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0x9fe8ff }));
      g.add(ring);
      const fill = new THREE.Mesh(new THREE.CircleGeometry(1.2, 22), new THREE.MeshBasicMaterial({ color: 0x4fc8ff, transparent: true, opacity: .18, side: THREE.DoubleSide }));
      g.add(fill);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: 0x7fd6ff, transparent: true, opacity: .75, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      sp.scale.set(5, 5, 1); g.add(sp);
      addItem({ type: 'rec', s: s, a: a, r: RAD - 1.5, obj: g, hit: false, ring: ring });
    }

    // Niere: Filtergitter
    (function () {
      const base = SEC[5].from + 16;
      for (let k = 0; k < 3; k++) {
        const g = new THREE.Group();
        for (let i = 0; i < 7; i++) {
          const b = new THREE.Mesh(new THREE.BoxGeometry(RAD * 2, .07, .07), new THREE.MeshBasicMaterial({ color: 0x8ff0dc, transparent: true, opacity: .8 }));
          b.position.y = -RAD + i * (RAD * 2 / 6); g.add(b);
          const c = b.clone(); c.rotation.z = Math.PI / 2; c.position.set(b.position.y, 0, 0); g.add(c);
        }
        addItem({ type: 'filter', s: base + k * 22, obj: g, hit: false });
      }
    })();

    /* ---------- Zustand ---------- */
    const St = {
      s: 0, speed: 0, px: 0, py: 0, tx: 0, ty: 0, vx: 0, vy: 0,
      uptake: 0, lost: 0, docked: 0, fever: 39.4, blood: 0, nowHit: null, nowBest: 1e9,
      flash: 0, shake: 0, t: 0, said: -1, bounce: 0, lastHit: -99, pts: 0, paused: false
    };
    const explain = !!R.opts.explain;
    const SPEED = { magen: 6.2, darm: 7.2, leber: 8.2, blut: 12.5, kopf: 7.6, niere: 8 };

    /* Steuerung */
    let dragging = false;
    const RMAX = RAD - .8;
    function pointAt(e) {
      const r = cv.getBoundingClientRect();
      const t = e.touches ? e.touches[0] : e;
      const nx = ((t.clientX - r.left) / r.width) * 2 - 1;
      const ny = -(((t.clientY - r.top) / r.height) * 2 - 1);
      St.tx = nx * RMAX * 1.15; St.ty = ny * RMAX * .95;
      const d = Math.hypot(St.tx, St.ty);
      if (d > RMAX) { St.tx = St.tx / d * RMAX; St.ty = St.ty / d * RMAX; }
    }
    const down = e => { dragging = true; pointAt(e); if (e.cancelable) e.preventDefault(); };
    const move = e => { if (dragging) { pointAt(e); if (e.cancelable) e.preventDefault(); } };
    const up = () => { dragging = false; };
    cv.addEventListener('pointerdown', down); window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
    cv.addEventListener('touchstart', down, { passive: false }); window.addEventListener('touchmove', move, { passive: false }); window.addEventListener('touchend', up);
    const keys = {};
    const kd = e => { keys[e.key] = true; }, ku = e => { keys[e.key] = false; };
    window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);

    /* HUD-Punkte für die Dosis */
    for (let i = 0; i < DOSE; i++) { const b = document.createElement('i'); hud.dots.appendChild(b); }
    function paintDots() {
      const kids = hud.dots.children;
      hud.n.textContent = orbs.filter(o => o.userData.alive).length + '/' + DOSE;
      for (let i = 0; i < DOSE; i++) {
        const o = orbs[i].userData;
        kids[i].className = o.docked ? 'd' : (o.alive ? '' : 'x');
      }
    }
    paintDots();

    /* Einblendungen */
    let sayT = 0, sayQ = [];
    function say(txt, ms) { sayQ.push({ t: txt, ms: ms || 2800 }); }
    function sayNow(list) { sayQ = list.map(t => ({ t: t, ms: 2800 })); sayT = 0; }
    function pumpSay(dt) {
      if (sayT > 0) { sayT -= dt; if (sayT <= 0) hud.say.classList.remove('on'); return; }
      if (sayQ.length) { const n = sayQ.shift(); hud.say.textContent = n.t; hud.say.classList.add('on'); sayT = n.ms / 1000; }
    }
    function flash(col) { St.flash = 1; hud.fade.style.background = col; }
    /* Lob: kurze Blase mitten im Bild, sagt gleich warum */
    function pop(txt, plus, kind) {
      const e = document.createElement('div');
      e.className = 'rpopi' + (kind ? ' ' + kind : '');
      e.innerHTML = A.esc(txt) + (plus ? '<b>+' + plus + '</b>' : '');
      hud.pop.appendChild(e);
      setTimeout(() => { if (e.parentNode) e.parentNode.removeChild(e); }, 1500);
      if (plus) { St.pts += plus; hud.p.textContent = St.pts; A.ton.plus(); }
      else if (kind === 'bad') A.ton.schlecht();
    }
    /* Erklärung vor dem Abschnitt. Beim zweiten Mal ist sie aus. */
    function brief(sec, go) {
      if (!explain || !sec.tip) { go(); return; }
      /* Sechs Vollbildkarten auf eine Minute Flug haben den Ritt in Stücke
         geschnitten. Angehalten wird nur noch beim ersten Abschnitt und vor
         dem Beobachtungsauftrag. Der Rest läuft als Hinweis im Bild mit. */
      if (!(sec.id === 'magen' || sec.id === 'blut')) {
        sayNow([sec.tipT + ': ' + sec.tip]);
        go(); return;
      }
      St.paused = true;
      el.querySelector('.rbk').textContent = sec.name;
      el.querySelector('.rbt').textContent = sec.tipT;
      el.querySelector('.rbp').textContent = sec.tip;
      hud.brief.classList.add('on');
      const b = el.querySelector('.rbgo');
      b.onclick = () => { hud.brief.classList.remove('on'); St.paused = false; go(); };
    }

    /* JETZT-Knopf (Beobachtungsauftrag). Er erscheint erst, wenn die Blutbahn
       beginnt und die Aufgabe erklaert ist - vorher weiss niemand, wofuer er ist. */
    hud.now.hidden = true;
    hud.now.addEventListener('click', () => {
      if (St.nowHit !== null) return;
      St.nowHit = clockAt(St.s);
      const peak = peakClock();
      St.nowBest = Math.abs(St.nowHit - peak);
      hud.now.classList.add('used');
      hud.now.textContent = hhmm(St.nowHit);
      /* Enger Rahmen. Vorher lag die halbe Blutbahn in der Toleranz,
         und der Knopf gab auch dem Zufall volle Punkte. */
      if (St.nowBest < .17) pop('Genau richtig. Hier ist am meisten im Blut.', 30, 'ok');
      else if (St.nowBest < .5) pop('Dicht dran: ' + hhmm(St.nowHit) + ' statt ' + hhmm(peak) + '.', 15, 'ok');
      else pop('Zu ' + (St.nowHit < peak ? 'früh' : 'spät') + ': ' + hhmm(St.nowHit) + '. Am meisten war es um ' + hhmm(peak) + '.', 0, 'bad');
    });
    // Spitze: am Übergang in den Kopf, also zwei Stunden nach der Gabe
    const PEAK_S = SEC[4].from;
    function peakClock() { return clockAt(PEAK_S); }

    /* Abbrechen */
    el.querySelector('.rquit').addEventListener('click', () => R.finish(true));

    /* ---------- Schleife ---------- */
    const dummy = new THREE.Object3D();
    const curWall = new THREE.Color(SEC[0].wall), curFog = new THREE.Color(SEC[0].fog), curRib = new THREE.Color(SEC[0].rib), curLit = new THREE.Color(SEC[0].lit);
    const tmpC = new THREE.Color();
    let last = performance.now(), raf = 0, slow = 0;

    function step(now) {
      raf = requestAnimationFrame(step);
      let dt = (now - last) / 1000; last = now;
      if (dt > .1) dt = .1;
      St.t += dt;
      if (dt > .055) { slow++; if (slow === 40) lower(); } else if (slow > 0) slow--;

      const sec = secAt(St.s);

      /* Abschnittswechsel: erst erklären, dann weiterfliegen */
      const si0 = SEC.indexOf(sec);
      if (si0 > St.said && !St.paused) {
        St.said = si0;
        if (sec.id === 'kopf' && St.lost >= DOSE) sayNow(['Von dir ist nichts mehr übrig. Es gibt nichts zum Andocken — das Fieber bleibt.']);
        else sayNow(sec.say.slice());
        brief(sec, () => { });
      }
      if (St.paused) {
        pMat.uniforms.uTime.value = St.t;
        if (composer && quality === 2) composer.render(); else renderer.render(scene, camera);
        return;
      }

      /* Tempo */
      const want = SPEED[sec.id] || 11;
      St.speed += (want - St.speed) * Math.min(1, dt * 1.4);
      St.s += St.speed * dt;

      /* Steuerung */
      if (keys.ArrowLeft) St.tx -= 9 * dt; if (keys.ArrowRight) St.tx += 9 * dt;
      if (keys.ArrowUp) St.ty += 9 * dt; if (keys.ArrowDown) St.ty -= 9 * dt;
      const d0 = Math.hypot(St.tx, St.ty); if (d0 > RMAX) { St.tx = St.tx / d0 * RMAX; St.ty = St.ty / d0 * RMAX; }
      St.vx += (St.tx - St.px) * 16 * dt; St.vy += (St.ty - St.py) * 16 * dt;
      St.vx *= Math.pow(.0025, dt); St.vy *= Math.pow(.0025, dt);
      St.px += St.vx * dt; St.py += St.vy * dt;
      const pr2 = Math.hypot(St.px, St.py);
      if (pr2 > RMAX) {
        St.px = St.px / pr2 * RMAX; St.py = St.py / pr2 * RMAX;
        if (sec.id === 'magen' && St.t - St.bounce > 1.6) {
          St.bounce = St.t; St.shake = .5;
          say('Die Magenwand lässt dich nicht durch. Hier wird fast nichts aufgenommen.', 2600);
        }
      }
      player.position.set(St.px, St.py, 0);
      camera.position.x += (St.px * .42 - camera.position.x) * Math.min(1, dt * 4);
      camera.position.y += (St.py * .42 + .15 - camera.position.y) * Math.min(1, dt * 4);
      camera.position.z = 7 + (St.shake > 0 ? Math.sin(St.t * 60) * .12 : 0);
      camera.lookAt(St.px * .6, St.py * .6, -14);
      camera.rotation.z += -St.vx * .018;
      if (St.shake > 0) St.shake -= dt;

      /* Spielerkugel */
      pMat.uniforms.uTime.value = St.t;
      const alive = orbs.filter(o => o.userData.alive && !o.userData.docked).length;
      pBall.scale.setScalar(.42 + .045 * alive + Math.sin(St.t * 3) * .015);
      pLight.intensity = 1.6 + alive * .18;
      pGlow.material.opacity = .3 + alive * .05;

      /* Schweif */
      for (let i = TAIL - 1; i > 0; i--) { tailP[i].x = tailP[i - 1].x; tailP[i].y = tailP[i - 1].y; }
      tailP[0].x = St.px; tailP[0].y = St.py;
      for (let i = 0; i < TAIL; i++) {
        const k = (i + 1) / TAIL;
        tail[i].position.set(tailP[i].x, tailP[i].y, i * .75);
        const sc = 1.5 * (1 - k * .8);
        tail[i].scale.set(sc, sc, 1);
        tail[i].material.opacity = .3 * (1 - k);
        tail[i].material.color.copy(pGlow.material.color);
      }

      /* Teilchen auf der Bahn */
      orbs.forEach((o, i) => {
        const u = o.userData;
        if (u.docked) { o.visible = false; return; }
        if (!u.alive) {
          u.fly += dt; o.position.z += 10 * dt; o.position.y -= 2 * dt;
          o.material = orbGrey;
          if (u.fly > 1.6) o.visible = false;
          return;
        }
        u.a += dt * 1.5;
        const rr = 1.05 + Math.sin(St.t * 2 + i) * .07;
        o.position.set(Math.cos(u.a) * rr, Math.sin(u.a) * rr * .8, Math.sin(u.a * 1.7) * .4);
      });

      /* Welt einfärben */
      const next = SEC[SEC.indexOf(sec) + 1];
      let mixT = 0;
      if (next && sec.to - St.s < 16) mixT = 1 - (sec.to - St.s) / 16;
      const wallTo = next && mixT > 0 ? tmpC.setHex(sec.wall).lerp(new THREE.Color(next.wall), mixT) : tmpC.setHex(sec.wall);
      curWall.lerp(wallTo, Math.min(1, dt * 2.2)); tubeMat.color.copy(curWall).multiplyScalar(.5);
      curFog.lerp(next && mixT > 0 ? new THREE.Color(sec.fog).lerp(new THREE.Color(next.fog), mixT) : new THREE.Color(sec.fog), Math.min(1, dt * 2.2));
      scene.fog.color.copy(curFog); renderer.setClearColor(curFog, 1);
      curRib.lerp(next && mixT > 0 ? new THREE.Color(sec.rib).lerp(new THREE.Color(next.rib), mixT) : new THREE.Color(sec.rib), Math.min(1, dt * 2.2));
      ribMat.color.copy(curRib);
      curLit.lerp(next && mixT > 0 ? new THREE.Color(sec.lit).lerp(new THREE.Color(next.lit), mixT) : new THREE.Color(sec.lit), Math.min(1, dt * 2.2));
      far.color.copy(curLit);
      scene.fog.density = sec.id === 'blut' ? .062 : .05;
      key.color.copy(curLit); key.position.set(St.px, St.py, 2.4); far.position.set(St.px * .4, St.py * .4, -24);

      /* Röhren recyceln */
      tubes.forEach(m => {
        if (m.userData.s - St.s < -SEGL * .6) m.userData.s += SEGL * 3;
        m.position.z = -(m.userData.s - St.s);
      });

      /* Rippen */
      const r0 = Math.floor((St.s - 10) / RIBD);
      for (let i = 0; i < RIB_N; i++) {
        const rs = (r0 + i) * RIBD;
        const dz = -(rs - St.s);
        dummy.position.set(0, 0, dz);
        dummy.rotation.z = rs * .07;
        // ganz nah blendet eine Rippe aus, sonst legt sie sich als Balken über das Bild
        const vis = dz < -13 ? 1 : 0;
        const w = vis * (1 + Math.sin(rs * .3 + St.t * 2) * .03);
        dummy.scale.set(w, w, vis || .0001);
        dummy.updateMatrix(); ribs.setMatrixAt(i, dummy.matrix);
      }
      ribs.instanceMatrix.needsUpdate = true;

      /* Teilchen */
      const mp = motGeo.attributes.position.array;
      const mv = sec.id === 'magen' ? 1 : 0;
      for (let i = 0; i < MOT; i++) {
        mp[i * 3 + 2] += (St.speed * .55 + 6) * dt;
        if (mv) mp[i * 3 + 1] += 2.2 * dt; // Magen: Bläschen steigen auf
        if (mp[i * 3 + 2] > 8) {
          const a = Math.random() * 6.283, r = Math.random() * RAD * .95;
          mp[i * 3] = Math.cos(a) * r; mp[i * 3 + 1] = Math.sin(a) * r; mp[i * 3 + 2] = -115 - Math.random() * 20;
        }
      }
      motGeo.attributes.position.needsUpdate = true;
      motMat.color.copy(curLit);
      motMat.opacity = sec.id === 'magen' ? .85 : .55;

      /* Blutkörperchen nur im Kreislauf */
      const showRbc = sec.id === 'leber' || sec.id === 'blut' || sec.id === 'kopf';
      rbc.visible = showRbc;
      if (showRbc) {
        for (let i = 0; i < RBC_N; i++) {
          const d = rbcD[i];
          d.s += (St.speed * (.35 + d.sp * .25) + 4) * dt;
          if (d.s - St.s > 8) { d.s = St.s - 120 - Math.random() * 30; d.a = Math.random() * 6.283; d.r = .7 + Math.random() * (RAD * .9); }
          d.rx += dt * d.sp; d.ry += dt * d.sp * .7;
          dummy.position.set(Math.cos(d.a) * d.r, Math.sin(d.a) * d.r, d.s - St.s);
          dummy.rotation.set(d.rx, d.ry, 0);
          dummy.scale.setScalar(d.sc);
          dummy.updateMatrix(); rbc.setMatrixAt(i, dummy.matrix);
        }
        rbc.instanceMatrix.needsUpdate = true;
      }

      /* Zotten */
      vil.visible = !!(sec.id === 'darm' || (next && next.id === 'darm' && mixT > 0));
      if (vil.visible) {
        for (let i = 0; i < VIL_N; i++) {
          const d = vilD[i];
          // feste Abstände zum Spieler: so bleibt die Dichte überall gleich
          d.s = St.s - 6 + (((d.o - St.s) % VILW) + VILW) % VILW;
          const wob = Math.sin(St.t * 2.4 + d.p) * .2;
          const a = d.a + wob * .12;
          dummy.position.set(Math.cos(a) * (RAD + .1), Math.sin(a) * (RAD + .1), (d.s - St.s));
          dummy.lookAt(Math.cos(a + wob) * .6, Math.sin(a + wob) * .6, dummy.position.z + wob);
          dummy.scale.set(d.sc, d.sc, d.sc * (1 + Math.sin(St.t * 3 + d.p) * .12));
          dummy.updateMatrix(); vil.setMatrixAt(i, dummy.matrix);
        }
        vil.instanceMatrix.needsUpdate = true;
      }

      /* Gegenstände */
      items.forEach(it => {
        const o = it.obj; if (!o) return;
        const dz = (it.s - St.s);
        if (dz > 12 || dz < -140) { o.visible = false; return; }
        o.visible = true;
        if (it.type === 'gate') {
          o.position.set(it.x, it.y, dz);
          o.rotation.z = St.t * .4;
        } else if (it.type === 'up' || it.type === 'rec') {
          const ix = Math.cos(it.a) * it.r, iy = Math.sin(it.a) * it.r;
          o.position.set(ix, iy, dz);
          o.lookAt(0, 0, dz + (it.type === 'up' ? 3.2 : .01));
          if (it.type === 'up') o.scale.setScalar(it.hit ? .3 : 1 + Math.sin(St.t * 4 + it.s) * .08);
          else { o.scale.setScalar(it.hit ? 1.5 : 1 + Math.sin(St.t * 3 + it.s) * .1); if (it.hit) it.ring.material.color.setHex(0x6effa6); }
          o.visible = !(it.type === 'up' && it.hit);
        } else if (it.type === 'blade') {
          it.rot += it.spd * dt;
          o.position.set(0, 0, dz); o.rotation.z = it.rot;
        } else if (it.type === 'filter') {
          o.position.set(0, 0, dz); o.rotation.z = Math.sin(St.t + it.s) * .1;
        }

        /* Treffer */
        if (Math.abs(dz) < 1.4 && !it.hit) {
          if (it.type === 'gate') {
            const d = Math.hypot(St.px - it.x, St.py - it.y);
            it.hit = true;
            if (d < it.rr) { flash('rgba(242,255,122,.45)'); pop('Durch den Pförtner!', 5, 'ok'); say('Jetzt geht es in den Darm.', 2400); }
            else { St.shake = .6; say('Am Pförtner vorbei. Du wirst trotzdem weitergeschoben.', 2600); }
          } else if (it.type === 'up') {
            const ix = Math.cos(it.a) * it.r, iy = Math.sin(it.a) * it.r;
            if (Math.hypot(St.px - ix, St.py - iy) < 2.0) {
              it.hit = true; St.uptake++; flash('rgba(110,255,166,.30)');
              pop('Aufgenommen! Durch die Darmwand ins Blut.', 10, 'ok');
              if (St.uptake === 1) say('Genau so. Aufgenommen wird im Darm, nicht im Magen.', 2600);
            }
          } else if (it.type === 'blade') {
            const c = Math.cos(it.rot), s2 = Math.sin(it.rot);
            const along = St.px * c + St.py * s2, across = -St.px * s2 + St.py * c;
            const lebend = orbs.filter(x => x.userData.alive && !x.userData.docked).length;
            if (across > -.62 && across < .62 && along > 1.25 && along < RAD + .5 && St.t - St.lastHit > 1.7) {
              it.hit = true; St.lastHit = St.t;
              /* Die letzten zwei Teilchen bleiben. Sonst waere der Rest des Ritts
                 sinnlos und kein Stern mehr erreichbar. */
              const o2 = lebend > 2 ? orbs.find(x => x.userData.alive && !x.userData.docked) : null;
              if (o2) { o2.userData.alive = false; St.lost++; paintDots(); }
              St.shake = .55; flash('rgba(255,58,42,.35)');
              pop(o2 ? 'Erwischt \u2014 ein Teilchen zerlegt' : 'Erwischt \u2014 aber der Rest h\u00e4lt durch', 0, 'bad');
              if (!o2) say('Mehr baut die Leber diesmal nicht ab. Bleib trotzdem in der ruhigen Mitte.', 2800);
              if (St.lost === 1) say('Das ist der First-Pass-Effekt: Die Leber baut ab, bevor du wirken kannst.', 3200);
              else if (St.lost === DOSE) say('Alles zerlegt. So kommt nichts am Wirkort an.', 3200);
            }
          } else if (it.type === 'rec') {
            const ix = Math.cos(it.a) * it.r, iy = Math.sin(it.a) * it.r;
            if (Math.hypot(St.px - ix, St.py - iy) < 2.1) {
              const o2 = orbs.find(x => x.userData.alive && !x.userData.docked);
              if (o2) {
                it.hit = true; o2.userData.docked = true; St.docked++; paintDots();
                St.fever = Math.max(37.2, St.fever - .34);
                flash('rgba(120,210,255,.32)');
                pop('Angedockt! Das Fieber sinkt.', 20, 'ok');
                if (St.docked === 1) say('Jedes angedockte Teilchen senkt das Fieber ein Stück.', 2600);
              }
            }
          } else if (it.type === 'filter') {
            it.hit = true;
            const gone = orbs.filter(x => !x.userData.alive).length;
            flash('rgba(143,240,220,.28)');
            if (gone) say('Die Niere spült die verbrauchten Teile heraus.', 2600);
          }
        }
      });

      /* Anzeigen */
      const cl = clockAt(St.s);
      hud.t.textContent = hhmm(cl);
      hud.s.textContent = sec.name;
      // Wirkstoff im Blut: steigt nach der Aufnahme, Spitze in der Blutbahn, fällt in der Niere
      let b = 0;
      const carry = Math.max(.12, (DOSE - St.lost) / DOSE);
      if (St.s > SEC[1].from) {
        const x = (St.s - SEC[1].from) / (PEAK_S - SEC[1].from);
        b = x < 1 ? Math.pow(Math.min(1, x), .8) : Math.exp(-(St.s - PEAK_S) / 130);
      }
      St.blood = Math.max(0, b) * carry * (0.35 + 0.65 * Math.min(1, St.uptake / 8));
      hud.bar.style.width = Math.round(St.blood * 100) + '%';
      hud.f.textContent = St.fever.toFixed(1).replace('.', ',');
      hud.th.style.height = Math.round(((St.fever - 36.5) / 3.2) * 100) + '%';
      hud.now.hidden = !(sec.id === 'blut' || sec.id === 'kopf');
      hud.now.style.display = hud.now.hidden ? 'none' : 'block';

      /* Fieber steigt am Ende wieder */
      if (sec.id === 'niere') St.fever = Math.min(39.2, St.fever + dt * .11);

      pumpSay(dt);

      if (St.flash > 0) { St.flash -= dt * 2.4; hud.fade.style.opacity = Math.max(0, St.flash * .9); }
      else hud.fade.style.opacity = 0;

      /* Ziel */
      if (St.s >= END && !R.done) R.finish(false);

      if (composer && quality === 2) composer.render(); else renderer.render(scene, camera);
    }

    R.dbg = { scene: scene, ribs: ribs, vil: vil, motes: motes, rbc: rbc, tubes: tubes, items: items, player: player, St: St, camera: camera };
    R.start = function () { resize(); last = performance.now(); raf = requestAnimationFrame(step); };
    R.stop = function () {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up);
      window.removeEventListener('touchmove', move); window.removeEventListener('touchend', up);
      window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku);
      try { renderer.dispose(); } catch (e) { }
      if (el.parentNode) el.parentNode.removeChild(el);
    };

    R.finish = function (abort) {
      if (R.done) return; R.done = true;
      cancelAnimationFrame(raf);
      const res = {
        abort: !!abort, uptake: St.uptake, upMax: UP_N, lost: St.lost, dose: DOSE,
        docked: St.docked, recMax: REC_N, nowHit: St.nowHit, peak: peakClock(),
        nowGood: St.nowHit !== null && St.nowBest < .45,
        pts: St.pts, stars: St.pts >= 200 ? 3 : St.pts >= 130 ? 2 : St.pts >= 60 ? 1 : 0
      };
      if (abort) { R.stop(); R.opts.onEnd && R.opts.onEnd(res); return; }
      const box = el.querySelector('.rend');
      box.innerHTML =
        '<div class="rendc">' +
        '<p class="rk">06:00 Uhr</p>' +
        '<h2>Die Nacht ist vorbei</h2>' +
        '<div class="rpts2"><b>' + res.pts + '</b><span>Punkte</span>' +
        '<span class="rstars">' + [1,2,3].map(i => '<i class="' + (i <= res.stars ? '' : 'off') + '">★</i>').join('') + '</span></div>' +
        '<ul class="rlist">' +
        '<li><b>' + res.uptake + ' von ' + res.upMax + '</b> Aufnahmestellen im Darm getroffen</li>' +
        '<li><b>' + (res.dose - res.lost) + ' von ' + res.dose + '</b> Teilchen kamen an der Leber vorbei</li>' +
        '<li><b>' + res.docked + '</b> mal am Wirkort angedockt</li>' +
        (res.nowHit !== null
          ? '<li>Deine Beobachtung: <b>' + hhmm(res.nowHit) + '</b> — am meisten war es um <b>' + hhmm(res.peak) + '</b></li>'
          : '<li>Du hast nicht auf JETZT gedrückt.</li>') +
        '</ul>' +
        '<p class="rp">' + (res.docked >= 4
          ? 'Das Fieber ist gesunken. Aber gegen Morgen steigt es wieder — weil die Niere dich herausgefiltert hat.'
          : 'Zu wenig angedockt: Das Fieber ist kaum gesunken. Probier es noch einmal und flieg durch mehr Ringe.') + '</p>' +
        '<label class="rchk"><input type="checkbox" id="rExp"' + (R.opts.explain ? ' checked' : '') + '> Erklärungen vor jedem Abschnitt zeigen</label>' +
        '<div class="rbtns"><button class="btn gold" id="rAgain">Noch einmal</button><button class="btn" id="rOut">Weiter zu den Aufgaben</button></div>' +
        '</div>';
      box.classList.add('on');
      const chk = box.querySelector('#rExp');
      box.querySelector('#rAgain').addEventListener('click', () => {
        const o = Object.assign({}, R.opts, { explain: chk.checked });
        R.stop(); A.startRide(o);
      });
      box.querySelector('#rOut').addEventListener('click', () => { R.stop(); R.opts.onEnd && R.opts.onEnd(res); });
    };
  }

  /* Die sieben Dateien des Ritts sind zusammen ueber 600 KB. Im Schulnetz
     stand der alte Bildschirm vorher sekundenlang unveraendert da und sah aus,
     als sei nichts passiert. Jetzt gibt es eine sichtbare Ladeanzeige. */
  function ladebild() {
    const d = document.createElement('div');
    d.className = 'rideload';
    d.innerHTML = `<div class="rlin"><div class="rlring"></div>
      <b>Der Ritt wird geladen</b>
      <p>Einen Moment — die Bilder für den Flug durch den Körper kommen gerade an.</p></div>`;
    document.body.appendChild(d);
    return d;
  }

  A.startRide = function (opts) {
    const fertig = window.THREE && window.THREE.UnrealBloomPass;
    const lade = fertig ? null : ladebild();
    const weg = () => { if(lade) lade.remove(); };
    return A.need3D().then(ok => {
      weg();
      if (!ok || !window.THREE) { opts && opts.onEnd && opts.onEnd({ fail: true }); return null; }
      const r = new Ride(opts);
      A.lastRide = r;
      r.start();
      return r;
    }).catch(e => { weg(); opts && opts.onEnd && opts.onEnd({ fail: true }); return null; });
  };

  /* Beim Betreten der Nacht 3 im Hintergrund vorladen, damit beim Start
     nichts mehr zu warten ist. */
  A.vorladen3D = () => { try { A.need3D(); } catch(e){} };
})();
