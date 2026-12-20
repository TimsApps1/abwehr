import re
p='/home/claude/atomschmiede/index.html';s=open('/home/claude/index_runde6_vor_hub.html').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
# Auftraege bekommen einen eigenen Einstieg, der Start fuehrt in die Uebersicht
rep("function begin(){\n  var r=saved.run;","function missionsEntry(){\n  var r=saved.run;")
rep("    actions.fresh=function(){delete saved.run;store('atomschmiede-w1',saved);renderExplore()};","    actions.fresh=function(){delete saved.run;store('atomschmiede-w1',saved);G.phase='play';G.i=0;G.cards=[];G.serie=0;startMission()};")
rep("if(a&&a.sorted&&a.cards&&a.cards.length&&(a.name||'')","if(a&&a.cards&&a.cards.length>=MISSIONS.length&&(a.name||'')")
rep("      actions.fresh=function(){renderExplore()};\n    }else{renderExplore()}","      actions.fresh=function(){hub()};\n    }else{G.phase='play';G.i=0;startMission()}")
rep("ask(Q_NEUTRON,'Noch eine Beobachtung',renderRip)","ask(Q_NEUTRON,'Noch eine Beobachtung',function(){modDone('probier')})")
rep("'<button class=\"btn\" type=\"button\" data-act=\"first\">Erster Auftrag</button>');\n  actions.first=function(){G.phase='play';G.i=0;startMission()};","'<button class=\"btn\" type=\"button\" data-act=\"first\">Zurück zur Übersicht</button>');\n  actions.first=function(){modDone('abreiss')};")
rep("2 Elektronen innen, dann 8, außen 1. Ab jetzt baust du Atome für Kunden aus der ganzen Stadt.","2 Elektronen innen, dann 8, außen 1. Mit diesem Wissen kannst du Atome für die Kunden der Schmiede bauen.")
rep("G.i++;if(G.i>=MISSIONS.length){renderRaster()}else{startMission()}}","G.i++;if(G.i>=MISSIONS.length){delete saved.run;keepAlbum();modDone('auftraege')}else{startMission()}}")
rep("'Weiter zur Meisterprüfung':'Nächster Auftrag'","'Aufträge abschließen':'Nächster Auftrag'")
rep("G.phase='play';G.i=MISSIONS.length;saveRun();G.phase='end';hud();setMode('idle');","""var a0=saved.album;if(a0&&a0.cards&&(a0.name||'').toLowerCase()===G.name.toLowerCase()){a0.cards.forEach(function(z){if(G.cards.indexOf(z)<0)G.cards.push(z);G.stars[z]=Math.max(G.stars[z]||0,(a0.stars||{})[z]||1)})}
  if(G.cards.length<6){setMode('idle');panel('<div class="eyebrow">Meisterprüfung</div><h2>Dir fehlen noch Karten</h2><p class="lead">Für die Meisterprüfung brauchst du mindestens 6 Karten in deinem Album. Du hast '+G.cards.length+'.</p><p>Die Karten bekommst du bei den Aufträgen der Schmiede.</p><button class="btn" type="button" data-act="tohub">Zurück zur Übersicht</button>');actions.tohub=hub;return}
  G.phase='end';hud();setMode('idle');""")
