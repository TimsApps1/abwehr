/* ---------- Periodensystem füllen ---------- */
var PSE_NEU=[1,4,5,7,8,13,14,15,16],PSE_ALT=[2,3,6,9,10,11,12,17,18,19,20],ROEM=['I','II','III','IV','V','VI','VII','VIII'];
var PSE_WO={1:'Als Gas: Raketentreibstoff. Gebunden: in jedem Wassertropfen.',4:'Gebunden im Edelstein Smaragd.',5:'Gebunden im Glas: macht es hitzebeständig, zum Beispiel bei Auflaufformen.',7:'Fast 80 % der Luft.',8:'Den brauchst du zum Atmen.',13:'Alufolie und Getränkedosen.',14:'Elementar: Computerchips. Gebunden: im Sand.',15:'Reibfläche der Streichholzschachtel.',16:'Streichholzkopf und Autoreifen.'};
var Q_P1={title:'Welches Element verhält sich am ehesten wie Schwefel?',text:'',
  opts:[{t:'Sauerstoff. Er steht direkt darüber.',ok:true},{t:'Phosphor. Er steht links daneben.',why:'Phosphor hat 5 Außenelektronen, Schwefel 6.'},{t:'Chlor. Es steht rechts daneben.',why:'Chlor hat 7 Außenelektronen, Schwefel 6.'}],
  ok:'Richtig. Elemente, die untereinander stehen, haben gleich viele Außenelektronen. Sie bilden eine Gruppe.'};
var Q_P2={title:'Unter Silicium ließ Mendelejew eine Lücke. Was konnte er über das fehlende Element sagen?',text:'Dmitri Mendelejew ordnete alle damals bekannten Elemente. Manche Plätze blieben leer.',
  opts:[{t:'Es ähnelt Silicium und gehört in dieselbe Gruppe.',ok:true},{t:'Nichts. Eine Lücke bedeutet, dass dort nichts sein kann.',why:'Die Lücke entsteht, weil ein Element mit passenden Eigenschaften noch fehlte.'},{t:'Es muss ein Gas wie Argon sein.',why:'Argon steht in einer anderen Gruppe, ganz rechts.'}],
  ok:'Richtig. Er sagte sogar Masse und Aussehen vorher. 1886 wurde das Element gefunden: Germanium. Seine Vorhersage stimmte.'};
var Q_P3={title:'Tellur hat 52 Protonen, Iod 53. Tellur-Atome sind aber im Durchschnitt schwerer. Welches Element kommt zuerst?',text:'Tellur: 127,6 u. Iod: 126,9 u.',
  opts:[{t:'Tellur. Es hat weniger Protonen.',ok:true},{t:'Iod. Das leichtere Element kommt zuerst.',why:'Dann stünde Iod bei Sauerstoff und Schwefel. Es verhält sich aber wie Chlor.'},{t:'Das ist egal.',why:'Nein. Nur in einer Reihenfolge stehen beide bei den Elementen, zu denen sie passen.'}],
  ok:'Richtig. Mendelejew stellte Tellur wegen seiner Eigenschaften vor Iod, obwohl es schwerer ist. Heute wissen wir: Das Periodensystem ist nach der Zahl der Protonen geordnet, nicht nach der Masse.'};
function pseHTML(placed,live,mark){
  var h='<span class="raster pse"><span class="rh"></span>',r,c,j;for(c=0;c<8;c++){h+='<span class="rh">'+ROEM[c]+'</span>'}
  for(r=1;r<=4;r++){h+='<span class="rh">'+r+'</span>';for(c=1;c<=8;c++){var z=0;for(j=0;j<placed.length;j++){var t=cellOf(placed[j],true);if(t[0]===r&&t[1]===c)z=placed[j]}
    h+=z?'<span class="rc on'+(z===mark?' gold':'')+'"><small>'+z+'</small>'+EL[z][0]+'</span>':(live?'<button class="rc" type="button" data-act="pcell" data-r="'+r+'" data-c="'+c+'" aria-label="Periode '+r+', Hauptgruppe '+ROEM[c-1]+'"></button>':'<span class="rc"></span>')}}
  return h+'</span><span class="rleg">Zeile: Periode · Spalte: Hauptgruppe</span>'}
