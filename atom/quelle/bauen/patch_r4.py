import re
p='/home/claude/atomschmiede/index.html';s=open('/home/claude/index_runde3.html').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
def seg(a,b,new):
    global s
    i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
# --- Lernen ---
rep("  setAtom(11,12,[2,8,1,0]);\n  if(d.phase==='play'","  setAtom(11,12,[0,0,0,11]);\n  if(d.phase==='play'")
rep("actions.guess=function(b){guess=b.getAttribute('data-g');","actions.guess=function(b){guess=b.getAttribute('data-g');Q_RIP2.ok='Richtig. Diese Gruppen heißen Schalen. Je näher am Kern, desto fester sitzt ein Elektron. Deine Vermutung war: „'+guess+'“ '+(guess.indexOf('Manche')===0?'Sie stimmt.':'Die Balken zeigen etwas anderes.');")
rep("Alle 11 Elektronen sind ab. Die hohen Balken sind gestaucht gezeichnet, sonst passen sie nicht ins Bild.","Alle 11 Elektronen sind ab. Alle Balken sind gestaucht gezeichnet, die hohen am stärksten. Sonst passen sie nicht ins Bild.")
rep("<h2>So sieht dein Natrium-Atom wirklich aus</h2>","<h2>So zeigt das Schalenmodell dein Natrium-Atom</h2>")
rep("alltag:'Zahnpasta. Sie härtet den Zahnschmelz.'","alltag:'Zahnpasta. Fluor-Verbindungen darin härten den Zahnschmelz.'")
rep("8:'Gas. Ohne Sauerstoff brennt nichts.',","");rep("13:'Leichtes Metall.',","")
rep("alltag:'Bleistiftmine. Sie besteht aus Graphit und Ton.',form:'Elementar: Graphit ist reiner Kohlenstoff.'}","alltag:'Bleistiftmine. Sie besteht aus Graphit und Ton.',form:'Elementar: Graphit ist reiner Kohlenstoff.',dank:'Stiftefabrik: „Schreibt wie neu.“',\n  pre:{title:'Kohlenstoff hat 6 Elektronen. Wie verteilen sie sich?',text:'',\n   opts:[{t:'2 | 4',ok:true},{t:'Alle 6 in einer Schale',why:'Die erste Schale fasst nur 2 Elektronen.'},{t:'2 | 2 | 2',why:'Die zweite Schale fasst 8. Sie ist mit 2 noch nicht voll.'}],\n   ok:'Richtig. Bau es und prüf, ob es stimmt.'}}")
rep("ok:'Richtig. Fluor und Chlor sind beide giftige Gase und reagieren heftig mit Metallen. Was haben ihre Atome gemeinsam? Schau genau hin.'","ok:'Richtig. Fluor und Chlor sind beide giftige Gase und reagieren heftig mit Metallen. Vergleiche im Album ihre äußerste Schale.'")
rep("   ok:'Richtig. Kalium reagiert sogar noch heftiger als Natrium. Du hast das Verhalten aus dem Bau des Atoms vorhergesagt.'}},","   ok:'Richtig. Kalium reagiert sogar noch heftiger als Natrium. Du hast das Verhalten aus dem Bau des Atoms vorhergesagt.'},\n  post2:{title:'Woran hast du das erkannt?',text:'Lithium, Natrium und Kalium verhalten sich ähnlich.',\n   opts:[{t:'An der Zahl der Außenelektronen',ok:true},{t:'An der Zahl der Schalen',why:'Lithium hat 2 Schalen, Natrium 3, Kalium 4. Trotzdem verhalten sie sich ähnlich.'},{t:'An der Zahl der Protonen',why:'Jedes Element hat eine andere Protonenzahl.'}],\n   ok:'Richtig. Gleich viele Außenelektronen, ähnliches Verhalten. Das ist deine Regel.'}},")
seg("  pre:{title:'Calcium hat ein Elektron mehr als Kalium. Wohin kommt es?'","  post:{title:'Zu welcher Karte passt Calcium?'","")
rep("ok:'Richtig. Es kommt auf die Außenelektronen an. Gleich ordnest du alle Karten danach.'","ok:'Richtig. Gleich ordnest du alle deine Karten.'")
rep("  actions.forge=function(){var msg=check(m);\n    if(msg){P.tries++;planMsg(msg);shake=1;tone(200,110,0.25,'sawtooth',0.07);G.serie=Math.floor(G.serie/2);",
    "  actions.forge=function(){var msg=check(m);\n    if(msg){if(m.rekl&&P.tries===0)msg='Der Fehler steckt noch drin. Prüf jede Schale: Ist sie voll, bevor die nächste beginnt?';\n      P.tries++;planMsg(msg);shake=1;tone(200,110,0.25,'sawtooth',0.07);if(P.tries===1)G.serie=Math.floor(G.serie/2);")
