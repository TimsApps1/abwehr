/* ---------- Goldfolien-Versuch in 3D ---------- */
// Stufen der Grafik: GF.gq 2 = 3D-Labor, 1 = gezeichnete Grafik (Ersatz), 0 = ganz einfache Grafik.
var G3=null;
function g3Tex(){var c=document.createElement('canvas');c.width=c.height=128;var g=c.getContext('2d'),gr=g.createRadialGradient(64,64,0,64,64,64);
  gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(0.22,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)}
function g3RingTex(){var c=document.createElement('canvas');c.width=c.height=128;var g=c.getContext('2d');g.strokeStyle='rgba(255,255,255,1)';g.lineWidth=7;g.beginPath();g.arc(64,64,52,0,7);g.stroke();return new THREE.CanvasTexture(c)}
function g3Sprite(tex,col,op){var m=new THREE.SpriteMaterial({map:tex,color:col,opacity:op,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false});return new THREE.Sprite(m)}
function g3Buf(n,mat,lines){var geo=new THREE.BufferGeometry(),pos=new Float32Array(n*3),col=new Float32Array(n*3);
  geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('color',new THREE.BufferAttribute(col,3));geo.setDrawRange(0,0);
  var o=lines?new THREE.LineSegments(geo,mat):new THREE.Points(geo,mat);o.frustumCulled=false;return {o:o,geo:geo,pos:pos,col:col,n:0,cap:n}}
