/* Nachtdienst – Stationen der Stunden 2, 4, 5 und 6 (bis zur Klassenarbeit) */
(function(){
'use strict';
const A = window.ND;
const P = (h) => `<div class="panel" style="background:var(--paper)">${h}</div>`;

/* ===================== Stunde 2: Wunder-Band ===================== */
A.room({
  id:'band', no:2, lesson:2, name:'Das Wunder-Band', q:'Macht das Band wirklich schneller?',
  code:'BAND', free:true,
  tasks:[{id:'b1',max:2,k:'E',t:'Testaufbau beurteilen'},{id:'b2',max:3,k:'E',t:'Störfaktor Üben erkennen'},
         {id:'b3',max:2,k:'E',t:'Fairen Test bauen'},{id:'b4',max:3,k:'B',t:'Azubi-Karte Werbung'}],
  setup(S){ S.mess = {ohne:[], mit:[]}; },
  steps:[
  { title:'Die Werbung', render(S, el){
    S.stage.innerHTML = P(`<div class="post"><div class="hd"><span class="av"></span><span>sprintpower_official</span></div>
      <p style="font-size:19px;font-weight:700">⚡ Das TurboBand ⚡</p>
      <p>„Seit ich das Band trage, bin ich 12 % schneller!“ – Mia, 15<br>„Unglaublich, sofort besserer Start.“ – Tom</p>
      <p class="small muted">Nur heute: 24,90 € statt 39,90 €</p></div>`);
    el.innerHTML = `<p>Eine Firma verkauft ein Armband und verspricht schnellere Reaktionen. Vier Kundenstimmen, ein Video, viele Herzchen.</p>
      <p><b>Wir prüfen das selbst.</b> Zuerst misst du deine Reaktionszeit ohne Band, dann mit.</p>`;
  }},
  { title:'Der Test', render(S, el){
    S.stage.innerHTML = P(`<div style="text-align:center"><h3 id="tgTitle">Bereit?</h3>
      <button id="tgBox" style="width:100%;max-width:420px;aspect-ratio:3/2;border:0;border-radius:18px;background:#19233a;color:#fff;font-size:22px;font-weight:700">Tippen zum Starten</button>
      <p id="tgOut" class="small" style="min-height:3em"></p></div>`);
    const box=S.stage.querySelector('#tgBox'), out=S.stage.querySelector('#tgOut'), ttl=S.stage.querySelector('#tgTitle');
    let state='idle', t0=0, timer=0, round='ohne';
    const need=5;
    const upd=()=>{ ttl.textContent = round==='ohne' ? `Ohne Band (${S.mess.ohne.length}/${need})` : `Mit Band (${S.mess.mit.length}/${need})`;
      out.innerHTML = `ohne: ${S.mess.ohne.map(v=>v+' ms').join(', ')||'–'}<br>mit: ${S.mess.mit.map(v=>v+' ms').join(', ')||'–'}`; };
    box.onclick = () => {
      if(state==='idle'){ state='wait'; box.textContent='Warte auf Grün …'; box.style.background='#b81d22';
        timer=setTimeout(()=>{ state='go'; t0=performance.now(); box.style.background='#2fbf83'; box.textContent='JETZT tippen!'; }, A.rand(1200,3200)); return; }
      if(state==='wait'){ clearTimeout(timer); state='idle'; box.style.background='#19233a'; box.textContent='Zu früh. Noch einmal.'; return; }
      if(state==='go'){ const ms=Math.round(performance.now()-t0); state='idle'; box.style.background='#19233a'; box.textContent='Tippen zum Starten';
        S.mess[round].push(ms);
        if(round==='ohne' && S.mess.ohne.length>=need){ round='mit'; A.modal('<h3>Jetzt das Band anlegen</h3><p>Nimm ein Haargummi als Band und zieh es über das Handgelenk. Dann noch fünf Messungen.</p><div class="nav"><span></span><button class="btn" data-close>Weiter</button></div>'); }
        if(S.mess.mit.length>=need) S.lockNext(false);
        upd(); }
    };
    upd(); S.lockNext(S.mess.mit.length<need);
    el.innerHTML = `<p>Fünfmal ohne Band, danach fünfmal mit. Tippe, sobald das Feld grün wird.</p>
      <p class="small muted">Erst wenn alle zehn Messungen da sind, geht es weiter.</p>
      <p><button class="btn ghost sm" id="tgSkip">Messung klappt nicht: mit Beispielwerten rechnen</button></p>`;
    el.querySelector('#tgSkip').onclick = () => {
      S.mess.ohne = [312, 289, 341, 276, 298];
      S.mess.mit  = [281, 304, 265, 272, 259];
      S.beispiel = true;
      upd(); S.lockNext(false);
      el.querySelector('#tgSkip').outerHTML = '<p class="fb info small">Du rechnest jetzt mit Beispielwerten einer anderen Gruppe. Das Ergebnis der Auswertung bleibt dasselbe.</p>';
    };
  }},
  { title:'Lag es am Band?', lvl:2, render(S, el){
    const mo=S.mess.ohne, mm=S.mess.mit;
    const avg=a=>a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):0;
    const ao=avg(mo), am=avg(mm), diff=ao-am;
    S.stage.innerHTML = P(`<h3>Deine Messwerte</h3>
      <table><tr><th>Versuch</th><th>ohne Band</th><th>mit Band</th></tr>
      ${[0,1,2,3,4].map(i=>`<tr><td>${i+1}</td><td>${mo[i]??'–'} ms</td><td>${mm[i]??'–'} ms</td></tr>`).join('')}
      <tr><th>Mittelwert</th><th>${ao} ms</th><th>${am} ms</th></tr></table>
      <p class="fb ${diff>0?'ok':'info'}">Mit Band warst du im Schnitt <b>${Math.abs(diff)} ms ${diff>0?'schneller':'langsamer'}</b>.</p>`);
    el.innerHTML = `<p>Viele messen mit Band bessere Werte. Trotzdem beweist das nichts.</p>`;
    A.choice(S, el, {id:'b2', q:'<b>Warum kann unser Test nicht zeigen, ob das Band wirkt?</b>', opts:[
      {t:'Weil wir erst ohne und dann mit Band gemessen haben. Der Unterschied kann auch vom Üben kommen.', ok:true, fb:'Genau. Wer zehnmal tippt, wird allein durch Übung besser. Das Band und das Üben sind nicht zu trennen.'},
      {t:'Weil wir zu wenige Versuche gemacht haben', fb:'Mehr Versuche wären gut, aber das Hauptproblem ist die Reihenfolge.'},
      {t:'Weil ein Haargummi kein echtes Band ist', fb:'Das stimmt, erklärt aber nicht, warum die Werte besser wurden.'},
      {t:'Weil Reaktionszeit nichts mit Sport zu tun hat', fb:'Darum geht es hier nicht.'}
    ]});
    A.choice(S, el, {id:'b1', q:'<b>Was fehlt unserem Test noch?</b>', opts:[
      {t:'Eine Vergleichsgruppe, die kein Band bekommt', ok:true, fb:'Richtig. Ohne Vergleich weiß man nie, was auch ohne Band passiert wäre.'},
      {t:'Eine schönere Verpackung', fb:'Das ändert an der Messung nichts.'},
      {t:'Mehr Werbung', fb:'Werbung ist nie ein Beweis.'}
    ]});
  }},
  { title:'Bau einen fairen Test', lvl:3, render(S, el){
    el.innerHTML = `<p>Du darfst den Test neu planen. Wähle für jede Zeile die faire Möglichkeit.</p>`;
    const qs=[
      {q:'Wer bekommt das Band?', opts:[{t:'Per Los entschieden', ok:true},{t:'Wer will', },{t:'Die Sportlichen'}]},
      {q:'Was bekommt die andere Gruppe?', opts:[{t:'Ein gleich aussehendes Band ohne Wirkung', ok:true},{t:'Gar nichts'},{t:'Ein Pflaster'}]},
      {q:'Wie oft wird gemessen?', opts:[{t:'Alle üben erst, dann wird gemessen', ok:true},{t:'Einmal, sofort'},{t:'Nur die Besten'}]}
    ];
    let ok=0;
    qs.forEach((it,i)=>{
      const box=A.h(`<div class="task"><b>${it.q}</b><div class="opts col"></div><div class="fbx"></div></div>`);
      el.append(box); const w=box.querySelector('.opts');
      A.shuffle(it.opts).forEach(o=>{ const b=A.h(`<button class="chip">${o.t}</button>`);
        b.onclick=()=>{ if(box.dataset.d) return;
          if(o.ok){ box.dataset.d=1; b.classList.add('right'); ok++; box.querySelector('.fbx').innerHTML='<div class="fb ok">Fair.</div>';
            if(ok===qs.length) S.score('b3', 2);
          } else { b.classList.add('wrong'); b.disabled=true; box.querySelector('.fbx').innerHTML='<div class="fb no">Damit wäre der Test unfair.</div>'; } };
        w.append(b); });
    });
    el.append(A.h(`<p class="small muted">Diese drei Regeln brauchst du später bei der Zuckerpille wieder.</p>`));
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'b4', kunde:'Ein Kunde zeigt dir das Video und fragt: „Soll ich das kaufen? Die sagen doch alle, es hilft.“',
      opts:[
        {t:'Die Kundenstimmen beweisen nichts, weil niemand weiß, was ohne Band passiert wäre. Ein Beweis wäre ein Test, bei dem per Los entschieden wird, wer ein echtes und wer ein wirkungsloses Band bekommt.', ok:true, fb:'So argumentiert man sauber: nicht „Blödsinn“, sondern warum der Beweis fehlt.'},
        {t:'Das ist Betrug, die lügen alle.', fb:'Zu weit. Vielleicht fühlen sich die Leute wirklich besser. Nur bewiesen ist nichts.'},
        {t:'Klar, probieren Sie es, schaden kann es nicht.', fb:'Als Apotheke empfiehlt man nichts, wofür es keinen Beleg gibt.'},
        {t:'Ich weiß es nicht.', fb:'Du weißt mehr als das: Du kannst erklären, warum der Beweis fehlt.'}
      ], arzt:'Wer wegen Schmerzen oder Verletzungen zu solchen Mitteln greifen will, gehört zum Arzt.'});
  }},
  A.finishStep()]
});

