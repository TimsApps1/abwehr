/* ---------- Übersicht: Bausteine, die die Lehrkraft einzeln freischaltet ---------- */
var MODS=[['gold','Der Goldfolien-Versuch','Schieß Teilchen auf eine Goldfolie. Was steckt im Atom?'],['probier','Kern und Hülle','Setz Protonen, Neutronen und Elektronen zusammen.'],['isotop','Isotope','Hat Chlor wirklich 18,5 Neutronen? Lös das Rätsel.'],['abreiss','Elektronen abreißen','Wie fest sitzen die Elektronen? Finde die Schalen.'],['auftraege','Aufträge der Schmiede','Bau 11 Atome für deine Kunden.'],['pruefung','Meisterprüfung','Ordne deine Karten und finde das Muster.'],['pse','Ordnung wie Mendelejew','Bring Ordnung in die Elemente, nur mit Masse und Verhalten.']];
function isOpen(id){return !G.open||!!G.open[id]}
function hub(){
  if(GF)goldOff();$('stage').classList.remove('isoon');G.phase='hub';G.hunt=null;setMode('idle');setAtom(2,2,[2,0,0,0]);hud();saved.score=G.score;saved.scoreName=G.name;store('atomschmiede-w1',saved);
  var d=saved.done||{},h='<div class="eyebrow">Deine Schmiede</div><h2>Was machst du heute?</h2><div class="mods">',any=false;
  MODS.forEach(function(m,i){var o=isOpen(m[0]);any=any||o;
    h+='<button class="mod'+(o?'':' zu')+(d[m[0]]?' fertig':'')+'" type="button" data-act="mod" data-m="'+m[0]+'"'+(o?'':' disabled')+'><b>'+(i+1)+'. '+m[1]+'</b><span>'+(o?m[2]:'Noch gesperrt. Deine Lehrkraft schaltet das frei.')+'</span><i>'+(o?(d[m[0]]?'Geschafft ✓':'Los'):'gesperrt')+'</i></button>'});
  panel(h+'</div>'+(any?'':'<p class="dim">Im Moment ist nichts freigeschaltet. Warte auf deine Lehrkraft.</p>'));
  actions.mod=function(b){var id=b.getAttribute('data-m');if(!isOpen(id))return;G.phase='mod';tone(330,660,0.2,'triangle',0.08);
    if(id==='gold'){renderGold()}else if(id==='probier'){X={p:1,n:0,e:1,q1:false,ch:{p:false,n:false,e:false}};renderExplore()}
    else if(id==='isotop'){renderIso()}else if(id==='abreiss'){renderRip()}else if(id==='auftraege'){missionsEntry()}else if(id==='pse'){renderPse()}else{renderRaster()}};
}
function modDone(id){saved.done=saved.done||{};var first=!saved.done[id];saved.done[id]=true;if(first)award(50);hub()}
function begin(){
  if(saved.scoreName===G.name&&saved.score>G.score){G.score=saved.score}
  var a=saved.album;if(a&&a.cards&&(a.name||'').toLowerCase()===G.name.toLowerCase()){a.cards.forEach(function(z){if(EL[z]&&G.cards.indexOf(z)<0)G.cards.push(z);G.stars[z]=Math.max(G.stars[z]||0,(a.stars||{})[z]||1)});if(a.sorted)G.sorted=true}
  hub();
}

/* ---------- Goldfolien-Versuch ---------- */
// Zwei Grafiken: die schöne (Labor mit Leuchtschirm-Ring) und die einfache (alte Fassung).
// Die einfache kommt automatisch, wenn das Gerät zu langsam ist oder die einfache Ansicht gewählt wurde.
var GF=null,GGUESS='',GSPR={};
function gSpr(col,r){var k=col+r;if(GSPR[k])return GSPR[k];var c=document.createElement('canvas'),s=Math.ceil(r*2);c.width=c.height=s;var x=c.getContext('2d'),g=x.createRadialGradient(r,r,0,r,r,r);
  g.addColorStop(0,col.replace('A','1'));g.addColorStop(0.25,col.replace('A','.55'));g.addColorStop(1,col.replace('A','0'));x.fillStyle=g;x.fillRect(0,0,s,s);GSPR[k]=c;return c}
