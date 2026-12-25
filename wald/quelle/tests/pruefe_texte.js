// Prüft alle Texte des Spiels: node pruefe_texte.js   (Bannwörter, Längen, doppelte Kennungen, Aufbau der Aufgaben)
global.window = {}; global.document = { addEventListener() {}, createElement() { return {}; } }; global.localStorage = { getItem() {}, setItem() {} }; window.addEventListener = () => {};
const fs = require('fs'), path = require('path'), J = path.join(__dirname, '../../js/');
for (const f of ['kern', 'daten', 'tipps', 'karten', 'runde']) eval(fs.readFileSync(J + f + '.js', 'utf8'));
const WW = window.WW, BANN = /bahnbrechend|wegweisend|revolutionär|faszinier|spannend|einzigartig|atemberaubend|beeindruckend|lebendig(?!:|\.)|ganzheitlich|nahtlos|tiefgreifend|essenziell|entscheidend|innovativ|intuitiv|mühelos|reibungslos|vielschichtig|verdeutlich|unterstreich|hervorheb|eintauch|darüber hinaus|überdies|zudem|ferner|des Weiteren|letztendlich|spielt eine (wichtige|große|entscheidende) Rolle|Es ist wichtig|nicht nur .* sondern|, sondern |Zellatmung|Photosynthese|CO2|CO₂|Chloroplast|Mitochond|—/i;
const txt = []; const fehler = [];
WW.AUFGABEN.forEach(a => {
  const alles = [['f', a.f, 165], ['w', a.w, 185]].concat((a.a || []).map((x, i) => ['a' + i, x, 92]), a.t === 'stimmt' ? [] : [], (a.toepfe || []).map(x => ['topf', x, 24]), (a.k || []).flat().filter(x => typeof x === 'string').map(x => ['k', x, 66]), a.satz ? [['satz', a.satz, 190]] : []);
  alles.forEach(([wo, t, max]) => { txt.push([a.id, wo, t]); if (t.length > max) fehler.push([a.id, wo, 'zu lang ' + t.length, t]); });
  if (a.t === 'wahl') { if (a.a.length < 3) fehler.push([a.id, 'wenig Antworten']); const l = a.a.map(x => x.length); if (l[0] > 1.75 * Math.max(...l.slice(1)) && l[0] > 34) fehler.push([a.id, 'richtige Antwort ist auffällig lang', a.a.join(' | ')]); if (new Set(a.a).size !== a.a.length) fehler.push([a.id, 'doppelte Antwort']); }
  if (a.t === 'sortieren' && new Set(a.k.map(x => x[1])).size !== a.toepfe.length) fehler.push([a.id, 'leerer Topf']);
  if (a.t === 'luecke') { const g = a.satz.match(/\[(.*?)\]/g) || []; if (!g.length) fehler.push([a.id, 'keine Lücke']); }
  if (a.bild && !fs.existsSync(path.join(__dirname, '../../bilder/' + a.bild + '.webp'))) fehler.push([a.id, 'Bild fehlt', a.bild]);
});
Object.entries(WW.KARTEN).forEach(([k, v]) => {
  [['n', v.n, 24], ['f', v.f, 62]].concat(v.w.map((x, i) => ['w' + i, x, 215]), v.s.flatMap(z => [['s', z[0], 17], ['s', z[1], 28]])).forEach(([wo, t, max]) => { txt.push([k, 'karte ' + wo, t]); if (t.length > max) fehler.push([k, wo, 'Karte: zu lang ' + t.length, t]); });
  const l = v.w.join('').length; if (l < 280 || l > 540) fehler.push([k, 'Rückseite hat ' + l + ' Zeichen']); if (v.s.length !== 4) fehler.push([k, 'Steckbrief braucht 4 Zeilen']); if (!WW.GRUPPEN[v.g]) fehler.push([k, 'Gruppe fehlt']);
  if (!fs.existsSync(path.join(__dirname, '../../bilder/' + k + '_q.webp'))) fehler.push([k, 'Bild fehlt']); });
