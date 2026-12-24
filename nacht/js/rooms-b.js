/* Nachtdienst – Stationen der Stunden 7 bis 12 */
(function(){
'use strict';
const A = window.ND;
const P = h => `<div class="panel" style="background:var(--paper)">${h}</div>`;

/* ===================== Stunde 7: Schlüssel und Schloss ===================== */
A.room({
  id:'schloss', no:7, lesson:7, name:'Schlüssel und Schloss', q:'Zwei Schmerztabletten vor dem Spiel – gute Idee?',
  code:'SCHLOSS',
  tasks:[{id:'s1',max:2,k:'E',t:'Vermutung: Weiß die Tablette, wohin?'},{id:'s2',max:3,k:'UF',t:'Schlösser im Körper finden'},
         {id:'s3',max:2,k:'UF',t:'Nebenwirkung erklären'},{id:'s4',max:2,k:'E',t:'Grenzen des Modells'},
         {id:'s5',max:3,k:'B',t:'Azubi-Karte Sport'}],
  steps:[
  { title:'Der Fall', render(S, el){
    S.stage.innerHTML = P(`<h3>Ein Schlüssel, drei Schlösser</h3>
      <svg viewBox="0 0 360 250" style="width:100%" aria-hidden="true">
        <defs><filter id="sg" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
        ${[['Knie','#36d195',55],['Magen','#ff7a5c',180],['Niere','#7fc4ff',305]].map(([n,c,x])=>`
          <g>
            <rect x="${x-46}" y="60" width="92" height="104" rx="16" fill="rgba(255,255,255,.05)" stroke="${c}" stroke-opacity=".5" stroke-width="2"/>
            <text x="${x}" y="48" text-anchor="middle" font-size="14" font-weight="700" fill="${c}" font-family="Fredoka,Lexend,sans-serif">${n}</text>
            <circle cx="${x}" cy="104" r="19" fill="none" stroke="${c}" stroke-width="7" stroke-opacity=".9" filter="url(#sg)"/>
            <rect x="${x-17}" y="116" width="34" height="30" rx="7" fill="${c}" fill-opacity=".85"/>
            <rect x="${x-4}" y="124" width="8" height="14" rx="3" fill="#0b1120"/>
            <text x="${x}" y="186" text-anchor="middle" font-size="11" fill="#9fb0cf" font-family="Lexend,sans-serif">dieselbe Fabrik</text>
          </g>`).join('')}
        <g>
          <rect x="140" y="212" width="52" height="11" rx="4" fill="#ffcf3f" filter="url(#sg)"/>
          <rect x="186" y="206" width="9" height="23" rx="3" fill="#ffcf3f"/>
          <text x="166" y="244" text-anchor="middle" font-size="13" font-weight="700" fill="#ffcf3f" font-family="Fredoka,Lexend,sans-serif">ein Wirkstoff</text>
        </g>
      </svg>
      <p class="small muted" style="text-align:center">Das Blut bringt den Wirkstoff überallhin. Er passt in jedes dieser Schlösser.</p>`);
    el.innerHTML = `<div class="case"><div class="av">🏃</div><div><b>Luan, 16 Jahre, 22:30 Uhr</b><br>
      „Ich hab morgen ein wichtiges Spiel und mein Knie zwickt. Gebt mir zwei Schmerztabletten, dann spür ich nichts.“</div></div>
      <p>Ein Azubi sagt: <i>„Die Tablette weiß doch, dass sie zum Knie soll.“</i></p>
      <p class="small muted">Übrigens: Es ist derselbe Wirkstoff wie im Fiebersaft aus dem Januar.</p>`;
    A.choice(S, el, {id:'s1', q:'<b>Weiß der Wirkstoff, wo er hin soll?</b>', opts:[
      {t:'Nein. Er fährt mit dem Blut überall hin und wirkt dort, wo sein Schloss sitzt.', ok:true, fb:'Genau. Aus Stunde 3 weißt du: Das Blut geht überallhin.'},
      {t:'Ja, Wirkstoffe suchen sich die kranke Stelle', fb:'Das wäre praktisch, stimmt aber nicht.'},
      {t:'Nur bei Salben', fb:'Bei Salben wirkt tatsächlich vor allem die Stelle, auf die man sie reibt. Bei Tabletten nicht.'}
    ]});
  }},
  { title:'Wo passt der Schlüssel?', lvl:2, render(S, el){
    el.innerHTML = `<p>Der Wirkstoff blockiert eine kleine Fabrik, die Botenstoffe für Schmerz herstellt. Dieselbe Fabrik gibt es an mehreren Stellen im Körper.</p>
      <p><b>Tippe alle Orte an, an denen diese Fabrik sitzt.</b></p>`;
    const orte=[{n:'Knie (entzündete Stelle)',ok:true,w:'Hier soll der Wirkstoff wirken: weniger Botenstoffe, weniger Schmerz.'},
      {n:'Magenschleimhaut',ok:true,w:'Hier schützt dieselbe Fabrik die Magenwand. Wird sie blockiert, kann der Magen Schaden nehmen.'},
      {n:'Nieren',ok:true,w:'Auch hier hilft die Fabrik, besonders wenn man wenig trinkt oder viel schwitzt.'},
      {n:'Haare',ok:false,w:'Hier gibt es diese Fabrik nicht.'},
      {n:'Fingernägel',ok:false,w:'Auch hier nicht.'}];
    const wrap=A.h('<div class="shelf"></div>'); el.append(wrap);
    let found=0, miss=0;
    orte.forEach(o=>{ const b=A.h(`<button class="item">${o.n}</button>`);
      b.onclick=()=>{ if(b.dataset.d) return; b.dataset.d=1;
        b.style.borderColor = o.ok?'var(--mint)':'var(--red)';
        b.insertAdjacentHTML('beforeend', `<div class="small" style="font-weight:400;margin-top:6px">${o.w}</div>`);
        if(o.ok) found++; else miss++;
        if(found===3) S.score('s2', miss?2:3); };
      wrap.append(b); });
  }},
  { title:'Die Nebenwirkung', lvl:2, render(S, el){
    el.innerHTML = '';
    A.choice(S, el, {id:'s3', q:'<b>Warum bekommen manche Leute von Schmerztabletten Bauchweh, obwohl das Knie wehtut?</b>', opts:[
      {t:'Weil der Wirkstoff mit dem Blut auch zum Magen kommt und dort dasselbe Schloss besetzt', ok:true, fb:'Das ist die Erklärung für fast jede Nebenwirkung: ein Schloss am falschen Ort.'},
      {t:'Weil die Tablette im Magen kratzt', fb:'Das spielt kaum eine Rolle. Auch ein Zäpfchen mit demselben Wirkstoff kann auf den Magen gehen.'},
      {t:'Weil man sie mit zu wenig Wasser nimmt', fb:'Mit Wasser nehmen ist gut, erklärt die Nebenwirkung aber nicht.'},
      {t:'Weil der Körper sich an den Wirkstoff gewöhnt', fb:'Darum geht es hier nicht.'}
    ], explain:'Eine ' + A.w('Nebenwirkung') + ' ist also keine Panne, sondern dieselbe Wirkung am falschen Ort.'});
    A.choice(S, el, {id:'s4', q:'<b>Was stimmt am Bild von Schlüssel und Schloss nicht ganz?</b>', opts:[
      {t:'Im Körper passt ein Wirkstoff oft nur ungefähr, und er bleibt nicht stecken, sondern geht wieder ab', ok:true, fb:'Gut beobachtet. Ein Modell zeigt das Wichtige und lässt anderes weg.'},
      {t:'Es stimmt vollständig', fb:'Kein Modell stimmt vollständig, sonst wäre es die Wirklichkeit.'},
      {t:'Es gibt im Körper keine Schlösser', fb:'Es gibt passende Stellen, nur sehen sie nicht aus wie Türschlösser.'}
    ]});
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'s5', kunde:'Luan wartet: „Jetzt sagt doch einfach ja.“',
      opts:[
        {t:'Ein Schmerzmittel schaltet nur das Warnsignal ab, nicht die Verletzung. Wer damit spielt, merkt nicht, wenn es schlimmer wird. Dazu kommt: Beim Schwitzen belastet der Wirkstoff zusätzlich die Nieren. Lass das Knie lieber ärztlich ansehen.', ok:true, fb:'Genau der Kern: Schmerz ist ein Warnsignal, kein Störgeräusch.'},
        {t:'Klar, zwei Stück gehen schon.', fb:'Nein. Eine Mengenempfehlung gibt es nicht, und der Rat wäre gefährlich.'},
        {t:'Nimm lieber eine Salbe, dann spürst du auch nichts.', fb:'Eine Salbe betäubt nicht, und das Grundproblem bleibt.'},
        {t:'Sport ist sowieso ungesund.', fb:'Das hilft niemandem weiter.'}
      ], arzt:'Wenn das Knie geschwollen ist, nachgibt oder nach ein paar Tagen nicht besser wird: zum Arzt.'});
  }},
  A.finishStep()]
});

