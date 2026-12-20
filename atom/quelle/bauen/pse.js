/* ---------- Ordnung wie Mendelejew (DS 5) ---------- */
// Die Kinder ordnen Elementkarten nach Masse und Verhalten, wie Mendelejew 1869. Schalen kommen erst ganz am Ende.
// Spalten: Hauptgruppen I, II, IV, VI, VII. Zeilen: Perioden 2 bis 5. Leere graue Felder: damals noch unbekannt oder hier weggelassen.
var MD_COLS=['I','II','IV','VI','VII'];
var MD={
 Li:{n:'Lithium',m:'6,9',r:0,c:0,a:'Metall · fest',t:'Weich. Reagiert mit Wasser.',b:'Bindet 1 Chlor-Atom.',f:'LiCl'},
 Na:{n:'Natrium',m:'23,0',r:1,c:0,a:'Metall · fest',t:'Weich. Reagiert heftig mit Wasser.',b:'Bindet 1 Chlor-Atom.',f:'NaCl'},
 K:{n:'Kalium',m:'39,1',r:2,c:0,a:'Metall · fest',t:'Weich. Reagiert sehr heftig mit Wasser.',b:'Bindet 1 Chlor-Atom.',f:'KCl'},
 Rb:{n:'Rubidium',m:'85,5',r:3,c:0,a:'Metall · fest',t:'Sehr weich. Reagiert explosionsartig mit Wasser.',b:'Bindet 1 Chlor-Atom.',f:'RbCl'},
 Mg:{n:'Magnesium',m:'24,3',r:1,c:1,a:'Metall · fest',t:'Reagiert kaum mit kaltem Wasser. Brennt grell weiß.',b:'Bindet 2 Chlor-Atome.',f:'MgCl₂'},
 Ca:{n:'Calcium',m:'40,1',r:2,c:1,a:'Metall · fest',t:'Reagiert langsam mit Wasser. Ruhiger als Natrium.',b:'Bindet 2 Chlor-Atome.',f:'CaCl₂'},
 C:{n:'Kohlenstoff',m:'12,0',r:0,c:2,a:'Nichtmetall · fest',t:'Schwarz, zum Beispiel als Graphit in der Bleistiftmine.',b:'Bindet 4 Wasserstoff-Atome.',f:'CH₄'},
 Si:{n:'Silicium',m:'28,1',r:1,c:2,a:'Halbmetall · fest',t:'Grau glänzend und spröde.',b:'Bindet 4 Wasserstoff-Atome.',f:'SiH₄'},
 O:{n:'Sauerstoff',m:'16,0',r:0,c:3,a:'Nichtmetall · Gas',t:'Farblos. Ohne ihn brennt eine Kerze nicht.',b:'Bindet 2 Wasserstoff-Atome.',f:'H₂O'},
 S:{n:'Schwefel',m:'32,1',r:1,c:3,a:'Nichtmetall · fest',t:'Gelbes Pulver.',b:'Bindet 2 Wasserstoff-Atome.',f:'H₂S'},
 Te:{n:'Tellur',m:'127,6',r:3,c:3,a:'Halbmetall · fest',t:'Silbrig und spröde.',b:'Bindet 2 Wasserstoff-Atome.',f:'H₂Te'},
 F:{n:'Fluor',m:'19,0',r:0,c:4,a:'Nichtmetall · Gas',t:'Giftig. Reagiert heftig mit Metallen.',b:'Bindet 1 Wasserstoff-Atom.',f:'HF'},
 Cl:{n:'Chlor',m:'35,5',r:1,c:4,a:'Nichtmetall · Gas',t:'Giftig. Reagiert heftig mit Metallen.',b:'Bindet 1 Wasserstoff-Atom.',f:'HCl'},
 Br:{n:'Brom',m:'79,9',r:2,c:4,a:'Nichtmetall · flüssig',t:'Giftig. Reagiert heftig mit Metallen.',b:'Bindet 1 Wasserstoff-Atom.',f:'HBr'},
 I:{n:'Iod',m:'126,9',r:3,c:4,a:'Nichtmetall · fest',t:'Violette Kristalle. Reagiert mit Metallen.',b:'Bindet 1 Wasserstoff-Atom.',f:'HI'}};
