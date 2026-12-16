// Expertenmodus: Nach einer Mission schreibt das Kind einen eigenen Text. Die Lehrkraft lässt ihn bewerten und vergibt Extrapunkte.
window.AbwehrExperte = (function () {
  'use strict';
  var TASKS = {
    m2: { title: 'Mission 2',
      word: 'Fresszellen heißen in der Fachsprache <b>Phagozyten</b>. Es gibt große (Makrophagen) und kleine (neutrophile Granulozyten). Eiter besteht vor allem aus toten kleinen Fresszellen. Das Auffressen heißt <b>Phagozytose</b>.',
      task: 'Erkläre in 3 bis 5 Sätzen, was in deinem Körper passiert, wenn Bakterien in eine Wunde kommen. Benutze die Wörter Fresszelle, Entzündung und Fieber.',
      extra: 'Benutze auch das Fachwort Phagozytose. Oder erkläre, warum Eiter zeigt, dass die Abwehr arbeitet.',
      starts: ['Wenn Bakterien in eine Wunde kommen, …', 'Die Fresszellen …', 'Bei einer Entzündung …', 'Fieber hilft dem Körper, weil …'],
      words: ['Fresszelle', 'Entzündung', 'Fieber'],
      expect: 'Fresszellen erkennen Bakterien als fremd, umfließen und verdauen sie (Phagozytose). Sie rufen mit Botenstoffen Hilfe: Bei der Entzündung werden die Adern weiter, mehr Blut fließt zur Wunde und bringt weitere Fresszellen; Flüssigkeit tritt ins Gewebe. Die Stelle wird rot, warm und dick. Eiter besteht aus toten Fresszellen und Bakterienresten. Breitet sich die Infektion aus, erreichen Botenstoffe das Gehirn; es stellt die Körpertemperatur höher (Fieber). Bei Fieber arbeitet die Abwehr schneller, viele Bakterien vermehren sich langsamer. Das alles ist die unspezifische Abwehr: schnell und gegen alle Erreger gleich.' },
    m3: { title: 'Mission 3',
      word: 'Die T-Killerzelle löst in der befallenen Zelle den programmierten Zelltod aus. Er heißt <b>Apoptose</b>. Die Zelle platzt dabei nicht, sie zerfällt geordnet.',
      task: 'Erkläre in 3 bis 5 Sätzen, wie dein Körper ein Virus bekämpft, das sich in Körperzellen versteckt. Benutze die Wörter Antigen, T-Helferzelle und T-Killerzelle.',
      extra: 'Benutze auch das Fachwort Apoptose. Oder erkläre, warum T-Killerzellen gesunde Zellen verschonen.',
      starts: ['Viren verstecken sich …', 'Eine Fresszelle zeigt …', 'Die passende T-Helferzelle …', 'Die T-Killerzellen …'],
      words: ['Antigen', 'T-Helferzelle', 'T-Killerzelle'],
      expect: 'Viren dringen in Körperzellen ein und vermehren sich dort; Fresszellen erreichen sie in der Zelle nicht. Eine Fresszelle zeigt ein Bruchstück des Virus (Antigen, Erkennungsmerkmal) auf ihrer Oberfläche. Nur die genau passende T-Helferzelle erkennt es, vermehrt sich und aktiviert mit Botenstoffen die passenden T-Killerzellen (auch richtig: „ruft“, „Killerzellen“). T-Killerzellen erkennen befallene Körperzellen an den Virus-Bruchstücken auf deren Oberfläche und lösen in ihnen den Zelltod aus; die Viren darin gehen mit zugrunde. Gesunde Zellen bleiben verschont, weil sie keine Virus-Bruchstücke zeigen. Das ist die spezifische Abwehr: Sie braucht Tage und passt genau zu einem Erreger.' },
    m4: { title: 'Mission 4',
      word: 'Die Stelle auf dem Antigen, an die ein Antikörper bindet, heißt in der Fachsprache <b>Epitop</b>. Antikörper nennt man auch <b>Immunglobuline</b>.',
      task: 'Erkläre in 3 bis 5 Sätzen, wie Antikörper freie Viren unschädlich machen. Benutze die Wörter Plasmazelle, Antikörper und Schlüssel-Schloss-Prinzip.',
      extra: 'Benutze auch das Fachwort Epitop. Oder erkläre den Unterschied zwischen Antigen und Antikörper.',
      starts: ['Die passende B-Zelle …', 'Plasmazellen …', 'Ein Antikörper passt …', 'Blockierte Viren …', 'Am Ende fressen …'],
      words: ['Plasmazelle', 'Antikörper', 'Schlüssel-Schloss-Prinzip'],
      expect: 'Die passende B-Zelle erkennt das Antigen des Virus selbst; die T-Helferzelle gibt das Startsignal. Die B-Zelle teilt sich, aus den meisten Tochterzellen werden Plasmazellen (ebenfalls richtig: „die B-Zelle wird zur Plasmazelle“). Plasmazellen stellen sehr viele Antikörper her. Antikörper sind Y-förmig und passen nach dem Schlüssel-Schloss-Prinzip nur zum Antigen eines bestimmten Erregers. Blut und Gewebeflüssigkeit verteilen sie. Sie heften sich an die Viren und blockieren sie, sodass sie keine Zellen mehr befallen können. Ein Antikörper kann mit seinen zwei Armen zwei Viren verbinden; viele Antikörper verklumpen viele Viren. Fresszellen fressen die Klumpen. Antikörper töten nicht selbst. Antikörper sind keine Zellen, sondern Eiweißteilchen. Das Antigen gehört zum Erreger, den Antikörper baut der Körper.' }
  };
  var MIN = 80, MAX = 600, timer = null, waitT = null, watchT = null, noteOpen = false;
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function store() { try { return JSON.parse(localStorage.getItem('abwehr-ex') || '{}') || {}; } catch (e) { return {}; } }
  function keep(d) { try { localStorage.setItem('abwehr-ex', JSON.stringify(d)); } catch (e) {} }
  function hide() { clearInterval(timer); clearInterval(waitT); timer = waitT = null; }

  // Der Kasten erscheint erst, wenn die Lehrkraft den Expertenmodus freischaltet.
  // Das kann auch später passieren: Deshalb fragt das Gerät alle paar Sekunden nach.
  function show(m, room) {
    var box = $('ex-box'), NET = window.AbwehrNet, T = TASKS[m]; hide();
    if (!box || !T) return;
    box.hidden = true; box.innerHTML = '';
    if (!room || !NET || !NET.on) return;
    watch(room);
    function ask() { NET.roomMeta(room).then(function (meta) { if (meta && meta.ex && box.hidden) { clearInterval(waitT); waitT = null; render(box, m, room, T, NET); } }).catch(function () {}); }
    ask(); waitT = setInterval(ask, 8000);
  }
  function render(box, m, room, T, NET) {
    var who = (($('sysname') || {}).value || '').trim().toLowerCase(), d = store();
    if (d.code !== room || (d.who && who && d.who !== who)) { d = { code: room }; }
    if (who) d.who = who; keep(d);
    var mine = d[m] || {};
    box.hidden = false; box.className = 'experte-box';
    box.innerHTML = '<b class="ex-h">Expertenmodus: Extrapunkte für deinen Text</b>' +
      '<p><b>Deine Aufgabe:</b> ' + esc(T.task) + '</p>' +
      '<div class="tools"><button class="chip" id="ex-read" type="button">Aufgabe vorlesen</button><button class="chip" id="ex-help" type="button" aria-expanded="false">Hilfe: Satzanfänge zeigen</button></div>' +
      '<ul class="help-list" id="ex-starts" hidden>' + T.starts.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' +
      '<p class="ex-word"><small>Für Profis</small>' + T.word + ' ' + esc(T.extra) + '</p>' +
      '<textarea id="ex-text" maxlength="' + MAX + '" rows="6" placeholder="Schreib hier deinen Text in eigenen Worten." aria-label="Dein Text"></textarea>' +
      '<p class="small dim" id="ex-warn">Lies deinen Text vor dem Abschicken noch einmal durch. Danach kannst du ihn nicht mehr ändern.</p><div class="row"><span class="small dim" id="ex-count"></span><button class="btn" id="ex-send" type="button">An die Lehrkraft schicken</button></div>' +
      '<p class="small" id="ex-msg" role="status"></p><div id="ex-result" hidden></div>';
    var ta = $('ex-text'), btn = $('ex-send'), msg = $('ex-msg');
    ta.value = mine.t || '';
    $('ex-read').addEventListener('click', function () { if (window.AbwehrUI) window.AbwehrUI.say(T.task, this); });
    $('ex-help').addEventListener('click', function () { var l = $('ex-starts'); l.hidden = !l.hidden; this.setAttribute('aria-expanded', !l.hidden); this.textContent = l.hidden ? 'Hilfe: Satzanfänge zeigen' : 'Satzanfänge ausblenden'; });
    function count() { var n = ta.value.trim().length; $('ex-count').textContent = n < MIN ? 'Noch ' + (MIN - n) + ' Zeichen bis zum Abschicken' : n + ' von ' + MAX + ' Zeichen'; }
    function sent() { ta.readOnly = true; btn.hidden = true; var w = $('ex-warn'); if (w) w.hidden = true; msg.className = 'small ok'; msg.textContent = 'Dein Text ist bei deiner Lehrkraft. Die Bewertung erscheint hier.'; poll(); timer = setInterval(poll, 8000); }
    function poll() {
      NET.myBonus(room).then(function (b) {
        if (!b || !b[m]) return; clearInterval(timer); timer = null;
        var r = $('ex-result'); if (!r) return; r.hidden = false; msg.textContent = '';
        r.innerHTML = '<b>+' + (+b[m].p || 0) + ' Extrapunkte</b>' + (b[m].c ? '<span>' + esc(b[m].c) + '</span>' : '');
      }).catch(function () {});
    }
    ta.addEventListener('input', function () { count(); if (!mine.sent) { d[m] = { t: ta.value }; keep(d); } });
    btn.addEventListener('click', function () {
      var text = ta.value.trim();
      if (text.length < MIN) { msg.className = 'small no'; msg.textContent = 'Dein Text ist noch zu kurz. Schreib mindestens ' + MIN + ' Zeichen. Das sind etwa 2 bis 3 Sätze.'; return; }
      btn.disabled = true; msg.className = 'small dim'; msg.textContent = 'Wird gesendet …';
      NET.putText(room, m, text.slice(0, MAX)).then(function () { mine = d[m] = { t: text, sent: true }; keep(d); sent(); })
        .catch(function (e) { btn.disabled = false; msg.className = 'small no'; msg.textContent = e && e.code === 'DENIED' ? 'Das Senden ist nicht erlaubt. Sag deiner Lehrkraft Bescheid.' : 'Das Senden hat nicht geklappt. Versuch es noch einmal.'; });
    });
    count(); if (mine.sent) sent();
    // Angefangener Text: vor dem Weitergehen einmal nachfragen, damit er nicht liegen bleibt.
    var asked = false;
    if (!box._guard) { box._guard = true; document.addEventListener('click', function (ev) {
      var t = ev.target.closest && ev.target.closest('#again, #again-pro, .cliff a, .missions a'); var a2 = $('ex-text');
      if (!t || !a2 || box.hidden || a2.readOnly || !a2.value.trim() || box._asked) return;
      box._asked = true; ev.preventDefault(); ev.stopImmediatePropagation();
      var m2 = $('ex-msg'); m2.className = 'small no'; m2.textContent = 'Dein Text ist noch nicht abgeschickt. Schick ihn ab. Oder tippe noch einmal auf den Knopf, dann geht es ohne Abschicken weiter.';
      box.scrollIntoView({ block: 'center' });
    }, true); }
    box._asked = false;
  }
  // Die Bewertung kommt oft erst, wenn das Kind schon weiterspielt. Deshalb fragt jede Seite nach
  // und zeigt neue Extrapunkte auf dem Start- und dem Ergebnisbild an, egal zu welcher Mission sie gehören.
  function watch(room) {
    var NET = window.AbwehrNet; if (watchT || !room || !NET || !NET.on) return;
    function check() {
      var q; try { q = NET.myBonus(room); } catch (err) { return; }
      q.then(function (b) {
        if (!b) return; var d = store(); if (d.code !== room) return;
        var seen = d.seen || {}, sum = 0, fresh = null;
        Object.keys(b).forEach(function (m) { if (!TASKS[m] || !b[m]) return; sum += +b[m].p || 0; if (!fresh && seen[m] !== (b[m].t || 1)) fresh = m; });
        var note = $('board-note'), line = $('ex-sum');
        if (note && sum) { if (!line) { line = document.createElement('p'); line.id = 'ex-sum'; line.className = 'small ok'; note.parentNode.insertBefore(line, note.nextSibling); }
          line.textContent = 'Dazu kommen ' + sum + ' Extrapunkte für deine Expertentexte.'; }
        if (fresh && !noteOpen && document.querySelector('#start.on, #result.on')) {
          noteOpen = true; var n = document.createElement('div'); n.id = 'ex-note'; n.setAttribute('role', 'status');
          n.innerHTML = '<b>Dein Text zu ' + esc(TASKS[fresh].title) + ' ist bewertet: +' + (+b[fresh].p || 0) + ' Extrapunkte</b>' + (b[fresh].c ? '<span>' + esc(b[fresh].c) + '</span>' : '') + '<button class="btn" type="button">OK</button>';
          n.querySelector('button').addEventListener('click', function () { var d2 = store(); d2.seen = d2.seen || {}; d2.seen[fresh] = b[fresh].t || 1; keep(d2); n.remove(); noteOpen = false; check(); });
          document.body.appendChild(n);
        }
      }).catch(function () {});
    }
    // Beginnt das Spiel, verschwindet der Hinweis und kommt auf dem nächsten Start- oder Ergebnisbild wieder.
    document.addEventListener('click', function () { setTimeout(function () { var n = $('ex-note'); if (n && !document.querySelector('#start.on, #result.on')) { n.remove(); noteOpen = false; } }, 50); });
    check(); watchT = setInterval(check, 12000);
  }
  (function () { var d = store(), any = false; for (var m in TASKS) if (d[m] && d[m].sent) any = true; if (d.code && any) setTimeout(function () { watch(d.code); }, 1500); })();
  return { TASKS: TASKS, show: show, hide: hide };
})();
