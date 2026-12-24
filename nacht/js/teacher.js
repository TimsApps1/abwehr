/* Nachtdienst – Lehrerbereich: Klassenraum, Codes einlesen, Noten, Lernfortschritt, Saison */
(function(){
'use strict';
const A = window.ND;
const T = A.Teacher = {};
const KOMP = {UF:'Umgang mit Fachwissen', E:'Erkenntnisgewinnung', K:'Kommunikation', B:'Bewertung'};

const db = () => { A.store.teacher ??= {}; const t = A.store.teacher;
  t.results ??= []; t.klasse ??= []; t.name ??= 'WP NW 9'; return t; };

/* ---------- Ansicht ---------- */
T.open = (tab) => {
  window.scrollTo(0,0);
  const t = db();
  T.tab = tab || T.tab || 'erfassen';
  A.app().innerHTML = `
    <header class="top"><button class="btn ghost sm" id="tBack">‹ Apotheke</button><span class="title">Lehrkraft · ${A.esc(t.name)}</span></header>
    <div class="wrap">
      <div class="tabs">
        ${[['erfassen','Codes erfassen'],['noten','Noten'],['fortschritt','Lernfortschritt'],['saison','Saison'],['klasse','Kürzel'],['texte','Texte'],['codes','Freigabe'],['online','Klassenraum online']]
          .map(([k,n])=>`<button class="chip ${T.tab===k?'on':''}" data-tab="${k}">${n}</button>`).join('')}
      </div>
      <div id="tBody"></div>
      <p class="small" style="color:var(--dim);margin-top:26px">Noten, Kürzel und erfasste Ergebnisse liegen ausschließlich auf diesem Gerät, im Speicher dieses Browsers. Sichere sie regelmäßig über <b>Sichern</b> unter Kürzel, denn beim Löschen der Browserdaten sind sie weg. Nur im Reiter <b>Klassenraum online</b> gehen Spitznamen und Punktstände über das Internet.</p>
    </div>`;
  A.$('#tBack').onclick = () => A.go('start');
  A.$$('[data-tab]').forEach(b => b.onclick = () => T.open(b.dataset.tab));
  ({erfassen:T.vErfassen, noten:T.vNoten, fortschritt:T.vFortschritt, saison:T.vSaison, klasse:T.vKlasse, texte:T.vTexte, codes:T.vCodes, online:T.vOnline})[T.tab](A.$('#tBody'));
};

/* ---------- 1. Codes erfassen ---------- */
T.vErfassen = (el) => {
  const t = db();
  const start = t.results.length ? '' : `<div class="panel" style="margin-bottom:14px">
    <h2>So fängst du an</h2>
    <ol style="margin:10px 0 0 1.2em;line-height:1.9">
      <li>Die Kinder öffnen die Seite und geben sich einen <b>Spitznamen</b>. Keinen echten Namen. Eine Platznummer brauchen sie nicht.</li>
      <li>Sie spielen die Station der heutigen Stunde. Die Zahl auf der Kachel ist die Stunde der Reihe.</li>
      <li>Am Ende zeigt jedes Kind seinen <b>Ergebniscode</b>. Du tippst ihn hier ein oder scannst den QR-Code mit der Kamera.</li>
      <li>Beim Erfassen tippst du den Spitznamen daneben, den das Kind dir zeigt. <b>Schreib dir auf, wer welcher Spitzname ist</b> — die App weiß das nicht und soll es auch nicht wissen.</li>
    </ol>
    <p class="small muted" style="margin-top:12px">Alles Weitere ist freiwillig: Der <b>Klassenraum online</b> spart das Abtippen, die <b>Quiz-Show</b> braucht nur den Beamer.
    Sobald der erste Code erfasst ist, verschwindet dieser Kasten.</p>
  </div>`;
  el.innerHTML = start + `<div class="panel">
    <h2>Ergebniscodes erfassen</h2>
    <p>Tippe den Code ein, den das Kind dir zeigt, oder scanne den QR-Code mit der Kamera-App und füge ihn hier ein.
      Mehrere Codes gehen auch untereinander. <b>Steht hinter einem Code ein Name, gilt er nur für diesen Code</b> — so kannst du eine ganze Reihe auf einmal erfassen.</p>
    <textarea id="eIn" placeholder="LMQ4-HD7K-2XT Nachteule&#10;R8PX-2NQV-K44 Koffein-Kater"></textarea>
    <label for="eNick" class="small" style="display:block;margin-top:10px">Spitzname des Kindes <span class="muted">(steht über seinem Code)</span></label>
    <input type="text" id="eNick" maxlength="16" autocomplete="off" placeholder="zum Beispiel Nachteule" list="eNickL">
    <datalist id="eNickL">${[...new Set(t.results.map(r=>r.nick).filter(Boolean))].map(n=>`<option value="${A.esc(n)}">`).join('')}</datalist>
    <div class="nav"><span class="small muted">Punkte stecken im Code, der Spitzname nicht.</span><button class="btn" id="eGo">Einlesen</button></div>
    <div id="eOut">${T.msg||''}</div>
  </div>
  <div class="panel" style="margin-top:14px">
    <h3>Zuletzt erfasst <span class="small muted">(${t.results.length} insgesamt)</span></h3>
    <div class="scroll"><table class="stack"><tr><th>Wer</th><th>Station</th><th>Punkte</th><th>Note</th><th></th></tr>
      ${t.results.slice(-14).reverse().map((r,k)=>{ const room=A.rooms.find(x=>x.no===r.room);
        const max = room ? T.maxOf(room, r.tasks) : 0;
        const pct = max ? Math.min(100, Math.round(r.p/max*100)) : 0;
        return `<tr><td><button class="btn ghost sm" data-nick="${t.results.length-1-k}">${A.esc(T.wer(r))} ✎</button></td><td>${room?A.esc(room.name):'Station '+r.room}</td>
          <td>${r.p} von ${max}</td><td><b>${max?A.grade(pct):'–'}</b></td>
          <td><button class="btn ghost sm" data-del="${t.results.length-1-k}">✕</button></td></tr>`; }).join('')}
    </table></div></div>`;
  const out = el.querySelector('#eOut');
  el.querySelector('#eGo').onclick = () => {
    /* Je Zeile ein Code, dahinter darf ein eigener Spitzname stehen.
       Vorher bekamen alle Codes einer Sammel-Erfassung denselben Namen. */
    const lines = el.querySelector('#eIn').value.split(/[\n;]+/).map(z=>z.trim()).filter(Boolean);
    const nick0 = el.querySelector('#eNick').value.replace(/\s+/g,' ').trim().slice(0,16) || '';
    let ok=0, bad=[], dup=0, namen=new Set();
    lines.forEach(zeile => {
      const teile = zeile.split(/[\s,]+/).filter(Boolean);
      const line = teile.shift();
      const nick = teile.join(' ').slice(0,16) || nick0;
      if(nick) namen.add(nick);
      const d = A.decode(line);
      if(!d){ bad.push(line); return; }
      const room = A.rooms.find(x=>x.no===d.room);
      if(!room){ bad.push(line); return; }
      const p = d.tasks.slice(0, room.tasks.length).reduce((s,v,i)=>s+Math.min(v, room.tasks[i].max), 0);
      if(t.results.some(r=>r.code===d.code)){ dup++; return; }
      t.results.push({code:d.code, room:d.room, platz:d.platz, nick, day:d.day, hints:d.hints, tasks:d.tasks, p, t:Date.now()});
      ok++;
    });
    A.save();
    out.innerHTML = T.msg = `<div class="fb ${bad.length?'no':'ok'}" style="margin-top:10px">
      ${ok} Code${ok===1?'':'s'} übernommen${namen.size===1?` für <b>${A.esc([...namen][0])}</b>`:namen.size>1?` für ${namen.size} Kinder`:''}.${dup?` ${dup} war${dup===1?'':'en'} schon erfasst.`:''}
      ${ok && !namen.size ? '<br>Ohne Spitzname wird nach Platznummer sortiert. Tipp unten in der Liste auf den Namen, um ihn nachzutragen.' : ''}
      ${bad.length?`<br><b>Nicht lesbar:</b> ${bad.map(b=>A.esc(b)).join(', ')}. Bitte Schreibweise prüfen, Ziffer 0 und Buchstabe O werden automatisch gleich behandelt.`:''}</div>`;
    if(ok){ T.open('erfassen'); setTimeout(()=>{ T.msg=''; }, 100); }
  };
  el.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
    t.results.splice(+b.dataset.del,1); A.save(); T.open('erfassen'); });
  /* Spitzname nachtragen oder richtigstellen. */
  el.querySelectorAll('[data-nick]').forEach(b => b.onclick = () => {
    const i = +b.dataset.nick, r = t.results[i];
    const m = A.modal(`<h3>Spitzname eintragen</h3>
      <p class="small muted">Gilt nur für diesen einen Code.</p>
      <input type="text" id="nn" maxlength="16" value="${A.esc(r.nick||'')}" placeholder="zum Beispiel Nachteule">
      <div class="nav"><button class="btn ghost" data-close>Abbrechen</button><button class="btn" id="nnOk">Übernehmen</button></div>`);
    const sp = m.querySelector('#nn');
    const fertig = () => { r.nick = sp.value.replace(/\s+/g,' ').trim().slice(0,16); A.save(); m.remove(); T.open('erfassen'); };
    m.querySelector('#nnOk').onclick = fertig;
    sp.onkeydown = e => e.key==='Enter' && fertig();
    sp.focus();
  });
};

