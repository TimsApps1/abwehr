/* Nachtdienst – Stationen der Stunden 13 bis 17 */
(function(){
'use strict';
const A = window.ND;
const P = h => `<div class="panel" style="background:var(--paper)">${h}</div>`;

/* ===================== Stunde 13: Studien-Baukasten ===================== */
A.room({
  id:'zucker', no:13, lesson:13, name:'Der Studien-Baukasten', q:'Wirkt eine Zuckerpille?',
  code:'TEST',
  tasks:[{id:'p7',max:3,k:'B',t:'Reichen zwanzig Leute?'},{id:'p0',max:2,k:'UF',t:'Begriffe aus der Studie'},{id:'p1',max:3,k:'E',t:'Eigenen Test bauen'},{id:'p2',max:3,k:'E',t:'Unfairen Test durchschauen'},
         {id:'p3',max:2,k:'UF',t:'Was ein Placebo kann'},{id:'p4',max:2,k:'E',t:'Warum verblindet wird'},
         {id:'p6',max:3,k:'K',t:'Erklär es selbst (offen)'},{id:'p5',max:3,k:'K',t:'Azubi-Karte Konzentrationspille'}],
  steps:[
  { title:'Der Fall', render(S, el){
    S.stage.innerHTML = P(`<div class="post"><div class="hd"><span class="av" style="background:#ffcf3f"></span><span>fokus.booster</span></div>
      <p style="font-size:19px;font-weight:700">🧠 FOKUS-KAPSELN</p>
      <p>„Mein Sohn hat von 4 auf 2 verbessert!“ ⭐⭐⭐⭐⭐<br>„Nach einer Woche wie ausgewechselt.“ ⭐⭐⭐⭐⭐<br>„Endlich konzentriert in Mathe.“ ⭐⭐⭐⭐⭐</p>
      <p class="small muted">1.248 Kommentare · 96 % Weiterempfehlung</p></div>`);
    el.innerHTML = `<div class="case"><div class="av">📞</div><div><b>Frau Thalmann, 0:40 Uhr</b><br>
      „Mein Sohn schreibt morgen Mathe. Im Internet gibt es diese Konzentrationskapseln, alle in den Kommentaren sagen, es hilft. Haben Sie so etwas da?“</div></div>
      <p>Ein Azubi nickt: <i>„Die wirken bestimmt, 1248 Leute können sich nicht irren.“</i></p>
      <p>Du erinnerst dich an das Wunder-Band. Damals war die Frage: <b>Lag es am Band oder an etwas anderem?</b></p>`;
  }},
  { title:'Begriffe aus der Studie', lvl:1, render(S, el){
    el.innerHTML = '';
    S.stage.innerHTML = A.heroHTML(S.def);
    A.kette(S, el, {id:'p0', auftrag:'So läuft ein fairer Test ab. Tippe die Schritte in der richtigen Reihenfolge an.',
      schritte:['Genug Freiwillige melden sich – mehrere hundert.',
                'Das <b>Los</b> entscheidet, wer in welche Gruppe kommt.',
                'Die <b>Testgruppe</b> bekommt das Mittel, die <b>Vergleichsgruppe</b> ein gleich aussehendes <b>Scheinmedikament</b>.',
                'Bis zum Schluss weiß niemand, wer was bekommen hat (<b>Blindversuch</b>).',
                'Erst am Ende werden die Umschläge geöffnet und die beiden Gruppen verglichen.'],
      woerter:['Testgruppe','Vergleichsgruppe','Scheinmedikament','Blindversuch'],
      fb:'Genau diese fünf Schritte stellst du gleich selbst ein.'});
  }},
  { title:'Der Test aus der Zeitung', lvl:2, render(S, el){
    /* Eigene Aufgabe fuer p2. Vorher hing p2 am selben Knopfdruck wie p1 -
       sechs Punkte aus einem einzigen Reglerstand, und im Lernfortschritt
       standen zwei Zeilen, die nie getrennt erhoben wurden. */
    el.innerHTML = `<p>In einer Zeitschrift steht eine Studie zu einem Mittel gegen Müdigkeit:</p>
      <div class="task" style="background:#1a1f2b"><p><i>„140 Personen nahmen vier Wochen lang unsere Kapseln. Wer mitmachen wollte, konnte sich melden.
      Eine zweite Gruppe von 140 Personen bekam nichts. Am Ende waren die Kapsel-Teilnehmer deutlich wacher.
      Alle Beteiligten kannten ihre Gruppe, das Ergebnis wurde von unserem Team erhoben."</i></p></div>`;
    A.choice(S, el, {id:'p2', q:'<b>Welche Regel fehlt hier am schwersten – also die, ohne die das Ergebnis am wenigsten wert ist?</b>',
      explain:'Die Zahl der Personen ist hier das kleinste Problem. Dass sich die Gruppe selbst gemeldet hat und dass die Vergleichsgruppe gar nichts bekam, reicht schon, um den ganzen Unterschied zu erklären.',
      opts:[
      {t:'Die Gruppen wurden nicht ausgelost, und die Vergleichsgruppe bekam keine Zuckerpille', ok:true,
       fb:'Richtig. Wer sich selbst meldet, will wach werden und strengt sich an. Und wer weiß, dass er nichts bekommt, erwartet auch nichts. Beides zusammen macht den Unterschied, nicht das Mittel.'},
      {t:'Mit 140 Personen je Gruppe sind es viel zu wenige Teilnehmer, als dass sich daraus ein verlässliches Ergebnis ablesen ließe', fb:'140 ist nicht viel, aber auch nicht wenig. Mit ausgelosten Gruppen und einer Zuckerpille wäre diese Zahl brauchbar.'},
      {t:'Vier Wochen sind eine zu kurze Zeit, um Müdigkeit zu messen', fb:'Vier Wochen reichen für Müdigkeit gut aus. Das Problem steckt woanders.'},
      {t:'Das Team des Herstellers hat die Werte selbst erhoben', fb:'Das ist ein echter Einwand und einer der Gründe für den Blindversuch. Zwei andere Regeln fehlen hier aber noch deutlicher.'}
    ]});
  }},
  { title:'Bau deinen Test', lvl:2, render(S, el){
    el.innerHTML = `<p>Plane selbst einen Test für die Kapseln. Stell die vier Regler ein, dann läuft der Test mit 200 erfundenen Personen.</p>`;
    const cfg = {n:20, los:false, placebo:false, blind:false};
    const ui = A.h(`<div>
      <div class="task"><label>Wie viele Personen?</label><div class="row"><input type="range" id="cN" min="0" max="2" step="1" value="0" style="flex:1"><b id="cNl">20</b></div></div>
      <div class="task"><label>Wer bekommt die Kapseln?</label><div class="opts"><button class="chip on" data-k="los" data-v="0">wer will</button><button class="chip" data-k="los" data-v="1">per Los</button></div></div>
      <div class="task"><label>Was bekommt die andere Gruppe?</label><div class="opts"><button class="chip on" data-k="placebo" data-v="0">nichts</button><button class="chip" data-k="placebo" data-v="1">gleich aussehende Zuckerpille</button></div></div>
      <div class="task"><label>Wer weiß, wer was bekommt?</label><div class="opts"><button class="chip on" data-k="blind" data-v="0">alle wissen es</button><button class="chip" data-k="blind" data-v="1">niemand weiß es bis zum Schluss</button></div></div>
      <button class="btn" id="cRun">Test laufen lassen</button><div id="cOut" style="margin-top:10px"></div></div>`);
    el.append(ui);
    const ns=[20,60,200];
    ui.querySelector('#cN').oninput = e => { cfg.n = ns[+e.target.value]; ui.querySelector('#cNl').textContent = cfg.n; };
    ui.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      ui.querySelectorAll(`[data-k="${b.dataset.k}"]`).forEach(x=>x.classList.remove('on'));
      b.classList.add('on'); cfg[b.dataset.k] = b.dataset.v==='1'; });
    ui.querySelector('#cRun').onclick = () => {
      // Das Mittel wirkt in Wahrheit nicht. Unfaire Bausteine erzeugen trotzdem einen Unterschied.
      let bias = 0;
      if(!cfg.los) bias += 14;      // Motivierte melden sich freiwillig
      if(!cfg.placebo) bias += 11;  // Erwartung
      if(!cfg.blind) bias += 7;     // Beurteiler sieht, wer was hat
      const noise = 26/Math.sqrt(cfg.n);
      const diff = bias + A.rand(-noise, noise);
      const fair = cfg.los && cfg.placebo && cfg.blind && cfg.n>=200;
      const out = ui.querySelector('#cOut');
      S.stage.innerHTML = P(`<h3>Ergebnis deines Tests</h3>
        <div class="row" style="align-items:flex-end;gap:20px;height:170px;justify-content:center">
          <div style="text-align:center"><div style="width:62px;height:${A.clamp(60+diff,10,150)}px;background:#b81d22;border-radius:8px 8px 0 0"></div><div class="small">Kapsel</div></div>
          <div style="text-align:center"><div style="width:62px;height:60px;background:#8a93a6;border-radius:8px 8px 0 0"></div><div class="small">Vergleich</div></div>
        </div><p class="small muted" style="text-align:center">Punkte im Konzentrationstest, ${cfg.n} Personen</p>`);
      if(fair){ out.innerHTML = `<div class="fb ok"><b>Fairer Test.</b> Der Unterschied liegt bei ${diff.toFixed(0)} Punkten, also praktisch bei null.
        Mit allen vier Regeln zeigt sich: <b>Die Kapseln wirken nicht.</b> Die Begeisterung in den Kommentaren kam von etwas anderem.</div>`;
        S.score('p1', 3); }
      else { const fehlt=[]; if(!cfg.los) fehlt.push('Die Gruppen wurden nicht ausgelost, also haben sich die Motivierten gemeldet.');
        if(!cfg.placebo) fehlt.push('Ohne Zuckerpille weiß jeder, dass er das Mittel bekommt – allein die Erwartung verbessert das Ergebnis.');
        if(!cfg.blind) fehlt.push('Wer weiß, wer die Kapsel hat, bewertet unbewusst freundlicher.');
        if(cfg.n<200) fehlt.push('Bei wenigen Personen schwankt das Ergebnis stark, ein Unterschied kann reiner Zufall sein.');
        out.innerHTML = `<div class="fb no"><b>Dein Test zeigt ${diff.toFixed(0)} Punkte Vorsprung</b> für die Kapsel – und ist trotzdem kein Beweis:<ul>${fehlt.map(f=>`<li>${f}</li>`).join('')}</ul>
        Stell die Regler um und lass ihn noch einmal laufen.</div>`; }
    };
  }},
  { title:'Die drei Prüffragen', lvl:2, render(S, el){
    el.innerHTML = `<p>Daraus werden drei Fragen, die du ab jetzt an jede Werbung stellst:</p>
      <ol><li><b>Wer sagt das?</b></li><li><b>Gibt es einen fairen Test?</b></li><li><b>Will mir jemand etwas verkaufen?</b></li></ol>
      <p class="small muted">Diese drei Fragen brauchst du in den nächsten Stationen wieder.</p>`;
    A.choice(S, el, {id:'p3', q:'<b>Kann eine Zuckerpille überhaupt etwas bewirken?</b>', opts:[
      {t:'Ja, aufs Befinden — eine Krankheit heilt sie aber nicht.', ok:true, fb:'Genau. Das ist der Placebo-Effekt. Er ist echt, aber er heilt nichts.'},
      {t:'Nein, sie bewirkt überhaupt nichts, das bildet man sich nur ein', fb:'„Einbilden“ trifft es nicht: Das Befinden ändert sich wirklich. Nur die Krankheit nicht.'},
      {t:'Ja, bei vielen Beschwerden heilt sie genauso gut wie ein echtes Mittel', fb:'Das wäre zu viel verlangt. Ein gebrochener Arm heilt von Zucker nicht zusammen.'}
    ], explain:'Auch Pusten und ein buntes Pflaster auf dem Knie der kleinen Schwester wirken so.'});
    A.choice(S, el, {id:'p4', q:'<b>Warum darf auch die Ärztin nicht wissen, wer die echte Pille bekommt?</b>', opts:[
      {t:'Weil sie sonst unbewusst anders bewertet, ohne es zu merken', ok:true, fb:'Richtig. Darum wissen es bei guten Studien beide Seiten nicht.'},
      {t:'Damit sie niemanden aus Mitleid bevorzugen kann', fb:'Fast richtig. Es geht aber nicht um Absicht, sondern um unbewusste Einflüsse.'},
      {t:'Weil die Daten der Teilnehmer geschützt werden müssen', fb:'Datenschutz gibt es in Studien auch. Mit der Verblindung hat er nichts zu tun.'}
    ]});
  }},
  { title:'Reichen zwanzig Leute?', lvl:2, render(S, el){
    el.innerHTML = `<div class="case"><div class="av">⚖️</div><div>Eine Firma schreibt: „Bei 20 Testpersonen hat unser Mittel geholfen.“ Ein Azubi findet das überzeugend.</div></div>`;
    A.choice(S, el, {id:'p7', q:'<b>Wie beurteilst du das? Wäge ab.</b>', opts:[
      {t:'Zwanzig sind zu wenig, und ohne Vergleichsgruppe fehlt der Maßstab.', ok:true, fb:'Zwei Einwände, beide tragen: zu klein und ohne Vergleich.'},
      {t:'Zwanzig reichen, wenn es bei allen zwanzig geholfen hat.', fb:'Auch dann nicht. Ohne Vergleichsgruppe fehlt der Maßstab.'},
      {t:'Das kann man so nicht sagen, dafür müsste man die Firma kennen.', fb:'Die Firma ist nicht der Punkt. Der Aufbau der Studie ist es.'},
      {t:'Überzeugend ist es schon, man sollte es nur nicht weitersagen.', fb:'Wenn es nicht überzeugt, überzeugt es auch im Stillen nicht.'}
    ]});
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'p5', kunde:'Frau Thalmann wartet: „Also, haben Sie so etwas oder nicht?“',
      opts:[
        {t:'Die Kapseln sind nicht geprüft, und den Kommentaren fehlt der Vergleich. Für morgen hilft Ausschlafen mehr. Hält es an: zum Kinderarzt.', ok:true, fb:'Sehr gut: begründet, ohne zu belehren, und mit einem brauchbaren Rat.'},
        {t:'Das ist reine Abzocke, so etwas führen wir hier grundsätzlich nicht. Da wird Eltern vor einer Klassenarbeit einfach das Geld aus der Tasche gezogen.', fb:'Der Ton verschließt das Gespräch, und die Kundin bekommt immer noch keine Erklärung.'},
        {t:'Probieren Sie es ruhig aus, schaden wird es schon nicht. Wenn Ihr Sohn daran glaubt, geht er vielleicht ruhiger in die Arbeit.', fb:'Ob es schadet, wissen wir gar nicht — eben weil die Kapseln nie geprüft wurden.'},
        {t:'Nehmen Sie statt der Kapseln lieber einen Energydrink für ihn mit, der wirkt wenigstens zuverlässig und ist deutlich billiger.', fb:'Das ist genau der Fall aus der nächsten Station — und ein ziemlich schlechter Rat.'}
      ], arzt:'Bei anhaltenden Konzentrationsproblemen, Schlafstörungen oder starkem Leistungsdruck gehört das Thema zum Kinder- und Jugendarzt.'});
  }},
  { title:'Erklär es selbst', lvl:3, render(S, el){
    A.offen(S, el, {id:'p6',
      auftrag:'Eine Freundin schickt dir einen Werbeclip mit begeisterten Kommentaren. Schreib ihr auf, warum diese Kommentare nichts beweisen und wie ein echter Beweis aussehen müsste.',
      hilfen:['Vergleichsgruppe', 'Placebo', 'Los', 'niemand weiß Bescheid'],
      kriterien:[
        'Kommentare sagen nichts darüber, was ohne das Mittel passiert wäre.',
        'Ein fairer Test braucht eine Vergleichsgruppe, die ein wirkungsloses Mittel bekommt.',
        'Das Los entscheidet, wer in welche Gruppe kommt, und niemand weiß, wer was bekommt.'
      ],
      muster:'Die Kommentare zeigen nur, dass sich Leute besser fühlen. Was ohne das Mittel passiert wäre, weiß niemand – vielleicht wäre es von allein besser geworden. Ein echter Beweis braucht zwei Gruppen: Die eine bekommt das Mittel, die andere ein gleich aussehendes ohne Wirkstoff. Wer in welche Gruppe kommt, entscheidet das Los, und bis zum Schluss weiß keine Seite Bescheid.'});
  }},
  A.finishStep()]
});