/* ===================== Stunde 8: Notfall-Ampel ===================== */
A.room({
  id:'wespe', no:8, lesson:8, name:'Notfall-Ampel', q:'Wespenstich: kühlen oder 112?',
  code:'AMPEL',
  tasks:[{id:'w1',max:3,k:'UF',t:'Anzeichen sortieren'},{id:'w2',max:2,k:'UF',t:'Histamin und Allergietablette'},
         {id:'w3',max:2,k:'UF',t:'Adrenalin-Pen'},{id:'w4',max:3,k:'B',t:'Azubi-Karte Notfall'}],
  steps:[
  { title:'Zwei Anrufe', render(S, el){
    S.stage.innerHTML = P(`<div class="case" style="background:#2fbf83;color:#06301f"><div class="av" style="background:#fff;color:#1b2130">🐝</div>
      <div><b>Anruf 1</b><br>Beim Grillen saß eine Wespe in der Limodose. Nach dem Stich ist der Arm dick und heiß.</div></div>
      <div class="case" style="background:#b81d22"><div class="av" style="background:#fff;color:#1b2130">🚨</div>
      <div><b>Anruf 2</b><br>Ein Mädchen hat nach einem Stich Atemnot und am ganzen Körper Ausschlag.</div></div>`);
    el.innerHTML = `<p>Beide rufen am selben Abend an. <b>Entscheide zuerst aus dem Bauch:</b> Welcher Fall ist der Notfall?</p>`;
    A.choice(S, el, {id:null, q:'', opts:[
      {t:'Anruf 2', ok:true, fb:'Richtig. Atemnot und Ausschlag am ganzen Körper heißt: sofort 112.'},
      {t:'Anruf 1', fb:'Ein dicker Arm sieht schlimm aus, ist aber meist harmlos.'},
      {t:'Beide gleich', fb:'Nein, der Unterschied ist groß.'}
    ]});
    el.append(A.h(`<p class="small muted">Gleich sortierst du die Anzeichen selbst.</p>`));
  }},
  { title:'Die Ampel', lvl:2, render(S, el){
    S.stage.innerHTML = '';
    el.innerHTML = '<p>Neun Anrufe, einer nach dem anderen. Entscheide jedes Mal, was du sagst.</p>';
    A.Judge(S.stage, {
      key:'ampel', name:'Notfall-Ampel',
      briefT:'So läuft es',
      brief:`<p>Du bekommst nacheinander neun Anrufe. Zu jedem Anruf steht ein Anzeichen auf der Karte.</p>
        <ul>
          <li><b>Kühlen</b>, wenn nur die Stichstelle betroffen ist.</li>
          <li><b>Heute zum Arzt</b>, wenn es ungewöhnlich stark ist, aber Atmung und Kreislauf in Ordnung sind.</li>
          <li><b>Sofort 112</b>, sobald Atmung, Kreislauf oder der ganze Körper betroffen sind.</li>
        </ul>
        <p>Für jede richtige Entscheidung gibt es 10 Punkte, und du erfährst sofort, warum sie richtig war.</p>`,
      buckets:[
        {id:'gruen', t:'Kühlen', sub:'beobachten, zu Hause bleiben'},
        {id:'gelb',  t:'Heute zum Arzt', sub:'kein Notruf, aber ansehen lassen'},
        {id:'rot',   t:'Sofort 112', sub:'Notruf, nicht warten'}
      ],
      items:[
        {t:'Dicke, heiße Schwellung am Unterarm', sub:'Sonst geht es ihm gut.', b:'gruen',
         why:'Nur die Stichstelle ist betroffen. Kühlen reicht.'},
        {t:'Juckende Quaddel genau am Einstich', b:'gruen',
         why:'Eine Quaddel an der Stichstelle ist die normale Reaktion.'},
        {t:'Leichte Schmerzen am Einstich', b:'gruen',
         why:'Schmerz an der Stelle gehört dazu und geht von allein weg.'},
        {t:'Die Schwellung am Arm ist nach zwei Tagen größer statt kleiner', b:'gelb',
         why:'Das kann eine Entzündung sein. Keine Panik, aber heute noch ansehen lassen.'},
        {t:'Die Stichstelle ist rot, heiß und beginnt zu eitern', b:'gelb',
         why:'Eiter heißt Bakterien. Das muss eine Ärztin beurteilen, ein Notruf ist es nicht.'},
        {t:'Stich in den Mund oder in den Hals', b:'rot',
         why:'Dort kann die Schwellung die Luftröhre zudrücken. Immer 112.'},
        {t:'Atemnot oder pfeifendes Atmen', b:'rot',
         why:'Sobald die Atmung betroffen ist, ist es ein Notfall.'},
        {t:'Ausschlag am ganzen Körper, auch weit weg vom Stich', b:'rot',
         why:'Der ganze Körper reagiert, nicht nur die Stelle. Das ist der Alarm.'},
        {t:'Schwindel, blasse Haut, der Kreislauf sackt ab', b:'rot',
         why:'Kreislauf betroffen heißt 112, auch wenn die Atmung noch geht.'}
      ],
      onDone(r){ S.score('w1', r.richtig>=8 ? 3 : r.richtig>=6 ? 2 : 1); S.lockNext(false); }
    });
    S.lockNext(true);
  }},

  { title:'Was im Körper passiert', lvl:2, render(S, el){
    S.stage.innerHTML = P(`<h3>Ein Schlüssel zu viel</h3>
      <p>Bei einer ${A.w('Allergie')} schüttet der Körper nach dem Stich sehr viel Histamin aus. Histamin ist ein Schlüssel, der die Blutgefäße weit macht. Dann sackt der Blutdruck ab und Flüssigkeit tritt ins Gewebe.</p>
      <p>Eine Allergietablette besetzt das Schloss, bevor Histamin hineinpasst. Der <b>Adrenalin-Pen</b> wirkt sofort in die andere Richtung: Er macht die Gefäße wieder eng und die Atemwege weit.</p>`);
    el.innerHTML='';
    A.choice(S, el, {id:'w2', q:'<b>Wie hilft eine Allergietablette?</b>', opts:[
      {t:'Sie besetzt das Schloss, in das sonst Histamin passt', ok:true, fb:'Richtig, dasselbe Modell wie bei der Schmerztablette.'},
      {t:'Sie macht das Histamin kaputt', fb:'Nein, sie belegt nur den Platz.'},
      {t:'Sie holt den Stachel heraus', fb:'Das macht sie nicht.'}
    ]});
    A.choice(S, el, {id:'w3', q:'<b>Warum ruft man nach dem Adrenalin-Pen trotzdem 112?</b>', opts:[
      {t:'Weil seine Wirkung nach einiger Zeit nachlässt, die Reaktion aber zurückkommen kann', ok:true, fb:'Genau. Denk an die Wirkkurve aus Stunde 3: Jede Wirkung geht auch wieder weg.'},
      {t:'Weil der Pen oft nicht funktioniert', fb:'Er funktioniert, nur nicht für immer.'},
      {t:'Weil man den Pen bezahlen muss', fb:'Darum geht es nicht.'}
    ]});
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'w4', kunde:'Der Vater aus Anruf 2 ist noch dran: „Sie kriegt schlecht Luft. Was soll ich machen?“',
      opts:[
        {t:'Rufen Sie sofort 112. Wenn Ihre Tochter einen eigenen Adrenalin-Pen hat, benutzen Sie ihn jetzt, auch wenn der Notruf schon läuft. Bleiben Sie bei ihr, lagern Sie die Beine hoch.', ok:true, fb:'Richtig, und in der richtigen Reihenfolge: Notruf, Pen, bei ihr bleiben.'},
        {t:'Geben Sie ihr eine Allergietablette und warten Sie ab.', fb:'Bei Atemnot ist Warten gefährlich. Eine Tablette braucht viel zu lange.'},
        {t:'Kühlen Sie den Stich und beobachten Sie es.', fb:'Das gilt für eine Schwellung am Arm, nicht bei Atemnot.'},
        {t:'Fahren Sie in die Notaufnahme.', fb:'Selbst fahren kostet Zeit und ist riskant. 112 kommt zu Ihnen.'}
      ], arzt:'Wer eine bekannte Allergie hat, trägt den Pen immer bei sich, auch auf Klassenfahrt, und die Lehrkräfte wissen Bescheid.'});
  }},
  A.finishStep()]
});