function renderPse(){
  var q=PSE_NEU.slice(),placed=PSE_ALT.slice(),tries=0,first=!(saved.done&&saved.done.pse);G.phase='pse';setMode('idle');
  panel('<div class="eyebrow">Sankt Petersburg, 1869</div><h2>Bring Ordnung in die Elemente</h2>'+
    '<p class="lead">Dmitri Mendelejew suchte ein Muster in den Elementen. Vielleicht hast du es schon entdeckt.</p>'+
    '<p>Elf Elemente liegen bereits. Neun fehlen noch. Von jedem erfährst du nur die Zahl der Protonen. Den Rest findest du selbst heraus.</p>'+
    '<div>'+pseHTML(placed,false,0)+'</div><button class="btn" type="button" data-act="pgo">Los</button><button class="btn ghost" type="button" data-act="tohub2">Zur Übersicht</button>');
  actions.tohub2=hub;
  function draw(msg,cls,last){var z=q[0];if(z===undefined){fin();return}
    var show=tries>=2||G.level===1;$('stage').classList.toggle('isoon',!show);setAtom(z,EL[z][2],show?fill(z):[0,0,0,0]);   // ohne Hülle auch keine Ladungsanzeige
    panel('<div class="eyebrow">Periodensystem · noch '+q.length+'</div><h2>'+EL[z][1]+': '+pl(z,'Proton')+'</h2>'+
      '<p>Wie viele Elektronen hat das Atom? Wie verteilen sie sich auf die Schalen? Tippe dann das passende Feld an.</p><div>'+pseHTML(placed,true,last||0)+'</div>'+
      '<p class="fb '+(cls||'')+'" id="fb" role="status">'+(msg||'')+'</p><button class="btn ghost" type="button" data-act="tohub2">Zur Übersicht</button>')}
  actions.pgo=function(){draw('','')};
  actions.pcell=function(b){var z=q[0],t=cellOf(z,true),r=parseInt(b.getAttribute('data-r'),10),c=parseInt(b.getAttribute('data-c'),10),f=used(fill(z));
    if(r===t[0]&&c===t[1]){placed.push(z);q.shift();var p=tries===0?30:10;award(first?p:Math.min(5,p));tries=0;tone(520,1040,0.15,'triangle',0.09);
      draw(EL[z][1]+' passt: '+f.join(' | ')+'. '+PSE_WO[z],'ok',z)}
    else{tries++;tone(240,180,0.18,'sine',0.08);
      if(tries>=2){$('stage').classList.remove('isoon');setAtom(z,EL[z][2],fill(z))}
      planMsg(tries>=2?'Schau ins Bild: '+f.join(' | ')+'. '+f.length+(f.length===1?' Schale':' Schalen')+' heißt Periode '+f.length+'. '+pl(f[f.length-1],'Außenelektron')+' heißt Hauptgruppe '+ROEM[t[1]-1]+'.':
        r!==t[0]?'Noch nicht. Verteile die '+z+' Elektronen: erst 2, dann 8. Wie viele Schalen brauchst du? Das ist die Periode.':'Die Periode stimmt. Wie viele Elektronen sind in der äußersten Schale? Das ist die Hauptgruppe.')}};
  function fin(){
    $('stage').classList.remove('isoon');setAtom(14,14,fill(14));var full=pseHTML(placed,false,0);Q_P1.text=full;Q_P2.text=full;
    panel('<div class="eyebrow">Geschafft</div><h2>Die ersten 20 Elemente liegen richtig</h2><div>'+full+'</div>'+
      '<div class="merk"><b>Merk dir</b><ul><li>Die Elemente sind nach der Zahl der Protonen geordnet.</li><li>Die Periode ist die Zahl der besetzten Schalen.</li><li>Die Hauptgruppe ist die Zahl der Außenelektronen. Helium ist die Ausnahme: Seine Schale ist mit 2 voll.</li></ul></div>'+
      '<button class="btn" type="button" data-act="pq">Jetzt wie Mendelejew: vorhersagen</button>');
    actions.pq=function(){ask(Q_P1,'Vorhersagen',function(){ask(Q_P2,'Vorhersagen',function(){ask(Q_P3,'Ein Streitfall',function(){modDone('pse')})})})};
  }
}

