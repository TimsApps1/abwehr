function stars(n){return '<span class="stars" aria-label="'+n+' von 3 Sternen">'+'★★★'.slice(0,n)+'<i>'+'★★★'.slice(n)+'</i></span>'}
function weg(){var h='<div class="weg" aria-hidden="true">';for(var i=0;i<MISSIONS.length;i++){var st=G.stars[MISSIONS[i].z];h+='<i class="'+(i<G.i?(st===3?'gold':'done'):i===G.i?'now':'')+'"></i>'}return h+'</div>'}
function saveRun(){if(G.phase!=='play')return;saved.run={i:G.i,score:G.score,serie:G.serie,cards:G.cards,firstTry:G.firstTry,name:G.name,stars:G.stars,pre:!!MISSIONS[G.i].preDone};store('atomschmiede-w1',saved)}
function begin(){
  var r=saved.run;
  if(r&&typeof r.i==='number'&&r.i>0&&r.i<MISSIONS.length&&(r.name||'')===G.name){
    panel('<div class="eyebrow">Willkommen zurück</div><h2>Weiterspielen?</h2><p class="lead">Du warst bei Auftrag '+(r.i+1)+' von '+MISSIONS.length+' und hast '+(r.score||0)+' Punkte.</p>'+
      '<button class="btn" type="button" data-act="resume">Weiterspielen</button><button class="btn ghost" type="button" data-act="fresh">Neu anfangen</button>');
    actions.resume=function(){G.i=r.i;G.score=r.score||0;G.serie=r.serie||0;G.firstTry=r.firstTry||0;G.stars=r.stars||{};G.cards=(r.cards||[]).filter(function(z){return EL[z]});
      for(var i=0;i<G.i;i++){MISSIONS[i].preDone=true}if(r.pre)MISSIONS[G.i].preDone=true;hud();startMission()};
    actions.fresh=function(){delete saved.run;store('atomschmiede-w1',saved);renderExplore()};
  }else{renderExplore()}
}
function barsHTML(k){var h='<span class="bars">';for(var i=0;i<11;i++){h+='<span class="bar'+(i<k?' on':'')+'"><i style="height:'+(i<k?Math.max(5,Math.sqrt(ION[i]/1649)*100):0)+'%"></i><small>'+(i+1)+'</small></span>'}return h+'</span>'}
function renderRip(){
  setMode('idle');setAtom(11,12,[2,8,1,0]);var k=0,sh=[2,8,1,0];
  panel('<div class="eyebrow">Versuch in der Schmiede</div><h2>Wie fest sitzen die Elektronen?</h2>'+
    '<p>Im Bild ist ein Natrium-Atom mit 11 Elektronen. Reiß sie einzeln ab. Jeder Balken zeigt, wie viel Energie du dafür brauchst.</p>'+
    '<div id="barbox">'+barsHTML(0)+'</div><p class="live" id="rip-live">Noch <b>11</b> Elektronen in der Hülle.</p>'+
    '<button class="btn" type="button" data-act="rip" id="ripbtn">Elektron abreißen</button>');
  actions.rip=function(b){
    if(k>=11){var bh=barsHTML(11);Q_RIP1.text=bh;Q_RIP2.text=bh+'<br>1 leicht · 8 mittel · 2 extrem schwer';
      ask(Q_RIP1,'Deine Beobachtung',function(){ask(Q_RIP2,'Was bedeutet das?',renderShellInfo)});return}
    var i=sh[2]>0?2:sh[1]>0?1:0,E=ION[k],f=E/1649;sh[i]--;A.shells=sh.slice();remE3d(i);readout();k++;
    $('barbox').innerHTML=barsHTML(k);shake=Math.min(1,0.12+f);tone(180+k*45,90+k*30,0.1+f*0.5,'sawtooth',0.05+f*0.09);
    if(f>0.5){var fl=$('flash');fl.classList.remove('on');void fl.offsetWidth;fl.classList.add('on')}
    $('rip-live').innerHTML=k<11?'Elektron '+k+' ist ab. Noch <b>'+(11-k)+'</b> in der Hülle. Das Teilchen ist jetzt geladen. Es bleibt Natrium: 11 Protonen.':'Alle 11 Elektronen sind ab.'+(G.level===3?' Die Werte in eV: 5,1 · 47,3 · 71,6 · 98,9 · 138,4 · 172,2 · 208,5 · 264,2 · 299,9 · 1465 · 1649.':'');
    if(k>=11)b.textContent='Balken auswerten';
  };
}
function renderShellInfo(){
  setMode('idle');setAtom(2,2,[2,0,0,0]);
  panel('<div class="eyebrow">Bevor es losgeht</div><h2>Du fängst als Lehrling an</h2>'+
    '<p class="lead">Kunden aus der ganzen Stadt bestellen Atome bei dir. Du weißt jetzt, wie die Hülle gebaut ist: Die Elektronen sitzen in Schalen.</p>'+
    '<div class="merk"><b>Das hast du herausgefunden</b><ul><li>Die erste Schale fasst 2 Elektronen, die zweite 8.</li><li>Erst wenn eine Schale voll ist, wird die nächste besetzt.</li><li>Ein Atom ist ungeladen. Es hat gleich viele Elektronen wie Protonen.</li></ul></div>'+
    '<p>Um die Neutronen musst du dich nicht kümmern. Die Schmiede setzt sie in den Kern. Sie baut immer die Sorte, die in der Natur am häufigsten ist. Solche Sorten heißen Isotope. Die Zahl hinter dem Namen zählt alle Teilchen im Kern: Helium-4 hat 2 Protonen und 2 Neutronen.</p>'+
    '<p class="dim">Die Atommasse auf den Karten ist ein Mittelwert über alle Isotope eines Elements. Und: Im Bild kreisen die Elektronen. In echt fahren sie nicht auf festen Bahnen. Das Bild ist ein Modell.</p>'+
    '<button class="btn" type="button" data-act="first">Erster Auftrag</button>');
  actions.first=function(){G.phase='play';G.i=0;startMission()};
}