/* ===================== Stunde 14: Koffein-Nacht ===================== */
A.room({
  id:'koffein', no:14, lesson:14, name:'Die Koffein-Nacht', q:'Helfen Melatonin-Gummis beim Einschlafen?',
  code:'NACHT',
  tasks:[{id:'n0',max:2,k:'UF',t:'Wach bleiben'},{id:'n1',max:3,k:'E',t:'Koffein über die Nacht'},{id:'n2',max:2,k:'UF',t:'Was wach hält'},
         {id:'n3',max:2,k:'B',t:'Gummis mit den Prüffragen'},{id:'n5',max:3,k:'K',t:'Erklär es selbst (offen)'},{id:'n4',max:3,k:'K',t:'Azubi-Karte'}],
  steps:[
  { title:'Der Fall', render(S, el){
    S.stage.innerHTML = P(`<div class="peHead"><span class="peK">Eine große Dose um 18 Uhr</span><b id="nUhr">23:00 Uhr</b></div>
      <svg class="curve" id="cvN" style="height:230px"></svg>
      <div class="nightbar"><input type="range" id="nT" min="0.2" max="12" step="0.1" value="5" aria-label="Uhrzeit"></div>
      <div class="nightface"><div class="nfEye" id="nFace">😳</div>
        <div><b id="nTxt">hellwach</b><div class="small muted" id="nSub">Noch viel Koffein im Blut.</div></div>
        <div class="nfVal" id="nVal">—</div></div>
      <p class="small muted">Erfundene Person. Zieh den Regler durch die Nacht. Die Prozentzahl sagt, wie viel vom Höchststand noch im Blut ist.</p>`);
    /* Koffein aus einem Getränk: Spitze nach gut einer Stunde, Halbierung nach
       rund fünf Stunden. Vorher stand hier die Spitze bei 2,5 Stunden - die
       Richtung der Aussage stimmte, die Zahl stand auf einem zu spaeten Gipfel. */
    const k=A.simDose({form:'brause', drug:{ka:12, ke:0.14, kl:9, E:0.02}});
    const peakN = k.peak().B;
    const c=new A.Curve(S.stage.querySelector('#cvN'),{tmax:12, start:18, ymax:peakN*1.18, yLabel:'Koffein im Blut', zones:false, look:'bars'});
    S.cleanup.push(()=>c.destroy());
    c.set([{fn:t=>k(t).B, color:'#ff5a46', w:4}]);
    const sl=S.stage.querySelector('#nT'), uhr=S.stage.querySelector('#nUhr'),
          face=S.stage.querySelector('#nFace'), txt=S.stage.querySelector('#nTxt'),
          sub=S.stage.querySelector('#nSub'), vv=S.stage.querySelector('#nVal');
    const updN=()=>{
      const t=+sl.value, b=k(t).B, pct=Math.round(b/peakN*100);
      c.now=t; c.draw();
      uhr.textContent=A.clockStr(18+t)+' Uhr';
      vv.textContent=pct+' %';   /* Anteil der hoechsten Menge, nicht der Dose */
      if(t < k.peak().t){ face.textContent='😬'; txt.textContent='wird gerade wach'; sub.textContent='Das Koffein ist noch auf dem Weg ins Blut.'; }
      else if(pct>60){ face.textContent='😳'; txt.textContent='hellwach'; sub.textContent='Fast so viel wie auf dem Höchststand kurz nach 19 Uhr.'; }
      else if(pct>30){ face.textContent='😐'; txt.textContent='unruhig'; sub.textContent='Noch ein gutes Stück ist da. Einschlafen fällt schwer.'; }
      else if(pct>12){ face.textContent='🥱'; txt.textContent='langsam müde'; sub.textContent='Es wird weniger, aber es dauert.'; }
      else { face.textContent='😴'; txt.textContent='kann schlafen'; sub.textContent='Jetzt stört das Koffein kaum noch.'; }
    };
    sl.oninput=updN; updN();
    el.innerHTML = `<div class="case"><div class="av">🎮</div><div><b>Herr Pfeiffer, 23:20 Uhr</b><br>
      „Mein Sohn, 14, zockt bis spät und trinkt dabei Energydrinks. Jetzt liegt er wach. Im Internet gibt es Melatonin-Gummis. Geben Sie mir welche?“</div></div>`;
    A.choice(S, el, {id:'n1', q:'<b>Die Dose war um 18 Uhr leer. Wie sieht es um 23 Uhr aus?</b>', opts:[
      {t:'Es ist noch viel im Blut, der Abbau dauert Stunden.', ok:true, fb:'Genau. Die Spitze war schon kurz nach 19 Uhr erreicht, aber um 23 Uhr ist immer noch gut die Hälfte davon da. Auf die Hälfte geht es erst kurz nach Mitternacht.'},
      {t:'Nach fünf Stunden ist alles längst wieder abgebaut', fb:'Schau auf die Kurve bei 23 Uhr. Da ist noch reichlich übrig.'},
      {t:'Koffein wirkt sowieso nur eine gute halbe Stunde lang', fb:'Die Wirkung setzt schnell ein, hält aber viele Stunden an.'},
      {t:'Das Koffein ist im Magen geblieben und kommt gar nicht ins Blut', fb:'Den Weg kennst du aus Stunde 3: Vom Darm geht es ins Blut.'}
    ], explain:'Schon eine große Dose bringt einen Jugendlichen über das, was Fachleute für einen ganzen Tag noch für unbedenklich halten. Wie viel Koffein drin ist, steht auf der Dose.'});
  }},
  { title:'Wach bleiben', lvl:1, render(S, el){
    el.innerHTML = '';
    S.stage.innerHTML = A.heroHTML(S.def);
    A.luecke(S, el, {id:'n0', auftrag:'Setz die Wörter in den Text ein.',
      satz:'In Kaffee, Cola und Energydrinks steckt ___ . Wie lange es wach hält, nennt man seine ___ — und die ist länger, als die meisten denken. Wer abends nicht einschlafen kann, sucht deshalb besser zuerst nach der ___ , statt gleich nach einem Mittel.',
      loesungen:['Koffein','Wirkdauer','Ursache'], extra:['Nebenwirkung','Dosis'],
      fb:'Erst die Ursache, dann das Mittel.'});
  }},
  { title:'Was hält sonst noch wach?', lvl:2, render(S, el){
    el.innerHTML = `<p>Tippe alles an, was abends das Einschlafen erschwert.</p>`;
    const items=[{n:'Koffein am Abend',ok:true},{n:'Helles Bildschirmlicht',ok:true},{n:'Spannende Spiele kurz vorher',ok:true},
      {n:'Ein kühles, dunkles Zimmer',ok:false},{n:'Immer dieselbe Schlafenszeit',ok:false}];
    const wrap=A.h('<div class="shelf"></div>'); el.append(wrap);
    let f=0, m=0;
    items.forEach(it=>{ const b=A.h(`<button class="item">${it.n}</button>`);
      b.onclick=()=>{ if(b.dataset.d) return; b.dataset.d=1;
        b.style.borderColor = it.ok?'var(--red)':'var(--mint)';
        b.insertAdjacentHTML('beforeend',`<div class="small" style="font-weight:400;margin-top:4px">${it.ok?'hält wach':'hilft beim Einschlafen'}</div>`);
        if(it.ok) f++; else m++;
        if(f===3) S.score('n2', m?1:2); };
      wrap.append(b); });
  }},
  { title:'Die Gummis prüfen', lvl:2, render(S, el){
    S.stage.innerHTML = P(`<div class="post"><div class="hd"><span class="av" style="background:#64b8ff"></span><span>sleep.gummies.de</span></div>
      <p style="font-size:18px;font-weight:700">😴 Schlaf-Gummis mit Melatonin</p>
      <p>„Einschlafen in 15 Minuten – ganz natürlich!“<br>Über 40.000 zufriedene Kunden. Auch für Jugendliche geeignet.</p>
      <p class="small muted">Nahrungsergänzungsmittel</p></div>`);
    el.innerHTML = `<p>Stell die drei Prüffragen aus der letzten Station an diese Werbung.</p>`;
    A.choice(S, el, {id:'n3', q:'<b>Was fällt dir auf?</b>', opts:[
      {t:'Unten steht „Nahrungsergänzungsmittel“ — also gerade kein geprüftes Medikament, auch wenn die Seite danach aussieht.', ok:true, fb:'Genau. Ein Nahrungsergänzungsmittel muss keine Wirkung nachweisen. Und der Hersteller verdient daran.'},
      {t:'Über 40.000 zufriedene Kunden und lauter gute Bewertungen — bei so vielen Leuten kann es ja wohl kaum an der Einbildung liegen, dass es hilft', fb:'Doch, genau das kann es. Viele Käufer sind kein Beleg für Wirkung — genauso wenig wie beim Wunder-Band in Nacht 7.'},
      {t:'Bei „ganz natürlich“ kann man sicher sein, dass es jedenfalls harmlos ist', fb:'Diesen Irrtum hast du beim Fingerhut schon selbst widerlegt.'}
    ]});
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'n4', kunde:'Herr Pfeiffer wartet: „Soll ich ihm die Gummis geben?“',
      opts:[
        {t:'Davon rate ich ab: nicht geprüft, und bei Jugendlichen nur nach Rücksprache. Das Problem ist eher der Energydrink — um 23 Uhr wirkt er noch.', ok:true, fb:'Vollständig: Absage mit Grund, die wahre Ursache benannt, ein umsetzbarer Rat.'},
        {t:'Ja, nehmen Sie die ruhig mit. Melatonin ist ein körpereigener Stoff, das ist also völlig natürlich und hilft erfahrungsgemäß gut beim Einschlafen.', fb:'Weder „natürlich“ noch „hilft gut“ ist hier belegt — und genau das war Ihre Prüffrage.'},
        {t:'Geben Sie ihm statt der Gummis lieber Baldriantropfen aus der Apotheke, das ist seit Generationen bewährt und beruhigt ihn über Nacht.', fb:'Wieder ein Mittel statt der Ursache. Und auch das gehört bei einem Vierzehnjährigen besprochen.'},
        {t:'Er soll abends einfach keine Energydrinks mehr trinken, dann schläft er auch wieder. Damit hat sich die Sache dann erledigt.', fb:'Der Hinweis stimmt — nur bleibt die Frage nach den Gummis völlig unbeantwortet.'}
      ], arzt:'Wenn ein Jugendlicher über Wochen schlecht schläft, am Tag müde ist oder in der Schule abbaut: zum Kinder- und Jugendarzt.'});
  }},
  { title:'Erklär es selbst', lvl:3, render(S, el){
    A.offen(S, el, {id:'n5',
      auftrag:'Schreib für Herrn Pfeiffer auf, warum ein Energydrink am Nachmittag den Schlaf am späten Abend noch stört. Nimm die Kurve zu Hilfe.',
      hilfen:['Koffein', 'Abbau', 'Stunden', 'immer noch im Blut'],
      kriterien:[
        'Koffein wird nur langsam abgebaut, das dauert viele Stunden.',
        'Deshalb ist auch Stunden später noch ein guter Teil davon im Blut.',
        'Wer spät einschlafen will, muss das Koffein also früh am Tag weglassen.'
      ],
      muster:'Koffein verschwindet nicht, sobald die Dose leer ist. Der Körper baut es nur langsam ab. Wer um 18 Uhr trinkt, hat um 23 Uhr noch rund drei Viertel davon im Körper – und genau das hält wach. Deshalb hilft nicht ein Mittel zum Einschlafen, sondern kein Koffein mehr nach dem Nachmittag.'});
  }},
  A.finishStep()]
});

