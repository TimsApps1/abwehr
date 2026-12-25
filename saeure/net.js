// Verbindung zur Klasse: Firebase Realtime Database + Firebase Authentication (REST).
// Aufbau und Regeln wie bei „Abwehr“ und „Atomschmiede“ (dieselbe Datenbank, dasselbe Lehrer-Konto).
//
//   Lehrkraft (Anmeldung mit E-Mail und Passwort): alles lesen, Räume öffnen, Einträge löschen.
//   Schüler-Gerät (unsichtbare, anonyme Anmeldung): nur den eigenen Eintrag und den eigenen Bericht schreiben.
//
// Datenaufbau:  /rooms/<akte>/meta              = { t, g: "saeure", kurs: "G" | "E", open: { k1: 0 | 1 | 2 | 3, ... }, aus: { kalt: 1, duell: 1, wdh: 1, <labor>: 1 } }
//                                                 open: 0 zu, 1 bis zum Stopp, 2 offen, 3 offen bis gelöst. aus: ausgeschaltete Teile (wdh = alle Labore wiederholen)
//                                                  0 = gesperrt, 1 = offen bis zum Stopp vor dem echten Versuch, 2 = ganz offen
//               /rooms/<akte>/meta/r            = laufende Klassenrunde { id, k, st: q | a | end, tasks: [Kennungen], top }
//               /rooms/<akte>/players/<uid>     = { name, score, kap, lv, t, r, h, d, dm, w, erst, fa, zt, tp, rq, wq, se, ht, kn, o, os, u, kalt, kd }   siehe js/raum.js
//               /rooms/<akte>/texts/<uid>/bericht = { t: Text, ts }          schreibt das Schüler-Gerät (höchstens 700 Zeichen)
//               /rooms/<akte>/bonus/<uid>/bericht = { p: Punkte, c: Kommentar }   schreibt nur die Lehrkraft
//               /rooms/<akte>/bonus/<uid>/stand   = { kap, kd, lv, erst, ..., ts }   übertragener Spielstand, schreibt nur die Lehrkraft
//               /rooms/<akte>/bonus/<uid>/post    = { c: Text, t }                Nachricht an das Kind
//               /rooms/<akte>/bonus/<uid>/nah     = Zeitpunkt                      leise Meldung „geht mir nah“ ist erledigt
//               /rooms/<akte>/bonus/<uid>/name    = { alt: Deckname, g: Grund, ts }   Bitte um einen anderen Decknamen
//
// Aktenzeichen von „Säurerest“ haben 4 Ziffern, „Abwehr“ hat 5, die „Atomschmiede“ 6. So bleiben die Räume getrennt.
window.SaeureNet = (function () {
  'use strict';
  var cfg = window.SAEURE_CONFIG || {};
  var db = String(cfg.db || '').replace(/\/+$/, '');
  var apiKey = String(cfg.apiKey || '');
  var authBase = String(cfg.authBase || 'https://identitytoolkit.googleapis.com/v1').replace(/\/+$/, '');
  var tokenUrl = String(cfg.tokenUrl || 'https://securetoken.googleapis.com/v1/token');
  // Die Lehrkraft-Anmeldung teilt sich den Speicherplatz mit „Abwehr“: einmal anmelden reicht für alle Spiele.
  var KEYS = { lehrer: 'abwehr-auth-lehrer', anon: 'saeure-auth-anon' };

  function fail(code) { var e = new Error(code); e.code = code; return e; }
  function loadS(kind) { try { return JSON.parse(localStorage.getItem(KEYS[kind]) || 'null'); } catch (e) { return null; } }
  function saveS(kind, s) { try { if (s) localStorage.setItem(KEYS[kind], JSON.stringify(s)); else localStorage.removeItem(KEYS[kind]); } catch (e) {} }
  var mem = {};                                     // falls der Browser nichts speichern darf
  function getS(kind) { return mem[kind] || (mem[kind] = loadS(kind)); }
  function setS(kind, s) { mem[kind] = s; saveS(kind, s); }

  // bricht nach 9 Sekunden ab, damit bei schlechtem WLAN nichts hängen bleibt
  function hol(url, opt) {
    var a = window.AbortController ? new AbortController() : null, t = setTimeout(function () { if (a) a.abort(); }, 9000); if (a) opt.signal = a.signal;
    return fetch(url, opt).then(function (r) { clearTimeout(t); return r; }, function (e) { clearTimeout(t); throw e; });
  }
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
  function okCode(code) { return /^\d{4}$/.test(code); }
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
    sitzung: function (neu) { if (neu === undefined) return getS('anon'); setS('anon', neu || null); return neu; },   // ablegen und wiederholen, wenn sich zwei Kinder ein Gerät teilen
    forget: function () { setS('anon', null); },      // neues Kind am Gerät: neue Kennung, der alte Eintrag bleibt stehen
    roomExists: function (code) { return req('anon', 'GET', '/rooms/' + code + '/meta').then(function (m) { return !!m; }); },
    getMeta: function (code) { return req('anon', 'GET', '/rooms/' + code + '/meta'); },      // enthält auch die laufende Klassenrunde
    putPlayer: function (code, data) { return req('anon', 'PUT', '/rooms/' + code + '/players/' + getS('anon').uid, data); },

    putText: function (code, m, text) { return req('anon', 'PUT', '/rooms/' + code + '/texts/' + getS('anon').uid + '/' + m, { t: String(text).slice(0, 700), ts: Date.now() }); },
    myBonus: function (code) { return req('anon', 'GET', '/rooms/' + code + '/bonus/' + getS('anon').uid); },

    /* ----- Lehrkraft ----- */
    login: function (email, password) {
      return post(authBase + '/accounts:signInWithPassword', { email: email, password: password, returnSecureToken: true }).then(function (d) { return fromLogin('lehrer', d); });
    },
    logout: function () { setS('lehrer', null); },
    teacherUid: function () { var s = getS('lehrer'); return s ? s.uid : null; },
    // nur die Räume von Säurerest (4 Ziffern)
    listRooms: function () { return req('lehrer', 'GET', '/rooms', undefined, '&shallow=true').then(function (r) { return Object.keys(r || {}).filter(okCode); }); },
    createRoom: function (code, kurs) { return req('lehrer', 'PUT', '/rooms/' + code + '/meta', { t: Date.now(), g: 'saeure', kurs: kurs || '', open: { k1: 2 } }); },   // kurs: 'G' oder 'E'
    roomMeta: function (code) { return req('lehrer', 'GET', '/rooms/' + code + '/meta'); },
    getRoom: function (code) { return req('lehrer', 'GET', '/rooms/' + code).then(function (r) { return r || {}; }); },
    removePlayer: function (code, pid) { return req('lehrer', 'DELETE', '/rooms/' + code + '/players/' + pid); },
    clearPlayers: function (code) { return req('lehrer', 'DELETE', '/rooms/' + code + '/players'); },
    // Klassenrunde: steht in meta, damit die Schüler-Geräte sie lesen dürfen
    // Freigeschaltete Kapitel: { k1: 2, k2: 1, ... }
    setAus: function (code, a) { return req('lehrer', 'PUT', '/rooms/' + code + '/meta/aus', a); },
    setOpen: function (code, o) { return req('lehrer', 'PUT', '/rooms/' + code + '/meta/open', o); },
    setRound: function (code, r) { return req('lehrer', 'PUT', '/rooms/' + code + '/meta/r', r); },
    clearRound: function (code) { return req('lehrer', 'DELETE', '/rooms/' + code + '/meta/r'); },
    setBonus: function (code, pid, b) { return req('lehrer', 'PUT', '/rooms/' + code + '/bonus/' + pid + '/bericht', b); },
    // Ein Kind hat auf einem neuen Gerät (oder nach gelöschtem Speicher) neu angefangen: alten Eintrag auf den neuen übertragen.
    // Das neue Gerät liest ihn unter /bonus/<uid>/stand. b = Bonus, t = Bericht des alten Eintrags (oder null)
    moveStand: function (code, von, nach, stand, b, t) {
      var r = '/rooms/' + code; function put(p, x) { return x ? req('lehrer', 'PUT', r + p, x) : Promise.resolve(); }
      return put('/bonus/' + nach + '/stand', stand).then(function () { return put('/bonus/' + nach + '/bericht', b); }).then(function () { return put('/texts/' + nach + '/bericht', t); })
        .then(function () { return req('lehrer', 'DELETE', r + '/players/' + von); }).then(function () { return req('lehrer', 'DELETE', r + '/bonus/' + von); }).then(function () { return req('lehrer', 'DELETE', r + '/texts/' + von); });
    },
    setPost: function (code, pid, text) { return req('lehrer', 'PUT', '/rooms/' + code + '/bonus/' + pid + '/post', { c: String(text).slice(0, 300), t: Date.now() }); },
    askName: function (code, pid, alt, grund) { return req('lehrer', 'PUT', '/rooms/' + code + '/bonus/' + pid + '/name', { alt: alt, g: grund || '', ts: Date.now() }); },
    // Mit dem Kind ist geredet: Die leise Meldung bis zu diesem Zeitpunkt ist erledigt
    setNah: function (code, pid, ts) { return req('lehrer', 'PUT', '/rooms/' + code + '/bonus/' + pid + '/nah', ts); },
    closeRoom: function (code) { return req('lehrer', 'DELETE', '/rooms/' + code); },

    // Spielerliste sortieren: höchste Punktzahl zuerst, bei Gleichstand der frühere Eintrag. Bonuspunkte für den Bericht zählen mit.
    // Alles aus den Einträgen wird hier zu Zahlen oder Text gemacht: Ein Kind könnte seinen Eintrag von Hand verändert haben.
    rank: function (players, bonus) {
      return Object.keys(players).map(function (id) {
        var p = players[id] || {}, b = ((bonus || {})[id] || {}).bericht || {};
        return { id: id, name: String(p.name || '?').slice(0, 16), score: (+p.score || 0) + (+b.p || 0), bonus: +b.p || 0, kap: String(p.kap || ''), lv: +p.lv || 0, t: +p.t || 0, r: p.r ? { id: +p.r.id || 0, k: +p.r.k || 0, ok: !!p.r.ok, a: String(p.r.a === undefined ? '' : p.r.a).slice(0, 40), n: +p.r.n || 0, c: +p.r.c || 0, p: +p.r.p || 0, z: p.r.z === undefined ? -1 : +p.r.z } : null, erst: String(p.erst || ''), kalt: +p.kalt || 0, kd: String(p.kd || ''),
          zt: String(p.zt || ''), tp: String(p.tp || ''), fa: p.fa && typeof p.fa === 'object' ? p.fa : {}, rq: String(p.rq || ''), wq: String(p.wq || ''), se: String(p.se || ''), ht: String(p.ht || ''), kn: String(p.kn || ''), lz: String(p.lz || ''), tw: String(p.tw || ''), vd: String(p.vd || ''), hi: +p.hi || 0, hn: +p.hn || 0, sq: String(p.sq || ''), pw: String(p.pw || ''), fl: +p.fl || 0, o: String(p.o || ''), os: +p.os || 0, u: +p.u || 0, dm: Array.isArray(p.dm) ? p.dm : [],
          h: (Array.isArray(p.h) ? p.h : []).filter(Boolean).map(function (r) { return { id: +r.id || 0, c: +r.c || 0, n: +r.n || 0 }; }), d: (Array.isArray(p.d) ? p.d : []).map(String), w: (Array.isArray(p.w) ? p.w : []).filter(Boolean) };   // h: Klassenrunden, d: Spieltage, w: Erfolge
      }).sort(function (a, b) { return b.score - a.score || a.t - b.t; });
    }
  };
})();
