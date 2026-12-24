/* Nachtdienst – Kern: Speicher, Räume, Aufgaben, Bewertung, Ergebniscodes */
(function(){
'use strict';
const A = window.ND = {};

/* ---------- kleine Helfer ---------- */
A.$ = (s, r=document) => r.querySelector(s);
A.$$ = (s, r=document) => [...r.querySelectorAll(s)];
A.esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
A.webgl = (() => { let v = null; return () => {
  if (v !== null) return v;
  try { const c = document.createElement('canvas');
    v = !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl'))); }
  catch (e) { v = false; }
  return v; }; })();
A.clamp = (x,a,b) => Math.max(a, Math.min(b, x));
A.rand = (a,b) => a + Math.random()*(b-a);
A.shuffle = arr => { const a=[...arr]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
A.h = (html) => { const t=document.createElement('template'); t.innerHTML=html.trim(); return t.content.firstElementChild; };

/* ---------- Speicher (nur dieses Gerät) ---------- */
const KEY = 'nachtdienst.v1';
A.store = (()=>{ try{ return JSON.parse(localStorage.getItem(KEY)) || {}; }catch(e){ return {}; } })();
A.store.rooms ??= {}; A.store.unlocked ??= {}; A.store.teacher ??= {results:[]};
A.save = () => { try{ localStorage.setItem(KEY, JSON.stringify(A.store)); }catch(e){} };

/* ---------- Fachwörter (Wortspeicher der Reihe) ---------- */
A.words = {
  'Wirkstoff':'Der Stoff im Medikament, der im Körper etwas bewirkt. Alles andere im Saft (Zucker, Geschmack, Wasser) hilft nur beim Einnehmen.',
  'Arzneiform':'Die Form, in der ein Medikament gegeben wird: Saft, Tablette, Brausetablette, Zäpfchen, Salbe oder Spritze.',
  'Zäpfchen':'Ein kleines, festes Medikament, das in den Po geschoben wird. Es schmilzt dort, der Wirkstoff geht ins Blut.',
  'Schutzhülle':'Eine Schicht um manche Tabletten. Sie löst sich erst im Darm auf und schützt den Wirkstoff vor der Magensäure.',
  'verdünnt':'Der Wirkstoff ist auf mehr Flüssigkeit verteilt. Er ist noch da, nur weniger in jedem Schluck.',
  'Menge':'Wie viel von einem Medikament man auf einmal bekommt. Das Fachwort dafür heißt <i>Dosis</i>.',
  'Nebenwirkung':'Eine Wirkung, die man nicht haben will, zum Beispiel Bauchweh.',
  'Beipackzettel':'Der Zettel in der Packung. Dort stehen Menge, Abstand zwischen zwei Gaben und Nebenwirkungen.',
  'Modell':'Ein vereinfachtes Bild der Wirklichkeit. Es zeigt das Wichtige und lässt anderes weg.',
  'Allergie':'Der Körper wehrt sich zu stark gegen etwas Harmloses, zum Beispiel Wespengift oder Pollen.',
  'Bakterien':'Winzige Lebewesen aus einer Zelle. Manche machen krank. Antibiotika können sie töten.',
  'Viren':'Noch kleinere Krankheitserreger. Sie vermehren sich nur in Zellen. Antibiotika helfen nicht gegen sie.',
  'Antibiotikum':'Ein Medikament gegen Bakterien. Mehrzahl: Antibiotika.',
  'resistent':'hält etwas aus. Resistente Bakterien überleben das Antibiotikum.',
  'Betäubung':'Ein Mittel, das einen Nerv für eine Weile ausschaltet. Man spürt dort keinen Schmerz.',
  'Placebo':'Ein Schein-Mittel ohne Wirkstoff, zum Beispiel eine Zuckerpille.',
  'Fälschung':'Ein Produkt, das echt aussieht, aber nicht das enthält, was draufsteht.',
  'Rezept':'Ein Zettel vom Arzt. Nur damit bekommt man manche Medikamente in der Apotheke.',
  'Leber':'Ein großes Organ rechts im Bauch. Sie baut Wirkstoffe ab, also macht sie unwirksam.',
  'Niere':'Zwei Organe am Rücken. Sie filtern das Blut und machen daraus Urin.',
  'Pfortader':'Ein Blutgefäß vom Darm zur Leber. Was im Darm ins Blut geht, kommt zuerst an der Leber vorbei.',
  'Wirkkurve':'Ein Bild, das zeigt, wie viel Wirkstoff gerade im Blut ist, Stunde für Stunde.',
  'Wirkbereich':'Der grüne Streifen in der Wirkkurve: Hier wirkt das Medikament, ohne zu schaden.',
  'Abbau':'Die Leber verändert den Wirkstoff, danach wirkt er nicht mehr. Die Reste kommen über die Niere in den Urin.',
  /* Nachgetragen: Woerter, die in Zuordnungen und Aufgaben als Loesung
     verlangt werden. Vorher fehlte die Erklaerung genau dort, wo sie
     gebraucht wird - fuer alle, die Deutsch als zweite Sprache sprechen. */
  'Rezeptor':'Ein Schloss am Rand einer Zelle. Nur ein Stoff, der hineinpasst wie ein Schlüssel, löst dort etwas aus. Nicht jeder Wirkort ist ein Rezeptor: Manche Wirkstoffe blockieren stattdessen eine kleine Fabrik in der Zelle.',
  'Wirkort':'Die Stelle im Körper, an der ein Wirkstoff etwas bewirkt. Nicht überall, wo er hinkommt, wirkt er auch.',
  'Histamin':'Ein körpereigener Stoff. Bei einer Allergie wird viel davon frei: Die Haut schwillt, es juckt, der Blutdruck sackt ab.',
  'Adrenalin-Pen':'Eine Spritze zum Selbstgeben. Sie wirkt sofort gegen eine schwere allergische Reaktion. Bei Atemnot zuerst den Pen geben, direkt danach 112 rufen.',
  'Testgruppe':'Die Gruppe in einer Studie, die das Mittel wirklich bekommt.',
  'Vergleichsgruppe':'Die Gruppe in einer Studie, die das Mittel nicht bekommt, sondern ein gleich aussehendes ohne Wirkstoff. Ohne sie weiß niemand, was ohne das Mittel passiert wäre.',
  'Scheinmedikament':'Sieht aus wie das Medikament, enthält aber keinen Wirkstoff. Anderes Wort: Placebo.',
  'Blindversuch':'Ein Versuch, bei dem bis zum Schluss niemand weiß, wer das Mittel bekommen hat und wer nicht.',
  'Störfaktor':'Etwas anderes, das das Ergebnis erklären könnte. Zum Beispiel: In der einen Gruppe sind nur Motivierte.',
  'Wirkdauer':'Die Zeit, in der ein Medikament wirkt. Danach ist zu wenig davon im Blut.',
  'Verfalldatum':'Bis zu diesem Tag wirkt das Medikament sicher so, wie es soll. Danach gehört es in die Apotheke oder den Restmüll, nicht ins Klo.',
  'apothekenpflichtig':'Gibt es nur in der Apotheke und nur mit Beratung, aber ohne Rezept.',
  'Nutzen':'Was ein Medikament bringt: Schmerz weg, Fieber runter, Infektion besiegt.',
  'Risiko':'Was schiefgehen kann: Nebenwirkungen, Schäden, Wechselwirkungen. Nutzen und Risiko werden immer gegeneinander abgewogen.'
};
A.w = (word, label) => `<button class="word" data-word="${A.esc(word)}">${A.esc(label||word)}</button>`;
document.addEventListener('click', e => {
  const b = e.target.closest('.word'); if(!b) return;
  const t = A.words[b.dataset.word]; if(!t) return;
  A.modal(`<h3>${A.esc(b.dataset.word)}</h3><p>${A.esc(t)}</p><div class="nav"><span></span><button class="btn" data-close>Verstanden</button></div>`);
});

/* Spitznamen: offensichtlich Unpassendes abfangen. Keine Liste fängt alles ab,
   deshalb kann die Lehrkraft jeden Eintrag im Klassenraum löschen. */
/* Teilwort-Treffer: lange, eindeutige Wortstaemme. Kurze Stuecke gehoeren
   hier nicht hinein - 'ss' hat vorher Melissa, Messi und Klasse gesperrt. */
const RUDE = ['hitler','hitla','adolf','nazi','hakenkreuz','vergas','penis','pimmel','porno',
  'ficke','fick','arsch','hure','nutte','wichs','kacke','schlampe','hoden','titten','hurensohn',
  'fotze','schwuchtel','spast','mongo','behindi','behindert','bitch','kanake','neger','missgeburt',
  'vergewalt','schwanz','dildo','fettsack','fettsau','mobb','suizid','selbstmord','heroin','kokain',
  'crackhead','meth','junkie','klokind','opfer','nutten','titte','bumsen','blowjob','schlampen'];
/* Nur als ganzes Wort gesperrt: als Teil eines harmlosen Namens erlaubt. */
const RUDE_GANZ = ['ss','kkk','isis','koks','sex','jude','juden','schwul','lesbe','bong','crack','kiffer','nigga','ns'];
/* Ziffern, die wie Buchstaben aussehen, werden vorher zurueckgesetzt:
   sonst kommen P3nis, H1tler und W1chser durch. */
A.rudeFalte = (name) => String(name).toLowerCase()
  .replace(/[1!|]/g,'i').replace(/3/g,'e').replace(/0/g,'o').replace(/4/g,'a')
  .replace(/5\$/g,'s').replace(/5/g,'s').replace(/\$/g,'s').replace(/7/g,'t').replace(/8/g,'b');
A.rude = (name) => {
  const roh = A.rudeFalte(name);
  const n = roh.replace(/[^a-zäöüß]/g,'');
  if(RUDE.some(w => n.includes(w))) return true;
  const teile = roh.split(/[^a-zäöüß]+/).filter(Boolean);
  return teile.some(t => RUDE_GANZ.includes(t)) || RUDE_GANZ.includes(n);
};


/* ---------- Ton ----------
   Kurze Toene, selbst erzeugt, keine Dateien. Abschaltbar; die Einstellung
   liegt im Geraetespeicher. Auf iPads startet der Ton erst nach der ersten
   Berührung, deshalb wird der Kontext erst dann angelegt. */
A.ton = (() => {
  let ctx = null;
  const an = () => A.store.ton !== false;
  const hol = () => {
    if(ctx) return ctx;
    const C = window.AudioContext || window.webkitAudioContext;
    if(!C) return null;
    try { ctx = new C(); } catch(e){ ctx = null; }
    return ctx;
  };
  const piep = (f, dauer, art='sine', laut=0.06) => {
    if(!an()) return;
    const c = hol(); if(!c) return;
    if(c.state === 'suspended') c.resume();
    const o = c.createOscillator(), g = c.createGain();
    o.type = art; o.frequency.value = f;
    g.gain.setValueAtTime(0, c.currentTime);
    g.gain.linearRampToValueAtTime(laut, c.currentTime + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dauer);
    o.connect(g); g.connect(c.destination);
    o.start(); o.stop(c.currentTime + dauer + 0.02);
  };
  return {
    gut(){ piep(660, .10); setTimeout(()=>piep(990, .16), 90); },
    schlecht(){ piep(220, .16, 'triangle', .05); },
    plus(){ piep(880, .07, 'square', .035); },
    stern(){ [0,110,220].forEach((d,i)=>setTimeout(()=>piep(660+i*220, .18), d)); },
    klingel(){ for(let i=0;i<6;i++) setTimeout(()=>piep(i%2?1180:980, .07, 'square', .05), i*85); },
    aus(){ return !an(); },
    schalte(v){ A.store.ton = v; A.save(); }
  };
})();

/* Kurze Einblendung unten am Rand, ohne Dialog. */
A.hinweis = (txt) => {
  document.querySelectorAll('.toastx').forEach(e=>e.remove());
  const d = document.createElement('div'); d.className='toastx'; d.textContent = txt;
  document.body.appendChild(d); requestAnimationFrame(()=>d.classList.add('an'));
  setTimeout(()=>{ d.classList.remove('an'); setTimeout(()=>d.remove(), 350); }, 2200);
};

/* ---------- Dialog ---------- */
A.modal = (html, wide) => {
  const m = A.h(`<div class="modal" role="dialog" aria-modal="true"><div class="box ${wide?'wide':''}">${html}</div></div>`);
  document.body.append(m);
  m.addEventListener('click', e => { if(e.target===m || e.target.closest('[data-close]')) m.remove(); });
  const f = m.querySelector('input,button.btn'); f && setTimeout(()=>f.focus(),30);
  return m;
};

/* ---------- Notrufe (immer gleich) ---------- */
A.EMERG = `<div class="emerg"><b>Hilfe holen:</b> Erwachsene, Apotheke oder Arzt fragen. Nachts ärztlicher Bereitschaftsdienst <b>116 117</b>. Giftnotruf Bonn <b>0228 19240</b>. Bei Lebensgefahr <b>112</b>.</div>`;

/* ---------- Räume (Reihenfolge = Reihe) ----------
   komp: UF Umgang mit Fachwissen, E Erkenntnisgewinnung, K Kommunikation, B Bewertung */
A.rooms = [];

/* Welche Aufgaben kommen in diesen Schritten vor?
   Gelesen wird der Quelltext der Schritte; deshalb wird die App nicht minimiert. */
const tasksIn = (def, from, to) => {
  let src = '';
  const ids = new Set();
  for(let i=from;i<to;i++){ const st=def.steps[i]; if(!st) continue;
    if(st.render) src += String(st.render) + '\n';
    /* Ein Schritt darf seine Aufgaben auch ausdruecklich nennen. Noetig, sobald
       die Kennung im Quelltext als Variable steht - dann findet die Suche im
       Quelltext sie nicht, und die Aufgabe fiele aus dem Teil heraus. */
    (st.tasks || []).forEach(id => ids.add(id));
  }
  return def.tasks.filter(t => ids.has(t.id) || new RegExp("['\"]" + t.id + "['\"]").test(src));
};

/* Ein Raum wird in Teile zerlegt: Teil 1 ist der Pflichtteil bis zur Azubi-Karte,
   Teil 2 die Profi-Aufgabe. Die Lehrkraft kann beide getrennt freigeben. */
const makeParts = def => {
  const n = def.steps.length;
  const fin = def.steps[n-1];                       // Abschluss mit Sternen und Code
  let k = def.steps.findIndex(s => s.lvl===3);
  if(k < 2) k = n-2;                                // sonst: der letzte Schritt vor dem Abschluss
  if(k<2 || k>=n-1) return [{no:1, name:def.name, steps:def.steps, tasks:def.tasks}];
  const t1 = tasksIn(def, 0, k), t2 = tasksIn(def, k, n);
  if(!t1.length || !t2.length) return [{no:1, name:def.name, steps:def.steps, tasks:def.tasks}];
  return [
    {no:1, name:'Teil 1 · Der Fall',    steps: def.steps.slice(0,k).concat([fin]), tasks:t1},
    {no:2, name:'Teil 2 · ' + (def.steps[k].title||'Vertiefung'), steps: def.steps.slice(k), tasks:t2}
  ];
};

/* Jede Nacht mit Unterrichtsstunde bekommt am Anfang von Teil 2 eine
   Profi-Runde: fuenf schnelle Fragen aus genau dieser Nacht, ohne Tastatur.
   Sie wird hier automatisch eingehaengt, damit sie in allen Naechten gleich
   aufgebaut ist - und sie steht vor der Schreibaufgabe, also als erster
   Schritt von Teil 2. Die Aufgabe haengt sich hinten an die Liste, damit sich
   die Nummern der uebrigen Aufgaben im Ergebniscode nicht verschieben. */
const profiEinhaengen = def => {
  if(typeof def.lesson !== 'number') return;
  const pid = def.id + 'P';
  if(def.tasks.some(t => t.id === pid)) return;
  let k = def.steps.findIndex(st => st.lvl === 3);
  if(k < 2) return;                       // keine Profi-Aufgabe, kein Teil 2
  if(def.tasks.length >= A.TASKFELDER) return;
  def.tasks = def.tasks.concat([{id:pid, max:3, k:'UF', t:'Profi-Runde (Wissen aus allen Nächten)'}]);
  def.steps.splice(k, 0, { title:'Profi-Runde', lvl:3, tasks:[pid], render(S, el){
    el.innerHTML = `<p>Fünf Fragen aus dieser Nacht, eine nach der anderen. Schnell antworten bringt mehr,
      drei richtige hintereinander geben einen Bonus. Es zählt dein bester Versuch.</p>`;
    A.profi(S, el, {id:pid, lesson:def.lesson});
  }});
};
/* ---------- Eine echte Entscheidung je Nacht ----------
   Es gab Naechte, in denen man nur Antworten ankreuzt und nichts davon etwas
   aendert. Hier entscheidet das Kind, was es dem Kunden raet - und sieht am
   Ende derselben Nacht, was daraus geworden ist. Keine Punkte: Es geht um die
   Folge, nicht um eine weitere bewertete Aufgabe. */
A.ENTSCHEID = {
  band: { frage:'Frau Kessler hält dir das Armband hin: „Soll ich es weitertragen oder nicht?"',
    opt:[
      {t:'„Tragen Sie es ruhig weiter, schaden tut es nicht — aber zur Sicherheit gehen Sie morgen zum Arzt."',
       art:'gut', folge:'Sie geht. Am Morgen ruft sie an: Sie war beim Arzt, der Muskel war überlastet. Das Armband trägt sie jetzt, weil es ihr gefällt. Nicht gegen Schmerzen.'},
      {t:'„Werfen Sie das weg, das ist Betrug."',
       art:'hart', folge:'Sie steckt es ein und sagt nichts mehr. Später hörst du, dass sie in der anderen Apotheke gefragt hat. Recht hattest du trotzdem.'},
      {t:'„Das hilft bestimmt, viele schwören darauf."',
       art:'schlecht', folge:'Zwei Wochen später kommt sie wieder. Der Schmerz ist schlimmer, beim Arzt war sie nicht. „Sie haben doch gesagt, das hilft."'}
    ]},
  formen: { frage:'Der Vater fragt: „Mein Sohn ist vier und spuckt alles aus. Was nehme ich?"',
    opt:[
      {t:'„Nehmen Sie das Zäpfchen. Es muss nicht geschluckt werden."',
       art:'gut', folge:'Er kommt am nächsten Abend vorbei. Es hat geklappt, das Fieber ist runter. „Das mit dem Schlucken hätte heute nichts gegeben."'},
      {t:'„Nehmen Sie den Saft, der schmeckt süß."',
       art:'mittel', folge:'Der Saft kommt wieder hoch. Er ruft nachts noch einmal an, und ihr fangt von vorne an.'},
      {t:'„Eine halbe Tablette geht auch, einfach zerdrücken."',
       art:'schlecht', folge:'Am nächsten Tag steht er wieder da. Die halbe Tablette war nicht teilbar, und wie viel der Junge bekommen hat, weiß niemand.'}
    ]},
  tee: { frage:'Frau Dorn kippt zwei Beutel extra in die Kanne: „Mehr hilft doch mehr?"',
    opt:[
      {t:'„Halten Sie sich an die Packung. Ich rechne Ihnen vor, warum."',
       art:'gut', folge:'Sie lässt sich die Zahlen zeigen und nimmt die Packungsmenge. Am nächsten Tag: „Der Husten ist besser. Und ich habe noch Tee übrig."'},
      {t:'„Zwei Beutel mehr machen bei Tee nichts aus."',
       art:'schlecht', folge:'Sie trinkt die Kanne leer und wird nachts übel. Gefährlich war es nicht, nötig auch nicht.'},
      {t:'„Lassen Sie den Tee weg, nehmen Sie lieber eine Tablette."',
       art:'hart', folge:'Sie nimmt die Tablette, obwohl der Tee gereicht hätte. Gefragt hatte sie etwas anderes.'}
    ]},
  schloss: { frage:'Herr Vossen nimmt die Schmerztablette seit zwei Wochen täglich. „Noch eine Packung bitte."',
    opt:[
      {t:'„Zwei Wochen täglich ist zu lang. Gehen Sie damit zum Arzt."',
       art:'gut', folge:'Er brummt, geht aber hin. Der Arzt findet die Ursache im Rücken. „Gut, dass Sie nicht einfach verkauft haben."'},
      {t:'„Bitte sehr. Sie wissen ja, wie es geht."',
       art:'schlecht', folge:'Drei Wochen später kommt er mit Magenschmerzen. Dieselbe Stelle, die im Knie hilft, schützt im Magen die Wand.'},
      {t:'„Ohne Rezept bekommen Sie hier gar nichts mehr."',
       art:'hart', folge:'Er kauft es am nächsten Tag woanders, ohne dass jemand nachfragt. Erklärt hat ihm niemand etwas.'}
    ]},
  glas: { frage:'Frau Lindow spült ihre Tabletten jeden Morgen mit Grapefruitsaft herunter. Sie will wissen, ob das schlimm ist.',
    opt:[
      {t:'„Nehmen Sie Wasser. Ich zeige Ihnen die Stelle im Beipackzettel."',
       art:'gut', folge:'Sie liest selbst nach und stellt um. Beim nächsten Besuch bringt sie den Zettel mit, angestrichen.'},
      {t:'„Saft ist Saft, das macht keinen Unterschied."',
       art:'schlecht', folge:'Sie trinkt ihn weiter. Beim Arzt fällt auf, dass das Mittel stärker wirkt als es soll — und niemand weiß zuerst, woran es liegt.'},
      {t:'„Trinken Sie am besten überhaupt nichts mehr dazu."',
       art:'hart', folge:'Sie nimmt die Tablette trocken und sie bleibt ihr im Hals stecken. Wasser wäre richtig gewesen.'}
    ]},
  reise: { frage:'Frau Bergmann ruft zurück: „Es ist eine halbe Stunde her und das Fieber ist noch da. Soll ich noch einen Löffel geben?"',
    opt:[
      {t:'„Nein. Der Wirkstoff ist noch auf dem Weg — er braucht ein bis zwei Stunden. Warten Sie ab und messen Sie noch einmal."',
       art:'gut', folge:'Sie wartet. Um halb vier ruft sie an: Das Fieber ist gefallen, das Kind schläft. „Gut, dass Sie mich gebremst haben."'},
      {t:'„Geben Sie ruhig noch einen halben Löffel, das schadet nicht."',
       art:'schlecht', folge:'Sie gibt nach. Zwei Stunden später wirken beide Gaben zusammen, und sie weiß nicht mehr, wie viel das Kind bekommen hat. Am Morgen muss sie deswegen beim Arzt anrufen.'},
      {t:'„Fahren Sie sofort in die Notaufnahme."',
       art:'hart', folge:'Sie fährt los, nachts, mit einem fiebernden Kind. In der Notaufnahme sagt man ihr, sie hätte zu Hause abwarten können.'}
    ]},
  menge: { frage:'Herr Tamm hat vor zwei Stunden eine Tablette genommen und nichts gemerkt. „Dann nehme ich jetzt zwei."',
    opt:[
      {t:'„Halten Sie den Abstand ein. Auf der Packung steht, wie viele Stunden dazwischenliegen müssen — bis dahin ist noch Wirkstoff im Blut."',
       art:'gut', folge:'Er wartet und nimmt die nächste Gabe zur richtigen Zeit. Am nächsten Tag: „Gewirkt hat es dann doch. Ich war wohl nur zu ungeduldig."'},
      {t:'„Nehmen Sie zwei, dann wirkt es doppelt."',
       art:'schlecht', folge:'Er nimmt zwei. Der Schmerz geht nicht schneller weg, dafür wird ihm übel. Die Kurve wäre im roten Bereich gelandet — genau da, wo du heute Nacht die Nebenwirkungen gesehen hast.'},
      {t:'„Dann wirkt das Mittel bei Ihnen nicht. Nehmen Sie etwas anderes."',
       art:'hart', folge:'Er kauft ein zweites Mittel dazu. Jetzt hat er zwei Wirkstoffe im Körper, und keiner weiß, wie sie zusammenwirken.'}
    ]},
  wespe: { frage:'Der Vater ruft aus dem Garten: „Ihr geht es jetzt besser. Muss ich trotzdem noch irgendwas machen?"',
    opt:[
      {t:'„Bleiben Sie bei ihr und lassen Sie den Rettungsdienst trotzdem kommen. Eine zweite Welle kann Stunden später einsetzen."',
       art:'gut', folge:'Der Rettungswagen kommt. Tatsächlich wird ihr nach einer Stunde noch einmal schlecht — im Krankenwagen, mit jemandem daneben, der etwas tun kann.'},
      {t:'„Dann ist es überstanden. Legen Sie sie hin und beobachten Sie."',
       art:'schlecht', folge:'Eine Stunde später schwillt es erneut. Diesmal dauert es, bis Hilfe da ist. Am nächsten Tag steht der Vater in der Apotheke und ist still.'},
      {t:'„Geben Sie ihr sicherheitshalber gleich noch einen zweiten Pen."',
       art:'hart', folge:'Ein zweiter Pen ist kein Ersatz für den Rettungsdienst. Das entscheidet niemand am Telefon — dafür ist der Notarzt da.'}
    ]},
  fingerhut: { frage:'Frau Rust hat Fingerhut im Garten und einen Enkel im Krabbelalter. „Soll ich ihn rausreißen?"',
    opt:[
      {t:'„Lassen Sie ihn stehen, aber zeigen Sie dem Kind, dass man davon nichts in den Mund nimmt — und notieren Sie den Giftnotruf: 0228 19240."',
       art:'gut', folge:'Sie schreibt die Nummer an den Kühlschrank. Zwei Wochen später ruft sie an: Der Enkel hatte eine Blüte in der Hand, nicht im Mund. Gebraucht hat sie die Nummer nicht — gehabt hat sie sie.'},
      {t:'„So gefährlich ist der nicht, da muss man schon sehr viel essen."',
       art:'schlecht', folge:'Sie macht sich keine Gedanken mehr. Beim nächsten Besuch sitzt der Enkel vor dem Beet, und sie ruft panisch an — ohne Nummer, ohne Plan.'},
      {t:'„Reißen Sie alles raus, auch die Nachbarpflanzen."',
       art:'hart', folge:'Sie räumt das halbe Beet leer. Gelernt hat der Enkel dabei nichts, und im nächsten Garten steht derselbe Fingerhut.'}
    ]},
  keim: { frage:'Herr Önal geht es nach drei Tagen deutlich besser. „Den Rest hebe ich fürs nächste Mal auf, oder?"',
    opt:[
      {t:'„Nehmen Sie die Packung zu Ende, so lange wie verordnet. Und heben Sie nichts auf — beim nächsten Mal ist es vielleicht ein ganz anderer Erreger."',
       art:'gut', folge:'Er nimmt sie zu Ende. Beim nächsten Infekt hat er nichts mehr im Schrank und geht zum Arzt — und hört, dass es diesmal ein Virus war, gegen den das Mittel ohnehin nichts getan hätte.'},
      {t:'„Klar, heben Sie den Rest auf. Dann sparen Sie sich beim nächsten Mal den Arztbesuch."',
       art:'schlecht', folge:'Ein halbes Jahr später nimmt er die halbe Packung bei einer Erkältung. Sie hilft nicht — und beim nächsten echten Infekt wirkt das Mittel schlechter als vorher. Die Petrischale hat dir gezeigt, warum.'},
      {t:'„Wenn Sie das aufheben, machen Sie sich mitschuldig an Resistenzen."',
       art:'hart', folge:'Er fühlt sich beschuldigt und sagt nichts mehr. Die halbe Packung liegt trotzdem in seinem Schrank — er hat dir nur nicht widersprochen.'}
    ]},
  zucker: { frage:'Jonas will die Kapseln aus der Anzeige bestellen. „Vier Sterne, zweihundert Bewertungen. Das reicht doch."',
    opt:[
      {t:'„Such nach der Vergleichsgruppe. Steht nichts davon da, weißt du nicht, was ohne die Kapseln passiert wäre."',
       art:'gut', folge:'Er sucht — und findet nichts. Eine Woche später schickt er dir den Link zu einer echten Studie: „Die haben zwei Gruppen gehabt. Bei denen hat es nichts gebracht."'},
      {t:'„Bei so vielen Bewertungen wird schon etwas dran sein."',
       art:'schlecht', folge:'Er bestellt. Nach drei Wochen ist das Geld weg und nichts passiert — und er glaubt jetzt, Studien seien „auch nur Meinungen".'},
      {t:'„Bewertungen im Internet sind immer gekauft."',
       art:'hart', folge:'Das stimmt so pauschal nicht, und er merkt das. Die eine Frage, die wirklich trägt — wo ist die Vergleichsgruppe? — hat er damit nicht gelernt.'}
    ]},
  koffein: { frage:'Merve schläft seit Wochen schlecht und fragt nach Melatonin-Gummis. Auf dem Weg hierher hat sie eine Dose Energydrink getrunken.',
    opt:[
      {t:'„Lass uns erst rechnen, wann dein Koffein weg ist. Wenn du danach noch nicht schläfst, geh zur Ärztin — Gummis lösen die Ursache nicht."',
       art:'gut', folge:'Sie rechnet mit. Nach zwei Wochen ohne Energydrink am Nachmittag schläft sie wieder — ohne irgendetwas gekauft zu haben.'},
      {t:'„Nimm die Gummis, die sind pflanzlich und harmlos."',
       art:'schlecht', folge:'Sie nimmt sie abends, trinkt nachmittags weiter. Geändert hat sich nichts, nur dass sie jetzt glaubt, ihr sei nicht zu helfen.'},
      {t:'„Trink einfach keine Energydrinks mehr, dann erledigt sich das."',
       art:'hart', folge:'Sie nickt und geht. Warum der Rat stimmt, hat sie nicht erfahren — und am Freitag steht wieder eine Dose vor ihr.'}
    ]},
  fake: { frage:'Luca hat die Seite schon im Warenkorb: „Hier gibt es die Tabletten ohne Rezept und viel billiger. Soll ich?"',
    opt:[
      {t:'„Nicht bestellen. Ein Laden, der Rezeptpflichtiges ohne Rezept verkauft, hält sich an keine Regel — auch nicht an die, was wirklich in der Packung ist."',
       art:'gut', folge:'Er bricht ab. Drei Wochen später ist die Seite verschwunden. Zwei aus seiner Klasse hatten bestellt und warten bis heute.'},
      {t:'„Schau einfach, ob andere gute Erfahrungen gemacht haben."',
       art:'schlecht', folge:'Er bestellt. Was ankommt, ist eine Blisterpackung ohne Beipackzettel und mit einem Aufdruck, den es so nicht gibt. Was drin ist, weiß niemand.'},
      {t:'„Finger weg vom Internet, kauf alles in der Apotheke."',
       art:'hart', folge:'Es gibt seriöse Versandapotheken, und das weiß er. Woran man die falschen erkennt, hat er von dir nicht erfahren.'}
    ]},
  amt: { frage:'Der Hersteller drängt: „Das Mittel hilft. Warum nicht sofort zulassen und die lange Prüfung sparen?"',
    opt:[
      {t:'„Weil erst die große Studie zeigt, was selten passiert. Nutzen und Risiko stehen fest, wenn beides gemessen ist — nicht vorher."',
       art:'gut', folge:'Die Prüfung läuft weiter. In der dritten Phase fällt eine seltene Nebenwirkung auf, die in den kleinen Gruppen niemand gesehen hätte. Das Mittel kommt — mit einer Warnung im Beipackzettel.'},
      {t:'„Gut, bei so guten Zahlen lassen wir es früher zu."',
       art:'schlecht', folge:'Es kommt früh auf den Markt. Zwei Jahre später muss es zurückgerufen werden. Die Zeitungen schreiben über Contergan, und niemand glaubt mehr an die Zulassung.'},
      {t:'„Abgelehnt. Hersteller sagen sowieso immer dasselbe."',
       art:'hart', folge:'Die Ablehnung ohne Begründung hält vor Gericht nicht. Nebenbei fehlt den Kranken ein Mittel, das vielleicht geholfen hätte.'}
    ]},
  haus: { frage:'Zum Schluss ruft deine Nachbarin an: „Meine Hausapotheke ist voll mit angebrochenen Packungen. Was mache ich damit?"',
    opt:[
      {t:'„Gehen Sie jede Packung mit drei Fragen durch: wofür, wie viel, wie lange. Fehlt eine Antwort oder ist das Datum abgelaufen, kommt sie in den Restmüll — nicht ins Klo."',
       art:'gut', folge:'Sie macht es am Wochenende und ruft an: Von achtzehn Packungen sind sieben geblieben. „Jetzt finde ich nachts auch etwas, ohne das Licht zu suchen."'},
      {t:'„Werfen Sie einfach alles weg und kaufen Sie neu."',
       art:'hart', folge:'Sie wirft auch das weg, was noch gut war, und kauft doppelt. Sortieren hätte gereicht.'},
      {t:'„Abgelaufen heißt nicht gleich schlecht, das können Sie ruhig aufbrauchen."',
       art:'schlecht', folge:'Sie nimmt im Winter einen abgelaufenen Hustensaft. Gewirkt hat er nicht, und zum Arzt ist sie deswegen erst eine Woche später.'}
    ]},
  zahn: { frage:'Es ist halb eins. Die Backe ist dick, die Tablette wirkt kaum. Was sagst du?',
    opt:[
      {t:'„Rufen Sie den zahnärztlichen Notdienst an. Die Nummer schreibe ich Ihnen auf."',
       art:'gut', folge:'Er ruft an und bekommt noch in der Nacht einen Termin. Am Morgen: „Der Zahn war entzündet. Ohne den Anruf hätte ich bis Montag gewartet."'},
      {t:'„Nehmen Sie noch eine Tablette und warten Sie bis Montag."',
       art:'schlecht', folge:'Montag ist die Backe dicker. Die Tablette hat den Schmerz genommen, die Entzündung nicht.'},
      {t:'„Da kann ich nichts machen, ich bin nur in der Apotheke."',
       art:'hart', folge:'Er geht wieder. Die Nummer des Notdienstes hättest du da gehabt.'}
    ]}
};
A.folge = (S, el, { id, frage, opt }) => {
  const box = A.h(`<div class="task folge"><p class="fofrage">${frage}</p>
    <div class="foopts"></div><div class="fofolge"></div></div>`);
  const wrap = box.querySelector('.foopts'), aus = box.querySelector('.fofolge');
  let fertig = false;
  S.lockNext(true, 'Entscheide dich, dann geht es weiter.');
  A.shuffle(opt.slice()).forEach(o => {
    const b = A.h(`<button class="btn ghost fochoice" type="button">${A.esc(o.t)}</button>`);
    b.onclick = () => {
      if(fertig) return;
      fertig = true;
      box.classList.add('done');
      [...wrap.children].forEach(x => { x.disabled = true; if(x !== b) x.classList.add('weg'); });
      b.classList.add('gewaehlt');
      aus.innerHTML = `<p class="fokopf">Was daraus wurde</p><p>${A.esc(o.folge)}</p>`;
      /* Die Wahl steht am Ende der Nacht noch einmal im Zeugnis. */
      S.wahl = { t:o.t, art:o.art, folge:o.folge };
      const r = A.store.rooms[S.def.id] ??= {}; r.wahl = o.art; A.save();
      A.ton[o.art === 'schlecht' ? 'schlecht' : 'plus']();
      S.lockNext(false);
    };
    wrap.append(b);
  });
  el.append(box);
};
const entscheidungEinhaengen = def => {
  const d = A.ENTSCHEID[def.id];
  if(!d) return;
  let k = def.steps.findIndex(st => st.lvl === 3);
  if(k < 1) k = Math.max(1, def.steps.length - 1);
  def.steps.splice(k, 0, { title:'Und jetzt entscheide', lvl:2, render(S, el){
    el.innerHTML = '<p class="small muted">Was fachlich stimmt, hast du gerade gesagt. Jetzt steht die Person vor dir und wartet. Punkte gibt es hier keine — es zählt, was daraus wird.</p>';
    A.folge(S, el, { id:def.id, frage:d.frage, opt:d.opt });
  }});
};

A.room = def => { entscheidungEinhaengen(def); profiEinhaengen(def); def.parts = makeParts(def); A.rooms.push(def); A.rooms.sort((a,b)=>a.no-b.no); };
A.roomById = id => A.rooms.find(r=>r.id===id);
A.partOf = (r, no) => r.parts.find(p=>p.no===no) || r.parts[0];

/* ---------- Ergebniscode ----------
   55 Bit: Version 2 | Raum 5 | Platz 6 | Tag 9 | Hilfen 3 | Aufgaben 10x2 | Prüfsumme 10
   als 11 Zeichen Crockford-Base32, gruppiert XXXX-XXXX-XXX */
const B32 = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const SALT = 0x5a3c91;
function chk(n, bits){ // einfache Prüfsumme über die Nutzbits
  let h = SALT ^ 0x9e37;
  const s = n.toString(2).padStart(bits,'0');
  for(let i=0;i<s.length;i++){ h = ((h<<5) - h + (s.charCodeAt(i)) + i*7) & 0xfffffff; }
  return (h ^ (h>>>10) ^ (h>>>20)) & 1023;
}
A.dayNo = (d=new Date()) => { const s=new Date(d.getFullYear(),0,1); return Math.floor((d-s)/864e5)+1; };
/* Fassung 2: zwölf Aufgabenfelder statt zehn, zwölf Zeichen statt elf.
   Mit zehn Feldern fiel in der Nacht 3 die elfte Aufgabe aus dem Code — volle
   Punktzahl kam beim Lehrer als 88 Prozent an. Codes der Fassung 1 (elf
   Zeichen) werden weiter gelesen. */
A.TASKFELDER = 12;
A.encode = ({room, platz, day, hints, tasks}) => {
  let n = 2n; // Version 2
  const push = (v,b)=>{ n = (n<<BigInt(b)) | BigInt(v & ((1<<b)-1)); };
  push(room,5); push(platz,6); push(day,9); push(Math.min(hints,7),3);
  for(let i=0;i<A.TASKFELDER;i++) push(A.clamp(tasks[i]??0,0,3),2);
  const c = chk(Number(n), 49);
  push(c,10);
  let s=''; for(let i=0;i<12;i++){ s = B32[Number(n & 31n)] + s; n >>= 5n; }
  return s.slice(0,4)+'-'+s.slice(4,8)+'-'+s.slice(8);
};
A.decode = (code) => {
  const s = String(code).toUpperCase().replace(/[^0-9A-Z]/g,'').replace(/O/g,'0').replace(/[IL]/g,'1');
  if(s.length!==11 && s.length!==12) return null;
  const felder = s.length===12 ? 12 : 10;
  const bits = s.length===12 ? 49 : 45;
  let n = 0n; for(const ch of s){ const v=B32.indexOf(ch); if(v<0) return null; n = (n<<5n)|BigInt(v); }
  const take = b => { const v = Number(n & ((1n<<BigInt(b))-1n)); n >>= BigInt(b); return v; };
  const c = take(10);
  const body = n;
  const tasks=[]; for(let i=0;i<felder;i++) tasks.unshift(take(2));
  const hints=take(3), day=take(9), platz=take(6), room=take(5), ver=take(2);
  if(ver !== (s.length===12 ? 2 : 1) || chk(Number(body), bits)!==c) return null;
  return {room, platz, day, hints, tasks, code:s.slice(0,4)+'-'+s.slice(4,8)+'-'+s.slice(8)};
};

/* ---------- Notenschlüssel der Fachschaft ---------- */
A.grade = pct => pct>=90?'1':pct>=75?'2':pct>=60?'3':pct>=45?'4':pct>=18?'5':'6';
/* Eine Stelle fuer die Sternschwellen. Vorher rechnete der Lehrerbereich mit
   85 und 55 Prozent, das Spiel mit 75 und 50 - Kind und Lehrkraft sahen
   verschiedene Sterne fuer dasselbe Ergebnis. */
/* Die Namensliste des Klassenraums ist voreingestellt ausgeblendet: Wer den
   Raum schnell an den Beamer wirft, zeigt sonst, wer hinten liegt. */
A.beamerAn = () => A.store.beamer === undefined ? true : !!A.store.beamer;
A.sterne = (p, m) => { if(!m) return 0; const q = p/m; return q>=.75?3:q>=.50?2:p>0?1:0; };
A.gradeWord = g => ({'1':'sehr gut','2':'gut','3':'befriedigend','4':'ausreichend','5':'mangelhaft','6':'ungenügend'}[g]);

/* ---------- Raum-Sitzung: Schritte und Aufgaben ----------
   Jede bewertete Aufgabe: id, max 1–3 Punkte, komp. Erster Versuch richtig = volle Punkte. */
A.Session = class{
  constructor(def, part){ this.def=def; this.part = part || def.parts[0]; this.steps = this.part.steps;
    this.i=0; this.res={}; this.hints=0; this.cleanup=[]; }
  task(id){ return this.def.tasks.findIndex(t=>t.id===id); }
  /* Der beste Versuch zaehlt. Vorher gewann der erste Aufruf, dadurch wurde
     bei Aufgaben, die sich beim Aufbau selbst bewerten, die volle Punktzahl
     unerreichbar. */
  score(id, pts){ const k=this.task(id); if(k<0) return; const v=A.clamp(pts,0,this.def.tasks[k].max);
    if(this.res[id]===undefined || v>this.res[id]){ this.res[id]=v; this.onScore && this.onScore(id, this.res[id]); }
    this.sichern(); }
  hint(){ this.hints++; this.sichern(); }
  /* Zwischenstand sichern. Vorher ging alles verloren, sobald ein iPad die
     Seite neu lud oder jemand den Tab wegwischte - mitten in der Stunde. */
  sichern(){
    if(this.fertig) return;
    const r = A.store.rooms[this.def.id] = A.store.rooms[this.def.id] || {};
    r.lauf = r.lauf || {};
    r.lauf[this.part.no] = {res:{...this.res}, hints:this.hints, i:this.i, wann:Date.now()};
    A.save();
  }
  weiterAb(d){ if(!d) return; this.res = {...d.res}; this.hints = d.hints||0; }
  points(){ return this.part.tasks.reduce((s,t)=>s+(this.res[t.id]||0),0); }
  max(){ return this.part.tasks.reduce((s,t)=>s+t.max,0); }
  /* Drei Sterne ab 75 statt 85 Prozent: Bei 85 brauchte es faktisch
     Fehlerfreiheit im ersten Versuch, und der dritte Stern war fuer die
     Haelfte des Kurses unerreichbar. */
  stars(){ return A.sterne(this.points(), this.max()); }
};

/* Auswahlaufgabe. opts: [{t:'Text', ok:true, fb:'Rückmeldung'}] */
/* Eine abgeschlossene Aufgabe wird beim Zurueckblaettern nicht neu gestellt.
   Vorher liess sich jede Aufgabe so ausnutzen: zweimal falsch raten, die
   Loesung ablesen, zurueck, vor, richtig antworten - volle Punktzahl. */
A.schonBeantwortet = (S, el, id) => {
  if(!id || !(id in S.res)) return false;
  const t = S.def.tasks[S.task(id)];
  el.append(A.h(`<div class="task erledigt"><p><b>Diese Aufgabe hast du schon beantwortet.</b></p>
    <p class="small muted">Dafür stehen <b>${S.res[id]} von ${t ? t.max : '?'}</b> Punkten im Ergebnis.
      Noch einmal antworten geht nicht — sonst wäre die Lösung ja längst bekannt.</p></div>`));
  return true;
};

A.choice = (S, el, {id, q, opts, col=true, shuffle=true, onDone, explain, starthilfe=true}) => {
  if(A.schonBeantwortet(S, el, id)) { onDone && onDone(true); return; }
  const box = A.h(`<div class="task"><div>${q}</div><div class="opts ${col?'col':''}"></div><div class="shz"></div><div class="fbx"></div></div>`);
  el.append(box);
  const o = shuffle ? A.shuffle(opts) : opts;
  let tries = 0, done=false, hilfe=false;
  const wrap = box.querySelector('.opts'), fbx = box.querySelector('.fbx');
  if(id && S.pflicht) S.pflicht(true);
  /* Starthilfe: Wer sich vier Möglichkeiten nicht zutraut, lässt sich zwei
     falsche wegnehmen. Das kostet keinen Punkt, zaehlt aber als Hilfe - so kann
     dieselbe Aufgabe auf zwei Niveaus bearbeitet werden, statt dass alle
     dieselbe Kette durchlaufen. */
  if(starthilfe && o.length >= 3){
    const sh = box.querySelector('.shz');
    const kn = A.h('<button class="btn ghost sm" type="button">Starthilfe: Möglichkeiten einschränken</button>');
    sh.append(kn);
    kn.onclick = () => {
      if(done || hilfe) return;
      hilfe = true; S.hint();
      const falsche = [...wrap.children].filter((b,i)=>!o[i].ok);
      A.shuffle(falsche).slice(0, o.length >= 4 ? 2 : 1).forEach(b => { b.disabled = true; b.classList.add('weg'); });
      sh.innerHTML = '<p class="small muted">Weniger Möglichkeiten — jetzt lies die übrigen in Ruhe. Punkte kostet das nichts.</p>';
    };
  }
  o.forEach(op => {
    const b = A.h(`<button class="chip">${op.t}</button>`);
    /* Nur fuer den automatischen Durchlauf auf dem Testrechner: dort muss das
       Skript richtig antworten koennen. Auf jedem echten Geraet ist das aus. */
    if(A.TESTLAUF) b.dataset.ok = op.ok ? '1' : '';
    b.onclick = () => {
      if(done) return; tries++;
      const hilfeWeg = () => { const z = box.querySelector('.shz'); if(z && !hilfe) z.innerHTML = ''; };
      if(op.ok){ done=true; hilfeWeg(); b.classList.add('right'); box.classList.add('done');
        const max = S.def.tasks.find(t=>t.id===id)?.max ?? 2;
        /* Wer dranbleibt, bekommt noch etwas - wer aber einfach alles der Reihe
           nach antippt, bekommt nichts. Vorher war stumpfes Durchtippen bei drei
           Moeglichkeiten ein Drittel der Punkte geschenkt. */
        const roh = tries===1 ? max : tries===2 ? Math.max(1,max-1) : 0;
        /* Hilfe kostet keinen Punkt mehr. Wer sie braucht, darf dafuer nicht
           abgewertet werden - sie steht als Tipp im Lehrerbereich. */
        id && S.score(id, roh);
        const got = id ? (S.res[id]||0) : 0;
        A.ton.gut();
        fbx.innerHTML = `<div class="fb ok">${got?`<span class="plus">+${got}</span>`:''}${op.fb||'Richtig.'}${explain?' '+explain:''}</div>`;
        if(id && S.pflicht) S.pflicht(false);
        onDone && onDone(tries);
      } else { A.ton.schlecht(); b.classList.add('wrong'); b.disabled=true;
        /* Nach zwei Fehlversuchen ist Schluss: die richtige Antwort wird gezeigt
           und begruendet. Vorher konnte man sich mit Durchtippen zur Loesung
           vorarbeiten und bekam dafuer immer noch einen Punkt. */
        if(tries >= 2){
          done = true; hilfeWeg(); box.classList.add('done');
          const rb = [...wrap.children].find((x,i)=>o[i].ok);
          const ro = o.find(x=>x.ok);
          if(rb){ rb.classList.add('right'); }
          wrap.querySelectorAll('button').forEach(x=>x.disabled = true);
          id && S.score(id, 0);
          fbx.innerHTML = `<div class="fb no">${op.fb||'Auch das ist es nicht.'}</div>
            <div class="fb info" style="margin-top:6px"><b>Richtig ist:</b> ${ro?ro.t:''}<br>${ro&&ro.fb?ro.fb:''}${explain?' '+explain:''}</div>`;
          if(id && S.pflicht) S.pflicht(false);
          onDone && onDone(tries);
        } else {
          fbx.innerHTML = `<div class="fb no">${op.fb||'Noch nicht. Versuch es noch einmal.'} <b>Du hast noch einen Versuch.</b></div>`;
        } }
    };
    wrap.append(b);
  });
  return box;
};

/* Tipp-Knopf, zählt Hilfen */
/* Offene Aufgabe: selbst schreiben, dann mit festen Kriterien selbst pruefen.
   Der Text bleibt nur auf diesem Geraet (A.store.rooms[raum].texte) und steht
   im Lehrerbereich unter "Texte". Er geht nie in den Ergebniscode und nie ins Netz. */
/* A.OFFEN_STOPP wurde mit der Wortstamm-Bewertung der Schreibaufgabe entfernt. */
A.offen = (S, el, {id, auftrag, hilfen, kriterien, muster, minLen=60}) => {
  if(A.schonBeantwortet(S, el, id)) return;
  const max = S.def.tasks[S.task(id)]?.max ?? 1;
  const box = A.h(`<div class="task offen">
    <b>${auftrag}</b>
    ${hilfen && hilfen.length ? `<p class="speicher"><span>Wortspeicher</span>${hilfen.map(w=>`<i>${A.esc(w)}</i>`).join('')}</p>` : ''}
    <div class="shz"><button class="btn ghost sm" type="button" data-anf>Starthilfe: Satzanfänge zeigen</button></div>
    <textarea class="otext" rows="5" placeholder="Schreib hier deine Antwort in ganzen Sätzen."></textarea>
    <p class="small muted olen"></p>
    <div class="row" style="gap:8px;flex-wrap:wrap">
      <button class="btn sm ofertig" type="button" disabled>Fertig – jetzt vergleichen</button>
      <button class="btn ghost sm oskip" type="button">Auslassen</button></div>
    <div class="ocheck"></div></div>`);
  el.append(box);
  const ta0 = box.querySelector('.otext');
  /* Auf dem iPad schiebt die Bildschirmtastatur den Abgeben-Knopf unter den
     sichtbaren Rand. Darum beim Hineintippen an den Anfang der Aufgabe rollen. */
  ta0.addEventListener('focus', () => setTimeout(() => box.scrollIntoView({behavior:'smooth', block:'start'}), 250));
  const ta = box.querySelector('.otext'), btn = box.querySelector('.ofertig'),
        len = box.querySelector('.olen'), chk = box.querySelector('.ocheck');
  /* Starthilfe fuer die Schreibaufgabe: Satzanfaenge. Sie kostet keinen Punkt
     und zaehlt als Hilfe. Wer sie nicht braucht, sieht sie nie. */
  let shilfe = false;
  /* Die Schreibaufgabe sperrt das Weiter - sonst ist ein ganzer Teil 2 mit zwei
     Tipps erledigt. Wer wirklich nicht schreiben will, laesst sie ausdruecklich
     aus; das steht dann mit null Punkten im Ergebnis und die Lehrkraft sieht es. */
  if(S.pflicht) S.pflicht(true);
  const skip = box.querySelector('.oskip');
  skip.onclick = () => {
    if(ta.readOnly) return;
    ta.readOnly = true; btn.remove(); skip.remove();
    S.score(id, 0);
    chk.innerHTML = '<div class="fb no">Ausgelassen. Diese Aufgabe steht mit null Punkten im Ergebnis.</div>';
    chk.insertAdjacentHTML('beforeend', `<div class="musterbox"><b>So könnte eine gute Antwort aussehen</b><p>${muster}</p></div>`);
    if(S.pflicht) S.pflicht(false);
  };
  const anfKnopf = box.querySelector('[data-anf]');
  anfKnopf.onclick = () => {
    if(shilfe) return;
    shilfe = true; S.hint();
    anfKnopf.parentNode.innerHTML = `<div class="anfbox"><b>Fang zum Beispiel so an</b>
      <ul><li>Zuerst …</li><li>Das liegt daran, dass …</li><li>Deshalb …</li><li>Wichtig ist außerdem, dass …</li></ul>
      <p class="small muted">Punkte kostet das nichts. Deine Lehrkraft sieht nur, dass du die Starthilfe genommen hast.</p></div>`;
    if(!ta.value.trim()) { ta.value = 'Zuerst '; ta.dispatchEvent(new Event('input')); ta.focus(); }
  };
  const vor = A.store.rooms[S.def.id]?.texte?.[id];
  if(vor) ta.value = typeof vor === 'string' ? vor : (vor.t || '');
  /* Eine Mindestlaenge allein laesst sich mit "asdfasdf" erfuellen. Darum zaehlt
     auch, ob wirklich verschiedene Woerter dastehen. */
  const woerter = t => [...new Set(t.toLowerCase().match(/[a-zäöüß]{3,}/g) || [])];
  const upd = () => {
    const t = ta.value.trim(), n = t.length, w = woerter(t).length;
    btn.disabled = n < minLen || w < 12;
    len.textContent = n < minLen ? `Noch ${minLen - n} Zeichen, dann kannst du vergleichen.`
      : w < 12 ? `${n} Zeichen, aber erst ${w} verschiedene Wörter. Schreib in ganzen Sätzen.`
      : `${n} Zeichen, ${w} verschiedene Wörter.`;
  };
  ta.oninput = upd; upd();
  btn.onclick = () => {
    const txt = ta.value.trim();
    const st = A.store.rooms[S.def.id] ??= {};
    (st.texte ??= {})[id] = {t:txt, auftrag, wann:Date.now()}; A.save();
    /* Punkte nur noch fuer das, was sich ehrlich messen laesst: ein Punkt
       fuer eine eigene, ausgefuehrte Antwort. Die restlichen Punkte vergibt
       das Kind selbst, nachdem es seinen Text mit der Musterantwort
       verglichen hat, und die Lehrkraft korrigiert sie im Reiter "Texte".
       Vorher wurde nach Wortstaemmen gezaehlt: Ein Text, der das Gegenteil
       behauptete, bekam die volle Punktzahl und dazu ein Lob. */
    const ausgefuehrt = txt.length >= 160 && woerter(txt).length >= 20;
    /* Wie viele Kriterien im Text ueberhaupt vorkommen koennten: gezaehlt wird,
       ob ein laengeres Wort des Kriteriums im Text steht. Das bewertet den
       Inhalt nicht, es deckelt nur die Selbsteinschaetzung. */
    const klein0 = txt.toLowerCase();
    const belegt = (kriterien || []).filter(k =>
      (String(k).toLowerCase().match(/[a-zäöüß-]{6,}/g) || []).some(w => klein0.includes(w.slice(0, 6)))
    ).length;
    const grund = ausgefuehrt ? 1 : (txt.length >= minLen ? 1 : 0);
    const pkt = grund;
    S.score(id, pkt);
    ta.readOnly = true; btn.remove(); skip.remove();
    if(S.pflicht) S.pflicht(false);
    chk.innerHTML = `<div class="fb info"><span class="plus">+${pkt}</span>`
      + (ausgefuehrt ? 'Geschrieben und abgegeben. ' : 'Kurz, aber eigenständig. ')
      + 'Ob der Inhalt stimmt, siehst du gleich selbst — vergleiche deinen Text Satz für Satz mit der Musterantwort. '
      + 'Die übrigen Punkte vergibst du danach selbst; deine Lehrkraft liest den Text nach.</div>';
    chk.insertAdjacentHTML('beforeend', `<div class="musterbox"><b>So könnte eine gute Antwort aussehen</b><p>${muster}</p></div>
      <p class="okrit"><b>Vergleiche ehrlich: Was steht auch in deinem Text?</b></p>
      <div class="krits">${kriterien.map((k,i)=>`<label class="krit"><input type="checkbox" data-i="${i}"><span>${k}</span></label>`).join('')}</div>
      <div class="fbx"></div>
      <p class="small muted">Setz nur Haken, die wirklich in deinem Text stehen. Jeder ehrliche Haken bringt einen Punkt. Deine Lehrkraft liest den Text nach: Er steht auf diesem iPad unter Lehrkraft → Texte.</p>`);
    const fbx = chk.querySelector('.fbx');
    const zaehl = () => {
      const n = chk.querySelectorAll('input:checked').length;
      /* Selbsteingeschaetzte Punkte, auf max-1 gedeckelt und zusaetzlich auf
         die Zahl der Kriterien, deren Fachwoerter ueberhaupt im Text stehen.
         Vorher reichten zwoelf beliebige Woerter und drei Haken fuer die volle
         Punktzahl - die offenste Tuer der App. */
      const dazu = Math.min(Math.max(0, max - grund), n, belegt);
      S.score(id, Math.min(max, pkt + dazu));
      fbx.innerHTML = `<div class="fb ${n===kriterien.length?'ok':n?'info':'no'}">
        Davon stehen <b>${n} von ${kriterien.length}</b> in deinem Text${dazu?`, das sind <b>+${dazu}</b>`:''}.
        ${belegt < n ? 'Mehr Haken als Inhalt: Die übrigen findest du so in deinem Text nicht wieder. ' : ''}${n?'Das hast du selbst eingeschätzt — deine Lehrkraft liest den Text nach.':'Nimm dir die Musterantwort vor und vergleiche Satz für Satz. Daran siehst du am besten, was noch fehlt.'}</div>`;
    };
    chk.querySelectorAll('input').forEach(i=>i.onchange=zaehl);
  };
  return box;
};


/* ---------- Basis-Einstieg: Zuordnen mit Wortspeicher ----------
   Ein Stern. Stark strukturiert, Wortspeicher sichtbar, kein freies Schreiben.
   Steht am Anfang jeder Nacht und bereitet die Regelaufgabe vor. */
/* Starthilfe fuer Zuordnung, Lueckentext und Reihenfolge: ein Feld wird
   kostenlos vorgemacht. Bis Runde 6 gab es sie nur bei den Auswahlfragen -
   genau die Kinder, die den Wortspeicher nicht lesen koennen, standen bei den
   Grundformen ohne Ausweg da. */
A.startHilfe = (box, tun) => {
  const z = A.h(`<p class="hilfez"><button class="btn ghost sm" type="button">Starthilfe: ein Feld vormachen</button>
    <span class="small muted">kostet dich keinen Punkt</span></p>`);
  box.querySelector('.fbx').before(z);
  z.querySelector('button').onclick = () => { z.remove(); tun(); };
  return () => z.remove();
};

A.ordne = (S, el, {id, auftrag, paare, extra = [], fb}) => {
  if(A.schonBeantwortet(S, el, id)) return;
  const woerter = A.shuffle([...paare.map(p=>p[1]), ...extra]);
  const box = A.h(`<div class="task ordne">
    <div>${auftrag}</div>
    <p class="small muted">Erst das Wort antippen, dann die Zeile, in die es gehört. Ziehen geht nicht.</p>
    <div class="speicher" role="group" aria-label="Wortspeicher">${woerter.map(w=>`<button class="wchip" type="button" data-w="${A.esc(w)}">${A.esc(w)}</button>`).join('')}</div>
    <div class="zeilen">${paare.map((p,i)=>`<div class="zeile" data-i="${i}">
      <span class="zl">${p[0]}</span><button class="zslot" type="button" data-i="${i}">Wort hier antippen</button></div>`).join('')}</div>
    <div class="fbx"></div></div>`);
  el.append(box);
  let gewaehlt = null, fehler = 0;
  const chips = [...box.querySelectorAll('.wchip')], slots = [...box.querySelectorAll('.zslot')];
  if(A.TESTLAUF) slots.forEach((sl,i)=>{ sl.dataset.soll = paare[i][1]; });
  const fbx = box.querySelector('.fbx');
  chips.forEach(c => c.onclick = () => {
    if(c.classList.contains('weg')) return;
    chips.forEach(x=>x.classList.remove('an'));
    c.classList.add('an'); gewaehlt = c;
  });
  const fertig = () => slots.every(s=>s.classList.contains('voll'));
  slots.forEach(sl => sl.onclick = () => {
    if(sl.classList.contains('voll')) return;
    if(!gewaehlt){ A.hinweis('Tippe zuerst ein Wort oben an.'); return; }
    const w = gewaehlt.dataset.w, i = +sl.dataset.i;
    if(w === paare[i][1]){
      sl.textContent = w; sl.classList.add('voll','ok');
      gewaehlt.classList.add('weg'); gewaehlt.classList.remove('an'); gewaehlt = null;
      A.ton.plus();
      if(fertig()){
        /* Wer wild alles auf alles legt, bekommt nichts: sonst war das
           Durchprobieren ein sicherer Punkt. */
        const pkt = fehler===0 ? 2 : fehler<=paare.length ? 1 : 0;
        S.score(id, pkt);
        fbx.innerHTML = `<div class="fb ok">${fehler===0 ? 'Alles richtig zugeordnet.' : fehler<=paare.length ? 'Jetzt stimmt alles.' : 'Jetzt stimmt alles. Dahin gekommen bist du übers Probieren, darum zählt es nicht für die Punkte — die Zuordnung selbst kannst du jetzt trotzdem.'} ${fb||''}</div>`
          + A.wortZeile(paare.map(p=>p[1]));
        A.ton.gut(); S.pflicht && S.pflicht(false);
      }
    } else {
      fehler++; A.ton.schlecht();
      sl.classList.add('nope'); setTimeout(()=>sl.classList.remove('nope'), 500);
      fbx.innerHTML = `<div class="fb no">Das passt hier nicht. Lies die Zeile noch einmal.</div>`;
    }
  });
  const hilfeWeg = A.startHilfe(box, () => {
    const sl = slots.find(x => !x.classList.contains('voll'));
    if(!sl) return;
    const i = +sl.dataset.i, w = paare[i][1];
    const chip = chips.find(c => c.dataset.w === w && !c.classList.contains('weg'));
    sl.textContent = w; sl.classList.add('voll','ok');
    if(chip){ chip.classList.add('weg'); chip.classList.remove('an'); }
    if(gewaehlt === chip) gewaehlt = null;
    fbx.innerHTML = '<div class="fb info">Eins ist vorgemacht. Die übrigen findest du jetzt selbst.</div>';
    if(fertig()){ S.score(id, 1); A.ton.gut(); S.pflicht && S.pflicht(false); }
  });
  slots.forEach(sl => sl.addEventListener('click', () => { if(fertig()) hilfeWeg(); }));
  S.pflicht && S.pflicht(true);
  return box;
};

/* Zweite Grundform fuer das Basis-Niveau: Lueckentext. Dieselbe Sache wie
   A.ordne, aber als zusammenhaengender Text statt als Zeilenliste - damit
   nicht alle sechzehn Naechte mit derselben Aufgabe beginnen.
   satz: Text mit ___ an den Luecken. loesungen: die Woerter in der Reihenfolge
   der Luecken. extra: zusaetzliche falsche Woerter im Speicher. */
/* Ein geloestes Wort wird anklickbar, wenn es im Wortspeicher erklaert ist.
   Sonst steht die Erklaerung zwar in A.words, ist aber nirgends zu erreichen -
   und das trifft genau die Woerter, die als Loesung verlangt werden. */
A.wortZeile = woerter => {
  const erklaert = woerter.filter(w => A.words[w]);
  return erklaert.length
    ? `<p class="wzeile"><span>Nachschlagen</span>${erklaert.map(w=>A.w(w)).join('')}</p>`
    : '';
};

A.luecke = (S, el, {id, auftrag, satz, loesungen, extra = [], fb}) => {
  if(A.schonBeantwortet(S, el, id)) return;
  const woerter = A.shuffle([...loesungen, ...extra]);
  let k = 0;
  const text = A.esc(satz).replace(/___/g, () => `<button class="lslot" type="button" data-i="${k++}">____</button>`);
  const box = A.h(`<div class="task luecke">
    <div>${auftrag}</div>
    <div class="speicher" role="group" aria-label="Wortspeicher">${woerter.map(w=>`<button class="wchip" type="button" data-w="${A.esc(w)}">${A.esc(w)}</button>`).join('')}</div>
    <p class="ltext">${text}</p>
    <div class="fbx"></div></div>`);
  el.append(box);
  let gewaehlt = null, fehler = 0;
  const chips = [...box.querySelectorAll('.wchip')], slots = [...box.querySelectorAll('.lslot')];
  if(A.TESTLAUF) slots.forEach((sl,i)=>{ sl.dataset.soll = loesungen[i]; });
  const fbx = box.querySelector('.fbx');
  chips.forEach(c => c.onclick = () => {
    if(c.classList.contains('weg')) return;
    chips.forEach(x=>x.classList.remove('an')); c.classList.add('an'); gewaehlt = c;
  });
  const fertig = () => slots.every(s=>s.classList.contains('voll'));
  slots.forEach(sl => sl.onclick = () => {
    if(sl.classList.contains('voll')) return;
    if(!gewaehlt){ A.hinweis('Tippe zuerst ein Wort oben an.'); return; }
    const w = gewaehlt.dataset.w, i = +sl.dataset.i;
    if(w === loesungen[i]){
      sl.textContent = w; sl.classList.add('voll','ok');
      gewaehlt.classList.add('weg'); gewaehlt.classList.remove('an'); gewaehlt = null;
      A.ton.plus();
      if(fertig()){
        const pkt = fehler===0 ? 2 : fehler<=loesungen.length ? 1 : 0;
        S.score(id, pkt);
        fbx.innerHTML = `<div class="fb ok">${fehler===0 ? 'Jedes Wort sitzt.' : fehler<=loesungen.length ? 'Jetzt stimmt der Text.' : 'Jetzt stimmt der Text. Gefunden hast du ihn übers Probieren, darum zählt er nicht für die Punkte. Lies ihn einmal ganz, dann sitzt er.'} ${fb||''}</div>`
          + A.wortZeile(loesungen);
        A.ton.gut(); S.pflicht && S.pflicht(false);
      }
    } else {
      fehler++; A.ton.schlecht();
      sl.classList.add('nope'); setTimeout(()=>sl.classList.remove('nope'), 500);
      fbx.innerHTML = `<div class="fb no">Das Wort passt hier nicht. Lies den Satz noch einmal ganz.</div>`;
    }
  });
  const hilfeWeg2 = A.startHilfe(box, () => {
    const sl = slots.find(x => !x.classList.contains('voll'));
    if(!sl) return;
    const i = +sl.dataset.i, w = loesungen[i];
    const chip = chips.find(c => c.dataset.w === w && !c.classList.contains('weg'));
    sl.textContent = w; sl.classList.add('voll','ok');
    if(chip){ chip.classList.add('weg'); chip.classList.remove('an'); }
    if(gewaehlt === chip) gewaehlt = null;
    fbx.innerHTML = '<div class="fb info">Ein Wort ist vorgemacht. Lies den Satz damit noch einmal.</div>';
    if(fertig()){ S.score(id, 1); A.ton.gut(); S.pflicht && S.pflicht(false); }
  });
  slots.forEach(sl => sl.addEventListener('click', () => { if(fertig()) hilfeWeg2(); }));
  S.pflicht && S.pflicht(true);
  return box;
};

/* Dritte Grundform: Reihenfolge antippen. schritte in der richtigen
   Reihenfolge uebergeben, angezeigt wird gemischt. */
A.kette = (S, el, {id, auftrag, schritte, woerter = [], fb}) => {
  if(A.schonBeantwortet(S, el, id)) return;
  const misch = A.shuffle(schritte.map((t,i)=>({t, i})));
  const box = A.h(`<div class="task kette">
    <div>${auftrag}</div>
    <div class="kkarten">${misch.map(m=>`<button class="kkarte" type="button" data-i="${m.i}">${m.t}</button>`).join('')}</div>
    <ol class="kfolge"></ol>
    <div class="fbx"></div></div>`);
  el.append(box);
  let naechste = 0, fehler = 0;
  const fbx = box.querySelector('.fbx'), folge = box.querySelector('.kfolge');
  const karten = [...box.querySelectorAll('.kkarte')];
  if(A.TESTLAUF) karten.forEach(k=>{ k.dataset.soll = k.dataset.i; });
  karten.forEach(k => k.onclick = () => {
    if(k.disabled) return;
    if(+k.dataset.i === naechste){
      k.disabled = true; k.classList.add('weg');
      folge.insertAdjacentHTML('beforeend', `<li>${k.innerHTML}</li>`);
      naechste++; A.ton.plus();
      if(naechste === schritte.length){
        const pkt = fehler===0 ? 2 : fehler<=schritte.length ? 1 : 0;
        S.score(id, pkt);
        fbx.innerHTML = `<div class="fb ok">${fehler===0 ? 'Die Reihenfolge stimmt von Anfang bis Ende.' : fehler<=schritte.length ? 'Jetzt stimmt die Reihenfolge.' : 'Jetzt stimmt die Reihenfolge. Übers Probieren gefunden zählt nicht für die Punkte — lies sie einmal von oben nach unten, dann hast du sie.'} ${fb||''}</div>`
          + A.wortZeile(woerter);
        A.ton.gut(); S.pflicht && S.pflicht(false);
      } else {
        fbx.innerHTML = `<div class="fb info">Und was kommt danach?</div>`;
      }
    } else {
      fehler++; A.ton.schlecht();
      k.classList.add('nope'); setTimeout(()=>k.classList.remove('nope'), 500);
      fbx.innerHTML = `<div class="fb no">Noch nicht dran. Überleg, was davor passieren muss.</div>`;
    }
  });
  const hilfeWeg3 = A.startHilfe(box, () => {
    const k = karten.find(x => +x.dataset.i === naechste && !x.disabled);
    if(k){ fbx.innerHTML = '<div class="fb info">Diese Karte kommt als nächste. Ab hier machst du weiter.</div>';
      k.classList.add('tipp'); k.scrollIntoView({block:'nearest'}); }
  });
  karten.forEach(k => k.addEventListener('click', () => { if(naechste === schritte.length) hilfeWeg3(); }));
  S.pflicht && S.pflicht(true);
  return box;
};

/* Profi-Runde: der zweite Durchgang einer Nacht, ohne Tastatur.
   Fuenf kurze Fragen aus genau dieser Nacht, eine nach der anderen, mit
   Serienzaehler und Zeitbalken. Vorher bestand Teil 2 in zehn von sechzehn
   Naechten nur aus einem Schreibfeld - zwei Tipps, und der Teil war durch. */
A.profi = (S, el, {id, lesson, anzahl = 5, versuch = null}) => {
  /* Die Zahl der Versuche steht im Speicher, nicht in der Sitzung. Sonst
     reichte es, die Nacht neu zu oeffnen, um den Abzug loszuwerden - der
     ehrliche Weg ueber "Noch einmal" war der teurere. */
  const vKey = (A.store.profiVersuche ??= {});
  if(versuch === null) versuch = (vKey[S.def.id] || 0) + 1;
  vKey[S.def.id] = versuch; A.save();
  const n = lesson ?? S.def.lesson;
  /* Aus dieser Nacht und aus allen fruehreren. Vorher kamen die fuenf Fragen
     aus einem Vorrat von sechs bis acht - nach einem Durchgang kannte man
     fast alle. Die aelteren Fragen sind ausserdem genau die Wiederholung,
     die eine Reihe ueber sechzehn Stunden braucht. */
  const eigene = (A.POOL || []).filter(f => f.l === n);
  const frueher = (A.POOL || []).filter(f => f.l < n);
  if(!eigene.length){ el.innerHTML = '<p class="small muted">Für diese Nacht gibt es keine Profi-Runde.</p>'; return null; }
  const ausEigenen = Math.min(eigene.length, Math.max(3, anzahl - 2));
  const fragen = A.shuffle(A.shuffle(eigene.slice()).slice(0, ausEigenen)
    .concat(A.shuffle(frueher.slice()).slice(0, Math.max(0, anzahl - ausEigenen))));
  const box = A.h(`<div class="task profi">
    <div class="pfkopf"><span class="pfz">Frage <b>1</b> von ${fragen.length}</span>
      <span class="pfserie"></span><span class="pfpts">Tempo-Punkte <b>0</b></span></div>
    <div class="pfbar"><i></i></div>
    <div class="pffrage"></div>
    <div class="opts col pfopts"></div>
    <div class="pffb"></div></div>`);
  el.append(box);
  const zEl = box.querySelector('.pfz b'), sEl = box.querySelector('.pfserie'),
        pEl = box.querySelector('.pfpts b'), bar = box.querySelector('.pfbar i'),
        fEl = box.querySelector('.pffrage'), oEl = box.querySelector('.pfopts'),
        fbEl = box.querySelector('.pffb');
  let i = 0, richtig = 0, serie = 0, beste = 0, tempo = 0, start = 0, raf = 0;
  const falsch = [];
  const ZEIT = 20000;
  if(S.pflicht) S.pflicht(true);

  let abgelaufen = false, zeitAus = null;
  const stoppUhr = () => { cancelAnimationFrame(raf); raf = 0; };
  const uhr = () => {
    const rest = Math.max(0, 1 - (performance.now() - start) / ZEIT);
    bar.style.width = (rest * 100) + '%';
    bar.classList.toggle('knapp', rest < .3);
    if(rest > 0) raf = requestAnimationFrame(uhr);
    else if(!abgelaufen){ abgelaufen = true; zeitAus && zeitAus(); }
  };
  S.cleanup.push(stoppUhr);

  const zeige = () => {
    if(i >= fragen.length) return ende();
    const f = fragen[i];
    zEl.textContent = i + 1;
    sEl.textContent = serie >= 2 ? '🔥 ' + serie + ' in Folge' : '';
    fEl.innerHTML = `<b>${A.esc(f.q)}</b>`;
    fbEl.innerHTML = '';
    oEl.innerHTML = '';
    const opts = A.shuffle(f.o.map((t, k) => ({t, ok: k === 0})));
    start = performance.now(); stoppUhr(); abgelaufen = false;
    /* Laeuft die Zeit ab, zaehlt die Frage als nicht beantwortet. Vorher lief
       der Balken auf null und es passierte nichts. */
    zeitAus = () => {
      if(!oEl.querySelector('button:not(:disabled)')) return;
      oEl.querySelectorAll('button').forEach(x => x.disabled = true);
      serie = 0; falsch.push(f); A.ton.schlecht();
      fbEl.innerHTML = '<div class="fb no">Zeit abgelaufen. Diese Frage zählt als nicht beantwortet.</div>';
      const w = A.h('<button class="btn sm" type="button" style="margin-top:10px">' + (i + 1 < fragen.length ? 'Nächste Frage' : 'Runde beenden') + '</button>');
      w.onclick = () => { i++; zeige(); };
      fbEl.append(w);
    };
    uhr();
    opts.forEach(op => {
      const b = A.h(`<button class="chip">${A.esc(op.t)}</button>`);
      if(A.TESTLAUF) b.dataset.ok = op.ok ? '1' : '';
      b.onclick = () => {
        if(b.disabled) return;
        stoppUhr();
        const schnell = performance.now() - start < ZEIT;
        oEl.querySelectorAll('button').forEach(x => x.disabled = true);
        if(op.ok){
          richtig++; serie++; if(serie > beste) beste = serie;
          const bonus = (schnell ? 1 : 0) + (serie >= 3 ? 1 : 0);
          tempo += 1 + bonus; pEl.textContent = tempo;
          b.classList.add('right'); A.ton.plus();
          fbEl.innerHTML = `<div class="fb ok"><span class="plus">+${1 + bonus}</span>${A.esc(f.w || 'Richtig.')}${serie>=3?' <b>Serie!</b>':''}</div>`;
        } else {
          /* Die richtige Antwort wird in der Runde nicht gezeigt. Sonst kennt
             man nach einem Durchgang alle Loesungen und holt sich im zweiten
             die volle Punktzahl. Am Ende der Runde steht alles zusammen. */
          serie = 0; b.classList.add('wrong'); A.ton.schlecht();
          falsch.push(f);
          const rb = [...oEl.children].find((x, k2) => opts[k2].ok);
          rb && rb.classList.add('right');
          /* Die Begruendung kommt sofort - hier liest ein Kind sie am ehesten.
             Gegen das Abschreiben im zweiten Durchgang hilft nicht das
             Verschweigen, sondern der Abzug, der geraeteweit gezaehlt wird. */
          fbEl.innerHTML = `<div class="fb no">Richtig ist: <b>${A.esc(f.o[0])}</b>${f.w ? '<br>' + A.esc(f.w) : ''}</div>`;
        }
        const w = A.h('<button class="btn sm" type="button" style="margin-top:10px">' + (i + 1 < fragen.length ? 'Nächste Frage' : 'Runde beenden') + '</button>');
        w.onclick = () => { i++; zeige(); };
        fbEl.append(w);
      };
      oEl.append(b);
    });
  };

  const ende = () => {
    stoppUhr();
    bar.parentNode.style.display = 'none';
    let pkt = richtig >= fragen.length ? 3 : richtig >= fragen.length - 1 ? 2 : richtig >= Math.ceil(fragen.length/2) ? 1 : 0;
    /* Jeder weitere Versuch zaehlt einen Punkt weniger. Sonst ist die volle
       Punktzahl nur eine Frage der Wiederholungen. */
    if(versuch > 1 && pkt > 0) pkt = Math.max(0, pkt - (versuch - 1));
    S.score(id, pkt);
    if(S.pflicht) S.pflicht(false);
    /* Bestmarke bleibt auf dem Geraet stehen: ein Grund, eine Nacht ein
       zweites Mal zu spielen. */
    const key = S.def.id;
    const alt = (A.store.profiBest ??= {})[key] || 0;
    const neuRekord = tempo > alt;
    if(neuRekord){ A.store.profiBest[key] = tempo; A.save(); }
    fEl.innerHTML = '';
    oEl.innerHTML = '';
    fbEl.innerHTML = `<div class="fb ${pkt>=2?'ok':'info'}"><span class="plus">+${pkt}</span>
      <b>${richtig} von ${fragen.length}</b> richtig · ${tempo} Tempo-Punkte${beste>=3?' · längste Serie 🔥 '+beste:''}.
      ${neuRekord ? 'Das ist deine neue Bestmarke für diese Nacht.' : 'Deine Bestmarke für diese Nacht: ' + alt + '.'}</div>`;
    if(falsch.length) fbEl.insertAdjacentHTML('beforeend',
      '<div class="pfloes"><b>Das waren die richtigen Antworten</b>'
      + falsch.map(f => `<p><i>${A.esc(f.q)}</i><br>${A.esc(f.o[0])}${f.w ? ' — ' + A.esc(f.w) : ''}</p>`).join('')
      + '</div>');
    const nochmal = A.h('<button class="btn ghost sm" type="button" style="margin-top:10px">Noch einmal — dann zählt ein Punkt weniger</button>');
    nochmal.onclick = () => { box.remove(); A.profi(S, el, {id, lesson, anzahl, versuch: versuch + 1}); };
    fbEl.append(nochmal);
  };

  zeige();
  return box;
};

A.tip = (S, el, html) => { const d=A.h(`<details class="tip"><summary>Tipp anzeigen</summary><div>${html}</div></details>`); d.addEventListener('toggle',()=>{ if(d.open && !d.dataset.c){ d.dataset.c=1; S.hint(); } }); el.append(d); return d; };

/* Azubi-Karte am Ende jedes Falls */
A.azubi = (S, el, {id, kunde, opts, arzt}) => {
  if(A.schonBeantwortet(S, el, id)) return;
  const c = A.h(`<div class="azubi"><h3>Azubi-Karte: Was sagen wir?</h3><p>${kunde}</p></div>`);
  el.append(c);
  A.choice(S, c, {id, q:'<b>Wähle die beste Antwort.</b>', opts});
  if(arzt) c.append(A.h(`<p class="small" style="margin-top:10px"><b>Wann zum Arzt?</b> ${arzt}</p>`));
  c.append(A.h(A.EMERG));
  return c;
};

/* ---------- App-Rahmen ---------- */
A.app = () => A.$('#app');
A.who = () => A.store.nick ? A.store.nick + (A.store.platz ? ` · Platz ${A.store.platz}` : '')
  : (A.store.platz ? `Platz ${A.store.platz}` : 'ohne Spitznamen');

A.go = (hash) => { if(location.hash!=='#'+hash) location.hash = hash; else A.route(); };
A.route = () => {
  A.$$('.modal').forEach(m=>m.remove());
  A.current?.cleanup.forEach(f=>{ try{f()}catch(e){} });
  A.current = null;
  const h = location.hash.slice(1);
  const r = A.roomById(h);
  if(r && A.isOpen(r)) return A.openRoom(r);
  if(h==='lehrkraft') return A.Teacher.open();
  if(h==='quiz') return A.Quiz.open();
  A.hub();
};
window.addEventListener('hashchange', () => A.route());

/* 0 = zu, 1 = nur Teil 1 offen, 2 = alle Teile offen */
A.openParts = r => {
  if(A.store.unlocked[r.id]) return 2;          // mit dem Code bekommt man immer alles
  const v = A.store.release?.[r.id];
  if(v !== undefined) return A.clamp(v,0,2);
  if(!A.store.codesOn || A.store.allOpen) return 2;
  return (A.store.unlocked[r.id] || r.free) ? 2 : 0;
};
A.isOpen = r => A.openParts(r) > 0;
A.partOpen = (r, no) => A.openParts(r) >= no;

/* ---------- Startseite / Apotheke ---------- */
/* Zeichen und Farbe je Station, damit man sie am Bild auseinanderhaelt */
A.SIGN = {
  band:['\u{1FA79}','#f06a4a'], reise:['\u{1F680}','#ffb03a'], formen:['\u{1F48A}','#8f7bff'], tee:['\u{1F375}','#49c98a'],
  menge:['\u2696\uFE0F','#ffd166'], schloss:['\u{1F511}','#59b6ff'], wespe:['\u{1F41D}','#ff9d2e'], fingerhut:['\u{1F33F}','#5ad1a0'],
  glas:['\u{1F95B}','#7fc4ff'], zahn:['\u{1F9B7}','#9ad7ff'], keim:['\u{1F9A0}','#ff6f91'], zucker:['\u{1F36C}','#ff8ec4'],
  koffein:['\u2615','#c99a6b'], fake:['\u{1F6D2}','#ff5f5f'], amt:['\u{1F3DB}\uFE0F','#9fb4d8'], haus:['\u{1F9F0}','#ffc24a'],
  schicht:['\u{1F319}','#ffd166']
};
A.signOf = r => A.SIGN[r.id] || ['\u2726', '#9fb4d8'];

/* Vier Ziffern vor dem Lehrerbereich. Dahinter liegen alle Stationscodes im
   Klartext und die freien Texte aller Kinder, die dieses iPad benutzt haben. */
A.LEHRERWORT = 'NACHTDIENST';   // steht in der LIESMICH, nicht im Spiel
A.lehrerTor = () => {
  const soll = A.store.lehrerPin;
  if(!soll){
    /* Beim ersten Mal reicht nicht, einfach eine Zahl zu setzen: sonst sperrt
       das erste Kind, das den Knopf findet, die Lehrkraft vom Geraet aus.
       Darum zuerst das Lehrerwort, das nur in der LIESMICH steht. */
    const m = A.modal(`<h3>Lehrerbereich einrichten</h3>
      <p>Auf diesem iPad ist der Lehrerbereich noch nicht eingerichtet. Gib das <b>Lehrerwort</b> ein
        (es steht in der LIESMICH, Abschnitt „Lehrerbereich") und leg danach eine vierstellige Zahl fest.
        Ohne sie kommt niemand mehr hier hinein — auch du nicht, also merk sie dir.</p>
      <input type="text" id="lw" autocapitalize="characters" autocomplete="off" placeholder="Lehrerwort">
      <input type="tel" id="lp" inputmode="numeric" maxlength="4" placeholder="Vierstellige Zahl, z. B. 2605">
      <div id="lpFb"></div>
      <div class="nav"><button class="btn ghost" data-close>Abbrechen</button><button class="btn" id="lpOk">Festlegen</button></div>`);
    const ok = () => { const v = m.querySelector('#lp').value.trim();
      const w = m.querySelector('#lw').value.trim().toUpperCase().replace(/[^A-ZÄÖÜ]/g,'');
      if(w !== A.LEHRERWORT) return m.querySelector('#lpFb').innerHTML = '<div class="fb no">Das Lehrerwort stimmt nicht.</div>';
      if(!/^\d{4}$/.test(v)) return m.querySelector('#lpFb').innerHTML = '<div class="fb no">Genau vier Ziffern.</div>';
      A.store.lehrerPin = v; A.save(); m.remove(); A.go('lehrkraft'); };
    m.querySelector('#lpOk').onclick = ok;
    m.querySelector('#lp').onkeydown = e => e.key==='Enter' && ok();
    m.querySelector('#lw').focus();
    return;
  }
  const m = A.modal(`<h3>Lehrerbereich</h3><p>Deine vierstellige Zahl.</p>
    <input type="tel" id="lp" inputmode="numeric" maxlength="4" autocomplete="off">
    <div id="lpFb"></div>
    <div class="nav"><button class="btn ghost" data-close>Zurück</button><button class="btn" id="lpOk">Öffnen</button></div>`);
  const ok = () => { if(m.querySelector('#lp').value.trim() === soll){ m.remove(); A.go('lehrkraft'); }
    else m.querySelector('#lpFb').innerHTML = '<div class="fb no">Stimmt nicht.</div>'; };
  m.querySelector('#lpOk').onclick = ok;
  m.querySelector('#lp').onkeydown = e => e.key==='Enter' && ok();
  m.querySelector('#lp').focus();
};

A.hub = () => {
  window.scrollTo(0,0);
  const st = A.store;
  /* Gezaehlt werden nur die Naechte der Reihe, nicht Schicht und Minute. */
  const naechte = A.rooms.filter(r=>typeof r.lesson==='number');
  const got = naechte.filter(r=>st.rooms[r.id]?.stars>0).length;
  const stars = naechte.reduce((n,r)=>n+(st.rooms[r.id]?.stars||0), 0);
  const maxStars = naechte.length*3;
  A.app().innerHTML = `
  <header class="top"><span class="sign" aria-hidden="true">A</span><span class="title">Nachtdienst</span><span class="who">${A.esc(A.who())}</span>
    <button class="btn ghost sm" id="bTon" title="Ton an oder aus">${A.store.ton===false?'🔇':'🔊'}</button>
    <button class="btn ghost sm" id="bPlatz">Name ändern</button></header>
  <section class="hero">
    <img class="heroimg" src="bilder/apotheke-nacht.jpg" alt="" loading="eager">
    <canvas class="heroc" aria-hidden="true"></canvas>
    <div class="hero-in">
      <span class="badge">Apotheke am Markt · Notdienst 20:00 – 8:00 Uhr</span>
      <h1>Nachtdienst<br>in der Apotheke</h1>
      <p class="lead">2 Uhr nachts, es klingelt am Notdienstfenster. Du bist Azubi. Finde heraus, was das Medikament im Körper macht — bevor du antwortest.</p>
      <div class="row hero-row"><button class="btn big gold" id="bStart">${got? 'Weiter im Dienst':'Dienst beginnen'}</button>
        <button class="btn ghost" id="bSchicht">Wiederholung</button></div>
    </div>
  </section>
  <div class="wrap">
    <div class="card-id"><div class="pic">${st.platz? A.esc(st.platz) : (A.who()[0]||'?').toUpperCase()}</div>
      <div style="flex:1"><b>Azubi-Ausweis</b> · ${A.esc(A.who())} · ${got} von ${naechte.length} Nächten · ${stars} von ${maxStars} Sternen${(()=>{
        /* Tempo-Punkte aus den Profi-Runden: etwas, das ueber die einzelne
           Stunde hinaus stehen bleibt und sich verbessern laesst. */
        const bm = st.profiBest || {}; const n = Object.keys(bm).length;
        const summe = Object.values(bm).reduce((x,y)=>x+y,0);
        return n ? ` · <b>${summe}</b> Tempo-Punkte aus ${n} Profi-Runde${n>1?'n':''}` : '';
      })()}
      <div class="stamps">${A.rooms.map(r=>`<span class="stamp ${st.rooms[r.id]?.stars?'got':''}" title="${A.esc(r.name)}">${typeof r.lesson==='number'?r.lesson:'★'}</span>`).join('')}</div></div></div>
    <div class="section-h"><h2>Das Nachtbuch</h2><span class="small" style="color:var(--dim)">Jede Nacht ein Fall. Die Zahl ist die Nummer der Nacht.</span></div>
    <p class="small muted" style="margin:-6px 0 14px">Die erste Nacht habt ihr im Unterricht besprochen, ohne iPad. Deshalb geht es hier bei Nacht 2 los.</p>
    <div class="rooms">${A.rooms.map(r=>{ const op=A.openParts(r), s=st.rooms[r.id]?.stars||0;
      const two = r.parts.length>1, pstate = two ? (op===1?'nur Teil 1':op>=2?'beide Teile':'') : '';
      const sg = A.signOf(r);
      return `<button class="room ${op?'':'locked'} ${s?'done':''}" data-room="${r.id}" style="--acc:${sg[1]}">
        ${A.picOf(r)?`<img class="rpic" src="${A.picOf(r)}" alt="" loading="lazy"><span class="rveil"></span>`:'<span class="glow" aria-hidden="true"></span>'}
        <span class="rhead"><span class="ico" aria-hidden="true">${sg[0]}</span><span class="no">${typeof r.lesson==='number'?'Nacht '+r.lesson:'Extra'}${pstate?' · '+pstate:''}</span></span>
        <span class="nm">${A.esc(r.name)}</span><span class="q">${A.esc(r.q)}</span>
        <span class="st"><span class="stars">${[1,2,3].map(i=>`<span class="${i<=s?'':'off'}">★</span>`).join('')}</span><span>${op?'öffnen':'Code nötig'}</span></span></button>`; }).join('')}</div>
    ${got ? `<p style="margin-top:18px"><button class="btn ghost" id="bZeugnis">Dienstzeugnis ansehen</button>
      <span class="small muted">Dein Stand über die ganze Reihe.</span></p>` : ''}
    <p style="margin-top:30px"><button class="btn ghost sm" id="bTeacher" title="gedrückt halten">Lehrkraft</button> <button class="btn ghost sm" id="bQuiz">Quiz-Show für den Beamer</button></p>
    <p class="small" style="color:var(--dim)">Diese App fragt keinen echten Namen ab. Ohne Klassenraum bleibt alles auf diesem Gerät.</p>
  </div>`;
  A.heroCanvas(A.$('.heroc'));
  A.$('#bPlatz').onclick = () => A.askPlatz();
  A.$('#bTon').onclick = e => { A.ton.schalte(A.store.ton === false); e.target.textContent = A.store.ton===false?'🔇':'🔊'; if(A.store.ton!==false) A.ton.gut(); };
  A.$('#bStart').onclick = () => { const n = A.rooms.find(r=>A.isOpen(r) && !(st.rooms[r.id]?.stars)) || A.rooms[0]; A.tryRoom(n); };
  A.$('#bSchicht').onclick = () => A.tryRoom(A.roomById('schicht'));
  /* Gedrückt halten statt antippen: ein Kind, das neugierig herumtippt,
     landet nicht versehentlich bei allen Stationscodes im Klartext. */
  (() => { const b = A.$('#bTeacher'); let t = null, lang = false;
    const los = () => { lang = false; clearTimeout(t); t = setTimeout(()=>{ lang = true; A.ton.plus(); A.lehrerTor(); }, 1100); };
    const stop = () => clearTimeout(t);
    b.addEventListener('pointerdown', los); ['pointerup','pointerleave','pointercancel'].forEach(e=>b.addEventListener(e, stop));
    b.onclick = ev => { ev.preventDefault(); if(!lang) A.hinweis('Zum Öffnen den Knopf gedrückt halten.'); };
  })();
  A.$('#bQuiz').onclick = () => A.go('quiz');
  const bz = A.$('#bZeugnis'); bz && (bz.onclick = () => A.dienstschluss());
  A.$$('[data-room]').forEach(b => b.onclick = () => A.tryRoom(A.roomById(b.dataset.room)));
  if(!st.nick && !st.askedPlatz){ st.askedPlatz=1; A.save(); A.askPlatz(); }
};

/* Der Kopf der Startseite: treibende Wirkstoff-Teilchen. Kostet fast nichts. */
A.heroCanvas = cv => {
  if(!cv) return;
  if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const g = cv.getContext('2d'); if(!g) return;
  let w = 0, h = 0, raf = 0, parts = [];
  const dpr = Math.min(window.devicePixelRatio||1, 2);
  const size = () => {
    w = cv.clientWidth; h = cv.clientHeight;
    cv.width = w*dpr; cv.height = h*dpr; g.setTransform(dpr,0,0,dpr,0,0);
    const n = Math.round(w*h/14000);
    parts = []; for(let i=0;i<n;i++) parts.push({
      x: Math.random()*w, y: Math.random()*h, r: 1+Math.random()*3.4,
      v: .12+Math.random()*.5, p: Math.random()*6.28, a: .12+Math.random()*.5 });
  };
  size();
  let t = 0, stop = false;
  const draw = () => {
    if(stop) return;
    raf = requestAnimationFrame(draw); t += .016;
    g.clearRect(0,0,w,h);
    g.globalCompositeOperation = 'lighter';
    for(const p of parts){
      p.x += p.v; p.y += Math.sin(t*.7+p.p)*.22;
      if(p.x > w+8){ p.x = -8; p.y = Math.random()*h; }
      const gr = g.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*6);
      gr.addColorStop(0,'rgba(255,198,110,'+p.a+')');
      gr.addColorStop(1,'rgba(255,170,60,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(p.x,p.y,p.r*6,0,6.3); g.fill();
    }
    g.globalCompositeOperation = 'source-over';
  };
  draw();
  const onRes = () => size();
  window.addEventListener('resize', onRes);
  const obs = new MutationObserver(() => { if(!document.body.contains(cv)){ stop = true; cancelAnimationFrame(raf); window.removeEventListener('resize', onRes); obs.disconnect(); } });
  obs.observe(A.app(), {childList:true, subtree:true});
};


/* Prüft einen Spitznamen. Gibt eine Fehlermeldung zurück oder null. */
A.nameFehler = n => {
  if(!n) return 'Gib dir zuerst einen Spitznamen.';
  if(!/^[A-Za-zÄÖÜäöüß0-9 .\-]{2,16}$/.test(n))
    return 'Zwei bis sechzehn Zeichen, nur Buchstaben, Zahlen, Punkt und Strich.';
  if(A.rude && A.rude(n)) return 'Das Wort geht hier nicht. Nimm ein anderes oder würfle dir eins.';
  if(/^(.)\1+$/.test(n.replace(/\s/g,''))) return 'Das ist kein Name. Denk dir einen aus.';
  return null;
};

A.askPlatz = () => {
  const m = A.modal(`<h2>Wie heißt du im Nachtdienst?</h2>
    <p>Denk dir einen <b>Spitznamen</b> aus. Der steht später über deinem Ergebniscode,
      damit deine Lehrkraft weiß, von wem er ist. <b>Bitte keinen echten Namen.</b></p>
    <label for="nk">Dein Spitzname</label>
    <input type="text" id="nk" maxlength="16" autocomplete="off" autocorrect="off"
      placeholder="zum Beispiel Nachteule" value="${A.esc(A.store.nick||A.store.online?.name||'')}">
    <button class="btn ghost sm" type="button" id="nkW" style="margin-top:8px">🎲 Würfel mir einen</button>
    <details class="tip" style="margin-top:12px"><summary>Ich habe auch eine Platznummer</summary>
      <p class="small">Nur falls deine Lehrkraft dir eine gegeben hat.</p>
      <input id="pz" type="number" inputmode="numeric" min="1" max="60" placeholder="zum Beispiel 7" value="${A.store.platz||''}">
    </details>
    ${A.store.nick ? `<details class="tip" style="margin-top:12px"><summary>Ich bin neu an diesem iPad</summary>
      <p class="small">Hier hat <b>${A.esc(A.store.nick)}</b> gespielt. Wenn du jemand anderes bist, kannst du den Stand löschen:
        Sterne, Punkte und geschriebene Texte sind dann weg. Ergebniscodes, die deine Lehrkraft schon hat, bleiben gültig.</p>
      <button class="btn ghost sm" type="button" id="nkNeu">Stand löschen und neu anfangen</button>
    </details>` : ''}
    <div id="nkFb"></div>
    <div class="nav"><button class="btn ghost" data-close>Später</button><button class="btn gold" id="pzOk">Das bin ich</button></div>`);
  m.querySelector('#nkNeu')?.addEventListener('click', () => {
    const w = m.querySelector('#nkNeu');
    if(w.dataset.sicher !== '1'){ w.dataset.sicher = '1'; w.textContent = 'Wirklich löschen? Noch einmal tippen.'; w.classList.add('warn'); return; }
    ['rooms','nick','platz','unlocked','seen','profiVersuche','release','online'].forEach(k => delete A.store[k]);
    A.store.rooms = {}; A.store.unlocked = {}; A.store.seen = {};
    A.save();
    m.querySelector('#nk').value = '';
    m.querySelector('#nkFb').innerHTML = '<div class="fb ok">Gelöscht. Gib dir jetzt deinen eigenen Spitznamen.</div>';
    w.closest('details').remove();
  });
  const fb = m.querySelector('#nkFb');
  /* Wer nicht lange überlegen will, würfelt. Das ist schneller als ein
     Provokationsversuch und nimmt der Sache die Bühne. */
  const W1 = ['Müde','Wach','Leise','Schnelle','Kalte','Letzte','Erste','Halbe','Stille','Krumme','Späte','Wilde'];
  const W2 = ['Nachteule','Schicht','Pipette','Theke','Tablette','Taschenlampe','Kanne','Flasche','Stunde','Schublade','Tür','Lampe'];
  m.querySelector('#nkW').onclick = () => {
    let n; do { n = W1[Math.floor(Math.random()*W1.length)] + W2[Math.floor(Math.random()*W2.length)]; }
    while (n.length > 16 || A.nameFehler(n));
    m.querySelector('#nk').value = n; fb.innerHTML = '';
  };
  const ok = () => {
    const n = m.querySelector('#nk').value.replace(/\s+/g,' ').trim().slice(0,16);
    const f = A.nameFehler(n);
    if(f){ fb.innerHTML = `<div class="fb no">${f}</div>`; m.querySelector('#nk').focus(); return; }
    const v = parseInt(m.querySelector('#pz').value,10);
    A.store.nick = n;
    if(v>=1 && v<=60) A.store.platz = v;
    A.save(); m.remove(); A.route();
  };
  m.querySelector('#pzOk').onclick = ok;
  m.querySelector('#nk').onkeydown = e => e.key==='Enter' && ok();
  setTimeout(()=>m.querySelector('#nk').focus(), 60);
};


A.tryRoom = r => {
  if(!r) return;
  if(A.isOpen(r)) return A.go(r.id);
  const m = A.modal(`<h2>${A.esc(r.name)}</h2><p>Diese Station öffnet deine Lehrkraft mit einem Code.</p><input id="cd" type="tel" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="Vierstelliger Code">
    <div class="nav"><button class="btn ghost" data-close>Zurück</button><button class="btn" id="cdOk">Öffnen</button></div><div id="cdFb"></div>`);
  const ok = () => { const v = m.querySelector('#cd').value.trim().toUpperCase();
    if(v===r.code){ A.store.unlocked[r.id]=1; A.save(); m.remove(); A.go(r.id); }
    else m.querySelector('#cdFb').innerHTML='<div class="fb no">Der Code stimmt nicht.</div>'; };
  m.querySelector('#cdOk').onclick = ok; m.querySelector('#cd').onkeydown = e => e.key==='Enter' && ok();
};

/* ---------- Raum öffnen ---------- */
A.openRoom = (r, partNo) => {
  window.scrollTo(0,0);
  A.$$('.modal').forEach(m=>m.remove());
  const open = A.openParts(r);
  if(r.parts.length>1 && !partNo){
    const done1 = A.store.rooms[r.id]?.parts?.[1];
    /* Ohne Umweg hinein: Teil 1, solange er nicht durch ist. Erst danach die Wahl. */
    if(open<2 || !done1) partNo = 1; else return A.partMenu(r);
  }
  const part = A.partOf(r, Math.min(partNo||1, open||1));
  const stand = A.store.rooms[r.id]?.lauf?.[part.no];
  if(stand && stand.i > 0 && !A.weiter){
    const wie = Object.values(stand.res||{}).reduce((n,v)=>n+v,0);
    const m = A.modal(`<h2>Du warst schon einmal hier</h2>
      <p>Zuletzt warst du bei <b>Schritt ${stand.i+1}</b> und hattest <b>${wie} ${wie===1?'Punkt':'Punkte'}</b>.</p>
      <div class="nav"><button class="btn ghost" id="wNeu">Von vorn</button>
        <button class="btn gold" id="wGo">Da weitermachen</button></div>`);
    m.querySelector('#wGo').onclick = () => { m.remove(); A.weiter = stand; A.openRoom(r, part.no); A.weiter = null; };
    m.querySelector('#wNeu').onclick = () => { m.remove();
      if(A.store.rooms[r.id]?.lauf) { delete A.store.rooms[r.id].lauf[part.no]; A.save(); }
      A.openRoom(r, part.no); };
    return;
  }
  const S = new A.Session(r, part); A.current = S; A._S = S;
  if(A.weiter) S.weiterAb(A.weiter);
  A.app().innerHTML = `
  <header class="top"><button class="btn ghost sm" id="bBack" aria-label="Zur Apotheke">‹ Apotheke</button>
    <span class="title">${typeof r.lesson==="number"?"Nacht "+r.lesson:"Extra"} · ${A.esc(r.name)}${r.parts.length>1?' · '+A.esc(part.name.split(' · ')[0]):''}</span><span class="who">${A.esc(A.who())}</span></header>
  <main class="roomview ${r.wide?'wide':''}"><section class="stage" id="stage"></section><aside class="panel" id="panel"></aside></main>`;
  A.$('#bBack').onclick = () => A.go('start');
  S.stage = A.$('#stage'); S.panel = A.$('#panel');
  r.setup && r.setup(S);
  A.step(S, A.weiter ? A.clamp(A.weiter.i, 0, S.steps.length-1) : 0);
};

/* ---------- Bilder: ein Motiv je Station ---------- */
A.PIC = { band:'band', reise:'apotheke-nacht', formen:'formen', tee:'tee', menge:'menge',
  schloss:'schloss', wespe:'wespe', fingerhut:'fingerhut', glas:'glas', zahn:'zahn',
  keim:'keim', zucker:'zucker', koffein:'koffein', fake:'fake', amt:'amt', haus:'haus',
  schicht:'apotheke-nacht', minute:'apotheke-nacht' };
A.picOf = r => A.PIC[r.id] ? 'bilder/' + A.PIC[r.id] + '.jpg' : '';
A.heroHTML = (r, titel, knopf) => {
  const src = A.picOf(r); if(!src) return '';
  return `<div class="herocard">
    <img src="${src}" alt="" loading="lazy">
    <span class="hcveil"></span>
    <div class="hcin">
      <p class="hck">${typeof r.lesson==="number"?"Nacht "+r.lesson:"Extra"} \u00b7 ${A.esc(r.name)}</p>
      <h2>${titel || A.esc(r.q)}</h2>
      ${knopf || ''}
    </div></div>`;
};


/* Jedes Fachwort aus dem Wortspeicher wird im Aufgabentext einmal anklickbar.
   Vorher waren von 24 erklaerten Begriffen nur 8 von Hand verlinkt - der Rest
   stand im Speicher und half niemandem. */
A.wortspeicher = (wurzel) => {
  if(!wurzel) return;
  const begriffe = Object.keys(A.words).sort((a,b)=>b.length-a.length);
  const schon = new Set();
  const walker = document.createTreeWalker(wurzel, NodeFilter.SHOW_TEXT, {
    acceptNode(n){
      if(!n.nodeValue || n.nodeValue.trim().length < 3) return NodeFilter.FILTER_REJECT;
      if(n.parentElement.closest('button, .word, .wchip, .zslot, .zl, .chip, input, textarea, .code, h1, h2, h3, svg')) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  const knoten = []; let k;
  while((k = walker.nextNode())) knoten.push(k);
  for(const n of knoten){
    for(const w of begriffe){
      if(schon.has(w)) continue;
      /* Deutsche Endungen mitnehmen: Nieren, resistente, Dosen zaehlen auch. */
      const re = new RegExp('(^|[^\\wäöüßÄÖÜ-])(' + w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&') + '(?:en|er|es|e|n|s)?)(?![\\wäöüßÄÖÜ-])');
      const m = re.exec(n.nodeValue);
      if(!m) continue;
      const vor = n.nodeValue.slice(0, m.index + m[1].length);
      const nach = n.nodeValue.slice(m.index + m[1].length + m[2].length);
      const b = document.createElement('button');
      b.className = 'word'; b.type = 'button'; b.dataset.word = w; b.textContent = m[2];
      const eltern = n.parentNode;
      const nachKnoten = document.createTextNode(nach);
      n.nodeValue = vor;
      eltern.insertBefore(nachKnoten, n.nextSibling);
      eltern.insertBefore(b, nachKnoten);
      schon.add(w);
      /* Der Rest des Satzes wird weiter durchsucht. Vorher brach die Schleife
         nach dem ersten Fachwort ab - in dichten Saetzen blieb alles danach
         unerklaert, also genau dort, wofuer die Funktion gebaut ist. */
      knoten.push(nachKnoten);
      break;
    }
  }
};

A.step = (S, i) => {
  const steps = S.steps;
  S.i = A.clamp(i, 0, steps.length-1);
  S.sichern();
  const st = steps[S.i];
  S.panel.innerHTML = `<div class="shead"><div class="steps">${steps.map((s,k)=>`<i class="${k<S.i?'done':k===S.i?'now':''}"></i>`).join('')}</div>
      <span class="spts">Punkte <b>${S.points()}</b> <i>von ${S.max()}</i></span></div>
    <h2>${st.lvl?`<span class="lvl">${'★'.repeat(st.lvl)}</span>`:''}${st.title}</h2><div class="body"></div>
    <div class="nav"><button class="btn ghost sm" id="sPrev" ${S.i===0?'disabled':''}>Zurück</button>${S.i<steps.length-1?`<button class="btn" id="sNext">Weiter</button>`:''}</div>`;
  const body = S.panel.querySelector('.body');
  const next = S.panel.querySelector('#sNext');
  S.next = () => A.step(S, S.i+1);
  /* Ein gesperrtes "Weiter" ohne Grund sieht aus wie ein Fehler.
     Deshalb steht daneben, was noch fehlt. */
  /* Zwei Sperren, die sich nicht gegenseitig aufheben: eine fuer Minispiele
     (S.lockNext) und eine, die zaehlt, wie viele bewertete Aufgaben auf dieser
     Seite noch offen sind (S.pflicht). Vorher liess sich jede Frage mit einem
     Tipp auf "Weiter" ueberspringen - ein ganzer Teil 2 mit zwei Tipps. */
  S.spielLock = false; S.lockGrund = ''; S.pflichtOffen = 0;
  const setzeLock = (on, grund) => {
    if(!next) return;
    next.disabled = on;
    let hin = S.panel.querySelector('.lockhint');
    if(on){
      if(!hin){ hin = A.h('<p class="lockhint"></p>'); next.parentNode.insertBefore(hin, next); }
      hin.textContent = grund;
    } else if(hin) hin.remove();
  };
  /* Dritte Sperre: Aufgaben, die ein Raum selbst gebaut hat. Die rufen weder
     S.pflicht noch S.lockNext, und damit liessen sich in elf von sechzehn
     Naechten bewertete Aufgaben mit einem Tipp auf "Weiter" ueberspringen.
     Gezaehlt wird, welche Aufgaben dieses Schrittes noch keinen Eintrag in
     S.res haben - eine Null zaehlt als beantwortet. */
  const stepAufgaben = tasksIn(S.def, S.i, S.i + 1).map(t => t.id);
  const offeneEigene = () => stepAufgaben.filter(id => !(id in S.res)).length;
  /* Notausgang. Manche Raumaufgaben vergeben ihre Punkte nur im Erfolgsfall;
     ohne diesen Ausgang saesse ein Kind, das sie nicht loest, fuer immer fest.
     Nach einer Minute geht es weiter - dann eben mit null Punkten. */
  let frei = !!A.TESTFREI;   /* nur fuer automatische Durchlaeufe, nie im Spiel gesetzt */
  let freiBald = false;
  /* Der Ausgang wird angekuendigt. Eine verdeckte Notloesung hilft niemandem:
     Wer feststeckt, soll wissen, dass es gleich weitergeht - und zu welchem
     Preis. Dann ist es eine Entscheidung und kein Zufallsfund. */
  const freiHinweis = setTimeout(() => { freiBald = true; frischLock(); }, 20000);
  const freiTimer = setTimeout(() => { frei = true; frischLock(); }, 60000);
  S.cleanup.push(() => { clearTimeout(freiTimer); clearTimeout(freiHinweis); });
  const frischLock = () => {
    const eigen = frei ? 0 : offeneEigene();
    const n = (frei ? 0 : S.pflichtOffen) + eigen;
    setzeLock(S.spielLock || n > 0,
      (S.spielLock ? (S.lockGrund || 'Spiel die Aufgabe oben zu Ende, dann geht es weiter.')
                   : (n > 1 ? 'Beantworte erst die ' + n + ' Aufgaben auf dieser Seite.'
                            : 'Beantworte erst die Aufgabe, dann geht es weiter.'))
      + (freiBald ? ' Wenn du gar nicht weiterkommst, wird „Weiter" gleich frei — dann zählt diese Aufgabe mit null Punkten.' : ''));
  };
  S.lockNext = (on=true, grund) => { S.spielLock = !!on; S.lockGrund = grund || ''; frischLock(); };
  S.pflicht = an => { S.pflichtOffen = Math.max(0, S.pflichtOffen + (an ? 1 : -1)); frischLock(); };
  S.panel.querySelector('#sPrev').onclick = () => A.step(S, S.i-1);
  next && (next.onclick = S.next);
  /* Die Bühne gehört dem aktuellen Schritt. Ohne das bleiben Knöpfe des
     vorigen Schrittes stehen und lassen sich mitten in einer Aufgabe drücken. */
  if(!st.keepStage) S.stage.innerHTML = '';
  const pz = S.panel.querySelector('.spts b');
  S.onScore = () => { frischLock(); if(!pz) return; pz.textContent = S.points(); pz.parentNode.classList.remove('up');
    void pz.parentNode.offsetWidth; pz.parentNode.classList.add('up'); };
  const rv = A.$('.roomview');
  st.render(S, body);
  frischLock();
  /* Einmal je Teil meldet sich die Chefin mitten in der Nacht, nicht erst
     am Ende. Zweiter Schritt, damit der Einstieg nicht zugestellt wird. */
  if(S.i === 1 && typeof S.def.lesson === 'number' && !S.rufGezeigt){
    const ruf = A.chefinRuf(S);
    if(ruf){ S.rufGezeigt = true; S.panel.querySelector('.body').insertAdjacentHTML('afterbegin', ruf); }
  }
  A.wortspeicher(S.panel.querySelector('.body'));
  /* Auch die Lesetexte auf der Buehne, dort stehen die meisten Fachwoerter. */
  S.stage.querySelectorAll('.panel p, .panel li, .case, .post p').forEach(e=>A.wortspeicher(e));
  rv && rv.classList.toggle('full', !!st.full || S.i===0 || !!S.stage.querySelector('.mg'));
  if(S.stage.querySelector('.mg')){ const pz2 = S.panel.querySelector('.spts'); if(pz2) pz2.hidden = true; }
  /* Jede Station beginnt mit ihrem Bild, nicht mit einer Textkarte. */
  if(S.i===0 && !S.stage.querySelector('.herocard')){
    const h = A.heroHTML(S.def);
    if(h) S.stage.insertAdjacentHTML('afterbegin', h);
  }
  /* Hat der Schritt nichts auf die Bühne gestellt, fällt sie weg. Eine
     Wiederholung des Stationsfotos ist kein Inhalt, sondern Tapete. */
  rv && rv.classList.toggle('nostage', !S.stage.firstElementChild);
  if(window.innerWidth<=900 && S.i>0) S.panel.scrollIntoView({behavior:'smooth', block:'start'});
  else S.panel.scrollTop = 0;
};


/* ---------- Frau Haverkamp, die diensthabende Apothekerin ----------
   Sie ist nicht im Haus, sie ruft an. Zwei bis drei Zeilen am Ende jedes Teils,
   trocken und ohne Pädagogik. Ohne sie sitzt man 17 Nächte allein in dieser
   Apotheke, und niemand sagt einem je etwas. */
A.CHEFIN = {
  band:    ['Ein Armband gegen Muskelkater. Das Nächste heilt dann Montagmorgen.',
            'Wenn das funktioniert, trag ich ab morgen drei davon.'],
  reise:   ['Zwei Uhr nachts und du erklärst einer Mutter die Leber. Das machen nicht viele.',
            'Frau Bergmann hat vorhin angerufen. Das Kind schläft.'],
  formen:  ['Saft, Zäpfchen, Brause. Bei uns liegt das in drei verschiedenen Schubladen und du weißt jetzt, warum.',
            'Merk dir das. Diese Frage kommt in jeder zweiten Nacht.'],
  tee:     ['Medikamente in die Teekanne. Ich habe das schon dreimal diese Woche gehört.',
            'Wer das weiß, muss nachts nicht raten.'],
  menge:   ['Doppelt hilft doppelt — der hartnäckigste Irrtum, den wir hier haben.',
            'Zwischen zwei Gaben sechs Stunden. Das steht nicht da, weil jemand Langeweile hatte.'],
  schloss: ['Schlüssel und Schloss. Alt, aber es trägt erstaunlich weit.',
            'Und jetzt weißt du auch, warum der Magen mitleidet.'],
  wespe:   ['Bei Atemnot wird nicht beraten. Da wird gewählt. 112.',
            'Die Nacht war ernst. Du hast das richtig gemacht.'],
  fingerhut:['Fingerhut im Garten. Steht bei mir auch, ich lass ihn stehen und die Enkel nicht hin.',
            'Eindosieren nennt man das. Macht niemand selbst, nie.'],
  glas:    ['Milch, Grapefruit, Kakao. Was im Glas ist, entscheidet mit.',
            'Lies den Zettel. Da steht es wirklich drin.'],
  zahn:    ['Dicke Backe nachts ist kein Fall fürs Abwarten.',
            'Der zahnärztliche Notdienst ist nicht umsonst die ganze Nacht da.'],
  keim:    ['So lange nehmen, wie es verordnet ist. Dafür streite ich mich jede Woche mit jemandem.',
            'Resistent werden die Bakterien. Nicht du. Das verwechseln sogar Erwachsene.'],
  zucker:  ['Vier Sterne auf einer Internetseite sind kein Beweis. Nicht mal fünf.',
            'Du hast heute gelernt, wie man einen Test auseinandernimmt. Das hält länger als diese Reihe.'],
  koffein: ['Energydrink um sechs, wach um elf. Das ist keine Pechsträhne, das ist Rechnen.',
            'Erst die Ursache, dann das Mittel. In dieser Reihenfolge.'],
  fake:    ['Rezeptpflichtig ohne Rezept. Spätestens da ist der Laden keiner.',
            'Was in so einem Paket steckt, weiß vorher niemand. Auch der Verkäufer nicht.'],
  amt:     ['Nutzen gegen Risiko. Das ist die ganze Arbeit einer Zulassung, in vier Worten.',
            'Die Regeln sind alt und teuer bezahlt. Nicht von uns.'],
  haus:    ['Wofür, wie viel, wie lange. Fehlt eins davon, fliegt es raus.',
            'Das war die letzte Nacht. Du hast den ganzen Dienst durch.']
};
A.CHEFIN_STERNE = {
  /* 'Volle Punktzahl' stand frueher auch bei 6 von 7 Punkten - die Figur hat
     dem Kind im selben Bild etwas nachweislich Falsches gesagt. */
  4: ['Volle Punktzahl. Ich schreib das ins Nachtbuch.',
      'Alles getroffen. Das schafft hier nicht jeder.',
      'Keine einzige daneben. Respekt.'],
  3: ['Drei Sterne. Dafür, dass du seit halb zwölf wach bist, geht das in Ordnung.',
      'Sauber. So einen Dienst hätte ich gern öfter.',
      'Stark. Das war Profi-Arbeit.'],
  2: ['Zwei Sterne. Solide Nacht.',
      'Das meiste saß. Der Rest kommt noch.',
      'Ordentlich. Beim nächsten Mal holst du den dritten.'],
  1: ['Ein Stern. Die Nacht war zäh, aber du bist drangeblieben.',
      'Hat gewackelt. Drangeblieben bist du trotzdem.',
      'Das war eine zähe Nacht. Die gibt es im Notdienst auch.']
};
/* Mitten in der Nacht ruft sie einmal an. Vorher kam sie erst nach dem
   Abschluss vor und hat nie auf etwas reagiert, was man gerade tut. */
A.CHEFIN_MITTE = {
  band:    ['Wenn jemand mit so einem Armband kommt: erst fragen, woher er das hat. Meistens kommt dann schon die Antwort von selbst.',
            'Pass auf, dass sie nicht das Gefühl bekommt, du hältst sie für dumm. Sie hat es geschenkt bekommen.'],
  reise:   ['Frau Bergmann ruft gleich noch einmal an. Sie will wissen, wann es wirkt, nicht wie.',
            'Wenn du den Weg erklärst, fang beim Magen an. Nicht bei der Leber.'],
  formen:  ['Der Saft steht in der unteren Schublade. Frag dich kurz, warum er für kleine Kinder da ist.',
            'Zäpfchen klingt albern, bis das Kind alles wieder ausspuckt.'],
  tee:     ['Wenn sie dir sagt, sie macht das schon immer so: widersprich ihr nicht sofort. Rechne es ihr vor.',
            'Zwei Beutel mehr sind nicht zwei Beutel mehr Wirkung. Das ist der ganze Punkt.'],
  menge:   ['Die Abstände stehen auf der Packung. Wer sie kürzt, merkt es erst, wenn es zu spät ist.',
            'Sie wird fragen, ob sie nicht einfach zwei nehmen kann. Du weißt, was du antwortest.'],
  schloss: ['Schlüssel und Schloss trägt weit, aber nicht unendlich. Sag dazu, dass das Bild nur ein Bild ist.',
            'Wenn jemand von Nebenwirkungen anfängt: es ist dasselbe Schloss an der falschen Stelle.'],
  wespe:   ['Behalt die Atmung im Blick. Alles andere kommt danach.',
            'Falls du unsicher bist: lieber einmal zu früh die 112 als einmal zu spät.'],
  fingerhut:['Schöne Pflanze. In der Apotheke ist sie trotzdem nichts, was jemand selbst abmisst.',
            'Der Abstand zwischen hilft und schadet ist hier winzig. Das ist der ganze Fall.'],
  glas:    ['Frag immer, womit das Medikament heruntergespült wurde. Die Antwort überrascht öfter, als man denkt.',
            'Grapefruitsaft klingt gesund. Für manche Tabletten ist er das Gegenteil.'],
  zahn:    ['Die Tablette nimmt den Schmerz. Das Loch im Zahn nimmt sie nicht mit.',
            'Wenn die Backe dick wird, ist das kein Fall fürs Abwarten bis Montag.'],
  keim:    ['Er wird dich fragen, ob er aufhören kann, wenn es ihm besser geht. Überleg dir deine Antwort jetzt.',
            'Schau auf die Schale, bevor du etwas sagst. Da steht die Antwort.'],
  zucker:  ['Vier Sterne und zweihundert Bewertungen. Frag dich, wer die geschrieben hat.',
            'Such nach der Vergleichsgruppe. Fehlt sie, kannst du den Rest überspringen.'],
  koffein: ['Erst fragen, warum sie nicht schlafen kann. Dann über Koffein reden.',
            'Rechne ihr vor, wann die Hälfte noch drin ist. Das wirkt besser als jede Warnung.'],
  fake:    ['So ein Laden sieht nie aus wie eine Falle. Darum ist er einer.',
            'Rezeptpflichtig ohne Rezept. Mehr brauchst du eigentlich nicht zu prüfen.'],
  amt:     ['Nutzen und Risiko stehen nie gleich gut da. Deshalb muss jemand entscheiden.',
            'Du darfst auch ablehnen. Begründen musst du es.'],
  haus:    ['Geh die Kiste durch, als wäre es deine eigene. Irgendetwas ist immer abgelaufen.',
            'Letzte Nacht. Danach kannst du eine Hausapotheke sortieren, und das bleibt.']
};
/* Wofuer sie sich an eine frueher gespielte Nacht erinnert. */
A.CHEFIN_RUECK = {
  band:'das Armband auseinandergenommen', reise:'einer Mutter nachts den Weg durch den Körper erklärt',
  formen:'Saft, Zäpfchen und Brause auseinandergehalten', tee:'jemandem die Teekanne ausgeredet',
  menge:'die Abstände zwischen zwei Gaben verteidigt', schloss:'Schlüssel und Schloss erklärt',
  wespe:'bei Atemnot die 112 gewählt', fingerhut:'den Fingerhut im Garten stehen lassen',
  glas:'gefragt, was im Glas war', zahn:'die dicke Backe nicht bis Montag verschoben',
  keim:'den Hemmhof auf der Petrischale verfolgt', zucker:'einen Test auseinandergenommen',
  koffein:'vorgerechnet, wann die Hälfte noch drin ist', fake:'den falschen Laden erkannt',
  amt:'Nutzen gegen Risiko abgewogen', haus:'eine Hausapotheke sortiert'
};
A.chefinRuf = (S) => {
  const a = A.CHEFIN_MITTE[S.def.id]; if(!a) return '';
  const z = a[Math.floor(Math.random()*a.length)];
  return `<div class="chefruf"><span>☎</span><p><b>Frau Haverkamp:</b> ${A.esc(z)}</p></div>`;
};
A.chefinHTML = (r, stars, voll) => {
  const a = A.CHEFIN[r.id], b = A.CHEFIN_STERNE[voll ? 4 : stars];
  if(!a) return '';
  const zeile1 = a[Math.floor(Math.random()*a.length)];
  const zeile2 = b ? b[Math.floor(Math.random()*b.length)] : '';
  /* Sie erinnert sich an eine Nacht, die wirklich gespielt wurde. */
  let rueck = '';
  const frueher = A.rooms.filter(x => typeof x.lesson === 'number' && x.id !== r.id
    && (A.store.rooms[x.id]?.stars||0) > 0 && A.CHEFIN_RUECK[x.id]);
  if(frueher.length && Math.random() < 0.7){
    const f = frueher[Math.floor(Math.random()*frueher.length)];
    rueck = 'In Nacht ' + f.lesson + ' hast du ' + A.CHEFIN_RUECK[f.id] + '. Das baut aufeinander auf.';
  }
  return `<div class="chefin"><div class="chav">☎</div><div class="chin">
    <b>Frau Haverkamp, diensthabende Apothekerin</b>
    <p>${A.esc(zeile1)}${zeile2 ? ' ' + A.esc(zeile2) : ''}</p>
    ${rueck ? '<p class="chrueck">' + A.esc(rueck) + '</p>' : ''}</div></div>`;
};


/* ---------- Dienstschluss: der Abschluss der ganzen Reihe ----------
   17 Nächte sammeln und am Ende eine graue Box bekommen, trägt nicht.
   Hier läuft die Stempelreihe durch und es gibt etwas zum Mitnehmen. */
/* Der Titel wird verdient, nicht vergeben. Vorher endete die ganze Reihe
   in einer grauen Box mit "Mach einen Bildschirmabzug davon". */
A.TITEL = [
  {ab:0.00, t:'Aushilfe im Nachtdienst', warum:'Du hast angefangen. Das ist mehr als die meisten um halb zwölf.'},
  {ab:0.35, t:'Zweite Kraft', warum:'Du kommst allein durch eine Nacht, bei Zweifeln fragst du nach.'},
  {ab:0.60, t:'Erste Kraft im Nachtdienst', warum:'Du berätst sicher und erklärst, warum du etwas rätst.'},
  {ab:0.80, t:'Vertretung der Chefin', warum:'Frau Haverkamp lässt dich eine Nacht allein. Das macht sie nicht mit jedem.'},
  {ab:0.93, t:'Apotheke vom Dienst', warum:'Sechzehn Nächte fast ohne Fehler. Das steht so im Nachtbuch.'}
];
A.ORDEN = [
  {id:'wespe', ab:3, t:'Notfall sicher', warum:'Bei Atemnot hast du gewählt statt beraten.'},
  {id:'keim',  ab:3, t:'Antibiotikum zu Ende', warum:'Du hast die Petrischale bis zum Ende verfolgt.'},
  {id:'zucker',ab:2, t:'Testleser', warum:'Du hast einen Test auseinandergenommen und die Lücke gefunden.'},
  {id:'fake',  ab:2, t:'Scharfes Auge', warum:'Du hast den falschen Laden erkannt, bevor etwas bestellt war.'},
  {id:'amt',   ab:3, t:'Nutzen gegen Risiko', warum:'Du hast eine Zulassung entschieden und begründet.'},
  {id:'reise', ab:3, t:'Weg durch den Körper', warum:'Du erklärst nachts, was wo ankommt.'}
];
A.titelFuer = anteil => A.TITEL.filter(x=>anteil>=x.ab).pop() || A.TITEL[0];
/* Drei Auszeichnungen haengen an der Ausdauer, nicht an der Leistung. Vorher
   verlangten alle sechs drei Sterne in einer bestimmten Nacht. */
A.ORDEN_AUSDAUER = [
  {n:5,  t:'Fünf Nächte im Dienst', warum:'Du bist fünfmal wiedergekommen.'},
  {n:10, t:'Zehn Nächte im Dienst', warum:'Zehn Nächte. Den halben Dienstplan hast du durch.'},
  {n:16, t:'Alle Nächte angefangen', warum:'Keine einzige Nacht ausgelassen.'}
];
A.ordenFuer = () => {
  const gespielt = A.rooms.filter(r => typeof r.lesson === 'number' && (A.store.rooms[r.id]?.stars||0) > 0).length;
  return A.ORDEN_AUSDAUER.filter(o => gespielt >= o.n).slice(-1)
    .concat(A.ORDEN.filter(o => (A.store.rooms[o.id]?.stars||0) >= o.ab));
};

A.dienstschluss = () => {
  window.scrollTo(0,0);
  const st = A.store, inhaltlich = A.rooms.filter(r=>typeof r.lesson==='number');
  const geschafft = inhaltlich.filter(r=>st.rooms[r.id]?.stars>0);
  const sterne = inhaltlich.reduce((n,r)=>n+(st.rooms[r.id]?.stars||0),0);
  const max = inhaltlich.length*3;
  const datum = new Date().toLocaleDateString('de-DE',{day:'2-digit',month:'long',year:'numeric'});
  /* Der Titel haengt zur Haelfte an der Ausdauer. Vorher zaehlten nur Sterne,
     und wer in jeder Nacht einen schaffte, blieb nach allen sechzehn Naechten
     "Aushilfe" - genau das Kind, das die Reihe am noetigsten durchhaelt. */
  const anteil = (max ? sterne/max : 0) * 0.5 + (geschafft.length / inhaltlich.length) * 0.5;
  const titel = A.titelFuer(anteil);
  const orden = A.ordenFuer();
  const naechster = A.TITEL.find(x => x.ab > anteil);
  A.app().innerHTML = `
    <header class="top"><button class="btn ghost sm" id="dBack">‹ Apotheke</button>
      <span class="title">Dienstschluss</span></header>
    <div class="wrap narrow">
      <div class="urkunde" id="urk">
        <span class="ukglanz"></span>
        <p class="uktop">Nachtdienst in der Apotheke</p>
        <h1>Dienstzeugnis</h1>
        <p class="uknick">${A.esc(A.who())}</p>
        <p class="uktitel">${A.esc(titel.t)}</p>
        <p class="uktwarum">${A.esc(titel.warum)}</p>
        <p class="uktext">hat ${geschafft.length} von ${inhaltlich.length} Nächten im Dienst verbracht
          und dabei <b>${sterne} von ${max} Sternen</b> gesammelt.${geschafft.length ? `
          Dort ${geschafft.length === 1 ? 'wurde' : 'wurden'} unter anderem ${geschafft.slice(0,3).map(r=>A.CHEFIN_RUECK[r.id]).filter(Boolean).join(', ')}.` : ''}</p>
        ${geschafft.length ? '' : '<p class="uktext">Bisher steht hier nur der Name. Spiel eine Nacht, dann steht hier, was du getan hast.</p>'}
        <div class="ukstempel">${inhaltlich.map(r=>`<span class="ukst ${st.rooms[r.id]?.stars?'got':''}">${r.lesson}</span>`).join('')}</div>
        ${orden.length ? '<div class="ukorden">' + orden.map(o=>`<span class="ukorden-i"><b>${A.esc(o.t)}</b><i>${A.esc(o.warum)}</i></span>`).join('') + '</div>' : ''}
        <p class="ukfuss">Frau Haverkamp, diensthabende Apothekerin · ${datum}</p>
      </div>
      ${naechster ? `<p class="uknext">Nächster Titel: <b>${A.esc(naechster.t)}</b>. Dahin kommst du über weitere Nächte und über Sterne — beides zählt gleich viel.</p>` : '<p class="uknext">Mehr geht nicht. Das ist der letzte Titel.</p>'}
      <div class="row" style="margin-top:10px">
        <button class="btn gold" id="dLetzte">Noch eine Schicht</button>
        <button class="btn ghost" id="dBack2">Zur Apotheke</button></div>
    </div>`;
  const lauf = A.$$('.ukst');
  lauf.forEach((e,i)=> setTimeout(()=>{ e.classList.add('an'); if(e.classList.contains('got')) A.ton.plus(); }, 120 + i*110));
  setTimeout(()=>A.ton.stern(), 120 + lauf.length*110 + 200);
  A.$('#dBack').onclick = A.$('#dBack2').onclick = () => A.go('start');
  A.$('#dLetzte').onclick = () => { const r = A.rooms.find(x=>x.id==='schicht'); if(r) A.openRoom(r, 1); };
};

/* Abschluss-Schritt mit Sternen und Ergebniscode */
A.finishStep = () => ({ title:'Schichtende', render(S, el){
  const p=S.points(), m=S.max(), stars=S.stars();
  const store = A.store.rooms[S.def.id] ??= {};
  store.parts ??= {};
  const prev = store.parts[S.part.no];
  if(!prev || p>=prev.p) store.parts[S.part.no] = {stars, p, m, t:Date.now()};
  /* Wie oft dieser Teil schon abgeschlossen wurde. Gewertet wird weiter der
     beste Versuch - aber eine Wiederholung bleibt nicht unsichtbar, weder dem
     Kind noch der Lehrkraft im Klassenraum. */
  store.versuche ??= {};
  const durchgang = store.versuche[S.part.no] = (store.versuche[S.part.no] || 0) + 1;
  /* Gesamtstand des Raums: alle gespielten Teile zusammen */
  const all = Object.values(store.parts);
  store.p = all.reduce((x,o)=>x+o.p,0); store.m = all.reduce((x,o)=>x+o.m,0);
  store.stars = A.sterne(store.p, store.m);
  store.t = Date.now();
  A.save();
  const tasks = S.def.tasks.map(t=>S.res[t.id]||0);
  S.fertig = true;
  if(A.store.rooms[S.def.id]?.lauf){ delete A.store.rooms[S.def.id].lauf[S.part.no]; A.save(); }
  const code = A.encode({room:S.def.no, platz:A.store.platz||0, day:A.dayNo(), hints:S.hints, tasks});
  /* Durchklicken ist kein Abschluss. Vorher stand bei null Punkten "Geschafft"
     und es gab trotzdem einen gueltigen Code. */
  if(p === 0){
    /* Vorher stand hier "Geh zurueck und sieh dir die Aufgaben an" - beim
       Zurueckblaettern meldete dann jede Aufgabe "schon beantwortet, 0 von 3".
       Das Kind wurde zu etwas aufgefordert, das die App ihm verbietet. Jetzt
       gibt es den Weg, der wirklich hilft: die Nacht noch einmal von vorn. */
    el.innerHTML = `<h2 style="margin-top:0">Zähe Nacht</h2>
      <p>In dieser Nacht steht noch kein einziger Punkt. Einen Ergebniscode gibt es erst, wenn etwas drinsteht — aber du kannst sie noch einmal spielen, und die Lösungen hast du jetzt gesehen.</p>
      <p class="small muted">Beim ersten Versuch gibt es die volle Punktzahl, beim zweiten einen weniger.
        Wenn du nicht weiterweißt, nimm die <b>Starthilfe</b>: Sie nimmt dir Möglichkeiten weg und kostet dich keinen Punkt.
        Deine Lehrkraft sieht nur, dass du sie genommen hast.</p>
      <div class="chefin"><div class="chav">☎</div><div class="chin">
        <b>Frau Haverkamp, diensthabende Apothekerin</b>
        <p>Zähe Nacht. Die gibt es im Notdienst auch. Fang noch einmal an, du weißt jetzt, worauf es hinausläuft.</p></div></div>
      <div class="row"><button class="btn gold" id="bNeu">Diese Nacht noch einmal von vorn</button>
        <button class="btn ghost" id="bHub2">Zur Apotheke</button></div>`;
    el.append(A.h(A.EMERG));
    el.querySelector('#bNeu').onclick = () => {
      const st0 = A.store.rooms[S.def.id];
      if(st0 && st0.lauf) delete st0.lauf[S.part.no];
      A.save();
      A.openRoom(S.def, S.part.no);
    };
    el.querySelector('#bHub2').onclick = () => A.go('start');
    return;
  }
  el.innerHTML = `<p class="stars gross">${[1,2,3].map(i=>`<span class="${i<=stars?'':'off'}">★</span>`).join('')}</p>
    ${durchgang > 1 ? `<p class="small muted">Das war dein ${durchgang}. Durchgang durch diesen Teil. Gewertet wird dein bester — deine Lehrkraft sieht im Klassenraum, dass du wiederholt hast.</p>` : ''}
    <p>Du hast <b>${p} von ${m} Punkten</b>. ${stars===3?'Stark, das war Profi-Arbeit.':stars===2?('Gut gemacht.' + (S.def.parts.find(x=>x.no===S.part.no+1) && A.partOpen(S.def, S.part.no+1) ? ' Mit der Profi-Aufgabe holst du den dritten Stern.' : '')):'Geschafft. Schau dir die Aufgaben noch einmal an, dann geht mehr.'}</p>
    <h3>Dein Ergebniscode</h3>
    ${A.store.nick ? `<p class="codenick">${A.esc(A.store.nick)}</p>` : ''}
    <div class="code" id="code">${code}</div>
    <div class="row" style="justify-content:center;margin-top:10px"><canvas id="qr" width="180" height="180" style="background:#fff;border-radius:12px"></canvas></div>
    <p class="small muted">Zeig deiner Lehrkraft den Spitznamen und den Code, oder schreib beides ab. ${A.store.nick?'':'<b>Achtung:</b> Du hast dir noch keinen Spitznamen gegeben.'}</p>
    <div class="row"><button class="btn gold" id="bAgain">Noch einmal versuchen</button><button class="btn ghost" id="bHub">Zur Apotheke</button></div>`;
  /* Die Sterne kommen einzeln, mit Ton. Vorher standen drei Zeichen da. */
  setTimeout(()=>{ el.querySelectorAll('.stars.gross span').forEach((e,i)=>
    setTimeout(()=>{ e.classList.add('an'); if(i < stars) A.ton.plus(); }, 180 + i*260)); }, 60);
  if(stars) setTimeout(()=>A.ton.stern(), 180 + stars*260 + 150);
  const ch = A.chefinHTML(S.def, stars, p >= m);
  if(ch) el.insertAdjacentHTML('afterbegin', ch);
  /* Die Entscheidung aus dieser Nacht steht im Nachtbuch, mit ihrer Folge. */
  if(S.wahl) el.insertAdjacentHTML('afterbegin', `<div class="nachtbuch">
    <p class="nbkopf">Eintrag ins Nachtbuch</p>
    <p class="nbwahl">${A.esc(S.wahl.t)}</p>
    <p class="nbfolge">${A.esc(S.wahl.folge)}</p></div>`);
  const nxt0 = S.def.parts.find(x=>x.no===S.part.no+1);
  if(nxt0 && A.partOpen(S.def, nxt0.no))
    el.querySelector('.row').insertAdjacentHTML('beforebegin',
      `<p style="margin:14px 0 4px"><button class="btn big gold" id="bNextPart">Weiter mit ${A.esc(nxt0.name)}</button></p>`);
  /* Die Notrufnummern stehen am Ende JEDES Teils. Vorher hingen sie nur an der
     Azubi-Karte, und die liegt in fast jeder Station im noch gesperrten Teil 2.
     Wer nur Teil 1 spielt, hat sie dann nie gesehen - bei Stunde 9 betrifft das
     den Giftnotruf. */
  el.append(A.h(A.EMERG));
  A.afterFinish && A.afterFinish(S, el);        // der Klassenraum hängt sich hier ein
  const nxt = S.def.parts.find(x=>x.no===S.part.no+1);
  if(nxt){
    if(!A.partOpen(S.def, nxt.no))
      el.append(A.h(`<p class="small muted" style="margin-top:14px">Es gibt noch einen zweiten Teil. Den gibt deine Lehrkraft frei, wenn es so weit ist.</p>`));
    const bn = el.querySelector('#bNextPart');
    bn && (bn.onclick = () => A.openRoom(S.def, nxt.no));
  }
  try{ A.QR.draw(el.querySelector('#qr'), code.replace(/-/g,'')); }catch(e){ el.querySelector('#qr').remove(); }
  el.querySelector('#bAgain').onclick = () => A.openRoom(S.def, S.part.no);
  el.querySelector('#bHub').onclick = () => A.go('start');
}});

/* Welchen Teil spielen? */
A.partMenu = (r) => {
  window.scrollTo(0,0);
  const open = A.openParts(r), st = A.store.rooms[r.id]?.parts || {};
  A.app().innerHTML = `
  <header class="top"><button class="btn ghost sm" id="pBack">‹ Apotheke</button>
    <span class="title">${typeof r.lesson==="number"?"Nacht "+r.lesson:"Extra"} · ${A.esc(r.name)}</span><span class="who">${A.esc(A.who())}</span></header>
  <div class="wrap narrow">
    <p class="lead" style="margin-top:22px">${A.esc(r.q)}</p>
    <div class="twocards" style="grid-template-columns:1fr">
      ${r.parts.map(pt => {
        const done = st[pt.no], ok = open>=pt.no;
        return `<button class="pcard" data-pt="${pt.no}" ${ok?'':'disabled style="opacity:.45"'}>
          <b>${A.esc(pt.name)}</b>
          <span>${pt.tasks.length} ${pt.tasks.length===1?'Aufgabe':'Aufgaben'}${done?` · schon gespielt, ${done.p} von ${done.m} Punkten`:''}</span>
          <span style="color:${ok?'var(--mint)':'var(--dim)'}">${ok ? (done?'noch einmal':'losgehen') : 'noch nicht freigegeben'}</span>
        </button>`; }).join('')}
    </div>
    <p class="small" style="color:var(--dim);margin-top:18px">Teil 1 hast du geschafft. Jeder Teil ist für sich fertig und gibt einen eigenen Ergebniscode.</p>
  </div>`;
  A.$('#pBack').onclick = () => A.go('start');
  A.$$('[data-pt]').forEach(b => b.onclick = () => A.openRoom(r, +b.dataset.pt));
};

/* Start */
/* Der Testlauf legt die Loesungen in data-Attribute, damit ein Skript die ganze
   Reihe durchspielen kann. Er haengt ausdruecklich an ?testlauf=1 und nicht
   mehr am Rechnernamen: Wer die App ueber einen lokalen Server auf die iPads
   bringt, haette sonst die Loesungen mitverteilt. */
A.TESTLAUF = /[?&]testlauf=1/.test(location.search);
A.boot = () => { if(!location.hash) history.replaceState(null,'','#start'); A.route(); };
})();
