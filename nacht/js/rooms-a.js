/* Nachtdienst – Stationen der Stunden 2, 4, 5 und 6 (bis zur Klassenarbeit) */
(function(){
'use strict';
const A = window.ND;
const P = (h) => `<div class="panel" style="background:var(--paper)">${h}</div>`;

/* ===================== Stunde 2: Wunder-Band ===================== */
A.room({
  id:'band', no:2, lesson:2, name:'Das Wunder-Band', q:'Macht das Band wirklich schneller?',
  code:'4071', free:true,
  tasks:[{id:'b5',max:3,k:'B',t:'Lohnt sich das Band?'},{id:'b0',max:2,k:'UF',t:'Begriffe zum Test'},{id:'b1',max:2,k:'E',t:'Testaufbau beurteilen'},{id:'b2',max:3,k:'E',t:'Störfaktor Üben erkennen'},
         {id:'b3',max:2,k:'E',t:'Fairen Test bauen'},{id:'b4',max:3,k:'K',t:'Azubi-Karte Werbung'}],
  setup(S){ S.mess = {ohne:[], mit:[]}; },
  steps:[
  { title:'Die Werbung', render(S, el){
    S.stage.innerHTML = P(`<div class="post"><div class="hd"><span class="av"></span><span>sprintpower_official</span></div>
      <p style="font-size:19px;font-weight:700">⚡ Das TurboBand ⚡</p>
      <p>„Seit ich das Band trage, bin ich 12 % schneller!“ – Mia, 15<br>„Unglaublich, sofort besserer Start.“ – Tom</p>
      <p class="small muted">Nur heute: 24,90 € statt 39,90 €</p></div>`);
    /* Die allererste Seite der Reihe war reiner Lesetext mit einem einzigen
       Weiter-Knopf - rund neunzig Woerter, bevor irgendetwas passiert.
       Jetzt steht die Frage sofort da, und sie kostet einen Tipp. */
    el.innerHTML = `<p>Eine Firma verkauft ein Armband und verspricht schnellere Reaktionen. Vier Kundenstimmen, ein Video, viele Herzchen.</p>
      <p><b>Was sagst du spontan?</b></p>
      <div class="opts" id="bSpontan">
        <button class="chip" type="button" data-v="nein">Glaube ich nicht</button>
        <button class="chip" type="button" data-v="ja">Könnte stimmen</button>
        <button class="chip" type="button" data-v="weiss">Keine Ahnung</button>
      </div>
      <div id="bSpFb"></div>`;
    el.querySelectorAll('#bSpontan button').forEach(b => b.onclick = () => {
      el.querySelectorAll('#bSpontan button').forEach(x => { x.disabled = true; });
      b.classList.add('on'); A.ton.plus();
      S.spontan = b.dataset.v;
      el.querySelector('#bSpFb').innerHTML = `<div class="fb info">
        ${b.dataset.v==='nein' ? 'Gutes Gefühl. Gleich zeigst du, dass es stimmt — mit Zahlen statt mit Meinung.'
          : b.dataset.v==='ja' ? 'Kann ja sein. Genau deshalb prüft man es, statt zu glauben.'
          : 'Ehrliche Antwort. Am Ende dieser Nacht hast du eine.'}
        <b>Wir prüfen das selbst.</b> Zuerst misst du deine Reaktionszeit ohne Band, dann mit.</div>`;
    });
  }},
  { title:'Begriffe zum Test', lvl:1, render(S, el){
    el.innerHTML = '';

    A.luecke(S, el, {id:'b0', auftrag:'Setz die Wörter in den Text ein.',
      satz:'Wer wissen will, ob das Band wirkt, braucht zwei Gruppen. Die ___ trägt das echte Band. Die ___ trägt ein gleich aussehendes Band ohne Wirkung. Dass man vom Üben allein schon schneller wird, ist ein ___ — er würde das Ergebnis erklären, ohne dass das Band irgendetwas getan hätte.',
      loesungen:['Testgruppe','Vergleichsgruppe','Störfaktor'], extra:['Nebenwirkung','Wirkbereich'],
      fb:'Ohne Vergleichsgruppe kann niemand sagen, ob das Armband gewirkt hat oder das Üben.'});
  }},
  { title:'Der Test', render(S, el){
    S.stage.innerHTML = '<div class="panel" id="rtHost"></div>';
    /* Zehn Messungen waren zu viel: Nach der vierten tippt man nur noch ab.
       Drei und drei reichen fuer den Mittelwert, um den es hier geht. */
    const rt = new A.React(S.stage.querySelector('#rtHost'), { need:3, res:S.mess,
      onDone(){ S.lockNext(false); } });
    S.cleanup.push(()=>rt.destroy());
    el.innerHTML = `<p>Dreimal ohne Band, danach dreimal mit. Tippe, sobald das Feld grün wird.</p>
      <p class="small muted">Nach sechs Messungen geht es weiter.</p>
      <p style="margin-top:12px" id="tgBox" hidden><button class="btn ghost sm" id="tgSkip">Das Feld reagiert nicht — mit Beispielwerten rechnen</button></p>`;
    /* Der Ausweg erscheint erst nach zwanzig Sekunden ohne gueltige Messung.
       Vorher stand er von Anfang an da und war der schnellste Weg durch die
       Nacht, in der es um eigenes Messen geht. */
    const tgT = setTimeout(() => { const bx = el.querySelector('#tgBox');
      if(bx && S.mess.mit.length < 3) bx.hidden = false; }, 20000);
    S.cleanup.push(() => clearTimeout(tgT));
    S.lockNext(S.mess.mit.length < 3);
    el.querySelector('#tgSkip').onclick = () => {
      S.mess.ohne.length = 0; S.mess.mit.length = 0;
      [312, 289, 341].forEach(v=>S.mess.ohne.push(v));
      [281, 304, 265].forEach(v=>S.mess.mit.push(v));
      S.beispiel = true;
      rt.redraw(); S.lockNext(false);
      el.querySelector('#tgSkip').outerHTML = '<p class="fb info small">Du rechnest jetzt mit Beispielwerten einer anderen Gruppe. Das Ergebnis der Auswertung bleibt dasselbe.</p>';
    };
  }},
  { title:'Lag es am Band?', lvl:2, render(S, el){
    const mo=S.mess.ohne, mm=S.mess.mit;
    const avg=a=>a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):0;
    const ao=avg(mo), am=avg(mm), diff=ao-am;
    S.stage.innerHTML = P(`<div class="bigres"><span class="rcK">Dein Ergebnis</span>
        <b class="bigres-n">${diff>0?'−':'+'}${Math.abs(diff)} ms</b>
        <span class="bigres-s">${diff>0?'schneller':'langsamer'} mit Band</span></div>
      <canvas class="rt2cv" id="bRes" style="height:170px"></canvas>
      <p class="small muted">Links die drei Versuche ohne Band, rechts die drei mit Band. Die gestrichelte Linie ist der Mittelwert.</p>`);
    (function(){
      const cv = S.stage.querySelector('#bRes');
      const paint = () => A.reactBars(cv, S.mess, 3);
      paint();
      const ro = new ResizeObserver(paint); ro.observe(cv);
      S.cleanup.push(()=>ro.disconnect());
    })();
    el.innerHTML = `<p>Viele messen mit Band bessere Werte. Trotzdem beweist das nichts.</p>`;
    A.choice(S, el, {id:'b2', q:'<b>Warum kann unser Test nicht zeigen, ob das Band wirkt?</b>', opts:[
      {t:'Weil erst ohne und dann mit Band gemessen wurde — der Unterschied kann vom Üben kommen.', ok:true, fb:'Genau. Wer sechsmal tippt, wird allein durch Übung besser. Band und Übung sind hier nicht zu trennen.'},
      {t:'Weil wir nur drei Versuche gemacht haben und einzelne Ausrutscher das Ergebnis stark verziehen.', fb:'Mehr Versuche wären besser. Das größere Problem ist aber die Reihenfolge: erst ohne, dann mit.'},
      {t:'Weil ein Haargummi etwas anderes ist als ein gekauftes Band mit Magneten darin.', fb:'Mag sein. Nur erklärt das nicht, warum die Werte im zweiten Durchgang besser wurden.'},
      {t:'Weil die Reaktion beim Tippen etwas anderes ist als die Reaktion beim Sport.', fb:'Darüber kann man streiten. Es erklärt aber nicht, woher der Unterschied kommt.'}
    ]});
    A.choice(S, el, {id:'b1', q:'<b>Was fehlt unserem Test noch?</b>', opts:[
      {t:'Eine zweite Gruppe, die kein Band trägt, zum Vergleich', ok:true, fb:'Richtig. Ohne Vergleich weiß niemand, was auch ohne Band passiert wäre.'},
      {t:'Eine schönere Verpackung für das Band', fb:'Das ändert an der Messung nichts, nur am Eindruck.'},
      {t:'Mehr Teilnehmer, am besten auch aus den anderen neunten Klassen', fb:'Mehr Leute helfen erst, wenn es überhaupt etwas zu vergleichen gibt.'}
    ]});
  }},
  { title:'Lohnt sich das Band?', lvl:2, render(S, el){
    el.innerHTML = `<div class="case"><div class="av">⚖️</div><div>Deine Freundin will das TurboBand kaufen. 25 Euro. Sie sagt: „Schaden kann es ja nicht.“</div></div>`;
    A.choice(S, el, {id:'b5', q:'<b>Wie beurteilst du das? Wäge ab.</b>', opts:[
      {t:'Schaden tut es kaum. Nur hat bisher niemand gezeigt, dass es etwas bringt — für 25 Euro zu wenig.', ok:true, fb:'Genau so klingt eine Abwägung: Risiko klein, Nutzen nicht belegt, Preis hoch.'},
      {t:'Wenn sie daran glaubt, wirkt es bei ihr vielleicht wirklich. Dann hat sie für ihr Geld etwas bekommen.', fb:'Dass man sich besser fühlt, ist echt. Für ein verkauftes Versprechen reicht das trotzdem nicht.'},
      {t:'Sie soll es kaufen und selbst ausprobieren. Wenn sie schneller wird, weiß sie es ja.', fb:'Genau das geht nicht: Ohne Vergleichsgruppe weiß sie nicht, ob das Band oder das Üben gewirkt hat.'},
      {t:'Auf keinen Fall. Solche Bänder sind gefährlich und können den Kreislauf stören.', fb:'Das stimmt nicht. Gefährlich ist es nicht — nur wirkungslos und teuer.'}
    ]});
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'b4', kunde:'Ein Kunde zeigt dir das Video und fragt: „Soll ich das kaufen? Die sagen doch alle, es hilft.“',
      opts:[
        {t:'Die Stimmen beweisen nichts — niemand weiß, was ohne Band passiert wäre. Beweisen würde das nur ein Test, bei dem das Los entscheidet, wer welches Band trägt.', ok:true, fb:'So argumentiert man sauber: nicht „Blödsinn“, sondern der fehlende Vergleich.'},
        {t:'Das ist glatter Betrug. Wer so etwas verkauft, nutzt gezielt aus, dass niemand nachrechnet. So etwas würde ich anzeigen, statt es überhaupt erst ins Regal zu stellen.', fb:'Zu weit. Vielleicht fühlen sich die Leute wirklich besser — bewiesen ist damit trotzdem nichts.'},
        {t:'Probieren Sie es ruhig aus. Schaden kann es nicht, und wenn Sie sich damit besser fühlen, haben Sie doch genau das erreicht, was Sie wollten.', fb:'Als Apotheke empfiehlt man nichts, wofür kein Beleg vorliegt. Sonst ist jedes Versprechen gleich viel wert.'},
        {t:'Das kann ich Ihnen nicht sagen. Fragen Sie besser jemanden, der sich mit Sportartikeln auskennt — wir verkaufen hier ja Medikamente.', fb:'Das kannst du besser: Du hast gerade selbst gemessen, warum der Beweis fehlt. Sag ihr das.'}
      ], arzt:'Wer wegen Schmerzen oder Verletzungen zu solchen Mitteln greifen will, gehört zum Arzt.'});
  }},
  { title:'Bau einen fairen Test', lvl:3, render(S, el){
    el.innerHTML = `<p>Du darfst den Test neu planen. Wähle für jede Zeile die faire Möglichkeit.</p>`;
    const qs=[
      {q:'Wer bekommt das Band?', opts:[{t:'Das Los entscheidet, wer in welche Gruppe kommt', ok:true},{t:'Wer sich dafür meldet'},{t:'Die Sportlichsten zuerst'}]},
      {q:'Was bekommt die andere Gruppe?', opts:[{t:'Ein gleiches Band ohne Wirkung', ok:true},{t:'Gar nichts, die warten nur ab'},{t:'Ein Pflaster um das Handgelenk herum'}]},
      {q:'Wann wird gemessen?', opts:[{t:'Erst alle gleich lange üben lassen, dann erst messen', ok:true},{t:'Einmal sofort, ganz zu Beginn'},{t:'Nur bei den Besten messen'}]}
    ];
    let ok=0, fehlklicks=0;
    qs.forEach((it,i)=>{
      const box=A.h(`<div class="task"><b>${it.q}</b><div class="opts col"></div><div class="fbx"></div></div>`);
      el.append(box); const w=box.querySelector('.opts');
      A.shuffle(it.opts).forEach(o=>{ const b=A.h(`<button class="chip">${o.t}</button>`);
        b.onclick=()=>{ if(box.dataset.d) return;
          if(o.ok){ box.dataset.d=1; b.classList.add('right'); ok++; box.querySelector('.fbx').innerHTML='<div class="fb ok">Fair.</div>';
            /* Zwei Punkte nur ohne Fehlversuch, sonst einer. Vorher gab es die volle
               Punktzahl auch nach sechs falschen Klicks. */
            if(ok===qs.length) S.score('b3', fehlklicks ? 1 : 2);
          } else { fehlklicks++; b.classList.add('wrong'); b.disabled=true; box.querySelector('.fbx').innerHTML='<div class="fb no">Damit wäre der Test unfair.</div>'; } };
        w.append(b); });
    });
    el.append(A.h(`<p class="small muted">Diese drei Regeln brauchst du später bei der Zuckerpille wieder.</p>`));
  }},
  A.finishStep()]
});

