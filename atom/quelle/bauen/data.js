var RULES='<ul><li>Die Ordnungszahl ist die Zahl der Protonen.</li><li>Ein Atom ist ungeladen. Es hat gleich viele Elektronen wie Protonen.</li><li>Die erste Schale fasst 2 Elektronen, die zweite 8, die dritte bis zum Calcium ebenfalls 8.</li><li>Erst wenn eine Schale voll ist, wird die nächste besetzt.</li><li>Außenelektronen sind die Elektronen in der äußersten besetzten Schale.</li></ul>';
function pl(n,w){return n+' '+(n===1?w:w+(w==='Proton'||w==='Neutron'||w==='Elektron'?'en':''))}
// So verhält sich der Stoff. Die Kinder sollen daran selbst das Muster finden: gleich viele Außenelektronen, ähnliches Verhalten.
var VERH={2:'Gas. Reagiert fast nie.',3:'Weiches Metall. Reagiert heftig mit Wasser.',6:'Fester Stoff. Reagiert bei Raumtemperatur kaum.',8:'Gas. Ohne Sauerstoff brennt nichts.',9:'Giftiges Gas. Reagiert heftig mit Metallen.',10:'Gas. Reagiert fast nie.',11:'Weiches Metall. Reagiert heftig mit Wasser.',12:'Metall. Reagiert mit Wasser, aber nur langsam.',13:'Leichtes Metall.',17:'Giftiges Gas. Reagiert heftig mit Metallen.',18:'Gas. Reagiert fast nie.',19:'Weiches Metall. Reagiert sehr heftig mit Wasser.',20:'Metall. Reagiert mit Wasser, aber ruhiger als Natrium.'};
// Energie in eV, um einem Natrium-Atom nacheinander alle 11 Elektronen abzureißen
var ION=[5.1,47.3,71.6,98.9,138.4,172.2,208.5,264.2,299.9,1465,1649];
function shOf(s){var n=0,last=0;for(var i=0;i<4;i++){if(s[i]>0){n=i+1;last=s[i]}}return [n,last]}
function warum(z){var f=used(fill(z)),n=f.length,a=f[n-1];
  if(n===1)return 'Die erste Schale fasst 2 Elektronen.'+(z===2?' Mit 2 Elektronen ist sie voll.':'');
  return 'Die erste Schale fasst 2 Elektronen'+(n>2?', die zweite 8':'')+(n>3?', die dritte bis zum Calcium ebenfalls 8':'')+'. Für die '+n+'. Schale '+(a===1?'bleibt':'bleiben')+' '+pl(a,'Elektron')+' übrig.'}
