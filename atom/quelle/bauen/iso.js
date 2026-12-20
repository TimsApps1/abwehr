/* ---------- Isotope ---------- */
var IGUESS='';
var Q_I1={title:'Du hast Chlor-35 und Chlor-37 gebaut. Was ist bei beiden gleich?',text:'',
  opts:[{t:'Die Zahl der Protonen: 17',ok:true},{t:'Die Zahl der Neutronen',why:'Du hast einmal 18 und einmal 20 Neutronen gesetzt.'},{t:'Die Masse',why:'Chlor-37 hat zwei Neutronen mehr. Es ist schwerer.'}],
  ok:'Richtig. Beide sind Chlor, weil beide 17 Protonen haben. Solche Atome heißen Isotope.'};
var Q_I2={title:'Beide Atome haben 17 Elektronen in der Hülle. Sind beide ungeladen?',text:'Chlor-35 hat 18 Neutronen, Chlor-37 hat 20.',
  opts:[{t:'Ja. Neutronen haben keine Ladung.',ok:true},{t:'Nein. Chlor-37 ist positiv geladen.',why:'Neutronen sind ungeladen. Sie ändern die Ladung nicht.'},{t:'Nein. Chlor-37 ist negativ geladen.',why:'Neutronen sind ungeladen. Sie ändern die Ladung nicht.'}],
  ok:'Richtig. Neutronen machen den Kern nur schwerer. An der Ladung ändern sie nichts.'};
var Q_I3={title:'Kohlenstoff-14 hat 6 Protonen. Wie viele Neutronen hat es?',text:'Jetzt ein anderes Element.',
  opts:[{t:'8',ok:true},{t:'14',why:'14 sind alle Teilchen im Kern.'},{t:'6',why:'6 ist die Zahl der Protonen.'}],
  ok:'Richtig: 14 − 6 = 8. Kohlenstoff-14 ist ein Isotop von Kohlenstoff.'};
function isoStage(on){$('stage').classList.toggle('isoon',!!on)}
function isoPts(x){return (saved.done&&saved.done.isotop)?Math.min(10,x):x}   // beim Wiederholen nur noch wenige Punkte
var Q_I0={title:'Bei 50 Chlor-35 und 50 Chlor-37 wäre der Durchschnitt 36 u. Chlor hat aber 35,5 u. Wovon gibt es mehr?',text:'Durchschnitt kennst du von Noten: Drei Kinder haben eine 2, eins hat eine 4. Der Durchschnitt ist 2,5. Niemand hat eine 2,5.',
  opts:[{t:'Mehr Chlor-35',ok:true},{t:'Mehr Chlor-37',why:'Dann läge der Durchschnitt über 36 u, näher an 37.'},{t:'Von beiden gleich viel',why:'Dann wäre der Durchschnitt genau 36 u.'}],
  ok:'Richtig. 35,5 liegt näher an 35. Also gibt es mehr von den leichten Atomen. Wie viele genau? Finde es heraus.'};
