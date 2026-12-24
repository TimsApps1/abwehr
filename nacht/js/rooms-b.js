/* Nachtdienst – Stationen der Stunden 7 bis 12 */
(function(){
'use strict';
const A = window.ND;
const P = h => `<div class="panel" style="background:var(--paper)">${h}</div>`;

/* ===================== Stunde 7: Schlüssel und Schloss ===================== */
A.room({
  id:'schloss', no:7, lesson:7, name:'Schlüssel und Schloss', q:'Zwei Schmerztabletten vor dem Spiel – gute Idee?',
  code:'4427',
  tasks:[{id:'s7',max:3,k:'B',t:'Vorher schon eine nehmen?'},{id:'s0',max:2,k:'UF',t:'Schlüssel und Schloss'},{id:'s1',max:2,k:'E',t:'Vermutung: Weiß die Tablette, wohin?'},{id:'s2',max:3,k:'UF',t:'Schlösser im Körper finden'},
         {id:'s3',max:2,k:'UF',t:'Nebenwirkung erklären'},{id:'s4',max:2,k:'E',t:'Grenzen des Modells'},
         {id:'s6',max:3,k:'K',t:'Erklär es selbst (offen)'},{id:'s5',max:3,k:'K',t:'Azubi-Karte Sport'}],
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
      {t:'Nein. Er fährt mit dem Blut überallhin und wirkt dort, wo sein Schloss sitzt.', ok:true, fb:'Genau. Aus Nacht 3 weißt du: Das Blut kommt überall vorbei.'},
      {t:'Ja, ein Wirkstoff sammelt sich dort, wo im Körper gerade etwas entzündet ist.', fb:'Das wäre praktisch. So gezielt sucht sich im Körper aber nichts seinen Weg.'},
      {t:'Nur bei einer Salbe bleibt er an Ort und Stelle, bei einer Tablette nicht.', fb:'Bei Salben stimmt das halbwegs. Gefragt ist aber, ob er überhaupt den Weg kennt.'}
    ]});
  }},
  { title:'Die Wörter dazu', lvl:1, render(S, el){
    el.innerHTML = '';

    A.luecke(S, el, {id:'s0', auftrag:'Setz die Wörter in den Text ein.',
      satz:'Ein Wirkstoff wirkt wie ein ___ . Er passt genau in eine bestimmte Stelle im Körper, seinen ___ . Dieselbe Stelle gibt es aber nicht nur dort, wo wir die Wirkung haben wollen. Deshalb entsteht an anderen Organen eine ___ .',
      loesungen:['Schlüssel','Wirkort','Nebenwirkung'], extra:['Beipackzettel','Wirkbereich'],
      fb:'Mit diesen drei Wörtern lässt sich der ganze Fall erklären. Wie die Stelle genau aussieht, ist von Wirkstoff zu Wirkstoff verschieden: Bei der Schmerztablette ist es eine kleine Fabrik in der Zelle, bei der Allergietablette eine Stelle am Zellrand.'});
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
        /* Zwei Fehlgriffe heisst: alle fuenf angetippt. Dafuer gibt es nichts. */
        if(found===3) S.score('s2', miss===0?3 : miss===1?1 : 0); };
      wrap.append(b); });
  }},
  { title:'Die Nebenwirkung', lvl:2, render(S, el){
    el.innerHTML = '';
    A.choice(S, el, {id:'s3', q:'<b>Warum bekommen manche Leute von Schmerztabletten Bauchweh, obwohl das Knie wehtut?</b>', opts:[
      {t:'Weil er auch zum Magen kommt und dort dasselbe Schloss besetzt', ok:true, fb:'Das erklärt fast jede Nebenwirkung: dasselbe Schloss am falschen Ort.'},
      {t:'Weil die harte Tablette auf dem Weg nach unten die Magenwand aufkratzt', fb:'Kaum. Auch ein Zäpfchen mit demselben Wirkstoff kann auf den Magen gehen — und das kommt nie am Magen vorbei.'},
      {t:'Weil viele sie mit zu wenig Wasser schlucken und sie dann im Magen liegen bleibt', fb:'Mit reichlich Wasser nehmen ist richtig. Die Nebenwirkung erklärt es trotzdem nicht.'},
      {t:'Weil sich der Magen mit der Zeit an den Wirkstoff gewöhnt und empfindlich wird', fb:'Gewöhnung gibt es bei manchen Mitteln. Hier geht es aber um etwas anderes.'}
    ], explain:'Eine ' + A.w('Nebenwirkung') + ' ist also keine Panne, sondern dieselbe Wirkung am falschen Ort.'});
    A.choice(S, el, {id:'s4', q:'<b>Was stimmt am Bild von Schlüssel und Schloss nicht ganz?</b>', opts:[
      {t:'Die Stelle ist hier gar kein Schloss am Zellrand, sondern eine kleine Fabrik in der Zelle', ok:true, fb:'Genau. Diese Schmerztablette blockiert ein Werkzeug <i>in</i> der Zelle. Ein echtes Schloss am Zellrand — einen <b>Rezeptor</b> — triffst du in Nacht 8 bei der Allergietablette. Ein Modell zeigt das Wichtige und lässt den Rest weg.'},
      {t:'Der Schlüssel passt oft nur ungefähr und geht wieder ab, statt stecken zu bleiben', fb:'Stimmt auch, das ist aber der kleinere Haken. Schau noch einmal nach, <i>wo</i> die Stelle liegt, die der Wirkstoff blockiert.'},
      {t:'Es stimmt eigentlich vollständig, man muss es sich nur klein genug vorstellen', fb:'Kein Modell stimmt vollständig. Sonst wäre es nicht das Modell, sondern die Sache selbst.'},
      {t:'Im Körper gibt es überhaupt keine passenden Stellen, das ist frei erfunden', fb:'Passende Stellen gibt es wirklich. Sie sehen nur nicht aus wie Türschlösser.'}
    ]});
  }},
  { title:'Vorher schon eine nehmen?', lvl:2, render(S, el){
    el.innerHTML = `<div class="case"><div class="av">⚖️</div><div>Im Verein erzählt jemand, er nehme vor jedem Spiel zwei Schmerztabletten, damit nichts wehtut.</div></div>`;
    A.choice(S, el, {id:'s7', q:'<b>Wie beurteilst du das? Wäge ab.</b>', opts:[
      {t:'Schmerz ist ein Warnsignal. Wer es vorher abschaltet, merkt eine Verletzung zu spät.', ok:true, fb:'Zwei Gründe, beide richtig: Warnsignal weg, Nebenwirkung bleibt.'},
      {t:'Wenn er damit besser spielt, spricht nichts dagegen.', fb:'Doch, zwei Dinge: das fehlende Warnsignal und der Magen.'},
      {t:'Das ist Doping und deshalb verboten.', fb:'Doping ist es nicht. Das Problem ist ein anderes.'},
      {t:'Schmerztabletten wirken nur, wenn schon etwas wehtut, also bringt es sowieso nichts.', fb:'Das stimmt so nicht. Sie wirken auch vorbeugend — genau das ist das Problem.'}
    ]});
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'s5', kunde:'Luan wartet: „Jetzt sagt doch einfach ja.“',
      opts:[
        {t:'Das Mittel schaltet nur das Warnsignal ab, nicht die Verletzung. Wer damit spielt, merkt nicht, wenn es schlimmer wird.', ok:true, fb:'Genau der Kern: Schmerz ist ein Warnsignal, kein Störgeräusch.'},
        {t:'Klar, nimm vorher zwei Stück, dann hältst du das Spiel locker durch. Danach kühlst du das Knie und am nächsten Tag ist es wieder gut.', fb:'Nein. Das ist eine Mengenempfehlung, und der Rat wäre obendrein gefährlich.'},
        {t:'Nimm lieber eine Salbe statt Tabletten, die reibst du direkt aufs Knie. Dann spürst du beim Spielen auch nichts und dein Magen bleibt verschont.', fb:'Eine Salbe betäubt nicht wie eine Spritze, und das Grundproblem bleibt genau dasselbe.'},
        {t:'Sport mit so einem Knie ist sowieso keine gute Idee. An deiner Stelle würde ich das Spiel einfach absagen und mich hinlegen.', fb:'Ohne Begründung hilft das niemandem weiter — und Luan macht es trotzdem.'}
      ], arzt:'Wenn das Knie geschwollen ist, nachgibt oder nach ein paar Tagen nicht besser wird: zum Arzt.'});
  }},
  { title:'Erklär es selbst', lvl:3, render(S, el){
    A.offen(S, el, {id:'s6',
      auftrag:'Erklär einem Mitschüler, der die Nacht verpasst hat, wie eine Nebenwirkung entsteht. Nimm das Beispiel Schmerztablette und Bauchweh.',
      hilfen:['Schloss', 'Blut', 'überall', 'falscher Ort'],
      kriterien:[
        'Der Wirkstoff fährt mit dem Blut durch den ganzen Körper, nicht nur zur kranken Stelle.',
        'Dasselbe Schloss, in das er passt, sitzt auch an anderen Orten – zum Beispiel im Magen.',
        'Eine Nebenwirkung ist deshalb dieselbe Wirkung am falschen Ort, keine Panne.'
      ],
      muster:'Eine Tablette weiß nicht, wo sie hinsoll. Der Wirkstoff fährt mit dem Blut überallhin und wirkt dort, wo sein Schloss sitzt. Das Schloss für ein Schmerzmittel gibt es aber nicht nur im Knie, sondern auch im Magen. Dort richtet dieselbe Wirkung Schaden an. Eine Nebenwirkung ist also kein Fehler des Medikaments, sondern dieselbe Wirkung am falschen Ort.'});
  }},
  A.finishStep()]
});

