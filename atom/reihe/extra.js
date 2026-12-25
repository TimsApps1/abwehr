/* Drei Helfer rund um die Bausteine: Vorlesen, Wörterbuch (auch zu zweit) und Aufwärmen mit Fragen zu früheren Themen. */
window.ATOM_EXTRA=function(S){
'use strict';
var $=S.$,A=S.actions,G=S.G,saved=S.saved;
/* ----- Vorlesen: liest die linke Seite vor, der Knopf stoppt es wieder ----- */
var HOCH='⁰¹²³⁴⁵⁶⁷⁸⁹',TIEF='₀₁₂₃₄₅₆₇₈₉',liest=false;
function sprich(s){
  return s.replace(/10([⁰¹²³⁴-⁹]+)/g,function(a,b){return '10 hoch '+b.split('').map(function(c){return HOCH.indexOf(c)}).join('')})
    .replace(/([²³])?⁺/g,function(a,b){return (b?' '+{'²':'zwei','³':'drei'}[b]:'')+' plus '}).replace(/([²³])?⁻/g,function(a,b){return (b?' '+{'²':'zwei','³':'drei'}[b]:'')+' minus '})
    .replace(/[₀-₉]/g,function(c){return ' '+TIEF.indexOf(c)+' '}).replace(/(\d)\s*·\s*(\d)/g,'$1 mal $2').replace(/·/g,', ').replace(/\|/g,', ').replace(/→/g,' wird zu ').replace(/−/g,' minus ').replace(/\b(\d+)([+-])(?=\s|$)/g,function(a,b,c){return b+(c==='+'?' plus':' minus')}).replace(/\sg\/mol/g,' Gramm pro Mol').replace(/\bmg\b/g,'Milligramm').replace(/\bmA\b/g,'Milliampere');
}
function zeilen(){
  var t,aus={},leer=$('panel-body').querySelectorAll('.lk:not(.voll)');[].forEach.call(leer,function(b){b.setAttribute('data-t',b.textContent);b.textContent=' Lücke '+b.textContent+' '});t=$('panel-body').innerText;[].forEach.call(leer,function(b){b.textContent=b.getAttribute('data-t')});
  [].forEach.call($('panel-body').querySelectorAll('.btn:not(.ghost)'),function(b){aus[b.innerText.trim()]=1});
  return t.split('\n').map(function(z){return z.replace(/\t/g,', ').trim()}).filter(function(z){return z&&!aus[z]&&z.indexOf('Wörter nachschlagen')!==0});
}
function knopf(){var b=$('b-lies');if(b){b.classList.toggle('an',liest);b.setAttribute('aria-pressed',liest);b.lastChild.textContent=liest?'Stopp':'Vorlesen'}}
S.still=function(){if(!liest)return;liest=false;try{speechSynthesis.cancel()}catch(e){}knopf()};
function lies(){
  if(liest){S.still();return}
  if(!('speechSynthesis' in window)){S.toast('Dieser Browser kann nicht vorlesen.',2500);return}
  var l=zeilen(),v=speechSynthesis.getVoices().filter(function(x){return /^de/i.test(x.lang)})[0];if(!l.length)return;speechSynthesis.cancel();liest=true;knopf();
  l.forEach(function(z,i){var u=new SpeechSynthesisUtterance(sprich(z));u.lang='de-DE';u.rate=0.95;if(v)u.voice=v;if(i===l.length-1)u.onend=u.onerror=function(){liest=false;knopf()};speechSynthesis.speak(u)});
}
$('b-lies').addEventListener('click',lies);window.addEventListener('pagehide',S.still);
/* ----- Wörterbuch: ein Wort erscheint, sobald der passende Baustein geschafft ist ----- */
function worte(){return window.ATOM_WORTE.filter(function(w){return S.modFertig(w[2])&&(!w[3]||S.profiAn())})}
function ein(w){return w[0].split('|')[0]}
function mehr(w){return w[0].split('|')[1]||''}
S.worteZahl=function(){return worte().length};
function buch(){
  var W=worte(),M={};window.ATOM_MODS.forEach(function(m){M[m.id]=m.k});G.phase='mod';G.modul='Wörterbuch';S.hud();
  var h='<div class="eyebrow">Wörterbuch</div><h2>'+(W.length?'Diese '+W.length+' Wörter kennst du schon':'Hier sammelst du neue Wörter')+'</h2>'+(W.length?'<p>Tippe auf ein Wort, dann siehst du die Erklärung.</p><button class="btn" type="button" data-act="wzwei">Zu zweit üben</button>':'<p>Mit jedem geschafften Baustein kommen neue Fachwörter dazu.</p>');
  window.ATOM_KAPITEL.forEach(function(n,k){if(!k)return;var l=W.filter(function(w){return M[w[2]]===k});if(l.length)h+='<h3 class="wk">'+n+'</h3><div class="worte">'+l.map(function(w){return '<details class="wort"><summary>'+ein(w)+'</summary><p>'+(mehr(w)?'<small>Mehrzahl: '+mehr(w)+'</small>':'')+w[1]+'</p></details>'}).join('')+'</div>'});
  S.panel(h+'<button class="btn ghost" type="button" data-act="wzu">Zurück zur Übersicht</button>');A.wzu=S.hub;A.wzwei=zwei;
}
function zwei(){
  var l=S.misch(worte()).slice(0,5),i=0,gut=0;
  (function karte(){
    if(i>=l.length){S.panel('<div class="eyebrow">Zu zweit üben</div><h2>'+(gut===l.length?'Alle '+l.length+' Wörter erklärt!':gut+' von '+l.length+' haben geklappt')+'</h2><p>'+(gut===l.length?'Stark. Jetzt tauscht die Rollen.':'Die anderen seht ihr euch im Wörterbuch noch einmal an.')+'</p><button class="btn" type="button" data-act="wzwei">Rollen tauschen, neue Runde</button><button class="btn ghost" type="button" data-act="wbuch">Zum Wörterbuch</button>');A.wzwei=zwei;A.wbuch=buch;if(gut===l.length)S.gut();return}
    var w=l[i];S.panel('<div class="eyebrow">Zu zweit üben · Wort '+(i+1)+' von '+l.length+'</div><h2 class="grosswort">'+ein(w)+'</h2><p>Erklär das Wort deinem Nachbarn in einem ganzen Satz. Danach deckt ihr auf und vergleicht.</p><p class="dim">So kannst du anfangen: „… ist ein Stoff, der …“ „… ist ein Teilchen, das …“ „… entsteht, wenn …“ „… braucht man, um …“</p><div id="w-auf"><button class="btn" type="button" data-act="wauf">Aufdecken</button></div>');
    A.wauf=function(){$('w-auf').innerHTML='<div class="merk"><b>'+ein(w)+'</b>'+w[1]+'</div><div class="toepfe" style="grid-template-columns:1fr 1fr;margin-top:14px"><button class="btn ghost" type="button" data-act="wn" data-g="1">Hat geklappt</button><button class="btn ghost" type="button" data-act="wn" data-g="0">Noch nicht ganz</button></div>'};
    A.wn=function(b){gut+=+b.getAttribute('data-g');i++;karte()};
  })();
}
A.wbuch=buch;A.wzwei=zwei;
// Worthilfe unter Erklärseiten und Versuchen: zeigt die Fachwörter, die auf dieser Seite stehen. Bei Fragen und Prüfungen bleibt sie weg, sie würde sonst antworten.
var SUCH=window.ATOM_WORTE.map(function(w){var f=w[0].split('|').filter(Boolean).map(function(x){return x.replace(/^(der|die|das) /,'')});if(/^destillierte/.test(f[0]))f=['destilliertes Wasser','destillierte Wasser','destilliertem Wasser','destillierten Wasser'];return {w:w,r:new RegExp('(^|[^A-Za-zÄÖÜäöüß])('+f.join('|')+')(?![a-zäöüß])')}});
S.wseite=function(){
  if({start:1,hub:1,round:1,done:1,end:1}[G.phase]||G.modul==='Wörterbuch'||G.modul==='Speicher-Code'||G.mid==='fit'||G.mid==='pruefung'||!$('panel-body').querySelector('h2')||$('panel-body').querySelector('.answers,.satz,.paare,.ordne,.merk ul,.zahlin'))return;
  var t=$('panel-body').textContent,l=SUCH.filter(function(s){return (!s.w[3]||S.profiAn())&&!(s.w[4]&&s.w[4].indexOf(G.mid)>=0)}).map(function(s){return {w:s.w,i:t.search(s.r)}}).filter(function(s){return s.i>=0}).sort(function(a,b){return a.i-b.i}).slice(0,5);
  if(!l.length)return;
  $('panel-body').insertAdjacentHTML('beforeend','<details class="wseite"><summary>Wörter nachschlagen: '+l.map(function(s){return ein(s.w).replace(/^das destillierte /,'destilliertes ').replace(/^(der|die|das) /,'')}).join(', ')+'</summary><dl>'+l.map(function(s){return '<dt>'+ein(s.w)+(mehr(s.w)?', '+mehr(s.w):'')+'</dt><dd>'+s.w[1]+'</dd>'}).join('')+'</dl></details>');
};
/* ----- Fragenrunden aus den Aufgaben der Klassenrunde: Aufwärmen und Üben für die Meisterprüfung ----- */
function kurs(){return G.kurs||(S.profiAn()?'E':'G')}
// l: Aufgaben, o: {kopf, ende:fn(Zahl der richtigen, Liste der falschen)}
function runde(l,o){
  var i=0,gut=0,falsch=[];
  (function frage(){
    if(i>=l.length){o.ende(gut,falsch);return}
    var t=l[i],q=S.misch([0,1,2]),fertig=false;
    S.panel('<div class="eyebrow">'+o.kopf+' · Frage&nbsp;'+(i+1)+'&nbsp;von&nbsp;'+l.length+'</div><h2>'+t.text+'</h2><div class="answers">'+q.map(function(x){return '<button class="ans" type="button" data-act="wa" data-i="'+x+'">'+t.opts[x]+'</button>'}).join('')+'</div><p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="sweiter" id="sweiter" hidden>Weiter</button>');
    A.wa=function(b){if(fertig)return;fertig=true;var x=+b.getAttribute('data-i');[].forEach.call(document.querySelectorAll('.ans'),function(e){e.disabled=true;if(e.getAttribute('data-i')==='0')e.classList.add('right')});
      if(x===0){gut++;S.gut();S.planMsg('Richtig. '+t.warum,'ok')}else{falsch.push(t.id);b.classList.add('wrong');S.nein();S.merkFehler(t.text,t.opts[x]);S.planMsg((t.fehl[x-1]||'')+' '+t.warum)}S.frei()};
    A.sweiter=function(){i++;frage()};
  })();
}
/* Aufwärmen: einmal am Tag drei Fragen zu Themen, die das Kind schon geschafft hat */
function vorrat(){
  var k=kurs();return (window.ATOM_TASKS||[]).filter(function(t){return t.typ==='wahl'&&(!t.nv||t.nv===k)&&S.modFertig(window.ATOM_VON(t))});
}
S.warmDa=function(){return saved.warm!==S.today()&&(saved.days||[]).length>1&&vorrat().length>=6};
// Zuerst eine Frage, die beim letzten Mal falsch war. Dann Themen, die in der Meisterprüfung wackeln, und Themen, die lange nicht dran waren.
function warm(){
  var war=saved.wq||[],wf=saved.wf=saved.wf||[],wz=saved.wz=saved.wz||{},v=S.misch(vorrat()),TH=window.ATOM_THEMA,l=[],th={},tag=Math.floor(Date.now()/864e5);
  function rang(t){var f=(saved.fit||{})[TH(t)];return (f===0?0:f===1?1:2)*1e6+(wz[TH(t)]||0)}
  function dazu(t){if(l.length<3&&l.indexOf(t)<0){l.push(t);th[TH(t)]=1}}
  var alt=v.filter(function(t){return wf.indexOf(t.id)>=0})[0];if(alt)dazu(alt);
  var n=v.filter(function(t){return war.indexOf(t.id)<0});if(n.length<3)n=v;n=n.map(function(t,i){return {t:t,r:rang(t),i:i}}).sort(function(a,b){return a.r-b.r||a.i-b.i}).map(function(x){return x.t});
  n.forEach(function(t){if(!th[TH(t)])dazu(t)});n.forEach(dazu);
  l.forEach(function(t){wz[TH(t)]=tag});saved.wq=war.concat(l.map(function(t){return t.id})).slice(-18);S.keep();G.phase='mod';G.modul='Aufwärmen';S.hud();
  runde(l,{kopf:'Aufwärmen',ende:function(gut,falsch){
    saved.warm=S.today();
    saved.wf=wf.filter(function(id){return !l.some(function(t){return t.id===id})}).concat(falsch).slice(-12);S.keep();
    S.awardK('warm-'+saved.warm,gut*10);S.panel('<div class="eyebrow">Aufwärmen</div><h2>'+['Kalt gestartet','Schon warm','Gut in Fahrt','Auf Betriebstemperatur!'][gut]+'</h2><p>'+gut+' von 3 richtig'+(gut?', das gibt '+gut*10+' Punkte':'')+'. '+(falsch.length?'Was heute nicht gestimmt hat, kommt beim nächsten Mal noch einmal.':'Am nächsten Spieltag warten drei neue Fragen.')+'</p><button class="btn" type="button" data-act="wmz">Zur Übersicht</button>');A.wmz=S.hub}});
}
A.warm=warm;
/* Feuerprobe: Fragen aus allen geschafften Bausteinen, bis zur ersten falschen Antwort */
function feuer(){
  var l=S.misch(vorrat()),n=0,alt=saved.feuer||0;G.phase='mod';G.mid='';G.modul='Feuerprobe';S.hud();
  function ende(t){var neu=n>alt;if(neu)saved.feuer=n;if(t)saved.wf=(saved.wf||[]).filter(function(x){return x!==t.id}).concat(t.id).slice(-12);S.keep();if(n)S.awardK('feuer',Math.min(120,n*6));if(neu&&n>2)S.fxForge();
    S.panel('<div class="eyebrow">Feuerprobe</div><h2>'+(n?(n===1?'1 Frage':n+' Fragen')+' ohne Fehler':'Die erste war eine harte Nuss')+'</h2>'+(neu?'<p class="fb ok">Neuer Rekord!</p>':alt?'<p>Dein Rekord: '+alt+'</p>':'')+(t?'<div class="merk"><b>Hier war Schluss</b>'+t.text+'<br>Richtig ist: '+t.opts[0]+'<br>'+t.warum+'</div><p class="dim">Die Frage kommt beim Aufwärmen wieder.</p>':'<p>Du hast alle Fragen geschafft, die es für dich gibt.</p>')+'<button class="btn" type="button" data-act="feuer">Noch einmal</button><button class="btn ghost" type="button" data-act="wmz">Zur Übersicht</button>');A.wmz=S.hub}
  (function frage(){
    if(n>=l.length){ende(null);return}var t=l[n],q=S.misch([0,1,2]),zu=false;
    S.panel('<div class="eyebrow">Feuerprobe · Serie '+n+(alt?' · Rekord '+alt:'')+'</div><h2>'+t.text+'</h2><div class="answers">'+q.map(function(x){return '<button class="ans" type="button" data-act="wa" data-i="'+x+'">'+t.opts[x]+'</button>'}).join('')+'</div>'+(n===0?'<p class="dim">Was hier schiefgeht, siehst nur du.</p>':'')+'<p class="fb" id="fb" role="status"></p>');
    A.wa=function(b){if(zu)return;zu=true;var x=+b.getAttribute('data-i');if(x===0){n++;b.classList.add('right');S.tone(330*Math.pow(1.06,Math.min(n,20)),495*Math.pow(1.06,Math.min(n,20)),0.16,'triangle',0.1);setTimeout(frage,650)}
      else{b.classList.add('wrong');S.tone(220,70,0.6,'sawtooth',0.1);setTimeout(function(){ende(t)},900)}};
  })();
}
A.feuer=feuer;
// Üben für die Meisterprüfung: bis zu 5 Fragen zu einem Thema, zuerst solche, die noch nicht dran waren. ende(richtig, Zahl der Fragen)
S.ueben=function(th,name,ende){
  var k=kurs(),war=saved.uq||[],v=S.misch((window.ATOM_TASKS||[]).filter(function(t){return t.typ==='wahl'&&(!t.nv||t.nv===k)&&window.ATOM_THEMA(t)===th})),l=v.filter(function(t){return war.indexOf(t.id)<0}).concat(v.filter(function(t){return war.indexOf(t.id)>=0})).slice(0,5);
  saved.uq=war.filter(function(id){return !l.some(function(t){return t.id===id})}).concat(l.map(function(t){return t.id})).slice(-40);S.keep();
  runde(l,{kopf:'Üben · '+name,ende:function(gut,falsch){ende(gut,l.length,falsch)}});
};
// Für die Übersicht: Karte oben, Verweis unten
S.extraOben=function(){return S.warmDa()?'<button class="warmk" type="button" data-act="warm"><b>Aufwärmen</b><span>3 Fragen von früher, bis zu 30 Punkte</span><i>Los</i></button>':''};
S.feuerDa=function(){return vorrat().length>=10};
S.extraUnten=function(){var n=worte().length;return '<button class="link" type="button" data-act="wbuch">Wörterbuch'+(n?' ('+n+')':'')+'</button>'+(S.feuerDa()?'<button class="link" type="button" data-act="feuer">Feuerprobe'+(saved.feuer?' (Rekord '+saved.feuer+')':'')+'</button>':'')};
};