/* ---------- Aufträge ---------- */
function planMsg(t,cls){var fb=$('fb');if(fb){fb.className='fb '+(cls||'no');fb.textContent=t}}
function planShow(){
  if(!P)return;var nn=EL[P.p][2],e=P.s[0]+P.s[1]+P.s[2]+P.s[3],last=-1,i;for(i=0;i<4;i++){if(P.s[i]>0)last=i}
  if($('p-live'))$('p-live').innerHTML='Kern: <b>'+pl(P.p,'Proton')+'</b>. Das ist <b>'+EL[P.p][1]+'</b>. '+(nn?'Die Schmiede baut '+iso(P.p,nn)+' und gibt '+pl(nn,'Neutron')+' dazu.':'Die Schmiede baut Wasserstoff-1, ohne Neutron.');
  if($('s-live'))$('s-live').innerHTML='Hülle: '+(last<0?'noch leer':'<b>'+P.s.slice(0,last+1).join(' | ')+'</b> ('+pl(e,'Elektron')+')');
  if($('tc-p'))$('tc-p').textContent=P.p;
  readout();placeRings();
}
function planAdd(i,uv){
  if(mode!=='plan'||!P)return;var tot=P.s[0]+P.s[1]+P.s[2]+P.s[3];
  if(P.s[i]>=10||tot>=24){planMsg('Mehr Elektronen passen im Spiel hier nicht hin.');return}
  P.s[i]++;A.shells=P.s.slice();addE3d(i,uv);tone(520+P.s[i]*45,700+P.s[i]*55,0.07,'triangle',0.06);
  // Rückmeldung bei jedem Handgriff: Eine volle Schale rastet hörbar ein. Auf der höchsten Stufe gibt es diesen Hinweis nicht.
  if(G.level<3&&P.s[i]===(i===0?2:8)){hoverShell=i;setTimeout(function(){if(hoverShell===i)hoverShell=-1},450);toast((i+1)+'. Schale voll');setTimeout(function(){tone(784,1568,0.22,'triangle',0.08)},70)}
  planShow();
}
function planRem(i){
  if(mode!=='plan'||!P||P.s[i]<=0)return;
  P.s[i]--;A.shells=P.s.slice();remE3d(i);tone(420,300,0.06,'sine',0.05);planShow();
}
function startMission(){
  var m=MISSIONS[G.i];G.phase='play';hud();saveRun();
  if(m.pre&&!m.preDone){m.preDone=true;ask(m.pre,'Erst vermuten',startMission);return}
  saveRun();
  var prev=G.i>0?MISSIONS[G.i-1].z:0,warm=prev>0&&prev<m.z;
  P={p:warm?prev:1,s:warm?fill(prev):[0,0,0,0],tries:0,tip:G.level===1,tipUsed:false,shown:false};
  var e=EL[m.z],h=weg()+'<div class="eyebrow">'+(m.steck?'Geheimauftrag · ':'Auftrag ')+(G.i+1)+' von '+MISSIONS.length+'</div><h2>'+m.auftrag+'</h2>'+
    (m.steck?'<div class="tile"><div class="box"><small>?</small><b>?</b></div><div><b>Gesucht</b><br><span class="dim">'+m.steck+'</span></div></div>':
    '<div class="tile"><div class="box"><small>'+m.z+'</small><b>'+e[0]+'</b></div><div><b>'+e[4]+' '+e[1]+'</b><br><span class="dim">Ordnungszahl '+m.z+' · Atommasse '+e[3]+' u</span></div></div>')+
    '<div class="group"><h3>Dein Atom</h3><p class="live" id="p-live"></p><p class="live" id="s-live"></p></div>'+
    '<p class="dim">'+(G.i===0?'So baust du: Tippe unten im Bild auf das Proton, bis der Kern stimmt. Zieh dann Elektronen auf eine Schale oder tippe an der Schale auf Plus. Mit dem Minus nimmst du ein Elektron wieder weg.':
      warm?'Die Schmiede ist noch heiß. Du startest mit deinem '+EL[prev][1]+'-Atom und baust es um.':'Proton antippen. Elektronen auf die Schalen ziehen oder mit Plus und Minus an der Schale setzen.')+'</p>'+
    '<div class="merk" id="tipbox" '+(P.tip?'':'hidden')+'><b>Merkhilfe</b>'+RULES+'</div>'+
    '<p class="fb" id="fb" role="status"></p>'+
    '<button class="btn" type="button" data-act="forge" id="forge">Atom schmieden</button>'+
    (G.level===2?'<button class="btn ghost" type="button" data-act="tip" id="tipbtn">Tipp zeigen</button>':'')+
    '<button class="btn ghost" type="button" data-act="solve" id="solve" hidden>Lösung zeigen</button>';
  panel(h);
  setMode('plan');if(warm){setAtom(prev,EL[prev][2],fill(prev))}else{setAtom(1,0,[0,0,0,0])}tray(['p','e']);ringsOn(true);
  onTray=function(k,d){
    if(k!=='p')return;var v=clamp(P.p+d,1,20);if(v===P.p)return;
    P.p=v;A.p=v;A.n=EL[v][2];if(T)buildNucleus(false);pulseT=now();tone(d>0?300:240,d>0?430:180,0.08,'triangle',0.07);planShow();
  };
  actions.tip=function(b){$('tipbox').hidden=false;b.hidden=true;P.tipUsed=true};
  actions.solve=function(b){var f=fill(m.z);P.p=m.z;P.s=f.slice();P.shown=true;setAtom(m.z,EL[m.z][2],f);b.hidden=true;$('tipbox').hidden=false;planShow();
    planMsg('So stimmt es: '+m.z+' Protonen, Schalen '+used(f).join(' | ')+'. Vergleiche mit der Merkhilfe. Dann schmiede das Atom.')};
  actions.forge=function(){var msg=check(m);
    if(msg){P.tries++;planMsg(msg);shake=1;tone(200,110,0.25,'sawtooth',0.07);G.serie=Math.floor(G.serie/2);
      if(G.level===3||P.tries>=2){$('tipbox').hidden=false;if($('tipbtn'))$('tipbtn').hidden=true}
      if(P.tries>=3)$('solve').hidden=false;return}
    forge(m)};
  planShow();
}
function check(m){
  var e=P.s[0]+P.s[1]+P.s[2]+P.s[3],nm=EL[m.z][1];
  if(!m.steck&&P.p!==m.z)return nm+' hat die Ordnungszahl '+m.z+'. Du hast '+pl(P.p,'Proton')+' gewählt. Das wäre '+EL[P.p][1]+'.';
  if(e!==P.p)return 'Du hast '+pl(P.p,'Proton')+', aber '+pl(e,'Elektron')+'. Dann wäre das Teilchen geladen. Ein Atom ist ungeladen.';
  if(P.s[0]>2)return 'Die 1. Schale fasst nur 2 Elektronen.';
  for(var i=1;i<4;i++){if(P.s[i]>8)return 'Die '+(i+1)+'. Schale fasst hier nur 8 Elektronen. Du hast '+P.s[i]+' hineingesetzt.'}
  if(P.s[0]<2&&(P.s[1]+P.s[2]+P.s[3])>0)return 'Die 1. Schale ist noch nicht voll. Erst wenn eine Schale voll ist, wird die nächste besetzt.';
  for(i=1;i<3;i++){if(P.s[i]<8&&P.s[i+1]>0)return 'Die '+(i+1)+'. Schale hat erst '+pl(P.s[i],'Elektron')+'. Erst wenn sie mit 8 voll ist, wird die nächste besetzt.'}
  if(m.steck&&P.p!==m.z){var a=shOf(P.s);return 'Dein Atom ist richtig gebaut, aber es passt nicht zum Steckbrief. Es hat '+a[0]+(a[0]===1?' Schale':' Schalen')+' und außen '+pl(a[1],'Elektron')+'. Gesucht: '+m.steck+'.'}
  return '';
}
function forge(m){
  var bs=$('panel-body').querySelectorAll('button');for(var i=0;i<bs.length;i++){bs[i].disabled=true}
  var base=[0,90,100,120][G.level]||100,pts=P.shown?10:(P.tries===0?base:P.tries===1?60:30),bonus=0;
  var st=P.shown?1:(P.tries===0&&!P.tipUsed?3:(P.tries<=1?2:1));G.stars[m.z]=Math.max(G.stars[m.z]||0,st);
  if(P.tries===0&&!P.shown){G.serie++;G.firstTry++;bonus=Math.min(100,20*(G.serie-1))}else{G.serie=Math.floor(G.serie/2)}
  setMode('idle');var so=shOf(fill(m.z));A.hi=so[0]-1;A.hiFull=so[1]===(so[0]===1?2:8);
  planMsg('Passt. Dein Atom wird geschmiedet.','ok');fxForge();
  setTimeout(function(){tone(392,784,0.35,'triangle',0.1);if(G.cards.indexOf(m.z)<0)G.cards.push(m.z);award(pts+bonus);renderCard(m,pts,bonus,st)},calm?300:1350);
}
//HEFT//
function renderCard(m,pts,bonus,st){
  var e=EL[m.z],f=used(fill(m.z)),au=f[f.length-1],full=au===(f.length===1?2:8),tries=0,solved=false,i,ab='';
  for(i=1;i<=8;i++){ab+='<button class="au" type="button" data-act="au" data-k="'+i+'">'+i+'</button>'}
  panel(weg()+'<div class="eyebrow">'+(m.steck?'Steckbrief gelöst: '+e[1]:'Neue Karte für dein Album')+(st===3?' · Glanzkarte':'')+'</div>'+
    '<div class="karte'+(st===3?' glanz':'')+'"><div class="sym">'+e[0]+'</div><div class="nm">'+e[4]+' '+e[1]+' '+stars(st)+'</div><div class="oz">Ordnungszahl '+m.z+' · Atommasse '+e[3]+' u</div>'+
    '<dl><dt>Dein Isotop</dt><dd>'+iso(m.z,e[2])+': '+pl(m.z,'Proton')+', '+pl(e[2],'Neutron')+'</dd><dt>Schalen</dt><dd id="sch-dd">'+(G.level===1?f.join(' | '):'?')+'</dd><dt>Außenelektronen</dt><dd id="au-dd">?</dd>'+
    '<dt>Im Alltag</dt><dd>'+m.alltag+'</dd><dt>Dort</dt><dd>'+m.form+'</dd><dt>Als Stoff</dt><dd>'+(m.hideV?'Das sagst du gleich selbst vorher.':VERH[m.z])+'</dd></dl></div>'+
    '<p><b>+'+pts+' Punkte</b>'+(bonus?' und <b>+'+bonus+'</b> für '+G.serie+' Treffer in Folge':'')+(st<3?'. Drei Sterne gibt es beim ersten Versuch ohne Tipp.':'')+'</p>'+
    '<div class="group" id="au-box"><h3>Wie viele Außenelektronen hat dein Atom?</h3><p class="dim">Die äußerste besetzte Schale leuchtet im Bild. Zähl nach.</p><div class="aus">'+ab+'</div><p class="fb" id="fb" role="status"></p></div>'+
    '<div id="after" hidden><div class="merk"><b>Warum '+f.join(' | ')+'?</b>'+warum(m.z)+(full?' Die äußerste Schale ist damit voll.':'')+'</div>'+
    '<div class="heftbox">'+heft(m.z)+'<div><b>So zeichnest du es ins Heft</b><p>Volle Schalen zeichnest du als Paare. Außen stehen die ersten vier Elektronen einzeln, ab dem fünften als Paare.</p></div></div>'+
    (m.extra?'<div class="merk"><b>Zum Weiterdenken</b>'+m.extra+'</div>':'')+
    '<button class="btn" type="button" data-act="next">'+(G.i===MISSIONS.length-1?'Weiter zur Meisterprüfung':'Nächster Auftrag')+'</button></div>');
  actions.au=function(b){if(solved)return;var k=parseInt(b.getAttribute('data-k'),10);
    if(k===au){solved=true;$('au-dd').textContent=au+(full?' · Schale voll':'');$('sch-dd').textContent=f.join(' | ');$('au-box').hidden=true;$('after').hidden=false;tone(520,1040,0.2,'triangle',0.1);award(tries===0?20:5)}
    else{tries++;b.disabled=true;planMsg('Noch nicht. Zähl die Elektronen in der Schale, die im Bild leuchtet.');tone(240,180,0.18,'sine',0.08)}};
  actions.next=function(){
    function go(){G.i++;if(G.i>=MISSIONS.length){renderRaster()}else{startMission()}}
    function prof(){if(m.profi&&G.level>=m.profi.min&&!m.profiDone){m.profiDone=true;ask(m.profi,'Profi-Frage',go)}else{go()}}
    if(m.post&&!m.postDone){m.postDone=true;ask(m.post,m.hideV?'Deine Vorhersage':'Karten vergleichen',prof)}else{prof()}};
}

