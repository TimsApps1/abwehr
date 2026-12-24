/* Nachtdienst – Stationen der Stunden 13 bis 17 */
(function(){
'use strict';
const A = window.ND;
const P = h => `<div class="panel" style="background:var(--paper)">${h}</div>`;

/* ===================== Stunde 13: Studien-Baukasten ===================== */
A.room({
  id:'zucker', no:13, lesson:13, name:'Der Studien-Baukasten', q:'Wirkt eine Zuckerpille?',
  code:'TEST',
  tasks:[{id:'p1',max:3,k:'E',t:'Eigenen Test bauen'},{id:'p2',max:3,k:'E',t:'Unfairen Test durchschauen'},
         {id:'p3',max:2,k:'UF',t:'Was ein Placebo kann'},{id:'p4',max:2,k:'E',t:'Warum verblindet wird'},
         {id:'p5',max:3,k:'B',t:'Azubi-Karte Konzentrationspille'}],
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
        S.score('p1', 3); S.score('p2', 3); }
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
      {t:'Ja, man kann sich damit besser fühlen, weil man es erwartet. Eine Krankheit heilt sie aber nicht.', ok:true, fb:'Genau. Das ist der Placebo-Effekt. Er ist echt, aber er heilt nichts.'},
      {t:'Nein, sie bewirkt gar nichts', fb:'Doch, auf das Befinden. Nur nicht auf die Krankheit.'},
      {t:'Ja, sie heilt genauso gut wie ein echtes Mittel', fb:'Das wäre zu viel. Ein gebrochener Arm heilt von Zucker nicht.'}
    ], explain:'Auch Pusten und ein buntes Pflaster auf dem Knie der kleinen Schwester wirken so.'});
    A.choice(S, el, {id:'p4', q:'<b>Warum darf auch die Ärztin nicht wissen, wer die echte Pille bekommt?</b>', opts:[
      {t:'Weil sie sonst unbewusst anders untersucht und bewertet', ok:true, fb:'Richtig. Darum wissen es bei guten Studien beide Seiten nicht.'},
      {t:'Damit sie niemanden bevorzugen kann', fb:'Das ist fast richtig, aber es geht nicht um Absicht, sondern um unbewusste Einflüsse.'},
      {t:'Aus Datenschutzgründen', fb:'Darum geht es hier nicht.'}
    ]});
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'p5', kunde:'Frau Thalmann wartet: „Also, haben Sie so etwas oder nicht?“',
      opts:[
        {t:'Solche Kapseln sind kein geprüftes Medikament, und die Kommentare sind kein Beweis – dort fehlt der Vergleich mit einer Gruppe ohne Kapsel. Für morgen hilft Ihrem Sohn ausgeschlafen sein mehr als jede Kapsel. Wenn er sich dauerhaft schlecht konzentrieren kann, ist das ein Thema für den Kinderarzt.', ok:true, fb:'Sehr gut: begründet, ohne zu belehren, und mit einem brauchbaren Rat.'},
        {t:'Das ist Abzocke, so etwas führen wir nicht.', fb:'Der Ton verschließt das Gespräch, und die Kundin bekommt keine Erklärung.'},
        {t:'Probieren Sie es, schaden wird es nicht.', fb:'Das wissen wir gar nicht, und es ist nicht belegt.'},
        {t:'Nehmen Sie lieber einen Energydrink.', fb:'Das ist genau der Fall aus der nächsten Station, und zwar ein schlechter Rat.'}
      ], arzt:'Bei anhaltenden Konzentrationsproblemen, Schlafstörungen oder starkem Leistungsdruck gehört das Thema zum Kinder- und Jugendarzt.'});
  }},
  A.finishStep()]
});