/* ===================== Stunde 9: Fingerhut ===================== */
A.room({
  id:'fingerhut', no:9, lesson:9, name:'Der schmale Grat', q:'Wie kann dieselbe Pflanze helfen und schaden?',
  code:'HUT',
  tasks:[{id:'g1',max:2,k:'B',t:'Natürlich heißt nicht harmlos'},{id:'g2',max:3,k:'E',t:'Schmaler Wirkbereich'},
         {id:'g3',max:2,k:'UF',t:'Pflanze ist kein Medikament'},{id:'g4',max:3,k:'B',t:'Azubi-Karte Giftnotruf'}],
  steps:[
  { title:'Der Fall', render(S, el){
    S.stage.innerHTML = `<div class="plantcard">
      <img src="bilder/fingerhut.jpg" alt="Roter Fingerhut bei Nacht">
      <div class="pcin"><b>Roter Fingerhut</b>
        <span>Wird bis zu zwei Meter hoch. Die Blüten hängen wie Fingerhüte an einer Seite des Stängels.
        Im Sommer steht er überall auf den Kahlflächen im Sauerland.</span></div></div>`;
    el.innerHTML = `<div class="case"><div class="av">🌿</div><div><b>Frau Brinkmann, 0:20 Uhr</b><br>
      „Mein Enkel war heute Nachmittag bei mir im Garten. Jetzt hat mir meine Tochter gesagt, er hat an den Blättern von der hohen rosa Blume geknabbert. Der ist drei.“</div></div>
      <p>Ein Azubi winkt ab: <i>„Ach, das ist doch eine Pflanze. Natürlich ist immer harmlos.“</i></p>`;
    A.choice(S, el, {id:'g1', q:'<b>Stimmt das?</b>', opts:[
      {t:'Nein. Viele Pflanzen sind giftig, gerade weil sie sich so gegen Tiere wehren.', ok:true, fb:'Richtig. Natürlich und harmlos sind zwei verschiedene Dinge.'},
      {t:'Ja, aus der Natur kann nichts schaden', fb:'Tollkirsche, Eibe, Fingerhut: alles natürlich, alles giftig.'},
      {t:'Nur bei Pilzen stimmt das nicht', fb:'Auch bei vielen Blütenpflanzen nicht.'}
    ]});
  }},
  { title:'Medizin und Gift', lvl:2, render(S, el){
    S.stage.innerHTML = '';
    el.innerHTML = `<p>Dasselbe Mittel aus derselben Pflanze: zu wenig tut nichts, zu viel bringt das Herz durcheinander.
      Dazwischen liegt ein schmaler Bereich, in dem es hilft.</p>`;
    A.Grat(S.stage, {
      key:'grat', name:'Der schmale Grat', runden:4, breite:11,
      briefT:'Finde den Bereich, in dem es wirkt',
      brief:`<p>Zieh den Regler und schau dabei auf das Herz. Der grüne Streifen ist der Bereich, in dem das Mittel hilft.</p>
        <ul>
          <li>Links davon passiert nichts.</li>
          <li>Im Streifen wird der Herzschlag ruhig und kräftig.</li>
          <li>Rechts davon stolpert er.</li>
        </ul>
        <p>Dann auf <b>Geben</b> tippen. Vier Versuche, der Streifen liegt jedes Mal woanders. 20 Punkte pro Treffer.</p>`,
      onDone(r){ S.score('g2', r.treffer>=3 ? 3 : r.treffer>=2 ? 2 : r.treffer ? 1 : 0); S.lockNext(false); }
    });
    S.lockNext(true);
    el.append(A.h(`<p class="small muted">Bei den meisten Medikamenten ist dieser Bereich breit. Beim Fingerhut ist er so schmal,
      dass die Menge genau stimmen muss. Deshalb macht das niemand selbst.</p>`));
  }},

  { title:'Warum kein Tee?', lvl:3, render(S, el){
    el.innerHTML = '';
    A.choice(S, el, {id:'g3', q:'<b>Warum kocht man aus Fingerhut keinen Tee, obwohl er ein Herzmittel liefert?</b>', opts:[
      {t:'Weil in jedem Blatt unterschiedlich viel Wirkstoff steckt. Man wüsste nie, wie viel man bekommt – und bei diesem schmalen Wirkbereich ist das gefährlich.', ok:true, fb:'Das ist der Punkt. Im Medikament ist die Menge genau abgemessen, im Blatt nicht.'},
      {t:'Weil Tee den Wirkstoff zerstört', fb:'Nicht zuverlässig, und darauf könnte man sich nie verlassen.'},
      {t:'Weil Fingerhut selten ist', fb:'Er wächst im Sauerland in Massen.'},
      {t:'Weil man dafür ein Rezept braucht', fb:'Das Rezept ist die Folge der Gefahr, nicht ihr Grund.'}
    ], explain:'Merke: Die Pflanze ist nie Medizin. Medizin wird daraus erst durch Reinigen und genaues Abmessen.'});
    el.append(A.h(`<details class="tip"><summary>Noch mehr Medizin aus Pflanzen</summary>
      <p><b>Weidenrinde</b> wurde schon in der Antike gegen Schmerzen gekaut. Daraus entstand später ein bekannter Schmerzmittel-Wirkstoff.
      <b>Mutterkorn</b>, ein Pilz auf Roggen, lieferte Mittel gegen Migräne und vergiftete im Mittelalter ganze Dörfer. Beides zeigt dasselbe: Erst das genaue Abmessen macht aus einem Gift ein Medikament.</p></details>`));
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'g4', kunde:'Frau Brinkmann wartet: „Muss ich mir Sorgen machen?“',
      opts:[
        {t:'Rufen Sie bitte sofort den Giftnotruf unter 0228 19240 an und lassen Sie Ihren Enkel ärztlich ansehen. Nehmen Sie ein Stück der Pflanze mit. Fingerhut ist in allen Teilen giftig, auch in kleinen Mengen bei einem kleinen Kind.', ok:true, fb:'Richtig: Giftnotruf, Arzt, Pflanzenteil mitnehmen. Genau so steht es in jeder Anleitung.'},
        {t:'Warten Sie ab, ob ihm schlecht wird.', fb:'Bei einer bekannt giftigen Pflanze wartet man nicht ab.'},
        {t:'Geben Sie ihm Milch zu trinken.', fb:'Ein alter Hausmittel-Irrtum. Milch kann die Aufnahme mancher Gifte sogar beschleunigen.'},
        {t:'Lassen Sie ihn erbrechen.', fb:'Erbrechen auslösen ist gefährlich und wird heute nicht mehr empfohlen.'}
      ], arzt:'Bei Verdacht auf eine Vergiftung immer Giftnotruf. Bei Bewusstlosigkeit, Krampfanfall oder Atemnot sofort 112.'});
  }},
  A.finishStep()]
});

