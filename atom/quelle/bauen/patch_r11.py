import re
p='/home/claude/atomschmiede/index.html';s=open(p).read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
# Punkte gibt es pro Aufgabe nur für das beste Ergebnis. Wiederholen kann verbessern, aber nicht aufsummieren.
rep("function award(n){",
"""function bestOf(){var k=(G.name||'').toLowerCase();saved.bestPts=(saved.bestPts&&typeof saved.bestPts==='object')?saved.bestPts:{};if(!saved.bestPts[k])saved.bestPts[k]={};return saved.bestPts[k]}
function awardK(key,n){var b=bestOf(),old=b[key]||0;if(n<=old){toast('Schon geschafft. Es zählt dein bestes Ergebnis.');return 0}b[key]=n;store('atomschmiede-w1',saved);award(n-old);return n-old}
var SWMAX=(function(){var t=0;for(var i=0;i<11;i++)t+=130+Math.round(Math.min(100,20*i)*1.3);return t})();
function schmiedeWert(){var b=bestOf(),t=0;for(var k in b)if(k.charAt(0)==='m'&&k.charAt(1)!=='b')t+=b[k];return t}
function award(n){""")
rep("if(tries<2)award(tries===0?50:20)}","if(tries<2)awardK('q'+q.title,tries===0?50:20)}")
rep("keepAlbum();award(pts+bonus);saveRun(1);renderCard(m,pts,bonus,st)},",
    "keepAlbum();var got=awardK('m'+m.z,pts+bonus);saveRun(1);renderCard(m,pts,bonus,st);if(got<pts+bonus){var pb=$('panel-body');if(pb)pb.insertAdjacentHTML('afterbegin','<p class=\"dim\">Wiederholung: Es zählt dein bestes Ergebnis für dieses Atom. '+(got?'Du hast dich verbessert: '+got+' Punkte kommen dazu.':'Diesmal kommen keine Punkte dazu.')+'</p>')}},")
rep("award(tries===0?100:50)}};","awardK('satz',tries===0?100:50)}};")
rep("setMode('idle');award(tries===0?100:tries<3?50:20);fxForge();","setMode('idle');awardK('mb'+z,tries===0?100:tries<3?50:20);fxForge();")
rep("tone(520,1040,0.2,'triangle',0.1);award(tries===0?20:5)}","tone(520,1040,0.2,'triangle',0.1);awardK('au'+m.z,tries===0?20:5)}")
rep("award(first?100:10);if(!saved.goldBest","awardK('gold',100);if(!saved.goldBest")
rep("award(isoPts(tries===0?60:20));","awardK('iso1',tries===0?60:20);")
rep("award(isoPts(tries===0?100:tries<3?60:30));","awardK('iso2',tries===0?100:tries<3?60:30);")
rep("award(first?p:Math.min(5,p));","awardK('md'+k,p);")
open(p,'w').write(s)
js=re.findall(r'<script>(.*?)</script>',s,re.S);open('/tmp/chk.js','w').write('\n'.join(js));print('r11 ok')
