// Verbindung zur gemeinsamen Rangliste: Firebase Realtime Database + Firebase Authentication (REST).
//
// Wer was darf, legen die Regeln der Datenbank fest (siehe README.md):
//   Lehrkraft (Anmeldung mit E-Mail und Passwort): alles lesen, Räume öffnen, Einträge löschen.
//   Schüler-Gerät (unsichtbare, anonyme Anmeldung): nur den eigenen Eintrag schreiben, keine Rangliste lesen.
//
// Datenaufbau:  /rooms/<code>/meta            = { t: Zeitstempel }
//               /rooms/<code>/players/<uid>   = { name, score, stars, done, t }
//               /rooms/<code>/texts/<uid>/<m>  = { t: Text, ts }      Expertentext je Mission, schreibt das Schüler-Gerät
//               /rooms/<code>/bonus/<uid>/<m>  = { p: Punkte, c: Begründung }   schreibt nur die Lehrkraft
//               meta.ex = true: Expertenmodus ist für diesen Spielraum freigeschaltet
window.AbwehrNet = (function () {
  'use strict';
  var cfg = window.ABWEHR_CONFIG || {};
  var db = String(cfg.db || '').replace(/\/+$/, '');
  var apiKey = String(cfg.apiKey || '');
  var authBase = String(cfg.authBase || 'https://identitytoolkit.googleapis.com/v1').replace(/\/+$/, '');
  var tokenUrl = String(cfg.tokenUrl || 'https://securetoken.googleapis.com/v1/token');

  function fail(code) { var e = new Error(code); e.code = code; return e; }
  function loadS(kind) { try { return JSON.parse(localStorage.getItem('abwehr-auth-' + kind) || 'null'); } catch (e) { return null; } }
  function saveS(kind, s) { try { if (s) localStorage.setItem('abwehr-auth-' + kind, JSON.stringify(s)); else localStorage.removeItem('abwehr-auth-' + kind); } catch (e) {} }
  var mem = {};                                     // falls der Browser nichts speichern darf
  function getS(kind) { return mem[kind] || (mem[kind] = loadS(kind)); }
  function setS(kind, s) { mem[kind] = s; saveS(kind, s); }

  function post(url, body, form) {
    return fetch(url + (url.indexOf('?') < 0 ? '?' : '&') + 'key=' + encodeURIComponent(apiKey), {
      method: 'POST',
      headers: { 'Content-Type': form ? 'application/x-www-form-urlencoded' : 'application/json' },
      body: form ? body : JSON.stringify(body)
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (!r.ok) throw fail((d.error && d.error.message) || 'HTTP_' + r.status);
        return d;
      });
    }, function () { throw fail('OFFLINE'); });
  }
  function token(kind) {
    var s = getS(kind);
    if (!s) return Promise.reject(fail('NO_SESSION'));
    if (Date.now() < s.exp - 120000) return Promise.resolve(s.idToken);
    return post(tokenUrl, 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(s.refreshToken), true).then(function (d) {
      s = { idToken: d.id_token, refreshToken: d.refresh_token, uid: d.user_id, exp: Date.now() + (+d.expires_in || 3600) * 1000 };
      setS(kind, s); return s.idToken;
    }, function (e) { if (e.code !== 'OFFLINE') setS(kind, null); throw e; });
  }
  function fromLogin(kind, d) { setS(kind, { idToken: d.idToken, refreshToken: d.refreshToken, uid: d.localId, exp: Date.now() + (+d.expiresIn || 3600) * 1000 }); return d.localId; }

  function req(kind, method, path, body, query) {
    return token(kind).then(function (t) {
      var opt = { method: method, cache: 'no-store' };
      if (body !== undefined) { opt.body = JSON.stringify(body); opt.headers = { 'Content-Type': 'application/json' }; }
      return fetch(db + path + '.json?auth=' + encodeURIComponent(t) + (query || ''), opt).then(function (r) {
        if (r.status === 401 || r.status === 403) throw fail('DENIED');
        if (!r.ok) throw fail('HTTP_' + r.status);
        return r.json();
      }, function () { throw fail('OFFLINE'); });
    });
  }
  function okCode(code) { return /^\d{5}$/.test(code); }

  return {
    on: !!(db && apiKey),
    okCode: okCode,

    /* ----- Schüler-Gerät ----- */
    // meldet das Gerät unsichtbar an und liefert seine Kennung
    join: function () {
      var s = getS('anon');
      if (s) return token('anon').then(function () { return getS('anon').uid; }, function (e) {
        if (e.code === 'OFFLINE') throw e;
        return post(authBase + '/accounts:signUp', { returnSecureToken: true }).then(function (d) { return fromLogin('anon', d); });
      });
      return post(authBase + '/accounts:signUp', { returnSecureToken: true }).then(function (d) { return fromLogin('anon', d); });
    },
    roomExists: function (code) { return req('anon', 'GET', '/rooms/' + code + '/meta').then(function (m) { return !!m; }); },
    roomMeta: function (code) { return req('anon', 'GET', '/rooms/' + code + '/meta'); },
    putText: function (code, m, text) { return req('anon', 'PUT', '/rooms/' + code + '/texts/' + getS('anon').uid + '/' + m, { t: text, ts: Date.now() }); },
    myBonus: function (code) { return req('anon', 'GET', '/rooms/' + code + '/bonus/' + getS('anon').uid); },
    putPlayer: function (code, data) { return req('anon', 'PUT', '/rooms/' + code + '/players/' + getS('anon').uid, data); },

    /* ----- Lehrkraft ----- */
    login: function (email, password) {
      return post(authBase + '/accounts:signInWithPassword', { email: email, password: password, returnSecureToken: true }).then(function (d) { return fromLogin('lehrer', d); });
    },
    logout: function () { setS('lehrer', null); },
    forget: function () { setS('anon', null); },      // neues Kind am Gerät: neue Kennung, der alte Eintrag bleibt stehen
    teacherUid: function () { var s = getS('lehrer'); return s ? s.uid : null; },
    listRooms: function () { return req('lehrer', 'GET', '/rooms', undefined, '&shallow=true').then(function (r) { return Object.keys(r || {}); }); },
    createRoom: function (code) { return req('lehrer', 'PUT', '/rooms/' + code + '/meta', { t: Date.now() }); },
    getPlayers: function (code) { return req('lehrer', 'GET', '/rooms/' + code + '/players').then(function (p) { return p || {}; }); },
    getRoom: function (code) { return req('lehrer', 'GET', '/rooms/' + code).then(function (r) { return r || {}; }); },
    setExpert: function (code, on) { return req('lehrer', 'PUT', '/rooms/' + code + '/meta/ex', !!on); },
    setBonus: function (code, pid, m, data) { return req('lehrer', 'PUT', '/rooms/' + code + '/bonus/' + pid + '/' + m, data); },
    removePlayer: function (code, pid) {
      return Promise.all(['players', 'texts', 'bonus'].map(function (k) { return req('lehrer', 'DELETE', '/rooms/' + code + '/' + k + '/' + pid); }));
    },
    clearPlayers: function (code) {
      return Promise.all(['players', 'texts', 'bonus'].map(function (k) { return req('lehrer', 'DELETE', '/rooms/' + code + '/' + k); }));
    },
    closeRoom: function (code) { return req('lehrer', 'DELETE', '/rooms/' + code); },

    // Spielerliste sortieren: höchste Punktzahl zuerst, bei Gleichstand der frühere Eintrag
    rank: function (players) {
      return Object.keys(players).map(function (id) {
        var p = players[id] || {};
        return { id: id, name: String(p.name || '?').slice(0, 16), score: +p.score || 0, stars: +p.stars || 0, done: !!p.done, t: +p.t || 0 };
      }).sort(function (a, b) { return b.score - a.score || a.t - b.t; });
    }
  };
})();