/* ===================== Stunde 14: Koffein-Nacht ===================== */
A.room({
  id:'koffein', no:14, lesson:14, name:'Die Koffein-Nacht', q:'Helfen Melatonin-Gummis beim Einschlafen?',
  code:'NACHT',
  tasks:[{id:'n1',max:3,k:'E',t:'Koffein über die Nacht'},{id:'n2',max:2,k:'UF',t:'Was wach hält'},
         {id:'n3',max:2,k:'B',t:'Gummis mit den Prüffragen'},{id:'n4',max:3,k:'B',t:'Azubi-Karte'}],
  steps:[
  { title:'Der Fall', render(S, el){
    S.stage.innerHTML = P(`<div class="peHead"><span class="peK">Eine große Dose um 18 Uhr</span><b id="nUhr">23:00 Uhr</b></div>
      <svg class="curve" id="cvN" style="height:230px"></svg>
      <div class="nightbar"><input type="range" id="nT" min="0" max="12" step="0.1" value="5" aria-label="Uhrzeit"></div>
      <div class="nightface"><div class="nfEye" id="nFace">😳</div>
        <div><b id="nTxt">hellwach</b><div class="small muted" id="nSub">Noch viel Koffein im Blut.</div></div>
        <div class="nfVal" id="nVal">—</div></div>
      <p class="small muted">Erfundene Person, 50 kg. Zieh den Regler durch die Nacht.</p>`);
    const k=A.simDose({form:'saft', drug:{ke:0.14, kl:7, E:0.1}});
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
      vv.textContent=pct+' %';
      if(pct>60){ face.textContent='😳'; txt.textContent='hellwach'; sub.textContent='So viel Koffein wie kurz nach der Dose.'; }
      else if(pct>30){ face.textContent='😐'; txt.textContent='unruhig'; sub.textContent='Noch gut die Hälfte ist da. Einschlafen fällt schwer.'; }
      else if(pct>12){ face.textContent='🥱'; txt.textContent='langsam müde'; sub.textContent='Es wird weniger, aber es dauert.'; }
      else { face.textContent='😴'; txt.textContent='kann schlafen'; sub.textContent='Jetzt stört das Koffein kaum noch.'; }
    };
    sl.oninput=updN; updN();
    el.innerHTML = `<div class="case"><div class="av">🎮</div><div><b>Herr Pfeiffer, 23:20 Uhr</b><br>
      „Mein Sohn, 14, zockt bis spät und trinkt dabei Energydrinks. Jetzt liegt er wach. Im Internet gibt es Melatonin-Gummis. Geben Sie mir welche?“</div></div>`;
    A.choice(S, el, {id:'n1', q:'<b>Die Dose war um 18 Uhr leer. Wie sieht es um 23 Uhr aus?</b>', opts:[
      {t:'Es ist noch viel Koffein im Blut. Der Abbau dauert viele Stunden.', ok:true, fb:'Genau. Koffein wird langsam abgebaut – nach fünf Stunden ist oft noch die Hälfte da.'},
      {t:'Es ist längst alles abgebaut', fb:'Schau auf die Kurve bei 23 Uhr.'},
      {t:'Koffein wirkt nur eine halbe Stunde', fb:'Die Wirkung setzt schnell ein, hält aber lange an.'},
      {t:'Das Koffein ist im Magen geblieben', fb:'Den Weg kennst du aus Stunde 3: Es geht ins Blut.'}
    ], explain:'Für Jugendliche gelten etwa 3 mg Koffein pro Kilogramm Körpergewicht am Tag als unbedenklich. Eine große Dose liegt für eine 50-kg-Person schon über diesem Wert.'});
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
      {t:'Es steht „Nahrungsergänzungsmittel“ darauf, also ist es kein geprüftes Medikament. Und der Hersteller verdient daran.', ok:true, fb:'Genau diese zwei Dinge. Ein Nahrungsergänzungsmittel muss keine Wirkung nachweisen.'},
      {t:'40.000 Kunden sind ein guter Beleg', fb:'Viele Käufer sind kein Beleg für Wirkung, genau wie beim Wunder-Band.'},
      {t:'„Ganz natürlich“ heißt, es ist harmlos', fb:'Diesen Irrtum hast du beim Fingerhut schon widerlegt.'}
    ]});
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'n4', kunde:'Herr Pfeiffer wartet: „Soll ich ihm die Gummis geben?“',
      opts:[
        {t:'Davon würde ich abraten. Die Gummis sind kein geprüftes Medikament, und bei Jugendlichen gehört so etwas nur nach Rücksprache mit dem Kinderarzt. Das eigentliche Problem ist eher der Energydrink am Abend: Koffein ist um 23 Uhr noch lange nicht abgebaut. Kein Koffein nach dem Nachmittag und eine Stunde vor dem Schlafen kein Bildschirm hilft mehr.', ok:true, fb:'Vollständig: Absage mit Grund, die wahre Ursache benannt, ein umsetzbarer Rat.'},
        {t:'Ja, die sind natürlich und helfen gut.', fb:'Beides ist nicht belegt, und „natürlich“ sagt nichts über die Wirkung.'},
        {t:'Geben Sie ihm lieber Baldriantropfen.', fb:'Wieder ein Mittel statt der Ursache. Und für Jugendliche nicht ohne Rücksprache.'},
        {t:'Er soll einfach keine Energydrinks mehr trinken, fertig.', fb:'Der Hinweis stimmt, aber die Frage nach den Gummis bleibt unbeantwortet.'}
      ], arzt:'Wenn ein Jugendlicher über Wochen schlecht schläft, am Tag müde ist oder in der Schule abbaut: zum Kinder- und Jugendarzt.'});
  }},
  A.finishStep()]
});