T.kuerzel = (platz) => { const t=db(); const e=t.klasse.find(k=>k.platz===platz); return e?e.kuerzel:(platz?'Platz '+platz:'–'); };
/* Wer steckt hinter einem Ergebnis: der Spitzname, sonst das Kürzel, sonst die Platznummer. */
T.wer = (r) => r && r.nick ? r.nick : T.kuerzel(r && r.platz);
/* Schlüssel, unter dem Ergebnisse zusammengefasst werden. */
T.key = (r) => r && r.nick ? 'n:'+r.nick : 'p:'+(r && r.platz || 0);
T.keyName = (k) => k.startsWith('n:') ? k.slice(2) : T.kuerzel(+k.slice(2));

/* ---------- 2. Noten ---------- */
T.vNoten = (el) => {
  const t = db();
  const keys = [...new Set(t.results.map(T.key))];
  if(!keys.length) return el.innerHTML = `<div class="panel"><h2>Noten</h2><p>Noch keine Codes erfasst.</p></div>`;
  const rows = keys.map(key => {
    const rs = t.results.filter(r=>T.key(r)===key);
    const pz = rs[0].platz || '';
    let p=0, m=0, hints=0;
    /* Pro Aufgabe zählt der beste Versuch. So addieren sich Teil 1 und Teil 2,
       und mehrere Anläufe an derselben Station schaden nicht. */
    const best = {};
    rs.forEach(r => { best[r.room] ??= [];
      (r.tasks||[]).forEach((v,i)=>{ best[r.room][i] = Math.max(best[r.room][i]||0, v||0); });
      hints += r.hints; });
    Object.keys(best).forEach(no => { const room=A.rooms.find(x=>x.no===+no); if(!room) return;
      room.tasks.forEach((tk,i)=>{ p += Math.min(best[no][i]||0, tk.max); });
      m += T.maxOf(room, best[no]); });
    const pct = m?Math.round(p/m*100):0;
    const wdh = Math.max(0, ...rs.map(r=>+r.v||0));
    return {pz, k:T.keyName(key), n:Object.keys(best).length, p, m, pct, grade:m?A.grade(pct):'–', hints, wdh};
  }).sort((a,b)=>b.pct-a.pct);
  const avg = Math.round(rows.reduce((s,r)=>s+r.pct,0)/rows.length);
  el.innerHTML = `<div class="panel">
    <h2>Notenvorschlag</h2>
    <p class="small muted">Gezählt wird pro Aufgabe der beste Versuch, so addieren sich Teil 1 und Teil 2.
    Als Maximum zählt nur, was du freigegeben hast. Der Schlüssel ist der eurer Fachschaft: ab 90 % eine 1, ab 75 % eine 2, ab 60 % eine 3, ab 45 % eine 4, ab 18 % eine 5. Ein <b>2×</b> hinter der Note heißt: Diese Station wurde wiederholt. Das steht nur für Ergebnisse aus dem Klassenraum, ein Ergebniscode verrät es nicht.</p>
    <div class="kpi"><div><b>${rows.length}</b><span class="small">Kinder mit Ergebnissen</span></div>
      <div><b>${avg} %</b><span class="small">Schnitt der Klasse</span></div>
      <div><b>${A.grade(avg)}</b><span class="small">entspricht Note</span></div></div>
    <div class="scroll"><table class="stack">
      <tr><th>Spitzname</th><th>Platz</th><th>Stationen</th><th>Punkte</th><th>Prozent</th><th>Note</th></tr>
      ${rows.map(r=>`<tr><td><b>${A.esc(r.k)}</b></td><td>${r.pz||'–'}</td><td>${r.n}</td><td>${r.p} von ${r.m}</td>
        <td><div class="bar"><i style="width:${r.pct}%"></i></div><span class="small">${r.pct} %</span></td>
        <td style="font-size:20px"><b>${r.grade}</b>${r.wdh>1?`<br><span class="small muted">${r.wdh}×</span>`:''}</td></tr>`).join('')}
    </table></div>
    <div class="nav"><span class="small muted">Das ist ein Vorschlag, keine Note. Die Entscheidung bleibt bei dir.</span>
      <button class="btn ghost sm" id="nCsv">Als Tabelle kopieren</button></div>
    <div id="nOut"></div></div>`;
  el.querySelector('#nCsv').onclick = () => {
    const csv = 'Spitzname;Platz;Stationen;Punkte;Maximum;Prozent;Notenvorschlag;Hilfen;Durchgänge\n' +
      rows.map(r=>[r.k,r.pz,r.n,r.p,r.m,r.pct,r.grade,r.hints,r.wdh||1].join(';')).join('\n');
    navigator.clipboard?.writeText(csv).then(
      ()=>el.querySelector('#nOut').innerHTML='<div class="fb ok">In die Zwischenablage kopiert. Du kannst es direkt in eine Tabelle einfügen.</div>',
      ()=>el.querySelector('#nOut').innerHTML=`<div class="fb info"><textarea style="min-height:160px">${A.esc(csv)}</textarea></div>`);
  };
};

