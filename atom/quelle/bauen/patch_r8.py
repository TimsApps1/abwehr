import re
p='/home/claude/atomschmiede/index.html';s=open(p).read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
# 1) iPad: nichts markieren, kein Kontextmenü beim langen Drücken (sonst färbt sich alles blau und Ziehen geht nicht mehr)
rep(".bars{display:flex;align-items:flex-end;gap:4px;height:120px;",
 "body,#stage,#stage *,button,.panel{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}\ninput,textarea{-webkit-user-select:text;user-select:text}\ncanvas{touch-action:none}\n"
 ".bar em{font-style:normal;font-size:11px;line-height:1;color:var(--asche);white-space:nowrap}.bar em.big{color:var(--glut);font-weight:800;font-size:13px}\n"
 ".bar.g1 i{background:linear-gradient(#bfe8ff,#86d6ff)}.bar.g2 i{background:linear-gradient(#ffe3a0,#ffd66b)}.bar.g3 i{background:linear-gradient(#ffb08a,#ff7a3c)}\n"
 ".grps{display:flex;gap:4px;padding:4px 8px 0;font-size:13px;font-weight:700;text-align:center}.grps span{border-top:3px solid;padding-top:3px}.grps .g1{flex:1;border-color:#86d6ff;color:#86d6ff}.grps .g2{flex:8;border-color:#ffd66b;color:#ffd66b}.grps .g3{flex:2;border-color:#ff7a3c;color:#ff9a6a}\n"
 ".minis{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:10px 0}.mini{border:1px solid var(--rand);border-radius:12px;background:var(--fach);padding:8px 10px;font-size:14px;line-height:1.35}.mini b{font-family:var(--f-display);font-size:20px;color:var(--glut);margin-right:6px}.mini .sh{display:block;font-weight:700;margin:2px 0}.mini .vh{color:var(--asche)}\n"
 ".tteil{display:grid;grid-template-columns:44px 1fr;gap:10px;align-items:start;border:1px solid var(--rand);border-radius:14px;background:var(--fach);padding:10px 12px;margin:8px 0;font-size:16px;line-height:1.4}.tteil i{display:flex;width:40px;height:40px;border-radius:50%;align-items:center;justify-content:center;font-style:normal;font-weight:800;font-size:20px;color:#111}\n"
 ".bars{display:flex;align-items:flex-end;gap:4px;height:150px;")
rep("<div id=\"flash\"></div>","<div id=\"flash\"></div>")
s=s.replace("</body>","<script>document.addEventListener('selectstart',function(e){var t=e.target;if(!(t&&t.closest&&t.closest('input,textarea')))e.preventDefault()});document.addEventListener('contextmenu',function(e){if(e.target&&e.target.closest&&e.target.closest('#stage'))e.preventDefault()});</script>\n</body>",1)
# 2) Abreißen: Faktoren über den Balken, Gruppen sichtbar machen, Fragen klarer
rep("function barsHTML(k){var h='<span class=\"bars\">';for(var i=0;i<11;i++){h+='<span class=\"bar'+(i<k?' on':'')+'\"><i style=\"height:'+(i<k?Math.max(5,Math.sqrt(ION[i]/1649)*100):0)+'%\"></i><small>'+(i+1)+'</small></span>'}return h+'</span>'}",
 "function ripF(i){var f=ION[i]/ION[i-1];return f>=3?'<em class=\"big\">×'+Math.round(f)+'</em>':'<em>×'+f.toFixed(1).replace('.',',')+'</em>'}\n"
 "function barsHTML(k,grp){var h='<span class=\"bars\">';for(var i=0;i<11;i++){var gc=grp?(i===0?' g1':i<9?' g2':' g3'):'';h+='<span class=\"bar'+(i<k?' on':'')+gc+'\">'+(i>0&&i<k?ripF(i):'<em>&nbsp;</em>')+'<i style=\"height:'+(i<k?Math.max(4,Math.sqrt(ION[i]/1649)*88):0)+'%\"></i><small>'+(i+1)+'</small></span>'}h+='</span>';"
 "if(grp)h+='<div class=\"grps\"><span class=\"g1\">1</span><span class=\"g2\">8</span><span class=\"g3\">2</span></div>';return h+'<p class=\"dim\">Die Zahl über einem Balken sagt: So viel mal mehr Energie als beim Elektron davor. ×1,5 heißt anderthalbmal so viel, ×9 heißt neunmal so viel.</p>'}")
rep("if(k>=11){var bh=barsHTML(11);Q_RIP1.text=bh;Q_RIP2.text=bh;Q_RIP3.text=bh;",
    "if(k>=11){var bh=barsHTML(11);Q_RIP1.text=bh;Q_RIP2.text=bh;Q_RIP3.text=barsHTML(11,true);")
