/* Kapitel 3: Das Gas-Rätsel. Calcium und Brausetablette, Knallgasprobe und Kalkwasserprobe. */
window.ATOM_SPIEL=window.ATOM_SPIEL||{};
window.ATOM_SPIEL.gas=function(S){
'use strict';
var D=S.z,$=S.$,A=S.actions,VERM='';
/* ----- Arbeitstisch: zwei Reagenzgläser mit Spritzen, kleines Glas, Flamme, Kalkwasser ----- */
function spritze(g,b,t){var v=b.voll,h=128,x=b.x,y=b.y;if(D.da('spritze')&&D.da('kolben')){var g0=(h-10)*v;D.foto(g,'kolben',x,y+59-g0);g.fillStyle='rgba(205,228,255,.16)';g.fillRect(x-15,y+59-g0,30,g0);D.foto(g,'spritze',x,y+64);D.kasten(g,x-15,y-10,30,24,4);g.fillStyle=b.raet?'#e9edf4':b.id==='ca'?'#9bdcff':'#ffd66b';g.fill();D.text(g,b.raet?'?':b.id==='ca'?'A':'B',x,y+9,19,'#0e1219',{schmuck:1});
    // Am Anfang verbindet ein Schlauch Spritze und Glas
    if(b.schl){var qs=g.createLinearGradient(x-7,0,x+7,0);qs.addColorStop(0,'rgba(140,130,112,.96)');qs.addColorStop(0.32,'rgba(242,234,216,.96)');qs.addColorStop(0.62,'rgba(208,198,178,.96)');qs.addColorStop(1,'rgba(116,106,90,.96)');g.fillStyle=qs;D.kasten(g,x-7,y+68,14,50,3);g.fill()}return}
  g.save();D.kasten(g,x-17,y-h/2,34,h,6);g.fillStyle='rgba(214,235,255,.12)';g.fill();var gh=(h-10)*v;g.fillStyle='rgba(200,225,255,.22)';g.fillRect(x-14,y+h/2-5-gh,28,gh);g.fillStyle='#59626f';g.fillRect(x-15,y+h/2-9-gh,30,9);g.fillStyle='#c3cbd8';g.fillRect(x-4,y+h/2-9-gh-74,8,74);g.fillRect(x-20,y+h/2-9-gh-80,40,8);g.strokeStyle='rgba(214,235,255,.8)';g.lineWidth=2.5;D.kasten(g,x-17,y-h/2,34,h,6);g.stroke();for(var i=1;i<6;i++){g.beginPath();g.moveTo(x+17,y-h/2+i*h/6);g.lineTo(x+8,y-h/2+i*h/6);g.lineWidth=1.5;g.stroke()}g.fillStyle='#d6dde8';g.fillRect(x-4,y+h/2,8,16);D.kasten(g,x-15,y-10,30,24,6);g.fillStyle=b.raet?'#c3cbd8':b.id==='ca'?'#86d6ff':'#ffd66b';g.fill();D.text(g,b.raet?'?':b.id==='ca'?'A':'B',x,y+9,19,'#0e1219',{schmuck:1});g.restore()}
// o.raetsel: eine einzelne Spritze ohne Schild, das Gas reicht nur für einen Nachweis
function tisch(o){
  var L,an=o.raetsel||o.lose?1:0,druck=null,kalk=0,kalkZiel=0,kn=0,pg,ind=0,sprudel=1,erg={},ruhe=0;
  function ergebnis(k){if(!erg[k]){erg[k]=1;S.gut()}if(o.erg)o.erg(k,Object.keys(erg).length)}
  L=S.labor({name:'Zwei Reagenzgläser mit Spritzen, eine Flamme und Kalkwasser',tisch:566,
    ablegen:function(b,z){
      if(z.id==='kalk'){L.fahr(b,690,300,function(){druck={b:b,was:'kalk',t:0};kalk=0;kalkZiel=0});return true}
      if(z.id==='pg'){if(pg.gas){S.planMsg('Im kleinen Glas ist noch Gas. Halte es zuerst an die Flamme.');return false}L.fahr(b,pg.hx,pg.hy+126,function(){druck={b:b,was:'pg',t:0}});return true}
      if(z.id==='feuer'){L.fahr(b,505,330,function(){if(pg.gas==='ca'){kn=1;S.rausch(0.16,0.5,900,180);S.tone(180,60,0.18,'square',0.16);S.tone(900,120,0.12,'sawtooth',0.1);L.funk(505,360,'150,200,255',26,320);S.blitz();ergebnis('ca-f')}else ergebnis('br-f');pg.gas='';pg.aus=o.raetsel?1:0;ruhe=0.9});return true}
      if(z.id==='ca'){L.fahr(b,120,300,function(){L.tropf(120,358,440,'70,170,90');setTimeout(function(){L.tropf(120,358,440,'70,170,90',function(){ind=1;S.gut();if(o.ind)o.ind()})},500);setTimeout(function(){L.heim(b)},1100)});return true}
      return false},
    schritt:function(dt){an=Math.min(1,an+dt/4.5);kalk+=(kalkZiel-kalk)*Math.min(1,dt*1.6);kn=Math.max(0,kn-dt*1.6);if(o.ruhig)sprudel=Math.max(0,sprudel-dt*0.3);
      if(sprudel>0.05&&!o.raetsel){if(Math.random()<dt*26*sprudel)L.blubb(120,545,26,420,1);if(Math.random()<dt*34*sprudel)L.blubb(280,545,30,420,1)}
      L.obj.forEach(function(b){if(b.sp&&!b.leer)b.voll=an;if(b.sp)b.zieh=an>=1&&!b.schl&&!(o.raetsel&&b.leer)});if(ruhe>0){ruhe-=dt;if(ruhe<=0)L.heim(pg)}
      if(druck){druck.t+=dt;var b=druck.b;b.voll=Math.max(0.1,1-druck.t*0.9);if(druck.was==='kalk'){if(Math.random()<dt*40)L.blubb(690,520,30,455,1);if(b.id==='br')kalkZiel=1}
        if(druck.t>1){if(druck.was==='pg'){pg.gas=b.id;S.planMsg('Das kleine Glas ist '+(o.raetsel?'':'mit Gas '+(b.id==='ca'?'A':'B')+' ')+'gefüllt. Halte es jetzt an die Flamme.','ok')}else ergebnis(b.id+'-k');druck=null;b.leer=true;L.heim(b);if(!o.raetsel)setTimeout(function(){b.leer=false},900)}}},
    mal:function(g){var t=L.t,ge=!o.raetsel&&D.da('g2_h')&&D.da('g2_v'),st=D.da('stopfen');
      if(ge)D.gestell(g,'g2',200,556,1);
      if(!o.raetsel)[[120,'Calcium','170,205,235',o.ruhig?0.9:0.55*an],[280,'Brausetablette','200,225,235',0.16]].forEach(function(q,i){D.rohr(g,q[0],556,62,170,{stand:0.8,farbe:ind&&i===0?'60,90,235':q[2],dicht:ind&&i===0?0.7:0.34,trueb:ind&&i===0?0.1:q[3],name:q[1],unter:i?'Glas B':'Glas A'});
        if(sprudel>0.05&&!D.foto(g,i?'brause':'koerner',q[0]-2,549)){for(var k=0;k<4;k++){g.fillStyle=i?'#f3efe6':'#9aa3b2';D.kasten(g,q[0]-16+k*8,534+(k%2)*6,9,8,2);g.fill()}}
        if(!o.ruhig&&st){D.foto(g,'stopfen',q[0],398,{sx:0.98})}else if(!o.ruhig){g.fillStyle='#4a525e';D.kasten(g,q[0]-26,374,52,18,5);g.fill();g.strokeStyle='rgba(214,235,255,.55)';g.lineWidth=6;g.beginPath();g.moveTo(q[0],374);g.lineTo(q[0],322);g.stroke()}});
      if(ge)D.gestell(g,'g2',200,556,2);
      if(!o.ruhig){D.brenner(g,505,562,true,'90,150,255',t,0.9);if(kn>0)D.glow(g,505,380,190*kn,'150,200,255',kn);
        D.glas(g,690,556,120,130,{stand:0.62,farbe:'150,200,235',dicht:0.26,trueb:kalk*0.95,name:'Kalkwasser'});D.ghs(g,D.klein()?783:768,579,11,5);
        D.text(g,'kleines Glas,',pg.hx,34,17,'#a9b2c2',{fett:false});D.text(g,'Öffnung nach unten',pg.hx,55,17,'#a9b2c2',{fett:false})}}});
  if(!o.ruhig){
    pg=S.ding('pg',420,120,40,96,function(g,b){g.save();g.translate(b.x,b.y);g.rotate(Math.PI);D.rohr(g,0,48,30,96,{stand:0});if(b.gas){g.fillStyle='rgba(200,225,255,.28)';D.kasten(g,-12,-46,24,90,11);g.fill()}g.restore();if(b.gas)D.text(g,o.raetsel?'?':b.gas==='ca'?'A':'B',b.x,b.y+8,22,'#f3efe6',{schmuck:1})});
    L.obj.push(pg);
    (o.raetsel?[[o.raetsel,200]]:[['ca',120],['br',280]]).forEach(function(q){L.obj.push(S.ding(q[0],q[1],o.raetsel?380:236,56,150,spritze,{sp:1,raet:!!o.raetsel,voll:an,zieh:!!o.raetsel,winkt:true,ohneFinger:!!o.raetsel,schl:!o.raetsel&&!o.lose}))});
    L.zonen=[{id:'pg',x:420,y:130,b:110,h:190,nur:function(b){return b.sp&&!b.leer}},{id:'kalk',x:690,y:440,b:170,h:260,nur:function(b){return b.sp&&!b.leer}},{id:'feuer',x:505,y:400,b:130,h:220,nur:function(b){return b.id==='pg'&&b.gas}}];
  }else{an=1;
    L.zonen=[{id:'ca',x:120,y:420,b:140,h:300,nur:function(){return sprudel<0.06}}];
    L.obj.push(S.ding('ind',560,D.da('tropfer_g')?528:420,70,110,function(g,b){if(D.tropfer(g,L,b,'tropfer_g','')){if(!L.zug&&!b.zu)D.text(g,'Universalindikator',b.x,b.y+68,19);return}D.kasten(g,b.x-26,b.y-24,52,76,10);g.fillStyle='rgba(60,140,80,.8)';g.fill();g.strokeStyle='rgba(243,239,230,.6)';g.lineWidth=2.5;g.stroke();g.fillStyle='#2a3242';g.beginPath();g.moveTo(b.x-12,b.y-24);g.lineTo(b.x-5,b.y-54);g.lineTo(b.x+5,b.y-54);g.lineTo(b.x+12,b.y-24);g.fill();if(!L.zug)D.text(g,'Universalindikator',b.x,b.y+78,19)},{winkt:true}))}
  L.sprudelt=function(){return sprudel>0.06};return L;
}
/* ----- Ablauf ----- */
function start(){
  tisch({ruhig:false});
  S.vermut({kopf:'Das Gas-Rätsel',titel:'Zwei Gläser sprudeln',lead:'In Glas A liegt ein Korn Calcium in Wasser, in Glas B ein Stück Brausetablette. Beide sprudeln, und beide Spritzen füllen sich mit Gas.',frage:'Ist es dasselbe Gas?',opts:['Ja. Beide sprudeln gleich.','Nein. Es sind zwei verschiedene Gase.','Das sieht man nicht. Man muss es nachweisen.']},function(v){VERM=v;handgriff()});
}
function handgriff(){S.ask({title:'Die Spritze ist voll. Was machst du zuerst?',text:'Das Gas könnte brennbar sein. Es wird deshalb nie direkt an der Spritze angezündet.',opts:[{t:'Kolben festhalten und die Spritze vom Schlauch abziehen',ok:true},{t:'Das Gas durch den Schlauch zurück ins Glas drücken',why:'Dann ist dein Gas wieder weg. Du brauchst es für den Nachweis.'},{t:'Die Spritze mit dem Schlauch zusammen an die Flamme halten',why:'Dann hängt noch das ganze Glas daran. Brennbares Gas darf nie mit dem Aufbau verbunden sein, wenn du es anzündest.'}],ok:'Richtig. Erst abziehen, dann drückst du das Gas in ein kleines Reagenzglas mit der Öffnung nach unten.'},'Sicher arbeiten',pruefen)}
function pruefen(){
  S.marke('gas','pruefen',VERM);
  var e={};function z(k){return e[k]||'?'}
  function tab(){return '<tr><th></th><th>an der Flamme</th><th>im Kalkwasser</th></tr><tr><td>Gas A (Calcium)</td><td><b>'+z('ca-f')+'</b></td><td><b>'+z('ca-k')+'</b></td></tr><tr><td>Gas B (Brause)</td><td><b>'+z('br-f')+'</b></td><td><b>'+z('br-k')+'</b></td></tr>'}
  S.panel('<div class="eyebrow">Zwei Nachweise</div><h2>Prüf beide Gase</h2><div class="merk"><b>So geht es</b><ul><li><b>Flamme:</b> Drück das Gas erst ins kleine Glas. Halte dann das Glas an die Flamme. Wasserstoff macht „plopp“.</li><li><b>Kalkwasser:</b> Drück das Gas hinein. Kohlenstoffdioxid macht Kalkwasser trüb.</li></ul></div><p class="dim">Im Labor: Schutzbrille auf! Kalkwasser kann die Augen schwer verletzen. Mit dem kleinen Glas gehst du weg vom Aufbau zur Flamme.</p><table class="tab"><tbody id="g-tab">'+tab()+'</tbody></table><p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="wgo" id="wgo" hidden>Auswerten</button>');
  tisch({lose:1,erg:function(k,n){e[k]={'ca-f':'ploppt','ca-k':'bleibt klar','br-f':'kein Plopp','br-k':'wird trüb'}[k];if(!$('g-tab'))return;$('g-tab').innerHTML=tab();S.planMsg({'ca-f':'Plopp! Gas A ist brennbar.','ca-k':'Das Kalkwasser bleibt klar.','br-f':'Nichts. Gas B brennt nicht. Es ist schwerer als Luft und fließt unten aus dem Glas.','br-k':'Das Kalkwasser wird weiß und trüb.'}[k],'ok');if(n===4){S.awardK('gz-pr',60);$('wgo').hidden=false;S.zeig($('wgo'))}}});
  A.wgo=function(){S.satz({kopf:'Entscheiden',titel:'Welches Gas ist es?',key:'gz-satz',text:S.profiAn()?'Entscheide mit deinen Beobachtungen und begründe.':'Schau in deine Tabelle: Gas A ploppt an der Flamme, das Kalkwasser bleibt klar. Gas B ploppt nicht, das Kalkwasser wird trüb.',tipps:['Welches Gas ist brennbar und macht „plopp“?','Woran hast du es erkannt? Sprudeln tun beide.','Welches Gas macht Kalkwasser trüb?','Woran hast du es erkannt? Sprudeln tun beide.'],satz:['Aus dem Calcium-Glas kommt ',['Wasserstoff','Kohlenstoffdioxid','Sauerstoff'],', denn das Gas ',['ploppt an der Flamme','macht Kalkwasser trüb','sprudelt'],'. Die Brausetablette setzt ',['Kohlenstoffdioxid','Wasserstoff','Sauerstoff'],' frei, denn das Gas ',['macht Kalkwasser trüb','ploppt an der Flamme','sprudelt'],'.'],ok:'Stimmt. Gleiches Sprudeln heißt also nicht gleiches Gas. Erst der Nachweis entscheidet.'},raetsel)};
}
// Eine Spritze ohne Schild: Das Kind wählt selbst, welchen Nachweis es macht
function raetsel(){
  S.marke('gas','raetsel',VERM);
  var g=Math.random()<0.5?'ca':'br',w='',tr=0,H=g==='ca';
  if(window.__test)window.__gas=g;
  tisch({raetsel:g,erg:function(k){w=k.slice(-1);if(!$('gr-w'))return;S.planMsg(w==='f'?(H?'Plopp!':'Kein Plopp.'):H?'Das Kalkwasser bleibt klar.':'Das Kalkwasser wird trüb.','ok');$('gr-w').hidden=false;S.zeig($('gr-w'))}});
  S.panel('<div class="eyebrow">Jetzt entscheidest du</div><h2>Welches Gas ist in dieser Spritze?</h2><p>Von einer Spritze ist das Schild abgefallen. Das Gas kommt aus Glas A oder aus Glas B. Es reicht nur für <b>einen</b> Nachweis. Welchen machst du?</p><p class="fb" id="fb" role="status"></p><div id="gr-w" hidden><p><b>Was war in der Spritze?</b></p><div class="toepfe" style="grid-template-columns:1fr 1fr"><button type="button" class="btn ghost" data-act="gr" data-w="ca">Wasserstoff</button><button type="button" class="btn ghost" data-act="gr" data-w="br">Kohlenstoffdioxid</button></div></div><button class="btn" type="button" data-act="sweiter" id="sweiter" hidden>Weiter</button>');
  A.gr=function(b){if(!$('sweiter').hidden)return;
    if(b.getAttribute('data-w')===g){b.classList.add('richtig');S.gut();S.awardK('gz-raet',[50,20][tr]||10);S.planMsg('Richtig. '+(w==='f'&&H?'Nur Wasserstoff macht „plopp“. Ein Nachweis hat gereicht.':w==='k'&&!H?'Nur Kohlenstoffdioxid trübt das Kalkwasser. Ein Nachweis hat gereicht.':'Es konnten nur zwei Gase sein. '+(H?'Kohlenstoffdioxid hätte das Kalkwasser getrübt':'Wasserstoff hätte „plopp“ gemacht')+'. Also ist es das andere.'),'ok');S.frei()}
    else{tr++;S.nein();S.falsch(b);S.merkFehler('Gas in der Spritze ohne Schild',b.innerText);S.planMsg(w==='f'?(H?'Welches Gas macht an der Flamme „plopp“?':'Wasserstoff hätte „plopp“ gemacht. Was bleibt übrig?'):H?'Kohlenstoffdioxid hätte das Kalkwasser getrübt. Was bleibt übrig?':'Welches Gas trübt das Kalkwasser?')}};
  A.sweiter=lauge;
}
function lauge(){
  S.marke('gas','lauge',VERM);
  var L=tisch({ruhig:true,ind:function(){if(!$('fb'))return;S.awardK('gz-ind',30);S.planMsg('Der Indikator wird blau. Wie bei Natrium ist eine Lauge entstanden.','ok');$('wgo').hidden=false;S.zeig($('wgo'))}});
  S.panel('<div class="eyebrow">Noch ein Blick in Glas A</div><h2>Was ist im Wasser entstanden?</h2><p>Der Brenner ist aus. Warte, bis im Calcium-Glas keine Blasen mehr aufsteigen. Zieh dann den Indikator über Glas A.</p><p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="wgo" id="wgo" hidden>Weiter</button>');
  A.wgo=function(){
    if(S.profiAn())S.ask({title:'Glas A ist weiß und trüb geworden. Es kam aber kein Kohlenstoffdioxid. Woher kommt die Trübung?',text:'Bei der Reaktion entsteht Calciumhydroxid.',opts:[{t:'Calciumhydroxid löst sich schlecht. Ein Teil schwebt im Wasser.',ok:true},{t:'Aus Calcium und Wasser ist Kreide entstanden, wie im Kalkwasser.',why:'Dafür bräuchte es Kohlenstoffdioxid. Hier ist aber Wasserstoff entstanden.'},{t:'Winzige Wasserstoff-Blasen färben das Wasser weiß.',why:'Blasen steigen auf und platzen. Die Trübung bleibt, auch wenn nichts mehr sprudelt.'}],ok:'Richtig. Kalkwasser ist übrigens genau das: Wasser, in dem Calciumhydroxid gelöst ist.'},'Profi-Frage',vergleich);else vergleich()};
}
function vergleich(){
  S.marke('gas','vergleich',VERM);
  S.labor({name:'Natrium und Calcium im Schalenmodell',tisch:false,mal:function(g,L){D.atom(g,215,300,11,[2,8,1],118,L.t,{kern:26});D.atom(g,570,300,20,[2,8,8,2],150,L.t,{kern:28});D.text(g,'Natrium',215,490,27,'#f3efe6',{schmuck:1});D.text(g,'2 | 8 | 1',215,522,22,'#a9b2c2');D.text(g,'Calcium',570,490,27,'#f3efe6',{schmuck:1});D.text(g,'2 | 8 | 8 | 2',570,522,22,'#a9b2c2')}});
  S.ask({title:'Calcium reagiert mit Wasser langsamer als Natrium. Was könnte der Grund sein?',text:'Vergleiche im Bild die Außenelektronen.',opts:[{t:'Calcium muss zwei Außenelektronen abgeben. Das kostet mehr Energie.',ok:true},{t:'Calcium hat eine Schale mehr. Deshalb sitzen die Außenelektronen fester.',why:'Bei Kalium war es umgekehrt: Weiter weg vom Kern heißt leichter ab. Zähl, wie viele Elektronen abgehen müssen.'},{t:'Calcium-Atome sind schwerer. Deshalb reagieren sie langsamer.',why:'Kalium-Atome sind fast genauso schwer und reagieren sehr heftig. Vergleiche die Außenelektronen.'}],ok:'Richtig, das ist ein Grund. Wie schnell es geht, hängt auch vom Metall selbst ab, zum Beispiel von seiner Oberfläche. Calcium steht in Hauptgruppe II. Diese Familie heißt Erdalkalimetalle. Jedes ihrer Atome hat zwei Außenelektronen.'},'Vergleiche die Atome',function(){
    if(!S.profiAn()){gleichung();return}
    S.ask({title:'Auch Magnesium steht in Hauptgruppe II. Was sagst du über Magnesium und Wasser voraus?',text:'Magnesium: 2 | 8 | 2. Calcium: 2 | 8 | 8 | 2.',opts:[{t:'Es entsteht auch Wasserstoff, aber noch langsamer als bei Calcium.',ok:true},{t:'Es entsteht auch Wasserstoff, und zwar schneller als bei Calcium.',why:'Magnesium hat eine Schale weniger. Seine Außenelektronen sitzen näher am Kern. Gehen sie dann leichter oder schwerer ab?'},{t:'Es entsteht Kohlenstoffdioxid, genau wie bei der Brausetablette.',why:'In Magnesium und Wasser steckt gar kein Kohlenstoff.'}],ok:'Richtig. Die Außenelektronen von Magnesium sitzen näher am Kern und gehen schwerer ab. In kaltem Wasser siehst du deshalb kaum etwas.'},'Vorhersage',gleichung)});
}
function gleichung(){
  if(S.profiAn())S.bilanz({kopf:'Profi-Aufgabe 1 von 2',titel:'Natrium und Wasser: Gleich die Gleichung aus',text:'Jetzt weißt du, welches Gas entsteht. Ändere die Zahlen vor den Formeln, bis links und rechts gleich viele Atome stehen.',key:'a-gl',links:[['Na',{Na:1}],['H₂O',{H:2,O:1}]],rechts:[['NaOH',{Na:1,O:1,H:1}],['H₂',{H:2}]],loesung:[2,2,2,1],ok:'Stimmt: 2 Na + 2 H₂O → 2 NaOH + H₂. Damit ist auch das Gas vom Natrium-Versuch geklärt.'},function(){
    S.bilanz({kopf:'Profi-Aufgabe 2 von 2',titel:'Calcium und Wasser: Gleich die Gleichung aus',key:'gz-gl',links:[['Ca',{Ca:1}],['H₂O',{H:2,O:1}]],rechts:[['Ca(OH)₂',{Ca:1,O:2,H:2}],['H₂',{H:2}]],loesung:[1,2,1,1],ok:'Stimmt: Ca + 2 H₂O → Ca(OH)₂ + H₂. Ca(OH)₂ ist Calciumhydroxid.'},ende)});
  else S.satz({kopf:'Wortgleichung',titel:'Was reagiert, was entsteht?',key:'gz-wg',tipps:['Worin lag das Calcium-Korn?','Gas A ploppte an der Flamme.','Der Indikator wurde blau. Wie heißt diese Lauge?','Natrium reagiert wie Calcium. Welches Gas war es dort?'],satz:['Calcium + ',['Wasser','Kalkwasser','Öl'],' → Calciumhydroxid + ',['Wasserstoff','Kohlenstoffdioxid','Sauerstoff'],'<br><br>Natrium + Wasser → ',['Natronlauge','Salzsäure','Kochsalz'],' + ',['Wasserstoff','Kohlenstoffdioxid','Sauerstoff']],ok:'Stimmt. Auch bei Natrium ist das Gas Wasserstoff.'},ende);
}
function ende(){S.merk({titel:'Gleiches Sprudeln, verschiedene Gase',punkte:['Calcium bildet mit Wasser Wasserstoff und eine Lauge, wie Natrium.','Calcium hat zwei Außenelektronen (Erdalkalimetalle, Hauptgruppe II). Beide abzugeben kostet mehr Energie. Das ist ein Grund, warum es langsamer reagiert.','Die Brausetablette setzt Kohlenstoffdioxid frei.','Erst der Nachweis entscheidet: Knallgasprobe für Wasserstoff, Kalkwasserprobe für Kohlenstoffdioxid.'],nach:'<p><b>Moment mal.</b> Calcium färbt die Flamme ziegelrot. Der Rückstand aus dem Mineralwasser leuchtet aber gelb, obwohl laut Etikett viel Calcium darin ist. Warum? Das klärst du später als Salz-Detektiv.</p><p>Deine Vermutung war: „'+S.esc(VERM)+'“ '+(VERM.indexOf('Ja')===0?'Die Nachweise zeigen etwas anderes.':'Gut überlegt.')+'</p>'},function(){S.modDone('gas')})}
S.abhier('gas',{pruefen:pruefen,raetsel:raetsel,lauge:lauge,vergleich:vergleich},start,function(v){VERM=v});
};