/* ---------- 3. Lernfortschritt ---------- */
T.vFortschritt = (el) => {
  const t = db();
  if(!t.results.length) return el.innerHTML = `<div class="panel"><h2>Lernfortschritt</h2><p>Noch keine Codes erfasst.</p></div>`;

  /* pro Aufgabe über alle Kinder */
  const auf = [];
  A.rooms.forEach(room => {
    room.tasks.forEach((task, i) => {
      const rs = t.results.filter(r=>r.room===room.no);
      if(!rs.length) return;
      /* Je Kind der beste Versuch, genau wie in der Note nebenan. Vorher zog
         ein schwacher erster Durchlauf den Wert dauerhaft herunter, und die
         Foerderdiagnose war systematisch zu pessimistisch. */
      const best = {};
      rs.forEach(r => { const k = T.key(r); const v = Math.min(r.tasks[i]||0, task.max);
        if(best[k] === undefined || v > best[k]) best[k] = v; });
      const werte = Object.values(best);
      const got = werte.reduce((s,v)=>s+v, 0);
      const max = werte.length*task.max;
      auf.push({room:room.name, lesson:room.lesson, t:task.t, k:task.k, pct:Math.round(got/max*100), n:werte.length});
    });
  });
  const schwer = auf.filter(a=>a.pct<70).sort((a,b)=>a.pct-b.pct).slice(0,6);

  /* pro Kompetenzbereich */
  const komp = {};
  auf.forEach(a => { if(!a.k) return; komp[a.k] ??= {g:0,m:0}; komp[a.k].g += a.pct*a.n; komp[a.k].m += 100*a.n; });

  /* pro Station */
  const stat = A.rooms.map(room => {
    const rs = t.results.filter(r=>r.room===room.no);
    if(!rs.length) return null;
    const best = {}; rs.forEach(r=>{ const k=T.key(r); best[k] ??= {p:0, tasks:[]};
      (r.tasks||[]).forEach((v,i)=>{ best[k].tasks[i] = Math.max(best[k].tasks[i]||0, v||0); }); });
    Object.values(best).forEach(o => { o.p = room.tasks.reduce((x,tk,i)=>x+Math.min(o.tasks[i]||0, tk.max), 0);
      o.m = T.maxOf(room, o.tasks); });
    const vals = Object.values(best);
    const summe = vals.reduce((s,r)=>s+r.m,0);
    return {name:room.name, lesson:room.lesson, kinder:vals.length,
      pct: summe ? Math.min(100, Math.round(vals.reduce((s,r)=>s+r.p,0)/summe*100)) : 0,
      versuche: (rs.length/vals.length).toFixed(1).replace('.',','),
      hints: (rs.reduce((s,r)=>s+r.hints,0)/rs.length).toFixed(1).replace('.',',')};
  }).filter(Boolean);

  el.innerHTML = `
    <div class="panel"><h2>Wo es klemmt</h2>
      <p class="small muted">Aufgaben unter 70 Prozent, die schwächsten zuerst. Das sind die Stellen, die sich im Unterricht zu wiederholen lohnen.</p>
      ${schwer.length ? '' : '<p>Bisher liegt jede erfasste Aufgabe über 70 Prozent. Da klemmt nichts.</p>'}
      ${schwer.map(a=>`<div style="margin-bottom:12px">
        <div class="row" style="justify-content:space-between"><span><b>${A.esc(a.t)}</b> <span class="small muted">Stunde ${a.lesson} · ${KOMP[a.k]||a.k}</span></span><b>${a.pct} %</b></div>
        <div class="bar ${a.pct<50?'red':''}"><i style="width:${a.pct}%"></i></div></div>`).join('')}
    </div>
    <div class="panel" style="margin-top:14px"><h2>Nach Kompetenzbereich</h2>
      <p class="small muted">Grob gerechnet aus allen erfassten Aufgaben. Hilft beim Formulieren von Förderhinweisen.</p>
      ${Object.entries(komp).map(([k,v])=>{ const pct=Math.round(v.g/v.m*100);
        return `<div style="margin-bottom:12px"><div class="row" style="justify-content:space-between"><span>${KOMP[k]||k}</span><b>${pct} %</b></div>
        <div class="bar ${pct<50?'red':''}"><i style="width:${pct}%"></i></div></div>`; }).join('')}
    </div>
    <div class="panel" style="margin-top:14px"><h2>Nach Station</h2>
      <div class="scroll"><table class="stack"><tr><th>Stunde</th><th>Station</th><th>Kinder</th><th>Schnitt</th><th>Versuche je Kind</th><th>Tipps je Versuch</th></tr>
        ${stat.map(s=>`<tr><td>${s.lesson}</td><td>${A.esc(s.name)}</td><td>${s.kinder}</td>
          <td><div class="bar"><i style="width:${s.pct}%"></i></div><span class="small">${s.pct} %</span></td>
          <td>${s.versuche}</td><td>${s.hints}</td></tr>`).join('')}
      </table></div>
      <p class="small muted">Viele Versuche bei niedrigem Schnitt heißt: Die Station ist zu schwer. Viele Tipps heißt: Der Einstieg trägt noch nicht.</p>
    </div>
    <div class="panel" style="margin-top:14px"><h2>Einzelne Kinder</h2>
      <p class="small muted">Wähle ein Kind, um zu sehen, welche Aufgaben dort schwerfielen.</p>
      <select id="fSel"><option value="">– wählen –</option>
        ${[...new Set(t.results.map(T.key))].map(k=>`<option value="${A.esc(k)}">${A.esc(T.keyName(k))}</option>`).join('')}
      </select><div id="fDet"></div></div>`;

  el.querySelector('#fSel').onchange = e => {
    const key = e.target.value, det = el.querySelector('#fDet');
    if(!key) return det.innerHTML = '';
    const rs = t.results.filter(r=>T.key(r)===key);
    const best = {}; rs.forEach(r=>{ if(!best[r.room]||r.p>best[r.room].p) best[r.room]=r; });
    det.innerHTML = Object.values(best).map(r => { const room=A.rooms.find(x=>x.no===r.room); if(!room) return '';
      return `<h3 style="margin-top:14px">Stunde ${room.lesson} · ${A.esc(room.name)}</h3>
        <table><tr><th>Aufgabe</th><th>Bereich</th><th>Punkte</th></tr>
        ${room.tasks.map((task,i)=>{ const v=Math.min(r.tasks[i]||0, task.max);
          return `<tr><td>${A.esc(task.t)}</td><td class="small">${KOMP[task.k]||task.k}</td>
            <td style="color:${v===task.max?'var(--mint)':v===0?'var(--red)':'inherit'}"><b>${v} von ${task.max}</b></td></tr>`; }).join('')}
        </table>`; }).join('') || '<p>Keine Ergebnisse.</p>';
  };
};

