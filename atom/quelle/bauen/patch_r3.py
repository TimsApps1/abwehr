import re
p='/home/claude/atomschmiede/index.html';s=open('/home/claude/index_runde2.html').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
def seg(a,b,new):
    global s
    i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
# ---- Lernen ----
# Ausprobieren und Abreissen: Elektronen noch ohne Schalen zeigen, damit die Schalen wirklich entdeckt werden
i=s.index('function renderExplore(){');j=s.index('function barsHTML',i);blk=s[i:j]
assert blk.count('fill(X.e)')==3;blk=blk.replace('fill(X.e)','[0,X.e,0,0]');s=s[:i]+blk+s[j:]
seg('function renderRip(){','function renderShellInfo(){',r'''function renderRip(){
  setMode('idle');setAtom(11,12,[0,0,0,11]);var k=0,left=11,guess='';
  panel('<div class="eyebrow">Versuch in der Schmiede</div><h2>Sitzen alle Elektronen gleich fest?</h2>'+
    '<p>Im Bild ist ein Natrium-Atom mit 11 Elektronen. Gleich reißt du sie einzeln ab. Was vermutest du?</p>'+
    '<div class="answers"><button class="ans" type="button" data-act="guess" data-g="Alle sitzen gleich fest.">Alle sitzen gleich fest.</button><button class="ans" type="button" data-act="guess" data-g="Manche sitzen fester als andere.">Manche sitzen fester als andere.</button></div>');
  actions.guess=function(b){guess=b.getAttribute('data-g');
    panel('<div class="eyebrow">Versuch in der Schmiede</div><h2>Reiß die Elektronen ab</h2>'+
      '<p>Deine Vermutung: „'+guess+'“ Prüf sie. Jeder Balken zeigt, wie viel Energie du brauchst.</p>'+
      '<div id="barbox">'+barsHTML(0)+'</div><p class="live" id="rip-live">Noch <b>11</b> Elektronen in der Hülle.</p>'+
      '<button class="btn" type="button" data-act="rip" id="ripbtn">Elektron abreißen</button>')};
  actions.rip=function(b){
    if(k>=11){var bh=barsHTML(11);Q_RIP1.text=bh;Q_RIP2.text=bh;
      ask(Q_RIP1,'Deine Beobachtung',function(){ask(Q_RIP2,'Was bedeutet das?',renderShellInfo)});return}
    var E=ION[k],f=E/1649;left--;A.shells=[0,0,0,left];remE3d(3);readout();k++;
    $('barbox').innerHTML=barsHTML(k);shake=Math.min(1,0.12+f);tone(180+k*45,90+k*30,0.1+f*0.5,'sawtooth',0.05+f*0.09);
    if(f>0.5){var fl=$('flash');fl.classList.remove('on');void fl.offsetWidth;fl.classList.add('on')}
    $('rip-live').innerHTML=k<11?'Elektron '+k+' ist ab. Noch <b>'+(11-k)+'</b> in der Hülle. Das Teilchen ist jetzt geladen. Es bleibt Natrium: 11 Protonen.':'Alle 11 Elektronen sind ab. Die hohen Balken sind gestaucht gezeichnet, sonst passen sie nicht ins Bild.'+(G.level===3?' Die Werte in eV: 5,1 · 47,3 · 71,6 · 98,9 · 138,4 · 172,2 · 208,5 · 264,2 · 299,9 · 1465 · 1649.':'');
    if(k>=11)b.textContent='Balken auswerten';
  };
}
''')
rep("ok:'Richtig. 1 Elektron geht sehr leicht ab. 8 brauchen deutlich mehr Energie. Die letzten 2 sitzen extrem fest.'","ok:'Richtig. Es gibt genau zwei große Sprünge.'")
rep("So haben Forscher die Schalen entdeckt.","Solche Messungen belegen die Schalen.")
seg('function renderShellInfo(){','/* ---------- Aufträge ---------- */',r'''function renderShellInfo(){
  setMode('idle');setAtom(11,12,[2,8,1,0]);
  panel('<div class="eyebrow">Du hast die Schalen gefunden</div><h2>So sieht dein Natrium-Atom wirklich aus</h2>'+
    '<p class="lead">2 Elektronen innen, dann 8, außen 1. Ab jetzt baust du Atome für Kunden aus der ganzen Stadt.</p>'+
    '<div class="merk"><b>Merk dir</b><ul><li>Die erste Schale fasst 2 Elektronen, die zweite 8.</li><li>Erst wenn eine Schale voll ist, wird die nächste besetzt.</li><li>Ein Atom ist ungeladen. Es hat gleich viele Elektronen wie Protonen.</li></ul></div>'+
    '<p class="dim">Im Bild kreisen die Elektronen. In echt fahren sie nicht auf festen Bahnen. Das Bild ist ein Modell.</p>'+
    '<button class="btn" type="button" data-act="first">Erster Auftrag</button>');
  actions.first=function(){G.phase='play';G.i=0;startMission()};
}

''')
# Texte der Auftraege
rep("alltag:'Heliumballon. Helium hat eine kleinere Dichte als Luft.',form:'Elementar: einzelne Atome.'}","alltag:'Heliumballon. Helium hat eine kleinere Dichte als Luft.',form:'Elementar: einzelne Atome.',dank:'Jahrmarkt: „Die Ballons steigen!“',\n  extraT:'Was heißt Helium-4?',extra:'Die Neutronen setzt die Schmiede für dich in den Kern. Sie baut die Sorte, die in der Natur am häufigsten ist. Solche Sorten heißen Isotope. Helium-4 hat 2 Protonen und 2 Neutronen: zusammen 4 Teilchen im Kern. Die Atommasse auf der Karte ist ein Mittelwert über alle Isotope.'}")
rep("3:'Weiches Metall. Reagiert heftig mit Wasser.'","3:'Weiches Metall. Reagiert mit Wasser.'")
rep("form:'Gebunden als Fluorid. Nicht als giftiges Fluor-Gas.'","form:'Gebunden. Nicht als giftiges Fluor-Gas.',dank:'Zahnarztpraxis: „Danke, die Zähne auch.“'")
rep("'Auftrag vom Kiosk: Die Leuchtreklame braucht Neon. Bau ein Neon-Atom.'","'Reklamation vom Kiosk: Dieses Neon-Atom für die Leuchtreklame ist falsch gebaut. Finde den Fehler und bau es richtig.',rekl:[2,7,1,0],model:true,dank:'Kiosk: „Es leuchtet wieder!“'")
rep("title:'Lithium und Natrium sind beide weiche Metalle. Beide reagieren heftig mit Wasser. Was haben ihre Atome gemeinsam?'","title:'Lithium und Natrium sind beide weiche Metalle. Beide reagieren mit Wasser. Was haben ihre Atome gemeinsam?'")
rep("ok:'Richtig. Gleich viele Außenelektronen und ähnliches Verhalten. Ist das Zufall? Prüf es später bei Kalium.'","ok:'Richtig. Merk dir das. Du brauchst es noch.'")
rep("form:'Gebunden im Salz. Nicht als Natrium-Metall.',","form:'Gebunden im Salz. Nicht als Natrium-Metall.',dank:'Pommesbude: „Endlich wieder Salz!“',")
rep("'Geheimauftrag vom Feuerwerker. Er verrät nur einen Steckbrief: 3 Schalen und 2 Außenelektronen. Bau das Atom.',alltag:'Wunderkerzen, Fahrradrahmen, Mineralwasser.',form:'In der Wunderkerze elementar als Metall. Im Mineralwasser gebunden.'","'Geheimauftrag aus dem Schreibwarenladen. Der Kunde verrät nur einen Steckbrief: 3 Schalen und 2 Außenelektronen. Bau das Atom.',alltag:'Anspitzer aus Metall, Magnesiumfackel, Mineralwasser.',form:'Im Anspitzer elementar als Metall. Im Mineralwasser gebunden.',dank:'Schreibwarenladen: „Genau das war gemeint.“'")
rep("alltag:'Kochsalz.',form:'Gebunden im Salz. Nicht als giftiges Chlor-Gas.',","alltag:'Kochsalz.',form:'Gebunden im Salz. Nicht als giftiges Chlor-Gas.',hideV:true,skipAu:true,\n  post:{title:'Welche Karte in deinem Album verhält sich wie Chlor?',text:'Chlor: 2 | 8 | 7. Schau auf dein Atom und in dein Album.',\n   opts:[{t:'Fluor: 2 | 7',ok:true},{t:'Neon: 2 | 8',why:'Neon reagiert fast nie. Chlor reagiert heftig.'},{t:'Magnesium: 2 | 8 | 2',why:'Magnesium hat 3 Schalen wie Chlor. Aber es ist ein Metall, Chlor ein Gas.'}],\n   ok:'Richtig. Fluor und Chlor sind beide giftige Gase und reagieren heftig mit Metallen. Was haben ihre Atome gemeinsam? Schau genau hin.'},")
rep("alltag:'Füllgas in Glühlampen, Schutzgas beim Schweißen. Fast 1 % der Luft.',form:'Elementar: einzelne Atome.',","alltag:'Füllgas in Glühlampen, Schutzgas beim Schweißen. Fast 1 % der Luft.',form:'Elementar: einzelne Atome.',hideV:true,dank:'Schweißerei: „Passt. Weiter geht es.“',")
seg("  post:{title:'Argon reagiert fast nie. Zu welchen Karten passt es?'"," {z:19,","""  post:{title:'Sag vorher: Wie verhält sich der Stoff aus deinem Atom?',text:'Dein Atom: 2 | 8 | 8. Schau in dein Album.',
   opts:[{t:'Gas. Reagiert fast nie.',ok:true},{t:'Weiches Metall. Reagiert mit Wasser.',why:'So verhalten sich Lithium und Natrium. Schau auf deren äußerste Schale.'},{t:'Giftiges Gas. Reagiert heftig mit Metallen.',why:'So verhalten sich Fluor und Chlor. Schau auf deren äußerste Schale.'}],
   ok:'Richtig. Es ist Argon. Helium, Neon, Argon: Diese Gase reagieren fast nie. Sie heißen Edelgase.'}},
""")
rep("{z:19,hideV:true,","{z:19,hideV:true,skipAu:true,dank:'Obststand: „Bananen sind gerettet.“',")
rep("text:'Kalium hat 1 Außenelektron. Schau in dein Album: Welche Karten haben das auch?'","text:'Schau auf dein Atom und in dein Album.'")
rep("'Letzter Auftrag, vom Getränkemarkt: Im Mineralwasser steckt Calcium. Bau ein Calcium-Atom.'","'Letzter Auftrag, eine Reklamation vom Getränkemarkt: Dieses Calcium-Atom ist falsch gebaut. Finde den Fehler und bau es richtig.',rekl:[2,8,9,1],dank:'Getränkemarkt: „Jetzt stimmt es.“'")
rep("'<br>Im echten Periodensystem steht unter Kalium das Element Rubidium. Es hat 1 Außenelektron.'","'<br>Im echten Periodensystem steht direkt unter Kalium das Element Rubidium.'")
# Fragen: Raten lohnt sich nicht
rep("award(tries===0?50:20)}","if(tries<2)award(tries===0?50:20)}")
# Start: Steckbrief leer, Reklamation falsch vorbelegt
rep("var prev=G.i>0?MISSIONS[G.i-1].z:0,warm=prev>0&&prev<m.z;\n  P={p:warm?prev:1,s:warm?fill(prev):[0,0,0,0],tries:0,tip:G.level===1,tipUsed:false,shown:false};",
    "var prev=G.i>0?MISSIONS[G.i-1].z:0,warm=prev>0&&prev<m.z&&!m.steck&&!m.rekl&&!G.hunt;\n  P={p:m.rekl?m.z:(warm?prev:1),s:m.rekl?m.rekl.slice():(warm?fill(prev):[0,0,0,0]),tries:0,tip:G.level===1,tipUsed:false,shown:false};")