/* ---------- Meisterprüfung: Karten ordnen ---------- */
function cellOf(z,he8){var a=shOf(fill(z));return [a[0],(z===2&&he8)?8:a[1]]}
function rasterHTML(placed,he8,live){
  var h='<span class="raster"><span class="rh"></span>',r,c,j;for(c=1;c<=8;c++){h+='<span class="rh">'+c+'</span>'}
  for(r=1;r<=4;r++){h+='<span class="rh">'+r+'</span>';for(c=1;c<=8;c++){var z=0;for(j=0;j<placed.length;j++){var t=cellOf(placed[j],he8);if(t[0]===r&&t[1]===c)z=placed[j]}
    h+=z?'<span class="rc on'+(G.stars[z]===3?' gold':'')+'">'+EL[z][0]+'</span>':(live?'<button class="rc" type="button" data-act="cell" data-r="'+r+'" data-c="'+c+'" aria-label="Zeile '+r+', Spalte '+c+'"></button>':'<span class="rc"></span>')}}
  return h+'</span><span class="rleg">Zeile: Zahl der Schalen · Spalte: Zahl der Außenelektronen</span>'}
function renderRaster(){
  G.phase='end';hud();setMode('idle');delete saved.run;store('atomschmiede-w1',saved);
  var q=G.cards.slice().sort(function(a,b){return a-b}),placed=[],tries=0;
  function draw(msg,cls){var z=q[0];if(z===undefined){fin();return}
    setAtom(z,EL[z][2],fill(z));var so=shOf(fill(z));A.hi=so[0]-1;A.hiFull=false;
    panel('<div class="eyebrow">Meisterprüfung · Ordne dein Album</div><h2>Wohin gehört '+EL[z][1]+'?</h2>'+
      '<p>Zähl im Bild nach und tippe das passende Feld an.</p><div>'+rasterHTML(placed,false,true)+'</div>'+
      '<p class="fb '+(cls||'')+'" id="fb" role="status">'+(msg||'')+'</p><p class="dim">Noch '+pl(q.length,'Karte')+(q.length===1?'':'n')+'.</p>')}
  actions.cell=function(b){var z=q[0],t=cellOf(z,false),r=parseInt(b.getAttribute('data-r'),10),c=parseInt(b.getAttribute('data-c'),10);
    if(r===t[0]&&c===t[1]){placed.push(z);q.shift();award(tries===0?20:5);tries=0;tone(520,1040,0.15,'triangle',0.09);draw('Passt.','ok')}
    else{tries++;tone(240,180,0.18,'sine',0.08);planMsg(r!==t[0]?'Noch nicht. Zähl die Schalen von '+EL[z][1]+' im Bild. Das ist die Zeile.':'Die Zeile stimmt. Zähl jetzt die Elektronen in der äußersten Schale. Das ist die Spalte.')}};
  function fin(){
    setAtom(2,2,[2,0,0,0]);
    Q_HE.text=rasterHTML(placed,false,false)+'<br>Helium steht in Spalte 2 bei Magnesium und Calcium. Die sind Metalle. Helium ist ein Gas und reagiert fast nie.';
    ask(Q_HE,'Meisterprüfung',function(){G.sorted=true;setAtom(19,20,fill(19));
      Q_RB.text=rasterHTML(placed,true,false)+'<br>Im echten Periodensystem steht unter Kalium das Element Rubidium. Es hat 1 Außenelektron.';
      ask(Q_RB,'Meisterprüfung',function(){setAtom(17,18,fill(17));Q_BR.text=rasterHTML(placed,true,false);
        ask(Q_BR,'Meisterprüfung',function(){ask(Q_MODEL,'Fast geschafft',renderSatz)})})});
  }
  draw('','');
}
