import re
p='/home/claude/atomschmiede/index.html';s=open(p).read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
# Stufen ohne Sterne, mit klarer Punktzahl
rep('<button class="lvl" type="button" data-lvl="1" aria-pressed="false"><b>★</b>Merkhilfe immer sichtbar</button>',
    '<button class="lvl" type="button" data-lvl="1" aria-pressed="false"><b>Mit Merkhilfe</b>Die Regel steht immer da. Bis 80 Punkte pro Atom.</button>')
rep('<button class="lvl" type="button" data-lvl="2" aria-pressed="true"><b>★★</b>Tipp, wenn du willst</button>',
    '<button class="lvl" type="button" data-lvl="2" aria-pressed="true"><b>Normal</b>Tipp auf Knopfdruck. Bis 100 Punkte pro Atom.</button>')
rep('<button class="lvl" type="button" data-lvl="3" aria-pressed="false"><b>★★★</b>Ohne Hilfe, mit Profi-Fragen</button>',
    '<button class="lvl" type="button" data-lvl="3" aria-pressed="false"><b>Profi</b>Ohne Hilfe, mit Profi-Fragen. Bis 130 Punkte pro Atom.</button>')
rep(".lvl b{display:block;font-size:20px;color:var(--funke);letter-spacing:2px}",".lvl b{display:block;font-size:17px;color:var(--funke);margin-bottom:2px}")
# Punkte: Stufe zählt auch beim Serienbonus; erster Tipp gratis, jeder weitere kostet 30
rep("var base=[0,90,100,120][G.level]||100,pts=P.shown?10:(P.tries===0?base:P.tries===1?60:30),bonus=0;",
    "var base=[0,80,100,130][G.level]||100,pts=P.shown?10:(P.tries===0?base:P.tries===1?Math.round(base*0.6):Math.round(base*0.3)),bonus=0;if(P.tipCost&&!P.shown)pts=Math.max(10,pts-P.tipCost);")
rep("bonus=Math.min(100,20*(G.serie-1))}","bonus=Math.round(Math.min(100,20*(G.serie-1))*base/100)}")
rep("(G.level===2?'<button class=\"btn ghost\" type=\"button\" data-act=\"tip\" id=\"tipbtn\">Tipp zeigen</button>':'')+",
    "(G.level===2?'<button class=\"btn ghost\" type=\"button\" data-act=\"tip\" id=\"tipbtn\">'+(G.tipFree?'Tipp zeigen (kostet 30 Punkte)':'Tipp zeigen (einmal gratis)')+'</button>':'')+")
rep("actions.tip=function(b){$('tipbox').hidden=false;b.hidden=true;P.tipUsed=true};",
    "actions.tip=function(b){$('tipbox').hidden=false;b.hidden=true;P.tipUsed=true;if(G.tipFree){P.tipCost=30}else{G.tipFree=true;saveRun()}};")
rep("stars:G.stars,pre:","stars:G.stars,tf:!!G.tipFree,pre:")
rep("G.stars=r.stars||{};G.cards=","G.stars=r.stars||{};G.tipFree=!!r.tf;G.cards=")
rep("G.firstTry=0;G.stars={};G.sorted=false;G.phase='play';","G.firstTry=0;G.stars={};G.tipFree=false;G.sorted=false;G.phase='play';")
open(p,'w').write(s)
js=re.findall(r'<script>(.*?)</script>',s,re.S);open('/tmp/chk.js','w').write('\n'.join(js));print('r9 ok')