rep("var Q_RIP2={title:'Was sagt dir das über die Hülle?',text:'',\n  opts:[{t:'Die Elektronen bilden drei Gruppen: 1, 8 und 2.',ok:true},{t:'Alle Elektronen sind gleich weit vom Kern weg.',why:'Dann wären alle Balken etwa gleich hoch.'},{t:'Jedes Elektron hat seine eigene Schale.',why:'Dann gäbe es 10 große Sprünge. Es sind aber nur 2.'}],\n  ok:'Richtig. Drei Gruppen.'};",
 "var Q_RIP2={title:'Die zwei Sprünge teilen die 11 Elektronen in Gruppen. Wie viele sind in jeder Gruppe?',text:'',\n  opts:[{t:'Erst 1, dann 8, dann 2',ok:true},{t:'Erst 1, dann 9, dann 1',why:'Zähl noch einmal. Der zweite Sprung kommt nach dem 9. Elektron. Von Elektron 2 bis Elektron 9 sind es 8 Elektronen.'},{t:'Alle 11 sind eine Gruppe.',why:'Dann gäbe es keinen großen Sprung. Es gibt aber zwei.'}],\n  ok:'Richtig. Innerhalb einer Gruppe steigt die Energie nur ein bisschen. Zwischen den Gruppen springt sie stark. Die Elektronen sitzen also in drei Gruppen.'};")
rep("Q_RIP3.ok='Richtig. Außen 1, dann 8, ganz innen 2. Diese Gruppen heißen Schalen.",
    "Q_RIP3.ok='Richtig. Außen 1, dann 8, ganz innen 2. Diese Gruppen heißen Schalen. Das Elektron ganz außen ist weit weg vom positiven Kern. Darum geht es so leicht ab.")
rep("var Q_RIP1={title:'Wo sind die großen Sprünge?',text:'',","var Q_RIP1={title:'Bei welchen Balken springt die Energie stark nach oben?',text:'',")
rep("ok:'Richtig. Es gibt genau zwei große Sprünge.'};","ok:'Richtig. Vom 1. zum 2. Elektron braucht es 9-mal so viel Energie. Vom 9. zum 10. noch einmal 5-mal so viel. Dazwischen wird es jedes Mal nur ein bisschen mehr.'};")
rep("'<p class=\"lead\">2 Elektronen innen, dann 8, außen 1. Mit diesem Wissen kannst du Atome für die Kunden der Schmiede bauen.</p>'+\n    '<div class=\"merk\"><b>Merk dir</b><ul><li>Die erste Schale fasst 2 Elektronen, die zweite 8.</li>",
    "'<p class=\"lead\">2 Elektronen innen, dann 8, außen 1. Mit diesem Wissen kannst du Atome für die Kunden der Schmiede bauen.</p>'+barsHTML(11,true)+\n"
    "    '<p>Warum sitzt das 11. Elektron allein ganz außen? Weil in die beiden inneren Schalen nicht mehr hineinpassen: in die erste 2, in die zweite 8. So ist es bei allen Atomen.</p>'+\n"
    "    '<div class=\"merk\"><b>Merk dir</b><ul><li>Die erste Schale fasst 2 Elektronen, die zweite 8, die dritte bis zum Calcium ebenfalls 8.</li>")
# 3) Kern und Hülle: zuerst die drei Teilchen kennenlernen
rep("if(id==='gold'){renderGold()}else if(id==='probier'){X={p:1,n:0,e:1,q1:false,ch:{p:false,n:false,e:false}};renderExplore()}",
    "if(id==='gold'){renderGold()}else if(id==='probier'){X={p:1,n:0,e:1,q1:false,ch:{p:false,n:false,e:false}};renderParts()}")
rep("/* ---------- Ausprobieren ---------- */",
"""/* ---------- Die drei Teilchen ---------- */
var Q_PARTS={title:'Warum fliegen die Elektronen nicht einfach weg?',text:'',
  opts:[{t:'Der positive Kern zieht die negativen Elektronen an.',ok:true},{t:'Die Elektronen kleben am Kern fest.',why:'Zwischen Kern und Elektronen ist fast nur leerer Raum. Denk an Plus und Minus.'},{t:'Die Neutronen halten sie fest.',why:'Neutronen sind ungeladen. Sie ziehen nichts an.'}],
  ok:'Richtig. Plus und Minus ziehen sich an. Wie fest, prüfst du später im Baustein Elektronen abreißen.'};
function renderParts(){
  setMode('idle');setAtom(2,2,[2,0,0,0]);
  panel('<div class="eyebrow">Kern und Hülle</div><h2>Die drei Teilchen im Atom</h2>'+
    '<p class="lead">Beim Goldfolien-Versuch hast du gesehen: Ein Atom hat einen winzigen, positiven Kern und eine fast leere Hülle. Darin stecken drei Sorten Teilchen. Im Bild siehst du ein Helium-Atom.</p>'+
    '<div class="tteil"><i style="background:#ff7a3c">+</i><div><b>Proton</b>: sitzt im Kern. Es ist <b>positiv</b> geladen.</div></div>'+
    '<div class="tteil"><i style="background:#b8c2d6">0</i><div><b>Neutron</b>: sitzt auch im Kern. Es ist <b>ungeladen</b> und etwa so schwer wie ein Proton.</div></div>'+
    '<div class="tteil"><i style="background:#86d6ff">−</i><div><b>Elektron</b>: saust durch die Hülle. Es ist <b>negativ</b> geladen und etwa 2000-mal leichter als ein Proton. Fast die ganze Masse steckt also im Kern.</div></div>'+
    '<div class="merk"><b>Plus und Minus</b>Ein bisschen wie bei Magneten: Plus und Minus ziehen sich an. Zwei Plus stoßen sich ab, zwei Minus auch. Das kennst du vom Luftballon: Reib ihn an den Haaren, dann wandern Elektronen. Der Ballon zieht danach die Haare an.</div>'+
    '<button class="btn" type="button" data-act="pgo">Weiter</button><button class="btn ghost" type="button" data-act="tohub2">Zur Übersicht</button>');
  actions.tohub2=hub;actions.pgo=function(){ask(Q_PARTS,'Kurz nachgedacht',renderExplore)};
}

/* ---------- Ausprobieren ---------- */""")
# 4) Aufträge: Lithium-Frage knüpft ans Abreißen an
rep("text:'Du hast gesehen: Ganz innen sitzen 2 Elektronen. Lithium hat 3 Elektronen.'",
    "text:'Beim Abreißen hast du es herausgefunden: Ganz innen passen nur 2 Elektronen hin. Dann kommt ein großer Sprung. Lithium hat 3 Elektronen.'")
