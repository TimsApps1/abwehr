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
          <button class="mghelp" type="button" title="Spielregeln noch einmal zeigen">Regeln</button>
          <span class="mgpts">Spielpunkte <b class="mgp">0</b></span>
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
      /* Die Toene gab es, benutzt hat sie nur core.js - die Spiele waren stumm. */
      if (plus) { F.add(plus); A.ton.plus(); } else if (ok === false) A.ton.schlecht();
    };
    /* Die Regeln lassen sich jederzeit wieder aufrufen. Vorher gab es sie
       genau einmal pro Gerät - wer das iPad tauscht, stand ohne da. */
    host.querySelector('.mghelp').onclick = () => {
      const d = host.querySelector('.mgbrief');
      if (!d.hidden) return;
      F.el.classList.add('briefing'); d.hidden = false;
      d.querySelector('button').textContent = 'Weiterspielen';
      d.querySelector('button').onclick = () => {
        d.hidden = true; F.el.classList.remove('briefing');
      };
    };
    F.brief = go => {
      const d = host.querySelector('.mgbrief');
      if (A.seen(o.key)) return go();
      /* Solange erklärt wird, steht die Karte im Textfluss. Sonst wäre der Rahmen
         nur so hoch wie der leere Spielbereich und der Knopf läge außerhalb. */
      F.el.classList.add('briefing');
      d.hidden = false;
      d.querySelector('button').onclick = () => {
        d.hidden = true; F.el.classList.remove('briefing'); A.markSeen(o.key); go();
      };
    };
    return F;
  }

  /* ---------- Sortieren unter Rückmeldung ---------- */
  /* o: {key,name,briefT,brief,buckets:[{id,t,sub}],items:[{t,sub,b,why}],onDone(res)} */
  A.Judge = function (host, o) {
    const F = frame(host, o);
    const items = A.shuffle(o.items.slice());
    let i = 0, richtig = 0, serie = 0, beste = 0;

    function runde() {
      if (i >= items.length) return ende();
      const it = items[i];
      F.body.innerHTML = `
        <p class="mgcount">Karte ${i + 1} von ${items.length}
          <span class="mgserie${serie >= 2 ? ' an' : ''}">${serie >= 2 ? '🔥 ' + serie + ' in Folge' : ''}</span></p>
        <div class="mgcard"><b>${it.t}</b>${it.sub ? `<span>${it.sub}</span>` : ''}</div>
        <div class="mgbucks">${o.buckets.map(b =>
          `<button class="mgbuck" type="button" data-b="${b.id}"><b>${b.t}</b>${b.sub ? `<span>${b.sub}</span>` : ''}</button>`).join('')}</div>
        <div class="mgweiter"></div>`;
      F.body.querySelectorAll('.mgbuck').forEach(btn => {
        btn.onclick = () => {
          F.body.querySelectorAll('.mgbuck').forEach(x => x.disabled = true);
          const ok = btn.dataset.b === it.b;
          btn.classList.add(ok ? 'ok' : 'no');
          if (!ok) F.body.querySelector(`[data-b="${it.b}"]`).classList.add('ok');
          if (ok){ richtig++; serie++; if(serie > beste) beste = serie; }
          else serie = 0;
          /* Serienbonus: drei richtige hintereinander bringen zusaetzliche
             Spielpunkte. Das gibt einen Grund, nicht zu raten. */
          const bonus = ok && serie >= 3 ? 5 : 0;
          F.pop(it.why + (bonus ? ' <b>Serie: +' + bonus + '</b>' : ''), ok ? 10 + bonus : 0, ok);
          const weiter = () => { F.popz && (F.popz.innerHTML = ''); i++; runde(); };
          /* Das Tempo bestimmt das Kind. Vorher waren es feste 1,6 bzw. 2,3
             Sekunden Zusehen je Karte, bei neun Karten rund 18 Sekunden. */
          if (ok) setTimeout(weiter, 900);
          else {
            const w = A.h('<button class="btn sm" type="button">Verstanden, weiter</button>');
            w.onclick = weiter;
            F.body.querySelector('.mgweiter').append(w);
          }
        };
      });
    }

    function ende() {
      F.popz.innerHTML = '';
      const q = richtig / items.length;
      F.body.innerHTML = `
        <div class="mgend">
          <p class="stars">${[1, 2, 3].map(n => `<span class="${n <= (q >= .85 ? 3 : q >= .6 ? 2 : q > 0 ? 1 : 0) ? '' : 'off'}">★</span>`).join('')}</p>
          <p><b>${richtig} von ${items.length}</b> richtig · ${F.pts} Punkte${beste >= 3 ? ' · längste Serie 🔥 ' + beste : ''}</p>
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
    const MAXFEHL = o.maxFehl || 8;

    function start() {
      F.body.innerHTML = `<p class="mgcount">Finde die <b>${ziel} Warnzeichen</b>. Tippe sie an.</p>
        <div class="mgspot">${o.html}</div>
        <p class="mgfound"><b>0</b> von ${ziel} gefunden · höchstens ${MAXFEHL} Fehlgriffe</p>`;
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
      /* Fehlgriffe kosten jetzt etwas. Vorher kam man mit blindem Tippen durch,
         ohne eine Zeile zu lesen - und das Lernziel war genau das Lesen. */
      F.body.querySelectorAll('.mgspot').forEach(z => {
        z.addEventListener('click', e => {
          if (e.target.closest('.spot')) return;
          fehl++;
          const rest = MAXFEHL - fehl;
          if (rest <= 0) { F.pop('Zu viele Fehlgriffe. Schau dir die Seite in Ruhe an.', 0, false); return setTimeout(ende, 1600); }
          F.pop(`Da ist nichts. Noch ${rest} Fehlgriff${rest===1?'':'e'} frei.`, 0, false);
          zaehler.parentNode.dataset.fehl = fehl;
        });
      });
    }

    function ende() {
      F.popz.innerHTML = '';
      F.body.innerHTML = `<div class="mgend">
        <p class="stars">${[1, 2, 3].map(n => `<span class="${n <= (gefunden<ziel ? 0 : fehl <= 1 ? 3 : fehl <= 4 ? 2 : 1) ? '' : 'off'}">★</span>`).join('')}</p>
        <p>${gefunden} von ${ziel} gefunden · ${F.pts} Punkte${fehl ? ` · ${fehl} Fehlgriffe` : ' · kein Fehlgriff'}</p>
        ${gefunden < ziel ? '<p class="small muted">Lies die Seite Zeile für Zeile. Jedes Warnzeichen steht im Text, nicht im Bild.</p>' : ''}
        <button class="btn sm ghost" type="button" id="mgAgain">Noch einmal</button></div>`;
      F.body.querySelector('#mgAgain').onclick = () => A.Spot(host, o);
      o.onDone && o.onDone({ gefunden, fehl, pts: F.pts });
    }

    F.brief(start);
  };

  /* ---------- Der schmale Grat: vorsichtig herantasten ---------- */
  /* o: {key,name,briefT,brief,runden,breite,onDone}
     Kein sichtbarer Zielbereich. Das Kind erfaehrt nur, wie das Herz antwortet,
     und muss sich von unten herantasten. Wer zu hoch einsteigt, schadet. */
  A.Grat = function (host, o) {
    const F = frame(host, o);
    const R = o.runden || 3;        /* Zahl der Patienten */
    const VERSUCHE = 5;
    const PUNKTE = [20, 16, 12, 8, 5];
    let r = 0, geschafft = 0, zone = null, v_nr = 0, hoechste = -1;

    function neueZone() {
      const w = o.breite || 11;
      const von = 24 + Math.random() * (64 - w);
      zone = [von, von + w];
    }

    function runde() {
      if (r >= R) return ende();
      neueZone(); v_nr = 0; hoechste = -1;
      F.body.innerHTML = `
        <p class="mgcount">Patient ${r + 1} von ${R}</p>
        <div class="grat">
          <div class="gheart"><span class="gh">\u{1FAC0}</span></div>
          <p class="gtext">Das Herz schlägt schwach. Stell eine Menge ein und gib sie.</p>
          <div class="gscale"><span class="gmark"></span></div>
          <input type="range" min="0" max="100" value="8" step="1" class="grange" aria-label="Menge einstellen, von wenig bis viel">
          <p class="glabels"><span>wenig</span><span>viel</span></p>
          <ul class="glog"></ul>
          <button class="btn gold" type="button" id="gGo">Geben</button>
        </div>`;
      const rng = F.body.querySelector('.grange'), mark = F.body.querySelector('.gmark'),
        txt = F.body.querySelector('.gtext'), herz = F.body.querySelector('.gheart'),
        log = F.body.querySelector('.glog');
      /* Der Regler verraet nichts. Er zeigt nur, wo er steht. */
      const stand = () => { mark.style.left = rng.value + '%'; };
      rng.oninput = stand; stand();

      F.body.querySelector('#gGo').onclick = () => {
        const v = +rng.value;
        if (v === hoechste) {
          txt.textContent = 'Dieselbe Menge noch einmal ändert nichts. Schieb den Regler ein Stück höher.';
          return;
        }
        if (v <= hoechste) {
          txt.textContent = 'Weniger als beim letzten Mal bringt nichts. Geh höher.';
          txt.className = 'gtext no'; return;
        }
        v_nr++;
        const inZ = v >= zone[0] && v <= zone[1], drueber = v > zone[1];
        hoechste = v;
        mark.dataset.s = inZ ? 'gut' : drueber ? 'zuviel' : 'wenig';
        herz.dataset.s = inZ ? 'gut' : drueber ? 'zuviel' : 'wenig';
        /* Wer zu wenig gibt, erfaehrt ob er nah dran ist. So wird aus Raten
           ein Herantasten - und die Runde ist ueberhaupt zu schaffen. */
        const nah = !inZ && !drueber && (zone[0] - v) <= 14;
        const li = document.createElement('li');
        li.className = inZ ? 'ok' : drueber ? 'no' : '';
        li.innerHTML = `<span>${v_nr}. Gabe: ${inZ ? 'das Herz wird ruhig und kräftig'
          : drueber ? 'das Herz stolpert — zu viel'
          : nah ? 'der Herzschlag wird etwas kräftiger' : 'keine Veränderung'}</span>`;
        log.appendChild(li);

        if (inZ) {
          geschafft++;
          txt.textContent = 'Getroffen. Genau hier wirkt es.'; txt.className = 'gtext ok';
          rng.disabled = true;
          F.pop(`Getroffen in Gabe ${v_nr}. Von unten herantasten ist der sichere Weg.`, PUNKTE[v_nr - 1], true);
          r++; setTimeout(runde, 1500); return;
        }
        if (drueber) {
          txt.textContent = 'Das Herz stolpert. Darüber darf man nicht gehen.'; txt.className = 'gtext no';
          rng.disabled = true;
          F.pop('Zu viel auf einmal. Der wirksame Bereich lag darunter — deshalb tastet man sich von unten heran.', 0, false);
          r++; setTimeout(runde, 2200); return;
        }
        txt.textContent = nah
          ? 'Der Herzschlag wird etwas kräftiger. Du bist nah dran — jetzt nur ein kleines Stück höher.'
          : 'Keine Veränderung. Da fehlt noch einiges.';
        txt.className = 'gtext';
        if (v_nr >= VERSUCHE) {
          rng.disabled = true;
          F.pop('Die Schritte waren zu klein. Der wirksame Bereich lag noch darüber.', 0, false);
          r++; setTimeout(runde, 2000);
        }
      };
    }

    function ende() {
      F.popz.innerHTML = '';
      const st = geschafft >= R ? 3 : geschafft >= 2 ? 2 : geschafft ? 1 : 0;
      F.body.innerHTML = `<div class="mgend">
        <p class="stars">${[1, 2, 3].map(n => `<span class="${n <= st ? '' : 'off'}">\u2605</span>`).join('')}</p>
        <p><b>${geschafft} von ${R}</b> Patienten richtig eingestellt \u00b7 ${F.pts} Punkte</p>
        <p class="small muted">Der wirksame Bereich war nie zu sehen und lag jedes Mal woanders. Deshalb beginnt man niedrig und geht in kleinen Schritten höher \u2014 das nennt man <i>eindosieren</i>.</p>
        <button class="btn sm ghost" type="button" id="mgAgain">Noch einmal</button></div>`;
      F.body.querySelector('#mgAgain').onclick = () => A.Grat(host, o);
      o.onDone && o.onDone({ treffer: geschafft, von: R, pts: F.pts });
    }

    F.brief(runde);
  };
})();