function gGlow(g,col,x,y,r){var s=gSpr(col,64);g.drawImage(s,x-r,y-r,r*2,r*2)}
var GC={w:'rgba(255,255,255,A)',b:'rgba(134,214,255,A)',y:'rgba(255,214,107,A)',o:'rgba(255,122,60,A)',g:'rgba(150,255,170,A)'};
function goldOn(){
  var st=$('stage'),c=$('gold');if(!c){c=document.createElement('canvas');c.id='gold';st.appendChild(c);c.addEventListener('pointerdown',goldTap);c.addEventListener('pointermove',function(ev){if(GF){GF.aimY=ev.clientY-c.getBoundingClientRect().top}})}
  var v=$('g-view');if(!v){v=document.createElement('button');v.id='g-view';v.type='button';v.className='chip';st.appendChild(v);v.addEventListener('click',function(){if(!GF)return;gSetQ(GF.gq===2?1:2);GF.slow=0;GF.lay=null;try{localStorage.setItem('atom-gold-q',String(GF.gq))}catch(e){}})}
  c.hidden=false;v.hidden=false;st.classList.add('goldon');var r=st.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);c.width=Math.round(r.width*d);c.height=Math.round(r.height*d);
  if(GF)cancelAnimationFrame(GF.raf);var pref='';try{pref=localStorage.getItem('atom-gold-q')||''}catch(e){}
  GF={c:c,x:c.getContext('2d'),W:r.width,H:r.height,d:d,parts:[],marks:[],trails:[],fl:[],mode:'',thru:0,defl:0,back:0,shots:0,fired:0,forced:false,won:false,
      gq:window.__g3?2:window.__fancy?1:(pref!==''?+pref:((typeof view3d!=='undefined'&&view3d&&typeof T!=='undefined'&&T)?2:1)),simple:false,shake3:0,lay:null,ft:[],slow:0,aimY:r.height*0.35,intro:0,el:[]};
  for(var i=0;i<7;i++)GF.el.push({r:0.3+Math.random()*0.62,a:Math.random()*7,w:(0.4+Math.random()*0.8)*(Math.random()<0.5?-1:1),e:0.6+Math.random()*0.4});
  gSetQ(GF.gq);GF.raf=requestAnimationFrame(goldFrame);return GF;
}
function gViewBtn(){var v=$('g-view');if(v&&GF)v.textContent=GF.gq===2?'Einfache Grafik':'3D-Grafik'}
function gSetQ(q){if(!GF)return;if(q===2&&!g3Init())q=1;GF.gq=q;GF.simple=q===0;GF.lay=null;GF.ft=[];g3Show(q===2);if(q===2)g3Size();gViewBtn()}
// Nach dem Drehen des iPads passt sich das Bild an (Treffer sind als Winkel gespeichert und bleiben)
window.addEventListener('resize',function(){if(!GF)return;var r=$('stage').getBoundingClientRect();GF.W=r.width;GF.H=r.height;GF.c.width=Math.round(r.width*GF.d);GF.c.height=Math.round(r.height*GF.d);GF.trails=[];GF.lay=null;if(GF.gq===2)g3Size()});
// Punkte regelmäßig sichern, damit beim Neuladen nichts verloren geht
setInterval(function(){if(G.phase!=='start'&&saved.score!==G.score){saved.score=G.score;saved.scoreName=G.name;store('atomschmiede-w1',saved)}},5000);
function goldOff(){if(!GF)return;cancelAnimationFrame(GF.raf);GF.c.hidden=true;g3Show(false);var v=$('g-view');if(v)v.hidden=true;$('stage').classList.remove('goldon');GF=null}
function goldCount(){var s=function(id,v){var e=$(id);if(e)e.textContent=v};if(!GF)return;s('g-n',GF.shots);s('g-t',GF.thru);s('g-d',GF.defl);s('g-b',GF.back);
  var nx=$('g-next');if(nx&&GF.mode==='foil'){var ok=GF.shots>=100&&GF.back>=1;nx.hidden=!ok;var w=$('g-wait');if(w)w.hidden=ok;if($('g-10')){$('g-10').disabled=$('g-50').disabled=GF.shots<10}}}
