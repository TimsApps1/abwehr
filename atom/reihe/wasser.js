/* Kapitel 1: Das Rätsel im Wasser. Drei Wässer messen, zwei eindampfen, Leitfrage der Reihe. */
window.ATOM_SPIEL=window.ATOM_SPIEL||{};
window.ATOM_SPIEL.wasser=function(S){
'use strict';
var D=S.z,$=S.$,A=S.actions,VERM='';
var GL=[{id:'d',g:'Glas A',x:180,ma:0,h:0,t:'leitet praktisch nicht'},{id:'a',g:'Glas B',x:400,ma:3.8,h:0.22,t:'leitet schwach'},{id:'r',g:'Glas C',x:620,ma:16.4,h:1,t:'leitet gut'}];
function komma(x){return x.toFixed(1).replace('.',',')}
/* ----- Szene 1: Prüfer und drei Gläser ----- */
// tipp: Vermutung im Bild, setz: Rückruf beim Antippen eines Glases
function messTisch(fertig,tipp,setz,namen){
  var in_=null,hell=0,ziel=0,zeit=0,mess={},L;
  L=S.labor({name:'Drei Gläser Wasser und ein Strom-Prüfer mit Lämpchen',tisch:546,
    ablegen:function(b,z){var i=z.i;L.fahr(b,GL[i].x,360,function(){in_=i;zeit=0;ziel=GL[i].h;S.tone(300,360,0.1,'triangle',0.05)});return true},
    tipp:function(b,p){if(!setz||p.y<290||p.y>610)return;for(var i=0;i<3;i++)if(Math.abs(p.x-GL[i].x)<100){tipp[i]=!tipp[i];S.tone(tipp[i]?420:300,tipp[i]?760:240,0.14,'triangle',0.09);if(tipp[i])L.funk(GL[i].x,312,'255,224,130',12,150);setz()}},
    schritt:function(dt){hell+=(ziel-hell)*Math.min(1,dt*4);if(L.zug&&L.zug.b&&in_!==null){in_=null;ziel=0}
      if(in_!==null){zeit+=dt;
        if(zeit>1.1&&!mess[in_]){mess[in_]=1;S.tone(GL[in_].h>0?520:220,GL[in_].h>0?880:200,0.2,'triangle',0.09);if(fertig)fertig(in_,Object.keys(mess).length)}}},
    mal:function(g){
      GL.forEach(function(q,i){D.glas(g,q.x,540,150,190,{stand:0.72,farbe:'120,200,255',dicht:0.3,name:q.g,gr:25,unter:namen?' ':mess[i]?(D.klein()?q.t.replace('leitet ',''):q.t):' ',teil:1});if(namen){D.text(g,namen[i],q.x,596,20,['#9adcff','#ffd66b','#ffb28a'][i]);D.text(g,q.t,q.x,620,17,'#c2cad8',{fett:false})}});
      if(tipp)GL.forEach(function(q,i){if(!setz&&(!tipp[i]||mess[i]||in_===i))return;D.lampe(g,q.x,300,15,tipp[i]?0.7:0);D.text(g,tipp[i]?(setz?'leuchtet':'dein Tipp'):'?',q.x,270,18,tipp[i]?'#ffd66b':'#c2cad8')});
      // Bord mit Batterie, Lämpchen und Messgerät
      var wert=komma((in_===null?0:GL[in_].ma)*Math.min(1,hell/(GL[in_===null?0:in_].h||1)||0))+' mA';
      if(D.foto(g,'pruefset',400,150)){if(hell>0.01){D.glow(g,338,72,60+130*hell,'255,206,120',0.25+0.6*hell);D.foto(g,'pruefset_an',400,150,{a:Math.min(1,0.35+hell),licht:1});D.glow(g,338,70,34+26*hell,'255,238,200',0.8*Math.min(1,hell+0.15))}
        g.font='700 '+(wert.length>6?15.5:17.5)+'px "Atkinson Hyperlegible","Segoe UI",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#17241a';g.fillText(wert,502,65);return}
      D.kasten(g,270,34,260,104,16);var q=g.createLinearGradient(0,34,0,138);q.addColorStop(0,'#38445a');q.addColorStop(1,'#1d2534');g.fillStyle=q;g.fill();g.strokeStyle='rgba(243,239,230,.3)';g.lineWidth=2;g.stroke();
      D.lampe(g,330,84,26,hell);D.kasten(g,384,58,128,52,8);g.fillStyle='#0b1016';g.fill();D.text(g,wert,448,94,28,'#8fe38a',{schmuck:1});
      D.text(g,'Lämpchen (LED) und Batterie',400,131,15,'#a9b2c2',{fett:false})},
    oben:function(g){if(D.da('pruefset'))[['Batterie',232],['Lämpchen',340],['Messgerät',502]].forEach(function(n){D.text(g,n[0],n[1],18,17,'#dfe5ee',{rand:1,max:94})});if(!D.da('becher_hoch'))return;GL.forEach(function(q,i){if(in_===i)D.glas(g,q.x,540,150,190,{stand:0.72,farbe:'120,200,255',dicht:0.13,teil:1});D.glas(g,q.x,540,150,190,{teil:2})})}});
  L.zonen=GL.map(function(q,i){return {id:q.id,i:i,x:q.x,y:430,b:170,h:230}});
  L.obj.push(S.ding('prf',290,266,90,130,function(g,b,t){
    if(D.da('elektroden')&&D.da('pruefset')){D.kabel(g,374,143,b.x-16,b.y-36,'#c22a1c',60);D.kabel(g,529,140,b.x+16,b.y-36,'#23262e',70);D.foto(g,'elektroden',b.x,b.y+8);if(Math.hypot(b.x-b.hx,b.y-b.hy)<6)D.text(g,'Prüfer',b.x+42,b.y-20,18,'#ffe7a8',{rand:1,aus:'left'});return}
    g.lineWidth=4;g.strokeStyle='#d9482f';g.beginPath();g.moveTo(310,138);g.bezierCurveTo(300,200,b.x-40,b.y-90,b.x-16,b.y-14);g.stroke();g.strokeStyle='#5b6b86';g.beginPath();g.moveTo(490,138);g.bezierCurveTo(500,210,b.x+60,b.y-90,b.x+16,b.y-14);g.stroke();
    D.kasten(g,b.x-34,b.y-16,68,26,8);g.fillStyle='#222b3b';g.fill();g.strokeStyle='rgba(243,239,230,.5)';g.lineWidth=2;g.stroke();
    [-16,16].forEach(function(d){var q=g.createLinearGradient(b.x+d-4,0,b.x+d+4,0);q.addColorStop(0,'#5d6675');q.addColorStop(0.5,'#d6dde8');q.addColorStop(1,'#5d6675');g.fillStyle=q;g.fillRect(b.x+d-4,b.y+10,8,92)})},{my:40,winkt:true}));
  L.obj[0].hoch=1;if(setz||namen){L.obj[0].fest=1;L.obj[0].winkt=false}return L;
}
/* ----- Szene 2: Eindampfen in zwei Schalen ----- */
// Blick durch die Lupe: links ist die Schale leer, rechts liegen Kristalle
function lupe(g,x,y,r,voll,a,t){if(D.da('oben_leer')&&D.da('oben_rest')){g.save();g.globalAlpha=a;g.strokeStyle='rgba(243,239,230,.35)';g.lineWidth=3;g.beginPath();g.moveTo(x,y+r);g.lineTo(x,y+r+52);g.stroke();g.save();g.beginPath();g.arc(x,y,r,0,7);g.clip();D.foto(g,voll?'oben_rest':'oben_leer',x,y+5,{s:r/80});g.restore();g.strokeStyle='#f3efe6';g.lineWidth=5;g.beginPath();g.arc(x,y,r,0,7);g.stroke();D.text(g,voll?'weißer Rückstand':'leer',x,y-r-14,23,voll?'#ffd66b':'#dfe5ee',{schmuck:1});g.restore();return}g.save();g.globalAlpha=a;g.strokeStyle='rgba(243,239,230,.35)';g.lineWidth=3;g.beginPath();g.moveTo(x,y+r);g.lineTo(x,y+r+62);g.stroke();g.beginPath();g.arc(x,y,r,0,7);var q=g.createRadialGradient(x-r*0.3,y-r*0.4,r*0.1,x,y,r);q.addColorStop(0,'#dfe5ee');q.addColorStop(1,'#a3acbb');g.fillStyle=q;g.fill();g.save();g.clip();
  if(voll)for(var i=0;i<46;i++){var w=i*2.399963,d=r*0.92*Math.sqrt((i+0.5)/46),s=7+(i*29)%11,f=0.72+0.28*Math.sin(t*2+i);g.save();g.translate(x+Math.cos(w)*d,y+Math.sin(w)*d);g.rotate(i*1.7);g.fillStyle='rgba(255,255,255,'+f+')';var ek=5+i%3,j,rr;g.beginPath();for(j=0;j<ek;j++){rr=s*(0.42+0.3*((i*7+j*13)%10)/10);g.lineTo(Math.cos(j/ek*6.2832)*rr,Math.sin(j/ek*6.2832)*rr)}g.closePath();g.fill();g.strokeStyle='rgba(120,135,160,.75)';g.lineWidth=1.2;g.stroke();g.restore()}
  g.restore();g.strokeStyle='#f3efe6';g.lineWidth=5;g.beginPath();g.arc(x,y,r,0,7);g.stroke();D.text(g,voll?'weißer Rückstand':'leer',x,y-r-14,23,voll?'#ffd66b':'#a9b2c2',{schmuck:1});g.restore()}
function schale(g,x,y,b,stand,rest,t){
  if(D.foto(g,'schale',x,y,{s:b/190})){var k=b/190,ry=y-58*k,i,w,q2;g.save();g.beginPath();g.ellipse(x,ry,89*k,13.6*k,0,0,7);g.clip();
    if(rest>0)for(i=0;i<190;i++){w=i*2.399963;q2=Math.sqrt(((i*37)%190)/190);g.fillStyle='rgba(255,255,255,'+rest*(0.5+0.5*((i*53)%100)/100)+')';g.fillRect(x+Math.cos(w)*66*k*q2-1.5,ry+7+Math.sin(w)*10*k*q2,2.2+(i%4)*0.9,1.6+(i%3)*0.7)}
    if(stand>0.01){var tief=(1-stand)*26*k,br=(86-52*(1-stand))*k,q=g.createLinearGradient(x-br,0,x+br,0);q.addColorStop(0,'rgba(120,176,212,.62)');q.addColorStop(0.35,'rgba(190,222,240,.5)');q.addColorStop(1,'rgba(92,150,190,.62)');g.fillStyle=q;g.beginPath();g.ellipse(x,ry+4+tief*0.42,br,13*br/86,0,0,7);g.fill();g.strokeStyle='rgba(255,255,255,.65)';g.lineWidth=1.4;g.stroke()}
    g.restore();return}
  g.save();g.beginPath();g.moveTo(x-b/2,y-b*0.3);g.quadraticCurveTo(x-b*0.42,y,x,y);g.quadraticCurveTo(x+b*0.42,y,x+b/2,y-b*0.3);g.closePath();var q=g.createLinearGradient(x-b/2,0,x+b/2,0);q.addColorStop(0,'#aeb6c4');q.addColorStop(0.4,'#f3f5f8');q.addColorStop(1,'#98a1b0');g.fillStyle=q;g.fill();g.restore();
  g.fillStyle='#d9dee6';g.beginPath();g.ellipse(x,y-b*0.3,b/2,b*0.13,0,0,7);g.fill();g.fillStyle='#b4bcc9';g.beginPath();g.ellipse(x,y-b*0.29,b/2-7,b*0.105,0,0,7);g.fill();
  if(rest>0){var i,w,q2;for(i=0;i<150;i++){w=i*2.399963;q2=0.35+0.62*((i*37)%100)/100;g.fillStyle='rgba(255,255,255,'+rest*(0.45+0.5*((i*53)%100)/100)+')';g.beginPath();g.ellipse(x+Math.cos(w)*(b/2-14)*q2,y-b*0.285+Math.sin(w)*b*0.093*q2,1.6+(i%5)*0.9,1+(i%4)*0.5,0,0,7);g.fill()}}
  if(stand>0.01){var k=Math.sqrt(stand);g.fillStyle='rgba(96,178,240,.75)';g.beginPath();g.ellipse(x,y-b*0.285+(1-stand)*8,(b/2-10)*k,b*0.1*k,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(x-b*0.12*k,y-b*0.3+(1-stand)*8,b*0.12*k,b*0.02,0,0,7);g.fill()}
}
// Maschen auf dem Drahtnetz, die runde Keramik in der Mitte bleibt frei
function netz(g,x){var o=327.7,u=356.2,i;g.save();g.beginPath();g.rect(x-89.4,o,178.8,u-o);g.ellipse(x,340.6,63,10.5,0,0,7,true);g.clip('evenodd');g.fillStyle='rgba(20,26,36,.62)';g.fillRect(x-90,o,180,u-o);
  g.lineWidth=1.2;g.strokeStyle='rgba(206,218,234,.62)';g.beginPath();for(i=-90;i<=90;i+=6){g.moveTo(x+i,o);g.lineTo(x+i,u)}for(i=o+2.4;i<u;i+=4.2){g.moveTo(x-90,i);g.lineTo(x+90,i)}g.stroke();g.restore();
  g.strokeStyle='rgba(226,235,246,.75)';g.lineWidth=1.8;g.strokeRect(x-88.6,o+0.8,177.2,u-o-1.6)}
function dampfTisch(ende){
  var an=false,w=1,aus=false,spritz=0,rest=0,dampf=[],L,o={an:false},lu=0;
  o.schalt=function(){if(aus)return;an=!an;o.an=an;if($('wdb'))$('wdb').textContent=an?'Brenner ausschalten':'Brenner anschalten';S.tone(an?180:260,an?320:140,0.2,'sawtooth',0.05);
    if(!an){if(w>0.16){S.planMsg('In den Schalen ist noch zu viel Wasser. Lass den Brenner weiter laufen.')}else{aus=true;ende(spritz===0)}}else S.planMsg('','')};
  L=S.labor({name:'Zwei Abdampfschalen über dem Brenner',tipp:function(b,p){if(p.y>330)o.schalt()},
    schritt:function(dt){if(an&&!aus){w=Math.max(0,w-dt*0.13);if(w>0&&Math.random()<dt*26)dampf.push({x:(Math.random()<0.5?230:570)+(Math.random()-0.5)*110,y:285,l:1,r:16+Math.random()*16});
        if(w<0.045&&!aus){spritz+=dt;if(Math.random()<dt*24)L.funk(570+(Math.random()-0.5)*60,285,'235,245,255',5,260);if(spritz>1.3){an=false;o.an=false;aus=true;w=0;ende(false)}}}
      if(aus&&w>0)w=Math.max(0,w-dt*0.05);rest+=((w<0.35?Math.min(1,(0.35-w)*3):0)-rest)*Math.min(1,dt*3);dampf.forEach(function(d){d.y-=60*dt;d.l-=dt*0.6;d.r+=16*dt});dampf=dampf.filter(function(d){return d.l>0});if(aus&&w<=0)lu=Math.min(1,lu+dt*1.4)},
    mal:function(g){var t=L.t;
      [230,570].forEach(function(x,i){if(D.foto(g,'dreifuss',x,553,{sy:0.985})){netz(g,x);D.brenner(g,x,556,an,'90,150,255',t,0.95);schale(g,x,341,190,w,i?rest:0,t);return}g.strokeStyle='#59626f';g.lineWidth=8;g.beginPath();g.moveTo(x-92,560);g.lineTo(x-66,345);g.moveTo(x+92,560);g.lineTo(x+66,345);g.stroke();g.lineWidth=7;g.beginPath();g.moveTo(x-84,344);g.lineTo(x+84,344);g.stroke();
        D.brenner(g,x,556,an,'90,150,255',t,0.95);schale(g,x,340,190,w,i?rest:0,t)});
      dampf.forEach(function(d){D.puff(g,d.x,d.y,d.r*2.1,0.4*d.l*Math.min(1,(1-d.l)*5),d.x)});
      D.text(g,'Wasser aus Glas A',230,600,22);D.text(g,'Wasser aus Glas C',570,600,22);
      if(lu>0){lupe(g,230,165,78,false,lu,t);lupe(g,570,165,78,true,lu,t)}
      if(!aus)D.text(g,an?'Wasser: noch '+Math.round(w*100)+' %':'Die Brenner sind aus',400,80,26,an&&w<0.16?'#ffd66b':'#a9b2c2',{schmuck:1});
      if(an&&w<0.16)D.text(g,w>0.03?'Jetzt ausschalten!':'Zu spät, es spritzt!',400,118,24,'#ff9a6a',{schmuck:1})}});
  o.L=L;return o;
}
/* ----- Ablauf ----- */
var WETTE=null;
function start(){
  WETTE={};
  S.panel('<div class="eyebrow">Der Fall Mineralwasser</div><h2>Leitet jedes Wasser den Strom?</h2><p class="lead">Drei Gläser, alle klar. Gleich hältst du einen Strom-Prüfer hinein.</p><p><b>Was vermutest du?</b> Tippe im Bild jedes Glas an, bei dem das Lämpchen leuchten wird.</p><p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="wtipp" id="wtipp" disabled>Prüfen, ob es stimmt</button><p class="dim">Auf jedem Föhn steht: Nicht in der Badewanne benutzen. Denn Wasser und Strom sind zusammen gefährlich.</p>');
  messTisch(null,WETTE,function(){var n=[0,1,2].filter(function(i){return WETTE[i]}).length;$('wtipp').disabled=!n;S.planMsg(n===3?'Du meinst: Jedes Wasser leitet den Strom.':n?'Du meinst: Manches Wasser leitet den Strom fast nicht.':'','ok')});
  A.wtipp=function(){VERM=WETTE[0]&&WETTE[1]&&WETTE[2]?'Ja. Jedes Wasser leitet den Strom.':'Nein. Manches Wasser leitet den Strom fast nicht.';S.saved.v1=VERM;S.keep();messen()};
}
function messen(){
  S.marke('wasser','messen',VERM);
  var tab={};
  function zeile(i){return '<tr><td>'+GL[i].g+'</td><td><b>'+(tab[i]?komma(GL[i].ma)+' mA':'?')+'</b></td></tr>'}
  S.panel('<div class="eyebrow">Versuch 1</div><h2>Welches Wasser leitet?</h2><p>Zieh den Prüfer in jedes Glas. Leuchtet das Lämpchen? In ihm steckt ein LED-Faden, der schon bei wenig Strom angeht. Wie stark der Strom ist, zeigt das Messgerät in mA (Milliampere).</p><table class="tab"><tbody id="w-t">'+zeile(0)+zeile(1)+zeile(2)+'</tbody></table><p class="fb" id="fb" role="status"></p><p class="dim">So etwas misst man nur mit einer kleinen Batterie, nie an der Steckdose.</p><button class="btn" type="button" data-act="wgo" id="wgo" hidden>Weiter</button>');
  messTisch(function(i,n){tab[i]=1;if(!$('w-t'))return;$('w-t').innerHTML=zeile(0)+zeile(1)+zeile(2);
    S.planMsg(i===0?'In Glas A bleibt das Lämpchen dunkel. Dieses Wasser leitet praktisch nicht.':i===1?'In Glas B leuchtet das Lämpchen nur schwach.':'In Glas C leuchtet das Lämpchen hell.','ok');
    if(n===3){S.awardK('w-mess',30);$('wgo').hidden=false}},WETTE);
  A.wgo=function(){S.ask({title:'Wasser ist also nicht gleich Wasser. Was könnte den Unterschied machen?',text:'Alle drei Gläser sind klar. Der Prüfer war immer derselbe.',
    opts:[{t:'Im Wasser ist etwas gelöst, das man nicht sieht.',ok:true},{t:'In Glas C ist Kohlensäure. Die leitet den Strom.',why:'Unser Wasser ist still. Es sprudelt nicht und leitet trotzdem.'},{t:'In Glas C hing der Prüfer tiefer im Wasser.',why:'Der Prüfer hing in allen drei Gläsern gleich tief. Miss noch einmal, das Ergebnis bleibt gleich.'}],
    noch:'Richtig. Beim Eindampfen hast du gesehen, was gelöst war: Mineralstoffe.',ok:'Gute Idee. Ob etwas gelöst ist, kannst du prüfen: Dampf das Wasser ein und schau, was übrig bleibt.'},'Überleg erst',dampfen)};
}
function dampfen(){
  S.marke('wasser','dampfen',VERM);
  var o=dampfTisch(function(gut){S.awardK('w-dampf',gut?50:20);if($('wdb'))$('wdb').hidden=true;S.planMsg(gut?'Genau richtig. Die letzten Tropfen verdunsten auf der heißen Schale. Es spritzt nichts.':'Es hat gespritzt. Im Labor schaltest du den Brenner schon bei den letzten Tropfen aus.',gut?'ok':'no');setTimeout(function(){if($('wgo'))$('wgo').hidden=false},1500)});
  S.panel('<div class="eyebrow">Versuch 2</div><h2>Was bleibt übrig?</h2><p>Links ist Wasser aus Glas A, rechts Wasser aus Glas C. Schalte die Brenner an. Schalte sie wieder aus, wenn nur noch wenige Tropfen da sind. Sonst spritzt es.</p><p class="dim">Im Labor: Schutzbrille auf, solange ein Brenner brennt.</p><button class="btn" type="button" data-act="wd" id="wdb">Brenner anschalten</button><p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="wgo" id="wgo" hidden>Weiter</button>');
  A.wd=function(){o.schalt()};
  A.wgo=function(){S.ask({title:'Rechts bleibt ein weißer Rand, links nichts. Was war in Glas C gelöst?',text:'Das Wasser in Glas C kommt aus einer tiefen Quelle. Es war ganz klar.',
    opts:[{t:'Mineralstoffe aus dem Gestein',ok:true},{t:'Feiner Sand, den man im Wasser nicht sieht',why:'Das Wasser war ganz klar. Sand löst sich nicht, er sinkt auf den Boden.'},{t:'Kohlensäure',why:'Kohlensäure entweicht beim Erhitzen als Gas. Ein Gas hinterlässt keinen weißen Rand.'}],
    ok:'Richtig. Das Wasser hat auf seinem Weg Mineralstoffe aus dem Gestein gelöst. Beim Eindampfen bleiben sie zurück.'},'Deine Beobachtung',aufloesung)};
}
function aufloesung(){
  messTisch(null,null,null,['destilliertes Wasser','mineralarm','mineralreich']);
  S.seite({kopf:'Die Auflösung',titel:'Das war in den drei Gläsern',html:'<ul class="wege"><li><b>Glas A</b> ist destilliertes Wasser. Daraus hat man fast alles entfernt, was gelöst war.</li><li><b>Glas B</b> ist mineralarm. Es enthält wenig Mineralstoffe.</li><li><b>Glas C</b> ist mineralreich. Es enthält viele Mineralstoffe.</li></ul>'},etikett);
}
function etikett(){
  function weiter(){S.profiAn()?S.zahl({kopf:'Profi-Aufgabe',titel:'Wie viel Rückstand steckt in 1 Liter?',text:'Du dampfst 50 ml Mineralwasser ein. Es bleiben 0,06 g Rückstand. Rechne auf 1 Liter hoch.',einheit:'g',erg:1.2,key:'w-lit',fehler:[[3,'Du hast mit 50 malgenommen. Überleg: Wie oft passen 50 ml in 1000 ml?'],[0.6,'50 ml passen 20-mal in 1 Liter, nicht 10-mal.'],[0.0012,'1 Liter ist mehr als 50 ml. Dann muss auch mehr Rückstand übrig bleiben.']],hilfe:'1 Liter sind 1000 ml. Wie oft passen 50 ml hinein?',weg:'1000 ml : 50 ml = 20. In 1 Liter steckt also 20-mal so viel: 20 · 0,06 g = 1,2 g. Das sind 1200 mg.',ok:'Richtig: 20 · 0,06 g = 1,2 g, also 1200 mg. Auf dem Etikett heißt dieser Wert Abdampfrückstand.'},ende):ende()}
  S.ask({title:'Welches Etikett gehört zu Glas B?',text:'In Glas B leuchtete das Lämpchen nur schwach. Der Abdampfrückstand sagt, wie viel nach dem Eindampfen übrig bleibt.',
    opts:[{t:'Abdampfrückstand: 95 mg in 1 Liter',ok:true},{t:'Abdampfrückstand: 1250 mg in 1 Liter',why:'So viel Rückstand hat Glas C. Dort leuchtet das Lämpchen hell.'},{t:'Abdampfrückstand: 0 mg in 1 Liter',why:'Ohne Rückstand bleibt das Lämpchen dunkel, wie in Glas A.'}],
    ok:'Richtig. Je mehr Mineralstoffe gelöst sind, desto besser leitet das Wasser.'},'Etiketten lesen',weiter);
}
// Erst schreibt das Kind seine Frage auf, dann steht sie in der Akte
function ende(){
  S.seite({kopf:'Jetzt fragst du',titel:'Was ist noch offen?',html:'<p>Glas A leitet praktisch nicht, Glas C leitet gut. Nach dem Eindampfen ist links nichts übrig, rechts etwas Weißes. Erklärt ist damit noch nichts.</p><p><b>Schreib die Frage, die jetzt offen ist, in dein Heft.</b> Steht eure Frage aus der Stunde schon dort? Dann lies sie noch einmal.</p>'+(S.G.level<3?'<div class="merk"><b>So kannst du anfangen</b>Warum …</div>':''),knopf:'Meine Frage steht im Heft',schreib:'Das ging schnell. Schreib deine Frage wirklich auf. Gleich vergleichst du sie.'},akteAuf);
}
function akteAuf(){
  S.merk({kopf:'Der Fall ist eröffnet',titel:'Warum leitet Mineralwasser den Strom?',punkte:['Mineralwasser enthält gelöste Mineralstoffe. Beim Eindampfen bleiben sie als Rückstand zurück.','Destilliertes Wasser enthält praktisch keine.','Mineralwasser leitet den Strom, destilliertes Wasser praktisch nicht.'],
    nach:'<p>Deine Vermutung war: „'+S.esc(VERM)+'“ '+(VERM.indexOf('Nein')===0?(WETTE&&(WETTE[0]||!WETTE[1]||!WETTE[2])?'Die Grundidee stimmt. Bei den Gläsern war es anders als gedacht: A blieb dunkel, B leuchtete schwach, C hell.':'Sie stimmt.'):'Der Versuch zeigt etwas anderes.')+'</p><p><b>Ist das auch deine Frage?</b> Strom fließt nur, wenn sich Ladungen bewegen. Wo stecken im Mineralwasser Ladungen? Das klärt ihr in den nächsten Stunden. Dafür musst du ins Innere der Atome schauen.</p>',knopf:'Akte anlegen'},function(){S.modDone('wasser')});
}
S.abhier('wasser',{messen:messen,dampfen:dampfen},start,function(v){VERM=v});
};
