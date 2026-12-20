import re
p='/home/claude/atomschmiede/index.html';s=open(p).read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
# Elektronenpaare: außen 4 Plätze, die ersten 4 Elektronen einzeln, ab dem 5. paarweise. Alte freie Bewegung mit ?frei
rep("function mkElectron(i,uv,b){",
"""var EPAIR=!/[?&]frei/.test(location.search),PSH=null;
var TETRA=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]];
// Platz und Seite eines Elektrons: j-tes Elektron von k in Schale i -> [Platz, Seite] (Seite 0 = allein, +1/-1 = Paar)
function eSlot(i,j,k){if(i===0){if(k<=2)return [0,k>1?(j===0?1:-1):0];return [j%4,0]}if(j<4)return [j,j+4<k?1:0];if(j<8)return [j-4,-1];return [j%4,2]}
function pairDirs(){if(PSH)return PSH;var q=new THREE.Quaternion().setFromEuler(new THREE.Euler(0.4,0.3,0.2)),ax=new THREE.Vector3(0.2,1,0.1).normalize();PSH=[];for(var i=0;i<4;i++){PSH.push({q:q,ax:ax,w:0.25})}return PSH}
var _v1=null,_v2=null,_q1=null;
function pairTarget(i,j,k,t,out){
  var ps=pairDirs()[i],sl=eSlot(i,j,k),d=(i===0&&k<=2)?[-1,-1,-1]:TETRA[sl[0]%4];if(i%2===0&&!(i===0&&k<=2))d=[-d[0],-d[1],-d[2]];
  if(!_v1){_v1=new THREE.Vector3();_v2=new THREE.Vector3();_q1=new THREE.Quaternion()}
  _v1.set(d[0],d[1],d[2]).normalize();
  if(sl[1]){_v2.set(0,0,1);if(Math.abs(_v1.z)>0.9)_v2.set(1,0,0);_v2.cross(_v1).normalize();_v1.addScaledVector(_v2,(sl[1]===2?0.9:sl[1]*0.2)/RAD[i]).normalize()}
  _q1.setFromAxisAngle(ps.ax,calm?0:t*ps.w).multiply(ps.q);out.copy(_v1).applyQuaternion(_q1);return out}
function mkElectron(i,uv,b){""")
rep("""  for(i=0;i<o.elec.children.length;i++){ch=o.elec.children[i];ud=ch.userData;
    if(!calm){ud.u.applyAxisAngle""","""  var cnt=[0,0,0,0],tot=[0,0,0,0];if(EPAIR){for(i=0;i<o.elec.children.length;i++)tot[o.elec.children[i].userData.sh]++}
  for(i=0;i<o.elec.children.length;i++){ch=o.elec.children[i];ud=ch.userData;
    if(EPAIR&&tot[ud.sh]<=8&&!(ud.sh===0&&tot[0]>2)){if(!ud.tg)ud.tg=new THREE.Vector3();pairTarget(ud.sh,cnt[ud.sh]++,tot[ud.sh],t,ud.tg);ud.u.lerp(ud.tg,Math.min(1,dt*5)).normalize();
      ch.position.copy(ud.u).multiplyScalar(ud.R);k=clamp((t-ud.b)/0.3,0,1);ch.scale.setScalar(Math.max(0.001,k));continue}
    if(!calm){ud.u.applyAxisAngle""")
rep("""    for(j=0;j<A.shells[i];j++){var a=j/A.shells[i]*6.283+i*0.7+(calm?0:Math.sin(t*1.3+j*2.1+i)*0.16),r=RAD[i]*sc;""",
"""    for(j=0;j<A.shells[i];j++){var a=j/A.shells[i]*6.283+i*0.7+(calm?0:Math.sin(t*1.3+j*2.1+i)*0.16),r=RAD[i]*sc;
      if(EPAIR&&A.shells[i]<=8&&!(i===0&&A.shells[0]>2)){var sl2=eSlot(i,j,A.shells[i]);a=((i===0&&A.shells[0]<=2)?-Math.PI/4:-Math.PI/2+sl2[0]*Math.PI/2+(i%2?0:Math.PI/4))+(calm?0:t*0.12)+(sl2[1]===2?0.6:sl2[1]*0.22)/RAD[i];if(sl2[1]===1&&!calm||sl2[1]===1){var a2=a-0.44/RAD[i];g.beginPath();g.arc(cx,cy,r,a2,a);g.lineWidth=sc*0.34;g.lineCap='round';g.strokeStyle='rgba(134,214,255,.22)';g.stroke();g.lineCap='butt'}}""")
# kurzer Hinweis zum Modell nach dem Abreißen
rep("<li>Die erste Schale fasst 2 Elektronen, die zweite 8, die dritte bis zum Calcium ebenfalls 8.</li>",
    "<li>Die erste Schale fasst 2 Elektronen, die zweite 8, die dritte bis zum Calcium ebenfalls 8.</li>'+(!/[?&]frei/.test(location.search)?'<li>Im Bild hat jede äußere Schale 4 Plätze. Die ersten 4 Elektronen setzen sich einzeln, ab dem 5. bilden sie Paare. Das ist ein Modell: In echt stehen Elektronen nicht still.</li>':'')+'",2)
open(p,'w').write(s)
js=re.findall(r'<script>(.*?)</script>',s,re.S);open('/tmp/chk.js','w').write('\n'.join(js));print('r10 ok')