function renderIso(){
  setMode('idle');isoStage(true);setAtom(17,18,fill(17));IGUESS='';
  panel('<div class="eyebrow">Ein Rätsel</div><h2>Hat Chlor 18,5 Neutronen?</h2>'+
    '<p class="lead">Chlor hat 17 Protonen. Seine Atommasse ist 35,5 u.</p>'+
    '<div class="merk"><b>Was heißt u?</b>Atome sind so leicht, dass Gramm viel zu grob ist. Mehl wiegt man in Gramm, einen Lastwagen in Tonnen, ein Atom in <b>u</b>. Das ist die Einheit für Atommassen. 1 u ist ungefähr die Masse von einem Proton. Ein Neutron wiegt auch etwa 1 u. Ein Elektron ist etwa 2000-mal leichter, es zählt fast nicht. Zum Staunen: In 1 Gramm Wasserstoff stecken etwa 600 Trilliarden Atome. Das ist eine 6 mit 23 Nullen.</div>'+
    '<p>Rechnung: 35,5 − 17 = 18,5 Neutronen? Was vermutest du?</p>'+
    '<div class="answers"><button class="ans" type="button" data-act="iguess">Ja. Es gibt halbe Neutronen.</button><button class="ans" type="button" data-act="iguess">Nein. Es gibt verschiedene Chlor-Atome.</button><button class="ans" type="button" data-act="iguess">Nein. Die 35,5 ist falsch gemessen.</button></div>'+
    '<button class="btn ghost" type="button" data-act="tohub2">Zur Übersicht</button>');
  actions.tohub2=function(){isoStage(false);hub()};
  actions.iguess=function(b){IGUESS=b.textContent;toast('Vermutung gespeichert');isoBuild(35)};
}
function isoBuild(mass){
  var n=mass===35?10:12,tries=0;
  panel('<div class="eyebrow">Kern bauen · '+(mass===35?'1':'2')+' von 2</div><h2>Bau ein Chlor-'+mass+'-Atom</h2>'+
    '<p>Die Zahl hinter dem Namen zählt alle Teilchen im Kern. Die 17 Protonen sind schon da. Setz unten im Bild die Neutronen dazu.</p>'+
    '<div class="facts"><div><b>17</b>Protonen</div><div><b id="i-n">'+n+'</b>Neutronen</div></div>'+
    '<p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="icheck">Kern prüfen</button>'+
    '<button class="btn ghost" type="button" data-act="tohub2">Zur Übersicht</button>');
  setMode('explore');isoStage(true);setAtom(17,n,fill(17));tray(['n']);if($('tc-n'))$('tc-n').textContent=n;
  onTray=function(k,d){if(k!=='n')return;var v=clamp(n+d,0,24);if(v===n)return;n=v;A.n=n;if(T)buildNucleus(false);pulseT=now();tone(d>0?300:240,d>0?430:180,0.08,'triangle',0.07);$('i-n').textContent=n;if($('tc-n'))$('tc-n').textContent=n;planMsg('','')};
  actions.icheck=function(){
    if(n===mass-17){award(isoPts(tries===0?60:20));tone(392,784,0.3,'triangle',0.1);fxForge();setMode('idle');isoStage(false);setAtom(17,n,fill(17));
      panel('<div class="eyebrow">Stimmt</div><h2>Chlor-'+mass+': 17 Protonen und '+n+' Neutronen</h2><p class="lead">17 + '+n+' = '+mass+' Teilchen im Kern.</p><button class="btn" type="button" data-act="inext">Weiter</button>');
      actions.inext=function(){if(mass===35){isoBuild(37)}else{ask(Q_I1,'Vergleiche',function(){ask(Q_I2,'Vergleiche',function(){ask(Q_I0,'Erst überlegen',isoMix)})})}}}
    else{tries++;shake=0.6;tone(200,110,0.25,'sawtooth',0.07);planMsg('Im Kern sind jetzt 17 + '+n+' = '+(17+n)+' Teilchen. Gesucht sind '+mass+'.')}};
}
function isoMix(){
  setMode('idle');isoStage(false);setAtom(17,18,fill(17));var a=50,tries=0,hit=false;
  function avg(){return (35*a+37*(100-a))/100}
  function dots(){var h='';for(var i=0;i<100;i++){h+='<i class="'+(i<a?'l':'s')+'"></i>'}return h}
  function upd(){$('i-dots').innerHTML=dots();$('i-a').textContent=a;$('i-b').textContent=100-a;$('i-avg').textContent=avg().toFixed(1).replace('.',',')+' u'}
  panel('<div class="eyebrow">Das Rätsel lösen</div><h2>Misch 100 Chlor-Atome</h2>'+
    '<p>In der Natur kommen beide Isotope gemischt vor. Stell ein, wie viele von 100 Atomen Chlor-35 sind. Triff den Durchschnitt 35,5 u.</p>'+
    '<div id="i-dots" aria-hidden="true"></div>'+
    '<div class="facts" style="grid-template-columns:repeat(3,1fr)"><div><b id="i-a"></b>Chlor-35</div><div><b id="i-b"></b>Chlor-37</div><div><b id="i-avg"></b>Durchschnitt</div></div>'+
    '<div class="tools2" style="grid-template-columns:repeat(4,1fr)"><button class="btn ghost" type="button" data-act="imix" data-d="-10">−10</button><button class="btn ghost" type="button" data-act="imix" data-d="-1">−1</button><button class="btn ghost" type="button" data-act="imix" data-d="1">+1</button><button class="btn ghost" type="button" data-act="imix" data-d="10">+10</button></div>'+
    '<p class="dim">Plus heißt: mehr Chlor-35, also mehr leichte Atome.</p><p class="fb" id="fb" role="status"></p><div id="i-done"><button class="btn" type="button" data-act="imixcheck">Mischung prüfen</button><button class="btn ghost" type="button" data-act="tohub2">Zur Übersicht</button></div>');
  actions.tohub2=hub;
  upd();
  actions.imix=function(b){if(hit)return;planMsg('','');a=clamp(a+parseInt(b.getAttribute('data-d'),10),0,100);tone(500+a*3,520+a*3,0.04,'triangle',0.04);upd()};
  actions.imixcheck=function(){var v=avg();
    if(hit)return;if(v>=35.45&&v<35.55){hit=true;award(isoPts(tries===0?100:tries<3?60:30));tone(392,784,0.35,'triangle',0.1);fxForge();planMsg('Geschafft. Durchschnitt 35,5 u.','ok');
      $('i-done').innerHTML='<div class="merk"><b>Rätsel gelöst</b>Kein Chlor-Atom wiegt 35,5 u. Etwa 3 von 4 Atomen sind Chlor-35, das vierte ist Chlor-37. Im Durchschnitt ergibt das 35,5 u. In der Natur sind es 75,8 % Chlor-35 und 24,2 % Chlor-37, also etwa 76 und 24 von 100.</div><button class="btn" type="button" data-act="iend" id="i-end">Weiter</button>';if($('i-end').scrollIntoView)$('i-end').scrollIntoView({block:'nearest'});
      actions.iend=isoEnd}
    else{tries++;tone(240,180,0.18,'sine',0.08);planMsg('Der Durchschnitt ist '+v.toFixed(1).replace('.',',')+' u, gesucht ist 35,5 u. Das ist zu '+(v>35.5?'schwer. Du brauchst mehr leichte Atome.':'leicht. Du brauchst mehr schwere Atome.'))}};
}
function isoEnd(){
  setMode('idle');setAtom(17,20,fill(17));
  panel('<div class="eyebrow">Das hast du herausgefunden</div><h2>Ein Element, verschiedene Atome</h2>'+
    '<div class="merk"><b>Merk dir</b><ul><li>Isotope sind Atome desselben Elements mit verschieden vielen Neutronen.</li><li>Sie haben gleich viele Protonen. Deshalb gehören sie zum selben Element.</li><li>Die Atommasse im Periodensystem ist ein Durchschnitt. Häufige Isotope zählen dabei stärker.</li></ul></div>'+
    '<p>Deine Vermutung am Anfang: „'+esc(IGUESS)+'“ '+(IGUESS.indexOf('halbe')>0?'Halbe Neutronen gibt es nicht. Die 35,5 ist ein Durchschnitt.':IGUESS.indexOf('verschiedene')>0?'Genau so ist es.':'Die Messung stimmt. Sie ist ein Durchschnitt über sehr viele Atome.')+'</p>'+
    '<button class="btn" type="button" data-act="ilast">Eine letzte Frage</button>');
  actions.ilast=function(){ask(Q_I3,'Übertragen',function(){modDone('isotop')})};
}