/* ===================== Stunde 15: Bestellung aus dem Netz ===================== */
A.room({
  id:'fake', no:15, lesson:15, name:'Der Fake-Shop', q:'Warum nicht einfach im Internet bestellen?',
  code:'FAKE',
  tasks:[{id:'x0',max:2,k:'UF',t:'Echter Shop oder nicht'},{id:'x1',max:3,k:'B',t:'Warnzeichen im Shop finden'},{id:'x2',max:2,k:'UF',t:'Warum nur mit Rezept'},
         {id:'x3',max:2,k:'E',t:'Fälschung erkennen'},{id:'x5',max:3,k:'K',t:'Erklär es selbst (offen)'},{id:'x4',max:3,k:'K',t:'Azubi-Karte Notfall Unterzucker'}],
  steps:[
  { title:'Der Fall', render(S, el){
    S.stage.innerHTML = '';
    el.innerHTML = `<div class="case"><div class="av">🚨</div><div><b>Eine erwachsene Kundin, 2:40 Uhr</b><br>
      „Ich habe mir Abnehmspritzen im Internet bestellt, ohne Rezept. Seit einer Stunde zittere ich und schwitze stark.“</div></div>
      <p>Sie zeigt dir die Seite, auf der sie bestellt hat.</p>`;
    A.Spot(S.stage, {
      key:'fakeshop', name:'Der Fake-Shop', maxFehl:4,
      briefT:'Sechs Warnzeichen stecken in dieser Seite',
      brief:`<p>Du siehst gleich die Shopseite. Sechs Stellen darin sind Warnzeichen für einen unseriösen Händler.</p>
        <p>Tippe sie an. Für jedes gefundene Zeichen gibt es 15 Punkte und die Begründung dazu.
        <b>Lies die Seite, bevor du tippst:</b> Nach vier Fehlgriffen ist Schluss.</p>`,
      html:`<div class="shopsim">
        <div class="shophd"><span class="shoplogo">℞</span><span class="shopurl">eu-pharm-<i id="f1">direkt-guenstig-24.shop</i></span></div>
        <h4 class="shopt">Abnehmspritze, 4 Wochen</h4>
        <p class="shopline"><b id="f2">Ohne Rezept bestellbar</b> · Versand aus dem EU-Lager</p>
        <p class="shopline"><span id="f3">Nur noch 4 Stück auf Lager – in 11 Minuten ist das Angebot weg!</span></p>
        <p class="shopline">Preis: <b id="f4">19,90 € statt 349,00 €</b></p>
        <p class="shopline">Zahlung: Kreditkarte, PayPal, <span id="f5">Überweisung auf ein Privatkonto im Ausland</span></p>
        <p class="shopline">Bewertung 4,9 von 5 · 2.431 Bewertungen</p>
        <p class="shopline shopfoot"><span id="f6">Kein Impressum, keine Adresse, keine Apothekenzulassung</span> ·
          <span>AGB</span> · <span>Datenschutz</span></p>
      </div>`,
      treffer:[
        {sel:'#f1', why:'Die Adresse tut nur so, als wäre sie eine Apotheke. Seriöse Versandapotheken stehen im Register der Apothekerkammer.'},
        {sel:'#f2', why:'Verschreibungspflichtig heißt: Es gibt das Mittel nur mit Rezept. Wer es ohne verkauft, hält sich an kein Gesetz.'},
        {sel:'#f3', why:'Künstlicher Zeitdruck. Er soll verhindern, dass du nachdenkst oder vergleichst.'},
        {sel:'#f4', why:'Ein Preis weit unter allen anderen ist kein Schnäppchen, sondern ein Hinweis darauf, dass im Fläschchen etwas anderes ist.'},
        {sel:'#f5', why:'Überweisung auf ein Privatkonto im Ausland: Das Geld ist weg, und niemand haftet.'},
        {sel:'#f6', why:'Ohne Impressum weiß niemand, wer der Händler ist. In Deutschland ist ein Impressum Pflicht.'}
      ],
      onDone(r){ S.score('x1', r.gefunden<6 ? 0 : r.fehl===0 ? 3 : r.fehl<=2 ? 2 : 1); S.lockNext(false); }
    });
    S.lockNext(true);
  }},
  { title:'Echter Shop oder nicht', lvl:1, render(S, el){
    el.innerHTML = '';
    S.stage.innerHTML = A.heroHTML(S.def);
    A.ordne(S, el, {id:'x0', auftrag:'Ordne zu.',
      paare:[['Gibt es nur mit Rezept vom Arzt','rezeptpflichtig'], ['Fehlt bei unseriösen Seiten fast immer','Impressum'], ['Ein Versprechen wie „wirkt sofort bei allem“','Warnzeichen']], extra:['Packungsbeilage'],
      fb:'Gleich suchst du diese Zeichen selbst.'});
  }},
  { title:'Was in der Spritze steckte', lvl:2, render(S, el){
    S.stage.innerHTML = P(`<h3>Echt oder gefälscht?</h3>
      <p>Die echte Spritze enthält einen Wirkstoff, der dem körpereigenen <b>Sattmacher-Botenstoff</b> nachgebaut ist. Er wurde in der Diabetes-Forschung entwickelt. Ältere Diabetes-Mittel machten eher dick, dieses nicht – so kam man auf den Einsatz beim Abnehmen.</p>
      <p class="small muted">Für Jugendliche sind solche Mittel nicht gedacht: Sie sind für Erwachsene mit einer bestimmten Erkrankung zugelassen, und wer in dem Alter abnehmen möchte, bespricht das mit einer Ärztin, nicht mit einem Shop.</p>
      <p>In gefälschten Pens aus dem Netz wurde schon <b>Insulin</b> gefunden. Insulin senkt den Blutzucker. Zittern und Schwitzen sind genau die Anzeichen von Unterzucker.</p>`);
    el.innerHTML='';
    A.choice(S, el, {id:'x3', q:'<b>Was erklärt Zittern und Schwitzen am besten?</b>', opts:[
      {t:'In der Fälschung steckte ein Stoff, der den Blutzucker stark senkt', ok:true, fb:'Richtig. Bei einer Fälschung weiß niemand, was wirklich drin ist.'},
      {t:'Die Spritze war zu lange unterwegs und der Wirkstoff darin verdorben', fb:'Dann würde eher gar nichts passieren. Verdorbene Wirkstoffe wirken nicht stärker.'},
      {t:'Das ist eine ganz normale Nebenwirkung, die auch die echte Spritze macht', fb:'Zittern und Schwitzen so kurz nach dem Spritzen passen nicht zur echten Wirkung.'},
      {t:'Sie hat den ganzen Tag über zu wenig gegessen und ist deshalb unterzuckert', fb:'Möglich ist das. Nur erklärt es nicht, warum es ausgerechnet jetzt passiert.'}
    ]});
    A.choice(S, el, {id:'x2', q:'<b>Warum gibt es die echte Spritze nur mit Rezept?</b>', opts:[
      {t:'Weil sie stark wirkt und jemand prüfen muss, für wen sie gedacht ist', ok:true, fb:'Genau. Je größer das Risiko, desto strenger die Regel.'},
      {t:'Damit die Apotheken an der Beratung mitverdienen und im Geschäft bleiben', fb:'Darum geht es nicht. Beraten wird auch bei rezeptfreien Mitteln.'},
      {t:'Weil sie so teuer ist, dass die Krankenkasse den Einsatz vorher prüfen will', fb:'Der Preis ist nicht der Grund für die Rezeptpflicht, auch wenn er oft diskutiert wird.'}
    ]});
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'x4', kunde:'Die Kundin stützt sich am Fenster ab und zittert stark.',
      opts:[
        {t:'Das klingt nach Unterzucker. Können Sie sicher schlucken, nehmen Sie sofort Traubenzucker. Ich rufe 112. Die Packung bitte mitnehmen.', ok:true, fb:'Richtig und in dieser Reihenfolge. In Station 13 war Traubenzucker die Schein-Pille, hier ist er echte Erste Hilfe.'},
        {t:'Setzen Sie sich erst einmal hin und warten Sie ein paar Minuten ab. So ein Zittern nach einer Spritze legt sich meistens von allein wieder.', fb:'Bei Unterzucker kann es innerhalb von Minuten schlimmer werden. Abwarten ist hier gefährlich.'},
        {t:'Trinken Sie erst einmal ein großes Glas Wasser, das hilft dem Kreislauf, und dann sehen wir weiter, wie es Ihnen geht.', fb:'Wasser bringt keinen Zucker ins Blut. Genau der fehlt hier aber.'},
        {t:'Gehen Sie damit gleich morgen früh zu Ihrer Hausärztin und nehmen Sie die Packung mit, damit sie weiß, was Sie gespritzt haben.', fb:'Viel zu spät. Die Anzeichen sprechen für einen Notfall, nicht für einen Termin.'},
        {t:'Rufen Sie 116 117 an und beschreiben Sie, was Sie gerade sehen.', fb:'116 117 ist für Fälle ohne akute Gefahr. Hier ist es ein Notfall: 112 — und sofort Traubenzucker.'}
      ], arzt:'Bei Verdacht auf schweren Unterzucker, bei Verwirrtheit oder Bewusstseinstrübung immer sofort 112.'});
    el.append(A.h(`<p class="small muted" style="margin-top:10px">Noch etwas zum Nachdenken: Wenn alle, die abnehmen wollen, diese Spritzen kaufen, fehlen sie Menschen mit Diabetes, die sie dringend brauchen. Das ist in den letzten Jahren wirklich passiert.</p>`));
  }},
  { title:'Erklär es selbst', lvl:3, render(S, el){
    A.offen(S, el, {id:'x5',
      auftrag:'Schreib eine kurze Warnung für den Klassenchat: Woran erkennt man einen unseriösen Versandshop für Medikamente, und was kann im Paket stecken?',
      hilfen:['kein Rezept nötig', 'Fälschung', 'anderer Wirkstoff', 'Versandapotheke'],
      kriterien:[
        'Verdächtig ist, wenn ein rezeptpflichtiges Mittel ohne Rezept angeboten wird.',
        'Weitere Warnzeichen sind fehlendes Impressum, Druck durch Countdown und Zahlung ohne Schutz.',
        'Im Paket kann ein ganz anderer Wirkstoff stecken, und niemand weiß, welcher.'
      ],
      muster:'Das deutlichste Warnzeichen: Ein Mittel, das es nur mit Rezept gibt, wird ohne Rezept angeboten. Dazu kommen fehlendes Impressum, ein Countdown, der zur Eile drängt, Bezahlung ohne Schutz und ein Versand aus dem Ausland. Was ankommt, ist oft eine Fälschung. In gefälschten Pens wurde schon Insulin gefunden – und niemand weiß vorher, was wirklich in der Packung ist.'});
  }},
  A.finishStep()]
});