/* ---------- 4. Saison ---------- */
T.vSaison = (el) => {
  const t = db();
  const keys = [...new Set(t.results.map(T.key))];
  const total = A.rooms.filter(r=>typeof r.lesson==='number').length;
  const tab = keys.map(key => {
    const best = {}; t.results.filter(r=>T.key(r)===key).forEach(r=>{ if(!best[r.room]||r.p>best[r.room].p) best[r.room]=r; });
    let stars = 0, p = 0;
    Object.values(best).forEach(r => { const room=A.rooms.find(x=>x.no===r.room); if(!room) return;
      const m = room.tasks.reduce((s,x)=>s+x.max,0); const q = r.p/m;
      stars += A.sterne(r.p, m); p += r.p; });
    return {k:T.keyName(key), stations:Object.keys(best).length, stars, p};
  }).sort((a,b)=>String(a.k).localeCompare(String(b.k),'de'));
  /* Nach Namen sortiert, ohne Platzziffern und ohne Medaillen. Vorher baute
     diese Ansicht genau die Rangliste, vor der sie darunter gewarnt hat. */
  const stGes = tab.reduce((n,r)=>n+r.stars,0);
  el.innerHTML = `<div class="panel">
    <h2>Saison über die ganze Reihe</h2>
    <p class="small muted">Sterne sammeln sich über alle Stationen. Pro Station gibt es bis zu drei. Die Liste steht nach Namen, nicht nach Punkten — eine Reihenfolge brauchst du für deine Planung nicht.</p>
    ${tab.length ? `<div class="panel" style="background:var(--night3);margin-bottom:16px">
        <div class="row" style="justify-content:space-between"><b>Die Klasse zusammen</b><span class="stars">${stGes} ★</span></div>
        <p class="small muted" style="margin:6px 0 0">Das ist die Zahl, die sich zum Aushängen eignet.</p></div>` : ''}
    ${tab.length ? tab.map(r=>`<div style="margin-bottom:12px">
      <div class="row" style="justify-content:space-between"><span><b>${A.esc(r.k)}</b>
        <span class="small muted">${r.stations} von ${total} Stationen</span></span>
        <span class="stars">${r.stars} ★</span></div>
      <div class="bar"><i style="width:${A.clamp(r.stars/(total*3)*100,2,100)}%"></i></div></div>`).join('')
      : '<p>Noch keine Codes erfasst.</p>'}
    <h3 style="margin-top:20px">Für die Wand</h3>
    <p class="small muted">Was sich aushängen lässt, ist der gemeinsame Stand der Klasse. Eine Namensliste mit Sternen ist auch mit Spitznamen eine Rangliste — jedes Kind kennt seinen eigenen.</p>
    <button class="btn ghost sm" id="sCsv">Klassenstand kopieren</button><div id="sOut"></div>
  </div>`;
  el.querySelector('#sCsv').onclick = () => {
    const txt = `Nachtdienst in der Apotheke — Stand der Klasse\n${stGes} Sterne zusammen, aus ${tab.length} Diensten.`;
    navigator.clipboard?.writeText(txt).then(
      ()=>el.querySelector('#sOut').innerHTML='<div class="fb ok">Kopiert.</div>',
      ()=>el.querySelector('#sOut').innerHTML=`<div class="fb info"><textarea style="min-height:140px">${A.esc(txt)}</textarea></div>`);
  };
};

