// Missionsauswahl: Der Spielcode aus der Adresse wandert zu den anderen Missionen mit.
(function () {
  var code = (new URLSearchParams(location.search).get('code') || '').replace(/\D/g, '').slice(0, 5), P = window.AbwehrProgress;
  document.querySelectorAll('.missions a, #next-m').forEach(function (a) {
    if (code) a.href = a.getAttribute('href') + '?code=' + code;
    var m = a.getAttribute('data-m'); if (m && P && P.finished(m)) a.classList.add('fin');
  });
})();