/* ===================== Stunde 15: Bestellung aus dem Netz ===================== */
A.room({
  id:'fake', no:15, lesson:15, name:'Der Fake-Shop', q:'Warum nicht einfach im Internet bestellen?',
  code:'FAKE',
  tasks:[{id:'x1',max:3,k:'B',t:'Warnzeichen im Shop finden'},{id:'x2',max:2,k:'UF',t:'Warum nur mit Rezept'},
         {id:'x3',max:2,k:'E',t:'Fälschung erkennen'},{id:'x4',max:3,k:'B',t:'Azubi-Karte Notfall Unterzucker'}],
  steps:[
  { title:'Der Fall', render(S, el){
    S.stage.innerHTML = '';
    el.innerHTML = `<div class="case"><div class="av">🚨</div><div><b>Eine erwachsene Kundin, 2:40 Uhr</b><br>
      „Ich habe mir Abnehmspritzen im Internet bestellt, ohne Rezept. Seit einer Stunde zittere ich und schwitze stark.“</div></div>
      <p>Sie zeigt dir die Seite, auf der sie bestellt hat.</p>`;
    A.Spot(S.stage, {
      key:'fakeshop', name:'Der Fake-Shop',
      briefT:'Sechs Warnzeichen stecken in dieser Seite',
      brief:`<p>Du siehst gleich die Shopseite. Sechs Stellen darin sind Warnzeichen für einen unseriösen Händler.</p>
        <p>Tippe sie an. Für jedes gefundene Zeichen gibt es 15 Punkte und die Begründung dazu.
        Wer danebentippt, verliert keine Punkte, bekommt aber einen Hinweis.</p>`,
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
      onDone(r){ S.score('x1', r.fehl<=1 ? 3 : r.fehl<=4 ? 2 : 1); S.lockNext(false); }
    });
    S.lockNext(true);
  }},

  { title:'Was in der Spritze steckte', lvl:2, render(S, el){
    S.stage.innerHTML = P(`<h3>Echt oder gefälscht?</h3>
      <p>Die echte Spritze enthält einen Wirkstoff, der dem körpereigenen <b>Sattmacher-Botenstoff</b> nachgebaut ist. Er wurde in der Diabetes-Forschung entwickelt. Ältere Diabetes-Mittel machten eher dick, dieses nicht – so kam man auf den Einsatz beim Abnehmen.</p>
      <p>In gefälschten Pens aus dem Netz wurde schon <b>Insulin</b> gefunden. Insulin senkt den Blutzucker. Zittern und Schwitzen sind genau die Anzeichen von Unterzucker.</p>`);
    el.innerHTML='';
    A.choice(S, el, {id:'x3', q:'<b>Was erklärt Zittern und Schwitzen am besten?</b>', opts:[
      {t:'In der Fälschung steckte ein anderer Wirkstoff, der den Blutzucker stark gesenkt hat', ok:true, fb:'Richtig. Bei einer Fälschung weiß niemand, was wirklich drin ist.'},
      {t:'Die Spritze war zu alt', fb:'Dann würde eher gar nichts passieren.'},
      {t:'Das ist eine normale Nebenwirkung der echten Spritze', fb:'Zittern und Schwitzen so kurz danach passt nicht zur echten Wirkung.'},
      {t:'Sie hat zu wenig gegessen', fb:'Möglich, erklärt aber nicht das Ganze.'}
    ]});
    A.choice(S, el, {id:'x2', q:'<b>Warum gibt es die echte Spritze nur mit Rezept?</b>', opts:[
      {t:'Weil sie stark wirkt und Nebenwirkungen hat, und weil der Arzt prüfen muss, für wen sie überhaupt gedacht ist', ok:true, fb:'Genau. Je größer das Risiko, desto strenger die Regel.'},
      {t:'Damit Apotheken daran verdienen', fb:'Darum geht es nicht.'},
      {t:'Weil sie so teuer ist', fb:'Der Preis ist nicht der Grund für die Rezeptpflicht.'}
    ]});
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'x4', kunde:'Die Kundin stützt sich am Fenster ab und zittert stark.',
      opts:[
        {t:'Das klingt nach Unterzucker. Wenn Sie sicher schlucken können, nehmen Sie sofort Traubenzucker oder ein gezuckertes Getränk. Und ich rufe jetzt den Notarzt, 112. Bringen Sie bitte die Packung mit, dann weiß der Arzt, womit er es zu tun hat.', ok:true, fb:'Richtig und in der richtigen Reihenfolge. Und: In Station 13 war Traubenzucker die Schein-Pille, hier ist er echte Erste Hilfe.'},
        {t:'Setzen Sie sich hin und warten Sie ab, das geht vorbei.', fb:'Bei Unterzucker kann es schnell schlimmer werden. Warten ist gefährlich.'},
        {t:'Trinken Sie viel Wasser.', fb:'Wasser bringt keinen Zucker. Das hilft hier nicht.'},
        {t:'Gehen Sie morgen zum Arzt.', fb:'Das ist zu spät. Die Anzeichen sprechen für einen Notfall.'}
      ], arzt:'Bei Verdacht auf schweren Unterzucker, bei Verwirrtheit oder Bewusstseinstrübung immer sofort 112.'});
    el.append(A.h(`<p class="small muted" style="margin-top:10px">Noch etwas zum Nachdenken: Wenn alle, die abnehmen wollen, diese Spritzen kaufen, fehlen sie Menschen mit Diabetes, die sie dringend brauchen. Das ist in den letzten Jahren wirklich passiert.</p>`));
  }},
  A.finishStep()]
});

