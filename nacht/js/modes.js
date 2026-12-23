/* Nachtdienst – Nachtdienst-Schicht (Wiederholung) und Quiz-Show für den Beamer */
(function(){
'use strict';
const A = window.ND;
const P = h => `<div class="panel" style="background:var(--paper)">${h}</div>`;

/* ---------- Fragenpool für Schicht und Quiz ---------- */
A.POOL = [
 {l:3, q:'Wo wird der Wirkstoff aus dem Fiebersaft fast vollständig ins Blut aufgenommen?', o:['Im Darm','Im Magen','Im Mund','In der Leber'], w:'Die Darmwand ist dünn, der Magen schiebt nur weiter.'},
 {l:3, q:'Welches Organ macht den Wirkstoff unwirksam?', o:['Die Leber','Die Niere','Das Herz','Der Magen'], w:'Die Leber baut ab, die Niere scheidet die Reste aus.'},
 {l:3, q:'Warum wirkt ein Fiebersaft nur einige Stunden?', o:['Weil Leber und Nieren den Wirkstoff wegräumen','Weil er im Magen verdaut wird','Weil der Körper sich gewöhnt','Weil er ausgeschwitzt wird'], w:'Deshalb fällt die Wirkkurve wieder ab.'},
 {l:4, q:'Welche Arzneiform bringt den Wirkstoff am schnellsten ins Blut?', o:['Brausetablette','Tablette mit Schutzhülle','Zäpfchen','Salbe'], w:'Schon gelöst heißt schneller aufgenommen.'},
 {l:4, q:'Warum darf man eine Tablette mit Schutzhülle nicht zerkauen?', o:['Weil der Magensaft den Wirkstoff sonst zerstört','Weil sie dann zu stark wirkt','Weil sie bitter schmeckt','Weil sie im Hals klebt'], w:'Die Hülle soll sich erst im Darm öffnen.'},
 {l:4, q:'Ein Kind erbricht den Saft sofort. Welche Form hilft weiter?', o:['Zäpfchen','Noch einmal Saft','Brausetablette','Salbe'], w:'Das Zäpfchen geht nicht durch den Magen.'},
 {l:5, q:'Ein Medikament ist in einer Kanne Tee verrührt und nicht mehr zu sehen. Was gilt?', o:['Der Wirkstoff ist noch da, nur verdünnt','Der Wirkstoff ist weg','Er ist zu Wasser geworden','Er liegt am Boden'], w:'Wie Zucker im Tee: nicht zu sehen und trotzdem da.'},
 {l:5, q:'Wer nur die halbe Tasse trinkt, bekommt …', o:['… nur die halbe Menge Wirkstoff','… trotzdem alles','… gar nichts','… die doppelte Menge'], w:'Darum mischt man Medikamente nicht in große Mengen.'},
 {l:6, q:'Wirkt die doppelte Menge doppelt so schnell?', o:['Nein, sie wirkt höher und länger, nicht früher','Ja, doppelt so schnell','Ja, viermal so schnell','Nein, sie wirkt gar nicht'], w:'Auch die doppelte Menge muss erst durch Magen, Darm und Blut.'},
 {l:6, q:'Wonach richtet sich die Menge Fiebersaft für ein Kind?', o:['Nach dem Körpergewicht','Nach dem Alter','Nach der Höhe des Fiebers','Nach der Körpergröße'], w:'So steht es im Beipackzettel.'},
 {l:7, q:'Warum macht eine Schmerztablette manchmal Bauchweh?', o:['Der Wirkstoff besetzt dasselbe Schloss auch im Magen','Die Tablette kratzt','Man trinkt zu wenig dazu','Der Magen ist allergisch'], w:'Eine Nebenwirkung ist dieselbe Wirkung am falschen Ort.'},
 {l:7, q:'Was macht ein Schmerzmittel bei einer Verletzung?', o:['Es schaltet das Warnsignal ab, nicht die Verletzung','Es heilt die Verletzung','Es kühlt die Stelle','Es stärkt den Muskel'], w:'Darum ist Weiterspielen riskant.'},
 {l:8, q:'Dicke Schwellung am Arm nach einem Wespenstich. Was tun?', o:['Kühlen und beobachten','Sofort 112','Adrenalin-Pen','Nichts tun'], w:'Nur an der Stichstelle ist meist harmlos.'},
 {l:8, q:'Atemnot und Ausschlag am ganzen Körper nach einem Stich. Was tun?', o:['Sofort 112, Pen benutzen, falls vorhanden','Kühlen','Allergietablette und abwarten','Zum Hausarzt am Montag'], w:'Alles, was Atmung oder den ganzen Körper betrifft, ist ein Notfall.'},
 {l:9, q:'„Natürlich ist immer harmlos.“ Stimmt das?', o:['Nein, viele Pflanzen sind giftig','Ja, aus der Natur schadet nichts','Nur bei Pilzen nicht','Nur bei Beeren nicht'], w:'Fingerhut, Tollkirsche, Eibe: alles natürlich, alles giftig.'},
 {l:9, q:'Was heißt „Die Dosis macht das Gift“?', o:['Dieselbe Substanz kann in der richtigen Menge helfen und in zu großer schaden','Jedes Gift ist tödlich','Medikamente sind immer gefährlich','Gift wirkt nur in kleinen Mengen'], w:'Beim Fingerhut ist der Wirkbereich besonders schmal.'},
 {l:10, q:'Was kann Milch mit manchen Wirkstoffen machen?', o:['Sie hält sie im Darm fest, es kommt zu wenig an','Sie verstärkt die Wirkung','Sie beschleunigt die Aufnahme','Gar nichts'], w:'Darum Tabletten mit Wasser nehmen.'},
 {l:10, q:'Was macht Grapefruitsaft mit manchen Medikamenten?', o:['Er bremst den Abbau, die Wirkung wird zu stark','Er schwächt die Wirkung','Er macht sie haltbarer','Gar nichts'], w:'Der Effekt hält noch einen Tag an.'},
 {l:11, q:'Was macht eine Betäubung beim Zahnarzt?', o:['Sie blockiert den Nerv an einer Stelle','Sie schaltet das Gehirn aus','Sie härtet den Zahn','Sie tötet Bakterien'], w:'Alles hinter dieser Stelle wird taub, darum auch die Lippe.'},
 {l:11, q:'Warum wirkt eine Betäubung bei einer Entzündung schlechter?', o:['Im sauren Gewebe kommt der Wirkstoff schlechter in den Nerv','Die Entzündung baut ihn ab','Es ist kein Platz mehr','Bakterien fressen ihn'], w:'Sauer heißt hier: der pH-Wert ist niedrig.'},
 {l:12, q:'Wogegen helfen Antibiotika?', o:['Gegen Bakterien','Gegen Viren','Gegen beides','Gegen Erkältungen'], w:'Eine Erkältung kommt fast immer von Viren.'},
 {l:12, q:'Wer wird resistent?', o:['Die Bakterien','Der Mensch','Das Antibiotikum','Die Viren'], w:'Der wichtigste Satz der Stunde.'},
 {l:12, q:'Warum muss man ein Antibiotikum so lange nehmen wie verordnet?', o:['Sonst überleben die widerstandsfähigen Bakterien und vermehren sich','Damit die Packung leer wird','Damit es nicht schlecht wird','Damit man sich gewöhnt'], w:'Genau das hast du in der Petrischale gesehen.'},
 {l:13, q:'Was beweist eine gute Kundenbewertung über die Wirkung?', o:['Nichts, es fehlt der Vergleich','Dass es wirkt','Dass es sicher ist','Dass es billig ist'], w:'Niemand weiß, was ohne das Mittel passiert wäre.'},
 {l:13, q:'Was ist ein Placebo?', o:['Ein Schein-Mittel ohne Wirkstoff','Ein besonders starkes Mittel','Ein Mittel aus Pflanzen','Ein gefälschtes Medikament'], w:'Es kann das Befinden bessern, heilt aber keine Krankheit.'},
 {l:13, q:'Was macht einen Test fair?', o:['Lose entscheiden, Vergleichsgruppe mit Placebo, niemand weiß wer was bekommt','Möglichst viele Kundenstimmen','Ein bekannter Hersteller','Ein schöner Versuchsaufbau'], w:'Diese drei Regeln hast du selbst gebaut.'},
 {l:14, q:'Wie lange bleibt Koffein nach einem Energydrink im Blut?', o:['Viele Stunden','Etwa 20 Minuten','Etwa eine Stunde','Bis man schläft'], w:'Auch Stunden später ist noch ein guter Teil davon im Blut.'},
 {l:14, q:'Sind Melatonin-Gummis ein geprüftes Medikament?', o:['Nein, meist ein Nahrungsergänzungsmittel','Ja, wie jedes Schlafmittel','Ja, wenn sie natürlich sind','Nur in der Apotheke'], w:'Für Jugendliche nur nach Rücksprache mit dem Kinderarzt.'},
 {l:15, q:'Was ist das größte Risiko bei einer Bestellung ohne Rezept im Internet?', o:['Eine Fälschung mit einem ganz anderen Wirkstoff','Der hohe Preis','Die lange Lieferzeit','Der schlechte Kundenservice'], w:'In gefälschten Pens wurde schon Insulin gefunden.'},
 {l:16, q:'Wonach richtet sich, ob ein Mittel frei, nur in der Apotheke oder nur mit Rezept zu bekommen ist?', o:['Nach dem Verhältnis von Nutzen und Risiko','Nach dem Preis','Nach dem Hersteller','Nach der Arzneiform'], w:'Je größer das Risiko, desto strenger die Regel.'},
 {l:16, q:'Warum muss jedes neue Medikament jahrelang getestet werden?', o:['Seit Contergan, weil ungeprüfte Mittel schwere Schäden verursachen können','Damit es teurer wird','Weil die Apotheken das wollen','Damit es länger haltbar ist'], w:'Daraus entstand das heutige Arzneimittelrecht.'},
 {l:17, q:'Was gehört nicht in die Hausapotheke?', o:['Antibiotika-Reste','Pflaster','Fieberthermometer','Wunddesinfektion'], w:'Reste gehören nie in den Schrank.'},
 {l:17, q:'Wohin mit abgelaufenen Medikamenten?', o:['In den Restmüll oder zur Sammelstelle','In die Toilette','In den Ausguss','In den Gelben Sack'], w:'Nie ins Wasser, dort sind die Wirkstoffe kaum zu entfernen.'},
 {l:17, q:'Wo steht die Hausapotheke am besten?', o:['Kühl, trocken, für Kinder nicht erreichbar','Im Badezimmer','Über dem Herd','Im Auto'], w:'Das Bad ist der klassische und schlechteste Ort.'}
];

/* ===================== Nachtdienst-Schicht ===================== */
A.room({
  id:'schicht', no:31, lesson:'alle', name:'Nachtdienst-Schicht', q:'Gemischte Fälle aus allen Stationen',
  code:'SCHICHT', free:true,
  tasks:Array.from({length:10},(_,i)=>({id:'q'+i, max:2, k:'UF', t:'Frage '+(i+1)})),
  setup(S){
    const open = A.rooms.filter(r=>A.store.rooms[r.id]?.stars>0 && typeof r.lesson==='number').map(r=>r.lesson);
    const pool = open.length>=2 ? A.POOL.filter(q=>open.includes(q.l)) : A.POOL;
    S.fragen = A.shuffle(pool.length>=10?pool:A.POOL).slice(0,10);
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
      S.stage.innerHTML = P(`<div class="small muted">Fall ${S.nr+1} von ${S.fragen.length} · Stunde ${f.l}</div>
        <h2 style="margin:6px 0 0">${A.esc(f.q)}</h2>`);
      el.innerHTML = '';
      A.choice(S, el, {id:'q'+S.nr, q:'', opts: f.o.map((t,i)=>({t:A.esc(t), ok:i===0, fb:i===0?f.w:'Noch nicht.'})),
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
    A.$('#qLess').innerHTML = lessons.map(l=>`<button class="chip ${q.lessons.includes(l)?'on':''}" data-l="${l}">Stunde ${l}</button>`).join('');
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
            <span class="badge">Frage ${i+1} von ${fragen.length} · Stunde ${f.l}</span>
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
