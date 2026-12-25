// Die Zeitung am Tag danach. Sie druckt Fehler. Wer den Fall verstanden hat, findet sie und schreibt die Berichtigung.
window.SR = window.SR || {}; SR.LAB = SR.LAB || {};
(function () {
  'use strict';
  // t: gedruckter Satz, g: Rückmeldung, wenn man einen richtigen Satz antippt
  // f: Kurse, in denen dieser Satz falsch gedruckt ist, fs: der falsche Satz, o: Berichtigungen (die erste stimmt)
  var T = [
    { t: 'In Halle 9 stand ein Fass mit 40 Litern Flüssigkeit. Ihr pH-Wert war 3.', g: 'Das stimmt. Unter pH 7 ist eine Lösung sauer.' },
    { t: 'Rotkohlsaft zeigte eine Säure an, Silbernitrat das Chlorid. Es war also Salzsäure.', g: 'Das stimmt. Erst beide Nachweise zusammen zeigen, welche Säure es war.' },
    { id: 'zt-gold', f: 'GE', t: 'Der Vermisste hat zwei Goldkronen. Gold reagiert nicht mit Salzsäure. Im Fass lag aber kein Gold.', fs: 'Der Vermisste hat zwei Goldkronen. Salzsäure löst Gold sofort auf. Deshalb fand man sie nicht.',
      q: 'Was stimmt am Satz über das Gold nicht?', o: [['Gold reagiert nicht mit Salzsäure.', 'Genau. Die Goldkronen hätten im Fass liegen müssen.', 1], ['Gold löst sich nur sehr langsam auf.', 'Auch nach Wochen passiert nichts. Denk an deinen Säuretest.'], ['Gold schwimmt oben und fließt ab.', 'Gold ist sehr schwer und sinkt. Denk an deinen Säuretest.']] },
    { t: 'Die weißen Brocken im Fass waren Kalkstein. Er hat fast die ganze Säure verbraucht.', g: 'Das stimmt. Darum stieg der pH-Wert von 1 auf 3.' },
    { id: 'zt-salz', f: 'E', t: 'Am Abfluss trafen Salzsäure und Natronlauge zusammen. Es entstanden Wasser und ein Salz.', fs: 'Am Abfluss trafen Salzsäure und Natronlauge zusammen. Es entstand nur Wasser.', g: 'Das stimmt. Das Salz lag als weiße Kruste am Abfluss.',
      q: 'Was fehlt im Satz über den Abfluss?', o: [['Es entsteht auch ein Salz.', 'Genau: Natriumchlorid. Seine Ionen waren schon vorher in der Lösung.', 1], ['Es entsteht auch Wasserstoff.', 'Wasserstoff entsteht, wenn Säure auf ein unedles Metall trifft.'], ['Es entsteht auch Chlorgas.', 'Bei Salzsäure und Natronlauge nicht. Denk an die weiße Kruste am Abfluss.']] },
    { t: 'Eine Titration zeigte: Die Säure vom Tatort und die von Sven B. sind gleich konzentriert.', g: 'Das stimmt. Beide Proben brauchten 20 ml Lauge.' }
  ];
  SR.LAB.zeitung = async function (L) {
    var kurs = L.E ? 'E' : 'G', falsch = T.filter(function (x) { return x.f && x.f.indexOf(kurs) >= 0; }), n = 0, v = 0, wer = SR.S.name || 'dem Laborteam';
    var box = SR.el('<div class="zt-r rollt"><article class="zt"><header><b>Oeseblatt</b><span>Neugierig seit 1899. Meistens richtig.</span></header><h3>Der Tote im Fass lebt</h3><p class="zt-u">Seine Münzen waren gefälscht. Also täuschte der Schatzjäger seinen Tod vor. Die Chemie hat ihn verraten.</p><div class="zt-s"><figure><div style="background-image:url(img/stollen.jpg)"></div><figcaption>Robin F. nach seiner Festnahme im Stollen</figcaption></figure>' +
      T.map(function (x, i) { return '<div class="zt-z" role="button" tabindex="0" data-i="' + i + '">' + SR.esc(falsch.indexOf(x) >= 0 ? x.fs : x.t) + '</div>'; }).join('') + '</div><footer hidden></footer></article></div>'), s = box.querySelector('.zt-s');
    L.feld.appendChild(box); if (SR.test) falsch.forEach(function (x) { s.querySelector('[data-i="' + T.indexOf(x) + '"]').dataset.ok = 1; });
    L.tipps(['Lies jeden Satz einzeln. Prüf ihn mit deinen Beweisen.', L.E ? 'Schau bei den Goldkronen und beim Abfluss genau hin.' : 'Schau bei den Goldkronen genau hin.']);
    if (SR.S.vor) SR.lies(T.map(function (x) { return falsch.indexOf(x) >= 0 ? x.fs : x.t; }).join(' '), 'aydin');
    function mitte(b) { requestAnimationFrame(function () { b.scrollIntoView({ block: 'center', behavior: SR.ruhig ? 'auto' : 'smooth' }); }); }
    while (n < falsch.length) {
      L.auftrag(L.E ? (n ? 'Einen Fehler hast du. **Wo ist der zweite?**' : 'Die Zeitung hat nicht gut aufgepasst. **Zwei Meldungen** sind fachlich falsch. Tippe sie an.') : 'Die Zeitung hat nicht gut aufgepasst. **Eine Meldung** ist fachlich falsch. Tippe sie an.', L.E ? n + 1 : 0, 2);
      var x = await new Promise(function (r) {
        s.onclick = function (e) {
          var b = e.target.closest('.zt-z'); if (!b || b.classList.contains('gut') || b.classList.contains('rot')) return; var y = T[+b.dataset.i];
          if (falsch.indexOf(y) < 0) { SR.merkeErst('zt-' + (n + 1), false, y.t); v++; b.classList.add('gut'); L.meldung(y.g, 'nein'); return; }
          s.onclick = null; b.classList.add('rot'); SR.merkeErst('zt-' + (n + 1), v === 0); L.punkte('zt-' + (n + 1), L.E ? 15 : 30, v, b); L.meldung('Gefunden!', 'ok'); y.b = b; r(y);
        };
      });
      await L.warte(500); var fr = L.frage(x.id, L.E ? 15 : 30, x.q, x.o); mitte(x.b); await fr; v = 0; n++;
      x.b.innerHTML = '<s>' + SR.esc(x.fs) + '</s><em>' + SR.esc(x.t) + '</em>'; x.b.classList.remove('rot'); x.b.classList.add('neu'); SR.klang('stempel'); L.meldung('');
    }
    s.onclick = null; var f = box.querySelector('footer'); f.hidden = false; f.innerHTML = '<b>Berichtigung</b> ' + (falsch.length > 1 ? 'In unserem Bericht waren zwei Fehler' : 'In unserem Bericht war ein Fehler') + '. Gefunden hat ' + (falsch.length > 1 ? 'sie' : 'ihn') + ' <b>' + SR.esc(wer) + '</b> aus dem Laborteam der Polizei. Die Redaktion bedankt sich.';
    L.tipps([]); L.auftrag('Die Zeitung druckt deine Berichtigung.'); SR.klang('sieg'); var w = L.weiter('Ausschneiden und mitnehmen'); requestAnimationFrame(function () { box.scrollTop = box.scrollHeight; }); await w; SR.S.zeitung = falsch.length; SR.sichern();   // hängt ab jetzt an der Pinnwand
  };
})();
