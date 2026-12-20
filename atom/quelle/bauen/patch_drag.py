import re
p='/home/claude/atomschmiede/index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80])
    s=s.replace(a,b)
def section(start,end,new):
    global s
    i=s.index(start); j=s.index(end)
    assert i<j
    s=s[:i]+new+s[j:]

# ---------- Gestaltung der Bühne ----------
rep("#tools{position:absolute;right:14px;bottom:12px;display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}",
    "#tools{position:absolute;right:14px;top:40px;display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}")
rep("#legend{display:none}#fps{top:auto;bottom:56px}#scale-note{top:86px;font-size:15px}",
    "#legend{display:none}#scale-note{top:86px;font-size:15px}.rl small{display:none}.rl button{width:26px;height:26px}.orb{width:50px;height:50px}.orb.e{width:40px;height:40px}")
rep("#toast.on{opacity:1}",
"""#toast.on{opacity:1}
#flash{position:absolute;inset:0;pointer-events:none;opacity:0;background:radial-gradient(circle at 50% 50%,rgba(255,226,170,.95),rgba(255,122,60,.4) 32%,rgba(255,122,60,0) 68%)}
#flash.on{animation:flash .8s ease-out}
@keyframes flash{0%{opacity:1}100%{opacity:0}}
#tray{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);display:flex;gap:18px;align-items:flex-end;padding:10px 16px 8px;border-radius:24px;background:rgba(14,18,25,.74);border:1px solid var(--rand);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.pill{display:flex;flex-direction:column;align-items:center;gap:4px}
.pill .row{display:flex;align-items:center;gap:8px}
.pill small{font-size:14px;color:var(--asche);white-space:nowrap}
.pill small b{font-family:var(--f-display);font-size:17px;color:var(--papier);font-variant-numeric:tabular-nums}
.orb{width:58px;height:58px;border-radius:50%;touch-action:none;transition:transform .08s}
.orb:active{transform:scale(.9)}
.orb.p{background:radial-gradient(circle at 35% 30%,#ffd9b8,#ff7a3c 46%,#8a2706);box-shadow:0 0 24px rgba(255,122,60,.75)}
.orb.n{background:radial-gradient(circle at 35% 30%,#ffffff,#9aa3b2 52%,#474e5c);box-shadow:0 0 14px rgba(154,163,178,.4)}
.orb.e{width:46px;height:46px;background:radial-gradient(circle at 35% 30%,#ffffff,#86d6ff 46%,#1a6aa0);box-shadow:0 0 24px rgba(134,214,255,.9)}
.minus{width:42px;height:42px;border-radius:13px;border:1px solid var(--rand);background:var(--fach);font-family:var(--f-display);font-size:26px;line-height:1}
.minus:active{background:var(--kohle)}
#ghost{position:fixed;width:36px;height:36px;margin:-18px 0 0 -18px;border-radius:50%;pointer-events:none;z-index:6;background:radial-gradient(circle at 35% 30%,#ffffff,#86d6ff 46%,#1a6aa0);box-shadow:0 0 28px rgba(134,214,255,.95)}
.rl{position:absolute;transform:translate(-50%,-50%);display:flex;align-items:center;gap:6px;padding:2px 4px 2px 10px;border-radius:999px;background:rgba(14,18,25,.82);border:1px solid rgba(134,214,255,.45);font-size:13px;color:var(--asche);white-space:nowrap}
.rl b{font-family:var(--f-display);font-size:18px;color:var(--papier);min-width:1.1em;text-align:center;font-variant-numeric:tabular-nums}
.rl button{width:30px;height:30px;border-radius:50%;background:var(--fach);border:1px solid var(--rand);font-size:20px;line-height:1}""")
rep('  <div id="toast" role="status"></div>',
    '  <div id="flash"></div>\n  <div id="rings" hidden></div>\n  <div id="toast" role="status"></div>')
rep('  <div id="tools">','  <div id="tray" hidden></div>\n  <div id="ghost" hidden></div>\n  <div id="tools">')
rep(".karte{border-radius:18px;",".karte{position:relative;overflow:hidden;border-radius:18px;")
rep(".karte .sym{",".karte::after{content:\"\";position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 38%,rgba(255,255,255,.34) 50%,transparent 62%);background-size:260% 100%;animation:shine 1.2s ease-out 1 both}\n@keyframes shine{from{background-position:130% 0}to{background-position:-130% 0}}\n.karte .sym{")
# Bausteine für das Leuchten
rep('<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>',
 '<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>\n'+''.join('<script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/%s.js"></script>\n'%x for x in ['shaders/CopyShader','shaders/LuminosityHighPassShader','postprocessing/EffectComposer','postprocessing/RenderPass','postprocessing/ShaderPass','postprocessing/UnrealBloomPass']).rstrip('\n'))

