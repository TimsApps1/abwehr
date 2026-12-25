// Farben der Indikatoren. Jede Skala nennt Farbwerte an festen pH-Werten, dazwischen wird gemischt.
window.SR = window.SR || {};
(function () {
  'use strict';
  var SKALEN = {
    // Rotkohlsaft: rot, pink, violett, blau, blaugrün, grün, gelb
    rotkohl: [[0, 224, 12, 40], [1, 230, 18, 50], [2, 234, 30, 66], [3, 226, 52, 138], [4, 196, 56, 160], [5, 160, 62, 178], [6, 124, 66, 190], [7, 98, 74, 200], [8, 58, 98, 206], [9, 34, 132, 200], [10, 24, 160, 176], [11, 34, 172, 128], [12, 86, 182, 76], [13, 170, 200, 54], [14, 226, 212, 58]],
    // Universalindikator, wie auf dem Teststreifen
    universal: [[0, 206, 18, 34], [1, 216, 30, 34], [2, 230, 66, 34], [3, 240, 112, 30], [4, 246, 154, 34], [5, 244, 196, 42], [6, 196, 208, 52], [7, 92, 178, 74], [8, 38, 158, 110], [9, 24, 140, 146], [10, 32, 108, 176], [11, 48, 84, 166], [12, 66, 66, 154], [13, 82, 52, 144], [14, 92, 40, 128]]
  };
  function mischen(liste, ph) {
    ph = Math.max(0, Math.min(14, ph));
    for (var i = 1; i < liste.length; i++) {
      if (ph <= liste[i][0]) {
        var a = liste[i - 1], b = liste[i], t = (ph - a[0]) / (b[0] - a[0]);
        return [a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, a[3] + (b[3] - a[3]) * t];
      }
    }
    return liste[liste.length - 1].slice(1);
  }
  var NAMEN = {
    rotkohl: [[2.5, 'rot'], [4.5, 'pink'], [7.4, 'violett'], [9.4, 'blau'], [11.4, 'blaugrün'], [12.6, 'grün'], [14, 'gelb']],
    universal: [[1.6, 'rot'], [3.6, 'orange'], [5.4, 'gelb'], [6.6, 'gelbgrün'], [7.6, 'grün'], [9.4, 'blaugrün'], [11.6, 'blau'], [14, 'violett']]
  };
  SR.farbe = {
    rgb: function (ph, art) { return mischen(SKALEN[art || 'rotkohl'], ph); },
    css: function (ph, art, a) { var c = mischen(SKALEN[art || 'rotkohl'], ph); return 'rgba(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ',' + (a === undefined ? 1 : a) + ')'; },
    // Name der Farbe: hilft Kindern, die Rot und Grün schlecht unterscheiden
    name: function (ph, art) { var l = NAMEN[art || 'rotkohl']; for (var i = 0; i < l.length; i++) if (ph <= l[i][0]) return l[i][1]; return l[l.length - 1][1]; },
    verlauf: function (art) { var s = []; for (var i = 0; i <= 14; i++) s.push(SR.farbe.css(i, art) + ' ' + (i / 14 * 100).toFixed(1) + '%'); return 'linear-gradient(90deg,' + s.join(',') + ')'; }
  };
  // Starke Säure oder Lauge: s = Konzentration der Säure minus Konzentration der Lauge in mol/l.
  SR.phStark = function (s) { return 7 - Math.asinh(s / 2e-7) / Math.LN10; };
  // Gepufferte Lösung (Bachwasser, Magen, Haushaltsmittel): der pH-Wert ändert sich sanfter. s = -1 bis 1, ph0 bei s = 1.
  SR.phWeich = function (ph0, k) { k = k || 0.02; var a = (7 - ph0) / Math.asinh(1 / k); return function (s) { return 7 - a * Math.asinh(s / k); }; };
})();
