/* Kapitel 3: Natrium trifft Wasser. Drei Alkalimetalle auf Wasser, Außenelektron, Flammenfarben. */
window.ATOM_SPIEL=window.ATOM_SPIEL||{};
window.ATOM_SPIEL.alkali=function(S){
'use strict';
var D=S.z,$=S.$,A=S.actions,VERM='',ORD=[];
// v: Tempo, dauer: Sekunden, gas: Blasen, flamme: Farbe oder leer, funk: am Ende
var ME={Li:{n:'Lithium',z:3,s:[2,1],v:34,dauer:9,gas:16,fl:'',funk:0,ev:'5,4'},Na:{n:'Natrium',z:11,s:[2,8,1],v:190,dauer:7,gas:42,fl:'',funk:8,ev:'5,1'},K:{n:'Kalium',z:19,s:[2,8,8,1],v:330,dauer:4.6,gas:60,fl:'196,120,255',funk:40,ev:'4,3'},Rb:{n:'Rubidium',z:37,s:[],v:0,dauer:0.45,gas:90,fl:'255,120,150',funk:110,ev:''}};
// Tempo in Versuch 3: kürzer als beim ersten Mal
var KURZ={Li:5,Na:4,K:3};
/* ----- Wanne mit Wasser und Indikator, Metalle in Gläsern unter Öl ----- */
function wanne(o){
  var akt=null,blau=0,spur=[],L,weg={},bum=0,scherb=[],pegel=0;
  L=S.labor({name:'Glaswanne mit Wasser und Universalindikator, daneben Metalle unter Öl',tisch:396,nah:1.75,
    ablegen:function(b,z){if(akt)return false;b.weg=true;if(blau>0.1){blau=0;spur=[];if($('fb'))S.planMsg('In der Wanne ist wieder frisches Wasser.')}akt={m:b.id,x:400,y:300,w:Math.random()*7,l:1,t:0};S.tone(240,120,0.2,'sine',0.08);if(o.los)o.los(b.id);return true},
    schritt:function(dt){if(bum){bum=Math.max(0.001,bum-dt*0.9);pegel=Math.min(1,pegel+dt*0.7);scherb.forEach(function(s){s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=900*dt;s.w+=s.dw*dt});if(Math.random()<dt*30&&pegel<1)L.tropf(150+Math.random()*500,470,560,'90,130,235')}
      if(!akt)return;var q=ME[akt.m],da=o.kurz&&KURZ[akt.m]||q.dauer;akt.t+=dt;akt.l=Math.max(0,1-akt.t/da);akt.w+=(Math.random()-0.5)*dt*9;
      akt.x+=Math.cos(akt.w)*q.v*dt;akt.y+=Math.sin(akt.w)*q.v*0.36*dt;var dx=(akt.x-400)/250,dy=(akt.y-300)/82;if(dx*dx+dy*dy>1){var a=Math.atan2(dy,dx);akt.x=400+Math.cos(a)*249;akt.y=300+Math.sin(a)*81;akt.w=a+Math.PI+(Math.random()-0.5)*1.4}
      if(Math.random()<dt*q.gas)L.blubb(akt.x,akt.y-2,26,akt.y-46-Math.random()*40,1,'225,240,255');if(Math.random()<dt*22)spur.push({x:akt.x,y:akt.y,r:10,a:0.5});
      if(q.fl&&Math.random()<dt*7)L.funk(akt.x,akt.y-14,q.fl,3,120);if(Math.random()<dt*7)S.rausch(0.3,akt.m==='K'?0.16:akt.m==='Na'?0.1:0.05,4200,2600);
      blau=Math.min(1,blau+dt/da*(akt.m==='Li'?0.8:1));
      if(akt.l<=0){if(q.funk)L.funk(akt.x,akt.y-6,q.fl||'255,220,150',q.funk,akt.m==='K'?320:180);S.tone(akt.m==='K'?160:300,60,akt.m==='K'?0.5:0.2,'sawtooth',akt.m==='K'?0.14:0.07);if(akt.m==='K'){S.blitz();S.rausch(0.3,0.5,700,150)}if(akt.m==='Rb'){bum=1;spur=[];S.blitz();S.rausch(1.3,0.9,500,70);S.tone(120,32,1.1,'sawtooth',0.24);S.rausch(0.5,0.3,5200,2600);L.funk(400,290,'255,240,220',90,620);for(var z=0;z<16;z++)scherb.push({x:400+(Math.random()-0.5)*380,y:330+Math.random()*90,vx:(Math.random()-0.5)*620,vy:-160-Math.random()*380,w:Math.random()*7,dw:(Math.random()-0.5)*14,s:9+Math.random()*16})}var m=akt.m;akt=null;weg[m]=1;if(o.fertig)setTimeout(function(){o.fertig(m)},500)}},
    mal:function(g){g.save();if(bum>0.05&&!S.calm)g.translate(Math.sin(L.t*70)*16*bum,Math.cos(L.t*61)*10*bum);var t=L.t,i,kap=bum&&D.da('wanne_kaputt'),f=[Math.round(120+(70-120)*blau),Math.round(205+(110-205)*blau),Math.round(120+(235-120)*blau)].join(',');
      // Das Wasser läuft auf den Tisch
      if(kap){var qp=g.createRadialGradient(400,0,20,400,0,390);qp.addColorStop(0,'rgba('+f+',.55)');qp.addColorStop(0.75,'rgba('+f+',.40)');qp.addColorStop(1,'rgba('+f+',.16)');g.save();g.globalAlpha*=pegel;g.fillStyle=qp;g.beginPath();g.ellipse(400,496,236+154*pegel,30+22*pegel,0,0,7);g.fill();g.restore()}
      var wf=D.da('wanne');if(wf){g.save();g.beginPath();g.moveTo(673,304);g.lineTo(673,408);g.bezierCurveTo(668,470,530,508,400,508);g.bezierCurveTo(270,508,132,470,127,408);g.lineTo(127,304);g.ellipse(400,304+pegel*120,273-pegel*45,90-pegel*40,0,Math.PI,0,true);g.closePath();g.clip();var qw=g.createLinearGradient(0,300,0,510);qw.addColorStop(0,'rgba('+f+','+0.55*(1-pegel)+')');qw.addColorStop(0.5+0.4*pegel,'rgba('+f+','+0.62*(1-pegel)+')');qw.addColorStop(1,'rgba('+f+',.85)');g.fillStyle=qw;g.fillRect(120,300,560,220);qw=g.createLinearGradient(127,0,673,0);[[0,'0,0,0',0.45],[0.03,'255,255,255',0.2],[0.1,'0,0,0',0.12],[0.4,'255,255,255',0.06],[0.7,'0,0,0',0],[0.92,'0,0,0',0.14],[0.98,'255,255,255',0.16],[1,'0,0,0',0.45]].forEach(function(s){qw.addColorStop(s[0],'rgba('+s[1]+','+s[2]+')')});g.fillStyle=qw;g.fillRect(120,300,560,220);g.restore()}else{
      g.fillStyle='rgba(214,235,255,.08)';g.beginPath();g.moveTo(120,300);g.lineTo(150,470);g.quadraticCurveTo(400,535,650,470);g.lineTo(680,300);g.closePath();g.fill();
      var q=g.createLinearGradient(0,300,0,500);q.addColorStop(0,'rgba('+f+','+0.5*(1-pegel)+')');q.addColorStop(0.5+0.4*pegel,'rgba('+f+','+0.65*(1-pegel)+')');q.addColorStop(1,'rgba('+f+',.8)');g.fillStyle=q;g.beginPath();g.moveTo(126,306);g.lineTo(153,466);g.quadraticCurveTo(400,528,647,466);g.lineTo(674,306);g.closePath();g.fill()}
      g.fillStyle='rgba('+f+','+0.75*(1-pegel*0.8)+')';g.beginPath();g.ellipse(400,304+pegel*120,275-pegel*45,92-pegel*40,0,0,7);g.fill();
      spur=spur.filter(function(s){s.r+=L.dt*26;s.a-=L.dt*0.12;return s.a>0});g.save();g.beginPath();g.ellipse(400,304+pegel*120,273-pegel*45,90-pegel*40,0,0,7);g.clip();spur.forEach(function(s){g.fillStyle='rgba(60,95,235,'+s.a*0.6+')';g.beginPath();g.ellipse(s.x,s.y,s.r,s.r*0.36,0,0,7);g.fill()});g.restore();
      if(akt){var m=ME[akt.m],r=5+13*Math.sqrt(akt.l);if(m.fl)D.flamme(g,akt.x,akt.y-4,0.42+0.3*akt.l,m.fl,t);D.glow(g,akt.x,akt.y,r*2.4,'255,255,255',0.35);var k=g.createRadialGradient(akt.x-r*0.3,akt.y-r*0.4,1,akt.x,akt.y,r);k.addColorStop(0,'#ffffff');k.addColorStop(0.5,'#cdd6e2');k.addColorStop(1,'#77818f');g.fillStyle=k;g.beginPath();g.ellipse(akt.x,akt.y-r*0.3,r,r*(akt.m==='Li'?0.72:0.9),0,0,7);g.fill()}
      if(!D.foto(g,kap?'wanne_kaputt':'wanne',400,428)){g.strokeStyle='rgba(214,235,255,.8)';g.lineWidth=4;g.beginPath();g.ellipse(400,300,282,96,0,0,7);g.stroke();g.beginPath();g.moveTo(118,300);g.lineTo(150,470);g.quadraticCurveTo(400,535,650,470);g.lineTo(682,300);g.stroke()}
      if(!kap)D.text(g,'Wasser mit Universalindikator',400,566,21,'#a9b2c2',{fett:false});
      (o.metalle||[]).forEach(function(m,j){var x=(o.metalle.length===1?400:220+180*j);if(D.da('oelglas')){var qo=g.createLinearGradient(x-42,0,x+42,0);qo.addColorStop(0,'rgba(150,120,30,.6)');qo.addColorStop(0.3,'rgba(226,200,96,.38)');qo.addColorStop(1,'rgba(150,120,30,.6)');g.fillStyle=qo;D.kasten(g,x-41,62,82,76,9);g.fill();if(weg[m]!==1&&!L.obj.some(function(b){return b.id===m&&!b.weg}))0;D.foto(g,'oelglas',x,138);D.ghs(g,x+66,82,13,2);D.ghs(g,x+66,121,13,5);D.text(g,ME[m].n,x,166,21);if(j===0)D.text(g,'unter Öl',x,186,16,'#dfe5ee',{fett:false});return}D.kasten(g,x-46,34,92,104,14);g.fillStyle='rgba(214,190,90,.28)';g.fill();g.strokeStyle='rgba(214,235,255,.7)';g.lineWidth=3;g.stroke();D.kasten(g,x-38,22,76,16,5);g.fillStyle='#3a4250';g.fill();D.text(g,ME[m].n,x,164,21);if(j===0)D.text(g,'unter Öl',x,184,16,'#a9b2c2',{fett:false})});
      if(bum&&kap){D.glow(g,400,300,520*bum,'255,235,200',bum);scherb.forEach(function(s,j){var n='scherbe'+(1+j%3);D.foto(g,n,s.x,s.y,{s:s.s/15,w:s.w});D.foto(g,n,s.x,s.y,{s:s.s/15,w:s.w,licht:1})})}
      else if(bum){D.glow(g,400,300,520*bum,'255,235,200',bum);g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=3;[[400,330,300,470],[400,330,372,505],[400,330,500,480],[400,330,585,420],[330,430,250,380],[372,505,320,520]].forEach(function(c){g.beginPath();g.moveTo(c[0],c[1]);g.lineTo((c[0]+c[2])/2+12,(c[1]+c[3])/2-10);g.lineTo(c[2],c[3]);g.stroke()});scherb.forEach(function(s){g.save();g.translate(s.x,s.y);g.rotate(s.w);g.fillStyle='rgba(214,235,255,.75)';g.beginPath();g.moveTo(-s.s,s.s*0.6);g.lineTo(s.s*0.9,s.s*0.4);g.lineTo(0,-s.s);g.fill();g.restore()})}
      g.restore()}});
  L.zonen=[{id:'w',x:400,y:300,b:560,h:200}];
  (o.metalle||[]).forEach(function(m,j){L.obj.push(S.ding(m,o.metalle.length===1?400:220+180*j,96,54,40,function(g,b){if(D.foto(g,'metall',b.x,b.y+12,{s:0.92}))return;var q=g.createLinearGradient(b.x-22,b.y-14,b.x+22,b.y+14);q.addColorStop(0,'#f4f7fb');q.addColorStop(0.5,'#aab4c3');q.addColorStop(1,'#6d7685');g.fillStyle=q;D.kasten(g,b.x-20,b.y-13,40,26,6);g.fill();g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=1.5;g.stroke()},{winkt:j===0}))});
  return L;
}
/* ----- drei Atome nebeneinander, das Außenelektron lässt sich abziehen ----- */
function atome(o){
  var L,zug={},u=0,wer=null,ab={};var X={Li:150,Na:400,K:650},R={Li:70,Na:98,K:126},V={Li:1.5,Na:1.25,K:0.75};
  L=S.labor({name:'Schalenmodelle von Lithium, Natrium und Kalium',tisch:false,
    druck:function(p){if(!o.ziehen)return;['Li','Na','K'].forEach(function(m){if(!ab[m]&&Math.hypot(p.x-X[m],p.y-300)<R[m]+30){wer=m;u=0}})},los:function(){if(wer&&u<1&&o.zufrueh)o.zufrueh();wer=null;u=0},
    schritt:function(dt){if(!wer)return;u+=dt/V[wer];if(Math.random()<dt*20)S.tone(100+u*160,90+u*160,0.06,'sawtooth',0.03);if(u>=1){ab[wer]=1;S.tone(700,200,0.25,'triangle',0.1);L.funk(X[wer],300-R[wer],'134,214,255',10,200);var m=wer;wer=null;u=0;if(o.ab)o.ab(m,Object.keys(ab).length)}},
    mal:function(g){['Li','Na','K'].forEach(function(m){var q=ME[m],n=q.s.length-1,aus;
        aus=D.atom(g,X[m],300,q.z,q.s,R[m],L.t,{kern:22,ohne:function(i){return i===n}}).filter(function(e){return e.i===n})[0];
        if(!ab[m]){var f=wer===m?1+u*0.45:1,ex=X[m]+(aus.x-X[m])*f,ey=300+(aus.y-300)*f;if(wer===m){g.strokeStyle='rgba(134,214,255,.4)';g.lineWidth=3;g.beginPath();g.moveTo(X[m],300);g.lineTo(ex,ey);g.stroke();g.strokeStyle='#ffd66b';g.lineWidth=7;g.beginPath();g.arc(X[m],300,R[m]+34,-Math.PI/2,-Math.PI/2+Math.PI*2*u);g.stroke()}D.elektron(g,ex,ey,11)}
        D.text(g,q.n,X[m],478,25,'#f3efe6',{schmuck:1});D.text(g,'als Atom '+q.s.join(' | '),X[m],508,21,'#a9b2c2');
        if(ab[m]){D.text(g,q.ev+(S.profiAn()?' eV':''),X[m],542,25,'#ffd66b',{schmuck:1})}});
      if(o.ziehen)D.text(g,'Finger auf ein Atom halten, bis das Außenelektron abgeht',400,84,22,'#a9b2c2',{fett:false})}});
  return L;
}
/* ----- Brenner mit Holzspießen ----- */
var FA={Li:{n:'Lithium',f:'230,30,70',t:'karminrot'},Na:{n:'Natrium',f:'255,196,40',t:'gelb'},K:{n:'Kalium',f:'190,130,255',t:'fahlviolett'}};
function flammen(o){
  var L,in_=null,zeit=0,f='90,150,255',ges={};
  L=S.labor({name:'Brenner und drei Holzspieße mit Salzlösungen',tisch:560,ablegen:function(b){L.fahr(b,400,268,function(){in_=b;zeit=0;f=FA[b.id].f;S.tone(300,500,0.2,'triangle',0.06)});return true},
    schritt:function(dt){if(in_){zeit+=dt;if(L.zug&&L.zug.b===in_){in_=null;f='90,150,255';return}if(zeit>1.3&&!ges[in_.id]){ges[in_.id]=1;S.gut();if(o.gesehen)o.gesehen(in_.id,Object.keys(ges).length)}if(zeit>2.6){L.heim(in_);in_=null;f='90,150,255'}}},
    mal:function(g){D.brenner(g,400,556,true,f,L.t,1.7);if(in_)D.text(g,FA[in_.id].n+': '+FA[in_.id].t,400,110,32,'rgb('+f+')',{schmuck:1,rand:1})}});
  L.zonen=[{id:'f',x:400,y:290,b:180,h:260}];
  ['Li','Na','K'].forEach(function(m,j){L.obj.push(S.ding(m,[130,670,130][j],[210,210,420][j],150,50,function(g,b){var d=b.hx<400?1:-1;g.save();g.translate(b.x,b.y);g.rotate(-0.28*d);if(D.da('spiess')){if(d>0)g.scale(-1,1);D.spiess(g,true);g.restore();if(!in_||in_!==b)D.text(g,FA[m].n+'salz',b.x,b.y+48,20);return}g.fillStyle='#c79a62';g.fillRect(-70,-4,140,8);g.fillStyle='rgba(120,190,230,.7)';g.fillRect(d>0?40:-70,-5,30,10);g.restore();if(!in_||in_!==b)D.text(g,FA[m].n+'salz',b.x,b.y+48,20)},{winkt:j===1}))});
  return L;
}
/* ----- Ablauf ----- */
var NM=['Lithium','Natrium','Kalium'];
function merk(n){S.marke('alkali',n,VERM+'|'+ORD.join(''))}
function vorhers(){return ORD.map(function(i){return NM[i]}).join(', ')}
function start(){
  wanne({metalle:['Na']});
  S.vermut({kopf:'Alkalimetalle',titel:'Warum liegt Natrium unter Öl?',lead:'Natrium ist ein Metall. Es ist so weich, dass man es mit dem Messer schneiden kann. Und es darf nie nass werden.',frage:'Was passiert, wenn Natrium auf Wasser trifft?',opts:['Es geht unter wie ein Stein.','Es schwimmt und reagiert heftig.','Es löst sich langsam auf wie Zucker.']},function(v){VERM=v;natrium()});
}
function natrium(){
  merk('natrium');
  wanne({metalle:['Na'],fertig:function(){if(!$('wgo'))return;S.awardK('a-na',30);S.planMsg(VERM.indexOf('schwimmt')>0?'Du hattest recht: Es schwimmt und reagiert heftig.':'Es ist nicht untergegangen, und es war auch nicht langsam.','ok');$('wgo').hidden=false;S.zeig($('wgo'))}});
  S.panel('<div class="eyebrow">Versuch 1</div><h2>Natrium auf Wasser</h2><p>Zieh das Stück Natrium ins Wasser. Schau genau hin: Wie bewegt es sich? Welche Form bekommt es? Was macht der Indikator?</p><p>Der <b>Indikator</b> im Wasser ist ein Farbstoff. Bei einer Lauge wird er blau, bei einer Säure rot.</p><p class="dim">Den echten Versuch darf nur deine Lehrkraft machen, hinter einer Schutzscheibe.</p><p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="wgo" id="wgo" hidden>Beobachtungen auswerten</button>');
  A.wgo=function(){S.paare({kopf:'Deine Beobachtungen',titel:'Was zeigt welche Beobachtung?',text:'Tippe links auf eine Beobachtung und dann rechts auf die Bedeutung.',key:'a-beob',paare:[
    ['Es zischt und sprudelt.','Ein Gas entsteht.','Denk an Sprudel: Was steckt in Blasen?'],['Der Indikator wird blau.','Eine Lauge entsteht.','Der Indikator zeigt mit seiner Farbe Säuren und Laugen an.'],['Das Stück wird zur Kugel.','Es wird so heiß, dass das Natrium schmilzt.','Ein Tropfen Flüssigkeit zieht sich zu einer Kugel zusammen.'],['Es schwimmt oben.','Natrium hat eine kleinere Dichte als Wasser.','Was schwimmt, hat eine kleinere Dichte als Wasser.']],ok:'Alles richtig. Die Lauge heißt Natronlauge. Sie ätzt die Haut.'},wort)};
}
// Wortgleichung: Das Gas bleibt noch offen, der Nachweis kommt erst im nächsten Baustein
function wort(){
  merk('wort');
  if(!document.querySelector('.labor'))wanne({metalle:['Na']});
  S.satz({kopf:'Die Reaktion in Worten',titel:'Was reagiert, was entsteht?',key:'a-wort',satz:['Natrium + ',['Wasser','Öl','Luft'],' → ',['Natronlauge','Salzsäure','Kochsalz'],' + ein Gas. Welches Gas es ist, zeigt erst ',['ein Nachweis','die Farbe','das Sprudeln'],'.'],tipps:['Worauf hast du das Natrium gelegt?','Der Indikator wurde blau. Was zeigt Blau an?','Viele Gase sind farblos, und alle machen Blasen. Wie wirst du sicher?'],ok:'Stimmt. Schreib die Wortgleichung ins Heft. Hinter das Gas kommt noch ein Fragezeichen.'},vorher);
}
function vorher(){
  merk('vorher');
  atome({});
  S.ordne({kopf:'Sag es vorher',titel:'Lithium, Natrium, Kalium: Wer reagiert am heftigsten?',text:S.profiAn()?'Schau auf die Schalenmodelle. Worauf kommt es bei der Reaktion an? Tippe der Reihe nach: das ruhigste Metall zuerst, das heftigste zuletzt.':'Schau auf die Schalenmodelle. Bei der Reaktion geben die Atome ihr Außenelektron ab. Tippe der Reihe nach: das ruhigste Metall zuerst, das heftigste zuletzt.',key:'a-ord',offen:1,liste:[['Lithium','2 | 1'],['Natrium','2 | 8 | 1'],['Kalium','2 | 8 | 8 | 1']],ok:'Gemerkt. Jetzt prüfst du, wie fest das Außenelektron wirklich sitzt.'},function(l){ORD=l;abziehen()});
}
function abziehen(){
  merk('abziehen');
  atome({ziehen:true,zufrueh:function(){S.planMsg('Noch nicht ab. Halte den Finger länger auf das Atom.')},ab:function(m,n){S.planMsg(ME[m].n+': '+ME[m].ev+(S.profiAn()?' eV. ':'. ')+(m==='K'?'Das ging am leichtesten.':m==='Li'?'Das sitzt am festesten.':''),'ok');if(n===3&&$('wgo')){S.awardK('a-ab',30);$('wgo').hidden=false;S.zeig($('wgo'))}}});
  S.panel('<div class="eyebrow">Versuch 2</div><h2>Zieh die Außenelektronen ab</h2><p>Halte im Bild jedes Atom fest, bis sein Außenelektron abgeht. Bei welchem geht es am schnellsten? Darunter steht, wie viel Energie du gebraucht hast.'+(S.profiAn()?' eV (Elektronenvolt) ist dafür eine winzige Einheit.':'')+'</p><p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="wgo" id="wgo" hidden>Weiter</button>');
  A.wgo=function(){S.ask({title:'Warum geht das Außenelektron bei Kalium am leichtesten ab?',text:S.profiAn()?'Lithium 5,4 eV, Natrium 5,1 eV, Kalium 4,3 eV.':'So viel Energie war nötig: Lithium 5,4. Natrium 5,1. Kalium 4,3.',opts:[{t:'Es ist am weitesten vom Kern entfernt.',ok:true},{t:'Kalium hat die meisten Protonen. Der Kern zieht am stärksten.',why:'Dann würde es am festesten sitzen. Es geht aber am leichtesten ab. Schau auf den Abstand.'},{t:'Kalium hat die meisten Elektronen. Da geht eins leichter ab.',why:'Alle drei haben genau ein Außenelektron. Die inneren sitzen fest. Schau auf den Abstand zum Kern.'}],ok:'Richtig. Je weiter weg vom Kern, desto schwächer wird es festgehalten. Das Abtrennen kostet trotzdem Energie, bei Kalium nur weniger. Überleg: Bleibst du bei deiner Vorhersage?'},'Was bedeutet das?',alle)};
}
function alle(){
  merk('alle');
  var n=0;wanne({kurz:1,metalle:['Li','Na','K'],fertig:function(m){n++;if(!$('fb'))return;S.planMsg({Li:'Lithium schwimmt ruhig und sprudelt.',Na:'Natrium wird zur Kugel. Es bewegt sich schnell auf dem Wasser.',K:'Bei Kalium entzündet sich das Gas. Die Flamme ist violett.'}[m],'ok');if(n===3){S.awardK('a-alle',30);$('fb').insertAdjacentHTML('afterend','<p>'+(ORD.join('')==='012'?'Deine Vorhersage stimmt: Lithium reagiert am ruhigsten, Kalium am heftigsten.':'Die Wanne sagt: Lithium reagiert am ruhigsten, dann kommt Natrium, Kalium am heftigsten. Der Grund ist der Abstand des Außenelektrons vom Kern.')+'</p>');$('wgo').hidden=false;S.zeig($('wgo'))}}});
  S.panel('<div class="eyebrow">Versuch 3</div><h2>Stimmt deine Vorhersage?</h2><p>'+(ORD.length===3?'Du hast gesagt, vom ruhigsten zum heftigsten: <b>'+vorhers()+'</b>. ':'')+'Gib nacheinander alle drei Metalle ins Wasser.</p><p class="dim">Lithium und Kalium gibt es im Unterricht nur im Bild. Hier darfst du es selbst ausprobieren. Öffne nie einen Akku oder eine Batterie: Lithium darin kann sich entzünden.</p><p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="wgo" id="wgo" hidden>Weiter</button>');
  A.wgo=function(){S.ask({title:'Unter Kalium steht Rubidium. Was sagst du voraus?',text:'Rubidium hat 5 Schalen und 1 Außenelektron.',opts:[{t:'Es reagiert noch heftiger als Kalium.',ok:true},{t:'Es reagiert ruhiger, denn seine Atome sind schwerer.',why:'Kalium-Atome sind auch schwerer als Lithium-Atome und reagieren heftiger. Schau auf den Abstand des Außenelektrons.'},{t:'Es reagiert genauso heftig wie Kalium.',why:'Rubidium hat noch eine Schale mehr. Geht sein Außenelektron dann leichter oder schwerer ab?'}],noch:'Richtig. Die Wanne hat es nicht überlebt.',ok:'Richtig vorhergesagt. Willst du es sehen?'},'Vorhersage',function(){if(!S.profiAn()){rubidium();return}
    S.ask({title:'Wie viel Energie braucht das Außenelektron von Rubidium ungefähr?',text:'Lithium 5,4 eV, Natrium 5,1 eV, Kalium 4,3 eV.',opts:[{t:'etwa 4,2 eV',ok:true},{t:'etwa 4,8 eV',why:'Das wäre mehr als bei Kalium. Rubidium hat aber noch eine Schale mehr.'},{t:'0 eV, es geht von allein ab',why:'Der Kern zieht auch dieses Elektron an. Abtrennen kostet immer Energie.'}],ok:'Richtig. Etwas weniger als bei Kalium, aber nie null.'},'Profi-Frage',rubidium)})};
}
function rubidium(){
  merk('rubidium');
  wanne({metalle:['Rb'],fertig:function(){if(!$('wgo'))return;S.awardK('a-rb',20);S.planMsg('Rubidium reagiert explosionsartig. Die Wanne ist hin. Deshalb zeigt dir das niemand im Unterricht.','ok');$('wgo').hidden=false;S.zeig($('wgo'))}});
  S.panel('<div class="eyebrow">Nur hier im Spiel</div><h2>Geh drei Schritte zurück</h2><p>Zieh das Stück Rubidium ins Wasser. Es ist kaum größer als eine Erbse.</p><p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="wgo" id="wgo" hidden>Neue Wanne holen</button>');
  A.wgo=farben;
}
function farben(){
  merk('farben');
  flammen({gesehen:function(m,n){if(!$('fb'))return;S.planMsg(FA[m].n+' färbt die Flamme '+FA[m].t+'.','ok');if(n===3){$('wgo').hidden=false;S.zeig($('wgo'))}}});
  S.panel('<div class="eyebrow">Versuch 4</div><h2>Jedes Metall hat seine Flamme</h2><p>An den Holzspießen sind Salzlösungen. Halte jeden Spieß in die Flamme. Merk dir die Farbe.</p><p class="dim">Im Labor: Schutzbrille auf, lange Haare zusammen. Nur die nasse Spitze kommt kurz an den Rand der Flamme.</p><p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="wgo" id="wgo" hidden>Ich kenne die Farben</button>');
  A.wgo=function(){S.paare({kopf:'Flammenfarben',titel:'Welche Flamme gehört zu wem?',key:'a-fla',paare:[['Lithium','karminrot (dunkles Rot)','Diese Farbe siehst du auch beim roten Feuerwerk.'],['Natrium','gelb','Denk an überkochendes Salzwasser auf dem Gasherd.'],['Kalium','fahlviolett (blasses Lila)','Denk an die Flamme bei Kalium auf Wasser.']],ok:'Richtig. Mit der Flammenfarbe kann man Metalle in Salzen erkennen. Das brauchst du später als Salz-Detektiv.'},satz)};
}
function satz(){
  merk('satz');
  if(!document.querySelector('.labor'))flammen({});
  S.satz({kopf:'Merksatz',titel:'Bau den Merksatz',key:'a-satz',auftrag:'Warum reagiert Kalium heftiger als Lithium? Erklär es zuerst selbst im Heft. Zwei Sätze genügen.',heft:'Außenelektron, Schalen, Kern, leichter',los:'Kalium reagiert heftiger als Lithium, weil …',tipps:['Schau ins Periodensystem: In welcher Spalte ganz links stehen sie?','Lithium 2 | 1, Natrium 2 | 8 | 1: Wie viele sind außen?','Der Indikator wurde blau.','Vergleiche Lithium und Kalium in der Wanne.','Welches Elektron ging am leichtesten ab? Wie viele Schalen hat dieses Atom?'],satz:['Alkalimetalle stehen in Hauptgruppe ',['I','II','VII'],' und haben ',['ein Außenelektron','zwei Außenelektronen','sieben Außenelektronen'],'. Mit Wasser entstehen ein Gas und eine ',['Lauge','Säure','Kohlensäure'],'. Von Lithium zu Kalium wird die Reaktion ',['heftiger','ruhiger','langsamer'],', weil das Außenelektron immer ',['weiter weg vom Kern','näher am Kern','schwerer'],' ist.']},ende);
}
function ende(){
  S.merk({titel:'Drei Metalle, eine Familie',punkte:['Alkalimetalle haben ein Außenelektron. Sie reagieren heftig mit Wasser und Luft. Deshalb liegen sie unter Öl.','Mit Wasser entstehen ein Gas und eine Lauge, bei Natrium die Natronlauge.','Von Lithium über Natrium zu Kalium wird es heftiger: Das Außenelektron ist weiter weg vom Kern und geht leichter ab.','Flammenfarben: Lithium karminrot, Natrium gelb, Kalium fahlviolett.'],
    nach:'<p><b>Moment mal.</b> Auf der Mineralwasserflasche steht „Natrium 20 mg pro Liter“. Warum zischt da nichts?</p>',knopf:'Das kommt in die Akte'},function(){S.modDone('alkali')});
}
S.abhier('alkali',{natrium:natrium,wort:wort,vorher:vorher,abziehen:abziehen,alle:alle,rubidium:rubidium,farben:farben,satz:satz},start,function(v){v=String(v).split('|');VERM=v[0];ORD=(v[1]||'').split('').map(Number)});
};
