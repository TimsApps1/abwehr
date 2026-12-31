/* Kapitel 4: Lauge trifft Säure. Bis zum Grün tropfen, Ionen im Glas, was übrig bleibt, Antwort an Sara. */
window.ATOM_SPIEL=window.ATOM_SPIEL||{};
window.ATOM_SPIEL.neutral=function(S){
'use strict';
var D=S.z,$=S.$,A=S.actions,VERM='',VIER='',PIh=Math.PI/2;
// Farbe des Indikators. d: Säure minus Lauge, 0 ist neutral
var ST=[[-16,45,75,225],[-6,35,118,205],[-2,38,165,150],[0,78,196,84],[2,206,212,70],[6,240,160,45],[14,226,52,62]];
function farbe(d){if(d<=ST[0][0])return ST[0].slice(1).join(',');for(var i=1;i<ST.length;i++)if(d<=ST[i][0]){var a=ST[i-1],b=ST[i],u=(d-a[0])/(b[0]-a[0]);return [1,2,3].map(function(k){return Math.round(a[k]+(b[k]-a[k])*u)}).join(',')}return ST[ST.length-1].slice(1).join(',')}
/* ----- zwei Flaschen ----- */
function flaschen(){
  S.labor({name:'Zwei Flaschen mit Gefahrensymbol: Natronlauge und Salzsäure',tisch:540,mal:function(g,L){[[230,'Natronlauge','70,110,230','ätzt die Haut'],[570,'Salzsäure','225,90,80','greift Metalle an']].forEach(function(f){var x=f[0],fn=f[0]===230?'lflasche_b':'lflasche_r';D.glow(g,x,400,190,f[2],0.22);
      if(D.da(fn)){g.save();g.beginPath();g.moveTo(x-82,516);g.lineTo(x-82,290);g.lineTo(x+82,290);g.lineTo(x+82,516);g.quadraticCurveTo(x,538,x-82,516);g.clip();var qf=g.createLinearGradient(x-82,0,x+82,0);qf.addColorStop(0,'rgba(130,170,200,.42)');qf.addColorStop(0.2,'rgba(190,220,240,.20)');qf.addColorStop(0.8,'rgba(190,220,240,.20)');qf.addColorStop(1,'rgba(130,170,200,.42)');g.fillStyle=qf;g.fillRect(x-82,300+Math.sin(L.t*1.6+x)*1.5,164,240);g.restore();D.foto(g,fn,x,526);D.text(g,f[1],x,362,22,'#1a2433',{schmuck:1});D.ghs(g,x,424,30,5);D.text(g,f[3],x,D.klein()?566:486,16,D.klein()?'#a9b2c2':'#46546b',{fett:false});return}
      g.fillStyle='rgba(214,235,255,.13)';g.beginPath();g.moveTo(x-86,536);g.lineTo(x-86,270);g.quadraticCurveTo(x-84,224,x-36,206);g.lineTo(x-36,150);g.lineTo(x+36,150);g.lineTo(x+36,206);g.quadraticCurveTo(x+84,224,x+86,270);g.lineTo(x+86,536);g.closePath();g.fill();g.save();g.clip();g.fillStyle='rgba('+f[2]+',.30)';g.fillRect(x-90,290+Math.sin(L.t*1.6+x)*3,180,250);g.restore();g.strokeStyle='rgba(214,235,255,.75)';g.lineWidth=3;g.stroke();
      g.fillStyle=f[0]===230?'#2b7de0':'#d6452b';D.kasten(g,x-44,108,88,46,8);g.fill();D.kasten(g,x-70,318,140,170,8);g.fillStyle='#f3efe6';g.fill();D.text(g,f[1],x,350,22,'#1a2433',{schmuck:1});D.ghs(g,x,416,30,5);D.text(g,f[3],x,478,16,'#5b6b86',{fett:false})});D.text(g,'+',400,420,70,'#a9b2c2',{schmuck:1})}});
}
/* ----- Tropfen bis zum Grün ----- */
var LAUGE=48;      // wird vor jedem Versuch neu ausgelost
function buerette(o){
  var saeure=0,lauge=LAUGE,luft=0,halt=false,z=0,wolke=[],zeigD=-LAUGE,L,zu=0,pip=0;
  function d(){return saeure-lauge}
  function rein(f,art){L.tropf(400,268,418,f,function(){wolke.push({x:400+(Math.random()-0.5)*16,y:426,r:6,a:0.8,f:art?'60,90,230':'235,70,70'});S.tone(art?500:760,art?380:560,0.05,'sine',0.05);if(o.tropf)o.tropf(d())})}
  L=S.labor({name:'Becherglas mit Natronlauge und Indikator, darüber eine Bürette mit Salzsäure',tisch:562,
    druck:function(p){if(o.zu&&o.zu())return;if(Math.abs(p.x-400)<150&&p.y<430){halt=true;z=0}},los:function(){if(halt&&z<0.22&&!(o.zu&&o.zu()))L.eins();halt=false;z=0},
    schritt:function(dt){pip=Math.max(0,pip-dt);if(halt){z+=dt;if(z>=0.22){luft+=dt*13;while(luft>=1){luft--;if(d()>=12||(o.zu&&o.zu())){halt=false;luft=0;break}saeure++;zu=0.2;rein('205,228,245',0)}}}zu=Math.max(0,zu-dt);zeigD+=(d()-zeigD)*Math.min(1,dt*3);
      wolke=wolke.filter(function(w){w.y+=dt*26;w.r+=dt*46;w.a-=dt*1.1;return w.a>0})},
    mal:function(g,L){var f=farbe(zeigD),t=L.t;D.glow(g,400,470,210,f,0.16);
      D.glas(g,400,556,280,220,{stand:0.66,farbe:f,dicht:0.72,teil:D.da('fisch')?1:0});g.save();D.kasten(g,266,414,268,138,20);g.clip();wolke.forEach(function(w){g.fillStyle='rgba('+w.f+','+w.a*0.55+')';g.beginPath();g.arc(w.x,w.y,w.r,0,7);g.fill()});g.restore();
      // Rührfisch
      if(D.da('fisch')){g.save();g.translate(400,528);var cw=Math.cos(t*14);g.scale(Math.abs(cw)<0.12?0.12:cw,1);D.foto(g,'fisch',0,0);g.restore();D.glas(g,400,556,280,220,{teil:2})}else{g.save();g.translate(400,538);g.scale(Math.cos(t*14),1);g.fillStyle='#e9edf4';D.kasten(g,-26,-6,52,12,6);g.fill();g.restore()}
      // Bürette
      var st=S.clamp(1-saeure/110,0.05,1),bf=D.da('buerette')&&D.da('hahn');if(bf){var ql=g.createLinearGradient(381,0,419,0);ql.addColorStop(0,'rgba(120,160,192,.62)');ql.addColorStop(0.3,'rgba(205,230,245,.38)');ql.addColorStop(1,'rgba(120,160,192,.62)');g.fillStyle=ql;g.beginPath();g.moveTo(381,-20+(1-st)*200);g.lineTo(419,-20+(1-st)*200);g.lineTo(419,204);g.lineTo(406,218);g.lineTo(394,218);g.lineTo(381,204);g.fill();D.foto(g,'buerette',400,220);D.foto(g,'hahn',400,232,{w:halt||zu>0?PIh:0})}else{g.fillStyle='rgba(214,235,255,.10)';D.kasten(g,378,-20,44,240,8);g.fill();g.fillStyle='rgba(235,150,150,.45)';g.fillRect(382,-20+(1-st)*200,36,216-(1-st)*200);g.strokeStyle='rgba(214,235,255,.75)';g.lineWidth=3;D.kasten(g,378,-20,44,240,8);g.stroke();for(var i=0;i<9;i++){g.beginPath();g.moveTo(422,10+i*22);g.lineTo(i%2?412:406,10+i*22);g.lineWidth=1.6;g.stroke()}
      g.fillStyle='#d6452b';g.save();g.translate(400,232);g.rotate(halt||zu>0?Math.PI/2:0);D.kasten(g,-30,-8,60,16,6);g.fill();g.restore();g.fillStyle='rgba(214,235,255,.75)';g.beginPath();g.moveTo(392,242);g.lineTo(397,266);g.lineTo(403,266);g.lineTo(408,242);g.fill()}
      D.text(g,'Salzsäure',446,70,22,'#f3efe6',{schmuck:1,aus:'left'});if(!(o.zu&&o.zu()))D.text(g,'halten: schnell',446,212,18,'#a9b2c2',{aus:'left',fett:false});if(!(o.zu&&o.zu()))D.text(g,'tippen: 1 Tropfen',446,236,18,'#a9b2c2',{aus:'left',fett:false});
      if(pip>0){g.save();g.globalAlpha=Math.min(1,pip*2);g.strokeStyle='rgba(214,235,255,.85)';g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(268,150);g.lineTo(372,246);g.stroke();g.lineWidth=4;g.beginPath();g.moveTo(372,246);g.lineTo(394,266);g.stroke();D.text(g,'Pipette: Natronlauge',250,132,20,'#9cc8ff',{schmuck:1});g.restore()}
      D.text(g,'Natronlauge mit Indikator',400,596,20,'#f3efe6');
      // Farbleiste
      for(i=0;i<40;i++){g.fillStyle='rgb('+farbe(-16+i*30/39)+')';g.fillRect(66+0,540-i*8,26,8.5)}D.text(g,'Säure',79,212,18,'#a9b2c2');D.text(g,'Lauge',79,566,18,'#a9b2c2');D.text(g,'neutral',104,540-16/30*312+4,18,'#8fe38a',{aus:'left'});var zy=540-S.clamp((zeigD+16)/30,0,1)*312;g.fillStyle='#fff';g.beginPath();g.moveTo(62,zy);g.lineTo(42,zy-11);g.lineTo(42,zy+11);g.fill()}});
  L.eins=function(){saeure++;zu=0.2;rein('205,228,245',0)};L.lauge=function(){lauge++;pip=1.6;rein('205,228,245',1)};L.diff=d;return L;
}
/* ----- Ionen im Glas: H⁺ findet OH⁻ ----- */
function glas(o){
  var I=[],zug=null,n=0,aus=0,L,zd=-13;
  function neu(name,q,x,y){I.push({n:name,q:q,x:x,y:y,w:Math.random()*7,r:name==='H'?20:name==='OH'?33:name==='Na'?26:name==='Cl'?36:30,vy:0})}
  [[190,330],[360,470],[560,340]].forEach(function(p){neu('Na','+',p[0],p[1])});[[300,350],[480,460],[640,470]].forEach(function(p){neu('OH','−',p[0],p[1])});
  L=S.labor({name:'Glas mit Ionen der Natronlauge und der Salzsäure',tisch:582,
    druck:function(p){var b=null,bd=52;I.forEach(function(q){var d=Math.hypot(p.x-q.x,p.y-q.y);if(d<Math.max(bd,q.r)&&q.n!=='H₂O'&&(b===null||d<bd)){b=q;bd=d}});if(b){zug=b;b.z=1}},
    beweg:function(p){if(zug){zug.x=S.clamp(p.x,120,680);zug.y=S.clamp(p.y,270,560)}},
    los:function(){if(!zug)return;var a=zug;a.z=0;zug=null;var b=null,bd=80;I.forEach(function(q){if(q===a||q.n==='H₂O')return;var d=Math.hypot(a.x-q.x,a.y-q.y);if(d<bd&&d<a.r+q.r+16){b=q;bd=d}});if(!b)return;
      var p=[a.n,b.n].sort().join('+');if(p==='H+OH'){var x=(a.x+b.x)/2,y=(a.y+b.y)/2;I=I.filter(function(q){return q!==a&&q!==b});neu('H₂O','',x,y);S.gut();L.funk(x,y,'134,214,255',18,190);n++;if(o.wasser)o.wasser(n);return}
      if((a.q==='+')===(b.q==='+')){S.nein();b.x+=(b.x-a.x)*0.5;if(o.hinweis)o.hinweis('gleich',a,b)}else{S.tone(300,240,0.1,'sine',0.06);if(o.hinweis)o.hinweis('getrennt',a,b)}},
    schritt:function(dt){var oh=I.filter(function(q){return q.n==='OH'}).length,h=I.filter(function(q){return q.n==='H'}).length;zd+=((oh?-oh*4.6:h*9)-zd)*Math.min(1,dt*2);
      I.forEach(function(q){if(q.z)return;if(q.y<262){q.vy+=700*dt;q.y+=q.vy*dt;return}q.w+=(Math.random()-0.5)*dt*8;q.x+=Math.cos(q.w)*16*dt;q.y+=Math.sin(q.w)*16*dt;I.forEach(function(p){if(p===q||p.z)return;var dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)||1,m=q.r+p.r+4;if(d<m){q.x+=dx/d*(m-d)*0.3;q.y+=dy/d*(m-d)*0.3}});q.x=S.clamp(q.x,130+q.r*0.4,670-q.r*0.4);q.y=S.clamp(q.y,284+q.r*0.5,560-q.r*0.6)})},
    mal:function(g,L){var f=farbe(zd);D.glas(g,400,578,600,350,{stand:0.94,farbe:f,dicht:0.42});
      if(D.da('buerette')){g.fillStyle='rgba(170,205,228,.40)';g.fillRect(381,-20,38,134);D.foto(g,'buerette',400,130);D.foto(g,'hahn',400,142,{w:0})}else{g.fillStyle='rgba(214,235,255,.2)';g.beginPath();g.moveTo(382,-10);g.lineTo(382,120);g.lineTo(396,176);g.lineTo(404,176);g.lineTo(418,120);g.lineTo(418,-10);g.fill();g.strokeStyle='rgba(214,235,255,.75)';g.lineWidth=3;g.stroke()}D.text(g,'Salzsäure',436,70,22,'#f3efe6',{schmuck:1,aus:'left'});
      I.forEach(function(q){if(q.n==='H₂O'){g.fillStyle='rgba(40,110,170,.55)';g.beginPath();g.arc(q.x,q.y,q.r,0,7);g.fill();g.strokeStyle='rgba(180,225,255,.9)';g.lineWidth=2.5;g.stroke();D.text(g,'H₂O',q.x,q.y+7,20,'#e6f7ff',{schmuck:1})}else D.ion(g,q.x,q.y,q.r*(q.z?1.15:1),q.n,q.q);if(q.n==='H'&&!q.z)D.glow(g,q.x,q.y,44,'255,214,107',0.35+0.2*Math.sin(L.t*5))});
      var z={};I.forEach(function(q){z[q.n]=(z[q.n]||0)+1});D.text(g,(z.OH?'Lauge':z.H?'sauer':'neutral'),400,622,26,'rgb('+farbe(zd).split(',').map(function(c){return Math.round(+c+(255-c)*0.5)}).join(',')+')',{schmuck:1,rand:1})}});
  L.gibTropfen=function(){if(I.some(function(q){return q.n==='H'}))return false;neu('H','+',384,190);neu('Cl','−',420,176);S.tone(700,500,0.08,'sine',0.07);return true};L.I=function(){return I};L.vier=function(){neu('H','+',384,190);neu('Cl','−',420,176);S.tone(700,500,0.08,'sine',0.07)};
  // Zustand nach drei Tropfen herstellen
  L.fertig=function(){I=[];[[200,340],[350,500],[600,380]].forEach(function(p){neu('Na','+',p[0],p[1])});[[270,470],[470,350],[640,500]].forEach(function(p){neu('Cl','−',p[0],p[1])});[[340,340],[500,500],[560,470]].forEach(function(p){neu('H₂O','',p[0],p[1])});zd=0};
  return L;
}
/* ----- Ablauf ----- */
function start(){
  flaschen();
  S.vermut({kopf:'Sara gegen Emre',titel:'Wird es doppelt gefährlich?',lead:'Natronlauge ätzt die Haut. Salzsäure greift Metalle an, und mit wenig Wasser verdünnt ätzt auch sie. Sara sagt: „Zwei gefährliche Stoffe zusammen, das wird doppelt gefährlich.“ Emre sagt: „Quatsch, die heben sich gegenseitig auf.“',frage:'Wem glaubst du?',opts:['Sara. Zusammen wird es noch gefährlicher.','Emre, aber nur bei genau der richtigen Menge.','Emre. Säure und Lauge heben sich immer auf.']},function(v){VERM=v;tropfen()});
}
function tropfen(){
  S.marke('neutral','tropfen',VERM);
  LAUGE=36+Math.floor(Math.random()*25);var fertig=false,vers=0,ueber=false,L=buerette({zu:function(){return fertig},tropf:function(d){if(!$('nt'))return;if(d>3&&!ueber){ueber=true;$('nl').hidden=false;S.planMsg('Zu viel Säure. Mit einzelnen Tropfen Natronlauge kommst du zurück.')}}});
  S.panel('<div class="eyebrow">Ruhige Hand</div><h2>Triff genau das Grün</h2><p>Der Indikator zeigt: <b>blau</b> heißt Lauge, <b>rot</b> heißt Säure, <b>grün</b> heißt neutral. Lass Salzsäure in die Natronlauge tropfen. Am Anfang schnell, am Ende Tropfen für Tropfen.</p><p class="dim">Im Unterricht macht das nur deine Lehrkraft.</p><button class="btn ghost" type="button" data-act="nt" id="nt">1 Tropfen Salzsäure</button><button class="btn ghost" type="button" data-act="nl" id="nl" hidden>1 Tropfen Natronlauge</button><p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="ns" id="ns">Das ist grün</button><button class="btn" type="button" data-act="sweiter" id="sweiter" hidden>Weiter</button><button class="btn ghost" type="button" data-act="nneu" id="nneu" hidden>Neues Glas, neue Menge</button>');
  A.nneu=tropfen;A.nt=function(){if(!fertig)L.eins()};A.nl=function(){if(!fertig)L.lauge()};
  A.ns=function(){var d=L.diff();if(Math.abs(d)>1){vers++;S.nein();S.planMsg(d<-8?'Das ist noch deutlich blau. Es fehlt noch Säure.':d<0?'Fast. Noch ein paar einzelne Tropfen Salzsäure.':'Das ist schon sauer. Nimm einzelne Tropfen Natronlauge.');if(d>0){$('nl').hidden=false;ueber=true}return}
    fertig=true;S.awardK('n-gruen',d===0&&!vers?80:d===0?60:40);S.fxForge();S.planMsg(d===0?'Genau getroffen! Weder Lauge noch Säure: Die Lösung ist neutral.'+voll():'Grün genug für unseren Versuch. Genau neutral wäre es einen Tropfen weiter.'.replace('weiter',d>0?'früher':'später'),'ok');if(d!==0||vers)S.saved.nt=[0,(S.saved.nt||[0,0])[1]];$('nneu').hidden=false;['nt','nl','ns'].forEach(function(i){$(i).hidden=true});S.frei()};
  // Volltreffer in Folge: jedes Glas enthält eine andere Menge Lauge
  function voll(){var s=S.saved.nt||[0,0];if(vers)return '';s=[s[0]+1,Math.max(s[1],s[0]+1)];S.saved.nt=s;S.keep();return s[1]>1?' '+s[0]+'-mal hintereinander, dein Rekord ist '+s[1]+'.':''}
  A.sweiter=ionen;
}
var LG=null;
function ionen(){
  S.marke('neutral','ionen',VERM);
  var n=0;LG=glas({wasser:function(k){if(!$('fb'))return;S.planMsg(k<3?'H⁺ und OH⁻ werden zu Wasser. Lass den nächsten Tropfen fallen.':'Jedes H⁺ hat ein OH⁻ gefunden. Von beiden ist nichts im Überschuss. Die Lösung ist neutral.','ok');if(k===3){S.awardK('n-ion',50);$('nx').hidden=true;$('wgo').hidden=false;S.zeig($('wgo'))}else $('nx').disabled=false},
    hinweis:function(a,x,y){if($('fb'))S.planMsg(a==='gleich'?'Gleiche Ladungen stoßen sich ab.':'Diese beiden ziehen sich zwar an, aber im Wasser bleiben sie getrennt und schwimmen frei.')}});
  S.panel('<div class="eyebrow">Was passiert im Glas?</div><h2>Schau auf die Ionen</h2><p>In Natronlauge schwimmen Natrium-Ionen Na⁺ und <b>Hydroxid-Ionen OH⁻</b>. In Salzsäure schwimmen <b>Wasserstoff-Ionen H⁺</b> und Chlorid-Ionen Cl⁻.</p><p>Lass einen Tropfen fallen und finde heraus, womit das H⁺ reagiert. Zieh es dazu auf ein anderes Teilchen.</p><p class="dim">Das übrige Wasser im Glas ist nicht gezeichnet.</p><button class="btn ghost" type="button" data-act="nx" id="nx">Tropfen Salzsäure</button><p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="wgo" id="wgo" hidden>Weiter</button>');
  A.nx=function(b){if(n>=3)return;if(LG.gibTropfen()){n++;b.disabled=true;S.planMsg('','')}else S.planMsg('Da schwimmt noch ein H⁺. Womit reagiert es?')};
  A.wgo=rest;
}
function rest(){
  S.marke('neutral','rest',VERM);
  if(!LG||!document.querySelector('.labor')){LG=glas({});LG.fertig()}
  S.folge([
    function(n){S.ask({bild:1,title:'Was schwimmt jetzt noch im Glas?',opts:[{t:'Na⁺ und Cl⁻. Das ist Kochsalzlösung.',ok:true},{t:'Nichts mehr. Alle Ionen sind zu Wasser geworden.',why:'Schau ins Glas: Nur H⁺ und OH⁻ sind zu Wasser geworden.'},{t:'Verdünnte Lauge und verdünnte Säure',why:'Such im Glas nach OH⁻ und H⁺. Ohne diese Ionen gibt es keine Lauge und keine Säure.'}],ok:'Richtig. Aus zwei gefährlichen Lösungen ist Salzwasser geworden. Getrunken wird im Labor trotzdem nichts.'},'Was ist übrig?',n)},
    function(n){S.ask({title:'Leitet die neutrale Lösung den Strom?',opts:[{t:'Ja. Na⁺ und Cl⁻ können darin wandern.',ok:true},{t:'Nein. Neutral heißt, dass nichts geladen ist.',why:'Neutral heißt hier: weder sauer noch alkalisch. Welche Ionen schwimmen noch im Glas?'},{t:'Nein. Nur Säuren leiten den Strom.',why:'Salzwasser ist keine Säure und leitet trotzdem. Worauf kommt es an?'}],ok:'Richtig. Dampft man die Lösung ein, bleiben weiße Kochsalz-Kristalle zurück.'},'Denk an die Leitfrage',n)},
    function(n){S.vermut({kopf:'Sag es vorher',titel:'Was passiert beim vierten Tropfen Salzsäure?',opts:['Sie bleibt neutral. Ein einzelner Tropfen ändert nichts mehr.','Sein H⁺ findet kein OH⁻ mehr. Die Lösung wird sauer.','Sein H⁺ verbindet sich mit Cl⁻. Die Lösung bleibt neutral.']},function(v){VIER=v;n()})},
    function(n){S.panel('<div class="eyebrow">Prüf deine Vorhersage</div><h2>Der vierte Tropfen</h2><p>Im Glas ist kein OH⁻ mehr im Überschuss. Lass noch einen Tropfen Salzsäure fallen.</p><button class="btn" type="button" data-act="nv">Tropfen Salzsäure</button><p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="sweiter" id="sweiter" hidden>Weiter</button>');
      A.nv=function(b){b.hidden=true;LG.vier();setTimeout(function(){S.planMsg((VIER.indexOf('findet')>0?'Deine Vorhersage stimmt. ':VIER.indexOf('Cl⁻')>0?'H⁺ und Cl⁻ bleiben im Wasser getrennt. ':VIER?'Ein einzelner Tropfen ändert doch etwas. ':'')+'Ein H⁺ bleibt übrig, der Indikator schlägt um. Deshalb musst du die Menge genau treffen.','ok');S.frei()},1400)};A.sweiter=n}],gleichung);
}
function gleichung(){
  S.marke('neutral','gleichung',VERM);
  if(LG&&document.querySelector('.labor'))LG.fertig();else flaschen();
  S.satz({kopf:'Die Neutralisation',titel:'Schreib die Reaktion auf',key:'n-gl',tipps:['Was ist in die Natronlauge getropft?','Übrig waren Na⁺ und Cl⁻. Wie heißt dieses Salz?','H⁺ und OH⁻ sind zusammen H₂O.'].concat(S.profiAn()?['Na⁺ und Cl⁻ bilden das Salz.','H⁺ und OH⁻ sind zusammen H₂O.','Womit hat das H⁺ im Glas reagiert?']:[]),satz:['Natronlauge + ',['Salzsäure','Kochsalz','Wasser'],' → ',['Natriumchlorid','Natrium','Chlor'],' + ',['Wasser','Wasserstoff','Sauerstoff']].concat(S.profiAn()?['. In Formeln: NaOH + HCl → ',['NaCl','NaOH','HCl'],' + ',['H₂O','H₂','O₂'],'. Eigentlich reagieren nur diese Ionen: H⁺ + ',['OH⁻','Cl⁻','Na⁺'],' → H₂O.']:['.']),ok:'Diese Reaktion heißt Neutralisation. Dabei entstehen ein Salz und Wasser.'},function(){
    if(!S.profiAn()){alltag();return}
    S.bilanz({kopf:'Profi-Aufgabe',titel:'Kalkwasser und Salzsäure',text:'Kalkwasser enthält Ca²⁺ und OH⁻. Auch hier entstehen ein Salz und Wasser. Gleiche die Gleichung aus.',key:'n-ca',links:[['Ca(OH)₂',{Ca:1,O:2,H:2}],['HCl',{H:1,Cl:1}]],rechts:[['CaCl₂',{Ca:1,Cl:2}],['H₂O',{H:2,O:1}]],loesung:[1,2,1,2],ok:'Ca(OH)₂ + 2 HCl → CaCl₂ + 2 H₂O. Das Salz heißt Calciumchlorid.'},alltag)});
}
function alltag(){
  S.ask({title:'Dein Magen enthält Salzsäure. Was hilft gegen Sodbrennen?',text:'Bei Sodbrennen steigt Magensäure in die Speiseröhre und brennt dort.',opts:[{t:'Eine Tablette, die Säure neutralisiert',ok:true},{t:'Ein Glas Zitronensaft, der die Säure verdünnt',why:'Zitronensaft ist selbst sauer. Dann kommt noch mehr Säure dazu.'},{t:'Eine Prise Kochsalz, denn Kochsalz ist neutral',why:'Kochsalz enthält kein OH⁻. Es kann H⁺ nicht zu Wasser machen.'}],ok:'Richtig. Solche Mittel verbrauchen einen Teil der Magensäure. Der Rest reicht zum Verdauen.'},'In deinem Bauch',sara);
}
function sara(){
  S.marke('neutral','sara',VERM);
  if(!document.querySelector('.labor')){LG=glas({});LG.fertig()}
  S.heftSeite({kopf:'Antwort an Sara',titel:'Schreib Sara zurück',auftrag:'Sara glaubt, zwei gefährliche Stoffe zusammen sind doppelt gefährlich. Antworte ihr zuerst selbst im Heft. Zwei bis drei Sätze genügen.',heft:'H⁺, OH⁻, Wasser, Kochsalzlösung, genau die richtige Menge',los:'Liebe Sara, das H⁺ aus der Säure …'},function(){
  S.ordne({kopf:'Antwort an Sara',titel:'Welcher Satz kommt zuerst?',key:'n-sara',text:'Diese Antwort ist durcheinandergeraten. Tippe die Sätze in der richtigen Reihenfolge an. Vergleiche dann mit deinem Text im Heft.',
    liste:[['Liebe Sara, in der Salzsäure ist H⁺, in der Natronlauge ist OH⁻.'],['Treffen sich die beiden, werden sie zu Wasser.'],['Passt die Menge genau, bleibt von beiden nichts im Überschuss.'],['Dann schwimmen im Glas nur noch Na⁺ und Cl⁻. Das ist Kochsalzlösung.'],['Gib jetzt keinen Tropfen Salzsäure mehr dazu, sonst wird sie sauer.']],
    sortiert:true,hilfe0:'Noch nicht. Mit welchem Satz fängt die Antwort an?',hilfe:'Noch nicht. Lies den letzten Satz, der schon dran ist, und dann diesen. Passt das zusammen?',sagt:['Sara','Also Salzwasser. Probieren würde ich es trotzdem nie.'],ok:'So erklärt man es: Was ist da? Was passiert? Was bleibt übrig? Fehlt davon etwas in deinem Text? Ergänze es im Heft.'},function(){
    S.seite({kopf:'Wichtig für zu Hause',titel:'Mische niemals Reiniger',html:'<div class="merk"><b>Achtung</b>Chlorreiniger und saure Reiniger wie Essigreiniger bilden zusammen giftiges Chlorgas. Das ist eine andere Reaktion als hier im Spiel.</div><p>Auch Säuren und Laugen mischst du nie selbst. Dabei kann es heiß werden und spritzen.</p>'},ende)})});
}
function ende(){
  S.merk({titel:'Aus Lauge und Säure wird Salz',punkte:['In Natronlauge sind Natrium-Ionen Na⁺ und Hydroxid-Ionen OH⁻ gelöst, in Salzsäure Wasserstoff-Ionen H⁺ und Chlorid-Ionen Cl⁻.','H⁺ und OH⁻ werden zu Wasser. Passt die Menge genau, bleiben nur Na⁺ und Cl⁻ übrig: Kochsalzlösung. Sie leitet den Strom.','Das heißt Neutralisation: Natronlauge + Salzsäure → Natriumchlorid + Wasser.','Neutral heißt: weder sauer noch alkalisch. Alkalisch heißt: wie eine Lauge.'],nach:'<p>Deine Vermutung war: „'+S.esc(VERM)+'“ '+(VERM.indexOf('richtigen Menge')>=0?'Genau so ist es.':VERM.indexOf('immer')>=0?'Emre hatte nur halb recht. Der vierte Tropfen hat gezeigt: Stimmt die Menge nicht, bleibt Säure übrig.':'Passt die Menge genau, ist nichts Ätzendes mehr übrig: H⁺ und OH⁻ sind zu Wasser geworden.')+'</p>'},function(){S.modDone('neutral')});
}
S.abhier('neutral',{tropfen:tropfen,ionen:ionen,rest:rest,gleichung:gleichung,sara:sara},start,function(v){VERM=v});
};
