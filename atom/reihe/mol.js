/* Kapitel 4, E-Kurs: Zählen durch Wiegen. Schätzen, Schrauben wiegen, 1 mol abfüllen, Natrium-Ionen im Glas berechnen. */
window.ATOM_SPIEL=window.ATOM_SPIEL||{};
window.ATOM_SPIEL.mol=function(S){
'use strict';
var D=S.z,$=S.$,A=S.actions,GUESS=9;
function k(x,n){return x.toFixed(n).replace('.',',')}
var GR=['','tausend','Million','Milliarde','Billion','Billiarde','Trillion','Trilliarde','Quadrillion','Quadrilliarde','Quintillion'];
function name(e){var g=Math.floor(e/3),r=e%3,w=GR[g];if(g===1)return ['tausend','zehntausend','hunderttausend'][r];if(r===0)return 'eine '+w;return ['','zehn ','hundert '][r]+w+(/e$/.test(w)?'n':'en')}
function vergleich(e){return e<4?'Schüler an einer großen Schule':e<5?'Einwohner einer Kleinstadt':e<7?'Einwohner einer Großstadt':e<10?'weniger als alle Menschen der Erde':e<11?'etwas mehr als alle Menschen der Erde':e<12?'so viele wie Sterne in der Milchstraße':e<17?'mehr als alle Sterne der Milchstraße':e<20?'grob geschätzt alle Sandkörner an den Stränden der Erde':e<23?'viel mehr als alle Sandkörner an den Stränden':'unvorstellbar viele'}
/* ----- Glas Wasser mit großer Zahl ----- */
function glas(o){
  // o.von: Die Zahl wächst von der Schätzung Null für Null bis zum richtigen Ergebnis, danach o.da
  o=o||{};var P=[],e=o.von==null?o.e||9:o.von,ez=e,i,za=o.von==null?null:{t:1.1};for(i=0;i<34;i++)P.push([Math.random(),Math.random(),Math.random()*7]);
  var L=S.labor({name:'Ein Glas Mineralwasser und eine sehr große Zahl',tisch:560,schritt:function(dt,L){if(za&&!za.fertig){za.t-=dt;if(za.t<=0){if(e===20){za.fertig=1;S.fxForge();if(o.da)o.da()}else{e+=e<20?1:-1;ez=e;S.tone(220*Math.pow(1.09,e-6),330*Math.pow(1.09,e-6),0.18,'triangle',0.1);za.t=e===20?0.7:0.42}}}ez+=(e-ez)*Math.min(1,dt*6);if(Math.random()<dt*7)L.blubb(400,540,190,300,1,'225,240,255')},
    mal:function(g,L){D.glas(g,400,556,240,300,{stand:0.86,farbe:'134,214,255',dicht:0.26});P.forEach(function(p){var x=300+p[0]*200+Math.sin(L.t*0.6+p[2])*8,y=310+p[1]*220+Math.cos(L.t*0.5+p[2])*8;D.glow(g,x,y,13,'255,150,80',0.75)});
      D.text(g,'250 ml Mineralwasser',400,596,21,'#a9b2c2',{fett:false});if(o.leer)return;
      var s='1';for(i=0;i<Math.round(ez);i++)s+=((Math.round(ez)-i)%3===0?' ':'')+'0';var zeig=o.fest&&(!za||za.fertig);if(zeig)s=o.fest;D.text(g,s,400,92,S.clamp(1180/s.length,19,54),'#ffd66b',{schmuck:1});D.text(g,zeig?o.festName:name(e),400,138,30,'#f3efe6',{schmuck:1});D.text(g,zeig?o.festVgl:vergleich(e),400,176,20,'#a9b2c2',{fett:false})}});
  L.setz=function(x){e=x};return L;
}
/* ----- Waage ----- */
function gewicht(g,anzeige,L){if(D.foto(g,'waage',400,536)){D.text(g,anzeige,506,518,34,'#9df29a',{aus:'right',schmuck:1});return}var q=g.createLinearGradient(0,420,0,552);q.addColorStop(0,'#c9d1dd');q.addColorStop(1,'#6d7685');g.fillStyle='#8a94a6';D.kasten(g,250,418,300,16,8);g.fill();g.fillRect(380,432,40,26);g.fillStyle=q;D.kasten(g,230,456,340,96,18);g.fill();g.fillStyle='#10202a';D.kasten(g,290,474,220,58,8);g.fill();D.text(g,anzeige,496,515,36,'#8fe38a',{aus:'right',schmuck:1})}
function schraube(g,x,y,w,s){g.save();g.translate(x,y);g.rotate(w);g.scale(s,s);if(D.foto(g,'schraube',0,7)){g.restore();return}g.fillStyle='#b9c2d0';g.fillRect(-3,-4,6,26);g.strokeStyle='#6d7685';g.lineWidth=1.6;for(var i=0;i<6;i++){g.beginPath();g.moveTo(-4,1+i*4);g.lineTo(4,3+i*4);g.stroke()}g.fillStyle='#dfe5ee';g.beginPath();g.moveTo(-10,-4);g.lineTo(10,-4);g.lineTo(5,-12);g.lineTo(-5,-12);g.fill();g.restore()}
function schrauben(o){
  var auf=null,an=0,L;
  L=S.labor({name:'Eine Waage, zehn Schrauben und ein Sack voll Schrauben',tisch:552,ablegen:function(b){if(auf&&auf!==b)L.heim(auf);L.fahr(b,400,b.id==='sack'?(D.da('sack')?346:338):392,function(){auf=b;S.tone(200,140,0.14,'square',0.06);if(o.gewogen)setTimeout(function(){o.gewogen(b.id)},700)});return true},
    schritt:function(dt){if(auf&&L.zug&&L.zug.b===auf)auf=null;var z=auf?auf.m:0;an+=(z-an)*Math.min(1,dt*7);if(Math.abs(an-z)<0.05)an=z},
    mal:function(g){gewicht(g,k(an,0)+' g')}});
  L.zonen=[{id:'w',x:400,y:350,b:320,h:190}];
  L.obj.push(S.ding('zehn',120,512,130,90,function(g,b){for(var i=0;i<10;i++)schraube(g,b.x-48+(i%5)*24,b.y-8+Math.floor(i/5)*17,(i*1.7)%1.2-0.6,1.05);if(b!==auf&&!b.zu)D.text(g,'10 Schrauben',b.x,b.y+62,20)},{m:23,winkt:true}));
  L.obj.push(S.ding('sack',680,D.da('sack')?462:440,170,170,function(g,b){if(D.da('sack')){for(var j=0;j<8;j++)schraube(g,b.x-31+j*9,b.y-70-(j%3)*4,(j*1.3)%1.6-0.8,1);D.foto(g,'sack',b.x,b.y+70);D.text(g,'?',b.x,b.y+40,62,'#2b1d0d',{schmuck:1});if(b!==auf&&!b.zu)D.text(g,'Sack',b.x,b.y+112,20);return}g.fillStyle='#a9814f';g.beginPath();g.moveTo(b.x-70,b.y+76);g.quadraticCurveTo(b.x-96,b.y,b.x-40,b.y-54);g.lineTo(b.x+40,b.y-54);g.quadraticCurveTo(b.x+96,b.y,b.x+70,b.y+76);g.closePath();g.fill();g.strokeStyle='#6f5230';g.lineWidth=3;g.stroke();g.fillStyle='#6f5230';D.kasten(g,b.x-44,b.y-64,88,16,8);g.fill();for(var i=0;i<7;i++)schraube(g,b.x-30+i*10,b.y-72,(i*1.3)%1.4-0.7,0.9);D.text(g,'?',b.x,b.y+32,58,'#3b2a14',{schmuck:1});if(b!==auf&&!b.zu)D.text(g,'Sack',b.x,b.y+104,20)},{m:1150}));
  return L;
}
/* ----- vier Portionen mit gleich vielen Teilchen ----- */
function portionen(){
  S.labor({name:'Vier Schalen mit je 1 mol: Natrium, Kochsalz, Wasser, Calcium',tisch:470,mal:function(g,L){var t=L.t;D.text(g,'Jede Portion ist 1 mol',400,120,27,'#ffd66b',{schmuck:1});
    [['Natrium','23,0 g','200,208,220',0.44],['Kochsalz','? g','245,248,252',0.50],['Wasser','? g','120,200,245',0.33,1],['Calcium','? g','150,160,176',0.48]].forEach(function(q,j){var x=106+j*196,h=q[3],i;
      if(q[4]){D.glas(g,x,458,110,120,{stand:0.1+h,farbe:q[2],dicht:0.55})}else if(D.da('uhrglas')&&D.da('haufen_salz')&&D.da('haufen_na')&&D.da('haufen_ca')){D.foto(g,'uhrglas',x,456,{sx:0.74,sy:0.9});D.foto(g,q[0]==='Kochsalz'?'haufen_salz':q[0]==='Natrium'?'haufen_na':'haufen_ca',x,452,{s:0.82+0.5*(h-0.4)})}else{g.fillStyle='rgba(214,235,255,.3)';g.beginPath();g.ellipse(x,454,82,12,0,0,7);g.fill();g.fillStyle='rgb('+q[2]+')';g.beginPath();g.moveTo(x-34-40*h,454);g.quadraticCurveTo(x,454-26-170*h,x+34+40*h,454);g.fill()}
      for(i=0;i<9;i++){var w=i*0.7+t*0.35,y=206+Math.sin(t*0.9+i+j)*3;D.glow(g,x+Math.cos(w)*44,y+Math.sin(w*1.3)*20+30,9,'255,200,120',0.6)}
      D.text(g,q[0],x,506,24,'#f3efe6',{schmuck:1});D.text(g,q[1],x,540,26,q[1][0]==='?'?'#ffd66b':'#8fe38a',{schmuck:1})})}});
}
/* ----- Stoff abfüllen bis zur richtigen Masse ----- */
function fuellen(o){
  var m=0,halt=false,z=0,L,st=o.stoff,fl=0;
  L=S.labor({name:'Vorratsbehälter über einer Waage',tisch:552,druck:function(p){if(p.y<330&&Math.abs(p.x-400)<150&&!L.zu){halt=true;z=0}},los:function(){if(halt&&z<0.2&&!L.zu)L.dazu(0.1);halt=false},
    schritt:function(dt){fl=Math.max(0,fl-dt);if(halt&&!L.zu){z+=dt;if(z>0.2){m=Math.min(90,m+dt*Math.min(26,4+z*9));fl=0.12;if(Math.random()<dt*16)S.tone(260+m*3,220,0.05,'sine',0.025)}}},
    mal:function(g,L){var i,h=S.clamp(m/90,0,1);gewicht(g,k(m,1)+' g');
      var tf=D.da('trichter');if(tf){g.save();g.beginPath();g.moveTo(312,28);g.lineTo(488,28);g.lineTo(488,94);g.lineTo(413,170);g.lineTo(413,200);g.lineTo(387,200);g.lineTo(387,170);g.lineTo(312,94);g.closePath();g.clip();if(st.art==='fl'){g.fillStyle='rgba('+st.f+','+st.d+')';g.fillRect(300,46,200,160)}else{g.fillStyle=D.koerner(g,st.n==='Calcium'?'ca':'salz');g.fillRect(300,46,200,160);var qk=g.createLinearGradient(312,0,488,0);qk.addColorStop(0,'rgba(8,14,26,.55)');qk.addColorStop(0.22,'rgba(8,14,26,.08)');qk.addColorStop(0.6,'rgba(8,14,26,.05)');qk.addColorStop(1,'rgba(8,14,26,.6)');g.fillStyle=qk;g.fillRect(300,46,200,160)}g.restore();D.foto(g,'trichter',400,200)}else{g.fillStyle='rgba(214,235,255,.14)';g.beginPath();g.moveTo(310,20);g.lineTo(490,20);g.lineTo(490,120);g.lineTo(416,200);g.lineTo(384,200);g.lineTo(310,120);g.closePath();g.fill();g.save();g.clip();g.fillStyle='rgba('+st.f+','+st.d+')';g.fillRect(300,46,200,160);g.restore();g.strokeStyle='rgba(214,235,255,.75)';g.lineWidth=3;g.stroke()}D.text(g,st.n,400,70,25,tf||st.dunkel?'#ffffff':'#1a2433',{schmuck:1,rand:tf?1:0});
      if(fl>0){if(st.art==='fl'){g.fillStyle='rgba('+st.f+',.85)';g.fillRect(393,200,14,200)}else for(i=0;i<26;i++){g.fillStyle='rgba('+st.f+',.95)';g.fillRect(390+Math.random()*20,204+Math.random()*190,5,5)}}
      if(st.art==='fl'){D.glas(g,400,416,170,130,{stand:0.05+h*0.8,farbe:st.f,dicht:0.5})}else if(D.da('uhrglas')&&D.da('haufen_salz')&&D.da('haufen_ca')){D.foto(g,'uhrglas',400,412);if(m>0)D.foto(g,/^2[3-9]\d,2[3-9]\d/.test(st.f)?'haufen_salz':'haufen_ca',400,409,{sx:0.62+1.02*h,sy:0.26+1.9*h})}else{g.fillStyle='rgba(214,235,255,.3)';g.beginPath();g.ellipse(400,412,120,14,0,0,7);g.fill();if(m>0){g.fillStyle='rgb('+st.f+')';g.beginPath();g.moveTo(400-40-66*h,412);g.quadraticCurveTo(400,412-24-190*h,400+40+66*h,412);g.fill();g.strokeStyle='rgba(0,0,0,.15)';g.stroke()}}
      if(!L.zu)D.text(g,'halten: schütten · tippen: 0,1 g',400,248,18,'#a9b2c2',{fett:false})}});
  L.dazu=function(d){m=Math.max(0,m+d);if(d>0)fl=0.08;S.tone(400,360,0.05,'sine',0.04)};L.m=function(){return m};return L;
}
/* ----- Ablauf ----- */
function start(){
  var L=glas({e:9});
  S.panel('<div class="eyebrow">Schätz mal</div><h2>Wie viele Natrium-Ionen trinkst du?</h2><p class="lead">In diesem Glas sind 250 ml Mineralwasser. Auf dem Etikett steht: Natrium 20 mg in 1 Liter.</p><p>Schieb den Regler, bis die Zahl zu deinem Gefühl passt.</p><input type="range" class="regler" id="m-r" min="3" max="30" step="1" value="9" aria-label="Zahl der Ionen als Zehnerpotenz"><button class="btn" type="button" data-act="mr">Das ist meine Schätzung</button>');
  $('m-r').addEventListener('input',function(){L.setz(+this.value);S.tone(200+this.value*24,220+this.value*24,0.05,'triangle',0.04)});
  A.mr=function(){GUESS=+$('m-r').value;sack()};
}
function sack(){
  S.marke('mol','sack',GUESS);
  var da={};schrauben({gewogen:function(id){da[id]=1;if(!$('ms'))return;S.planMsg(id==='zehn'?'10 Schrauben wiegen 23 g.':'Der ganze Sack wiegt 1150 g.','ok');if(da.zehn&&da.sack){$('ms').hidden=false;S.zeig($('ms'))}}});
  S.panel('<div class="eyebrow">Ein Trick aus der Werkstatt</div><h2>Wie viele Schrauben sind im Sack?</h2><p>Einzeln zählen dauert ewig. Leg erst die zehn Schrauben auf die Waage, danach den ganzen Sack.</p><p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="ms" id="ms" hidden>Ausrechnen</button>');
  A.ms=function(){S.zahl({kopf:'Zählen durch Wiegen',titel:'Wie viele Schrauben sind im Sack?',text:'10 Schrauben wiegen 23 g. Alle Schrauben im Sack wiegen 1150 g. Der leere Sack ist schon abgezogen.',einheit:'Schrauben',erg:500,key:'m-schr',fehler:[[50,'Du hast durch die Masse von 10 Schrauben geteilt. Was wiegt eine einzige?'],[5000,'Prüf die Größenordnung: Was wiegt eine einzige Schraube?']],hilfe:'Überleg zuerst, was eine einzige Schraube wiegt. Dann teilst du die Masse des Sacks durch diese Zahl.',weg:'Eine Schraube wiegt 23 g : 10 = 2,3 g. Also sind es 1150 g : 2,3 g = 500 Schrauben.',ok:'Richtig. Du hast 500 Schrauben gezählt, ohne sie anzufassen. Genau so zählt man Atome.'},eins)};
}
function eins(){
  S.marke('mol','eins',GUESS);
  portionen();
  S.seite({kopf:'Eine Portion für Teilchen',titel:'Was ist ein Mol?',html:'<p>Atome sind viel zu klein, um sie einzeln zu wiegen. Deshalb nimmt man immer dieselbe riesige Portion. 12 Eier sind ein Dutzend. <b style="white-space:nowrap">602 200 000 000 000 000 000 000</b> Teilchen sind ein <b>Mol</b>. Kurz: 6,022 · 10²³.</p><div class="merk"><b>Der Clou</b>1 mol eines Stoffs wiegt genau so viele <b>Gramm</b>, wie eines seiner Teilchen in <b>u</b> wiegt. Ein Natrium-Atom: 23,0 u. 1 mol Natrium: 23,0 g.</div><p>Die Masse von 1 mol heißt <b>molare Masse</b> M, Einheit g/mol.</p><p class="dim">Kochsalz besteht aus Ionen. Dort zählt man Formeleinheiten: ein Na⁺ und ein Cl⁻ zusammen.</p>'},function(){
    S.paare({kopf:'Lies es im Periodensystem ab',titel:'Wie viel wiegt 1 mol?',text:'Atommassen: Na 23,0 u, Cl 35,5 u, Ca 40,1 u, H 1,0 u, O 16,0 u.',key:'m-paar',paare:[['Calcium, Ca','40,1 g','Such die Atommasse von Calcium.'],['Kochsalz, NaCl','58,5 g','Zähl beide zusammen: Na und Cl.'],['Wasser, H₂O','18,0 g','Zwei H und ein O.'],['Chlorgas, Cl₂','71,0 g','Das Molekül besteht aus zwei Chlor-Atomen.']],ok:'Alles richtig. Aus der Formel und dem Periodensystem bekommst du jede molare Masse.'},wiegen)});
}
var AUF=[{t:'1 mol Kochsalz',s:{n:'Kochsalz',f:'245,248,252',d:0.95},m:58.5,h:'M(NaCl) = 23,0 + 35,5 = 58,5 g/mol. Du brauchst 1 mol.'},{t:'2 mol Wasser',s:{n:'Wasser',f:'120,200,245',d:0.6,art:'fl'},m:36,h:'M(H₂O) = 18,0 g/mol. Du brauchst 2 mol, also das Doppelte.'},{t:'0,5 mol Calcium',s:{n:'Calcium',f:'150,160,176',d:0.9},m:20.05,h:'M(Ca) = 40,1 g/mol. Du brauchst 0,5 mol, also die Hälfte.'}];
function wiegen(){
  S.marke('mol','wiegen',GUESS);
  S.folge(AUF.map(function(q,i){return function(n){var L=fuellen({stoff:q.s}),tr=0;
    S.panel('<div class="eyebrow">Füll ab · '+(i+1)+' von 3</div><h2>'+q.t+'</h2><p>Rechne aus, wie viel Gramm das sind. Halte dann den Finger auf den Trichter, bis die Waage stimmt.</p><div class="toepfe" style="grid-template-columns:1fr 1fr"><button class="btn ghost" type="button" data-act="mw" data-d="-1">1 g zurück</button><button class="btn ghost" type="button" data-act="mw" data-d="0.1">0,1 g dazu</button></div><button class="btn ghost" type="button" data-act="ml">Alles zurück in den Vorrat</button><p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="mf" id="mf">Fertig abgefüllt</button><button class="btn" type="button" data-act="sweiter" id="sweiter" hidden>Weiter</button>');
    A.ml=function(){if(!L.zu)L.dazu(-L.m())};A.mw=function(b){if(!L.zu)L.dazu(+b.getAttribute('data-d'))};
    A.mf=function(){var d=L.m()-q.m;if(Math.abs(d)<=Math.max(0.35,q.m*0.012)){L.zu=true;S.awardK('m-w'+i,[50,30][tr]||15);S.planMsg((Math.abs(d)<0.06?'Genau. ':'Gut getroffen. ')+q.t+' sind '+k(q.m,1)+' g.','ok');S.gut();$('mf').hidden=true;S.frei()}
      else{tr++;S.nein();S.merkFehler('Abfüllen: '+q.t,k(L.m(),1)+' g');S.planMsg((d>0?'Das ist zu viel. ':'Das ist zu wenig. ')+(tr>0?q.h:''))}};
    A.sweiter=n}}),rechnen);
}
function rechnen(){
  S.marke('mol','rechnen',GUESS);
  glas({leer:true});
  S.folge([
    function(n){S.satz({kopf:'Die Formel',titel:'So rechnest du von Gramm in Mol',text:'Bei den Schrauben hast du die Masse des Sacks durch die Masse einer Schraube geteilt.',key:'m-form',satz:['Stoffmenge n = ',['Masse m','molare Masse M','Volumen V'],' : ',['molare Masse M','Masse m','Zeit t'],'. Die Einheit der Stoffmenge ist ',['mol','g','u'],'.'],ok:'n = m : M. Schreib die Formel in dein Heft.'},n)},
    function(n){S.zahl({kopf:'Dein Glas · Schritt 1',titel:'Wie viel Natrium ist im Glas?',text:'Auf dem Etikett: 20 mg in 1 Liter. Im Glas sind 250 ml.',einheit:'mg',erg:5,key:'m-g1',fehler:[[20,'Das wäre in einem ganzen Liter.'],[80,'Im Glas ist weniger als ein Liter. Also muss es weniger als 20 mg sein.'],[0.005,'Das wären Gramm. Gefragt sind mg.']],hilfe:'Wie oft passt das Glas in einen Liter?',weg:'250 ml sind ein Viertel von 1 Liter. 20 mg : 4 = 5 mg.',ok:'Richtig, 5 mg. Das sind 0,005 g.'},n)},
    function(n){S.zahl({kopf:'Dein Glas · Schritt 2',titel:'Wie viel Mol sind das?',text:'m = 0,005 g und M(Na) = 23 g/mol. Nimm den Taschenrechner und runde auf fünf Stellen nach dem Komma.',einheit:'mol',erg:0.000217,tol:0.03,key:'m-g2',fehler:[[0.217,'Du hast mit 5 g gerechnet. Es sind 0,005 g.'],[4600,'Du hast M durch m geteilt. Es ist n = m : M.'],[0.115,'Du hast malgenommen. Es ist n = m : M.']],hilfe:'n = m : M. Achte darauf, dass m in Gramm steht.',weg:'n = 0,005 g : 23 g/mol = 0,00022 mol.',ok:'Richtig, rund 0,00022 mol. Das klingt nach fast nichts.'},n)},
    function(n){S.ask({title:'Wie viele Natrium-Ionen sind 0,00022 mol?',text:'1 mol sind 6,022 · 10²³ Teilchen.',opts:[{t:'etwa 1,3 · 10²⁰',ok:true},{t:'etwa 1,3 · 10²³',why:'Das wäre fast ein Viertel Mol. Du hast viel weniger als 1 mol.'},{t:'etwa 130',why:'Überschlag: 0,00022 mal eine 6 mit 23 Nullen. Das bleibt riesig.'}],ok:'Richtig: 0,00022 · 6,022 · 10²³ = 1,3 · 10²⁰.'},'Dein Glas · Schritt 3',n)}],aufloesung);
}
function aufloesung(){
  S.marke('mol','aufloesung',GUESS);
  glas({von:GUESS,da:function(){if(!$('m-auf'))return;$('m-auf').hidden=false;S.frei()},fest:'130 000 000 000 000 000 000',festName:'130 Trillionen Natrium-Ionen',festVgl:'rund 16 Milliarden für jeden Menschen auf der Erde'});
  var d=Math.abs(GUESS-20);S.awardK('m-guess',d<=1?50:d<=3?25:10);
  S.seite({kopf:'Die Auflösung',titel:'So viele trinkst du mit einem Glas',warte:1,html:'<p>Deine Schätzung war <b>'+name(GUESS)+'</b>.</p><div id="m-auf" hidden><p>'+(d<=1?'Stark, das passt fast genau!':GUESS<20?'Es sind viel mehr, als man denkt.':'So viele sind es nun doch nicht.')+'</p><p>Und das alles, obwohl im Glas nur 5 mg Natrium sind. Das ist weniger als ein Reiskorn wiegt.</p></div>'},aylin);
}
function aylin(){
  S.folge([
    function(n){S.ask({title:'Aylin liest: Chlorid 35,5 mg, Natrium 23,0 mg. „Da ist mehr Chlorid drin.“ Hat sie recht?',text:'Atommassen: Na 23,0 u, Cl 35,5 u.',opts:[{t:'Es sind gleich viele Ionen. Ein Chlorid-Ion ist nur schwerer.',ok:true},{t:'Ja. 35,5 mg sind mehr als 23,0 mg, also sind es auch mehr Chlorid-Ionen.',why:'35,5 mg und 23,0 mg sind Massen. Rechne beides in Mol um.'},{t:'Nein. Es sind mehr Natrium-Ionen, denn die sind viel leichter.',why:'Rechne beides in Mol um: Masse geteilt durch molare Masse.'}],sagt:['Aylin','Auf Milligramm falle ich nicht mehr rein.'],ok:'Richtig. 23,0 mg Natrium und 35,5 mg Chlorid sind beide 1 mmol, also ein Tausendstel Mol.'},'Aylins Behauptung',n)},
    function(n){S.zahl({kopf:'Zum Schluss',titel:'Wie viel Mol sind 9,0 g Wasser?',text:'Das sind knapp zwei Teelöffel. M(H₂O) = 18,0 g/mol.',einheit:'mol',erg:0.5,tol:0.01,key:'m-exit',fehler:[[2,'Du hast M durch m geteilt. Es ist n = m : M.'],[5,'Prüf das Komma.'],[0.05,'Prüf das Komma.']],hilfe:'n = m : M.',weg:'n = 9,0 g : 18,0 g/mol = 0,5 mol.',ok:'Richtig: 0,5 mol. Du kannst Teilchen zählen, indem du sie wiegst.'},n)}],ende);
}
function ende(){
  S.merk({titel:'Zählen durch Wiegen',punkte:['1 mol sind 6,022 · 10²³ Teilchen.','Die molare Masse M gibt an, wie viel Gramm 1 mol wiegt. Der Zahlenwert ist derselbe wie die Masse eines Teilchens in u.','Bei Verbindungen zählst du die Atommassen zusammen. H₂O: 2 · 1,0 + 16,0 = 18,0, also 18,0 g/mol.','Stoffmenge n = m : M. Beispiel: 9,0 g : 18,0 g/mol = 0,5 mol.','Gleiche Masse heißt nicht gleiche Anzahl. Schwere Teilchen sind bei gleicher Masse weniger.']},function(){S.modDone('mol')});
}
S.abhier('mol',{sack:sack,eins:eins,wiegen:wiegen,rechnen:rechnen,aufloesung:aufloesung},start,function(v){GUESS=+v||9});
};
