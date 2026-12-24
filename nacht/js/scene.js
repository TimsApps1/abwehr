/* Nachtdienst – Szenen: bildschirmfüllender Einstieg in eine Station.
   Ein Bild, wenige Sätze, ein Tipp — dann geht es los. So wenig Lesen wie möglich. */
(function () {
  'use strict';
  const A = window.ND;

  /* opts: { img, alt, beats:[…], onEnd(res) }
     beat: { say:[…], who, btn }            Sprechen, Satz für Satz
           { ask:{id,q,opts:[{t,ok,fb}]} }  eine schnelle Frage mit großen Flächen
           { line, btn, big:true }          ein Satz, dann weiter
     Jeder beat darf glow:{x,y} haben: eine pulsende Stelle im Bild. */
  A.scene = function (opts) {
    const api = {};
    const el = document.createElement('div');
    el.className = 'scn';
    el.innerHTML =
      '<div class="scnimg"><img alt=""></div>' +
      '<div class="scnveil"></div>' +
      '<div class="scnglow" hidden></div>' +
      '<div class="scnin"></div>' +
      '<button class="scnskip" type="button">Vorspann überspringen</button>';
    document.body.appendChild(el);
    const img = el.querySelector('img'), inn = el.querySelector('.scnin'),
      glow = el.querySelector('.scnglow');
    if(opts.klingel) A.ton && A.ton.klingel();
    img.src = opts.img;
    img.alt = opts.alt || '';

    let i = 0;
    const res = { answers: {} };

    let zu = false;
    function done() {
      if (zu) return; zu = true;
      el.classList.add('out');
      setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 320);
      opts.onEnd && opts.onEnd(res);
    }
    /* Wer waehrend der Szene zurueckwischt, liess bisher eine tote Vollbild-
       schicht ueber der Startseite stehen. Darum raeumt A.route sie jetzt ab. */
    api.close = () => { if (zu) return; zu = true; if (el.parentNode) el.parentNode.removeChild(el); };
    /* "Vorspann überspringen" springt nur über die Erzählung, nicht über eine
       bewertete Frage. Vorher ging mit einem Tippen auch die Punktfrage verloren. */
    el.querySelector('.scnskip').onclick = () => {
      while (i < opts.beats.length && !opts.beats[i].ask) i++;
      if (i >= opts.beats.length) return done();
      el.querySelector('.scnskip').hidden = true;
      next();
    };

    function setGlow(g) {
      if (!g) { glow.hidden = true; return; }
      glow.hidden = false;
      glow.style.left = g.x + '%'; glow.style.top = g.y + '%';
    }

    function next() {
      if (i >= opts.beats.length) { done(); return; }
      const b = opts.beats[i++];
      setGlow(b.glow);
      inn.classList.remove('on');
      setTimeout(() => render(b), 180);
    }

    function render(b) {
      inn.innerHTML = '';
      if (b.say) {
        const box = document.createElement('div');
        box.className = 'scnsay';
        box.innerHTML = (b.who ? '<span class="scnwho">' + A.esc(b.who) + '</span>' : '') +
          b.say.map(t => '<p>' + t + '</p>').join('');
        inn.appendChild(box);
        addBtn(b.btn || 'Weiter', next);
      } else if (b.ask) {
        const q = document.createElement('div');
        q.className = 'scnq';
        q.innerHTML = '<h3>' + b.ask.q + '</h3>';
        inn.appendChild(q);
        const wrap = document.createElement('div');
        wrap.className = 'scnopts';
        inn.appendChild(wrap);
        let picked = false;
        A.shuffle(b.ask.opts.slice()).forEach(o => {
          const btn = document.createElement('button');
          btn.type = 'button'; btn.className = 'scnopt'; btn.textContent = o.t;
          btn.onclick = () => {
            if (picked) return; picked = true;
            btn.classList.add(o.ok ? 'ok' : 'no');
            A.ton && (o.ok ? A.ton.gut() : A.ton.schlecht());
            /* Vorher blieb bei einer falschen Antwort offen, welche richtig war. */
            wrap.querySelectorAll('button').forEach((x, k) => {
              x.disabled = true;
              if (!o.ok && x.textContent === (b.ask.opts.find(y=>y.ok)||{}).t) x.classList.add('ok');
            });
            res.answers[b.ask.id] = !!o.ok;
            const fb = document.createElement('div');
            fb.className = 'scnfb ' + (o.ok ? 'ok' : 'no');
            fb.textContent = o.ok ? o.fb : o.fb + ' Richtig wäre: ' + (b.ask.opts.find(y=>y.ok)||{}).t;
            inn.appendChild(fb);
            addBtn(b.btn || 'Weiter', next);
          };
          wrap.appendChild(btn);
        });
      } else {
        const p = document.createElement('div');
        p.className = 'scnline' + (b.big ? ' big' : '');
        p.innerHTML = b.line;
        inn.appendChild(p);
        addBtn(b.btn || 'Weiter', next);
      }
      requestAnimationFrame(() => inn.classList.add('on'));
    }

    function addBtn(label, fn) {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'btn gold big scnbtn'; b.textContent = label;
      b.onclick = fn;
      inn.appendChild(b);
    }

    next();
    api.done = done;
    return api;
  };
})();