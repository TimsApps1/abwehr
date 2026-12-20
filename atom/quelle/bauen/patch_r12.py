import re
p='/home/claude/atomschmiede/index.html';s=open(p).read()
a="if(hi)tg=A.hiFull?2.4:1.6;"
assert s.count(a)==1
# hervorgehobene Schale nur leicht aufhellen, damit die Elektronen(paare) darauf sichtbar bleiben
s=s.replace(a,"if(hi)tg=A.hiFull?1.05:0.9;")
b="  if(view3d&&T){render3d(dt,t)}else{draw2d(t)}"
assert s.count(b)==1
s=s.replace(b,"  if(typeof GF!=='undefined'&&GF){}else if(view3d&&T){render3d(dt,t)}else{draw2d(t)}")
open(p,'w').write(s)
open('/tmp/chk.js','w').write('\n'.join(re.findall(r'<script>(.*?)</script>',s,re.S)));print('r12 ok')