/* ===================== Stunde 4: Arzneiformen ===================== */
A.room({
  id:'formen', no:4, lesson:4, name:'Das Formen-Rennen', q:'Warum gibt es so viele Arzneiformen?',
  code:'4152',
  tasks:[{id:'f7',max:3,k:'B',t:'Immer die schnellste Form?'},{id:'f1',max:2,k:'E',t:'Vermutung zum Rennen'},{id:'f2',max:3,k:'UF',t:'Form und Person zuordnen'},
         {id:'f3',max:2,k:'UF',t:'Zerfallen ist nicht gelöst'},{id:'f4',max:2,k:'UF',t:'Schutzhülle und Magensäure'},
         {id:'f6',max:3,k:'K',t:'Erklär es selbst (offen)'},{id:'f5',max:3,k:'K',t:'Azubi-Karte Erbrechen'}],
  steps:[
  { title:'Der Fall', render(S, el){
    S.stage.innerHTML = P(`<h3>Fünf Formen, ein Wirkstoff</h3><div class="shelf">
      ${[['🥄','Saft'],['💊','Tablette'],['🫧','Brausetablette'],['🧈','Zäpfchen'],['🧴','Salbe']].map(([e,n])=>`<div class="item"><div class="em">${e}</div>${n}</div>`).join('')}</div>`);
    el.innerHTML = `<div class="case"><div class="av">📞</div><div><b>Herr Dalca, 1:40 Uhr</b><br>
      „Meine Tochter ist zwei. Ich habe ihr den Saft gegeben, aber sie hat ihn sofort wieder erbrochen. Was nun?“</div></div>
      <p>Bevor wir antworten: Warum gibt es überhaupt so viele ${A.w('Arzneiform','Arzneiformen')}?</p>`;
  }},
  { title:'Das Rennen', lvl:1, render(S, el){
    el.innerHTML = `<p><b>Erst tippen:</b> Welche Form bringt den Wirkstoff am schnellsten ins Blut?</p>`;
    A.choice(S, el, {id:'f1', q:'', opts:[
      {t:'Saft und Brausetablette, die sind beide schon gelöst', ok:true, fb:'Richtig, und zwar beide fast gleich schnell. Gelöst ist gelöst — der Wirkstoff muss nur noch aus dem Magen in den Darm.'},
      {t:'Nur die Brausetablette, weil sie sprudelt', fb:'Sie sprudelt, aber das Sprudeln ist nicht der Grund. Entscheidend ist, dass der Wirkstoff schon gelöst ist — und das gilt für den Saft genauso.'},
      {t:'Die ganze Tablette', fb:'Die muss erst zerfallen und sich lösen, das kostet Zeit.'},
      {t:'Die Tablette mit Schutzhülle', fb:'Die ist am langsamsten, sie öffnet sich erst im Darm.'}
    ]});
    S.stage.innerHTML = '<div class="panel" id="raceHost"></div>';
    const NAMEN = {brause:'Brausetablette', saft:'Saft', tablette:'Tablette', huelle:'mit Schutzhülle'};
    const race = new A.Race(S.stage.querySelector('#raceHost'), { tmax:8, dur:15, forms:[
        {key:'brause',   name:'Brause',   icon:'🫧', color:'#36d195'},
        {key:'saft',     name:'Saft',     icon:'🥄', color:'#ff7a5c'},
        {key:'tablette', name:'Tablette', icon:'💊', color:'#64b8ff'},
        {key:'huelle',   name:'Hülle',    icon:'🛡️', color:'#ffcf3f'}
      ],
      onEnd(ord){
        if(el.querySelector('#raceFb')) return;
        el.append(A.h(`<div class="fb ok" id="raceFb"><b>Reihenfolge im Ziel:</b> ${ord.map(k=>NAMEN[k]).join(' · ')}.<br>
          Je schneller der Wirkstoff gelöst im Darm ankommt, desto früher steigt die Kurve.
          Die <b>Höhe</b> der Spitze ändert sich dabei kaum — es ist ja überall gleich viel Wirkstoff drin.</div>`));
      }});
    S.cleanup.push(()=>race.destroy());
    el.append(A.h(`<p class="small muted">Vier Formen, gleich viel Wirkstoff. Das Ziel ist erreicht, wenn die Hälfte im Blut angekommen ist.</p>`));
  }},
  { title:'Zerfallen oder gelöst?', lvl:2, render(S, el){
    S.stage.innerHTML = P(`<h3>Drei Gläser Wasser</h3><div class="grid2" style="grid-template-columns:repeat(3,1fr)">
      ${[['ganze Tablette','liegt unten, kaum Veränderung'],['zerdrückte Tablette','trübe Wolke, Krümel am Boden'],['Brausetablette','sprudelt, dann klar']].map(([a,b])=>`<div class="item" style="min-height:120px"><b>${a}</b><div class="small muted" style="margin-top:6px">${b}</div></div>`).join('')}</div>
      <p class="small muted">Gezeichneter Laborfall, fairer Vergleich: gleich viel Wasser, gleiche Temperatur.</p>`);
    el.innerHTML = `<p>Im zweiten Glas ist die Tablette zwar <b>zerfallen</b>, aber die Krümel liegen am Boden.</p>`;
    A.choice(S, el, {id:'f3', q:'<b>Was bedeutet das für den Körper?</b>', opts:[
      {t:'Zerfallen reicht nicht — nur gelöster Wirkstoff kommt durch die Darmwand.', ok:true, fb:'Genau darum geht es. Zerfallen ist nur der erste von zwei Schritten.'},
      {t:'Zerfallen und gelöst ist am Ende dasselbe, nur mit einem anderen Wort.', fb:'Nein. Schau auf das zweite Glas: Es ist trüb und nicht klar, da liegt noch alles am Boden.'},
      {t:'Krümel werden sogar besser aufgenommen, weil sie viel kleiner sind als eine Tablette.', fb:'Kleiner ja, gelöst nein. Durch die Darmwand kommt nur, was wirklich gelöst ist.'}
    ]});
  }},
  { title:'Wer bekommt was?', lvl:2, render(S, el){
    el.innerHTML = `<p>Ordne jeder Person die passende Form zu.</p>`;
    const pairs=[
      {p:'Zweijähriges Kind mit Fieber', r:'Saft', why:'Lässt sich nach Gewicht abmessen und ist leicht zu schlucken.'},
      {p:'Kind, das alles sofort erbricht', r:'Zäpfchen', why:'Geht nicht durch den Magen, bleibt also drin.'},
      {p:'Prellung am Knie', r:'Salbe', why:'Wirkt vor allem dort, wo sie aufgetragen wird.'},
      {p:'Erwachsener, der Tabletten nicht schlucken kann', r:'Brausetablette', why:'Wird in Wasser aufgelöst und getrunken — und ist dabei so schnell wie ein Saft.'}
    ];
    const forms=['Saft','Zäpfchen','Salbe','Brausetablette'];
    let open=pairs.length;
    pairs.forEach(it=>{
      const box=A.h(`<div class="task"><b>${it.p}</b><div class="opts"></div><div class="fbx"></div></div>`);
      el.append(box); const w=box.querySelector('.opts');
      A.shuffle(forms).forEach(f=>{ const b=A.h(`<button class="chip">${f}</button>`);
        b.onclick=()=>{ if(box.dataset.d) return;
          if(f===it.r){ box.dataset.d=1; b.classList.add('right'); box.querySelector('.fbx').innerHTML=`<div class="fb ok">${it.why}</div>`;
            if(--open===0) S.score('f2', S.wrongF?2:3);
          } else { S.wrongF=1; b.classList.add('wrong'); b.disabled=true; } };
        w.append(b); });
    });
  }},
  { title:'Die Schutzhülle', lvl:2, render(S, el){
    S.stage.innerHTML = P(`<h3>Eine Kollegin zerkaut ihre Tabletten</h3>
      <svg class="curve" id="cvH" style="height:220px"></svg>
      <p class="small muted">Dieselbe Tablette, einmal ganz geschluckt, einmal zerkaut.</p>`);
    const c=new A.Curve(S.stage.querySelector('#cvH'),{tmax:8, look:'bars'}); S.cleanup.push(()=>c.destroy());
    const g=A.simDose({form:'huelle'}), z=A.simDose({form:'zerkaut'});
    c.set([{fn:t=>g(t).B,color:'#2fbf83',w:4,label:'ganz geschluckt'},{fn:t=>z(t).B,color:'#b81d22',w:4,dash:'7 5',label:'zerkaut'}]);
    el.innerHTML = `<p>Im Magen ist es stark sauer, der pH-Wert liegt bei etwa 1 bis 2. Das kennst du aus der Haut-Reihe.</p>
      <p>Die ${A.w('Schutzhülle')} löst sich erst im Darm auf. Sie schützt zweierlei: den Wirkstoff vor dem Magensaft — und bei manchen Mitteln den Magen vor dem Wirkstoff, der die Magenwand reizen würde.</p>`;
    A.choice(S, el, {id:'f4', q:'<b>Warum darf man solche Tabletten nicht zerkauen?</b>', opts:[
      {t:'Weil der Magensaft dann einen Teil zerstört und zu wenig ankommt', ok:true, fb:'Richtig. Darum steht auf der Packung: unzerkaut schlucken.'},
      {t:'Weil der Wirkstoff ohne Hülle sehr bitter schmeckt und man ihn nicht runterbekommt', fb:'Bitter ist er. Der Grund für die Hülle ist aber der Magensaft, nicht der Geschmack.'},
      {t:'Weil ohne Hülle alles auf einmal ins Blut geht und zu stark wirkt', fb:'Umgekehrt. Ohne Hülle kommt weniger an, nicht mehr.'},
      {t:'Weil die Hülle das Schlucken leichter macht und die Tablette sonst im Hals klebt', fb:'Rutschen tut sie besser. Dafür wäre aber keine säurefeste Hülle nötig.'}
    ]});
  }},
  { title:'Immer die schnellste Form?', lvl:2, render(S, el){
    el.innerHTML = `<div class="case"><div class="av">⚖️</div><div>Gelöste Formen wirken am schnellsten. Ein Azubi schließt daraus, man solle immer die Brausetablette nehmen.</div></div>`;
    A.choice(S, el, {id:'f7', q:'<b>Wie beurteilst du das? Wäge ab.</b>', opts:[
      {t:'Schnell ist nicht immer gut. Wer stundenlang etwas braucht, fährt mit einer langsamen Form besser.', ok:true, fb:'Genau: Der Vorteil hängt davon ab, was man erreichen will.'},
      {t:'Stimmt, schneller ist immer besser: Der Schmerz ist früher weg, und wer leidet, will nicht noch eine halbe Stunde warten, bis sich eine Tablette im Magen auflöst.', fb:'Beim akuten Schmerz hast du recht. Wer über Tage behandelt wird, braucht aber nicht den frühen Gipfel, sondern einen gleichmäßigen Spiegel.'},
      {t:'Nein, Brausetabletten sind ungesund wegen der vielen Kohlensäure.', fb:'Darum geht es nicht. Die Frage ist, wofür man die Form braucht.'},
      {t:'Das kann man nicht beantworten, dazu müsste man die Kurve kennen.', fb:'Die Kurve kennst du. Entscheiden musst du trotzdem selbst.'}
    ]});
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'f5', kunde:'Herr Dalca wartet: „Sie hat den Saft erbrochen. Was soll ich tun?“',
      opts:[
        {t:'Wenn ein Kind den Saft nicht bei sich behält, gibt es Zäpfchen — die gehen nicht durch den Magen. Was für Ihre Tochter passt, klären Sie bitte unter 116 117.', ok:true, fb:'Richtig: die Form erklären, die Menge dem ärztlichen Dienst überlassen.'},
        {t:'Geben Sie den Saft gleich noch einmal, am besten mit etwas Süßem dazu. Beim zweiten Mal bleibt er meistens drin, und dann wirkt er ja auch ganz wie vorgesehen.', fb:'Nie eine zweite Gabe empfehlen. Niemand weiß, wie viel vom ersten Mal im Kind geblieben ist.'},
        {t:'Nehmen Sie eine von Ihren Tabletten und geben Sie ihr die Hälfte davon. Das ist derselbe Wirkstoff, nur eben für Erwachsene gemacht.', fb:'Arzneimittel für Erwachsene gehören nie an ein Kleinkind — auch nicht halbiert.'},
        {t:'Warten Sie bis morgen früh und gehen Sie dann zum Kinderarzt. Über Nacht wird das Fieber von allein wieder etwas sinken.', fb:'Bei einem fiebernden Kleinkind, das erbricht, ist Abwarten zu wenig.'},
        {t:'Rufen Sie den Giftnotruf an, 0228 19240. Die sind rund um die Uhr besetzt und können Ihnen sagen, wie viel Ihre Tochter noch braucht.', fb:'Die Nummer gibt es wirklich, sie ist aber für Vergiftungen da. Hier ist unklar, wie wenig angekommen ist — das klärt 116 117.'}
      ], arzt:'Bei Kindern unter zwei Jahren, bei wiederholtem Erbrechen oder wenn das Kind schlapp wird: immer ärztlich klären lassen.'});
  }},
  { title:'Erklär es selbst', lvl:3, render(S, el){
    A.offen(S, el, {id:'f6',
      auftrag:'Frau Dalca ruft morgen wieder an und fragt: „Warum bekommt mein Kind jetzt ein Zäpfchen und nicht noch einmal Saft?“ Schreib deine Antwort auf.',
      hilfen:['Magen', 'Enddarm', 'Wirkstoff', 'aufnehmen', 'erbrechen'],
      kriterien:[
        'Der Saft muss durch den Magen und geht beim Erbrechen wieder mit hinaus.',
        'Das Zäpfchen nimmt einen anderen Weg und kommt vom Enddarm aus ins Blut.',
        'Deshalb bleibt der Wirkstoff auch dann im Körper, wenn das Kind erbricht.'
      ],
      muster:'Ein Saft muss zuerst in den Magen. Erbricht Ihr Kind, kommt der Wirkstoff wieder heraus, und niemand weiß, wie viel drin geblieben ist. Ein Zäpfchen geht nicht durch den Magen: Der Wirkstoff wird im Enddarm aufgenommen und kommt von dort ins Blut. Deshalb hilft es auch bei einem Kind, das nichts bei sich behält.'});
  }},
  A.finishStep()]
});

