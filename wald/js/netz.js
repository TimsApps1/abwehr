/* Wildwuchs · Verbindung für die Klassenrunde: Firebase Realtime Database + Anmeldung (REST), dieselbe Datenbank und dieselben Regeln wie „Abwehr“.
   Lehrkraft (E-Mail und Passwort): liest und schreibt alles unter /rooms. Kinder (unsichtbare, anonyme Anmeldung): lesen nur meta, schreiben nur den eigenen Eintrag.
     /rooms/w<code>/meta          = {t, g:'wald', name, open:{stock:true,…}, r:{laufende Runde}}
     /rooms/w<code>/players/<uid> = {name, score, t, st:{Block: Sterne}, tr:{Block: [richtig, gesamt]}, r:{Stand in der Runde}, h:[frühere Runden]}
   Spielcodes haben 5 Ziffern. In der Datenbank steht ein w davor, damit sich die Räume von „Abwehr“ und der Atomschmiede nicht in die Quere kommen. */
(function () {
  'use strict';
  var WW = window.WW, cfg = window.WALD_CONFIG || {}, db = String(cfg.db || '').replace(/\/+$/, ''), key = String(cfg.apiKey || '');
  var authBase = String(cfg.authBase || 'https://identitytoolkit.googleapis.com/v1').replace(/\/+$/, ''), tokenUrl = String(cfg.tokenUrl || 'https://securetoken.googleapis.com/v1/token');
  // Die Anmeldung der Lehrkraft teilt sich den Speicherplatz mit den anderen Spielen: einmal anmelden reicht.
  var KEYS = { lehrer: 'abwehr-auth-lehrer', anon: 'wald-auth-anon' }, mem = {};
  function fehl(c) { var e = new Error(c); e.code = c; return e; }
  function getS(k) { if (!mem[k]) try { mem[k] = JSON.parse(localStorage.getItem(KEYS[k]) || 'null'); } catch (e) {} return mem[k]; }
  function setS(k, s) { mem[k] = s; try { if (s) localStorage.setItem(KEYS[k], JSON.stringify(s)); else localStorage.removeItem(KEYS[k]); } catch (e) {} }
  function hol(url, o) { var c = window.AbortController ? new AbortController() : null, t = c && setTimeout(function () { c.abort(); }, 9000); if (c) o.signal = c.signal; return fetch(url, o).then(function (r) { return r.text().then(function (x) { clearTimeout(t); return { ok: r.ok, status: r.status, json: function () { return new Promise(function (g) { g(JSON.parse(x)); }); } }; }); }).catch(function () { clearTimeout(t); throw fehl('OFFLINE'); }); }
  function post(url, body, form) { return hol(url + '?key=' + encodeURIComponent(key), { method: 'POST', headers: { 'Content-Type': form ? 'application/x-www-form-urlencoded' : 'application/json' }, body: form ? body : JSON.stringify(body) }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { if (!r.ok) throw fehl((d.error && d.error.message) || 'HTTP_' + r.status); return d; }); }); }
  function rein(k, d) { setS(k, { idToken: d.idToken, refreshToken: d.refreshToken, uid: d.localId, exp: Date.now() + (+d.expiresIn || 3600) * 1000 }); return d.localId; }
  function token(k) { var s = getS(k); if (!s) return Promise.reject(fehl('NO_SESSION')); if (Date.now() < s.exp - 120000) return Promise.resolve(s.idToken); return post(tokenUrl, 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(s.refreshToken), true).then(function (d) { setS(k, { idToken: d.id_token, refreshToken: d.refresh_token, uid: d.user_id, exp: Date.now() + (+d.expires_in || 3600) * 1000 }); return d.id_token; }, function (e) { if (/TOKEN_EXPIRED|USER_NOT_FOUND|USER_DISABLED|INVALID_REFRESH_TOKEN/.test(e.code)) setS(k, null); throw e; }); }
  function req(k, m, pfad, body, q) { return token(k).then(function (t) { var o = { method: m, cache: 'no-store' }; if (body !== undefined) { o.body = JSON.stringify(body); o.headers = { 'Content-Type': 'application/json' }; } return hol(db + pfad + '.json?auth=' + encodeURIComponent(t) + (q || ''), o).then(function (r) { if (r.status === 401 || r.status === 403) throw fehl('DENIED'); if (!r.ok) throw fehl('HTTP_' + r.status); return r.json(); }); }); }
  function neu() { return post(authBase + '/accounts:signUp', { returnSecureToken: true }).then(function (d) { return rein('anon', d); }); }
  function raum(c) { return '/rooms/w' + c; }

  WW.Netz = {
    an: !!(db && key), okCode: function (c) { return /^\d{5}$/.test(c); },
    /* Kinder */
    join: function () { if (!getS('anon')) return neu(); return token('anon').then(function () { return getS('anon').uid; }, function (e) { if (getS('anon')) throw e; return neu(); }); },   // nur wenn die alte Anmeldung wirklich ungültig ist, gibt es eine neue
    vergiss: function () { setS('anon', null); },
    meta: function (c) { return req('anon', 'GET', raum(c) + '/meta'); },
    schick: function (c, d) { return req('anon', 'PUT', raum(c) + '/players/' + getS('anon').uid, d); },
    /* Lehrkraft */
    login: function (e, p) { return post(authBase + '/accounts:signInWithPassword', { email: e, password: p, returnSecureToken: true }).then(function (d) { return rein('lehrer', d); }); },
    logout: function () { setS('lehrer', null); }, drin: function () { return !!getS('lehrer'); },
    raeume: function () { return req('lehrer', 'GET', '/rooms', undefined, '&shallow=true').then(function (r) { return Object.keys(r || {}).filter(function (k) { return /^w\d{5}$/.test(k); }).map(function (k) { return k.slice(1); }); }); },
    raum: function (c) { return req('lehrer', 'GET', raum(c)).then(function (r) { return r || null; }); },
    lmeta: function (c) { return req('lehrer', 'GET', raum(c) + '/meta'); },
    setze: function (c, pfad, wert) { return req('lehrer', 'PUT', raum(c) + '/' + pfad, wert); },
    weg: function (c, pfad) { return req('lehrer', 'DELETE', raum(c) + (pfad ? '/' + pfad : '')); }
  };
})();
