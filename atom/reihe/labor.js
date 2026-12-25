/* Labor auf der Bildfläche: eine Leinwand mit gedachter Größe 800 × 640, dazu Geräte, Flüssigkeiten, Flammen, Ionen und Gegenstände zum Ziehen.
   S.labor({mal, oben, ablegen, tipp}) baut eine Szene, S.z enthält die Zeichenhilfen. */
window.ATOM_LABOR=function(S){
'use strict';
var MIN=0,D=S.z={},FT='"Fredoka","Trebuchet MS",sans-serif',FB='"Atkinson Hyperlegible","Segoe UI",sans-serif',PI=Math.PI;
function kasten(g,x,y,b,h,r){r=Math.min(r,b/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+b,y,x+b,y+h,r);g.arcTo(x+b,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+b,y,r);g.closePath()}
D.kasten=kasten;
/* ----- Gerätefotos aus lib/fotos, Maße in reihe/fotos.js. Solange ein Bild noch lädt, zeichnet die Szene das Gerät von Hand. ----- */
var FO=self.ATOM_FOTOS||{},BI={},NEIG=0.156;      // NEIG: Blick leicht von oben, so flach liegen Kreise
function bild(n){var b=BI[n];if(!b){b=BI[n]=new Image();b.src=(self.ATOM_BILD&&self.ATOM_BILD[n])||'lib/fotos/'+n+'.webp'}return b.complete&&b.naturalWidth?b:null}
D.da=function(n){return !!(FO[n]&&bild(n))};
D.laden=function(){Object.keys(FO).concat(['labor','flamme']).forEach(function(n,i){setTimeout(function(){bild(n)},i*40)})};
// Foto n mit seinem Nullpunkt (Mitte der Standfläche) bei x, y. o.s oder o.sx, o.sy: Größe, o.a: Deckkraft, o.w: Drehung, o.licht: Licht addieren
D.foto=function(g,n,x,y,o){var m=FO[n],b=m&&bild(n);if(!b)return false;o=o||{};g.save();g.translate(x,y);if(o.w)g.rotate(o.w);g.scale(o.sx||o.s||1,o.sy||o.s||1);if(o.a!=null)g.globalAlpha*=o.a;if(o.licht)g.globalCompositeOperation='lighter';g.drawImage(b,m[0],m[1],m[2],m[3]);g.restore();return true};
// Kabel mit Glanzkante von x1,y1 nach x2,y2, es hängt durch
D.kabel=function(g,x1,y1,x2,y2,f,h){var w=[[7,'rgba(4,6,10,.65)',0],[5,f,0],[1.4,'rgba(255,255,255,.38)',-1.2]],d=h==null?70:h;g.lineCap='round';w.forEach(function(e){g.lineWidth=e[0];g.strokeStyle=e[1];g.beginPath();g.moveTo(x1+e[2],y1+e[2]);g.bezierCurveTo(x1+e[2],y1+d+e[2],x2+e[2],y2-d*0.9+e[2],x2+e[2],y2+e[2]);g.stroke()});g.lineCap='butt'};
function hell(f,u){return f.split(',').map(function(c){return Math.round(+c+(255-c)*u)}).join(',')}
// Flüssigkeit in einem runden Gefäß. ri: Innenradius, yb: Boden innen, fy: Spiegel, rund: Rundung unten (0 flach, 1 Halbkugel)
function inhalt(g,x,ri,yb,fy,rund,o,sy){var f=o.farbe||'134,214,255',d=o.dicht==null?0.42:o.dicht,e=ri*NEIG*(sy||1),q;
  g.save();g.beginPath();g.moveTo(x-ri,fy);if(rund){g.lineTo(x-ri,Math.max(fy,yb-rund));g.bezierCurveTo(x-ri,yb-rund*0.45,x-ri*0.55,yb,x,yb);g.bezierCurveTo(x+ri*0.55,yb,x+ri,yb-rund*0.45,x+ri,Math.max(fy,yb-rund))}
  else{var rk=ri*0.2;g.lineTo(x-ri,yb-rk);g.quadraticCurveTo(x-ri,yb+e*0.5,x-ri*0.74,yb+e*0.72);g.quadraticCurveTo(x,yb+e*1.2,x+ri*0.74,yb+e*0.72);g.quadraticCurveTo(x+ri,yb+e*0.5,x+ri,yb-rk)}
  g.lineTo(x+ri,fy);g.ellipse(x,fy,ri,e,0,0,PI,true);g.closePath();g.clip();
  q=g.createLinearGradient(0,fy,0,yb);q.addColorStop(0,'rgba('+f+','+d*0.8+')');q.addColorStop(1,'rgba('+f+','+Math.min(1,d*1.25)+')');g.fillStyle=q;g.fillRect(x-ri,fy-e,2*ri,yb-fy+3*e);
  if(o.trueb){var fb=o.truebF||'240,244,250';q=g.createLinearGradient(0,fy,0,yb);q.addColorStop(0,'rgba('+fb+','+0.55*o.trueb+')');q.addColorStop(0.55,'rgba('+fb+','+0.75*o.trueb+')');q.addColorStop(1,'rgba('+fb+','+Math.min(1,o.trueb)+')');g.fillStyle=q;g.fillRect(x-ri,fy-e,2*ri,yb-fy+3*e)}
  q=g.createLinearGradient(x-ri,0,x+ri,0);[[0,'0,0,0',0.42],[0.05,'255,255,255',0.18],[0.14,'0,0,0',0.14],[0.4,'255,255,255',0.05],[0.62,'255,255,255',0],[0.86,'0,0,0',0.14],[0.95,'255,255,255',0.15],[1,'0,0,0',0.42]].forEach(function(s){q.addColorStop(s[0],'rgba('+s[1]+','+s[2]+')')});g.fillStyle=q;g.fillRect(x-ri,fy-e,2*ri,yb-fy+3*e);g.restore();
  var hf=o.trueb?hell(o.truebF||'240,244,250',0.2):hell(f,0.35);q=g.createLinearGradient(x-ri,0,x+ri,0);q.addColorStop(0,'rgba('+hf+','+Math.min(1,d*0.9+0.22)+')');q.addColorStop(0.55,'rgba('+hf+','+Math.min(1,d*0.7+0.08)+')');q.addColorStop(1,'rgba('+hf+','+Math.min(1,d*0.9+0.16)+')');g.fillStyle=q;g.beginPath();g.ellipse(x,fy,ri,e,0,0,7);g.fill();
  g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=1.3;g.beginPath();g.ellipse(x,fy,ri-0.6,e,0,0,PI);g.stroke();g.strokeStyle='rgba(255,255,255,.22)';g.beginPath();g.ellipse(x,fy,ri-0.6,e,0,PI,2*PI);g.stroke()}
var GF=[['becher_hoch',150,190],['becher_quer',120,130],['becher_flach',280,220],['becher_breit',600,350]];
function glasFoto(b,h){var w=null;GF.forEach(function(f){var d=Math.abs(Math.log(b/h*f[2]/f[1]));if((!w||d<w[0])&&D.da(f[0]))w=[d,f]});return w&&w[0]<0.3?w[1]:null}
// Tropfflasche n um b.x, b.y: steht aufrecht am Platz und kippt beim Tropfen auf den Kopf. Gibt false zurück, solange das Foto fehlt
D.tropfer=function(g,L,b,n,txt){if(!D.da(n))return false;var weg=Math.hypot(b.x-b.hx,b.y-b.hy)>8,kopf=(L.zug&&L.zug.b===b)||(b.zu?!!b.zu.fn:weg)?1:0;b.dr=(b.dr||0)+(kopf-(b.dr||0))*(S.calm?1:Math.min(1,(L.dt||0.016)*10));g.save();g.translate(b.x,b.y-13);g.rotate(Math.PI*b.dr);D.foto(g,n,0,39);if(txt)D.text(g,txt,0,14,15,'#1a2433',{max:50});g.restore();return true};
// Holzspieß, die Spitze liegt links. salz: Farbe der feuchten Spitze oder leer
D.spiess=function(g,salz){if(!D.foto(g,'spiess',0,0))return false;if(salz){g.fillStyle='rgba(70,44,22,.45)';g.fillRect(-71,-3.6,36,7.4);for(var i=0;i<14;i++){g.fillStyle='rgba(255,255,255,'+(0.55+(i%4)*0.12)+')';g.fillRect(-70+(i*29)%33,-3.4+(i*17)%6,2.2,1.6)}}return true};
// Reagenzglasgestell um x, die Gläser stehen auf der Höhe y. teil 1: hinten, 2: vorn
D.gestell=function(g,n,x,y,teil){return D.foto(g,n+(teil===2?'_v':'_h'),x,y+8)};
// Wasserflasche mit leerem Etikett. s: Größe, k: Kappe b, g oder r
D.flasche=function(g,x,y,s,k){if(!D.da('flasche')||!D.da('kappe_'+k))return false;g.save();g.translate(x,y);g.scale(s,s);var q=g.createLinearGradient(-90,0,90,0);q.addColorStop(0,'rgba(60,110,150,.5)');q.addColorStop(0.12,'rgba(170,215,240,.30)');q.addColorStop(0.5,'rgba(150,205,240,.16)');q.addColorStop(0.88,'rgba(170,215,240,.28)');q.addColorStop(1,'rgba(60,110,150,.5)');g.fillStyle=q;g.beginPath();g.moveTo(-86,-10);g.lineTo(-86,-306);g.quadraticCurveTo(-82,-340,-44,-384);g.lineTo(-30,-404);g.lineTo(30,-404);g.lineTo(44,-384);g.quadraticCurveTo(82,-340,86,-306);g.lineTo(86,-10);g.quadraticCurveTo(0,16,-86,-10);g.fill();D.foto(g,'flasche',0,0);D.foto(g,'kappe_'+k,0,-433);g.restore();return true};
// Zettel aus Papier, Ecke oben links
D.zettel=function(g,x,y,b,h){if(D.foto(g,'zettel',x+b/2,y+h,{sx:b/320,sy:h/260}))return;kasten(g,x,y,b,h,12);g.fillStyle='#f3efe6';g.fill()};
function namen(g,x,y,o){if(o.name)D.text(g,o.name,x,y+30,o.gr||21,o.nf||'#f3efe6',{max:o.nmax});if(o.unter)D.text(g,o.unter,x,y+54,18,'#c2cad8',{fett:false})}
// Gefahrstoffzeichen: 2 Flamme, 5 Ätzwirkung, 6 Totenkopf, 9 Umwelt. s: halbe Kantenlänge
D.ghs=function(g,x,y,s,nr){g.save();g.translate(x,y);g.save();g.rotate(PI/4);g.fillStyle='#fff';g.fillRect(-s,-s,2*s,2*s);g.strokeStyle='#d62b2b';g.lineWidth=s*0.24;g.strokeRect(-s,-s,2*s,2*s);g.restore();g.scale(s,s);g.fillStyle=g.strokeStyle='#10161f';g.lineCap='round';
  if(nr===5){g.fillRect(-0.75,0.42,1.5,0.2);g.save();g.translate(-0.1,-0.42);g.rotate(-0.5);g.fillRect(-0.55,-0.13,0.8,0.26);g.restore();[[0.2,-0.12],[0.3,0.16],[0.12,0.3]].forEach(function(p){g.beginPath();g.arc(p[0],p[1],0.09,0,7);g.fill()})}
  else if(nr===2){g.beginPath();g.moveTo(0.06,-0.86);g.bezierCurveTo(0.2,-0.4,0.56,-0.22,0.46,0.18);g.bezierCurveTo(0.4,0.44,0.16,0.5,0,0.5);g.bezierCurveTo(-0.3,0.5,-0.5,0.3,-0.46,0.02);g.bezierCurveTo(-0.42,-0.2,-0.26,-0.26,-0.24,-0.5);g.bezierCurveTo(-0.08,-0.4,-0.04,-0.24,-0.04,-0.14);g.bezierCurveTo(0.08,-0.34,0.1,-0.6,0.06,-0.86);g.fill();g.fillRect(-0.5,0.6,1,0.16)}
  else if(nr===6){g.beginPath();g.arc(0,-0.3,0.36,0,7);g.fill();g.fillRect(-0.2,-0.06,0.4,0.24);g.lineWidth=0.14;g.beginPath();g.moveTo(-0.62,0.28);g.lineTo(0.62,0.66);g.moveTo(0.62,0.28);g.lineTo(-0.62,0.66);g.stroke();g.fillStyle='#fff';[[-0.14,-0.3],[0.14,-0.3]].forEach(function(p){g.beginPath();g.arc(p[0],p[1],0.1,0,7);g.fill()})}
  else if(nr===9){g.lineWidth=0.1;g.beginPath();g.moveTo(-0.34,0.34);g.lineTo(-0.34,-0.42);g.moveTo(-0.34,-0.1);g.lineTo(-0.6,-0.36);g.moveTo(-0.34,-0.2);g.lineTo(-0.1,-0.46);g.moveTo(-0.78,0.38);g.lineTo(0.8,0.38);g.stroke();g.beginPath();g.ellipse(0.3,0.16,0.3,0.14,-0.25,0,7);g.fill();g.beginPath();g.moveTo(0.06,0.24);g.lineTo(-0.1,0.1);g.lineTo(-0.08,0.36);g.fill()}
  g.restore()};
D.klein=function(){return MIN>0};
D.text=function(g,s,x,y,gr,farbe,o){o=o||{};if(gr<MIN)gr=MIN;var fz=function(){g.font=(o.fett===false?'400 ':'700 ')+gr+'px '+(o.schmuck?FT:FB)};fz();if(o.max){var bw=g.measureText(s).width;if(bw>o.max){gr*=o.max/bw;fz()}}g.textAlign=o.aus||'center';g.textBaseline=o.basis||'alphabetic';g.fillStyle=farbe||'#f3efe6';if(o.rand){g.lineWidth=gr*0.22;g.strokeStyle='rgba(10,13,19,.85)';g.lineJoin='round';g.strokeText(s,x,y)}g.fillText(s,x,y)};
D.glow=function(g,x,y,r,f,a){var q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba('+f+','+(a==null?0.8:a)+')');q.addColorStop(0.35,'rgba('+f+','+(a==null?0.8:a)*0.35+')');q.addColorStop(1,'rgba('+f+',0)');var m=g.globalCompositeOperation;g.globalCompositeOperation='lighter';g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.globalCompositeOperation=m};
// Becherglas. x: Mitte, y: Boden. o.stand 0 bis 1, o.farbe "r,g,b", o.dicht: Deckkraft, o.trueb: weiße Trübung 0 bis 1
D.glas=function(g,x,y,b,h,o){o=o||{};var fo=glasFoto(b,h);if(fo){var sx=b/fo[1],sy=h/fo[2],y0=y-fo[1]/2*NEIG*sy;if(o.teil!==2&&o.stand>0)inhalt(g,x,(fo[1]/2-(fo[1]>500?5:3.5))*sx,y0-6*sy,y-6-(h-20)*o.stand,0,o,sy/sx);if(o.teil!==1)D.foto(g,fo[0],x,y0,{sx:sx,sy:sy});if(o.teil!==2)namen(g,x,y,o);return}if(o.teil===2)return;var l=x-b/2,top=y-h,d=o.dicht==null?0.42:o.dicht,f=o.farbe||'134,214,255';
  if(o.stand>0){var fy=y-6-(h-20)*o.stand;g.save();kasten(g,l+5,top,b-10,h-5,b*0.12);g.clip();var q=g.createLinearGradient(0,fy,0,y);q.addColorStop(0,'rgba('+f+','+d*0.7+')');q.addColorStop(1,'rgba('+f+','+Math.min(1,d*1.25)+')');g.fillStyle=q;g.fillRect(l,fy,b,y-fy);
    if(o.trueb){g.fillStyle='rgba('+(o.truebF||'240,244,250')+','+0.8*o.trueb+')';g.fillRect(l,fy,b,y-fy)}g.restore();
    g.fillStyle='rgba('+f+','+Math.min(1,d+0.2)+')';g.beginPath();g.ellipse(x,fy,b/2-6,b*0.045,0,0,7);g.fill()}
  g.strokeStyle='rgba(214,235,255,.75)';g.lineWidth=3;g.beginPath();g.moveTo(l-5,top-3);g.lineTo(l,top+5);g.lineTo(l,y-b*0.12);g.quadraticCurveTo(l,y,l+b*0.12,y);g.lineTo(l+b-b*0.12,y);g.quadraticCurveTo(l+b,y,l+b,y-b*0.12);g.lineTo(l+b,top+5);g.lineTo(l+b+5,top-3);g.stroke();
  g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(l+b*0.13,top+h*0.16);g.lineTo(l+b*0.13,y-h*0.2);g.stroke();g.lineCap='butt';
  if(o.name)D.text(g,o.name,x,y+30,o.gr||21,o.nf||'#f3efe6');if(o.unter)D.text(g,o.unter,x,y+54,18,'#a9b2c2',{fett:false})};
// Reagenzglas. x: Mitte, y: Boden
D.rohr=function(g,x,y,b,h,o){o=o||{};if(D.da('reagenz')){var kx=b/60,ky=h/180;if(o.teil!==2&&o.stand>0)inhalt(g,x,27*kx,y-3*ky,y-(h-14)*o.stand,28*ky,o,ky/kx);if(o.teil!==1)D.foto(g,'reagenz',x,y,{sx:kx,sy:ky});if(o.teil!==2)namen(g,x,y+12,o);return}if(o.teil===2)return;var l=x-b/2,top=y-h,d=o.dicht==null?0.42:o.dicht,f=o.farbe||'134,214,255',r=b/2;
  function form(){g.beginPath();g.moveTo(l,top);g.lineTo(l,y-r);g.arc(x,y-r,r,PI,0,true);g.lineTo(l+b,top)}
  if(o.stand>0){var fy=y-(h-14)*o.stand;g.save();form();g.closePath();g.clip();var q=g.createLinearGradient(0,fy,0,y);q.addColorStop(0,'rgba('+f+','+d*0.7+')');q.addColorStop(1,'rgba('+f+','+Math.min(1,d*1.25)+')');g.fillStyle=q;g.fillRect(l,fy,b,y-fy);
    if(o.trueb){var fb=o.truebF||'244,247,252',q2=g.createLinearGradient(0,fy,0,y);q2.addColorStop(0,'rgba('+fb+','+0.55*o.trueb+')');q2.addColorStop(0.55,'rgba('+fb+','+0.75*o.trueb+')');q2.addColorStop(1,'rgba('+fb+','+Math.min(1,1.0*o.trueb)+')');g.fillStyle=q2;g.fillRect(l,fy,b,y-fy)}g.restore()}
  g.strokeStyle='rgba(214,235,255,.75)';g.lineWidth=2.6;form();g.stroke();g.beginPath();g.moveTo(l-5,top);g.lineTo(l+b+5,top);g.stroke();
  g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=3.5;g.lineCap='round';g.beginPath();g.moveTo(l+b*0.22,top+h*0.12);g.lineTo(l+b*0.22,y-r*1.4);g.stroke();g.lineCap='butt';
  if(o.name)D.text(g,o.name,x,y+30,o.gr||20,o.nf||'#f3efe6');if(o.unter)D.text(g,o.unter,x,y+53,17,'#a9b2c2',{fett:false})};
// Flamme. x: Mitte, y: unten, s: Größe 1 = 90 hoch, f: Farbe "r,g,b"
var FT2={};
function flammeFarbe(im,f,teil){var k=f+teil,c=FT2[k];if(c)return c;c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight/2;var q=c.getContext('2d');q.drawImage(im,0,teil*c.height,c.width,c.height,0,0,c.width,c.height);q.globalCompositeOperation='source-in';q.fillStyle='rgb('+f+')';q.fillRect(0,0,c.width,c.height);var n=Object.keys(FT2);if(n.length>12)delete FT2[n[0]];FT2[k]=c;return c}
D.flamme=function(g,x,y,s,f,t){f=f||'90,150,255';var im=bild('flamme');if(im){var blau=f==='90,150,255',bl=S.calm?0:(t*11)%6,k0=Math.floor(bl),u=bl-k0,hh=120*s,bb=40.9*s,m=flammeFarbe(im,blau?'70,108,255':f,0),c=flammeFarbe(im,'130,214,255',1),bw=im.naturalWidth/6,bh=im.naturalHeight/2;
    D.glow(g,x,y-hh*0.42,hh*(blau?0.8:1.05),f,blau?0.24:0.42);g.save();g.globalCompositeOperation='lighter';[[k0,1-u],[(k0+1)%6,u]].forEach(function(e){if(e[1]<0.02)return;g.globalAlpha=e[1];if(!blau)g.globalCompositeOperation='source-over';g.drawImage(m,e[0]*bw,0,bw,bh,x-bb/2,y-hh,bb,hh);if(!blau){g.drawImage(m,e[0]*bw,0,bw,bh,x-bb/2,y-hh,bb,hh);g.globalCompositeOperation='lighter'}g.globalAlpha=e[1]*(blau?1:0.38);g.drawImage(c,e[0]*bw,0,bw,bh,x-bb/2,y-hh,bb,hh)});g.restore();return}
  var w=S.calm?0:Math.sin(t*13)*0.05+Math.sin(t*23)*0.04,h=120*s*(1+w),b=30*s;f=f||'90,150,255';D.glow(g,x,y-h*0.45,h*0.95,f,0.45);
  [[1,f,0.75],[0.72,f,0.9],[0.42,'230,245,255',0.9]].forEach(function(e){var hh=h*e[0],bb=b*e[0],bx=(S.calm?0:Math.sin(t*9)*3*s)*e[0];var q=g.createLinearGradient(0,y-hh,0,y);q.addColorStop(0,'rgba('+e[1]+',0)');q.addColorStop(0.35,'rgba('+e[1]+','+e[2]+')');q.addColorStop(1,'rgba('+e[1]+','+e[2]*0.35+')');g.fillStyle=q;g.beginPath();g.moveTo(x-bb,y);g.bezierCurveTo(x-bb*1.25,y-hh*0.45,x-bb*0.3+bx,y-hh*0.7,x+bx,y-hh);g.bezierCurveTo(x+bb*0.3+bx,y-hh*0.7,x+bb*1.25,y-hh*0.45,x+bb,y);g.closePath();g.fill()})};
D.brenner=function(g,x,y,an,f,t,s){s=s||1;if(D.foto(g,'brenner',x,y-7*s,{s:s})){if(an)D.flamme(g,x,y-101*s,s,f,t);return}var q=g.createLinearGradient(x-14,0,x+14,0);q.addColorStop(0,'#59626f');q.addColorStop(0.45,'#c3cbd8');q.addColorStop(1,'#4a525e');g.fillStyle=q;g.fillRect(x-11*s,y-96*s,22*s,82*s);kasten(g,x-44*s,y-16*s,88*s,16*s,6);g.fillStyle='#3a4250';g.fill();g.fillStyle='#2b7de0';g.fillRect(x-15*s,y-56*s,30*s,12*s);if(an)D.flamme(g,x,y-96*s,s,f,t)};
// Lämpchen, h: Helligkeit 0 bis 1
D.lampe=function(g,x,y,r,h){if(D.da('birne')&&D.da('birne_an')){var ls=r/25;if(h>0)D.glow(g,x,y-r*0.1,r*(2.4+3.4*h),'255,214,130',0.3+0.6*h);D.foto(g,'birne',x,y+66*ls,{s:ls});if(h>0){D.foto(g,'birne_an',x,y+66*ls,{s:ls,a:Math.min(1,0.45+h),licht:1});D.glow(g,x,y-r*0.1,r*1.5,'255,240,205',0.75*h)}return}if(h>0)D.glow(g,x,y,r*(2.5+3*h),'255,224,130',0.35+0.6*h);g.strokeStyle='#9aa3b2';g.lineWidth=2.5;g.beginPath();g.moveTo(x-r*0.38,y+r*0.8);g.lineTo(x-r*0.38,y+r*1.45);g.moveTo(x+r*0.38,y+r*0.8);g.lineTo(x+r*0.38,y+r*1.3);g.stroke();
  g.beginPath();g.moveTo(x-r*0.8,y+r*0.72);g.lineTo(x-r*0.8,y-r*0.15);g.arc(x,y-r*0.15,r*0.8,Math.PI,0);g.lineTo(x+r*0.8,y+r*0.72);g.closePath();g.fillStyle=h>0?'rgba(255,'+Math.round(214+30*h)+',130,'+(0.35+0.65*h)+')':'#2a3242';g.fill();g.strokeStyle='rgba(243,239,230,.7)';g.lineWidth=3;g.stroke();
  g.fillStyle=h>0?'#fff6d8':'#6b7587';g.beginPath();g.arc(x,y,r*0.2,0,7);g.fill();g.fillStyle=h>0?'#ffe7a8':'#59626f';kasten(g,x-r,y+r*0.62,r*2,r*0.26,3);g.fill()};
// Geladenes Teilchen als Kugel. q: Ladung als Text wie „+“, „2−“
D.ion=function(g,x,y,r,name,q,a){var plus=q&&q.indexOf('+')>=0,neu=!q,hell=neu?'#ffffff':plus?'#ffe0c2':'#e6f7ff',mit=neu?'#b8c2d6':plus?'#ff8a4a':'#5cc3ff',tief=neu?'#4a5260':plus?'#a03c0c':'#17689e';g.save();if(a!=null)g.globalAlpha*=a;
  var k=g.createRadialGradient(x-r*0.32,y-r*0.36,r*0.08,x,y,r);k.addColorStop(0,hell);k.addColorStop(0.42,mit);k.addColorStop(1,tief);g.fillStyle=k;g.beginPath();g.arc(x,y,r,0,7);g.fill();
  if(name){g.font='700 '+r*(name.length>2?0.62:0.85)+'px '+FT;var b=g.measureText(name).width,qs=q?Math.max(r*0.55,Math.min(r*(name.length>2?0.66:0.8),MIN*0.9)):0;g.textAlign='left';g.textBaseline='middle';g.fillStyle='#0e1219';var qb=0;if(q){g.font='700 '+qs+'px '+FT;qb=g.measureText(q).width}g.font='700 '+r*(name.length>2?0.62:0.85)+'px '+FT;g.fillText(name,x-(b+qb)/2,y+r*0.06);if(q){g.font='700 '+qs+'px '+FT;g.fillText(q,x-(b+qb)/2+b,y-r*0.34)}}g.restore()};
// Atom im Schalenmodell. s: besetzte Schalen, R: Radius der äußersten Schale. Gibt die Orte der Elektronen zurück.
function platz(i,j,k){if(i===0)return [0,k>1?(j===0?1:-1):0];if(j<4)return [j,j+4<k?1:0];return [j-4,-1]}
D.ePos=function(x,y,r,i,j,k,t){var p=platz(i,j,k),w=(i===0&&k<=2)?-PI/2:-PI/2+p[0]*PI/2+(i%2?0:PI/4);w+=(S.calm?0:t*0.1)+p[1]*Math.min(0.24,11/r);return [x+Math.cos(w)*r,y+Math.sin(w)*r]};
D.atom=function(g,x,y,z,s,R,t,o){o=o||{};var n=Math.max(1,o.ringe||s.length),rk=o.kern||R*0.2,i,j,aus=[],re=o.e||9;
  for(i=0;i<n;i++){var r=rk+(R-rk)*(i+1)/n,k=s[i]||0,voll=k===(i===0?2:8);g.strokeStyle='rgba('+(o.voll&&voll&&i===s.length-1?'143,227,138':'134,214,255')+','+(k?0.6:0.22)+')';g.lineWidth=k?2.4:1.6;if(!k)g.setLineDash([5,8]);g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.setLineDash([]);
    for(j=0;j<k;j++){var p=D.ePos(x,y,r,i,j,k,t);aus.push({x:p[0],y:p[1],i:i,j:j});if(o.ohne&&o.ohne(i,j))continue;D.elektron(g,p[0],p[1],re)}}
  var q=g.createRadialGradient(x-rk*0.3,y-rk*0.3,rk*0.1,x,y,rk);q.addColorStop(0,'#ffe0c2');q.addColorStop(0.45,'#ff7a3c');q.addColorStop(1,'#8a2706');D.glow(g,x,y,rk*2.2,'255,110,50',0.35);g.fillStyle=q;g.beginPath();g.arc(x,y,rk,0,7);g.fill();D.text(g,z+'+',x,y+rk*0.05,rk*0.78,'#2a0f02',{basis:'middle',schmuck:1});return aus};
D.elektron=function(g,x,y,r){D.glow(g,x,y,r*2.6,'86,200,255',0.55);var q=g.createRadialGradient(x-r*0.3,y-r*0.3,r*0.1,x,y,r);q.addColorStop(0,'#ffffff');q.addColorStop(0.5,'#86d6ff');q.addColorStop(1,'#1a6aa0');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
D.schild=function(g,s,x,y,o){o=o||{};var gr=o.gr||20;g.font='700 '+gr+'px '+FB;var b=g.measureText(s).width+24;kasten(g,x-b/2,y-gr*0.95,b,gr*1.6,10);g.fillStyle=o.grund||'rgba(23,29,40,.92)';g.fill();g.strokeStyle=o.rand||'rgba(243,239,230,.25)';g.lineWidth=2;g.stroke();D.text(g,s,x,y+gr*0.24,gr,o.farbe||'#f3efe6')};
// Luftblase, Wölkchen und Schüttgut als weiche Bildchen: einmal gemalt, dann nur noch kopiert
var BLA={},WOL=null,KOE={};
function lein(n){var c=document.createElement('canvas');c.width=c.height=n;return c}
function blase(f){var c=BLA[f];if(c)return c;c=BLA[f]=lein(64);var q=c.getContext('2d'),v=q.createRadialGradient(32,32,10,32,32,31);v.addColorStop(0,'rgba('+f+',.03)');v.addColorStop(0.7,'rgba('+f+',.09)');v.addColorStop(0.9,'rgba('+f+',.42)');v.addColorStop(0.97,'rgba('+f+',.26)');v.addColorStop(1,'rgba('+f+',0)');q.fillStyle=v;q.beginPath();q.arc(32,32,31,0,7);q.fill();
  [[21,19,10,0.95],[42,45,13,0.32]].forEach(function(e){v=q.createRadialGradient(e[0],e[1],0,e[0],e[1],e[2]);v.addColorStop(0,'rgba(255,255,255,'+e[3]+')');v.addColorStop(0.45,'rgba(255,255,255,'+e[3]*0.45+')');v.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=v;q.beginPath();q.arc(e[0],e[1],e[2],0,7);q.fill()});return c}
D.puff=function(g,x,y,r,a,w){if(!WOL){WOL=lein(128);var q=WOL.getContext('2d'),i,v;for(i=0;i<16;i++){var u=i*2.399963,d=34*Math.sqrt(i/16),px=64+Math.cos(u)*d,py=64+Math.sin(u)*d,rr=20+(i*13)%16;v=q.createRadialGradient(px,py,0,px,py,rr);v.addColorStop(0,'rgba(250,252,255,.30)');v.addColorStop(0.5,'rgba(244,247,252,.14)');v.addColorStop(1,'rgba(240,244,250,0)');q.fillStyle=v;q.beginPath();q.arc(px,py,rr,0,7);q.fill()}}g.save();g.globalAlpha*=Math.max(0,Math.min(1,a));g.translate(x,y);g.rotate(w||0);g.drawImage(WOL,-r,-r,2*r,2*r);g.restore()};
// Körner als Füllmuster, art: salz oder ca
D.koerner=function(g,art){var c=KOE[art];if(!c){c=KOE[art]=lein(160);var q=c.getContext('2d'),z=7,ca=art==='ca',i,j,x,y,r,h;function zu(){z=(z*16807)%2147483647;return z/2147483647}q.fillStyle=ca?'#4d5158':'#c6cdd7';q.fillRect(0,0,160,160);
    for(i=0;i<(ca?460:1700);i++){x=zu()*160;y=zu()*160;r=ca?5+zu()*5:1.5+zu()*1.7;h=Math.round(ca?84+zu()*96:212+zu()*43);var e=[],n=5+i%3;for(j=0;j<n;j++)e.push([Math.cos(j/n*6.2832+i)*r*(0.75+zu()*0.4),Math.sin(j/n*6.2832+i)*r*(0.75+zu()*0.4)]);
      [0,-160].forEach(function(dx){[0,-160].forEach(function(dy){if(x+dx<-12||y+dy<-12)return;[[0.9,1.1,'rgba(18,26,38,'+(ca?0.4:0.16)+')'],[0,0,'rgb('+h+','+(h+2)+','+Math.min(255,h+7)+')']].forEach(function(s){q.fillStyle=s[2];q.beginPath();e.forEach(function(p){q.lineTo(x+dx+p[0]+s[0],y+dy+p[1]+s[1])});q.fill()})})})}}return g.createPattern(c,'repeat')};
/* ----- Szene ----- */
S.labor=function(o){
  var box=S.buehneLeer('labor'),c=document.createElement('canvas'),g=c.getContext('2d'),L={B:800,H:640,obj:[],zonen:[],blasen:[],tropfen:[],funken:[],t:0,lupe:null,zug:null},al=0;
  S.szene=L;c.className='labor';c.setAttribute('role','img');c.setAttribute('aria-label',o.name||'Labortisch');box.appendChild(c);L.c=c;
  function groesse(){var r=box.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);c.width=Math.max(1,Math.round(r.width*d));c.height=Math.max(1,Math.round(r.height*d));L.d=d;L.w=r.width;L.h=r.height;L.k=Math.min(r.width/L.B,r.height/L.H);L.ox=(r.width-L.B*L.k)/2;L.oy=(r.height-L.H*L.k)/2;MIN=L.k<0.7?11/L.k:0}
  function ort(ev){var r=c.getBoundingClientRect();return {x:(ev.clientX-r.left-L.ox)/L.k,y:(ev.clientY-r.top-L.oy)/L.k}}
  function unter(p){for(var i=L.obj.length-1;i>=0;i--){var b=L.obj[i];if(b.weg||b.fest)continue;var rx=Math.max(b.b||60,64)/2,ry=Math.max(b.h||60,64)/2;if(Math.abs(p.x-b.x)<=rx&&Math.abs(p.y-(b.y+(b.my||0)))<=ry)return b}return null}
  L.zoneBei=function(x,y,b){for(var i=0;i<L.zonen.length;i++){var z=L.zonen[i];if(z.aus||(z.nur&&!z.nur(b)))continue;if(Math.abs(x-z.x)<=z.b/2&&Math.abs(y-z.y)<=z.h/2)return z}return null};
  L.heim=function(b){b.zu={x:b.hx,y:b.hy,t:0,vx:b.x,vy:b.y}};
  // Gegenstand zu einem Ort fahren lassen, danach fn
  L.fahr=function(b,x,y,fn){b.zu={x:x,y:y,t:0,vx:b.x,vy:b.y,fn:fn}};
  L.blubb=function(x,y,breit,oben,n,f){for(var i=0;i<(n||1);i++)if(L.blasen.length<160)L.blasen.push({x:x+(Math.random()-0.5)*breit,y:y,r:2+Math.random()*4.5,v:50+Math.random()*60,o:oben,f:f||'255,255,255',p:Math.random()*7})};
  L.tropf=function(x,y,bis,f,fn){L.tropfen.push({x:x,y:y,v:0,bis:bis,f:f||'134,214,255',fn:fn})};
  L.funk=function(x,y,f,n,v){for(var i=0;i<(n||14);i++){var a=Math.random()*7,s=(v||160)*(0.3+Math.random());L.funken.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-40,l:0.4+Math.random()*0.6,f:f||'255,200,120'})}};
  c.addEventListener('pointerdown',function(ev){L.ruhe=0;if(L.zug&&ev.pointerId!==L.fin&&(L.zug.b||o.druck))return;L.fin=ev.pointerId;var p=ort(ev),b=unter(p);L.p=p;ev.preventDefault();try{c.setPointerCapture(ev.pointerId)}catch(e){}if(o.druck)o.druck(p,b);if(b&&b.zieh&&!b.zu)L.zug={b:b,dx:b.x-p.x,dy:b.y-p.y,p:p,weit:false};else L.zug={p:p,tipp:b}});
  c.addEventListener('pointermove',function(ev){if(L.zug&&ev.pointerId!==L.fin)return;var p=ort(ev);L.p=p;if(L.zug&&L.zug.b){if(Math.abs(p.x-L.zug.p.x)+Math.abs(p.y-L.zug.p.y)>10)L.zug.weit=true;L.zug.b.x=S.clamp(p.x+L.zug.dx,-60,L.B+60);L.zug.b.y=S.clamp(p.y+L.zug.dy,-40,L.H+40)}if(o.beweg)o.beweg(p)});
  function hin(b,q){L.wahl=null;L.fahr(b,q.x,q.y-(b.my||0),function(){if(!o.ablegen(b,q))L.heim(b);else b.winkt=false})}
  function los(ev){if(ev.pointerId!==L.fin)return;var z=L.zug,p,wz;L.zug=null;if(!z)return;p=ort(ev);if(o.los)o.los(p);
    if(z.b){var b=z.b,y=b.y+(b.my||0),zo=L.zoneBei(p.x,p.y,b)||L.zoneBei(b.x,y,b);
      if(!z.weit){if(L.wahl&&L.wahl!==b&&(wz=L.zoneBei(p.x,p.y,L.wahl))){L.heim(b);hin(L.wahl,wz);return}var frei=L.zonen.filter(function(q){return !q.aus&&(!q.nur||q.nur(b))});if(frei.length===1){hin(b,frei[0]);return}L.heim(b);if(frei.length>1){L.wahl=b;L.bis=L.t+60;S.planMsg('Tippe jetzt auf das Ziel. Es ist gelb umrandet.')}if(o.tipp)o.tipp(b,p);return}L.wahl=null;
      if(zo&&o.ablegen&&o.ablegen(b,zo)){b.winkt=false;return}L.heim(b)}
    else if(L.wahl&&!L.wahl.zu&&(wz=L.zoneBei(p.x,p.y,L.wahl)))hin(L.wahl,wz);else if(o.tipp&&Math.abs(p.x-z.p.x)+Math.abs(p.y-z.p.y)<24)o.tipp(unter(p),p)}
  c.addEventListener('pointerup',los);c.addEventListener('pointercancel',function(ev){if(ev.pointerId!==L.fin)return;if(L.zug&&L.zug.b)L.heim(L.zug.b);L.zug=null;if(o.los)o.los(null)});
  function schleife(n){if(!document.body.contains(c)){window.removeEventListener('resize',groesse);return}requestAnimationFrame(schleife);
    var dt=Math.min(0.05,(n-(al||n))/1000);al=n;L.t+=dt;L.dt=dt;var i,b,t=L.t;if(Math.abs(box.clientWidth-L.w)>1||Math.abs(box.clientHeight-L.h)>1)groesse();
    g.setTransform(L.d,0,0,L.d,0,0);g.clearRect(0,0,L.w,L.h);var gr=g.createLinearGradient(0,0,0,L.h);gr.addColorStop(0,'#1a2438');gr.addColorStop(0.72,'#121826');gr.addColorStop(1,'#0c1019');g.fillStyle=gr;g.fillRect(0,0,L.w,L.h);
    var lab=o.tisch!==false&&bild('labor');if(lab){var tz=(o.tisch||560)-42,bb=Math.max(L.w/L.k,1190)*(o.nah||1),bh=bb*lab.naturalHeight/lab.naturalWidth,u0=(tz+L.oy/L.k)/0.723/bh;if(u0>1){bb*=u0;bh*=u0}g.fillStyle='#05070b';g.fillRect(0,L.oy+tz*L.k,L.w,L.h);g.drawImage(lab,L.ox+(400-bb/2)*L.k,L.oy+(tz-0.723*bh)*L.k,bb*L.k,bh*L.k)}
    else if(o.tisch!==false){var ty=L.oy+(o.tisch||560)*L.k;var tg=g.createLinearGradient(0,ty,0,L.h);tg.addColorStop(0,'#2b2430');tg.addColorStop(1,'#141019');g.fillStyle=tg;g.fillRect(0,ty,L.w,L.h-ty);g.fillStyle='rgba(255,170,110,.25)';g.fillRect(0,ty,L.w,2)}
    g.setTransform(L.d*L.k,0,0,L.d*L.k,L.d*L.ox,L.d*L.oy);
    if(o.schritt)o.schritt(dt,L);o.mal(g,L);
    var zb=L.zug&&L.zug.b||(L.t<L.bis?L.wahl:null);if(zb)L.zonen.forEach(function(z){if(z.aus||(z.nur&&!z.nur(zb)))return;g.setLineDash([9,8]);g.strokeStyle='rgba(255,214,107,'+(0.55+0.3*Math.sin(t*6))+')';g.lineWidth=3;kasten(g,z.x-z.b/2,z.y-z.h/2,z.b,z.h,16);g.stroke();g.setLineDash([])});
    for(i=L.blasen.length-1;i>=0;i--){b=L.blasen[i];b.y-=b.v*dt;b.x+=Math.sin(t*6+b.p)*12*dt;if(b.y<b.o){L.blasen.splice(i,1);continue}g.drawImage(blase(b.f),b.x-b.r,b.y-b.r,2*b.r,2*b.r)}
    L.obj.forEach(function(b){if(b.weg)return;if(b.zu){b.zu.t=Math.min(1,b.zu.t+dt*(b.zu.fn?3:4));var u=1-Math.pow(1-b.zu.t,3);b.x=b.zu.vx+(b.zu.x-b.zu.vx)*u;b.y=b.zu.vy+(b.zu.y-b.zu.vy)*u;if(b.zu.t>=1){var fn=b.zu.fn;b.zu=null;if(fn)fn()}}
      if(b.winkt&&!L.zug)D.glow(g,b.x,b.y+(b.my||0),(b.b||60)*1.05,'255,214,107',0.42+0.2*Math.sin(t*4));if(!b.weg)b.mal(g,b,t)});
    // Hinweis: Nach drei Sekunden ohne Berührung wandert ein heller Punkt vom Gegenstand zum Ziel
    L.pr=(L.pr||0)-dt;if(L.pr<=0){L.pr=0.5;var pb=document.getElementById('panel-body');L.dran=!(pb&&pb.querySelector('.ans,.satz,[data-act="heftok"],[data-act="mweiter"],#wgo:not([hidden]),#sweiter:not([hidden])'))}
    L.ruhe=L.dran?(L.ruhe||0)+dt:0;if(L.ruhe>3&&(L.ruhe-3)%15<5.2&&!L.zug&&!S.calm){var hw=null,hz=null;L.obj.forEach(function(q){if(hw||q.weg||q.fest||q.zu||!q.winkt||q.ohneFinger)return;L.zonen.forEach(function(z){if(hz||z.aus||(z.nur&&!z.nur(q)))return;hw=q;hz=z})});
      if(hw){var hu=((L.ruhe-3)%15%2.6)/2.6,hv=Math.min(1,hu/0.62);hv=hv*hv*(3-2*hv);var ha=hu<0.1?hu*10:hu>0.8?Math.max(0,(1-hu)*5):1,hx=hw.x+(hz.x-hw.x)*hv,hy=hw.y+(hw.my||0)+(hz.y-hw.y-(hw.my||0))*hv;
        g.save();g.globalAlpha=ha;g.setLineDash([3,9]);g.lineCap='round';g.lineWidth=4;g.strokeStyle='rgba(255,230,160,.8)';g.beginPath();g.moveTo(hw.x,hw.y+(hw.my||0));g.lineTo(hx,hy);g.stroke();g.setLineDash([]);g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.arc(hx,hy,21,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=3;g.stroke();g.restore()}}
    for(i=L.tropfen.length-1;i>=0;i--){b=L.tropfen[i];b.v+=1500*dt;b.y+=b.v*dt;if(b.y>=b.bis){L.tropfen.splice(i,1);if(b.fn)b.fn(b);continue}g.fillStyle='rgba('+b.f+',.95)';g.beginPath();g.moveTo(b.x,b.y-12);g.quadraticCurveTo(b.x+7,b.y,b.x,b.y+6);g.quadraticCurveTo(b.x-7,b.y,b.x,b.y-12);g.fill()}
    for(i=L.funken.length-1;i>=0;i--){b=L.funken[i];b.l-=dt;b.vy+=260*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.l<=0){L.funken.splice(i,1);continue}D.glow(g,b.x,b.y,9,b.f,Math.min(1,b.l*1.6))}
    if(o.oben)o.oben(g,L)}
  if(window.__test)window.__L=L;groesse();window.addEventListener('resize',groesse);requestAnimationFrame(schleife);return L;
};
// Pinnwand der Akte. o.fall: 0 oder 1, o.neu: Nummer der neuen Spur, o.ende: alle Fäden glühen, Stempel, danach o.fertig
S.pinnwand=function(o){
  var A=window.ATOM_AKTEN[o.fall||0],OR=A.spuren.length>5?[[120,126],[308,82],[496,82],[684,132],[680,440],[400,534],[122,440]]:[[165,120],[400,88],[638,128],[628,505],[176,505]],
    WI=[-0.05,0.03,-0.03,0.06,-0.04,0.03,0.05],n=A.spuren.length,k=o.ruhig?A.spuren.length:0,z=0.4,st=-1,hell=0,wackel=0,L,da=A.spuren.map(function(s){return S.modFertig(s[0])||((o.ende||S.fallZu(o.fall||0))&&s[0]===A.ende)}),zahl=da.filter(Boolean).length;
  L=S.labor({name:'Pinnwand mit '+zahl+' von '+n+' Spuren',tisch:false,tipp:o.tipp,schritt:function(dt){
      if(k<n){z-=dt;if(z<=0){if(da[k]){if(o.ende||o.neu===k)S.tone(330*Math.pow(1.12,k),495*Math.pow(1.12,k),0.22,'triangle',0.09);if(o.neu===k)L.funk(OR[k][0],OR[k][1]-40,'255,214,107',26,260)}k++;z=o.ende?0.42:0.12}}
      else if(o.ende&&st<0){z-=dt;if(z<=-0.3){st=0;wackel=1;S.fxForge();S.tone(95,42,0.7,'sawtooth',0.2);if(o.fertig)setTimeout(o.fertig,900)}}
      if(st>=0)st=Math.min(1,st+dt*6);hell+=((o.ende?(k>=n?1:zahl/n*0.35):S.fallZu(o.fall||0)?1:zahl/n*0.35)-hell)*Math.min(1,dt*3);wackel=Math.max(0,wackel-dt*2.5)},
    mal:function(g,L){var t=L.t;g.save();g.translate(S.calm?0:Math.sin(t*60)*7*wackel,0);
      if(!D.foto(g,'pinnwand',400,630)){kasten(g,14,14,772,612,18);var q=g.createLinearGradient(0,14,0,626);q.addColorStop(0,'#4a3524');q.addColorStop(1,'#2f2117');g.fillStyle=q;g.fill();g.strokeStyle='#7a5a3a';g.lineWidth=8;g.stroke();
      for(var i=0;i<90;i++){g.fillStyle='rgba(255,220,170,.05)';g.fillRect(30+(i*83)%740,30+(i*137)%580,3,3)}}
      OR.forEach(function(p,i){if(!da[i]||i>=k)return;g.strokeStyle='rgba(255,'+Math.round(90+80*hell)+',70,'+(0.55+0.4*hell)+')';g.lineWidth=2.5+2.5*hell;g.beginPath();g.moveTo(p[0],p[1]-40);g.quadraticCurveTo((p[0]+400)/2,(p[1]+300)/2+26,400,292);g.stroke()});
      if(A.mitte==='schale'&&D.da('schale')){if(hell>0.05)D.glow(g,400,290,120+130*hell,'255,236,200',0.2+0.55*hell);D.foto(g,'schale',400,326);D.foto(g,'haufen_salz',400,283,{sx:1.15,sy:0.42})}
      else if(A.mitte==='schale'){if(hell>0.05)D.glow(g,400,290,120+130*hell,'255,236,200',0.2+0.55*hell);g.fillStyle='#dfe5ee';g.beginPath();g.moveTo(306,276);g.quadraticCurveTo(400,384,494,276);g.closePath();g.fill();g.fillStyle='#b9c3d2';g.beginPath();g.ellipse(400,276,94,20,0,0,7);g.fill();g.fillStyle='#fdfefe';g.beginPath();g.ellipse(400,279,68,13,0,0,7);g.fill()}
      else D.lampe(g,400,292,50,hell<0.05?0:hell);
      OR.forEach(function(p,i){var an=da[i]&&i<k,K=A.spuren[i][2];g.save();g.translate(p[0],p[1]);g.rotate(WI[i]);g.scale(0.94,0.94);if(o.neu===i)D.glow(g,0,0,130,'255,214,107',0.45+0.15*Math.sin(t*5));
        if(an&&D.da('zettel')){g.fillStyle='rgba(0,0,0,.35)';kasten(g,-88,-40,184,92,6);g.fill();D.zettel(g,-94,-48,188,96)}else{kasten(g,-92,-46,184,92,6);g.fillStyle=an?'#f3efe6':'rgba(20,12,6,.45)';g.fill()}if(!an){g.setLineDash([6,6]);g.strokeStyle='rgba(243,239,230,.4)';g.lineWidth=2;g.stroke();g.setLineDash([])}
        if(an){D.text(g,K[0],0,2,20,'#1a2433',{max:168});D.text(g,K[1],0,28,20,'#1a2433',{max:168});D.text(g,'Spur '+(i+1),-80,-26,14,'#8a5a2a',{aus:'left'})}else D.text(g,'?',0,14,40,'rgba(243,239,230,.5)',{schmuck:1});
        if(!D.foto(g,'nadel',0,-40,{s:1.5})){g.fillStyle='#d6452b';g.beginPath();g.arc(0,-42,8,0,7);g.fill()}g.restore()});
      if(st>=0){var m=2.6-1.6*st;g.save();g.translate(400,404);g.rotate(-0.1);g.scale(m,m);g.globalAlpha=Math.min(1,st*1.5);kasten(g,-190,-58,380,116,14);g.fillStyle='rgba(60,10,6,.72)';g.fill();g.strokeStyle='#ff5a3c';g.lineWidth=9;g.stroke();D.text(g,'FALL GELÖST',0,20,56,'#ff7a5c',{schmuck:1});g.restore()}
      g.restore();
      if(o.titel&&L.oy/L.k>38){if(L.oy/L.k>70)D.text(g,'Deine Akte',400,-46,19,'#8fe38a');D.text(g,A.frage,400,-16,A.frage.length>50?21:26,'#f3efe6',{schmuck:1})}}});
  return L};
setTimeout(D.laden,1500);
// Gegenstand für die Szene. mal(g, b, t) zeichnet ihn um b.x, b.y
S.ding=function(id,x,y,b,h,mal,mehr){var o={id:id,x:x,y:y,hx:x,hy:y,b:b,h:h,mal:mal,zieh:true};if(mehr)Object.keys(mehr).forEach(function(k){o[k]=mehr[k]});return o};
};