/* ===================== Stunde 5: Verdünnung ===================== */
A.room({
  id:'tee', no:5, lesson:5, name:'Die halbe Tasse', q:'Ist im Tee noch Wirkstoff drin?',
  code:'4238',
  tasks:[{id:'t7',max:3,k:'B',t:'In den Saft mischen?'},{id:'t1',max:2,k:'E',t:'Vermutung Verdünnung'},{id:'t2',max:3,k:'UF',t:'Verdünnungsreihe'},
         {id:'t3',max:3,k:'UF',t:'Halbe Menge, halber Wirkstoff'},{id:'t5',max:3,k:'K',t:'Erklär es selbst (offen)'},{id:'t4',max:3,k:'K',t:'Azubi-Karte'}],
  steps:[
  { title:'Der Fall', render(S, el){
    S.stage.innerHTML = P(`<h3>Eine Spritze Saft in einer großen Kanne Tee</h3>
      <div class="pour">
        <div class="pot"><span class="potlid"></span><span class="pothandle"></span>
          <canvas class="potc" width="320" height="300"></canvas><b>Kanne Tee</b></div>
        <div class="parrow">↓<span>eingießen</span></div>
        <div class="cup"><canvas class="cupc" width="200" height="170"></canvas><b>halbe Tasse</b></div>
      </div>
      <p class="small muted">Jeder Punkt ist ein Teilchen Wirkstoff. In der Kanne sind alle drin,
        in der halben Tasse nur ein kleiner Teil davon — aber eben nicht keiner.</p>`);
    /* Die Teilchen schwimmen, damit man sieht: sie sind noch da, nur verteilt. */
    (function(){
      const pc = S.stage.querySelector('.potc'), cc = S.stage.querySelector('.cupc');
      if(!pc || !cc) return;
      const mk = (n, w, h) => Array.from({length:n}, () => ({
        x: 18 + Math.random()*(w-36), y: 18 + Math.random()*(h-36),
        vx:(Math.random()-.5)*.28, vy:(Math.random()-.5)*.28 }));
      const P1 = mk(160, 320, 300), P2 = mk(13, 200, 170);
      let on = true;
      S.cleanup.push(()=>{ on = false; });
      const zeichne = (cv, ps, farbe) => {
        const g = cv.getContext('2d'), w = cv.width, h = cv.height;
        g.clearRect(0,0,w,h);
        for(const p of ps){
          p.x += p.vx; p.y += p.vy;
          if(p.x<12||p.x>w-12) p.vx*=-1;
          if(p.y<12||p.y>h-12) p.vy*=-1;
          g.beginPath(); g.arc(p.x,p.y,3.1,0,6.283);
          g.fillStyle = farbe; g.fill();
        }
      };
      (function lauf(){
        if(!on) return;
        zeichne(pc, P1, 'rgba(255,207,63,.92)');
        zeichne(cc, P2, 'rgba(255,207,63,.92)');
        requestAnimationFrame(lauf);
      })();
    })();
    el.innerHTML = `<div class="case"><div class="av">📞</div><div><b>Frau Okonkwo, 23:50 Uhr</b><br>
      „Ich habe die Spritze Fiebersaft in eine große Kanne Tee gerührt, damit sie ihn nicht schmeckt. Sie hat aber nur die Hälfte getrunken. Ist da überhaupt noch was drin? Man sieht ja nichts mehr.“</div></div>
      <p>Ein Azubi meint: <i>„Wenn man die Farbe nicht mehr sieht, ist auch nichts mehr drin.“</i></p>`;
  }},
  { title:'Erst vermuten', lvl:1, render(S, el){
    el.innerHTML = `<p>Der Saft ist im Tee nicht mehr zu sehen.</p>`;
    A.choice(S, el, {id:'t1', q:'<b>Was ist mit dem Wirkstoff passiert?</b>', opts:[
      {t:'Er ist noch da, nur weiter verteilt', ok:true, fb:'Genau. Das nennt man verdünnt.'},
      {t:'Er ist im heißen Tee verschwunden', fb:'Stoffe verschwinden nicht davon, dass man sie nicht mehr sieht.'},
      {t:'Er hat sich beim Rühren in Wasser verwandelt', fb:'Umrühren verwandelt keine Stoffe ineinander.'},
      {t:'Er ist nach unten auf den Tassenboden gesunken', fb:'Gelöste Stoffe verteilen sich gleichmäßig in der ganzen Flüssigkeit.'}
    ], explain:'Wie Zucker im Tee: nicht zu sehen und trotzdem zu schmecken.'});
  }},
  { title:'Die Verdünnungsreihe', lvl:2, render(S, el){
    el.innerHTML = `<p>Schieb den Regler: dieselbe Menge Wirkstoff in immer mehr Wasser.</p>
      <input type="range" id="vr" min="0" max="5" value="0" step="1">
      <div id="vOut" class="fb info"></div>`;
    const steps=[{v:'1 Glas',f:1},{v:'2 Gläser',f:2},{v:'4 Gläser',f:4},{v:'10 Gläser',f:10},{v:'100 Gläser',f:100},{v:'1000 Gläser',f:1000}];
    S.stage.innerHTML = P(`<div class="peHead"><span class="peK">Dieselbe Menge Wirkstoff</span><b id="vTitel">1 Glas</b></div>
      <div class="glasses" id="vGl"></div>
      <div class="totbar"><span class="rcK">Wirkstoff insgesamt</span><div class="totb"><i></i></div>
        <span class="small muted" id="vTot">bleibt gleich — es wird nur Wasser dazugegossen</span></div>`);
    const gl=S.stage.querySelector('#vGl'), ti=S.stage.querySelector('#vTitel');
    const draw=(i)=>{
      const s=steps[i], alpha=A.clamp(1/s.f, 0.015, 1);
      const zeigen=Math.min(s.f, 12);
      ti.textContent = s.v;
      gl.innerHTML = Array.from({length:zeigen},()=>
        `<span class="glas"><i style="background:rgba(227,38,43,${alpha});box-shadow:0 0 ${12*alpha}px rgba(227,38,43,${alpha})"></i></span>`).join('')
        + (s.f>zeigen ? `<span class="glasx">× ${Math.round(s.f/zeigen)}</span>` : '')
        + `<span class="glasnote">${alpha<0.06?'sieht aus wie Wasser':alpha<0.3?'kaum noch gefärbt':'deutlich gefärbt'}</span>`;
      /* Bezug ist das Glas, nicht der Schluck - darauf baut die naechste Aufgabe auf. */
      const BRUCH = {1:'die ganze', 2:'die halbe', 4:'ein Viertel der', 10:'ein Zehntel der', 100:'ein Hundertstel der', 1000:'ein Tausendstel der'};
      el.querySelector('#vOut').innerHTML = `In jedem Glas ist jetzt <b>${BRUCH[s.f] || ('ein ' + s.f + '-tel der')}</b> Wirkstoffmenge. Zusammengenommen ist aber <b>immer noch alles da</b>.`;
    };
    el.querySelector('#vr').oninput = e => draw(+e.target.value);
    draw(0);
    A.choice(S, el, {id:'t2', q:'<b>Bei 1000 Gläsern sieht man nichts mehr. Wie viel Wirkstoff ist dann insgesamt drin?</b>', opts:[
      {t:'So viel wie am Anfang, fein verteilt', ok:true, fb:'Richtig. Verdünnen nimmt nichts weg.'},
      {t:'Gar keiner mehr, sonst würde man ihn ja sehen', fb:'Schau noch einmal: Wir haben nur Wasser dazugegeben und nichts weggenommen.'},
      {t:'Ein Tausendstel von der Menge vom Anfang', fb:'Das gilt für einen einzelnen Schluck, nicht für alle tausend zusammen.'}
    ]});
  }},
  { title:'Die halbe Tasse', lvl:2, render(S, el){
    S.stage.innerHTML = P(`<h3>Wirkstoff im Blut</h3><svg class="curve" id="cvT" style="height:220px"></svg>`);
    const c=new A.Curve(S.stage.querySelector('#cvT'),{tmax:8, look:'fill'}); S.cleanup.push(()=>c.destroy());
    const ganz=A.simDose({form:'saft'}), halb=A.simDose({form:'saft',amount:0.5});
    c.set([{fn:t=>ganz(t).B,color:'#2fbf83',w:4,label:'ganze Menge'},{fn:t=>halb(t).B,color:'#b81d22',w:4,dash:'7 5',label:'halbe Menge'}]);
    el.innerHTML = `<p>Frau Okonkwos Tochter hat nur die Hälfte getrunken.</p>`;
    A.choice(S, el, {id:'t3', q:'<b>Was heißt das?</b>', opts:[
      {t:'Sie ist nur kurz im grünen Streifen und fällt früh wieder heraus.', ok:true, fb:'Genau: Die rote Kurve kratzt nur kurz am grünen Streifen, die grüne bleibt Stunden darin.'},
      {t:'Sie hat trotzdem die volle Menge bekommen, der Tee war ja überall gleich stark.', fb:'Gleichmäßig verteilt war er. Aber die Hälfte davon steht noch in der Tasse.'},
      {t:'Sie hat zu viel bekommen, weil der Wirkstoff im heißen Tee stärker wird.', fb:'Nein, es ist weniger. Heißer Tee macht einen Wirkstoff nicht stärker.'},
      {t:'Das macht keinen Unterschied, Hauptsache sie hat überhaupt etwas getrunken.', fb:'Vergleich, wie lange jede Kurve im grünen Streifen liegt. Der Unterschied ist deutlich.'}
    ], explain:'Deshalb mischt man Medikamente nie in große Mengen Getränk. Man weiß sonst nie, wie viel wirklich ankommt.'});
  }},
  { title:'In den Saft mischen?', lvl:2, render(S, el){
    el.innerHTML = `<div class="case"><div class="av">⚖️</div><div>Eine Mutter fragt, ob sie die Tropfen in ein großes Glas Apfelsaft geben darf, damit ihr Sohn sie nimmt.</div></div>`;
    A.choice(S, el, {id:'t7', q:'<b>Wie beurteilst du das? Wäge ab.</b>', opts:[
      {t:'Ein kleiner Schluck geht oft, ein großes Glas nicht: Was übrig bleibt, fehlt. Was zusammen geht, steht im Beipackzettel.', ok:true, fb:'Richtig: Vorteil sehen, Nachteil benennen, auf den Zettel verweisen.'},
      {t:'Ja, Hauptsache er nimmt es überhaupt: Hauptsache ist doch, dass der Wirkstoff in den Magen kommt, und dorthin kommt er mit jedem Getränk gleich gut.', fb:'Nicht gleich gut. Manche Getränke verändern die Aufnahme, und ein halb ausgetrunkenes Glas ist eine halbe Menge.'},
      {t:'Nein, Medikamente dürfen grundsätzlich nur mit Wasser genommen werden.', fb:'So streng ist es nicht. Es kommt auf das Mittel an, und das steht im Zettel.'},
      {t:'Sie soll die doppelte Menge hineingeben, damit genug ankommt.', fb:'Niemals. Das ist eine Mengenempfehlung, und sie ist gefährlich.'}
    ]});
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'t4', kunde:'„Also, ist noch was drin oder nicht? Und muss ich jetzt nachgeben?“',
      opts:[
        {t:'Der Wirkstoff ist noch da, nur verdünnt. Weil die Hälfte stehen blieb, kam auch nur die Hälfte an. Ob nachgegeben wird, klären Sie bitte über 116 117.', ok:true, fb:'Vollständig: erklärt, warnt und überlässt die Menge dem ärztlichen Dienst.'},
        {t:'Dann geben Sie ihr den Rest aus der Tasse jetzt einfach noch. Was übrig ist, ist ja genau die Menge, die noch fehlt.', fb:'Klingt plausibel, ist aber eine Mengenempfehlung — und die ist nicht unsere Aufgabe.'},
        {t:'Im Tee ist nichts mehr drin, das sehen Sie ja. Holen Sie sich eine neue Flasche und fangen Sie noch einmal von vorne an.', fb:'Fachlich falsch: verdünnt heißt nicht weg. Und wieder eine Mengenempfehlung.'},
        {t:'Mischen Sie es das nächste Mal lieber in ein großes Glas Cola. Da schmeckt man es überhaupt nicht mehr heraus, und das Kind trinkt es dann auch ohne Murren aus.', fb:'Damit wiederholt sich das Problem nur: In einem großen Glas weiß wieder niemand, wie viel ankommt.'},
        {t:'Wählen Sie 112, dann ist die Sache schnell geklärt.', fb:'112 ist für den Notfall. Hier ist niemand in Gefahr, hier fehlt eine Auskunft zur Menge — und die gibt 116 117.'}
      ], arzt:'Wenn unklar ist, wie viel ein Kind bekommen hat, immer ärztlich nachfragen.'});
  }},
  { title:'Erklär es selbst', lvl:3, render(S, el){
    A.offen(S, el, {id:'t5',
      auftrag:'Ein anderer Azubi findet es praktisch, Medikamente einfach in eine Kanne Tee zu rühren. Schreib ihm auf, warum das keine gute Idee ist.',
      hilfen:['verdünnt', 'Menge', 'Schluck', 'ankommen'],
      kriterien:[
        'Der Wirkstoff ist nicht weg, sondern auf die ganze Kanne verteilt.',
        'Wer nicht alles austrinkt, bekommt nur einen Teil der Menge ab.',
        'Dann weiß niemand, wie viel wirklich im Kind angekommen ist.'
      ],
      muster:'Der Wirkstoff verschwindet nicht, er verteilt sich nur auf die ganze Kanne. In jedem Schluck steckt deshalb nur ein kleiner Teil. Trinkt das Kind die Hälfte, bekommt es auch nur die Hälfte. Danach weiß niemand mehr, wie viel wirklich angekommen ist – und genau das muss man wissen, bevor man über die nächste Gabe nachdenkt.'});
  }},
  A.finishStep()]
});

