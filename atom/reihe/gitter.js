/* Kapitel 4: Das Geheimnis im Salz. Ionengitter bauen, Kristall drehen, Hammer, Leitfähigkeit mit Teilchen-Lupe, Leitfrage lösen. */
window.ATOM_SPIEL=window.ATOM_SPIEL||{};
window.ATOM_SPIEL.gitter=function(S){
'use strict';
var D=S.z,$=S.$,A=S.actions,VERM='',BILD={};
// Kugelbilder einmal zeichnen und dann nur noch kopieren. Das ist auch mit vielen Ionen schnell.
function bild(name,q){var k=name+q;if(BILD[k])return BILD[k];var c=document.createElement('canvas');c.width=c.height=128;D.ion(c.getContext('2d'),64,64,60,name,q);BILD[k]=c;return c}
function ion(g,x,y,r,name,q,a){var m=g.globalAlpha;if(a!=null)g.globalAlpha=m*a;g.drawImage(bild(name,q),x-r*64/60,y-r*64/60,r*128/60,r*128/60);g.globalAlpha=m}
var RN=23,RC=35,ZE=76;   // Größen von Natrium-Ion, Chlorid-Ion, Abstand
/* ----- Gitter in der Ebene bauen ----- */
function bau(o){
  var SP=5,ZL=5,X0=330,Y0=92,feld={},zahl=0,stoss=null,auto=0,rest=[],fertig=false,L;
  function art(c,r){return (c+r)%2===0?'Na':'Cl'}          // Mitte (2,2) ist Natrium
  function ort(c,r){return [X0+c*ZE+ZE/2,Y0+r*ZE+ZE/2]}
  function nachbarn(c,r){return [[c+1,r],[c-1,r],[c,r+1],[c,r-1]].filter(function(p){return feld[p]})}
  feld[[2,2]]='Na';
  L=S.labor({name:'Ionen zu einem Gitter zusammensetzen',tisch:false,
    ablegen:function(b){var bc=-1,br=-1,bd=1e9;for(var c=0;c<SP;c++)for(var r=0;r<ZL;r++){if(feld[[c,r]])continue;var p=ort(c,r),d=Math.hypot(p[0]-b.x,p[1]-b.y);if(d<bd){bd=d;bc=c;br=r}}
      if(bc<0||bd>95)return false;var nb=nachbarn(bc,br);if(!nb.length){if(o.hinweis)o.hinweis('weit');return false}
      if(art(bc,br)!==b.id){stoss={t:0.9,c:bc,r:br,n:nb,id:b.id};S.nein();if(o.hinweis)o.hinweis('gleich',b.id);return false}
      feld[[bc,br]]=b.id;zahl++;b.x=b.hx;b.y=b.hy;S.tone(420+zahl*40,640+zahl*50,0.14,'triangle',0.1);var q=ort(bc,br);L.funk(q[0],q[1],'255,214,107',9,120);if(o.gesetzt)o.gesetzt(zahl);
      if(zahl===8){L.obj.forEach(function(x){x.weg=true});for(var c2=0;c2<SP;c2++)for(var r2=0;r2<ZL;r2++)if(!feld[[c2,r2]])rest.push([c2,r2]);rest.sort(function(a,b2){return Math.hypot(a[0]-2,a[1]-2)-Math.hypot(b2[0]-2,b2[1]-2)});auto=0.5}
      return true},
    schritt:function(dt){if(stoss){stoss.t-=dt;if(stoss.t<=0)stoss=null}if(auto>0&&!fertig){auto-=dt;if(auto<=0){var p=rest.shift();if(p){feld[p]=art(p[0],p[1]);S.tone(700+rest.length*18,900,0.06,'triangle',0.05);auto=0.09}else{fertig=true;if(o.fertig)setTimeout(o.fertig,500)}}}},
    mal:function(g,L){var c,r,p,t=L.t;g.strokeStyle='rgba(134,214,255,.16)';g.lineWidth=1.5;
      for(c=0;c<SP;c++)for(r=0;r<ZL;r++){p=ort(c,r);if(!feld[[c,r]]){var n=nachbarn(c,r).length;g.strokeStyle='rgba(134,214,255,'+(n?0.4:0.12)+')';g.setLineDash([5,7]);g.beginPath();g.arc(p[0],p[1],n?27:16,0,7);g.stroke();g.setLineDash([])}}
      for(c=0;c<SP;c++)for(r=0;r<ZL;r++)if(feld[[c,r]]){p=ort(c,r);var w=S.calm?0:1.3,id=feld[[c,r]];ion(g,p[0]+Math.sin(t*9+c*2+r)*w,p[1]+Math.cos(t*8+c+r*3)*w,id==='Na'?RN:RC,id,id==='Na'?'+':'−')}
      if(stoss){p=ort(stoss.c,stoss.r);var a=Math.min(1,stoss.t*2);stoss.n.forEach(function(q){if(feld[q]!==stoss.id)return;var z=ort(q[0],q[1]),dx=p[0]-z[0],dy=p[1]-z[1];g.strokeStyle='rgba(255,107,107,'+a+')';g.lineWidth=5;for(var i=0;i<3;i++){var f=0.35+i*0.16;g.beginPath();g.arc(z[0]+dx*f,z[1]+dy*f,20,Math.atan2(dy,dx)-0.7,Math.atan2(dy,dx)+0.7);g.stroke()}})}
      if(!fertig&&!rest.length){D.text(g,'Vorrat',130,96,22,'#a9b2c2');D.text(g,'Natrium-Ion',130,268,19);D.text(g,'Chlorid-Ion',130,436,19)}
      if(fertig){D.text(g,'So geht es in alle Richtungen weiter.',520,524,22,'#ffd66b')}}});
  L.zonen=[{id:'g',x:X0+SP*ZE/2,y:Y0+ZL*ZE/2,b:SP*ZE+40,h:ZL*ZE+40}];
  L.obj.push(S.ding('Na',130,205,90,90,function(g,b){ion(g,b.x,b.y,RN+4,'Na','+')},{winkt:true,ohneFinger:1}));
  L.obj.push(S.ding('Cl',130,365,110,110,function(g,b){ion(g,b.x,b.y,RC+4,'Cl','−')},{winkt:true,ohneFinger:1}));
  L.feld=feld;L.ort=ort;return L;
}
/* ----- Kristall im Raum, mit dem Finger drehbar ----- */
function kristall(o){
  o=o||{};var N=o.n||6,P=[],wx=-0.45,wy=0.6,vx=0,vy=0.25,zug=null,u=o.wachs?0:1,h=(N-1)/2,L,mi=Math.floor(N/2);
  for(var a=0;a<N;a++)for(var b=0;b<N;b++)for(var c=0;c<N;c++){var na=(a+b+c)%2===0,d=Math.max(Math.abs(a-h),Math.abs(b-h),Math.abs(c-h)),e=Math.abs(a-mi)+Math.abs(b-mi)+Math.abs(c-mi);P.push({x:a-h,y:b-h,z:c-h,na:na,d:d,mitte:e===0,nb:e===1})}
  L=S.labor({name:'Kochsalz-Kristall aus Natrium-Ionen und Chlorid-Ionen',tisch:false,druck:function(p){zug={x:p.x,y:p.y}},beweg:function(p){if(!zug)return;vy=(p.x-zug.x)*0.5;vx=(p.y-zug.y)*0.5;wy+=(p.x-zug.x)*0.009;wx=S.clamp(wx+(p.y-zug.y)*0.009,-1.4,1.4);zug={x:p.x,y:p.y}},los:function(){zug=null},
    schritt:function(dt){if(!zug){wy+=dt*(S.calm?0:0.28)}u=Math.min(1,u+dt/2.6)},
    mal:function(g,L){var ze=(o.klein||375)/N,cy=Math.cos(wy),sy=Math.sin(wy),cx=Math.cos(wx),sx=Math.sin(wx),Q=[],my=o.my||310;
      P.forEach(function(p){var gr=u*(h+1.2)-p.d;if(gr<=0)return;gr=Math.min(1,gr*2);var x=p.x*cy+p.z*sy,z=-p.x*sy+p.z*cy,y=p.y*cx-z*sx,z2=p.y*sx+z*cx;Q.push({x:x,y:y,z:z2,p:p,gr:gr})});
      Q.sort(function(a,b){return a.z-b.z});
      Q.forEach(function(q){var per=1/(1-q.z*0.035),r=(q.p.na?0.27:0.43)*ze*per*q.gr,X=400+q.x*ze*per,Y=my+q.y*ze*per;var al=1;if(o.zeigNb)al=q.p.mitte||q.p.nb?1:0.10;
        if(q.p.mitte&&o.zeigNb)D.glow(g,X,Y,r*3,'255,214,107',0.6);ion(g,X,Y,r,q.p.na?'Na':'Cl',q.p.na?'+':'−',al*(0.72+0.28*S.clamp((q.z+h)/(2*h),0,1)))});
      D.text(g,o.text||'Mit dem Finger drehen',400,622,21,'#c2cad8',{fett:false,rand:1})}});
  return L;
}
/* ----- Hammer auf den Kristall ----- */
function hammer(o){
  var SP=8,ZL=4,ze=58,X0=236,Y0=300,t=-1,L;
  L=S.labor({name:'Schnitt durch einen Kristall, darüber ein Hammer',tisch:565,schritt:function(dt){if(t>=0){var v=t;t+=dt;if(v<0.35&&t>=0.35){S.tone(120,60,0.3,'square',0.14);S.rausch(0.18,0.35,1800,500);L.funk(X0-20,Y0+ze*0.5,'255,236,200',18,260)}if(v<1.5&&t>=1.5){S.tone(260,90,0.5,'sawtooth',0.12);S.rausch(0.5,0.3,3200,700);for(var i=0;i<SP;i++)L.funk(X0+i*ze,Y0+ze*1.5,'255,107,107',5,190)}if(v<2.9&&t>=2.9&&o.fertig)o.fertig()}},
    mal:function(g,L){var sl=t<0.35?0:Math.min(1,(t-0.35)/0.4),ab=t<1.5?0:Math.min(1,(t-1.5)/1.1),i,j;ab=1-Math.pow(1-ab,2);
      for(j=0;j<ZL;j++)for(i=0;i<SP;i++){var na=(i+j)%2===0,x=X0+i*ze,y=Y0+j*ze,ob=j<2;if(ob){x+=sl*ze+ab*40;y-=ab*96}else{y+=0;x-=ab*10}ion(g,x,y,na?19:28,na?'Na':'Cl',na?'+':'−')}
      if(sl>=1&&ab<0.35)for(i=1;i<SP;i++){var y2=Y0+ze*1.5;g.strokeStyle='rgba(255,107,107,'+(0.5+0.5*Math.sin(L.t*22))+')';g.lineWidth=5;g.beginPath();g.moveTo(X0+i*ze-9,y2-7);g.lineTo(X0+i*ze+9,y2+7);g.moveTo(X0+i*ze+9,y2-7);g.lineTo(X0+i*ze-9,y2+7);g.stroke()}
      // Hammer: trifft die obere Hälfte von links
      var hx=t<0?104+6*Math.sin(L.t*2):t<0.35?104+54*Math.pow(t/0.35,2):158-Math.min(100,(t-0.35)*90),hw=t<0?-0.22:t<0.35?-0.22+0.22*(t/0.35):-Math.min(0.3,(t-0.35)*0.3);g.save();g.translate(hx-20,120);g.rotate(-hw);if(D.da('hammer')){g.translate(19,0);g.scale(1,-1);D.foto(g,'hammer',0,0);g.restore()}else{g.fillStyle='#b98550';D.kasten(g,9,0,20,196,8);g.fill();var q=g.createLinearGradient(0,176,0,246);q.addColorStop(0,'#dfe5ee');q.addColorStop(0.5,'#aab4c3');q.addColorStop(1,'#59626f');g.fillStyle=q;D.kasten(g,-30,176,98,70,9);g.fill();g.restore()}
      D.text(g,t<0?'Ein Schnitt durch den Kristall':ab>=1?'Er ist glatt gesprungen.':sl>=1?'Schau auf die Ladungen an der Grenze!':'',430,600,21,sl>=1&&ab<1?'#ffd66b':'#a9b2c2')}});
  L.los=function(){if(t<0)t=0};return L;
}
/* ----- Leitfähigkeit prüfen mit Teilchen-Lupe ----- */
var PB={dest:{n:'destilliertes Wasser',k:['destilliertes','Wasser'],f:'150,205,240',d:0.22,l:0},fest:{n:'festes Kochsalz',k:['festes','Kochsalz'],salz:1,l:0},loes:{n:'Kochsalz in Wasser',k:['Kochsalz','in Wasser'],f:'134,214,255',d:0.34,l:1},min:{n:'Mineralwasser',k:['Mineral-','wasser'],f:'150,205,240',d:0.26,l:0.55},schm:{n:'geschmolzenes Kochsalz',k:['Kochsalz','geschmolzen'],f:'255,150,60',d:0.75,l:1},zuck:{n:'Zucker in Wasser',k:['Zucker','in Wasser'],f:'150,205,240',d:0.3,l:0}};
function pruef(reihe){
  var vor=-1,n=reihe.length,b=n>4?104:130,X=reihe.map(function(_,i){return (i+0.5)*800/n}),akt=-1,ex=-60,hell=0,T=[],W=[],an=0,L,CX=540,CY=196,CR=170,art='',lt=0;
  function zufall(){var w=Math.random()*7,r=Math.sqrt(Math.random())*(CR-30);return [Math.cos(w)*r,Math.sin(w)*r]}
  function fuell(a){art=a;T=[];W=[];lt=0;var i,p;if(a!=='fest'&&a!=='schm')for(i=0;i<46;i++){p=zufall();W.push({x:p[0],y:p[1],w:Math.random()*7})}
    if(a==='fest'||a==='loes'){for(var r=-3;r<=3;r++)for(var c=-3;c<=3;c++){var x=c*50,y=r*50;if(a==='loes'){if(c<-2||c>1||Math.abs(r)>1)continue;x+=25}var na=(r+c)%2===0;T.push({x:x,y:y,gx:x,gy:y,n:na?'Na':'Cl',q:na?'+':'−',v:na?1:-1,r:na?17:26,frei:0,los:0.6+Math.random()*2.4,w:Math.random()*7})}}
    if(a==='min')[['Ca','2+',1,18],['Ca','2+',1,18],['Mg','2+',1,14],['Na','+',1,16],['Cl','−',-1,24],['SO₄','2−',-1,27],['HCO₃','−',-1,28],['HCO₃','−',-1,28],['HCO₃','−',-1,28],['HCO₃','−',-1,28]].forEach(function(q){p=zufall();T.push({x:p[0],y:p[1],n:q[0],q:q[1],v:q[2],r:q[3],frei:1,w:Math.random()*7})});
    if(a==='schm')for(i=0;i<22;i++){p=zufall();var na2=i%2===0;T.push({x:p[0],y:p[1],n:na2?'Na':'Cl',q:na2?'+':'−',v:na2?1:-1,r:na2?16:25,frei:1,w:Math.random()*7})}
    if(a==='zuck')for(i=0;i<9;i++){p=zufall();T.push({x:p[0],y:p[1],n:'Zucker',q:'',v:0,r:27,frei:1,w:Math.random()*7})}}
  L=S.labor({name:'Prüfgerät mit Lämpchen, mehrere Proben und eine Teilchen-Lupe',tisch:556,
    schritt:function(dt){lt+=dt;if(akt>=0){ex+=(X[akt]-ex)*Math.min(1,dt*6);if(Math.abs(X[akt]-ex)<3)an=Math.min(1,an+dt*1.2)}hell+=((akt>=0&&an>=1?PB[reihe[akt]].l*(art==='loes'?Math.min(1,T.filter(function(q){return q.frei}).length/6):1):0)-hell)*Math.min(1,dt*4);
      W.forEach(function(q){q.w+=(Math.random()-0.5)*dt*14;q.x+=Math.cos(q.w)*26*dt;q.y+=Math.sin(q.w)*26*dt;if(Math.hypot(q.x,q.y)>CR-14){q.x*=0.93;q.y*=0.93;q.w+=2}});
      T.forEach(function(q){if(!q.frei){var z=S.calm?0:1.5;q.x=q.gx+Math.sin(lt*11+q.w)*z;q.y=q.gy+Math.cos(lt*10+q.w)*z;if(art==='loes'&&lt>q.los+0.8){q.frei=1;S.tone(500+Math.random()*300,700,0.05,'sine',0.03)}return}
        q.w+=(Math.random()-0.5)*dt*12;var s=art==='schm'?34:26,zieh=an>=1?q.v*(art==='schm'?34:30):0;q.x+=(Math.cos(q.w)*s+zieh)*dt;q.y+=Math.sin(q.w)*s*dt;
        T.forEach(function(o2){if(o2===q)return;var dx=q.x-o2.x,dy=q.y-o2.y,d=Math.hypot(dx,dy)||1,m=(q.r+o2.r)*0.92;if(d<m){q.x+=dx/d*(m-d)*0.5;q.y+=dy/d*(m-d)*0.5}});
        if(Math.abs(q.x)>CR-22&&an>=1&&q.v){q.x=-q.x*0.86;q.y=(Math.random()-0.5)*CR}var d2=Math.hypot(q.x,q.y);if(d2>CR-18){q.x*=(CR-18)/d2;q.y*=(CR-18)/d2;q.w+=2.4}})},
    mal:function(g,L){var t=L.t,i;
      // Lämpchen und Kabel
      var ls=D.da('lampset')&&D.da('lampset_an')&&D.da('elektroden');if(ls){D.foto(g,'lampset',214,168);if(hell>0.04){D.glow(g,152,86,60+130*hell,'255,206,120',0.25+0.6*hell);D.foto(g,'lampset_an',214,168,{a:Math.min(1,0.35+hell),licht:1});D.glow(g,152,84,34+26*hell,'255,238,200',0.8*Math.min(1,hell+0.15))}}else D.lampe(g,120,96,34,hell<0.04?0:hell);if(ls){if(akt>=0&&an>=1)D.text(g,hell>0.75?'leuchtet hell':hell>0.2?'leuchtet':'bleibt dunkel',152,40,20,hell>0.2?'#ffd66b':'#dfe5ee',{rand:1})}else D.text(g,akt<0?'Lämpchen':an<1?'…':hell>0.75?'leuchtet hell':hell>0.2?'leuchtet':'bleibt dunkel',168,103,20,hell>0.2?'#ffd66b':'#a9b2c2',{aus:'left'});
      if(ls&&akt>=0){D.kabel(g,188,160,ex-16,382,'#c22a1c',50);D.kabel(g,214,172,ex+16,382,'#23262e',40)}
      if(!ls&&akt>=0){g.strokeStyle='#c0392b';g.lineWidth=5;g.beginPath();g.moveTo(98,128);g.bezierCurveTo(90,300,ex-20,250,ex-20,412);g.stroke();g.strokeStyle='#2b7de0';g.beginPath();g.moveTo(142,128);g.bezierCurveTo(150,280,ex+20,250,ex+20,412);g.stroke();g.fillStyle='#8a94a6';D.kasten(g,ex-26,408,12,112,4);g.fill();D.kasten(g,ex+14,408,12,112,4);g.fill()}
      reihe.forEach(function(k,j){var p=PB[k];if(p.salz){if(D.da('haufen_salz')&&D.da('becher_quer')){if(ls&&j===akt)D.foto(g,'elektroden',ex,418);D.foto(g,'haufen_salz',X[j],545,{sx:(b-14)/126,sy:0.95});D.glas(g,X[j],552,b,118,{teil:2})}else{D.glas(g,X[j],552,b,118,{});g.save();D.kasten(g,X[j]-b/2+6,440,b-12,108,12);g.clip();for(i=0;i<130;i++){var w=(i*61)%(b-12),y=546-((i*37)%46)*(1-Math.abs(w-(b-12)/2)/(b*0.9));g.fillStyle='rgba(255,255,255,'+(0.6+(i%5)*0.08)+')';g.fillRect(X[j]-b/2+6+w,y-7,7,7)}g.restore()}}
        else{if(k==='schm')D.glow(g,X[j],510,95,'255,140,50',0.5+0.1*Math.sin(t*5));D.glas(g,X[j],552,b,118,{stand:0.7,farbe:p.f,dicht:p.d,teil:ls?1:0});if(ls){if(j===akt)D.foto(g,'elektroden',ex,418);D.glas(g,X[j],552,b,118,{teil:2})}}
        if(j===vor)D.glow(g,X[j],500,105,'255,214,107',0.3+0.12*Math.sin(t*4));D.text(g,p.k[0],X[j],586,n>4?17:19,j===akt||j===vor?'#ffd66b':'#f3efe6');D.text(g,p.k[1],X[j],607,n>4?17:19,j===akt||j===vor?'#ffd66b':'#f3efe6')});
      if(vor>=0){g.save();g.beginPath();g.arc(CX,CY,CR,0,7);g.fillStyle='rgba(15,27,45,.72)';g.fill();g.setLineDash([10,12]);g.strokeStyle='rgba(255,214,107,.7)';g.lineWidth=5;g.stroke();g.setLineDash([]);g.restore();D.text(g,'?',CX,CY+42,120,'rgba(255,214,107,.85)',{schmuck:1})}
      // Lupe
      if(akt>=0){g.strokeStyle='rgba(134,214,255,.35)';g.lineWidth=2;g.setLineDash([4,7]);g.beginPath();g.moveTo(ex+14,470);g.lineTo(CX-90,CY+144);g.moveTo(ex+20,500);g.lineTo(CX+60,CY+160);g.stroke();g.setLineDash([]);
        g.save();g.beginPath();g.arc(CX,CY,CR,0,7);g.fillStyle=art==='schm'?'#3a1d0c':'#0f1b2d';g.fill();g.clip();
        W.forEach(function(q){g.fillStyle='rgba(134,214,255,.20)';g.beginPath();g.arc(CX+q.x,CY+q.y,8,0,7);g.fill()});
        T.forEach(function(q){if(q.n==='Zucker'){g.save();g.translate(CX+q.x,CY+q.y);g.rotate(q.w*0.3);g.fillStyle='#e9edf4';g.strokeStyle='#8a94a6';g.lineWidth=2;g.beginPath();for(i=0;i<6;i++){var w=i*Math.PI/3;g[i?'lineTo':'moveTo'](Math.cos(w)*29,Math.sin(w)*22)}g.closePath();g.fill();g.stroke();g.restore();D.text(g,'Zucker',CX+q.x,CY+q.y+4,12,'#1a2433')}else ion(g,CX+q.x,CY+q.y,q.r,q.n,q.q)});
        g.restore();g.strokeStyle='#ffd66b';g.lineWidth=6;g.beginPath();g.arc(CX,CY,CR,0,7);g.stroke();
        if(an>=1){D.schild(g,'+',CX-CR+4,CY,{gr:30,farbe:'#ff9a8a'});D.schild(g,'−',CX+CR-4,CY,{gr:30,farbe:'#9adcff'})}}}});
  L.reihe=reihe;L.frage=function(i){vor=i;akt=-1;an=0;ex=X[i];art='';T=[];W=[]};L.messen=function(i){if(typeof i==='string')i=reihe.indexOf(i);akt=i;vor=-1;an=0;fuell(reihe[i]);S.tone(500,700,0.1,'triangle',0.06)};return L;
}
/* ----- Ablauf ----- */
function start(){
  pruef(['dest','min']);
  S.vermut({kopf:'Emres Erklärung',titel:'Leitet Wasser eben Strom?',lead:'Mineralwasser bringt das Lämpchen zum Leuchten. Emre sagt: „Klar. Wasser leitet eben Strom, das weiß doch jeder.“',frage:'Was vermutest du?',opts:['Emre hat recht. Wasser leitet immer.','Emre hat unrecht. Das Salz allein leitet den Strom.','Emre hat unrecht. Salz und Wasser müssen zusammenkommen.']},function(v){VERM=v;bauen()});
}
function bauen(){
  S.marke('gitter','bauen',VERM);
  bau({hinweis:function(a,id){if($('fb'))S.planMsg(a==='weit'?'Setz das Ion direkt neben ein anderes.':'Abgestoßen! Hier läge '+(id==='Na'?'plus neben plus':'minus neben minus')+'.')},gesetzt:function(n){if($('fb'))S.planMsg(n<8?'Das hält. '+(8-n)+' Ionen noch.':'Den Rest schafft der Kristall allein.','ok')},
    fertig:function(){if(!$('wgo'))return;S.awardK('g-bau',50);$('wgo').hidden=false;S.zeig($('wgo'))}});
  S.panel('<div class="eyebrow">Woraus besteht Salz?</div><h2>Bau einen Kochsalz-Kristall</h2><p>Zieh Ionen aus dem Vorrat neben das erste Natrium-Ion. Welche halten zusammen, welche stoßen sich ab?</p><p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="wgo" id="wgo" hidden>Wachsen lassen</button>');
  A.wgo=raum;
}
function raum(){
  S.marke('gitter','raum',VERM);
  kristall({n:6,wachs:true});S.tone(200,800,1.4,'triangle',0.07);
  S.seite({kopf:'In alle Richtungen',titel:'Der Kristall wächst',html:'<p>Ein Kristall wächst auch nach oben und nach hinten. Dreh ihn mit dem Finger.</p><p>In einem einzigen Salzkorn stecken über eine Trillion Ionen. Das ist eine 1 mit 18 Nullen. Schau dir Salz zu Hause unter der Lupe an: Es sind lauter kleine Würfel.</p>'},function(){
    S.ask({bild:1,title:'Welche Nachbarn hat ein Natrium-Ion im Kristall?',text:'Dreh den Kristall und schau genau hin.',opts:[{t:'Direkt daneben liegen nur Chlorid-Ionen.',ok:true},{t:'Direkt daneben liegen nur Natrium-Ionen.',why:'Gleiche Ladungen stoßen sich ab. Schau noch einmal hin.'},{t:'Beides wild gemischt',why:'Es gibt eine feste Ordnung. Verfolge eine Reihe: plus, minus, plus, …'}],ok:'Richtig. Plus und Minus wechseln sich ab, in alle Richtungen. Diese Ordnung heißt Ionengitter.'},'Im Kristall',function(){
      kristall({n:5,klein:390,zeigNb:true,text:'Das gelb leuchtende Ion und seine direkten Nachbarn'});
      if(S.profiAn())S.ask({bild:1,title:'Wie viele direkte Nachbarn hat das leuchtende Ion?',text:'Dreh den Kristall und zähl nach.',opts:[{t:'6',ok:true},{t:'4',why:'Das stimmt nur auf einer Fläche. Denk auch an die Nachbarn davor und dahinter.'},{t:'8',why:'Zähl nur die Ionen, die direkt daneben liegen: links, rechts, oben, unten, vorn, hinten.'}],ok:'Richtig: links, rechts, oben, unten, vorn und hinten.'},'Profi-Frage',paar);else paar()})});
}
// Gegen die Vorstellung vom NaCl-Molekül
function paar(){
  S.ask({bild:1,title:'Zu welchem Chlorid-Ion gehört das leuchtende Natrium-Ion?',text:'Dreh den Kristall und schau auf die direkten Nachbarn.',opts:[{t:'Zu keinem allein. Alle sechs Nachbarn ziehen gleich stark.',ok:true},{t:'Zu dem Chlorid-Ion, das sein Elektron bekommen hat.',why:'Ionen merken sich nicht, woher ein Elektron kam. Jedes Plus zieht jedes Minus in seiner Nähe an.'},{t:'Zu dem nächsten. Beide zusammen sind ein NaCl-Teilchen.',why:'Schau genau hin: Sechs Chlorid-Ionen liegen gleich nah. Einzelne NaCl-Teilchen gibt es im Salz nicht.'}],ok:'Richtig. Jedes Ion wird von sechs Seiten festgehalten. Diese Anziehung heißt Ionenbindung. NaCl heißt nur: Auf ein Na⁺ kommt ein Cl⁻.'},'Wer gehört zu wem?',function(){S.profiAn()?schlag():testen()});
}
function schlag(){
  S.marke('gitter','schlag',VERM);
  var L=hammer({fertig:function(){if(!$('wgo'))return;S.awardK('g-hammer',10);S.planMsg('Er springt auseinander, mit glatten Flächen.','ok');$('wgo').hidden=false;S.zeig($('wgo'))}});
  S.panel('<div class="eyebrow">Hart, aber er bricht leicht</div><h2>Schlag auf den Kristall</h2><p>Ein Stück Metall bekommt vom Hammer nur eine kleine Vertiefung. Was macht ein Salzkristall? Schau auf die Ladungen, wenn sich die obere Hälfte verschiebt.</p><p class="fb" id="fb" role="status"></p><button class="btn ghost" type="button" data-act="hau" id="hau">Zuschlagen</button><button class="btn" type="button" data-act="wgo" id="wgo" hidden>Weiter</button>');
  A.hau=function(b){b.hidden=true;L.los()};
  A.wgo=function(){S.ask({bild:1,title:'Warum zerspringt der Kristall?',text:'Die obere Hälfte ist um ein Ion verrutscht.',opts:[{t:'Jetzt liegen gleiche Ladungen übereinander und stoßen sich ab.',ok:true},{t:'Der Hammer hat die Ionen zerquetscht. Dazwischen sind jetzt Lücken.',why:'Die Ionen sind alle noch ganz. Schau, welche Ladungen an der Grenze übereinander lagen.'},{t:'Der Schlag hat Elektronen herausgeschleudert. Jetzt hält nichts mehr.',why:'Die Elektronen bleiben bei ihren Ionen. Schau auf die Ladungen an der Grenze.'}],ok:'Richtig. Dieselbe Kraft, die das Salz zusammenhält, sprengt es auch.'},'Nachgedacht',testen)};
}
var PL=null;
var WARUM={dest:'Die Lupe zeigt fast nur Wasser-Teilchen. Merk dir das Bild, gleich vergleichst du.',fest:'Überraschung: Es besteht aus Ionen und leitet trotzdem nicht. Schau in die Lupe: Was machen die Ionen?',loes:'Das Wasser löst die Ionen aus dem Gitter. Schau in die Lupe: Was machen sie jetzt, was im festen Salz nicht ging?',min:'Auch hier wandern Ionen, nur weniger als im Salzwasser. HCO₃⁻ und SO₄²⁻ sind Ionen aus mehreren Atomen.',schm:'Bei 801 °C schmilzt Kochsalz. Es leitet, ganz ohne Wasser. Schau in die Lupe: Was ist anders als im festen Salz?',zuck:'Zucker löst sich auch, und trotzdem bleibt es dunkel. Vergleiche mit der Lupe beim Salzwasser: Was fehlt diesen Teilchen?'};
function testen(){
  S.marke('gitter','testen',VERM);
  var R=S.profiAn()?['dest','fest','loes','schm','zuck','min']:['dest','fest','loes','zuck','min'],L=PL=pruef(R),gut=0;
  S.folge(R.map(function(k,i){return function(n){var p=PB[k],lei=p.l>0;
    S.panel('<div class="eyebrow">Leitet es? · Probe '+(i+1)+' von '+R.length+'</div><h2>'+p.n[0].toUpperCase()+p.n.slice(1)+'</h2><p>Was sagst du voraus?</p><div class="toepfe" style="grid-template-columns:1fr 1fr"><button type="button" class="btn ghost" data-act="ls" data-w="1">leitet</button><button type="button" class="btn ghost" data-act="ls" data-w="0">leitet nicht</button></div><p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="sweiter" id="sweiter" hidden>Weiter</button>');L.frage(i);
    A.ls=function(b){if($('sweiter').getAttribute('data-x'))return;$('sweiter').setAttribute('data-x','1');b.classList.add('an');[].forEach.call(document.querySelectorAll('[data-act="ls"]'),function(x){x.disabled=true});var r=(b.getAttribute('data-w')==='1')===lei;if(r)gut++;L.messen(i);
      setTimeout(function(){if(!$('sweiter')||!document.body.contains(b))return;S.awardK('g-l-'+k,r?15:5);[].forEach.call(document.querySelectorAll('[data-act="ls"]'),function(x){x.classList.remove('an');if((x.getAttribute('data-w')==='1')===lei)x.classList.add('richtig');else if(x===b)x.classList.add('falsch')});S.planMsg((r?'Deine Vorhersage stimmt. ':'Anders als gedacht. ')+WARUM[k],r?'ok':'no');S.frei()},k==='loes'?4600:2600)};
    A.sweiter=n}}),deuten);
}
function deuten(){
  function zeig(k){if(PL&&document.querySelector('.labor'))PL.messen(k)}
  zeig('zuck');
  S.folge([
    function(n){S.ask({title:'Zucker-Teilchen schwimmen frei im Wasser. Warum bleibt das Lämpchen trotzdem dunkel?',opts:[{t:'Zucker-Teilchen sind ungeladen.',ok:true},{t:'Es ist zu wenig Zucker im Glas.',why:'Auch mit mehr Zucker bleibt es dunkel. Denk an die Lupe beim Salzwasser: Was stand dort an den Teilchen aus dem Salz?'},{t:'Der Zucker hat sich nicht richtig gelöst.',why:'Doch, in der Lupe schwimmt jedes Teilchen für sich. Denk an das Salzwasser: Was stand dort an den Teilchen aus dem Salz?'}],ok:'Richtig. Aus dem Salz kommen geladene Ionen, aus dem Zucker ungeladene Teilchen. Sich bewegen reicht also nicht.'},'Vergleiche die Lupen',function(){zeig('fest');n()})},
    function(n){S.ask({title:'Festes Kochsalz besteht aus Ionen. Warum leitet es trotzdem nicht?',opts:[{t:'Die Ionen sitzen fest im Gitter und können nicht wandern.',ok:true},{t:'Im festen Salz sind noch keine Ionen. Die entstehen erst im Wasser.',why:'Doch: Du hast es selbst aus Na⁺ und Cl⁻ gebaut. Überleg, was die Ionen im Gitter tun können.'},{t:'Zum Leiten braucht man immer Wasser. Das Salz ist trocken.',why:'Destilliertes Wasser ist auch Wasser und leitet praktisch nicht. Überleg, was die Ionen im Gitter tun können.'}],ok:'Richtig. Zum Leiten braucht man geladene Teilchen, die sich bewegen können.'},'Die wichtigste Frage',n)},
    function(n){S.ask({title:'Warum ist ein Föhn an der Badewanne lebensgefährlich?',text:'In der Wanne ist Leitungswasser.',opts:[{t:'Im Leitungswasser sind Ionen gelöst. Es leitet den Strom.',ok:true},{t:'Die Wasser-Teilchen selbst sind geladen. Sie leiten den Strom.',why:'Wasser-Teilchen sind nach außen ungeladen. Schau, was im Leitungswasser gelöst ist.'},{t:'Destilliertes Wasser leitet genauso gut wie Leitungswasser.',why:'Destilliertes Wasser leitet nur winzig wenig. Unser Lämpchen blieb dunkel. Am Föhn ist es trotzdem lebensgefährlich: Schon der Schweiß auf deiner Haut gibt Ionen ab.'}],ok:'Richtig. Leitungswasser enthält Calcium-Ionen, Natrium-Ionen und viele mehr. Nasse Haut leitet außerdem besser als trockene.'},'Im Alltag',n)}],antwort);
}
function antwort(){
  S.marke('gitter','antwort',VERM);
  if(!PL||!document.querySelector('.labor'))PL=pruef(['dest','fest','loes','min']);PL.messen('min');
  S.satz({kopf:'Die Leitfrage',titel:'Warum leitet Mineralwasser den Strom, destilliertes Wasser aber nicht?',key:'g-ant',auftrag:'Das ist die große Frage der ganzen Reihe. Beantworte sie zuerst selbst im Heft. Zwei bis drei Sätze genügen.',heft:'Ionen, geladen, wandern, destilliertes Wasser',los:'Im Mineralwasser sind … Sie sind …',tipps:['Was hast du beim Mineralwasser in der Lupe gesehen?','Nur was Plus oder Minus trägt, wird vom Pluspol oder Minuspol angezogen.','Im festen Salz sitzen sie fest. Und hier?','Plus und Minus ziehen sich an.','Plus und Minus ziehen sich an.','Das Lämpchen blieb dunkel. Was fehlte?'],satz:['Im Mineralwasser sind ',['Ionen','Atome','Elektronen'],' gelöst. Sie sind ',['geladen','ungeladen','giftig'],' und können sich im Wasser ',['frei bewegen','nicht bewegen','zu einem Gitter ordnen'],'. Legt man eine Spannung an, wandern die positiven Ionen zum ',['Minuspol','Pluspol'],' und die negativen zum ',['Pluspol','Minuspol'],'. So fließt Strom. Destilliertes Wasser enthält praktisch ',['keine Ionen','keine Atome','keine Elektronen'],'.'],sagt:['Emre','Das weiß ja doch nicht jeder. Ich jetzt schon.'],ok:'Das ist die Antwort. Schreib sie in dein Heft.'},finale);
}
function finale(){
  var v=S.saved.v1||'';
  S.akteFinale(0,'Alle Spuren führen zu den Ionen',v?'Ganz am Anfang hast du vermutet: „'+S.esc(v)+'“ Heute kannst du es erklären.':'Am Anfang war das ein Rätsel. Heute kannst du es erklären.',ende);
}
// Nach dem Merksatz geht es mit einem neuen Rätsel weiter
function neuerFall(){
  if(S.fallZu(1)){S.modDone('gitter');return}
  var n=window.ATOM_AKTEN[1].spuren.filter(function(s){return S.modFertig(s[0])}).length;S.pinnwand({fall:1});
  S.seite({kopf:'Die Akte Mineralwasser · Fall 2',titel:'Ein neuer Fall',lead:'In der Abdampfschale aus deinem ersten Versuch liegt noch etwas Weißes. Was ist das?',html:n?'<p>'+['','Eine Spur hast','Zwei Spuren hast'][Math.min(2,n)]+' du schon. Die nächsten findest du in den Bausteinen, die jetzt kommen.</p>':'',knopf:'Zur Übersicht'},function(){S.modDone('gitter')});
}
function ende(){
  S.merk({knopf:'Weiter',titel:'Das Geheimnis im Salz',punkte:['Mineralwasser leitet den Strom, weil darin Ionen gelöst sind. Sie sind geladen und können wandern. Destilliertes Wasser enthält praktisch keine.','Salze bestehen aus Ionen. Im festen Salz sitzen sie fest im Ionengitter. Es leitet nicht.'+(S.profiAn()?' Geschmolzen leitet es, denn dann sind die Ionen frei.':''),'Plus und Minus ziehen sich in alle Richtungen an. Das heißt Ionenbindung.'+(S.profiAn()?' Verrutscht eine Schicht, liegen gleiche Ladungen übereinander. Dann zerspringt der Kristall.':'')],nach:'<p>Deine Vermutung war: „'+S.esc(VERM)+'“ '+(VERM.indexOf('zusammenkommen')>=0?'Gut vermutet. Im Wasser werden die Ionen frei. Dann leitet es.':VERM.indexOf('Salz allein')>=0?'Beim festen Salz blieb das Lämpchen dunkel, denn seine Ionen sitzen fest. Im Wasser gelöst können sie wandern.':'Destilliertes Wasser ist auch Wasser, und das Lämpchen blieb dunkel. Auf die Ionen kommt es an.')+'</p>'},neuerFall);
}
S.abhier('gitter',{bauen:bauen,raum:raum,schlag:schlag,testen:testen,antwort:antwort},start,function(v){VERM=v});
};
