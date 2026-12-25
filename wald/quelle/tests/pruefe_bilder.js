// prüft: Ist jedes Foto da, das ein Spiel zeigt? Welche Dateien braucht niemand mehr?   Aufruf: node quelle/tests/pruefe_bilder.js [weg]
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..', '..'), J = p => fs.readFileSync(path.join(R, p), 'utf8');
const dateien = ['js/' + 'app.js aufgaben.js baeume.js daten.js duell.js klasse.js lehrer.js runde.js spiel.js kern.js wald3d.js'.split(' ').join(' js/')].join(' ').split(' ').concat(fs.readdirSync(R + '/js/spiele').map(f => 'js/spiele/' + f)), z = J('js/zeichnen.js');
const fotos = new Set((z.match(/var FOTOS = \(([\s\S]*?)\)\.split/)[1].match(/'([^']*)'/g) || []).map(s => s.slice(1, -1)).join('').split(' ').filter(Boolean)), auch = eval('({' + z.match(/var AUCH = \{([^}]*)\}/)[1] + '})');
const q = new Set(), k = new Set(), wo = {}; let D = '';
for (const f of dateien) { let t = J(f); if (/wisch/.test(f)) { D = t.slice(t.indexOf('var D1'), t.indexOf('var W =')) + t.slice(t.indexOf('var D2'), t.indexOf('var ZN')); t = t.replace(/\['[^']*', '([a-z_]+)', [012][\],]/g, ''); } for (const m of t.matchAll(/['"]([a-z_]{3,})['"]/g)) { const n = auch[m[1]] || m[1]; if (/app|wald3d/.test(f) && /^(frost|schnee)$/.test(n)) continue; /* dort gezeichnet */ if (fotos.has(n)) { q.add(n); (wo[n] = wo[n] || new Set()).add(f); } } for (const m of t.matchAll(/\b([a-z_]{3,}): \[/g)) if (fotos.has(auch[m[1]] || m[1])) q.add(auch[m[1]] || m[1]); for (const m of t.matchAll(/(?:foto|bild): '([a-z_]+)'|WW\.bild\('([a-z_]+)'/g)) if ((m[1] || m[2]).slice(-1) !== '_') k.add(m[1] || m[2]); }
for (const m of J('js/spiele/wisch.js').matchAll(/\['[^']*', '([a-z_]+)', [012][\],]/g)) k.add(auch[m[1]] || m[1]);
for (const m of J('js/karten.js').slice(J('js/karten.js').indexOf('WW.KARTEN')).matchAll(/^    ([a-z_]+): [\[{]/gm)) k.add(auch[m[1]] || m[1]);
// Die Steckbriefe im Förster-Spiel zeigen jeden Baum im Kartenformat
for (const m of J('js/baeume.js').matchAll(/^    ([a-z]+): \{ n: '/gm)) if (fotos.has(m[1])) k.add(m[1]);
// Frosch und Ameise zeigt der Wisch-Wald im Kartenformat, weil sie quadratisch beschnitten nicht ganz zu sehen wären
['frosch', 'ameise'].forEach(n => { if (q.delete(n)) k.add(n); });
const da = new Set(fs.readdirSync(R + '/bilder')), fehlt = [...q].map(n => n + '_q.webp').concat([...k].map(n => n + '.webp')).filter(f => !da.has(f)); console.log('Fotos im Spiel: ' + q.size + ' quadratisch, ' + k.size + ' im Kartenformat. Es fehlen: ' + (fehlt.join(' ') || 'keine'));
const ueber = [...da].filter(f => !/^frei_|^w_|\.svg$/.test(f) && !(f.endsWith('_q.webp') ? q.has(f.slice(0, -7)) : k.has(f.slice(0, -5)))); console.log('Ungenutzt (' + ueber.length + '): ' + ueber.join(' ')); if (process.argv[2] === 'weg') { ueber.forEach(f => fs.unlinkSync(R + '/bilder/' + f)); console.log('gelöscht'); }
process.exitCode = fehlt.length ? 1 : 0;