// Leitfragen, Vermutungen, Merksätze, Stundenkarten, Wörterhilfe
WW.BLOECKE.forEach(b => { ['frage', 'm', 'ziel', 'wozu', 'komp', 'heft'].forEach(k => { if (!b[k]) fehler.push([b.id, k + ' fehlt']); else txt.push([b.id, k, b[k]]); }); b.v.concat(b.std).forEach(t => txt.push([b.id, 'v/std', t])); if (b.v.length !== 3 || b.std.length !== 7) fehler.push([b.id, 'Vermutungen oder Stundenkarte unvollständig']); if (b.m.length > 230) fehler.push([b.id, 'Merksatz zu lang ' + b.m.length]); });
Object.entries(WW.WOERTER).forEach(([k, l]) => l.forEach(w => { txt.push([k, 'wort', w[0] + ': ' + w[1]]); if (w[1].length > 130) fehler.push([k, w[0], 'Erklärung zu lang ' + w[1].length]); }));
WW.AUFGABEN.forEach(a => { Object.values(a.x || {}).forEach(t => txt.push([a.id, 'x', t])); (a.g || []).forEach(t => { txt.push([a.id, 'g', t]); if (t.length > 92) fehler.push([a.id, 'Grund zu lang', t]); }); });
// Tipps: zu jeder Frage einer, kurz, und die Antwort steht nicht darin
WW.AUFGABEN.forEach(a => { const t = WW.TIPP[a.id]; if (!t) { fehler.push([a.id, 'kein Tipp']); return; } txt.push([a.id, 'tipp', t]); if (t.length > 76) fehler.push([a.id, 'Tipp zu lang ' + t.length, t]); const r = a.t === 'wahl' || a.t === 'warum' ? [a.a[0]].concat(a.t === 'warum' ? [a.g[0]] : []) : a.t === 'luecke' ? (a.satz.match(/\[(.*?)\]/g) || []).map(x => x.slice(1, -1)) : []; r.forEach(x => { if (t.toLowerCase().includes(x.toLowerCase().replace(/[.]$/, ''))) fehler.push([a.id, 'Tipp verrät die Antwort', t, x]); }); if (a.t === 'zahl' && t.replace(/\./g, '').split(/\D+/).includes(String(a.r))) fehler.push([a.id, 'Tipp nennt die Zahl', t]); });
Object.keys(WW.TIPP).forEach(k => { if (!WW.A[k]) fehler.push([k, 'Tipp ohne Frage']); });
// alle übrigen Texte aus dem Quelltext
fs.readdirSync(J).concat(fs.readdirSync(J + 'spiele').map(x => 'spiele/' + x)).filter(x => /\.js$/.test(x) && !/nachweis|wald3d|daten|karten|tipps/.test(x)).forEach(f => { (fs.readFileSync(J + f, 'utf8').match(/'(?:[^'\\\n]|\\.)*'/g) || []).forEach(t => { if (/[a-zäöü] [A-Za-zäöüÄÖÜ]/.test(t) && !/[{};<>]|px|var\(|rgba|^'M\d/.test(t)) txt.push([f, '', t.slice(1, -1)]); }); });
txt.forEach(([i, wo, t]) => { const m = BANN.exec(t); if (m) fehler.push([i, wo, 'Wort „' + m[0] + '“', t]); });
// Rechenweg der Zahl-Aufgaben: steht das Ergebnis im Warum?
WW.AUFGABEN.filter(a => a.t === 'zahl').forEach(a => { if (!a.w.replace(/\./g, '').includes(String(a.r))) fehler.push([a.id, 'Ergebnis fehlt im Warum', a.w]); });
console.log(WW.AUFGABEN.length + ' Aufgaben, ' + txt.length + ' Texte geprüft, ' + fehler.length + ' Hinweise'); fehler.forEach(f => console.log(' ', f.join(' · ')));
if (process.argv[2]) fs.writeFileSync(process.argv[2], txt.map(x => x.join('\t')).join('\n'));
process.exit(process.exitCode || 0);
