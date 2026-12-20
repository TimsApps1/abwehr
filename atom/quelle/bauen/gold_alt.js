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
var GF=null,GGUESS='';
function goldOn(){
  var st=$('stage'),c=$('gold');if(!c){c=document.createElement('canvas');c.id='gold';st.appendChild(c);c.addEventListener('pointerdown',goldTap)}
  c.hidden=false;st.classList.add('goldon');var r=st.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);c.width=Math.round(r.width*d);c.height=Math.round(r.height*d);
  if(GF)cancelAnimationFrame(GF.raf);
  GF={c:c,x:c.getContext('2d'),W:r.width,H:r.height,d:d,parts:[],marks:[],trails:[],mode:'',thru:0,defl:0,back:0,shots:0,fired:0,forced:false,won:false};
  GF.raf=requestAnimationFrame(goldFrame);return GF;
}
// Nach dem Drehen des iPads passt sich das Bild an
window.addEventListener('resize',function(){if(!GF)return;var r=$('stage').getBoundingClientRect();GF.W=r.width;GF.H=r.height;GF.c.width=Math.round(r.width*GF.d);GF.c.height=Math.round(r.height*GF.d);GF.trails=[]});   // Treffer sind relativ gespeichert und bleiben
// Punkte regelmäßig sichern, damit beim Neuladen nichts verloren geht
setInterval(function(){if(G.phase!=='start'&&saved.score!==G.score){saved.score=G.score;saved.scoreName=G.name;store('atomschmiede-w1',saved)}},5000);
function goldOff(){if(!GF)return;cancelAnimationFrame(GF.raf);GF.c.hidden=true;$('stage').classList.remove('goldon');GF=null}
function goldCount(){var s=function(id,v){var e=$(id);if(e)e.textContent=v};if(!GF)return;s('g-n',GF.shots);s('g-t',GF.thru);s('g-d',GF.defl);s('g-b',GF.back);
  var nx=$('g-next');if(nx&&GF.mode==='foil'){var ok=GF.shots>=100&&GF.back>=1;nx.hidden=!ok;var w=$('g-wait');if(w)w.hidden=ok;if($('g-10')){$('g-10').disabled=$('g-50').disabled=GF.shots<10}}}
