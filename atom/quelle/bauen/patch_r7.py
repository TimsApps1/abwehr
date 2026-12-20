
import re
p='/home/claude/atomschmiede/index.html';s=open(p).read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
rep("function pl(n,w){return n+' '+(n===1?w:w+(w==='Proton'||w==='Neutron'||w==='Elektron'?'en':''))}","function pl(n,w){return n+' '+(n===1?w:w+(/on$/.test(w)?'en':''))}")
rep("fasst ',['2','8','18'],' Elektronen","fasst ',['2','8','4'],' Elektronen")
rep("bis zum Calcium ebenfalls ',['8','18','2'],'.","bis zum Calcium ebenfalls ',['8','6','2'],'.")
rep("'<p>Im Bild ist ein Natrium-Atom mit 11 Elektronen. Gleich reißt du sie einzeln ab. Was vermutest du?</p>'","'<p>Im Bild ist ein Natrium-Atom mit 11 Elektronen. Alle sind auf einem Ring gezeichnet. Ob das stimmt, prüfst du jetzt: Du reißt sie einzeln ab. Was vermutest du?</p>'")
rep("data-act=\"fresh\">Mit der Einführung von vorn</button>","data-act=\"fresh\">Zurück zur Übersicht</button>")
rep('<span class="chip" id="h-auftrag">Testversion</span>','<button class="chip" id="b-hub" type="button" hidden>Zur Übersicht</button>\n    <span class="chip" id="h-auftrag">Lehrling</span>')
rep("(G.phase==='start'?'Lehrling':'Welt 1')","(G.phase==='start'?'Lehrling':G.phase==='hub'?'Übersicht':'Atomschmiede')")
# Schalen-Schilder: nur besetzte Schalen und die nächste, auf dem Kreis verteilt, damit sie sich im Hochformat nicht überlappen
rep("""  for(var i=0;i<4;i++){c[i].style.left=cx+'px';c[i].style.top=(cy-rpx(RAD[i]))+'px';c[i].getElementsByTagName('b')[0].textContent=A.shells[i]}""",
"""  var last=-1,i,prev=1e9;for(i=0;i<4;i++){if(A.shells[i]>0)last=i}
  for(i=0;i<4;i++){var on=i<=last+1,y=Math.min(cy-rpx(RAD[i]),prev-50);if(on)prev=y;
    c[i].style.display=on?'':'none';c[i].style.left=cx+'px';c[i].style.top=Math.max(24,y)+'px';c[i].getElementsByTagName('b')[0].textContent=A.shells[i]}""")