var MISSIONS=[
 {z:2,auftrag:'Auftrag vom Jahrmarkt: Die Ballons brauchen Helium. Bau ein Helium-Atom.',alltag:'Heliumballon. Helium hat eine kleinere Dichte als Luft.',form:'Elementar: einzelne Atome.'},
 {z:3,auftrag:'Auftrag aus der Handy-Werkstatt: Der Akku braucht Lithium. Bau ein Lithium-Atom.',alltag:'Handy-Akku.',form:'Gebunden. Nicht als Lithium-Metall.',
  pre:{title:'Wohin kommt das dritte Elektron?',text:'Du hast gesehen: Ganz innen sitzen 2 Elektronen. Lithium hat 3 Elektronen.',
   opts:[{t:'In eine neue, 2. Schale',ok:true},{t:'Auch in die 1. Schale',why:'Die 1. Schale fasst nur 2 Elektronen.'},{t:'In den Kern',why:'Im Kern sind nur Protonen und Neutronen.'}],
   ok:'Richtig. Das dritte Elektron braucht eine neue Schale, weiter weg vom Kern.'}},
 {z:6,auftrag:'Auftrag aus der Stiftefabrik: Die Bleistiftmine braucht Kohlenstoff. Bau ein Kohlenstoff-Atom.',alltag:'Bleistiftmine. Sie besteht aus Graphit und Ton.',form:'Elementar: Graphit ist reiner Kohlenstoff.'},
 {z:9,auftrag:'Auftrag aus der Zahnarztpraxis: In der Zahnpasta steckt Fluor. Bau ein Fluor-Atom.',alltag:'Zahnpasta. Sie härtet den Zahnschmelz.',form:'Gebunden als Fluorid. Nicht als giftiges Fluor-Gas.'},
 {z:10,auftrag:'Auftrag vom Kiosk: Die Leuchtreklame braucht Neon. Bau ein Neon-Atom.',alltag:'Leuchtreklame. Neon leuchtet rot-orange.',form:'Elementar: einzelne Atome.',
  post:{title:'Helium und Neon reagieren beide fast nie. Was haben ihre Atome gemeinsam?',text:'Helium: 2. Neon: 2 | 8.',
   opts:[{t:'Die äußerste Schale ist voll.',ok:true},{t:'Gleich viele Außenelektronen',why:'Helium hat 2 Außenelektronen, Neon 8.'},{t:'Gleich viele Schalen',why:'Helium hat 1 Schale, Neon 2.'}],
   ok:'Richtig. Bei beiden ist die äußerste Schale voll besetzt. Merk dir das für später.'}},
 {z:11,auftrag:'Auftrag aus der Pommesbude: Im Kochsalz steckt Natrium. Bau ein Natrium-Atom.',alltag:'Kochsalz.',form:'Gebunden im Salz. Nicht als Natrium-Metall.',
  extra:'Rätsel für später: Natrium-Metall reagiert heftig mit Wasser. Kochsalz nicht. Warum?',
  pre:{title:'Wohin kommt das 11. Elektron?',text:'Neon hat 2 und 8 Elektronen. Natrium hat ein Elektron mehr.',
   opts:[{t:'In eine neue, 3. Schale',ok:true},{t:'In die 2. Schale. Dann hat sie 9.',why:'Die 2. Schale fasst nur 8 Elektronen.'},{t:'In die 1. Schale',why:'Die 1. Schale ist mit 2 Elektronen voll.'}],
   ok:'Richtig. Die 2. Schale ist mit 8 Elektronen voll. Erst dann wird die 3. Schale besetzt.'},
  post:{title:'Lithium und Natrium sind beide weiche Metalle. Beide reagieren heftig mit Wasser. Was haben ihre Atome gemeinsam?',text:'Lithium: 2 | 1. Natrium: 2 | 8 | 1.',
   opts:[{t:'Ein Elektron in der äußersten Schale',ok:true},{t:'Gleich viele Protonen',why:'Lithium hat 3 Protonen, Natrium 11.'},{t:'Gleich viele Schalen',why:'Lithium hat 2 Schalen, Natrium 3.'}],
   ok:'Richtig. Gleich viele Außenelektronen und ähnliches Verhalten. Ist das Zufall? Prüf es später bei Kalium.'}},
 {z:12,steck:'3 Schalen und 2 Außenelektronen',auftrag:'Geheimauftrag vom Feuerwerker. Er verrät nur einen Steckbrief: 3 Schalen und 2 Außenelektronen. Bau das Atom.',alltag:'Wunderkerzen, Fahrradrahmen, Mineralwasser.',form:'In der Wunderkerze elementar als Metall. Im Mineralwasser gebunden.'},
 {z:17,auftrag:'Noch ein Auftrag aus der Pommesbude: Im Kochsalz steckt auch Chlor. Bau ein Chlor-Atom.',alltag:'Kochsalz.',form:'Gebunden im Salz. Nicht als giftiges Chlor-Gas.',
  pre:{title:'Chlor hat 17 Elektronen. Wie viele davon sind Außenelektronen?',text:'Zum Vergleich: Fluor hat 9 Elektronen, verteilt auf 2 | 7.',
   opts:[{t:'7',ok:true},{t:'5',why:'Rechne nach: 2 in der ersten Schale, 8 in der zweiten. Wie viele bleiben von 17?'},{t:'9',why:'Rechne nach: 2 in der ersten Schale, 8 in der zweiten. Wie viele bleiben von 17?'}],
   ok:'Richtig: 17 − 2 − 8 = 7. So viele wie bei Fluor. Bau es und prüf, ob es stimmt.'},
  profi:{min:3,title:'Wie groß ist die Massenzahl?',text:'Dieses Chlor-Atom hat 17 Protonen und 18 Neutronen. Die Massenzahl zählt alle Teilchen im Kern.',
   opts:[{t:'35',ok:true},{t:'17',why:'Das ist nur die Zahl der Protonen.'},{t:'52',why:'Elektronen zählen nicht mit. Sie sind nicht im Kern.'}],
   ok:'Richtig: 17 + 18 = 35. Dieses Atom heißt deshalb Chlor-35.'}},
 {z:18,steck:'3 Schalen, die äußerste hat 8 Elektronen',auftrag:'Geheimauftrag aus der Schweißerei. Der Steckbrief: 3 Schalen, in der äußersten 8 Elektronen. Bau das Atom.',alltag:'Füllgas in Glühlampen, Schutzgas beim Schweißen. Fast 1 % der Luft.',form:'Elementar: einzelne Atome.',
  post:{title:'Argon reagiert fast nie. Zu welchen Karten passt es?',text:'Argon: 2 | 8 | 8.',
   opts:[{t:'Zu Helium und Neon',ok:true},{t:'Zu Lithium und Natrium',why:'Die haben 1 Außenelektron und reagieren heftig.'},{t:'Zu Fluor und Chlor',why:'Die haben 7 Außenelektronen und reagieren heftig.'}],
   ok:'Richtig. Helium, Neon, Argon: Diese Gase reagieren fast nie. Sie heißen Edelgase.'}},
 {z:19,hideV:true,auftrag:'Auftrag vom Obststand: In Bananen steckt Kalium. Bau ein Kalium-Atom.',alltag:'Bananen, Kartoffeln, Dünger.',form:'Gebunden. Nicht als Kalium-Metall.',
  pre:{title:'Kalium hat 19 Elektronen. Wie viele davon sind Außenelektronen?',text:'Die dritte Schale fasst bis zum Calcium 8 Elektronen.',
   opts:[{t:'1',ok:true},{t:'9',why:'Die dritte Schale fasst hier nur 8. Das 19. Elektron braucht eine neue Schale.'},{t:'3',why:'Rechne nach: 2 + 8 + 8 = 18. Wie viele bleiben von 19?'}],
   ok:'Richtig: 2 | 8 | 8 | 1. Bau es und prüf, ob es stimmt.'},
  post:{title:'Sag vorher: Wie verhält sich Kalium?',text:'Kalium hat 1 Außenelektron. Schau in dein Album: Welche Karten haben das auch?',
   opts:[{t:'Weiches Metall. Reagiert heftig mit Wasser.',ok:true},{t:'Gas. Reagiert fast nie.',why:'So verhalten sich Helium, Neon und Argon. Deren äußerste Schale ist voll.'},{t:'Giftiges Gas. Reagiert heftig mit Metallen.',why:'So verhalten sich Fluor und Chlor. Die haben 7 Außenelektronen.'}],
   ok:'Richtig. Kalium reagiert sogar noch heftiger als Natrium. Du hast das Verhalten aus dem Bau des Atoms vorhergesagt.'}},
 {z:20,auftrag:'Letzter Auftrag, vom Getränkemarkt: Im Mineralwasser steckt Calcium. Bau ein Calcium-Atom.',alltag:'Mineralwasser, Knochen, Zähne.',form:'Gebunden. Im Wasser gelöst, im Knochen fest.',
  pre:{title:'Calcium hat ein Elektron mehr als Kalium. Wohin kommt es?',text:'Kalium: 2 | 8 | 8 | 1.',
   opts:[{t:'In die 4. Schale. Dann sind dort 2.',ok:true},{t:'In die 3. Schale. Dann hat sie 9.',why:'Die dritte Schale fasst bis zum Calcium nur 8.'},{t:'In eine neue, 5. Schale',why:'Die 4. Schale ist noch lange nicht voll.'}],
   ok:'Richtig: 2 | 8 | 8 | 2.'},
  post:{title:'Zu welcher Karte passt Calcium?',text:'Calcium: 2 | 8 | 8 | 2. Es ist ein Metall und reagiert mit Wasser, aber ruhiger als Natrium.',
   opts:[{t:'Zu Magnesium: auch 2 Außenelektronen',ok:true},{t:'Zu Kalium: der direkte Nachbar',why:'Kalium hat nur 1 Außenelektron und reagiert viel heftiger.'},{t:'Zu Argon: auch 8 in der dritten Schale',why:'Bei Argon ist die dritte Schale die äußerste. Bei Calcium nicht.'}],
   ok:'Richtig. Es kommt auf die Außenelektronen an. Gleich ordnest du alle Karten danach.'}}
];
var Q_RIP1={title:'Wo sind die großen Sprünge?',text:'',
  opts:[{t:'Nach dem 1. und nach dem 9. Elektron',ok:true},{t:'Nirgends. Alle Balken sind fast gleich.',why:'Vergleiche Balken 1 mit Balken 2. Und Balken 9 mit Balken 10.'},{t:'Nur ganz am Anfang',why:'Schau auch auf die letzten beiden Balken.'}],
  ok:'Richtig. 1 Elektron geht sehr leicht ab. 8 brauchen deutlich mehr Energie. Die letzten 2 sitzen extrem fest.'};
