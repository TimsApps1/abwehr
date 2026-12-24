/* Nachtdienst – Stunde 3: Wo bleibt der Fiebersaft im Körper?
   Das Herzstück: die Reise des Wirkstoffs, von der Aufnahme bis zur Ausscheidung. */
(function(){
'use strict';
const A = window.ND;

/* ---------- Körperbild ---------- */
const STATIONS = [
  {k:'S', n:'Magen',  x:228, y:214, r:28, t:'Hier wird fast nichts aufgenommen. Der Saft wird vor allem weitergeschoben.'},
  {k:'G', n:'Darm',   x:196, y:268, r:34, t:'Hier geht der Wirkstoff durch die dünne Wand ins Blut.'},
  {k:'L', n:'Leber',  x:166, y:210, r:30, t:'Die Leber baut den Wirkstoff ab. Alles Blut aus dem Darm kommt zuerst hier vorbei.'},
  {k:'B', n:'Herz',   x:188, y:146, r:24, t:'Das Herz pumpt das Blut mit dem Wirkstoff in den ganzen Körper.'},
  {k:'W', n:'Wirkort',x:196, y:56,  r:26, t:'Im Kopf sitzt die Stelle, an der das Fieber gesenkt wird.'},
  {k:'N', n:'Niere',  x:246, y:242, r:18, t:'Die Nieren filtern die Reste aus dem Blut.'},
  {k:'U', n:'Blase',  x:196, y:300, r:18, t:'Hier sammelt sich der Urin mit den Resten.'}
];

/* Der Körper als Schnittbild. Die Organe liegen dort, wo sie wirklich liegen:
   die Leber rechts im Körper (also links im Bild), der Magen links daneben,
   der Darm als Schlinge darunter, die Nieren hinten, das Herz in der Brust. */
function bodySVG(){
  return `<svg class="body-svg" viewBox="0 0 392 400" role="img" aria-label="Körper im Schnitt mit Herz, Leber, Magen, Darm, Nieren und Blase">
  <defs>
    <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2d3a5c"/><stop offset="1" stop-color="#1d2640"/></linearGradient>
    <linearGradient id="gLeber" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9c5a63"/><stop offset="1" stop-color="#6f3f49"/></linearGradient>
    <linearGradient id="gMagen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8e97c4"/><stop offset="1" stop-color="#6b74a0"/></linearGradient>
    <linearGradient id="gDarm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8d9ac2"/><stop offset="1" stop-color="#68769e"/></linearGradient>
    <linearGradient id="gHerz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4535d"/><stop offset="1" stop-color="#99313c"/></linearGradient>
    <radialGradient id="glow"><stop offset="0" stop-color="#ffcf3f" stop-opacity=".55"/><stop offset="1" stop-color="#ffcf3f" stop-opacity="0"/></radialGradient>
  </defs>

  <!-- Umriss: Kopf, Rumpf, Beine -->
  <path d="M196 26 c-18 0-30 13-30 30 0 12 5 20 11 25 -28 7-46 22-50 48 l-9 62 c-1 9 5 15 13 15 l6 0 -5 92 c-1 10 4 17 13 18 l14 1 4 58 c0 7 5 11 12 11 7 0 12-4 12-11 l4-46 5 46 c0 7 5 11 12 11 7 0 12-4 12-11 l4-58 14-1 c9-1 14-8 13-18 l-5-92 6 0 c8 0 14-6 13-15 l-9-62 c-4-26-22-41-50-48 6-5 11-13 11-25 0-17-12-30-30-30 z"
        fill="url(#skin)" stroke="#4a5a84" stroke-width="2"/>

  <!-- Blutbahn: vom Darm sammelt sich alles in der Pfortader und geht zuerst in die Leber -->
  <path d="M190 250 C178 240 172 230 170 218" fill="none" stroke="#c7404c" stroke-width="6" opacity=".5" stroke-linecap="round"/>
  <path d="M166 188 C172 176 180 164 186 156" fill="none" stroke="#c7404c" stroke-width="6" opacity=".5" stroke-linecap="round"/>
  <path d="M192 124 C194 108 195 96 196 86" fill="none" stroke="#c7404c" stroke-width="6" opacity=".45" stroke-linecap="round"/>
  <path d="M206 150 C224 174 242 196 250 216" fill="none" stroke="#c7404c" stroke-width="5" opacity=".35" stroke-linecap="round"/>
  <path d="M252 254 C246 274 220 290 200 294" fill="none" stroke="#8a93a6" stroke-width="5" opacity=".4" stroke-linecap="round"/>

  <!-- Nieren, hinten im Bauchraum: zwei Bohnen mit der Delle zur Mitte -->
  <path id="org-N" d="M254 214 c9 0 14 9 14 20 0 11-5 20-14 20 -4 0-6-3-4-6 4-6 4-22 0-28 -2-3 0-6 4-6 z" fill="#64788f" stroke="#9db0cd" stroke-width="2"/>
  <path id="org-N2" d="M138 214 c-9 0-14 9-14 20 0 11 5 20 14 20 4 0 6-3 4-6 -4-6-4-22 0-28 2-3 0-6-4-6 z" fill="#64788f" stroke="#9db0cd" stroke-width="2" opacity=".55"/>

  <!-- Leber: im Körper rechts, also im Bild links. Ein Keil, links dick, nach rechts auslaufend -->
  <path id="org-L" d="M128 198 C132 188 148 184 170 185 C188 186 200 190 206 196 C203 208 194 218 180 224 C160 232 138 228 130 218 C125 211 125 204 128 198 z"
        fill="url(#gLeber)" stroke="#c99aa4" stroke-width="2"/>
  <path d="M166 185 C164 199 162 213 166 227" fill="none" stroke="#5e343d" stroke-width="2.5" opacity=".65"/>

  <!-- Magen: links daneben, J-förmig. Oben der Eingang, unten rechts der Ausgang zum Darm -->
  <path id="org-S" d="M214 188 C228 182 248 188 250 204 C252 220 244 234 230 238 C220 241 212 236 211 228 C217 229 225 225 228 218 C231 210 227 202 220 200 C215 198 213 193 214 188 z"
        fill="url(#gMagen)" stroke="#aab4e0" stroke-width="2"/>
  <path d="M212 190 C208 200 202 216 199 240" fill="none" stroke="#6b74a0" stroke-width="8" stroke-linecap="round" opacity=".85"/>

  <!-- Darm: eine lange Schlinge, die sich im Unterbauch dreimal faltet -->
  <path id="org-G" d="M232 246 L158 246 C146 246 146 264 158 264 L236 264 C248 264 248 282 236 282 L162 282"
        fill="none" stroke="url(#gDarm)" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Blase -->
  <ellipse id="org-U" cx="196" cy="300" rx="18" ry="13" fill="#64788f" stroke="#9db0cd" stroke-width="2"/>

  <!-- Herz: die Pumpe, etwas links der Mitte, Spitze nach unten links -->
  <path id="org-B" d="M186 120 C202 117 216 126 217 142 C218 158 208 172 194 180 C184 174 172 162 170 147 C168 132 176 122 186 120 z"
        fill="url(#gHerz)" stroke="#f08a93" stroke-width="2"/>
  <path d="M192 122 C190 140 190 160 194 178" fill="none" stroke="#7d2730" stroke-width="2.2" opacity=".55"/>
  <path d="M188 120 C186 112 184 104 186 96" fill="none" stroke="#c7404c" stroke-width="7" opacity=".6" stroke-linecap="round"/>
  <path d="M206 122 C210 114 212 108 212 100" fill="none" stroke="#7a8fc0" stroke-width="6" opacity=".55" stroke-linecap="round"/>

  <circle id="org-W" cx="196" cy="56" r="26" fill="none" stroke="#ffcf3f" stroke-width="2" stroke-dasharray="4 4" opacity=".6"/>
  <g id="glows"></g>
  <g id="dots"></g>
  <g id="labels" font-size="12" fill="#cdd5e6" font-family="Lexend,sans-serif">
    <text x="276" y="200">Magen</text><text x="276" y="268">Darm</text>
    <text x="62" y="206">Leber</text><text x="276" y="234">Niere</text>
    <text x="228" y="56">Wirkort</text><text x="196" y="330" text-anchor="middle">Blase</text>
    <text x="96" y="150">Herz</text>
  </g>
  <text id="fx" x="196" y="384" text-anchor="middle" font-size="13" fill="#9aa6bf" font-family="Lexend,sans-serif"></text>
</svg>`;
}

/* Punkte im Körper zeichnen: Menge pro Fach -> Punktwolke */
function paintDots(svg, st, phase){
  const g = svg.querySelector('#dots'), gl = svg.querySelector('#glows');
  const spots = {
    S:[231,212,17,21], G:[196,264,38,19], L:[166,206,34,17], W:[196,56,19,19],
    B:[192,150,17,22], N:[256,234,6,16], U:[196,300,14,9], R:[192,172,15,56]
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
  if(st.B > 0.02){ const s = A.clamp(st.B/A.REF,0,1.2); glow += `<circle cx="196" cy="56" r="${26+s*10}" fill="url(#glow)"/>`; }
  g.innerHTML = out; gl.innerHTML = glow;
}

A.bodySVG = bodySVG; A.paintDots = paintDots;   // auch das Probierlabor zeigt den Körper

/* ---------- Raum ---------- */
A.room({
  id:'reise', no:3, lesson:3, lessonName:'Der Weg durch den Körper',
  name:'Die Reise des Wirkstoffs',
  q:'Wo bleibt der Fiebersaft im Körper?',
  code:'4094',
  free:true,
  komp:'UF3',
  tasks:[{id:'r10',max:3,k:'B',t:'Saft oder Zäpfchen?'},{id:'r0',max:2,k:'UF',t:'Stationen im Körper'},
    {id:'r1', max:2, k:'E', t:'Vermutung zum Weg'},
    {id:'r2', max:3, k:'UF', t:'Reihenfolge der Stationen'},
    {id:'r3', max:2, k:'UF', t:'Aufgabe der Leber'},
    {id:'r4', max:2, k:'E',  t:'Wirkkurve lesen'},
    {id:'r5', max:2, k:'UF', t:'Weg der Reste'},
    {id:'r6', max:3, k:'K',  t:'Azubi-Karte: Der Saft war nicht kaputt'},
    {id:'r7', max:3, k:'E',  t:'Profi: Zäpfchen umgeht die Leber'},
    {id:'r8', max:2, k:'E',  t:'Beobachtung: Spitze im Kopf treffen'},
    /* Der Ritt selbst zahlte bisher nur ueber r8 ein, also 2 von 16 Punkten -
       das laengste Stueck der Stunde war fast punktlos. */
    {id:'r9', max:3, k:'E',  t:'Ritt: Aufnahmestellen im Darm treffen'}
  ],
  setup(S){
    A.vorladen3D && A.vorladen3D();   // laedt three.js im Hintergrund, sobald die Nacht offen ist
    S.plan = A.plan([{t0:0, form:'saft'}]);
    S.t = 0;
  },
  steps:[
  /* --- 1. Der Anruf als Szene, danach sofort der Ritt --- */
  { title:'2 Uhr nachts', full:true, render(S, el){
    S.stage.innerHTML = `
      <div class="herocard" id="rHero">
        <img src="bilder/apotheke-nacht.jpg" alt="Apotheke bei Nacht, das Notdiensttelefon leuchtet">
        <span class="hcveil"></span>
        <span class="hcring"></span>
        <div class="hcin">
          <p class="hck">Nacht 3 · Der Weg durch den Körper</p>
          <h2>2 Uhr nachts. Das Telefon klingelt.</h2>
          <button class="btn gold big" id="rCall">Abnehmen</button>
        </div>
      </div>`;
    el.innerHTML = `<div id="rOut2"><p class="small muted">Nimm ab. Danach steuerst du den Wirkstoff selbst durch den Körper.</p></div>`;
    const out = el.querySelector('#rOut2');
    S.lockNext(true);
    let ride = null;
    S.cleanup.push(()=>{ if(ride) ride.stop(); });

    const losRitt = () => {
      A.startRide({ explain: !A.store.rideDone, onEnd(res){
        ride = null;
        if(!res.abort) { A.store.rideDone = (A.store.rideDone||0) + 1; A.save(); }
        if(res.fail){ out.innerHTML=''; flat(S, el); return; }
        if(res.abort && !res.docked && !res.uptake) return;
        if(S.res.r8 === undefined && res.nowHit !== null)
          S.score('r8', res.nowGood ? 2 : Math.abs(res.nowHit - res.peak) < 1.2 ? 1 : 0);
        const pct = Math.round(res.uptake / res.upMax * 100);
        S.score('r9', pct>=70 ? 3 : pct>=40 ? 2 : pct>0 ? 1 : 0);
        out.innerHTML = `
          <div class="fb ok"><b>${res.pts} Punkte.</b> ${res.uptake} von ${res.upMax} Aufnahmestellen getroffen (${pct} %),
          ${res.dose - res.lost} von ${res.dose} Teilchen kamen an der Leber vorbei, ${res.docked} sind angedockt.
          <br><b>Dafür gibt es ${pct>=70?3:pct>=40?2:pct>0?1:0} von 3 Punkten für diese Nacht.</b>${pct<70?' Noch einmal fliegen zählt: Es gilt dein bester Versuch.':''}</div>
          <p>Drei Dinge hast du dabei gesehen:</p>
          <ul>
            <li><b>Der Magen nimmt nichts auf.</b> Du bist an der Wand abgeprallt.</li>
            <li><b>Der Darm nimmt auf.</b> Nur an den leuchtenden Stellen bist du ins Blut gekommen.</li>
            <li><b>Die Leber baut ab, bevor du wirkst.</b> Jedes verlorene Teilchen kam nie oben an.</li>
          </ul>
          <button class="btn sm ghost" id="rAgain2">Noch einmal fliegen</button>`;
        out.querySelector('#rAgain2').onclick = losRitt;
        S.lockNext(false);
      }}).then(r => { ride = r; });
    };

    const szene = () => { const sc = A.scene({
      img: 'bilder/apotheke-nacht.jpg',
      alt: 'Apotheke bei Nacht',
      klingel: true,
      onEnd(r){
        if(S.res.r1 === undefined && r.answers.r1 !== undefined) S.score('r1', r.answers.r1 ? 2 : 0);
        losRitt();
      },
      beats:[
        { glow:{x:55,y:74}, say:['„Ich habe meiner Tochter um 22 Uhr Fiebersaft gegeben. Das Fieber war weg.“',
                                 '„Jetzt ist es wieder da. <b>War der Saft kaputt?</b>“'],
          who:'Frau Bergmann, 2:10 Uhr', btn:'Und jetzt?' },
        { say:['Ein anderer Azubi ist sich sicher: <i>„Der Saft bleibt im Bauch und schickt von dort Signale an den Kopf.“</i>'],
          btn:'Stimmt das?' },
        { ask:{ id:'r1', q:'Wohin geht der Wirkstoff, nachdem er im Magen war?', opts:[
            {t:'In den Darm, von dort ins Blut', ok:true, fb:'Genau. Gleich siehst du selbst, warum.'},
            {t:'Vom Magen direkt ins Blut', fb:'Die Magenwand ist dick. Gleich merkst du das selbst.'},
            {t:'Vom Magen direkt in den Kopf', fb:'Dazwischen liegt immer das Blut. Du wirst sehen.'},
            {t:'Er bleibt im Magen und wirkt von dort', fb:'Das ist die Vermutung des anderen Azubis. Wir prüfen sie jetzt.'}
          ]}, btn:'Weiter' },
        { line:'Finden wir es heraus.<br>Du bist jetzt der Wirkstoff.', big:true, btn:'Los!' }
      ]
    }); S.cleanup.push(()=>sc.close()); return sc; };

    S.stage.querySelector('#rCall').onclick = szene;
  }},
  { title:'Stationen im Körper', lvl:1, render(S, el){
    el.innerHTML = '';

    A.ordne(S, el, {id:'r0', auftrag:'Ordne jeder Beschreibung das Organ zu.',
      paare:[['Hier löst sich die Tablette auf','Magen'], ['Hier geht der Wirkstoff ins Blut über','Darm'], ['Hier wird er umgebaut und abgebaut','Leber'], ['Hier verlässt er den Körper','Niere']], extra:['Lunge'],
      fb:'Diesen Weg fährst du gleich selbst ab.'});
  }},
  { title:'Die Kette', lvl:2, render(S, el){
    el.innerHTML = `<p>Bring die Stationen in die richtige Reihenfolge. Tippe sie nacheinander an.
      Eine davon ist der ${A.w('Wirkort')} — die Stelle, an der der Wirkstoff tatsächlich etwas tut.</p>`;
    /* Zwischen Darm und Leber liegt die Pfortader - auch sie fuehrt Blut.
       Ohne sie entsteht die Vorstellung, der Wirkstoff komme ausserhalb des
       Blutes vom Darm zur Leber. */
    const right = ['Mund','Magen','Darm','Pfortader','Leber','großer Blutkreislauf','Wirkort im Kopf','Niere','Urin'];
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
  { title:'Wer räumt auf?', lvl:2, render(S, el){
    el.innerHTML = `<p>In der Reise wurden die gelben Punkte nach und nach grau. Grau heißt: wirkt nicht mehr.</p>`;
    A.choice(S, el, {id:'r3', q:'<b>Welches Organ macht den Wirkstoff unwirksam?</b>', opts:[
      {t:'Die Leber', ok:true, fb:'Richtig. Die Leber baut den Wirkstoff um, danach wirkt er nicht mehr.'},
      {t:'Der Magen', fb:'Der Magen löst auf und schiebt weiter. Verändert wird dort nichts.'},
      {t:'Die Nieren', fb:'Fast. Die Nieren scheiden die Reste aus, unwirksam macht sie die Leber.'},
      {t:'Das Herz', fb:'Das Herz pumpt nur. Es baut nichts ab.'}
    ], explain:'Deshalb wirkt ein Medikament nur einige Stunden.'});
    A.choice(S, el, {id:'r5', q:'<b>Und wie kommen die Reste aus dem Körper?</b>', opts:[
      {t:'Die Nieren filtern sie heraus, mit dem Urin gehen sie weg', ok:true, fb:'Genau. Darum ist der Urin nach einer Vitamintablette gelb.'},
      {t:'Sie bleiben im Körper und lagern sich nach und nach im Fettgewebe ab', fb:'Dann würde jedes Medikament ewig weiterwirken. Genau das tut es nicht.'},
      {t:'Sie werden über die Lunge ausgeatmet, so wie Kohlenstoffdioxid auch', fb:'Bei fast allen Medikamenten nicht. Alkohol ist einer der wenigen Sonderfälle.'},
      {t:'Die Leber gibt sie über die Galle direkt nach draußen ab', fb:'Ein kleiner Teil geht tatsächlich diesen Weg. Der Hauptweg führt über die Nieren.'}
    ]});
  }},
  { title:'Die Wirkkurve', lvl:2, render(S, el){
    S.stage.innerHTML = `<div class="panel" style="background:var(--paper)"><h3 style="margin-bottom:2px">Wirkstoff im Blut, ab 22:00 Uhr</h3>
      <p class="small muted" style="margin-top:0">Setze erst deinen Finger dorthin, wo du die Spitze vermutest.</p>
      <svg class="curve" id="cv"></svg></div>`;
    const c = new A.Curve(S.stage.querySelector('#cv'), {tmax:8, start:22, look:'band'});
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
    el.innerHTML = `<p>Dieses Bild heißt ${A.w('Wirkkurve')}: Es zeigt Stunde für Stunde, wie viel Wirkstoff gerade im Blut ist.
      Wann ist am meisten davon da? Tippe in das Bild, dann vergleichen wir.</p>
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
      c.marks = [{t:4, label:'2 Uhr: der Anruf', color:'#cfd9ee'}]; c.draw();
    };
  }},
  { title:'Saft oder Zäpfchen?', lvl:2, render(S, el){
    el.innerHTML = `<div class="case"><div class="av">⚖️</div><div>Ein Kind spuckt jeden Saft wieder aus. Der Vater fragt, ob er einfach immer Zäpfchen nehmen soll.</div></div>`;
    A.choice(S, el, {id:'r10', q:'<b>Wie beurteilst du das? Wäge ab.</b>', opts:[
      {t:'Beim Erbrechen ist das Zäpfchen die bessere Wahl. Dauerhaft entscheidet aber der Arzt, denn auch beim Zäpfchen kommt nicht genau gleich viel an.', ok:true, fb:'Richtig abgewogen: Vorteil benennen, Grenze benennen, Entscheidung an die richtige Stelle geben.'},
      {t:'Ja, nehmen Sie immer Zäpfchen: Sie umgehen die Leber, davon kommt mehr im Blut an, und mehr wirkt nun einmal besser als wenig. Die Hälfte geht sonst unterwegs verloren.', fb:'Zwei Fehler: Stärker ist nicht besser, und bei der Dauerlösung entscheidet nicht die Apotheke. Genau deshalb legt die Menge jemand mit Ausbildung fest.'},
      {t:'Nein, Saft ist immer besser, weil man die Menge genauer abmessen kann.', fb:'Abmessen nützt nichts, wenn das Kind den Saft nicht bei sich behält.'},
      {t:'Das ist egal, am Ende landet der Wirkstoff ja sowieso im Blut.', fb:'Nicht egal: Wie viel ankommt und wie schnell, hängt an der Form.'}
    ]});
  }},
  { title:'Was sagen wir?', render(S, el){
    S.stage.innerHTML = bodySVG();
    paintDots(S.stage.querySelector('svg'), S.plan(6.5), 0);
    A.azubi(S, el, {id:'r6',
      kunde:'Frau Bergmann wartet am Fenster: „War der Saft kaputt?“',
      opts:[
        {t:'Der Saft war in Ordnung. Leber und Nieren haben den Wirkstoff weggeräumt, darum wirkt er nicht mehr. Wie lange Sie warten müssen, steht im Zettel.', ok:true, fb:'Das ist die Antwort: Sie erklärt den Grund und sagt, wo Hilfe zu holen ist.'},
        {t:'Dann geben Sie ihr gleich noch einmal die doppelte Menge, damit es diesmal länger durchhält und Sie heute Nacht nicht noch einmal aufstehen müssen.', fb:'Nie eine Menge empfehlen. Wie viel und wie oft steht im Beipackzettel, im Zweifel entscheidet der Arzt.'},
        {t:'Dann war der Saft wohl schon zu alt. Nehmen Sie eine neue Flasche mit, dann haben Sie diese Nacht wenigstens etwas, worauf Verlass ist.', fb:'Fachlich falsch. Die Kurve zeigt es: Der Wirkstoff war einfach aufgebraucht, nicht kaputt.'},
        {t:'Fieber an sich ist ja harmlos, das ist nur die Abwehr bei der Arbeit. Da müssen Sie heute Nacht gar nichts weiter machen.', fb:'So einfach ist es nicht — und die Frage der Mutter bleibt dabei völlig unbeantwortet.'}
      ],
      arzt:'Wenn das Fieber mehrere Tage bleibt, sehr hoch ist, das Kind sehr schlapp wirkt oder bei Säuglingen: zum Arzt, nachts über 116 117. Bei Atemnot oder Krampfanfall sofort 112.'
    });
  }},
  { title:'Profi-Aufgabe', lvl:3, render(S, el){
    S.stage.innerHTML = `<div class="panel" style="background:var(--paper)"><h3 style="margin-bottom:2px">Saft und Zäpfchen im Vergleich</h3>
      <p class="small muted" style="margin-top:0">Gleich viel Wirkstoff, zwei Wege.</p><svg class="curve" id="cv2"></svg></div>`;
    /* 'fill' statt 'band': der Leuchtsaum war breiter als der Abstand der
       beiden Kurven, dadurch sah man den Unterschied nicht, den die Aufgabe erklaert. */
    const c = new A.Curve(S.stage.querySelector('#cv2'), {tmax:8, look:'fill'});
    S.cleanup.push(()=>c.destroy());
    const saft = A.simDose({form:'saft'}), zae = A.simDose({form:'zaepf'});
    c.set([{fn:t=>saft(t).B, color:'#b81d22', w:4, label:'Saft'},
           {fn:t=>zae(t).B, color:'#2fbf83', w:4, dash:'7 5', label:'Zäpfchen'}]);
    /* Verglichen wird die Flaeche unter der Kurve, nicht die Spitze. Beim
       Zaepfchen kommt insgesamt mehr an, die Spitze liegt aber tiefer, weil
       die Aufnahme laenger dauert. Vorher stand hier die Spitze - und damit
       das Gegenteil dessen, was die Aufgabe erklaert. */
    const flaeche = f => { let x = 0; for(let t = 0; t <= 24; t += 0.02) x += f(t).B * 0.02; return x; };
    const fs = flaeche(saft), fz = flaeche(zae);
    el.innerHTML = `<p>Beim Zäpfchen geht etwa die Hälfte des Wirkstoffs ins Blut, <b>ohne vorher durch die Leber zu müssen</b>.
      Insgesamt kommt dadurch <b>${Math.round((fz-fs)/fs*100)} Prozent mehr</b> im Blut an als beim Saft.
      Trotzdem liegt die <b>Spitze tiefer</b>: Aus dem Enddarm wird der Wirkstoff langsamer aufgenommen, er verteilt sich also über mehr Stunden.
      Die gefärbte Fläche unter der Kurve zeigt beides — sieh dir an, welche der beiden Flächen größer ist.</p>
      <table class="mini"><tr><th></th><th>Fläche unter der Kurve</th><th>höchster Wert</th><th>wann erreicht</th></tr>
      <tr><td>Saft</td><td>100</td><td>100</td><td>${saft.peak().t.toFixed(1).replace('.',',')} h</td></tr>
      <tr><td>Zäpfchen</td><td>${Math.round(fz/fs*100)}</td><td>${Math.round(zae.peak().B/saft.peak().B*100)}</td><td>${zae.peak().t.toFixed(1).replace('.',',')} h</td></tr></table>
      <p class="small muted">Wie groß der Anteil ist, der an der Leber vorbeigeht, schwankt von Mensch zu Mensch erheblich.
      Deshalb lässt sich beim Zäpfchen schlechter vorhersagen, wie viel wirklich ankommt — merk dir das für die letzte Aufgabe dieser Nacht.</p>`;
    A.choice(S, el, {id:'r7', q:'<b>Warum kommt beim Saft weniger Wirkstoff im Blut an als beim Zäpfchen?</b>', opts:[
      {t:'Weil das Blut aus dem Darm zuerst durch die Leber muss, und die baut unterwegs schon einen Teil ab', ok:true, fb:'Genau. Beim Zäpfchen geht ein Teil des Blutes an der Leber vorbei.'},
      {t:'Weil der Magensaft von dem Wirkstoff, der im Saft gelöst ist, unterwegs schon einen guten Teil zerstört, bevor er überhaupt in den Darm kommt', fb:'Bei diesem Wirkstoff nicht — er übersteht den Magen. Der Unterschied entsteht erst in der Leber.'},
      {t:'Weil in einem Löffel Saft von vornherein weniger Wirkstoff steckt', fb:'Nein, beide Male ist gleich viel drin. Nur ankommen tut unterschiedlich viel.'},
      {t:'Weil der Darm Flüssigkeiten schlechter aufnimmt als der Enddarm', fb:'Umgekehrt: Der Darm nimmt sogar schneller auf — deshalb ist die Spitze beim Saft höher. Der Unterschied in der Gesamtmenge entsteht erst danach.'}
    ]});
    el.append(A.h(`<p class="small muted">Nebenbei erklärt das auch, warum eine Spritze in die Vene am schnellsten wirkt: Sie beginnt direkt im Blut.</p>`));
  }},

  A.finishStep()
  ]
});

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
        <p style="margin:6px 0 8px">Im Kopf liegt der ${A.w('Wirkort')}. Schau dorthin und drück auf den Knopf <b>genau in dem Moment</b>, in dem du glaubst: Jetzt ist am meisten Wirkstoff oben angekommen.</p>
        <button class="btn mint" id="rMark" disabled style="width:100%">Jetzt ist am meisten oben!</button>
        <div id="rMarkFb"></div>
      </div>
      <div class="azubi" style="margin:12px 0" id="rTipp">
        <b>Zweiter Auftrag: Finde die Stellen</b>
        <p style="margin:6px 0 8px" id="rtFrage">–</p>
        <div id="rtFb"></div>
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
      [1.3, 5,'Am Wirkort im Kopf. Das Fieber beginnt zu sinken.'],  /* siehe unten: Wirkort wird im Auftrag erklaert */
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
    /* Zweiter Auftrag in der ruhigen Ansicht. Er ersetzt die Aufgabe r9, die
       sonst nur im 3D-Ritt zu holen ist: Auf einem iPad ohne 3D fehlten dem
       Kind sonst 3 von 26 Punkten dieser Nacht, ohne eigenes Zutun. */
    const rtFrage = el.querySelector('#rtFrage'), rtFb = el.querySelector('#rtFb');
    const tippAufgaben = [
      {k:'G', f:'Tippe im Körper auf das Organ, in dem der Wirkstoff <b>ins Blut übergeht</b>.',
       ok:'Richtig, der Darm. Seine Wand ist dünn wie Seidenpapier.',
       falsch:{S:'Im Magen wird fast nichts aufgenommen. Such weiter unten.', L:'Die Leber bekommt den Wirkstoff erst, wenn er schon im Blut ist.', B:'Das Herz pumpt nur. Hinein kommt der Wirkstoff woanders.'}},
      {k:'L', f:'Und in welchem Organ wird er <b>unwirksam gemacht</b>?',
       ok:'Richtig, die Leber. Alles Blut aus dem Darm kommt zuerst dort vorbei.',
       falsch:{N:'Die Nieren scheiden die Reste nur aus. Unwirksam macht sie jemand anderes.', G:'Der Darm nimmt auf, er baut nicht ab.', S:'Der Magen schiebt weiter, mehr nicht.'}},
      {k:'N', f:'Zuletzt: Wo werden die Reste <b>aus dem Blut gefiltert</b>?',
       ok:'Richtig, die Nieren. Von dort geht es in die Blase und hinaus.',
       falsch:{U:'In der Blase sammelt es sich schon. Gefiltert wird eine Stelle vorher.', L:'Die Leber baut um, sie filtert nicht aus dem Körper heraus.'}}
    ];
    let tIdx = 0, tFehl = 0;
    const tippZeigen = () => {
      if(tIdx >= tippAufgaben.length){
        const pk = tFehl===0 ? 3 : tFehl===1 ? 2 : tFehl<=3 ? 1 : 0;
        S.score('r9', pk);
        rtFrage.innerHTML = '<b>Alle drei Stellen gefunden.</b>';
        rtFb.innerHTML = `<div class="fb ${tFehl===0?'ok':'info'}"><span class="plus">+${pk}</span>`
          + (tFehl===0 ? 'Ohne einen einzigen Fehlgriff.' : `Mit ${tFehl} Fehlgriff${tFehl>1?'en':''}.`)
          + ' Diese drei Stellen sind der ganze Weg: hinein, umgebaut, hinaus.</div>';
        return;
      }
      rtFrage.innerHTML = tippAufgaben[tIdx].f;
      rtFb.innerHTML = '';
    };
    STATIONS.forEach(s => { const o = svg.querySelector('#org-'+s.k); if(!o) return;
      o.style.cursor='pointer'; o.addEventListener('click', ()=>{
        const auf = tippAufgaben[tIdx];
        if(auf && S.res.r9===undefined){
          if(s.k === auf.k){ rtFb.innerHTML = `<div class="fb ok">${auf.ok}</div>`; tIdx++;
            setTimeout(tippZeigen, 1400); }
          else { tFehl++; rtFb.innerHTML = `<div class="fb no">${auf.falsch[s.k] || 'Das ist es nicht. Lies nach, was dort passiert, und tippe noch einmal.'}</div>`; }
        }
        info.classList.remove('hidden');
        info.innerHTML = `<h3>${s.n}</h3><p>${s.t}</p><button class="btn sm ghost" id="pX">Schließen</button>`;
        info.querySelector('#pX').onclick = ()=>info.classList.add('hidden'); }); });
    if(S.res.r9 === undefined) tippZeigen();
    else { rtFrage.innerHTML = '<b>Schon erledigt.</b>'; rtFb.innerHTML = '<div class="fb ok">Die drei Stellen hast du bereits gefunden.</div>'; }
    S.cleanup.push(()=>{ playing=false; cancelAnimationFrame(raf); });
    render();
    el.append(A.h(`<p class="small muted">Lass die Reise einmal ganz durchlaufen, dann geht es weiter. Das dauert bei <b>normal</b> etwa eine halbe Minute.</p>`));
    S.lockNext(true);
}
})();
