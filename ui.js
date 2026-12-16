// Gemeinsame Bedienhilfen für alle Missionen: Vorlesen, Pause, Fragenzähler, Rückfrage beim Start ohne Spielcode.
(function () {
  'use strict';
  function $(id) { return document.getElementById(id); }
  var speaking = null;
  // Liest einen kurzen Text mit der Stimme des Geräts vor. Zweites Tippen auf denselben Knopf stoppt.
  function say(text, btn) {
    try {
      var same = speaking && speaking === btn; speechSynthesis.cancel();
      if (speaking) speaking.classList.remove('playing'); speaking = null;
      if (same || !text) return;
      var u = new SpeechSynthesisUtterance(text); u.lang = 'de-DE'; u.rate = 0.92;
      u.onend = function () { if (speaking === btn) { btn.classList.remove('playing'); speaking = null; } };
      if (btn) { speaking = btn; btn.classList.add('playing'); }
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  window.AbwehrUI = { say: say };

  /* Lädt das Spiel nicht (kein Internet, gesperrte Adresse), bleibt der Startknopf sonst stumm. */
  function loadFail() { var m = $('start-msg'); if (m) m.textContent = 'Das Spiel konnte nicht geladen werden. Prüfe das Internet und lade die Seite neu.'; }
  if ($('go') && !window.THREE) loadFail();
  window.addEventListener('error', function (e) { var t = e.target; if (t && t.tagName === 'SCRIPT' && /game\d?\.js/.test(t.src || '')) loadFail(); }, true);

  /* Quiz: Zähler "Frage 2 von 5" und ein Vorlese-Knopf an jeder Antwort */
  var qa = $('q-answers'), dots = $('q-dots');
  if (dots) {
    var cnt = document.createElement('div'); cnt.id = 'q-count'; cnt.className = 'eyebrow'; dots.parentNode.insertBefore(cnt, dots);
    new MutationObserver(function () {
      var all = dots.children, now = 0; for (var i = 0; i < all.length; i++) if (all[i].classList.contains('now')) now = i + 1;
      cnt.textContent = now ? 'Frage ' + now + ' von ' + all.length : '';
    }).observe(dots, { childList: true });
  }
  if (qa) {
    new MutationObserver(function () {
      [].slice.call(qa.children).forEach(function (el) {
        if (!el.classList.contains('ans')) return;
        var row = document.createElement('div'); row.className = 'ans-row'; qa.insertBefore(row, el); row.appendChild(el);
        var b = document.createElement('button'); b.type = 'button'; b.className = 'say'; b.setAttribute('aria-label', 'Antwort vorlesen: ' + el.textContent);
        b.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M3 9v6h4l5 4V5L7 9H3zm12.5 3a4 4 0 0 0-2.2-3.6v7.2a4 4 0 0 0 2.2-3.6zM13.3 3.6v2.1a6.5 6.5 0 0 1 0 12.6v2.1a8.6 8.6 0 0 0 0-16.8z"/></svg>';
        b.addEventListener('click', function () { say(el.textContent, b); });
        row.appendChild(b);
      });
    }).observe(qa, { childList: true });
  }

  /* Tipp und Rückmeldung im Quiz: antippen zum Vorlesen */
  var fb = $('q-feedback');
  if (fb) fb.addEventListener('click', function () { say(fb.textContent.replace(/\+\d+ Punkte$/, ''), fb); });

  /* Hochkant ist das Spielfeld kleiner: Hinweis auf dem Startbild */
  var go0 = $('go');
  if (go0) { var tip = document.createElement('p'); tip.className = 'small rot-tip'; tip.textContent = 'Tipp: Dreh dein iPad quer. Dann siehst du das Spielfeld größer.'; var row0 = go0.closest('.row') || go0; row0.parentNode.insertBefore(tip, row0); }

  /* Geteilte iPads: Steht schon ein Name da, kann das nächste Kind mit einem Tipp neu anfangen. */
  var nameIn = $('sysname'), P = window.AbwehrProgress;
  if (nameIn && P && P.name()) {
    var nb = document.createElement('button'); nb.type = 'button'; nb.className = 'chip'; nb.id = 'not-me'; nb.textContent = 'Nicht ' + P.name() + '? Neu anfangen';
    nb.addEventListener('click', function () { P.fresh(); P.setName(''); location.reload(); });
    nameIn.parentNode.appendChild(nb);
  }

  /* Hinweise im Spiel: antippen zum Vorlesen */
  var to = $('toast');
  if (to) to.addEventListener('click', function () { say(to.textContent, to); });

  /* Auftrag im Spiel: antippen zum Vorlesen */
  var hl = $('hud-left');
  if (hl) hl.addEventListener('click', function () { say($('objective').textContent, hl); });

  /* Pause */
  var pb = $('pause'), box = $('pausebox');
  function game() { return window.AbwehrGame || null; }
  if (pb && box) {
    pb.addEventListener('click', function () { var g = game(); if (g && g.pause(true)) { try { speechSynthesis.cancel(); } catch (e) {} box.classList.add('on'); } });
    $('pause-go').addEventListener('click', function () { box.classList.remove('on'); var g = game(); if (g) g.pause(false); });
    $('pause-home').addEventListener('click', function () { location.href = location.pathname + location.search; });
  }

  /* Start ohne Spielcode: einmal nachfragen, damit niemand aus Versehen ohne die Klasse spielt */
  var go = $('go'), asked = false;
  if (go) document.addEventListener('click', function (e) {
    if (e.target !== go) return;
    var row = $('code-row'), code = $('code'), name = $('sysname');
    if (!row || row.hidden || !code || code.value.trim() || asked || !name.value.trim()) return;
    asked = true; e.stopImmediatePropagation(); e.preventDefault();
    $('start-msg').textContent = 'Du hast keinen Spielcode eingetragen. Dann zählen deine Punkte nicht für die Klasse. Trag den Code ein oder tippe noch einmal auf „Mission starten“, um allein zu spielen.';
    code.focus();
  }, true);
})();
