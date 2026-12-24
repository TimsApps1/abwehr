/* Nachtdienst – spielbare Momente für die übrigen Stationen.
   Überall gleich: beim ersten Mal wird erklärt, richtiges Handeln wird sofort
   belohnt und begründet, der Punktestand steht sichtbar oben. */
(function () {
  'use strict';
  const A = window.ND;

  A.seen = key => { (A.store.seen ??= {}); return !!A.store.seen[key]; };
  A.markSeen = key => { (A.store.seen ??= {})[key] = 1; A.save(); };

  /* Gemeinsamer Rahmen: Kopfzeile mit Punkten, Erklärkarte beim ersten Mal, Lobblase. */
  function frame(host, o) {
    host.innerHTML = `
      <div class="mg">
        <div class="mghead">
          <span class="mgname">${o.name}</span>
          <span class="mgpts">Punkte <b class="mgp">0</b></span>
        </div>
        <div class="mgbody"></div>
        <div class="mgpop" aria-live="polite"></div>
        <div class="mgbrief" hidden>
          <h3>${o.briefT}</h3>
          <div class="mgbt">${o.brief}</div>
          <button class="btn gold big" type="button">Los geht's</button>
        </div>
      </div>`;
    const F = {
      el: host.querySelector('.mg'),
      body: host.querySelector('.mgbody'),
      popz: host.querySelector('.mgpop'),
      pEl: host.querySelector('.mgp'),
      pts: 0
    };
    F.add = n => { F.pts += n; F.pEl.textContent = F.pts; };
    F.pop = (txt, plus, ok) => {
      const b = document.createElement('div');
      b.className = 'mgb ' + (ok ? 'ok' : 'no');
      b.innerHTML = (plus ? `<b>+${plus}</b> ` : '') + txt;
      F.popz.appendChild(b);
      setTimeout(() => b.classList.add('go'), 20);
      setTimeout(() => b.remove(), 4200);
      if (plus) F.add(plus);
    };
    F.brief = go => {
      const d = host.querySelector('.mgbrief');
      if (A.seen(o.key)) return go();
      d.hidden = false;
      d.querySelector('button').onclick = () => { d.hidden = true; A.markSeen(o.key); go(); };
    };
    return F;
  }

  /* ---------- Sortieren unter Rückmeldung ---------- */
  /* o: {key,name,briefT,brief,buckets:[{id,t,sub}],items:[{t,sub,b,why}],onDone(res)} */
  A.Judge = function (host, o) {
    const F = frame(host, o);
    const items = A.shuffle(o.items.slice());
    let i = 0, richtig = 0;

    function runde() {
      if (i >= items.length) return ende();
      const it = items[i];
      F.body.innerHTML = `
        <p class="mgcount">${i + 1} von ${items.length}</p>
        <div class="mgcard"><b>${it.t}</b>${it.sub ? `<span>${it.sub}</span>` : ''}</div>
        <div class="mgbucks">${o.buckets.map(b =>
          `<button class="mgbuck" type="button" data-b="${b.id}"><b>${b.t}</b>${b.sub ? `<span>${b.sub}</span>` : ''}</button>`).join('')}</div>`;
      F.body.querySelectorAll('.mgbuck').forEach(btn => {
        btn.onclick = () => {
          F.body.querySelectorAll('.mgbuck').forEach(x => x.disabled = true);
          const ok = btn.dataset.b === it.b;
          btn.classList.add(ok ? 'ok' : 'no');
          if (!ok) F.body.querySelector(`[data-b="${it.b}"]`).classList.add('ok');
          if (ok) richtig++;
          F.pop(it.why, ok ? 10 : 0, ok);
          setTimeout(() => { i++; runde(); }, ok ? 1500 : 2600);
        };
      });
    }

    function ende() {
      F.popz.innerHTML = '';
      const q = richtig / items.length;
      F.body.innerHTML = `
        <div class="mgend">
          <p class="stars">${[1, 2, 3].map(n => `<span class="${n <= (q >= .85 ? 3 : q >= .6 ? 2 : q > 0 ? 1 : 0) ? '' : 'off'}">★</span>`).join('')}</p>
          <p><b>${richtig} von ${items.length}</b> richtig · ${F.pts} Punkte</p>
          <button class="btn sm ghost" type="button" id="mgAgain">Noch einmal</button>
        </div>`;
      F.body.querySelector('#mgAgain').onclick = () => A.Judge(host, o);
      o.onDone && o.onDone({ richtig, von: items.length, pts: F.pts });
    }

    F.brief(runde);
  };

  /* ---------- Warnzeichen suchen ---------- */
  /* o: {key,name,briefT,brief,html,treffer:[{sel,why}],onDone} */
  A.Spot = function (host, o) {
    const F = frame(host, o);
    let gefunden = 0, fehl = 0;
    const ziel = o.treffer.length;

    function start() {
      F.body.innerHTML = `<p class="mgcount">Finde die <b>${ziel} Warnzeichen</b>. Tippe sie an.</p>
        <div class="mgspot">${o.html}</div>
        <p class="mgfound"><b>0</b> von ${ziel} gefunden</p>`;
      const zaehler = F.body.querySelector('.mgfound b');
      o.treffer.forEach(t => {
        const el = F.body.querySelector(t.sel);
        if (!el) return;
        el.classList.add('spot');
        el.onclick = () => {
          if (el.classList.contains('got')) return;
          el.classList.add('got');
          gefunden++; zaehler.textContent = gefunden;
          F.pop(t.why, 15, true);
          if (gefunden === ziel) setTimeout(ende, 1200);
        };
      });
      F.body.querySelectorAll('.mgspot').forEach(z => {
        z.addEventListener('click', e => {
          if (e.target.closest('.spot')) return;
          fehl++;
          F.pop('Da ist nichts. Schau genauer hin.', 0, false);
        });
      });
    }

    function ende() {
      F.popz.innerHTML = '';
      F.body.innerHTML = `<div class="mgend">
        <p class="stars">${[1, 2, 3].map(n => `<span class="${n <= (fehl <= 1 ? 3 : fehl <= 4 ? 2 : 1) ? '' : 'off'}">★</span>`).join('')}</p>
        <p>Alle ${ziel} gefunden · ${F.pts} Punkte${fehl ? ` · ${fehl} Fehlgriffe` : ' · kein Fehlgriff'}</p>
        <button class="btn sm ghost" type="button" id="mgAgain">Noch einmal</button></div>`;
      F.body.querySelector('#mgAgain').onclick = () => A.Spot(host, o);
      o.onDone && o.onDone({ gefunden, fehl, pts: F.pts });
    }

    F.brief(start);
  };

  /* ---------- Der schmale Grat: den engen Bereich treffen ---------- */
  /* o: {key,name,briefT,brief,zone:[von,bis],runden,onDone}  Werte 0..100, ohne Einheit. */
  A.Grat = function (host, o) {
    const F = frame(host, o);
    const R = o.runden || 4;
    let r = 0, treffer = 0, zone = null;

    function neueZone() {
      const w = o.breite || 12;
      const von = 26 + Math.random() * (62 - w);
      zone = [von, von + w];
    }

    function runde() {
      if (r >= R) return ende();
      neueZone();
      F.body.innerHTML = `
        <p class="mgcount">Versuch ${r + 1} von ${R}</p>
        <div class="grat">
          <div class="gheart"><span class="gh">🫀</span><span class="gbeat"></span></div>
          <div class="gscale">
            <span class="gzone" style="left:${zone[0]}%;width:${zone[1] - zone[0]}%"></span>
            <span class="gmark"></span>
          </div>
          <input type="range" min="0" max="100" value="0" step="1" class="grange" aria-label="Menge einstellen">
          <p class="gtext">Noch zu wenig. Der Herzschlag bleibt schwach.</p>
          <button class="btn gold" type="button" id="gGo">Geben</button>
        </div>`;
      const rng = F.body.querySelector('.grange'), mark = F.body.querySelector('.gmark'),
        txt = F.body.querySelector('.gtext'), herz = F.body.querySelector('.gheart');
      const stand = () => {
        const v = +rng.value;
        mark.style.left = v + '%';
        const inZ = v >= zone[0] && v <= zone[1];
        const drueber = v > zone[1];
        herz.dataset.s = inZ ? 'gut' : drueber ? 'zuviel' : 'wenig';
        txt.textContent = inZ ? 'Der Herzschlag wird ruhig und kräftig. Genau hier wirkt es.'
          : drueber ? 'Der Herzschlag stolpert. Das ist zu viel.'
            : 'Noch zu wenig. Der Herzschlag bleibt schwach.';
        txt.className = 'gtext ' + (inZ ? 'ok' : drueber ? 'no' : '');
      };
      rng.oninput = stand; stand();
      F.body.querySelector('#gGo').onclick = () => {
        const v = +rng.value, inZ = v >= zone[0] && v <= zone[1];
        rng.disabled = true;
        if (inZ) { treffer++; F.pop('Getroffen. Der schmale Bereich zwischen zu wenig und zu viel.', 20, true); }
        else if (v > zone[1]) F.pop('Zu viel. Beim Fingerhut liegt genau hier die Gefahr.', 0, false);
        else F.pop('Zu wenig. Es passiert nichts.', 0, false);
        r++;
        setTimeout(runde, inZ ? 1600 : 2500);
      };
    }

    function ende() {
      F.popz.innerHTML = '';
      F.body.innerHTML = `<div class="mgend">
        <p class="stars">${[1, 2, 3].map(n => `<span class="${n <= (treffer >= R - 1 ? 3 : treffer >= R / 2 ? 2 : treffer ? 1 : 0) ? '' : 'off'}">★</span>`).join('')}</p>
        <p><b>${treffer} von ${R}</b> getroffen · ${F.pts} Punkte</p>
        <p class="small muted">Der grüne Bereich lag jedes Mal woanders und war immer schmal. Genau das meint „der schmale Grat“.</p>
        <button class="btn sm ghost" type="button" id="mgAgain">Noch einmal</button></div>`;
      F.body.querySelector('#mgAgain').onclick = () => A.Grat(host, o);
      o.onDone && o.onDone({ treffer, von: R, pts: F.pts });
    }

    F.brief(runde);
  };
})();