# 5) Vergleichskarten direkt in der Frage statt „Schau in dein Album“
rep("  if(q.text)h+='<p class=\"lead\">'+q.text+'</p>';\n  h+='<div class=\"answers\">';",
    "  if(q.text)h+='<p class=\"lead\">'+q.text+'</p>';\n  if(q.cards)h+=miniCards(q.cards);\n  h+='<div class=\"answers\">';")
rep("function ask(q,eyebrow,done){",
    "function miniCards(zs){var h='<div class=\"minis\">';zs.forEach(function(z){var e=EL[z];h+='<div class=\"mini\"><b>'+e[0]+'</b>'+e[1]+'<span class=\"sh\">'+used(fill(z)).join(' | ')+'</span><span class=\"vh\">'+VERH[z]+'</span></div>'});return h+'</div>'}\nfunction ask(q,eyebrow,done){")
rep("post:{title:'Welche Karte in deinem Album verhält sich wie Chlor?',text:'Chlor: 2 | 8 | 7. Schau auf dein Atom und in dein Album.',",
    "post:{title:'Welches Element verhält sich wie Chlor?',text:'Chlor: 2 | 8 | 7. Diese Atome hast du schon gebaut. Vergleiche die äußerste Schale.',cards:[9,10,12],")
rep("post:{title:'Sag vorher: Wie verhält sich der Stoff aus deinem Atom?',text:'Dein Atom: 2 | 8 | 8. Schau in dein Album.',",
    "post:{title:'Sag vorher: Wie verhält sich der Stoff aus deinem Atom?',text:'Dein Atom: 2 | 8 | 8. Diese Atome hast du schon gebaut. Welche haben eine ähnliche äußerste Schale?',cards:[2,10,11,17],")
rep("post:{title:'Sag vorher: Wie verhält sich Kalium?',text:'Schau auf dein Atom und in dein Album.',",
    "post:{title:'Sag vorher: Wie verhält sich Kalium?',text:'Kalium: 2 | 8 | 8 | 1. Diese Atome hast du schon gebaut. Welche haben eine ähnliche äußerste Schale?',cards:[3,11,18,17],")
rep("post:{title:'Zu welcher Karte passt Calcium?',text:'Calcium: 2 | 8 | 8 | 2. Es ist ein Metall und reagiert mit Wasser, aber ruhiger als Natrium.',",
    "post:{title:'Zu welcher Karte passt Calcium?',text:'Calcium: 2 | 8 | 8 | 2. Es ist ein Metall und reagiert mit Wasser, aber ruhiger als Natrium.',cards:[12,19,18],")
rep("ok:'Richtig. Fluor und Chlor sind beide giftige Gase und reagieren heftig mit Metallen. Vergleiche im Album ihre äußerste Schale.'},",
    "ok:'Richtig. Fluor und Chlor haben beide 7 Außenelektronen. Beide sind giftige Gase und reagieren heftig mit Metallen.'},")
# 6) Album beim ersten Mal erklären
rep("(m.dank&&!G.hunt?'<p class=\"dank\">'+m.dank+'</p>':'')+",
    "(G.cards.length===1&&!G.hunt?'<p class=\"dim\">Jede Karte kommt in dein Album. Du öffnest es oben mit dem Knopf Album.</p>':'')+(m.dank&&!G.hunt?'<p class=\"dank\">'+m.dank+'</p>':'')+")
open(p,'w').write(s)
js=re.findall(r'<script>(.*?)</script>',s,re.S);open('/tmp/chk.js','w').write('\n'.join(js));print('r8 ok',len(s))