/* ---------- 5. Klassenraum ---------- */
T.vKlasse = (el) => {
  const t = db();
  el.innerHTML = `<div class="panel">
    <h2>Klassenraum</h2>
    <p>Diese Liste brauchst du nur, wenn du mit <b>Platznummern</b> statt mit Spitznamen arbeitest. Normalerweise geben sich die Kinder selbst einen Spitznamen, und der steht dann überall. Welcher Spitzname zu wem gehört, weißt nur du.</p>
    <label for="kName">Name des Kurses</label>
    <input type="text" id="kName" value="${A.esc(t.name)}" maxlength="40">
    <h3 style="margin-top:18px">Kürzel</h3>
    <div class="scroll"><table><tr><th>Platz</th><th>Kürzel</th><th></th></tr>
      ${t.klasse.sort((a,b)=>a.platz-b.platz).map((k,i)=>`<tr><td>${k.platz}</td><td>${A.esc(k.kuerzel)}</td>
        <td><button class="btn ghost sm" data-kdel="${i}">✕</button></td></tr>`).join('')}
    </table></div>
    <div class="row" style="margin-top:10px">
      <input type="number" id="kP" min="1" max="60" placeholder="Platz" style="width:110px">
      <input type="text" id="kK" maxlength="8" placeholder="Kürzel, z. B. AB" style="flex:1">
      <button class="btn sm" id="kAdd">Hinzufügen</button></div>
    <details class="tip" style="margin-top:12px"><summary>Mehrere auf einmal eintragen</summary>
      <p class="small">Eine Zeile pro Kind: Platznummer, Komma, Kürzel.</p>
      <textarea id="kBulk" placeholder="1, AB&#10;2, CD&#10;3, EF"></textarea>
      <button class="btn sm" id="kBulkGo">Liste übernehmen</button></details>
    <h3 style="margin-top:20px">Sichern und zurückholen</h3>
    <p class="small muted">Die Daten liegen nur in diesem Browser. Beim Aufräumen der Browserdaten sind sie weg. Kopier dir die Sicherung regelmäßig in eine Notiz.</p>
    <div class="row"><button class="btn ghost sm" id="kExp">Sicherung kopieren</button>
      <button class="btn ghost sm" id="kImp">Sicherung einspielen</button>
      <button class="btn ghost sm" id="kClr" style="color:var(--red)">Alle Ergebnisse löschen</button></div>
    <div id="kOut"></div></div>`;
  el.querySelector('#kName').oninput = e => { t.name = e.target.value; A.save(); };
  el.querySelector('#kAdd').onclick = () => {
    const p = parseInt(el.querySelector('#kP').value,10), k = el.querySelector('#kK').value.trim();
    if(!(p>=1&&p<=60) || !k) return;
    t.klasse = t.klasse.filter(x=>x.platz!==p); t.klasse.push({platz:p, kuerzel:k}); A.save(); T.open('klasse');
  };
  el.querySelector('#kBulkGo').onclick = () => {
    el.querySelector('#kBulk').value.split('\n').forEach(line => {
      const m = line.match(/^\s*(\d+)\s*[,;\t]\s*(.+?)\s*$/); if(!m) return;
      const p = parseInt(m[1],10); if(!(p>=1&&p<=60)) return;
      t.klasse = t.klasse.filter(x=>x.platz!==p); t.klasse.push({platz:p, kuerzel:m[2].slice(0,8)});
    });
    A.save(); T.open('klasse');
  };
  el.querySelectorAll('[data-kdel]').forEach(b => b.onclick = () => { t.klasse.splice(+b.dataset.kdel,1); A.save(); T.open('klasse'); });
  el.querySelector('#kExp').onclick = () => {
    const json = JSON.stringify({v:1, name:t.name, klasse:t.klasse, results:t.results});
    navigator.clipboard?.writeText(json).then(
      ()=>el.querySelector('#kOut').innerHTML='<div class="fb ok">Sicherung in der Zwischenablage. Füg sie in eine Notiz ein.</div>',
      ()=>el.querySelector('#kOut').innerHTML=`<div class="fb info"><textarea style="min-height:140px">${A.esc(json)}</textarea></div>`);
  };
  el.querySelector('#kImp').onclick = () => {
    const m = A.modal(`<h3>Sicherung einspielen</h3><p>Füg die gesicherte Zeile hier ein. Die jetzigen Daten werden ersetzt.</p>
      <textarea id="iTa"></textarea><div class="nav"><button class="btn ghost" data-close>Abbrechen</button><button class="btn" id="iGo">Einspielen</button></div><div id="iFb"></div>`);
    m.querySelector('#iGo').onclick = () => {
      try{ const d = JSON.parse(m.querySelector('#iTa').value);
        if(!d || !Array.isArray(d.results)) throw 0;
        t.name = d.name || t.name; t.klasse = d.klasse || []; t.results = d.results; A.save(); m.remove(); T.open('klasse');
      }catch(e){ m.querySelector('#iFb').innerHTML = '<div class="fb no">Das war keine gültige Sicherung.</div>'; }
    };
  };
  el.querySelector('#kClr').onclick = () => {
    const m = A.modal(`<h3>Wirklich alle Ergebnisse löschen?</h3><p>Die ${t.results.length} erfassten Codes werden gelöscht. Die Kürzel bleiben. Das lässt sich nicht rückgängig machen.</p>
      <div class="nav"><button class="btn ghost" data-close>Abbrechen</button><button class="btn" id="cGo" style="background:var(--red2)">Löschen</button></div>`);
    m.querySelector('#cGo').onclick = () => { t.results = []; A.save(); m.remove(); T.open('klasse'); };
  };
};