rep("warm?'Die Schmiede ist noch heiß. Du startest mit deinem '+EL[prev][1]+'-Atom und baust es um.':","m.rekl?'Der Kern stimmt. In der Hülle steckt ein Fehler. Setz die Elektronen mit Plus und Minus um.':warm?'Die Schmiede ist noch heiß. Du startest mit deinem '+EL[prev][1]+'-Atom und baust es um.':")
rep("setMode('plan');if(warm){setAtom(prev,EL[prev][2],fill(prev))}else{setAtom(1,0,[0,0,0,0])}","setMode('plan');setAtom(P.p,EL[P.p][2],P.s.slice());")
rep("if(P.tries===0&&!P.shown){G.serie++;G.firstTry++;bonus=Math.min(100,20*(G.serie-1))}else{G.serie=Math.floor(G.serie/2)}","if(P.tries===0&&!P.shown){G.serie++;G.firstTry++;bonus=Math.min(100,20*(G.serie-1))}")
rep("award(pts+bonus);renderCard(m,pts,bonus,st)","keepAlbum();award(pts+bonus);renderCard(m,pts,bonus,st)")
# Karte: Dank, Heft hinter Knopf, Abfrage nicht doppelt
rep("'<dl><dt>Dein Isotop</dt><dd>'+iso(m.z,e[2])+': '+pl(m.z,'Proton')+', '+pl(e[2],'Neutron')+'</dd><dt>Schalen</dt><dd id=\"sch-dd\">'+(G.level===1?f.join(' | '):'?')+'</dd>","'<dl><dt>Dein Isotop</dt><dd>'+iso(m.z,e[2])+': '+pl(m.z,'Proton')+', '+pl(e[2],'Neutron')+'</dd><dt>Schalen</dt><dd id=\"sch-dd\">?</dd>")
rep("'<p><b>+'+pts+' Punkte</b>'","(m.dank&&!G.hunt?'<p class=\"dank\">'+m.dank+'</p>':'')+'<p><b>+'+pts+' Punkte</b>'")
rep("'<div class=\"heftbox\">'+heft(m.z)+'<div><b>So zeichnest du es ins Heft</b><p>Volle Schalen zeichnest du als Paare. Außen stehen die ersten vier Elektronen einzeln, ab dem fünften als Paare.</p></div></div>'+\n    (m.extra?'<div class=\"merk\"><b>Zum Weiterdenken</b>'+m.extra+'</div>':'')+",
    "'<details class=\"heftd\"><summary>Fürs Heft: So zeichnest du es</summary><div class=\"heftbox\">'+heft(m.z)+'<div><p>Volle Schalen zeichnest du als Paare. Außen stehen die ersten vier Elektronen einzeln, ab dem fünften als Paare.</p></div></div></details>'+\n    (m.extra?'<div class=\"merk\"><b>'+(m.extraT||'Zum Weiterdenken')+'</b>'+m.extra+'</div>':'')+")