/* ===================== Stunde 16: Zulassungsamt ===================== */
A.room({
  id:'amt', no:16, lesson:16, name:'Das Zulassungsamt', q:'Warum krieg ich das nicht einfach so?',
  code:'AMT',
  tasks:[{id:'a1',max:3,k:'B',t:'Drei Mittel einstufen'},{id:'a2',max:3,k:'B',t:'Folgen der Entscheidung'},
         {id:'a3',max:2,k:'UF',t:'Warum so lange getestet wird'},{id:'a4',max:3,k:'B',t:'Azubi-Karte lauter Kunde'}],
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
  { title:'Deine Entscheidung', lvl:2, render(S, el){
    const mittel=[
      {n:'Halsbonbons mit Salbei', info:'Lindert Kratzen im Hals. Keine bekannten Nebenwirkungen.', r:'frei',
       why:'Kleines Risiko, kleiner Nutzen. So etwas darf ins Regal.',
       folge:'Gute Entscheidung. Niemand kommt damit zu Schaden.'},
      {n:'Starkes Schmerzmittel', info:'Hilft gut gegen Schmerzen. Kann auf Magen und Nieren gehen, bei Dauergebrauch ernsthaft.', r:'apotheke',
       why:'Nutzen groß, Risiko mittel. Beratung ist nötig, ein Rezept wäre übertrieben.',
       folge:'Nach zehn Jahren: Weil es nur mit Beratung abgegeben wird, nehmen weniger Leute es monatelang am Stück. Die Zahl der Magenblutungen bleibt niedrig.'},
      {n:'Neues Mittel gegen Bluthochdruck', info:'Senkt den Blutdruck stark. Die Menge muss zur Person passen, sonst wird der Blutdruck zu niedrig.', r:'rezept',
       why:'Hier muss jemand die Person kennen und die Menge festlegen. Das kann nur der Arzt.',
       folge:'Nach zehn Jahren: Jetzt nehmen es Millionen. Dabei fällt eine seltene Nebenwirkung auf, die in der Studie mit 3000 Personen niemand gesehen hatte. Weil es Rezepte gibt, lassen sich die Betroffenen schnell finden und warnen.'}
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
          if(++done===3){ S.score('a1', bad?2:3); S.score('a2', bad?2:3); }
        } else { bad=1; b.classList.add('wrong'); b.disabled=true;
          box.querySelector('.fbx').innerHTML = `<div class="fb no">Überleg noch einmal: Wie groß ist hier das Risiko im Verhältnis zum Nutzen?</div>`; }
      });
    });
  }},
  { title:'Warum so lange testen?', lvl:3, render(S, el){
    S.stage.innerHTML = P(`<h3>Contergan</h3>
      <p>Ende der 1950er Jahre kam in Deutschland ein Schlafmittel auf den Markt, das als besonders harmlos beworben wurde, auch für Schwangere. Es war nicht ausreichend geprüft. Mehrere tausend Kinder kamen mit schweren Fehlbildungen zur Welt.</p>
      <p>Daraus entstand das heutige Arzneimittelrecht: Jedes neue Medikament muss jahrelang getestet werden, in mehreren Stufen, bevor es verkauft werden darf.</p>
      <p class="small muted">Wir zeigen hier bewusst keine Fotos von Betroffenen.</p>`);
    el.innerHTML='';
    A.choice(S, el, {id:'a3', q:'<b>Warum fallen manche Nebenwirkungen erst auf, wenn Millionen ein Mittel nehmen?</b>', opts:[
      {t:'Weil sehr seltene Nebenwirkungen in einer Studie mit ein paar tausend Personen rechnerisch gar nicht auftauchen', ok:true, fb:'Genau. Darum wird auch nach der Zulassung weiter gesammelt und gemeldet.'},
      {t:'Weil die Hersteller sie verschweigen', fb:'Das kommt vor, ist aber nicht der Hauptgrund.'},
      {t:'Weil die Menschen später anders reagieren', fb:'Die Menschen bleiben gleich, nur ihre Zahl wird größer.'}
    ]});
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'a4', kunde:'Der Kunde ist immer noch laut: „Das ist doch Bevormundung!“',
      opts:[
        {t:'Ich verstehe, dass das nervt. Die Rezeptpflicht ist aber keine Schikane: Bei diesem Mittel muss jemand Ihre Krankengeschichte kennen und die Menge festlegen. Diese Regeln gibt es, seit ein ungeprüftes Schlafmittel schwere Schäden verursacht hat. Ich kann Ihnen heute Nacht etwas anderes empfehlen, und für das Rezept gehen Sie morgen zum Arzt.', ok:true, fb:'Vorbildlich: Ärger anerkennen, den Grund erklären, einen Weg anbieten.'},
        {t:'Das sind die Vorschriften, da kann ich nichts machen.', fb:'Stimmt, erklärt aber nichts. Der Kunde bleibt wütend.'},
        {t:'Dann bestellen Sie es doch im Internet.', fb:'Das wäre nach der letzten Station ein gefährlicher Rat.'},
        {t:'Sie wissen eben nicht, was gut für Sie ist.', fb:'So redet niemand mit einem Kunden.'}
      ], arzt:'Für ein Rezept zum Arzt, nachts über 116 117, wenn es nicht bis zum Morgen warten kann.'});
  }},
  A.finishStep()]
});

