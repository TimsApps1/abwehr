// Gemeinsamer Spielstand aller Missionen auf diesem Gerät: Spielername, Spielcode, beste Punkte je Mission.
(function () {
'use strict';
var KEY = 'abwehr-all', d;
try { d = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { d = {}; }
try {   // Stand aus der ersten Fassung von Mission 2 übernehmen
  var o = JSON.parse(localStorage.getItem('abwehr-m2') || '{}') || {};
  if (!d.name && o.name) d.name = o.name;
  if (!d.code && o.code) { d.code = o.code; d.room = { m2: { b: o.roomBest || 0, s: o.roomStars || 0, d: !!o.roomDone } }; }
} catch (e) {}
function save() { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
window.AbwehrProgress = {
  name: function () { return d.name || ''; },
  // Anderer Name = anderes Kind am selben Gerät: Punkte, Häkchen und die Kennung für die Rangliste beginnen neu.
  setName: function (n) { if (d.name && d.name.toLowerCase() !== String(n).toLowerCase()) this.fresh(); d.name = n; save(); },
  forgetCode: function () { d.code = ''; d.room = {}; save(); },
  fresh: function () { d = {}; save(); try { localStorage.removeItem('abwehr-ex'); } catch (e) {} if (window.AbwehrNet && window.AbwehrNet.forget) window.AbwehrNet.forget(); },
  code: function () { return d.code || ''; },
  // Neuer Spielcode: Die Punkte des alten Spielraums zählen nicht mehr.
  enter: function (code) { if (d.code !== code) { d.code = code; d.room = {}; } save(); },
  mine: function (m) { return (d.room && d.room[m]) || { b: 0, s: 0, d: false }; },
  record: function (m, best, stars, done) {
    var r = d.room = d.room || {}, x = r[m] || { b: 0, s: 0, d: false };
    x.b = Math.max(x.b, best || 0); x.s = Math.max(x.s, stars || 0); x.d = x.d || !!done; r[m] = x; save();
  },
  // Punkte und Sterne der anderen Missionen im selben Spielraum
  others: function (m) { var b = 0, s = 0, r = d.room || {}; for (var k in r) if (k !== m) { b += r[k].b || 0; s += r[k].s || 0; } return { b: b, s: s }; },
  finished: function (m) { return !!(d.fin && d.fin[m]); },
  finish: function (m) { d.fin = d.fin || {}; d.fin[m] = true; save(); }
};
})();