rep("  actions.next=function(){\n    function go(){G.i++;if(G.i>=MISSIONS.length){renderRaster()}else{startMission()}}",
    "  if(m.skipAu||G.hunt){solved=true;$('au-dd').textContent=au+(full?' · Schale voll':'');$('sch-dd').textContent=f.join(' | ');$('au-box').hidden=true;$('after').hidden=false}\n  actions.next=function(){\n    function go(){if(G.hunt){if(!G.hunt.length){G.hunt=null;renderResult();return}G.i=G.hunt.shift();startMission();return}\n      G.i++;if(G.i>=MISSIONS.length){renderRaster()}else{startMission()}}\n    function mod(){if(m.model&&!m.modelDone){m.modelDone=true;ask(Q_MODEL,'Modell-Check',go)}else{go()}}")
rep("if(m.profi&&G.level>=m.profi.min&&!m.profiDone){m.profiDone=true;ask(m.profi,'Profi-Frage',go)}else{go()}}","if(m.profi&&G.level>=m.profi.min&&!m.profiDone){m.profiDone=true;ask(m.profi,'Profi-Frage',mod)}else{mod()}}")
# Pruefung: Spielstand bleibt, Glanzkarten der ersten zwei Zeilen liegen schon
rep("G.phase='end';hud();setMode('idle');delete saved.run;store('atomschmiede-w1',saved);\n  var q=G.cards.slice().sort(function(a,b){return a-b}),placed=[],tries=0;",
    "G.phase='play';G.i=MISSIONS.length;saveRun();G.phase='end';hud();setMode('idle');\n  var all=G.cards.slice().sort(function(a,b){return a-b}),placed=all.filter(function(z){return z<=10&&G.stars[z]===3}),q=all.filter(function(z){return placed.indexOf(z)<0}),tries=0,pre=placed.length;")