/* ===================== Stunde 6: Im grünen Bereich ===================== */
A.room({
  id:'menge', no:6, lesson:6, name:'Im grünen Bereich', q:'Wie viel ist richtig – und wie oft?',
  code:'4316', wide:true,
  tasks:[{id:'m7',max:3,k:'B',t:'Eine halbe mehr?'},{id:'m0',max:2,k:'UF',t:'Worum es bei der Menge geht'},{id:'m1',max:3,k:'E',t:'Doppelte Menge beurteilen'},{id:'m2',max:3,k:'E',t:'Acht Stunden im Wirkbereich'},
         {id:'m3',max:2,k:'E',t:'Zu dichte Gaben erkannt und behoben'},{id:'m4',max:2,k:'K',t:'Beipackzettel lesen'},
         {id:'m6',max:3,k:'K',t:'Erklär es selbst (offen)'},{id:'m5',max:3,k:'K',t:'Azubi-Karte doppelte Menge'}],
  steps:[
  { title:'Der Fall', render(S, el){
    S.stage.innerHTML = P(`<h3>Wirkkurve: richtige und doppelte Menge</h3><svg class="curve" id="cvM" style="height:240px"></svg>
      <p class="small muted">Beide Male dieselbe Uhrzeit, nur die Menge ist verschieden.</p>`);
    const c=new A.Curve(S.stage.querySelector('#cvM'),{tmax:8, look:'dots'}); S.cleanup.push(()=>c.destroy());
    const e=A.simDose({form:'saft'}), d=A.simDose({form:'saft',amount:2});
    c.set([{fn:t=>e(t).B,color:'#2fbf83',w:4,label:'richtige Menge'},{fn:t=>d(t).B,color:'#b81d22',w:4,label:'doppelte Menge'}]);
    el.innerHTML = `<div class="case"><div class="av">📞</div><div><b>Herr Said, 3:05 Uhr</b><br>
      „Die normale Menge hilft nicht richtig. Ich gebe ihm jetzt einfach die doppelte, dann geht das Fieber schneller runter.“</div></div>
      <p>Schau dir beide Kurven an.</p>`;
    A.choice(S, el, {id:'m1', q:'<b>Wirkt die doppelte Menge doppelt so schnell?</b>', opts:[
      {t:'Nein. Die Kurve steigt davon nicht früher, sondern höher — und zwar bis hinauf in den roten Bereich.', ok:true, fb:'Genau. Auch die doppelte Menge muss erst durch Magen, Darm und Blut. Der Weg wird davon nicht kürzer.'},
      {t:'Ja, die doppelte Menge wirkt auch ungefähr doppelt so schnell.', fb:'Vergleich die beiden Kurven: Sie fangen zur selben Zeit an zu steigen.'},
      {t:'Ja, denn je mehr Wirkstoff im Darm liegt, desto mehr geht pro Minute ins Blut über — also ist auch die wirksame Menge früher erreicht.', fb:'Pro Minute geht wirklich mehr über. Trotzdem fangen beide Kurven zur selben Zeit an zu steigen: Der Weg durch Magen und Darm wird davon nicht kürzer.'},
      {t:'Nein, bei der doppelten Menge wehrt sich der Körper und es wirkt gar nichts.', fb:'Sie wirkt durchaus — nur eben zu stark, nicht gar nicht.'}
    ], explain:'Im roten Bereich werden Nebenwirkungen häufiger und stärker. Deshalb bringt mehr nicht mehr, sondern Ärger.'});
  }},
  { title:'Worum es bei der Menge geht', lvl:1, render(S, el){
    el.innerHTML = '';

    A.ordne(S, el, {id:'m0', auftrag:'Ordne zu.',
      paare:[['Der Bereich, in dem das Mittel hilft','Wirkbereich'], ['Die Zeit, die zwischen zwei Gaben liegen muss','Abstand'], ['Danach richtet sich die Menge bei Kindern','Gewicht']], extra:['Geschmack'],
      fb:'Alle drei stehen im Beipackzettel.'});
  }},
  { title:'Acht Stunden im Griff', lvl:2, render(S, el){
    S.stage.innerHTML = P(`<h3>Deine Planung</h3><svg class="curve" id="cvP" style="height:260px"></svg>
      <div class="row" style="margin-top:8px"><span class="small muted">Ziel: möglichst lange im grünen Streifen, nie im roten.</span></div>`);
    const c=new A.Curve(S.stage.querySelector('#cvP'),{tmax:12, start:20, look:'band'}); S.cleanup.push(()=>c.destroy());
    let doses=[{t0:0, amount:1}], gesehen=false;
    let erstesMal = true;          /* der Aufbau selbst ist noch kein Versuch */
    const redraw=()=>{
      const pl=A.plan(doses.map(d=>({...d, form:'saft'})));
      c.marks = doses.map((d,i)=>({t:d.t0, label:'Gabe '+(i+1), color:'#cfd9ee'}));
      c.set([{fn:t=>pl(t).B, color:'#b81d22', w:4}]);
      let green=0, red=0;
      for(let t=0;t<=12;t+=0.05){ const b=pl(t).B; if(b>=A.ZONE.low&&b<=A.ZONE.high) green+=0.05; if(b>A.ZONE.high) red+=0.05; }
      /* Der Beipackzettel steht ueber der Kurve: Ein zu kleiner Abstand ist auch
         dann falsch, wenn die Kurve schoen aussieht. */
      let minAbst = 99;
      for(let i=1;i<doses.length;i++) minAbst = Math.min(minAbst, doses[i].t0 - doses[i-1].t0);
      const abstandOk = doses.length < 2 || minAbst >= 5.99;
      const ok = green>=6.5 && red<0.2 && abstandOk;
      out.className = 'fb '+((red>=0.2||!abstandOk)?'no':ok?'ok':'info');
      out.innerHTML = `Im Wirkbereich: <b>${green.toFixed(1).replace('.',',')} Stunden</b>. Im roten Bereich: <b>${red.toFixed(1).replace('.',',')} Stunden</b>.
        ${!abstandOk?'<br><b>Zwischen zwei Gaben müssen sechs Stunden liegen.</b> Deine liegen '+minAbst.toFixed(1).replace('.',',')+' Stunden auseinander. Danach richtet man sich, nicht nach der Kurve.'
          :red>=0.2?'<br>Zu viel. Die Wirkung geht in den roten Bereich.'
          :ok?'<br>Sehr gut. So hält die Wirkung über die Nacht, und der Abstand stimmt.'
          :'<br>Noch nicht genug Stunden abgedeckt. Versuch eine weitere Gabe mit genug Abstand.'}`;
      if(!erstesMal){
        if(ok) S.score('m2', 3); else if(green>=4.5 && red<0.2) S.score('m2', 2);
        /* Punkt fuer das Erkennen: wer den roten Bereich sieht UND danach eine
           Planung ohne roten Bereich hinbekommt, hat verstanden, worum es geht.
           Vorher gab es die zwei Punkte nur fuer den Fehler selbst. */
        /* Zwei Punkte fuer das Erkennen - wer von Anfang an regelkonform plant,
           bekommt sie genauso wie wer den Fehler sieht und behebt. */
        if(red>=0.2 || !abstandOk) gesehen = true;
        if(ok) S.score('m3', 2);
        else if(gesehen && red<0.2 && abstandOk && green>=4.5) S.score('m3', 2);
      }
      erstesMal = false;
      list.innerHTML = doses.map((d,i)=>`<span class="chip">Gabe ${i+1}: ${A.clockStr(20+d.t0)}${i?` <button class="word" data-del="${i}" style="text-decoration:none">✕</button>`:''}</span>`).join('');
      list.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{ doses.splice(+b.dataset.del,1); redraw(); });
    };
    el.innerHTML = `<p>Ein Kind hat um 20:00 Uhr die erste, richtig abgemessene Gabe bekommen. Plane die Nacht: Wann gibst du die nächste?</p>
      <div class="row" id="dList" style="margin:8px 0"></div>
      <label for="addT">Nächste Gabe um</label>
      <div class="row"><input type="range" id="addT" min="1" max="11" step="0.5" value="4" style="flex:1"><b id="addL">00:00</b></div>
      <button class="btn sm" id="addB">Gabe hinzufügen</button>
      <div id="pOut" class="fb info" style="margin-top:10px"></div>
      <p class="small muted">Im Beipackzettel steht: frühestens nach sechs Stunden, höchstens drei Gaben am Tag.</p>
      <p class="small muted">Probier ruhig auch einmal einen zu kleinen Abstand aus und schau, was dann passiert.</p>`;
    const out=el.querySelector('#pOut'), list=el.querySelector('#dList');
    const sl=el.querySelector('#addT'), lab=el.querySelector('#addL');
    const upd=()=>lab.textContent=A.clockStr(20+(+sl.value));
    sl.oninput=upd; upd();
    el.querySelector('#addB').onclick=()=>{ if(doses.length>=3) return; doses.push({t0:+sl.value, amount:1}); doses.sort((a,b)=>a.t0-b.t0); redraw(); };
    redraw();
  }},
  { title:'Der Beipackzettel', lvl:2, render(S, el){
    S.stage.innerHTML = P(`<div class="bpz"><div class="bpzin">
      <b>FIEBERSAFT FÜR KINDER</b><br><span class="bpzs">Wirkstoff: 20 mg pro ml</span><br><br>
      <b>4. Wie ist der Saft einzunehmen?</b><br>
      Die Menge richtet sich nach dem <u>Körpergewicht</u>: 10 mg je Kilogramm.<br>
      Zwischen zwei Gaben müssen <u>mindestens 6 Stunden</u> liegen.<br>
      Höchstens <u>3 Gaben</u> in 24 Stunden.
      </div></div>
      <p class="small muted">Gekürzt auf den Abschnitt, auf den es ankommt.</p>`);
    el.innerHTML = `<p>Lies im Beipackzettel nach.</p>`;
    A.choice(S, el, {id:'m4', q:'<b>Wovon hängt die Menge ab?</b>', opts:[
      {t:'Vom Körpergewicht', ok:true, fb:'Richtig. Ein schweres Kind braucht mehr als ein leichtes, damit es im Wirkbereich landet.'},
      {t:'Vom Alter', fb:'Das Alter steht nicht da. Zwei gleichaltrige Kinder können sehr verschieden schwer sein.'},
      {t:'Von der Höhe des Fiebers', fb:'Steht nicht im Zettel. Mehr Fieber heißt nicht mehr Saft.'},
      {t:'Von der Körpergröße', fb:'Im Zettel steht das Gewicht.'}
    ]});
    el.append(A.h(`<p class="small">Das Rechnen nach Gewicht übst du auf dem Arbeitsblatt. Hier geht es darum, die Angabe im Zettel überhaupt zu finden.</p>`));
  }},
  { title:'Eine halbe mehr?', lvl:2, render(S, el){
    el.innerHTML = `<div class="case"><div class="av">⚖️</div><div>Ein Freund sagt dir: „Bei starken Schmerzen nehme ich einfach eine halbe Tablette mehr. Hat noch nie geschadet.“</div></div>`;
    A.choice(S, el, {id:'m7', q:'<b>Wie beurteilst du das? Wäge ab.</b>', opts:[
      {t:'Dass bisher nichts passiert ist, heißt nicht, dass nichts passiert. Magen und Nieren melden sich spät.', ok:true, fb:'Genau der Punkt: Kein Gefühl heißt nicht kein Risiko.'},
      {t:'Er ist erwachsen, es hilft ihm, und vertragen hat er es bisher auch: Damit ist das allein seine Entscheidung und wir haben uns da nicht einzumischen.', fb:'Die Entscheidung ist wirklich seine. Dazu gehört aber, dass er weiß, was er riskiert — und das zu sagen ist genau unsere Aufgabe.'},
      {t:'Eine halbe mehr ist so wenig, dass es sowieso keinen Unterschied macht.', fb:'Doch. Bei täglicher Einnahme summiert sich das.'},
      {t:'Er soll stattdessen zwei verschiedene Schmerzmittel gleichzeitig nehmen.', fb:'Das ist noch schlechter: zwei Mittel, zwei Risiken, und niemand behält den Überblick.'}
    ]});
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'m5', kunde:'Herr Said drängelt: „Also, kann ich die doppelte Menge geben oder nicht?“',
      opts:[
        {t:'Bitte nicht. Die doppelte Menge wirkt nicht schneller, nur stärker — und damit steigen die Nebenwirkungen. Die Menge steht nach Gewicht im Zettel. Bei Sorgen: 116 117.', ok:true, fb:'Klare Absage, Begründung, Verweis auf Zettel und Bereitschaftsdienst.'},
        {t:'Einmal ist schon in Ordnung, wenn das Fieber so hoch ist. Beim nächsten Mal halten Sie sich dann wieder an den Beipackzettel.', fb:'Nein. Eine Mengenempfehlung gegen den Beipackzettel gibt es in der Apotheke nicht — auch nicht einmalig.'},
        {t:'Nein, das ist verboten und dafür könnten Sie Ärger bekommen. Halten Sie sich einfach an das, was auf der Packung steht.', fb:'Die Richtung stimmt. Aber „verboten“ überzeugt niemanden, und um Ärger geht es hier nicht.'},
        {t:'Geben Sie statt der doppelten Menge Saft lieber zwei Zäpfchen gleichzeitig. Das verteilt sich im Körper viel besser und ist dadurch auch deutlich schonender für das Kind.', fb:'Das ist dasselbe Problem in anderer Form: Es bleibt die doppelte Menge Wirkstoff.'},
        {t:'Geben Sie die doppelte Menge und rufen Sie dabei 116 117 an, damit es jemand mitbekommt.', fb:'Der Anruf ist richtig, die Gabe davor nicht. Eine Menge gegen den Beipackzettel empfiehlt hier niemand, auch nicht mit Anruf.'}
      ], arzt:'Bei hohem Fieber über drei Tage, bei Säuglingen oder wenn das Kind sehr schlapp ist: ärztlich klären. Bei Krampfanfall oder Atemnot sofort 112.'});
  }},
  { title:'Erklär es selbst', lvl:3, render(S, el){
    A.offen(S, el, {id:'m6',
      auftrag:'Schreib in eigenen Worten auf, warum die doppelte Menge Fiebersaft nicht schneller hilft. Beschreib dabei, was die Kurve zeigt.',
      hilfen:['Wirkbereich', 'roter Bereich', 'Nebenwirkung', 'Weg durch den Körper'],
      kriterien:[
        'Auch die doppelte Menge muss erst durch Magen, Darm und Blut – der Weg wird nicht kürzer.',
        'Die Kurve steigt nicht früher an, sondern höher und bleibt länger oben.',
        'Oberhalb des Wirkbereichs nehmen die Nebenwirkungen zu, der Nutzen aber nicht.'
      ],
      muster:'Die doppelte Menge muss denselben Weg nehmen: Magen, Darm, Blut. Deshalb beginnt die Wirkung zur selben Zeit. Die Kurve steigt nicht früher, sondern höher und fällt später wieder ab. Sie geht dabei über den grünen Wirkbereich hinaus in den roten. Dort wird die Wirkung nicht besser, nur die Nebenwirkungen werden häufiger.'});
  }},
  A.finishStep()]
});
})();
