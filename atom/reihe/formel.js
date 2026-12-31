/* Kapitel 4: Zurück zum Etikett. Formeln an der Ladungswaage, was in der Schale lag, Wasser für Tante Paula auswählen. */
window.ATOM_SPIEL=window.ATOM_SPIEL||{};
window.ATOM_SPIEL.formel=function(S){
'use strict';
var D=S.z,$=S.$,A=S.actions,VERM='',WAHL='B';
var IO={Na:['Na','+',1],K:['K','+',1],Mg:['Mg','2+',2],Ca:['Ca','2+',2],Al:['Al','3+',3],Cl:['Cl','−',-1],O:['O','2−',-2],SO4:['SO₄','2−',-2],CO3:['CO₃','2−',-2]};
/* ----- Ladungswaage: links Plus, rechts Minus ----- */
function waage(vorrat,o){
  var li=[],re=[],w=0,L,fest=false,MX=400,MY=150,ARM=215;
  function sum(a){return a.reduce(function(s,q){return s+Math.abs(IO[q.id][2])},0)}
  function ende(s){var x=MX+s*ARM*Math.cos(w),y=MY+s*ARM*Math.sin(w);return [x,y]}
  function platz(i,n){var r=Math.floor(i/3),k=Math.min(3,n-r*3);return [((i%3)-(k-1)/2)*58,-34-r*54]}
  function legen(id){if(fest)return;var a=IO[id][2]>0?li:re;if(a.length>=6){if(o.voll)o.voll();return}a.push({id:id,t:0});S.tone(IO[id][2]>0?420:300,IO[id][2]>0?620:220,0.12,'triangle',0.08);if(o.neu)o.neu(li,re)}
  L=S.labor({name:'Ladungswaage: links positive Ionen, rechts negative Ionen',tisch:470,
    ablegen:function(b){legen(b.id);b.x=b.hx;b.y=b.hy;return true},
    tipp:function(b,p){if(b||fest)return;[[li,-1],[re,1]].forEach(function(z){var e=ende(z[1]);for(var i=z[0].length-1;i>=0;i--){var q=platz(i,z[0].length);if(Math.hypot(p.x-e[0]-q[0],p.y-e[1]-190-q[1])<34){z[0].splice(i,1);S.tone(300,200,0.1,'sine',0.06);if(o.neu)o.neu(li,re);return}}})},
    schritt:function(dt){var d=sum(re)-sum(li);w+=(S.clamp(d*0.085,-0.28,0.28)-w)*Math.min(1,dt*5);li.concat(re).forEach(function(q){q.t=Math.min(1,q.t+dt*5)})},
    mal:function(g,L){var gl=li.length&&re.length&&sum(li)===sum(re);if(gl)D.glow(g,MX,MY+120,330,'143,227,138',0.16);
      var lw=D.da('lw_fuss')&&D.da('lw_balken')&&D.da('lw_schale');if(lw){D.foto(g,'lw_fuss',MX,MY+294);D.foto(g,'lw_balken',MX,MY,{w:w})}else{
      g.fillStyle='#6d7685';g.beginPath();g.moveTo(MX-12,MY);g.lineTo(MX+12,MY);g.lineTo(MX+20,452);g.lineTo(MX-20,452);g.fill();D.kasten(g,MX-90,446,180,22,8);g.fillStyle='#4a525e';g.fill();
      g.save();g.translate(MX,MY);g.rotate(w);g.fillStyle='#c9d1dd';D.kasten(g,-ARM-14,-9,2*ARM+28,18,9);g.fill();g.restore();g.fillStyle='#ffd66b';g.beginPath();g.arc(MX,MY,15,0,7);g.fill()}
      [[li,-1,'#ff9a6a','plus'],[re,1,'#86d6ff','minus']].forEach(function(z){var e=ende(z[1]),x=e[0],y=e[1];if(lw){g.strokeStyle='rgba(222,184,104,.85)';g.lineWidth=2;[-102,-34,102].forEach(function(dx){g.beginPath();g.moveTo(x,y+6);g.lineTo(x+dx,y+(dx===-34?208:197));g.stroke()});D.foto(g,'lw_schale',x,y+223)}else{g.strokeStyle='rgba(201,209,221,.7)';g.lineWidth=2.5;g.beginPath();g.moveTo(x,y);g.lineTo(x-96,y+196);g.moveTo(x,y);g.lineTo(x+96,y+196);g.stroke();g.fillStyle='#8a94a6';g.beginPath();g.moveTo(x-104,y+196);g.quadraticCurveTo(x,y+236,x+104,y+196);g.fill()}
        z[0].forEach(function(q,i){var p=platz(i,z[0].length),n=IO[q.id];D.ion(g,x+p[0],y+190+p[1]-(1-q.t)*60,27,n[0],n[1])});D.text(g,(sum(z[0])?sum(z[0])+' '+z[3]:z[3]),x,y+258,24,z[2],{schmuck:1})});
      D.text(g,gl?'ausgeglichen':li.length||re.length?'noch nicht ausgeglichen':'',MX,96,24,gl?'#8fe38a':'#a9b2c2',{schmuck:1});
      D.text(g,'Zieh oder tippe Ionen auf die Waage. Auf der Waage antippen nimmt sie weg.',400,626,17,'#a9b2c2',{fett:false,max:776})}});
  L.zonen=[{id:'w',x:400,y:240,b:760,h:400}];
  vorrat.forEach(function(id,j){L.obj.push(S.ding(id,400+(j-(vorrat.length-1)/2)*150,542,100,100,function(g,b){D.ion(g,b.x,b.y,38,IO[id][0],IO[id][1])},{}))});
  L.li=li;L.re=re;L.fest=function(){fest=true;L.zonen[0].aus=true};L.leer=function(){li.length=0;re.length=0};L.sum=sum;return L;
}
/* ----- Etiketten für Tante Paula ----- */
var WA={A:[528,118],B:[241,23],C:[36,6]};
function etiketten(o){
  return S.labor({name:'Drei Mineralwässer mit Etikett',tisch:556,tipp:function(b,p){if(!o||!o.tipp)return;var i=S.clamp(Math.floor(p.x/266),0,2);o.tipp('ABC'[i])},
    mal:function(g){'ABC'.split('').forEach(function(k,i){var x=140+i*260,an=o&&o.wahl&&o.wahl()===k;if(an)D.glow(g,x,340,240,'255,214,107',0.35);
      if(D.da('flasche')&&D.da('kappe_r')){if(an){g.strokeStyle='#ffd66b';g.lineWidth=5;g.beginPath();g.ellipse(x,546,112,20,0,0,7);g.stroke()}D.flasche(g,x,542,1,'bgr'[i]);D.text(g,'Wasser '+k,x,302,25,['#17689e','#1f7a50','#a33a26'][i],{schmuck:1});[['Calcium',WA[k][0]],['Natrium',WA[k][1]]].forEach(function(z,j){D.text(g,z[0],x-78,352+j*46,20,'#1a2433',{aus:'left'});D.text(g,''+z[1],x+78,352+j*46,24,'#1a2433',{aus:'right',schmuck:1})});D.text(g,'mg in 1 Liter',x,452,16,'#46546b',{fett:false});return}
      g.fillStyle='rgba(110,190,235,.20)';g.beginPath();g.moveTo(x-86,552);g.lineTo(x-86,220);g.quadraticCurveTo(x-84,168,x-34,146);g.lineTo(x-34,84);g.lineTo(x+34,84);g.lineTo(x+34,146);g.quadraticCurveTo(x+84,168,x+86,220);g.lineTo(x+86,552);g.closePath();g.fill();g.strokeStyle=an?'#ffd66b':'rgba(214,235,255,.75)';g.lineWidth=an?5:3;g.stroke();g.fillStyle=['#2b7de0','#2f9e6b','#c9503a'][i];D.kasten(g,x-38,62,76,28,6);g.fill();
      D.kasten(g,x-104,258,208,216,10);g.fillStyle='#f3efe6';g.fill();D.text(g,'Wasser '+k,x,298,27,['#17689e','#1f7a50','#a33a26'][i],{schmuck:1});[['Calcium',WA[k][0]],['Natrium',WA[k][1]]].forEach(function(z,j){D.text(g,z[0],x-88,350+j*46,22,'#1a2433',{aus:'left'});D.text(g,''+z[1],x+90,350+j*46,26,'#1a2433',{aus:'right',schmuck:1})});D.text(g,'mg in 1 Liter',x,452,16,'#5b6b86',{fett:false})})}});
}
/* ----- Ablauf ----- */
function start(){
  waage(['Na','Mg','Cl'],{});
  S.vermut({kopf:'Mira gegen Tom',titel:'Heißt Magnesiumchlorid MgCl?',lead:'Mira sagt: „In Magnesiumchlorid steckt mehr Chlorid als Magnesium.“ Tom sagt: „Wieso? Kochsalz ist NaCl. Also heißt Magnesiumchlorid MgCl.“',frage:'Wem glaubst du?',opts:['Tom. Bei jedem Salz ist es eins zu eins.','Mira. Es sind mehr Chlorid-Ionen als Magnesium-Ionen.','Keinem. Es sind mehr Magnesium-Ionen als Chlorid-Ionen.']},function(v){VERM=v;salz(0)});
}
var SA=[{n:'Natriumchlorid',v:['Mg','Na','Cl','SO4'],p:['Na',1],m:['Cl',1],f:['NaCl','NaCl₂','Na₂Cl'],g:'Ein Na⁺ gleicht ein Cl⁻ aus.'},
  {n:'Magnesiumchlorid',v:['Na','Mg','Cl','O'],p:['Mg',1],m:['Cl',2],f:['MgCl₂','MgCl','Mg₂Cl'],g:'Ein Mg²⁺ braucht zwei Cl⁻.'},
  {n:'Natriumsulfat',v:['Na','Ca','Cl','SO4'],p:['Na',2],m:['SO4',1],f:['Na₂SO₄','NaSO₄','Na(SO₄)₂'],g:'Zwei Na⁺ gleichen ein SO₄²⁻ aus.'},
  {n:'Calciumcarbonat',v:['Ca','Na','CO3','Cl'],p:['Ca',1],m:['CO3',1],f:['CaCO₃','Ca₂CO₃','Ca(CO₃)₂'],g:'Zwei Plus und zwei Minus: Ein Ca²⁺ genügt für ein CO₃²⁻.'},
  {n:'Aluminiumoxid',v:['Al','Mg','O','Cl'],p:['Al',2],m:['O',3],f:['Al₂O₃','AlO','Al₃O₂'],g:'Zwei Al³⁺ bringen sechs Plus, drei O²⁻ bringen sechs Minus.',e:1}];
function liste(){return SA.filter(function(q){return !q.e||S.profiAn()})}
function knoepfe(q,act){return '<div class="toepfe klein" style="grid-template-columns:repeat(3,1fr)">'+S.misch(q.f).map(function(x){return '<button type="button" class="btn ghost" data-act="'+act+'" data-w="'+x+'">'+x+'</button>'}).join('')+'</div>'}
// Profi ab dem dritten Salz: erst die Formel vorhersagen, dann mit der Waage prüfen
function vorab(i,q,n){
  waage(q.v,{});
  S.panel('<div class="eyebrow">Ladungswaage · '+(i+1)+' von '+n+'</div><h2>'+q.n+'</h2><p>Welche Formel hat dieses Salz? Leg dich fest. Danach prüfst du sie mit der Waage.</p>'+(q.m[0]==='SO4'?'<p class="dim">Das Sulfat-Ion ist SO₄²⁻.</p>':q.m[0]==='CO3'?'<p class="dim">Das Carbonat-Ion ist CO₃²⁻.</p>':'')+knoepfe(q,'va'));
  A.va=function(b){S.tone(440,560,0.07,'triangle',0.05);salz(i,b.getAttribute('data-w'))};
}
function salz(i,sag){
  var Q=liste();if(i>=Q.length){schale();return}
  S.marke('formel','salz'+i,VERM);
  if(S.profiAn()&&i>=2&&!sag){vorab(i,Q[i],Q.length);return}
  var q=Q[i],fehl=0,L=waage(q.v,{neu:pruef,voll:function(){S.planMsg('Mehr Platz ist nicht. Nimm ein Ion weg, indem du es antippst.')}}),ok=false;
  S.panel('<div class="eyebrow">Ladungswaage · '+(i+1)+' von '+Q.length+'</div><h2>'+q.n+'</h2><p id="sa-t">Ein Salz ist nach außen ungeladen. Leg die passenden Ionen auf die Waage, bis Plus und Minus ausgeglichen sind.</p>'+(i===2?'<p class="dim">SO₄²⁻ ist das Sulfat-Ion. Es besteht aus mehreren Atomen und bleibt immer zusammen.</p>':i===3?'<p class="dim">CO₃²⁻ ist das Carbonat-Ion.</p>':'')+'<div id="sa-f"></div><p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="sweiter" id="sweiter" hidden>Weiter</button>');
  function zahl(a,id){return a.filter(function(x){return x.id===id}).length}
  function pruef(li,re){if(ok)return;var fl=li.filter(function(x){return x.id!==q.p[0]}).length,fr=re.filter(function(x){return x.id!==q.m[0]}).length;
    if(fl||fr){fehl++;S.planMsg('Schau auf den Namen: '+q.n+'. '+(fl?'Welches Metall steckt darin?':/chlorid/.test(q.n)?'„chlorid“ heißt Cl⁻.':/sulfat/.test(q.n)?'„sulfat“ heißt SO₄²⁻.':/carbonat/.test(q.n)?'„carbonat“ heißt CO₃²⁻.':'„oxid“ heißt O²⁻.')+' Tippe das falsche Ion an, dann ist es weg.');return}
    S.planMsg('','');var a=zahl(li,q.p[0]),b=zahl(re,q.m[0]);if(!a||!b||L.sum(li)!==L.sum(re))return;
    if(a>q.p[1]){S.planMsg('Ausgeglichen. Geht es auch mit weniger Ionen?');return}
    ok=true;L.fest();S.gut();S.awardK('f-w'+i,fehl===0?30:15);var tr=0;if(sag===q.f[0]){$('sa-t').textContent=q.g;S.awardK('f-f'+i,30);S.planMsg('Deine Formel '+sag+' stimmt.','ok');S.frei();return}
    if(sag){tr=1;S.merkFehler('Formel von '+q.n,sag)}$('sa-t').textContent=q.g+(sag?' Deine Formel '+sag+' passt nicht dazu. Welche ist richtig?':' Wie schreibt man das als Formel?');
    $('sa-f').innerHTML=knoepfe(q,'sf');
    A.sf=function(b){if(!$('sweiter').hidden)return;if(b.getAttribute('data-w')===q.f[0]){b.classList.add('richtig');S.gut();S.awardK('f-f'+i,[30,15][tr]||5);S.planMsg('Richtig: '+q.f[0]+'. '+['Die Zahl 1 schreibt man nicht.','Die kleine 2 steht hinter Cl, denn davon sind es zwei.','Die kleine 2 steht hinter Na, denn davon sind es zwei.','Das ist Kalk. Du kennst ihn aus dem Wasserkocher.','Auch Rubin und Saphir bestehen daraus, mit Spuren anderer Metalle.'][SA.indexOf(q)],'ok');S.frei()}
      else{tr++;S.nein();S.falsch(b);S.merkFehler('Formel von '+q.n,b.getAttribute('data-w'));S.planMsg('Zähl noch einmal auf der Waage. Die kleine Zahl steht hinter dem Ion, das mehrmals vorkommt.')}}}
  A.sweiter=function(){if(i===1)S.ask({title:'Tom fragt gleich weiter: Welche Formel hat Calciumfluorid?',text:'Diesmal ohne Waage. Calcium steht in Hauptgruppe II, Fluor in Hauptgruppe VII.',opts:[{t:'CaF₂',ok:true},{t:'CaF',why:'Calcium gibt beide Außenelektronen ab. Welche Ladung hat sein Ion? Reicht dann ein F⁻?'},{t:'Ca₂F',why:'Zwei Ca²⁺ bringen vier Plus, ein F⁻ nur ein Minus. Welches Ion muss zweimal vorkommen?'}],sagt:['Tom','Eins zu eins wäre auch zu einfach gewesen.'],ok:'Richtig. Ein Ca²⁺ braucht zwei F⁻. Tom hatte die Ladungen übersehen.'},'Antwort an Tom',function(){salz(2)});else salz(i+1)};
}
function schale(){
  S.marke('formel','schale',VERM);
  S.labor({name:'Porzellanschale mit weißem Rückstand und Etikett',tisch:556,mal:function(g){D.zettel(g,60,150,320,330);D.text(g,'Mineralwasser',220,196,27,'#17689e',{schmuck:1});[['Calcium','348'],['Magnesium','42'],['Natrium','20'],['Hydrogencarbonat','1017'],['Chlorid','150'],['Sulfat','38']].forEach(function(z,i){D.text(g,z[0],80,240+i*37,20,'#1a2433',{aus:'left',max:205});D.text(g,z[1],362,240+i*37,20,'#1a2433',{aus:'right'})});D.text(g,'mg in 1 Liter',220,468,15,'#5b6b86',{fett:false});
    if(D.da('schale')&&D.da('haufen_salz')){D.foto(g,'schale',600,540,{s:1.55});g.save();g.beginPath();g.ellipse(600,452,138,21,0,0,7);g.clip();D.foto(g,'haufen_salz',600,468,{sx:1.75,sy:0.62});g.restore();D.text(g,'Rückstand',600,596,21,'#dfe5ee',{fett:false});return}
    g.fillStyle='#e9edf4';g.beginPath();g.moveTo(450,452);g.quadraticCurveTo(600,600,750,452);g.closePath();g.fill();g.fillStyle='#c9d1dd';g.beginPath();g.ellipse(600,452,150,30,0,0,7);g.fill();g.fillStyle='#fdfefe';g.beginPath();g.ellipse(600,456,112,20,0,0,7);g.fill();for(var i=0;i<70;i++){var w=i*2.4,d=Math.sqrt(i/70);g.fillStyle='rgba(214,220,230,.9)';g.beginPath();g.ellipse(600+Math.cos(w)*104*d,455+Math.sin(w)*17*d,2+i%3,1.4+i%2,i,0,7);g.fill()}D.text(g,'Rückstand',600,596,21,'#a9b2c2',{fett:false})}});
  S.ask({title:'Welches Salz lag beim Eindampfen vor allem in der Schale?',text:'Beim Eindampfen wird aus Hydrogencarbonat Carbonat (CO₃²⁻). Schau auf das Etikett: Welche zwei Angaben sind am größten?',opts:[{t:'Calciumcarbonat, also Kalk',ok:true},{t:'Natriumchlorid, also Kochsalz',why:'Vergleich die Zahlen: Von Natrium sind nur 20 mg da.'},{t:'Magnesiumchlorid',why:'Von Magnesium sind nur 42 mg da. Welche zwei Angaben sind am größten?'}],ok:'Richtig: CaCO₃. Den gleichen weißen Kalk findest du im Wasserkocher und am Duschkopf. Essig löst ihn auf.'+(S.profiAn()?' Auch in Mol gerechnet liegen diese beiden vorn.':'')},'Die Schale vom Anfang',finale);
}
function finale(){
  S.akteFinale(1,'Das Weiße ist Kalk','In der Schale lag vor allem Calciumcarbonat, CaCO₃. Das Natrium hat die Flamme gelb gefärbt und das Calcium überstrahlt.'+(S.fallZu(0)?' Zwei Fälle, beide von dir gelöst.':''),paula);
}
function paula(){
  S.marke('formel','paula',VERM);
  etiketten({});
  S.seite({kopf:'Tante Paula braucht Rat',titel:'Welches Wasser passt zu ihr?',html:'<p>Tante Paula hat Osteoporose (Knochenschwund). Ihre Knochen brechen leichter. Außerdem ist ihr Blutdruck zu hoch. Ihre Ärztin hat zwei Wünsche:</p><ul class="wege"><li><b>viel Calcium:</b> über 150 mg in 1 Liter</li><li><b>wenig Natrium:</b> unter 20 mg in 1 Liter</li></ul><p>Drei Wässer stehen im Laden.</p>'},function(){
    S.sortiere({kopf:'Etiketten prüfen',titel:'Welchen Wunsch erfüllt das Wasser?',text:'Ihre Ärztin wünscht: Calcium über 150 mg, Natrium unter 20 mg in 1 Liter.',key:'f-sort',toepfe:['beide Wünsche','nur viel Calcium','nur wenig Natrium','keinen'],karten:[['Wasser A: Calcium 528, Natrium 118',1,'528 ist mehr als 150. Aber 118 ist nicht unter 20.'],['Wasser B: Calcium 241, Natrium 23',1,'Genau hinschauen: 23 ist mehr als 20.'],['Wasser C: Calcium 36, Natrium 6',2,'6 ist unter 20. Aber 36 ist nicht über 150.']],ok:'Kein Wasser erfüllt beide Wünsche. Überleg, was wichtiger ist, und begründe es.'},waehlen)});
}
var GR={A:{ok:'A liefert mit Abstand am meisten Calcium. Die Knochen sind mir am wichtigsten.',x:['A erfüllt beide Wünsche der Ärztin.','118 mg Natrium sind viel mehr als 20 mg.'],y:['A hat am wenigsten Natrium.','A hat sogar am meisten Natrium.'],aber:'Bedenke: A enthält fast sechsmal so viel Natrium, wie die Ärztin möchte. In deinem Brief solltest du das ansprechen.'},
  B:{ok:'B hat viel Calcium und liegt beim Natrium nur knapp über der Grenze.',x:['B erfüllt beide Wünsche der Ärztin.','Schau genau hin: 23 mg Natrium sind mehr als 20 mg.'],y:['B hat am meisten Calcium.','A hat noch mehr Calcium als B.'],aber:'Bedenke: Streng genommen ist der zweite Wunsch nicht erfüllt. Schreib in deinem Brief, warum du die 3 mg nicht so schlimm findest.'},
  C:{ok:'C hat am wenigsten Natrium. Der Blutdruck ist mir am wichtigsten.',x:['C erfüllt beide Wünsche der Ärztin.','36 mg Calcium sind viel weniger als 150 mg.'],y:['C hat am meisten Calcium.','C hat sogar am wenigsten Calcium.'],aber:'Bedenke: C liefert kaum Calcium. Das müsste Tante Paula aus dem Essen holen, zum Beispiel aus Milch, Käse, Brokkoli oder Grünkohl.'}};
function waehlen(){
  S.marke('formel','waehlen',VERM);
  var w='';etiketten({wahl:function(){return w},tipp:function(k){nimm(k)}});
  function nimm(k){w=k;[].forEach.call(document.querySelectorAll('[data-act="pw"]'),function(b){b.classList.toggle('an',b.getAttribute('data-w')===k)});if($('pwo'))$('pwo').disabled=false;S.tone(440,560,0.07,'triangle',0.05)}
  S.panel('<div class="eyebrow">Deine Empfehlung</div><h2>Welches Wasser empfiehlst du Tante Paula?</h2><p>Hier gibt es kein Richtig oder Falsch. Es zählt, wie gut du deine Wahl begründest.</p><div class="toepfe" style="grid-template-columns:repeat(3,1fr)">'+'ABC'.split('').map(function(k){return '<button type="button" class="btn ghost" data-act="pw" data-w="'+k+'">Wasser '+k+'</button>'}).join('')+'</div><button class="btn" type="button" data-act="pwo" id="pwo" disabled>Das empfehle ich</button>');
  A.pw=function(b){nimm(b.getAttribute('data-w'))};
  A.pwo=function(){if(!w)return;WAHL=w;var q=GR[w];S.ask({bild:1,title:'Welcher Satz begründet deine Wahl?',opts:[{t:q.ok,ok:true},{t:q.x[0],why:q.x[1]},{t:q.y[0],why:q.y[1]}],ok:'Das ist eine echte Begründung. '+q.aber},'Du empfiehlst Wasser '+w,S.profiAn()?anteil:brief)};
}
function anteil(){
  var ca=WA[WAHL][0],e=Math.round(ca*1.5/10*10)/10;
  S.zahl({kopf:'Profi-Rechnung',titel:'Wie viel Prozent ihres Tagesbedarfs deckt Tante Paula?',text:'Sie trinkt 1,5 Liter von Wasser '+WAHL+' (Calcium: '+ca+' mg in 1 Liter). Erwachsene brauchen etwa 1000 mg Calcium am Tag.',einheit:'%',erg:e,tol:Math.max(0.04,0.5/e),key:'f-proz',fehler:[[ca/10,'Das wäre 1 Liter. Sie trinkt 1,5 Liter.'],[ca*1.5,'Das ist die Masse in mg. Welcher Anteil von 1000 mg ist das?']],hilfe:'Rechne zuerst aus, wie viel mg in 1,5 Litern sind. Dann teilst du durch 1000 mg und nimmst mal 100.',weg:ca+' mg · 1,5 = '+(''+ca*1.5).replace('.',',')+' mg. Das sind '+(''+e).replace('.',',')+' % von 1000 mg.',ok:'Richtig, rund '+Math.round(e)+' %. '+(e>50?'Das ist mehr als die Hälfte, nur durchs Trinken.':e>20?'Den Rest holt sie sich aus dem Essen.':'Das meiste muss aus dem Essen kommen.')},brief);
}
function brief(){
  S.marke('formel','brief',VERM);
  if(!document.querySelector('.labor'))etiketten({wahl:function(){return WAHL}});
  var P=['Ich nenne beide Wünsche der Ärztin.','Ich vergleiche mit den Zahlen vom Etikett.','Ich sage, was mir wichtiger ist und warum.','Ich erkläre, dass Calcium im Wasser als Ion Ca²⁺ gelöst ist.'].concat(S.profiAn()?['Ich rechne vor, wie viel Prozent der Tagesmenge 1,5 Liter decken.']:[]);
  S.seite({kopf:'Jetzt bist du dran',titel:'Schreib Tante Paula einen Brief',warte:1,html:'<p>Nimm dein Heft. Hast du den Brief schon im Unterricht geschrieben? Dann prüf ihn mit dieser Liste.</p>'+(S.profiAn()?'':'<div class="merk"><b>So kannst du anfangen</b>Liebe Tante Paula, ich empfehle dir Wasser …, weil …<br>Deine Ärztin wünscht sich …<br>Mir ist … wichtiger, weil …<br>Calcium ist im Wasser als … gelöst.</div>')+'<p><b>Hak ab, was in deinem Brief steht:</b></p><div class="haken">'+P.map(function(p){return '<button type="button" class="hk" data-act="hak" aria-pressed="false"><i></i><span>'+p+'</span></button>'}).join('')+'</div><p class="dim">Tante Paula ist erfunden. Wer wirklich krank ist, entscheidet so etwas mit seiner Ärztin.</p>'},ende);
  A.hak=function(b){var an=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',an);S.tone(an?520:300,an?700:260,0.07,'triangle',0.05);var n=document.querySelectorAll('.hk[aria-pressed="true"]').length;if(n===P.length&&$('sweiter').hidden){S.awardK('f-brief',40);S.planMsg('Dein Brief ist vollständig.','ok');S.frei()}else if(n<P.length){$('sweiter').hidden=true;S.planMsg('','')}};
}
function ende(){
    S.merk({titel:'Vom Ion zur Formel',punkte:['Ein Salz ist nach außen ungeladen. Plus und Minus gleichen sich aus.','Daraus ergibt sich die Formel: Ein Mg²⁺ braucht zwei Cl⁻, also MgCl₂. Weil sie das Verhältnis der Ionen zeigt, heißt sie Verhältnisformel.','Die kleine Zahl steht hinter dem Ion, das mehrmals vorkommt.','Die Wertigkeit kennst du von den Metallen. Bei diesen Salzen ist sie so groß wie die Ladung des Ions: Magnesium II, Chlor I.','In der Schale lag vor allem Kalk, CaCO₃.','Erfüllt nichts alle Wünsche, überlegst du, was wichtiger ist, und begründest es.'],nach:'<p>Deine Vermutung war: „'+S.esc(VERM)+'“ '+(VERM.indexOf('mehr Chlorid')>=0?'Mira hatte recht.':VERM.indexOf('mehr Magnesium')>=0?'Es ist umgekehrt: Das Magnesium-Ion hat zwei Plus. Dafür braucht es zwei Chlorid-Ionen.':'Eins zu eins passt nur, wenn beide Ladungen gleich groß sind, wie bei NaCl und CaCO₃.')+'</p>'},function(){S.modDone('formel')});
}
var TE={};[1,2,3,4].forEach(function(i){TE['salz'+i]=function(){salz(i)}});TE.schale=schale;TE.paula=paula;TE.waehlen=waehlen;TE.brief=brief;
S.abhier('formel',TE,start,function(v){VERM=v});
};