/* ---------- 6. Stationscodes ---------- */
/* ---------- Texte: was die Kinder in den offenen Aufgaben geschrieben haben ---------- */
/* Diese Texte liegen nur auf diesem Geraet und gehen nie ins Netz. Sie stecken
   auch nicht im Ergebniscode - deshalb sind hier nur die Texte dieses iPads zu
   sehen, nicht die der ganzen Klasse. */
T.vTexte = (el) => {
  const eintraege = [];
  A.rooms.forEach(r => {
    const tx = A.store.rooms[r.id]?.texte; if(!tx) return;
    Object.entries(tx).forEach(([id, o]) => {
      const t = typeof o === 'string' ? {t:o} : (o||{});
      if(!t.t) return;
      const auf = r.tasks.find(x=>x.id===id);
      eintraege.push({raum:r, id, titel:auf?auf.t:id, auftrag:t.auftrag||'', text:t.t, wann:t.wann});
    });
  });
  eintraege.sort((a,b)=>(b.wann||0)-(a.wann||0));
  el.innerHTML = `<div class="panel">
    <h3>Geschriebene Antworten auf diesem iPad</h3>
    <p class="small muted">In den Profi-Aufgaben schreiben die Kinder selbst und vergleichen danach mit einer Musterantwort.
      Für die App zählt nur, <b>dass</b> geschrieben wurde — <b>wie gut</b>, entscheidest du hier.
      ${A.store.nick ? `Dieses Gerät gehört zu <b>${A.esc(A.store.nick)}</b>.` : 'Auf diesem Gerät ist kein Spitzname hinterlegt.'}</p>
    ${eintraege.length ? eintraege.map((e,i)=>`
      <div class="tcard">
        <div class="tchead"><b>Stunde ${e.raum.lesson} · ${A.esc(e.raum.name)}</b>
          <span class="small muted">${e.wann?new Date(e.wann).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}):''}</span></div>
        ${e.auftrag?`<p class="small muted tcauf">${e.auftrag}</p>`:''}
        <p class="tctext">${A.esc(e.text)}</p>
        <div class="row"><button class="btn ghost sm" data-kopie="${i}">Text kopieren</button></div>
      </div>`).join('')
      : '<p class="small muted">Auf diesem Gerät wurde noch keine offene Aufgabe geschrieben.</p>'}
    <div id="txOut"></div></div>`;
  el.querySelectorAll('[data-kopie]').forEach(b => b.onclick = () => {
    const e = eintraege[+b.dataset.kopie];
    navigator.clipboard?.writeText(e.text).then(
      ()=>el.querySelector('#txOut').innerHTML='<div class="fb ok">Text in die Zwischenablage kopiert.</div>',
      ()=>el.querySelector('#txOut').innerHTML='<div class="fb no">Das Kopieren hat nicht geklappt. Markier den Text von Hand.</div>');
  });
};