/* ===================== Stunde 10: Störenfried im Glas ===================== */
A.room({
  id:'glas', no:10, lesson:10, name:'Störenfried im Glas', q:'Warum wirkt die Tablette nicht?',
  code:'GLAS',
  tasks:[{id:'q1',max:2,k:'E',t:'Vermutung Milch'},{id:'q2',max:3,k:'E',t:'Kurven vergleichen'},
         {id:'q3',max:2,k:'E',t:'Grapefruit erklären'},{id:'q4',max:2,k:'K',t:'Satz im Beipackzettel finden'},
         {id:'q5',max:3,k:'B',t:'Azubi-Karte'}],
  steps:[
  { title:'Zwei Fälle', render(S, el){
    S.stage.innerHTML = P(`<div class="shelf"><div class="item"><div class="em">💧</div>Wasser</div>
      <div class="item"><div class="em">🥛</div>Milch oder Kakao</div><div class="item"><div class="em">🍊</div>Grapefruitsaft</div></div>
      <p class="small muted">Dieselbe Tablette, drei Getränke.</p>`);
    el.innerHTML = `<div class="case"><div class="av">💬</div><div><b>Fall 1</b><br>
      Eine Jugendliche nimmt seit zwei Wochen ein Antibiotikum gegen Pickel, immer zum Frühstück mit Kakao. Es wird nicht besser.</div></div>
      <div class="case"><div class="av">💬</div><div><b>Fall 2</b><br>
      Opa trinkt zu seinen Tabletten jeden Morgen ein großes Glas Grapefruitsaft. Ihm ist oft schwindelig.</div></div>
      <p>Ein Azubi sagt: <i>„Saft ist gesund, der kann nicht schaden.“</i></p>`;
    A.choice(S, el, {id:'q1', q:'<b>Was glaubst du: Kann ein Getränk ein Medikament verändern?</b>', opts:[
      {t:'Ja, es kann die Aufnahme oder den Abbau stören', ok:true, fb:'Richtig, und zwar in beide Richtungen: zu wenig oder zu viel Wirkung.'},
      {t:'Nein, Hauptsache es ist Flüssigkeit', fb:'Leider nicht. Gleich siehst du den Unterschied.'},
      {t:'Nur bei Alkohol', fb:'Alkohol ist ein Fall, aber längst nicht der einzige.'}
    ]});
  }},
  { title:'Drei Kurven', lvl:2, render(S, el){
    S.stage.innerHTML = P(`<h3>Wirkstoff im Blut, je nach Getränk</h3><svg class="curve" id="cvQ" style="height:250px"></svg>`);
    const c=new A.Curve(S.stage.querySelector('#cvQ'),{tmax:10, ymax:1.8*A.REF}); S.cleanup.push(()=>c.destroy());
    const w=A.simDose({form:'tablette'}), m=A.simDose({form:'tablette',milk:true}), g=A.simDose({form:'tablette',grape:true});
    c.set([{fn:t=>w(t).B,color:'#2fbf83',w:4,label:'mit Wasser'},
           {fn:t=>m(t).B,color:'#64b8ff',w:4,dash:'7 5',label:'mit Milch'},
           {fn:t=>g(t).B,color:'#b81d22',w:4,label:'mit Grapefruitsaft'}]);
    el.innerHTML = `<p>Vergleiche die drei Kurven mit dem grünen Streifen.</p>`;
    A.choice(S, el, {id:'q2', q:'<b>Was macht die Milch?</b>', opts:[
      {t:'Sie hält einen Teil des Wirkstoffs im Darm fest, es kommt zu wenig ins Blut', ok:true, fb:'Genau. Das Kalzium in der Milch bindet manche Wirkstoffe. Die Kurve bleibt unter dem Wirkbereich.'},
      {t:'Sie macht den Wirkstoff stärker', fb:'Schau auf die blaue Kurve: Sie liegt tiefer, nicht höher.'},
      {t:'Sie beschleunigt die Aufnahme', fb:'Es geht nicht um schneller, sondern um weniger.'}
    ]});
    A.choice(S, el, {id:'q3', q:'<b>Und der Grapefruitsaft?</b>', opts:[
      {t:'Er bremst den Abbau in der Leber, dadurch steigt die Kurve in den roten Bereich', ok:true, fb:'Richtig. Der Wirkstoff kommt normal an, wird aber zu langsam abgebaut und sammelt sich.'},
      {t:'Er sorgt für eine schnellere Aufnahme im Darm', fb:'Die Kurve steigt nicht früher, sondern höher.'},
      {t:'Er wirkt wie eine zweite Tablette', fb:'Es wird kein Wirkstoff hinzugefügt. Der vorhandene bleibt nur länger da.'}
    ], explain:'Dieser Effekt hält bei Grapefruit noch einen Tag an. Es reicht also nicht, nur den Abstand zu vergrößern.'});
  }},
  { title:'Im Beipackzettel nachsehen', lvl:2, render(S, el){
    S.stage.innerHTML = P(`<div style="font-family:ui-monospace,monospace;font-size:14px;line-height:1.75;background:#f7f4ec;color:#1b2130;padding:16px;border-radius:10px;box-shadow:0 8px 26px rgba(0,0,0,.45)" id="bpz">
      <b>Abschnitt 2: Was müssen Sie vor der Einnahme beachten?</b><br>
      <span class="flag">Informieren Sie Ihren Arzt, wenn Sie weitere Arzneimittel einnehmen.</span><br>
      <span class="flag">Nehmen Sie die Tabletten unzerkaut mit einem Glas Wasser ein.</span><br>
      <span class="flag" data-ok="1">Nehmen Sie die Tabletten nicht zusammen mit Milch, Joghurt oder Käse ein.</span><br>
      <span class="flag">Die Wirkung kann bei gleichzeitiger Sonnenbestrahlung Hautreaktionen verstärken.</span><br>
      <span class="flag">Bei Kindern unter acht Jahren nicht anwenden.</span></div>
      <p class="small muted">Tippe den Satz an, der zu Fall 1 passt.</p>`);
    el.innerHTML = `<p>Der Kakao von Fall 1 steht nicht wörtlich im Zettel. Finde trotzdem den passenden Satz.</p>`;
    let done=false;
    S.stage.querySelectorAll('.flag').forEach(f=>{ f.onclick=()=>{ if(done) return;
      if(f.dataset.ok){ done=true; f.classList.add('hit'); S.score('q4', S.badQ?1:2);
        el.insertAdjacentHTML('beforeend','<div class="fb ok">Genau dieser Satz. Kakao ist Milch, auch wenn das Wort nicht dasteht. Solche Sätze muss man übersetzen können.</div>');
      } else { S.badQ=1; f.classList.add('miss'); } }; });
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'q5', kunde:'Die Jugendliche aus Fall 1 fragt: „Hilft das Mittel bei mir einfach nicht?“',
      opts:[
        {t:'Wahrscheinlich kommt zu wenig davon an, weil du es mit Kakao nimmst. Milchprodukte halten diesen Wirkstoff im Darm fest. Nimm die Tabletten mit Wasser und lass um die Einnahme herum ein paar Stunden Abstand zu Milch. Falls es dann immer noch nicht besser wird, sprich mit deiner Ärztin.', ok:true, fb:'Vollständig: Grund, Lösung und wann sie wieder zum Arzt soll.'},
        {t:'Dann nimm einfach die doppelte Menge.', fb:'Nein. Die Menge ändert niemand eigenmächtig, und das Problem bliebe bestehen.'},
        {t:'Das Mittel ist schlecht, verlang ein anderes.', fb:'Zu früh. Erst prüfen, ob es richtig eingenommen wird.'},
        {t:'Trink statt Kakao Grapefruitsaft.', fb:'Das wäre vom Regen in die Traufe.'}
      ], arzt:'Wenn ein verordnetes Medikament nach der vereinbarten Zeit nicht wirkt, gehört das immer zurück zum Arzt.'});
  }},
  A.finishStep()]
});

