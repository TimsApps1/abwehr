import re
p='/home/claude/atomschmiede/index.html';s=open('/home/claude/index_vor_runde2.html').read()
# Plus-Knopf-Fassung ist die Basis: index_vor_runde2 wurde vor dem Plus gesichert? Pruefen
assert 'data-d=\\"1\\" aria-label=\\"Ein Elektron in die' in s or "Ein Elektron in die" in s, 'Plus fehlt'
def seg(a,b,new):
    global s
    i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]);s=s.replace(a,b)
heft=s[s.index('// Heft-Ansicht'):s.index('function renderCard')]
seg('var RULES=','var Q_EXPLORE=',open('data.js').read())
seg('function renderShellInfo(){','/* ---------- Merksatz und Ergebnis ---------- */',open('play.js').read().replace('//HEFT//\n',heft)+'\n')
rep("ask(Q_NEUTRON,'Noch eine Beobachtung',renderShellInfo)","ask(Q_NEUTRON,'Noch eine Beobachtung',renderRip)")
seg("var SATZ=","function renderSatz(){","var SATZ=['Die Zahl der ',['Protonen','Neutronen','Elektronen'],' legt fest, welches Element es ist. Neutronen sind ',['ungeladen','positiv geladen','negativ geladen'],' und machen den Kern schwerer. Ein Atom ist ungeladen: Es hat gleich viele ',['Elektronen','Neutronen'],' wie Protonen. Die erste Schale fasst ',['2','8','18'],' Elektronen, die zweite ',['8','2','10'],', die dritte bis zum Calcium ebenfalls ',['8','18','2'],'. Erst wenn eine Schale ',['voll','halb voll','leer'],' ist, wird die nächste besetzt. Elemente mit gleich vielen ',['Außenelektronen','Neutronen','Schalen'],' verhalten sich ähnlich.'];\n")
rep("<h2>Bau deinen Merksatz</h2>","<h2>Dein Meisterbrief: Bau den Merksatz</h2>")
rep("if(G.level===3)h+='<p>Schreib zuerst selbst ins Heft: Was legt fest, welches Element ein Atom ist? Wie werden die Schalen besetzt? Vergleiche dann hier.</p>';","if(G.level===3)h+='<p>Schreib zuerst selbst ins Heft: Was legt fest, welches Element ein Atom ist? Wie werden die Schalen besetzt? Woran erkennst du Elemente, die sich ähnlich verhalten? Vergleiche dann hier.</p>';")
rep("'<div class=\"facts\"><div><b>'+G.score+'</b>Punkte</div><div><b>'+G.cards.length+'</b>Karten im Album</div>","'<div class=\"facts\"><div><b>'+G.score+'</b>Punkte</div><div><b>'+G.cards.filter(function(z){return G.stars[z]===3}).length+' von '+G.cards.length+'</b>Glanzkarten</div>")
rep("'<div class=\"merk\"><b>So geht es weiter</b>In Welt 2 ordnest du deine Karten. Lithium und Natrium landen dabei untereinander. Warum wohl?</div>'+","'<div class=\"merk\"><b>So geht es weiter</b>Dein Raster ist der Anfang des Periodensystems. In Welt 2 füllst du es weiter. Schau jetzt in dein Album.</div>'+")
rep("G.i=0;G.score=0;G.serie=0;G.cards=[];G.firstTry=0;","for(i=0;i<MISSIONS.length;i++){MISSIONS[i].postDone=false}G.i=0;G.score=0;G.serie=0;G.cards=[];G.firstTry=0;G.stars={};G.sorted=false;")
rep("A.ghost=false;\n","A.ghost=false;A.hi=-1;A.hiFull=false;G.stars={};G.sorted=false;\n")
rep("var RANKS=[[0,'Neuling'],[400,'Laborassistenz'],[900,'Schmiedeprofi'],[1500,'Laborleitung']];","var RANKS=[[0,'Lehrling'],[500,'Laborassistenz'],[1200,'Schmiedeprofi'],[2000,'Laborleitung'],[2800,'Legende der Schmiede']];")
rep("u=o.shells[i].material.uniforms.o;\n","u=o.shells[i].material.uniforms.o;\n    var hi=A.hi===i&&mode==='idle';o.shells[i].material.uniforms.c.value.setHex(hi?(A.hiFull?0xffd66b:0xffa05c):0x86d6ff);if(hi)tg=A.hiFull?2.4:1.6;\n")
rep("function setAtom(p,n,shells,opt){","function setAtom(p,n,shells,opt){A.hi=-1;")
seg("$('b-album').addEventListener('click',function(){","$('album-close')","""$('b-album').addEventListener('click',function(){
  var g=$('album-grid');g.innerHTML='';$('album-empty').hidden=G.cards.length>0;
  $('album-note').textContent=G.sorted?'Dein Raster ist ein Ausschnitt aus dem Periodensystem. Goldene Felder sind Glanzkarten.':G.cards.length+' von '+MISSIONS.length+' Karten. In der Meisterprüfung ordnest du sie. Dann zeigt sich ein Muster.';
  if(G.sorted){g.innerHTML='<div style="grid-column:1/-1">'+rasterHTML(G.cards,true,false)+'</div>';$('album').hidden=false;return}
  G.cards.slice().sort(function(a,b){return a-b}).forEach(function(z){var d=document.createElement('div');d.className='mini'+(G.stars[z]===3?' glanz':'');
    d.innerHTML='<small>'+z+' '+stars(G.stars[z]||1)+'</small><b>'+EL[z][0]+'</b><span>'+EL[z][1]+'</span><em>'+used(fill(z)).join(' | ')+'</em>';g.appendChild(d)});
  for(var i=G.cards.length;i<MISSIONS.length;i++){var d=document.createElement('div');d.className='mini leer';d.innerHTML='<b>?</b>';g.appendChild(d)}
  $('album').hidden=false});
""")
rep('<p class="dim">In Welt 2 ordnest du diese Karten. Dann zeigt sich ein Muster.</p>','<p class="dim" id="album-note"></p>')
rep("tone(330,660,0.25,'triangle',0.1);renderExplore();\n};","tone(330,660,0.25,'triangle',0.1);begin();\n};")
rep("Dein Handy, die Luft, das Salz auf den Pommes: Alles besteht aus Atomen. Hier baust du sie selbst.","Dein Handy, die Luft, das Salz auf den Pommes: Alles ist aus Atomen aufgebaut. In dieser Schmiede baust du sie selbst.")
rep("Der Punkt hier ist noch zu groß gezeichnet. Fast alles ist leer.","Der Punkt hier ist noch zu groß gezeichnet. Fast die ganze Masse sitzt in diesem winzigen Kern.")
rep("Auch wichtig: Elektronen fahren nicht auf festen Bahnen. Eine Schale zeigt, wie viel Energie ein Elektron hat.","Auch wichtig: Elektronen fahren nicht auf festen Bahnen. Eine Schale zeigt, wie fest ein Elektron gehalten wird.")
css=""".bars{display:flex;align-items:flex-end;gap:4px;height:120px;padding:6px 8px 0;border:1px solid var(--rand);border-radius:12px;background:var(--fach)}
.bar{flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:2px}
.bar i{display:block;width:100%;border-radius:5px 5px 0 0;background:linear-gradient(var(--funke),var(--glut));transition:height .35s cubic-bezier(.2,1.4,.4,1)}
.bar small{font-size:12px;color:var(--asche);font-variant-numeric:tabular-nums}
.aus{display:grid;grid-template-columns:repeat(8,1fr);gap:6px}
.au{min-height:48px;border-radius:12px;background:var(--fach);border:2px solid var(--rand);font-family:var(--f-display);font-size:20px}
.au:disabled{opacity:.35;text-decoration:line-through}
.stars{color:var(--funke);font-size:16px;letter-spacing:1px;white-space:nowrap}.stars i{font-style:normal;color:var(--rand)}
.weg{display:flex;gap:5px}.weg i{flex:1;height:7px;border-radius:4px;background:var(--fach);border:1px solid var(--rand)}
.weg i.done{background:var(--stahl);border-color:var(--stahl)}.weg i.gold{background:var(--funke);border-color:var(--funke)}.weg i.now{border-color:var(--glut);background:rgba(255,122,60,.4)}
.karte.glanz{border-color:var(--funke);box-shadow:0 0 22px rgba(255,214,107,.35)}
.raster{display:grid;grid-template-columns:22px repeat(8,1fr);gap:4px;font-size:15px;font-weight:400}
.rh{color:var(--asche);font-size:13px;text-align:center;align-self:center}
.rc{aspect-ratio:1;min-height:34px;border-radius:8px;border:1px dashed var(--rand);background:transparent;display:flex;align-items:center;justify-content:center;font-family:var(--f-display);font-weight:700;color:var(--glut)}
button.rc:active{background:var(--fach)}
.rc.on{border:2px solid var(--glut);background:var(--fach)}.rc.on.gold{border-color:var(--funke);color:var(--funke)}
.rleg{display:block;margin-top:6px;font-size:13px;color:var(--asche);font-weight:400}
.mini.glanz{border-color:var(--funke)}.mini.leer{border:2px dashed var(--rand);background:transparent;display:flex;align-items:center;justify-content:center}.mini.leer b{color:var(--rand)}
"""
rep(".satz{font-size:19px;line-height:2.1}",css+".satz{font-size:19px;line-height:2.1}")
open(p,'w').write(s)
js=re.findall(r'<script>(.*?)</script>',s,re.S);open('/tmp/chk.js','w').write('\n'.join(js));print('ok',len(s))
