import re
p='/home/claude/atomschmiede/index.html';s=open('/home/claude/index_runde4.html').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
rep('id="h-rang">Neuling<','id="h-rang">Lehrling<')
rep("if(G.sorted)a.sorted=true;saved.album=a;","if(G.sorted)a.sorted=true;a.score=Math.max(a.score||0,G.score);saved.album=a;")
rep("actions.hunt0=function(){G.cards=a.cards.slice();","actions.hunt0=function(){G.score=a.score||0;G.cards=a.cards.slice();")
rep("for(var i=0;i<Math.min(G.i,MISSIONS.length);i++){MISSIONS[i].preDone=true}","for(var i=0;i<Math.min(G.i,MISSIONS.length);i++){MISSIONS[i].preDone=MISSIONS[i].postDone=MISSIONS[i].post2Done=true}")
rep("'<div class=\"brief\"><small>Meisterbrief</small>","'<div class=\"brief'+(miss.length?'':' gold')+'\"><small>'+(miss.length?'Meisterbrief':'Goldener Meisterbrief')+'</small>")
rep(".brief{border:2px solid var(--funke);border-radius:18px;padding:16px;text-align:center;background:linear-gradient(160deg,rgba(255,214,107,.18),var(--fach));box-shadow:0 0 26px rgba(255,214,107,.3);",".brief{border:2px solid var(--stahl);border-radius:18px;padding:16px;text-align:center;background:var(--fach);")
rep(".brief small{letter-spacing:.14em;text-transform:uppercase;color:var(--funke);font-weight:700}",".brief small{letter-spacing:.14em;text-transform:uppercase;color:var(--stahl);font-weight:700}\n.brief.gold{border-color:var(--funke);background:linear-gradient(160deg,rgba(255,214,107,.3),var(--fach));box-shadow:0 0 34px rgba(255,214,107,.5)}.brief.gold small{color:var(--funke)}")
# Album nach der Pruefung: Raster oben, Karten darunter
rep("g.innerHTML='<div style=\"grid-column:1/-1\">'+rasterHTML(cards,true,false)+'</div>';G.stars=o;$('album').hidden=false;return}","g.innerHTML='<div style=\"grid-column:1/-1\">'+rasterHTML(cards,true,false)+'</div>';G.stars=o}")
rep("  for(var i=cards.length;i<MISSIONS.length;i++){var d=document.createElement('div');d.className='mini leer'","  for(var i=cards.length;i<MISSIONS.length&&!sorted;i++){var d=document.createElement('div');d.className='mini leer'")
# Abreissen: innen und aussen selbst zuordnen
rep("{t:'Die Elektronen bilden drei Gruppen: 2 nah am Kern, dann 8, außen 1.',ok:true}","{t:'Die Elektronen bilden drei Gruppen: 1, 8 und 2.',ok:true}")
rep("  ok:'Richtig. Diese Gruppen heißen Schalen. Je näher am Kern, desto fester sitzt ein Elektron. Solche Messungen belegen die Schalen.'};","  ok:'Richtig. Drei Gruppen.'};\nvar Q_RIP3={title:'Das erste Elektron ging am leichtesten ab. Wo sitzt es?',text:'',\n  opts:[{t:'Ganz außen, weit weg vom Kern',ok:true},{t:'Ganz innen, nah am Kern',why:'Nah am Kern wird ein Elektron stark festgehalten. Dann wäre der Balken hoch.'},{t:'Im Kern',why:'Im Kern sind nur Protonen und Neutronen.'}],\n  ok:''};")
rep("Q_RIP2.ok='Richtig. Diese Gruppen heißen Schalen. Je näher am Kern, desto fester sitzt ein Elektron. Deine Vermutung war:","Q_RIP3.ok='Richtig. Außen 1, dann 8, ganz innen 2. Diese Gruppen heißen Schalen. Je näher am Kern, desto fester sitzt ein Elektron. Deine Vermutung war:")
rep("Q_RIP1.text=bh;Q_RIP2.text=bh;\n      ask(Q_RIP1,'Deine Beobachtung',function(){ask(Q_RIP2,'Was bedeutet das?',renderShellInfo)});return}","Q_RIP1.text=bh;Q_RIP2.text=bh;Q_RIP3.text=bh;\n      ask(Q_RIP1,'Deine Beobachtung',function(){ask(Q_RIP2,'Was bedeutet das?',function(){ask(Q_RIP3,'Was bedeutet das?',renderShellInfo)})});return}")
rep("text:'Lithium, Natrium und Kalium verhalten sich ähnlich.'","text:'Lithium, Natrium und Kalium verhalten sich ähnlich. Schreib zuerst deine Regel in einem Satz ins Heft. Vergleiche dann.'")
# Woerter erklaeren
rep("alltag:'Heliumballon. Helium hat eine kleinere Dichte als Luft.',form:'Elementar: einzelne Atome.'","alltag:'Heliumballon. Helium hat eine kleinere Dichte als Luft.',form:'Elementar (nicht mit anderen Atomen verbunden): einzelne Atome.'")
rep("form:'Gebunden. Nicht als Lithium-Metall.'","form:'Gebunden (fest mit anderen Atomen verbunden). Nicht als Lithium-Metall.'")
rep("'Reklamation vom Kiosk: Dieses Neon-Atom","'Reklamation (Beschwerde) vom Kiosk: Dieses Neon-Atom")
rep("Der Kunde verrät nur einen Steckbrief: 3 Schalen und 2 Außenelektronen.","Der Kunde verrät nur einen Steckbrief (eine kurze Beschreibung): 3 Schalen und 2 Außenelektronen.")
rep("Alle Balken sind gestaucht gezeichnet, die hohen am stärksten. Sonst passen sie nicht ins Bild.","Alle Balken sind kleiner gezeichnet, als sie wirklich sind, die hohen am stärksten. Sonst passen sie nicht ins Bild.")
open(p,'w').write(s)
js=re.findall(r'<script>(.*?)</script>',s,re.S);open('/tmp/chk.js','w').write('\n'.join(js));print('ok',len(s))