/* ===================== Stunde 4: Arzneiformen ===================== */
A.room({
  id:'formen', no:4, lesson:4, name:'Das Formen-Rennen', q:'Warum gibt es so viele Arzneiformen?',
  code:'FORM',
  tasks:[{id:'f1',max:2,k:'E',t:'Vermutung zum Rennen'},{id:'f2',max:3,k:'UF',t:'Form und Person zuordnen'},
         {id:'f3',max:2,k:'UF',t:'Zerfallen ist nicht gelöst'},{id:'f4',max:2,k:'UF',t:'Schutzhülle und Magensäure'},
         {id:'f5',max:3,k:'B',t:'Azubi-Karte Erbrechen'}],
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
      {t:'Die Brausetablette', ok:true, fb:'Richtig. Sie ist schon gelöst, wenn sie geschluckt wird.'},
      {t:'Die ganze Tablette', fb:'Die muss erst zerfallen und sich lösen, das kostet Zeit.'},
      {t:'Die Tablette mit Schutzhülle', fb:'Die ist am langsamsten, sie öffnet sich erst im Darm.'},
      {t:'Alle gleich schnell', fb:'Gleich viel Wirkstoff heißt nicht gleich schnell.'}
    ]});
    const go=A.h(`<button class="btn" id="raceGo" style="margin-top:10px">Rennen starten</button>`); el.append(go);
    go.onclick = () => {
      S.stage.innerHTML = P(`<h3>Wirkstoff im Blut</h3><svg class="curve" id="cvF" style="height:230px"></svg>
        <p class="small muted">Vier Formen, gleich viel Wirkstoff.</p>`);
      const c=new A.Curve(S.stage.querySelector('#cvF'),{tmax:8}); S.cleanup.push(()=>c.destroy());
      const f=k=>A.simDose({form:k});
      c.set([{fn:(t=>{const s=f('brause');return t=>s(t).B})(), color:'#2fbf83', w:4, label:'Brause'},
             {fn:(t=>{const s=f('saft');return t=>s(t).B})(), color:'#b81d22', w:4, label:'Saft'},
             {fn:(t=>{const s=f('tablette');return t=>s(t).B})(), color:'#64b8ff', w:3.5, dash:'6 4', label:'Tablette'},
             {fn:(t=>{const s=f('huelle');return t=>s(t).B})(), color:'#ffcf3f', w:3.5, dash:'2 5', label:'mit Hülle'}]);
      go.disabled=true;
      el.append(A.h(`<div class="fb ok">Je schneller der Wirkstoff gelöst im Darm ankommt, desto früher steigt die Kurve. Die Höhe der Spitze ändert sich dabei kaum.</div>`));
    };
  }},
  { title:'Zerfallen oder gelöst?', lvl:2, render(S, el){
    S.stage.innerHTML = P(`<h3>Drei Gläser Wasser</h3><div class="grid2" style="grid-template-columns:repeat(3,1fr)">
      ${[['ganze Tablette','liegt unten, kaum Veränderung'],['zerdrückte Tablette','trübe Wolke, Krümel am Boden'],['Brausetablette','sprudelt, dann klar']].map(([a,b])=>`<div class="item" style="min-height:120px"><b>${a}</b><div class="small muted" style="margin-top:6px">${b}</div></div>`).join('')}</div>
      <p class="small muted">Gezeichneter Laborfall, fairer Vergleich: gleich viel Wasser, gleiche Temperatur.</p>`);
    el.innerHTML = `<p>Im zweiten Glas ist die Tablette zwar <b>zerfallen</b>, aber die Krümel liegen am Boden.</p>`;
    A.choice(S, el, {id:'f3', q:'<b>Was bedeutet das für den Körper?</b>', opts:[
      {t:'Zerfallen reicht noch nicht. Erst gelöster Wirkstoff kann durch die Darmwand ins Blut.', ok:true, fb:'Genau darum geht es. Zerfallen ist nur der erste Schritt.'},
      {t:'Zerfallen und gelöst ist dasselbe', fb:'Nein. Schau auf das zweite Glas: Es ist trüb, nicht klar.'},
      {t:'Krümel werden besser aufgenommen als gelöster Wirkstoff', fb:'Umgekehrt.'}
    ]});
  }},
  { title:'Wer bekommt was?', lvl:2, render(S, el){
    el.innerHTML = `<p>Ordne jeder Person die passende Form zu.</p>`;
    const pairs=[
      {p:'Zweijähriges Kind mit Fieber', r:'Saft', why:'Lässt sich nach Gewicht abmessen und ist leicht zu schlucken.'},
      {p:'Kind, das alles sofort erbricht', r:'Zäpfchen', why:'Geht nicht durch den Magen, bleibt also drin.'},
      {p:'Prellung am Knie', r:'Salbe', why:'Wirkt vor allem dort, wo sie aufgetragen wird.'},
      {p:'Erwachsener, der schnell Hilfe will', r:'Brausetablette', why:'Schon gelöst, kommt schneller ins Blut.'}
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
    const c=new A.Curve(S.stage.querySelector('#cvH'),{tmax:8}); S.cleanup.push(()=>c.destroy());
    const g=A.simDose({form:'huelle'}), z=A.simDose({form:'zerkaut'});
    c.set([{fn:t=>g(t).B,color:'#2fbf83',w:4,label:'ganz geschluckt'},{fn:t=>z(t).B,color:'#b81d22',w:4,dash:'7 5',label:'zerkaut'}]);
    el.innerHTML = `<p>Im Magen ist es stark sauer, der pH-Wert liegt bei etwa 1 bis 2. Das kennst du aus der Haut-Reihe.</p>
      <p>Die ${A.w('Schutzhülle')} löst sich erst im Darm auf.</p>`;
    A.choice(S, el, {id:'f4', q:'<b>Warum darf man solche Tabletten nicht zerkauen?</b>', opts:[
      {t:'Weil der Magensaft dann einen Teil des Wirkstoffs zerstört und zu wenig ankommt', ok:true, fb:'Richtig. Darum steht auf der Packung: unzerkaut schlucken.'},
      {t:'Weil sie bitter schmecken', fb:'Das auch, aber der wichtige Grund ist der Magensaft.'},
      {t:'Weil sie dann zu stark wirken', fb:'Umgekehrt: Es kommt weniger an, nicht mehr.'},
      {t:'Weil sie im Hals kleben bleiben', fb:'Darum geht es nicht.'}
    ]});
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'f5', kunde:'Herr Dalca wartet: „Sie hat den Saft erbrochen. Was soll ich tun?“',
      opts:[
        {t:'Wenn ein Kind den Saft nicht bei sich behält, gibt es dafür Zäpfchen. Die gehen nicht durch den Magen. Welche Form und wie viel für Ihre Tochter passt, klären Sie bitte mit dem Bereitschaftsdienst unter 116 117.', ok:true, fb:'Richtig: die Form erklären, die Menge dem Arzt überlassen.'},
        {t:'Geben Sie den Saft einfach noch einmal, dann klappt es schon.', fb:'Niemals eine zweite Gabe empfehlen. Niemand weiß, wie viel sie behalten hat.'},
        {t:'Geben Sie ihr eine halbe Tablette von Ihnen.', fb:'Medikamente für Erwachsene gehören nie an Kinder.'},
        {t:'Warten Sie bis morgen früh.', fb:'Bei einem fiebernden Kleinkind ist das zu wenig.'}
      ], arzt:'Bei Kindern unter zwei Jahren, bei wiederholtem Erbrechen oder wenn das Kind schlapp wird: immer ärztlich klären lassen.'});
  }},
  A.finishStep()]
});