rep("/* ---------- Start ---------- */","""// Knopf zurück zur Übersicht, in jedem Baustein
$('b-hub').addEventListener('click',function(){if(G.phase==='round'||G.phase==='hub'||G.phase==='start')return;if(GF)goldOff();$('stage').classList.remove('isoon');$('album').hidden=true;hub()});
setInterval(function(){var b=$('b-hub');if(b)b.hidden=['start','hub','round'].indexOf(G.phase)>=0},400);
// Die Testanzeige oben rechts sieht nur, wer ?test an die Adresse hängt
if(/[?&]test/.test(location.search))document.body.classList.add('test');

/* ---------- Start ---------- */""")
rep(".satz{font-size:19px;line-height:2.1}","@media (max-aspect-ratio:1/1){.rl small{display:inline!important;font-size:12px}}\n#fps{display:none}body.test #fps{display:block}\n.rl button{width:44px!important;height:44px!important}\n.satz{font-size:19px;line-height:2.1}")
i=s.index("function renderRaster(){");j=s.index("/* ---------- Merksatz und Ergebnis ---------- */")
s=s[:i]+"""function renderRaster(){
  var a0=saved.album;if(a0&&a0.cards&&(a0.name||'').toLowerCase()===G.name.toLowerCase()){a0.cards.forEach(function(z){if(G.cards.indexOf(z)<0)G.cards.push(z);G.stars[z]=Math.max(G.stars[z]||0,(a0.stars||{})[z]||1)})}
  if(G.cards.length<6){setMode('idle');panel('<div class="eyebrow">Meisterprüfung</div><h2>Dir fehlen noch Karten</h2><p class="lead">Für die Meisterprüfung brauchst du mindestens 6 Karten in deinem Album. Du hast '+G.cards.length+'.</p><p>Die Karten bekommst du bei den Aufträgen der Schmiede.</p><button class="btn" type="button" data-act="tohub">Zurück zur Übersicht</button>');actions.tohub=hub;return}
  G.phase='end';hud();setMode('idle');setAtom(2,2,[2,0,0,0]);
  panel('<div class="eyebrow">Meisterprüfung</div><h2>Zeig, was du kannst</h2><p class="lead">Drei Teile, dann bekommst du deinen Meisterbrief.</p>'+
    '<div class="merk"><ul><li>Ein Atom, das du noch nie gebaut hast. Ohne Merkhilfe.</li><li>Zwei Rätsel zu deinen Karten.</li><li>Dein Merksatz.</li></ul></div><button class="btn" type="button" data-act="mgo">Los</button>');
  actions.mgo=function(){meisterBuild(15,function(){
    Q_HE.title='Wohin gehört Helium?';Q_HE.text='Helium: 2. Neon: 2 | 8. Argon: 2 | 8 | 8. Magnesium: 2 | 8 | 2.<br>Helium hat 2 Außenelektronen, genau wie Magnesium. Magnesium ist aber ein Metall. Helium ist ein Gas und reagiert fast nie.';
    setAtom(2,2,[2,0,0,0]);
    ask(Q_HE,'Meisterprüfung · Teil 2',function(){setAtom(19,20,fill(19));
      Q_RB.text='Rubidium hat 37 Elektronen. In seiner äußersten Schale sitzt 1 Elektron. Du hast es noch nie gesehen.';
      ask(Q_RB,'Meisterprüfung · Teil 2',function(){G.sorted=true;keepAlbum();renderSatz()})})})};
}
// Übertragung: ein Atom bauen, das in den Aufträgen nicht vorkam, ohne Merkhilfe
function meisterBuild(z,done){
  var m={z:z},tries=0;P={p:1,s:[0,0,0,0],tries:0,tip:false,tipUsed:false,shown:false};
  panel('<div class="eyebrow">Meisterprüfung · Teil 1</div><h2>Bau ein Atom mit '+pl(z,'Proton')+'</h2>'+
    '<p>So eines hast du noch nie gebaut. Diesmal ohne Merkhilfe.</p><div class="group"><h3>Dein Atom</h3><p class="live" id="p-live"></p><p class="live" id="s-live"></p></div>'+
    '<p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="mcheck">Atom prüfen</button>');
  setMode('plan');setAtom(1,0,[0,0,0,0]);tray(['p','e']);ringsOn(true);
  onTray=function(k,d){if(k!=='p')return;var v=clamp(P.p+d,1,20);if(v===P.p)return;
    P.p=v;A.p=v;A.n=EL[v][2];if(T)buildNucleus(false);pulseT=now();tone(d>0?300:240,d>0?430:180,0.08,'triangle',0.07);planShow()};
  actions.mcheck=function(){var msg=check(m);
    if(msg){tries++;planMsg(msg);shake=1;tone(200,110,0.25,'sawtooth',0.07);return}
    setMode('idle');award(tries===0?100:tries<3?50:20);fxForge();tone(392,784,0.35,'triangle',0.1);
    panel('<div class="eyebrow">Meisterprüfung · Teil 1</div><h2>Stimmt: '+EL[z][1]+'</h2><p class="lead">'+used(fill(z)).join(' | ')+'. '+warum(z)+'</p><button class="btn" type="button" data-act="mnext">Weiter</button>');
    actions.mnext=done};
  planShow();
}

"""+s[j:]
rep("{t:'Es bleibt bei Magnesium und Calcium. Nur die Zahl zählt.',why:'Dann stünde ein Gas, das fast nie reagiert, bei zwei Metallen.'}","{t:'Zu Magnesium und Calcium. Nur die Zahl zählt.',why:'Dann stünde ein Gas, das fast nie reagiert, bei zwei Metallen.'}")
rep("Dein Raster ist der Anfang des Periodensystems. Schau jetzt in dein Album.","Im Baustein Ordnung wie Mendelejew siehst du, wie das Periodensystem entstanden ist. Schau jetzt in dein Album.")
rep("Dein Raster ist ein Ausschnitt aus dem Periodensystem.","Deine Karten, geordnet nach Schalen und Außenelektronen.",2)
open(p,'w').write(s)
js=re.findall(r'<script>(.*?)</script>',s,re.S);open('/tmp/chk.js','w').write('\n'.join(js));print('r7 ok',len(s))