# ---------- 3D ----------
section("/* ---------- 3D ---------- */","/* ---------- Anzeige ---------- */",r'''/* ---------- 3D ---------- */
var RAD=[1.9,2.9,3.9,4.9],TAN=Math.tan(21*Math.PI/180),T=null,view3d=true,scaleReal=false,rotX=0.25,rotY=0,drag=false,lx=0,ly=0;
var mode='idle',hoverShell=-1,shake=0,pulseT=-9;
function now(){return performance.now()/1000}
function fib(i,n){var y=1-2*(i+0.5)/n,r=Math.sqrt(Math.max(0,1-y*y)),a=i*2.399963;return [Math.cos(a)*r,y,Math.sin(a)*r]}
function init3d(){
  if(!window.THREE)return null;
  var o={},i,g,gr;
  try{o.r=new THREE.WebGLRenderer({canvas:$('gl'),antialias:true,powerPreference:'high-performance'})}catch(e){return null}
  o.pr=Math.min(window.devicePixelRatio||1,2);o.r.setPixelRatio(o.pr);
  o.scene=new THREE.Scene();
  // Hintergrund: dunkle Schmiede, von unten glimmt die Esse
  var bg=document.createElement('canvas');bg.width=bg.height=512;g=bg.getContext('2d');gr=g.createRadialGradient(256,290,0,256,290,430);
  gr.addColorStop(0,'#24324f');gr.addColorStop(0.5,'#141b2a');gr.addColorStop(1,'#0a0d13');g.fillStyle=gr;g.fillRect(0,0,512,512);
  gr=g.createRadialGradient(256,600,0,256,600,380);gr.addColorStop(0,'rgba(255,122,60,.34)');gr.addColorStop(1,'rgba(255,122,60,0)');g.fillStyle=gr;g.fillRect(0,0,512,512);
  o.scene.background=new THREE.CanvasTexture(bg);
  o.cam=new THREE.PerspectiveCamera(42,1,0.1,200);o.dist=14;o.punch=0;o.cam.position.set(0,0,o.dist);
  o.scene.add(new THREE.HemisphereLight(0xd6ebff,0x3a1c0c,0.95));
  var d=new THREE.DirectionalLight(0xffffff,0.85);d.position.set(5,7,9);o.scene.add(d);
  var d2=new THREE.DirectionalLight(0xff8a4a,0.55);d2.position.set(-3,-8,4);o.scene.add(d2);
  o.atom=new THREE.Group();o.nuc=new THREE.Group();o.elec=new THREE.Group();o.atom.add(o.nuc,o.elec);o.scene.add(o.atom);o.nucS=1;o.nucR=0.3;
  o.nGeo=new THREE.SphereGeometry(0.27,22,16);
  o.pMat=new THREE.MeshStandardMaterial({color:0xff7a3c,emissive:0xc2380a,emissiveIntensity:0.75,roughness:0.4});
  o.nMat=new THREE.MeshStandardMaterial({color:0x9aa3b2,emissive:0x1c2230,emissiveIntensity:0.5,roughness:0.55});
  o.eGeo=new THREE.SphereGeometry(0.13,14,10);
  o.eMat=new THREE.MeshBasicMaterial({color:0xd6f3ff});
  var c=document.createElement('canvas');c.width=c.height=128;g=c.getContext('2d');gr=g.createRadialGradient(64,64,0,64,64,64);
  gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(0.3,'rgba(255,255,255,.35)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);
  o.haloTex=new THREE.CanvasTexture(c);
  o.eHalo=new THREE.SpriteMaterial({map:o.haloTex,color:0x56c8ff,opacity:0.75,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false});
  o.glow=new THREE.Sprite(new THREE.SpriteMaterial({map:o.haloTex,color:0xff6a2a,opacity:0.55,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));
  o.atom.add(o.glow);
  o.shells=[];
  for(i=0;i<4;i++){
    var m=new THREE.ShaderMaterial({uniforms:{c:{value:new THREE.Color(0x86d6ff)},o:{value:0}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
      vertexShader:'varying vec3 vN;varying vec3 vV;void main(){vec4 mv=modelViewMatrix*vec4(position,1.0);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
      fragmentShader:'uniform vec3 c;uniform float o;varying vec3 vN;varying vec3 vV;void main(){float f=1.0-abs(dot(normalize(vN),normalize(vV)));gl_FragColor=vec4(c,(0.05+0.7*f*f*f)*o);}'});
    var sh=new THREE.Mesh(new THREE.SphereGeometry(RAD[i],48,32),m);o.atom.add(sh);o.shells.push(sh);
  }
  // Funken im Hintergrund
  var N=90,pos=new Float32Array(N*3);o.emb=[];
  for(i=0;i<N;i++){pos[i*3]=(Math.random()*2-1)*26;pos[i*3+1]=(Math.random()*2-1)*16;pos[i*3+2]=-10-Math.random()*20;o.emb.push(0.3+Math.random()*0.9)}
  o.embGeo=new THREE.BufferGeometry();o.embGeo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  var pts=new THREE.Points(o.embGeo,new THREE.PointsMaterial({color:0xff9a55,size:0.18,transparent:true,opacity:0.8,blending:THREE.AdditiveBlending,depthWrite:false}));
  pts.frustumCulled=false;o.scene.add(pts);
  // Funkenregen und Druckwelle für den Moment, in dem das Atom geschmiedet wird
  o.spN=160;o.spPos=new Float32Array(o.spN*3);o.spVel=new Float32Array(o.spN*3);o.spLife=new Float32Array(o.spN);
  for(i=0;i<o.spN;i++){o.spPos[i*3+2]=999}
  o.spGeo=new THREE.BufferGeometry();o.spGeo.setAttribute('position',new THREE.BufferAttribute(o.spPos,3));
  var sp=new THREE.Points(o.spGeo,new THREE.PointsMaterial({color:0xffc98a,size:0.22,transparent:true,opacity:1,blending:THREE.AdditiveBlending,depthWrite:false}));
  sp.frustumCulled=false;o.scene.add(sp);
  var rc=document.createElement('canvas');rc.width=rc.height=256;g=rc.getContext('2d');g.strokeStyle='rgba(255,232,196,1)';g.lineWidth=9;g.beginPath();g.arc(128,128,114,0,7);g.stroke();
  o.shock=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(rc),color:0xffb070,opacity:0,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));
  o.shock.scale.setScalar(0.1);o.scene.add(o.shock);o.shockT=-9;
  // Leuchten um helle Teilchen, wenn die Bausteine dafür geladen sind
  o.bloomOn=false;
  try{if(THREE.EffectComposer&&THREE.RenderPass&&THREE.UnrealBloomPass){
    o.comp=new THREE.EffectComposer(o.r);o.comp.addPass(new THREE.RenderPass(o.scene,o.cam));
    o.comp.addPass(new THREE.UnrealBloomPass(new THREE.Vector2(512,512),0.85,0.55,0.6));o.bloomOn=true}}catch(e){o.bloomOn=false}
  return o;
}
function buildNucleus(anim){
  var o=T,i,N=A.p+A.n,types=[],p=A.p,n=A.n,t0=now();
  while(o.nuc.children.length)o.nuc.remove(o.nuc.children[0]);
  while(p>0||n>0){if(p>0){types.push(1);p--}if(n>0){types.push(0);n--}}
  var R=N>1?0.27*Math.pow(N,1/3)*1.15:0;o.nucR=Math.max(0.27,R);
  for(i=0;i<N;i++){
    var f=fib(i,N),r=R*Math.pow((i+0.5)/N,1/3),m=new THREE.Mesh(o.nGeo,types[i]?o.pMat:o.nMat);
    m.userData={to:new THREE.Vector3(f[0]*r,f[1]*r,f[2]*r),from:new THREE.Vector3(f[0]*11,f[1]*11,f[2]*11),b:anim?t0+i*0.02:-99};
    m.position.copy(anim?m.userData.from:m.userData.to);o.nuc.add(m);
  }
  return anim?N*0.02+0.5:0;
}
function mkElectron(i,uv,b){
  var o=T,ax=new THREE.Vector3(Math.random()-.5,Math.random()-.5,Math.random()-.5);ax.addScaledVector(uv,-ax.dot(uv)).normalize();
  var e=new THREE.Mesh(o.eGeo,o.eMat),h=new THREE.Sprite(o.eHalo);h.scale.setScalar(0.85);e.add(h);
  e.userData={sh:i,u:uv,ax:ax,sp:(0.55+Math.random()*0.35)*(1.15-i*0.15),R:RAD[i],b:b,ph:Math.random()*6};
  e.position.copy(uv).multiplyScalar(RAD[i]);e.scale.setScalar(0.001);o.elec.add(e);
}
function buildElectrons(anim,delay){
  var o=T,i,j,t=delay,t0=now();
  while(o.elec.children.length)o.elec.remove(o.elec.children[0]);
  for(i=0;i<4;i++){
    A.delays[i]=t;var k=A.shells[i];if(k>0&&anim)t+=0.25;
    var q=new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.random()*6,Math.random()*6,Math.random()*6));
    for(j=0;j<k;j++){
      var u=fib(j,k);mkElectron(i,new THREE.Vector3(u[0],u[1],u[2]).applyQuaternion(q),anim?t0+t:-99);
      if(anim){(function(dl,idx){setTimeout(function(){tone(500+idx*40,900+idx*40,0.09,'triangle',0.06)},dl*1000)})(t,i);t+=0.07}
    }
  }
  return t;
}
function build3d(){var d=buildNucleus(A.anim);return buildElectrons(A.anim,d)+(A.anim?0.5:0)}
// ein einzelnes Elektron dazu oder weg, ohne den Rest neu aufzubauen
function addE3d(i,uv){if(!T)return;if(!uv){uv=new THREE.Vector3(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize()}mkElectron(i,uv,now())}
function remE3d(i){if(!T)return;for(var j=T.elec.children.length-1;j>=0;j--){if(T.elec.children[j].userData.sh===i){T.elec.remove(T.elec.children[j]);return}}}
function readout(){
  var p=A.p,e=A.shells[0]+A.shells[1]+A.shells[2]+A.shells[3],ch=$('ro-charge');
  $('ro-sym').textContent=EL[p][0];$('ro-name').textContent=EL[p][1];
  $('ro-count').textContent=pl(p,'Proton')+' · '+pl(A.n,'Neutron')+' · '+pl(e,'Elektron');
  var qd=p-e;ch.className=qd===0?'neutral':'geladen';ch.textContent=qd===0?'ungeladen':(qd>0?'+'+qd:'−'+(-qd))+' geladen';
}
function setAtom(p,n,shells,opt){
  opt=opt||{};A.p=p;A.n=n;A.shells=shells.slice();A.anim=!!opt.anim&&!calm;A.t0=now();A.delays=[0,0,0,0];
  var dur=0;if(T)dur=build3d();readout();return A.anim?dur:0;
}
function outerShell(){if(A.ghost)return 3;var o=0;for(var i=0;i<4;i++){if(A.shells[i]>0)o=i}return o}
// Radius einer Schale auf dem Bildschirm, in Bildpunkten der Seite
function rpx(R){
  var st=$('stage'),w=st.clientWidth||300,h=st.clientHeight||300;
  if(view3d&&T){var d=T.dist;return (h/2)/TAN*R/Math.sqrt(Math.max(1,d*d-R*R))}
  return R*Math.min(w,h)/2/(RAD[outerShell()]+(A.ghost?1.9:0.8));
}
// Was liegt unter dem Finger: Kern, eine Schale oder nichts?
function zoneAt(x,y){
  var r=$('stage').getBoundingClientRect(),dx=x-(r.left+r.width/2),dy=y-(r.top+r.height/2),d=Math.sqrt(dx*dx+dy*dy),lim=[2.4,3.4,4.4,5.6];
  if(x<r.left||x>r.right||y<r.top||y>r.bottom)return {k:'out'};
  if(d<rpx(1.25))return {k:'nuc'};
  for(var i=0;i<4;i++){if(d<rpx(lim[i])){
    var uv=null;
    if(T&&view3d){var f=Math.min(0.98,d/rpx(RAD[i])),a=Math.atan2(-dy,dx);
      uv=new THREE.Vector3(Math.cos(a)*f,Math.sin(a)*f,Math.sqrt(1-f*f)).applyQuaternion(T.atom.quaternion.clone().invert())}
    return {k:'shell',i:i,u:uv}}}
  return {k:'out'};
}
function sizeStage(){
  var st=$('stage'),w=st.clientWidth||300,h=st.clientHeight||300;
  if(T){T.r.setSize(w,h,false);T.cam.aspect=w/h;T.cam.updateProjectionMatrix();if(T.comp){T.comp.setPixelRatio(T.pr);T.comp.setSize(w,h)}}
  var fl=$('flat'),dpr=Math.min(window.devicePixelRatio||1,2);fl.width=w*dpr;fl.height=h*dpr;
}
// Der Moment, in dem das Atom fertig ist: Blitz, Druckwelle, Funken
function fxForge(){
  var f=$('flash');f.classList.remove('on');void f.offsetWidth;f.classList.add('on');
  tone(150,55,0.45,'sawtooth',0.12);tone(880,430,0.55,'triangle',0.08);tone(1320,640,0.7,'sine',0.05);
  if(!T||calm)return;var o=T,i;o.shockT=now();o.punch=1;pulseT=now();
  for(i=0;i<o.spN;i++){var a=Math.random()*6.283,b=Math.acos(2*Math.random()-1),sv=3+Math.random()*10;
    o.spPos[i*3]=0;o.spPos[i*3+1]=0;o.spPos[i*3+2]=0;o.spVel[i*3]=Math.sin(b)*Math.cos(a)*sv;o.spVel[i*3+1]=Math.sin(b)*Math.sin(a)*sv;o.spVel[i*3+2]=Math.cos(b)*sv;o.spLife[i]=0.5+Math.random()*0.8}
}
function render3d(dt,t){
  var o=T,i,ch,ud,k,e;
  if(!drag&&!calm)rotY+=dt*0.22;
  o.atom.rotation.set(rotX,rotY,0);
  o.atom.position.x=shake>0?Math.sin(t*70)*0.16*shake:0;if(shake>0)shake=Math.max(0,shake-dt*2.6);
  var pk=clamp((t-pulseT)/0.35,0,1),ps=1+0.18*Math.sin(pk*Math.PI);
  o.nucS+=((scaleReal?0.04:1)-o.nucS)*Math.min(1,dt*4);o.nuc.scale.setScalar(o.nucS*ps);
  o.glow.scale.setScalar(Math.max(0.3,o.nucR*5.8*o.nucS*ps));
  for(i=0;i<o.nuc.children.length;i++){ch=o.nuc.children[i];ud=ch.userData;k=clamp((t-ud.b)/0.45,0,1);e=1-Math.pow(1-k,3);
    ch.position.lerpVectors(ud.from,ud.to,e);ch.scale.setScalar(Math.max(0.001,e))}
  var outer=-1;
  for(i=0;i<4;i++){var on=A.shells[i]>0&&(!A.anim||t-A.t0>=A.delays[i]),tg=on?1:(A.ghost?0.3:0),u=o.shells[i].material.uniforms.o;
    if(hoverShell===i)tg=1.7;u.value+=(tg-u.value)*Math.min(1,dt*6);if(A.shells[i]>0)outer=i}
  for(i=0;i<o.elec.children.length;i++){ch=o.elec.children[i];ud=ch.userData;
    if(!calm){ud.u.applyAxisAngle(ud.ax,ud.sp*dt);ud.ax.x+=(Math.random()-.5)*dt*1.6;ud.ax.y+=(Math.random()-.5)*dt*1.6;ud.ax.z+=(Math.random()-.5)*dt*1.6;
      ud.ax.addScaledVector(ud.u,-ud.ax.dot(ud.u)).normalize();ud.u.normalize()}
    ch.position.copy(ud.u).multiplyScalar(ud.R+(calm?0:0.07*Math.sin(t*7+ud.ph)));
    k=clamp((t-ud.b)/0.3,0,1);ch.scale.setScalar(Math.max(0.001,k*(1+(calm?0:0.18*Math.sin(t*9+ud.ph)))))}
  var Rout=A.ghost?RAD[3]:(outer>=0?RAD[outer]:Math.max(1.5,o.nucR*1.9)),need=Rout*(A.ghost?1.5:1.32)/TAN/Math.min(1,o.cam.aspect);
  o.dist+=(need-o.dist)*Math.min(1,dt*2.5);o.punch=Math.max(0,o.punch-dt*2.2);o.cam.position.z=o.dist*(1-0.08*o.punch);
  if(!calm){var pa=o.embGeo.attributes.position.array;for(i=0;i<o.emb.length;i++){pa[i*3+1]+=o.emb[i]*dt*0.9;if(pa[i*3+1]>16)pa[i*3+1]=-16}o.embGeo.attributes.position.needsUpdate=true}
  var sk=(t-o.shockT)/0.8;
  if(sk<1){o.shock.scale.setScalar(1+sk*18);o.shock.material.opacity=0.9*(1-sk);
    for(i=0;i<o.spN;i++){if(o.spLife[i]>0){o.spLife[i]-=dt;o.spVel[i*3+1]-=4*dt;o.spPos[i*3]+=o.spVel[i*3]*dt;o.spPos[i*3+1]+=o.spVel[i*3+1]*dt;o.spPos[i*3+2]+=o.spVel[i*3+2]*dt;if(o.spLife[i]<=0)o.spPos[i*3+2]=999}}
    o.spGeo.attributes.position.needsUpdate=true}
  else if(o.shock.material.opacity>0){o.shock.material.opacity=0;for(i=0;i<o.spN;i++){o.spPos[i*3+2]=999}o.spGeo.attributes.position.needsUpdate=true}
  if(o.bloomOn){o.comp.render()}else{o.r.render(o.scene,o.cam)}
}
function draw2d(t){
  var cv=$('flat'),g=cv.getContext('2d'),w=cv.width,h=cv.height,cx=w/2,cy=h/2,i,j,sc=Math.min(w,h)/2/(RAD[outerShell()]+(A.ghost?1.9:0.8));
  g.clearRect(0,0,w,h);
  for(i=0;i<4;i++){if(A.shells[i]<=0&&!A.ghost)continue;var full=A.shells[i]>0,hot=hoverShell===i;
    g.beginPath();g.arc(cx,cy,RAD[i]*sc,0,7);g.fillStyle='rgba(134,214,255,'+(hot?.1:.05)+')';g.fill();g.lineWidth=Math.max(1,sc*(hot?0.06:0.03));g.strokeStyle='rgba(134,214,255,'+(hot?.9:full?.4:.2)+')';g.stroke();
    for(j=0;j<A.shells[i];j++){var a=j/A.shells[i]*6.283+i*0.7+(calm?0:Math.sin(t*1.3+j*2.1+i)*0.16),r=RAD[i]*sc;
      g.beginPath();g.arc(cx+Math.cos(a)*r,cy+Math.sin(a)*r,sc*0.15,0,7);g.fillStyle='#86d6ff';g.fill()}}
  var N=A.p+A.n,p=A.p,n=A.n,types=[],ns=scaleReal?0.04:1;
  while(p>0||n>0){if(p>0){types.push(1);p--}if(n>0){types.push(0);n--}}
  var R=0.3*Math.sqrt(N)*sc*ns;
  for(i=0;i<N;i++){var rr=N>1?R*Math.sqrt((i+0.5)/N):0,aa=i*2.399963;g.beginPath();g.arc(cx+Math.cos(aa)*rr,cy+Math.sin(aa)*rr,Math.max(1,0.24*sc*ns),0,7);g.fillStyle=types[i]?'#ff7a3c':'#9aa3b2';g.fill()}
}
function setView(v){view3d=v&&!!T;$('gl').hidden=!view3d;$('flat').hidden=view3d;$('b-view').textContent=view3d?'Einfache Ansicht':'3D-Ansicht';$('b-view').setAttribute('aria-pressed',!view3d);if(!T)$('b-view').hidden=true}

/* ---------- Teilchen-Vorrat und Schalen-Anzeige im Bild ---------- */
var onTray=null,P=null;
var TNAME={p:'Proton',n:'Neutron',e:'Elektron'};
function tray(kinds){
  var h='';
  kinds.forEach(function(k){var minus=!(mode==='plan'&&k==='e');
    h+='<div class="pill"><div class="row">'+(minus?'<button type="button" class="minus" data-t="'+k+'" data-d="-1" aria-label="Ein '+TNAME[k]+' weniger">−</button>':'')+
      '<button type="button" class="orb '+k+'" data-t="'+k+'" data-d="1" aria-label="Ein '+TNAME[k]+' mehr"></button></div><small>'+TNAME[k]+(minus?' <b id="tc-'+k+'"></b>':' zum Ziehen')+'</small></div>'});
  $('tray').innerHTML=h;$('tray').hidden=!kinds.length;$('legend').hidden=!!kinds.length;
}
function ringsOn(on){
  var box=$('rings');
  if(on&&!box.firstChild){var h='';for(var i=0;i<4;i++){h+='<span class="rl" data-i="'+i+'"><small>'+(i+1)+'. Schale</small><b>0</b><button type="button" aria-label="Ein Elektron aus der '+(i+1)+'. Schale nehmen">−</button></span>'}box.innerHTML=h}
  box.hidden=!on;
}
function placeRings(){
  var box=$('rings');if(box.hidden)return;var st=$('stage'),cx=st.clientWidth/2,cy=st.clientHeight/2,c=box.children;
  for(var i=0;i<4;i++){c[i].style.left=cx+'px';c[i].style.top=(cy-rpx(RAD[i]))+'px';c[i].getElementsByTagName('b')[0].textContent=A.shells[i]}
}
function setMode(m){mode=m;A.ghost=m==='plan';hoverShell=-1;if(m!=='plan'){ringsOn(false)}if(m==='idle'){tray([]);onTray=null}}

''')