/* ===================== Stunde 8: Notfall-Ampel ===================== */
A.room({
  id:'wespe', no:8, lesson:8, name:'Notfall-Ampel', q:'Wespenstich: kühlen oder 112?',
  code:'4503',
  tasks:[{id:'w0',max:2,k:'UF',t:'Die Begriffe zum Stich'},{id:'w1',max:3,k:'B',t:'Anzeichen nach Dringlichkeit einstufen'},{id:'w2',max:2,k:'E',t:'Modell auf die Allergie anwenden'},
         {id:'w3',max:2,k:'UF',t:'Adrenalin-Pen'},{id:'w5',max:3,k:'K',t:'Erklär es selbst (offen)'},{id:'w4',max:3,k:'K',t:'Azubi-Karte Notfall'}],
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
  { title:'Die Begriffe zum Stich', lvl:1, render(S, el){
    el.innerHTML = '';

    A.ordne(S, el, {id:'w0', auftrag:'Ordne zu.',
      paare:[['Der Stoff, der Schwellung und Juckreiz macht','Histamin'], ['Das Mittel, das ihn an der Zelle blockiert','Allergietablette'], ['Die Spritze bei einer schweren Reaktion','Adrenalin-Pen']], extra:['Antibiotikum'],
      fb:'Welches davon wann dran ist, entscheidest du gleich selbst.'});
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
      onDone(r){ S.score('w1', r.richtig>=8 ? 3 : r.richtig>=6 ? 2 : r.richtig>=3 ? 1 : 0); S.lockNext(false); }
    });
    S.lockNext(true);
  }},
  { title:'Was im Körper passiert', lvl:2, render(S, el){
    S.stage.innerHTML = P(`<h3>Ein Schlüssel zu viel</h3>
      <p>Bei einer ${A.w('Allergie')} schüttet der Körper nach dem Stich sehr viel Histamin aus. Histamin ist ein Schlüssel, der die Blutgefäße weit macht. Dann sackt der Blutdruck ab und Flüssigkeit tritt ins Gewebe.</p>
      <p>Eine Allergietablette besetzt das Schloss, bevor Histamin hineinpasst. Der <b>Adrenalin-Pen</b> wirkt sofort in die andere Richtung: Er macht die Gefäße wieder eng und die Atemwege weit.</p>`);
    el.innerHTML='';
    A.choice(S, el, {id:'w2', q:'<b>Wie hilft eine Allergietablette?</b>', opts:[
      {t:'Sie besetzt das Schloss an der Zelle, in das sonst das Histamin passt', ok:true, fb:'Richtig, dasselbe ' + ND.w('Modell') + ' wie bei der Schmerztablette.'},
      {t:'Sie zerlegt das Histamin im Blut, bis nichts mehr davon übrig ist', fb:'Nein, sie zerlegt nichts. Sie belegt nur den Platz, bevor Histamin ihn bekommt.'},
      {t:'Sie macht das Gift an der Einstichstelle unschädlich, bevor es weiterwandert', fb:'Die Tablette wirkt im ganzen Körper, nicht an der Einstichstelle. Und sie wirkt erst, wenn das Gift längst im Blut ist. Übrigens: Eine Wespe lässt – anders als eine Honigbiene – keinen Stachel zurück.'}
    ]});
    A.choice(S, el, {id:'w3', q:'<b>Warum ruft man nach dem Adrenalin-Pen trotzdem 112?</b>', opts:[
      {t:'Weil seine Wirkung nachlässt, die Reaktion aber zurückkommen kann', ok:true, fb:'Genau. Denk an die Wirkkurve aus Nacht 3: Jede Wirkung geht auch wieder weg.'},
      {t:'Weil so ein Pen nur bei etwa der Hälfte der Leute richtig anspringt', fb:'Er funktioniert zuverlässig — nur eben nicht für immer. Darum geht der Notruf trotzdem raus.'},
      {t:'Weil ein benutzter Pen von der Krankenkasse nur mit Nachweis ersetzt wird', fb:'Darum geht es hier wirklich nicht. Gefragt ist der medizinische Grund.'}
    ]});
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'w4', kunde:'Der Vater aus Anruf 2 ist noch dran: „Sie kriegt schlecht Luft. Was soll ich machen?“',
      opts:[
        {t:'Wenn sie einen Adrenalin-Pen hat: sofort geben. Direkt danach 112 rufen und bei ihr bleiben.', ok:true, fb:'Richtig, und in dieser Reihenfolge: erst der Pen, dann der Notruf. Jede Minute ohne Adrenalin zählt, und telefonieren kann auch jemand anderes.'},
        {t:'Geben Sie ihr eine Allergietablette aus Ihrer Hausapotheke und warten Sie ab, ob es in den nächsten Minuten besser wird.', fb:'Bei Atemnot ist Abwarten gefährlich. Eine Tablette muss erst durch Magen und Darm — viel zu lange.'},
        {t:'Kühlen Sie die Einstichstelle mit einem feuchten Tuch und beobachten Sie genau, ob die Schwellung weiter zunimmt.', fb:'Das gilt für eine Schwellung am Arm. Bei Atemnot ist Beobachten die falsche Antwort.'},
        {t:'Setzen Sie sich ins Auto und fahren Sie mit ihr in die nächste Notaufnahme, das geht schneller als auf jemanden zu warten.', fb:'Selbst fahren kostet Zeit und ist riskant. Unter 112 kommt die Hilfe zu Ihnen.'},
        {t:'Rufen Sie 116 117 an, dort sitzt der ärztliche Bereitschaftsdienst und kann Ihnen sagen, was jetzt zu tun ist.', fb:'Falsche Nummer. 116 117 ist für Fälle ohne akute Gefahr. Bei Atemnot ist es 112, sofort.'}
      ], arzt:'Wer eine bekannte Allergie hat, trägt den Pen immer bei sich, auch auf Klassenfahrt, und die Lehrkräfte wissen Bescheid.'});
  }},
  { title:'Erklär es selbst', lvl:3, render(S, el){
    A.offen(S, el, {id:'w5',
      auftrag:'Schreib für den Aushang in der Apotheke auf: Woran erkennt man, dass ein Insektenstich ein Notfall ist, und was ist dann zu tun?',
      hilfen:['Atemnot', 'ganzer Körper', '112', 'Adrenalin-Pen'],
      kriterien:[
        'Gefährlich wird es, wenn Beschwerden den ganzen Körper betreffen, nicht nur die Stichstelle.',
        'Atemnot, Schwellung im Hals oder Kreislaufprobleme sind die Warnzeichen.',
        'Dann sofort 112 rufen und einen vorhandenen Adrenalin-Pen benutzen.'
      ],
      muster:'Eine dicke, heiße Schwellung an der Stichstelle ist unangenehm, aber meist harmlos: kühlen und beobachten. Gefährlich wird es, wenn der ganze Körper mitmacht – Ausschlag überall, Schwellung im Gesicht oder Hals, Atemnot, Schwindel. Dann sofort 112 rufen. Wer einen eigenen Adrenalin-Pen hat, benutzt ihn jetzt, auch wenn der Notruf schon läuft.'});
  }},
  A.finishStep()]
});