// Folie: Die allermeisten Teilchen fliegen gerade durch, wenige werden abgelenkt, ganz wenige prallen zurück.
// In echt prallt nur etwa 1 von 8000 zurück. Hier sind es mehr, sonst sähe man es nie.
function goldFire(n){
  if(!GF||GF.mode!=='foil')return;var t=performance.now(),i;
  for(i=0;i<n;i++){var r=Math.random(),th,kind,sg=Math.random()<0.5?-1:1;GF.fired++;
    if(GF.fired>=70&&!GF.forced&&GF.back===0){r=0;}
    if(r<0.014){th=Math.PI-sg*(0.12+Math.random()*0.8);kind='b';GF.forced=true}
    else if(r<0.12){th=sg*(0.16+Math.random()*0.85);kind='d'}
    else{th=sg*Math.random()*0.025;kind='t'}
    GF.parts.push({s:t+i*(n>20?14:45),yr:0.25+Math.random()*0.5,zr:0.25+Math.random()*0.5,ph:Math.random()*Math.PI*2,th:th,k:kind,hit:false})}
  tone(700,900,0.05,'square',0.03);
}
/* Geometrie: einfache Grafik (Rechteck-Schirm) */
function goldEnd2(p){var W=GF.W,H=GF.H,x0=W*0.5,y0=p.yr*H,dx=Math.cos(p.th),dy=Math.sin(p.th),m=16,tx=dx>0?(W-m-x0)/dx:dx<0?(m-x0)/dx:1e9,ty=dy>0?(H-m-y0)/dy:dy<0?(m-y0)/dy:1e9,tt=Math.min(tx,ty);return [x0+dx*tt,y0+dy*tt]}
/* Geometrie: schöne Grafik (runder Leuchtschirm um die Folie) */
function gGeo(){var W=GF.W,H=GF.H,R=Math.min(W*0.36,H*0.37);return {cx:W*0.5,cy:H*0.53,R:R,sx:W*0.5-R*0.74}}
function gRingHit(p,o){var by=o.cy+(p.yr-0.5)*o.R*0.2,oy=by-o.cy,dx=Math.cos(p.th),dy=Math.sin(p.th),b=oy*dy,tt=-b+Math.sqrt(b*b-(oy*oy-o.R*o.R));return [o.cx+dx*tt,by+dy*tt,by]}
function gPos(p,dt,o){ // Ort eines Teilchens dt ms nach dem Start
  if(GF.simple){var x0=GF.W*0.12,xf=GF.W*0.5,e=goldEnd2(p),y=p.yr*GF.H;if(dt<260)return [x0+(xf-x0)*dt/260,y];var u=Math.min(1,(dt-260)/420);return [xf+(e[0]-xf)*u,y+(e[1]-y)*u]}
  var h=gRingHit(p,o),x1=o.sx+16;if(dt<260)return [x1+(o.cx-x1)*dt/260,h[2]];var u2=Math.min(1,(dt-260)/420);return [o.cx+(h[0]-o.cx)*u2,h[2]+(h[1]-h[2])*u2];
}
/* gemeinsamer Ablauf, unabhängig von der Grafik */
function goldStepFoil(t){
  for(var i=GF.parts.length-1;i>=0;i--){var p=GF.parts[i],dt=t-p.s;if(dt<0)continue;
    if(p.k==='b'&&dt>=260&&!p.hit){p.hit=true;GF.fl.push({k:'wave',t:t,p:p})}
    if(dt>=680){GF.marks.push([p.th,p.yr,p.k,p.ph,p.zr]);GF.shots++;GF.fl.push({k:p.k,t:t,p:p});
      if(p.k==='b'){GF.back++;shake=0.5;tone(180,90,0.25,'sawtooth',0.07)}else if(p.k==='d'){GF.defl++}else{GF.thru++;if(Math.random()<0.3)tone(1500+Math.random()*400,1300,0.02,'sine',0.008)}
      GF.parts.splice(i,1);goldCount();if(GF.gq===1)gStamp(GF.marks[GF.marks.length-1])}}
}
function goldStepAtom(t){
  if(!GF.parts.length)return;var p=GF.parts[0],W=GF.W,H=GF.H,cx=W*0.55,cy=H*0.5,K=200;
  for(var s=0;s<10;s++){var rx=p.x-cx,ry=p.y-cy,r2=Math.max(9,rx*rx+ry*ry),rr=Math.sqrt(r2),a=K/r2;p.vx+=a*rx/rr*0.5;p.vy+=a*ry/rr*0.5;p.x+=p.vx*0.5;p.y+=p.vy*0.5;p.n++;if(p.n%3===0)p.pts.push([p.x,p.y])}
  if(p.x<0||p.x>W||p.y<0||p.y>H||p.n>4000){var bk=p.vx<0;GF.trails.push({p:p.pts,b:bk,t:t});if(GF.trails.length>14)GF.trails.shift();GF.parts.length=0;
    if(bk){GF.won=true;GF.back++;shake=0.8;GF.fl.push({k:'win',t:t});tone(180,90,0.3,'sawtooth',0.08);goldWon()}else{var off=Math.abs(Math.atan2(p.vy,p.vx));var l=$('g-live');if(l)l.textContent=off>0.5?'Stark abgelenkt. Du warst nah am Kern.':off>0.12?'Leicht abgelenkt. Ziel näher an den Kern.':'Gerade durch. Der Kern war zu weit weg.'}}
}
function goldTap(ev){
  if(!GF||GF.mode!=='atom'||GF.won)return;var t=performance.now();if(GF.intro&&t-GF.intro<1600){GF.intro=t-1600;return}if(GF.parts.length)return;
  var r=GF.c.getBoundingClientRect(),y=ev.clientY-r.top;GF.aimY=y;GF.shots++;
  GF.parts.push({x:GF.W*0.04,y:y,vx:5,vy:0,pts:[[GF.W*0.04,y]],n:0});tone(700,900,0.05,'square',0.03);goldCount();
}
function goldFrame(){
  if(!GF)return;var t=performance.now();
  // zu langsam? Dann auf die einfache Grafik wechseln
  if(GF.gq>0&&!window.__fancy&&!window.__g3){GF.ft.push(t);if(GF.ft.length>40){var avg=(t-GF.ft.shift())/40;if(avg>48){GF.slow++;GF.ft=[];if(GF.slow>=2){GF.slow=0;gSetQ(GF.gq-1);toast(GF.gq===1?'Das iPad ist für 3D zu langsam. Du siehst jetzt die gezeichnete Fassung.':'Einfache Grafik: Das Gerät ist hier zu langsam.',3000)}}}}
  if(GF.mode==='foil')goldStepFoil(t);else if(GF.mode==='atom'&&!(GF.intro&&t-GF.intro<1600))goldStepAtom(t);
  var g=GF.x;g.setTransform(GF.d,0,0,GF.d,0,0);
  if(GF.gq===2){g.globalCompositeOperation='source-over';if(GF.mode==='foil'){g3DrawFoil(t);g3LabelsFoil(g,t)}else if(GF.mode==='atom'){g3DrawAtom(t);g3LabelsAtom(g,t)}else{g.clearRect(0,0,GF.W,GF.H)}}
  else if(GF.simple)goldDrawSimple(g,t);else goldDrawFancy(g,t);
  GF.raf=requestAnimationFrame(goldFrame);
}
/* ===== einfache Grafik (bisherige Fassung) ===== */
function goldDrawSimple(g,t){
  var W=GF.W,H=GF.H,i,p,j;g.globalCompositeOperation='source-over';g.fillStyle='#0b0f16';g.fillRect(0,0,W,H);
  if(GF.mode==='foil'){
    g.strokeStyle='rgba(143,227,138,.35)';g.lineWidth=3;g.strokeRect(16,16,W-32,H-32);
    g.fillStyle='rgba(143,227,138,.8)';g.font='600 13px sans-serif';g.fillText('Leuchtschirm: Jeder Punkt ist ein Treffer',26,36);
    g.fillStyle='#2a3344';g.fillRect(W*0.05,H*0.5-34,W*0.07,68);g.fillStyle='#b8c2d6';g.fillText('Strahler',W*0.05,H*0.5-42);
    g.fillStyle='rgba(255,214,107,.9)';g.fillRect(W*0.5-4,H*0.2,8,H*0.6);g.fillStyle='#ffd66b';g.fillText('Goldfolie',W*0.5-28,H*0.2-10);
    for(i=0;i<GF.marks.length;i++){var m=GF.marks[i],e=goldEnd2({th:m[0],yr:m[1]});g.fillStyle=m[2]==='b'?'#ff7a3c':m[2]==='d'?'#ffd66b':'rgba(134,214,255,.75)';g.beginPath();g.arc(e[0],e[1],m[2]==='t'?2.2:4,0,7);g.fill()}
    for(i=0;i<GF.parts.length;i++){p=GF.parts[i];var dt=t-p.s;if(dt<0)continue;var q=gPos(p,dt);g.fillStyle=p.k==='b'&&dt>260?'#ff7a3c':'#ffffff';g.beginPath();g.arc(q[0],q[1],3,0,7);g.fill()}
  }else if(GF.mode==='atom'){
    var cx=W*0.55,cy=H*0.5,Ra=Math.min(W,H)*0.42;
    g.strokeStyle='rgba(134,214,255,.35)';g.lineWidth=2;g.setLineDash([4,8]);g.beginPath();g.arc(cx,cy,Ra,0,7);g.stroke();g.setLineDash([]);
    g.fillStyle='rgba(134,214,255,.8)';g.font='600 13px sans-serif';g.fillText('Hülle: fast leer',cx-Ra*0.7,cy-Ra*0.72);
    g.fillStyle='#ff7a3c';g.beginPath();g.arc(cx,cy,3.5,0,7);g.fill();g.fillStyle='#ffb28a';g.fillText('Kern',cx+10,cy-8);
    g.fillStyle='rgba(255,255,255,.5)';g.fillText('Tippe ins Bild: Auf dieser Höhe startet dein Teilchen von links.',W*0.04,28);
    g.strokeStyle='rgba(255,255,255,.18)';g.beginPath();g.moveTo(W*0.04,40);g.lineTo(W*0.04,H-20);g.stroke();
    gHelp(g,W,cy,cx);
    for(i=0;i<GF.trails.length;i++){var tr=GF.trails[i];g.strokeStyle=tr.b?'#ff7a3c':'rgba(134,214,255,'+(0.25+0.5*(i+1)/GF.trails.length)+')';g.lineWidth=tr.b?3:1.6;gPath(g,tr.p,0);g.stroke()}
    if(GF.parts.length){p=GF.parts[0];g.strokeStyle='#ffffff';g.lineWidth=2;gPath(g,p.pts,0);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(p.x,p.y,4,0,7);g.fill()}
  }
}
function gPath(g,pts,from){g.beginPath();for(var j=Math.max(0,from);j<pts.length;j++){if(j>from)g.lineTo(pts[j][0],pts[j][1]);else g.moveTo(pts[j][0],pts[j][1])}}
function gHelp(g,W,cy,cx){if(GF.shots>=6&&!GF.won){g.strokeStyle='rgba(255,214,107,.55)';g.lineWidth=1.5;g.setLineDash([6,8]);g.beginPath();g.moveTo(W*0.04,cy);g.lineTo(cx-12,cy);g.stroke();g.setLineDash([]);g.fillStyle='#ffd66b';g.font='600 13px sans-serif';g.fillText('Hilfe: Ziel genau auf diese Linie.',W*0.06,cy-10)}}
/* ===== schöne Grafik ===== */
function gLayer(){var c=document.createElement('canvas');c.width=GF.c.width;c.height=GF.c.height;var x=c.getContext('2d');x.setTransform(GF.d,0,0,GF.d,0,0);return {c:c,x:x}}
function gStamp(m){ // ein dauerhafter Leuchtpunkt auf dem Schirm
  if(!GF.lay)return;var o=gGeo(),h=gRingHit({th:m[0],yr:m[1]},o),x=GF.lay.hit.x,col=m[2]==='b'?GC.o:m[2]==='d'?GC.y:GC.b;x.globalCompositeOperation='lighter';
  gGlow(x,col,h[0],h[1],m[2]==='t'?5:9);x.fillStyle=m[2]==='b'?'#ffb08a':m[2]==='d'?'#ffe7a8':'#d6f0ff';x.beginPath();x.arc(h[0],h[1],m[2]==='t'?1.1:1.8,0,7);x.fill();
  var a=Math.atan2(h[1]-o.cy,h[0]-o.cx),bi=Math.floor(((a+Math.PI)/(2*Math.PI))*48)%48;GF.lay.bins[bi]++;
}
function gBuild(){ // feste Teile einmal zeichnen
  var W=GF.W,H=GF.H,L={bg:gLayer(),hit:gLayer(),bins:[],mode:GF.mode,W:W,H:H},g=L.bg.x,i;for(i=0;i<48;i++)L.bins.push(0);
  var bgr=g.createRadialGradient(W*0.5,H*0.5,0,W*0.5,H*0.5,Math.max(W,H)*0.75);bgr.addColorStop(0,'#141b28');bgr.addColorStop(1,'#05070b');g.fillStyle=bgr;g.fillRect(0,0,W,H);
  if(GF.mode==='foil'){var o=gGeo();
    g.strokeStyle='rgba(255,255,255,.035)';g.lineWidth=1;for(i=0;i<W;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i,H);g.stroke()}for(i=0;i<H;i+=32){g.beginPath();g.moveTo(0,i);g.lineTo(W,i);g.stroke()}
    // Vakuumkammer und Leuchtschirm (Zinksulfid)
    g.fillStyle='rgba(8,12,18,.85)';g.beginPath();g.arc(o.cx,o.cy,o.R+4,0,7);g.fill();
    g.lineWidth=12;g.strokeStyle='rgba(120,255,160,.10)';g.beginPath();g.arc(o.cx,o.cy,o.R+6,Math.PI+0.09,Math.PI*3-0.09);g.stroke();
    g.lineWidth=1.5;g.strokeStyle='rgba(150,255,170,.35)';g.beginPath();g.arc(o.cx,o.cy,o.R,Math.PI+0.09,Math.PI*3-0.09);g.stroke();
    g.strokeStyle='rgba(150,255,170,.18)';g.beginPath();g.arc(o.cx,o.cy,o.R+12,Math.PI+0.09,Math.PI*3-0.09);g.stroke();
    g.setLineDash([2,10]);g.strokeStyle='rgba(255,255,255,.08)';for(i=1;i<3;i++){g.beginPath();g.arc(o.cx,o.cy,o.R*i/3,0,7);g.stroke()}g.setLineDash([]);
    // Winkelmarken
    g.fillStyle='rgba(255,255,255,.35)';g.font='600 11px sans-serif';g.textAlign='center';
    [[0,'0°'],[Math.PI/2,'90°'],[-Math.PI/2,'90°'],[Math.PI*0.82,'150°'],[-Math.PI*0.82,'150°']].forEach(function(w){g.fillText(w[1],o.cx+Math.cos(w[0])*(o.R*1.27),o.cy+Math.sin(w[0])*(o.R*1.27)+4)});
    g.textAlign='left';
    // Strahler im Bleiblock
    var bx=o.sx-30,bh=Math.max(46,o.R*0.24);var lg=g.createLinearGradient(0,o.cy-bh/2,0,o.cy+bh/2);lg.addColorStop(0,'#5a6372');lg.addColorStop(0.5,'#323946');lg.addColorStop(1,'#1d222b');
    g.fillStyle=lg;g.fillRect(bx,o.cy-bh/2,46,bh);g.strokeStyle='rgba(255,255,255,.18)';g.strokeRect(bx+0.5,o.cy-bh/2+0.5,45,bh-1);
    g.fillStyle='#0a0d12';g.fillRect(bx+20,o.cy-o.R*0.1,26,o.R*0.2);
    g.fillStyle='#b8c2d6';g.font='600 12px sans-serif';g.fillText('Strahler in Blei',bx-6,o.cy-bh/2-10);
    g.fillStyle='rgba(150,255,170,.85)';g.font='700 13px sans-serif';g.fillText('Leuchtschirm',o.cx-o.R*0.28,o.cy-o.R-22);
    g.fillStyle='rgba(255,255,255,.55)';g.font='500 12px sans-serif';g.fillText('Jedes Aufblitzen ist ein Treffer.',18,26);g.fillText('Der Schirm geht einmal ganz herum.',18,44);
  }else{ // Atom: Sterne und Elektronenwolke
    for(i=0;i<140;i++){g.fillStyle='rgba(255,255,255,'+(0.15+Math.random()*0.5)+')';g.fillRect(Math.random()*W,Math.random()*H,Math.random()<0.1?1.6:0.9,Math.random()<0.1?1.6:0.9)}
    var cx=W*0.55,cy=H*0.5,Ra=Math.min(W,H)*0.42,cl=g.createRadialGradient(cx,cy,0,cx,cy,Ra*1.05);cl.addColorStop(0,'rgba(90,160,255,.13)');cl.addColorStop(0.7,'rgba(70,130,240,.07)');cl.addColorStop(1,'rgba(60,120,230,0)');g.fillStyle=cl;g.beginPath();g.arc(cx,cy,Ra*1.05,0,7);g.fill();
    g.strokeStyle='rgba(134,214,255,.3)';g.lineWidth=1.5;g.setLineDash([3,9]);g.beginPath();g.arc(cx,cy,Ra,0,7);g.stroke();g.setLineDash([]);
    g.fillStyle='rgba(134,214,255,.85)';g.font='600 13px sans-serif';g.fillText('Hülle: fast leer',cx-Ra*0.7,cy-Ra*0.72);
    g.fillStyle='rgba(255,255,255,.55)';g.fillText('Tippe ins Bild: Auf dieser Höhe startet dein Teilchen von links.',W*0.04,28);
    var rl=g.createLinearGradient(0,40,0,H-20);rl.addColorStop(0,'rgba(255,255,255,0)');rl.addColorStop(0.5,'rgba(255,255,255,.25)');rl.addColorStop(1,'rgba(255,255,255,0)');g.strokeStyle=rl;g.lineWidth=2;g.beginPath();g.moveTo(W*0.04,40);g.lineTo(W*0.04,H-20);g.stroke();
  }
  GF.lay=L;if(GF.mode==='foil')for(i=0;i<GF.marks.length;i++)gStamp(GF.marks[i]);
}
function goldDrawFancy(g,t){
  var W=GF.W,H=GF.H,i,p,q;if(!GF.lay||GF.lay.mode!==GF.mode||GF.lay.W!==W||GF.lay.H!==H)gBuild();
  g.globalCompositeOperation='source-over';g.setTransform(1,0,0,1,0,0);g.drawImage(GF.lay.bg.c,0,0);g.setTransform(GF.d,0,0,GF.d,0,0);
  if(GF.mode==='foil'){var o=gGeo();
    // Strichliste außen: Wie oft landet ein Teilchen in dieser Richtung?
    var bins=GF.lay.bins,mx=0;for(i=0;i<48;i++)mx=Math.max(mx,bins[i]);
    for(i=0;i<48;i++)if(bins[i]){var a=-Math.PI+(i+0.5)*Math.PI*2/48,len=Math.min(o.R*0.16,3+4.5*Math.sqrt(bins[i])),dv=Math.abs(Math.atan2(Math.sin(a),Math.cos(a)));
      g.strokeStyle=dv>Math.PI/2?'rgba(255,122,60,.85)':dv>0.14?'rgba(255,214,107,.75)':'rgba(134,214,255,.6)';g.lineWidth=Math.max(2,o.R*2*Math.PI/48-3);g.beginPath();g.moveTo(o.cx+Math.cos(a)*(o.R+16),o.cy+Math.sin(a)*(o.R+16));g.lineTo(o.cx+Math.cos(a)*(o.R+16+len),o.cy+Math.sin(a)*(o.R+16+len));g.stroke()}
    g.globalCompositeOperation='lighter';g.setTransform(1,0,0,1,0,0);g.drawImage(GF.lay.hit.c,0,0);g.setTransform(GF.d,0,0,GF.d,0,0);
    // Strahler glüht, Strahl
    var pu=0.75+0.25*Math.sin(t/260);gGlow(g,GC.g,o.sx+2,o.cy,22*pu);
    var bm=g.createLinearGradient(o.sx+16,0,o.cx,0);bm.addColorStop(0,'rgba(200,255,210,.10)');bm.addColorStop(1,'rgba(200,255,210,.03)');g.fillStyle=bm;g.fillRect(o.sx+16,o.cy-o.R*0.1,o.cx-o.sx-16,o.R*0.2);
    // Goldfolie mit wanderndem Glanz
    g.globalCompositeOperation='source-over';var fh=o.R*0.34,fl=g.createLinearGradient(0,o.cy-fh,0,o.cy+fh),sh=((t/1800)%1);
    fl.addColorStop(0,'#7a5a12');fl.addColorStop(Math.max(0,sh-0.12),'#d9a92a');fl.addColorStop(sh,'#fff1b0');fl.addColorStop(Math.min(1,sh+0.12),'#d9a92a');fl.addColorStop(1,'#7a5a12');
    g.fillStyle=fl;g.fillRect(o.cx-2.5,o.cy-fh,5,fh*2);g.globalCompositeOperation='lighter';gGlow(g,GC.y,o.cx,o.cy,fh*0.55);
    g.globalCompositeOperation='source-over';g.fillStyle='#ffd66b';g.font='700 13px sans-serif';g.fillText('Goldfolie',o.cx+10,o.cy-fh+4);g.fillStyle='rgba(255,214,107,.6)';g.font='500 11px sans-serif';g.fillText('etwa 1000 Atome dick',o.cx+10,o.cy-fh+20);
    // Teilchen als Leuchtspur
    g.globalCompositeOperation='lighter';
    for(i=0;i<GF.parts.length;i++){p=GF.parts[i];var dt=t-p.s;if(dt<0)continue;q=gPos(p,dt,o);var tl=gPos(p,Math.max(0,dt-70),o),bb=p.k==='b'&&dt>260;
      var gr=g.createLinearGradient(tl[0],tl[1],q[0],q[1]);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(1,bb?'rgba(255,140,80,.9)':'rgba(220,240,255,.8)');g.strokeStyle=gr;g.lineWidth=2.2;g.beginPath();
      if(dt>260&&dt-70<260){var f=gPos(p,259.9,o);g.moveTo(tl[0],tl[1]);g.lineTo(f[0],f[1]);g.lineTo(q[0],q[1])}else{g.moveTo(tl[0],tl[1]);g.lineTo(q[0],q[1])}g.stroke();
      gGlow(g,bb?GC.o:GC.w,q[0],q[1],bb?12:8)}
    // Lichtblitze auf dem Schirm und an der Folie
    for(i=GF.fl.length-1;i>=0;i--){var F=GF.fl[i],age=t-F.t;
      if(F.k==='wave'){if(age>700){GF.fl.splice(i,1);continue}var wy=gRingHit(F.p,o)[2],u=age/700;g.strokeStyle='rgba(255,150,90,'+(0.8*(1-u))+')';g.lineWidth=3*(1-u)+0.5;g.beginPath();g.arc(o.cx,wy,8+u*60,0,7);g.stroke();gGlow(g,GC.o,o.cx,wy,40*(1-u)+6);continue}
      var dur=F.k==='b'?1400:F.k==='d'?700:450;if(age>dur){GF.fl.splice(i,1);continue}var h=gRingHit(F.p,o),u2=age/dur,col=F.k==='b'?GC.o:F.k==='d'?GC.y:GC.g;
      gGlow(g,col,h[0],h[1],(F.k==='b'?70:F.k==='d'?30:16)*(1-u2)+3);gGlow(g,GC.w,h[0],h[1],(F.k==='b'?22:8)*(1-u2));
      if(F.k==='b'){g.globalCompositeOperation='source-over';g.fillStyle='rgba(255,170,120,'+(1-u2)+')';g.font='800 '+Math.round(18+u2*8)+'px sans-serif';g.textAlign='center';g.fillText('Zurück!',h[0],h[1]-20-u2*30);g.textAlign='left';g.globalCompositeOperation='lighter'}}
    g.globalCompositeOperation='source-over';
  }else if(GF.mode==='atom'){
    var cx=W*0.55,cy=H*0.5,Ra=Math.min(W,H)*0.42,ti=GF.intro?t-GF.intro:9e9;
    if(ti<1600){ // Hineinzoomen: von der Folie zu einem einzigen Atom
      g.globalCompositeOperation='source-over';g.fillStyle='#05070b';g.fillRect(0,0,W,H);var e=ti/1600,s=0.07+0.93*(e*e*(3-2*e)),sp=Ra*2.15*s,n=Math.ceil(Math.max(W,H)/sp/2)+1,ix,iy;
      g.globalCompositeOperation='lighter';
      for(ix=-n;ix<=n;ix++)for(iy=-n;iy<=n;iy++){var ax=cx+ix*sp+(iy%2?sp/2:0),ay=cy+iy*sp*0.9;if(ax<-sp||ax>W+sp||ay<-sp||ay>H+sp)continue;gGlow(g,'rgba(90,160,255,A)',ax,ay,Ra*s*0.9);g.fillStyle='rgba(255,160,100,.9)';g.fillRect(ax-1,ay-1,2,2)}
      g.globalCompositeOperation='source-over';g.fillStyle='rgba(255,255,255,'+Math.min(1,(1-e)*2)+')';g.font='700 16px sans-serif';g.textAlign='center';g.fillText('Wir zoomen in die Goldfolie hinein …',W/2,H-40);g.textAlign='left';
      g.fillStyle='rgba(255,214,107,.9)';g.font='700 13px sans-serif';g.fillText('Vergrößerung: '+(e<0.35?'zehntausendfach':e<0.7?'millionenfach':'hundertmillionenfach'),18,H-18);
      return}
    g.globalCompositeOperation='lighter';
    // Elektronen huschen durch die fast leere Hülle
    for(i=0;i<GF.el.length;i++){var el=GF.el[i],an=el.a+t/1000*el.w;gGlow(g,GC.b,cx+Math.cos(an)*Ra*el.r,cy+Math.sin(an)*Ra*el.r*el.e,7)}
    // Abstoßungsfeld zeigt sich, wenn ein Teilchen nahe kommt
    p=GF.parts[0];var near=p?Math.max(0,1-Math.hypot(p.x-cx,p.y-cy)/170):0;
    if(near>0){for(i=1;i<=3;i++){g.strokeStyle='rgba(255,110,70,'+(near*0.5/i)+')';g.lineWidth=1.5;g.beginPath();g.arc(cx,cy,i*22+4*Math.sin(t/90+i),0,7);g.stroke()}}
    // Kern
    var kp=1+0.12*Math.sin(t/300)+near*0.6;gGlow(g,GC.o,cx,cy,26*kp);gGlow(g,GC.w,cx,cy,6);
    g.globalCompositeOperation='source-over';g.fillStyle='#ffb28a';g.font='600 13px sans-serif';g.fillText('Kern (+)',cx+14,cy-10);
    // Abschussrampe folgt dem Finger
    if(!GF.won){var ay2=Math.max(40,Math.min(H-20,GF.aimY));g.setLineDash([3,7]);g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=1;g.beginPath();g.moveTo(W*0.04+10,ay2);g.lineTo(W*0.96,ay2);g.stroke();g.setLineDash([]);
      g.fillStyle='#3a4252';g.fillRect(W*0.04-8,ay2-9,18,18);g.fillStyle='#0a0d12';g.fillRect(W*0.04+4,ay2-3,6,6);g.globalCompositeOperation='lighter';gGlow(g,GC.g,W*0.04+7,ay2,10);g.globalCompositeOperation='source-over'}
    gHelp(g,W,cy,cx);
    // alte Spuren verblassen langsam
    g.globalCompositeOperation='lighter';
    for(i=0;i<GF.trails.length;i++){var tr=GF.trails[i],fa=Math.max(0.12,1-(t-tr.t)/9000);g.strokeStyle=tr.b?'rgba(255,122,60,'+fa+')':'rgba(134,214,255,'+(fa*0.55)+')';g.lineWidth=tr.b?3:1.4;gPath(g,tr.p,0);g.stroke()}
    if(p){var k0=Math.max(0,p.pts.length-28),pg=p.pts[k0];var gr2=g.createLinearGradient(pg[0],pg[1],p.x,p.y);gr2.addColorStop(0,'rgba(255,255,255,0)');gr2.addColorStop(1,'rgba(230,245,255,.95)');g.strokeStyle=gr2;g.lineWidth=2.5;gPath(g,p.pts,k0);g.lineTo(p.x,p.y);g.stroke();
      g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=1;gPath(g,p.pts,0);g.stroke();gGlow(g,GC.w,p.x,p.y,12)}
    for(i=GF.fl.length-1;i>=0;i--){var F2=GF.fl[i],ag=t-F2.t;if(ag>1500){GF.fl.splice(i,1);continue}var u3=ag/1500;gGlow(g,GC.o,cx,cy,160*(1-u3)+10);g.strokeStyle='rgba(255,180,120,'+(1-u3)+')';g.lineWidth=3;g.beginPath();g.arc(cx,cy,20+u3*Ra,0,7);g.stroke()}
    g.globalCompositeOperation='source-over';
  }
}
var Q_G1={title:'Was hast du beobachtet?',text:'Schau auf den Leuchtschirm im Bild. Er leuchtet dort, wo ein Teilchen auftrifft.',
  opts:[{t:'Fast alle fliegen gerade durch. Wenige werden abgelenkt. Ganz wenige prallen zurück.',ok:true},{t:'Die meisten Teilchen prallen an der Folie ab.',why:'Zähl die blauen Punkte rechts. Das sind die Teilchen, die gerade durchgeflogen sind.'},{t:'Alle Teilchen fliegen gerade durch.',why:'Schau auf die gelben und orangen Punkte am Rand.'}],
  ok:'Richtig. Genau das sah man 1909 auch.'};