var MD_START=['Li','C','O','F','Mg'],MD_ORDER=['Na','Si','S','Cl','K','Ca','Br','Rb','I','Te'];
var Q_M1={title:'Iod war leichter als Tellur und kam deshalb vor Tellur dran. Trotzdem steht Iod jetzt rechts von Tellur. Wem hast du geglaubt?',text:'Tellur: 127,6 u. Iod: 126,9 u.',
  opts:[{t:'Dem Verhalten. Iod bindet wie Brom 1 Wasserstoff-Atom.',ok:true},{t:'Der Waage. Das leichtere Element kommt zuerst.',why:'Dann stünde Iod unter Schwefel. Es verhält sich aber nicht wie Schwefel, sondern wie Brom.'},{t:'Keinem. Das war Zufall.',why:'Kein Zufall: Iod passt nur in eine Spalte, die von Chlor und Brom.'}],
  ok:'Richtig. Genau so entschied auch Mendelejew. Er vertraute dem Verhalten mehr als der Waage.'};
var Q_M2={title:'Unter Silicium ist ein Platz leer. Was sagst du über das fehlende Element voraus?',text:'Darüber: Silicium, 28,1 u, grau glänzend und spröde, bindet 4 Wasserstoff-Atome. Links daneben: Calcium, 40,1 u. Rechts weiter: Brom, 79,9 u.',
  opts:[{t:'Grau glänzend und spröde wie Silicium. Bindet 4 Wasserstoff-Atome. Masse zwischen 40 und 80 u.',ok:true},{t:'Ein farbloses Gas wie Sauerstoff. Bindet 2 Wasserstoff-Atome. Masse etwa 20 u.',why:'Sauerstoff steht in einer anderen Spalte. Und in dieser Zeile liegen die Massen zwischen 39 und 80 u.'},{t:'Ein weiches Metall wie Kalium. Bindet 1 Chlor-Atom. Masse etwa 130 u.',why:'Kalium steht in einer anderen Spalte. Und 130 u wäre schwerer als alles in dieser Zeile.'}],
  ok:'Richtig. Mendelejew sagte 1871 genau so ein Element voraus. 1886 wurde es gefunden: Germanium, 72,6 u, grau glänzend und spröde. Seine Vorhersage stimmte.'};
var Q_M3={title:'Was haben die Elemente in einer Spalte gemeinsam?',text:'Schau auf die Karten untereinander, zum Beispiel Lithium, Natrium, Kalium, Rubidium.',
  opts:[{t:'Sie verhalten sich ähnlich und binden gleich viele Partner-Atome.',ok:true},{t:'Sie sind gleich schwer und gleich hart.',why:'Lithium hat 6,9 u, Rubidium 85,5 u.'},{t:'Sie haben dieselbe Farbe und denselben Glanz.',why:'Brom ist rotbraun, Chlor gelbgrün. Trotzdem stehen sie in einer Spalte.'}],
  ok:'Richtig. Elemente in einer Spalte bilden eine Familie.'};