function g3Init(){
  if(G3)return G3;if(typeof THREE==='undefined')return null;
  var st=$('stage'),cv=document.createElement('canvas');cv.id='gold3';st.insertBefore(cv,$('gold'));
  var r;try{r=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'})}catch(e){cv.remove();return null}
  r.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
  var o={r:r,cv:cv,tex:g3Tex(),ring:g3RingTex(),yaw:-0.55,pitch:0.3,dist:27,drag:null,gf:null,stamped:0};
  // Hintergrund mit leichtem Verlauf
  var bc=document.createElement('canvas');bc.width=8;bc.height=256;var bg=bc.getContext('2d'),bgr=bg.createLinearGradient(0,0,0,256);bgr.addColorStop(0,'#101826');bgr.addColorStop(1,'#05070b');bg.fillStyle=bgr;bg.fillRect(0,0,8,256);
  /* --- Szene Labor --- */
  var L=new THREE.Scene();L.background=new THREE.CanvasTexture(bc);o.lab=L;
  L.add(new THREE.AmbientLight(0x8090b0,0.55));
  var k1=new THREE.PointLight(0xfff0c8,1.4,60);k1.position.set(-4,6,8);L.add(k1);o.k1=k1;
  var k2=new THREE.PointLight(0x9fd8ff,0.8,60);k2.position.set(6,-3,-6);L.add(k2);
  var R=7;o.R=R;
  // Bodenplatte des Labortischs
  var grid=new THREE.GridHelper(40,40,0x1e2a3a,0x141c28);grid.position.y=-R-0.6;L.add(grid);
  // Leuchtschirm: Kugel aus Zinksulfid mit Loch für den Strahl
  var sg=new THREE.SphereGeometry(R,48,32,0,Math.PI*2,0.1,Math.PI-0.1);
  var scr=new THREE.Mesh(sg,new THREE.MeshBasicMaterial({color:0x5cff9a,transparent:true,opacity:0.045,side:THREE.BackSide,depthWrite:false}));scr.rotation.z=Math.PI/2;L.add(scr);
  var lm=new THREE.LineBasicMaterial({color:0x5cff9a,transparent:true,opacity:0.12,depthWrite:false}),pts,i0,j0;
  // Breitenkreise um die Strahlachse und Längslinien: so sieht der Schirm aus wie eine Kugel aus Glas
  for(i0=1;i0<9;i0++){var th0=i0/9*Math.PI;if(th0>Math.PI-0.12)continue;pts=[];for(j0=0;j0<=72;j0++){var a0=j0/72*Math.PI*2;pts.push(new THREE.Vector3(Math.cos(th0)*R,Math.sin(th0)*Math.cos(a0)*R,Math.sin(th0)*Math.sin(a0)*R))}L.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),lm))}
  for(i0=0;i0<12;i0++){var a1=i0/12*Math.PI*2;pts=[];for(j0=0;j0<=40;j0++){var th1=j0/40*(Math.PI-0.12);pts.push(new THREE.Vector3(Math.cos(th1)*R,Math.sin(th1)*Math.cos(a1)*R,Math.sin(th1)*Math.sin(a1)*R))}L.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),lm))}
  var eq=new THREE.Mesh(new THREE.TorusGeometry(R,0.035,6,120),new THREE.MeshBasicMaterial({color:0x7dffae,transparent:true,opacity:0.35}));eq.rotation.x=Math.PI/2;L.add(eq);
  // Goldfolie
  var fm=new THREE.MeshStandardMaterial({color:0xe0b040,metalness:0.75,roughness:0.28,emissive:0x5a3c00,emissiveIntensity:0.5,side:THREE.DoubleSide});
  var foil=new THREE.Mesh(new THREE.BoxGeometry(0.04,2.6,2.6),fm);L.add(foil);o.foil=foil;
  var fr=new THREE.Mesh(new THREE.BoxGeometry(0.12,2.9,2.9),new THREE.MeshStandardMaterial({color:0x3a404c,metalness:0.6,roughness:0.5}));fr.scale.set(1,1,1);
  var frame=new THREE.Group();[[0,1.4,0,2.9,0.15],[0,-1.4,0,2.9,0.15],[0,0,1.4,0.15,2.9],[0,0,-1.4,0.15,2.9]].forEach(function(b){var m=new THREE.Mesh(new THREE.BoxGeometry(0.14,b[3]===2.9?0.15:2.9,b[3]===2.9?2.9:0.15),fr.material);m.position.set(b[0],b[1],b[2]);frame.add(m)});L.add(frame);
  var stand=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.08,R-0.9,8),fr.material);stand.position.y=-1.45-(R-0.9)/2+0.1;L.add(stand);
  o.foilGlow=g3Sprite(o.tex,0xffd66b,0.25);o.foilGlow.scale.set(4,4,1);L.add(o.foilGlow);
  // Strahler im Bleiblock, außerhalb des Schirms
  var lead=new THREE.Mesh(new THREE.BoxGeometry(2.2,2.2,2.2),new THREE.MeshStandardMaterial({color:0x4a5260,metalness:0.4,roughness:0.65}));lead.position.set(-R-2.4,0,0);L.add(lead);
  var hole=new THREE.Mesh(new THREE.CylinderGeometry(0.28,0.28,0.4,16),new THREE.MeshBasicMaterial({color:0x061008}));hole.rotation.z=Math.PI/2;hole.position.set(-R-1.25,0,0);L.add(hole);
  o.srcGlow=g3Sprite(o.tex,0x96ffaa,0.9);o.srcGlow.position.set(-R-1.1,0,0);o.srcGlow.scale.set(1.6,1.6,1);L.add(o.srcGlow);
  var sl=new THREE.PointLight(0x7dff9a,0.9,6);sl.position.set(-R-0.8,0,0);L.add(sl);o.srcL=sl;
  // Strahl
  var bm=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.16,R+1,16,1,true),new THREE.MeshBasicMaterial({color:0xc8ffd6,transparent:true,opacity:0.07,blending:THREE.AdditiveBlending,depthWrite:false}));
  bm.rotation.z=Math.PI/2;bm.position.set(-(R+1)/2,0,0);L.add(bm);o.beam=bm;
  // Treffer, Leuchtspuren und Köpfe der Teilchen
  o.hits=g3Buf(4000,new THREE.PointsMaterial({size:0.5,map:o.tex,vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));L.add(o.hits.o);
  o.trl=g3Buf(800,new THREE.LineBasicMaterial({vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}),true);L.add(o.trl.o);
  o.heads=g3Buf(400,new THREE.PointsMaterial({size:0.45,map:o.tex,vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));L.add(o.heads.o);
  o.fx=[];for(var i=0;i<40;i++){var s=g3Sprite(o.tex,0xffffff,0);s.visible=false;L.add(s);o.fx.push({s:s,t:0,d:1,big:0})}
  o.wave=g3Sprite(o.ring,0xffa060,0);o.wave.visible=false;L.add(o.wave);
  o.camL=new THREE.PerspectiveCamera(42,1,0.1,200);
  /* --- Szene Atom --- */
  var A3=new THREE.Scene();A3.background=L.background;o.atom=A3;
  A3.add(new THREE.AmbientLight(0x8090b0,0.7));var al=new THREE.PointLight(0xffffff,1.2,40);al.position.set(3,4,8);A3.add(al);
  o.cloud=g3Sprite(o.tex,0x4f86ff,0.22);o.cloud.scale.set(10.5,10.5,1);A3.add(o.cloud);
  var ring=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(Array.from({length:96},function(_,i){var a=i/96*Math.PI*2;return new THREE.Vector3(Math.cos(a)*4,Math.sin(a)*4,0)})),new THREE.LineDashedMaterial({color:0x86d6ff,dashSize:0.12,gapSize:0.28,transparent:true,opacity:0.45}));ring.computeLineDistances();A3.add(ring);
  o.nuc=new THREE.Group();var pm=new THREE.MeshStandardMaterial({color:0xff7a3c,emissive:0xc2380a,emissiveIntensity:0.8,roughness:0.4}),nm=new THREE.MeshStandardMaterial({color:0xb8c2d6,emissive:0x222a38,emissiveIntensity:0.5,roughness:0.5}),ng=new THREE.SphereGeometry(0.045,12,8);
  for(i=0;i<14;i++){var b=new THREE.Mesh(ng,i%2?nm:pm),a2=i*2.4,rr=0.06*Math.sqrt(i/14+0.05);b.position.set(Math.cos(a2)*rr,Math.sin(a2)*rr,(i%3-1)*0.03);o.nuc.add(b)}A3.add(o.nuc);
  o.nucGlow=g3Sprite(o.tex,0xff8040,0.9);o.nucGlow.scale.set(1.1,1.1,1);A3.add(o.nucGlow);
  o.el=[];for(i=0;i<7;i++){var e=g3Sprite(o.tex,0x86d6ff,0.9);e.scale.set(0.42,0.42,1);A3.add(e);o.el.push({s:e,r:1.3+Math.random()*2.5,a:Math.random()*7,w:(0.5+Math.random()*0.7)*(Math.random()<0.5?-1:1),tilt:Math.random()*Math.PI,ph:Math.random()*7})}
  o.fRings=[];for(i=1;i<=3;i++){var fr2=new THREE.Mesh(new THREE.RingGeometry(i*0.55-0.02,i*0.55+0.02,64),new THREE.MeshBasicMaterial({color:0xff6e46,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));A3.add(fr2);o.fRings.push(fr2)}
  o.lat=g3Buf(1500,new THREE.PointsMaterial({size:7,map:o.tex,vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));A3.add(o.lat.o);
  o.ltr=[];for(i=0;i<15;i++){var lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(1400*3),3));lg.setDrawRange(0,0);var ln=new THREE.Line(lg,new THREE.LineBasicMaterial({color:0x86d6ff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));ln.frustumCulled=false;A3.add(ln);o.ltr.push(ln)}
  o.head=g3Sprite(o.tex,0xffffff,1);o.head.scale.set(0.6,0.6,1);o.head.visible=false;A3.add(o.head);
  o.gun=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.5,0.5),new THREE.MeshStandardMaterial({color:0x4a5260,metalness:0.4,roughness:0.6}));A3.add(o.gun);
  o.gunGlow=g3Sprite(o.tex,0x96ffaa,0.8);o.gunGlow.scale.set(0.7,0.7,1);A3.add(o.gunGlow);
  o.win=g3Sprite(o.tex,0xff9a50,0);o.win.visible=false;A3.add(o.win);o.winR=g3Sprite(o.ring,0xffb070,0);o.winR.visible=false;A3.add(o.winR);
  o.camA=new THREE.PerspectiveCamera(40,1,0.05,400);
  // Drehen mit dem Finger im Labor
  var top=$('gold');
  top.addEventListener('pointerdown',function(ev){if(GF&&GF.gq===2&&GF.mode==='foil')o.drag={x:ev.clientX,y:ev.clientY,yaw:o.yaw,pitch:o.pitch}});
  top.addEventListener('pointermove',function(ev){if(o.drag&&GF&&GF.mode==='foil'){o.yaw=o.drag.yaw+(ev.clientX-o.drag.x)*0.008;o.pitch=Math.max(-0.2,Math.min(1.2,o.drag.pitch+(ev.clientY-o.drag.y)*0.006));o.lastDrag=performance.now()}});
  ['pointerup','pointercancel','pointerleave'].forEach(function(n){top.addEventListener(n,function(){o.drag=null})});
  G3=o;return o;
}
function g3Size(){if(!G3||!GF)return;G3.r.setSize(GF.W,GF.H,false);G3.cv.style.width=GF.W+'px';G3.cv.style.height=GF.H+'px';G3.camL.aspect=GF.W/GF.H;G3.camL.updateProjectionMatrix();G3.camA.aspect=GF.W/GF.H;G3.camA.updateProjectionMatrix()}
function g3Show(on){if(G3)G3.cv.hidden=!on}
// Richtung und Startpunkt eines Teilchens im Raum
function g3Path(p){var o=G3,R=o.R,y0=(p.yr-0.5)*0.5,z0=((p.zr==null?0.5:p.zr)-0.5)*0.5,th=Math.abs(p.th),ph=p.ph||0,
  dx=Math.cos(th),dy=Math.sin(th)*Math.cos(ph),dz=Math.sin(th)*Math.sin(ph),b=y0*dy+z0*dz,c=y0*y0+z0*z0-R*R*0.985,tt=-b+Math.sqrt(b*b-c);
  return {y0:y0,z0:z0,hx:dx*tt,hy:y0+dy*tt,hz:z0+dz*tt}}