var Q_RIP2={title:'Was sagt dir das über die Hülle?',text:'',
  opts:[{t:'Die Elektronen bilden drei Gruppen: 2 nah am Kern, dann 8, außen 1.',ok:true},{t:'Alle Elektronen sind gleich weit vom Kern weg.',why:'Dann wären alle Balken etwa gleich hoch.'},{t:'Jedes Elektron hat seine eigene Schale.',why:'Dann gäbe es 10 große Sprünge. Es sind aber nur 2.'}],
  ok:'Richtig. Diese Gruppen heißen Schalen. Je näher am Kern, desto fester sitzt ein Elektron. So haben Forscher die Schalen entdeckt.'};
var Q_HE={title:'Ein Feld passt nicht ins Muster. Wohin gehört Helium?',text:'',
  opts:[{t:'Zu Neon und Argon. Bei allen dreien ist die äußerste Schale voll.',ok:true},{t:'Es bleibt bei Magnesium und Calcium. Nur die Zahl zählt.',why:'Dann stünde ein Gas, das fast nie reagiert, bei zwei Metallen.'},{t:'Zu Lithium und Natrium',why:'Die haben 1 Außenelektron und sind Metalle.'}],
  ok:'Richtig. Die erste Schale ist mit 2 Elektronen voll. Deshalb steht Helium bei den Edelgasen.'};
var Q_RB={title:'Sag vorher: Wie verhält sich Rubidium?',text:'',
  opts:[{t:'Weiches Metall. Reagiert heftig mit Wasser.',ok:true},{t:'Gas. Reagiert fast nie.',why:'So verhalten sich die Elemente ganz rechts mit voller Außenschale.'},{t:'Giftiges Gas. Reagiert heftig mit Metallen.',why:'So verhalten sich Fluor und Chlor mit 7 Außenelektronen.'}],
  ok:'Richtig. Rubidium reagiert noch heftiger als Kalium. Du hast das vorhergesagt, ohne Rubidium je gesehen zu haben.'};
var Q_BR={title:'Brom steht unter Chlor. Wie viele Außenelektronen hat Brom?',text:'',
  opts:[{t:'7',ok:true},{t:'8',why:'Dann stünde Brom unter Argon.'},{t:'1',why:'Dann stünde Brom unter Kalium.'}],
  ok:'Richtig. Gleiche Spalte, gleich viele Außenelektronen, ähnliches Verhalten. Dein Raster ist ein Ausschnitt aus dem Periodensystem.'};