rep("'<p>Zähl im Bild nach und tippe das passende Feld an.</p>","'<p>'+(pre&&placed.length===pre?'Deine '+pre+' Glanzkarten aus den ersten Zeilen liegen schon. Finde das Muster und lege die übrigen. ':'')+'Zähl im Bild nach und tippe das passende Feld an.</p>")
rep("ask(Q_BR,'Meisterprüfung',function(){ask(Q_MODEL,'Fast geschafft',renderSatz)})","ask(Q_BR,'Meisterprüfung',function(){G.sorted=true;keepAlbum();renderSatz()})")
rep("return h+'</span><span class=\"rleg\">Zeile: Zahl der Schalen · Spalte: Zahl der Außenelektronen</span>'}","return h+'</span><span class=\"rleg\">Zeile: Zahl der Schalen · Spalte: Zahl der Außenelektronen'+(he8?'. Ausnahme Helium: Seine Schale ist mit 2 voll.':'')+'</span>'}")
# Speichern: Album dauerhaft, Weiterspielen auch in der Pruefung
rep("function saveRun(){if(G.phase!=='play')return;saved.run={i:G.i,score:G.score,serie:G.serie,cards:G.cards,firstTry:G.firstTry,name:G.name,stars:G.stars,pre:!!MISSIONS[G.i].preDone};store('atomschmiede-w1',saved)}",
    "function saveRun(){if(G.phase!=='play'||G.hunt)return;saved.run={i:G.i,score:G.score,serie:G.serie,cards:G.cards,firstTry:G.firstTry,name:G.name,stars:G.stars,pre:!!(MISSIONS[G.i]&&MISSIONS[G.i].preDone)};store('atomschmiede-w1',saved)}\n// Das Album bleibt auf dem Gerät, auch nach dem Ende und nach einem Neustart\nfunction keepAlbum(){var a=saved.album||{cards:[],stars:{}};G.cards.forEach(function(z){if(a.cards.indexOf(z)<0)a.cards.push(z);a.stars[z]=Math.max(a.stars[z]||0,G.stars[z]||1)});if(G.sorted)a.sorted=true;saved.album=a;store('atomschmiede-w1',saved)}")