function mdGrid(placed,live,hl,heads){
  var h='<span class="raster md"><span class="rh"></span>',r,c,k;
  for(c=0;c<5;c++)h+='<span class="rh">'+(heads?MD_COLS[c]:'')+'</span>';
  for(r=0;r<4;r++){h+='<span class="rh">'+(r+2)+'</span>';for(c=0;c<5;c++){var sym='';for(k in MD){if(MD[k].r===r&&MD[k].c===c&&placed.indexOf(k)>=0)sym=k}
    if(sym)h+=live?'<button class="rc on'+(sym===hl?' gold':'')+'" type="button" data-act="mdinfo" data-k="'+sym+'"><small>'+MD[sym].m+'</small>'+sym+'</button>':'<span class="rc on'+(sym===hl?' gold':'')+'"><small>'+MD[sym].m+'</small>'+sym+'</span>';
    else if(r===2&&c===2)h+=placed.indexOf('Ge')>=0?'<span class="rc on gold"><small>72,6</small>Ge</span>':'<span class="rc gap">?</span>';
    else{var free=false;for(k in MD){if(MD[k].r===r&&MD[k].c===c)free=true}
      h+=free&&live?'<button class="rc" type="button" data-act="mdcell" data-r="'+r+'" data-c="'+c+'" aria-label="Zeile '+(r+2)+', Spalte '+(c+1)+'"></button>':'<span class="rc gray"></span>'}}}
  return h+'</span>'}