/* ===================== Stunde 17: Hausapotheke ===================== */
A.room({
  id:'haus', no:17, lesson:17, name:'Die Hausapotheke', q:'Was gehört hinein – und was nicht?',
  code:'HAUS', wide:true,
  tasks:[{id:'h1',max:3,k:'UF',t:'Hausapotheke sortieren'},{id:'h2',max:2,k:'UF',t:'Richtiger Ort'},
         {id:'h3',max:2,k:'B',t:'Entsorgung'},{id:'h4',max:3,k:'B',t:'Die Reihenfrage beantworten'}],
  steps:[
  { title:'Der letzte Fall', render(S, el){
    S.stage.innerHTML = P(`<h3>Die Reihenfrage</h3><p style="font-size:22px;font-weight:700;color:var(--red)">Hilft das – und kann das schaden?</p>
      <p>Seit Stunde 2 begleitet dich diese Frage. Heute beantwortest du sie ein letztes Mal, für einen ganzen Schrank.</p>`);
    el.innerHTML = `<div class="case"><div class="av">🧳</div><div><b>Familie Arslan, kurz vor der Reise</b><br>
      „Wir räumen unsere Hausapotheke aus. Da liegt so viel drin. Was kann weg?“</div></div>`;
  }},
  { title:'Sortieren', lvl:2, render(S, el){
    S.stage.innerHTML = '';
    el.innerHTML = '<p>Zwölf Dinge liegen vor dir. Räum den Schrank ein.</p>';
    A.Judge(S.stage, {
      key:'hausapo', name:'Die Hausapotheke',
      briefT:'Was kommt in den Schrank?',
      brief:`<p>Du bekommst nacheinander zwölf Dinge. Entscheide für jedes:</p>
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
        {t:'Desinfektionsmittel für Wunden, haltbar', b:'rein', why:'Gehört zur Grundausstattung, solange es nicht abgelaufen ist.'},
        {t:'Elastische Binde, ungeöffnet', b:'rein', why:'Für Verstauchungen. Hält lange und wird gebraucht.'},
        {t:'Antibiotikum vom letzten Winter, halbe Packung übrig', b:'weg',
         why:'Antibiotika werden immer aufgebraucht. Ein Rest gehört in die Entsorgung, nicht in den Schrank.'},
        {t:'Augentropfen, vor vier Monaten geöffnet', b:'weg',
         why:'Nach dem Öffnen sind Augentropfen nur wenige Wochen haltbar. Danach können Keime drin sein.'},
        {t:'Tablettenblister ohne Verpackung, niemand weiß mehr, was es ist', b:'weg',
         why:'Was man nicht sicher benennen kann, nimmt man nicht ein. Weg damit.'},
        {t:'Hustensaft, Haltbarkeitsdatum vor zwei Jahren abgelaufen', b:'weg',
         why:'Abgelaufen heißt: Niemand garantiert mehr, dass der Wirkstoff noch da ist.'},
        {t:'Das verschriebene Herzmittel der Großmutter', b:'raus',
         why:'Verschriebene Mittel gehören zu einer Person, nicht in den gemeinsamen Schrank.'},
        {t:'Nahrungsergänzungsmittel aus dem Supermarkt', b:'raus',
         why:'Kein Medikament. Es gehört zu den Lebensmitteln, nicht in die Hausapotheke.'}
      ],
      onDone(r){ S.score('h1', r.richtig>=11 ? 3 : r.richtig>=8 ? 2 : 1); S.lockNext(false); }
    });
    S.lockNext(true);
  }},

  { title:'Ort und Entsorgung', lvl:2, render(S, el){
    el.innerHTML='';
    A.choice(S, el, {id:'h2', q:'<b>Wo sollte die Hausapotheke stehen?</b>', opts:[
      {t:'Kühl, trocken und für kleine Kinder nicht erreichbar', ok:true, fb:'Richtig. Also nicht im Bad, dort ist es warm und feucht.'},
      {t:'Im Badezimmerschrank', fb:'Der klassische Ort und leider der schlechteste: warm und feucht.'},
      {t:'In der Küche über dem Herd', fb:'Zu warm.'},
      {t:'Im Auto, dann hat man sie immer dabei', fb:'Im Auto wird es im Sommer sehr heiß und im Winter sehr kalt.'}
    ]});
    A.choice(S, el, {id:'h3', q:'<b>Wohin mit abgelaufenen Medikamenten?</b>', opts:[
      {t:'In den Restmüll, wo Kinder nicht drankommen, oder zur Sammelstelle', ok:true, fb:'Richtig. In vielen Städten nimmt auch die Apotheke sie zurück.'},
      {t:'In die Toilette', fb:'Auf keinen Fall. Die Wirkstoffe landen im Wasser und sind dort kaum zu entfernen.'},
      {t:'In den Ausguss', fb:'Genauso schlecht wie die Toilette.'},
      {t:'In den Gelben Sack', fb:'Die leere Verpackung ja, der Inhalt nicht.'}
    ]});
  }},
  { title:'Die Reihenfrage', render(S, el){
    A.azubi(S, el, {id:'h4', kunde:'Frau Arslan fragt zum Schluss: „Und woran merke ich, ob etwas in die Hausapotheke gehört?“',
      opts:[
        {t:'An drei Dingen: Ich weiß, wofür es ist, wie viel man nimmt und wie lange. Wenn eines davon fehlt, gehört es nicht hinein. Reste von Antibiotika und Medikamente, die jemand anderem verschrieben wurden, kommen immer raus.', ok:true, fb:'Das ist die Antwort auf die Reihenfrage, auf einen Schrank angewendet: Hilft das – und kann das schaden?'},
        {t:'Alles, was nicht abgelaufen ist, kann drin bleiben.', fb:'Zu wenig. Ein haltbares Antibiotikum von letztem Winter gehört trotzdem nicht hinein.'},
        {t:'Je mehr drin ist, desto besser vorbereitet ist man.', fb:'Umgekehrt: Ein voller Schrank mit unklarem Inhalt ist gefährlich.'},
        {t:'Das entscheidet der Apotheker.', fb:'Beratung hilft, aber diese drei Fragen kannst du selbst beantworten. Genau das hast du in dieser Reihe gelernt.'}
      ], arzt:'Im Zweifel fragt man in der Apotheke, die sortiert auch mit aus.'});
    el.append(A.h(`<div class="azubi" style="margin-top:14px;text-align:center"><h3>🏅 Nachtdienst bestanden</h3>
      <p>Du hast gelernt, wie ein Wirkstoff durch den Körper reist, warum die Menge entscheidet, warum ein Mittel auch dort wirkt, wo es niemand haben will, und wie man prüft, ob etwas überhaupt hilft.</p></div>`));
  }},
  A.finishStep()]
});
})();