rep("if(r&&typeof r.i==='number'&&r.i>0&&r.i<MISSIONS.length&&(r.name||'')===G.name){","if(r&&typeof r.i==='number'&&r.i>=0&&r.i<=MISSIONS.length&&(r.name||'').toLowerCase()===G.name.toLowerCase()){var ex=r.i>=MISSIONS.length;")
rep("<p class=\"lead\">Du warst bei Auftrag '+(r.i+1)+' von '+MISSIONS.length+' und hast '+(r.score||0)+' Punkte.</p>'","<p class=\"lead\">Du warst '+(ex?'in der Meisterprüfung':'bei Auftrag '+(r.i+1)+' von '+MISSIONS.length)+' und hast '+(r.score||0)+' Punkte.</p>'")
rep("for(var i=0;i<G.i;i++){MISSIONS[i].preDone=true}if(r.pre)MISSIONS[G.i].preDone=true;hud();startMission()};","for(var i=0;i<Math.min(G.i,MISSIONS.length);i++){MISSIONS[i].preDone=true}hud();if(ex){renderRaster();return}if(r.pre)MISSIONS[G.i].preDone=true;startMission()};")
# Album zeigt den dauerhaften Stand
seg("$('b-album').addEventListener('click',function(){","$('album-close')","""$('b-album').addEventListener('click',function(){
  var g=$('album-grid'),a=saved.album||{cards:[],stars:{}},cards=a.cards.slice(),sorted=G.sorted||a.sorted;g.innerHTML='';
  G.cards.forEach(function(z){if(cards.indexOf(z)<0)cards.push(z)});function st(z){return Math.max(a.stars[z]||0,G.stars[z]||0)||1}
  $('album-empty').hidden=cards.length>0;var gl=cards.filter(function(z){return st(z)===3}).length;
  $('album-note').textContent=sorted?'Dein Raster ist ein Ausschnitt aus dem Periodensystem. '+gl+' von '+cards.length+' sind Glanzkarten.':cards.length+' von '+MISSIONS.length+' Karten, davon '+gl+' Glanzkarten. In der Meisterprüfung ordnest du sie. Dann zeigt sich ein Muster.';
  if(sorted){var o=G.stars;G.stars=a.stars;g.innerHTML='<div style="grid-column:1/-1">'+rasterHTML(cards,true,false)+'</div>';G.stars=o;$('album').hidden=false;return}
  cards.sort(function(x,y){return x-y}).forEach(function(z){var d=document.createElement('div');d.className='mini'+(st(z)===3?' glanz':'');
    d.innerHTML='<small>'+z+' '+stars(st(z))+'</small><b>'+EL[z][0]+'</b><span>'+EL[z][1]+'</span><em>'+used(fill(z)).join(' | ')+'</em>';g.appendChild(d)});
  for(var i=cards.length;i<MISSIONS.length;i++){var d=document.createElement('div');d.className='mini leer';d.innerHTML='<b>?</b>';g.appendChild(d)}
  $('album').hidden=false});
""")
# Merksatz kuerzer
seg("var SATZ=","function renderSatz(){","var SATZ=['Die Zahl der ',['Protonen','Neutronen','Elektronen'],' legt fest, welches Element es ist. Ein Atom ist ungeladen: Es hat gleich viele Elektronen wie Protonen. Die erste Schale fasst ',['2','8','18'],' Elektronen, die zweite 8, die dritte bis zum Calcium ebenfalls ',['8','18','2'],'. Erst wenn eine Schale ',['voll','halb voll','leer'],' ist, wird die nächste besetzt. Elemente mit gleich vielen ',['Außenelektronen','Neutronen','Schalen'],' verhalten sich ähnlich.'];\n")
# Ergebnis: Meisterbrief, Feier, Glanzjagd
rep("G.phase='done';hud();setAtom(20,20,fill(20));","G.phase='done';hud();setAtom(20,20,fill(20));delete saved.run;keepAlbum();if(!G.huntDone)fxForge();\n  var miss=[];MISSIONS.forEach(function(mm,ix){if(G.stars[mm.z]!==3)miss.push(ix)});")
rep("'<div class=\"merk\"><b>So geht es weiter</b>Dein Raster ist der Anfang des Periodensystems. In Welt 2 füllst du es weiter. Schau jetzt in dein Album.</div>'+",
    "'<div class=\"brief\"><small>Meisterbrief</small><b>'+esc(G.name||'Lehrling')+'</b><span>'+rank(G.score)+' · '+(MISSIONS.length-miss.length)+' Glanzkarten</span></div>'+\n    (miss.length?'<button class=\"btn\" type=\"button\" data-act=\"hunt\">Glanzjagd: Dir fehlen noch '+miss.length+'</button><p class=\"dim\">Bau nur diese Atome noch einmal. Die Punkte kommen dazu.</p>':'<p class=\"fb ok\">Alle '+MISSIONS.length+' Glanzkarten. Mehr geht nicht.</p>')+\n    '<div class=\"merk\"><b>So geht es weiter</b>Dein Raster ist der Anfang des Periodensystems. In Welt 2 füllst du es weiter. Schau jetzt in dein Album.</div>'+")
