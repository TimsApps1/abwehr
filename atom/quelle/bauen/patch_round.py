p='/home/claude/atomschmiede-gh/index.html';s=open(p).read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
rep('<script src="net.js"></script>','<script src="net.js"></script>\n<script src="tasks.js"></script>')
rep("return NET.putPlayer(room,{name:G.name,score:sc,a:saved.roomA,lv:G.level,done:!!saved.roomDone,t:Date.now()});","var o={name:G.name,score:sc,a:saved.roomA,lv:G.level,done:!!saved.roomDone,t:Date.now()};\n  if(typeof RD!=='undefined'&&RD&&RD.id){o.r={id:RD.id,n:RD.n,c:RD.c,p:RD.p,k:RD.sent,ok:!!RD.lastOk,a:String(RD.a||'').slice(0,24)}}\n  o.h=(saved.rdHist||[]).slice(-6);o.d=(saved.days||[]).slice(-20);o.w=(saved.wins||[]).slice(-8);\n  return NET.putPlayer(room,o);")
rep("// Gedrückt halten zählt weiter: spart Tipper bei großen Atomen",open('/home/claude/r2/round.js').read()+"// Gedrückt halten zählt weiter: spart Tipper bei großen Atomen")
rep("function renderCard(m,pts,bonus,st){","function renderCard(m,pts,bonus,st){if(G.phase==='round')return;")
rep("if(G.level<3&&P.s[i]===(i===0?2:8)){","if(G.level<3&&G.phase!=='round'&&P.s[i]===(i===0?2:8)){")
rep(".satz{font-size:19px;line-height:2.1}",".ans.sel{border-color:var(--glut);background:rgba(255,122,60,.16)}\n.btn.armed{background:var(--funke)}\n.satz{font-size:19px;line-height:2.1}")
rep(".rl button{width:32px;height:32px;",".rl button{width:40px;height:40px;")
rep(".rl button{width:26px;height:26px",".rl button{width:38px;height:38px")
rep("}).catch(function(){b.disabled=false;room=null;start('Keine Verbindung zur Rangliste. Du spielst ohne sie.')});","}).catch(function(){b.disabled=false;room=null;PEND=code;start('Gerade keine Verbindung. Du spielst erst einmal allein. Das Spiel verbindet sich von selbst mit deiner Klasse.')});")
rep("var o={name:G.name,score:sc,a:saved.roomA,lv:G.level,done:!!saved.roomDone,t:Date.now()};","var sw=schmiedeWert(),o={name:G.name,score:sc,a:saved.roomA,lv:G.level,done:!!saved.roomDone,t:Date.now(),sw:sw,sp:Math.min(100,Math.round(sw/SWMAX*100))};")
open(p,'w').write(s)
import re,subprocess
open('/tmp/chk.js','w').write('\n'.join(re.findall(r'<script>(.*?)</script>',s,re.S)));print(subprocess.run(['node','--check','/tmp/chk.js'],capture_output=True,text=True).stderr[:300] or 'round ok')
