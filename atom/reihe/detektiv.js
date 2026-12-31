/* Kapitel 4: Salz-Detektive. Gelber Rückstand geklärt, dann drei ausgeloste Fälle mit Flamme, Cobaltglas und Silbernitrat. */
window.ATOM_SPIEL=window.ATOM_SPIEL||{};
window.ATOM_SPIEL.detektiv=function(S){
'use strict';
var D=S.z,$=S.$,A=S.actions,VERM='',FAELLE=null,VGL=false;
function spiess(g,b,nass){g.save();g.translate(b.x,b.y);g.rotate(0.24);if(D.spiess(g,nass!=='#c79a62')){g.restore();return}g.fillStyle='#c79a62';g.fillRect(-70,-4,140,8);g.fillStyle=nass;g.fillRect(-72,-5,34,10);g.restore()}
/* ----- Vergleichsspieße: Warum leuchtet der Rückstand gelb? ----- */
var VG={ca:{n:'Calciumchlorid',u:'rein',f:'255,92,48',t:'ziegelrot'},ca2:{n:'Calciumchlorid',u:'mit einer Spur Kochsalz',f:'255,196,40',t:'gelb'},na:{n:'Natriumchlorid',u:'Kochsalz',f:'255,196,40',t:'gelb'}};
function vergleich(o){
  var L,drin=null,zeit=0,ges={};
  L=S.labor({name:'Brenner und drei Holzspieße mit Salzlösungen',tisch:560,ablegen:function(b){L.fahr(b,300,300,function(){drin=b;zeit=0;S.tone(300,500,0.2,'triangle',0.06)});return true},
    schritt:function(dt){if(!drin)return;if(L.zug&&L.zug.b===drin){drin=null;return}zeit+=dt;if(zeit>1.2&&!ges[drin.id]){ges[drin.id]=1;S.gut();if(o.gesehen)o.gesehen(drin.id,Object.keys(ges).length)}if(zeit>2.8){L.heim(drin);drin=null}},
    mal:function(g){var f=drin?VG[drin.id].f:'90,150,255';D.brenner(g,230,556,true,f,L.t,1.7);if(drin)D.text(g,VG[drin.id].t,230,96,40,'rgb('+f+')',{schmuck:1,rand:1})}});
  L.zonen=[{id:'f',x:230,y:290,b:180,h:260}];
  ['ca','ca2','na'].forEach(function(m,j){L.obj.push(S.ding(m,590,170+j*140,190,60,function(g,b){spiess(g,b,'rgba(120,190,230,.8)');if(drin!==b){D.text(g,VG[m].n,b.x,b.y+44,20);D.text(g,VG[m].u,b.x,b.y+67,17,'#a9b2c2',{fett:false})}},{winkt:j===0}))});
  return L;
}
/* ----- Arbeitsplatz mit Brenner, Cobaltglas, drei Röhrchen ----- */
function platz(f,o){
  // Die Vergleichsröhrchen aus einem früheren Fall bleiben stehen
  var L,drin=null,glas=false,seit=0,tr=VGL?[0,1,1]:[0,0,0],zl=tr.slice(),B=VGL?{ag1:1,ag2:1}:{},XR=[510,622,734];
  function seh(k){if(!B[k]&&document.body.contains(L.c)){B[k]=1;S.tone(620,860,0.1,'triangle',0.06);if(o.neu)o.neu(k,B)}}
  function farbe(durch){if(!drin)return durch?'50,80,200':'90,150,255';if(drin.id==='blind')return durch?'50,80,200':'240,150,80';if(f.m==='Na')return durch?'50,80,200':'255,200,40';if(f.m==='K')return durch?'200,95,255':'236,176,150';return durch?'200,95,255':'255,200,40'}
  L=S.labor({name:'Arbeitsplatz: Brenner, Holzspieße, Cobaltglas, drei Reagenzgläser, Silbernitrat',tisch:560,
    ablegen:function(b,z){
      if(b.id==='glas'){L.fahr(b,150,330,function(){glas=true;seit=0;S.tone(700,500,0.08,'triangle',0.05)});return true}
      if(b.id==='ag'){L.fahr(b,z.x,226,function(){var n=0;(function tropf(){if(n++>=4){L.heim(b);zl[z.i]=1;setTimeout(function(){seh('ag'+z.i)},900);return}L.tropf(z.x,288,420,'225,235,245');S.tone(700,500,0.05,'sine',0.05);setTimeout(tropf,240)})()});return true}
      if(drin&&drin!==b)L.heim(drin);drin=null;L.fahr(b,214,352,function(){drin=b;seit=0;S.tone(300,500,0.2,'triangle',0.06)});return true},
    schritt:function(dt){if(L.zug&&L.zug.b){if(L.zug.b===drin&&L.zug.weit){drin=null}if(L.zug.b.id==='glas'&&L.zug.weit){glas=false}}
      var gl=L.obj[L.obj.length-1];if(gl.zu&&gl.zu.x===gl.hx)glas=false;if(drin&&drin.zu)drin=null;
      L.zonen[1].aus=glas;if(drin){seit+=dt;if(seit>1)seh(drin.id+(glas?'G':''))}for(var i=0;i<3;i++)tr[i]+=(zl[i]-tr[i])*Math.min(1,dt*1.6)},
    mal:function(g,L){var t=L.t;D.brenner(g,150,556,true,farbe(false),t,1.5);if(D.da('g3_v'))D.gestell(g,'g3',622,552,1);D.foto(g,'bord',622,166);
      var hal=f.h==='Cl'?'252,253,255':'248,232,150';[hal,'252,253,255','248,232,150'].forEach(function(c,i){D.rohr(g,XR[i],552,58,176,{stand:0.7,farbe:'150,205,240',dicht:0.24,trueb:tr[i]*0.95,truebF:c,name:['Probe','Chlorid','Bromid'][i],unter:i?'Vergleich':f.code,gr:20,nf:i?'#f3efe6':'#ffd66b'})});if(D.da('g3_h'))D.gestell(g,'g3',622,552,2)}});
  L.zonen=[{id:'f',x:150,y:320,b:170,h:270,nur:function(b){return (b.id==='blind'||b.id==='probe')&&b!==drin}},{id:'g',x:150,y:320,b:170,h:270,nur:function(b){return b.id==='glas'}}].concat(XR.map(function(x,i){return {id:'r'+i,i:i,x:x,y:440,b:100,h:250,nur:function(b){return b.id==='ag'}}}));
  L.obj.push(S.ding('probe',350,200,150,60,function(g,b){spiess(g,b,'rgba(120,190,230,.85)');if(drin!==b&&!b.zu)D.text(g,'Probe '+f.code,b.x,b.y+48,20,'#ffd66b')},{}));
  L.obj.push(S.ding('blind',350,100,150,60,function(g,b){spiess(g,b,'#c79a62');if(drin!==b&&!b.zu)D.text(g,'Blindspieß',b.x,b.y+48,20)},{}));
  L.obj.push(S.ding('ag',622,140,80,130,function(g,b){if(D.tropfer(g,L,b,'tropfer_b','AgNO₃')){if(!b.zu&&b.dr<0.05){D.text(g,'Silbernitrat',b.x,b.y-102,19);D.ghs(g,b.x+20+g.measureText('Silbernitrat').width/2,b.y-108,11,9)}return}D.kasten(g,b.x-30,b.y-52,60,78,12);var q=g.createLinearGradient(b.x-30,0,b.x+30,0);q.addColorStop(0,'#4a240c');q.addColorStop(0.5,'#8a4a1c');q.addColorStop(1,'#3a1b08');g.fillStyle=q;g.fill();g.strokeStyle='rgba(243,239,230,.45)';g.lineWidth=2;g.stroke();D.kasten(g,b.x-25,b.y-34,50,34,4);g.fillStyle='#f3efe6';g.fill();D.text(g,'AgNO₃',b.x,b.y-11,15,'#1a2433');g.fillStyle='#222b3b';g.beginPath();g.moveTo(b.x-14,b.y+26);g.lineTo(b.x-5,b.y+58);g.lineTo(b.x+5,b.y+58);g.lineTo(b.x+14,b.y+26);g.fill();if(!b.zu)D.text(g,'Silbernitrat',b.x,b.y-68,19)},{}));
  // Cobaltglas zuletzt, damit es vor der Flamme liegt
  L.obj.push(S.ding('glas',350,370,110,120,function(g,b,t){var gr=glas&&!b.zu,w=gr?150:96,h=gr?230:108,y=gr?318:b.y,l=b.x-w/2,o=y-h/2,k=Math.max(5,w*0.045),q;
    // Kante der dicken Glasplatte: rechts und unten
    q=g.createLinearGradient(l,o,l+w,o+h);q.addColorStop(0,'#5a7cff');q.addColorStop(0.6,'#2c4fe0');q.addColorStop(1,'#a9bcff');g.fillStyle=q;g.beginPath();g.moveTo(l+w-3,o+3);g.lineTo(l+w+k,o+k+3);g.lineTo(l+w+k,o+h+k);g.lineTo(l+k+3,o+h+k);g.lineTo(l+3,o+h-3);g.closePath();g.fill();
    // Fläche. Vor der Flamme schluckt sie alles Gelb, dahinter sieht man Brenner und Flamme
    g.save();D.kasten(g,l,o,w,h,4);g.clip();q=g.createLinearGradient(l,o,l+w,o+h);if(gr){q.addColorStop(0,'#13206a');q.addColorStop(1,'#0a1240')}else{q.addColorStop(0,'rgba(64,96,240,.84)');q.addColorStop(0.45,'rgba(24,48,190,.80)');q.addColorStop(1,'rgba(12,24,120,.90)')}g.fillStyle=q;g.fillRect(l,o,w,h);
    if(gr){D.foto(g,'brenner',150,545.5,{s:1.5,a:0.42});D.flamme(g,150,404.5,1.5,farbe(true),t)}
    q=g.createLinearGradient(l,o,l+w,o+h);[[0,0.30],[0.10,0.20],[0.26,0.10],[0.36,0.01],[0.50,0],[0.60,0.07],[0.68,0.09],[0.78,0.01],[1,0]].forEach(function(e){q.addColorStop(e[0],'rgba(255,255,255,'+e[1]+')')});g.fillStyle=q;g.fillRect(l,o,w,h);g.restore();
    D.kasten(g,l+0.6,o+0.6,w-1.2,h-1.2,4);g.strokeStyle='rgba(186,204,255,.55)';g.lineWidth=1.3;g.stroke();if(!gr&&!b.zu)D.text(g,'Cobaltglas',b.x,y+h/2+30,20)},{}));
  L.beob=B;return L;
}
/* ----- Ablauf ----- */
function start(){
  S.labor({name:'Etikett und eine gelbe Flamme',tisch:560,mal:function(g,L){D.brenner(g,560,556,true,'255,196,40',L.t,1.8);D.text(g,'Rückstand in der Flamme',560,600,20,'#a9b2c2',{fett:false});D.zettel(g,90,190,300,250);D.text(g,'Mineralwasser',240,232,26,'#17689e',{schmuck:1});[['Calcium','348 mg/l'],['Magnesium','42 mg/l'],['Natrium','20 mg/l']].forEach(function(z,i){D.text(g,z[0],112,284+i*48,24,'#1a2433',{aus:'left'});D.text(g,z[1],368,284+i*48,24,'#1a2433',{aus:'right'})})}});
  S.vermut({kopf:'Ein alter Fall',titel:'Warum leuchtet der Rückstand gelb?',lead:'Calcium färbt die Flamme ziegelrot. Im Mineralwasser ist viel Calcium und nur wenig Natrium. Trotzdem leuchtet der Rückstand gelb.',frage:'Was vermutest du?',opts:['Das Etikett stimmt nicht. Es ist kein Calcium darin.','Im Rückstand ist mehr Natrium als Calcium.','Schon wenig Natrium reicht für eine gelbe Flamme.']},function(v){VERM=v;gelb()});
}
function gelb(){
  S.marke('detektiv','gelb',VERM);
  vergleich({gesehen:function(id,n){if(!$('fb'))return;S.planMsg({ca:'Reines Calciumchlorid: ziegelrot.',ca2:'Eine Spur Kochsalz genügt, und die Flamme ist gelb.',na:'Natriumchlorid: kräftig gelb.'}[id],'ok');if(n===3){S.awardK('d-gelb',30);$('wgo').hidden=false;S.zeig($('wgo'))}}});
  S.panel('<div class="eyebrow">Drei Vergleichsspieße</div><h2>Prüf deine Vermutung</h2><p>Halte alle drei Spieße nacheinander in die Flamme. Vergleiche die Farben.</p><p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="wgo" id="wgo" hidden>Auswerten</button>');
  A.wgo=function(){S.ask({title:'Eine Flamme leuchtet kräftig gelb. Was weißt du dann sicher?',opts:[{t:'Natrium ist dabei. Mehr weiß ich nicht sicher.',ok:true},{t:'In der Probe ist nur Natrium und sonst kein Metall.',why:'Denk an den mittleren Spieß: Fast alles war Calciumchlorid, und die Flamme war trotzdem gelb.'},{t:'Natrium ist dabei, Calcium aber ganz sicher nicht.',why:'Denk an den mittleren Spieß: Fast alles war Calciumchlorid, und die Flamme war trotzdem gelb.'}],ok:'Richtig. Natrium leuchtet so stark, dass schon eine Spur reicht. Calcium kann trotzdem darin sein. Der alte Fall ist gelöst.'},'Fall geklärt',plan)};
}
function plan(){
  S.marke('detektiv','plan',VERM);
  if(!document.querySelector('.labor'))vergleich({});
  S.paare({kopf:'Dein Werkzeugkoffer',titel:'Welcher Schritt verrät dir was?',text:'Gleich bekommst du unbekannte Salze. Vorher musst du dein Werkzeug kennen.',key:'d-plan',paare:[['Blindspieß in die Flamme','wie das Holz allein leuchtet','Auf dem Blindspieß ist keine Probe, nur Wasser.'],['Probe in die Flamme','ob Natrium dabei ist: gelb','Welche Farbe hat die Natrium-Flamme?'],['Flamme durch Cobaltglas ansehen','ob Kalium dabei ist: violett','Das blaue Glas schluckt das Gelb. Welche Farbe bleibt sichtbar?'],['Silbernitrat in die Probe','ob Chlorid oder Bromid gelöst ist','Denk an den weißen und den hellgelben Niederschlag.'],['Silbernitrat in die Vergleichsröhrchen','wie Weiß und Hellgelb genau aussehen','Weiß oder Hellgelb? Das erkennst du nur im Vergleich.']],ok:'Dein Koffer ist gepackt. Im Labor: Schutzbrille auf, lange Haare zusammen, Handschuhe für das Silbernitrat. Ein Glas Wasser zum Löschen steht daneben.'},function(){losen();fall(0)});
}
var FALL=[['Das Glas ohne Etikett','Ein Glas mit weißem Pulver, das Etikett ist ab. Welches Salz ist darin?'],['Der Fund im Chemieschrank','Ganz hinten stand noch ein Glas. Die Schrift ist verblasst. Welches Salz ist darin?'],['Die letzte Probe','Kein Schild, kein Hinweis. Zeig, was du kannst.']];
// Salze, die im Album noch fehlen, kommen zuerst dran
function losen(){var SZ=S.saved.salze||{},alle=S.misch([['Na','Cl'],['K','Cl'],['Na','Br'],['K','Br']]).sort(function(a,b){return (SZ[a[0]+a[1]]?1:0)-(SZ[b[0]+b[1]]?1:0)}),c=S.misch(['A3','B7','C2','D9','E5','F8']);FAELLE=S.misch(alle.slice(0,3)).map(function(x,i){return {m:x[0],h:x[1],code:c[i]}});
  if(!FAELLE.some(function(f){return f.m==='K'}))FAELLE[0]={m:'K',h:'Cl',code:c[0]};if(S.profiAn())FAELLE[2]={m:'NaK',h:FAELLE[2].h,code:c[2]}}
var INFO={NaCl:'Natriumchlorid ist Kochsalz.',KCl:'Kaliumchlorid steckt in vielen Düngern. Pflanzen brauchen Kalium.',NaBr:'Natriumbromid wird zum Beispiel benutzt, um Whirlpools sauber zu halten.',KBr:'Kaliumbromid war eines der ersten Mittel gegen Epilepsie. Tierärzte geben es Hunden bis heute.',NaKCl:'Ein Gemisch aus Natriumchlorid und Kaliumchlorid gibt es im Supermarkt als Salz mit weniger Natrium.',NaKBr:'Ein Gemisch aus zwei Salzen. Das übersieht man ohne Cobaltglas leicht.'};
var MN={Na:'Natrium',K:'Kalium',NaK:'beide'},HN={Cl:'Chlorid',Br:'Bromid'};
function fall(i){
  S.saved.df=i;S.marke('detektiv','faelle',VERM);
  if(!FAELLE)losen();var f=FAELLE[i],w={},tr=0,profi=S.profiAn(),fertig=false;
  var L=platz(f,{neu:function(){tab();if(!fertig&&$('fb'))S.planMsg(L.beob.blindG&&!L.beob.probeG?'Durch das Glas siehst du gerade den Blindspieß. Halte jetzt die Probe in die Flamme.':'','')}});
  function tab(){var B=L.beob,e=$('d-t');if(!e)return;var z=function(a,b){return '<tr><td>'+a+'</td><td><b>'+b+'</b></td></tr>'};
    if(B.ag1&&B.ag2)VGL=true;
    e.innerHTML=z('Blindspieß',B.blind?'schwach orange':'?')+z('Probe in der Flamme',B.probe?(f.m==='K'?'gelblich, etwas violett':'kräftig gelb'):'?')+z('Probe durch Cobaltglas',B.probeG?(f.m==='Na'?'kein Violett zu sehen':'violett'):'?')+z('Probe mit Silbernitrat',B.ag0?'trüb, Farbe vergleichen':'?')+z('Vergleichsröhrchen',B.ag1&&B.ag2?'beide geprüft':B.ag1||B.ag2?'erst eins geprüft':'?')}
  S.panel('<div class="eyebrow">Fall '+(i+1)+' von 3 · Probe '+f.code+'</div><h2>'+FALL[i][0]+'</h2><p>'+FALL[i][1]+'</p>'+(i===0?'<p>Zieh Spieße und Cobaltglas zur Flamme, das Silbernitrat zu den Röhrchen. Antippen geht auch.</p>':'<p class="dim">Ab jetzt zählt nur ein Ergebnis mit allen Beweisen.'+(VGL?' Deine Vergleichsröhrchen stehen noch da.':'')+'</p>')+'<table class="tab eng"><tbody id="d-t"></tbody></table><div class="dzeile"><b>Metall-Ion</b><div class="toepfe klein" style="grid-template-columns:repeat('+(profi?3:2)+',1fr)">'+(profi?['Na','K','NaK']:['Na','K']).map(function(m){return '<button type="button" class="btn ghost" data-act="dw" data-g="m" data-w="'+m+'">'+MN[m]+'</button>'}).join('')+'</div></div><div class="dzeile"><b>'+(profi?'Halogenid':'Chlorid oder Bromid?')+'</b><div class="toepfe klein" style="grid-template-columns:1fr 1fr">'+['Cl','Br'].map(function(h){return '<button type="button" class="btn ghost" data-act="dw" data-g="h" data-w="'+h+'">'+HN[h]+'</button>'}).join('')+'</div></div>'+(profi&&i===0?'<p class="dim">Halogenid-Ionen sind die Ionen der Halogene, zum Beispiel Cl⁻ und Br⁻.</p>':'')+'<p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="dp" id="dp">Ergebnis prüfen</button>'+(i===0?'<p class="dim">Im Labor hältst du das Cobaltglas vor dein Auge, nie in die Flamme.</p>':'')+'<button class="btn" type="button" data-act="sweiter" id="sweiter" hidden>Weiter</button>');
  tab();
  A.dw=function(b){if(fertig)return;var g=b.getAttribute('data-g');w[g]=b.getAttribute('data-w');[].forEach.call(document.querySelectorAll('[data-act="dw"][data-g="'+g+'"]'),function(x){x.classList.toggle('an',x===b)});S.tone(440,520,0.06,'triangle',0.05)};
  A.dp=function(){var B=L.beob;if(fertig)return;
    if(!B.probe||!B.ag0){S.planMsg('Dir fehlt noch ein Beweis. '+(!B.probe?'Halte die Probe in die Flamme.':'Gib Silbernitrat in die Probe.'));return}
    // Ab dem zweiten Fall gehören Blindspieß, Cobaltglas und Vergleichsröhrchen dazu, wie in der praktischen Prüfung
    if(i&&!(B.blind&&B.probeG&&B.ag1&&B.ag2)){S.planMsg('Dir fehlt noch ein Beweis: '+(!B.blind?'der Blindspieß.':!B.probeG?'der Blick durch das Cobaltglas.':'Silbernitrat in beiden Vergleichsröhrchen.'));return}
    if(!w.m||!w.h){S.planMsg(profi?'Wähl ein Metall-Ion und ein Halogenid-Ion aus.':'Wähl ein Metall-Ion aus und dazu Chlorid oder Bromid.');return}
    if(w.m===f.m&&w.h===f.h){fertig=true;(f.m==='NaK'?['Na','K']:[f.m]).forEach(function(m){S.salzNeu(m+f.h)});var sauber=(B.blind?10:0)+(B.probeG?10:0)+(B.ag1&&B.ag2?10:0),nm=f.m==='NaK'?'Natrium'+HN[f.h].toLowerCase()+' und Kalium'+HN[f.h].toLowerCase():MN[f.m]+HN[f.h].toLowerCase();
      S.awardK('d-fall'+i,([60,30][tr]||10)+sauber);S.fxForge();$('dp').hidden=true;S.planMsg('Fall gelöst: '+nm+'. '+INFO[f.m+f.h]+(sauber<30?' Sicher ist dein Ergebnis aber erst mit '+[B.blind?'':'Blindspieß',B.probeG?'':'Cobaltglas',B.ag1&&B.ag2?'':'beiden Vergleichsröhrchen'].filter(Boolean).join(' und ')+'.':' Sauber gearbeitet: 30 Punkte extra.'),'ok');S.frei();return}
    tr++;S.nein();S.merkFehler('Salz bestimmen: '+MN[f.m]+HN[f.h].toLowerCase(),(MN[w.m]||'')+' '+HN[w.h]);
    if(w.m!==f.m)S.planMsg(B.probeG?'Das Metall-Ion stimmt nicht. '+(profi?(f.m==='K'&&w.m==='NaK'?'Vergleiche mit dem Blindspieß: Etwas Orange kommt schon vom Holz. Nur kräftiges Gelb zeigt Natrium in der Probe.':'Kräftiges Gelb zeigt Natrium. Violett durch das Glas zeigt Kalium. Es kann auch beides sein.'):'Durch das Cobaltglas zeigt Violett: Kalium ist dabei. Kein Violett heißt: kein Kalium.'):'Das Metall-Ion stimmt nicht. Schau dir die Flamme der Probe durch das Cobaltglas an.');
    else S.planMsg((profi?'Das Halogenid-Ion stimmt nicht. ':'Das Metall-Ion stimmt. Bei Chlorid oder Bromid liegst du falsch. ')+(B.ag1&&B.ag2?'Vergleiche die Farbe noch einmal genau: weiß oder hellgelb?':'Gib Silbernitrat auch in beide Vergleichsröhrchen.'))};
  A.sweiter=function(){if(i<2)fall(i+1);else bogen(f)};
}
function bogen(f){
  delete S.saved.df;
  S.marke('detektiv','bogen',VERM);
  if(!f)f={m:'K',h:'Br',code:'D9'};
  if(!document.querySelector('.labor'))platz(f,{});
  var k=f.m==='Na',nk=f.m==='NaK';
  S.satz({kopf:'Dein Auswertungsbogen',titel:'Begründe dein Ergebnis zu Probe '+f.code,text:'Genau so schreibst du es auch im Unterricht auf.',key:'d-bogen',auftrag:'Begründe dein Ergebnis zu Probe '+f.code+' zuerst selbst im Heft: Was hast du gesehen? Was schließt du daraus?',heft:'Flamme, Cobaltglas, Silbernitrat, Niederschlag, daraus schließe ich',los:'In der Flamme sehe ich … Daraus schließe ich …',tipps:['Was hast du in der Flamme und durch das Cobaltglas gesehen?','Sie stehen in Hauptgruppe I.','Welche Farbe hatte der Niederschlag im Vergleich?','Weiß heißt Chlorid, hellgelb heißt Bromid.','Sie stehen in Hauptgruppe VII.'],satz:[k?'Ich sehe eine kräftig gelbe Flamme und kein Violett. Daraus schließe ich, dass ':nk?'Die Flamme ist gelb und durch das Cobaltglas violett. Daraus schließe ich, dass ':'Durch das Cobaltglas sehe ich Violett. Daraus schließe ich, dass ',k?['Natrium-Ionen','Kalium-Ionen','Calcium-Ionen']:nk?['Natrium-Ionen und Kalium-Ionen','nur Natrium-Ionen','nur Kalium-Ionen']:['Kalium-Ionen','Natrium-Ionen','Calcium-Ionen'],' in der Probe sind. '+(k?'Natrium gehört':nk?'Beide Elemente gehören':'Kalium gehört')+' zu den ',['Alkalimetallen','Halogenen','Edelgasen'],'. Mit Silbernitrat entsteht ein ',f.h==='Cl'?['weißer','hellgelber','blauer']:['hellgelber','weißer','blauer'],' Niederschlag. Also ist ',f.h==='Cl'?['Chlorid','Bromid','Sulfat']:['Bromid','Chlorid','Sulfat'],' gelöst. '+(f.h==='Cl'?'Chlor':'Brom')+' gehört zu den ',['Halogenen','Alkalimetallen','Edelgasen'],'.'],ok:'So sieht eine vollständige Begründung aus: erst die Beobachtung, dann der Schluss.'},ende);
}
function ende(){
  S.merk({kopf:'Drei Fälle gelöst',titel:'So bestimmst du ein Salz',punkte:['Die Flammenfärbung zeigt das Metall-Ion, Silbernitrat zeigt Chlorid oder Bromid. Erst beide Befunde zusammen ergeben den Namen.','Natrium leuchtet kräftig gelb und überstrahlt andere Farben. Ist beides in der Probe, erkennst du Kalium nur durch das Cobaltglas: violett.','Chlorid: weißer Niederschlag. Bromid: hellgelber Niederschlag.','Blindspieß und Vergleichsröhrchen zeigen dir, worauf du dich verlassen kannst.'],nach:'<p>Deine Vermutung zum alten Fall war: „'+S.esc(VERM)+'“ '+(VERM.indexOf('Etikett')>=0?'Das Etikett stimmt aber. Calcium ist da, Natrium überstrahlt es.':VERM.indexOf('mehr Natrium')>=0?'Laut Etikett sind es 348 mg Calcium und nur 20 mg Natrium. Schon so wenig genügt für Gelb.':'Sie stimmt.')+'</p>'},function(){S.modDone('detektiv')});
}
S.abhier('detektiv',{gelb:gelb,plan:plan,faelle:function(){losen();fall(Math.min(2,S.saved.df||0))},bogen:function(){bogen(null)}},start,function(v){VERM=v});
};