/* ===================== Stunde 11: Zahnarzt-Detektiv ===================== */
A.room({
  id:'zahn', no:11, lesson:11, name:'Der Zahnarzt-Detektiv', q:'Warum spürt man beim Zahnarzt nichts?',
  code:'ZAHN',
  tasks:[{id:'z1',max:3,k:'UF',t:'Einstichstelle finden'},{id:'z2',max:2,k:'UF',t:'Nerv als Kabel'},
         {id:'z3',max:2,k:'E',t:'Betäubung bei Entzündung'},{id:'z4',max:3,k:'B',t:'Azubi-Karte dicke Backe'}],
  steps:[
  { title:'Der Fall', render(S, el){
    S.stage.innerHTML = P(`<h3>Der Nerv ist eine Leitung</h3>
      <svg viewBox="0 0 360 150" style="width:100%">
        <defs><filter id="zg"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
        <path d="M66 72 L160 72" stroke="#ffcf3f" stroke-width="8" stroke-linecap="round" filter="url(#zg)"/>
        <path d="M188 72 L300 72" stroke="#44527a" stroke-width="8" stroke-linecap="round" stroke-dasharray="3 9"/>
        <g><path d="M34 54 h30 v26 q0 16 -15 16 q-15 0 -15 -16 z" fill="#e8eefc" stroke="#aebbd6" stroke-width="2"/>
          <text x="49" y="120" text-anchor="middle" font-size="12" fill="#9fb0cf" font-family="Lexend,sans-serif">Zahn</text></g>
        <g><ellipse cx="320" cy="72" rx="26" ry="22" fill="#2fbf83" opacity=".85"/>
          <path d="M302 66 q10 -8 18 0 q8 -8 18 2" stroke="#0b3b26" stroke-width="3" fill="none" stroke-linecap="round"/>
          <text x="320" y="120" text-anchor="middle" font-size="12" fill="#9fb0cf" font-family="Lexend,sans-serif">Gehirn</text></g>
        <g><rect x="160" y="56" width="26" height="32" rx="7" fill="#b81d22" stroke="#ff6b72" stroke-width="2"/>
          <text x="173" y="40" text-anchor="middle" font-size="13" fill="#ff8d92" font-family="Lexend,sans-serif" font-weight="700">Betäubung</text>
          <path d="M173 88 l0 14" stroke="#ff6b72" stroke-width="2"/></g>
      </svg>
      <p class="small muted">Links vom Stöpsel leuchtet die Leitung noch, rechts davon kommt nichts mehr an.
        Deshalb spürt das Gehirn den Zahn nicht mehr.</p>`);
    el.innerHTML = `<div class="case"><div class="av">🦷</div><div><b>Jonas, 23:40 Uhr, mit dicker Backe</b><br>
      „Ich war heute beim Zahnarzt. Die Spritze hat kaum gewirkt, es hat trotzdem wehgetan. Die Ärztin meinte, das liegt an der Entzündung. Warum?“</div></div>`;
    A.choice(S, el, {id:'z2', q:'<b>Was macht die Betäubung am Nerv?</b>', opts:[
      {t:'Sie blockiert an einer Stelle die kleinen Tore, durch die das Signal weiterläuft', ok:true, fb:'Richtig. Wieder Schlüssel und Schloss, diesmal als Stöpsel in einem Tor.'},
      {t:'Sie schaltet das Gehirn aus', fb:'Dann wäre man bewusstlos. Die Betäubung wirkt nur örtlich.'},
      {t:'Sie macht den Zahn hart', fb:'Mit dem Zahn selbst hat sie nichts zu tun.'},
      {t:'Sie betäubt das Zahnfleisch von außen', fb:'Sie wirkt am Nerv, nicht an der Oberfläche.'}
    ]});
  }},
  { title:'Wo wurde gespritzt?', lvl:2, render(S, el){
    S.stage.innerHTML = P(`<h3>Die taube Stelle ist markiert</h3>
      <svg viewBox="0 0 360 250" style="width:100%" id="face">
        <defs><filter id="ng"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
        <!-- Kopf im Profil, nach links schauend -->
        <path d="M196 24 C252 24 294 66 294 122 C294 150 288 172 278 190 C270 206 266 224 266 250
                 L136 250 C136 226 130 212 120 200 C108 186 98 168 96 148 C86 146 80 136 82 126
                 C84 116 92 112 100 114 C104 62 142 24 196 24 z"
              fill="#2d3a5c" stroke="#4a5a84" stroke-width="2"/>
        <!-- Umriss bleibt bewusst schlicht: es geht um den Nerv, nicht um ein Gesicht -->
        <!-- Unterkiefer -->
        <path d="M118 166 C136 196 198 210 246 196 C262 191 270 180 270 166" fill="none" stroke="#7d8cb8" stroke-width="3.5" opacity=".9"/>
        <!-- Zähne im Unterkiefer -->
        <g fill="#e8eefc" stroke="#aebbd6" stroke-width="1.5">
          <rect x="120" y="168" width="13" height="15" rx="3"/><rect x="138" y="170" width="13" height="16" rx="3"/>
          <rect x="156" y="172" width="14" height="17" rx="3"/><rect x="175" y="174" width="15" height="18" rx="3"/>
          <rect id="molar" x="195" y="174" width="17" height="19" rx="3"/></g>
        <!-- Nerv: vom Kieferwinkel hinten nach vorn bis zur Lippe -->
        <path id="nerve" d="M268 150 C250 166 230 176 206 183 C182 190 150 188 124 178"
              stroke="#ffcf3f" stroke-width="5" fill="none" stroke-linecap="round" filter="url(#ng)"/>
        <!-- taube Zone -->
        <ellipse cx="170" cy="182" rx="62" ry="26" fill="#64b8ff" opacity=".3"/>
        <ellipse cx="116" cy="172" rx="22" ry="14" fill="#64b8ff" opacity=".3"/>
        <text x="150" y="232" text-anchor="middle" font-size="13" fill="#9bd0ff" font-family="Lexend,sans-serif">taub: Backenzahn und halbe Unterlippe</text>
        <g id="spots"></g></svg>
      <p class="small muted">Gelb ist der Nerv, blau ist taub. Tippe die Stelle an, an der die Betäubung sitzen muss.</p>`);
    const spots=[{x:268,y:150,ok:true},{x:204,y:180,ok:false},{x:122,y:178,ok:false},{x:190,y:60,ok:false}];
    const g=S.stage.querySelector('#spots');
    spots.forEach((s,i)=>{ const c=document.createElementNS('http://www.w3.org/2000/svg','circle');
      c.setAttribute('cx',s.x); c.setAttribute('cy',s.y); c.setAttribute('r',15);
      c.setAttribute('fill','rgba(255,255,255,.18)'); c.setAttribute('stroke','#fff'); c.setAttribute('stroke-width','3');
      c.setAttribute('stroke-dasharray','5 4'); c.setAttribute('class','zspot');
      c.style.cursor='pointer';
      c.onclick=()=>{ if(g.dataset.d) return;
        if(s.ok){ g.dataset.d=1; c.setAttribute('fill','#36d195'); c.setAttribute('stroke-dasharray',''); c.setAttribute('stroke','#0b1120');
          el.querySelector('#zFb').innerHTML='<div class="fb ok">Richtig. Gespritzt wird <b>vor</b> der tauben Stelle, am Anfang des Nervs. Alles, was dahinter an diesem Nerv hängt, wird taub – darum auch die Lippe.</div>';
          S.score('z1', S.badZ?2:3);
        } else { S.badZ=1; c.setAttribute('fill','#e3262b'); c.setAttribute('stroke-dasharray','');
          el.querySelector('#zFb').innerHTML='<div class="fb no">Dort ist schon alles taub. Überleg, von welcher Seite das Signal kommt.</div>'; };
      };
      g.append(c); });
    el.innerHTML = `<p>Taub sind der Backenzahn <b>und</b> die halbe Lippe, obwohl nur an einer Stelle gespritzt wurde.</p><div id="zFb"></div>`;
    A.tip(S, el, '<p>Das Signal läuft vom Zahn zum Gehirn. Der Stöpsel muss auf diesem Weg sitzen, und zwar noch vor allen tauben Stellen.</p>');
  }},
  { title:'Warum wirkt sie schlechter?', lvl:3, render(S, el){
    el.innerHTML = `<p>In entzündetem Gewebe ist es <b>saurer</b> als sonst. Den pH-Wert kennst du aus der Haut-Reihe und aus der Klassenarbeit.</p>`;
    A.choice(S, el, {id:'z3', q:'<b>Warum wirkt die Betäubung bei einer Entzündung schlechter?</b>', opts:[
      {t:'Im sauren Gewebe wird der Wirkstoff so verändert, dass er schlechter in den Nerv hineinkommt', ok:true, fb:'Genau. Er ist zwar da, kommt aber nicht an sein Ziel. Darum spritzt die Zahnärztin manchmal nach oder betäubt weiter weg.'},
      {t:'Die Entzündung baut den Wirkstoff ab', fb:'Nicht sie, sondern die Leber baut ab, und das dauert länger.'},
      {t:'Durch die Schwellung ist kein Platz mehr', fb:'Platz ist nicht das Problem.'},
      {t:'Bakterien fressen den Wirkstoff', fb:'Das tun sie nicht.'}
    ]});
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'z4', kunde:'Jonas fasst sich an die Backe: „Und was mach ich jetzt heute Nacht?“',
      opts:[
        {t:'Die Betäubung lässt nach ein paar Stunden nach, das ist normal. Wichtiger ist die dicke Backe: Ruf heute Nacht den zahnärztlichen Notdienst an. Wenn die Schwellung schnell größer wird oder du schlechter schlucken oder atmen kannst, sofort 112.', ok:true, fb:'Richtig. Die dicke Backe ist das eigentliche Thema, nicht die Betäubung.'},
        {t:'Nimm zwei Schmerztabletten und leg dich hin.', fb:'Wieder eine Mengenempfehlung. Und eine Schwellung im Gesicht gehört angesehen.'},
        {t:'Kühl es und warte bis Montag.', fb:'Bei einer wachsenden Schwellung im Gesicht ist Warten gefährlich.'},
        {t:'Das ist normal nach dem Zahnarzt, kein Problem.', fb:'Eine dicke Backe mit Schmerzen ist nicht einfach normal.'}
      ], arzt:'Zahnärztlicher Notdienst nachts über die Nummer der Zahnärztekammer oder 116 117. Bei Schluck- oder Atemnot sofort 112.'});
  }},
  A.finishStep()]
});