/* ===================== Stunde 9: Fingerhut ===================== */
A.room({
  id:'fingerhut', no:9, lesson:9, name:'Der schmale Grat', q:'Wie kann dieselbe Pflanze helfen und schaden?',
  code:'4688',
  tasks:[{id:'g0',max:2,k:'UF',t:'Pflanze, Wirkung, Nummer'},{id:'g1',max:2,k:'B',t:'Natürlich heißt nicht harmlos'},{id:'g2',max:3,k:'E',t:'Schmaler Wirkbereich'},
         {id:'g3',max:2,k:'UF',t:'Pflanze ist kein Medikament'},{id:'g4',max:3,k:'K',t:'Azubi-Karte Giftnotruf'}],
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
      {t:'Nein, viele Pflanzen sind giftig: Genau so wehren sie sich dagegen, gefressen zu werden.', ok:true, fb:'Richtig. „Natürlich“ und „harmlos“ sind zwei verschiedene Dinge.'},
      {t:'Ja, was in der Natur wächst, hat der Körper seit jeher vertragen.', fb:'Tollkirsche, Eibe, Fingerhut: alles natürlich gewachsen und alles giftig.'},
      {t:'Nur bei Pilzen stimmt das nicht, die sind ja auch keine Pflanzen.', fb:'Bei vielen Blütenpflanzen stimmt es genauso wenig. Pilze sind nicht die Ausnahme.'}
    ]});
  }},
  { title:'Pflanze, Wirkung, Nummer', lvl:1, render(S, el){
    el.innerHTML = '';

    A.ordne(S, el, {id:'g0', auftrag:'Ordne zu.',
      paare:[['Gartenpflanze mit einem herzwirksamen Stoff','Fingerhut'], ['Der schmale Bereich, in dem ein Stoff hilft','Wirkbereich'], ['Nummer bei Verdacht auf eine Vergiftung','0228 19240']], extra:['Heilpflanze'],
      fb:'Natürlich heißt nicht harmlos.'});
  }},
  { title:'Medizin und Gift', lvl:2, render(S, el){
    S.stage.innerHTML = '';
    el.innerHTML = `<p>Dasselbe Mittel aus derselben Pflanze: zu wenig tut nichts, zu viel bringt das Herz durcheinander.
      Dazwischen liegt ein schmaler Bereich, in dem es hilft.</p>`;
    A.Grat(S.stage, {
      key:'grat', name:'Der schmale Grat', runden:3, breite:11,
      briefT:'Taste dich an die richtige Menge heran',
      brief:`<p>Du stellst eine Menge ein und tippst auf <b>Geben</b>. Dann sagt dir das Herz, was passiert ist. <b>Wo der wirksame Bereich liegt, siehst du nicht.</b></p>
        <ul>
          <li>Zu wenig: nichts passiert. Du darfst höher gehen.</li>
          <li>Getroffen: der Herzschlag wird ruhig und kräftig.</li>
          <li>Zu viel: der Herzschlag stolpert. Dann muss die Gabe sofort gestoppt werden.</li>
        </ul>
        <p>Darum: <b>niedrig anfangen, in kleinen Schritten höher.</b> Wird der Herzschlag kräftiger, bist du nah dran. Fünf Gaben pro Patient, je früher du triffst, desto mehr Punkte.</p>`,
      onDone(r){ S.score('g2', r.treffer>=3 ? 3 : r.treffer>=2 ? 2 : r.treffer ? 1 : 0); S.lockNext(false); }
    });
    S.lockNext(true);
    el.append(A.h(`<p class="small muted">Bei den meisten Medikamenten ist dieser Bereich breiter als hier. Deshalb steht die Menge trotzdem bei jedem Mittel im Zettel.
      Beim Fingerhut ist er so schmal, dass die Menge genau stimmen muss. Deshalb stellt ein Arzt sie langsam ein und niemand macht das selbst.</p>`));
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'g4', kunde:'Frau Brinkmann wartet: „Muss ich mir Sorgen machen?“',
      opts:[
        {t:'Rufen Sie sofort den Giftnotruf: 0228 19240. Nehmen Sie ein Stück der Pflanze mit zum Arzt. Fingerhut ist in allen Teilen giftig.', ok:true, fb:'Richtig: Giftnotruf, Arzt, Pflanzenteil mitnehmen. Genau so steht es in jeder Anleitung.'},
        {t:'Warten Sie erst einmal ab, ob ihm überhaupt schlecht wird. Bei einem einzelnen Blatt passiert einem Dreijährigen meistens gar nichts.', fb:'Bei einer bekannt giftigen Pflanze wartet man nicht ab, schon gar nicht bei einem dreijährigen Kind.'},
        {t:'Geben Sie ihm ein großes Glas Milch zu trinken, das bindet das Gift im Magen und verdünnt es gleichzeitig.', fb:'Ein alter Hausmittel-Irrtum. Milch kann die Aufnahme mancher Gifte sogar beschleunigen.'},
        {t:'Lassen Sie ihn erbrechen, am besten mit Salzwasser, damit das Gift wieder herauskommt, bevor es wirken kann.', fb:'Erbrechen auszulösen ist gefährlich und wird seit Langem nicht mehr empfohlen. Salzwasser schon gar nicht.'},
        {t:'Rufen Sie 116 117 an und lassen Sie sich für morgen einen Termin geben.', fb:'Der Bereitschaftsdienst vergibt Termine. Bei Verdacht auf eine Vergiftung zählen Minuten — dafür gibt es den Giftnotruf.'}
      ], arzt:'Bei Verdacht auf eine Vergiftung immer Giftnotruf. Bei Bewusstlosigkeit, Krampfanfall oder Atemnot sofort 112.'});
  }},
  { title:'Warum kein Tee?', lvl:3, render(S, el){
    el.innerHTML = '';
    A.choice(S, el, {id:'g3', q:'<b>Warum kocht man aus Fingerhut keinen Tee, obwohl er ein Herzmittel liefert?</b>', opts:[
      {t:'Weil in jedem einzelnen Blatt anders viel steckt — und bei einem so schmalen Bereich ist das gefährlich.', ok:true, fb:'Das ist der Punkt. Im Medikament ist die Menge genau abgemessen, im Blatt nicht.'},
      {t:'Weil heißes Wasser den Wirkstoff zerstört und im Tee am Ende nichts Wirksames mehr übrig ist.', fb:'Nicht zuverlässig. Auf so etwas könnte man sich bei einem Herzmittel nie verlassen.'},
      {t:'Weil Fingerhut bei uns selten geworden ist und man ihn nicht einfach pflücken darf.', fb:'Er wächst im Sauerland in Massen an jedem Wegrand. Daran liegt es nicht.'},
      {t:'Weil man für den Wirkstoff ein Rezept braucht und sich sonst strafbar machen würde.', fb:'Das Rezept ist die Folge der Gefahr, nicht ihr Grund. Gefragt ist der Grund.'}
    ], explain:'Merke: Die Pflanze ist nie Medizin. Medizin wird daraus erst durch Reinigen und genaues Abmessen.'});
    el.append(A.h(`<details class="tip"><summary>Noch mehr Medizin aus Pflanzen</summary>
      <p><b>Weidenrinde</b> wurde schon in der Antike gegen Schmerzen gekaut. Daraus entstand später ein bekannter Schmerzmittel-Wirkstoff.
      <b>Mutterkorn</b>, ein Pilz auf Roggen, lieferte Mittel gegen Migräne und vergiftete im Mittelalter ganze Dörfer. Beides zeigt dasselbe: Erst das genaue Abmessen macht aus einem Gift ein Medikament.</p></details>`));
  }},
  A.finishStep()]
});