rep("var A={p:11,n:12,shells:[2,8,1,0],hideE:false,anim:false,t0:0,delays:[0,0,0,0]};","var A={p:11,n:12,shells:[2,8,1,0],hideE:false,anim:false,t0:0,delays:[0,0,0,0]};\nA.ghost=false;")
rep("function ask(q,eyebrow,done){\n  var tries=0","function ask(q,eyebrow,done){\n  setMode('idle');\n  var tries=0")

# ---------- Ausprobieren und Aufträge ----------
section("/* ---------- Ausprobieren ---------- */","/* ---------- Merksatz und Ergebnis ---------- */",r'''/* ---------- Ausprobieren ---------- */
var X={p:1,n:0,e:1,q1:false,ch:{p:false,n:false,e:false}};
function renderExplore(){
  G.phase='explore';hud();
  panel('<div class="eyebrow">Zuerst ausprobieren</div><h2>Welches Teilchen bestimmt das Element?</h2>'+
    '<p>Unten im Bild liegen die drei Teilchen. Tippe sie an. Beobachte, wann sich der Name ändert.</p>'+
    '<p class="live" id="x-live"></p><p class="dim">Im Spiel darfst du frei mischen. In der Natur gibt es nur manche Mischungen.</p>'+
    '<button class="btn" type="button" data-act="xdone" id="xdone">Ich habe es herausgefunden</button><p class="dim" id="x-hint"></p>');
  setMode('explore');setAtom(X.p,X.n,fill(X.e));tray(['p','n','e']);
  function show(){
    readout();$('tc-p').textContent=X.p;$('tc-n').textContent=X.n;$('tc-e').textContent=X.e;
    var q=X.p-X.e;$('x-live').innerHTML='Name: <b>'+EL[X.p][1]+'</b> · Teilchen im Kern: <b>'+(X.p+X.n)+'</b> · Ladung: <b>'+(q===0?'ungeladen':(q>0?'+'+q:'−'+(-q)))+'</b>';
    var all=X.ch.p&&X.ch.n&&X.ch.e;$('xdone').disabled=!all;$('x-hint').textContent=all?'':'Ändere jede Teilchenart mindestens einmal.';
  }
  onTray=function(k,d){
    var max={p:10,n:12,e:10}[k],min=k==='p'?1:0,v=clamp(X[k]+d,min,max),old=fill(X.e),i;if(v===X[k])return;
    X[k]=v;X.ch[k]=true;
    if(k==='e'){var nw=fill(X.e);for(i=0;i<4;i++){if(nw[i]>old[i])addE3d(i);else if(nw[i]<old[i])remE3d(i)}A.shells=nw}
    else{A.p=X.p;A.n=X.n;if(T)buildNucleus(false);pulseT=now()}
    tone(k==='p'?330:k==='n'?260:620,k==='p'?440:k==='n'?300:760,0.07,'triangle',0.06);show();
  };
  actions.xdone=function(){
    function second(){X.q1=true;ask(Q_NEUTRON,'Noch eine Beobachtung',renderShellInfo)}
    if(X.q1){second()}else{ask(Q_EXPLORE,'Deine Beobachtung',second)}};
  show();
}
function renderShellInfo(){
  setMode('idle');setAtom(2,2,[2,0,0,0]);
  panel('<div class="eyebrow">Bevor es losgeht</div><h2>So ist die Hülle gebaut</h2>'+
    '<p class="lead">Die Elektronen sind in Schalen um den Kern verteilt. Die 1. Schale liegt am nächsten am Kern.</p>'+
    '<div class="merk"><b>Das brauchst du jetzt</b><ul><li>Die 1. Schale fasst nur 2 Elektronen.</li><li>Ein Atom ist ungeladen. Es hat gleich viele Elektronen wie Protonen.</li></ul></div>'+
    '<p>Um die Neutronen musst du dich nicht kümmern. Die Schmiede setzt sie für dich in den Kern: so viele, wie bei diesem Element in der Natur am häufigsten vorkommen.</p>'+
    '<p class="dim">Im Bild: ein Helium-Atom mit 2 Protonen, 2 Neutronen und 2 Elektronen in der 1. Schale.</p><button class="btn" type="button" data-act="first">Erster Auftrag</button>');
  actions.first=function(){G.phase='play';G.i=0;startMission()};
}

/* ---------- Aufträge ---------- */
function planMsg(t,cls){var fb=$('fb');if(fb){fb.className='fb '+(cls||'no');fb.textContent=t}}
function planShow(){
  if(!P)return;var nn=EL[P.p][2],e=P.s[0]+P.s[1]+P.s[2]+P.s[3],last=-1,i;for(i=0;i<4;i++){if(P.s[i]>0)last=i}
  if($('p-live'))$('p-live').innerHTML='Kern: <b>'+pl(P.p,'Proton')+'</b>. Das ist <b>'+EL[P.p][1]+'</b>. '+(nn?'Die Schmiede gibt '+pl(nn,'Neutron')+' dazu.':'Hier kommt kein Neutron dazu: Ein einzelnes Proton braucht keins.');
  if($('s-live'))$('s-live').innerHTML='Hülle: '+(last<0?'noch leer':'<b>'+P.s.slice(0,last+1).join(' | ')+'</b> ('+pl(e,'Elektron')+')');
  if($('tc-p'))$('tc-p').textContent=P.p;
  readout();placeRings();
}
function planAdd(i,uv){
  if(mode!=='plan'||!P)return;var tot=P.s[0]+P.s[1]+P.s[2]+P.s[3];
  if(P.s[i]>=10||tot>=24){planMsg('Mehr Elektronen passen im Spiel hier nicht hin.');return}
  P.s[i]++;A.shells=P.s.slice();addE3d(i,uv);tone(620+i*70,840+i*70,0.07,'triangle',0.06);planShow();
}
function planRem(i){
  if(mode!=='plan'||!P||P.s[i]<=0)return;
  P.s[i]--;A.shells=P.s.slice();remE3d(i);tone(420,300,0.06,'sine',0.05);planShow();
}
function startMission(){
  var m=MISSIONS[G.i];G.phase='play';hud();
  if(m.pre&&!m.preDone){m.preDone=true;ask(m.pre,'Erst vermuten',startMission);return}
  P={p:1,s:[0,0,0,0],tries:0,tip:G.level===1,shown:false};
  var e=EL[m.z],h='<div class="eyebrow">Auftrag '+(G.i+1)+' von '+MISSIONS.length+'</div><h2>'+m.auftrag+'</h2>'+
    '<div class="tile"><div class="box"><small>'+m.z+'</small><b>'+e[0]+'</b></div><div><b>'+e[1]+'</b><br><span class="dim">Ordnungszahl '+m.z+'</span></div></div>'+
    '<div class="group"><h3>Dein Atom</h3><p class="live" id="p-live"></p><p class="live" id="s-live"></p></div>'+
    '<p class="dim">'+(G.i===0?'So baust du: Tippe unten im Bild auf das Proton, bis der Kern stimmt. Zieh dann Elektronen auf eine Schale. Du kannst eine Schale auch antippen. Mit dem Minus nimmst du ein Teilchen wieder weg.':'Proton antippen. Elektronen auf die Schalen ziehen oder die Schale antippen.')+'</p>'+
    '<div class="merk" id="tipbox" '+(P.tip?'':'hidden')+'><b>Merkhilfe</b>'+RULES+'</div>'+
    '<p class="fb" id="fb" role="status"></p>'+
    '<button class="btn" type="button" data-act="forge" id="forge">Atom schmieden</button>'+
    (G.level===2?'<button class="btn ghost" type="button" data-act="tip" id="tipbtn">Tipp zeigen</button>':'')+
    '<button class="btn ghost" type="button" data-act="solve" id="solve" hidden>Lösung zeigen</button>';
  panel(h);
  setMode('plan');setAtom(1,0,[0,0,0,0]);tray(['p','e']);ringsOn(true);
  onTray=function(k,d){
    if(k!=='p')return;var v=clamp(P.p+d,1,20);if(v===P.p)return;
    P.p=v;A.p=v;A.n=EL[v][2];if(T)buildNucleus(false);pulseT=now();tone(d>0?300:240,d>0?430:180,0.08,'triangle',0.07);planShow();
  };
  actions.tip=function(b){$('tipbox').hidden=false;b.hidden=true};
  actions.solve=function(b){var f=fill(m.z);P.p=m.z;P.s=f.slice();P.shown=true;setAtom(m.z,EL[m.z][2],f);b.hidden=true;$('tipbox').hidden=false;planShow();
    planMsg('So stimmt es: '+m.z+' Protonen, Schalen '+used(f).join(' | ')+'. Vergleiche mit der Merkhilfe. Dann schmiede das Atom.')};
  actions.forge=function(){var msg=check(m);
    if(msg){P.tries++;planMsg(msg);shake=1;tone(200,110,0.25,'sawtooth',0.07);G.serie=0;
      if(G.level===3||P.tries>=2){$('tipbox').hidden=false;if($('tipbtn'))$('tipbtn').hidden=true}
      if(P.tries>=3)$('solve').hidden=false;return}
    forge(m)};
  planShow();
}
function check(m){
  var e=P.s[0]+P.s[1]+P.s[2]+P.s[3],nm=EL[m.z][1];
  if(P.p!==m.z)return nm+' hat die Ordnungszahl '+m.z+'. Du hast '+pl(P.p,'Proton')+' gewählt. Das wäre '+EL[P.p][1]+'.';
  if(e!==P.p)return 'Du hast '+pl(P.p,'Proton')+', aber '+pl(e,'Elektron')+'. Dann wäre das Teilchen geladen. Ein Atom ist ungeladen.';
  if(P.s[0]>2)return 'Die 1. Schale fasst nur 2 Elektronen.';
  for(var i=1;i<4;i++){if(P.s[i]>8)return 'Die '+(i+1)+'. Schale fasst hier nur 8 Elektronen. Du hast '+P.s[i]+' hineingesetzt.'}
  if(P.s[0]<2&&(P.s[1]+P.s[2]+P.s[3])>0)return 'Die 1. Schale ist noch nicht voll. Erst wenn eine Schale voll ist, wird die nächste besetzt.';
  for(i=1;i<3;i++){if(P.s[i]<8&&P.s[i+1]>0)return 'Die '+(i+1)+'. Schale hat erst '+pl(P.s[i],'Elektron')+'. Erst wenn sie mit 8 voll ist, wird die nächste besetzt.'}
  return '';
}
function forge(m){
  var bs=$('panel-body').querySelectorAll('button');for(var i=0;i<bs.length;i++){bs[i].disabled=true}
  var pts=P.shown?10:(P.tries===0?100:P.tries===1?60:30),bonus=0;
  if(P.tries===0&&!P.shown){G.serie++;G.firstTry++;bonus=Math.min(100,20*(G.serie-1))}else{G.serie=0}
  setMode('idle');planMsg('Passt. Dein Atom wird geschmiedet.','ok');fxForge();
  setTimeout(function(){tone(392,784,0.35,'triangle',0.1);if(G.cards.indexOf(m.z)<0)G.cards.push(m.z);award(pts+bonus);renderCard(m,pts,bonus)},calm?300:1350);
}
function renderCard(m,pts,bonus){
  var e=EL[m.z],f=used(fill(m.z));
  panel('<div class="eyebrow">Neue Karte für dein Album</div>'+
    '<div class="karte"><div class="sym">'+e[0]+'</div><div class="nm">'+e[1]+'</div><div class="oz">Ordnungszahl '+m.z+'</div>'+
    '<dl><dt>Im Kern</dt><dd>'+pl(m.z,'Proton')+', '+pl(e[2],'Neutron')+'</dd><dt>Schalen</dt><dd>'+f.join(' | ')+'</dd><dt>Außenelektronen</dt><dd>'+f[f.length-1]+'</dd>'+
    '<dt>Im Alltag</dt><dd>'+m.alltag+'</dd><dt>Dort als</dt><dd>'+m.form+'</dd></dl></div>'+
    '<p><b>+'+pts+' Punkte</b>'+(bonus?' und <b>+'+bonus+'</b> für '+G.serie+' Treffer in Folge':'')+'</p>'+
    (m.extra?'<div class="merk"><b>Zum Weiterdenken</b>'+m.extra+'</div>':'')+
    '<p class="dim">Dreh dein Atom. Zähl die Elektronen außen nach.</p>'+
    '<button class="btn" type="button" data-act="next">'+(G.i===MISSIONS.length-1?'Weiter zum Modell-Check':'Nächster Auftrag')+'</button>');
  actions.next=function(){
    function go(){G.i++;if(G.i>=MISSIONS.length){G.phase='end';hud();ask(Q_MODEL,'Fast geschafft',renderSatz)}else{startMission()}}
    if(m.profi&&G.level>=m.profi.min&&!m.profiDone){m.profiDone=true;ask(m.profi,'Profi-Frage',go)}else{go()}};
}

''')

