/* Nachtdienst – Lehrerbereich, Reiter „Klassenraum online":
   anmelden, Raum anlegen, Stationen freigeben, Stand der Klasse, Klassenrunde stellen. */
(function(){
'use strict';
const A = window.ND, NET = window.NachtNet, T = A.Teacher;
const O = T.o = { code:null, data:null, poll:0, sel:{}, round:null, qi:0 };

const esc = A.esc;
const joinUrl = code => location.href.replace(/[?#].*$/,'') + '?r=' + code;

/* ---------- Rahmen ---------- */
T.vOnline = (el) => {
  clearInterval(O.poll);
  if(!NET.on) return el.innerHTML = `<div class="fb no"><b>Der Klassenraum ist nicht eingerichtet.</b> In der Datei <b>js/config.js</b> fehlen Datenbank-Adresse und Schlüssel.</div>`;
  if(!NET.loggedIn()) return vLogin(el);
  if(!O.code) return vRooms(el);
  vRoom(el);
};

/* ---------- Anmeldung ---------- */
function vLogin(el){
  el.innerHTML = `<div class="panel">
    <h3>Anmelden</h3>
    <p>Mit demselben Konto wie bei der Atomschmiede. Die Anmeldung bleibt auf diesem Gerät gespeichert, bis du dich abmeldest.</p>
    <label for="lE">E-Mail</label><input type="email" id="lE" autocomplete="username" inputmode="email">
    <label for="lP">Passwort</label><input type="password" id="lP" autocomplete="current-password">
    <div class="nav"><span></span><button class="btn" id="lGo">Anmelden</button></div>
    <div id="lFb"></div>
    <p class="small muted" style="margin-top:12px">Nur du kannst die Liste lesen und Räume öffnen. Die Geräte der Kinder dürfen ausschließlich ihren eigenen Eintrag schreiben.</p>
  </div>`;
  const fb = el.querySelector('#lFb');
  const go = () => {
    const e = el.querySelector('#lE').value.trim(), p = el.querySelector('#lP').value;
    if(!e || !p) return fb.innerHTML = '<div class="fb no">E-Mail und Passwort eingeben.</div>';
    fb.innerHTML = '<div class="fb info">Melde an …</div>';
    NET.login(e,p).then(()=>T.open('online'), err => {
      fb.innerHTML = `<div class="fb no">${err.code==='OFFLINE' ? 'Keine Verbindung. Prüf das WLAN.'
        : /PASSWORD|EMAIL|CREDENTIAL/i.test(err.message||'') ? 'E-Mail oder Passwort stimmen nicht.'
        : 'Die Anmeldung hat nicht geklappt.'}</div>`;
    });
  };
  el.querySelector('#lGo').onclick = go;
  el.querySelector('#lP').onkeydown = ev => ev.key==='Enter' && go();
}

/* ---------- Raumliste ---------- */
function vRooms(el){
  el.innerHTML = `<div class="panel"><h3>Räume</h3><p class="small muted">Lade …</p></div>`;
  NET.listRooms().then(list => {
    el.innerHTML = `<div class="panel">
      <div class="row" style="justify-content:space-between"><h3 style="margin:0">Deine Räume</h3>
        <button class="btn ghost sm" id="oOut">abmelden</button></div>
      ${list.length ? `<div class="lst">${list.map(c=>`<div class="row" style="justify-content:space-between">
          <b style="font-size:20px;letter-spacing:.08em">${esc(c)}</b>
          <span><button class="btn sm" data-open="${esc(c)}">öffnen</button>
          <button class="btn ghost sm" data-del="${esc(c)}">löschen</button></span></div>`).join('')}</div>`
        : `<p class="muted">Noch kein Raum. Leg für die Lerngruppe einen an, der kann die ganze Reihe über stehen bleiben.</p>`}
      <div class="nav" style="margin-top:16px"><span></span><button class="btn mint" id="oNew">Neuen Raum anlegen</button></div>
    </div>`;
    el.querySelector('#oOut').onclick = () => { NET.logout(); T.open('online'); };
    el.querySelector('#oNew').onclick = () => newRoom(list);
    el.querySelectorAll('[data-open]').forEach(b => b.onclick = () => { O.code = b.dataset.open; T.open('online'); });
    el.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
      const c = b.dataset.del;
      const m = A.modal(`<h3>Raum ${esc(c)} löschen?</h3><p>Der Raum und alle Einträge darin werden gelöscht. Deine Noten auf diesem Gerät bleiben, die stehen woanders.</p>
        <div class="nav"><button class="btn ghost" data-close>Abbrechen</button><button class="btn" id="dGo">Löschen</button></div>`);
      m.querySelector('#dGo').onclick = () => { m.remove(); NET.closeRoom(c).then(()=>T.open('online'), ()=>T.open('online')); };
    });
  }, err => {
    el.innerHTML = `<div class="fb no">${err.code==='OFFLINE' ? 'Keine Verbindung zum Klassenraum.' : 'Zugriff verweigert. Melde dich neu an.'}</div>
      <p><button class="btn ghost sm" id="oOut">abmelden</button></p>`;
    el.querySelector('#oOut').onclick = () => { NET.logout(); T.open('online'); };
  });
}

function newRoom(list){
  let code; do { code = String(Math.floor(1e6 + Math.random()*9e6)); } while(list.indexOf(code)>=0);
  const m = A.modal(`<h2>Neuer Raum</h2>
    <p>Der Code ist siebenstellig, damit er sich nicht mit den Räumen deiner anderen Apps überschneidet.</p>
    <div class="code" style="font-size:30px">${esc(code)}</div>
    <label for="nK" style="display:block;margin-top:12px">Lerngruppe (nur für dich, erscheint nicht bei den Kindern)</label>
    <input type="text" id="nK" maxlength="24" value="${esc(A.store.teacher?.name||'WP NW 9')}">
    <div class="nav"><button class="btn ghost" data-close>Abbrechen</button><button class="btn" id="nGo">Anlegen</button></div><div id="nFb"></div>`);
  m.querySelector('#nGo').onclick = () => {
    m.querySelector('#nFb').innerHTML = '<div class="fb info">Lege an …</div>';
    NET.createRoom(code, m.querySelector('#nK').value.trim()).then(()=>{ m.remove(); O.code = code; T.open('online'); },
      ()=> m.querySelector('#nFb').innerHTML = '<div class="fb no">Das hat nicht geklappt. Prüf die Verbindung.</div>');
  };
}

/* ---------- ein Raum ---------- */
function vRoom(el){
  el.innerHTML = `<div class="row" style="justify-content:space-between;margin-bottom:14px">
      <div><span class="badge">Raum</span> <b style="font-size:26px;letter-spacing:.1em">${esc(O.code)}</b></div>
      <div><button class="btn ghost sm" id="oQR">Anmeldeschild</button> <button class="btn ghost sm" id="oBack">andere Räume</button></div>
    </div>
    <div class="otabs tabs">${[['live','Wer ist da'],['frei','Stationen freigeben'],['runde','Klassenrunde']]
      .map(([k,n])=>`<button class="chip ${(O.t||'live')===k?'on':''}" data-ot="${k}">${n}</button>`).join('')}</div>
    <div id="oBody"><p class="muted small">Lade …</p></div>`;
  el.querySelector('#oBack').onclick = () => { O.code=null; clearInterval(O.poll); T.open('online'); };
  el.querySelector('#oQR').onclick = () => showQR();
  el.querySelectorAll('[data-ot]').forEach(b => b.onclick = () => { O.t = b.dataset.ot; T.open('online'); });
  const body = el.querySelector('#oBody');
  const draw = () => ({live:vLive, frei:vFrei, runde:vRunde})[O.t||'live'](body);
  clearInterval(O.poll);
  const load = () => NET.getRoom(O.code).then(d => { O.data = d || {}; O.round = (d.meta||{}).r || null; draw(); },
    err => body.innerHTML = `<div class="fb no">${err.code==='OFFLINE'?'Keine Verbindung.':'Zugriff verweigert.'}</div>`);
  load();
  O.poll = setInterval(() => { if(A.Teacher.tab==='online' && O.code) load(); else clearInterval(O.poll); }, 5000);
}

function showQR(){
  const url = joinUrl(O.code);
  const m = A.modal(`<h2 style="text-align:center">Anmeldung</h2>
    <p style="text-align:center">Raumcode</p>
    <div class="code" style="font-size:46px;text-align:center">${esc(O.code)}</div>
    <div class="row" style="justify-content:center;margin:16px 0"><canvas id="tq" width="260" height="260" style="background:#fff;border-radius:14px;padding:10px"></canvas></div>
    <p class="small muted" style="text-align:center">Zeig diese Seite über den Beamer. Die Kinder scannen den Code mit der Kamera oder tippen die sieben Ziffern in der App ein.</p>
    <div class="nav"><span></span><button class="btn" data-close>Schließen</button></div>`, true);
  try{ A.QR.draw(m.querySelector('#tq'), url.toUpperCase()); }
  catch(e){ m.querySelector('#tq').replaceWith(A.h(`<p class="small">${esc(url)}</p>`)); }
}

/* ---------- Wer ist da ---------- */
function vLive(body){
  /* Nach Namen sortiert, nicht nach Punkten: diese Ansicht haengt am Beamer
     und soll niemanden vor der Klasse auf den letzten Platz setzen. */
  const pl = NET.rank((O.data||{}).players).slice()
    .sort((a,b)=>String(a.name).localeCompare(String(b.name),'de'));
  const stations = A.rooms.length;
  const meta = (O.data||{}).meta || {};
  /* Teamziel: was die Klasse zusammen geschafft hat */
  const stTotal = pl.reduce((s,p)=>s+p.st,0);
  /* Fest an der Zahl der Stationen, nicht an der Zahl der Angemeldeten:
     sonst sinkt das Ziel, wenn jemand nicht mitmacht. */
  const stZiel = Math.max(3, (meta.ziel|0) || pl.length*3);
  const pct = Math.min(100, Math.round(stTotal/stZiel*100));
  body.innerHTML = `${pl.length ? `<div class="panel" style="margin-bottom:14px">
      <div class="row" style="justify-content:space-between"><h3 style="margin:0">Die Klasse zusammen</h3>
        <b style="font-size:22px">${stTotal} ★</b></div>
      <div class="bar" style="height:20px;margin-top:8px"><i style="width:${pct}%"></i></div>
      <p class="small muted">Ziel für heute: ${stZiel} Sterne.
      ${pct>=100?'<b>Geschafft.</b>':`Es fehlen noch ${stZiel-stTotal}.`}
      Hier sieht jeder, dass es auf alle ankommt.</p>
      <p><button class="chip sm ${A.beamerAn()?'on':''}" id="oBeam">${A.beamerAn()?'Namen sind ausgeblendet — für mich anzeigen':'Für den Beamer: Namen ausblenden'}</button></p>
    </div>` : ''}
  ${A.beamerAn() ? `<div class="panel"><h3 style="margin-top:0">${pl.length} angemeldet</h3>
    <p class="small muted">Wer wie weit ist, steht nur im Lehrerbereich. Am Beamer sieht die Klasse nur das gemeinsame Ziel.</p></div>` : `
  <div class="panel">
    <div class="row" style="justify-content:space-between"><h3 style="margin:0">${pl.length} angemeldet</h3>
      <span><button class="chip sm ${meta.lock?'on':''}" id="oLock">${meta.lock?'keine neuen Anmeldungen':'Anmeldung offen'}</button>
      ${pl.length?`<button class="btn ghost sm" id="oClr">Liste leeren</button>`:''}</span></div>
    ${pl.length ? `<div class="lst">
      ${pl.map((p,i)=>`<div class="row" style="justify-content:space-between;align-items:center">
        <span><b>${esc(p.name)}</b></span>
        <span class="small">${p.st} ★ · ${p.a} von ${stations} Stationen
          <button class="btn ghost sm" data-rm="${esc(p.id)}" aria-label="Eintrag löschen">×</button></span></div>`).join('')}
      </div>
      <p class="small muted" style="margin-top:12px">Aktualisiert sich alle paar Sekunden von selbst.</p>`
    : `<p class="muted">Noch niemand angemeldet. Zeig das <b>Anmeldeschild</b> und nenn den Raumcode.</p>`}
  </div>`}
  ${pl.length ? `<div class="panel" style="margin-top:16px"><h3>In Noten übernehmen</h3>
    <p class="small">Die Online-Ergebnisse zählen nicht automatisch für die Noten. Hol sie hier einmal herüber, dann stehen sie wie abgetippte Codes unter <b>Noten</b> und <b>Lernfortschritt</b>.</p>
    <div class="nav"><span></span><button class="btn mint" id="oTake">Ergebnisse übernehmen</button></div><div id="oTfb"></div></div>` : ''}`;
  const beam = body.querySelector('#oBeam');
  if(beam) beam.onclick = () => { A.store.beamer = A.beamerAn() ? 0 : 1; A.save(); T.open('online'); };
  const lock = body.querySelector('#oLock');
  if(lock) lock.onclick = () => NET.setLock(O.code, !meta.lock).then(()=>T.open('online'), ()=>T.open('online'));
  body.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => NET.removePlayer(O.code, b.dataset.rm).then(()=>T.open('online')));
  const c = body.querySelector('#oClr');
  c && (c.onclick = () => { const m = A.modal(`<h3>Liste leeren?</h3><p>Alle Einträge in diesem Raum werden gelöscht. Die Kinder müssen sich neu anmelden. Schon übernommene Ergebnisse bleiben bei dir.</p>
    <div class="nav"><button class="btn ghost" data-close>Abbrechen</button><button class="btn" id="cGo">Leeren</button></div>`);
    m.querySelector('#cGo').onclick = () => { m.remove(); NET.clearPlayers(O.code).then(()=>T.open('online')); }; });
  const take = body.querySelector('#oTake');
  take && (take.onclick = () => importResults(body.querySelector('#oTfb'), pl));
}

/* Online-Ergebnisse in die lokale Notenliste holen.
   Der Spitzname wird als Kürzel geführt und bekommt eine Platznummer, damit Noten und
   Lernfortschritt genauso rechnen wie bei abgetippten Codes. */
function importResults(fb, pl){
  const t = A.store.teacher; t.results ??= []; t.klasse ??= [];
  const platzOf = name => {
    const hit = t.klasse.find(k => String(k.kuerzel).toLowerCase() === name.toLowerCase());
    if(hit) return hit.platz;
    const frei = Math.max(0, ...t.klasse.map(k=>+k.platz||0)) + 1;
    t.klasse.push({platz: frei, kuerzel: name});
    return frei;
  };
  let neu = 0, dop = 0, kinder = 0;
  pl.forEach(p => {
    const name = String(p.name||'?').slice(0,16);
    let pz = 0;
    Object.keys(p.res||{}).forEach(no => {
      const tasks = p.res[no]; if(!Array.isArray(tasks)) return;
      const room = A.rooms.find(x => x.no === +no); if(!room) return;
      const code = 'ON-' + O.code + '-' + p.id + '-' + no + '-' + tasks.join('.');
      if(t.results.some(x => x.code === code)){ dop++; return; }
      if(!pz){ pz = platzOf(name); kinder++; }
      const pts = tasks.slice(0, room.tasks.length).reduce((s,v,i)=>s+Math.min(+v||0, room.tasks[i].max), 0);
      const v = (p.vs||{})[no];
      t.results.push({code, room:+no, platz:pz, day:A.dayNo(), hints:0, tasks, p:pts, t:Date.now(), src:'online', v: v>1 ? v : undefined});
      neu++;
    });
  });
  A.save();
  fb.innerHTML = neu
    ? `<div class="fb ok"><b>${neu} Ergebnisse von ${kinder} Kindern übernommen</b>${dop?`, ${dop} war${dop===1?'':'en'} schon da`:''}.
       Die Spitznamen stehen jetzt unter <b>Kürzel</b>; trag dort bei Bedarf dein eigenes Kürzel ein.</div>`
    : `<div class="fb info">Nichts Neues dabei. ${dop?`Alle ${dop} Ergebnisse waren schon erfasst.`:'Es hat noch niemand eine Station abgeschlossen.'}</div>`;
}

/* ---------- Stationen freigeben ---------- */
function vFrei(body){
  const open = ((O.data||{}).meta||{}).open || {};
  body.innerHTML = `<div class="panel">
    <h3>Was heute offen ist</h3>
    <p class="small">Jede Station hat zwei Teile: <b>Teil 1</b> ist der Pflichtfall, <b>Teil 2</b> die Profi-Aufgabe.
    Solange hier nichts offen ist, gelten die Einstellungen auf deinem Gerät. Sobald eine Station offensteht, richten sich die angemeldeten iPads allein danach.</p>
    <div class="row" style="margin:10px 0 4px">
      <button class="btn ghost sm" data-all="0">alles zu</button>
      <button class="btn ghost sm" data-all="1">überall Teil 1</button>
      <button class="btn ghost sm" data-all="2">überall beide</button>
    </div>
    <div class="lst">${A.rooms.map(r=>{ const v = +open[r.id] || (open[r.id]===true?2:0); const two = r.parts.length>1;
      return `<div class="row" style="justify-content:space-between">
        <span><b>Stunde ${r.lesson}</b> · ${esc(r.name)}</span>
        <span class="opts">
          <button class="chip sm ${v===0?'on':''}" data-op="${esc(r.id)}" data-v="0">zu</button>
          ${two?`<button class="chip sm ${v===1?'on':''}" data-op="${esc(r.id)}" data-v="1">Teil 1</button>`:''}
          <button class="chip sm ${v>=2?'on':''}" data-op="${esc(r.id)}" data-v="2">${two?'beide':'offen'}</button>
        </span></div>`; }).join('')}</div>
    <div class="nav" style="margin-top:14px"><span class="small muted">Wird sofort gespeichert.</span><span></span></div>
    <div id="oFfb"></div>
  </div>`;
  const put = (o) => {
    body.querySelector('#oFfb').innerHTML = '<div class="fb info">Speichere …</div>';
    NET.setOpen(O.code, o).then(()=>{ O.data.meta = O.data.meta||{}; O.data.meta.open = o; T.open('online'); },
      ()=> body.querySelector('#oFfb').innerHTML = '<div class="fb no">Das hat nicht geklappt. Prüf die Verbindung.</div>');
  };
  body.querySelectorAll('[data-op]').forEach(b => b.onclick = () => {
    const o = Object.assign({}, open);
    if(+b.dataset.v===0) delete o[b.dataset.op]; else o[b.dataset.op] = +b.dataset.v;
    put(o);
  });
  body.querySelectorAll('[data-all]').forEach(b => b.onclick = () => {
    const v = +b.dataset.all, o = {};
    if(v) A.rooms.forEach(r => o[r.id] = v);
    put(o);
  });
}

/* ---------- Klassenrunde ---------- */
function vRunde(body){
  const r = O.round;
  const pl = NET.rank((O.data||{}).players);
  if(!r){
    body.innerHTML = `<div class="panel">
      <h3>Klassenrunde</h3>
      <p>Alle beantworten dieselbe Frage gleichzeitig auf ihrem iPad. Du stellst die Frage, siehst sofort, wie viele richtig liegen, und löst dann auf. Gut für die letzten zehn Minuten.</p>
      <label for="qL">Fragen aus welchen Stunden?</label>
      <select id="qL" style="min-height:48px"><option value="0">aus allen Stunden</option>
        ${A.rooms.filter(x=>x.lesson).map(x=>`<option value="${x.lesson}">nur Stunde ${x.lesson} · ${esc(x.name)}</option>`).join('')}</select>
      <div class="nav" style="margin-top:14px"><span class="small muted">${pl.length} angemeldet</span><button class="btn mint" id="qGo">Erste Frage stellen</button></div>
      <div id="qFb"></div>
      <p class="small muted" style="margin-top:12px">Für die große Quiz-Show mit Teams am Beamer nimm stattdessen den Punkt <b>Quiz-Show</b> auf der Startseite.</p>
    </div>`;
    body.querySelector('#qGo').onclick = () => {
      const l = +body.querySelector('#qL').value;
      O.pool = A.shuffle(A.POOL.filter(q => !l || q.l===l));
      O.qi = 0;
      if(!O.pool.length) return body.querySelector('#qFb').innerHTML = '<div class="fb no">Zu dieser Stunde gibt es noch keine Fragen.</div>';
      ask();
    };
    return;
  }
  // läuft
  const answered = pl.filter(p => p.r && p.r.id===r.id);
  const right = answered.filter(p => p.r.k === r.w);
  body.innerHTML = `<div class="panel">
    <div class="row" style="justify-content:space-between"><span class="badge">Frage ${(r.k|0)+1}</span>
      <span class="small">${answered.length} von ${pl.length} haben geantwortet</span></div>
    <h3 style="margin-top:10px">${esc(r.q)}</h3>
    <div class="lst">${(r.o||[]).map((o,i)=>{
      const n = answered.filter(p=>p.r.k===i).length;
      const pct = answered.length ? Math.round(n/answered.length*100) : 0;
      return `<div><div class="row" style="justify-content:space-between"><span>${i===r.w?'<b>✓ </b>':''}${esc(o)}</span><span class="small">${n}</span></div>
        <div class="bar"><i style="width:${pct}%;background:${i===r.w?'var(--mint)':'var(--line)'}"></i></div></div>`; }).join('')}</div>
    ${r.st==='a' ? `<div class="fb ok" style="margin-top:12px"><b>Aufgelöst.</b> ${right.length} von ${answered.length} lagen richtig.${r.l?'<br>'+esc(r.l):''}</div>` : ''}
    <div class="nav" style="margin-top:14px">
      <button class="btn ghost sm" id="qEnd">Runde beenden</button>
      ${r.st==='q' ? `<button class="btn" id="qRev">Auflösen</button>` : `<button class="btn mint" id="qNext">Nächste Frage</button>`}
    </div>
    ${r.st==='q' ? `<p class="small muted">Die Auflösung sehen die Kinder erst, wenn du auf <b>Auflösen</b> tippst.</p>` : ''}
  </div>`;
  const rev = body.querySelector('#qRev');
  rev && (rev.onclick = () => { const n = Object.assign({}, r, {st:'a'}); NET.setRound(O.code, n).then(()=>{ O.round=n; T.open('online'); }); });
  const nx = body.querySelector('#qNext');
  nx && (nx.onclick = () => { O.qi++; ask(); });
  body.querySelector('#qEnd').onclick = () => NET.clearRound(O.code).then(()=>{ O.round=null; T.open('online'); }, ()=>{ O.round=null; T.open('online'); });
}

function ask(){
  const pool = O.pool || (O.pool = A.shuffle(A.POOL));
  const q = pool[O.qi % pool.length];
  const order = A.shuffle(q.o.map((txt,i)=>({txt, ok:i===0})));
  const r = { id: Date.now(), k: O.qi, st:'q', q: q.q, o: order.map(x=>x.txt), w: order.findIndex(x=>x.ok), l: q.w || '' };
  NET.setRound(O.code, r).then(()=>{ O.round = r; T.open('online'); });
}
})();