rep("G.phase='done';hud();setAtom(20,20,fill(20));delete saved.run;keepAlbum();","G.phase='done';hud();setAtom(20,20,fill(20));keepAlbum();saved.done=saved.done||{};saved.done.pruefung=true;")
rep("    '<button class=\"btn ghost\" type=\"button\" data-act=\"again\">Ganz von vorn spielen</button>');","    '<button class=\"btn\" type=\"button\" data-act=\"tohub\">Zurück zur Übersicht</button>');\n  actions.tohub=hub;")
rep("<div class=\"merk\"><b>So geht es weiter</b>Dein Raster ist der Anfang des Periodensystems. In Welt 2 füllst du es weiter. Schau jetzt in dein Album.</div>","<div class=\"merk\"><b>So geht es weiter</b>Dein Raster ist der Anfang des Periodensystems. Schau jetzt in dein Album.</div>")
rep("panel('<div class=\"eyebrow\">Welt 1 geschafft'+","panel('<div class=\"eyebrow\">Meisterprüfung geschafft'+")
rep("/* ---------- Aufträge ---------- */",open('gold.js').read()+open('gold3d.js').read()+open('iso.js').read()+open('pse.js').read()+"/* ---------- Aufträge ---------- */")
rep(".satz{font-size:19px;line-height:2.1}",""".mods{display:grid;gap:10px}
.mod{display:grid;grid-template-columns:1fr auto;gap:2px 12px;text-align:left;padding:14px 16px;border-radius:16px;border:2px solid var(--rand);background:var(--fach);color:inherit;font:inherit;min-height:64px}
.mod b{font-family:var(--f-display);font-size:19px}.mod span{grid-column:1;color:var(--asche);font-size:15.5px}.mod i{grid-column:2;grid-row:1/3;align-self:center;font-style:normal;font-weight:700;color:var(--glut)}
.mod.fertig{border-color:var(--gut)}.mod.fertig i{color:var(--gut)}.mod.zu{opacity:.55;border-style:dashed}.mod.zu i{color:var(--asche)}
.raster.md{grid-template-columns:24px repeat(5,1fr)}.raster.md .rc{position:relative;font-size:15px;min-height:46px}.raster.md .rc.gray{border-style:solid;opacity:.25}.raster.md .rc.gap{border-color:var(--funke);color:var(--funke)}.raster.md .rc small{position:absolute;left:3px;top:1px;font-size:9px;font-weight:400;color:var(--asche)}
.mdcard.cmp{border-color:var(--funke);margin-top:8px}.mdcard{display:flex;gap:14px;align-items:center;padding:12px 14px;border:2px solid var(--rand);border-radius:16px;background:var(--fach);line-height:1.45}.mdcard .sym{font-family:var(--f-display);font-size:38px;font-weight:700;color:var(--glut);min-width:56px;text-align:center}
.raster.pse .rc{position:relative;font-size:14px}.raster.pse .rc small{position:absolute;left:3px;top:1px;font-size:9px;font-weight:400;color:var(--asche);font-family:var(--f-text,inherit)}
#i-dots{display:grid;grid-template-columns:repeat(20,1fr);gap:4px}#i-dots i{aspect-ratio:1;border-radius:50%;background:var(--stahl)}#i-dots i.s{background:var(--glut)}
.isoon #readout{display:none!important}
#gold{position:absolute;inset:0;width:100%;height:100%;z-index:4;touch-action:none}
#g-view{position:absolute;top:12px;right:12px;z-index:5}
#gold3{position:absolute;inset:0;width:100%;height:100%;z-index:3;pointer-events:none}
.goldon #readout,.goldon #tools,.goldon #legend,.goldon #fps,.goldon #scale-note,.goldon #tray,.goldon #rings{display:none!important}
.tools2{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.tools2 .btn{min-height:52px;padding:8px}
.satz{font-size:19px;line-height:2.1}""")
rep('Welt 1 · Kern und Hülle','Chemie 9',2)
rep("if(!b||mode!=='plan')return;\n    if(!(b.getAttribute('data-t')==='p'||b.parentNode.className==='rl'))return;stop();","if(!b||(mode!=='plan'&&mode!=='explore'))return;\n    if(!(b.getAttribute('data-t')||b.parentNode.className==='rl'))return;if(b.getAttribute('data-t')==='e'&&mode==='plan')return;stop();")
rep("if(!document.body.contains(b)||mode!=='plan'){stop();return}","if(!document.body.contains(b)||(mode!=='plan'&&mode!=='explore')){stop();return}")
open(p,'w').write(s)
js=re.findall(r'<script>(.*?)</script>',s,re.S);open('/tmp/chk.js','w').write('\n'.join(js));print('ok',len(s))
