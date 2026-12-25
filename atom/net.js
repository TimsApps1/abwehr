// Verbindung zur gemeinsamen Rangliste: Firebase Realtime Database + Firebase Authentication (REST).
// Aufbau und Regeln wie beim Spiel „Abwehr“ (dieselbe Datenbank, dasselbe Lehrer-Konto).
//
//   Lehrkraft (Anmeldung mit E-Mail und Passwort): alles lesen, Räume öffnen, Einträge löschen.
//   Schüler-Gerät (unsichtbare, anonyme Anmeldung): nur den eigenen Eintrag schreiben, keine Rangliste lesen.
//
// Datenaufbau:  /rooms/<code>/meta            = { t: Zeitstempel, g: "atom" }
//               /rooms/<code>/players/<uid>   = { name, score, a: geschaffte Aufträge, lv: Hilfe-Stufe, done, t, r: Stand in der Klassenrunde, g1: Zahlen aus Teil 1 der Goldfolie }
//               /rooms/<code>/meta/open       = { gold: true, gold2: true, ... } freigeschaltete Bausteine
//               /rooms/<code>/meta/pause      = Zeitstempel, solange alle nach vorn schauen sollen
//               /rooms/<code>/meta/r          = { id, k: Nummer der Aufgabe, st: q | a | end, tasks: [Kennungen], top: Treppchen }
//
// Spielcodes der Atomschmiede haben 6 Ziffern, die von „Abwehr“ 5. So kommen sich die Räume nicht in die Quere.
window.AtomNet = (function () {
  'use strict';
  var cfg = window.ATOM_CONFIG || {};
  var db = String(cfg.db || '').replace(/\/+$/, '');
  var apiKey = String(cfg.apiKey || '');
  var authBase = String(cfg.authBase || 'https://identitytoolkit.googleapis.com/v1').replace(/\/+$/, '');
  var tokenUrl = String(cfg.tokenUrl || 'https://securetoken.googleapis.com/v1/token');
  // Die Lehrkraft-Anmeldung teilt sich den Speicherplatz mit „Abwehr“: einmal anmelden reicht für beide Spiele.
  var KEYS = { lehrer: 'abwehr-auth-lehrer', anon: 'atom-auth-anon' };

  function fail(code) { var e = new Error(code); e.code = code; return e; }
  function loadS(kind) { try { return JSON.parse(localStorage.getItem(KEYS[kind]) || 'null'); } catch (e) { return null; } }
  function saveS(kind, s) { try { if (s) localStorage.setItem(KEYS[kind], JSON.stringify(s)); else localStorage.removeItem(KEYS[kind]); } catch (e) {} }
  var mem = {};                                     // falls der Browser nichts speichern darf
  function getS(kind) { return mem[kind] || (mem[kind] = loadS(kind)); }
  function setS(kind, s) { mem[kind] = s; saveS(kind, s); }

  // Hängt das Netz, gilt es nach 8 Sekunden als weg. Dann spielt das Kind allein weiter.
  function hol(url, opt) { var c = window.AbortController ? new AbortController() : null, t; if (c) { opt.signal = c.signal; t = setTimeout(function () { c.abort(); }, 8000); } return fetch(url, opt).then(function (r) { clearTimeout(t); return r; }, function (e) { clearTimeout(t); throw e; }); }
  function post(url, body, form) {
    return hol(url + (url.indexOf('?') < 0 ? '?' : '&') + 'key=' + encodeURIComponent(apiKey), {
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
      return hol(db + path + '.json?auth=' + encodeURIComponent(t) + (query || ''), opt).then(function (r) {
        if (r.status === 401 || r.status === 403) throw fail('DENIED');
        if (!r.ok) throw fail('HTTP_' + r.status);
        return r.json();
      }, function () { throw fail('OFFLINE'); });
    });
  }
  function okCode(code) { return /^\d{6}$/.test(code); }
  function signUp() { return post(authBase + '/accounts:signUp', { returnSecureToken: true }).then(function (d) { return fromLogin('anon', d); }); }

  return {
    on: !!(db && apiKey),
    okCode: okCode,

    /* ----- Schüler-Gerät ----- */
    // meldet das Gerät unsichtbar an und liefert seine Kennung
    join: function () {
      if (!getS('anon')) return signUp();
      return token('anon').then(function () { return getS('anon').uid; }, function (e) { if (e.code === 'OFFLINE') throw e; return signUp(); });
    },
    forget: function () { setS('anon', null); },      // neues Kind am Gerät: neue Kennung, der alte Eintrag bleibt stehen
    roomExists: function (code) { return req('anon', 'GET', '/rooms/' + code + '/meta').then(function (m) { return !!m; }); },
    getMeta: function (code) { return req('anon', 'GET', '/rooms/' + code + '/meta'); },      // enthält auch die laufende Klassenrunde
    putPlayer: function (code, data) { return req('anon', 'PUT', '/rooms/' + code + '/players/' + getS('anon').uid, data); },

    /* ----- Lehrkraft ----- */
    login: function (email, password) {
      return post(authBase + '/accounts:signInWithPassword', { email: email, password: password, returnSecureToken: true }).then(function (d) { return fromLogin('lehrer', d); });
    },
    logout: function () { setS('lehrer', null); },
    teacherUid: function () { var s = getS('lehrer'); return s ? s.uid : null; },
    // nur die Räume der Atomschmiede (6 Ziffern)
    listRooms: function () { return req('lehrer', 'GET', '/rooms', undefined, '&shallow=true').then(function (r) { return Object.keys(r || {}).filter(okCode); }); },
    createRoom: function (code, kurs, start) { var o = {}; o[start || 'gold'] = true; return req('lehrer', 'PUT', '/rooms/' + code + '/meta', { t: Date.now(), g: 'atom', kurs: kurs || '', open: o }); },   // kurs: 'G' oder 'E'. start: der eine Baustein, der am Anfang offen ist
    roomMeta: function (code) { return req('lehrer', 'GET', '/rooms/' + code + '/meta'); },
    getRoom: function (code) { return req('lehrer', 'GET', '/rooms/' + code).then(function (r) { return r || {}; }); },
    removePlayer: function (code, pid) { return req('lehrer', 'DELETE', '/rooms/' + code + '/players/' + pid); },
    clearPlayers: function (code) { return req('lehrer', 'DELETE', '/rooms/' + code + '/players'); },
    // Klassenrunde: steht in meta, damit die Schüler-Geräte sie lesen dürfen
    // Freigeschaltete Bausteine: { gold: true, gold2: true, probier: true, ... }. gold ist Teil 1 des Goldfolien-Versuchs, gold2 Teil 2
    setOpen: function (code, o) { return req('lehrer', 'PUT', '/rooms/' + code + '/meta/open', o); },
    setRound: function (code, r) { return req('lehrer', 'PUT', '/rooms/' + code + '/meta/r', r); },
    // Kurze Pause: Auf allen iPads steht „Schau nach vorn“
    setPause: function (code, an) { return req('lehrer', an ? 'PUT' : 'DELETE', '/rooms/' + code + '/meta/pause', an ? Date.now() : undefined); },
    clearRound: function (code) { return req('lehrer', 'DELETE', '/rooms/' + code + '/meta/r'); },
    closeRoom: function (code) { return req('lehrer', 'DELETE', '/rooms/' + code); },

    // Spielerliste sortieren: höchste Punktzahl zuerst, bei Gleichstand der frühere Eintrag
    rank: function (players) {
      return Object.keys(players).map(function (id) {
        var p = players[id] || {};
        return { id: id, name: String(p.name || '?').slice(0, 16), score: +p.score || 0, a: +p.a || 0, lv: +p.lv || 0, done: !!p.done, t: +p.t || 0, r: p.r || null,
          h: Array.isArray(p.h) ? p.h : [], d: Array.isArray(p.d) ? p.d : [], w: Array.isArray(p.w) ? p.w : [], wk: Array.isArray(p.wk) ? p.wk.map(Number) : [0, 0], sw: +p.sw || 0, sp: +p.sp || 0,
          m: Array.isArray(p.m) ? p.m.map(String) : [], x: Array.isArray(p.x) ? p.x : [], f: p.f && typeof p.f === 'object' ? p.f : null, c: typeof p.c === 'string' ? p.c.slice(0, 30) : '',   // m: geschaffte Bausteine, x: falsche Antworten, f: Ergebnis der Meisterprüfung, c: Speicher-Code
          g1: Array.isArray(p.g1) ? p.g1.map(Number) : null };   // h: Klassenrunden, d: Spieltage, w: Erfolge, g1: Goldfolie Teil 1 [Schüsse, gerade durch, abgelenkt, zurück]
      }).sort(function (a, b) { return b.score - a.score || a.t - b.t; });
    }
  };
})();
