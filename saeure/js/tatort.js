// Der dunkle Tatort: ein Foto mit Tiefenkarte. Die Taschenlampe folgt dem Finger, Gegenstände werfen Schatten,
// und das Bild verschiebt sich je nach Entfernung ein wenig. So wirkt es räumlich.
window.SR = window.SR || {};
(function () {
  'use strict';
  var VS = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0.,1.);}';
  var FS = [
    'precision highp float;varying vec2 v;uniform sampler2D tB,tT;uniform vec2 uPan,uZoom,uL,uPar,uDampf,uHandy;uniform float uR,uZ,uAn,uAsp,uDampfAn,uHandyAn,uGr;',
    'float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}',
    'float rausch(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}',
    'float wolke(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*rausch(p);p=p*2.03+vec2(7.1,3.7);a*=.5;}return s;}',
    'float tief(vec2 q){return texture2D(tT,clamp(q,vec2(.002),vec2(.998))).r;}',
    'void main(){',
    ' vec2 uv=uPan+(v-.5)*uZoom,q=uv;for(int i=0;i<6;i++)q=uv-uPar*(tief(q)-.62);',
    ' vec3 b=texture2D(tB,clamp(q,vec2(.001),vec2(.999))).rgb;float lum=dot(b,vec3(.3,.59,.11));vec3 lin=pow(b,vec3(2.0));',
    ' float n=tief(q);vec2 d=(q-uL)*vec2(uAsp,1.);float r=length(d);',
    ' float kern=smoothstep(uR,uR*.18,r),hof=exp(-r*r/(uR*uR)*.85);',
    // Schatten: Liegt zwischen Bildpunkt und Lichtmitte etwas Näheres?
    ' float sch=1.,nL=tief(uL),j=hash(gl_FragCoord.xy*.37+fract(uZ));for(int i=0;i<16;i++){float t=(float(i)+j)/17.;vec2 p=mix(q,uL,t);float m=tief(p)-mix(n,nL,t);sch=min(sch,1.-smoothstep(.07,.26,m)*.9);}',
    ' float nah=mix(.42,1.2,n);',
    ' vec3 grund=lin*(vec3(.050,.040,.075)+vec3(.05,.06,.11)*smoothstep(.55,1.,lum))*uGr;',
    ' float licht=(kern*2.5+hof*.42*mix(.3,1.,uGr))*nah*sch*uAn;',
    ' vec3 c=grund+lin*licht*vec3(1.08,.97,.80);',
    ' c+=pow(max(lum-.42,0.),2.)*kern*sch*uAn*vec3(1.1,1.,.85)*1.2;',
    // Handy leuchtet von selbst
    ' vec2 h=(q-uHandy)*vec2(uAsp,1.);c+=lin*vec3(.35,.9,1.25)*exp(-dot(h,h)*95.)*uHandyAn*(.75+.45*sin(uZ*3.1));',
    // Dampf über dem Fass
    ' vec2 e=(q-uDampf)*vec2(uAsp,1.);float da=smoothstep(.16,.0,abs(e.x+(wolke(vec2(e.y*9.+uZ*.35,uZ*.2))-.5)*.10*(-e.y*7.+.2)))*smoothstep(.02,-.04,e.y)*smoothstep(-.34,-.02,e.y);',
    ' da*=wolke(vec2(e.x*13.,e.y*9.+uZ*.55))*1.5;c+=vec3(.62,.60,.72)*da*uDampfAn*(.05+hof*.5*uAn);',
    // Staub im Lichtkegel
    ' for(int k=0;k<3;k++){float s=18.+float(k)*13.;vec2 g=q*vec2(uAsp,1.)*s+vec2(uZ*(.10+.05*float(k)),sin(uZ*.23+float(k)*2.)*.7+uZ*.07);vec2 id=floor(g),f=fract(g)-.5;float a=hash(id+float(k)*17.);vec2 o=vec2(hash(id+3.1),hash(id+9.7))-.5;float st=smoothstep(.055,.0,length(f-o*.7))*step(.62,a);c+=vec3(1.,.93,.78)*st*hof*uAn*.32*(.5+.5*sin(uZ*(1.+a*2.)+a*30.));}',
    ' c+=vec3(.95,.86,.66)*(exp(-r*4.2)*.020)*uAn;',
    ' vec2 w=v-.5;c*=1.-dot(w,w)*.9;c=c/(1.+c*.32);c=pow(max(c,0.),vec3(1./2.05));c+=(hash(gl_FragCoord.xy+fract(uZ)*91.)-.5)*.035;gl_FragColor=vec4(c,1.);',
    '}'].join('\n');

  // o: { spuren:[{id,x,y,name,text}], beiFund(spur), fertig() }
  SR.Tatort = function (box, o) {
    var cv = document.createElement('canvas'), mk = document.createElement('div'), gl, ok = false, U = {}, bild = new Image(), tiefe = new Image(), geladen = 0, tot = false;
    cv.className = 'tt-bild'; mk.className = 'tt-marken'; box.appendChild(cv); box.appendChild(mk);
    var ASP = o.asp || 2048 / 1143, L = o.start || { x: 0.63, y: 0.60 }, Z = { x: L.x, y: L.y }, pan = o.start ? { x: L.x, y: L.y } : { x: 0.6, y: 0.5 }, par = { x: 0, y: 0 }, an = 0, anZ = 0, zeit = 0, beruehrt = false, zoom = { x: 1, y: 1 }, dampf = o.bild ? 0 : 1;
    var sp = o.spuren.map(function (s) { return Object.assign({ warte: 0, sicht: false, fund: false }, s); });
    try { gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' }); } catch (e) {}
    var g2 = gl ? null : cv.getContext('2d');
    // Fällt die Grafik aus (wenig Speicher), zeichnet eine einfache Fassung weiter
    function einfach() { gl = null; ok = false; var c2 = document.createElement('canvas'); c2.className = 'tt-bild'; if (cv.parentNode) cv.parentNode.replaceChild(c2, cv); cv = c2; g2 = cv.getContext('2d'); }
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); if (!tot) einfach(); });

    function shader(t, q) { var s = gl.createShader(t); gl.shaderSource(s, q); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
    function textur(im, i) { var t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); }
    function bereit() {
      if (++geladen < 2 || tot) return;
      if (gl) {
        try {
          var p = gl.createProgram(); gl.attachShader(p, shader(gl.VERTEX_SHADER, VS)); gl.attachShader(p, shader(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('Programm'); gl.useProgram(p);
          var bf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); var a = gl.getAttribLocation(p, 'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
          gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); textur(bild, 0); textur(tiefe, 1);
          ['tB', 'tT', 'uPan', 'uZoom', 'uL', 'uPar', 'uR', 'uZ', 'uAn', 'uAsp', 'uDampf', 'uDampfAn', 'uHandy', 'uHandyAn', 'uGr'].forEach(function (n) { U[n] = gl.getUniformLocation(p, n); });
          gl.uniform1i(U.tB, 0); gl.uniform1i(U.tT, 1); gl.uniform1f(U.uAsp, ASP); gl.uniform1f(U.uGr, o.bild ? 0.12 : 1); gl.uniform2f(U.uDampf, 0.631, 0.505); gl.uniform2f(U.uHandy, 0.256, 0.872); ok = true;
        } catch (e) { console.warn(e); einfach(); }
      }
      anZ = 1; if (o.bereit) o.bereit();
    }
    bild.onload = tiefe.onload = bereit; bild.onerror = tiefe.onerror = function () { if (o.fehler) o.fehler(); };
    bild.src = o.bild || 'img/tatort.jpg'; tiefe.src = o.tiefe || 'img/tatort-tiefe.jpg';

    // Bildausschnitt: füllt den Schirm. Hochkant wird das Bild seitlich verschoben.
    function mass() {
      var W = box.clientWidth, H = box.clientHeight, pr = Math.min(window.devicePixelRatio || 1, W * H > 700000 ? 1.25 : 1.75), sa = W / H;
      var cw = Math.round(W * pr), ch = Math.round(H * pr); if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
      var rand = 0.97; if (sa > ASP) { zoom.x = rand; zoom.y = rand * ASP / sa; } else { zoom.y = rand; zoom.x = rand * sa / ASP; }
      return { W: W, H: H };
    }
    function zuBild(x, y, m) { return { x: pan.x + (x / m.W - 0.5) * zoom.x, y: pan.y + (y / m.H - 0.5) * zoom.y }; }
    function zuSchirm(x, y, m, n) { x += par.x * (n - 0.62); y += par.y * (n - 0.62); return { x: ((x - pan.x) / zoom.x + 0.5) * m.W, y: ((y - pan.y) / zoom.y + 0.5) * m.H }; }
    var finger = null;
    function zeig(e) { var r = box.getBoundingClientRect(); finger = { x: e.clientX - r.left, y: e.clientY - r.top }; beruehrt = true; }
    function runter(e) { if (e.target.closest && e.target.closest('button')) return; zeig(e); try { box.setPointerCapture(e.pointerId); } catch (x) {} }
    function zieh(e) { if (e.pointerType === 'mouse' ? true : finger) zeig(e); }
    function hoch(e) { if (e.pointerType !== 'mouse') finger = null; }
    box.addEventListener('pointerdown', runter); box.addEventListener('pointermove', zieh); box.addEventListener('pointerup', hoch); box.addEventListener('pointercancel', hoch);

    sp.forEach(function (s, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'tt-marke'; b.innerHTML = '<i>' + (i + 1) + '</i><span>' + s.name + '</span>'; b.setAttribute('aria-label', 'Spur ' + (i + 1) + ': ' + s.name); mk.appendChild(b); s.el = b; if (o.schon && o.schon.indexOf(s.id) >= 0) { s.sicht = s.fund = true; b.classList.add('da', 'fund'); }
      b.addEventListener('click', function () { if (!s.sicht || (o.sperr && o.sperr())) return; if (!s.fund) { s.fund = true; b.classList.add('fund'); } o.beiFund(s, sp.filter(function (x) { return x.fund; }).length); });
    });

    var ab = SR.uhr.an(function (dt) {
      if (geladen < 2 || tot) return; zeit += dt; var m = mass(), i, s, p, f;
      if (finger) { p = zuBild(finger.x, finger.y, m); Z.x = p.x; Z.y = p.y;
        // Am Rand wandert der Ausschnitt mit
        f = finger.x / m.W - 0.5; if (Math.abs(f) > 0.22) pan.x += (f - 0.22 * Math.sign(f)) * dt * 1.5 * zoom.x * 1.6; f = finger.y / m.H - 0.5; if (Math.abs(f) > 0.3) pan.y += (f - 0.3 * Math.sign(f)) * dt * 0.8 * zoom.y; }
      else if (!beruehrt) { Z.x = (o.start ? 0.86 : 0.60) + Math.sin(zeit * 0.55) * (o.start ? 0.05 : 0.12); Z.y = (o.start ? 0.84 : 0.70) + Math.sin(zeit * 0.83) * (o.start ? 0.04 : 0.08); }
      pan.x = Math.max(zoom.x / 2 + 0.004, Math.min(1 - zoom.x / 2 - 0.004, pan.x)); pan.y = Math.max(zoom.y / 2 + 0.004, Math.min(1 - zoom.y / 2 - 0.004, pan.y));
      f = 1 - Math.exp(-dt * 9); L.x += (Z.x - L.x) * f; L.y += (Z.y - L.y) * f; an += (anZ - an) * (1 - Math.exp(-dt * 2.2));
      f = 1 - Math.exp(-dt * 3); par.x += ((L.x - pan.x) * 0.055 - par.x) * f; par.y += ((L.y - pan.y) * 0.035 - par.y) * f;
      var fl = an * (Math.random() < 0.004 ? 0.55 : 1), rad = 0.30 * Math.max(0.75, Math.min(1.15, zoom.x * 1.25));
      if (gl && ok) { gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U.uPan, pan.x, pan.y); gl.uniform2f(U.uZoom, zoom.x, zoom.y); gl.uniform2f(U.uL, L.x, L.y); gl.uniform2f(U.uPar, par.x, par.y); gl.uniform1f(U.uR, rad); gl.uniform1f(U.uZ, zeit); gl.uniform1f(U.uAn, fl); gl.uniform1f(U.uDampfAn, dampf); gl.uniform1f(U.uHandyAn, o.bild ? 0 : an * 0.9); gl.drawArrays(gl.TRIANGLES, 0, 3); }
      else if (g2) { var W = cv.width, H = cv.height, c = zuSchirm(L.x, L.y, m, 0.62), k = W / m.W, gr; g2.globalCompositeOperation = 'source-over'; g2.drawImage(bild, (pan.x - zoom.x / 2) * bild.width, (pan.y - zoom.y / 2) * bild.height, zoom.x * bild.width, zoom.y * bild.height, 0, 0, W, H); gr = g2.createRadialGradient(c.x * k, c.y * k, 10, c.x * k, c.y * k, rad / zoom.y * H); gr.addColorStop(0, 'rgba(12,5,18,0)'); gr.addColorStop(0.55, 'rgba(12,5,18,.35)'); gr.addColorStop(1, 'rgba(12,5,18,' + (o.bild ? 0.99 : 0.94) + ')'); g2.fillStyle = gr; g2.fillRect(0, 0, W, H); }
      for (i = 0; i < sp.length; i++) {
        s = sp[i]; p = zuSchirm(s.x, s.y, m, s.n || 0.85); s.el.style.transform = 'translate(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px)'; s.el.classList.toggle('links', p.x > m.W - 170);
        f = Math.hypot(((s.lx || s.x) - L.x) * ASP, (s.ly || s.y) - L.y);
        if (!s.sicht) { if (beruehrt && f < rad * 0.42) { s.warte += dt; if (s.warte > 0.28) { s.sicht = true; s.el.classList.add('da'); if (SR.klang) SR.klang('fund'); } } else s.warte = 0; }
      }
    });
    return {
      hinweis: function () { var s = sp.filter(function (x) { return !x.sicht; })[0]; if (!s) return null; beruehrt = true; finger = null; Z.x = s.lx || s.x; Z.y = s.ly || s.y; pan.x = s.x; pan.y = s.y; return s; },
      zeige: function (id) { var s = sp.filter(function (x) { return x.id === id; })[0]; if (s) { Z.x = s.x; Z.y = s.y; beruehrt = true; finger = null; } },
      alle: function () { beruehrt = true; sp.forEach(function (s) { s.sicht = true; s.el.classList.add('da'); }); },
      weg: function () { tot = true; ab(); box.innerHTML = ''; }
    };
  };
})();