/* ===================== Stunde 12: Superkeim-Schale ===================== */
A.room({
  id:'keim', no:12, lesson:12, name:'Die Superkeim-Schale', q:'Warum hilft das Antibiotikum nicht mehr?',
  code:'KEIM',
  tasks:[{id:'k1',max:2,k:'UF',t:'Bakterien oder Viren'},{id:'k2',max:3,k:'E',t:'Zu früh abgesetzt'},
         {id:'k3',max:2,k:'UF',t:'Resistent wird wer?'},{id:'k4',max:3,k:'B',t:'Azubi-Karte ohne Rezept'}],
  setup(S){ S.dish = null; },
  steps:[
  { title:'Der Fall', render(S, el){
    S.stage.innerHTML = P(`<div class="grid2"><div class="item" style="min-height:130px"><div class="em">🦠</div><b>${A.w('Bakterien')}</b>
      <div class="small muted">eine Zelle, vermehren sich selbst</div></div>
      <div class="item" style="min-height:130px"><div class="em">🧬</div><b>${A.w('Viren')}</b>
      <div class="small muted">keine Zelle, brauchen fremde Zellen</div></div></div>`);
    el.innerHTML = `<div class="case"><div class="av">😤</div><div><b>Herr Wenzel, 1:15 Uhr</b><br>
      „Ich hab seit drei Tagen Schnupfen und Husten. Geben Sie mir ein Antibiotikum, ich muss Montag wieder arbeiten.“ Als du ablehnst, wird er laut.</div></div>`;
    A.choice(S, el, {id:'k1', q:'<b>Was verursacht eine normale Erkältung fast immer?</b>', opts:[
      {t:'Viren', ok:true, fb:'Richtig. Und gegen Viren hilft ein Antibiotikum überhaupt nicht.'},
      {t:'Bakterien', fb:'Nur selten. Die allermeisten Erkältungen kommen von Viren.'},
      {t:'Pilze', fb:'Sehr selten und nicht bei einer normalen Erkältung.'},
      {t:'Kälte allein', fb:'Kälte allein macht nicht krank, auch wenn der Name das nahelegt.'}
    ]});
  }},
  { title:'Die Petrischale', lvl:2, render(S, el){
    el.innerHTML = `<p>In der Schale sind 20 Bakterien. Ein paar davon sind von Natur aus widerstandsfähiger – das siehst du erst später.</p>
      <p><b>Gib das Antibiotikum und spiel die Tage durch.</b> Du entscheidest, wann du aufhörst.</p>
      <div class="row"><button class="btn" id="kDay">Tag weiter</button><button class="btn ghost" id="kStop">Behandlung beenden</button>
      <button class="btn ghost sm" id="kNew">Neue Schale</button></div>
      <div id="kOut" class="fb info" style="margin-top:10px"></div>
      <table id="kTab" style="margin-top:10px"><tr><th>Tag</th><th>normale Bakterien</th><th>widerstandsfähige</th></tr></table>`;
    const out=el.querySelector('#kOut'), tab=el.querySelector('#kTab');
    let bac, day, stopped, rows;
    const init=()=>{ bac = Array.from({length:20},(_,i)=>({id:i, res: i<2, dead:false}));
      day=0; stopped=false; rows=[]; tab.querySelectorAll('tr:not(:first-child)').forEach(r=>r.remove());
      out.className='fb info'; out.innerHTML='Tag 0: 20 Bakterien. Noch nichts gegeben.'; paint(); };
    S.stage.innerHTML = P(`<div class="peHead"><span class="peK" id="kTag">Petrischale · Tag 0</span><b id="kZahl"></b></div>
      <div id="kDish"></div>
      <p class="small muted" style="text-align:center;margin-top:8px">Blau: normale Bakterien. Rot mit R: widerstandsfähig (<b>resistent</b>).</p>`);
    const dish = new A.Dish(S.stage.querySelector('#kDish'));
    S.cleanup.push(()=>dish.destroy());
    const paint=()=>{
      dish.set(bac);
      S.stage.querySelector('#kTag').textContent = 'Petrischale · Tag ' + day;
      const l = bac.filter(b=>!b.dead), r = l.filter(b=>b.res).length;
      S.stage.querySelector('#kZahl').textContent = l.length
        ? l.length + ' leben · ' + r + ' davon resistent (' + Math.round(r/l.length*100) + ' %)'
        : 'keine Bakterie lebt mehr';
    };
    const live=()=>bac.filter(b=>!b.dead);
    const step=()=>{
      day++;
      if(!stopped){ live().forEach(b=>{ if(!b.res && Math.random()<0.72) b.dead=true; else if(b.res && Math.random()<0.06) b.dead=true; }); }
      else { // nach dem Absetzen vermehren sich die Überlebenden
        const l=live(); l.forEach(b=>{ if(Math.random()<0.55 && bac.length<40) bac.push({id:bac.length, res:b.res, dead:false}); });
      }
      const n=live().filter(b=>!b.res).length, r=live().filter(b=>b.res).length;
      rows.push([day,n,r]);
      tab.insertAdjacentHTML('beforeend', `<tr><td>${day}</td><td>${n}</td><td>${r}</td></tr>`);
      paint();
      if(stopped && r>=6){ out.className='fb no';
        out.innerHTML = `<b>Tag ${day}:</b> Jetzt sind fast nur noch widerstandsfähige Bakterien da, und sie vermehren sich. Beim nächsten Mal hilft dieses Antibiotikum nicht mehr.`;
        S.score('k2', S.earlyStop?3:2); }
      else if(stopped){ out.className='fb no'; out.innerHTML = `<b>Tag ${day}:</b> Du hast abgesetzt. Die Überlebenden vermehren sich wieder – und das sind genau die widerstandsfähigen.`; }
      else if(n===0 && r>0){ out.className='fb info'; out.innerHTML = `<b>Tag ${day}:</b> Die normalen Bakterien sind weg, die ${r} widerstandsfähigen leben noch. <b>Jetzt entscheidet sich alles:</b> weitermachen oder aufhören?`; }
      else if(n===0 && r===0){ out.className='fb ok'; out.innerHTML = `<b>Tag ${day}:</b> Alle Bakterien sind weg, auch die widerstandsfähigen. So soll es sein: so lange einnehmen, wie verordnet.`;
        S.score('k2', 3); }
      else out.innerHTML = `<b>Tag ${day}:</b> ${n} normale, ${r} widerstandsfähige Bakterien.`;
    };
    el.querySelector('#kDay').onclick=step;
    el.querySelector('#kStop').onclick=()=>{ if(stopped) return; stopped=true;
      if(live().filter(b=>b.res).length>0) S.earlyStop=1;
      out.className='fb no'; out.innerHTML='Behandlung beendet. Spiel die nächsten Tage durch und sieh zu, was passiert.'; };
    el.querySelector('#kNew').onclick=init;
    init();
  }},
  { title:'Wer wird resistent?', lvl:2, render(S, el){
    el.innerHTML = '';
    A.choice(S, el, {id:'k3', q:'<b>Was wird bei dieser Geschichte eigentlich widerstandsfähig?</b>', opts:[
      {t:'Die Bakterien', ok:true, fb:'Richtig, und das ist der wichtigste Satz der Stunde: <b>Resistent werden die Bakterien, nicht der Mensch.</b>'},
      {t:'Der Mensch', fb:'Ein häufiger Irrtum. Der Mensch gewöhnt sich nicht an Antibiotika.'},
      {t:'Das Antibiotikum', fb:'Das Mittel verändert sich nicht. Es verändert sich, auf wen es trifft.'},
      {t:'Die Viren', fb:'Viren spielen hier keine Rolle.'}
    ], explain:'Deshalb gilt: ein Antibiotikum nur, wenn es wirklich nötig ist, und dann so lange wie verordnet. Reste gehören nicht in den Schrank.'});
    el.append(A.h(`<details class="tip"><summary>Profi: Warum gehen uns Antibiotika im Tierstall etwas an?</summary>
      <p>Auch im Stall überleben die widerstandsfähigen Bakterien. Über Fleisch, Gülle und Böden können sie zu uns gelangen. Resistenzen bleiben nicht dort, wo sie entstehen.</p></details>`));
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'k4', kunde:'Herr Wenzel wird lauter: „Jetzt stellen Sie sich nicht so an!“',
      opts:[
        {t:'Ich verstehe Ihren Ärger. Bei einer Erkältung sind fast immer Viren im Spiel, dagegen hilft ein Antibiotikum nicht – es würde nur widerstandsfähige Bakterien begünstigen. Gegen Husten und Schnupfen kann ich Ihnen etwas empfehlen. Wenn es nach ein paar Tagen schlimmer wird oder Fieber dazukommt, gehen Sie zum Arzt.', ok:true, fb:'So geht es: ernst nehmen, sachlich begründen, eine Alternative anbieten.'},
        {t:'Ohne Rezept gibt es das nicht, da kann ich nichts machen.', fb:'Stimmt, erklärt aber nichts. Der Kunde geht wütend und uninformiert.'},
        {t:'Na gut, ausnahmsweise.', fb:'Geht nicht. Antibiotika sind verschreibungspflichtig, und zwar aus genau diesem Grund.'},
        {t:'Nehmen Sie doch den Rest aus Ihrer letzten Packung.', fb:'Antibiotika-Reste sind ein eigenes Problem, kein Ausweg.'}
      ], arzt:'Zum Arzt bei hohem Fieber, Atemnot, starken Hals- oder Ohrenschmerzen oder wenn es nach etwa einer Woche schlechter statt besser wird.'});
  }},
  A.finishStep()]
});
})();