/* ===================== Stunde 16: Zulassungsamt ===================== */
A.room({
  id:'amt', no:16, lesson:16, name:'Das Zulassungsamt', q:'Warum krieg ich das nicht einfach so?',
  code:'AMT',
  tasks:[{id:'a0',max:2,k:'UF',t:'Die Waage der Zulassung'},{id:'a1',max:3,k:'B',t:'Drei Mittel einstufen'},{id:'a2',max:3,k:'E',t:'Was die Daten über Jahre hergeben'},
         {id:'a3',max:2,k:'UF',t:'Warum so lange getestet wird'},{id:'a4',max:3,k:'K',t:'Azubi-Karte lauter Kunde'}],
  steps:[
  { title:'Drei Stufen', render(S, el){
    S.stage.innerHTML = P(`<div class="grid2" style="grid-template-columns:repeat(3,1fr)">
      <div class="item" style="min-height:130px"><div class="em">🛒</div><b>frei verkäuflich</b><div class="small muted">Supermarktregal</div></div>
      <div class="item" style="min-height:130px"><div class="em">🏪</div><b>nur Apotheke</b><div class="small muted">mit Beratung</div></div>
      <div class="item" style="min-height:130px"><div class="em">📝</div><b>nur mit ${A.w('Rezept')}</b><div class="small muted">Arzt entscheidet</div></div></div>
      <p class="small muted">Je größer das Risiko, desto strenger die Stufe.</p>`);
    el.innerHTML = `<div class="case"><div class="av">😠</div><div><b>Ein Kunde, 3:30 Uhr</b><br>
      „Warum krieg ich das nicht einfach so? Ich bin erwachsen, ich weiß selbst, was gut für mich ist!“ Er wird laut.</div></div>
      <p>Heute bist du das Zulassungsamt. Du entscheidest über drei erfundene Mittel.</p>`;
  }},
  { title:'Die Waage der Zulassung', lvl:1, render(S, el){
    el.innerHTML = '';
    S.stage.innerHTML = A.heroHTML(S.def);
    A.kette(S, el, {id:'a0', auftrag:'Vom Einfall bis in die Apotheke: Tippe die Stationen in der richtigen Reihenfolge an.',
      schritte:['Im Labor wird ein Stoff gefunden, der etwas bewirken könnte.',
                'Erste Versuche zeigen, ob er überhaupt ungefährlich ist – mit wenigen gesunden Freiwilligen.',
                'Dann wird an mehreren tausend Kranken geprüft, ob er wirklich hilft.',
                'Die Behörde wiegt <b>Nutzen</b> gegen <b>Risiko</b> ab und legt die Stufe fest: frei, <b>apothekenpflichtig</b> oder auf Rezept.',
                'Auch danach wird weiter gesammelt: Seltene Nebenwirkungen fallen erst bei Millionen auf.'],
      woerter:['Nutzen','Risiko','apothekenpflichtig'],
      fb:'Jahre, nicht Wochen. Und die letzte Stufe hört nie auf.'});
  }},
  { title:'Deine Entscheidung', lvl:2, render(S, el){
    const mittel=[
      {n:'Halsbonbons mit Salbei', info:'Lindert Kratzen im Hals. Keine bekannten Nebenwirkungen.', r:'frei',
       why:'Kleines Risiko, kleiner Nutzen. So etwas darf ins Regal.',
       folge:'Gute Entscheidung. Niemand kommt damit zu Schaden.',
       falsch:{apotheke:'Zehn Jahre später: Für ein Salbeibonbon muss jedes Mal jemand hinter der Theke stehen. Die Apotheken sind voll, und wer wirklich Beratung braucht, wartet länger.',
               rezept:'Zehn Jahre später: Wer Halskratzen hat, braucht einen Arzttermin. Die Praxen sind verstopft, und viele kaufen stattdessen im Ausland.'}},
      {n:'Starkes Schmerzmittel', info:'Hilft gut gegen Schmerzen. Kann auf Magen und Nieren gehen, bei Dauergebrauch ernsthaft.', r:'apotheke',
       why:'Nutzen groß, Risiko mittel. Beratung ist nötig, ein Rezept wäre übertrieben.',
       folge:'Nach zehn Jahren: Weil es nur mit Beratung abgegeben wird, nehmen weniger Leute es monatelang am Stück. Die Zahl der Magenblutungen bleibt niedrig.',
       falsch:{frei:'Zehn Jahre später: Es steht neben den Kaugummis. Manche nehmen es monatelang jeden Tag, ohne dass jemand nachfragt. Die Zahl der Magenblutungen steigt.',
               rezept:'Zehn Jahre später: Wer am Wochenende Zahnschmerzen hat, bekommt nichts. Viele greifen zu alten Packungen von Verwandten, in denen niemand mehr weiß, was drin ist.'}},
      {n:'Neues Mittel gegen Bluthochdruck', info:'Senkt den Blutdruck stark. Die Menge muss zur Person passen, sonst wird der Blutdruck zu niedrig.', r:'rezept',
       why:'Hier muss jemand die Person kennen und die Menge festlegen. Das kann nur der Arzt.',
       folge:'Nach zehn Jahren: Jetzt nehmen es Millionen. Dabei fällt eine seltene Nebenwirkung auf, die in der Studie mit 3000 Personen niemand gesehen hatte. Weil es Rezepte gibt, lassen sich die Betroffenen schnell finden und warnen.',
       falsch:{frei:'Zehn Jahre später: Leute mit ohnehin niedrigem Blutdruck nehmen es auch, weil es gesund klingt. Es gibt Stürze und Krankenhausaufenthalte, und niemand kann sagen, wer es überhaupt genommen hat.',
               apotheke:'Zehn Jahre später: Die Beratung an der Theke reicht nicht. Niemand kennt die Werte der Person, die Menge passt oft nicht, und die Wirkung schwankt von Mensch zu Mensch.'}}
    ];
    el.innerHTML = `<p>Lies jeden Fall und wähle die Stufe.</p>`;
    let done=0, bad=0;
    mittel.forEach(m=>{
      const box=A.h(`<div class="task"><b>${m.n}</b><div class="small muted" style="margin:4px 0 8px">${m.info}</div>
        <div class="opts"><button class="chip" data-v="frei">frei</button><button class="chip" data-v="apotheke">Apotheke</button><button class="chip" data-v="rezept">Rezept</button></div><div class="fbx"></div></div>`);
      el.append(box);
      box.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{
        if(box.dataset.d) return;
        if(b.dataset.v===m.r){ box.dataset.d=1; b.classList.add('right');
          box.querySelector('.fbx').innerHTML = `<div class="fb ok">${m.why}</div><div class="fb info" style="margin-top:6px"><b>Zehn Jahre später:</b> ${m.folge}</div>`;
          /* Jeder Fehlgriff kostet. Vorher brachte blindes Durchtippen
             4 von 6 Punkten. */
          if(++done===3){ const pk = bad===0?3 : bad===1?2 : bad===2?1 : 0;
            S.score('a1', pk); }
        } else { bad=(bad||0)+1; b.classList.add('wrong'); b.disabled=true;
          /* Auch die falsche Wahl bekommt ihre Folge. Sonst lernt nur, wer
             gleich richtig tippt, und der Rest sieht nie, was daran hing. */
          const f = (m.falsch||{})[b.dataset.v];
          box.querySelector('.fbx').innerHTML = `<div class="fb no">Überleg noch einmal: Wie groß ist hier das Risiko im Verhältnis zum Nutzen?</div>`
            + (f?`<div class="fb info" style="margin-top:6px"><b>Wäre es so gekommen:</b> ${f}</div>`:''); }
      });
    });
  }},
  { title:'Eine Stufe wird geändert', lvl:2, render(S, el){
    /* Eigene Aufgabe fuer a2. Der Transfer geht auf einen Fall, der in der
       Dreier-Einstufung nicht vorkam. */
    el.innerHTML = `<p>Ein Mittel gegen Reiseübelkeit gibt es seit Jahren nur auf Rezept. Die Behörde hat jetzt
      jahrelange Daten ausgewertet: Die bekannten Nebenwirkungen sind Müdigkeit und ein trockener Mund,
      ernste Fälle wurden nicht gemeldet. Das Mittel wird auf <b>apothekenpflichtig</b> heruntergestuft.</p>`;
    A.choice(S, el, {id:'a2', q:'<b>Was ändert sich dadurch – und was nicht?</b>',
      explain:'Die Waage kippt nicht auf einmal. Sie wird neu gewogen, wenn genug Daten da sind.',
      opts:[
      {t:'Man bekommt es ohne Arzttermin, aber nur mit Beratung an der Theke – die Nebenwirkungen bleiben dieselben', ok:true,
       fb:'Genau. Nicht das Mittel hat sich geändert, sondern das Wissen darüber. Bei bekanntem, überschaubarem Risiko reicht die Beratung.'},
      {t:'Das Mittel ist jetzt jahrelang geprüft und damit sicher: Mit Nebenwirkungen muss man nach so langer Beobachtung nicht mehr rechnen, sonst wäre es ja nicht heruntergestuft worden', fb:'Geprüft war es von Anfang an. Müdigkeit und trockener Mund gibt es weiterhin – sie stehen im Beipackzettel, egal welche Stufe.'},
      {t:'Es steht jetzt im Supermarkt neben den Kaugummis', fb:'Das wäre die Stufe darunter, frei verkäuflich. Apothekenpflichtig heißt: nur in der Apotheke und nur mit Beratung.'},
      {t:'Die Behörde darf die Entscheidung später nicht mehr zurücknehmen', fb:'Doch. Melden sich auf einmal ernste Fälle, geht es zurück auf Rezept. Beobachtet wird weiter.'}
    ]});
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'a4', kunde:'Der Kunde ist immer noch laut: „Das ist doch Bevormundung!“',
      opts:[
        {t:'Ich verstehe den Ärger. Bei diesem Mittel muss jemand Ihre Vorgeschichte kennen. Heute Nacht gebe ich Ihnen etwas anderes, morgen das Rezept.', ok:true, fb:'Vorbildlich: Ärger anerkennen, den Grund erklären, einen Weg anbieten.'},
        {t:'Das sind nun einmal die Vorschriften, daran kann ich hier gar nichts ändern. Beschweren müssten Sie sich schon beim Gesetzgeber und nicht bei mir.', fb:'Sachlich richtig, erklärt aber nichts. Der Kunde bleibt genauso wütend, wie er gekommen ist.'},
        {t:'Dann bestellen Sie es doch einfach im Internet, da bekommen Sie fast alles auch ohne Rezept geliefert. Ich habe es Ihnen nicht gesagt.', fb:'Nach der letzten Station wissen Sie genau, warum das ein gefährlicher Rat ist.'},
        {t:'Sie wissen eben nicht, was gut für Sie ist, dafür haben wir ja die Ärzte. Vertrauen Sie einfach darauf, dass das seine Richtigkeit hat.', fb:'So redet niemand mit einem Kunden. Und erklärt ist damit immer noch nichts.'}
      ], arzt:'Für ein Rezept zum Arzt, nachts über 116 117, wenn es nicht bis zum Morgen warten kann.'});
  }},
  { title:'Warum so lange testen?', lvl:3, render(S, el){
    S.stage.innerHTML = P(`<h3>Contergan</h3>
      <p>Ende der 1950er Jahre kam in Deutschland ein Schlafmittel auf den Markt, das als besonders harmlos beworben wurde, auch für Schwangere. Es war nicht ausreichend geprüft. Mehrere tausend Kinder kamen mit schweren Fehlbildungen zur Welt.</p>
      <p>Daraus entstand das heutige Arzneimittelrecht: Jedes neue Medikament muss jahrelang getestet werden, in mehreren Stufen, bevor es verkauft werden darf.</p>
      <p>Die Betroffenen leben heute, sind erwachsen und setzen sich seit Jahrzehnten selbst für Aufklärung und Entschädigung ein. Viele von ihnen haben an den Regeln mitgearbeitet, die es heute gibt.</p>
      <p class="small muted">Wir zeigen hier bewusst keine Fotos von Betroffenen.</p>`);
    el.innerHTML='';
    A.choice(S, el, {id:'a3', q:'<b>Warum fallen manche Nebenwirkungen erst auf, wenn Millionen ein Mittel nehmen?</b>', opts:[
      {t:'Weil sehr seltene Nebenwirkungen unter ein paar tausend Leuten kaum vorkommen', ok:true, fb:'Genau. Darum wird auch nach der Zulassung weiter gesammelt und gemeldet.'},
      {t:'Weil die Hersteller unangenehme Ergebnisse aus den Studien lieber für sich behalten', fb:'Das ist vorgekommen und wird streng kontrolliert. Der Hauptgrund ist es nicht.'},
      {t:'Weil Menschen Jahre später anders auf denselben Wirkstoff reagieren als vorher', fb:'Die Menschen bleiben gleich. Was sich ändert, ist allein ihre Zahl.'}
    ]});
  }},
  A.finishStep()]
});

