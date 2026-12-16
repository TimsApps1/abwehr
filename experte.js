// Expertenmodus: Nach einer Mission schreibt das Kind einen eigenen Text. Die Lehrkraft lässt ihn bewerten und vergibt Extrapunkte.
window.AbwehrExperte = (function () {
  'use strict';
  var TASKS = {
    m2: { title: 'Mission 2',
      word: 'Fresszellen heißen in der Fachsprache <b>Makrophagen</b>. Das Auffressen eines Erregers nennt man <b>Phagozytose</b>.',
      task: 'Erkläre in 3 bis 5 Sätzen, was in deinem Körper passiert, wenn Bakterien in eine Wunde kommen. Benutze die Wörter Fresszelle, Entzündung und Fieber.',
      words: ['Fresszelle', 'Entzündung', 'Fieber'],
      expect: 'Fresszellen erkennen Bakterien als fremd, umfließen und verdauen sie. Sie rufen mit Botenstoffen Hilfe: Bei der Entzündung fließt mehr Blut zur Wunde und bringt weitere Fresszellen, die Stelle wird rot, warm und dick. Eiter besteht aus toten Fresszellen und Bakterienresten. Fieber bremst die Vermehrung vieler Bakterien und macht die Abwehr schneller. Das alles ist die unspezifische Abwehr: schnell und gegen alle Erreger gleich.' },
    m3: { title: 'Mission 3',
      word: 'Wenn eine Killerzelle einer befallenen Zelle das Signal zum Selbstabbau gibt, nennt man das <b>Apoptose</b> (programmierter Zelltod). Die Zelle platzt dabei nicht, sie zerfällt geordnet.',
      task: 'Erkläre in 3 bis 5 Sätzen, wie dein Körper ein Virus bekämpft, das sich in Körperzellen versteckt. Benutze die Wörter Antigen, T-Helferzelle und Killerzelle.',
      words: ['Antigen', 'T-Helferzelle', 'Killerzelle'],
      expect: 'Viren dringen in Körperzellen ein und vermehren sich dort; Fresszellen erreichen sie in der Zelle nicht. Eine Fresszelle zeigt ein Bruchstück des Virus (Antigen, Erkennungsmerkmal) auf ihrer Oberfläche. Nur die genau passende T-Helferzelle erkennt es, vermehrt sich und ruft mit Botenstoffen passende Killerzellen. Killerzellen erkennen befallene Körperzellen an den Virus-Bruchstücken auf der Hülle und zerstören sie mitsamt den Viren; gesunde Zellen bleiben verschont. Das ist die spezifische Abwehr: Sie braucht Tage und passt genau zu einem Erreger.' }
  };
  TASKS.m4 = { title: 'Mission 4',
    word: 'Die Stelle auf dem Antigen, an die ein Antikörper bindet, heißt in der Fachsprache <b>Epitop</b>. Antikörper nennt man auch <b>Immunglobuline</b>.',
    task: 'Erkläre in 3 bis 5 Sätzen, wie Antikörper freie Viren unschädlich machen. Benutze die Wörter Plasmazelle, Antikörper und Schlüssel-Schloss-Prinzip.',
    words: ['Plasmazelle', 'Antikörper', 'Schlüssel-Schloss-Prinzip'],
    expect: 'Die T-Helferzelle aktiviert die passende B-Zelle. Diese wird zur Plasmazelle und stellt sehr viele Antikörper her. Antikörper sind Y-förmig und passen nach dem Schlüssel-Schloss-Prinzip nur zum Antigen eines bestimmten Erregers. Sie heften sich an die Viren, blockieren sie, sodass sie keine Zellen mehr befallen können, und verbinden sie zu Klumpen. Fresszellen fressen die Klumpen. Antikörper töten nicht selbst.' };
  var MIN = 80, MAX = 600, timer = null;
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function store() { try { return JSON.parse(localStorage.getItem('abwehr-ex') || '{}') || {}; } catch (e) { return {}; } }
  function keep(d) { try { localStorage.setItem('abwehr-ex', JSON.stringify(d)); } catch (e) {} }
  function locked(box) { box.className = 'locked'; box.innerHTML = '<b>Expertenmodus: gesperrt</b><br>Deine Lehrkraft schaltet ihn frei, wenn du die Grundlagen kannst.'; }
  function hide() { clearInterval(timer); timer = null; }

  function show(m, room) {
    var box = $('ex-box'), NET = window.AbwehrNet, T = TASKS[m]; hide();
    if (!box || !T) return;
    locked(box);
    if (!room || !NET || !NET.on) return;
    NET.roomMeta(room).then(function (meta) { if (meta && meta.ex) render(box, m, room, T, NET); }).catch(function () {});
  }
  function render(box, m, room, T, NET) {
    var d = store(); if (d.code !== room) { d = { code: room }; keep(d); }
    var mine = d[m] || {};
    box.className = 'experte-box';
    box.innerHTML = '<b class="ex-h">Expertenmodus</b>' +
      '<p class="ex-word"><small>Fachwissen für Experten</small>' + T.word + '</p>' +
      '<p><b>Deine Aufgabe:</b> ' + esc(T.task) + '</p>' +
      '<textarea id="ex-text" maxlength="' + MAX + '" rows="6" placeholder="Schreib hier deinen Text in eigenen Worten."></textarea>' +
      '<div class="row"><span class="small dim" id="ex-count"></span><button class="btn" id="ex-send" type="button">An die Lehrkraft schicken</button></div>' +
      '<p class="small" id="ex-msg" role="status"></p><div id="ex-result" hidden></div>';
    var ta = $('ex-text'), btn = $('ex-send'), msg = $('ex-msg');
    ta.value = mine.t || '';
    function count() { var n = ta.value.trim().length; $('ex-count').textContent = n + ' von ' + MAX + ' Zeichen' + (n < MIN ? ' · noch zu kurz' : ''); }
    function sent() { ta.readOnly = true; btn.hidden = true; msg.className = 'small ok'; msg.textContent = 'Dein Text ist bei deiner Lehrkraft. Die Bewertung erscheint hier.'; poll(); timer = setInterval(poll, 8000); }
    function poll() {
      NET.myBonus(room).then(function (b) {
        if (!b || !b[m]) return; hide();
        var r = $('ex-result'); if (!r) return; r.hidden = false; msg.textContent = '';
        r.innerHTML = '<b>+' + (+b[m].p || 0) + ' Extrapunkte</b>' + (b[m].c ? '<span>' + esc(b[m].c) + '</span>' : '');
      }).catch(function () {});
    }
    ta.addEventListener('input', function () { count(); if (!mine.sent) { d[m] = { t: ta.value }; keep(d); } });
    btn.addEventListener('click', function () {
      var text = ta.value.trim();
      if (text.length < MIN) { msg.className = 'small no'; msg.textContent = 'Dein Text ist noch zu kurz. Schreib mindestens 3 Sätze.'; return; }
      btn.disabled = true; msg.className = 'small dim'; msg.textContent = 'Wird gesendet …';
      NET.putText(room, m, text.slice(0, MAX)).then(function () { mine = d[m] = { t: text, sent: true }; keep(d); sent(); })
        .catch(function (e) { btn.disabled = false; msg.className = 'small no'; msg.textContent = e && e.code === 'DENIED' ? 'Das Senden ist nicht erlaubt. Sag deiner Lehrkraft Bescheid.' : 'Das Senden hat nicht geklappt. Versuch es noch einmal.'; });
    });
    count(); if (mine.sent) sent();
  }
  return { TASKS: TASKS, show: show, hide: hide };
})();