/* ===================== Stunde 5: Verdünnung ===================== */
A.room({
  id:'tee', no:5, lesson:5, name:'Die halbe Tasse', q:'Ist im Tee noch Wirkstoff drin?',
  code:'TEE',
  tasks:[{id:'t1',max:2,k:'E',t:'Vermutung Verdünnung'},{id:'t2',max:3,k:'UF',t:'Verdünnungsreihe'},
         {id:'t3',max:3,k:'UF',t:'Halbe Menge, halber Wirkstoff'},{id:'t4',max:3,k:'B',t:'Azubi-Karte'}],
  steps:[
  { title:'Der Fall', render(S, el){
    S.stage.innerHTML = P(`<h3>Eine Spritze Saft in einer großen Kanne Tee</h3>
      <svg viewBox="0 0 300 160" style="width:100%;max-height:200px"><rect x="30" y="30" width="110" height="110" rx="12" fill="#e8c27a" stroke="#b8923f" stroke-width="3"/>
      <text x="85" y="95" text-anchor="middle" font-size="15" fill="#5a3b10" font-family="Lexend,sans-serif">Kanne Tee</text>
      <rect x="180" y="60" width="80" height="50" rx="8" fill="#f0d79d" stroke="#b8923f" stroke-width="3"/>
      <text x="220" y="90" text-anchor="middle" font-size="14" fill="#5a3b10" font-family="Lexend,sans-serif">halbe Tasse</text>
      <path d="M145 85 L175 85" stroke="#5a6275" stroke-width="3" marker-end="url(#ar)"/>
      <defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#5a6275"/></marker></defs></svg>`);
    el.innerHTML = `<div class="case"><div class="av">📞</div><div><b>Frau Okonkwo, 23:50 Uhr</b><br>
      „Ich habe die Spritze Fiebersaft in eine große Kanne Tee gerührt, damit sie ihn nicht schmeckt. Sie hat aber nur die Hälfte getrunken. Ist da überhaupt noch was drin? Man sieht ja nichts mehr.“</div></div>
      <p>Ein Azubi meint: <i>„Wenn man die Farbe nicht mehr sieht, ist auch nichts mehr drin.“</i></p>`;
  }},
  { title:'Erst vermuten', lvl:1, render(S, el){
    el.innerHTML = `<p>Der Saft ist im Tee nicht mehr zu sehen.</p>`;
    A.choice(S, el, {id:'t1', q:'<b>Was ist mit dem Wirkstoff passiert?</b>', opts:[
      {t:'Er ist noch da, nur auf viel mehr Flüssigkeit verteilt', ok:true, fb:'Genau. Das nennt man verdünnt.'},
      {t:'Er ist verschwunden', fb:'Stoffe verschwinden nicht, weil man sie nicht mehr sieht.'},
      {t:'Er hat sich in Wasser verwandelt', fb:'Umrühren verwandelt keine Stoffe.'},
      {t:'Er ist zu Boden gesunken', fb:'Gelöste Stoffe verteilen sich gleichmäßig.'}
    ], explain:'Wie Zucker im Tee: nicht zu sehen und trotzdem zu schmecken.'});
  }},
  { title:'Die Verdünnungsreihe', lvl:2, render(S, el){
    el.innerHTML = `<p>Schieb den Regler: dieselbe Menge Wirkstoff in immer mehr Wasser.</p>
      <input type="range" id="vr" min="0" max="5" value="0" step="1">
      <div id="vOut" class="fb info"></div>`;
    const steps=[{v:'1 Glas',f:1},{v:'2 Gläser',f:2},{v:'4 Gläser',f:4},{v:'10 Gläser',f:10},{v:'100 Gläser',f:100},{v:'1000 Gläser',f:1000}];
    const draw=(i)=>{
      const s=steps[i]; const alpha=A.clamp(1/s.f,0.02,1);
      S.stage.innerHTML = P(`<h3>${s.v}</h3>
        <div style="height:140px;border-radius:14px;background:rgba(227,38,43,${alpha});border:2px solid var(--line);display:grid;place-items:center">
        <span style="font-weight:700;color:${alpha>0.35?'#fff':'var(--ink)'}">${alpha<0.06?'sieht aus wie Wasser':'gefärbt'}</span></div>
        <p class="small muted">Die Farbe steht für den Wirkstoff. Die Menge Wirkstoff bleibt gleich, nur die Flüssigkeit wird mehr.</p>`);
      el.querySelector('#vOut').innerHTML = `In jedem Schluck ist jetzt <b>ein ${s.f===1?'Ganzes':s.f+'stel'}</b> der Wirkstoffmenge. Insgesamt ist aber <b>immer noch alles da</b>.`;
    };
    el.querySelector('#vr').oninput = e => draw(+e.target.value);
    draw(0);
    A.choice(S, el, {id:'t2', q:'<b>Bei 1000 Gläsern sieht man nichts mehr. Wie viel Wirkstoff ist dann insgesamt drin?</b>', opts:[
      {t:'Genauso viel wie am Anfang, nur sehr fein verteilt', ok:true, fb:'Richtig. Verdünnen nimmt nichts weg.'},
      {t:'Gar keiner mehr', fb:'Schau noch einmal: Wir haben nur Wasser dazugegeben, nichts weggenommen.'},
      {t:'Ein Tausendstel', fb:'Das gilt für einen Schluck, nicht für die ganze Menge.'}
    ]});
  }},
  { title:'Die halbe Tasse', lvl:2, render(S, el){
    S.stage.innerHTML = P(`<h3>Wirkstoff im Blut</h3><svg class="curve" id="cvT" style="height:220px"></svg>`);
    const c=new A.Curve(S.stage.querySelector('#cvT'),{tmax:8}); S.cleanup.push(()=>c.destroy());
    const ganz=A.simDose({form:'saft'}), halb=A.simDose({form:'saft',amount:0.5});
    c.set([{fn:t=>ganz(t).B,color:'#2fbf83',w:4,label:'ganze Menge'},{fn:t=>halb(t).B,color:'#b81d22',w:4,dash:'7 5',label:'halbe Menge'}]);
    el.innerHTML = `<p>Frau Okonkwos Tochter hat nur die Hälfte getrunken.</p>`;
    A.choice(S, el, {id:'t3', q:'<b>Was heißt das?</b>', opts:[
      {t:'Sie hat nur die halbe Menge Wirkstoff bekommen. Die Kurve bleibt unter dem Wirkbereich.', ok:true, fb:'Genau das zeigt die rote Kurve: Sie erreicht den grünen Streifen kaum.'},
      {t:'Sie hat trotzdem die ganze Menge bekommen, der Tee war ja überall gleich', fb:'Der Tee war gleichmäßig, aber die Hälfte steht noch in der Tasse.'},
      {t:'Sie hat zu viel bekommen', fb:'Nein, zu wenig.'},
      {t:'Das macht keinen Unterschied', fb:'Die Kurven zeigen einen deutlichen Unterschied.'}
    ], explain:'Deshalb mischt man Medikamente nie in große Mengen Getränk. Man weiß sonst nie, wie viel wirklich ankommt.'});
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'t4', kunde:'„Also, ist noch was drin oder nicht? Und muss ich jetzt nachgeben?“',
      opts:[
        {t:'Der Wirkstoff ist noch da, nur verdünnt. Weil Ihre Tochter die Hälfte stehen gelassen hat, hat sie auch nur ungefähr die Hälfte bekommen. Mischen Sie Medikamente besser nicht in große Mengen. Ob und wann nachgegeben wird, klären Sie bitte über 116 117.', ok:true, fb:'Vollständig: erklärt, warnt und verweist für die Menge an den Arzt.'},
        {t:'Geben Sie den Rest einfach jetzt noch.', fb:'Klingt plausibel, ist aber eine Mengenempfehlung. Die ist nicht unsere Aufgabe.'},
        {t:'Da ist nichts mehr drin, geben Sie eine neue Spritze.', fb:'Fachlich falsch, und wieder eine Mengenempfehlung.'},
        {t:'Mischen Sie es das nächste Mal in Cola, das schmeckt man nicht.', fb:'Das löst das Problem nicht, sondern wiederholt es.'}
      ], arzt:'Wenn unklar ist, wie viel ein Kind bekommen hat, immer ärztlich nachfragen.'});
  }},
  A.finishStep()]
});