# ---------- Steuerung ----------
section("/* ---------- Steuerung und Schleife ---------- */","/* ---------- Start ---------- */",r'''/* ---------- Steuerung und Schleife ---------- */
var st=$('stage'),pd=null,tap=null,ghostEl=$('ghost');
$('tray').addEventListener('click',function(ev){
  var b=ev.target.closest?ev.target.closest('button'):null;if(!b||!onTray)return;
  var k=b.getAttribute('data-t');if(mode==='plan'&&k==='e')return;onTray(k,parseInt(b.getAttribute('data-d'),10));
});
// Das Elektron aus dem Vorrat nehmen und auf eine Schale ziehen
$('tray').addEventListener('pointerdown',function(ev){
  var b=ev.target.closest?ev.target.closest('.orb.e'):null;if(!b||mode!=='plan')return;
  ev.preventDefault();pd={x0:ev.clientX,y0:ev.clientY,moved:false};ghostEl.hidden=false;ghostEl.style.left=ev.clientX+'px';ghostEl.style.top=ev.clientY+'px';
});
$('rings').addEventListener('click',function(ev){var b=ev.target.closest?ev.target.closest('button'):null;if(b)planRem(parseInt(b.parentNode.getAttribute('data-i'),10))});
st.addEventListener('pointerdown',function(e){
  if(e.target.closest&&(e.target.closest('button')||e.target.closest('#tray')||e.target.closest('.rl')))return;
  drag=true;lx=e.clientX;ly=e.clientY;tap={x:e.clientX,y:e.clientY,t:performance.now()};
});
window.addEventListener('pointermove',function(e){
  if(pd){ghostEl.style.left=e.clientX+'px';ghostEl.style.top=e.clientY+'px';if(Math.abs(e.clientX-pd.x0)+Math.abs(e.clientY-pd.y0)>8)pd.moved=true;
    var z=zoneAt(e.clientX,e.clientY);hoverShell=z.k==='shell'?z.i:-1;return}
  if(!drag)return;rotY+=(e.clientX-lx)*0.008;rotX=clamp(rotX+(e.clientY-ly)*0.008,-1.3,1.3);lx=e.clientX;ly=e.clientY;
});
window.addEventListener('pointerup',function(e){
  var z;
  if(pd){z=zoneAt(e.clientX,e.clientY);var mv=pd.moved;pd=null;ghostEl.hidden=true;hoverShell=-1;
    if(z.k==='shell'){planAdd(z.i,z.u)}
    else if(z.k==='nuc'){planMsg('Elektronen gehören in die Hülle. Im Kern sind nur Protonen und Neutronen.')}
    else if(!mv){planMsg('Zieh das Elektron auf eine Schale. Du kannst eine Schale auch antippen.')}
    return}
  if(tap&&mode==='plan'&&performance.now()-tap.t<450&&Math.abs(e.clientX-tap.x)+Math.abs(e.clientY-tap.y)<10){
    z=zoneAt(e.clientX,e.clientY);
    if(z.k==='shell'){planAdd(z.i,z.u)}else if(z.k==='nuc'){planMsg('Den Kern baust du unten mit dem Proton. Elektronen gehören in die Hülle.')}}
  tap=null;drag=false;
});
window.addEventListener('pointercancel',function(){pd=null;ghostEl.hidden=true;hoverShell=-1;tap=null;drag=false});
var last=performance.now(),acc=0,nfr=0,low=0;
function frame(nowMs){
  requestAnimationFrame(frame);
  var dt=Math.min(0.05,(nowMs-last)/1000),t=nowMs/1000;last=nowMs;
  if(view3d&&T){render3d(dt,t)}else{draw2d(t)}
  if(mode==='plan')placeRings();
  acc+=dt;nfr++;
  if(acc>2.5){var fps=Math.round(nfr/acc);$('fps').textContent='Testanzeige: '+fps+' Bilder pro Sekunde · '+(view3d?(T&&T.bloomOn?'3D mit Leuchten':'3D'):'einfach');
    if(view3d&&T){
      if(fps<28){if(T.pr>1){T.pr=1;T.r.setPixelRatio(1);sizeStage()}else if(T.bloomOn){T.bloomOn=false}
        else if(fps<16){low++;if(low>=2){setView(false);toast('Einfache Ansicht: Das Gerät ist für 3D zu langsam.',3500)}}}
      else{low=0}}
    acc=0;nfr=0}
}

''')
rep("function toast(msg){var t=$('toast');t.textContent=msg;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('on')},1500)}",
    "function toast(msg){var t=$('toast');t.textContent=msg;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('on')},1500)}")
open(p,'w',encoding='utf-8').write(s)
js=re.findall(r'<script>(.*?)</script>',s,re.S)[0]; open('/tmp/base.js','w').write(js)
print('ok',len(s))