T.vCodes = (el) => {
  const st = A.store;
  st.release ??= {};
  const zahl = {0:'zu', 1:'Teil 1', 2:'beide Teile'};
  el.innerHTML = `<div class="panel">
    <h2>Stationen freigeben</h2>
    <p>Jede Station hat zwei Teile: <b>Teil 1</b> ist der Pflichtfall bis zur Azubi-Karte, <b>Teil 2</b> die Profi-Aufgabe.
    Du kannst erst Teil 1 freigeben und Teil 2 eine Stunde später nachlegen. Das geht ohne Internet, direkt auf diesem Gerät.</p>
    <div class="row" style="margin-bottom:6px">
      <button class="btn ghost sm" data-all="2">alles öffnen</button>
      <button class="btn ghost sm" data-all="1">überall nur Teil 1</button>
      <button class="btn ghost sm" data-all="0">alles schließen</button>
    </div>
    <div class="scroll" style="margin-top:10px"><table class="stack">
      <tr><th>Stunde</th><th>Station</th><th>Freigabe</th><th>Code</th></tr>
      ${A.rooms.map(r=>{ const v = A.openParts(r), two = r.parts.length>1;
        return `<tr><td>${r.lesson}</td><td>${A.esc(r.name)}</td>
          <td><div class="opts">
            <button class="chip sm ${v===0?'on':''}" data-r="${r.id}" data-v="0">zu</button>
            ${two?`<button class="chip sm ${v===1?'on':''}" data-r="${r.id}" data-v="1">Teil 1</button>`:''}
            <button class="chip sm ${v>=2?'on':''}" data-r="${r.id}" data-v="2">${two?'beide':'offen'}</button>
          </div></td>
          <td><b style="font-family:ui-monospace,monospace">${A.esc(r.code)}</b></td></tr>`; }).join('')}
    </table></div>
    <p class="small muted">Der Code ist der Notnagel: Steht eine Station auf <b>zu</b>, kann ein Kind sie trotzdem öffnen, wenn du ihm den Code nennst. Dann sind beide Teile offen.</p>
  </div>
  <div class="panel" style="margin-top:14px">
    <h3>Wie die Freigabe auf die iPads kommt</h3>
    <p>Diese Einstellung gilt nur auf <b>diesem</b> Gerät. Für die Klasse gibt es zwei Wege:</p>
    <ol style="margin:8px 0 0 1.2em;line-height:1.8">
      <li><b>Mit Klassenraum:</b> Unter <i>Klassenraum online</i> hakst du an, was offen ist. Die iPads merken es nach wenigen Sekunden von selbst.</li>
      <li><b>Ohne Klassenraum:</b> Du nennst mündlich den Code der Station. Dafür muss unten der Schalter an sein, sonst ist ohnehin alles offen.</li>
    </ol>
    <div class="row" style="margin-top:12px"><button class="chip ${st.codesOn?'on':''}" id="cToggle">${st.codesOn?'Codes sind eingeschaltet':'Codes sind ausgeschaltet'}</button></div>
  </div>`;
  el.querySelectorAll('[data-r]').forEach(b => b.onclick = () => {
    st.release[b.dataset.r] = +b.dataset.v; A.save(); T.open('codes'); });
  el.querySelectorAll('[data-all]').forEach(b => b.onclick = () => {
    A.rooms.forEach(r => st.release[r.id] = +b.dataset.all); A.save(); T.open('codes'); });
  el.querySelector('#cToggle').onclick = () => { st.codesOn = !st.codesOn; A.save(); T.open('codes'); };
};

/* Wie viele Punkte sind in einer Station überhaupt zu holen?
   Gerechnet wird nur mit den Teilen, die freigegeben sind. */
T.maxOf = (room, tasks) => {
  /* Der Massstab folgt der Freigabe der Lehrkraft. Ist keine gesetzt, zaehlt
     nur Teil 1, und Punkte aus Teil 2 sind Zugabe. Vorher wurde das volle
     Maximum von Teil 2 in den Nenner genommen, sobald dort irgendeine Aufgabe
     Punkte hatte: Ein Kind mit 8 von 13 in Teil 1 rutschte mit einem einzigen
     Punkt in Teil 2 von der Drei auf die Vier. Wer es versucht, darf dafuer
     nicht schlechter dastehen. */
  const set = A.store.release?.[room.id];
  const v = set !== undefined ? A.clamp(set, 1, 2) : 1;
  return room.parts.filter(p=>p.no<=v).reduce((s,p)=>s+p.tasks.reduce((x,t)=>x+t.max,0), 0);
};

})();