// Folie: Die allermeisten Teilchen fliegen gerade durch, wenige werden abgelenkt, ganz wenige prallen zurück.
// In echt prallt nur etwa 1 von 8000 zurück. Hier sind es mehr, sonst sähe man es nie.
function goldFire(n){
  if(!GF||GF.mode!=='foil')return;var W=GF.W,H=GF.H,t=performance.now(),i;
  for(i=0;i<n;i++){var r=Math.random(),th,kind,sg=Math.random()<0.5?-1:1;GF.fired++;
    if(GF.fired>=70&&!GF.forced&&GF.back===0){r=0;}
    if(r<0.014){th=Math.PI-sg*(0.12+Math.random()*0.8);kind='b';GF.forced=true}
    else if(r<0.12){th=sg*(0.16+Math.random()*0.85);kind='d'}
    else{th=sg*Math.random()*0.025;kind='t'}
    GF.parts.push({s:t+i*(n>20?14:45),y:H*(0.5+(Math.random()-0.5)*0.5),th:th,k:kind,done:false})}
  tone(700,900,0.05,'square',0.03);
}
function goldEnd2(p){ // Auftreffpunkt auf dem Leuchtschirm
  var W=GF.W,H=GF.H,x0=W*0.5,y0=p.y,dx=Math.cos(p.th),dy=Math.sin(p.th),m=16,tx=dx>0?(W-m-x0)/dx:dx<0?(m-x0)/dx:1e9,ty=dy>0?(H-m-y0)/dy:dy<0?(m-y0)/dy:1e9,tt=Math.min(tx,ty);
  return [x0+dx*tt,y0+dy*tt];
}
function goldTap(ev){
  if(!GF||GF.mode!=='atom'||GF.won)return;if(GF.parts.length)return;
  var r=GF.c.getBoundingClientRect(),y=ev.clientY-r.top;GF.shots++;
  GF.parts.push({x:GF.W*0.04,y:y,vx:5,vy:0,pts:[[GF.W*0.04,y]],n:0});tone(700,900,0.05,'square',0.03);goldCount();
}
function goldFrame(){
  if(!GF)return;var g=GF.x,W=GF.W,H=GF.H,t=performance.now(),i,p;g.setTransform(GF.d,0,0,GF.d,0,0);g.fillStyle='#0b0f16';g.fillRect(0,0,W,H);
  if(GF.mode==='foil'){
    g.strokeStyle='rgba(143,227,138,.35)';g.lineWidth=3;g.strokeRect(16,16,W-32,H-32);
    g.fillStyle='rgba(143,227,138,.8)';g.font='600 13px sans-serif';g.fillText('Leuchtschirm: Jeder Punkt ist ein Treffer',26,36);
    g.fillStyle='#2a3344';g.fillRect(W*0.05,H*0.5-34,W*0.07,68);g.fillStyle='#b8c2d6';g.fillText('Strahler',W*0.05,H*0.5-42);
    g.fillStyle='rgba(255,214,107,.9)';g.fillRect(W*0.5-4,H*0.2,8,H*0.6);g.fillStyle='#ffd66b';g.fillText('Goldfolie',W*0.5-28,H*0.2-10);
    for(i=0;i<GF.marks.length;i++){var m=GF.marks[i];g.fillStyle=m[2]==='b'?'#ff7a3c':m[2]==='d'?'#ffd66b':'rgba(134,214,255,.75)';g.beginPath();g.arc(m[0]*W,m[1]*H,m[2]==='t'?2.2:4,0,7);g.fill()}
    for(i=GF.parts.length-1;i>=0;i--){p=GF.parts[i];var dt=t-p.s;if(dt<0)continue;var x0=W*0.12,xf=W*0.5,e=goldEnd2(p),x,y;
      if(dt<260){x=x0+(xf-x0)*dt/260;y=p.y}else{var u=Math.min(1,(dt-260)/420);x=xf+(e[0]-xf)*u;y=p.y+(e[1]-p.y)*u;
        if(u>=1){GF.marks.push([e[0]/W,e[1]/H,p.k]);GF.shots++;if(p.k==='b'){GF.back++;shake=0.5;tone(180,90,0.25,'sawtooth',0.07)}else if(p.k==='d'){GF.defl++}else{GF.thru++}GF.parts.splice(i,1);goldCount();continue}}
      g.fillStyle=p.k==='b'&&dt>260?'#ff7a3c':'#ffffff';g.beginPath();g.arc(x,y,3,0,7);g.fill()}
  }else if(GF.mode==='atom'){
    var cx=W*0.55,cy=H*0.5,Ra=Math.min(W,H)*0.42,K=200;
    g.strokeStyle='rgba(134,214,255,.35)';g.lineWidth=2;g.setLineDash([4,8]);g.beginPath();g.arc(cx,cy,Ra,0,7);g.stroke();g.setLineDash([]);
    g.fillStyle='rgba(134,214,255,.8)';g.font='600 13px sans-serif';g.fillText('Hülle: fast leer',cx-Ra*0.7,cy-Ra*0.72);
    g.fillStyle='#ff7a3c';g.beginPath();g.arc(cx,cy,3.5,0,7);g.fill();g.fillStyle='#ffb28a';g.fillText('Kern',cx+10,cy-8);
    g.fillStyle='rgba(255,255,255,.5)';g.fillText('Tippe ins Bild: Auf dieser Höhe startet dein Teilchen von links.',W*0.04,28);
    g.strokeStyle='rgba(255,255,255,.18)';g.beginPath();g.moveTo(W*0.04,40);g.lineTo(W*0.04,H-20);g.stroke();
    if(GF.shots>=6&&!GF.won){g.strokeStyle='rgba(255,214,107,.55)';g.setLineDash([6,8]);g.beginPath();g.moveTo(W*0.04,cy);g.lineTo(cx-12,cy);g.stroke();g.setLineDash([]);g.fillStyle='#ffd66b';g.fillText('Hilfe: Ziel genau auf diese Linie.',W*0.06,cy-10)}
    for(i=0;i<GF.trails.length;i++){var tr=GF.trails[i];g.strokeStyle=tr.b?'#ff7a3c':'rgba(134,214,255,'+(0.25+0.5*(i+1)/GF.trails.length)+')';g.lineWidth=tr.b?3:1.6;g.beginPath();for(var j=0;j<tr.p.length;j++){if(j)g.lineTo(tr.p[j][0],tr.p[j][1]);else g.moveTo(tr.p[j][0],tr.p[j][1])}g.stroke()}
    if(GF.parts.length){p=GF.parts[0];
      for(var s=0;s<10;s++){var rx=p.x-cx,ry=p.y-cy,r2=Math.max(9,rx*rx+ry*ry),rr=Math.sqrt(r2),a=K/r2;p.vx+=a*rx/rr*0.5;p.vy+=a*ry/rr*0.5;p.x+=p.vx*0.5;p.y+=p.vy*0.5;p.n++;if(p.n%3===0)p.pts.push([p.x,p.y])}
      g.strokeStyle='#ffffff';g.lineWidth=2;g.beginPath();for(j=0;j<p.pts.length;j++){if(j)g.lineTo(p.pts[j][0],p.pts[j][1]);else g.moveTo(p.pts[j][0],p.pts[j][1])}g.stroke();
      g.fillStyle='#fff';g.beginPath();g.arc(p.x,p.y,4,0,7);g.fill();
      if(p.x<0||p.x>W||p.y<0||p.y>H||p.n>4000){var bk=p.vx<0;GF.trails.push({p:p.pts,b:bk});if(GF.trails.length>14)GF.trails.shift();GF.parts.length=0;
        if(bk){GF.won=true;GF.back++;shake=0.8;tone(180,90,0.3,'sawtooth',0.08);goldWon()}else{var off=Math.abs(Math.atan2(p.vy,p.vx));var l=$('g-live');if(l)l.textContent=off>0.5?'Stark abgelenkt. Du warst nah am Kern.':off>0.12?'Leicht abgelenkt. Ziel näher an den Kern.':'Gerade durch. Der Kern war zu weit weg.'}}
    }
  }
  GF.raf=requestAnimationFrame(goldFrame);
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
  goldOn();GF.mode='atom';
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