function g3At(p,dt,q,out){var x1=-G3.R-1.2;if(dt<260){var u=dt/260;out[0]=x1+(0-x1)*u;out[1]=q.y0;out[2]=q.z0}else{var u2=Math.min(1,(dt-260)/420);out[0]=q.hx*u2;out[1]=q.y0+(q.hy-q.y0)*u2;out[2]=q.z0+(q.hz-q.z0)*u2}return out}
var G3C={t:[0.62,0.86,1],d:[1,0.84,0.42],b:[1,0.48,0.24]};
function g3Stamp(m){var o=G3,h=o.hits;if(h.n>=h.cap)h.n=0;var q=g3Path({th:m[0],yr:m[1],ph:m[3]||0,zr:m[4]}),c=G3C[m[2]]||G3C.t,i=h.n*3,f=m[2]==='t'?0.6:1.3;
  h.pos[i]=q.hx;h.pos[i+1]=q.hy;h.pos[i+2]=q.hz;h.col[i]=c[0]*f;h.col[i+1]=c[1]*f;h.col[i+2]=c[2]*f;h.n++;h.geo.setDrawRange(0,Math.max(h.n,h.geo.drawRange.count));h.geo.attributes.position.needsUpdate=true;h.geo.attributes.color.needsUpdate=true}