/* ===================== Stunde 10: Störenfried im Glas ===================== */
A.room({
  id:'glas', no:10, lesson:10, name:'Störenfried im Glas', q:'Warum wirkt die Tablette nicht?',
  code:'4714',
  tasks:[{id:'q7',max:3,k:'B',t:'Sicherheitshalber nur Wasser?'},{id:'q0',max:2,k:'UF',t:'Was im Glas ist'},{id:'q1',max:2,k:'E',t:'Vermutung Milch'},{id:'q2',max:3,k:'E',t:'Kurven vergleichen'},
         {id:'q3',max:2,k:'E',t:'Grapefruit erklären'},{id:'q4',max:2,k:'K',t:'Satz im Beipackzettel finden'},
         {id:'q6',max:3,k:'K',t:'Erklär es selbst (offen)'},{id:'q5',max:3,k:'K',t:'Azubi-Karte'}],
  steps:[
  { title:'Zwei Fälle', render(S, el){
    S.stage.innerHTML = P(`<div class="shelf"><div class="item"><div class="em">💧</div>Wasser</div>
      <div class="item"><div class="em">🥛</div>Milch oder Kakao</div><div class="item"><div class="em">🍊</div>Grapefruitsaft</div></div>
      <p class="small muted">Zwei verschiedene Mittel, drei Getränke. Beide Male entscheidet das Glas mit.</p>`);
    el.innerHTML = `<div class="case"><div class="av">💬</div><div><b>Fall 1</b><br>
      Eine Jugendliche nimmt seit zwei Wochen ein Antibiotikum gegen Pickel, immer zum Frühstück mit Kakao. Es wird nicht besser.</div></div>
      <div class="case"><div class="av">💬</div><div><b>Fall 2</b><br>
      Opa trinkt zu seinen Tabletten jeden Morgen ein großes Glas Grapefruitsaft. Ihm ist oft schwindelig.</div></div>
      <p>Ein Azubi sagt: <i>„Saft ist gesund, der kann nicht schaden.“</i></p>`;
    A.choice(S, el, {id:'q1', q:'<b>Was glaubst du: Kann ein Getränk ein Medikament verändern?</b>', opts:[
      {t:'Ja, es kann sowohl die Aufnahme als auch den Abbau stören', ok:true, fb:'Richtig, und zwar in beide Richtungen: zu wenig oder zu viel Wirkung.'},
      {t:'Nein, dem Wirkstoff ist egal, womit er heruntergespült wird', fb:'Leider nicht. Auf der nächsten Seite siehst du den Unterschied in drei Kurven.'},
      {t:'Nur bei Alkohol, der verträgt sich mit vielen Mitteln nicht', fb:'Alkohol ist ein Fall, aber längst nicht der einzige. Auch harmlose Getränke mischen sich ein.'}
    ]});
  }},
  { title:'Was im Glas ist', lvl:1, render(S, el){
    el.innerHTML = '';

    A.luecke(S, el, {id:'q0', auftrag:'Setz die Getränke in den Text ein.',
      satz:'Was im Glas ist, entscheidet mit. ___ bindet bestimmte Antibiotika schon im Darm, sodass sie gar nicht erst ins Blut kommen. ___ bremst den Abbau in der Leber, dadurch bleibt zu viel Wirkstoff zu lange da. Zum Einnehmen passt fast immer ___ .',
      loesungen:['Milch','Grapefruitsaft','Leitungswasser'], extra:['Sprudelwasser','Kamillentee'],
      fb:'Zwei von drei Getränken ändern etwas — und zwar in verschiedene Richtungen.'});
  }},
  { title:'Drei Kurven', lvl:2, render(S, el){
    S.stage.innerHTML = P(`<h3>Wirkstoff im Blut, je nach Getränk</h3><svg class="curve" id="cvQ" style="height:250px"></svg>`);
    const c=new A.Curve(S.stage.querySelector('#cvQ'),{tmax:10, ymax:1.8*A.REF, look:'dots'}); S.cleanup.push(()=>c.destroy());
    const w=A.simDose({form:'tablette'}), m=A.simDose({form:'tablette',milk:true}), g=A.simDose({form:'tablette',grape:true});
    c.set([{fn:t=>w(t).B,color:'#2fbf83',w:4,label:'mit Wasser'},
           {fn:t=>m(t).B,color:'#64b8ff',w:4,dash:'7 5',label:'mit Milch'},
           {fn:t=>g(t).B,color:'#b81d22',w:4,label:'mit Grapefruitsaft'}]);
    el.innerHTML = `<p>Vergleiche die drei Kurven mit dem grünen Streifen.</p>`;
    A.choice(S, el, {id:'q2', q:'<b>Was macht die Milch?</b>', opts:[
      {t:'Sie hält einen Teil des Wirkstoffs im Darm fest, dadurch kommt zu wenig an', ok:true, fb:'Genau. Das Kalzium in der Milch bindet manche Wirkstoffe. Die blaue Kurve erreicht den grünen Streifen nie.'},
      {t:'Sie macht den Wirkstoff stärker, weil Fett ihn besser durch die Darmwand bringt', fb:'Schau auf die blaue Kurve: Sie liegt tiefer als die grüne, nicht höher.'},
      {t:'Sie beschleunigt die Aufnahme, deshalb ist die Wirkung schneller vorbei', fb:'Die blaue Kurve ist nicht früher oben, sondern flacher. Es geht um weniger, nicht um schneller.'}
    ]});
    A.choice(S, el, {id:'q3', q:'<b>Und der Grapefruitsaft?</b>', opts:[
      {t:'Er schaltet den Abbau in Darmwand und Leber aus, deshalb kommt viel mehr im Blut an als vorgesehen', ok:true, fb:'Richtig. Normalerweise baut ein Enzym schon beim ersten Durchgang einen Teil ab. Grapefruit hemmt dieses Enzym — die rote Kurve liegt höher und bleibt länger oben. Sie bleibt zwar noch im grünen Streifen — wer aber jeden Morgen so nachlegt, sammelt von Tag zu Tag mehr an.'},
      {t:'Er sorgt dafür, dass der Darm den Wirkstoff viel schneller aufnimmt als sonst', fb:'Dann müsste die rote Kurve früher steigen. Sie steigt aber nicht früher, sondern höher.'},
      {t:'Er enthält selbst einen ähnlichen Stoff und wirkt deshalb wie eine zweite Tablette', fb:'Es kommt kein Wirkstoff dazu. Vom eigenen Wirkstoff geht nur weniger verloren.'}
    ], explain:'Dieser Effekt hält bei Grapefruit noch einen Tag an. Es reicht also nicht, nur den Abstand zu vergrößern.'});
  }},
  { title:'Im Beipackzettel nachsehen', lvl:2, render(S, el){
    S.stage.innerHTML = P(`<div class="bpz"><div class="bpzin" id="bpz">
      <b>Abschnitt 2: Was müssen Sie vor der Einnahme beachten?</b><br>
      <span class="flag">Informieren Sie Ihren Arzt, wenn Sie weitere Arzneimittel einnehmen.</span><br>
      <span class="flag">Nehmen Sie die Tabletten unzerkaut mit einem Glas Wasser ein.</span><br>
      <span class="flag" data-ok="1">Nehmen Sie die Tabletten nicht zusammen mit Milch, Joghurt oder Käse ein.</span><br>
      <span class="flag">Die Wirkung kann bei gleichzeitiger Sonnenbestrahlung Hautreaktionen verstärken.</span><br>
      <span class="flag">Bei Kindern unter acht Jahren nicht anwenden.</span></div></div>
      <p class="small muted">Tippe den Satz an, der zu Fall 1 passt.</p>`);
    el.innerHTML = `<p>Der Kakao von Fall 1 steht nicht wörtlich im Zettel. Finde trotzdem den passenden Satz.</p>`;
    let done=false;
    S.stage.querySelectorAll('.flag').forEach(f=>{ f.onclick=()=>{ if(done) return;
      if(f.dataset.ok){ done=true; f.classList.add('hit'); S.score('q4', !S.badQ?2 : S.badQ===1?1 : 0);
        el.insertAdjacentHTML('beforeend','<div class="fb ok">Genau dieser Satz. Kakao ist Milch, auch wenn das Wort nicht dasteht. Solche Sätze muss man übersetzen können.</div>');
      } else { S.badQ=(S.badQ||0)+1; f.classList.add('miss');
        if(S.badQ>=2) el.insertAdjacentHTML('beforeend','<div class="fb no">Hier hilft nur Lesen. Nimm dir den Satz vor, der zur Frage passt — für Punkte zählt dieser Schritt zwar nicht mehr, die Antwort willst du trotzdem haben.</div>');
      } }; });
  }},
  { title:'Sicherheitshalber nur Wasser?', lvl:2, render(S, el){
    el.innerHTML = `<div class="case"><div class="av">⚖️</div><div>Ein Azubi schlägt vor, man solle jedem Kunden einfach sagen: „Nehmen Sie alles nur mit Wasser.“</div></div>`;
    A.choice(S, el, {id:'q7', q:'<b>Wie beurteilst du das? Wäge ab.</b>', opts:[
      {t:'Als Faustregel ist das gut, als Auskunft zu wenig: Manche Mittel haben eigene Regeln, und die stehen im Beipackzettel.', ok:true, fb:'Richtig abgewogen: einfache Regel, aber kein Ersatz fürs Nachlesen.'},
      {t:'Ja, sag einfach immer Wasser: Das ist die sicherste Auskunft, sie stimmt in den allermeisten Fällen, und wir sparen uns das lange Blättern im Beipackzettel.', fb:'Sicher ist sie. Nur beantwortet sie die Frage nicht, die der Kunde wirklich gestellt hat — und die stand im Zettel.'},
      {t:'Nein, so eine Pauschalregel ist falsch und verunsichert die Leute nur.', fb:'Zu streng. Wasser ist wirklich fast immer richtig.'},
      {t:'Das ist egal, weil die Wirkung durch Getränke höchstens um ein paar Prozent schwankt.', fb:'Nicht egal. Schau auf die Kurven: Mit Milch wird der grüne Streifen nie erreicht, mit Grapefruitsaft liegt der Spiegel am oberen Rand und bleibt dort.'}
    ]});
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'q5', kunde:'Die Jugendliche aus Fall 1 fragt: „Hilft das Mittel bei mir einfach nicht?“',
      opts:[
        {t:'Vermutlich kommt zu wenig an: Milch hält diesen Wirkstoff im Darm fest. Nimm ihn mit Wasser. Hilft das nicht, geh zur Ärztin.', ok:true, fb:'Vollständig: Grund, Lösung und wann sie wieder zum Arzt soll.'},
        {t:'Dann nimm von jetzt an einfach die doppelte Menge, bis es endlich wirkt. Mehr Wirkstoff gleicht aus, was im Darm hängen bleibt.', fb:'Nein. Die Menge ändert niemand eigenmächtig — und das eigentliche Problem bliebe dabei bestehen.'},
        {t:'Dann taugt das Mittel nichts. Geh zurück in die Praxis und verlang ausdrücklich ein anderes, das bei dir auch wirklich wirkt.', fb:'Viel zu früh. Erst prüfen, ob es überhaupt richtig eingenommen wird.'},
        {t:'Trink es statt mit Kakao mit Grapefruitsaft, der ist auch süß und hält den Wirkstoff nicht im Darm fest.', fb:'Vom Regen in die Traufe: Grapefruit bremst den Abbau und treibt die Kurve nach oben.'}
      ], arzt:'Wenn ein verordnetes Medikament nach der vereinbarten Zeit nicht wirkt, gehört das immer zurück zum Arzt.'});
  }},
  { title:'Erklär es selbst', lvl:3, render(S, el){
    A.offen(S, el, {id:'q6',
      auftrag:'Im Beipackzettel steht, womit man eine Tablette einnehmen soll. Schreib auf, warum das dort steht, und nenn die beiden Richtungen, in die ein Getränk wirken kann.',
      hilfen:['Aufnahme', 'Abbau', 'zu wenig', 'zu viel'],
      kriterien:[
        'Ein Getränk kann die Aufnahme im Darm stören, dann kommt zu wenig im Blut an.',
        'Ein Getränk kann den Abbau in der Leber bremsen, dann sammelt sich zu viel an.',
        'Beides ändert nichts an der Menge in der Tablette, nur daran, was davon wirkt.'
      ],
      muster:'Mit dem Getränk entscheidet sich, wie viel vom Wirkstoff überhaupt wirkt. Milch bindet manche Wirkstoffe im Darm, dann kommt zu wenig ins Blut und das Mittel hilft nicht. Grapefruitsaft bremst den Abbau in der Leber, dann bleibt der Wirkstoff zu lange da und sammelt sich an. In der Tablette steckt beide Male gleich viel. Deshalb steht im Zettel: mit einem Glas Wasser.'});
  }},
  A.finishStep()]
});

