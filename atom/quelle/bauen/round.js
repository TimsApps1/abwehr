/* ---------- Verlauf für die Belohnungen ---------- */
// Gezählt wird ein Spieltag nur, wenn das Kind an diesem Tag mindestens eine Aufgabe richtig gelöst hat.
function today(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function dayMark(){var t=today(),d=saved.days||[];if(d.indexOf(t)<0){d.push(t);saved.days=d.slice(-30);store('atomschmiede-w1',saved);return true}return false}
var lastSc=null;
setInterval(function(){
  if(G.phase==='start')return;var ch=false;
  if(lastSc!==null&&G.score>lastSc)ch=dayMark()||ch;lastSc=G.score;
  var seen=saved.winSeen||{},w=saved.wins||[],dn=saved.done||{};
  Object.keys(dn).forEach(function(k){if(!seen[k]){seen[k]=1;w.push({t:Date.now(),m:k});ch=true}});
  saved.winSeen=seen;saved.wins=w.slice(-12);
  if(ch){store('atomschmiede-w1',saved);if(room)push(false).catch(function(){})}
},3000);

/* ---------- Klassenrunde ---------- */
// Die Lehrkraft startet eine Runde. Alle Geräte zeigen dieselbe Aufgabe. Jedes Kind gibt genau einmal ab.
// Es zählt nur, ob die Lösung stimmt. Tempo bringt keine Punkte.
var TASKS={};(window.ATOM_TASKS||[]).forEach(function(t){TASKS[t.id]=t});
var RD=saved.rd||{id:0},rdView='',rdFail=0,rdAuto=null,pollN=0,pollOk=0;
G.open={};   // mit Spielcode: erst einmal alles gesperrt, bis der Raum sagt, was frei ist
function rdKeep(){saved.rd=RD;keep()}
function rdSync(){if(!RD.dirty||!room)return;var was=RD.id+':'+RD.sent;push(false).then(function(){if(was!==RD.id+':'+RD.sent)return;RD.dirty=false;rdKeep();var w=$('rd-wait');if(w){w.textContent='Abgegeben ✓'}},function(){})}
function pollMeta(){
  if(!room){if(G.phase!=='start'&&G.open&&!Object.keys(G.open).length){G.open=null;if(G.phase==='hub')hub()}return}   // ohne Spielcode ist alles frei
  if(document.hidden)return;rdSync();
  var seq=++pollN;
  NET.getMeta(room).then(function(m){if(seq<pollOk)return;pollOk=seq;rdFail=0;var n=$('rd-net');if(n)n.hidden=true;
    if(m){G.kurs=m.kurs||'';var op=m.open===undefined?null:(m.open||{});if(JSON.stringify(op)!==JSON.stringify(G.open)){G.open=op;if(G.phase==='hub')hub()}}
    onRound(m&&m.r?m.r:null)},function(){rdFail++;var n=$('rd-net');if(n&&rdFail>=2)n.hidden=false})}
setInterval(pollMeta,2000);
// Hat die Verbindung beim Start nicht geklappt, versucht das Spiel es alle 10 Sekunden wieder
var PEND='';
setInterval(function(){if(room||!PEND||G.phase==='start'||document.hidden)return;var c=PEND;
  NET.join().then(function(){return NET.roomExists(c)}).then(function(ok){if(!ok||room)return;PEND='';room=c;roomBest=saved.roomBest||0;G.open={};toast('Verbunden mit deiner Klasse');push(false).catch(function(){});pollMeta()},function(){})},10000);
function onRound(r){
  if(!r){if(G.phase==='round'){RD.active=false;rdKeep();rdLeave()}return}
  if(r.id!==RD.id){RD={id:r.id,sent:-1,n:0,c:0,p:0,shown:0,lastOk:false,a:'',active:true,left:false,dirty:false};rdKeep();rdView=''}
  if(RD.left)return;
  var v=r.id+':'+r.k+':'+r.st+':'+(RD.sent>=r.k);
  if(v===rdView)return;rdView=v;RD.active=true;rdShow(r);
}
function rdHead(r){return '<div class="eyebrow">Klassenrunde · Aufgabe '+(r.k+1)+' von '+r.tasks.length+'</div>'}
function rdFoot(){return '<p class="fb no" id="rd-net" hidden>Keine Verbindung. Prüf dein WLAN oder melde dich bei deiner Lehrkraft.</p>'}
function rdShow(r){
  var t=TASKS[r.tasks[r.k]];if(G.phase!=='round')RD_PREV=G.phase;if(GF)goldOff();$('stage').classList.remove('isoon');G.phase='round';$('album').hidden=true;$('h-auftrag').textContent='Klassenrunde';$('h-score').textContent=RD.shown||0;
  if(r.st==='end'){rdEnd(r);return}
  if(!t){setMode('idle');panel(rdHead(r)+'<h2>Diese Aufgabe kennt dein Gerät noch nicht.</h2><p>Lade die Seite neu.</p>');return}
  // Wer beim Auflösen noch baut oder gewählt hat, dessen Stand zählt als abgegeben
  if(r.st==='a'){if(RD.sent<r.k&&rdAuto&&rdAuto.k===r.k){var x=rdAuto.f();if(x){rdMark(r,x[0],x[1]);rdSync()}}rdAuto=null;rdSolve(r,t);return}
  rdAuto=null;if(RD.sent>=r.k){rdWait(r);return}
  tone(440,880,0.18,'triangle',0.09);
  if(t.typ==='bau'){rdBuild(r,t)}else{rdPick(r,t)}
}
function rdBuild(r,t){
  P={p:t.start?t.z:1,s:t.start?t.start.slice():[0,0,0,0],tries:0,tip:false,tipUsed:false,shown:false};var armT=0;
  panel(rdHead(r)+'<h2>'+t.text+'</h2><div class="group"><h3>Dein Atom</h3><p class="live" id="p-live"></p><p class="live" id="s-live"></p></div>'+
    ((r.kurs==='G'||(!r.kurs&&G.level===1))?'<div class="merk"><b>Merkhilfe</b>'+RULES+'</div>':'')+
    '<p class="dim">Du kannst nur einmal abgeben. Prüf dein Atom vorher in Ruhe. Tempo bringt keine Punkte.</p>'+
    '<button class="btn" type="button" data-act="rsend" id="rsend">Abgeben</button>'+rdFoot());
  setMode('plan');setAtom(P.p,EL[P.p][2],P.s.slice());tray(['p','e']);ringsOn(true);
  onTray=function(k,d){if(k!=='p')return;var v=clamp(P.p+d,1,20);if(v===P.p)return;
    P.p=v;A.p=v;A.n=EL[v][2];if(T)buildNucleus(false);pulseT=now();tone(d>0?300:240,d>0?430:180,0.08,'triangle',0.07);planShow()};
  // Abgeben braucht zwei Tipper, damit niemand aus Versehen abgibt
  actions.rsend=function(b){var n=Date.now();
    if(!armT||n-armT>6000){armT=n;b.textContent='Wirklich abgeben? Noch einmal tippen';b.classList.add('armed');setTimeout(function(){if(Date.now()-armT>=6000&&document.body.contains(b)){armT=0;b.textContent='Abgeben';b.classList.remove('armed')}},6100);return}
    if(n-armT<600)return;
    rdSent(r,P.p===t.z&&P.s.join()===fill(t.z).join(),P.p+':'+P.s.join(','))};
  rdAuto={k:r.k,f:function(){return [P.p===t.z&&P.s.join()===fill(t.z).join(),P.p+':'+P.s.join(',')]}};
  planShow();
}
function rdPick(r,t){
  setMode('idle');setAtom(2,2,[2,0,0,0]);$('stage').classList.add('isoon');var sel=-1,o=window.ATOM_ORDER(r.id,r.k),h=rdHead(r)+'<h2>'+t.text+'</h2><div class="answers">';
  for(var j=0;j<3;j++){h+='<button class="ans" type="button" data-act="rpick" data-i="'+o[j]+'">'+t.opts[o[j]]+'</button>'}
  panel(h+'</div><p class="dim">Wähle eine Antwort. Du kannst nur einmal abgeben.</p><button class="btn" type="button" data-act="rsend" id="rsend" disabled>Abgeben</button>'+rdFoot());
  actions.rpick=function(b){sel=parseInt(b.getAttribute('data-i'),10);[].forEach.call(document.querySelectorAll('.ans'),function(x){x.classList.toggle('sel',x===b)});$('rsend').disabled=false};
  actions.rsend=function(){if(sel<0)return;rdSent(r,sel===0,String(sel))};
  rdAuto={k:r.k,f:function(){return sel<0?null:[sel===0,String(sel)]}};
}
function rdMark(r,ok,a){RD.sent=r.k;RD.n++;RD.lastOk=ok;RD.a=a;if(ok){RD.c++;RD.p+=100;dayMark()}RD.dirty=true;rdKeep()}
function rdSent(r,ok,a){
  rdAuto=null;rdMark(r,ok,a);tone(520,700,0.12,'triangle',0.08);rdView=r.id+':'+r.k+':'+r.st+':true';rdWait(r);rdSync();
}
function rdWait(r){setMode('idle');panel(rdHead(r)+'<h2 id="rd-wait">'+(RD.dirty?'Wird gesendet …':'Abgegeben ✓')+'</h2><p class="lead">Gleich siehst du die Lösung. Schau nach vorn.</p>'+rdFoot())}
// Sagt dem Kind, was an seiner eigenen Antwort nicht gestimmt hat
function rdMine(t){
  if(t.typ==='wahl'){var i=parseInt(RD.a,10);return 'Deine Antwort: „'+t.opts[i]+'“. '+((t.fehl||[])[i-1]||'')}
  var x=String(RD.a).split(':'),p=parseInt(x[0],10),s=(x[1]||'').split(',').map(Number),e=s[0]+s[1]+s[2]+s[3],f=fill(t.z);
  var last=-1,i,n=0;for(i=0;i<4;i++){if(s[i]>0){last=i;n++}}var hl=last<0?'leer':s.slice(0,last+1).join(' | ');
  if(e!==p)return 'Dein Atom hatte '+pl(p,'Proton')+', aber '+pl(e,'Elektron')+'. Ein Atom ist ungeladen.';
  if(s[0]>2)return 'Deine Hülle war '+hl+'. Die erste Schale fasst nur 2 Elektronen.';
  for(i=1;i<4;i++){if(s[i]>8)return 'Deine Hülle war '+hl+'. Die '+(i+1)+'. Schale fasst hier nur 8 Elektronen.'}
  for(i=0;i<3;i++){if(s[i]<(i===0?2:8)&&(s[i+1]+(s[i+2]||0)+(s[i+3]||0))>0)return 'Deine Hülle war '+hl+'. Die '+(i+1)+'. Schale war noch nicht voll. Erst dann wird die nächste besetzt.'}
  if(p!==t.z)return t.text.indexOf('Gesucht')===0?'Dein Atom hatte '+(last+1)+(last===0?' Schale':' Schalen')+' und außen '+pl(s[last],'Elektron')+'. Das passt nicht zum Gesuchten.':'Dein Atom hatte '+pl(p,'Proton')+'. Das ist '+EL[p][1]+'.';
  return 'Deine Hülle war '+hl+'. Richtig ist '+used(f).join(' | ')+'.';
}
function rdSolve(r,t){
  setMode('idle');var did=RD.sent>=r.k,ok=did&&RD.lastOk;RD.shown=RD.p;rdKeep();$('h-score').textContent=RD.shown;
  if(t.typ==='bau'){setAtom(t.z,EL[t.z][2],fill(t.z));var so=shOf(fill(t.z));A.hi=so[0]-1;A.hiFull=so[1]===(so[0]===1?2:8)}
  if(ok){fxForge();tone(392,784,0.35,'triangle',0.1)}else{tone(240,180,0.2,'sine',0.07)}
  panel(rdHead(r)+'<h2>'+(ok?'Richtig. +100 Punkte':did?'Leider falsch.':RD.n===0?'Du bist neu dabei.':'Du hast nicht abgegeben.')+'</h2>'+
    (did&&!ok?'<p class="fb no">'+rdMine(t)+'</p>':!did&&RD.n===0?'<p>Bei der nächsten Aufgabe machst du mit.</p>':'')+
    '<div class="merk"><b>Lösung</b>'+(t.typ==='bau'?t.lsg:t.opts[0])+'</div><div class="merk"><b>Warum?</b>'+t.warum+'</div><p class="dim">Gleich geht es weiter.</p>'+rdFoot());
}
function rdEnd(r){
  setMode('idle');RD.shown=RD.p;$('h-score').textContent=RD.shown;var n=r.tasks.length,last=saved.rdLast,top=r.top||[];
  if(!RD.done&&RD.n>0){RD.done=true;saved.rdPrev=last||null;saved.rdLast={c:RD.c,n:n};var hh=(saved.rdHist||[]).filter(function(x){return x.id!==r.id});hh.push({id:r.id,c:RD.c,n:n});saved.rdHist=hh.slice(-10);rdKeep();push(false).catch(function(){})}
  var prev=saved.rdPrev,h='<div class="eyebrow">Klassenrunde beendet</div><h2>'+RD.c+' von '+n+' richtig</h2>';
  if(prev&&prev.n){var a=RD.c/n,b=prev.c/prev.n;h+='<p class="lead">Letztes Mal: '+prev.c+' von '+prev.n+'. '+(a>b?'Du hast dich verbessert!':a===b?'Du hast dein Ergebnis gehalten.':'Diesmal war es schwerer. Beim nächsten Mal wieder.')+'</p>'}
  if(RD.c===n)fxForge();
  if(top.length){h+='<div class="group"><h3>Die besten 3</h3>';top.forEach(function(x){h+='<p class="live"><b>'+x.r+'. '+esc(x.n)+'</b> · '+x.c+' richtig</p>'});h+='</div>'}
  if(r.up&&r.up.length){h+='<p>Größte Steigerung: <b>'+r.up.map(function(x){return esc(x.n)}).join(', ')+'</b></p>'}
  if(r.sum){h+='<p>Eure Klasse zusammen: <b>'+r.sum.c+' von '+r.sum.n+'</b> Antworten richtig.</p>'}
  panel(h+'<button class="btn" type="button" data-act="rback">Zurück zur Übersicht</button>'+rdFoot());
  actions.rback=function(){RD.left=true;RD.active=false;rdKeep();rdLeave()};
}
// Zurück ins Einzelspiel: Wer mitten in einem Auftrag war, macht dort ohne Nachfrage weiter
// Zurück: Wer mitten in den Aufträgen war, macht dort weiter. Sonst geht es zur Übersicht.
var RD_PREV='';
function rdLeave(){rdView='';setMode('idle');$('stage').classList.remove('isoon');var pv=RD_PREV;RD_PREV='';
  if(pv==='play'&&saved.run){actions.resume=null;missionsEntry();if(actions.resume){actions.resume();return}}hub()}