function g3Flash(x,y,z,col,big,t){var o=G3;for(var i=0;i<o.fx.length;i++){var f=o.fx[i];if(!f.s.visible){f.s.visible=true;f.s.position.set(x,y,z);f.s.material.color.setRGB(col[0],col[1],col[2]);f.t=t;f.d=big?1400:500;f.big=big;return}}}
function g3Proj(x,y,z,cam){var v=new THREE.Vector3(x,y,z).project(cam);return [(v.x+1)/2*GF.W,(1-v.y)/2*GF.H,v.z<1]}
/* Labor zeichnen */
function g3DrawFoil(t){
  var o=G3,i,p;if(o.gf!==GF){o.gf=GF;o.stamped=0;o.hits.n=0;o.hits.geo.setDrawRange(0,0);o.fx.forEach(function(f){f.s.visible=false})}
  while(o.stamped<GF.marks.length){g3Stamp(GF.marks[o.stamped]);o.stamped++}
  if(!o.drag&&!(o.lastDrag&&t-o.lastDrag<4000))o.yaw+=0.00006*16;
  var cam=o.camL,sh=GF.shake3>0?GF.shake3:0;cam.position.set(Math.sin(o.yaw)*Math.cos(o.pitch)*o.dist+(sh?Math.sin(t*0.07)*0.25*sh:0),Math.sin(o.pitch)*o.dist,Math.cos(o.yaw)*Math.cos(o.pitch)*o.dist);cam.position.x-=2.2;cam.lookAt(-2.2,-0.5,0);if(GF.shake3>0)GF.shake3=Math.max(0,GF.shake3-0.03);
  var pu=0.8+0.2*Math.sin(t/260);o.srcGlow.material.opacity=0.75*pu;o.srcL.intensity=0.7*pu;o.k1.position.set(Math.sin(t/1400)*6,6,Math.cos(t/1400)*8);
  o.foilGlow.material.opacity=0.18+0.06*Math.sin(t/700);o.beam.material.opacity=0.05+0.02*Math.sin(t/90);
  // fliegende Teilchen
  var tr=o.trl,hd=o.heads,n=0,m=0,a=[0,0,0],b=[0,0,0],c=[0,0,0];
  for(i=0;i<GF.parts.length&&n<399&&m<399;i++){p=GF.parts[i];var dt=t-p.s;if(dt<0)continue;if(!p.q)p.q=g3Path(p);g3At(p,dt,p.q,a);g3At(p,Math.max(0,dt-90),p.q,b);
    var bb=p.k==='b'&&dt>260,col=bb?G3C.b:G3C.t;
    if(dt>260&&dt-90<260){g3At(p,259.9,p.q,c);tr.pos.set([b[0],b[1],b[2],c[0],c[1],c[2]],n*6);tr.col.set([0,0,0,col[0],col[1],col[2]],n*6);n++;tr.pos.set([c[0],c[1],c[2],a[0],a[1],a[2]],n*6);tr.col.set([col[0]*0.5,col[1]*0.5,col[2]*0.5,col[0],col[1],col[2]],n*6);n++}
    else{tr.pos.set([b[0],b[1],b[2],a[0],a[1],a[2]],n*6);tr.col.set([0,0,0,col[0],col[1],col[2]],n*6);n++}
    hd.pos.set(a,m*3);hd.col.set(col,m*3);m++}
  tr.geo.setDrawRange(0,n*2);tr.geo.attributes.position.needsUpdate=true;tr.geo.attributes.color.needsUpdate=true;
  hd.geo.setDrawRange(0,m);hd.geo.attributes.position.needsUpdate=true;hd.geo.attributes.color.needsUpdate=true;
  // neue Treffer und Rückpraller aus dem gemeinsamen Ablauf übernehmen
  for(i=GF.fl.length-1;i>=0;i--){var F=GF.fl[i];if(F.g3)continue;F.g3=1;var q=F.p.q||g3Path(F.p);
    if(F.k==='wave'){o.wave.visible=true;o.wave.position.set(0,q.y0,q.z0);o.waveT=t;GF.shake3=1}
    else{g3Flash(q.hx,q.hy,q.hz,G3C[F.k]||G3C.t,F.k==='b'?1:0,t);if(F.k==='b'){GF.back3={x:q.hx,y:q.hy,z:q.hz,t:t}}}}
  GF.fl=GF.fl.filter(function(F){return t-F.t<1500});
  for(i=0;i<o.fx.length;i++){var f=o.fx[i];if(!f.s.visible)continue;var u=(t-f.t)/f.d;if(u>=1){f.s.visible=false;continue}var sz=(f.big?3.2:1.0)*(1-u)+0.2;f.s.scale.set(sz,sz,1);f.s.material.opacity=1-u}
  if(o.wave.visible){var u3=(t-o.waveT)/700;if(u3>=1){o.wave.visible=false}else{var w=0.5+u3*5;o.wave.scale.set(w,w,1);o.wave.material.opacity=0.9*(1-u3)}}
  o.r.render(o.lab,cam);
}
/* Beschriftungen über dem 3D-Bild */
function g3LabelsFoil(g,t){
  var o=G3,cam=o.camL,W=GF.W,H=GF.H;g.clearRect(0,0,W,H);g.font='600 13px sans-serif';g.textAlign='center';
  var s=g3Proj(-o.R-2.4,1.6,0,cam);if(s[2]){g.fillStyle='#b8c2d6';g.fillText('Strahler in Blei',s[0],s[1])}
  var f=g3Proj(0,1.75,0,cam);if(f[2]){g.fillStyle='#ffd66b';g.font='700 14px sans-serif';g.fillText('Goldfolie',f[0],f[1]);g.font='500 11px sans-serif';g.fillStyle='rgba(255,214,107,.7)';g.fillText('etwa 1000 Atome dick',f[0],f[1]+15)}
  var l=g3Proj(0,o.R+0.5,0,cam);if(l[2]){g.font='700 13px sans-serif';g.fillStyle='rgba(150,255,170,.9)';g.fillText('Leuchtschirm',l[0],l[1])}
  if(GF.back3&&t-GF.back3.t<1400){var b=g3Proj(GF.back3.x,GF.back3.y,GF.back3.z,cam),u=(t-GF.back3.t)/1400;if(b[2]){g.font='800 '+Math.round(18+u*8)+'px sans-serif';g.fillStyle='rgba(255,170,120,'+(1-u)+')';g.fillText('Zurück!',b[0],b[1]-20-u*30)}}
  g.textAlign='left';g.font='500 12px sans-serif';g.fillStyle='rgba(255,255,255,.55)';g.fillText('Jedes Aufblitzen ist ein Treffer.',18,26);g.fillText('Zieh mit dem Finger, dann dreht sich das Labor.',18,44);
}
/* Atom: Zielen auf den Kern, mit Flug in die Folie hinein */
function g3DrawAtom(t){
  var o=G3,W=GF.W,H=GF.H,cx=W*0.55,cy=H*0.5,Ra=Math.min(W,H)*0.42,k=4/Ra,i,cam=o.camA,fov=40*Math.PI/180,D=H*k/(2*Math.tan(fov/2));
  var camX=(W/2-cx)*k,camY=-(H/2-cy)*k,ti=GF.intro?t-GF.intro:9e9,lat=o.lat;
  if(o.gfA!==GF){o.gfA=GF;o.ltr.forEach(function(l){l.material.opacity=0;l.geometry.setDrawRange(0,0)});
    // Gitter aus Gold-Atomen für den Flug in die Folie
    var n=0;for(var lz=0;lz<3;lz++)for(var ix=-12;ix<=12;ix++)for(var iy=-12;iy<=12;iy++){if(n>=lat.cap)break;var ax=ix*8.6+(iy%2?4.3:0),ay=iy*7.45,az=-lz*8.6;if(ix===0&&iy===0&&lz===0)continue;lat.pos.set([ax,ay,az],n*3);var f2=0.45-lz*0.12;lat.col.set([0.3*f2,0.55*f2,1*f2],n*3);n++}
    lat.n=n;lat.geo.setDrawRange(0,n);lat.geo.attributes.position.needsUpdate=true;lat.geo.attributes.color.needsUpdate=true}
  var e=Math.min(1,ti/1600),ez=e*e*(3-2*e),zc=ti<1600?D+(D*60-D)*(1-ez):D;
  cam.position.set(camX,camY,zc);cam.lookAt(camX,camY,0);
  lat.o.visible=ti<1900;lat.o.material.opacity=ti<1600?1:Math.max(0,1-(ti-1600)/300);lat.o.material.size=10;
  // Elektronen in der fast leeren Hülle
  for(i=0;i<o.el.length;i++){var el=o.el[i],an=el.a+t/1000*el.w;el.s.position.set(Math.cos(an)*el.r,Math.sin(an)*el.r*Math.cos(el.tilt),Math.sin(an)*el.r*Math.sin(el.tilt));el.s.material.opacity=0.55+0.35*Math.sin(t/300+el.ph)}
  var p=GF.parts[0],near=0;
  if(p){var wx=(p.x-cx)*k,wy=-(p.y-cy)*k;near=Math.max(0,1-Math.hypot(p.x-cx,p.y-cy)/170)}
  o.fRings.forEach(function(r,j){r.material.opacity=near*0.6/(j+1);var s=1+0.06*Math.sin(t/90+j);r.scale.set(s,s,1)});
  var kp=1+0.12*Math.sin(t/300)+near*0.8;o.nucGlow.scale.set(1.1*kp,1.1*kp,1);o.nuc.rotation.z=t/2000;o.nuc.rotation.y=t/2600;
  // Abschussrampe
  var ay2=Math.max(40,Math.min(H-20,GF.aimY)),gx=(W*0.04-cx)*k,gy=-(ay2-cy)*k;o.gun.position.set(gx,gy,0);o.gunGlow.position.set(gx+0.3,gy,0.1);o.gun.visible=o.gunGlow.visible=!GF.won;
  // alte Spuren
  for(i=0;i<o.ltr.length;i++){var ln=o.ltr[i],trd=GF.trails[GF.trails.length-1-i];if(!trd){ln.material.opacity=0;continue}
    if(ln.userData.src!==trd){ln.userData.src=trd;var arr=ln.geometry.attributes.position.array,m=Math.min(trd.p.length,1400);for(var j=0;j<m;j++){arr[j*3]=(trd.p[j][0]-cx)*k;arr[j*3+1]=-(trd.p[j][1]-cy)*k;arr[j*3+2]=0}ln.geometry.setDrawRange(0,m);ln.geometry.attributes.position.needsUpdate=true;ln.material.color.setHex(trd.b?0xff7a3c:0x86d6ff)}
    ln.material.opacity=Math.max(0.12,1-(t-trd.t)/9000)*(trd.b?1:0.55)}
  // aktives Teilchen: Spur und Kopf
  var act=o.ltr[o.ltr.length-1];
  if(p){var arr2=act.geometry.attributes.position.array,mm=Math.min(p.pts.length,1399);for(j=0;j<mm;j++){arr2[j*3]=(p.pts[j][0]-cx)*k;arr2[j*3+1]=-(p.pts[j][1]-cy)*k;arr2[j*3+2]=0}arr2[mm*3]=wx;arr2[mm*3+1]=wy;arr2[mm*3+2]=0;act.geometry.setDrawRange(0,mm+1);act.geometry.attributes.position.needsUpdate=true;act.material.opacity=0.95;act.material.color.setHex(0xe6f5ff);act.userData.src=null;
    o.head.visible=true;o.head.position.set(wx,wy,0.05)}else{o.head.visible=false;if(!act.userData.src)act.material.opacity=0}
  // Treffer am Kern
  var wf=GF.fl.filter(function(F){return F.k==='win'})[0];
  if(wf&&t-wf.t<1500){var u=(t-wf.t)/1500;o.win.visible=o.winR.visible=true;o.win.scale.set(6*(1-u)+0.5,6*(1-u)+0.5,1);o.win.material.opacity=1-u;var rs=0.5+u*8;o.winR.scale.set(rs,rs,1);o.winR.material.opacity=1-u}else{o.win.visible=o.winR.visible=false}
  o.r.render(o.atom,cam);
}
function g3LabelsAtom(g,t){
  var W=GF.W,H=GF.H,cx=W*0.55,cy=H*0.5,Ra=Math.min(W,H)*0.42,ti=GF.intro?t-GF.intro:9e9;g.clearRect(0,0,W,H);
  if(ti<1600){var e=ti/1600;g.fillStyle='rgba(255,255,255,'+Math.min(1,(1-e)*2)+')';g.font='700 16px sans-serif';g.textAlign='center';g.fillText('Wir fliegen in die Goldfolie hinein …',W/2,H-40);g.textAlign='left';
    g.fillStyle='rgba(255,214,107,.9)';g.font='700 13px sans-serif';g.fillText('Vergrößerung: '+(e<0.35?'zehntausendfach':e<0.7?'millionenfach':'hundertmillionenfach'),18,H-18);return}
  g.fillStyle='rgba(134,214,255,.85)';g.font='600 13px sans-serif';g.fillText('Hülle: fast leer',cx-Ra*0.7,cy-Ra*0.72);
  g.fillStyle='#ffb28a';g.fillText('Kern (+)',cx+14,cy-10);
  g.fillStyle='rgba(255,255,255,.55)';g.fillText('Tippe ins Bild: Auf dieser Höhe startet dein Teilchen von links.',W*0.04,28);
  if(!GF.won){var ay=Math.max(40,Math.min(H-20,GF.aimY));g.setLineDash([3,7]);g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=1;g.beginPath();g.moveTo(W*0.04+14,ay);g.lineTo(W*0.96,ay);g.stroke();g.setLineDash([])}
  gHelp(g,W,cy,cx);
}