/* ===================== Stunde 11: Zahnarzt-Detektiv ===================== */
A.room({
  id:'zahn', no:11, lesson:11, name:'Der Zahnarzt-Detektiv', q:'Warum spürt man beim Zahnarzt nichts?',
  code:'4825',
  tasks:[{id:'z7',max:3,k:'B',t:'Bis Montag warten?'},{id:'z0',max:2,k:'UF',t:'Vom Zahn zum Kopf'},{id:'z1',max:3,k:'E',t:'Aus den Anzeichen auf die Einstichstelle schließen'},{id:'z2',max:2,k:'UF',t:'Nerv als Kabel'},
         {id:'z3',max:2,k:'E',t:'Betäubung bei Entzündung'},{id:'z4',max:3,k:'K',t:'Azubi-Karte dicke Backe'}],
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
      {t:'Sie verstopft die kleinen Tore, durch die das Signal weiterläuft', ok:true, fb:'Richtig. Wieder Schlüssel und Schloss, diesmal als Stöpsel in einem Tor.'},
      {t:'Sie schaltet die Stelle im Gehirn aus, die den Schmerz aus dem Zahn empfängt', fb:'Dann wäre man bewusstlos oder überall taub. Die Betäubung wirkt nur an einer Stelle im Kiefer.'},
      {t:'Sie härtet den Zahn von innen, damit der Bohrer den Nerv nicht mehr erreicht', fb:'Mit dem Zahn selbst hat sie nichts zu tun. Sie wirkt am Nerv daneben.'},
      {t:'Sie betäubt das Zahnfleisch von außen, so wie eine Salbe auf der Haut', fb:'Eine Salbe gibt es auch, aber nur fürs Einstechen. Die Spritze wirkt tief am Nerv.'}
    ]});
  }},
  { title:'Vom Zahn zum Kopf', lvl:1, render(S, el){
    el.innerHTML = '';

    A.kette(S, el, {id:'z0', auftrag:'Tippe die Schritte in der richtigen Reihenfolge an: Wie kommt der Zahnschmerz ins Gehirn – und wie hört er wieder auf?',
      schritte:['Am Zahn entsteht ein Schmerzsignal.',
                'Das Signal läuft über den <b>Nerv</b> Richtung Gehirn.',
                'Im Gehirn kommt es an: Jetzt tut es weh.',
                'Die <b>Betäubung</b> legt sich um den Nerv und unterbricht die Leitung.',
                'Oben kommt nichts mehr an – der Schmerz ist weg, der Zahn aber nicht heil.'],
      fb:'Die Betäubung heilt nichts. Sie unterbricht nur die Leitung — darum muss die dicke Backe trotzdem heute Nacht angesehen werden.'});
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
  { title:'Bis Montag warten?', lvl:2, render(S, el){
    el.innerHTML = `<div class="case"><div class="av">⚖️</div><div>Jonas will bis Montag warten, weil er keine Lust auf den Notdienst hat. Die Backe ist seit zwei Stunden dicker geworden.</div></div>`;
    A.choice(S, el, {id:'z7', q:'<b>Wie beurteilst du das? Wäge ab.</b>', opts:[
      {t:'Bequem wäre es. Aber eine Schwellung, die wächst, gehört heute angesehen.', ok:true, fb:'Genau: Bequemlichkeit gegen Risiko, und hier gewinnt das Risiko.'},
      {t:'Wenn er Schmerzmittel nimmt und viel kühlt, kann er bis Montag warten.', fb:'Das Schmerzmittel nimmt den Schmerz, nicht die Ursache. Die Schwellung bleibt.'},
      {t:'Er soll warten, bis er Fieber bekommt, dann weiß er, dass es ernst ist.', fb:'Auf eine Verschlechterung zu warten ist bei einer Schwellung im Gesicht keine gute Idee.'},
      {t:'Dicke Backen gehen nach einer Behandlung immer von allein zurück.', fb:'Nicht immer. Eine Schwellung, die wächst, gehört angesehen.'}
    ]});
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'z4', kunde:'Jonas fasst sich an die Backe: „Und was mach ich jetzt heute Nacht?“',
      opts:[
        {t:'Dass die Betäubung nachlässt, ist normal. Die dicke Backe ist das Thema: Ruf den zahnärztlichen Notdienst. Bei Atemnot sofort 112.', ok:true, fb:'Richtig. Die dicke Backe ist das eigentliche Thema, nicht die Betäubung.'},
        {t:'Nimm zwei Schmerztabletten aus eurer Hausapotheke und leg dich hin. Morgen früh rufst du dann in der Praxis an und lässt dir einen Termin geben.', fb:'Wieder eine Mengenempfehlung. Und eine wachsende Schwellung im Gesicht gehört heute angesehen, nicht morgen.'},
        {t:'Kühl die Backe mit einem feuchten Tuch und warte bis Montag ab, dann hat deine Praxis wieder normal geöffnet.', fb:'Bei einer wachsenden Schwellung im Gesicht ist Warten gefährlich. Es gibt einen Notdienst.'},
        {t:'Das ist nach so einer Behandlung völlig normal und geht von selbst weg. Mach dir darüber heute Nacht keine Gedanken mehr.', fb:'Eine dicke Backe mit Schmerzen ist nicht einfach normal — das muss jemand ansehen.'},
        {t:'Ruf den Giftnotruf an, 0228 19240, der ist nachts immer besetzt.', fb:'Die Nummer stimmt, sie ist aber für Vergiftungen. Eine dicke Backe gehört zum zahnärztlichen Notdienst.'}
      ], arzt:'Zahnärztlicher Notdienst nachts über die Nummer der Zahnärztekammer oder 116 117. Bei Schluck- oder Atemnot sofort 112.'});
  }},
  { title:'Warum wirkt sie schlechter?', lvl:3, render(S, el){
    el.innerHTML = `<p>In entzündetem Gewebe ist es <b>saurer</b> als sonst. Den pH-Wert kennst du aus der Haut-Reihe und aus der Klassenarbeit.</p>`;
    A.choice(S, el, {id:'z3', q:'<b>Warum wirkt die Betäubung bei einer Entzündung schlechter?</b>', opts:[
      {t:'Im Sauren wird er so verändert, dass er kaum noch in den Nerv hineinkommt, wo er wirken müsste', ok:true, fb:'Genau. Er ist da, kommt aber nicht ans Ziel. Darum spritzt die Zahnärztin nach oder betäubt weiter weg.'},
      {t:'Die Entzündung baut den Wirkstoff gleich an Ort und Stelle ab, sodass am Nerv praktisch nichts mehr davon ankommt', fb:'Abgebaut wird in der Leber, und das dauert viel länger als die paar Minuten bis zur Wirkung. Der Wirkstoff ist am Nerv — er kommt nur nicht hinein.'},
      {t:'Durch die Schwellung ist im Gewebe kein Platz mehr für die Flüssigkeit', fb:'Platz ist nicht das Problem. Spritzen lässt sich die Betäubung ja offensichtlich.'},
      {t:'Die Bakterien in der Entzündung fressen den Wirkstoff einfach auf', fb:'Das tun sie nicht. Bakterien ernähren sich nicht von Betäubungsmitteln.'}
    ]});
  }},
  A.finishStep()]
});