rep("'<button class=\"btn\" type=\"button\" data-act=\"again\">Noch einmal spielen</button>');","'<button class=\"btn ghost\" type=\"button\" data-act=\"again\">Ganz von vorn spielen</button>');\n  actions.hunt=function(){G.hunt=miss.slice();G.huntDone=true;G.phase='play';G.i=G.hunt.shift();startMission()};")
rep("for(i=0;i<MISSIONS.length;i++){MISSIONS[i].postDone=false}","for(i=0;i<MISSIONS.length;i++){MISSIONS[i].postDone=false;MISSIONS[i].modelDone=false}G.hunt=null;G.huntDone=false;")
rep("if(after!==before){setTimeout(function(){toast('Neuer Rang: '+after);","if(after!==before){setTimeout(function(){var fl=$('flash');fl.classList.remove('on');void fl.offsetWidth;fl.classList.add('on');toast('Neuer Rang: '+after);")
rep("In dieser Schmiede baust du sie selbst.","Du fängst als Lehrling in der Atomschmiede an. Kunden aus der ganzen Stadt bestellen Atome bei dir.")
rep('<div class="eyebrow">Welt 1 · Testversion</div>','<div class="eyebrow">Welt 1 · Kern und Hülle</div>')
rep(".satz{font-size:19px;line-height:2.1}",".dank{font-size:16px;color:var(--gut);font-weight:700}\n.heftd summary{cursor:pointer;font-weight:700;color:var(--stahl);padding:8px 0;font-size:16px}\n.brief{border:2px solid var(--funke);border-radius:18px;padding:16px;text-align:center;background:linear-gradient(160deg,rgba(255,214,107,.18),var(--fach));box-shadow:0 0 26px rgba(255,214,107,.3);display:flex;flex-direction:column;gap:2px}\n.brief small{letter-spacing:.14em;text-transform:uppercase;color:var(--funke);font-weight:700}.brief b{font-family:var(--f-display);font-size:30px}.brief span{color:var(--asche)}\n.satz{font-size:19px;line-height:2.1}")
open(p,'w').write(s)
js=re.findall(r'<script>(.*?)</script>',s,re.S);open('/tmp/chk.js','w').write('\n'.join(js));print('ok',len(s))
