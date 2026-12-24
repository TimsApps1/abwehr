/* Nachtdienst – Klassenraum: Anmeldung mit Spitzname, Ergebnisse senden, Klassenrunde */
(function(){
'use strict';
const A = window.ND, NET = window.NachtNet;
A.net = NET;

/* ---------- Zustand ---------- */
const S = A.online = { room:null, name:null, open:null, poll:0, round:null, sent:{} };
A.store.online ??= {};

/* ---------- Anmeldung ---------- */
A.joinDialog = () => {
  const o = A.store.online;
  const m = A.modal(`<h2>Beim Klassenraum anmelden</h2>
    <p>Deine Lehrkraft nennt dir einen <b>Raumcode</b> mit ${NET.codeLen} Ziffern. Dein Spitzname darf frei erfunden sein.
    <b>Bitte keinen echten Namen.</b> Welcher Spitzname zu wem gehört, weiß nur deine Lehrkraft.</p>
    <label for="jN">Dein Spitzname</label>
    <input type="text" id="jN" maxlength="16" autocomplete="off" placeholder="zum Beispiel Nachteule" value="${A.esc(o.name||A.store.nick||'')}">
    <label for="jC">Raumcode</label>
    <input type="text" id="jC" inputmode="numeric" maxlength="${NET.codeLen}" autocomplete="off" placeholder="${'0'.repeat(NET.codeLen)}" value="${A.esc(o.room||'')}">
    <div class="nav"><button class="btn ghost" data-close>Ohne Klassenraum spielen</button><button class="btn" id="jGo">Anmelden</button></div>
    <div id="jFb"></div>
    <p class="small muted" style="margin-top:10px">Ohne Klassenraum funktioniert alles genauso, deine Ergebnisse bleiben dann nur auf diesem iPad.</p>`);
  const fb = m.querySelector('#jFb');
  m.querySelector('#jGo').onclick = () => {
    const name = m.querySelector('#jN').value.replace(/\s+/g,' ').trim().slice(0,16);
    const code = m.querySelector('#jC').value.replace(/\D/g,'');
    if(!name) return fb.innerHTML = '<div class="fb no">Gib dir zuerst einen Spitznamen.</div>';
    if(!/^[A-Za-zÄÖÜäöüß0-9 .\-]{2,16}$/.test(name))
      return fb.innerHTML = '<div class="fb no">Nur Buchstaben, Zahlen und Leerzeichen, mindestens zwei Zeichen.</div>';
    if(A.rude(name))
      return fb.innerHTML = '<div class="fb no">Such dir bitte einen anderen Namen. Deine Lehrkraft sieht diese Liste.</div>';
    if(!NET.okCode(code)) return fb.innerHTML = `<div class="fb no">Der Raumcode hat ${NET.codeLen} Ziffern.</div>`;
    if(/^(.)\1+$/.test(name.replace(/\s/g,''))) return fb.innerHTML = '<div class="fb no">Das ist kein Name. Denk dir einen aus.</div>';
    fb.innerHTML = '<div class="fb info">Verbinde …</div>';
    // Anderer Name oder anderer Raum am selben Gerät: neue Kennung, der alte Eintrag bleibt stehen.
    if(o.room && (o.room!==code || o.name!==name)) NET.forget();
    NET.join().then(()=>NET.getMeta(code)).then(ok => {
      if(!ok){ fb.innerHTML = '<div class="fb no">Diesen Raumcode gibt es nicht. Frag deine Lehrkraft nach dem Code von heute.</div>'; return; }
      if(ok.lock && !(o.room===code && o.name===name)){
        fb.innerHTML = '<div class="fb no">Deine Lehrkraft hat den Raum für neue Anmeldungen geschlossen. Spiel ohne Klassenraum weiter und zeig ihr am Ende den Code.</div>'; return; }
      o.room = code; o.name = name; A.store.nick = name; A.save();
      S.room = code; S.name = name;
      fb.innerHTML = '<div class="fb ok">Angemeldet. Viel Erfolg im Nachtdienst.</div>';
      A.push().catch(()=>{});
      A.startPoll();
      setTimeout(()=>{ m.remove(); A.route(); }, 700);
    }, e => {
      fb.innerHTML = `<div class="fb no">${e.code==='OFFLINE'
        ? 'Keine Verbindung. Prüf das WLAN. Du kannst auch ohne Klassenraum weiterspielen.'
        : 'Die Anmeldung hat nicht geklappt. Versuch es noch einmal oder spiel ohne Klassenraum.'}</div>`;
    });
  };
  m.querySelector('#jC').onkeydown = e => e.key==='Enter' && m.querySelector('#jGo').click();
};

A.leaveRoom = () => { A.store.online = {}; S.room=null; S.name=null; S.open=null; NET.forget(); A.save(); clearInterval(S.poll); A.route(); };

/* ---------- Ergebnisse senden ---------- */
A.push = () => {
  if(!S.room || !S.name) return Promise.resolve();
  const rooms = A.store.rooms || {};
  let stars = 0, score = 0, n = 0;
  const res = {};
  const vs = {};
  A.rooms.forEach(r => { const e = rooms[r.id]; if(!e) return;
    stars += e.stars||0; score += e.p||0; n++;
    if(e.tasks) res[r.no] = e.tasks;
    const mehr = Math.max(0, ...Object.values(e.versuche || {}));
    if(mehr > 1) vs[r.no] = mehr; });
  return NET.putPlayer(S.room, {
    name: S.name.slice(0,16),
    score: Math.min(score, 100000),
    a: n, st: stars, lv: 0, t: Date.now(),
    res: res,
    vs: vs,
    r: S.roundAnswer || null
  });
};

/* ---------- Was die Lehrkraft freigeschaltet hat + Klassenrunde ---------- */
A.startPoll = () => {
  clearInterval(S.poll);
  if(!S.room) return;
  const tick = () => NET.getMeta(S.room).then(m => {
    if(!m) return;
    const before = JSON.stringify(S.open);
    S.open = m.open || {};
    A.releaseSpiegel();
    if(JSON.stringify(S.open) !== before && location.hash.slice(1)==='start') A.hub();
    const r = m.r || null;
    const changed = JSON.stringify(r) !== JSON.stringify(S.round);
    S.round = r;
    if(changed) A.Round.show();
  }, ()=>{});
  tick();
  S.poll = setInterval(tick, 4000);
};

/* ---------- Klassenrunde: alle beantworten gleichzeitig dieselbe Frage ---------- */
A.Round = {
  show(){
    const r = S.round;
    const old = document.getElementById('roundBar');
    if(!r || r.st==='end'){ old && old.remove(); S.roundAnswer = null; return; }
    if(old) old.remove();
    const bar = A.h(`<div id="roundBar" style="position:fixed;inset:auto 0 0 0;z-index:40;background:var(--red);padding:12px 16px;padding-bottom:max(12px,env(safe-area-inset-bottom));box-shadow:0 -8px 24px rgba(0,0,0,.35)">
      <div style="max-width:900px;margin:auto">
        <div class="row" style="justify-content:space-between"><b>Klassenrunde</b>
          <button class="btn ghost sm" id="rOpen">anzeigen</button></div></div></div>`);
    document.body.append(bar);
    bar.querySelector('#rOpen').onclick = () => A.Round.open();
    A.Round.open();
  },
  open(){
    const r = S.round; if(!r) return;
    document.querySelectorAll('.modal[data-round]').forEach(m=>m.remove());
    if(r.st==='a'){
      const mine = S.roundAnswer && S.roundAnswer.id===r.id ? S.roundAnswer.k : null;
      const m = A.modal(`<span class="badge">Klassenrunde · Frage ${(r.k|0)+1}</span>
        <h2 style="margin-top:10px">${A.esc(r.q||'')}</h2>
        <div class="fb ${mine===r.w?'ok':mine==null?'info':'no'}">
          <b>Richtig ist: ${A.esc((r.o||[])[r.w]||'')}</b>${r.l?'<br>'+A.esc(r.l):''}
          ${mine==null?'<br><span class="small">Du hast nicht geantwortet.</span>':mine===r.w?'<br><span class="small">Deine Antwort war richtig.</span>':'<br><span class="small">Deine Antwort war: '+A.esc((r.o||[])[mine]||'')+'</span>'}
        </div>
        <div class="nav"><span></span><button class="btn" data-close>Weiter</button></div>`);
      m.dataset.round = 1;
      return;
    }
    const m = A.modal(`<span class="badge">Klassenrunde · Frage ${(r.k|0)+1}</span>
      <h2 style="margin-top:10px">${A.esc(r.q||'')}</h2>
      <div class="opts col" id="rOpts">${(r.o||[]).map((o,i)=>`<button class="chip" data-r="${i}">${A.esc(o)}</button>`).join('')}</div>
      <p class="small muted" id="rNote">Antworte, solange die Lehrkraft die Frage offen hat.</p>`);
    m.dataset.round = 1;
    const sel = S.roundAnswer && S.roundAnswer.id===r.id ? S.roundAnswer.k : null;
    m.querySelectorAll('[data-r]').forEach(b => {
      if(+b.dataset.r===sel) b.classList.add('on');
      b.onclick = () => {
        m.querySelectorAll('[data-r]').forEach(x=>x.classList.remove('on'));
        b.classList.add('on');
        S.roundAnswer = {id:r.id, k:+b.dataset.r, t:Date.now()};
        m.querySelector('#rNote').innerHTML = '<b>Antwort abgeschickt.</b> Du kannst sie noch ändern, solange die Frage offen ist.';
        A.push().catch(()=>{});
      };
    });
  }
};

/* ---------- Raumcode aus dem Anmeldelink (?r=1234567) ---------- */
(function(){
  const m = /[?&]r=(\d{7})/.exec(location.search);
  if(m) A.store.online.room = m[1];
})();

/* ---------- Start: Anmeldung wiederherstellen ---------- */
const o = A.store.online;
if(NET.on && o.room && o.name){ S.room = o.room; S.name = o.name;
  NET.join().then(()=>A.startPoll(), ()=>{}); }
else if(NET.on && o.room && !o.name){ setTimeout(()=>A.joinDialog(), 400); }

/* ---------- In die Startseite einhängen ---------- */
const hub = A.hub;
A.hub = function(){
  hub.apply(this, arguments);
  const who = A.$('.top .who');
  if(who) who.textContent = S.room ? S.name : A.who();
  const card = A.$('.card-id');
  if(!card) return;
  if(!NET.on){ return; }
  const row = A.h(`<div class="row" style="margin-top:12px">
    ${S.room
      ? `<span class="badge">Klassenraum ${A.esc(S.room)} · ${A.esc(S.name)}</span><button class="btn ghost sm" id="oLeave">abmelden</button>`
      : `<button class="btn mint sm" id="oJoin">Beim Klassenraum anmelden</button><span class="small" style="color:var(--dim)">für Saison und Klassenrunde</span>`}
  </div>`);
  card.after(row);
  const j = A.$('#oJoin'); j && (j.onclick = A.joinDialog);
  const l = A.$('#oLeave'); l && (l.onclick = () => {
    const m = A.modal(`<h3>Vom Klassenraum abmelden?</h3><p>Dein Eintrag bleibt bei deiner Lehrkraft stehen. Auf diesem iPad kann sich danach jemand anderes anmelden.</p>
      <div class="nav"><button class="btn ghost" data-close>Abbrechen</button><button class="btn" id="lGo">Abmelden</button></div>`);
    m.querySelector('#lGo').onclick = () => { m.remove(); A.leaveRoom(); };
  });
};

/* ---------- Freischaltung über den Klassenraum ---------- */
const openParts = A.openParts;
A.openParts = r => {
  if(S.room && S.open && Object.keys(S.open).length){
    const v = S.open[r.id];
    return v===true ? 2 : (A.clamp(+v||0, 0, 2) || (r.free?2:0));
  }
  return openParts(r);
};
A.isOpen = r => A.openParts(r) > 0;

/* Der Notenmassstab liest A.store.release. Vorher wirkte die Freigabe aus dem
   Klassenraum nur im Spiel, und auf dem Lehrergeraet blieb als Maximum Teil 1
   stehen - genau das, was die Anleitung anders versprochen hat. */
A.releaseSpiegel = () => {
  if(!(S.room && S.open && Object.keys(S.open).length)) return;
  const rel = A.store.release ??= {};
  let aenderung = false;
  A.rooms.forEach(r => { const v = A.openParts(r);
    if(rel[r.id] !== v){ rel[r.id] = v; aenderung = true; } });
  if(aenderung) A.save();
};

/* ---------- Nach jeder Station senden ---------- */
A.afterFinish = (Se, el) => {
  const room = Se.def;
  const st = A.store.rooms[room.id] ??= {};
  st.tasks = room.tasks.map((t,i) => Math.max(st.tasks?.[i]||0, Se.res[t.id]||0));
  A.save();
  if(!S.room) return;
  const box = A.h(`<div class="fb info" id="oPush">Ergebnis wird an den Klassenraum geschickt …</div>`);
  const code = el.querySelector('.code');
  if(code) code.after(box); else el.append(box);
  A.push().then(
    ()=>{ box.className='fb ok'; box.innerHTML = `<b>Im Klassenraum gespeichert.</b> Deine Lehrkraft sieht dein Ergebnis unter <b>${A.esc(S.name)}</b>. Den Code oben brauchst du dann nicht.`; },
    e =>{ box.className='fb no'; box.innerHTML = e.code==='OFFLINE'
      ? 'Keine Verbindung zum Klassenraum. <b>Zeig deiner Lehrkraft den Code oben</b>, dann geht nichts verloren.'
      : 'Das Senden hat nicht geklappt. <b>Zeig deiner Lehrkraft den Code oben.</b>'; });
};
})();