/* ===================== Stunde 12: Superkeim-Schale ===================== */
A.room({
  id:'keim', no:12, lesson:12, name:'Die Superkeim-Schale', q:'Warum hilft das Antibiotikum nicht mehr?',
  code:'4936',
  tasks:[{id:'k7',max:3,k:'B',t:'Den Rest aufheben?'},{id:'k0',max:2,k:'UF',t:'Bakterien oder Viren'},{id:'k1',max:2,k:'UF',t:'Wogegen hilft ein Antibiotikum?'},{id:'k2',max:3,k:'E',t:'Behandlung zu Ende geführt'},
         {id:'k3',max:2,k:'UF',t:'Resistent wird wer?'},{id:'k5',max:3,k:'K',t:'Erklär es selbst (offen)'},{id:'k4',max:3,k:'K',t:'Azubi-Karte ohne Rezept'}],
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
  { title:'Bakterien oder Viren', lvl:1, render(S, el){
    el.innerHTML = '';

    A.ordne(S, el, {id:'k0', auftrag:'Ordne zu.',
      paare:[['Wirkt nur gegen Bakterien','Antibiotikum'], ['Verursachen eine normale Erkältung','Viren'], ['Bakterien, denen das Mittel nichts mehr anhaben kann','resistent']], extra:['Fieber'],
      fb:'Gegen Viren hilft ein Antibiotikum nicht. Gar nicht.'});
  }},
  { title:'Die Petrischale', lvl:2, render(S, el){
    el.innerHTML = `<p>In der Schale sind 20 Bakterien. Ein paar davon sind von Natur aus widerstandsfähiger – das siehst du erst später.</p>
      <p><b>Verordnet sind 7 Tage.</b> Spiel die Tage durch. Nach drei Tagen fühlt man sich meistens wieder gut – du entscheidest, ob du dann aufhörst.</p>
      <p class="small muted">Die Schale steht für die Infektion im Körper — deshalb arbeitet hier auch die körpereigene Abwehr mit.
      Sie braucht ein paar Tage, bis sie auf Touren ist, und je mehr Bakterien da sind, desto weniger schafft sie.
      Beides kannst du in der Tabelle verfolgen.</p>
      <div class="row"><button class="btn" id="kDay">Tag weiter</button><button class="btn ghost" id="kStop">Behandlung beenden</button>
      <button class="btn ghost sm" id="kNew">Neue Schale</button></div>
      <div id="kOut" class="fb info" style="margin-top:10px"></div>
      <table id="kTab" style="margin-top:10px"><tr><th>Tag</th><th>normale Bakterien</th><th>widerstandsfähige</th></tr></table>`;
    const out=el.querySelector('#kOut'), tab=el.querySelector('#kTab');
    let bac, day, stopped, rows;
    const init=()=>{ bac = Array.from({length:20},(_,i)=>({id:i, res: i<3, dead:false}));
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
    let gewarnt = false;
    const step=()=>{
      day++;
      if(!stopped){
        /* Das Antibiotikum wirkt nur auf die normalen Bakterien. Die
           widerstandsfaehigen stehen es durch - genau das heisst resistent. */
        live().forEach(b=>{ if(!b.res && Math.random()<0.78) b.dead=true; });
      } else {
        /* Nach dem Absetzen verdoppeln sich die Ueberlebenden jeden Tag. */
        live().forEach(b=>{ if(bac.length<60) bac.push({id:bac.length, res:b.res, dead:false}); });
      }
      /* Die koerpereigene Abwehr arbeitet immer, auch nach dem Absetzen - sie
         laesst sich nicht abschalten. Wie viel sie schafft, haengt davon ab,
         wie viele Bakterien da sind: Bei wenigen raeumt sie auf, bei vielen
         kommt sie nicht hinterher. Vorher war das eine feste Schwelle
         ("hoechstens fuenf"), und damit fuehrte Absetzen an Tag 5 in 95 von
         100 Faellen trotzdem zur Heilung - die Nacht belohnte genau das,
         wovor sie warnt. */
      const n0 = live().length;
      /* Nachsimuliert mit je 3000 Laeufen: Durchhalten heilt in 100 % der
         Faelle (im Schnitt an Tag 7,2), Absetzen nach Tag 3 fuehrt in 99 %
         zur Resistenz-Warnung, nach Tag 5 in 60 %, nach den verordneten
         7 Tagen nur noch in 11 %. */
      const pAbwehr = Math.max(0, Math.min(0.7, 0.12 * (day - 2)) * (1 - n0 / 12));
      if(pAbwehr > 0) live().forEach(b => { if(Math.random() < pAbwehr) b.dead = true; });
      const n=live().filter(b=>!b.res).length, r=live().filter(b=>b.res).length;
      rows.push([day,n,r]);
      tab.insertAdjacentHTML('beforeend', `<tr><td>${day}</td><td>${n}</td><td>${r}</td></tr>`);
      paint();
      /* Die Rueckmeldung richtet sich nach dem, was in der Tabelle steht, nicht
         danach, ob der Knopf "Behandlung beenden" gedrueckt wurde. Vorher stand
         unter einer leeren Schale der Satz, die Ueberlebenden vermehrten sich. */
      if(n===0 && r===0){
        out.className='fb ok';
        out.innerHTML = stopped
          ? `<b>Tag ${day}:</b> Diesmal ist es gut ausgegangen: Es waren so wenige übrig, dass die Abwehr sie noch erwischt hat. Darauf kann sich niemand verlassen — sieh dir an, was passiert, wenn du früher aufhörst.`
          : `<b>Tag ${day}:</b> Alle Bakterien sind weg, auch die widerstandsfähigen. Weil du durchgehalten hast, hatte die Abwehr am Ende leichtes Spiel. <b>Genau dafür nimmt man es so lange, wie es verordnet ist — nicht länger und nicht kürzer.</b>`;
        S.score('k2', stopped ? 2 : (day<=9 ? 3 : 2));
      }
      else if(r>=6){
        out.className='fb no';
        out.innerHTML = `<b>Tag ${day}:</b> Jetzt sind fast nur noch widerstandsfähige Bakterien da, und sie vermehren sich schneller, als die Abwehr nachkommt. Beim nächsten Mal hilft dieses Antibiotikum nicht mehr. <b>Nimm eine neue Schale und halte die 7 Tage durch.</b>`;
        if(!gewarnt){ gewarnt = true; S.score('k2', 1); }
      }
      else if(stopped){
        out.className='fb no';
        out.innerHTML = `<b>Tag ${day}:</b> Du hast abgesetzt. Von den ${n+r} Übriggebliebenen sind ${r} widerstandsfähig — und sie verdoppeln sich jeden Tag. Spiel weiter und sieh zu.`;
      }
      else if(n===0 && r>0 && day<5){
        out.className='fb info';
        out.innerHTML = `<b>Tag ${day}:</b> Die normalen Bakterien sind weg – deshalb fühlt man sich jetzt gesund. Die ${r} widerstandsfähigen leben aber noch. <b>Jetzt entscheidet sich alles:</b> weitermachen oder aufhören?`;
      }
      else if(n===0 && r>0){
        out.className='fb info';
        out.innerHTML = `<b>Tag ${day}:</b> Noch ${r} widerstandsfähige übrig. So wenige schafft die körpereigene Abwehr. Weiter so.`;
      }
      else out.innerHTML = `<b>Tag ${day}:</b> ${n} normale, ${r} widerstandsfähige Bakterien.`;
    };
    el.querySelector('#kDay').onclick=step;
    el.querySelector('#kStop').onclick=()=>{ if(stopped) return; stopped=true;
      out.className='fb no'; out.innerHTML='Behandlung beendet. Spiel die nächsten Tage durch und sieh zu, was passiert.'; };
    el.querySelector('#kNew').onclick=init;
    init();
  }},
  { title:'Wer wird resistent?', lvl:2, render(S, el){
    el.innerHTML = '';
    A.choice(S, el, {id:'k3', q:'<b>Was wird bei dieser Geschichte eigentlich widerstandsfähig?</b>', opts:[
      {t:'Die Bakterien', ok:true, fb:'Richtig, und das ist der wichtigste Satz dieser Nacht: <b>Resistent werden die Bakterien, nicht der Mensch.</b>'},
      {t:'Der Mensch', fb:'Ein häufiger Irrtum. Der Mensch gewöhnt sich nicht an Antibiotika.'},
      {t:'Das Antibiotikum', fb:'Das Mittel verändert sich nicht. Es verändert sich, auf wen es trifft.'},
      {t:'Die Viren', fb:'Viren spielen hier keine Rolle.'}
    ], explain:'Deshalb gilt: ein Antibiotikum nur, wenn es wirklich nötig ist, und dann so lange wie verordnet. Reste gehören nicht in den Schrank.'});
    el.append(A.h(`<details class="tip"><summary>Profi: Warum gehen uns Antibiotika im Tierstall etwas an?</summary>
      <p>Auch im Stall überleben die widerstandsfähigen Bakterien. Über Fleisch, Gülle und Böden können sie zu uns gelangen. Resistenzen bleiben nicht dort, wo sie entstehen.</p></details>`));
  }},
  { title:'Den Rest aufheben?', lvl:2, render(S, el){
    el.innerHTML = `<div class="case"><div class="av">⚖️</div><div>Nach fünf Tagen geht es dir gut, vier Tabletten sind übrig. Deine Mutter will sie für das nächste Mal aufheben.</div></div>`;
    A.choice(S, el, {id:'k7', q:'<b>Wie beurteilst du das? Wäge ab.</b>', opts:[
      {t:'Beides ist falsch: Die Packung gehört zu Ende genommen, solange sie verordnet ist — und übrig bleibt dann nichts zum Aufheben.', ok:true, fb:'Richtig. Aufheben und früh absetzen sind zwei Fehler auf einmal.'},
      {t:'Aufheben ist vernünftig: Dann hat man beim nächsten Infekt gleich etwas da, muss nicht erst zum Arzt und wirft keine halbe Packung weg, die noch lange haltbar ist.', fb:'Haltbar ist sie. Nur passt dasselbe Mittel beim nächsten Mal vielleicht gar nicht, und genommen wird es dann ohne Nachfrage.'},
      {t:'Man soll sie in die Toilette werfen, damit niemand sie findet.', fb:'Nicht in die Toilette. Arzneireste gehören in den Restmüll oder in die Apotheke.'},
      {t:'Das ist egal, Antibiotika werden nach ein paar Tagen sowieso unwirksam.', fb:'Sie bleiben haltbar. Das Problem ist ein anderes.'}
    ]});
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'k4', kunde:'Herr Wenzel wird lauter: „Jetzt stellen Sie sich nicht so an!“',
      opts:[
        {t:'Ich verstehe den Ärger. Bei einer Erkältung sind fast immer Viren im Spiel, dagegen hilft ein Antibiotikum nicht. Gegen Husten gebe ich etwas.', ok:true, fb:'So geht es: ernst nehmen, sachlich begründen, eine Alternative anbieten.'},
        {t:'Ohne Rezept gibt es das bei uns nicht, da kann ich leider überhaupt nichts machen. Das ist nun einmal so vorgeschrieben, und daran halten wir uns.', fb:'Stimmt sachlich, erklärt aber nichts. Der Kunde geht wütend und so uninformiert wie vorher wieder raus.'},
        {t:'Na gut, ausnahmsweise mache ich das heute für Sie, aber sagen Sie es bitte niemandem weiter und kommen Sie nicht noch einmal damit.', fb:'Geht nicht. Antibiotika sind verschreibungspflichtig — und zwar aus genau dem Grund, den du ihm gerade erklären könntest.'},
        {t:'Schauen Sie doch zu Hause einmal nach, ob von Ihrer letzten Packung noch etwas übrig ist, und nehmen Sie den Rest davon einfach auf.', fb:'Antibiotika-Reste sind ein eigenes Problem — angefangene Packungen sind nie eine volle Behandlung.'}
      ], arzt:'Zum Arzt bei hohem Fieber, Atemnot, starken Hals- oder Ohrenschmerzen oder wenn es nach etwa einer Woche schlechter statt besser wird.'});
  }},
  { title:'Erklär es selbst', lvl:3, render(S, el){
    A.offen(S, el, {id:'k5',
      auftrag:'Erklär in eigenen Worten, wie es dazu kommt, dass ein Antibiotikum beim nächsten Mal nicht mehr hilft. Beschreib dabei, was du in der Petrischale gesehen hast.',
      hilfen:['widerstandsfähig', 'resistent', 'vermehren', 'so lange wie verordnet'],
      kriterien:[
        'Einige Bakterien sind von Natur aus widerstandsfähig und überleben das Mittel.',
        'Setzt man zu früh ab, vermehren sich genau diese Überlebenden weiter.',
        'Resistent werden die Bakterien, nicht der Mensch.'
      ],
      muster:'In jeder Gruppe von Bakterien sind ein paar von Natur aus widerstandsfähiger. Das Antibiotikum räumt zuerst die normalen weg – deshalb fühlt man sich nach drei Tagen wieder gut. Hört man jetzt auf, bleiben nur die Widerstandsfähigen übrig und vermehren sich. Beim nächsten Mal hilft dieses Mittel dann nicht mehr. Wichtig: Resistent werden die Bakterien, nicht der Mensch.'});
  }},
  A.finishStep()]
});
})();
