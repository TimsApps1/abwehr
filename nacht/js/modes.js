/* Nachtdienst – Nachtdienst-Schicht (Wiederholung) und Quiz-Show für den Beamer */
(function(){
'use strict';
const A = window.ND;
const P = h => `<div class="panel" style="background:var(--paper)">${h}</div>`;

/* ---------- Fragenpool für Schicht und Quiz ---------- */
A.POOL = [
 /* Nacht 2 fehlte im Pool ganz - die erste Station der Reihe kam in keiner
    Wiederholung, keiner Quiz-Show und keiner Notdienst-Minute vor. */
 {l:2, k:'E', q:'Warum braucht ein Test eine Vergleichsgruppe?', o:['Sonst weiß niemand, ob das Mittel gewirkt hat','Damit mehr Leute mitmachen können','Damit der Test länger dauert','Damit es gerechter zugeht'], w:'Ohne Vergleich kann alles Mögliche die Wirkung erklären.'},
 {l:2, k:'E', q:'Beim zweiten Durchgang ist jemand schneller. Was ist die nächstliegende Erklärung?', o:['Er hat beim ersten Mal geübt','Das Armband wirkt','Sein Blut ist dünner geworden','Der Raum war wärmer'], w:'Das heißt Störfaktor: Er erklärt das Ergebnis mit, ohne dass es am Mittel liegt.'},
 {l:2, k:'B', q:'Vier begeisterte Kundenstimmen auf einer Werbeseite beweisen …', o:['… gar nichts','… dass es bei den meisten hilft','… dass es wissenschaftlich geprüft ist','… dass es wenigstens nicht schadet'], w:'Wer unzufrieden war, schreibt dort nichts.'},
 {l:2, k:'E', q:'Was macht einen Test fair?', o:['Beide Gruppen werden gleich behandelt','Die Testgruppe bekommt mehr Zeit','Jeder sucht sich seine Gruppe aus','Nur die Schnellsten machen mit'], w:'Nur ein Unterschied darf übrig bleiben: das Mittel.'},
 {l:3, k:'UF', q:'Wo wird der Wirkstoff aus dem Fiebersaft fast vollständig ins Blut aufgenommen?', o:['Im Dünndarm','Im Magen','In der Mundhöhle','In der Leber'], w:'Die Darmwand ist dünn, der Magen schiebt nur weiter.'},
 {l:3, k:'UF', q:'Welches Organ macht den Wirkstoff unwirksam?', o:['Die Leber','Die Nieren','Das Herz','Der Magen'], w:'Die Leber baut ab, die Nieren scheiden die Reste aus.'},
 {l:3, k:'UF', q:'Warum wirkt ein Fiebersaft nur einige Stunden?', o:['Leber und Nieren räumen ihn weg','Der Magen verdaut ihn','Der Körper gewöhnt sich daran','Man schwitzt ihn wieder aus'], w:'Deshalb fällt die Wirkkurve wieder ab.'},
 {l:4, k:'UF', q:'Welche Arzneiform bringt den Wirkstoff am schnellsten ins Blut?', o:['Die Brausetablette','Die Tablette mit Hülle','Das Zäpfchen','Die Salbe'], w:'Schon gelöst heißt schneller aufgenommen.'},
 {l:4, k:'UF', q:'Warum darf man eine Tablette mit Schutzhülle nicht zerkauen?', o:['Der Magensaft zerstört sonst viel','Sie wirkt sonst viel zu stark','Sie schmeckt dann ziemlich bitter','Sie bleibt sonst im Hals kleben'], w:'Die Hülle soll sich erst im Darm öffnen.'},
 {l:4, k:'UF', q:'Ein Kind erbricht den Saft sofort. Welche Form hilft weiter?', o:['Das Zäpfchen','Noch einmal derselbe Saft','Die Brausetablette','Die Salbe auf der Brust'], w:'Das Zäpfchen geht nicht durch den Magen.'},
 {l:5, k:'UF', q:'Ein Medikament ist in einer Kanne Tee verrührt und nicht mehr zu sehen. Was gilt?', o:['Er ist noch da, nur verdünnt','Er ist beim Rühren vergangen','Er ist zu Wasser geworden','Er liegt unten am Boden'], w:'Wie Zucker im Tee: nicht zu sehen und trotzdem da.'},
 {l:5, k:'UF', q:'Wer nur die halbe Tasse trinkt, bekommt …', o:['… etwa die halbe Menge','… trotzdem die ganze Menge','… überhaupt keinen Wirkstoff','… mehr als die ganze Menge'], w:'Darum mischt man Medikamente nicht in große Mengen.'},
 {l:6, k:'E', q:'Wirkt die doppelte Menge doppelt so schnell?', o:['Nein, höher und länger','Ja, doppelt so schnell','Ja, sogar viermal so schnell','Nein, sie wirkt dann gar nicht'], w:'Auch die doppelte Menge muss erst durch Magen, Darm und Blut.'},
 {l:6, k:'E', q:'Wonach richtet sich die Menge Fiebersaft für ein Kind?', o:['Nach dem Gewicht','Nach dem Alter in Jahren','Nach der Höhe des Fiebers','Nach der Körpergröße'], w:'So steht es im Beipackzettel.'},
 {l:7, k:'UF', q:'Warum macht eine Schmerztablette manchmal Bauchweh?', o:['Dasselbe Schloss sitzt im Magen','Die Tablette kratzt die Wand auf','Man trinkt zu wenig Wasser dazu','Der Magen reagiert allergisch'], w:'Eine Nebenwirkung ist dieselbe Wirkung am falschen Ort.'},
 {l:7, k:'UF', q:'Was macht ein Schmerzmittel bei einer Verletzung?', o:['Es schaltet das Warnsignal ab','Es heilt die Verletzung aus','Es kühlt die verletzte Stelle','Es stärkt den Muskel darum'], w:'Darum ist Weiterspielen riskant.'},
 {l:8, k:'B', q:'Dicke Schwellung nur am Arm nach einem Wespenstich. Was tun?', o:['Kühlen und beobachten','Sofort den Notruf 112','Den Adrenalin-Pen benutzen','Gar nichts weiter machen'], w:'Nur an der Stichstelle ist meist harmlos.'},
 {l:8, k:'B', q:'Atemnot und Ausschlag am ganzen Körper nach einem Stich. Was tun?', o:['112 und Pen benutzen','Die Stelle gut kühlen','Tablette und abwarten','Montag zum Hausarzt'], w:'Alles, was die Atmung oder den ganzen Körper betrifft, ist ein Notfall.'},
 {l:9, k:'B', q:'„Natürlich ist immer harmlos.“ Stimmt das?', o:['Nein, vieles ist giftig','Ja, Natur schadet nicht','Nur bei Pilzen nicht','Nur bei Beeren nicht'], w:'Fingerhut, Tollkirsche, Eibe: alles natürlich, alles giftig.'},
 {l:9, k:'B', q:'Was heißt „Die Dosis macht das Gift“?', o:['Dieselbe Substanz hilft oder schadet','Jedes Gift wirkt tödlich','Medikamente sind stets gefährlich','Gift wirkt nur in kleinen Mengen'], w:'Beim Fingerhut ist der Wirkbereich besonders schmal.'},
 {l:10, k:'E', q:'Was kann Milch mit manchen Wirkstoffen machen?', o:['Sie hält sie im Darm fest','Sie verstärkt die Wirkung','Sie beschleunigt die Aufnahme','Sie verlängert die Wirkung'], w:'Darum Tabletten mit Wasser nehmen.'},
 {l:10, k:'E', q:'Was macht Grapefruitsaft mit manchen Medikamenten?', o:['Er bremst den Abbau','Er schwächt die Wirkung','Er macht sie haltbarer','Er beschleunigt die Aufnahme'], w:'Der Effekt hält noch einen Tag an.'},
 {l:11, k:'UF', q:'Was macht eine Betäubung beim Zahnarzt?', o:['Sie blockiert den Nerv','Sie schaltet das Gehirn aus','Sie härtet den Zahn','Sie tötet die Bakterien'], w:'Alles hinter dieser Stelle wird taub, darum auch die Lippe.'},
 {l:11, k:'UF', q:'Warum wirkt eine Betäubung bei einer Entzündung schlechter?', o:['Im Sauren kommt sie kaum hinein','Die Entzündung baut sie wieder ab','Im Gewebe ist kein Platz mehr','Die Bakterien fressen sie auf'], w:'Sauer heißt hier: der pH-Wert ist niedrig.'},
 {l:12, k:'UF', q:'Wogegen helfen Antibiotika?', o:['Gegen Bakterien','Gegen Viren','Gegen beides','Gegen Erkältung'], w:'Eine Erkältung kommt fast immer von Viren.'},
 {l:12, k:'UF', q:'Wer wird resistent?', o:['Die Bakterien','Der Mensch','Das Antibiotikum','Die Viren'], w:'Der wichtigste Satz dieser Nacht.'},
 {l:12, k:'UF', q:'Warum muss man ein Antibiotikum so lange nehmen wie verordnet?', o:['Sonst überleben die Zähesten','Damit die Packung auch leer wird','Damit es nicht schlecht wird','Damit der Körper sich gewöhnt'], w:'Genau das hast du in der Petrischale gesehen.'},
 {l:13, k:'E', q:'Was beweist eine gute Kundenbewertung über die Wirkung?', o:['Nichts, der Vergleich fehlt','Dass das Mittel wirkt','Dass es sicher ist','Dass es sein Geld wert ist'], w:'Niemand weiß, was ohne das Mittel passiert wäre.'},
 {l:13, k:'E', q:'Was ist ein Placebo?', o:['Ein Mittel ohne Wirkstoff','Ein besonders starkes Mittel','Ein Mittel aus Pflanzen','Ein gefälschtes Medikament'], w:'Es kann das Befinden bessern, heilt aber keine Krankheit.'},
 {l:13, k:'E', q:'Was macht einen Test fair?', o:['Los, Placebo, beide ahnungslos','Möglichst viele Kundenstimmen','Ein bekannter Hersteller','Ein schöner Versuchsaufbau'], w:'Diese drei Regeln hast du selbst gebaut.'},
 {l:14, k:'E', q:'Wie lange bleibt Koffein nach einem Energydrink im Blut?', o:['Viele Stunden lang','Etwa zwanzig Minuten','Etwa eine Stunde','Bis man einschläft'], w:'Auch Stunden später ist noch ein guter Teil davon im Blut.'},
 {l:14, k:'E', q:'Sind Melatonin-Gummis ein geprüftes Medikament?', o:['Nein, nur ein Ergänzungsmittel','Ja, wie jedes Schlafmittel','Ja, weil sie natürlich sind','Ja, in jeder Apotheke'], w:'Für Jugendliche nur nach Rücksprache mit dem Kinderarzt.'},
 {l:15, k:'B', q:'Was ist das größte Risiko bei einer Bestellung ohne Rezept im Internet?', o:['Ein ganz anderer Wirkstoff','Der sehr hohe Preis','Die lange Lieferzeit','Der schlechte Kundendienst'], w:'In gefälschten Pens wurde schon Insulin gefunden.'},
 {l:16, k:'B', q:'Wonach richtet sich, ob ein Mittel frei, nur in der Apotheke oder nur mit Rezept zu bekommen ist?', o:['Nach Nutzen und Risiko','Nach dem Verkaufspreis','Nach dem Hersteller','Nach der Arzneiform'], w:'Je größer das Risiko, desto strenger die Regel.'},
 {l:16, k:'B', q:'Warum muss jedes neue Medikament jahrelang getestet werden?', o:['Ungeprüftes kann schwer schaden','Damit es teurer verkauft wird','Weil die Apotheken das wollen','Damit es länger haltbar bleibt'], w:'Daraus entstand nach dem Contergan-Fall das heutige Arzneimittelrecht.'},
 {l:17, k:'B', q:'Was gehört nicht in die Hausapotheke?', o:['Antibiotika-Reste','Pflaster in Streifen','Fieberthermometer','Wunddesinfektion'], w:'Reste gehören nie in den Schrank.'},
 {l:17, k:'B', q:'Wohin mit abgelaufenen Medikamenten?', o:['In den Restmüll','In die Toilette','In den Ausguss','In den Gelben Sack'], w:'Nie ins Wasser, dort sind die Wirkstoffe kaum zu entfernen.'},
 {l:17, k:'B', q:'Wo steht die Hausapotheke am besten?', o:['Kühl und kindersicher','Im Badezimmerschrank','Im Schrank über dem Herd','Im Handschuhfach im Auto'], w:'Das Bad ist der klassische und schlechteste Ort.'}
];

/* ===================== Nachtdienst-Schicht ===================== */
A.room({
  id:'schicht', no:31, lesson:'alle', name:'Nachtdienst-Schicht', q:'Gemischte Fälle aus allen Stationen',
  code:'SCHICHT', free:true,
  /* Der Kompetenzbereich kommt aus der gezogenen Frage, nicht pauschal.
       Vorher waren alle zwanzig Punkte als Fachwissen verbucht. */
  tasks:Array.from({length:10},(_,i)=>({id:'q'+i, max:2, k:'UF', t:'Frage '+(i+1)})),
  setup(S){
    const open = A.rooms.filter(r=>A.store.rooms[r.id]?.stars>0 && typeof r.lesson==='number').map(r=>r.lesson);
    const pool = open.length>=2 ? A.POOL.filter(q=>open.includes(q.l)) : A.POOL;
    S.fragen = A.shuffle(pool.length>=10?pool:A.POOL).slice(0,10);
    S.fragen.forEach((f,i)=>{ const t=S.def.tasks[i]; if(t && f.k){ t.k=f.k; t.t='Nacht '+f.l+': '+f.q.slice(0,42); } });
    S.nr = 0; S.right = 0;
  },
  steps:[
  { title:'Die Schicht beginnt', render(S, el){
    S.stage.innerHTML = P(`<h2 style="margin:0">Zehn Fälle, eine Schicht</h2>
      <p>Gemischte Fragen aus den Stationen, die du schon geschafft hast. Jede Frage gibt bis zu zwei Punkte: zwei beim ersten Versuch, einen beim zweiten.</p>
      <p class="small muted">Gut geeignet als Wiederholung vor einer Klassenarbeit.</p>`);
    el.innerHTML = `<p>Bereit für den Dienst?</p><p class="small muted">Du kannst die Schicht beliebig oft wiederholen, die Fragen werden jedes Mal neu gemischt.</p>`;
  }},
  { title:'Die Fälle', render(S, el){
    const run = () => {
      if(S.nr >= S.fragen.length){
        el.innerHTML = `<div class="fb ok"><b>Schicht geschafft.</b> ${S.right} von ${S.fragen.length} Fragen auf Anhieb richtig.</div>`;
        S.stage.innerHTML = P(`<h2 style="margin:0">Dienstschluss</h2><div class="kpi">
          <div><b>${S.right}</b><span class="small">auf Anhieb richtig</span></div>
          <div><b>${S.points()}</b><span class="small">von ${S.max()} Punkten</span></div></div>`);
        S.lockNext(false); return;
      }
      const f = S.fragen[S.nr];
      /* Frage und Antworten stehen zusammen. Vorher lagen 600 Pixel leere
         Flaeche dazwischen, weil die Frage oben auf der Buehne stand. */
      S.stage.innerHTML = P(`<div class="schichtstand">
          <div class="kpi"><div><b>${S.nr}</b><span class="small">von ${S.fragen.length} erledigt</span></div>
          <div><b>${S.right}</b><span class="small">auf Anhieb richtig</span></div>
          <div><b>${S.points()}</b><span class="small">Punkte</span></div></div>
          <div class="fortschritt">${S.fragen.map((_,i)=>`<i class="${i<S.nr?'done':i===S.nr?'now':''}"></i>`).join('')}</div>
          <p class="small muted" style="margin:10px 0 0">Fall ${S.nr+1} von ${S.fragen.length} · aus Nacht ${f.l}</p></div>`);
      el.innerHTML = '';
      A.choice(S, el, {id:'q'+S.nr, q:`<b>${A.esc(f.q)}</b>`, opts: f.o.map((t,i)=>({t:A.esc(t), ok:i===0, fb:i===0?f.w:'Noch nicht.'})),
        onDone:(tries)=>{ if(tries===1) S.right++;
          setTimeout(()=>{ S.nr++; run(); }, 1400); }});
    };
    S.lockNext(true); run();
  }},
  A.finishStep()]
});

/* ===================== Quiz-Show für den Beamer ===================== */
A.Quiz = {
  open(){
    window.scrollTo(0,0);
    const st = A.store;
    st.quiz ??= {teams:['Team 1','Team 2','Team 3'], scores:[0,0,0], lessons:[]};
    A.app().innerHTML = `
      <header class="top"><button class="btn ghost sm" id="qBack">‹ Apotheke</button><span class="title">Quiz-Show</span></header>
      <div class="wrap">
        <h1>Quiz-Show für den Beamer</h1>
        <p class="lead" style="color:#cdd5e6;max-width:40em">Eine Frage groß an der Wand, ein Countdown, die Klasse antwortet in Teams mit Buchstabenkarten oder Handzeichen. Du tippst nur, wer richtig lag. Kein Gerät für die Kinder nötig.</p>
        <div class="panel" style="margin-top:16px">
          <h3>1. Teams</h3>
          <div id="qTeams"></div>
          <button class="btn ghost sm" id="qAdd">Team hinzufügen</button>
          <h3 style="margin-top:18px">2. Welche Stunden?</h3>
          <p class="small muted" style="margin-top:0">Nichts auswählen heißt: alle Stunden.</p>
          <div class="opts" id="qLess"></div>
          <h3 style="margin-top:18px">3. Länge</h3>
          <div class="opts" id="qLen"></div>
          <div class="nav"><span></span><button class="btn" id="qGo">Quiz starten</button></div>
        </div>
        <p class="small" style="color:var(--dim);margin-top:14px">Tipp: Lass jedes Team vier Karten mit A, B, C und D malen. Auf „Jetzt!“ halten alle gleichzeitig hoch. So antwortet die ganze Klasse, nicht nur die Schnellsten.</p>
      </div>`;
    const q = st.quiz;
    const drawTeams = () => {
      A.$('#qTeams').innerHTML = q.teams.map((t,i)=>
        `<div class="row" style="margin-bottom:6px"><input type="text" value="${A.esc(t)}" data-t="${i}" style="flex:1" maxlength="18">
         ${q.teams.length>2?`<button class="btn ghost sm" data-rm="${i}">✕</button>`:''}</div>`).join('');
      A.$$('[data-t]').forEach(inp => inp.oninput = () => { q.teams[+inp.dataset.t] = inp.value; A.save(); });
      A.$$('[data-rm]').forEach(b => b.onclick = () => { q.teams.splice(+b.dataset.rm,1); q.scores.splice(+b.dataset.rm,1); A.save(); drawTeams(); });
    };
    drawTeams();
    A.$('#qAdd').onclick = () => { if(q.teams.length>=6) return; q.teams.push('Team '+(q.teams.length+1)); q.scores.push(0); A.save(); drawTeams(); };
    const lessons = [...new Set(A.POOL.map(p=>p.l))].sort((a,b)=>a-b);
    A.$('#qLess').innerHTML = lessons.map(l=>`<button class="chip ${q.lessons.includes(l)?'on':''}" data-l="${l}">Nacht ${l}</button>`).join('');
    A.$$('[data-l]').forEach(b => b.onclick = () => { const l=+b.dataset.l;
      const i=q.lessons.indexOf(l); if(i<0) q.lessons.push(l); else q.lessons.splice(i,1);
      b.classList.toggle('on'); A.save(); });
    let len = 10;
    A.$('#qLen').innerHTML = [5,10,15].map(n=>`<button class="chip ${n===10?'on':''}" data-n="${n}">${n} Fragen</button>`).join('');
    A.$$('[data-n]').forEach(b => b.onclick = () => { A.$$('[data-n]').forEach(x=>x.classList.remove('on')); b.classList.add('on'); len=+b.dataset.n; });
    A.$('#qBack').onclick = () => A.go('start');
    A.$('#qGo').onclick = () => {
      const pool = q.lessons.length ? A.POOL.filter(p=>q.lessons.includes(p.l)) : A.POOL;
      A.Quiz.run(A.shuffle(pool).slice(0, Math.min(len, pool.length)));
    };
  },

  run(fragen){
    const q = A.store.quiz;
    q.scores = q.teams.map(()=>0); A.save();
    let i = 0, timer = 0, secs = 0;
    const L = ['A','B','C','D'];

    const show = () => {
      if(i >= fragen.length) return done();
      const f = fragen[i];
      const order = A.shuffle(f.o.map((t,k)=>({t, ok:k===0})));
      A.app().innerHTML = `
        <div style="min-height:100vh;display:flex;flex-direction:column;padding:16px;padding-top:max(16px,env(safe-area-inset-top))">
          <div class="row" style="justify-content:space-between">
            <span class="badge">Frage ${i+1} von ${fragen.length} · Nacht ${f.l}</span>
            <span class="clock" id="qT" style="font-size:34px">–</span>
            <button class="btn ghost sm" id="qQuit">Beenden</button>
          </div>
          <h1 style="font-size:clamp(26px,4.6vw,52px);margin:18px 0 20px;max-width:22em">${A.esc(f.q)}</h1>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;flex:1;align-content:start">
            ${order.map((o,k)=>`<div class="room" style="min-height:0;padding:18px 18px" data-k="${k}">
              <span class="nm"><span style="color:var(--red);font-weight:800">${L[k]}</span> &nbsp;${A.esc(o.t)}</span></div>`).join('')}
          </div>
          <div class="nav"><button class="btn ghost" id="qSkip">Ohne Auflösung weiter</button><button class="btn" id="qSolve">Auflösen</button></div>
        </div>`;
      secs = 20;
      const tEl = A.$('#qT');
      tEl.textContent = secs + ' s';
      clearInterval(timer);
      timer = setInterval(() => { secs--; tEl.textContent = Math.max(0,secs) + ' s';
        tEl.style.color = secs<=5 ? 'var(--red)' : 'var(--light)';
        if(secs<=0){ clearInterval(timer); solve(order, f); } }, 1000);
      A.$('#qSolve').onclick = () => { clearInterval(timer); solve(order, f); };
      A.$('#qSkip').onclick = () => { clearInterval(timer); i++; show(); };
      A.$('#qQuit').onclick = () => { clearInterval(timer); A.Quiz.open(); };
    };

    const solve = (order, f) => {
      const ok = order.findIndex(o=>o.ok);
      A.$$('[data-k]').forEach((c,k) => { if(k===ok){ c.style.background='var(--mint2)'; c.style.boxShadow='0 0 0 4px var(--mint)'; }
        else c.style.opacity='.4'; });
      A.$('.nav').innerHTML = `<div style="width:100%">
        <div class="fb ok" style="font-size:18px"><b>Richtig ist ${L[ok]}.</b> ${A.esc(f.w)}</div>
        <p style="margin:10px 0 4px"><b>Welche Teams lagen richtig?</b></p>
        <div class="opts" id="qWho">${A.store.quiz.teams.map((t,ti)=>`<button class="chip" data-w="${ti}">${A.esc(t)}</button>`).join('')}</div>
        <div class="nav" style="margin-top:10px"><span></span><button class="btn" id="qNext">Nächste Frage</button></div></div>`;
      const picked = new Set();
      A.$$('[data-w]').forEach(b => b.onclick = () => { const t=+b.dataset.w;
        if(picked.has(t)){ picked.delete(t); b.classList.remove('right'); } else { picked.add(t); b.classList.add('right'); } });
      A.$('#qNext').onclick = () => { picked.forEach(t => A.store.quiz.scores[t] += 1); A.save(); i++; show(); };
    };

    const done = () => {
      const q = A.store.quiz;
      const rank = q.teams.map((t,ti)=>({t, s:q.scores[ti]})).sort((a,b)=>b.s-a.s);
      const max = Math.max(1, ...q.scores);
      A.app().innerHTML = `<div class="wrap" style="padding-top:28px">
        <h1>Endstand</h1>
        <div class="panel">
          ${rank.map((r,k)=>`<div style="margin-bottom:12px">
            <div class="row" style="justify-content:space-between"><b>${k===0?'🏆 ':''}${A.esc(r.t)}</b><b>${r.s} von ${fragen.length}</b></div>
            <div class="bar"><i style="width:${r.s/max*100}%"></i></div></div>`).join('')}
        </div>
        <div class="nav"><button class="btn ghost" id="qAgain">Neues Quiz</button><button class="btn" id="qHome">Zur Apotheke</button></div></div>`;
      A.$('#qAgain').onclick = () => A.Quiz.open();
      A.$('#qHome').onclick = () => A.go('start');
    };

    show();
  }
};
})();
