/* Nachtdienst – zwei Dinge, die sofort losgehen:
   die Notdienst-Minute (kurze Runde, Bestmarke, nochmal) und das Probierlabor (ausprobieren ohne Punkte). */
(function(){
'use strict';
const A = window.ND;

/* ===================== Notdienst-Minute ===================== */
A.Minute = {
  open(){
    window.scrollTo(0,0);
    const best = A.store.minuteBest|0, runs = A.store.minuteRuns|0;
    A.app().innerHTML = `
      <header class="top"><button class="btn ghost sm" id="mBack">‹ Apotheke</button><span class="title">Notdienst-Minute</span>
        <span class="who">${A.esc(A.online?.room ? A.online.name : A.who())}</span></header>
      <div class="wrap narrow">
        <div class="mhero">
          <div class="mbig">60</div>
          <h1 style="margin:6px 0 2px">Eine Minute Nachtdienst</h1>
          <p class="lead">So viele Fälle wie möglich. Richtig bringt Punkte, jede richtige in Folge mehr. Falsch kostet drei Sekunden.</p>
          <button class="btn big" id="mGo">Los</button>
          <p class="small" style="color:var(--dim);margin-top:14px">
            ${best ? `Deine Bestmarke: <b style="color:var(--gold)">${best}</b> aus ${runs} ${runs===1?'Runde':'Runden'}.` : 'Noch keine Bestmarke. Die erste Runde setzt sie.'}</p>
        </div>
      </div>`;
    A.$('#mBack').onclick = () => A.go('start');
    A.$('#mGo').onclick = () => A.Minute.run();
  },

  run(){
    /* Nur Fragen aus Naechten, die schon gespielt wurden. Vorher zog die
       Minute aus allen sechzehn Naechten - in der zweiten Stunde waren neun
       von zehn Fragen aus Stoff, den niemand haben konnte. */
    const offen = A.rooms.filter(r => A.store.rooms[r.id]?.stars > 0 && typeof r.lesson === 'number').map(r => r.lesson);
    const gefiltert = offen.length ? A.POOL.filter(q => offen.includes(q.l)) : A.POOL.filter(q => q.l <= 3);
    const pool = A.shuffle(gefiltert.length >= 8 ? gefiltert : A.POOL);
    let i = 0, score = 0, streak = 0, best = 0, right = 0, wrong = [];
    let end = performance.now() + 60000, tick = 0, done = false;

    A.app().innerHTML = `
      <header class="top"><button class="btn ghost sm" id="mQuit">‹ Abbrechen</button>
        <span class="title">Notdienst-Minute</span><span class="who">${A.esc(A.who())}</span></header>
      <div class="mplay umgedreht">
        <div class="mtop"><div class="mtime"><i id="mBar"></i></div>
          <div class="row" style="justify-content:space-between;padding:6px 2px">
            <span class="small" id="mSec">60 s</span>
            <span><b id="mScore" style="font-size:22px">0</b> <span class="small" style="color:var(--dim)">Punkte</span></span>
            <span class="small" id="mStreak"></span></div></div>
        <div id="mQ"></div>
      </div>`;
    const bar = A.$('#mBar'), sec = A.$('#mSec'), sc = A.$('#mScore'), st = A.$('#mStreak'), box = A.$('#mQ');
    /* Vorher gab es 60 Sekunden lang keinen Ausgang - wer versehentlich
       startete, musste die Minute absitzen. */
    A.$('#mQuit').onclick = () => { done = true; A.go('start'); };

    const next = () => {
      if(done) return;
      const q = pool[i++ % pool.length];
      const order = A.shuffle(q.o.map((txt,k)=>({txt, ok:k===0})));
      box.innerHTML = `<div class="mcard"><h2>${A.esc(q.q)}</h2>
        <div class="opts col">${order.map((o,k)=>`<button class="chip" data-m="${k}">${A.esc(o.txt)}</button>`).join('')}</div>
        <div id="mFb"></div></div>`;
      box.querySelectorAll('[data-m]').forEach(b => b.onclick = () => {
        if(done) return;
        const ok = order[+b.dataset.m].ok;
        box.querySelectorAll('[data-m]').forEach(x => { x.disabled = true;
          if(order[+x.dataset.m].ok) x.classList.add('right'); });
        if(ok){ streak++; best = Math.max(best, streak); right++;
          const p = streak<3 ? 1 : streak<6 ? 2 : 3;
          score += p; sc.textContent = score;
          A.$('#mFb').innerHTML = `<div class="fb ok"><b>+${p}</b> ${A.esc(q.w||'')}</div>`;
          A.ton.plus();
        } else { streak = 0; b.classList.add('wrong'); end -= 3000; wrong.push(q);
          A.$('#mFb').innerHTML = `<div class="fb no"><b>−3 Sekunden.</b> ${A.esc(q.w||'')}</div>`;
          A.ton.schlecht();
        }
        st.textContent = streak>=2 ? streak + ' in Folge' : '';
        /* Bei zehn bis vierzehn Fragen gingen vorher 10 bis 20 Sekunden der
           Minute fuer feste Pausen drauf. */
        setTimeout(next, ok ? 450 : 900);
      });
    };

    const loop = () => {
      if(done) return;
      const left = Math.max(0, end - performance.now());
      bar.style.width = (left/60000*100) + '%';
      const s = Math.ceil(left/1000);
      if(s !== tick){ tick = s; sec.textContent = s + ' s'; bar.classList.toggle('low', s<=10); }
      if(left<=0) return A.Minute.finish({score, right, best, wrong});
      requestAnimationFrame(loop);
    };
    A.current = {cleanup:[()=>{done=true;}]};
    next(); loop();
  },

  finish({score, right, best, wrong}){
    const prev = A.store.minuteBest|0;
    const neu = score > prev;
    A.store.minuteBest = Math.max(prev, score);
    A.store.minuteRuns = (A.store.minuteRuns|0) + 1;
    A.save();
    if(A.online?.room) A.push().catch(()=>{});
    A.app().innerHTML = `
      <div class="wrap narrow">
        <div class="mhero">
          ${neu ? `<span class="badge gold">Neue Bestmarke</span>` : ''}
          <div class="mbig">${score}</div>
          <p class="lead">${right} ${right===1?'Fall':'Fälle'} richtig, längste Serie ${best}.
            ${neu ? 'Besser als alles, was du vorher hattest.' : `Deine Bestmarke steht bei ${A.store.minuteBest}.`}</p>
          <div class="row" style="justify-content:center"><button class="btn big" id="mAgain">Nochmal</button>
            <button class="btn ghost" id="mOut">Zur Apotheke</button></div>
        </div>
        ${wrong.length ? `<div class="panel" style="margin-top:18px"><h3>Das lief schief</h3>
          ${wrong.slice(0,5).map(q=>`<div style="margin-bottom:12px"><b>${A.esc(q.q)}</b><br>
            <span style="color:var(--mint)">${A.esc(q.o[0])}</span><br>
            <span class="small muted">${A.esc(q.w||'')}</span></div>`).join('')}
          <p class="small muted">Wer ${Math.min(5,wrong.length)===1?'die hier':`diese ${Math.min(5,wrong.length)}`} kennt, kommt beim nächsten Mal weiter.</p></div>` : ''}
      </div>`;
    A.$('#mAgain').onclick = () => A.Minute.run();
    A.$('#mOut').onclick = () => A.go('start');
  }
};

/* ===================== Probierlabor ===================== */
/* Ausprobieren ohne Punkte, ohne Mengenangaben. Der Körper zeigt die Folge. */
A.Labor = {
  open(){
    window.scrollTo(0,0);
    const st = A.store.labor ??= {form:'saft', drink:'wasser', doses:1};
    A.app().innerHTML = `
      <header class="top"><button class="btn ghost sm" id="lBack">‹ Apotheke</button><span class="title">Probierlabor</span>
        <span class="who">keine Punkte</span></header>
      <div class="wrap">
        <p class="lead" style="max-width:46em">Hier zählt nichts. Probier aus, was du willst, und schau, was der Körper daraus macht.</p>
        <div class="labgrid">
          <div class="panel">
            <h3>Was gibst du?</h3>
            <div class="opts" id="lForm">${Object.entries(A.FORMS).filter(([k])=>k!=='zerkaut')
              .map(([k,f])=>`<button class="chip ${st.form===k?'on':''}" data-f="${k}">${A.esc(f.name)}</button>`).join('')}</div>

            <h3 style="margin-top:16px">Wie oft?</h3>
            <div class="opts" id="lDose">${[1,2,3,4].map(n=>`<button class="chip ${st.doses===n?'on':''}" data-d="${n}">${n===1?'einmal':n+'-mal kurz hintereinander'}</button>`).join('')}</div>

            <h3 style="margin-top:16px">Womit?</h3>
            <div class="opts" id="lDrink">${[['wasser','Wasser'],['milch','ein Glas Milch'],['grape','Grapefruitsaft']]
              .map(([k,n])=>`<button class="chip ${st.drink===k?'on':''}" data-k="${k}">${n}</button>`).join('')}</div>

            <div id="lSay" style="margin-top:18px"></div>
          </div>
          <div class="panel" style="background:var(--night2);color:#e9edf5">
            <svg class="curve" id="lCv" style="height:210px"></svg>
            <div id="lBody"></div>
            <div class="simbar" style="margin-top:10px">
              <button class="btn sm" id="lPlay">▶ Start</button>
              <span class="clock" id="lClock">0,0 h</span>
              <button class="btn ghost sm" id="lReset">Anfang</button>
            </div>
            <input type="range" id="lScrub" min="0" max="800" value="0" step="1" aria-label="Zeit">
            <div id="lFig"></div>
          </div>
        </div>
        <p class="small" style="color:var(--dim);margin-top:18px">Das Labor rechnet mit Anteilen einer Gabe, nicht mit Milligramm.
        Wie viel ein Mensch wirklich nehmen darf, steht im Beipackzettel, und im Zweifel entscheidet der Arzt oder die Ärztin.
        Im Notfall: Giftnotruf Bonn 0228 19240, nachts 116 117, bei Atemnot oder Krampf 112.</p>
      </div>`;
    A.$('#lBack').onclick = () => A.go('start');
    const re = () => A.Labor.draw();
    A.$$('#lForm [data-f]').forEach(b => b.onclick = () => { st.form = b.dataset.f; A.save(); A.Labor.open(); });
    A.$$('#lDose [data-d]').forEach(b => b.onclick = () => { st.doses = +b.dataset.d; A.save(); A.Labor.open(); });
    A.$$('#lDrink [data-k]').forEach(b => b.onclick = () => { st.drink = b.dataset.k; A.save(); A.Labor.open(); });
    re();
  },

  draw(){
    const st = A.store.labor;
    const opt = {form:st.form, milk:st.drink==='milch', grape:st.drink==='grape'};
    const doses = Array.from({length:st.doses}, (_,k) => Object.assign({t0:k*0.75}, opt));
    const plan = A.plan(doses);
    const svg = A.$('#lCv');
    const c = new A.Curve(svg, {tmax:12, zones:true});
    A.current = {cleanup:[()=>c.destroy()]};
    c.set([{fn:t=>plan(t).B, color:'#ffcf3f', w:4, label:'im Blut'}]);

    /* höchster Punkt und wie lange im Wirkbereich */
    let peak=0, tp=0, inZone=0;
    for(let t=0; t<=12; t+=0.02){ const b=plan(t).B;
      if(b>peak){ peak=b; tp=t; }
      if(b>=A.ZONE.low && b<=A.ZONE.high) inZone += 0.02; }

    const zu = peak > A.ZONE.high;
    const zuwenig = peak < A.ZONE.low;
    A.$('#lBody').innerHTML = `<div class="row" style="justify-content:space-between;margin-top:10px">
      <span class="small">höchster Stand nach <b>${tp.toFixed(1).replace('.',',')} h</b></span>
      <span class="small">im Wirkbereich <b>${inZone.toFixed(1).replace('.',',')} h</b></span></div>`;

    /* Körper dazu: die Punktwolke über die Zeit */
    const fig = A.$('#lFig');
    fig.innerHTML = A.bodySVG();
    const bsvg = fig.querySelector('svg');
    const scrub = A.$('#lScrub'), clock = A.$('#lClock'), play = A.$('#lPlay');
    let lt = 0, running = false, raf = 0, last = 0, phase = 0;
    const show = () => { A.paintDots(bsvg, plan(lt), phase);
      clock.textContent = lt.toFixed(1).replace('.',',') + ' h';
      scrub.value = Math.round(lt/12*800);
      c.now = lt; c.draw(); };
    const stop = () => { running=false; cancelAnimationFrame(raf); play.textContent = lt>=12?'▶ Noch einmal':'▶ Weiter'; };
    const step = ts => { if(!running) return; const dt=(ts-last)/1000; last=ts; phase+=dt;
      lt = Math.min(12, lt + dt*0.9); show();
      if(lt>=12) return stop(); raf = requestAnimationFrame(step); };
    play.onclick = () => { if(running) return stop(); if(lt>=12) lt=0; running=true; last=performance.now();
      play.textContent='⏸ Pause'; raf=requestAnimationFrame(step); };
    A.$('#lReset').onclick = () => { stop(); lt=0; show(); };
    scrub.oninput = () => { stop(); lt = scrub.value/800*12; show(); };
    A.current.cleanup.push(()=>{ running=false; cancelAnimationFrame(raf); });
    show();

    const say = A.$('#lSay');
    let txt, cls;
    /* Eine einzelne, korrekte Gabe in die Vene liegt rechnerisch ueber dem
       Wirkbereich, weil der ganze Stoff auf einen Schlag im Blut ist. Das ist
       keine Ueberdosis, und so darf es auch nicht dastehen. */
    if(st.form === 'spritze' && st.doses <= 1){ cls='info'; txt = `<b>Alles auf einmal im Blut.</b> Bei einer Spritze in die Vene gibt es keinen Anstieg — die Spitze steht sofort da und ist höher als bei jeder geschluckten Form. Dieselbe Menge, nur anders verteilt. Deshalb legt bei Spritzen immer jemand mit Ausbildung die Menge fest.`; }
    else if(zu){ cls='no'; txt = `<b>Über dem Wirkbereich.</b> Mehr Wirkstoff heißt ab hier nicht mehr Wirkung, sondern mehr Nebenwirkung.
      Die Leber kommt mit dem Abbau nicht hinterher, und das Zeug bleibt länger im Körper. Genau deshalb steht im Beipackzettel ein Abstand zwischen zwei Gaben.`; }
    else if(zuwenig){ cls='info'; txt = `<b>Unter dem Wirkbereich.</b> Da kommt zu wenig oben an. Das Fieber würde kaum sinken.`; }
    else { cls='ok'; txt = `<b>Im grünen Bereich.</b> Genug, damit es wirkt, und wenig genug, dass der Körper gut damit fertig wird.`; }

    /* Ein Getraenk wirkt nur, wo der Wirkstoff auch durch Darm und Leber geht.
       Vorher stand der Milch-Satz auch beim Zaepfchen und bei der Spritze, wo
       sich an der Kurve gar nichts aendert - Text gegen Bild, ausgerechnet im
       Teil zum freien Ausprobieren. */
    const oral = !(st.form === 'zaepf' || st.form === 'spritze');
    const extra = !oral && st.drink !== 'wasser'
      ? 'Hier macht das Getränk nichts — der Wirkstoff kommt gar nicht erst durch Darm und Leber. Überleg, warum.'
      : {
      milch:'Die Milch hält einen Teil des Wirkstoffs im Darm fest, es kommt weniger an.',
      grape:'Der Grapefruitsaft hemmt das Enzym, das beim ersten Durchgang abbaut. Dieselbe Gabe steigt dadurch höher.',
      wasser:''
    }[st.drink];
    const formTxt = {
      zaepf:'Beim Zäpfchen geht ein Teil am Umweg über die Leber vorbei.',
      spritze:'Die Spritze beginnt direkt im Blut, deshalb gibt es keinen Anstieg, sondern gleich die Spitze.',
      huelle:'Die Schutzhülle öffnet sich erst im Darm, deshalb passiert am Anfang lange nichts.',
      brause:'Gelöst ist schon halb aufgenommen, darum geht es schnell.'
    }[st.form] || '';

    say.innerHTML = `<div class="fb ${cls}">${txt}</div>
      ${extra?`<p class="small" style="margin-top:8px">${extra}</p>`:''}
      ${formTxt?`<p class="small" style="margin-top:4px">${formTxt}</p>`:''}`;
  }
};

/* ---------- einhängen ---------- */
const route = A.route;
A.route = function(){
  const h = location.hash.slice(1);
  if(h==='minute') return A.Minute.open();
  if(h==='labor')  return A.Labor.open();
  return route.apply(this, arguments);
};

const hub = A.hub;
A.hub = function(){
  hub.apply(this, arguments);
  const row = A.$('.hero .row');
  if(!row) return;
  row.insertAdjacentHTML('beforeend',
    `<button class="btn ghost" id="bMinute">Notdienst-Minute${A.store.minuteBest?` · Bestmarke ${A.store.minuteBest}`:''}</button>`);
  A.$('#bMinute').onclick = () => A.go('minute');
  const sec = A.$('.section-h');
  if(sec) sec.insertAdjacentElement('beforebegin', A.h(
    `<div class="twocards">
      <button class="pcard" data-p="minute"><b>Notdienst-Minute</b><span>Eine Minute, so viele Fälle wie möglich. Bestmarke schlagen.</span></button>
      <button class="pcard" data-p="labor"><b>Probierlabor</b><span>Ausprobieren, was passiert. Keine Punkte, keine Note.</span></button>
    </div>`));
  A.$$('[data-p]').forEach(b => b.onclick = () => A.go(b.dataset.p));
};
})();