var Q_G2={title:'Fast alle Teilchen fliegen gerade durch die Folie. Was sagt das über die Gold-Atome?',text:'Die Folie ist etwa 1000 Atome dick.',
  opts:[{t:'Ein Atom ist fast leer.',ok:true},{t:'Ein Atom ist eine volle, harte Kugel.',why:'Dann wären fast alle Teilchen abgeprallt.'},{t:'Die Folie hat Löcher.',why:'Die Folie ist dicht. Die Teilchen fliegen durch die Atome hindurch.'}],
  ok:'Richtig. Die Teilchen fliegen durch die Atome, als wäre dort fast nichts.'};
var Q_G3={title:'Ganz wenige Teilchen prallen zurück. Worauf sind sie getroffen?',text:'Die Teilchen sind positiv geladen und ziemlich schwer.',
  opts:[{t:'Auf etwas Winziges, das schwer und positiv geladen ist.',ok:true},{t:'Auf etwas Großes, das schwer und positiv geladen ist.',why:'Dann würden viele Teilchen zurückfliegen. Es waren aber ganz wenige.'},{t:'Auf ein Elektron',why:'Ein Elektron ist viel zu leicht. Es könnte das schwere Teilchen nicht zurückwerfen.'}],
  ok:'Richtig. Weil so wenige zurückkommen, muss es winzig sein. Gleiche Ladungen stoßen sich ab. Dieses winzige, schwere Etwas ist der Atomkern.'};
