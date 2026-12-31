/* Bausteine für Seiten, die in mehreren Kapiteln vorkommen: Vermutung, Merksatz, Paare finden, Reihenfolge, Lückentext, Gleichung ausgleichen, Zahl eingeben.
   Aufruf einmal beim Start mit dem Werkzeugkasten S aus index.html. */
window.ATOM_TEILE=function(S){
'use strict';
var $=S.$,A=S.actions;
function misch(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=a[i];a[i]=a[j];a[j]=x}return a}
S.misch=misch;
// Knopf „Weiter“ zeigen und in den Blick rollen
S.frei=function(){var b=$('sweiter');if(b){b.hidden=false;S.zeig(b)}};
S.gut=function(){S.tone(520,1040,0.2,'triangle',0.1)};
S.nein=function(){S.tone(240,180,0.18,'sine',0.08)};
// Schritte nacheinander: jeder Schritt bekommt die Funktion „weiter“
S.folge=function(liste,ende){var i=0;(function weiter(){if(i>=liste.length){if(ende)ende();return}liste[i++](weiter)})()};
// Seite mit Text und einem Knopf
S.seite=function(o,next){
  S.panel('<div class="eyebrow">'+o.kopf+'</div><h2>'+o.titel+'</h2>'+(o.lead?'<p class="lead">'+o.lead+'</p>':'')+(o.html||'')+'<p class="fb'+(o.ok?' ok':'')+'" id="fb" role="status">'+(o.ok||'')+'</p>'+(o.knopf===false?'':'<button class="btn" type="button" data-act="sweiter" id="sweiter"'+(o.warte?' hidden':'')+'>'+(o.knopf||'Weiter')+'</button>'));
  var seit=Date.now(),mahn=0;A.sweiter=function(){if(o.schreib&&!window.__test&&!mahn&&Date.now()-seit<15000){mahn=1;S.planMsg(o.schreib);return}if(next)next()};
};
// Merksatz als eigene Seite
S.merk=function(o,next){
  if(S.noch(function(){S.merk(o,next)}))return;
  var id=S.G.mid;if(!S.modFertig(id))S.markDone(id);S.amEnde(id);if(S.saved.wo)delete S.saved.wo[id];S.keep();
  S.panel('<div class="eyebrow">'+(o.kopf||'Das hast du herausgefunden')+'</div><h2>'+o.titel+'</h2>'+(o.vor||'')+'<div class="merk"><b>Merk dir</b><ul>'+o.punkte.map(function(p){return '<li>'+p+'</li>'}).join('')+'</ul></div>'+(o.nach||'')+'<p class="dim">Fehlt der Merksatz in deinem Heft? Dann schreib ihn jetzt ab.</p>'+
    '<button class="btn" type="button" data-act="mweiter">'+(S.nochDa()?'Eine Frage noch einmal':o.knopf||'Zurück zur Übersicht')+'</button>');
  A.mweiter=function(){next()};
};
// Vermutung: Es gibt kein Richtig oder Falsch, die Antwort wird später mit dem Ergebnis verglichen
S.vermut=function(o,next){
  S.panel('<div class="eyebrow">'+o.kopf+'</div><h2>'+o.titel+'</h2>'+(o.lead?'<p class="lead">'+o.lead+'</p>':'')+(o.html||'')+(o.frage?'<p><b>'+o.frage+'</b></p>':'')+
    '<div class="answers">'+(window.__test?o.opts.map(function(t,i){return i}):misch(o.opts.map(function(t,i){return i}))).map(function(i){return '<button class="ans" type="button" data-act="vguess" data-i="'+i+'">'+o.opts[i]+'</button>'}).join('')+'</div>');
  A.vguess=function(b){S.tone(440,660,0.12,'triangle',0.06);next(o.opts[+b.getAttribute('data-i')],+b.getAttribute('data-i'))};
};
// Paare finden: links antippen, dann rechts. paare: [[links, rechts, Erklärung bei Fehler], …]
S.paare=function(o,next){
  var r=misch(o.paare.map(function(p,i){return i})),akt=-1,weg=0,fehl=0,n=o.paare.length;
  S.panel('<div class="eyebrow">'+o.kopf+'</div><h2>'+o.titel+'</h2>'+(o.text?'<p>'+o.text+'</p>':'')+'<div class="paare"><div>'+o.paare.map(function(p,i){return '<button type="button" class="pa" data-act="pl" data-i="'+i+'">'+p[0]+'</button>'}).join('')+'</div><div>'+
    r.map(function(i){return '<button type="button" class="pa re" data-act="pr" data-i="'+i+'">'+o.paare[i][1]+'</button>'}).join('')+'</div></div><p class="fb" id="fb" role="status">'+(o.tipp||'')+'</p><button class="btn" type="button" data-act="sweiter" id="sweiter" hidden>Weiter</button>');
  function el(k,i){return document.querySelector('.pa[data-act="'+k+'"][data-i="'+i+'"]')}
  A.pl=function(b){[].forEach.call(document.querySelectorAll('.pa.akt,.paare .falsch'),function(x){x.classList.remove('akt','falsch')});akt=+b.getAttribute('data-i');b.classList.add('akt');S.tone(440,520,0.06,'triangle',0.05)};
  A.pr=function(b){var i=+b.getAttribute('data-i');if(akt<0){S.planMsg('Tippe zuerst links auf ein Feld.');return}
    if(i===akt||o.paare[i][1]===o.paare[akt][1]){var l=el('pl',akt);[l,b].forEach(function(x){x.classList.remove('akt','falsch');x.classList.add('zu');x.disabled=true;x.style.setProperty('--pf',['#86d6ff','#ffd66b','#8fe38a','#ff9a6a','#c9a7ff'][weg%5])});weg++;akt=-1;S.gut();S.planMsg('','');
      if(weg===n){S.awardK(o.key,fehl===0?60:fehl<3?30:10);S.planMsg(o.ok||'Alles richtig zugeordnet.','ok');S.frei()}}
    else{fehl++;S.nein();S.falsch(b);S.merkFehler(o.titel,o.paare[akt][0]+' und '+o.paare[i][1]);S.planMsg('Das passt nicht zusammen. '+(o.paare[akt][2]||''))}};
  A.sweiter=function(){next()};
};
// Reihenfolge antippen. liste: [[Text, Zusatz], …] in richtiger Reihenfolge
S.ordne=function(o,next){
  var r=misch(o.liste.map(function(p,i){return i})),k=0,fehl=0;if(r.every(function(x,i){return x===i}))r.reverse();
  S.panel('<div class="eyebrow">'+o.kopf+'</div><h2>'+o.titel+'</h2>'+(o.text?'<p>'+o.text+'</p>':'')+'<div class="ordne">'+r.map(function(i){return '<button type="button" class="pa" data-act="or" data-i="'+i+'"><u></u><span>'+o.liste[i][0]+(o.liste[i][1]?'<small>'+o.liste[i][1]+'</small>':'')+'</span></button>'}).join('')+'</div><p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="sweiter" id="sweiter" hidden>Weiter</button>');
  // offen: jede Reihenfolge gilt, noch einmal antippen nimmt eine Karte zurück. next bekommt die Wahl.
  var wahl=[];
  A.or=function(b){var i=+b.getAttribute('data-i');
    if(o.offen){var j=wahl.indexOf(i);if(j<0)wahl.push(i);else wahl.splice(j,1);S.tone(400+wahl.length*80,600+wahl.length*90,0.12,'triangle',0.08);
      [].forEach.call(document.querySelectorAll('.ordne .pa'),function(x){var p=wahl.indexOf(+x.getAttribute('data-i'));x.classList.toggle('zu',p>=0);x.querySelector('u').textContent=p<0?'':p+1});
      var voll=wahl.length===o.liste.length;$('sweiter').hidden=!voll;S.planMsg(voll?o.ok:'','ok');if(voll)S.zeig($('sweiter'));return}
    if(i===k){k++;b.disabled=true;b.classList.remove('falsch');b.classList.add('zu');b.querySelector('u').textContent=k;S.tone(400+k*80,600+k*90,0.12,'triangle',0.08);S.planMsg('','');if(k===o.liste.length){S.awardK(o.key,fehl===0?60:fehl<3?30:10);S.planMsg(o.ok,'ok');if(o.sortiert){var or=document.querySelector('.ordne');o.liste.forEach(function(_,j){or.appendChild(or.querySelector('[data-i="'+j+'"]'))})}if(o.sagt)S.sagt(o.sagt[0],o.sagt[1]);S.frei()}}
    else{fehl++;S.nein();S.falsch(b);S.merkFehler(o.titel,b.innerText);S.planMsg(k===0&&o.hilfe0||o.hilfe||'Noch nicht. Überleg noch einmal.')}};
  A.sweiter=function(){next(wahl)};
};
// Lückentext mit Wortleiste: Unter dem Text stehen die Wörter für die aktuelle Lücke. Ein Tipper füllt sie, dann ist die nächste dran.
// satz: Zeichenketten und Listen im Wechsel, der erste Eintrag jeder Liste ist richtig. tipps: je Lücke ein Hinweis. sagt: [Figur, Antwort].
// heft: Die Kinder schreiben ihre Antwort zuerst selbst, der Lückentext ist danach der Vergleich. Mit Merkhilfe steht der wichtigste Satz dabei.
S.heftSeite=function(o,next){o.seit=Date.now();
  S.seite({kopf:o.kopf,titel:o.titel,html:'<p>'+(o.auftrag||'Schreib deine Antwort zuerst ins Heft.')+(S.G.level===1?' <b>Fang mit einem Satz an.</b>':'')+'</p><div class="merk"><b>Benutze diese Wörter</b>'+o.heft+'</div>'+(o.los&&S.G.level<3?'<div class="merk"><b>So kannst du anfangen</b>'+o.los+'</div>':''),knopf:'Meine Antwort steht im Heft'},function(){if(!window.__test&&!o.mahn&&Date.now()-o.seit<15000){o.mahn=1;S.planMsg('Das ging schnell. Schreib wenigstens einen Satz. Gleich vergleichst du ihn.');return}next()});
};
S.satz=function(o,next){
  if(o.heft&&!o.nachHeft){S.heftSeite(o,function(){o.nachHeft=1;S.satz(o,next)});return}
  var L=[],h='',tries=0,akt=0,zu=false;
  // Satzzeichen direkt nach einer Lücke bleiben bei der Lücke
  o.satz.forEach(function(x,k){if(typeof x==='string'){h+=k?x.replace(/^[.,;:!?]/,''):x;return}var n=L.length,z=typeof o.satz[k+1]==='string'&&/^[.,;:!?]/.test(o.satz[k+1])?o.satz[k+1][0]:'';L.push({ok:x[0],w:misch(x),v:'',z:'',raus:[]});h+='<span class="nb"><button type="button" class="lk" data-act="lk" data-i="'+n+'"></button>'+z+'</span>'});
  S.panel('<div class="eyebrow">'+o.kopf+'</div><h2>'+o.titel+'</h2>'+(o.nachHeft?'<p>Füll die Lücken und vergleiche mit deinem Text im Heft.</p>':o.text?'<p>'+o.text+'</p>':'')+'<p class="satz">'+h+'</p><div class="wl" id="wl"></div><p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="ssatz" id="ssatz" hidden>Prüfen</button><button class="btn" type="button" data-act="sweiter" id="sweiter" hidden>Weiter</button>');
  if(window.__test)window.__satz=L.map(function(q){return q.ok});
  function mal(){
    [].forEach.call(document.querySelectorAll('.lk'),function(b,i){var q=L[i];b.textContent=q.v||(i+1);b.className='lk'+(q.v?' voll':'')+(i===akt&&!zu?' an':'')+(q.z?' '+q.z:'');b.setAttribute('aria-label','Lücke '+(i+1)+(q.v?': '+q.v:', noch leer'))});
    $('wl').innerHTML=zu||akt<0?'':'<p>Welches Wort passt in Lücke '+(akt+1)+'?</p><div>'+L[akt].w.map(function(w,i){return '<button type="button" data-act="wl" data-i="'+i+'"'+(L[akt].raus.indexOf(w)>=0?' disabled':'')+'>'+w+'</button>'}).join('')+'</div>';
    if($('ssatz'))$('ssatz').hidden=zu||!L.every(function(q){return q.v&&q.z!=='bad'});
  }
  A.lk=function(b){if(zu)return;var i=+b.getAttribute('data-i');if(L[i].z==='good')return;akt=i;mal()};
  A.wl=function(b){var q=L[akt],n=-1,i,j;q.v=q.w[+b.getAttribute('data-i')];q.z='';S.tone(440+akt*50,560+akt*60,0.08,'triangle',0.07);
    for(i=1;i<=L.length;i++){j=(akt+i)%L.length;if(!L[j].v||L[j].z==='bad'){n=j;break}}akt=n;mal();S.zeig(n<0?$('ssatz'):$('wl'))};
  A.ssatz=function(){var bad=0,erste=-1;L.forEach(function(q,i){if(q.v===q.ok)q.z='good';else{q.z='bad';q.raus.push(q.v);if(erste<0)erste=i;bad++}});
    if(bad){tries++;S.nein();S.merkFehler(o.titel,L[erste].v);akt=erste;mal();var tp=(o.tipps||[])[erste];S.planMsg((bad===1?'Ein Wort passt noch nicht.':bad+' Wörter passen noch nicht.')+(tp?' Tipp zu Lücke '+(erste+1)+': '+tp:' Wähl ein anderes.'));var lb=document.querySelectorAll('.lk')[erste];if(lb&&lb.scrollIntoView)setTimeout(function(){lb.scrollIntoView({block:'nearest'})},420)}
    else{zu=true;mal();S.gut();S.awardK(o.key,tries===0?80:tries===1?40:20);S.planMsg(o.nachHeft?(o.ok||'Stimmt.').replace(/ Schreib (sie|den Text|den Merksatz)( jetzt)? in dein Heft\.$/,'')+' Was fehlt noch in deinem Text? Ergänze es im Heft.':o.ok||'Stimmt. Schreib den Text jetzt in dein Heft.','ok');if(o.sagt)S.sagt(o.sagt[0],o.sagt[1]);S.frei()}};
  A.sweiter=function(){next()};mal();
};
// Sprechblase: Die Figur antwortet auf das, was das Kind geschrieben hat
S.sagt=function(wer,text){var t0=$('panel-body').querySelector('h2');setTimeout(function(){var f=$('fb');if(!f||!document.body.contains(t0))return;f.insertAdjacentHTML('afterend','<div class="sagt"><b>'+wer+' antwortet</b>'+text+'</div>');S.tone(520,390,0.09,'triangle',0.08);setTimeout(function(){S.tone(620,820,0.12,'triangle',0.08)},110);S.zeig($('sweiter')||$('qnext'))},700)};
// Gleichung ausgleichen: Zahlen vor den Formeln ändern, bis links und rechts gleich viele Atome stehen.
// links/rechts: [[Formel, {Element:Anzahl}], …]; loesung: Zahlen von links nach rechts
var TF={Na:'#ffb347',K:'#c9a7ff',Cl:'#a6e06b',H:'#f3efe6',O:'#ff8a80',Ca:'#b8c2d6',Mg:'#9fe0d0',C:'#8a94a6',S:'#ffe36b'};
S.kugeln=function(at){var h='';Object.keys(at).forEach(function(e){for(var i=0;i<at[e];i++)h+='<i style="background:'+(TF[e]||'#ccc')+'">'+e+'</i>'});return '<span class="tk">'+h+'</span>'};
S.bilanz=function(o,next){
  var alle=o.links.concat(o.rechts),nl=o.links.length,c=alle.map(function(){return 1}),fertig=false,tries=0,els=[];
  alle.forEach(function(t){Object.keys(t[1]).forEach(function(e){if(els.indexOf(e)<0)els.push(e)})});
  function summe(von,bis,e){var s=0;for(var i=von;i<bis;i++)s+=c[i]*(alle[i][1][e]||0);return s}
  function term(t,i){var m='';for(var k=0;k<c[i];k++)m+=S.kugeln(t[1]);return '<div class="gt"><div class="gz2"><button type="button" data-act="gz" data-i="'+i+'" data-d="-1" aria-label="weniger '+t[0]+'">−</button><b>'+c[i]+'</b><button type="button" data-act="gz" data-i="'+i+'" data-d="1" aria-label="mehr '+t[0]+'">+</button></div><strong>'+t[0]+'</strong><div class="gk">'+m+'</div></div>'}
  function mal(){$('gl-b').innerHTML='<div class="gs">'+o.links.map(function(t,i){return term(t,i)}).join('<em>+</em>')+'</div><div class="gp">→</div><div class="gs">'+o.rechts.map(function(t,i){return term(t,nl+i)}).join('<em>+</em>')+'</div>';
    var ok=true;$('gl-t').innerHTML=els.map(function(e){var a=summe(0,nl,e),b=summe(nl,alle.length,e);if(a!==b)ok=false;return '<span class="'+(a===b?'ok':'')+'"><i style="background:'+(TF[e]||'#ccc')+'">'+e+'</i>links '+a+' · rechts '+b+'</span>'}).join('');
    if(ok&&!fertig){var min=c.every(function(x,i){return x===o.loesung[i]});if(min){fertig=true;S.gut();S.awardK(o.key,tries<14?80:40);S.planMsg(o.ok,'ok');S.frei();[].forEach.call(document.querySelectorAll('.gz2 button'),function(b){b.disabled=true})}else S.planMsg('Es stimmt schon. Geht es auch mit kleineren Zahlen?')}else if(!ok)S.planMsg('','')}
  S.panel('<div class="eyebrow">'+o.kopf+'</div><h2>'+o.titel+'</h2><p>'+(o.text||'Ändere die Zahlen vor den Formeln, bis links und rechts gleich viele Atome stehen. Die Formeln selbst bleiben.')+'</p><div class="gleich" id="gl-b"></div><div class="gtab" id="gl-t"></div><p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="sweiter" id="sweiter" hidden>Weiter</button>');
  A.gz=function(b){if(fertig)return;var i=+b.getAttribute('data-i');c[i]=S.clamp(c[i]+ +b.getAttribute('data-d'),1,6);tries++;S.tone(380+c[i]*50,460+c[i]*50,0.06,'triangle',0.05);mal()};
  A.sweiter=function(){next()};mal();
};
// Zahl eingeben. erg: richtiger Wert, tol: erlaubte Abweichung als Anteil, fehler: [[Wert, Hinweis], …] für typische Fehler
S.zahl=function(o,next){
  var tries=0;
  S.panel('<div class="eyebrow">'+o.kopf+'</div><h2>'+o.titel+'</h2>'+(o.text?'<p>'+o.text+'</p>':'')+(o.html||'')+'<div class="zahlin"><input type="text" id="z-in" inputmode="decimal" autocomplete="off" aria-label="Ergebnis" maxlength="14"><span>'+(o.einheit||'')+'</span></div><p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="zpr" id="zpr">Prüfen</button><button class="btn ghost" type="button" data-act="zloes" id="zloes" hidden>Rechenweg zeigen</button><button class="btn" type="button" data-act="sweiter" id="sweiter" hidden>Weiter</button>');
  function fertig(msg){$('z-in').disabled=true;$('zpr').hidden=true;$('zloes').hidden=true;S.frei();S.planMsg(msg,'ok')}
  A.zpr=function(){var s=$('z-in').value.replace(/\s/g,''),ein=(o.einheit||'').replace(/\s/g,''),v;if(ein&&s.length>ein.length&&s.slice(-ein.length).toLowerCase()===ein.toLowerCase())s=s.slice(0,-ein.length);
    if(/^[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(s))s=s.replace(/\./g,'');s=s.replace(',','.');v=/^\d*\.?\d+$/.test(s)?parseFloat(s):NaN;if(isNaN(v)){S.planMsg(s?'Schreib nur eine Zahl, zum Beispiel 0,5. Die Einheit steht schon daneben.':'Gib eine Zahl ein.');return}
    if(Math.abs(v-o.erg)<=Math.abs(o.erg)*(o.tol||0.001)+1e-12){S.gut();S.awardK(o.key,[80,40][tries]||20);fertig(o.ok);return}
    tries++;S.nein();S.merkFehler(o.titel,$('z-in').value);var hin='';(o.fehler||[]).forEach(function(f){if(Math.abs(v-f[0])<=Math.abs(f[0])*0.02+1e-12)hin=f[1]});S.planMsg('Noch nicht. '+(hin||o.hilfe||''));if(tries>=2)$('zloes').hidden=false};
  A.zloes=function(){S.awardK(o.key,5);fertig(o.weg)};
  A.sweiter=function(){next()};
  $('z-in').addEventListener('keydown',function(e){if(e.key==='Enter'&&!$('zpr').hidden)A.zpr()});
};
// Karten in Töpfe sortieren, eine nach der anderen. karten: [[Text, Topfnummer, Hinweis bei Fehler], …]
S.sortiere=function(o,next){
  var q=misch(o.karten),n=q.length,fehl=0,wart=0;
  function zeig(){if(!q.length){S.awardK(o.key,fehl===0?80:fehl<3?40:20);S.panel('<div class="eyebrow">'+o.kopf+'</div><h2>'+o.titel+'</h2><p class="fb ok" id="fb">'+o.ok+'</p><button class="btn" type="button" data-act="sweiter">Weiter</button>');A.sweiter=function(){next()};return}
    S.panel('<div class="eyebrow">'+o.kopf+' · noch '+q.length+'</div><h2>'+o.titel+'</h2>'+(o.text?'<p>'+o.text+'</p>':'')+'<div class="zettel"><b>'+q[0][0]+'</b></div><div class="toepfe" style="grid-template-columns:repeat('+(o.toepfe.length>3?2:o.toepfe.length)+',1fr)">'+o.toepfe.map(function(x,i){return '<button type="button" class="btn ghost" data-act="topf" data-i="'+i+'">'+x+'</button>'}).join('')+'</div><p class="fb" id="fb" role="status"></p>')}
  A.topf=function(b){if(Date.now()<wart)return;var i=+b.getAttribute('data-i');
    if(i===q[0][1]){S.gut();b.classList.add('richtig');wart=Date.now()+420;setTimeout(function(){q.shift();zeig()},380)}
    else{fehl++;S.nein();S.falsch(b);S.merkFehler(o.titel,q[0][0]+': '+o.toepfe[i]);S.planMsg('Das passt nicht. '+(q[0][2]||''));wart=Date.now()+900}};
  zeig();
};
// Merker: Wer mitten im Baustein aufhört, kann beim nächsten Mal an derselben Stelle weitermachen.
// S.marke am Anfang jedes Teils aufrufen, S.abhier beim Start des Bausteins. teile: {name:Funktion} in der richtigen Reihenfolge
S.marke=function(id,name,v){var w=S.saved.wo=S.saved.wo||{};w[id]={n:name,v:v||''};S.keep()};
S.abhier=function(id,teile,start,holen){
  var m=(S.saved.wo||{})[id],k=Object.keys(teile),i=m?k.indexOf(m.n):-1;
  if(i<0){start();return}
  S.panel('<div class="eyebrow">Willkommen zurück</div><h2>Weitermachen, wo du aufgehört hast?</h2><p>Du hast schon '+(i+1)+' von '+(k.length+1)+' Teilen geschafft.</p><button class="btn" type="button" data-act="abw">Weitermachen</button><button class="btn ghost" type="button" data-act="abv">Von vorn beginnen</button>');
  A.abw=function(){if(holen)holen(m.v);teile[m.n]()};A.abv=function(){delete S.saved.wo[id];S.fehlerNull(id);S.keep();start()};
};
// Ladung bestimmen (auto: Zeit in ms bis zur nächsten Aufgabe): q: {n:Name, p:Protonen, e:Elektronen, ok:'1+', key, text, hilfe}, wahl: Liste der Knöpfe
S.ladung=function(q,next){
  var fehl=0,W=q.wahl||['2−','1−','0','1+','2+'];
  S.panel('<div class="eyebrow">'+(q.kopf||'Zähl nach')+'</div><h2>'+(q.titel||'Welche Ladung hat das '+q.n+'-Teilchen jetzt?')+'</h2>'+(q.text?'<p>'+q.text+'</p>':'')+(q.p?'<div class="facts"><div><b>'+q.p+'</b>Protonen (plus)</div><div><b>'+q.e+'</b>Elektronen (minus)</div></div>':'')+'<div class="toepfe lad" style="grid-template-columns:repeat('+W.length+',1fr)">'+W.map(function(w){return '<button type="button" class="btn ghost" data-act="lad" data-w="'+w+'">'+w+'</button>'}).join('')+'</div><p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="sweiter" id="sweiter" hidden>Weiter</button>');
  A.lad=function(b){if(!$('sweiter').hidden||document.querySelector('.lad .richtig'))return;if(b.getAttribute('data-w')===q.ok){S.gut();b.classList.add('richtig');S.awardK(q.key,[30,15][fehl]||5);S.planMsg(q.gut,'ok');if(q.zeig)q.zeig();if(q.auto)setTimeout(function(){if(document.body.contains(b))next()},q.auto);else S.frei()}
    else{fehl++;S.nein();S.falsch(b);S.merkFehler('Ladung von '+q.n,b.getAttribute('data-w'));S.planMsg(q.hilfe||('Zähl nach: '+q.p+' Plusladungen und '+q.e+' Minusladungen. Was bleibt übrig?'))}};
  A.sweiter=function(){next()};
};
S.falsch=function(x){if(!x)return;x.classList.remove('falsch');void x.offsetWidth;x.classList.add('falsch');
  var k=x.closest('.paare,.ordne,.toepfe');if(!k)return;k.classList.add('sperre');clearTimeout(k.sp);k.sp=setTimeout(function(){k.classList.remove('sperre')},1500)};
};
