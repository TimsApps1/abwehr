// Verbindung zur gemeinsamen Rangliste (Firebase Realtime Database über die REST-Schnittstelle).
// Datenaufbau:  /rooms/<code>/meta   = { t: Zeitstempel }
//               /rooms/<code>/players/<pid> = { name, score, stars, done, t }
window.AbwehrNet = (function () {
  'use strict';
  var cfg = window.ABWEHR_CONFIG || {};
  var db = String(cfg.db || '').replace(/\/+$/, '');

  function req(method, path, body) {
    var opt = { method: method, cache: 'no-store' };
    if (body !== undefined) { opt.body = JSON.stringify(body); opt.headers = { 'Content-Type': 'application/json' }; }
    return fetch(db + path + '.json', opt).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }
  function okCode(code) { return /^\d{5}$/.test(code); }

  return {
    on: !!db,
    okCode: okCode,
    newId: function () { return Math.random().toString(36).slice(2, 12); },
    roomExists: function (code) { return req('GET', '/rooms/' + code + '/meta').then(function (m) { return !!m; }); },
    createRoom: function (code) { return req('PUT', '/rooms/' + code + '/meta', { t: Date.now() }); },
    getPlayers: function (code) { return req('GET', '/rooms/' + code + '/players').then(function (p) { return p || {}; }); },
    putPlayer: function (code, pid, data) { return req('PUT', '/rooms/' + code + '/players/' + pid, data); },
    removePlayer: function (code, pid) { return req('DELETE', '/rooms/' + code + '/players/' + pid); },
    clearPlayers: function (code) { return req('DELETE', '/rooms/' + code + '/players'); },
    closeRoom: function (code) { return req('DELETE', '/rooms/' + code); },
    // Spielerliste sortieren: höchste Punktzahl zuerst, bei Gleichstand der frühere Eintrag
    rank: function (players) {
      return Object.keys(players).map(function (id) {
        var p = players[id] || {};
        return { id: id, name: String(p.name || '?').slice(0, 16), score: +p.score || 0, stars: +p.stars || 0, done: !!p.done, t: +p.t || 0 };
      }).sort(function (a, b) { return b.score - a.score || a.t - b.t; });
    }
  };
})();