/* ===================== Stunde 17: Hausapotheke ===================== */
A.room({
  id:'haus', no:17, lesson:17, name:'Die Hausapotheke', q:'Was gehört hinein – und was nicht?',
  code:'HAUS', wide:true,
  tasks:[{id:'h0',max:2,k:'UF',t:'Drei Fragen an jede Packung'},{id:'h1',max:3,k:'UF',t:'Hausapotheke sortieren'},{id:'h2',max:2,k:'E',t:'Vom Mittel auf den Aufbewahrungsort schließen'},
         {id:'h3',max:2,k:'B',t:'Entsorgung'},{id:'h5',max:2,k:'K',t:'Die Reihenfrage (offen)'},{id:'h4',max:3,k:'K',t:'Azubi-Karte: die Reihenfrage erklären'}],
  steps:[
  { title:'Der letzte Fall', render(S, el){
    S.stage.innerHTML = P(`<h3>Die Reihenfrage</h3><p style="font-size:22px;font-weight:700;color:var(--red)">Hilft das – und kann das schaden?</p>
      <p>Seit Stunde 2 begleitet dich diese Frage. Heute beantwortest du sie ein letztes Mal, für einen ganzen Schrank.</p>`);
    el.innerHTML = `<div class="case"><div class="av">🧳</div><div><b>Familie Arslan, kurz vor der Reise</b><br>
      „Wir räumen unsere Hausapotheke aus. Da liegt so viel drin. Was kann weg?“</div></div>`;
  }},
  { title:'Drei Fragen an jede Packung', lvl:1, render(S, el){
    el.innerHTML = '';
    S.stage.innerHTML = A.heroHTML(S.def);
    A.luecke(S, el, {id:'h0', auftrag:'Setz die Wörter in den Text ein.',
      satz:'An jede Packung im Schrank stellst du drei Fragen. Erstens den ___ : Wofür ist das Mittel überhaupt? Zweitens die ___ : Wie viel und wie oft? Und drittens das ___ : Bis wann wirkt es sicher so, wie es soll?',
      loesungen:['Zweck','Menge','Verfalldatum'], extra:['Preis','Risiko'],
      fb:'Fehlt eine der drei Antworten, fliegt die Packung raus.'});
  }},
  { title:'Sortieren', lvl:2, render(S, el){
    S.stage.innerHTML = '';
    el.innerHTML = '<p>Acht Dinge liegen vor dir. Räum den Schrank ein.</p>';
    A.Judge(S.stage, {
      key:'hausapo', name:'Die Hausapotheke',
      briefT:'Was kommt in den Schrank?',
      brief:`<p>Du bekommst nacheinander acht Dinge. Entscheide für jedes:</p>
        <ul>
          <li><b>Gehört rein</b> – braucht man im Haus, hält sich, ist für alle gedacht.</li>
          <li><b>Gehört nicht rein</b> – gehört woanders hin oder nur einer Person.</li>
          <li><b>Muss weg</b> – abgelaufen, angebrochen, unklar beschriftet.</li>
        </ul>
        <p>10 Punkte pro richtiger Entscheidung, und du erfährst sofort den Grund.</p>`,
      buckets:[
        {id:'rein', t:'Gehört rein'},
        {id:'raus', t:'Gehört nicht rein'},
        {id:'weg',  t:'Muss weg'}
      ],
      items:[
        {t:'Pflaster in verschiedenen Größen', b:'rein', why:'Das Erste, was man sucht, und es hält ewig.'},
        {t:'Sterile Mullkompressen, Packung zu', b:'rein', why:'Solange die Packung dicht ist, sind sie steril und gehören hinein.'},
        {t:'Eine Schere und eine Pinzette', b:'rein', why:'Zum Schneiden von Verband und zum Entfernen von Splittern.'},
        {t:'Fieberthermometer', b:'rein', why:'Ohne Messen weiß niemand, ob es wirklich Fieber ist.'},
        {t:'Antibiotikum vom letzten Winter, halbe Packung übrig', b:'weg',
         why:'Antibiotika werden immer aufgebraucht. Ein Rest gehört in die Entsorgung, nicht in den Schrank.'},
        {t:'Tablettenblister ohne Verpackung, niemand weiß mehr, was es ist', b:'weg',
         why:'Was man nicht sicher benennen kann, nimmt man nicht ein. Weg damit.'},
        {t:'Das verschriebene Herzmittel der Großmutter', b:'raus',
         why:'Verschriebene Mittel gehören zu einer Person, nicht in den gemeinsamen Schrank.'},
        {t:'Nahrungsergänzungsmittel aus dem Supermarkt', b:'raus',
         why:'Kein Medikament. Es gehört zu den Lebensmitteln, nicht in die Hausapotheke.'}
      ],
      onDone(r){ S.score('h1', r.richtig>=8 ? 3 : r.richtig>=6 ? 2 : r.richtig>=4 ? 1 : 0); S.lockNext(false); }
    });
    S.lockNext(true);
  }},
  { title:'Ort und Entsorgung', lvl:2, render(S, el){
    el.innerHTML='';
    A.choice(S, el, {id:'h2', q:'<b>Wo sollte die Hausapotheke stehen?</b>', opts:[
      {t:'Kühl, trocken und für kleine Kinder nicht erreichbar', ok:true, fb:'Richtig. Also nicht im Bad, dort ist es warm und feucht.'},
      {t:'Im Badezimmerschrank, da sind alle anderen Sachen auch', fb:'Der klassische Ort und leider der schlechteste: warm und feucht.'},
      {t:'In der Küche über dem Herd, da hat man sie schnell zur Hand', fb:'Über dem Herd wird es beim Kochen deutlich zu warm.'},
      {t:'Im Auto, dann hat man sie unterwegs immer dabei', fb:'Im Auto wird es im Sommer sehr heiß und im Winter sehr kalt. Beides schadet.'}
    ]});
    A.choice(S, el, {id:'h3', q:'<b>Wohin mit abgelaufenen Medikamenten?</b>', opts:[
      {t:'In den Restmüll oder zur Sammelstelle', ok:true, fb:'Richtig. In vielen Städten nimmt auch die Apotheke sie zurück.'},
      {t:'In die Toilette, da sind sie sicher weg', fb:'Auf keinen Fall. Die Wirkstoffe landen im Wasser und sind dort kaum zu entfernen.'},
      {t:'In den Ausguss, mit viel Wasser nachspülen', fb:'Genauso schlecht wie die Toilette. Auch das Wasser aus dem Ausguss landet im Fluss.'},
      {t:'In den Gelben Sack zum übrigen Verpackungsmüll', fb:'Die leere Verpackung ja, der Inhalt nicht. Der gehört getrennt entsorgt.'}
    ]});
  }},
  { title:'Dienstschluss', render(S, el){
    A.azubi(S, el, {id:'h4', kunde:'Frau Arslan fragt zum Schluss: „Und woran merke ich, ob etwas in die Hausapotheke gehört?“',
      opts:[
        {t:'An drei Dingen: Ich weiß, wofür es ist, wie viel man nimmt und wie lange. Fehlt eines davon, gehört es nicht hinein.', ok:true, fb:'Das ist die Reihenfrage, auf einen Schrank angewendet: Hilft das — und kann das schaden?'},
        {t:'Alles, was noch nicht abgelaufen ist, kann ruhig drin bleiben. Was man einmal gekauft hat, wirft man ja nicht grundlos weg.', fb:'Zu wenig. Ein haltbares Antibiotikum von letztem Winter gehört trotzdem nicht in den Schrank.'},
        {t:'Je mehr drin ist, desto besser ist man vorbereitet. Im Notfall ärgert man sich sonst, dass gerade das Passende fehlt.', fb:'Umgekehrt: Ein voller Schrank, in dem niemand den Überblick hat, ist gefährlich.'},
        {t:'Das kann nur der Apotheker entscheiden, dafür hat er schließlich studiert. Bringen Sie den Schrank einfach einmal mit.', fb:'Beratung hilft. Diese drei Fragen können Sie aber selbst beantworten — genau das war diese Reihe.'}
      ], arzt:'Im Zweifel fragt man in der Apotheke, die sortiert auch mit aus.'});
    const schluss = A.h(`<div class="azubi" style="margin-top:16px;text-align:center">
      <h3>🏅 Der Dienst ist zu Ende</h3>
      <p>Sechzehn Nächte. Du weißt jetzt, wie ein Wirkstoff durch den Körper reist, warum die Menge entscheidet,
        warum ein Mittel auch dort wirkt, wo es niemand haben will, und wie man prüft, ob etwas überhaupt hilft.</p>
      <button class="btn big gold" type="button" id="bSchluss">Dienstzeugnis abholen</button></div>`);
    el.append(schluss);
    schluss.querySelector('#bSchluss').onclick = () => A.dienstschluss();
  }},
  { title:'Die Reihenfrage', lvl:3, render(S, el){
    A.offen(S, el, {id:'h5',
      auftrag:'Zum Schluss der ganzen Reihe: Beantworte die Frage, mit der alles angefangen hat – <b>Hilft das, und kann das schaden?</b> Nimm zwei Beispiele aus verschiedenen Stationen.',
      hilfen:['Wirkbereich', 'Nebenwirkung', 'Beweis', 'Menge'],
      kriterien:[
        'Ob etwas hilft, zeigt nur ein fairer Test, keine Kundenstimme und keine Werbung.',
        'Schaden kann jedes Mittel, wenn die Menge nicht stimmt oder es am falschen Ort wirkt.',
        'Beides gehört zusammen: Man entscheidet nach Nutzen und Risiko, nicht nach einem von beiden.'
      ],
      muster:'Ob etwas hilft, weiß man erst nach einem fairen Test mit Vergleichsgruppe – beim Wunder-Band gab es den nie, bei einem zugelassenen Medikament schon. Schaden kann dagegen fast alles: Beim Fingerhut liegt zwischen Wirkung und Gefahr nur ein schmaler Bereich, und eine Schmerztablette geht auf den Magen, weil dasselbe Schloss dort auch sitzt. Deshalb fragt man immer beides zugleich und wägt Nutzen gegen Risiko ab.'});
  }},
  A.finishStep()]
});
})();
