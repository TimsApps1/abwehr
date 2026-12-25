/* Kapitel 3: Familientreffen. Karten fallen, jede muss zu ihrer Familie. Drei Runden, danach eine Zugabe. Ruhige Runde: fünf Leben, kein Tempo. */
window.ATOM_SPIEL=window.ATOM_SPIEL||{};
window.ATOM_SPIEL.familien=function(S){
'use strict';
var D=S.z,$=S.$,A=S.actions;
var FAM=[['Alkalimetalle','I','255,122,60'],['Erdalkalimetalle','II','255,214,107'],['Halogene','VII','166,224,107'],['Edelgase','VIII','134,214,255']];
// Runde 1: Name und Schalen. Runde 2: nur der Name. Runde 3: Verhalten.
var EL=[['Lithium','2 | 1',0],['Natrium','2 | 8 | 1',0],['Kalium','2 | 8 | 8 | 1',0],['Magnesium','2 | 8 | 2',1],['Calcium','2 | 8 | 8 | 2',1],['Beryllium','2 | 2',1],['Fluor','2 | 7',2],['Chlor','2 | 8 | 7',2],['Helium','2',3],['Neon','2 | 8',3],['Argon','2 | 8 | 8',3]];
var SCHWER=[['Rubidium','steht unter Kalium',0],['Strontium','steht unter Calcium',1],['Brom','steht unter Chlor',2],['Iod','steht unter Brom',2],['Krypton','steht unter Argon',3]];
var VER=[['liegt unter Öl','und reagiert heftig mit Wasser',0],['ein Außenelektron','geht leicht ab',0],['bildet Natronlauge','mit Wasser',0],['zwei Außenelektronen','reagiert ruhiger mit Wasser',1],['steckt in Knochen und Kalk','zwei Außenelektronen',1],['ihm fehlt ein Elektron','zur vollen Schale',2],['als Element giftig','im Kochsalz harmlos',2],['bildet mit Wasserstoff','Stoffe, die Wasser sauer machen',2],['volle Außenschale','',3],['reagiert fast nie','füllt Ballons und Leuchtröhren',3]];
// Warum gehört die Karte dorthin?
var GRUND=['1 Außenelektron, es geht leicht ab.','2 Außenelektronen.','7 Außenelektronen, eins fehlt.','Die Außenschale ist voll.'];
function grund(c){return c[0]==='Helium'?'Seine Schale ist mit 2 voll.':GRUND[c[2]]}
function rezept(){return S.misch(EL).slice(0,7).map(function(x){return [x[0],x[1],x[2],1]}).concat(S.misch(EL.concat(SCHWER)).slice(0,7).map(function(x){return [x[0],'',x[2],2,x[1]]}),S.misch(VER).slice(0,7).map(function(x){return [x[0],x[1],x[2],3]}))}
var ST=0;
function spiel(art){
  var ruhig=art==='ruhig',L0=ruhig?5:3,K=rezept(),n=0,punkte=0,serie=0,leben=L0,akt=null,best=S.saved.famBest||0,falsch=[],aus=false,pause=0.8,blink=-1,bt=0,L,richtig=0,runde=0;
  function neu(){
    if(leben<=0||(ruhig&&richtig>=10)){ende();return}
    if(!K.length)K=S.misch(rezept()).map(function(x){x.zu=1;return x});      // Zugabe: gemischte Karten, immer schneller
    var c=K.shift(),r=c.zu?4:c[3];
    if(r!==runde){runde=r;stand();S.toast(['','Runde 1: Name und Schalen','Runde 2: nur der Name','Runde 3: das Verhalten','Zugabe: Wie weit kommst du?'][r],1800,1);pause=1.6;K.unshift(c);akt=null;return}
    akt={c:c,x:400,y:-60,v:(ruhig?46:Math.min(330,46+n*3.1+Math.max(0,n-21)*7))*(c[3]===3&&!S.profiAn()?0.6:1),ziel:-1};n++}
  function wahl(i){if(!akt||akt.ziel>=0||aus)return;akt.ziel=i;akt.sx=akt.x;akt.sy=akt.y;akt.f=0}
  function werte(){var c=akt.c,i=akt.ziel;blink=i;bt=0.5;
    if(i===c[2]){serie++;richtig++;var hoch=ruhig?0:Math.max(0,Math.round((330-akt.sy)/33)),p=10+Math.min(serie,6)*2+hoch;punkte+=p;S.tone(440+serie*60,880+serie*80,0.12,'triangle',0.09);L.funk(100+200*i,540,FAM[i][2],12,200);text='+'+p;tt=0.8}
    else{serie=0;leben--;falsch.push([c,i]);if(ruhig)S.merkFehler('Zu welcher Familie gehört '+c[0]+'?',FAM[Math.max(0,i)][0]);S.tone(200,90,0.3,'sawtooth',0.08);text='Das war: '+FAM[c[2]][0];warum=grund(c);tt=2.4;pause=2}
    akt=null;stand()}
  var text='',warum='',tt=0;
  function stand(){if($('f-p')){$('f-p').textContent=punkte;$('f-l').textContent=leben;$('f-r').textContent=runde>3?'Zugabe':Math.max(1,runde)+' von 3'}}
  L=S.labor({name:'Karten fallen auf vier Familien zu',tisch:false,tipp:function(b,p){if(p.y>430)wahl(S.clamp(Math.floor(p.x/200),0,3))},
    schritt:function(dt){if(aus)return;tt=Math.max(0,tt-dt);bt=Math.max(0,bt-dt);if(pause>0){pause-=dt;if(pause<=0&&!akt)neu();return}if(!akt){neu();return}
      if(akt.ziel>=0){akt.f=Math.min(1,akt.f+dt*4.5);akt.x=akt.sx+(100+200*akt.ziel-akt.sx)*akt.f;akt.y=akt.sy+(520-akt.sy)*akt.f*akt.f;if(akt.f>=1)werte();return}
      akt.y+=akt.v*dt;if(akt.y>455){akt.ziel=-1;var c=akt.c;serie=0;leben--;falsch.push([c,-1]);S.tone(200,90,0.3,'sawtooth',0.08);text='Zu spät: '+FAM[c[2]][0];warum=grund(c);tt=2.4;pause=2;akt=null;stand()}},
    mal:function(g){
      FAM.forEach(function(f,i){var x=100+200*i,an=blink===i&&bt>0;D.kasten(g,x-92,486,184,128,18);var q=g.createLinearGradient(0,486,0,614);q.addColorStop(0,'rgba('+f[2]+','+(an?0.55:0.24)+')');q.addColorStop(1,'rgba('+f[2]+',.06)');g.fillStyle=q;g.fill();g.strokeStyle='rgba('+f[2]+',.85)';g.lineWidth=an?5:3;g.stroke();D.text(g,f[0],x,540,f[0].length>14?20:23,'#f3efe6',{schmuck:1});D.text(g,(D.klein()?'Gruppe ':'Hauptgruppe ')+f[1],x,576,18,'rgb('+f[2]+')')});
      for(var i=0;i<L0;i++){D.glow(g,40+i*34,34,16,i<leben?'255,122,60':'90,100,120',i<leben?0.9:0.3);g.fillStyle=i<leben?'#ff7a3c':'#39435a';g.beginPath();g.arc(40+i*34,34,10,0,7);g.fill()}
      D.text(g,punkte+' Punkte',764,44,28,'#ffd66b',{schmuck:1,aus:'right'});if(serie>1)D.text(g,serie+' in Folge',764,76,20,'#8fe38a',{aus:'right'});
      if(akt){var c=akt.c,b=c[3]===3?330:240;D.kasten(g,akt.x-b/2,akt.y-52,b,104,16);var q2=g.createLinearGradient(0,akt.y-52,0,akt.y+52);q2.addColorStop(0,'#33211a');q2.addColorStop(1,'#1f2735');g.fillStyle=q2;g.fill();g.strokeStyle='#ff7a3c';g.lineWidth=3;g.stroke();D.text(g,c[0],akt.x,akt.y+(c[1]?-2:10),c[3]===3?25:32,'#f3efe6',{schmuck:1});if(c[1])D.text(g,c[1],akt.x,akt.y+32,c[3]===3?19:23,'#a9b2c2')}
      if(tt>0){D.text(g,text,400,text[0]==='+'?400:340,text[0]==='+'?30:32,text[0]==='+'?'#8fe38a':'#ffd66b',{schmuck:1,rand:1});if(text[0]!=='+')D.text(g,warum,400,384,26,'#f3efe6',{rand:1})}}});
  function ende(){aus=true;tt=0;var neuB=punkte>best,ok=richtig>=10,weit=n-21;if(neuB)S.saved.famBest=punkte;S.keep();S.awardK('fam',Math.min(200,punkte));
    if(ok){S.fxForge();S.markDone('familien');ST=Math.max(ST,ruhig?(falsch.length===0?3:falsch.length<3?2:1):weit>0?3:richtig>=15?2:1)}
    if(neuB&&best)setTimeout(function(){S.toast('Neuer Rekord: '+punkte,2500,1)},900);
    S.panel('<div class="eyebrow">Familientreffen</div><h2>'+(ruhig?(ok?'Zehn Karten sitzen!':richtig>6?'Das war knapp':'Noch keine zehn Karten'):weit>0?'Alle 21 Karten und '+weit+' Zugabe'+(weit===1?'':'n'):richtig<3?'Die Karten waren schneller':'Drei Fehler, das war es')+'</h2>'+(richtig?'<div class="facts"><div><b>'+punkte+'</b>Punkte</div><div><b>'+richtig+'</b>richtig</div><div><b>'+Math.max(best,punkte)+'</b>'+(neuB?'neuer Rekord':'dein Rekord')+'</div></div><p class="dim">Für deinen Rang zählen höchstens 200 Punkte davon.</p>':'')+
      (falsch.length?'<p><b>Das schaust du dir noch einmal an:</b></p><table class="tab"><tbody>'+falsch.map(function(f){var c=f[0];return '<tr><td>'+c[0]+(c[3]===3&&c[1]?'<br>'+c[1]:'')+'</td><td><b>'+FAM[c[2]][0]+'</b>'+(c[3]===2&&c[4].indexOf('steht')===0?'<br><small>'+c[4]+'</small>':'')+'</td></tr>'}).join('')+'</tbody></table>':'<p class="fb ok">Kein einziger Fehler. Stark!</p>')+
      (ok?'':'<p class="dim">Geschafft ist der Baustein ab 10 richtigen Karten.</p><button class="btn" type="button" data-act="fruh">Ruhige Runde: Die Karten werden nicht schneller</button>')+'<button class="btn'+(ok?'':' ghost')+'" type="button" data-act="fno">Noch eine Runde</button><button class="btn ghost" type="button" data-act="fend">Zurück zur Übersicht</button>');
    A.fno=function(){spiel()};A.fruh=function(){spiel('ruhig')};A.fend=function(){if(ST)S.modDone('familien',ST);else S.hub()}}
  S.panel('<div class="eyebrow">Familientreffen'+(ruhig?' · Ruhige Runde':'')+'</div><h2>Wohin gehört die Karte?</h2><p>'+(ruhig?'Zehn richtige Karten, fünf Leben. Die Karten werden nicht schneller.':'Tippe unten im Bild auf die richtige Familie, bevor die Karte ankommt. Schnelle Antworten bringen mehr Punkte.')+'</p><div class="facts"><div><b id="f-p">0</b>Punkte</div><div><b id="f-l">'+L0+'</b>Leben</div><div><b id="f-r">1 von 3</b>Runde</div></div>'+(S.G.level<3?'<div class="merk"><b>Merkhilfe</b>Außenelektronen: Alkalimetalle 1, Erdalkalimetalle 2, Halogene 7, Edelgase volle Schale.</div>':''));
}
function start(){
  S.labor({name:'Vier Familien',tisch:false,mal:function(g){FAM.forEach(function(f,i){var x=100+200*i;D.kasten(g,x-92,486,184,128,18);g.fillStyle='rgba('+f[2]+',.16)';g.fill();g.strokeStyle='rgba('+f[2]+',.85)';g.lineWidth=3;g.stroke();D.text(g,f[0],x,540,f[0].length>14?20:23,'#f3efe6',{schmuck:1});D.text(g,(D.klein()?'Gruppe ':'Hauptgruppe ')+f[1],x,576,18,'rgb('+f[2]+')')});D.text(g,'Gleich fallen die Karten …',400,240,32,'#a9b2c2',{schmuck:1})}});
  S.panel('<div class="eyebrow">Familientreffen</div><h2>Schick jede Karte zu ihrer Familie</h2><p class="lead">21 Karten fallen vom Himmel, und sie werden immer schneller. Danach kommt die Zugabe. Drei Fehler, dann ist Schluss.</p><ul class="wege"><li><b>Runde 1:</b> Du siehst Namen und Schalen.</li><li><b>Runde 2:</b> Du siehst nur noch den Namen.</li><li><b>Runde 3:</b> Du siehst nur das Verhalten.</li></ul>'+(S.saved.famBest?'<p>Dein Rekord: <b>'+S.saved.famBest+'</b> Punkte</p>':'')+'<button class="btn" type="button" data-act="flos">Los</button>'+'<button class="btn ghost" type="button" data-act="fruh">Ruhige Runde: Die Karten werden nicht schneller</button>');
  A.flos=function(){spiel()};A.fruh=function(){spiel('ruhig')};
}
start();
};
