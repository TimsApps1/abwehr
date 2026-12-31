/* Kapitel 4: Die Ionen-Werkstatt. Natrium brennt in Chlor, Elektronen wandern, Ladungen, Energie, Antwort an Lena. */
window.ATOM_SPIEL=window.ATOM_SPIEL||{};
window.ATOM_SPIEL.ionen=function(S){
'use strict';
var D=S.z,$=S.$,A=S.actions,VERM='',W=null;
var AT={Na:{n:'Natrium',z:11,s:[2,8,1],R:122,h:'I'},Cl:{n:'Chlor',z:17,s:[2,8,7],R:122},Mg:{n:'Magnesium',z:12,s:[2,8,2],R:112},O:{n:'Sauerstoff',z:8,s:[2,6],R:92},
  K:{n:'Kalium',z:19,s:[2,8,8,1],h:'I'},F:{n:'Fluor',z:9,s:[2,7],h:'VII'},S:{n:'Schwefel',z:16,s:[2,8,6],h:'VI'},Al:{n:'Aluminium',z:13,s:[2,8,3],h:'III'},Ca:{n:'Calcium',z:20,s:[2,8,8,2],h:'II'},N:{n:'Stickstoff',z:7,s:[2,5],h:'V'}};
/* ----- Natrium brennt in Chlor ----- */
function brand(o){
  var L,an=o.schon?1:0,gas=o.schon?0:1,rauch=[];      // schon: Das Glas nach der Reaktion, nichts mehr zu ziehen
  L=S.labor({name:'Glaszylinder mit Chlorgas, daneben ein Löffel mit geschmolzenem Natrium',tisch:545,
    ablegen:function(b){L.fahr(b,330,330,function(){b.zieh=false;b.winkt=false;an=0.001;S.rausch(0.6,0.5,500,2600);S.tone(160,620,0.7,'sawtooth',0.08);S.blitz()});return true},
    schritt:function(dt){if(an>0&&an<1){an=Math.min(1,an+dt/4.6);gas=Math.max(0,1-an*1.1);
        if(Math.random()<dt*26)rauch.push({x:400+(Math.random()-0.5)*50,y:350,vx:(Math.random()-0.5)*50,vy:-30-Math.random()*90,r:12+Math.random()*16,a:0.42,w:Math.random()*7});
        if(Math.random()<dt*22)L.funk(400,345,'255,214,90',3,240);if(Math.random()<dt*7)S.rausch(0.35,0.16,700+Math.random()*900,400);if(an>=1&&o.fertig)setTimeout(o.fertig,500)}
      rauch=rauch.filter(function(r){r.x+=r.vx*dt;r.y+=r.vy*dt;r.vy*=0.985;r.r+=16*dt;r.a-=0.17*dt;return r.a>0})},
    mal:function(g,L){var t=L.t,i,fz=D.da('zylinder');
      D.kasten(g,fz?297:292,fz?168:150,fz?206:216,fz?366:390,fz?14:18);var q=g.createLinearGradient(0,170,0,540);q.addColorStop(0,'rgba(190,220,70,'+0.10*gas+')');q.addColorStop(1,'rgba(190,220,70,'+0.58*gas+')');g.fillStyle=q;g.fill();
      if(gas>0.05)for(i=0;i<6;i++)D.glow(g,400+Math.sin(t*0.5+i*2)*62,500-i*54+Math.cos(t*0.6+i)*14,56,'200,230,90',0.12*gas);
      if(an>0&&an<1){var f=0.93+0.07*Math.sin(t*9)*(S.calm?0:1),st=Math.min(1,an*8)*Math.min(1,(1-an)*4);D.glow(g,400,345,330*f*st,'255,214,90',0.85);D.glow(g,400,345,130*f*st,'255,252,225',1)}
      // Der Rauch bleibt im Glas und zieht oben ab
      g.save();g.beginPath();g.rect(299,-120,202,656);g.clip();rauch.forEach(function(r){D.puff(g,r.x,r.y,r.r*1.7,r.a*1.9,r.w)});g.restore();
      if(an>0.25&&D.da('haufen_salz')){var p2=(an-0.25)/0.75;D.foto(g,'haufen_salz',400,529,{sx:0.5+0.98*p2,sy:0.12+0.66*p2,a:Math.min(1,p2*2.5)});for(i=0;i<70;i++){g.fillStyle='rgba(250,252,255,'+(0.18+0.05*(i%6))*p2+')';g.beginPath();g.arc(i%2?299+(i*7)%11:491+(i*5)%10,196+(i*37)%318,0.8+(i%4)*0.45,0,7);g.fill()}}
      else if(an>0.25){var p=(an-0.25)/0.75;g.fillStyle='rgba(250,252,255,'+0.92*p+')';g.beginPath();g.moveTo(298,532);g.quadraticCurveTo(345,532-34*p,400,532-40*p);g.quadraticCurveTo(455,532-34*p,502,532);g.quadraticCurveTo(500,539,492,539);g.lineTo(308,539);g.quadraticCurveTo(300,539,298,532);g.fill();for(i=0;i<46;i++){var w=i*2.4;g.fillStyle='rgba(250,252,255,'+0.5*p+')';g.fillRect(i%2?298+(i*7)%9:494-(i*5)%9,190+(i*37)%320,4,4)}}
      if(!fz){g.strokeStyle='rgba(214,235,255,.75)';g.lineWidth=3.5;D.kasten(g,292,150,216,390,18);g.stroke()}
      if(an<1){D.text(g,'Chlor',400,580,25,'#f3efe6',{schmuck:1});D.text(g,'giftiges Gas',400,606,18,'#a9b2c2',{fett:false});D.ghs(g,470,574,13,6)}else{D.text(g,'Natriumchlorid',400,580,25,'#ffd66b',{schmuck:1});D.text(g,'weißes Kochsalz',400,606,18,'#dfe5ee',{fett:false})}},oben:function(g){D.foto(g,'zylinder',400,531)}});
  if(o.schon)return L;
  L.zonen=[{id:'z',x:400,y:330,b:250,h:380}];
  L.obj.push(S.ding('loeffel',110,250,190,90,function(g,b,t){if(D.da('loeffel')&&D.da('na_tropfen')){if(an<1){D.glow(g,b.x+70,b.y+4,46,'255,190,120',0.5);D.foto(g,'na_tropfen',b.x+70,b.y+14,{s:1-0.8*an})}D.foto(g,'loeffel',b.x,b.y);if(an===0&&!L.zug&&!b.zu){D.text(g,'Natrium',b.x+30,b.y+62,23,'#f3efe6',{schmuck:1});D.text(g,'geschmolzen',b.x+30,b.y+86,18,'#dfe5ee',{fett:false});D.ghs(g,b.x+14,b.y+118,12,2);D.ghs(g,b.x+50,b.y+118,12,5)}return}g.strokeStyle='#aab4c3';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(b.x-16,b.y-170);g.lineTo(b.x-16,b.y-6);g.quadraticCurveTo(b.x-16,b.y+14,b.x+20,b.y+15);g.lineTo(b.x+42,b.y+15);g.stroke();g.lineCap='butt';g.fillStyle='#77818f';g.beginPath();g.ellipse(b.x+70,b.y+14,34,12,0,0,7);g.fill();
    if(an<1){D.glow(g,b.x+70,b.y+4,46,'255,190,120',0.5);var k=g.createRadialGradient(b.x+62,b.y-6,2,b.x+70,b.y+2,20);k.addColorStop(0,'#ffffff');k.addColorStop(0.5,'#d6deea');k.addColorStop(1,'#8a94a6');g.fillStyle=k;g.beginPath();g.ellipse(b.x+70,b.y+2,20*(1-0.8*an),15*(1-0.8*an),0,0,7);g.fill()}
    if(an===0&&!L.zug&&!b.zu){D.text(g,'Natrium',b.x+30,b.y+62,23,'#f3efe6',{schmuck:1});D.text(g,'geschmolzen',b.x+30,b.y+86,18,'#a9b2c2',{fett:false})}},{winkt:true}));
  return L;
}
/* ----- Werkstatt: Elektronen von Atom zu Atom ziehen ----- */
function neuAtom(sy,x,y,R){var q=AT[sy],n=q.s.length-1,k=q.s[n],i,a={sy:sy,n:q.n,z:q.z,s:q.s,x:x,y:y,hx:x,hy:y,R:R||q.R,geb:k<4,sl:[],weg:0,ion:'',rein:1};for(i=0;i<(a.geb?k:8);i++)a.sl.push(i<k);return a}
function anz(a){var s=0,i;for(i=0;i<a.s.length-1;i++)s+=a.s[i];return s+a.sl.filter(Boolean).length}
function ohneAussen(a){return a.geb&&a.sl.every(function(x){return !x})}
function innenR(a){var n=a.s.length;return 24+(a.R-24)*(n-1)/n}
function malAtom(g,a,t){
  var n=a.s.length-1,ri=innenR(a),i;g.save();g.globalAlpha=a.rein;
  if(a.ion)D.glow(g,a.x,a.y,a.R*1.5,a.geb?'255,138,74':'92,195,255',0.35);
  D.atom(g,a.x,a.y,a.z,a.s.slice(0,n),ri,t,{kern:24,voll:a.weg>0.5});
  var voll=!a.geb&&a.sl.every(Boolean),al=a.geb?1-a.weg:1;
  if(al>0.02){g.strokeStyle='rgba('+(voll?'143,227,138':'134,214,255')+','+(ohneAussen(a)?0.35:0.65)*al+')';g.lineWidth=2.6;if(ohneAussen(a))g.setLineDash([6,8]);g.beginPath();g.arc(a.x,a.y,a.R,0,7);g.stroke();g.setLineDash([])}
  a.ort=a.sl.map(function(v,j){return D.ePos(a.x,a.y,a.R,n,j,a.geb?a.s[n]:8,t)});
  a.sl.forEach(function(v,j){var p=a.ort[j];if(v){D.elektron(g,p[0],p[1],11)}else if(!a.geb){g.strokeStyle='rgba(255,214,107,'+(0.65+0.3*Math.sin(t*4))+')';g.lineWidth=2.4;g.setLineDash([4,4]);g.beginPath();g.arc(p[0],p[1],12,0,7);g.stroke();g.setLineDash([])}});
  g.restore();
}
function werk(o){
  var AA=o.atome,zug=null,flug=[],nah=0,zusammen=false,fertig=false,L;
  function voll(){return AA.every(function(a){return a.geb?ohneAussen(a):a.sl.every(Boolean)})}
  function luecke(b,p){var bi=-1,bd=1e9;b.sl.forEach(function(v,j){if(v||b.zu===j)return;var d=p?Math.hypot(p.x-b.ort[j][0],p.y-b.ort[j][1]):j;if(d<bd){bd=d;bi=j}});return bi}
  function gib(von,j,b,p){var z=luecke(b,p);if(z<0){if(o.hinweis)o.hinweis('voll',b);return false}von.sl[j]=false;b.zu=z;flug.push({x:p.x,y:p.y,sx:p.x,sy:p.y,b:b,z:z,t:0});return true}
  L=S.labor({name:o.name||'Atome im Schalenmodell',tisch:false,
    druck:function(p){if(fertig||flug.length||zug)return;var tr=null;AA.forEach(function(a){if(!a.ort)return;if(a.geb)a.sl.forEach(function(v,j){if(!v)return;var d=Math.hypot(p.x-a.ort[j][0],p.y-a.ort[j][1]);if(d<48&&(!tr||d<tr.d))tr={a:a,j:j,d:d}})});
      if(tr){zug={a:tr.a,j:tr.j,x:p.x,y:p.y,p0:p,weit:0};tr.a.sl[tr.j]=false;S.tone(200,260,0.08,'triangle',0.06);return}
      AA.forEach(function(a){if(Math.hypot(p.x-a.x,p.y-a.y)<a.R+20&&o.hinweis)o.hinweis(a.geb?'innen':'halten',a)})},
    beweg:function(p){if(!zug)return;zug.x=p.x;zug.y=p.y;zug.weit=Math.max(zug.weit,Math.hypot(p.x-zug.p0.x,p.y-zug.p0.y))},
    los:function(p){if(!zug)return;var z=zug;zug=null;z.a.sl[z.j]=true;var ziel=null;p=p||{x:z.x,y:z.y};
      AA.forEach(function(b){if(b.geb)return;if(z.weit<14){if(!ziel&&luecke(b)>=0)ziel=b}else if(Math.hypot(p.x-b.x,p.y-b.y)<b.R+58)ziel=b});
      if(z.weit<14&&!ziel){if(o.hinweis)o.hinweis('voll',AA.filter(function(b){return !b.geb})[0]);return}
      if(!ziel){S.tone(300,160,0.12,'sine',0.06);if(o.hinweis)o.hinweis('zurueck',z.a);return}
      gib(z.a,z.j,ziel,z.weit<14?{x:z.a.ort[z.j][0],y:z.a.ort[z.j][1]}:p)},
    schritt:function(dt){
      flug=flug.filter(function(f){f.t=Math.min(1,f.t+dt*3.2);var zp=f.b.ort[f.z],u=1-Math.pow(1-f.t,3);f.x=f.sx+(zp[0]-f.sx)*u;f.y=f.sy+(zp[1]-f.sy)*u;if(f.t<1)return true;f.b.sl[f.z]=true;f.b.zu=null;S.gut();L.funk(zp[0],zp[1],'134,214,255',12,170);if(o.schritt)o.schritt(f.b);if(voll()&&!fertig){fertig=true;S.tone(520,1040,0.3,'triangle',0.1);if(o.fertig)setTimeout(o.fertig,450)}return false});
      AA.forEach(function(a){a.rein=Math.min(1,a.rein+dt*2);a.weg=Math.max(0,Math.min(1,a.weg+(ohneAussen(a)&&!zug?dt*1.4:-dt*3)))});
      if(zusammen&&nah<1){nah=Math.min(1,nah+dt*0.8);var u=nah*nah*(3-2*nah);AA.forEach(function(a){a.x=a.hx+(a.tx-a.hx)*u;a.y=a.hy+(a.ty-a.hy)*u});if(nah>=1){S.tone(260,130,0.25,'triangle',0.12);AA.forEach(function(a){if(a.geb)L.funk(a.x+innenR(a),a.y,'255,214,107',16,200)})}}},
    mal:function(g,L){AA.forEach(function(a){malAtom(g,a,L.t);var y=AA.reduce(function(m,b){return Math.max(m,b.y+b.R)},0)+40;if(!zusammen)y=a.y+a.R+40;
        D.text(g,a.ion?(a.sy==='Cl'?'Chlorid':a.sy==='O'?'Oxid':a.n)+'-Ion':a.n+(anz(a)+(zug&&zug.a===a?1:0)===a.z?'-Atom':'-Teilchen'),a.x,y,24,a.ion?(a.geb?'#ffb184':'#9adcff'):'#f3efe6',{schmuck:1});
        if(!zusammen)D.text(g,a.z+' Protonen, '+(anz(a)+(zug&&zug.a===a?1:0))+' Elektronen',a.x,y+27,18,'#a9b2c2',{fett:false});
        if(a.ion)D.ion(g,a.x,y+(zusammen?42:66),27,a.sy,a.ion==='1+'?'+':a.ion==='1−'?'−':a.ion)});
      if(zug){g.strokeStyle='rgba(134,214,255,.45)';g.lineWidth=3;g.setLineDash([3,7]);g.beginPath();g.moveTo(zug.a.x,zug.a.y);g.lineTo(zug.x,zug.y);g.stroke();g.setLineDash([]);D.elektron(g,zug.x,zug.y,14)}flug.forEach(function(f){D.elektron(g,f.x,f.y,14)});
      if(!fertig&&!zug&&!flug.length)AA.forEach(function(a){if(a.geb&&a.ort)a.sl.forEach(function(v,j){if(v)D.glow(g,a.ort[j][0],a.ort[j][1],34,'255,214,107',0.35+0.25*Math.sin(L.t*4))})});
      if(o.oben)o.oben(g,L)}});
  L.zu=function(ziele){AA.forEach(function(a,i){a.hx=a.x;a.hy=a.y;a.tx=ziele[i][0];a.ty=ziele[i][1]});zusammen=true;nah=0};
  L.dazu=function(a){AA.push(a);a.rein=0;fertig=false};L.AA=AA;L.offen=function(){return !fertig};
  return L;
}
function hinweis(art,a){if(!$('fb'))return;
  S.planMsg({voll:'Diese Schale ist schon voll. Hier passt kein Elektron mehr hinein.',innen:'Die inneren Elektronen sitzen viel zu fest. Nimm ein Außenelektron, es leuchtet gelb.',halten:a.n+' hält seine Elektronen fest. Ihm fehlt sogar noch etwas. Zieh auf der anderen Seite.',zurueck:'Zu früh losgelassen. Zieh das Elektron bis zur Lücke im anderen Atom.'}[art])}
/* ----- Energieleiter ----- */
var EN=[{t:'Das Metall Natrium in einzelne Atome zerlegen und die Cl₂-Moleküle spalten.',k:['Natrium und Chlor','in Atome zerlegen'],d:230,h:'Hier muss man etwas auseinanderreißen, das zusammenhält.',ok:'Richtig. Auseinanderreißen kostet Energie.'},
  {t:'Vom Natrium-Atom das Außenelektron abtrennen.',k:['Elektron von','Natrium abtrennen'],d:496,h:'Denk ans Elektronen-Abreißen: Musstest du ziehen, oder ging es von allein?',ok:'Richtig. Der Kern hält das Elektron fest. Abtrennen kostet viel Energie.'},
  {t:'Das Chlor-Atom nimmt das Elektron auf.',k:['Chlor nimmt','Elektron auf'],d:-349,h:'Der Kern von Chlor zieht das Elektron an. Es fällt gewissermaßen hinein.',ok:'Richtig. Dabei wird etwas Energie frei. Es reicht aber noch nicht.'},
  {t:'Viele Natrium-Ionen und Chlorid-Ionen ziehen sich an und ordnen sich dicht nebeneinander.',k:['Ionen ordnen sich','zum Salz'],d:-787,h:'Plus und Minus ziehen sich an. Musst du sie dafür zwingen?',ok:'Richtig. Dabei wird sehr viel Energie frei.'}];
function leiter(){
  var k=0,u=1;function Y(e){return 372-e*0.4}
  var L=S.labor({name:'Energieleiter: Pfeile nach oben kosten Energie, Pfeile nach unten setzen Energie frei',tisch:false,schritt:function(dt){u=Math.min(1,u+dt*1.1)},
    mal:function(g){var e=0,i;g.strokeStyle='#a9b2c2';g.lineWidth=4;g.beginPath();g.moveTo(56,590);g.lineTo(56,50);g.stroke();g.fillStyle='#a9b2c2';g.beginPath();g.moveTo(56,30);g.lineTo(44,56);g.lineTo(68,56);g.fill();g.save();g.translate(32,320);g.rotate(-Math.PI/2);D.text(g,'Energie',0,0,22,'#a9b2c2');g.restore();
      g.strokeStyle='rgba(243,239,230,.7)';g.lineWidth=3;g.beginPath();g.moveTo(74,Y(0));g.lineTo(186,Y(0));g.stroke();D.text(g,'Natrium',128,Y(0)+28,19);D.text(g,'und Chlor',128,Y(0)+50,19);
      for(i=0;i<k;i++){var q=EN[i],f=i===k-1?u:1,x=236+i*146,z=e+q.d*f,auf=q.d>0,c=auf?'#ff9a6a':'#8fe38a';g.setLineDash([5,7]);g.strokeStyle='rgba(243,239,230,.3)';g.lineWidth=2;g.beginPath();g.moveTo(x-66,Y(e));g.lineTo(x+60,Y(e));g.stroke();g.setLineDash([]);
        var y1=Y(e),y2=Y(z);g.fillStyle=c;if(Math.abs(y2-y1)>18){g.fillRect(x-9,Math.min(y1,y2)+(auf?16:0),18,Math.abs(y2-y1)-16);g.beginPath();g.moveTo(x,y2);g.lineTo(x-20,y2+(auf?20:-20));g.lineTo(x+20,y2+(auf?20:-20));g.fill()}
        var ty=auf?Y(e)+24:Y(e)-32;if(i===0)ty=Y(z)-36;D.text(g,q.k[0],x,ty,16.5,c);D.text(g,q.k[1],x,ty+20,16.5,c);e+=q.d*f}
      if(k===4&&u>=1){g.strokeStyle='rgba(243,239,230,.85)';g.lineWidth=3;g.beginPath();g.moveTo(610,Y(e));g.lineTo(780,Y(e));g.stroke();D.text(g,'Kochsalz',720,Y(e)+28,22,'#ffd66b',{schmuck:1});g.strokeStyle='#ffd66b';g.lineWidth=5;g.beginPath();g.moveTo(752,Y(0));g.lineTo(752,Y(e)-16);g.stroke();g.fillStyle='#ffd66b';g.beginPath();g.moveTo(752,Y(e)-2);g.lineTo(738,Y(e)-22);g.lineTo(766,Y(e)-22);g.fill();g.setLineDash([5,7]);g.strokeStyle='rgba(255,214,107,.5)';g.lineWidth=2;g.beginPath();g.moveTo(186,Y(0));g.lineTo(780,Y(0));g.stroke();g.setLineDash([]);D.text(g,'So viel wird',500,Y(e)-34,18,'#ffd66b');D.text(g,'insgesamt frei.',500,Y(e)-12,18,'#ffd66b')}}});
  L.auf=function(){k++;u=0;S.tone(EN[k-1].d>0?260:620,EN[k-1].d>0?620:200,0.6,'triangle',0.1)};return L;
}
/* ----- ein einzelnes Atom für die Ladungsregel ----- */
function einzel(){
  var a=null,L,fl=[];
  L=S.labor({name:'Ein Atom im Schalenmodell',tisch:false,schritt:function(dt){fl=fl.filter(function(f){f.t+=dt*1.6;return f.t<1});if(a&&ohneAussen(a))a.weg=Math.min(1,a.weg+dt*1.4)},
    mal:function(g,L){if(!a)return;malAtom(g,a,L.t);D.text(g,a.n,a.x,96,34,'#f3efe6',{schmuck:1});D.text(g,'Hauptgruppe '+AT[a.sy].h+' · als Atom '+a.s.join(' | '),a.x,130,21,'#a9b2c2');
      fl.forEach(function(f){var u=f.rein?1-f.t:f.t;D.elektron(g,f.x+(f.zx-f.x)*u,f.y+(f.zy-f.y)*u,12)});if(a.ion)D.ion(g,a.x+230,a.y,52,a.sy,a.ion.replace('1',''))}});
  L.setz=function(sy){a=neuAtom(sy,370,360,sy==='K'||sy==='Ca'?165:sy==='S'||sy==='Al'?145:118)};
  L.wandeln=function(q){var b=a;a.ion=q;a.sl.forEach(function(v,j){var p=a.ort[j],w=Math.atan2(p[1]-a.y,p[0]-a.x),f={x:p[0],y:p[1],zx:a.x+Math.cos(w)*420,zy:a.y+Math.sin(w)*420,t:0};if(a.geb&&v){a.sl[j]=false;fl.push(f)}else if(!a.geb&&!v){f.rein=1;fl.push(f);setTimeout(function(){b.sl[j]=true},560)}});S.tone(a.geb?300:700,a.geb?800:260,0.4,'triangle',0.09)};
  return L;
}
/* ----- Ablauf ----- */
function start(){
  brand({});
  S.vermut({kopf:'Lena gegen Tom',titel:'Warum passiert beim Trinken nichts?',lead:'Natrium zischt und bewegt sich schnell auf dem Wasser. Im Mineralwasser ist auch Natrium, aber dort passiert nichts. Lena sagt: „Im Mineralwasser ist eben nur ganz wenig Natrium.“ Tom sagt: „Das muss irgendwie anderes Natrium sein.“',frage:'Wem glaubst du?',opts:['Lena. Es ist einfach zu wenig.','Tom. Das Natrium liegt dort in einer anderen Form vor.','Keinem. Die Kohlensäure schützt das Natrium vor dem Wasser.']},function(v){VERM=v;feuer()});
}
function feuer(){
  S.marke('ionen','feuer',VERM);
  brand({fertig:function(){if(!$('wgo'))return;S.awardK('i-brand',20);S.planMsg('Das grüne Gas ist weg. Übrig ist ein weißes Pulver: Kochsalz.','ok');$('wgo').hidden=false;S.zeig($('wgo'))}});
  S.panel('<div class="eyebrow">Eine heftige Reaktion</div><h2>Natrium trifft Chlor</h2><p>Zieh den Löffel mit dem geschmolzenen Natrium in das Glas mit Chlor. Schau, was aus dem Gas und dem Metall wird.</p><p class="dim">Das ist gefährlich. Im Unterricht siehst du es nur im Film.</p><p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="wgo" id="wgo" hidden>Schau dir die Atome an</button>');
  A.wgo=tausch;
}
function tausch(){
  S.marke('ionen','tausch',VERM);
  var na=neuAtom('Na',205,250),cl=neuAtom('Cl',590,250);
  W=werk({name:'Natrium-Atom und Chlor-Atom',atome:[na,cl],hinweis:hinweis,fertig:function(){if(!$('fb'))return;S.awardK('i-na',30);ladNa()}});
  S.panel('<div class="eyebrow">In der Werkstatt</div><h2>Bring beide Atome zu einer vollen Schale</h2><p>'+(S.profiAn()?'Natrium und Chlor reagieren. Was passiert dabei mit den Elektronen? Probier es im Bild aus. Am Ende hat jedes Teilchen eine volle Außenschale.':S.G.level>1?'Natrium und Chlor reagieren miteinander. Am Ende haben beide eine volle Außenschale. Welches Elektron muss dafür wohin? Zieh es im Bild.':'Am Ende haben beide eine volle Außenschale, also außen 8 Elektronen. Zähl zuerst nach: Wie viele hat Natrium außen, wie viele Chlor? Welches Elektron muss dann wohin? Zieh es im Bild.')+'</p><p class="fb" id="fb" role="status"></p>');
  function ladNa(){S.ladung({n:'Natrium',p:11,e:10,ok:'1+',key:'i-l-na',gut:'Richtig. 11 plus und 10 minus: Eine Plusladung bleibt übrig. Die Zahl steht dabei vorn: 1+.',zeig:function(){na.ion='1+'}},function(){
    S.ladung({n:'Chlor',p:17,e:18,ok:'1−',key:'i-l-cl',gut:'Richtig. 17 plus und 18 minus: Eine Minusladung ist zu viel.',zeig:function(){cl.ion='1−';W.zu([[290,250],[540,250]])}},ion)})}
}
function ion(){
  S.seite({kopf:'Ein neues Wort',titel:'Aus Atomen sind Ionen geworden',html:'<div class="merk"><b>Ion</b>Gibt ein Atom Elektronen ab oder nimmt es welche auf, ist es danach geladen. So ein Teilchen heißt Ion.</div><p>Das Natrium-Ion schreibt man <b>Na⁺</b>, das Chlorid-Ion <b>Cl⁻</b>. Plus und Minus ziehen sich an. Das Bild zeigt nur zwei Ionen. Im Salz liegen um jedes Ion viele Nachbarn. Feste Paare gibt es dort nicht.</p>'+(S.profiAn()?'<p>Positiv geladene Ionen heißen auch <b>Kationen</b>, negativ geladene <b>Anionen</b>.</p>':'')},function(){
    S.ask({title:'Ist das Natrium-Ion immer noch Natrium?',text:'Es hat 11 Protonen und 10 Elektronen.',opts:[{t:'Ja. Es hat immer noch 11 Protonen.',ok:true},{t:'Nein. Es ist jetzt Neon, denn es hat 10 Elektronen.',why:'Neon hat auch nur 10 Protonen. Zähl die Protonen beim Natrium-Ion.'},{t:'Nein. Es hat ein Elektron zu wenig.',why:'Die Elektronen haben sich geändert. Welche Teilchen legen das Element fest?'}],ok:'Richtig. Die Protonen legen das Element fest. Am Kern ändert sich bei der Reaktion nichts.'},'Kurz nachgedacht',mg)});
}
function mg(){
  S.marke('ionen','mg',VERM);
  var m=neuAtom('Mg',400,205,104),c1=neuAtom('Cl',150,270,104),c2=null;
  W=werk({name:'Magnesium-Atom und Chlor-Atome',atome:[m,c1],hinweis:function(art,a){hinweis(art,a);if(art==='voll'&&!c2&&$('mgc'))S.planMsg('Diese Schale ist voll. Wohin mit dem zweiten Elektron?')},
    schritt:function(){if(!c2&&$('fb'))S.planMsg('Ein Außenelektron ist noch übrig. Was brauchst du?')},fertig:function(){if(!$('fb'))return;S.awardK('i-mg',30);
      S.ladung({n:'Magnesium',p:12,e:10,ok:'2+',key:'i-l-mg',gut:'Richtig. Magnesium hat zwei Elektronen abgegeben. Zwei Plusladungen bleiben übrig.',zeig:function(){m.ion='2+';c1.ion='1−';c2.ion='1−';W.zu([[400,205],[190,205],[610,205]])}},sauer)}});
  S.panel('<div class="eyebrow">Zwei Außenelektronen</div><h2>Magnesium trifft Chlor</h2><p>Magnesium hat zwei Außenelektronen. Gib beide weiter, bis alle Schalen voll sind.</p><p class="fb" id="fb" role="status"></p><button class="btn ghost" type="button" data-act="mgc" id="mgc">Noch ein Chlor-Atom holen</button>');
  A.mgc=function(b){if(c2)return;c2=neuAtom('Cl',650,270,104);W.dazu(c2);b.hidden=true;S.gut();S.planMsg('','')};
}
function sauer(){
  S.marke('ionen','sauer',VERM);
  if(!W||!document.querySelector('.labor'))werk({atome:[neuAtom('Mg',400,205,104)]});
  S.ask({title:'Welches Atom kann beide Elektronen von Magnesium allein aufnehmen?',text:'Achte auf die äußerste Schale.',opts:[{t:'Sauerstoff: 2 | 6',ok:true},{t:'Fluor: 2 | 7',why:'Fluor hat nur eine Lücke. Zwei Elektronen passen nicht hinein.'},{t:'Neon: 2 | 8',why:'Die Außenschale von Neon ist voll. Es nimmt gar kein Elektron auf.'}],noch:'Richtig. Sauerstoff hat genau zwei Lücken. So wird aus Magnesium Magnesiumoxid.',ok:'Richtig. Sauerstoff hat genau zwei Lücken. Probier es aus.'},'Such den Partner',function(){
    var m=neuAtom('Mg',215,250,118),x=neuAtom('O',590,250,100);
    W=werk({name:'Magnesium-Atom und Sauerstoff-Atom',atome:[m,x],hinweis:hinweis,fertig:function(){if(!$('fb'))return;S.awardK('i-o',30);
      S.ladung({n:'Sauerstoff',p:8,e:10,ok:'2−',key:'i-l-o',gut:'Richtig. Das Ion heißt Oxid-Ion: O²⁻. Beim Verbrennen von Magnesium läuft genau das ab.',zeig:function(){m.ion='2+';x.ion='2−';W.zu([[300,250],[525,250]])}},vergl)}});
    S.panel('<div class="eyebrow">Such den Partner</div><h2>Magnesium trifft Sauerstoff</h2><p>Zieh beide Außenelektronen zum Sauerstoff-Atom.</p><p class="fb" id="fb" role="status"></p>')});
}
function vergl(){
  S.paare({kopf:'Atom oder Ion?',titel:'Erkenne das Teilchen an seinen Zahlen',text:'Vergleiche Protonen und Elektronen.',key:'i-paare',paare:[['11 Protonen, 11 Elektronen','Natrium-Atom','Sind Plus und Minus gleich viele, ist es ein Atom. Die Protonen verraten das Element.'],['11 Protonen, 10 Elektronen','Natrium-Ion Na⁺','11 Protonen: Das ist Natrium. Vergleiche mit den Elektronen.'],['17 Protonen, 18 Elektronen','Chlorid-Ion Cl⁻','17 Protonen: Das ist Chlor. Vergleiche mit den Elektronen.'],['10 Protonen, 10 Elektronen','Neon-Atom','10 Protonen hat nur ein Element.']],ok:'Alles richtig. Beim Atom sind es gleich viele, beim Ion sind es verschieden viele.'},regel);
}
function regel(){
  S.marke('ionen','regel',VERM);
  var Q=['K','F','S','Al','Ca'].concat(S.profiAn()?['N']:[]),ok={K:'1+',F:'1−',S:'2−',Al:'3+',Ca:'2+',N:'3−'},L=einzel();
  S.folge(Q.map(function(sy,i){return function(n){var q=AT[sy],k=q.s[q.s.length-1];L.setz(sy);
    S.ladung({kopf:'Sag die Ladung vorher · '+(i+1)+' von '+Q.length,titel:q.n+': Welche Ladung hat das Ion?',text:'Hauptgruppe '+q.h+', also '+k+' Außenelektron'+(k===1?'':'en')+'.',n:q.n,ok:ok[sy],wahl:['3−','2−','1−','1+','2+','3+'],key:'i-r-'+sy,auto:i<Q.length-1?2200:0,
      hilfe:k<4?q.n+' hat '+k+' Außenelektron'+(k===1?'':'en')+'. Was ist einfacher: '+k+' abgeben oder '+(8-k)+' aufnehmen? Und welche Ladung bleibt dann übrig?':q.n+' hat '+k+' Außenelektronen. Wie viele fehlen bis 8? Jedes Elektron bringt eine Minusladung mit.',
      gut:k<4?'Richtig. '+q.n+' gibt '+k+' Elektron'+(k===1?'':'en')+' ab.':'Richtig. '+q.n+' nimmt '+(8-k)+' Elektron'+(8-k===1?'':'en')+' auf.',zeig:function(){L.wandeln(ok[sy])}},n)}}),satz);
}
function satz(){S.satz({kopf:'Die Ladungsregel',titel:'Formuliere die Regel',text:'Jetzt kennst du genug Beispiele.',key:'i-satz',tipps:['Wohin ging das Außenelektron von Natrium?','Wohin ging das Außenelektron von Natrium?','Weniger Elektronen als Protonen: Was bleibt übrig?','Wie viele passen in die äußerste Schale?','Mehr Elektronen als Protonen: Was ist zu viel?'],satz:['Metall-Atome der Hauptgruppen I bis III ',['geben','nehmen'],' ihre Außenelektronen ',['ab','auf'],'. Ihre Ionen sind ',['positiv','negativ'],' geladen. Nichtmetall-Atome der Hauptgruppen V bis VII nehmen Elektronen auf, bis sie ',['8','10','18'],' Außenelektronen haben. Ihre Ionen sind ',['negativ','positiv'],' geladen.'],ok:'Damit kannst du die Ladung aus der Hauptgruppe ablesen. Schreib die Regel in dein Heft.'},energie)}
function energie(){
  S.marke('ionen','energie',VERM);
  var L=leiter(),kost=0;
  S.vermut({kopf:'Licht und Hitze',titel:'Woher kommt die Energie?',lead:'Natrium und Chlor leuchten grell und werden sehr heiß. Dabei wird Energie frei.',frage:'Welcher Schritt liefert sie? Rate erst, dann prüfst du es.',opts:['Das Natrium-Atom gibt sein Elektron ab.','Das Chlor-Atom nimmt das Elektron auf.','Die fertigen Ionen ziehen sich an und ordnen sich.']},function(v,vi){
    S.panel('<div class="eyebrow">Licht und Hitze</div><h2>Was kostet Energie, was bringt Energie?</h2><p>'+(S.profiAn()?'Entscheide bei jedem Schritt.':'Vier Schritte vom Metall zum Salz. Bei zwei Schritten entscheidest du.')+'</p><div class="enl" id="en-l"></div><p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="sweiter" id="sweiter" hidden>Weiter</button>');
    A.sweiter=function(){auswerten(v,vi)};
    (function karte(i){
      if(!$('en-l'))return;if(i>=EN.length){S.frei();return}
      var q=EN[i],e=document.createElement('div'),selbst=S.profiAn()||i===1||i===3;e.className='enk';$('en-l').appendChild(e);
      function fertig(){L.auf();e.className='enk '+(q.d>0?'auf':'ab');e.innerHTML='<b>'+(i+1)+'</b><span>'+q.t+'</span><i>'+(q.d>0?'kostet Energie ↑':'Energie wird frei ↓')+'</i>';setTimeout(function(){karte(i+1)},selbst?1500:2600)}
      if(!selbst){e.innerHTML='<b>'+(i+1)+'</b><span>'+q.t+'</span>';setTimeout(function(){if($('en-l'))fertig()},1100);S.zeig(e);return}
      e.innerHTML='<b>'+(i+1)+'</b><span>'+q.t+'</span><div class="toepfe" style="grid-template-columns:1fr 1fr"><button type="button" class="btn ghost" data-act="ek" data-w="1">kostet Energie ↑</button><button type="button" class="btn ghost" data-act="ek" data-w="0">Energie wird frei&nbsp;↓</button></div>';S.zeig(e);
      A.ek=function(b){if((b.getAttribute('data-w')==='1')===(q.d>0)){S.gut();S.planMsg(q.ok,'ok');fertig()}else{kost++;S.nein();S.falsch(b);S.merkFehler('Energie: '+q.t,b.innerText);S.planMsg(q.h)}};
    })(0);
  });
  function auswerten(v,vi){S.awardK('i-en',kost===0?60:kost<2?30:15);S.ask({bild:1,title:'Welcher Schritt setzt die meiste Energie frei?',text:'Vergleiche die Länge der Pfeile. Du hattest geraten: „'+S.esc(v)+'“',opts:[{t:'Die Ionen ziehen sich an und ordnen sich.',ok:true},{t:'Das Natrium-Atom gibt sein Außenelektron ab.',why:'Schau auf den zweiten Pfeil: Er zeigt nach oben. Das kostet Energie.'},{t:'Das Chlor-Atom nimmt das Elektron auf.',why:'Dieser Pfeil zeigt zwar nach unten. Aber ein anderer ist viel länger.'}],ok:'Richtig'+(vi===2?', genau wie du geraten hast':'')+'. Erst dieser Schritt bringt mehr, als die anderen kosten. Deshalb leuchtet und glüht es.'},'Lies die Energieleiter',gleichung)}
}
function gleichung(){
  S.marke('ionen','gleichung',VERM);
  brand({schon:1});
  S.bilanz({kopf:'Die Reaktion in Zeichen',titel:'Gleiche die Gleichung aus',key:'i-gl',links:[['Na',{Na:1}],['Cl₂',{Cl:2}]],rechts:[['NaCl',{Na:1,Cl:1}]],loesung:[2,1,2],ok:'2 Na + Cl₂ → 2 NaCl. NaCl heißt: Auf ein Na⁺ kommt ein Cl⁻. Aus Metall und Nichtmetall ist ein Salz geworden.'},lena);
}
function lena(){
  var L=einzel();L.setz('Na');setTimeout(function(){if(document.querySelector('.labor'))L.wandeln('1+')},1100);
  S.satz({kopf:'Antwort an Lena',titel:'Schreib Lena, was du herausgefunden hast',key:'i-lena',auftrag:'Lena glaubt, im Mineralwasser sei nur zu wenig Natrium. Es stammt aber aus Salzen im Gestein. Woraus bestehen Salze? Erklär ihr zuerst selbst im Heft, warum in ihrem Glas nichts zischt. Zwei bis drei Sätze genügen.',heft:'Ionen, Außenelektron, abgegeben, volle Schale',los:'Liebe Lena, das Natrium im Mineralwasser ist …',satz:['Liebe Lena, im Mineralwasser ist kein Natrium-Metall. Dort sind Natrium-',['Ionen','Atome','Moleküle'],'. Sie stammen aus Salzen im Gestein und haben ihr ',['Außenelektron','Proton','Neutron'],' schon ',['abgegeben','aufgenommen'],'. Ihre äußerste Schale ist jetzt ',['voll','leer','halb voll'],'. Natrium-Ionen haben ',['andere Eigenschaften als','dieselben Eigenschaften wie','nur schwächere Eigenschaften als'],' Natrium-Metall. Deshalb zischt nichts.'],tipps:['Wie heißen geladene Teilchen?','Welches Elektron hast du gezogen?','11 Protonen, 10 Elektronen: Was ist passiert?','2 | 8: Passt noch eins hinein?','Das Metall zischt im Wasser. Was machen die Ionen?'],sagt:['Lena','Ah, Ionen. Dann zischt in meinem Glas nur die Kohlensäure.'],ok:'Das ist die richtige Erklärung. Auf die Menge kommt es dabei gar nicht an.'},ende);
}
function ende(){
  S.merk({titel:'Aus Atomen werden Ionen',punkte:['Gibt ein Atom Elektronen ab oder nimmt es welche auf, wird es zum Ion. Ein Ion ist geladen.','Metall-Atome geben ab: Na⁺, Mg²⁺, Al³⁺. Nichtmetall-Atome nehmen auf: Cl⁻, O²⁻.','Das Element bleibt gleich, die Eigenschaften ändern sich. Im Mineralwasser sind Natrium-Ionen, kein Natrium-Metall.','Elektronen abtrennen kostet Energie. Viel Energie wird frei, wenn sich die Ionen zum Salz ordnen.'].concat(S.profiAn()?['Kationen sind positiv geladen, Anionen negativ.']:[]),nach:'<p>Deine Vermutung war: „'+S.esc(VERM)+'“ '+(VERM.indexOf('anderen Form')>=0?'Tom hatte recht. Diese andere Form heißt Ion.':VERM.indexOf('Kohlensäure')>=0?'Auch stilles Wasser zischt nicht. An der Kohlensäure liegt es also nicht: Es sind Ionen.':'Auf die Menge kommt es nicht an. Auch sehr salziges Wasser zischt nicht: Es sind Ionen.')+'</p>'},function(){S.modDone('ionen')});
}
S.abhier('ionen',{feuer:feuer,tausch:tausch,mg:mg,sauer:sauer,regel:regel,energie:energie,gleichung:gleichung},start,function(v){VERM=v});
};