# Leuchten: golden nur bei voller Schale; sonst nur auf Stufe 1 und bei den ersten beiden Karten
rep("setMode('idle');var so=shOf(fill(m.z));A.hi=so[0]-1;A.hiFull=so[1]===(so[0]===1?2:8);","setMode('idle');var so=shOf(fill(m.z));A.hiFull=so[1]===(so[0]===1?2:8);A.hi=(A.hiFull||G.level===1||G.i<2)?so[0]-1:-1;")
rep("<p class=\"dim\">Die äußerste besetzte Schale leuchtet im Bild. Zähl nach.</p>","<p class=\"dim\">Außenelektronen sind die Elektronen in der äußersten besetzten Schale. Zähl im Bild nach.</p>")
rep("planMsg('Noch nicht. Zähl die Elektronen in der Schale, die im Bild leuchtet.')","planMsg('Noch nicht. Zähl die Elektronen in der äußersten besetzten Schale.')")
rep("if(m.post&&!m.postDone){m.postDone=true;ask(m.post,m.hideV?'Deine Vorhersage':'Karten vergleichen',prof)}else{prof()}};","function p2(){if(m.post2&&!m.post2Done){m.post2Done=true;ask(m.post2,'Deine Regel',prof)}else{prof()}}\n    if(m.post&&!m.postDone){m.postDone=true;ask(m.post,m.hideV?'Deine Vorhersage':'Karten vergleichen',p2)}else{p2()}};")
# --- Spass und Fehler ---
rep("var st=P.shown?1:(P.tries===0&&!P.tipUsed?3:(P.tries<=1?2:1));","var st=P.shown?1:(P.tries===0?3:(P.tries<=1?2:1));if(G.hunt&&st<3)pts=10;")
rep("if(P.tries===0&&!P.shown){G.serie++;G.firstTry++;","if(P.tries===0&&!P.shown){G.serie++;if(!G.hunt)G.firstTry++;")
rep("(st<3?'. Drei Sterne gibt es beim ersten Versuch ohne Tipp.':'')","(st<3?'. Drei Sterne gibt es beim ersten Versuch.':'')")
rep("keepAlbum();award(pts+bonus);renderCard(m,pts,bonus,st)","keepAlbum();award(pts+bonus);saveRun(1);renderCard(m,pts,bonus,st)")
rep("function saveRun(){if(G.phase!=='play'||G.hunt)return;saved.run={i:G.i,","function saveRun(nx){if(G.phase!=='play'||G.hunt)return;nx=nx||0;saved.run={i:G.i+nx,")
rep("pre:!!(MISSIONS[G.i]&&MISSIONS[G.i].preDone)}","pre:!nx&&!!(MISSIONS[G.i]&&MISSIONS[G.i].preDone)}")
rep("function keepAlbum(){var a=saved.album||{cards:[],stars:{}};","function keepAlbum(){var a=saved.album;if(!a||(a.name||'').toLowerCase()!==G.name.toLowerCase()){a={cards:[],stars:{},name:G.name}}")
rep("warm=prev>0&&prev<m.z&&!m.steck&&!m.rekl&&!G.hunt;","warm=prev>0&&prev<m.z&&!m.rekl&&(G.hunt||!m.steck);")
rep(",pre=placed.length;",",pre=placed.length;if(pre&&!G.rasterPaid){G.rasterPaid=true;award(pre*20)}")
rep("delete saved.run;keepAlbum();if(!G.huntDone)fxForge();\n  var miss=[];MISSIONS.forEach(function(mm,ix){if(G.stars[mm.z]!==3)miss.push(ix)});","delete saved.run;keepAlbum();\n  var miss=[];MISSIONS.forEach(function(mm,ix){if(G.stars[mm.z]!==3)miss.push(ix)});if(!G.huntDone||!miss.length)fxForge();")
rep("'<p class=\"fb ok\">Alle '+MISSIONS.length+' Glanzkarten. Mehr geht nicht.</p>'","'<p class=\"fb ok\">Alle '+MISSIONS.length+' Glanzkarten! Dein Meisterbrief ist jetzt golden. Zeig ihn deiner Lehrkraft.</p>'")
rep("G.hunt=null;G.huntDone=false;","MISSIONS[i-1].post2Done=false;G.hunt=null;G.huntDone=false;G.rasterPaid=false;".replace("MISSIONS[i-1].post2Done=false;",""))
rep("G.stars={};G.sorted=false;X={p:1,n:0,e:1,q1:false,ch:{p:false,n:false,e:false}};renderExplore()};","G.stars={};G.sorted=false;G.phase='play';for(i=0;i<MISSIONS.length;i++){MISSIONS[i].post2Done=false}startMission()};")
# Wiedereinstieg nach dem Ende: Album laden, Glanzjagd oder neu spielen
rep("  }else{renderExplore()}\n}","""  }else{
    var a=saved.album;
    if(a&&a.sorted&&a.cards&&a.cards.length&&(a.name||'').toLowerCase()===G.name.toLowerCase()){
      var miss=[];MISSIONS.forEach(function(mm,ix){if((a.stars||{})[mm.z]!==3)miss.push(ix)});
      panel('<div class="eyebrow">Willkommen zurück</div><h2>'+esc(G.name||'Lehrling')+', deine Schmiede wartet</h2><p class="lead">Du hast '+(MISSIONS.length-miss.length)+' von '+MISSIONS.length+' Glanzkarten.</p>'+
        (miss.length?'<button class="btn" type="button" data-act="hunt0">Glanzjagd: Dir fehlen noch '+miss.length+'</button>':'')+
        '<button class="btn'+(miss.length?' ghost':'')+'" type="button" data-act="quick">Alle Aufträge neu spielen</button><button class="btn ghost" type="button" data-act="fresh">Mit der Einführung von vorn</button>');
      actions.hunt0=function(){G.cards=a.cards.slice();G.stars=JSON.parse(JSON.stringify(a.stars||{}));G.sorted=true;for(var i=0;i<MISSIONS.length;i++){MISSIONS[i].preDone=MISSIONS[i].postDone=MISSIONS[i].post2Done=MISSIONS[i].profiDone=MISSIONS[i].modelDone=true}
        G.hunt=miss.slice();G.huntDone=true;G.phase='play';G.i=G.hunt.shift();hud();startMission()};
      actions.quick=function(){G.phase='play';G.i=0;startMission()};
      actions.fresh=function(){renderExplore()};
    }else{renderExplore()}
  }
}""")
# Album: Verhalten der Stoffe steht dabei, bei verdeckten Karten erst nach der Vorhersage
rep("d.innerHTML='<small>'+z+' '+stars(st(z))+'</small><b>'+EL[z][0]+'</b><span>'+EL[z][1]+'</span><em>'+used(fill(z)).join(' | ')+'</em>';g.appendChild(d)});","var hid=MISSIONS.some(function(mm){return mm.z===z&&mm.hideV&&!mm.postDone&&!sorted&&!a.sorted});\n    d.innerHTML='<small>'+z+' '+stars(st(z))+'</small><b>'+EL[z][0]+'</b><span>'+EL[z][1]+'</span><em>'+used(fill(z)).join(' | ')+'</em><u>'+(hid?'Als Stoff: ?':(VERH[z]||''))+'</u>';g.appendChild(d)});")
rep(".mini.glanz{border-color:var(--funke)}",".mini u{display:block;text-decoration:none;font-size:12.5px;color:var(--asche);margin-top:3px}#album-grid{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}\n.mini.glanz{border-color:var(--funke)}")
# Gedrueckt halten zaehlt weiter (Protonen, Plus und Minus an den Schalen)
rep("/* ---------- Start ---------- */","""// Gedrückt halten zählt weiter: spart Tipper bei großen Atomen
(function(){var tm=null,iv=null;function stop(){clearTimeout(tm);clearInterval(iv);tm=iv=null}
  function down(ev){var b=ev.target.closest?ev.target.closest('button'):null;if(!b||mode!=='plan')return;
    if(!(b.getAttribute('data-t')==='p'||b.parentNode.className==='rl'))return;stop();
    tm=setTimeout(function(){iv=setInterval(function(){if(!document.body.contains(b)||mode!=='plan'){stop();return}b.click()},130)},420)}
  ['tray','rings'].forEach(function(id){var el=$(id);el.addEventListener('pointerdown',down);['pointerup','pointercancel','pointerleave'].forEach(function(n){el.addEventListener(n,stop)})});
})();

/* ---------- Start ---------- */""")
open(p,'w').write(s)
js=re.findall(r'<script>(.*?)</script>',s,re.S);open('/tmp/chk.js','w').write('\n'.join(js));print('ok',len(s))