function renderGold(){
  setMode('idle');GGUESS='';
  panel('<div class="eyebrow">Manchester, 1909</div><h2>Sind Atome volle Kugeln?</h2>'+
    '<p class="lead">Damals dachte man: Ein Atom ist eine gleichmäßig gefüllte Kugel. Im Labor von Ernest Rutherford wird das geprüft.</p>'+
    '<p>Winzige, schnelle, positiv geladene Teilchen werden auf eine sehr dünne Goldfolie geschossen. Was vermutest du?</p>'+
    '<div class="answers"><button class="ans" type="button" data-act="gguess">Alle Teilchen fliegen durch.</button><button class="ans" type="button" data-act="gguess">Alle Teilchen prallen ab.</button><button class="ans" type="button" data-act="gguess">Die meisten bleiben in der Folie stecken.</button></div>');
  actions.gguess=function(b){GGUESS=b.textContent;goldFoil()};
}
function goldFoil(){
  goldOn();GF.mode='foil';$('h-auftrag').textContent='Goldfolien-Versuch';
  panel('<div class="eyebrow">Der Versuch</div><h2>Schieß auf die Goldfolie</h2><p>Deine Vermutung: „'+esc(GGUESS)+'“ Prüf sie. Beobachte genau, wo die Teilchen auf dem Leuchtschirm landen.</p>'+
    '<div class="facts" style="grid-template-columns:repeat(4,1fr)"><div><b id="g-n">0</b>Schüsse</div><div><b id="g-t">0</b>gerade durch</div><div><b id="g-d">0</b>abgelenkt</div><div><b id="g-b">0</b>zurück</div></div>'+
    '<div class="tools2"><button class="btn" type="button" data-act="gshoot" data-n="1">1 Teilchen</button><button class="btn" type="button" data-act="gshoot" data-n="10" id="g-10" disabled>10 Teilchen</button><button class="btn" type="button" data-act="gshoot" data-n="50" id="g-50" disabled>50 Teilchen</button></div>'+
    '<p class="dim" id="g-wait">Schieß erst 10 Teilchen einzeln. Wohin fliegen sie? Danach geht es schneller. Du brauchst mindestens 100. Beobachte alle Ränder des Leuchtschirms.</p>'+
    '<button class="btn" type="button" data-act="gnext" id="g-next" hidden>Versuch auswerten</button><button class="btn ghost" type="button" data-act="tohub2">Zur Übersicht</button>');
  actions.tohub2=hub;
  actions.gshoot=function(b){goldFire(parseInt(b.getAttribute('data-n'),10))};
  actions.gnext=function(){ask(Q_G1,'Deine Beobachtung',function(){ask(Q_G2,'Was bedeutet das?',function(){ask(Q_G3,'Was bedeutet das?',goldAim)})})};
}
function goldAim(){
  goldOn();GF.mode='atom';GF.intro=performance.now();
  panel('<div class="eyebrow">Ganz nah dran</div><h2>Blick in ein einziges Gold-Atom</h2>'+
    '<p>Jetzt darfst du zielen. Tippe ins Bild: Auf dieser Höhe startet dein Teilchen von links. Schaffst du es, dass eines zurückgeworfen wird?</p>'+
    '<div class="facts"><div><b id="g-n">0</b>Schüsse</div>'+(saved.goldBest?'<div><b>'+saved.goldBest+'</b>dein Rekord</div>':'')+'</div><p class="live" id="g-live">Der orange Punkt in der Mitte ist der Kern.</p><div id="g-won"></div><button class="btn ghost" type="button" data-act="tohub2">Zur Übersicht</button>');
  actions.tohub2=hub;
}
function goldWon(){
  var n=GF.shots,first=!(saved.done&&saved.done.gold);award(first?100:10);if(!saved.goldBest||n<saved.goldBest){saved.goldBest=n}
  $('g-live').textContent='Zurückgeworfen! Das Teilchen hat den Kern nicht berührt. Der Kern hat es abgestoßen.';
  $('g-won').innerHTML='<div class="merk"><b>Geschafft nach '+pl(n,'Schuss').replace('Schuss',n===1?'Schuss':'Schüssen')+'</b>Du konntest zielen. Im echten Versuch ging das nicht: Dort kam nur etwa 1 von 8000 Teilchen zurück. So winzig ist der Kern.</div><button class="btn" type="button" data-act="gend">Weiter</button>';
  actions.gend=function(){goldOff();setAtom(2,2,[2,0,0,0]);
    panel('<div class="eyebrow">Das hast du herausgefunden</div><h2>Ein Atom ist keine volle Kugel</h2>'+
      '<div class="merk"><b>Merk dir</b><ul><li>Ein Atom hat einen winzigen Kern. Er ist positiv geladen.</li><li>Im Kern sitzt fast die ganze Masse des Atoms.</li><li>Der Rest ist fast leer. Dort sind die Elektronen: die Hülle.</li></ul></div>'+
      '<p>Deine Vermutung am Anfang: „'+esc(GGUESS)+'“ '+(GGUESS.indexOf('durch')>0?'Fast richtig: Fast alle fliegen durch, aber nicht alle. Genau die wenigen anderen verraten den Kern.':GGUESS.indexOf('prallen')>0?'Das wäre bei vollen Kugeln so. Es war fast umgekehrt: Fast alle fliegen durch.':'Kein Teilchen blieb stecken. Fast alle fliegen durch, als wäre die Folie nicht da.')+'</p>'+
      '<p class="dim">Im Spiel werden viel mehr Teilchen abgelenkt und zurückgeworfen als in echt. Auch der Kern ist viel zu groß gezeichnet. Wäre das Atom so groß wie ein Fußballstadion, wäre der Kern eine Erbse am Anstoßpunkt.</p>'+
      '<button class="btn" type="button" data-act="gdone">Zurück zur Übersicht</button>');
    actions.gdone=function(){modDone('gold')}};
}

