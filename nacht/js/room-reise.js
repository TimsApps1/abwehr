/* Nachtdienst – Stunde 3: Wo bleibt der Fiebersaft im Körper?
   Das Herzstück: die Reise des Wirkstoffs, von der Aufnahme bis zur Ausscheidung. */
(function(){
'use strict';
const A = window.ND;

/* ---------- Körperbild ---------- */
const STATIONS = [
  {k:'S', n:'Magen',  x:196, y:196, r:30, t:'Hier wird nichts aufgenommen. Der Saft wird nur weitergeschoben.'},
  {k:'G', n:'Darm',   x:196, y:262, r:32, t:'Hier geht der Wirkstoff durch die dünne Wand ins Blut.'},
  {k:'L', n:'Leber',  x:134, y:214, r:28, t:'Die Leber baut den Wirkstoff ab. Alles Blut aus dem Darm kommt zuerst hier vorbei.'},
  {k:'B', n:'Blut',   x:196, y:150, r:0,  t:'Mit dem Blut kommt der Wirkstoff überall hin, auch in den Kopf.'},
  {k:'W', n:'Wirkort',x:196, y:62,  r:26, t:'Im Kopf sitzt die Stelle, an der das Fieber gesenkt wird.'},
  {k:'N', n:'Niere',  x:252, y:246, r:24, t:'Die Nieren filtern die Reste aus dem Blut.'},
  {k:'U', n:'Blase',  x:196, y:320, r:22, t:'Hier sammelt sich der Urin mit den Resten.'}
];

function bodySVG(){
  return `<svg class="body-svg" viewBox="0 0 392 400" role="img" aria-label="Körper mit Magen, Darm, Leber, Blut, Kopf, Nieren und Blase">
  <defs>
    <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2d3a5c"/><stop offset="1" stop-color="#222c47"/></linearGradient>
    <radialGradient id="glow"><stop offset="0" stop-color="#ffcf3f" stop-opacity=".55"/><stop offset="1" stop-color="#ffcf3f" stop-opacity="0"/></radialGradient>
  </defs>
  <!-- Umriss -->
  <path d="M196 26 c-18 0-30 13-30 30 0 12 5 20 11 25 -28 7-46 22-50 48 l-9 62 c-1 9 5 15 13 15 l6 0 -5 92 c-1 10 4 17 13 18 l14 1 4 58 c0 7 5 11 12 11 7 0 12-4 12-11 l4-46 5 46 c0 7 5 11 12 11 7 0 12-4 12-11 l4-58 14-1 c9-1 14-8 13-18 l-5-92 6 0 c8 0 14-6 13-15 l-9-62 c-4-26-22-41-50-48 6-5 11-13 11-25 0-17-12-30-30-30 z" fill="url(#skin)" stroke="#4a5a84" stroke-width="2"/>
  <!-- Blutbahn -->
  <path id="vessel" d="M196 96 L196 150 L196 196 L196 262 L196 300" fill="none" stroke="#3b4straight" stroke-width="0"/>
  <path d="M196 92 C196 120 196 130 196 150 C196 170 160 178 150 196 C140 214 150 230 196 238" fill="none" stroke="#cc3b47" stroke-width="5" opacity=".5"/>
  <path d="M196 238 C240 232 250 244 252 246" fill="none" stroke="#cc3b47" stroke-width="5" opacity=".5"/>
  <!-- Organe -->
  <ellipse id="org-S" cx="196" cy="196" rx="34" ry="26" fill="#6d7ba6" stroke="#9fb0dd" stroke-width="2"/>
  <path id="org-G" d="M168 244 q14 -10 28 0 q14 10 28 0 q6 16 -4 26 q-24 10 -48 0 q-10 -10 -4 -26 z" fill="#7d8ab2" stroke="#a8b6e0" stroke-width="2"/>
  <ellipse id="org-L" cx="134" cy="214" rx="30" ry="22" fill="#8a5c6b" stroke="#c08a98" stroke-width="2"/>
  <ellipse id="org-N" cx="252" cy="246" rx="13" ry="20" fill="#6b7f9c" stroke="#a3b6d4" stroke-width="2"/>
  <ellipse id="org-N2" cx="142" cy="256" rx="11" ry="17" fill="#6b7f9c" stroke="#a3b6d4" stroke-width="2" opacity=".55"/>
  <ellipse id="org-U" cx="196" cy="320" rx="20" ry="16" fill="#6b7f9c" stroke="#a3b6d4" stroke-width="2"/>
  <circle id="org-W" cx="196" cy="62" r="27" fill="none" stroke="#ffcf3f" stroke-width="2" stroke-dasharray="4 4" opacity=".6"/>
  <g id="glows"></g>
  <g id="dots"></g>
  <g id="labels" font-size="12" fill="#cdd5e6" font-family="Lexend,sans-serif">
    <text x="236" y="192">Magen</text><text x="236" y="276">Darm</text>
    <text x="68" y="214">Leber</text><text x="272" y="246">Niere</text>
    <text x="226" y="62">Wirkort</text><text x="222" y="326">Blase</text>
  </g>
  <text id="fx" x="196" y="384" text-anchor="middle" font-size="13" fill="#9aa6bf" font-family="Lexend,sans-serif"></text>
</svg>`;
}

/* Punkte im Körper zeichnen: Menge pro Fach -> Punktwolke */
function paintDots(svg, st, phase){
  const g = svg.querySelector('#dots'), gl = svg.querySelector('#glows');
  const spots = {
    S:[196,196,30,20], G:[196,258,30,16], L:[134,214,24,16], W:[196,62,20,20],
    B:[196,150,14,70], N:[252,246,10,14], U:[196,320,16,10], R:[196,150,14,70]
  };
  let out='', glow='';
  const add = (key, amount, color, op=1) => {
    const n = Math.round(amount*26);
    if(n<=0) return;
    const [cx,cy,rx,ry] = spots[key];
    for(let i=0;i<n;i++){
      const a = (i*2.39996 + phase*0.6), rr = Math.sqrt((i+0.5)/n);
      const x = cx + Math.cos(a)*rx*rr, y = cy + Math.sin(a)*ry*rr;
      out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.1" fill="${color}" opacity="${op}"/>`;
    }
  };
  add('S', st.S + st.T, '#ffcf3f');
  add('G', st.G, '#ffcf3f');
  add('L', st.L, '#ffcf3f');
  add('B', st.B, '#ffe49a');
  add('R', st.R, '#8a93a6', .85);
  add('N', st.U*0.12, '#8a93a6', .8);
  add('U', st.U*0.6, '#8a93a6', .8);
  if(st.B > 0.02){ const s = A.clamp(st.B/A.REF,0,1.2); glow += `<circle cx="196" cy="62" r="${26+s*10}" fill="url(#glow)"/>`; }
  g.innerHTML = out; gl.innerHTML = glow;
}

A.bodySVG = bodySVG; A.paintDots = paintDots;   // auch das Probierlabor zeigt den Körper

/* ---------- Raum ---------- */
A.room({
  id:'reise', no:3, lesson:3, lessonName:'Der Weg durch den Körper',
  name:'Die Reise des Wirkstoffs',
  q:'Wo bleibt der Fiebersaft im Körper?',
  code:'REISE',
  free:true,
  komp:'UF3',
  tasks:[
    {id:'r1', max:2, k:'E', t:'Vermutung zum Weg'},
    {id:'r2', max:3, k:'UF', t:'Reihenfolge der Stationen'},
    {id:'r3', max:2, k:'UF', t:'Aufgabe der Leber'},
    {id:'r4', max:2, k:'E',  t:'Wirkkurve lesen'},
    {id:'r5', max:2, k:'UF', t:'Weg der Reste'},
    {id:'r6', max:3, k:'B',  t:'Azubi-Karte: Der Saft war nicht kaputt'},
    {id:'r7', max:3, k:'E',  t:'Profi: Zäpfchen umgeht die Leber'},
    {id:'r8', max:2, k:'E',  t:'Beobachtung: Spitze im Kopf treffen'}
  ],
  setup(S){
    S.plan = A.plan([{t0:0, form:'saft'}]);
    S.t = 0;
  },
  steps:[
  /* --- 1. Der Fall --- */
  { title:'2 Uhr nachts: der Anruf', render(S, el){
    S.stage.innerHTML = bodySVG();
    paintDots(S.stage.querySelector('svg'), S.plan(-1), 0);
    el.innerHTML = `
      <div class="case"><div class="av">📞</div><div>
        <b>Frau Bergmann, 2:10 Uhr</b><br>
        „Ich habe meiner Tochter um 22 Uhr Fiebersaft gegeben. Das Fieber war weg. Jetzt ist es wieder da.
        <b>War der Saft kaputt?</b>“</div></div>
      <p>Ein anderer Azubi sagt: <i>„Der Saft bleibt im Bauch und schickt von dort Signale an den Kopf.“</i></p>
      <p>Bevor wir antworten, schicken wir den Wirkstoff selbst durch den Körper und schauen zu.</p>
      <p class="small muted">Gelber Punkt = Wirkstoff. Grauer Punkt = Rest, der nicht mehr wirkt.</p>`;
  }},

  /* --- 2. Vermutung --- */
  { title:'Erst vermuten', lvl:1, render(S, el){
    el.innerHTML = `<p>Du gibst gleich einen Löffel Saft. Was glaubst du: <b>Wohin geht der Wirkstoff zuerst, nachdem er im Magen war?</b></p>`;
    A.choice(S, el, {id:'r1', q:'', opts:[
      {t:'In den Darm, von dort ins Blut', ok:true, fb:'Genau. Aufgenommen wird fast alles im Darm, nicht im Magen.'},
      {t:'Vom Magen direkt ins Blut', fb:'Kaum. Die Magenwand ist dick, hier wird fast nichts aufgenommen.'},
      {t:'Vom Magen direkt in den Kopf', fb:'Es gibt keinen Weg vom Magen in den Kopf. Dazwischen liegt immer das Blut.'},
      {t:'Er bleibt im Magen und bewirkt von dort etwas', fb:'Das ist die Vermutung des anderen Azubis. Wir prüfen sie gleich.'}
    ]});
    el.append(A.h(`<p class="small muted">Deine Vermutung zählt, auch wenn sie falsch ist. Danach siehst du, was wirklich passiert.</p>`));
  }},

  /* --- 3. Die Reise, interaktiv --- */
  { title:'Die Reise', render(S, el){
    if(A.webgl()) return ride3d(S, el);
    return flat(S, el);
  }},

  /* --- 4. Reihenfolge ordnen --- */
  { title:'Die Kette', lvl:2, render(S, el){
    el.innerHTML = `<p>Bring die Stationen in die richtige Reihenfolge. Tippe sie nacheinander an.</p>`;
    const right = ['Mund','Magen','Darm','Leber','Blut','Wirkort im Kopf','Niere','Urin'];
    const pool = A.h(`<div class="opts" id="kPool"></div>`), line = A.h(`<div class="fb info" id="kLine">Noch leer.</div>`);
    el.append(line, pool);
    let got = [];
    const draw = () => {
      pool.innerHTML='';
      A.shuffle(right.filter(r=>!got.includes(r))).forEach(r=>{
        const b=A.h(`<button class="chip">${r}</button>`);
        b.onclick=()=>{
          if(r===right[got.length]){ got.push(r);
            if(got.length===right.length){ S.score('r2', S.wrongK?2:3); line.className='fb ok';
              line.innerHTML = `<b>${got.join(' → ')}</b><br>Das ist der Weg. Beachte: Vom Darm geht es immer zuerst zur Leber.`;
              pool.innerHTML=''; return; }
          } else { S.wrongK=(S.wrongK||0)+1; if(S.wrongK>=2) S.score('r2',1); b.classList.add('wrong');
            line.className='fb no'; line.innerHTML = `Nicht ganz. Nach <b>${got.length?got[got.length-1]:'dem Schlucken'}</b> kommt etwas anderes.`; return; }
          line.className='fb info'; line.innerHTML = got.join(' → ') + ' → ?';
          draw(); };
        pool.append(b);
      });
    };
    draw();
    A.tip(S, el, `<p>Denk an die Reise: Aufgenommen wird im Darm. Das Blut aus dem Darm fließt durch die ${A.w('Pfortader')} zuerst zur Leber.</p>`);
  }},

  /* --- 5. Leber und Niere --- */
  { title:'Wer räumt auf?', lvl:2, render(S, el){
    el.innerHTML = `<p>In der Reise wurden die gelben Punkte nach und nach grau. Grau heißt: wirkt nicht mehr.</p>`;
    A.choice(S, el, {id:'r3', q:'<b>Welches Organ macht den Wirkstoff unwirksam?</b>', opts:[
      {t:'Die Leber', ok:true, fb:'Richtig. Die Leber verändert den Wirkstoff, danach wirkt er nicht mehr.'},
      {t:'Der Magen', fb:'Der Magen schiebt nur weiter.'},
      {t:'Die Niere', fb:'Fast. Die Niere scheidet die Reste aus, unwirksam macht sie die Leber.'},
      {t:'Das Herz', fb:'Das Herz pumpt nur.'}
    ], explain:'Deshalb wirkt ein Medikament nur einige Stunden.'});
    A.choice(S, el, {id:'r5', q:'<b>Und wie kommen die Reste aus dem Körper?</b>', opts:[
      {t:'Die Nieren filtern sie aus dem Blut, sie gehen mit dem Urin weg', ok:true, fb:'Genau. Darum ist der Urin nach einer Vitamintablette gelb.'},
      {t:'Sie bleiben für immer im Körper', fb:'Nein, sonst würde jedes Medikament ewig wirken.'},
      {t:'Sie werden ausgeatmet', fb:'Bei fast allen Medikamenten nicht.'},
      {t:'Die Leber wirft sie direkt nach draußen', fb:'Die Leber baut ab, hinaus geht es über die Nieren.'}
    ]});
  }},

  /* --- 6. Wirkkurve --- */
  { title:'Die Wirkkurve', lvl:2, render(S, el){
    S.stage.innerHTML = `<div class="panel" style="background:var(--paper)"><h3 style="margin-bottom:2px">Wirkstoff im Blut, ab 22:00 Uhr</h3>
      <p class="small muted" style="margin-top:0">Setze erst deinen Finger dorthin, wo du die Spitze vermutest.</p>
      <svg class="curve" id="cv"></svg></div>`;
    const c = new A.Curve(S.stage.querySelector('#cv'), {tmax:8, start:22});
    S.cleanup.push(()=>c.destroy());
    c.set([{fn:t=>S.plan(t).B, color:'#b81d22', w:4}]);
    let guessed = false;
    const svg = S.stage.querySelector('#cv');
    c.series = []; c.draw();
    svg.style.cursor='crosshair';
    const onTap = ev => {
      if(guessed) return;
      const r = svg.getBoundingClientRect(), p = ev.touches?ev.touches[0]:ev;
      c.guess = {t: c.tOf(p.clientX-r.left), v: c.vOf(p.clientY-r.top)};
      c.draw();
      el.querySelector('#gBtn').disabled = false;
    };
    svg.addEventListener('click', onTap);
    el.innerHTML = `<p>Wann ist am meisten Wirkstoff im Blut? Tippe in das Bild, dann vergleichen wir.</p>
      <button class="btn" id="gBtn" disabled>Kurve aufdecken</button><div id="gFb"></div>`;
    el.querySelector('#gBtn').onclick = () => {
      guessed = true;
      c.set([{fn:t=>S.plan(t).B, color:'#b81d22', w:4}]);
      const pk = S.plan.parts[0].f.peak();
      const dt = Math.abs((c.guess?.t ?? 99) - pk.t);
      S.score('r4', dt<1.2?2:dt<2.5?1:0);
      el.querySelector('#gFb').innerHTML = `<div class="fb ${dt<1.2?'ok':'info'}">Die Spitze liegt bei etwa <b>${A.clockStr(22+pk.t)} Uhr</b>, also rund ${pk.t.toFixed(1).replace('.',',')} Stunden nach dem Löffel.
        ${dt<1.2?'Deine Vermutung war nah dran.':'Deine Vermutung lag daneben, das ist nicht schlimm.'}
        Danach fällt die Kurve, weil Leber und Nieren schneller aufräumen als Nachschub kommt.</div>
        <p class="small">Um 2 Uhr nachts, also vier Stunden nach dem Löffel, ist nur noch wenig übrig. Darum ist das Fieber zurück.</p>`;
      el.querySelector('#gBtn').disabled = true;
      c.marks = [{t:4, label:'2 Uhr: der Anruf', color:'#1b2130'}]; c.draw();
    };
  }},

  /* --- 7. Azubi-Karte --- */
  { title:'Was sagen wir?', render(S, el){
    S.stage.innerHTML = bodySVG();
    paintDots(S.stage.querySelector('svg'), S.plan(6.5), 0);
    A.azubi(S, el, {id:'r6',
      kunde:'Frau Bergmann wartet am Fenster: „War der Saft kaputt?“',
      opts:[
        {t:'Der Saft war in Ordnung. Leber und Nieren haben den Wirkstoff in diesen Stunden weggeräumt, darum wirkt er nicht mehr. Wie lange Sie warten müssen, steht im Beipackzettel. Wenn Sie unsicher sind, rufen Sie den Bereitschaftsdienst unter 116 117 an.', ok:true, fb:'Das ist die Antwort. Sie erklärt den Grund und sagt, wo Hilfe zu holen ist.'},
        {t:'Dann geben Sie einfach gleich noch einmal die doppelte Menge.', fb:'Niemals eine Menge empfehlen. Wie viel und wie oft, steht im Beipackzettel, und im Zweifel entscheidet der Arzt.'},
        {t:'Der Saft war bestimmt kaputt, nehmen Sie eine neue Flasche.', fb:'Das stimmt fachlich nicht. Die Kurve zeigt: Der Wirkstoff war einfach aufgebraucht.'},
        {t:'Fieber ist harmlos, da muss man gar nichts machen.', fb:'So einfach ist es nicht, und die Frage der Mutter bleibt unbeantwortet.'}
      ],
      arzt:'Wenn das Fieber mehrere Tage bleibt, sehr hoch ist, das Kind sehr schlapp wirkt oder bei Säuglingen: zum Arzt, nachts über 116 117. Bei Atemnot oder Krampfanfall sofort 112.'
    });
  }},

  /* --- 8. Profi --- */
  { title:'Profi-Aufgabe', lvl:3, render(S, el){
    S.stage.innerHTML = `<div class="panel" style="background:var(--paper)"><h3 style="margin-bottom:2px">Saft und Zäpfchen im Vergleich</h3>
      <p class="small muted" style="margin-top:0">Gleich viel Wirkstoff, zwei Wege.</p><svg class="curve" id="cv2"></svg></div>`;
    const c = new A.Curve(S.stage.querySelector('#cv2'), {tmax:8});
    S.cleanup.push(()=>c.destroy());
    const saft = A.simDose({form:'saft'}), zae = A.simDose({form:'zaepf'});
    c.set([{fn:t=>saft(t).B, color:'#b81d22', w:4, label:'Saft'},
           {fn:t=>zae(t).B, color:'#2fbf83', w:4, dash:'7 5', label:'Zäpfchen'}]);
    el.innerHTML = `<p>Beim Zäpfchen kommt ein Teil des Wirkstoffs ins Blut, <b>ohne vorher durch die Leber zu müssen</b>. Die Kurve des Zäpfchens liegt deshalb etwas höher.</p>`;
    A.choice(S, el, {id:'r7', q:'<b>Warum kommt beim Saft weniger Wirkstoff im Blut an als beim Zäpfchen?</b>', opts:[
      {t:'Weil das Blut aus dem Darm zuerst durch die Leber fließt und die dort schon einen Teil abbaut', ok:true, fb:'Genau das ist der Grund. Beim Zäpfchen geht ein Teil des Blutes an der Leber vorbei.'},
      {t:'Weil der Saft im Magen kaputtgeht', fb:'Bei diesem Saft nicht. Es liegt am Weg durch die Leber.'},
      {t:'Weil im Saft weniger Wirkstoff ist', fb:'Nein, beide Male ist gleich viel drin. Es kommt nur unterschiedlich viel an.'},
      {t:'Weil der Darm schlecht aufnimmt', fb:'Der Darm nimmt gut auf. Der Unterschied entsteht erst danach.'}
    ]});
    el.append(A.h(`<p class="small muted">Nebenbei erklärt das auch, warum eine Spritze in die Vene am schnellsten wirkt: Sie beginnt direkt im Blut.</p>`));
  }},

  A.finishStep()
  ]
});

/* Die Reise in 3D: Du bist der Wirkstoff und steuerst selbst. */
function ride3d(S, el){
  S.stage.innerHTML = `
    <div class="rideteaser">
      <div class="rtglow"></div>
      <div class="rtin">
        <p class="rtk">Stunde 3 · Der Weg durch den Körper</p>
        <h2 class="rth">Der Wirkstoff-Ritt</h2>
        <p class="rtp">Du bist der Wirkstoff. Zieh mit dem Finger und steuere dich selbst durch Magen, Darm, Leber, Blut, Kopf und Niere.</p>
        <button class="btn gold big" id="rGo">Reise starten</button>
        <p class="rtn">Dauert etwa zwei Minuten. Du kannst sie so oft wiederholen, wie du willst.</p>
      </div>
    </div>`;
  el.innerHTML = `<div id="rOut2"></div>`;
  const out = el.querySelector('#rOut2');
  out.innerHTML = `<p>Beim Ritt gibt es einen <b>Auftrag</b>: Drück auf <b>JETZT</b>, sobald du glaubst, dass am meisten Wirkstoff im Blut ist.</p>
    <p class="small muted">Tippe oben auf „Reise starten“. Danach geht es hier weiter.</p>`;
  S.lockNext(true);

  let ride = null;
  S.cleanup.push(()=>{ if(ride) ride.stop(); });

  S.stage.querySelector('#rGo').onclick = () => {
    A.startRide({ onEnd(res){
      ride = null;
      if(res.fail){ out.innerHTML=''; flat(S, el); return; }
      if(res.abort && !res.docked && !res.uptake) return;
      if(S.res.r8 === undefined && res.nowHit !== null)
        S.score('r8', res.nowGood ? 2 : Math.abs(res.nowHit - res.peak) < 1.2 ? 1 : 0);
      const pct = Math.round(res.uptake / res.upMax * 100);
      out.innerHTML = `
        <div class="fb ok"><b>Reise geschafft.</b> Du hast ${res.uptake} von ${res.upMax} Aufnahmestellen getroffen (${pct} %),
        ${res.dose - res.lost} von ${res.dose} Teilchen kamen an der Leber vorbei und ${res.docked} sind am Wirkort angedockt.</div>
        <p>Drei Dinge hast du dabei gesehen:</p>
        <ul>
          <li><b>Der Magen nimmt nichts auf.</b> Du bist an der Wand abgeprallt.</li>
          <li><b>Der Darm nimmt auf.</b> Nur an den leuchtenden Stellen bist du ins Blut gekommen.</li>
          <li><b>Die Leber baut ab, bevor du wirkst.</b> Jedes verlorene Teilchen kam nie oben an.</li>
        </ul>
        ${res.nowHit !== null ? `<p>Deine Beobachtung: <b>${A.clockStr(res.nowHit>=22?res.nowHit-22:res.nowHit+2)} h nach der Gabe</b>. Am meisten im Blut war es nach etwa <b>2 Stunden</b>.</p>` : ''}
        <button class="btn sm ghost" id="rAgain2">Noch einmal fliegen</button>`;
      out.querySelector('#rAgain2').onclick = () => S.stage.querySelector('#rGo').click();
      S.lockNext(false);
    }}).then(r => { ride = r; });
  };
}

/* Die ruhige Ansicht: flaches Körperbild mit Zeitregler. Rückfallebene, wenn 3D nicht geht. */
function flat(S, el){
    const svg = (S.stage.innerHTML = bodySVG(), S.stage.querySelector('svg'));
    S.stage.insertAdjacentHTML('afterbegin', `
      <div class="simbar">
        <button class="btn sm" id="pPlay">▶ Start</button>
        <span class="clock" id="pClock">00:00 h</span>
        <button class="btn ghost sm" id="pReset">Zurück auf Anfang</button>
        <span class="speed" role="group" aria-label="Tempo">
          <button class="btn ghost sm" data-sp="0.15">langsam</button><button class="btn ghost sm on" data-sp="0.35">normal</button><button class="btn ghost sm" data-sp="0.9">schnell</button>
        </span>
      </div>
      <div class="route" id="pRoute">${['Mund','Magen','Darm','Leber','Blut','Wirkort','Niere','Urin'].map(s=>`<span>${s}</span>`).join('')}</div>`);
    S.stage.insertAdjacentHTML('beforeend', `<input type="range" id="pScrub" min="0" max="800" value="0" step="1" aria-label="Zeit">`);
    const info = A.h(`<div class="pop hidden" id="pPop"></div>`); S.stage.append(info);

    el.innerHTML = `<p>Tippe auf <b>Start</b>. Du kannst jederzeit anhalten und mit dem Regler zurückspulen.</p>
      <p>Tippe im Körper auf ein Organ, dann erfährst du, was dort passiert.</p>
      <div class="azubi" style="margin:12px 0">
        <b>Dein Auftrag</b>
        <p style="margin:6px 0 8px">Schau auf den Kopf. Drück auf den Knopf <b>genau in dem Moment</b>, in dem du glaubst: Jetzt ist am meisten Wirkstoff oben angekommen.</p>
        <button class="btn mint" id="rMark" disabled style="width:100%">Jetzt ist am meisten oben!</button>
        <div id="rMarkFb"></div>
      </div>
      <div id="rLog" class="fb info small">Noch nichts passiert. Es ist 22:00 Uhr, der Saft kommt gleich.</div>
      <div class="therm" style="margin-top:10px">🌡️ <span id="rTemp">39,4 °C</span></div>`;

    const clock = S.stage.querySelector('#pClock'), scrub = S.stage.querySelector('#pScrub');
    const route = [...S.stage.querySelectorAll('#pRoute span')];
    const log = el.querySelector('#rLog'), temp = el.querySelector('#rTemp');
    const TMAX = 8;
    let t = 0, playing = false, raf = 0, last = 0, phase = 0, seen = {}, sp = 0.35;

    const msgs = [
      [0.02,0,'Der Saft ist im Mund und wird geschluckt.'],
      [0.06,1,'Im Magen. Hier wird fast nichts aufgenommen, der Magen schiebt nur weiter.'],
      [0.3, 2,'Im Darm. Die Wand ist dünn wie Seidenpapier, hier geht der Wirkstoff ins Blut.'],
      [0.55,3,'Erste Station im Blut: die Leber. Sie baut schon jetzt einen Teil ab.'],
      [0.9, 4,'Im großen Blutkreislauf. Jetzt kommt der Wirkstoff überall hin.'],
      [1.3, 5,'Am Wirkort im Kopf. Das Fieber beginnt zu sinken.'],
      [2.6, 6,'Die Nieren filtern die Reste aus dem Blut.'],
      [4.0, 7,'Die Reste gehen mit dem Urin aus dem Körper. Im Blut wird es weniger.'],
      [6.5, 7,'Fast nichts mehr im Blut. Das Fieber steigt wieder. Genau das hat Frau Bergmann gemerkt.']
    ];

    function render(){
      const st = S.plan(t);
      paintDots(svg, st, phase);
      clock.textContent = A.clockStr(22+t) + ' Uhr';
      scrub.value = Math.round(t/TMAX*800);
      const fv = A.fever(S.plan, t);
      temp.textContent = fv.toFixed(1).replace('.',',') + ' °C';
      temp.style.color = fv>38.5 ? 'var(--red)' : fv>37.8 ? 'var(--gold)' : 'var(--mint)';
      svg.querySelector('#fx').textContent = st.B>0.02 ? 'im Blut unterwegs' : (st.U>0.5 ? 'fast alles ausgeschieden' : '');
      let active = -1;
      for(const [tt,ri,m] of msgs) if(t>=tt){ active = ri; if(!seen[m]){ seen[m]=1; log.textContent = m; } }
      route.forEach((s,i)=>s.classList.toggle('on', i===active));
    }
    function loop(ts){ if(!playing) return; const dt=(ts-last)/1000; last=ts; t=Math.min(TMAX, t + dt*sp); phase+=dt;
      render(); if(t>=TMAX){ stop(); S.lockNext(false);
        if(S.res.r8===undefined && !mark.disabled){ mark.disabled=true;
          markFb.innerHTML = '<div class="fb info" style="margin-top:8px">Du hast den Knopf nicht gedrückt. Setz die Reise mit <b>Zurück auf Anfang</b> noch einmal auf, dann hast du einen zweiten Versuch.</div>'; } } else raf=requestAnimationFrame(loop); }
    function play(){ if(t>=TMAX) t=0; if(S.res.r8===undefined) mark.disabled=false; playing=true; last=performance.now(); S.stage.querySelector('#pPlay').textContent='⏸ Pause'; raf=requestAnimationFrame(loop); }
    function stop(){ playing=false; cancelAnimationFrame(raf); S.stage.querySelector('#pPlay').textContent = t>=TMAX?'▶ Noch einmal':'▶ Weiter'; }
    const mark = el.querySelector('#rMark'), markFb = el.querySelector('#rMarkFb');
    mark.onclick = () => {
      const pk = S.plan.parts[0].f.peak();
      const dt = Math.abs(t - pk.t);
      S.score('r8', dt<0.8 ? 2 : dt<1.8 ? 1 : 0);
      mark.disabled = true; mark.textContent = 'Gedrückt um ' + A.clockStr(22+t) + ' Uhr';
      markFb.innerHTML = `<div class="fb ${dt<0.8?'ok':dt<1.8?'info':'no'}" style="margin-top:8px">
        Am meisten war oben um <b>${A.clockStr(22+pk.t)} Uhr</b>.
        ${dt<0.8 ? 'Gut getroffen.' : dt<1.8 ? 'Knapp daneben.' : 'Das war zu ' + (t<pk.t ? 'früh' : 'spät') + '.'}
        ${t<pk.t && dt>=0.8 ? ' Der Wirkstoff braucht erst eine Weile durch Darm und Leber.' : ''}
        ${t>pk.t && dt>=0.8 ? ' Danach räumen Leber und Nieren schon wieder ab.' : ''}</div>`;
    };
    S.stage.querySelector('#pPlay').onclick = () => playing?stop():play();
    S.stage.querySelectorAll('[data-sp]').forEach(b => b.onclick = () => {
      sp = +b.dataset.sp;
      S.stage.querySelectorAll('[data-sp]').forEach(x=>x.classList.toggle('on', x===b));
    });
    S.stage.querySelector('#pReset').onclick = () => { stop(); t=0; seen={}; log.textContent='Wieder bei 22:00 Uhr.';
      if(S.res.r8===undefined){ mark.disabled=true; mark.textContent='Jetzt ist am meisten oben!'; markFb.innerHTML=''; }
      render(); };
    scrub.oninput = () => { stop(); t = scrub.value/800*TMAX; render(); };
    STATIONS.forEach(s => { const o = svg.querySelector('#org-'+s.k); if(!o) return;
      o.style.cursor='pointer'; o.addEventListener('click', ()=>{ info.classList.remove('hidden');
        info.innerHTML = `<h3>${s.n}</h3><p>${s.t}</p><button class="btn sm ghost" id="pX">Schließen</button>`;
        info.querySelector('#pX').onclick = ()=>info.classList.add('hidden'); }); });
    S.cleanup.push(()=>{ playing=false; cancelAnimationFrame(raf); });
    render();
    el.append(A.h(`<p class="small muted">Lass die Reise einmal ganz durchlaufen, dann geht es weiter. Das dauert bei <b>normal</b> etwa eine halbe Minute.</p>`));
    S.lockNext(true);
}
})();