/* ===================== Stunde 6: Im grünen Bereich ===================== */
A.room({
  id:'menge', no:6, lesson:6, name:'Im grünen Bereich', q:'Wie viel ist richtig – und wie oft?',
  code:'MENGE', wide:true,
  tasks:[{id:'m1',max:3,k:'E',t:'Doppelte Menge beurteilen'},{id:'m2',max:3,k:'E',t:'Acht Stunden im Wirkbereich'},
         {id:'m3',max:2,k:'UF',t:'Zu früh nachgelegt'},{id:'m4',max:2,k:'K',t:'Beipackzettel lesen'},
         {id:'m5',max:3,k:'B',t:'Azubi-Karte doppelte Menge'}],
  steps:[
  { title:'Der Fall', render(S, el){
    S.stage.innerHTML = P(`<h3>Wirkkurve: richtige und doppelte Menge</h3><svg class="curve" id="cvM" style="height:240px"></svg>
      <p class="small muted">Beide Male dieselbe Uhrzeit, nur die Menge ist verschieden.</p>`);
    const c=new A.Curve(S.stage.querySelector('#cvM'),{tmax:8}); S.cleanup.push(()=>c.destroy());
    const e=A.simDose({form:'saft'}), d=A.simDose({form:'saft',amount:2});
    c.set([{fn:t=>e(t).B,color:'#2fbf83',w:4,label:'richtige Menge'},{fn:t=>d(t).B,color:'#b81d22',w:4,label:'doppelte Menge'}]);
    el.innerHTML = `<div class="case"><div class="av">📞</div><div><b>Herr Said, 3:05 Uhr</b><br>
      „Die normale Menge hilft nicht richtig. Ich gebe ihm jetzt einfach die doppelte, dann geht das Fieber schneller runter.“</div></div>
      <p>Schau dir beide Kurven an.</p>`;
    A.choice(S, el, {id:'m1', q:'<b>Wirkt die doppelte Menge doppelt so schnell?</b>', opts:[
      {t:'Nein. Sie steigt nicht früher, sondern höher und bleibt länger oben – bis in den roten Bereich.', ok:true, fb:'Genau. Auch die doppelte Menge muss erst durch Magen, Darm und Blut. Der Weg wird nicht kürzer.'},
      {t:'Ja, doppelt so viel wirkt doppelt so schnell', fb:'Vergleich die Kurven: Sie beginnen zur selben Zeit zu steigen.'},
      {t:'Ja, weil mehr Wirkstoff schneller aufgenommen wird', fb:'Die Aufnahme braucht gleich lang, egal wie viel es ist.'},
      {t:'Nein, sie wirkt gar nicht', fb:'Sie wirkt schon, nur eben zu stark.'}
    ], explain:'Im roten Bereich werden Nebenwirkungen häufiger und stärker. Deshalb bringt mehr nicht mehr, sondern Ärger.'});
  }},
  { title:'Acht Stunden im Griff', lvl:2, render(S, el){
    S.stage.innerHTML = P(`<h3>Deine Planung</h3><svg class="curve" id="cvP" style="height:260px"></svg>
      <div class="row" style="margin-top:8px"><span class="small muted">Ziel: möglichst lange im grünen Streifen, nie im roten.</span></div>`);
    const c=new A.Curve(S.stage.querySelector('#cvP'),{tmax:12, start:20}); S.cleanup.push(()=>c.destroy());
    let doses=[{t0:0, amount:1}];
    const redraw=()=>{
      const pl=A.plan(doses.map(d=>({...d, form:'saft'})));
      c.marks = doses.map((d,i)=>({t:d.t0, label:'Gabe '+(i+1), color:'#1b2130'}));
      c.set([{fn:t=>pl(t).B, color:'#b81d22', w:4}]);
      let green=0, red=0;
      for(let t=0;t<=12;t+=0.05){ const b=pl(t).B; if(b>=A.ZONE.low&&b<=A.ZONE.high) green+=0.05; if(b>A.ZONE.high) red+=0.05; }
      const ok = green>=6.5 && red<0.2;
      out.className = 'fb '+(red>=0.2?'no':ok?'ok':'info');
      out.innerHTML = `Im Wirkbereich: <b>${green.toFixed(1).replace('.',',')} Stunden</b>. Im roten Bereich: <b>${red.toFixed(1).replace('.',',')} Stunden</b>.
        ${red>=0.2?'<br>Zu viel. Die Gaben liegen zu dicht beieinander.':ok?'<br>Sehr gut. So hält die Wirkung über die Nacht.':'<br>Noch nicht genug Stunden abgedeckt. Versuch eine weitere Gabe mit genug Abstand.'}`;
      if(ok) S.score('m2', 3); else if(green>=4.5 && red<0.2) S.score('m2', 2);
      if(red>=0.2) S.score('m3', 2);
      list.innerHTML = doses.map((d,i)=>`<span class="chip">Gabe ${i+1}: ${A.clockStr(20+d.t0)}${i?` <button class="word" data-del="${i}" style="text-decoration:none">✕</button>`:''}</span>`).join('');
      list.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{ doses.splice(+b.dataset.del,1); redraw(); });
    };
    el.innerHTML = `<p>Ein Kind hat um 20:00 Uhr die erste, richtig abgemessene Gabe bekommen. Plane die Nacht: Wann gibst du die nächste?</p>
      <div class="row" id="dList" style="margin:8px 0"></div>
      <label for="addT">Nächste Gabe um</label>
      <div class="row"><input type="range" id="addT" min="1" max="11" step="0.5" value="4" style="flex:1"><b id="addL">00:00</b></div>
      <button class="btn sm" id="addB">Gabe hinzufügen</button>
      <div id="pOut" class="fb info" style="margin-top:10px"></div>
      <p class="small muted">Im Beipackzettel steht: frühestens nach sechs Stunden, höchstens vier Gaben am Tag.</p>`;
    const out=el.querySelector('#pOut'), list=el.querySelector('#dList');
    const sl=el.querySelector('#addT'), lab=el.querySelector('#addL');
    const upd=()=>lab.textContent=A.clockStr(20+(+sl.value));
    sl.oninput=upd; upd();
    el.querySelector('#addB').onclick=()=>{ if(doses.length>=4) return; doses.push({t0:+sl.value, amount:1}); doses.sort((a,b)=>a.t0-b.t0); redraw(); };
    redraw();
  }},
  { title:'Der Beipackzettel', lvl:2, render(S, el){
    S.stage.innerHTML = P(`<div style="font-family:ui-monospace,monospace;font-size:14px;line-height:1.7;background:#f7f4ec;color:#1b2130;padding:16px;border-radius:10px;box-shadow:0 8px 26px rgba(0,0,0,.45)">
      <b>FIEBERSAFT FÜR KINDER</b><br>Wirkstoff: 20 mg pro ml<br><br>
      <b>4. Wie ist der Saft einzunehmen?</b><br>
      Die Menge richtet sich nach dem <u>Körpergewicht</u>: 10 mg Wirkstoff je Kilogramm.<br>
      Zwischen zwei Gaben müssen <u>mindestens 6 Stunden</u> liegen.<br>
      Höchstens <u>4 Gaben</u> innerhalb von 24 Stunden.<br><br>
      <b>6. Nebenwirkungen</b><br>Gelegentlich: Bauchschmerzen, Übelkeit.<br>
      Selten: Hautausschlag.<br><br>
      <b>Wenden Sie sich an Ihren Arzt</b>, wenn das Fieber länger als 3 Tage anhält.</div>`);
    el.innerHTML = `<p>Lies im Beipackzettel nach.</p>`;
    A.choice(S, el, {id:'m4', q:'<b>Wovon hängt die Menge ab?</b>', opts:[
      {t:'Vom Körpergewicht', ok:true, fb:'Richtig. Ein schweres Kind braucht mehr als ein leichtes, damit es im Wirkbereich landet.'},
      {t:'Vom Alter', fb:'Das Alter steht nicht da. Zwei gleichaltrige Kinder können sehr verschieden schwer sein.'},
      {t:'Von der Höhe des Fiebers', fb:'Steht nicht im Zettel. Mehr Fieber heißt nicht mehr Saft.'},
      {t:'Von der Körpergröße', fb:'Im Zettel steht das Gewicht.'}
    ]});
    el.append(A.h(`<p class="small">Das Rechnen nach Gewicht übst du auf dem Arbeitsblatt. Hier geht es darum, die Angabe im Zettel überhaupt zu finden.</p>`));
  }},
  { title:'Was sagen wir?', render(S, el){
    A.azubi(S, el, {id:'m5', kunde:'Herr Said drängelt: „Also, kann ich die doppelte Menge geben oder nicht?“',
      opts:[
        {t:'Bitte nicht. Die doppelte Menge wirkt nicht schneller, sie treibt die Wirkung nur in einen Bereich, in dem Nebenwirkungen häufiger werden. Die richtige Menge steht nach Gewicht im Beipackzettel, und zwischen zwei Gaben müssen sechs Stunden liegen. Wenn das Fieber Ihnen Sorgen macht, rufen Sie 116 117 an.', ok:true, fb:'Perfekt: klare Absage, Begründung, Verweis auf Zettel und Bereitschaftsdienst.'},
        {t:'Ja, einmal ist schon in Ordnung.', fb:'Nein. Eine Mengenempfehlung gegen den Beipackzettel gibt es in der Apotheke nicht.'},
        {t:'Nein, das ist verboten.', fb:'Die Richtung stimmt, aber ohne Begründung überzeugt es niemanden.'},
        {t:'Geben Sie lieber zwei Zäpfchen gleichzeitig.', fb:'Das ist dasselbe Problem in anderer Form.'}
      ], arzt:'Bei hohem Fieber über drei Tage, bei Säuglingen oder wenn das Kind sehr schlapp ist: ärztlich klären. Bei Krampfanfall oder Atemnot sofort 112.'});
  }},
  A.finishStep()]
});
})();