function mdCard(k,lab){var d=MD[k];return '<div class="mdcard'+(lab?' cmp':'')+'"><div class="sym">'+k+'</div><div>'+(lab?'<span class="dim">'+lab+'</span><br>':'')+'<b>'+d.n+'</b> · '+d.m+' u<br><span class="dim">'+d.a+'</span><br>'+d.t+'<br><b>'+d.b+'</b>'+(G.kurs==='E'?' <span class="dim">Formel: '+d.f+'</span>':'')+'</div></div>'}
function mdMinis(ks){var h='<div class="minis">';ks.forEach(function(k){var d=MD[k];h+='<div class="mini"><b>'+k+'</b>'+d.n+' · '+d.m+' u<span class="sh">'+d.b+'</span><span class="vh">'+d.a+'. '+d.t+'</span></div>'});return h+'</div>'}
function renderPse(){
  var placed=MD_START.slice(),q=MD_ORDER.slice(),tries=0,first=!(saved.done&&saved.done.pse);G.phase='pse';setMode('idle');
  $('stage').classList.add('isoon');setAtom(1,0,[0,0,0,0]);$('h-auftrag').textContent='Mendelejew';
  panel('<div class="eyebrow">Sankt Petersburg, 1869</div><h2>Bring Ordnung in die Elemente</h2>'+
    '<p class="lead">Dmitri Mendelejew kannte etwa 60 Elemente. Er wusste nichts über Protonen oder Schalen. Er kannte nur ihre Masse und ihr Verhalten. Besonders achtete er darauf, wie viele Partner-Atome ein Element bindet. Ein Kohlenstoff-Atom bindet zum Beispiel 4 Wasserstoff-Atome.</p>'+
    '<p class="dim">Die Zahl mit <b>u</b> auf jeder Karte ist die Masse eines Atoms. u ist die Einheit für Atommassen: 1 u ist ungefähr ein Proton. Wasserstoff mit 1,0 u ist das leichteste Atom.</p>'+
    '<p>Er schrieb jedes Element auf eine Karte und suchte nach einer Ordnung. Fünf Karten liegen schon. Du bekommst die übrigen nacheinander, von leicht nach schwer. Leg jede unter die Karten, die sich ähnlich verhalten. Tippe auf eine Karte, die schon liegt, dann siehst du ihr Verhalten.</p>'+
    '<div class="mdcard"><div class="sym">H</div><div><b>Wasserstoff</b> · 1,0 u<br>Das leichteste Element. Es passt in keine Familie. Mendelejew stellte es an den Anfang.</div></div>'+
    '<div>'+mdGrid(placed,false,'',false)+'</div><button class="btn" type="button" data-act="mdgo">Los</button><button class="btn ghost" type="button" data-act="tohub2">Zur Übersicht</button>');
  actions.tohub2=function(){$('stage').classList.remove('isoon');hub()};
  function draw(msg,cls,last){var k=q[0];if(k===undefined){fin();return}
    panel('<div class="eyebrow">Mendelejew · noch '+q.length+(q.length===1?' Karte':' Karten')+'</div><h2>Wohin gehört '+MD[k].n+'?</h2>'+mdCard(k)+
      '<div>'+mdGrid(placed,true,last||'',false)+'</div><div id="mdcmp"><p class="dim">Tippe auf eine gelegte Karte, um sie mit '+MD[k].n+' zu vergleichen. Oben leicht, unten schwer. Ähnliches Verhalten steht untereinander.</p></div>'+
      '<p class="fb '+(cls||'')+'" id="fb" role="status">'+(msg||'')+'</p><button class="btn ghost" type="button" data-act="tohub2">Zur Übersicht</button>')}
  actions.mdgo=function(){draw('','')};
  actions.mdinfo=function(b){var k=b.getAttribute('data-k'),x=$('mdcmp');if(x){x.innerHTML=mdCard(k,'Zum Vergleich: diese Karte liegt schon');try{x.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}}};
  actions.mdcell=function(b){var k=q[0],d=MD[k],r=parseInt(b.getAttribute('data-r'),10),c=parseInt(b.getAttribute('data-c'),10);
    if(r===d.r&&c===d.c){placed.push(k);q.shift();var p=tries===0?30:10;award(first?p:Math.min(5,p));tries=0;tone(520,1040,0.15,'triangle',0.09);draw(d.n+' passt.','ok',k)}
    else{tries++;tone(240,180,0.18,'sine',0.08);
      planMsg(c!==d.c?(tries>=2?'Tipp: '+d.n+' verhält sich wie '+MD[MD_START.concat(placed).filter(function(x){return MD[x].c===d.c})[0]].n+'. Leg es in diese Spalte.':'Diese Spalte passt nicht. Tippe auf gelegte Karten und vergleiche. Welche bindet gleich viele Partner-Atome wie '+d.n+'?'):
        'Die Spalte stimmt. Schau auf die Masse: Leichtere Elemente stehen weiter oben.')}};
  function fin(){
    Q_M1.text='Tellur: 127,6 u. Iod: 126,9 u. Vergleiche:'+mdMinis(['S','Te','Br','I']);
    ask(Q_M1,'Ein Streitfall',function(){ask(Q_M2,'Vorhersagen wie Mendelejew',function(){placed.push('Ge');
      Q_M3.text=mdGrid(placed,false,'',false)+'<br>Schau auf die Karten untereinander, zum Beispiel Lithium, Natrium, Kalium, Rubidium.';
      ask(Q_M3,'Was steckt dahinter?',mdEnd)})});
  }
  function mdEnd(){
    $('stage').classList.remove('isoon');setAtom(11,12,fill(11));
    panel('<div class="eyebrow">Heute wissen wir mehr</div><h2>Warum die Ordnung funktioniert</h2><div>'+mdGrid(placed,false,'',true)+'</div>'+
      '<p>Mendelejew konnte nicht ins Atom schauen. Du schon: Beim Abreißen der Elektronen von Natrium hast du die Schalen gefunden.</p>'+
      '<div class="merk"><b>Merk dir</b><ul><li>In einer Spalte haben alle Atome gleich viele Außenelektronen. Lithium: 2 | 1. Natrium: 2 | 8 | 1. Kalium: 2 | 8 | 8 | 1. Rubidium: auch 1 außen.</li><li>Deshalb verhalten sie sich ähnlich. Die Spalten heißen Hauptgruppen, ihre Nummer ist die Zahl der Außenelektronen.</li><li>Geordnet wird heute nach der Zahl der Protonen, nicht nach der Masse. Tellur hat 52 Protonen, Iod 53. Mendelejew hatte also recht.</li></ul></div>'+
      '<p class="dim">Die Hauptgruppen III, V und VIII fehlen hier. Die Edelgase der Gruppe VIII waren 1869 noch gar nicht entdeckt.</p>'+
      '<button class="btn" type="button" data-act="mdfin">Geschafft</button>');
    actions.mdfin=function(){modDone('pse')};
  }
}

