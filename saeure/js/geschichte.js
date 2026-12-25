// Die Geschichte: Personen, Lexikon, Beweise, Hellwigs Behauptungen und die neun Kapitel.
// Jeder Schritt eines Kapitels ist ein Eintrag. Die Reihenfolge der Kapitel folgt dem schulinternen Lehrplan
// „Säuren und Laugen im Alltag“ (Klasse 10, 1. Halbjahr).
window.SR = window.SR || {};
(function () {
  'use strict';
  SR.WER = {
    hellwig: { n: 'Hellwig', r: 'Kriminalhauptkommissar' }, aydin: { n: 'Dr. Aydin', r: 'Chemikerin, Leiterin der Kriminaltechnik' },
    falk: { n: 'Robin Falk', r: 'Schatzjäger, vermisst' }, mara: { n: 'Mara Siepmann', r: 'Fliesenlegerin' }, ising: { n: 'Dr. Konrad Ising', r: '[[Restaurator]] im Museum' }, sven: { n: 'Sven Brackel', r: 'Autowerkstatt' }, cramer: { n: 'Dr. Leonie Cramer', r: 'Rechtsanwältin von Sven Brackel' }
  };

  /* ----- Lexikon: a = mit Artikel und Mehrzahl, t = Erklärung ----- */
  SR.LEX = {
    // Wörter aus der Geschichte
    'restaurator': { a: 'der Restaurator, die Restauratoren', t: 'Er repariert alte Kunstwerke und Fundstücke in einem Museum.' },
    'beschlagnahmen': { a: 'beschlagnahmen', t: 'Die Polizei nimmt etwas mit, weil es ein Beweis sein kann.' },
    'abkassieren': { a: 'abkassieren', t: 'Geld nehmen, das einem nicht zusteht. Hier: die Versicherung betrügen.' },
    'kruste': { a: 'die Kruste, die Krusten', t: 'Eine harte, trockene Schicht. Sie bleibt zurück, wenn eine Flüssigkeit trocknet.' },
    'mandant': { a: 'der Mandant, die Mandanten', t: 'Ein Mensch, den eine Anwältin oder ein Anwalt vertritt.' },
    'betrug': { a: 'der Betrug', t: 'Jemand lügt, um an Geld zu kommen. Das ist strafbar.' },
    'zeugenstand': { a: 'der Zeugenstand', t: 'Der Platz im Gericht, an dem man erzählt, was man weiß.' },
    'säure': { a: 'die Säure, die Säuren', t: 'Ein Stoff, der eine Lösung sauer macht. Zitronensaft und Essig enthalten Säuren. In saurer Lösung schwimmen Wasserstoff-Ionen {H^+}.' },
    'lauge': { a: 'die Lauge, die Laugen', t: 'Eine alkalische Lösung, das Gegenstück zur sauren Lösung. Seifenwasser ist eine schwache Lauge, Rohrreiniger in Wasser eine starke. Starke Laugen sind glitschig und ätzend.' },
    'alkalisch': { a: 'alkalisch', t: 'Das Gegenteil von sauer. Der pH-Wert liegt über 7. Alkalische Lösungen heißen Laugen.' },
    'neutral': { a: 'neutral', t: 'Weder sauer noch alkalisch. Reines Wasser ist neutral, sein pH-Wert ist 7.' },
    'indikator': { a: 'der Indikator, die Indikatoren', t: 'Ein Farbstoff, der mit seiner Farbe zeigt, ob eine Lösung sauer, neutral oder alkalisch ist. Beispiele: Rotkohlsaft, Universalindikator.' },
    'ätzend': { a: 'ätzend', t: 'Ätzende Stoffe zerstören die Haut und viele Materialien. Hautstellen sofort lange mit Wasser spülen.' },
    'ph-wert': { a: 'der pH-Wert, die pH-Werte', t: 'Eine Zahl, meist zwischen 0 und 14. Unter 7 ist die Lösung sauer, bei 7 neutral, über 7 alkalisch. Je kleiner die Zahl, desto saurer.' },
    'ion': { a: 'das Ion, die Ionen', t: 'Ein geladenes Teilchen. Es ist positiv oder negativ geladen.' },
    'wasserstoff-ion': { a: 'das Wasserstoff-Ion, die Wasserstoff-Ionen', t: 'Das Teilchen {H^+}. Es steckt in jeder sauren Lösung und macht sie sauer. Genau genommen sitzt es an einem Wassermolekül: {H3O^+}.' },
    'hydroxid-ion': { a: 'das Hydroxid-Ion, die Hydroxid-Ionen', t: 'Das Teilchen {OH^-}. Es steckt in jeder alkalischen Lösung.' },
    'säurerest-ion': { a: 'das Säurerest-Ion, die Säurerest-Ionen', t: 'Das negative Ion, das von einer Säure übrig bleibt. Salzsäure: Chlorid {Cl^-}. Schwefelsäure: Sulfat {SO4^2-}. Salpetersäure: Nitrat {NO3^-}.' },
    'niederschlag': { a: 'der Niederschlag, die Niederschläge', t: 'Ein fester Stoff, der in einer klaren Lösung neu entsteht. Die Lösung wird trüb.' },
    'donator': { a: 'der Donator, die Donatoren', t: 'Der Geber. Säuren geben Protonen ({H^+}) ab, sie sind Protonendonatoren.' },
    'akzeptor': { a: 'der Akzeptor, die Akzeptoren', t: 'Der Nehmer. Basen nehmen Protonen ({H^+}) auf, sie sind Protonenakzeptoren.' },
    'kalkstein': { a: 'der Kalkstein, die Kalksteine', t: 'Ein helles Gestein aus Calciumcarbonat {CaCO3}. Mit Säure sprudelt es, dabei entsteht Kohlenstoffdioxid.' },
    'messing': { a: 'das Messing', t: 'Eine Legierung aus Kupfer und Zink. Sie glänzt fast wie Gold. Säure löst das Zink heraus, dann wird die Oberfläche rötlich wie Kupfer.' },
    'neutralisation': { a: 'die Neutralisation, die Neutralisationen', t: 'Die Reaktion von Säure und Lauge. Wasserstoff-Ionen und Hydroxid-Ionen verbinden sich zu Wasser: {H^+} + {OH^-} → {H2O}. Dabei wird Wärme frei.' },
    'exotherm': { a: 'exotherm', t: 'Eine Reaktion, bei der Wärme frei wird. Das Gegenteil heißt endotherm.' },
    'base': { a: 'die Base, die Basen', t: 'Ein Stoff, der Wasserstoff-Ionen aufnimmt oder Hydroxid-Ionen abgibt. Mit Wasser bildet er eine Lauge.' },
    'sodbrennen': { a: 'das Sodbrennen', t: 'Ein Brennen hinter dem Brustbein. Magensäure steigt in die Speiseröhre.' },
    'elektronenpaarbindung': { a: 'die Elektronenpaarbindung, die Elektronenpaarbindungen', t: 'Zwei Atome teilen sich ein Elektronenpaar. Das gemeinsame Paar hält sie zusammen.' },
    'dipol': { a: 'der Dipol, die Dipole', t: 'Ein Molekül mit einer leicht negativen und einer leicht positiven Seite. Wasser ist ein Dipol: am Sauerstoff leicht negativ (δ−), am Wasserstoff leicht positiv (δ+).' },
    'hydrathülle': { a: 'die Hydrathülle, die Hydrathüllen', t: 'Wassermoleküle, die ein Ion rundherum umgeben. So löst sich ein Salz in Wasser.' },
    'wasserstoffbrücke': { a: 'die Wasserstoffbrücke, die Wasserstoffbrücken', t: 'Die Anziehung zwischen dem Wasserstoff eines Wassermoleküls und dem Sauerstoff eines anderen. Sie hält Wasser zusammen.' },
    'salz': { a: 'das Salz, die Salze', t: 'Ein Stoff aus positiven und negativen Ionen. Kochsalz (Natriumchlorid) ist nur eines von sehr vielen Salzen.' },
    'mol': { a: 'das Mol', t: 'Ein Zählwort für Teilchen, so wie „Dutzend“ für zwölf. 1 mol sind rund 600 Trilliarden Teilchen.' },
    'konzentration': { a: 'die Konzentration, die Konzentrationen', t: 'Sie sagt, wie viel Stoff in einem Liter Lösung steckt. Die Einheit ist mol/l: so viele Mol Teilchen in einem Liter.' },
    'titration': { a: 'die Titration, die Titrationen', t: 'Man gibt so lange Lauge aus einer Bürette zu, bis die Säure gerade neutralisiert ist. Aus dem Verbrauch folgt, wie viel Säure in der Probe war.' },
    'bürette': { a: 'die Bürette, die Büretten', t: 'Ein langes Glasrohr mit Skala und Hahn. Damit gibt man eine Flüssigkeit Tropfen für Tropfen zu und liest das Volumen ab.' },
    'lösen': { a: 'Lösen und reagieren', t: 'Löst sich ein Stoff, verteilt er sich nur im Wasser. Beim Eindampfen kommt er zurück, wie Salz aus dem Nudelwasser. Reagiert ein Stoff, wird er zu etwas Neuem. Kalkstein wird in Salzsäure zu Calciumchlorid.' }
  };

  SR.LEXK = { k1: ['säure', 'lauge', 'alkalisch', 'neutral', 'indikator', 'ätzend'], k2: ['ph-wert'], k3: ['ion', 'wasserstoff-ion', 'hydroxid-ion', 'säurerest-ion', 'niederschlag'], k4: ['kalkstein', 'messing'], k5: ['neutralisation', 'exotherm', 'base', 'sodbrennen'], k6: ['elektronenpaarbindung', 'dipol', 'hydrathülle', 'wasserstoffbrücke'], k7: ['salz', 'lösen'], k8: { G: ['base', 'titration', 'bürette'], E: ['donator', 'akzeptor', 'mol', 'konzentration', 'titration', 'bürette'] } };

  /* ----- Beweise ----- */
  SR.ETIKETT = { rohr: { n: 'Rohrreiniger', s: 'GEFAHR', e: 'Enthält Natriumhydroxid', z: ['<b>H314</b> Verursacht schwere Verätzungen der Haut und schwere Augenschäden.', '<b>Auf der Haut:</b> Kleidung sofort ausziehen. Haut mit Wasser abwaschen oder duschen.', '<b>Im Auge:</b> einige Minuten lang behutsam mit Wasser spülen.', '<b>Verschluckt:</b> Mund ausspülen. Kein Erbrechen herbeiführen. Sofort 112 anrufen.'] } };
  // b = was man beobachtet, z = drei mögliche Schlüsse (der erste stimmt), t = Satz für die Akte
  SR.BEW = {
    b1: { f: 'halle', k: 'k1', n: 'Die Probe aus dem Fass', b: 'Rotkohlsaft wird in der Probe pink.', z: [['Im Fass ist eine saure Lösung.', '', 1], ['Im Fass ist Salzsäure.', 'Vielleicht. Aber Zitronensaft färbt genauso. Welche Säure es ist, wissen wir noch nicht.'], ['Im Fass lag ein Mensch.', 'Darüber sagt die Farbe nichts.']], t: 'Rotkohlsaft wird in der Probe pink. Im Fass ist eine saure Lösung.' },
    b2: { f: 'pola-lauge', k: 'k1', n: 'Die Probe vom Abfluss', b: 'Rotkohlsaft wird in der Probe gelb.', z: [['Am Abfluss ist eine starke Lauge.', '', 1], ['Am Abfluss ist eine starke Säure.', 'Schau auf deine Farbskala: Säure wäre rot.'], ['Am Abfluss ist nur Seifenwasser.', 'Kernseife wurde blaugrün. Gelb war nur der Rohrreiniger.']], t: 'Rotkohlsaft wird in der Probe gelb. Am Abfluss ist eine starke Lauge.' },
    b3: { f: 'pola-k2', k: 'k2', n: 'Von pH 1 auf pH 3', b: 'Im Fass waren immer nur 40 Liter. Für pH 3 müssten es 4.000 Liter sein.', z: [['Der Regen hat die Säure nicht verdünnt.', '', 1], ['Es hat gar nicht geregnet.', 'Geregnet hat es. Aber viel zu wenig für pH 3.'], ['Die Säure hatte von Anfang an pH 3.', 'Im leeren Kanister war pH 1. Irgendetwas hat die Säure verändert.']], t: 'Im Fass waren immer nur 40 Liter. Für pH 3 müssten es 4.000 Liter sein. Der Regen hat die Säure nicht verdünnt.' },
    b4: { f: 'pola-silber', k: 'k3', n: 'Die Probe wird trüb', b: 'Rotkohlsaft wird in der Probe pink. Silbernitrat macht sie weiß und trüb.', z: [['Es war Salzsäure: sauer und mit Chlorid.', '', 1], ['Es war Schwefelsäure.', 'Schwefelsäure enthält Sulfat. Die blieb klar.'], ['Die Lösung ist besonders sauer.', 'Trüb heißt Chlorid. Wie sauer eine Lösung ist, zeigt der pH-Wert.']], t: 'Rotkohlsaft wird in der Probe pink, Silbernitrat macht sie weiß und trüb. Im Fass war also eine saure Lösung mit Chlorid: Salzsäure.' },
    b5: { f: 'ring', k: 'k4', n: 'Der Ring', b: 'Der Ring aus dem Fass ist aus Messing. Falk trägt auf jedem Foto einen Goldring.', z: [['Das ist nicht Falks Goldring.', '', 1], ['Falks Goldring wurde in der Säure zu Messing.', 'Gold reagiert nicht mit Salzsäure. Und kein Metall verwandelt sich dabei in ein anderes.'], ['Falk hat den Ring im Fass verloren.', 'Falks Ring ist aus Gold. Dieser hier ist aus Messing.']], t: 'Der Ring aus dem Fass ist aus Messing. Falk trägt auf jedem Foto einen Goldring. Das ist also nicht sein Ring.' },
    b6: { f: 'brocken', k: 'k4', n: 'Die weißen Brocken', b: 'Die weißen Brocken sind Kalkstein. Sie sprudeln kräftig, solange Säure da ist.', z: [['Der Kalkstein hat Säure verbraucht. Darum stieg der pH-Wert im Fass von 1 auf 3.', '', 1], ['Der Regen hat die Säure verdünnt. Darum stieg der pH-Wert im Fass von 1 auf 3.', 'Das hast du selbst widerlegt: Dafür bräuchte man fast 4.000 Liter Wasser.'], ['Es sind Reste von Falks Knochen. Darum stieg der pH-Wert im Fass von 1 auf 3.', 'Der Knochen im Test hat kaum gesprudelt. Die Brocken sprudeln kräftig.']], t: 'Die weißen Brocken sind Kalkstein, keine Knochen: Sie sprudeln kräftig in Säure. Der Kalkstein hat Säure verbraucht, darum stieg der pH-Wert im Fass von 1 auf 3.' },
    b7: { f: 'pola-gold', k: 'k4', n: 'Zwei Goldkronen', b: 'Falk hat zwei Goldkronen. Im Fass lag kein Gold, kein Knochen und ein falscher Ring.', z: [['Falk lag nie in diesem Fass.', '', 1], ['Die Säure hat Falk restlos aufgelöst, samt Gold.', 'Restlos geht nicht. Gold reagiert nicht mit Salzsäure, das hast du getestet.'], ['Falk ist rechtzeitig wieder herausgeklettert.', 'Dafür spricht keine Spur. Und wer hat dann die Kalkbrocken hineingelegt?']], t: 'Falk hat zwei Goldkronen. Im Fass lag kein Gold, denn Salzsäure greift Gold nicht an. Falk lag nie in diesem Fass.' },
    b8: { f: 'pola-abfluss', k: 'k5', n: 'Das Pulver am Abfluss', b: 'Am Abfluss liegt Natriumchlorid mit Resten von Natronlauge.', z: [['Hier trafen sich Salzsäure und Natronlauge.', '', 1], ['Hier floss nur Natronlauge.', 'Woher käme dann das Chlorid?'], ['Hier floss nur Regenwasser.', 'Regen hinterlässt keine dicke Salzkruste.']], t: 'Am Abfluss liegt Natriumchlorid mit Resten von Natronlauge. Hier trafen sich Salzsäure und Natronlauge.' },
    b9: { f: 'roentgen', k: 'k6', n: 'Der Plan auf dem Stick', t: 'Falk hat sein Verschwinden geplant. Er hat einen Partner.' },
    b10: { f: 'kleid-sven', k: 'k7', n: 'Die Kruste auf Svens Jacke', b: 'Auf Svens Jacke klebt Calciumchlorid.', z: [['Die Kruste stammt nicht von Batteriesäure.', '', 1], ['Sven stand neben Falks Fass.', 'Das liegt nahe. Aber Calciumchlorid nimmt man auch als Streusalz. Sicher weißt du nur, was der Nachweis ausschließt.'], ['Die Kruste stammt von Kochsalz.', 'Kochsalz ist Natriumchlorid. Die Flamme wäre gelb gewesen.']], t: 'Auf Svens Jacke klebt Calciumchlorid. Von Batteriesäure kann es nicht stammen, die hinterlässt Sulfat.' },
    b11: { f: 'pola-k8', k: 'k8', n: 'Der Verbrauch an Lauge', b: 'Die Proben vom Tatort und aus Svens Kanister brauchen gleich viel Lauge, rund 20 ml. Säure aus dem Baumarkt bräuchte fast 40-mal so viel.', z: [['Beide wurden gleich stark verdünnt.', '', 1], ['Beide kommen direkt aus dem Baumarkt.', 'Dann hätten sie fast 40-mal so viel Lauge gebraucht.'], ['In beiden war gar keine Säure mehr.', 'Dann wäre schon der erste Tropfen Lauge zu viel gewesen.']], t: 'Die Proben vom Tatort und aus Svens Kanister brauchen gleich viel Lauge, rund 20 ml. Säure aus dem Baumarkt bräuchte fast 40-mal so viel. Beide wurden gleich stark verdünnt.' }
  };

  /* ----- Hellwigs Behauptungen: q = Behauptung, ja = er hat recht, bew = drei wahre Sätze, nur der erste passt als Beweis,
     nf = Rückmeldung zu den beiden anderen, fa = Rückmeldung, wenn das Kind ihm falsch zustimmt oder widerspricht, g = Satz für die Akte, r = seine Reaktion ----- */
  SR.THESEN = {
    t1: { k: 'k1', q: 'Unbekanntes prüft man mit der Zunge.', klar: 1, g: 'Unbekanntes wird nie probiert. Säuren und Laugen können den Mund verätzen.', r: 'Dann eben nicht. War nur ein Vorschlag.' },
    t2: { k: 'k1', q: 'Nur Säuren sind gefährlich.', bew: ['Am Abfluss war eine Lauge, und davon brennt dein Knie.', 'Im Fass ist eine saure Lösung.', 'Das Wasser aus der Flasche war neutral.'], nf: ['Stimmt. Aber das sagt nichts über Laugen.', 'Stimmt. Aber damit überzeugst du ihn nicht.'], fa: 'Frag mal sein Knie.', g: 'Starke Laugen ätzen genauso.', r: 'Mein Knie gibt dir recht.' },
    t3: { k: 'k2', q: 'pH 1 und pH 3, das ist fast dasselbe.', bew: ['Aus pH 1 wurde pH 3 erst nach zweimal 10-fach Verdünnen.', 'Kanister und Fass färben Rotkohlsaft beide rötlich.', 'Am Ende der Verdünnungsreihe stand fast pH 7.'], nf: ['Das spricht eher für ihn. Such etwas, das den Unterschied zeigt.', 'Stimmt, aber hier geht es um den Abstand von 1 zu 3.'], fa: 'Zähl nach, wie oft du verdünnt hast.', g: 'Zweimal 10-fach ist 100-fach. pH 1 ist 100-mal so sauer wie pH 3.', r: 'Hundertmal? Das steht auf dem Streifen aber nicht drauf.' },
    t4: { k: 'k2', q: 'Der Regen hat die Säure verdünnt.', bew: ['Im Fass stehen nur 40 Liter, und weiter oben ist keine Wasserspur.', 'Das Dach ist undicht, und es hat stark geregnet.', 'Mit Wasser wird eine Säure weniger sauer.'], nf: ['Das spricht eher für ihn. Wie voll müsste das Fass denn sein?', 'Das stimmt. Aber war es hier so viel Wasser?'], fa: 'Du hast es ausgerechnet: Es wären 20 volle Fässer.', g: 'Dafür bräuchte man fast 4.000 Liter Wasser. Das Fass wäre längst randvoll. Darin sind aber nur 40 Liter.', r: 'Und ich habe extra den Wetterdienst angerufen.' },
    t5: { k: 'k3', q: 'Säure ist Säure.', bew: ['Silbernitrat machte nur die Salzsäure trüb.', 'Alle drei Säuren färben Rotkohlsaft rot.', 'Alle drei Säuren leiten Strom.'], nf: ['Das haben alle drei gemeinsam. Such einen Unterschied.', 'Auch das können alle drei. Such einen Unterschied.'], fa: 'Denk an die Teilchen: Eins war überall gleich, das andere nicht.', g: 'Alle enthalten Wasserstoff-Ionen. Aber jede hat ein anderes Säurerest-Ion.', r: 'Na gut. Drei Säuren, drei Fingerabdrücke.' },
    t11: { k: 'k3', ja: 1, q: 'In Mineralwasser steckt auch Chlorid. Silbernitrat würde es trüb machen.', bew: ['Trüb wurde es immer genau dort, wo Chlorid war.', 'Alle drei Säuren färben Rotkohlsaft rot.', 'Reines Wasser leitet fast keinen Strom.'], nf: ['Das stimmt, hat aber mit dem Chlorid nichts zu tun.', 'Stimmt. Aber in Mineralwasser geht es um etwas anderes: das Chlorid.'], fa: 'Doch, diesmal hat er recht. Silbernitrat sucht nicht die Säure, sondern das Chlorid.', g: 'Stimmt. Silbernitrat zeigt Chlorid an, nicht die Säure. Darum braucht man immer auch den Indikator.', r: 'Moment. Ich habe recht? Kann ich das schriftlich haben?' },
    t6: { k: 'k4', q: 'Säure frisst alles.', bew: ['Am Gold gab es keine einzige Blase.', 'Zink und Magnesium haben kräftig gesprudelt.', 'Der Kalkstein wurde immer kleiner.'], nf: ['Das spricht eher für ihn. Such etwas, das übrig blieb.', 'Das spricht eher für ihn. Such etwas, das übrig blieb.'], fa: 'Sieh dir noch einmal an, wo nichts gesprudelt hat.', g: 'Gold, Glas und viele Kunststoffe reagieren nicht mit Salzsäure.', r: 'Dann überlebt wenigstens mein Ehering.' },
    t7: { k: 'k5', q: 'Säure plus Lauge, da bleibt nur Wasser.', bew: ['Die LED leuchtet auch in der neutralen Lösung.', 'Rotkohlsaft wurde am Ende violett.', 'Die Temperatur stieg um 6 Grad.'], nf: ['Das zeigt nur: Die Lösung ist neutral. Ob noch etwas gelöst ist, siehst du daran nicht.', 'Das zeigt nur: Es wird Wärme frei. Was übrig bleibt, siehst du daran nicht.'], fa: 'Reines Wasser leitet kaum Strom. Und diese Lösung?', g: 'Es entsteht Wasser, und ein gelöstes Salz bleibt zurück. Seine Ionen leiten Strom.', r: 'Dann trinke ich das lieber doch nicht.' },
    t9: { k: 'k6', q: 'Das Salz ist verschwunden.', bew: ['Verdampft das Wasser, liegt das Salz wieder da.', 'Das Wasser ist danach so klar wie vorher.', 'Mit dem Hammer zerspringt das Salz in Splitter.'], nf: ['Das spricht eher für ihn. Woran merkst du, dass das Salz noch da ist?', 'Stimmt, aber dann liegt es ja noch da. Hier geht es um das Salz im Wasser.'], fa: 'Und warum ist Meerwasser salzig, obwohl es klar ist?', g: 'Das Salz ist noch da. Wassermoleküle haben es in einzelne Ionen zerlegt, und die sieht man nicht.', r: 'Unsichtbar und trotzdem da. Wie meine Schwester im Familienchat.' },
    t10: { k: 'k7', q: 'Im Kochsalz steckt noch Säure.', bew: ['Die fertige Salzlösung färbte Rotkohlsaft violett.', 'Kochsalz färbt die Flamme gelb.', 'Silbernitrat macht eine Kochsalzlösung trüb.'], nf: ['Das zeigt nur, dass Natrium darin ist. Woran erkennst du, ob etwas sauer ist?', 'Das zeigt nur das Chlorid. Woran erkennst du, ob etwas sauer ist?'], fa: 'Welches Ion macht eine Lösung sauer? Und ist das im Kochsalz noch drin?', g: 'Sauer machen nur die Wasserstoff-Ionen, und die sind zu Wasser geworden. Im Salz bleibt nur das Säurerest-Ion.', r: 'Gut. Ich hatte schon Angst um meine Pommes.' },
    t12: { k: 'k8', ja: 1, q: 'Gleich viel Lauge verbraucht heißt: Es war gleich viel Säure drin.', bew: ['Im Modell brauchte jedes {H^+} genau ein {OH^-}.', 'Alle drei Proben zeigen auf dem Streifen pH 1.', 'Der Indikator schlägt nach Grün um.'], nf: ['Stimmt. Aber der Streifen war ja gerade zu ungenau.', 'Stimmt, daran siehst du, wann Schluss ist. Aber warum verrät der Verbrauch die Menge?'], fa: 'Doch, er hat recht. Denk an „Tropfen für Tropfen“: Wie viele {OH^-} braucht ein {H^+}?', g: 'Stimmt. Jedes Wasserstoff-Ion braucht genau ein Hydroxid-Ion. Darum verrät der Verbrauch an Lauge die Menge der Säure.', r: 'Zweimal recht in einem Fall! Das glaubt mir zu Hause keiner.' }
  };

  /* ----- Kapitel ----- */
  // rb = Rückblick: ein bis drei Sätze für „Was bisher geschah“
  SR.KAP = [
  { id: 'k1', n: 'Das Fass in Halle 9', rb: 'Der Schatzjäger Robin Falk ist seit Freitag verschwunden. In Halle 9 steht ein Fass mit Säure. Hellwig glaubt, Falk wurde darin aufgelöst.', fazit: 'Im Fass ist Säure, am Abfluss Lauge. Das wusste vorher niemand.', kann: ['Du weist mit Rotkohlsaft nach, ob etwas sauer oder alkalisch ist.', 'Du weißt, wie du sicher mit Säuren und Laugen umgehst.'], kern: 'indikator', th: 'Indikatoren, sauer und alkalisch', frage: 'Was ist im Fass, und wie findest du es heraus, ohne es anzufassen?', bild: 'halle', pola: 'halle', ph: 1, dauer: 20, cliff: 'Säure für eine Leiche? Oder soll das nur jemand glauben?', s: [
    { anruf: 'hellwig', ton: 'anruf', zeit: 'Montag, 6.40 Uhr', t: 'Hellwig, Kripo. Du bist die Verstärkung fürs Labor? Gut. Zieh Handschuhe an. Wir haben hier ein Fass mit Säure. Und ich fürchte, da war mal jemand drin.' },
    { von: 'hellwig', t: 'Auf deinem Ausweis steht „%N“. Echt jetzt? Na gut, %N. Dann komm mal mit.' },
    { labor: 'tatort', n: 'Halle 9, alte Drahtbeizerei', t: 'Hier hat man früher Draht in Säure gereinigt. Strom gibt es nicht mehr. Nimm die Taschenlampe.', kl: 'Tatort', kn: 'Halle betreten' },
    { wahl: 'w10', art: 'frei', frage: 'Was willst du als Erstes wissen?', o: [['Ist in dem Fass wirklich Säure?', 'Genau das frage ich mich auch.'], ['Wem gehört das Handy?', 'Das finde ich gleich heraus.', 0, 'hellwig'], ['Was ist das Weiße am Boden?', 'Gute Augen. Nimm eine Probe mit. Die Kruste wird noch wichtig.']] },
    { von: 'hellwig', t: 'Das Handy gehört Robin Falk. 34, Schatzjäger, 212.000 Follower. Seit Freitag hat ihn keiner gesehen.' },
    { person: 'falk', t: 'Verkauft alte Silbermünzen im Internet. Seit Freitag vermisst.' },
    { von: 'hellwig', t: 'Klarer Fall. Jemand hat den Mann in Säure aufgelöst.' },
    { von: 'aydin', t: 'Aydin hier, Kriminaltechnik. Fass nichts an. Und glaub Hellwig nicht alles.', ton: 'aydin1' },
    { von: 'aydin', t: 'Wenn du mal nicht weiterkommst oder dir etwas zu nah geht: Tippe oben auf die Hand. Die Klasse bekommt davon nichts mit.' },
    { von: 'aydin', t: 'Ist in dem Fass überhaupt Säure? Das hat noch niemand geprüft.' },
    { frage: 1 },
    { wahl: 'w14', art: 'tipp', frage: 'Was vermutest du: Was ist in dem Fass?', o: [['Eine Säure'], ['Eine Lauge'], ['Nur schmutziges Wasser']], danach: 'Vermuten ist nie ein Fehler. Es kommt darauf an, dass wir es danach prüfen.' },
    { these: 't1', t: 'Dann halt den Finger rein und leck ab! Säure schmeckt sauer.' },
    { wahl: 'w11', p: 40, frage: 'Was antwortest du ihm?', o: [
      ['Auf keinen Fall. Ich teste das, ohne es anzufassen.', 'Genau. Unbekannte Flüssigkeiten fassen wir nie an.', 1],
      ['Einen kleinen Tropfen kann man ja mal probieren.', 'Stopp! Im Labor wird nie probiert. Säure verätzt dir den Mund.'],
      ['Ich rieche nur ganz kurz daran, das reicht bestimmt.', 'Auch das nicht. Die Dämpfe greifen deine Nase und deine Lunge an.']] },
    { weg: 't1', klar: 1 },
    { von: 'aydin', t: 'Wir brauchen einen Stoff, der uns mit seiner Farbe zeigt, was im Fass ist.' },
    { von: 'hellwig', t: 'Ich habe nur mein Mittagessen dabei. Roulade, Klöße, Rotkohl.' },
    { foto: 'lunch', von: 'hellwig', t: 'Selbst gekocht. Finger weg.' },
    { von: 'aydin', t: 'Rotkohl! Den Saft nehme ich. Die Roulade darfst du behalten.' },
    { stopp: 'Haushaltsproben mit Rotkohlsaft testen', fuer: 'indikator', vor: 'w14', auftrag: ['Schutzbrille auf. Nichts probieren, auch keinen Zitronensaft.', 'Füllt sechs Gläser, in jedes eine andere Probe.', 'Gebt überall gleich viel Rotkohlsaft dazu.', 'Stellt die Gläser nach ihrer Farbe in eine Reihe.'], tab: ['Probe', 'Farbe', 'sauer?'], frage: 'Welche Farbe hatte euer Zitronensaft?', o: [['Rot oder Pink', 'So war es bei mir auch. Diese Farbe brauchst du gleich.'], ['Violett oder Blau', 'Dann war wohl zu wenig Zitronensaft im Glas. So etwas gehört ins Protokoll.'], ['Den hatten wir nicht', 'Kein Problem. Im Spiel testest du ihn gleich.']] },
    { labor: 'indikator', n: 'Der Rotkohl-Test', t: 'Finde heraus, was die Farben von Rotkohlsaft bedeuten. Teste dann die Spuren vom Tatort.' },
    { beweis: 'b1' },
    { rueck: 'w14', ok: 0, ja: 'Du hattest recht: Im Fass ist eine saure Lösung. Jetzt ist es bewiesen.', nein: 'Vermutet hattest du: §. Der Indikator sagt etwas anderes: Im Fass ist eine saure Lösung.' },
    { nur: 'E', wahl: 'w15', p: 50, frage: 'Im Labor steht noch ein anderer Indikator: Phenolphthalein. In Laugen wird es pink, in Säuren und in reinem Wasser bleibt es farblos. Kannst du damit zeigen, dass im Fass eine Säure ist?', o: [
      ['Nein. Farblos könnte auch reines Wasser heißen.', 'Scharf gedacht. Ein Indikator taugt nur, wenn er genau das anzeigt, was du wissen willst.', 1],
      ['Ja. Farblos heißt sauer.', 'Und was wäre dann mit reinem Wasser? Das bleibt auch farblos.'],
      ['Ja. Pink heißt sauer, wie beim Rotkohl.', 'Jeder Indikator hat seine eigenen Farben. Phenolphthalein wird in **Laugen** pink.']] },
    { wort: 'indikator' },
    { beweis: 'b2', klar: 1 },
    { these: 't2', t: 'Am Abfluss ist gar keine Säure? Dann kann ich da ja knien. Nur Säuren sind gefährlich.' },
    { von: 'hellwig', t: 'Äh. Mein Knie brennt. Und die Hose fühlt sich an wie Schmierseife.' },
    { von: 'aydin', t: 'Neben dem Abfluss steht eine Flasche. Lies schnell das Etikett!' },
    { etikett: 'rohr' },
    { labor: 'knie', n: 'Hellwigs Knie', t: 'Schnell! Was hilft gegen Lauge auf der Haut?', kl: 'Erste Hilfe', kn: 'Hellwig helfen' },
    { von: 'hellwig', t: 'Danke. Das Knie ist heil. Die Hose war ein Geschenk meiner Schwester.' },
    { weg: 't2' },
    { merk: 'm1', bitte: 'Antworte mit eigenen Worten. Ein Satz reicht. Am Ende brauchst du ihn für deinen Bericht.', bau: ['Indikator', 'Farbe', 'sauer'], an: 'Im Fass ist … Das zeigt …', x: { G: ['farblos', 'Säuren'], E: ['farblos', 'Salze'] }, t: { G: 'Im Fass ist eine saure Lösung. Das zeigt Rotkohlsaft, er ist ein {{Indikator}}. In sauren Lösungen wird er {{rot}}, in neutralen {{violett}} und in alkalischen {{blau, grün oder gelb}}. Alkalische Lösungen heißen auch {{Laugen}}. Starke Säuren und Laugen sind {{ätzend}}.', E: 'Im Fass ist eine saure Lösung. Das zeigt ein {{Indikator}}: Seine Farbe verrät, ob eine Lösung sauer, neutral oder {{alkalisch}} ist. Rotkohlsaft ist in {{sauren}} Lösungen rot, in neutralen {{violett}}, in alkalischen blau, grün oder gelb. Alkalische Lösungen heißen auch {{Laugen}}. Beide können {{ätzend}} sein.' } },
    { pruef: 1 },
    { von: 'hellwig', t: 'Säure für die Leiche, Lauge zum Putzen. Da war jemand gründlich.' },
    { von: 'aydin', t: 'Oder jemand möchte, dass wir genau das denken.' }
  ] },

  { id: 'k2', n: 'Faktor 10', rb: 'Die Säure im Fass ist 100-mal weniger sauer als die im Kanister daneben. Der Regen war es nicht. Etwas hat sie verbraucht.', fazit: 'Die Lösung im Fass ist 100-mal weniger sauer als die im Kanister. Und der Regen war es nicht.', kann: ['Du misst pH-Werte und weißt, was sie bedeuten.', 'Du erklärst, warum pH 1 hundertmal so sauer ist wie pH 3.'], kern: 'verduennen', th: 'Der pH-Wert und das Verdünnen', frage: 'Wie viel saurer ist die Säure im Kanister als die im Fass?', bild: 'labor', pola: 'pola-k2', ph: 3, dauer: 20, cliff: 'Drei Verdächtige, drei Säuren. Einer von ihnen lügt.', s: [
    { zurueck: 'Morgen, %N! Erst zwei Fragen zum Wachwerden.' },
    { von: 'hellwig', t: 'Der Kanister wird rot, das Fass wird pink. Klarer Fall: beides gleich sauer.' },
    { frage: 1 },
    { von: 'aydin', t: 'Rot und Pink heißen nur: sauer. Wie sauer, sagt dir eine Zahl.' },
    { wort: 'ph-wert' },
    { wahl: 'w21', art: 'tipp', frage: 'Was glaubst du: Was ist am sauersten?', o: [['Cola'], ['Dein Magensaft'], ['Die Flüssigkeit im Fass']], danach: 'Merk dir deinen Tipp. Jetzt messen wir nach.' },
    { labor: 'phmessen', n: 'Teststreifen ablesen', t: 'Miss den pH-Wert von sechs Proben mit Universalindikator.' },
    { rueck: 'w21', ok: 1, ja: 'Dein Tipp war richtig: Magensaft. Er ist so sauer wie die Säure im Kanister. Und Cola ist saurer als das Fass!', nein: 'Dein Tipp war: §. Überrascht? Am sauersten ist dein Magensaft, so sauer wie die Säure im Kanister. Und Cola ist saurer als das Fass!' },
    { von: 'aydin', t: 'Dein Magen schützt sich übrigens mit einer dicken Schicht Schleim.' },
    { these: 't3', t: 'Kanister pH 1, Fass pH 3. Zwei Punkte Unterschied. Das ist doch fast dasselbe.' },
    { wahl: 'w22', art: 'tipp', frage: 'Was vermutest du: Wie viel saurer ist pH 1 als pH 3?', o: [['2-mal so sauer'], ['3-mal so sauer'], ['100-mal so sauer']], danach: 'Probier es aus. Verdünne die Säure aus dem Kanister, Schritt für Schritt.' },
    { stopp: 'Verdünnungsreihe', fuer: 'verduennen', vor: 'w22', auftrag: ['Schutzbrille auf.', 'Gebt in sechs Gläser je 9 ml Wasser.', 'Gebt 1 ml Säure in Glas 1 und mischt.', 'Nehmt 1 ml aus Glas 1 für Glas 2 und so weiter.', 'Messt jedes Glas mit einem Teststreifen.'], tab: ['Glas', 'So oft verdünnt', 'pH-Wert'], frage: 'Was hat der pH-Wert bei jedem Schritt gemacht?', o: [['Er stieg ungefähr um 1.', 'So soll es sein. Gleich siehst du, warum.'], ['Er sprang mal mehr, mal weniger.', 'Das passiert, wenn 1 ml nicht genau 1 ml ist. Schau, wie es bei mir aussieht.'], ['Er blieb am Ende gleich.', 'Gut beobachtet. Ab pH 5 stört das Kohlenstoffdioxid aus der Luft.']] },
    { labor: 'verduennen', n: 'Die Verdünnungsreihe', t: 'Verdünne die Säure immer wieder und miss jedes Mal nach.' },
    { wahl: 'w23', p: 50, frage: 'Wie oft musst du pH 1 verdünnen, bis pH 3 herauskommt?', o: [
      ['Zweimal 10-fach, das ist 10 · 10 = 100-fach', 'Genau. Jeder pH-Schritt ist ein Faktor 10. Zwei Schritte sind Faktor 100.', 1],
      ['Zweimal 10-fach, das ist 10 + 10 = 20-fach', 'Beim zweiten Mal verdünnst du die schon verdünnte Lösung noch einmal 10-fach. Dann wird mal gerechnet, nicht plus.'],
      ['Dreimal 10-fach, das ist 1.000-fach', 'Zähl die Schritte: von 1 auf 2, von 2 auf 3.']] },
    { rueck: 'w22', ok: 2, ja: 'Am Anfang hast du 100-mal vermutet. Volltreffer!', nein: 'Am Anfang hast du vermutet: §. Jetzt weißt du es genau: Es ist 100-mal.' },
    { weg: 't3' },
    { these: 't4', t: 'Dann war es der Regen! Das Dach ist undicht, es hat das ganze Wochenende geschüttet.' },
    { labor: 'regenfass', n: 'Kann Regen das schaffen?', t: 'Nimm an, am Anfang waren 40 Liter Säure mit pH 1 im Fass. Lass es regnen und prüfe Hellwigs Idee.' },
    { weg: 't4' }, { beweis: 'b3', klar: 1 },
    { von: 'aydin', t: 'Etwas im Fass hat die Säure verbraucht. Was, das weiß ich noch nicht.' },
    { merk: 'm2', hf: { G: [[0, '3-mal', '20-mal', '2-mal'], [2, 'alkalisch', 'neutral', 'ätzend']], E: [[0, '3-mal', '20-mal', '2-mal'], [1, '2-Fache', '100-Fache', '3-Fache']] }, auf: 'Hellwig sagt: „Kanister und Fass sind gleich sauer.“ Was antwortest du ihm?', bau: ['pH 1', 'pH 3', '100-mal'], an: 'Das stimmt nicht, weil …', x: { G: ['3-mal', '2'], E: ['20-mal', '10'] }, t: { G: 'Die Säure im Kanister (pH 1) ist {{100-mal}} so sauer wie die im Fass (pH 3). Denn ein Schritt auf der pH-Skala ist ein Faktor {{10}}. Unter pH 7 ist eine Lösung {{sauer}}, bei 7 {{neutral}}, über 7 {{alkalisch}}. Je kleiner der {{pH-Wert}}, desto saurer.', E: 'Die Säure im Kanister (pH 1) ist {{100-mal}} so sauer wie die im Fass (pH 3). Verdünnt man eine saure Lösung auf das {{10-Fache}}, steigt der pH-Wert um {{1}}. Unter pH {{7}} ist eine Lösung sauer, darüber alkalisch. Durch Verdünnen wird eine saure Lösung höchstens {{neutral}}, nie alkalisch.' } },
    { pruef: 1 },
    { von: 'hellwig', t: 'Ich habe drei Leute, die Ärger mit Falk hatten. Und jetzt halt dich fest: Alle drei haben Säure.' }
  ] },

  { id: 'k3', n: 'Das Phantombild', rb: 'Im Fass war Salzsäure. Drei Leute hatten Streit mit Falk: Mara Siepmann, Dr. Ising und Sven Brackel.', fazit: 'Im Fass war Salzsäure. Ihr Säurerest hat sie verraten.', kann: { G: ['Du erklärst, was alle Säuren gemeinsam haben.', 'Du erkennst Salzsäure an ihrem Säurerest.'], E: ['Du erklärst, was alle Säuren gemeinsam haben.', 'Du erkennst Salzsäure an ihrem Säurerest.'] }, kern: 'phantom', th: 'Ionen und der Säurerest', frage: 'Was haben alle Säuren gemeinsam?', bild: 'labor', pola: 'pola-k3', ph: 2, dauer: 35, cliff: 'Falk trägt auf jedem Foto einen Goldring. Übersteht Gold die Säure?', s: [
    { zurueck: 'Hellwig holt gerade Kaffee. Zeit für zwei Fragen von mir.' },
    { von: 'hellwig', t: 'Hör dir die drei an. Alle drei hatten zuletzt Streit mit Falk. Und alle drei sagen, sie waren es nicht.' },
    { person: 'mara', ton: 'mara1', t: 'Klar habe ich Säure. Salzsäure. Damit löse ich Zementreste von den Fliesen. Falk schuldet mir 4.800 Euro für sein Bad. Aber deshalb bringe ich doch keinen um.' },
    { person: 'ising', ton: 'ising1', t: 'Ich besitze Salpetersäure. Damit prüfe ich, ob Gold echt ist. Falks Münzen sind übrigens Fälschungen. Das wollte ich am Montag öffentlich machen.' },
    { person: 'sven', ton: 'sven1', t: 'Säure? Nur die aus den Autobatterien. Schwefelsäure. Falk hat mir sein Wohnmobil verkauft. Nach zwei Tagen war der Motor hin.' },
    { these: 't5', t: 'Salzsäure, Salpetersäure, Schwefelsäure. Säure ist Säure. Da kommen wir nicht weiter.' },
    { wahl: 'w34', art: 'tipp', frage: 'Wen verdächtigst du?', o: [['Mara Siepmann'], ['Dr. Konrad Ising'], ['Sven Brackel']], danach: 'Ich merke es mir. Mal sehen, ob du am Ende dabei bleibst.' },
    { von: 'aydin', t: 'Alle drei sehen aus wie Wasser. Alle drei färben Rotkohl rot. Trotzdem sind sie verschieden. Wir müssen näher ran.' },
    { frage: 1 },
    { wahl: 'w35', art: 'tipp', frage: 'Was vermutest du: Welche Flüssigkeiten leiten Strom?', o: [['Nur die drei Säuren'], ['Alle, auch reines Wasser'], ['Keine, dafür braucht man Metall']], danach: 'Dann prüfen wir das.' },
    { stopp: 'Leiten Säuren den Strom?', fuer: 'leitung', vor: 'w35', auftrag: ['Schutzbrille auf.', 'Baut Batterie, LED und zwei Kohlestäbe zu einem Prüfgerät zusammen. Taucht die Stäbe nur kurz ein.', 'Prüft destilliertes Wasser, dann verdünnte Säuren. Spült die Stäbe dazwischen ab.', 'Prüft zum Schluss Leitungswasser.'], tab: ['Flüssigkeit', 'Vermutung', 'LED an oder aus?'], frage: 'Wo blieb eure LED aus?', o: [['Beim destillierten Wasser', 'Bei mir auch. Woran das liegt, siehst du gleich unter der Superlupe.'], ['Bei allen', 'Dann war wohl ein Kontakt locker oder die LED falsch herum. Schau es dir hier an.'], ['Bei keiner', 'Auch das kommt vor. Schon ein Rest Säure am Stab reicht, damit Wasser leitet.']] },
    { labor: 'leitung', n: 'Fließt hier Strom?', t: 'Prüfe Wasser und die drei Säuren mit einer LED.' },
    { wort: 'ion' },
    { labor: 'phantom', n: 'Das Phantombild der Säure', t: 'Vergleiche die Teilchen in den Säuren. Was haben alle gemeinsam?' },
    { merk: 'm3a', bau: ['Wasserstoff-Ionen', 'Wasser', 'Strom'], an: 'Alle sauren Lösungen enthalten …', x: { G: ['Metall-Ionen', 'Moleküle'], E: ['Metall-Ionen', 'Elektronen'] }, t: { G: 'Alle sauren Lösungen enthalten {{Wasserstoff-Ionen}} {H^+}, alle alkalischen Lösungen {{Hydroxid-Ionen}} {OH^-}. Dazu kommt bei jeder Säure ein anderes {{Säurerest-Ion}}. Die Lösungen leiten Strom, weil sich die {{Ionen}} bewegen.', E: 'Alle Säuren bilden in Wasser {{Wasserstoff-Ionen}} {H^+} und Säurerest-Ionen, alle Laugen enthalten {{Hydroxid-Ionen}} {OH^-}. Weil diese {{Ionen}} frei beweglich sind, {{leiten}} die Lösungen den Strom.' } },
    { von: 'aydin', t: 'Eins ist bei jeder Säure anders. Es ist wie ein Fingerabdruck.' },
    { wort: 'säurerest-ion' },
    { frage: 'Welche Säure war im Fass?' },
    { wahl: 'w33', art: 'tipp', frage: 'Was vermutest du?', o: [['Salzsäure'], ['Salpetersäure'], ['Schwefelsäure']], danach: 'Drei Verdächtige, drei Säuren. Der Nachweis sagt uns mehr.' },
    { stopp: 'Chlorid-Nachweis mit Silbernitrat', vor: 'w33', auftrag: ['Schutzbrille auf. Silbernitrat macht dunkle Flecken.', 'Schreibt auf, welche Gläser trüb werden könnten.', 'Eure Lehrkraft gibt in jede Probe 2 Tropfen Silbernitratlösung.', 'Alle Reste kommen in den Behälter für Schwermetalle.'], tab: ['Probe', 'Vermutung', 'trüb oder klar?'], frage: 'Welche Proben wurden bei euch trüb?', o: [['Salzsäure und alles mit Chlorid', 'Genau so. Merk dir das für das Fass.'], ['Alle Proben', 'Dann waren die Gläser wohl nicht sauber. Auch Leitungswasser enthält Chlorid.'], ['Keine', 'Dann war die Lösung zu alt oder zu dünn. Schau es dir hier an.']] },
    { labor: 'silber', n: 'Der Fingerabdruck', t: 'Prüfe mit Silbernitrat zuerst die drei bekannten Säuren, dann die Probe aus dem Fass.' },
    { beweis: 'b4', klar: 1 },
    { rueck: 'w33', ok: 0, ja: 'Dein Tipp stimmt: Es war Salzsäure.', nein: 'Getippt hattest du: §. Der Fingerabdruck sagt: Salzsäure.' },
    { weg: 't5' },
    { these: 't11', t: 'Moment mal. Chlorid? Das steht doch auch auf meiner Mineralwasserflasche.' },
    { weg: 't11' },
    { von: 'hellwig', t: 'Salzsäure! Die Fliesenlegerin. Klarer Fall, ich hole sie ab.' },
    { wahl: 'w31', p: 40, frage: 'Reicht das als Beweis gegen Mara Siepmann?', o: [
      ['Nein. Salzsäure kann sich fast jeder besorgen.', 'So ist es. Eine Spur ist noch kein Beweis.', 1],
      ['Ja. Sie gibt ja selbst zu, dass sie Salzsäure hat.', 'Das macht sie verdächtig, mehr nicht. Salzsäure steht in vielen Kellern und Werkstätten.'],
      ['Nein, denn Chlorid steckt in jeder Säure.', 'Schau noch einmal hin: In Schwefelsäure steckt Sulfat, in Salpetersäure Nitrat.']] },
    { merk: 'm3', bau: ['Silbernitrat', 'Chlorid', 'trüb'], an: 'Im Fass war … Das erkennt man an …', x: { G: ['Nitrat', 'Metalle'], E: ['Nitrat', 'pH-Streifen'] }, t: { G: 'Im Fass war {{Salzsäure}}. Silbernitrat verrät ihren Säurerest, das {{Chlorid}}: Die Probe wird {{trüb}}. Dass sie überhaupt sauer ist, zeigt der {{Indikator}}.', E: 'Im Fass war {{Salzsäure}}. Silbernitrat weist ihren Säurerest nach: {{Chlorid}} bildet einen weißen {{Niederschlag}}. Der Nachweis zeigt nur das Chlorid. Dass die Lösung sauer ist, zeigt der {{Indikator}}.' } },
    { von: 'aydin', t: 'Jetzt du allein. In der Kiste lag noch eine Flasche ohne Etikett.' },
    { labor: 'flasche', n: 'Die Flasche ohne Etikett', t: 'Fünf Möglichkeiten, aber nur Material für zwei Tests. Welche wählst du?', kn: 'Flasche untersuchen' },
    { pruef: 1 },
    { von: 'hellwig', t: 'Aydin hat das Fass durchgesiebt. Da lag noch was drin. Ich sag nur: Ring.' }
  ] },

  { id: 'k4', n: 'Was bleibt?', rb: 'In dem Fass lag nie ein Mensch. Kalkstein hat die Säure verbraucht, und der Ring darin war nicht Falks Goldring.', fazit: 'In diesem Fass lag nie ein Mensch. Das fehlende Gold hat es verraten.', kann: { G: ['Du sagst voraus, welche Stoffe mit Säure reagieren.', 'Du weist Wasserstoff und Kohlenstoffdioxid nach.'], E: ['Du sagst voraus, welche Stoffe mit Säure reagieren.', 'Du gleichst Reaktionsgleichungen aus.'] }, kern: 'saeuretest', th: 'Säuren, Metalle und Kalk', frage: 'Löst Säure wirklich alles auf?', bild: 'halle', pola: 'beweise', ph: 1.5, dauer: 30, cliff: 'Das zweite Fass hat einen Hahn aus Zink. Fällt dir etwas auf?', s: [
    { zurueck: 'Bevor du die Fundstücke siehst: Weißt du das noch?' },
    { foto: 'beweise', von: 'aydin', t: 'Ein Ring und sechs weiße Brocken. Mehr habe ich im Fass nicht gefunden.' },
    { these: 't6', t: 'Mehr ist von Falk eben nicht übrig. Säure frisst alles.' },
    { frage: 1 },
    { von: 'aydin', t: 'Alles? Dann teste es. Aber zuerst sagst du voraus, was passiert.' },
    { labor: 'vorhersage', n: 'Deine Vorhersage', t: 'Acht Dinge kommen in Salzsäure. Was reagiert, was nicht?', kn: 'Festlegen' },
    { stopp: 'Was reagiert mit Salzsäure?', fuer: 'saeuretest', auftrag: ['Schutzbrille auf.', 'Gebt in jedes Glas gleich viel Salzsäure.', 'Gebt Magnesium, Zink, Kupfer, Kalkstein und Kunststoff dazu, jedes in ein eigenes Glas.', 'Fangt das Gas vom Magnesium auf und macht mit Abstand die Knallgasprobe.', 'Leitet das Gas vom Kalkstein in Kalkwasser.'], tab: ['Stoff', 'Vorhersage', 'Beobachtung'], frage: 'Wo hat es bei euch gesprudelt?', o: [['Bei Magnesium, Zink und Kalkstein', 'Bei mir auch. Jetzt kommen Dinge dazu, die ihr nicht testen konntet.'], ['Auch beim Kupfer', 'Interessant. Sauberes Kupfer reagiert nicht. Vielleicht hing noch etwas anderes daran.'], ['Nur beim Magnesium', 'Zink ist langsamer. Man muss ihm etwas Zeit geben.']] },
    { labor: 'saeuretest', n: 'Was frisst Säure wirklich?', t: 'Acht Dinge, ein Bad in Salzsäure. Hattest du recht?' },
    { weg: 't6' },
    { nur: 'E', von: 'aydin', t: 'Für die Akte brauche ich Gleichungen. Bei einer Reaktion geht kein Atom verloren. Links und rechts müssen gleich viele stehen.' },
    { nur: 'E', labor: 'gleichung', n: 'Die Atom-Waage', t: 'Gleiche drei Reaktionen aus: Zink, Kalkstein und Aluminium mit Salzsäure.' },
    { von: 'aydin', t: 'Jetzt weißt du, worauf du achten musst. Nimm dir die Fundstücke vor.' },
    { labor: 'fund', n: 'Ring und Brocken', t: 'Vergleiche die Fundstücke mit bekannten Proben.' },
    { beweis: 'b5' }, { beweis: 'b6' },
    { von: 'aydin', t: 'Ich habe Falks Zahnärztin angerufen. Er hat zwei Backenzähne mit Goldkronen.' },
    { wahl: 'w41', p: 50, frage: 'Was müsste im Fass liegen, wenn Falk darin gewesen wäre?', o: [
      ['Zwei Goldkronen. Salzsäure greift Gold nicht an.', 'Richtig. Gold ist ein edles Metall. Es wäre noch da.', 1],
      ['Gar nichts. Irgendwann löst sich auch Gold auf.', 'Denk an deinen Test: Am Gold gab es keine einzige Blase.'],
      ['Nur der Ring, denn der ist aus dickem Gold.', 'Der Ring ist aus Messing. Da ist gar kein Gold dran.']] },
    { von: 'aydin', t: 'Ich hatte nur das grobe Sieb. Nimm du das feine und such noch einmal alles ab.' },
    { labor: 'sieb', n: 'Such das Gold', t: 'Zwei winzige Goldkronen. Sind sie im Fass oder nicht?', kl: 'Fass', kn: 'Sieb nehmen' },
    { beweis: 'b7' },
    { wende: 'hellwig', ton: 'wende', t: 'Moment. Dann habe ich gar keinen Mord. Dann habe ich einen Schatzjäger, der sich vor mir versteckt.' },
    { von: 'hellwig', t: '%N, ohne dich würde ich noch eine Leiche suchen. Ich rufe jetzt seine Schwester an. Sie hat es 38-mal bei ihm versucht.' },
    { von: 'aydin', t: 'Am Montag hat es im Fass noch gesprudelt. Es stand also erst seit Sonntagabend da. Falk ist aber schon seit Freitag weg.' },
    { echt: 'England, 1949', vorher: 'Dazu fällt mir ein echter Kriminalfall ein. Es geht um einen Mord. Willst du ihn hören?', t: 'Ein Mann wollte eine Frau in Säure verschwinden lassen. Er dachte: ohne Leiche keine Strafe. Aber Teile ihrer Zahnprothese und ein Gallenstein blieben übrig. Der Gerichtsmediziner Keith Simpson bewies damit, wer das Opfer war. Der Täter wurde verurteilt.' },
    { wenn: 'echt', wahl: 'w44', p: 40, frage: 'Warum blieb gerade die Zahnprothese übrig?', o: [['Ihr Kunststoff reagiert kaum mit der Säure.', 'Ja. Wie der Kunststoff in deinem Test.', 1], ['Sie war zu dick für die Säure.', 'Auf die Dicke kommt es nicht an. Auch dünner Kunststoff bleibt.'], ['Sie schwamm oben und wurde nicht nass.', 'Auch wenn sie nass wird, passiert nichts. Denk an deinen Test.']] },
    { merk: 'm4', hf: { G: [[3, 'Sauerstoff', 'Kohlenstoffdioxid', 'Chlor'], [5, 'sinkt', 'bleibt gleich', 'verschwindet']], E: [[2, 'Sauerstoff', 'Kohlenstoffdioxid', 'Chlor'], [4, 'Säurerest-Ionen', 'Hydroxid-Ionen', 'Metall-Ionen']] }, bau: ['Gold', 'Zink', 'Kunststoff'], an: 'Säure löst … nicht auf, weil …', x: { G: ['Sauerstoff', 'sinkt'], E: ['Sauerstoff', 'Säurerest-Ionen'] }, t: { G: 'Nein, Säure löst nicht alles auf. Edle Metalle wie {{Gold}} reagieren nicht. Unedle Metalle wie {{Zink}} reagieren mit Säuren. Dabei entstehen ein {{Salz}} und das Gas {{Wasserstoff}}. Kalkstein reagiert auch, dabei entsteht das Gas {{Kohlenstoffdioxid}}. Die Säure wird dabei verbraucht, der pH-Wert {{steigt}}.', E: 'Nein, Säure löst nicht alles auf. Edle Metalle reagieren {{nicht}} mit verdünnten Säuren. {{Unedle}} Metalle reagieren zu einem gelösten Salz und {{Wasserstoff}}. Kalkstein reagiert zu einem Salz, Wasser und {{Kohlenstoffdioxid}}. Bei beiden Reaktionen werden {{Wasserstoff-Ionen}} verbraucht, deshalb steigt der pH-Wert.' } },
    { pruef: 1 },
    { von: 'hellwig', t: 'Im Keller steht übrigens noch ein zweites Fass. Voll. pH 0. Das lasse ich morgen abholen.' },
    { von: 'aydin', t: 'Morgen?' }
  ] },

  { id: 'k5', n: 'Alarm an der Oese', rb: 'Ein zweites Fass ist ausgelaufen. Natronlauge hat den Bach gerettet.', fazit: 'Der Bach ist gerettet, und du weißt, was nach der Neutralisation übrig bleibt.', kann: ['Du erklärst, was bei der Neutralisation entsteht.', 'Du weißt, warum eine Magentablette hilft und eine ganze Packung schadet.'], kern: 'ionenglas', th: 'Neutralisation und Sodbrennen', frage: 'Säure plus Lauge: Was bleibt übrig?', bild: 'bach', pola: 'bach', ph: 10, dauer: 35, cliff: 'In der Lampe steckt etwas. Hellwig holt schon den Hammer.', s: [
    { zurueck: 'Dienstagabend. Zwei Fragen noch, dann ist Feierabend.' },
    { anruf: 'hellwig', ton: 'alarm', alarm: 1, zeit: 'Mittwoch, 3.12 Uhr', t: 'Aufwachen! Am zweiten Fass ist der Hahn abgefallen. Zweihundert Liter Säure laufen ins Becken hinter der Halle. Und dahinter fließt die Oese!' },
    { foto: 'hahn', von: 'hellwig', t: 'Der Hahn. Gestern war er noch dran.' },
    { von: 'aydin', t: 'Forellen brauchen Wasser zwischen pH 6 und 9. Die Säure hat pH 0, und die Sandsäcke halten nicht ewig. Im Wagen sind ein Wasserschlauch, ein Sack Kalk und ein Tank mit Natronlauge.' },
    { wahl: 'w55', p: 50, frage: 'Womit rettest du den Bach?', o: [
      ['Mit der Natronlauge', 'Ja. Sie ist flüssig und wirkt sofort. Aber Vorsicht: Zu viel davon schadet den Fischen genauso.', 1],
      ['Mit viel Wasser', 'Von pH 0 auf pH 6 sind es sechs Schritte. Du bräuchtest eine Million Mal so viel Wasser.'],
      ['Mit dem Kalk', 'Gute Idee, Kalk verbraucht auch Säure. Aber er löst sich langsam. So lange halten die Säcke nicht.']] },
    { labor: 'becken', n: 'Das Becken', t: 'Rette den Bach. Bring das Becken in den grünen Bereich, bevor die Sandsäcke nachgeben.', kn: 'Zum Becken laufen' },
    { von: 'hellwig', t: 'Puh. Aber wie fällt so ein Hahn einfach ab?' },
    { wahl: 'w51', p: 50, frage: 'Der Hahn war aus Zink. Warum ist er abgefallen?', o: [
      ['Zink ist unedel. Es hat mit der Säure reagiert.', 'Genau. Ein Zinkhahn an einem Säurefass. Wer macht denn so was?', 1],
      ['Zink rostet. Der Regen hat ihn zerfressen.', 'Zink schützt Eisen sogar vor Rost. Denk an deinen Säuretest.'],
      ['Der Hahn war alt. Irgendwann bricht jedes Metall.', 'Gestern war er noch heil. Denk an deinen Säuretest.']] },
    { von: 'aydin', t: 'Vom abgekratzten Etikett am Kanister konnte ich zwei Zeilen retten: H290 und H314. Solche H-Sätze stehen auf jedem Gefahrstoff.' },
    { wahl: 'w56', p: 40, frage: 'Welche Zeile hätte vor dem Zinkhahn gewarnt?', o: [
      ['**H290:** Kann gegenüber Metallen korrosiv sein.', '„Korrosiv“ heißt: greift an. Wer das liest, schraubt keinen Zinkhahn an ein Säurefass.', 1],
      ['**H314:** Verursacht schwere Verätzungen der Haut und schwere Augenschäden.', 'Die warnt dich, nicht den Hahn. Such den Satz über Metalle.'],
      ['**H225:** Flüssigkeit und Dampf leicht entzündbar.', 'Die steht auf Benzin. Säure brennt nicht.']] },
    { these: 't7', t: 'Und im Becken? Säure plus Lauge, das hebt sich auf. Da ist jetzt nur noch Wasser.' },
    { frage: 1 },
    { wahl: 'w52', art: 'tipp', frage: 'Was vermutest du: Was ist jetzt im Becken?', o: [['Nur noch Wasser'], ['Wasser und ein gelöstes Salz'], ['Säure und Lauge nebeneinander']], danach: 'Das sehen wir uns auf der Ebene der Teilchen an.' },
    { stopp: 'Salzsäure mit Natronlauge neutralisieren', vor: 'w52', auftrag: ['Schutzbrille auf.', 'Gebt Salzsäure und etwas Rotkohlsaft in ein Glas.', 'Tropft Natronlauge dazu, bis die Farbe violett ist. Zählt die Tropfen.', 'Mischt dasselbe noch einmal ohne Rotkohlsaft, mit gleich vielen Tropfen.', 'Diese Probe wird eingedampft. Niemand probiert den Rest.'], tab: ['Tropfen', 'Farbe', 'Nach dem Eindampfen'], frage: 'Was war nach dem Eindampfen in der Schale?', o: [['Ein weißer Belag', 'Da ist also etwas übrig geblieben. Gleich siehst du, was es ist.'], ['Nichts zu sehen', 'Dann war es sehr wenig. Schau genau hin, was im Glas passiert.'], ['Wir haben nicht eingedampft', 'Dann findest du es jetzt im Spiel heraus.']] },
    { labor: 'ionenglas', n: 'Tropfen für Tropfen', t: 'Gib Natronlauge zur Salzsäure und verfolge jedes Ion.' },
    { wort: 'neutralisation' },
    { rueck: 'w52', ok: 1, ja: 'Genau das hattest du vermutet: Wasser und ein gelöstes Salz.', nein: 'Vermutet hattest du: §. Jetzt hast du es selbst gesehen: Es sind Wasser und ein gelöstes Salz.' },
    { weg: 't7' }, { beweis: 'b8' },
    { von: 'aydin', t: 'Das Wasser im Becken ist übrigens 7 Grad wärmer als vorher. Die Reaktion ist [[exotherm]].' },
    { merk: 'm5a', bau: ['Wasser', 'Salz', 'Ionen'], an: 'Übrig bleiben … Denn …', x: { G: ['Kälte', 'Gas'], E: ['endotherm', 'Säure'] }, t: { G: 'Übrig bleiben Wasser und ein gelöstes {{Salz}}. Bei der {{Neutralisation}} reagieren Wasserstoff-Ionen mit Hydroxid-Ionen zu {{Wasser}}. Die Metall-Ionen und die Säurerest-Ionen bleiben gelöst. Salzsäure + Natronlauge → {{Natriumchlorid}} + Wasser. Dabei wird {{Wärme}} frei.', E: 'Übrig bleiben Wasser und ein gelöstes Salz. {{Wasserstoff-Ionen}} reagieren mit Hydroxid-Ionen: {H^+} + {OH^-} → {{Wasser}}. Die Reaktion ist {{exotherm}}. Metall-Ionen und {{Säurerest-Ionen}} reagieren nicht. Beispiel: Salzsäure + Natronlauge → {{Natriumchlorid}} + Wasser.' } },
    { von: 'aydin', t: 'Das Becken ist neutral. Dann kann das Wasser jetzt in die Oese. Machst du den Schieber auf?' },
    { von: 'hellwig', t: 'Moment! Hier steht noch etwas auf dem Messgerät: 30 Gramm Kochsalz in jedem Liter. Das ist fast so viel wie in der Nordsee.' },
    { labor: 'schieber', n: 'Schieber oder Schlauch?', t: 'Darf das Wasser in die Oese? Du stehst am Becken, du entscheidest.', kl: 'Am Becken', kn: 'Zum Schieber gehen' },
    { von: 'aydin', t: 'Ich lag falsch: Neutral heißt nicht harmlos. Das Salz ist ja noch da. Danke, %N.' },
    { von: 'hellwig', t: 'Apropos brennen: Mir brennt es vom Magen bis in den Hals. So kann ich Falks Wohnung nicht durchsuchen.' },
    { wort: 'sodbrennen' },
    { frage: 'Was hilft gegen Sodbrennen, und wie viel davon?' },
    { von: 'hellwig', t: 'Säure plus Lauge, sagst du? Dann brauche ich jetzt eine Lauge.' },
    { wahl: 'w54', p: 40, frage: 'Was gibst du Hellwig?', o: [
      ['Eine Magentablette mit einer milden Base', 'Gute Wahl. In vielen steckt Magnesiumhydroxid. Es löst sich kaum in Wasser, darum verätzt es nichts.', 1],
      ['Etwas von der Natronlauge aus dem Tank', 'Niemals! Starke Laugen verätzen Mund und Speiseröhre. Wer so etwas verschluckt hat, braucht sofort die 112.'],
      ['Ein Glas Cola, die beruhigt den Magen', 'Cola hat pH 2,5. Das ist noch mehr Säure.']] },
    { labor: 'magen', n: 'Hellwigs Magen', t: 'Wie viele Tabletten braucht Hellwig? Vorsicht: Sein Magen braucht auch Säure.' },
    { nur: 'E', labor: 'gleichung2', n: 'Was eine Tablette schafft', t: 'Magnesiumhydroxid gegen Salzsäure: Wie viele Teilchen Säure neutralisiert ein einziges?' },
    { von: 'hellwig', t: 'Das hilft ja wirklich! Und die Packung kommt zurück in den Schrank.' },
    { labor: 'nachricht', n: 'Nachricht an Hellwig', t: 'Erklär Hellwig in drei Sätzen, was in seinem Magen passiert ist.', kl: 'Handy', kn: 'Nachricht schreiben' },
    { merk: 'm5', ohne: 'Vergleiche ihn mit deiner Nachricht. Hast du Hellwig auch gesagt, warum er nicht die ganze Packung nehmen darf? Dann schreib den Merksatz ins Heft.', x: { G: ['Zucker', 'Luft'], E: ['Sauerstoff', 'pH 7'] }, t: { G: 'Bei Sodbrennen steigt {{Magensäure}} in die Speiseröhre. Eine Tablette mit einer milden {{Base}} neutralisiert einen Teil davon. Eine starke {{Lauge}} würde alles verätzen. Zu viele Tabletten schaden auch, denn der Magen braucht {{Säure}} zum Verdauen.', E: 'In einer Magentablette steckt eine milde {{Base}}, zum Beispiel {{Magnesiumhydroxid}}. Ihre Hydroxid-Ionen reagieren mit den {{Wasserstoff-Ionen}} der Magensäure zu {{Wasser}}. Der Magen soll dabei sauer bleiben, etwa bei {{pH 3 bis 4}}. Sonst kann er nicht verdauen.' } },
    { pruef: 1 },
    { von: 'hellwig', t: 'Es wirkt! Ich bin jetzt in Falks Küche. Im Kalender steht am Freitag nur ein Wort: „FASS“. Mit Ausrufezeichen.' },
    { von: 'hellwig', t: 'Und hier steht so eine komische Lampe.' }
  ] },

  { id: 'k6', n: 'Die Salzlampe', rb: 'In Falks Salzlampe steckte ein Stick mit einem Video. Er hat alles geplant, zusammen mit einem Partner.', fazit: 'Falk hat sein Verschwinden geplant. Es stand auf dem Stick im Salz.', kann: ['Du erklärst, warum ein Wassermolekül zwei Seiten hat und was das bewirkt.', 'Du erklärst, wie Wasser Salz auflöst.'], kern: 'gitter', th: 'Wasser als Dipol, Salz löst sich', frage: 'Warum löst sich Salz in Wasser, aber nicht in Benzin?', bild: 'lampe', pola: 'lampe', ph: 7, dauer: 30, cliff: 'Drei weiße Krusten. Eine davon stammt aus dem Fass.', s: [
    { zurueck: 'Hellwig schließt gerade Falks Wohnung auf. So lange habe ich zwei Fragen für dich.' },
    { von: 'hellwig', t: 'Eine Salzlampe. Meine Schwester hat auch so eine. Nur steckt in ihrer nichts drin.' },
    { foto: 'roentgen', von: 'aydin', t: 'Röntgenbild: Mitten im Salz steckt ein USB-Stick.' },
    { von: 'hellwig', t: 'Hammer her. Klarer Fall.' },
    { labor: 'probier', n: 'Wie kommt der Stick heraus?', t: 'Teste an einem Krümel Salz, bevor du an die Lampe gehst.' },
    { these: 't9', t: 'Der Krümel ist weg. Verschwunden! Und im Benzin liegt er noch. Versteh das, wer will.' },
    { frage: 1 },
    { von: 'aydin', t: 'Die Lampe liegt jetzt im Wasser. Das dauert. Zeit für die Frage: Warum kann Wasser das und Benzin nicht? Halt mal einen geladenen Stab an einen Wasserstrahl.' },
    { wahl: 'w62', art: 'tipp', frage: 'Was vermutest du: Was macht der Strahl neben dem geladenen Stab?', o: [['Er biegt sich zum Stab hin.'], ['Er biegt sich vom Stab weg.'], ['Er fließt gerade weiter.']], danach: 'Festgelegt. Jetzt schauen wir nach.' },
    { stopp: 'Der gebogene Wasserstrahl', fuer: 'strahl', vor: 'w62', auftrag: ['Reibt den Kunststoffstab kräftig an der Wolle.', 'Lasst einen dünnen Wasserstrahl laufen.', 'Haltet den Stab daneben, ohne ihn nass zu machen.', 'Macht dasselbe mit einem Strahl aus Speiseöl.'], tab: ['Flüssigkeit', 'Strahl neben dem Stab'], frage: 'Was hat euer Wasserstrahl gemacht?', o: [['Er bog sich zum Stab.', 'Bei mir auch. Jetzt wollen wir wissen, warum.'], ['Er bog sich nur ganz wenig.', 'Auch das zählt. Je dünner der Strahl, desto besser klappt es.'], ['Nichts', 'Dann war der Stab nass oder die Luft zu feucht. Schau es dir hier an.']] },
    { labor: 'strahl', n: 'Der gebogene Strahl', t: 'Lade den Stab auf und fülle das Glas, ohne den Hahn zu bewegen.' },
    { rueck: 'w62', ok: 0, ja: 'Gut vermutet: Der Strahl biegt sich zum Stab.', nein: 'Vermutet hattest du: §. Der Strahl biegt sich zum Stab hin. Verblüffend, oder?' },
    { labor: 'molekuel', n: 'Bau ein Wassermolekül', t: 'Warum reagiert Wasser auf Ladungen? Bau das Molekül und finde es heraus.' },
    { wort: 'dipol' },
    { wahl: 'w61', p: 50, frage: 'Auch zwei Wassermoleküle ziehen sich gegenseitig an. Welche Seiten kommen zusammen?', o: [
      ['Wasserstoff-Seite und Sauerstoff-Seite', 'Ja, Plus und Minus. Diese Anziehung hält Wasser zusammen. Ohne sie wäre es bei Zimmertemperatur ein Gas.', 1], ['Sauerstoff-Seite und Sauerstoff-Seite', 'Beide sind leicht negativ. Gleiche Ladungen stoßen sich ab.'], ['Wasserstoff-Seite und Wasserstoff-Seite', 'Beide sind leicht positiv. Gleiche Ladungen stoßen sich ab.']] },
    { wort: 'wasserstoffbrücke' },
    { labor: 'gitter', n: 'Der Ausbruch', t: 'Hol die Ionen mit Wassermolekülen aus dem Salzkristall. In 3D.' },
    { weg: 't9' },
    { film: 'falk', ton: 'stick', zeit: 'Video vom Donnerstag', t: 'Falls mein Partner mich reinlegt, soll das hier jemand finden: Am Freitag verschwinde ich. Das Fass ist bestellt, der Ring liegt bereit. Alle sollen denken, ich hätte mich aufgelöst. Mein Partner kümmert sich um die Versicherung. Und dann machen wir halbe-halbe.' },
    { beweis: 'b9' },
    { von: 'hellwig', t: 'Ein Partner! Also doch einer von den dreien. Und jetzt hör zu: Am Donnerstag hat Falk 4.800 Euro an Mara Siepmann überwiesen. Dr. Ising hat seinen Vortrag abgesagt. Und Sven Brackel hat sich einen neuen Abschleppwagen bestellt.' },
    { wahl: 'w74', art: 'tipp', frage: 'Falk hat einen Partner. Wen verdächtigst du jetzt?', o: [['Mara Siepmann'], ['Dr. Konrad Ising'], ['Sven Brackel']], danach: 'Notiert. Jetzt brauchen wir etwas, das ihn oder sie überführt.' },
    { merk: 'm6', hf: { G: [[2, 'Magnet', 'Indikator', 'Säurerest'], [4, 'Atome', 'Elektronen', 'Moleküle']], E: [[1, 'Ionenbindungen', 'Wasserstoffbrücken', 'Metallbindungen'], [2, 'unpolar', 'magnetisch', 'neutral']] }, bau: ['zwei Seiten', 'Ionen', 'Benzin'], an: 'Wasser löst Salz, weil …', x: { G: ['Moleküle', 'neutrale'], E: ['Ionenbindungen', 'unpolar'] }, t: { G: 'Wasser löst Salz, weil seine Moleküle zwei Seiten haben. Der {{Sauerstoff}} zieht die gemeinsamen Elektronen stärker an als der Wasserstoff. So entstehen eine leicht negative und eine leicht {{positive}} Seite: ein {{Dipol}}. Untereinander halten Wassermoleküle durch {{Wasserstoffbrücken}} zusammen. Wassermoleküle umgeben auch die {{Ionen}} im Salz und ziehen sie heraus. Benzin hat keine solchen Seiten.', E: 'Wasser löst Salz, weil seine Moleküle {{Dipole}} sind. Ihre Atome sind durch {{Elektronenpaarbindungen}} verbunden. Sauerstoff zieht die gemeinsamen Paare stärker an. So eine Bindung heißt {{polar}}. Untereinander halten Wassermoleküle durch Wasserstoffbrücken zusammen. Beim Lösen lagern sich Wassermoleküle mit der passenden Seite an die Ionen, lösen sie aus dem {{Gitter}} und bilden {{Hydrathüllen}}. Benzinmoleküle sind unpolar und können das nicht.' } },
    { pruef: 1 },
    { von: 'hellwig', t: 'Drei Verdächtige, drei Spuren. Ich lasse jetzt ihre Kleidung holen. Alle drei Teile.' }
  ] },

  { id: 'k7', n: 'Der Säurerest', rb: 'Sven Brackel hat gelogen. An seiner Jacke klebt Chlorid, kein Sulfat. Aber Mara Siepmann hat Geld von Falk bekommen.', fazit: 'Sven hat gelogen. An seiner Jacke klebt Chlorid, kein Sulfat.', kann: ['Du benennst Salze nach Metall und Säurerest.', 'Du prüfst mit zwei Nachweisen, ob eine Aussage stimmt.'], kern: 'salzbau', th: 'Salze und ihre Namen', frage: 'Was verrät ein weißes Pulver über seine Säure?', bild: 'labor', pola: 'kleid-sven', ph: 6, dauer: 35, cliff: 'Sven hat gelogen, Mara hat Falks Geld. Wessen Säure stand in Halle 9?', s: [
    { zurueck: 'Die Kleidung ist noch unterwegs. Das reicht für zwei Fragen.' },
    { von: 'hellwig', t: 'Handschuhe, Mantel, Jacke. Auf allen drei Teilen klebt so eine weiße [[kruste|Kruste]].' },
    { person: 'mara', ton: 'mara2', bild: 'kleid-mara', t: 'Das kommt von der Arbeit. Ich habe Zementreste mit Salzsäure entfernt. Zement enthält Calcium, das weiß doch jeder.' },
    { person: 'ising', ton: 'ising2', bild: 'kleid-ising', t: 'Das ist Streusalz. Ich bin bei Glatteis ausgerutscht. Fragen Sie die Stadt, warum sie so viel streut.' },
    { person: 'sven', ton: 'sven2', bild: 'kleid-sven', t: 'Batteriesäure. Ist mir beim Wechseln draufgetropft. Was soll das sonst sein?' },
    { von: 'hellwig', t: 'Weiß ist weiß. Salz ist Salz. Das bringt uns nichts.' },
    { frage: 1 },
    { von: 'aydin', t: 'Salz ist eine ganze Familie. Und jedes Salz hat einen Vornamen und einen Nachnamen.' },
    { labor: 'salzbau', n: 'Die Salz-Werkstatt', t: 'Lass Säuren mit Laugen, Metallen und Kalk reagieren. Finde heraus, wie Salze zu ihrem Namen kommen.' },
    { von: 'aydin', t: 'Der Nachname ist der Säurerest. Er verrät, zu welcher Säure ein Salz gehört. Und den Vornamen verrät die Flamme: Calcium färbt sie ziegelrot, Natrium gelb, Kalium violett.' },
    { these: 't10', t: 'Moment. Kochsalz heißt Natriumchlorid, und Chlorid ist ein Säurerest? Dann steckt im Kochsalz noch Säure!' },
    { weg: 't10' },
    { wahl: 'w71', p: 50, frage: 'Alle drei behaupten etwas. Wenn alle die Wahrheit sagen: Welche Kruste bleibt mit Silbernitrat klar?', o: [
      ['Svens. Batteriesäure ist Schwefelsäure, sie hinterlässt Sulfat.', 'Sauber gedacht. Bei den anderen beiden müsste es trüb werden. Jetzt prüfen wir, wer die Wahrheit sagt.', 1],
      ['Maras. Salzsäure hinterlässt keinen Säurerest.', 'Doch, sie hinterlässt Chlorid. Und Chlorid wird mit Silbernitrat trüb.'],
      ['Die von Dr. Ising. Streusalz ist kein Salz einer Säure.', 'Streusalz ist Natriumchlorid. Im Namen steckt ein Säurerest. Welcher?']] },
    { stopp: 'Flammenfärbung', auftrag: ['Schutzbrille auf, Haare zusammenbinden.', 'Glüht das Stäbchen aus, bis die Flamme keine Farbe mehr hat.', 'Taucht es in das feuchte Salz und haltet es in die rauschende Flamme.', 'Testet zuletzt die unbekannte Probe.'], tab: ['Salz', 'Flammenfarbe'], frage: 'Welche Farbe hatte die Flamme beim Calciumchlorid?', o: [['Ziegelrot bis orange', 'Richtig erkannt. Danach suchen wir jetzt bei den Krusten.'], ['Gelb', 'Dann war noch Natrium am Stäbchen. Das überdeckt fast jede andere Farbe.'], ['Das hatten wir nicht', 'Dann siehst du es gleich im Spiel.']] },
    { von: 'aydin', t: 'Manche Salze ziehen Wasser aus der Luft. Darum habe ich die Krusten erst getrocknet.' },
    { labor: 'kruste', n: 'Wer lügt?', t: 'Wähle den passenden Test. Wessen Erklärung passt nicht zur Chemie?' },
    { beweis: 'b10' },
    { wahl: 'w72', p: 50, frage: 'Calciumchlorid entsteht zum Beispiel, wenn Salzsäure auf Kalk trifft. Wo ist das in unserem Fall passiert?', o: [
      ['Im Fass mit den weißen Brocken', 'Genau. Das passt zu Spritzern aus dem Fass. Ein Beweis ist es noch nicht, aber eine heiße Spur.', 1], ['In der Batterie von Svens Auto', 'Darin ist Schwefelsäure. Ihr Säurerest heißt Sulfat.'], ['Am Abfluss mit der weißen Kruste', 'Dort traf Salzsäure auf Natronlauge. Das gibt Natriumchlorid.']] },
    { von: 'hellwig', t: 'Die Brocken haben sich im Fass doch aufgelöst. Wie Zucker im Tee! Wieso klebt dann etwas an seiner Jacke?' },
    { labor: 'eindampf', n: 'Aufgelöst oder verwandelt?', t: 'Salz in Wasser, Kalkstein in Säure: Beides verschwindet. Was kommt beim Eindampfen zurück?' },
    { von: 'hellwig', t: 'Und der Museumsmann? Kochsalz lag doch auch am Abfluss.' },
    { von: 'aydin', t: 'Am Abfluss war es mit Natronlauge vermischt. An Isings Mantel ist keine Spur von Lauge. Das spricht für Streusalz.' },
    { von: 'hellwig', t: 'Stimmt. Er trägt den Arm in Gips. Darum fiel auch sein Vortrag aus.' },
    { von: 'hellwig', t: 'Aber die Fliesenlegerin hat dasselbe Salz am Handschuh wie Sven!' },
    { von: 'aydin', t: 'Stimmt. Ihre Erklärung passt zur Chemie, seine nicht. Trotzdem: Seine Anwältin wird genau danach fragen. Wir brauchen noch einen Beweis.' },
    { von: 'hellwig', t: 'Der Museumsmann schimpft übrigens immer noch über das Streusalz.' },
    { meinung: 'w73', titel: 'Soll die Stadt im Winter weiter Salz streuen?', fuer: ['Salz taut das Eis. Weniger Menschen stürzen.', 'Salz schadet Bäumen, Hundepfoten und Bächen.', 'Splitt hilft auch, taut aber nichts. Man muss ihn wieder wegkehren.'], o: ['Ja, überall', 'Nur auf großen Straßen', 'Nein, nur noch Splitt'], bau: ['Unfälle', 'Bäume', 'Kosten'], danach: 'Darüber streiten echte Stadträte. Eine Meinung ist dann gut, wenn du sie begründen kannst.' },
    { merk: 'm7', bau: ['Säurerest', 'Metall', 'Flamme'], an: 'An einem Salz erkennt man, zu welcher Säure es gehört, weil …', x: { G: ['Wasser', 'Carbonate'], E: ['CaCl', 'Nitrate'] }, t: { G: 'Ein Salz verrät, zu welcher Säure es gehört. Sein Name nennt zuerst das {{Metall}}, dann den {{Säurerest}}. Aus Salzsäure entstehen {{Chloride}}, aus Schwefelsäure {{Sulfate}}, aus Salpetersäure {{Nitrate}}. Salze bestehen aus Metall-Ionen und Säurerest-Ionen.', E: 'Ein Salz verrät, zu welcher Säure es gehört, denn der Säurerest bleibt bei der Reaktion {{unverändert}}. Salze bestehen aus positiven Metall-Ionen (Kationen) und negativen {{Säurerest-Ionen}} (Anionen). Sie entstehen, wenn Säuren mit Laugen, unedlen {{Metallen}} oder Kalk reagieren. Salzsäure liefert immer {{Chloride}}, Schwefelsäure {{Sulfate}}. Die Ladungen gleichen sich aus: Calciumchlorid ist {{CaCl₂}}.' } },
    { von: 'aydin', t: 'Fünf weiße Pulver, zwei Tests. Schaffst du es ohne mich?' },
    { labor: 'flasche2', n: 'Das unbekannte Pulver', t: 'Fünf Möglichkeiten, aber nur Material für zwei Tests. Welche wählst du?', kn: 'Pulver untersuchen' },
    { pruef: 1 },
    { von: 'hellwig', t: 'Ich habe drei Kanister Salzsäure [[beschlagnahmen|beschlagnahmt]]. Einer davon stand in Svens Keller. Für Felgen, sagt er.' }
  ] },

  { id: 'k8', n: 'Auf den Tropfen genau', rb: 'Die Säure vom Tatort ist genauso stark verdünnt wie die in Svens Kanister. Jetzt steht er vor Gericht.', fazit: 'Die Säure vom Tatort und die aus Svens Keller sind gleich stark verdünnt. Das hat der Verbrauch an Lauge verraten.', kann: { G: ['Du misst mit einer Bürette genauer als mit jedem Teststreifen.', 'Du erklärst, was eine Säure zur Säure macht.'], E: ['Du berechnest aus einer Titration die Konzentration einer Säure.', 'Du unterscheidest Donator und Akzeptor.'] }, kern: 'titration', th: 'Titration und Konzentration', frage: 'Wie findest du heraus, wie viel Säure genau in einer Probe steckt?', bild: 'labor', pola: 'pola-k8', ph: 8, dauer: 30, cliff: 'Svens Anwältin behauptet: Falk ist wirklich tot.', s: [
    { zurueck: 'Die Geräte stehen bereit. Vorher noch zwei Fragen.' },
    { von: 'aydin', t: 'Drei Kanister: einer vom Tatort, einer aus Maras Wagen, einer aus Svens Keller. In allen ist Salzsäure.' },
    { von: 'hellwig', t: 'Mara hat das Geld, Sven hat gelogen. Wessen Säure stand in Halle 9?' },
    { von: 'hellwig', t: 'Zum Vergleich habe ich eine Flasche aus dem Baumarkt geholt. Mal riechen … Puh! Warum sticht das so?' },
    { von: 'aydin', t: 'Deckel zu! An konzentrierter Säure riecht man nie. Daraus entweicht ein Gas: Chlorwasserstoff {HCl}. In deiner Nase trifft es auf Wasser.' },
    { frage: 'Warum sticht Säure in der Nase?' },
    { labor: 'protonen', n: 'Die Übergabe', t: 'Wer gibt, wer nimmt? Verfolge das Wasserstoff-Ion von Teilchen zu Teilchen.' },
    { von: 'aydin', t: 'Im Phantombild waren überall Wasserstoff-Ionen. Jetzt weißt du, woher sie kommen: Die Säure gibt sie an das Wasser ab.' },
    { nur: 'E', von: 'aydin', t: 'Jetzt verstehst du auch den pH-Wert. Bei pH 1 schwimmen 0,1 [[mol]] Wasserstoff-Ionen in einem Liter. Bei pH 2 sind es 0,01 mol.' },
    { nur: 'E', wahl: 'w32', p: 50, frage: 'Wie groß ist die Konzentration der Wasserstoff-Ionen im Fass, also bei pH 3?', o: [
      ['0,001 mol/l', 'Richtig. Der pH-Wert zählt die Nachkommastellen: 0,001 ist 10 hoch minus 3.', 1], ['0,03 mol/l', 'Denk an den Faktor 10: 0,1, dann 0,01, dann …'], ['3 mol/l', 'Dann wäre pH 3 saurer als pH 1. Es ist umgekehrt.']] },
    { merk: 'm8a', bau: ['Wasserstoff-Ion', 'gibt ab', 'Wasser'], an: 'Es sticht, weil …', x: { G: ['Elektronen', 'Indikator'], E: ['Elektronen', 'neutral'] }, t: { G: 'Chlorwasserstoff {{gibt}} ein Wasserstoff-Ion {H^+} an Wasser ab. Solche Stoffe heißen {{Säuren}}. Ammoniak {{nimmt}} ein Wasserstoff-Ion auf, es ist eine {{Base}}. In der feuchten Nase entsteht so Salzsäure, darum sticht es.', E: 'Chlorwasserstoff gibt ein {{Proton}} {H^+} an Wasser ab. Er ist ein Protonen-{{Donator}}, also eine Säure. Ammoniak nimmt ein Proton auf. Es ist ein Protonen-{{Akzeptor}}, also eine {{Base}}. In der feuchten Nase entsteht so Salzsäure, darum sticht es.' } },
    { von: 'aydin', t: 'Zurück zu den Kanistern. Auf dem Teststreifen zeigen alle drei pH 1.' },
    { von: 'hellwig', t: 'Also alles dasselbe. Klarer Fall.' },
    { von: 'aydin', t: 'Der Streifen ist zu ungenau. Salzsäure aus dem Baumarkt ist fast 40-mal so konzentriert. Jemand hat sie also mit Wasser verdünnt. Und wer das zweimal macht, trifft nie genau dieselbe Mischung.' },
    { frage: 1 },
    { wort: 'titration' },
    { wahl: 'w83', art: 'tipp', frage: 'Was vermutest du: Welcher Kanister passt zum Tatort?', o: [['Der aus Maras Wagen'], ['Der aus Svens Keller'], ['Keiner von beiden']], danach: 'Gleich wissen wir es, auf den Tropfen genau.' },
    { stopp: 'Titration', vor: 'w83', auftrag: ['Schutzbrille auf. Bürette nur unter Augenhöhe füllen.', 'Messt 10 ml von eurer Probe ab und gebt 3 Tropfen Indikator dazu.', 'Lasst Lauge zulaufen und schwenkt das Glas. Am Ende nur noch Tropfen für Tropfen.', 'Stoppt, sobald die neue Farbe bleibt, und lest den Verbrauch ab.'], tab: ['Probe', 'Verbrauch in ml'], frage: 'Wie genau war eure Messung?', o: [['Wir haben den Umschlag genau getroffen.', 'Stark. Das schafft kaum jemand beim ersten Mal.'], ['Wir sind etwas zu weit gelaufen.', 'Das passiert allen. Darum misst man im Labor mehrmals.'], ['Unsere Werte waren sehr verschieden.', 'Dann nimmt man den Mittelwert. Schau, wie es hier läuft.']] },
    { labor: 'titration', n: 'Drei Proben, eine Bürette', t: 'Neutralisiere jede Probe auf den Tropfen genau und lies ab, wie viel Lauge du gebraucht hast.' },
    { rueck: 'w83', ok: 1, ja: 'Du hattest recht: Es ist der Kanister aus Svens Keller.', nein: 'Vermutet hattest du: §. Es ist der Kanister aus Svens Keller.' },
    { these: 't12', t: 'Tatort 20 Milliliter, Sven 20 Milliliter. Gleich viel Lauge heißt gleich viel Säure. Oder etwa nicht?' },
    { weg: 't12' }, { beweis: 'b11' },
    { von: 'hellwig', t: 'Sven Brackel. Klarer Fall!' },
    { von: 'aydin', t: 'Diesmal stimme ich zu.' },
    { von: 'hellwig', t: 'Und Maras Geld?' },
    { von: 'aydin', t: 'Falk hat nur seine Rechnung bezahlt. Wer verschwinden will, lässt ungern Schulden zurück.' },
    // Löst das Versprechen aus Kapitel 3 ein: ‡ = erster Verdacht (w34), § = Verdacht nach dem Video (w74)
    { rueck: 'w74', aus: 'k6', ok: 2, erst: ['k3', 'w34'], ja: 'Nach dem Video hattest du Sven im Verdacht, %N. Jetzt ist es mehr als ein Verdacht.', nein: 'Nach dem Video hattest du § im Verdacht, %N. Gut, dass wir messen und nicht raten.', sag: ['Sven stand bei dir von Anfang an auf dem Zettel, %N. Jetzt ist es mehr als ein Gefühl.', 'Zuerst hattest du ‡ im Verdacht, nach dem Video Sven. Du bist den Spuren gefolgt, %N.', 'Ganz am Anfang war Sven dein Verdacht, nach dem Video §. Dein erstes Gefühl lag richtig. Beweisen konnten wir es erst jetzt.', 'Du hattest zweimal § im Verdacht, %N. Gut, dass wir messen und nicht raten.', 'Zuerst hattest du ‡ im Verdacht, dann §. Gut, dass wir messen und nicht raten, %N.'] },
    { merk: 'm8', hf: { G: [[2, 'verdünnt', 'verdampft', 'eingefärbt'], [4, 'weniger', 'gleich viel', 'schwächere']], E: [[1, 'Temperatur', 'Farbe', 'Dichte'], [4, 'V(Wasser)', 'V(Säure)', 'm(Lauge)']] }, bau: ['Lauge', 'Indikator', 'Verbrauch'], an: 'Man gibt so lange … dazu, bis …', x: { G: ['Pipette', 'weniger'], E: ['V(Wasser)', 'Säurerest-Ionen'] }, t: { G: 'Mit einer {{Titration}}: Man gibt aus einer {{Bürette}} Lauge zu, bis die Säure {{neutralisiert}} ist. Der Indikator zeigt es durch seinen {{Farbumschlag}}. Je mehr Lauge man braucht, desto {{mehr}} Säure war in der Probe.', E: 'Mit einer {{Titration}} bestimmt man die {{Konzentration}} einer Säure. Man gibt Lauge bekannter Konzentration zu, bis der Indikator {{umschlägt}}. Dann waren gleich viele Wasserstoff-Ionen und {{Hydroxid-Ionen}} in der Lösung. Für Salzsäure und Natronlauge gilt: c(Säure) · V(Säure) = c(Lauge) · {{V(Lauge)}}.' } },
    { pruef: 1 },
    { von: 'hellwig', t: 'In zwei Wochen ist die Verhandlung. Schlaf dich aus. Du wirst aussagen.' }
  ] },

  { id: 'k9', n: 'Einspruch!', fazit: 'Falk lebt. Bewiesen hast du es mit Rotkohl, Silbernitrat und zwei fehlenden Goldkronen.', kann: ['Du begründest mit Beweisen, was im Fass passiert ist.', 'Du findest Fachfehler in einem Zeitungsartikel.'], kern: 'einspruch', th: 'Alle Beweise zusammen', frage: 'Wie beweist du, dass niemand im Fass lag?', bild: 'gericht', pola: 'gericht', ph: 7, dauer: 30, cliff: '', s: [
    { zurueck: 'Nervös? Zwei letzte Fragen, dann gehen wir rein.' },
    { von: 'hellwig', t: 'Heute gilt es. Sven Brackel ist wegen Betrugs angeklagt. Er soll Falks Partner sein. Und seine Anwältin ist gut.' },
    { person: 'cramer', ton: 'cramer', t: 'Hohes Gericht, mein [[Mandant]] ist ein ehrlicher Handwerker. Die Anklage hat nichts in der Hand. Nur ein paar bunte Farben und ein bisschen Salz.' },
    { von: 'aydin', t: 'Mit „mein Mandant“ meint sie Sven. Sie behauptet: Falk ist wirklich tot, und Sven weiß von nichts. Dann wäre es kein Betrug.' },
    { von: 'hellwig', t: 'Moment mal. Wir haben doch das Video!' },
    { von: 'aydin', t: 'Das zeigt nur einen Plan, und es nennt keinen Namen. Sie wird sagen: Der Trick ging schief, und Falk fiel wirklich ins Fass. Dass niemand darin lag, beweist nur die Chemie.' },
    { frage: 1 },
    { von: 'aydin', t: 'Du hast die Beweise. Im echten Gericht ruft hier übrigens niemand „Einspruch“. Heute schon.' },
    { von: 'hellwig', t: 'Es geht los. Das Gericht ruft dich in den [[Zeugenstand]], %N!' },
    { labor: 'einspruch', n: 'Die Verhandlung', t: 'Widerlege die Anwältin. Wähle den richtigen Beweis und begründe ihn.', kl: 'Gericht', kn: 'Gerichtssaal betreten' },
    { von: 'sven', t: 'Also gut. Falk lebt. Er wollte die Versicherung [[abkassieren]]. Das zweite Fass war nur die Reserve. Aber wo er steckt, das sage ich nicht.' },
    { von: 'aydin', t: 'Für die Suche nach ihm braucht die Staatsanwaltschaft deinen Bericht.' },
    { labor: 'bericht', n: 'Dein Abschlussbericht', t: 'Die Staatsanwaltschaft will es schriftlich: Wie hat die Chemie den Fall gelöst?', kl: 'Bericht', kn: 'Bericht schreiben' },
    { foto: 'stiefel', von: 'aydin', t: 'Svens Stiefel. Die Sohle passt zum Abdruck in Halle 9. Im Profil stecken Erde und kleine Steine.' },
    { labor: 'karte', n: 'Wo ist Falk?', t: 'Die Erde an den Stiefeln verrät den Ort. Finde das Versteck auf der Karte.', kl: 'Landkarte', kn: 'Karte ausbreiten' },
    { von: 'hellwig', t: 'Ein alter Stollen, 800 Meter von der Halle entfernt. Wir stehen davor. Du hast die bessere Lampe, %N. Geh du vor.' },
    { labor: 'stollen', n: 'Im Stollen', t: 'Stockdunkel. Und irgendwo da hinten raschelt es.', kl: 'Felsenmeer', kn: 'Stollen betreten' },
    { film: 'falk', foto2: 'stollen', ton: 'ende', zeit: 'Im Stollen, 7.15 Uhr', bild: 'wald', t: 'Wie habt ihr mich gefunden?' },
    { wahl: 'w91', art: 'frei', frage: 'Was antwortest du ihm?', o: [['Mit Rotkohl.', 'Mit … Rotkohl? Ich hatte einen perfekten Plan. Und der scheitert an Gemüse?', 0, 'falk'], ['Du hast einen Säurerest hinterlassen.', 'Einen was? Im Internet stand, Säure lässt nichts übrig.', 0, 'falk'], ['Deine Goldkronen lagen nicht im Fass.', 'Daran habe ich nicht gedacht. Dabei putze ich sie jeden Tag.', 0, 'falk']] },
    { foto: 'hand', von: 'hellwig', t: 'Und schau mal, was er am Finger trägt. Diesmal ist es echtes Gold.' },
    { von: 'hellwig', t: '38-mal hat Ihre Schwester angerufen, Herr Falk. 38-mal. Rufen Sie sie zurück. Jetzt.' },
    { von: 'aydin', t: 'Er hat angerufen. Sie war beim ersten Klingeln dran.' },
    { von: 'aydin', t: 'Hast du heute schon Zeitung gelesen? Setz dich besser hin.' },
    { labor: 'zeitung', n: 'Der Tag danach', t: 'Das Oeseblatt schreibt über den Fall. Leider hat niemand die Chemie geprüft.', kl: 'Zeitung', kn: 'Zeitung aufschlagen' },
    { von: 'hellwig', ton: 'epilog', t: 'Klarer Fall. Das habe ich von Anfang an gesagt.' },
    { von: 'hellwig', t: 'Na ja. Fast. Ehrlich gesagt: Ohne dich hätte ich die Falsche verhaftet. Danke, %N.' },
    { foto: 'team', ausweis: 1, von: 'hellwig', t: 'Links Aydin, in meiner Hand der wichtigste Zeuge im ganzen Fall. Und du gehörst auch aufs Bild, %N.' },
    { von: 'aydin', t: 'Der Saft ist zum Messen da, Hellwig. Zum Trinken holen wir uns etwas anderes. Kommst du mit, %N?' }
  ] }
  ];
  // Woran man eine gute Nachricht und einen guten Bericht erkennt: [Frage oder Kriterium, Suchmuster oder Prüfung, Satzanfang]
  SR.NACHRICHT = [['Was ist in meinem Magen los?', /säure|sauer|saure/i, 'In deinem Magen ist'], ['Was macht die Tablette?', /base|basisch|laug|neutral|reagier|alkal/i, 'In der Tablette steckt'], ['Was entsteht dabei?', /wasser|salz/i, 'Dabei entstehen']];
  var SPUR = [/indikator|rotkohl/i, /silbernitrat|s(ä|ae)urerest|chlorid(?! am| auf)/i, /gold|krone/i, /kalk|brocken/i, /ph[- ]?wert|\bph\b|regen|verd(ü|ue)nn/i, /neutralis|abfluss|kochsalz|natriumchlorid/i, /jacke|kruste|calciumchlorid|batterie/i, /titration|b(ü|ue)rette|gleich viel lauge|verbrauch/i, /ring|messing/i, /stiefel|sprudel/i];
  SR.BERICHT = [['Mindestens drei Beweise', function (t) { return SPUR.filter(function (x) { return x.test(t); }).length >= 3; }, 'Drei Beweise'], ['Eine Begründung mit „weil“ oder „denn“', function (t) { return /(^|[^a-zäöü])(weil|denn|da|deshalb|darum|deswegen|daher|also)[^a-zäöü]/i.test(t); }, '„weil“ oder „denn“'], ['Dein Schluss: Was ist mit Falk?', function (t) { return /falk/i.test(t) && /(nie|nicht|kein|lebt|leben|versteck|verschwind|verschwund|betr(ü|ue)g|betrug|versicherung|abgehauen|weg)/i.test(t); }, 'Was ist mit Falk?']];
  var NEIN = /nicht|nie|kein|falsch/i;
  // Typische Fachfehler, Teilsatz für Teilsatz gesucht: [muss vorkommen, darf nicht vorkommen, Rückfrage]
  var FEHLER = [
    [/(?=.*fass)(?=.*(lauge|alkalisch|basisch))/i, /abfluss|nicht|kein|neutralis/i, 'War im Fass eine Lauge? Denk an die Farbe vom Rotkohlsaft.'],
    [/(?=.*silbernitrat)(?=.*(sulfat|metall|wasserstoff))/i, /chlorid|flamme|s(ä|ae)urerest|nicht|kein/i, 'Was zeigt Silbernitrat an? Schau auf Beweis 4.'],
    [/(?=.*gold)(?=.*(l(ö|oe)st|aufgel(ö|oe)st|aufl(ö|oe)s|zersetzt|zerfress|reagier))/i, /nicht|nie|kein|w(ä|ae)re|h(ä|ae)tte|statt/i, 'Reagiert Gold mit Salzsäure? Denk an deinen Säuretest.'],
    [/(?=.*kalk)(?=.*(st(ä|ae)rker|saurer|mehr s(ä|ae)ure))/i, /nicht|kein|weniger/i, 'Macht Kalkstein die Säure stärker? Was ist mit dem pH-Wert passiert?'],
    [/nur (noch )?wasser/i, /nicht|kein|sondern|vorher|wasser (und|mit) |salz/i, 'Bleibt bei der Neutralisation nur Wasser übrig? Denk an das weiße Pulver.'],
    [/(?=.*regen)(?=.*(verd(ü|ue)nnt|schw(ä|ae)cher))/i, /nicht|kein|nie|zu wenig|h(ä|ae)tte|w(ü|ue)rde|m(ü|ue)sst|4\.?000/i, 'War es der Regen? Du hast es ausgerechnet.'],
    [/(?=.*knochen)(?=.*(fass|gefunden|lagen|waren))/i, /nicht|kein|kalk|sondern|statt/i, 'Lagen Knochen im Fass? Was waren die weißen Brocken?'],
    [/(?=.*falk)(?=.*(ist tot|starb|gestorben|wurde (restlos )?aufgel(ö|oe)st|wurde ermordet))/i, /nicht|nie|kein/i, 'Ist Falk tot? Was sagen dir die fehlenden Goldkronen?'],
    [/(?=.*messing)(?=.*(wurde|verwandel|geworden))/i, /nicht|nie|kein|gefunden|statt/i, 'Kann aus Gold in Säure Messing werden? Denk an deinen Säuretest.'],
    [/(?=.*kalk)(?=.*(senk|sinkt|sank|gesunken|kleiner|niedriger))/i, /nicht|nie|kein|kalk\w* (wurde|wird) (immer )?kleiner|brocken/i, 'Ist der pH-Wert durch den Kalkstein gestiegen oder gesunken?'],
    [/silbernitrat[^.]*(neutral|unsch(ä|ae)dlich|verd(ü|ue)nn|aufgel(ö|oe)st|gel(ö|oe)scht|entfernt)/i, NEIN, 'Macht Silbernitrat etwas mit der Säure? Oder zeigt es nur etwas an?'],
    [/(gold|krone)[^.]*(zu (hart|fest|schwer|dick|stark|glatt)|hart genug)/i, NEIN, 'Zink ist auch hart und reagiert trotzdem. Was ist an Gold anders?'],
    [/(kalk|brocken|stein)[^.]*(aufgesaug|aufgesog|saugt|saugen|schwamm)/i, NEIN, 'Kalkstein ist kein Schwamm. Was passiert mit der Säure, wenn es sprudelt?'],
    [/kalk(stein)? (ist|war) (eine |auch )*s(ä|ae)ure\b/i, NEIN, 'Ist Kalkstein eine Säure? Was macht er mit der Säure?'],
    [/abfluss[^.]*\b(s(ä|ae)ure|lauge)\b[^.]*(zur(ü|ue)ck|(ü|ue)brig|blieb)|abfluss[^.]*(zur(ü|ue)ck|(ü|ue)brig|blieb)[^.]*\b(s(ä|ae)ure|lauge)\b/i, /salz\b|natriumchlorid|reagier|neutral|nicht|kein|resten? von/i, 'Säure und Lauge haben am Abfluss miteinander reagiert. Was lag danach dort?'],
    [/(ohne|keine) atome/i, /(^)$/, 'Alle Stoffe bestehen aus Atomen. Woran liegt es wirklich?']];
  // Diese Fehler erkennt man nur am ganzen Satz
  var GANZ = [[/(?=.*(rotkohl|indikator))(?=.*salzs(ä|ae)ure)/i, /silbernitrat|chlorid|s(ä|ae)urerest|sauer|nicht|kein|nur/i, 'Zeigt Rotkohlsaft, dass es Salzsäure ist? Oder nur, dass die Lösung sauer ist?'],
    [/(?=.*(\bpink|\brosa|\brot(?!kohl)))(?=.*\bneutral\b)/i, /violett|lila|nicht|kein|weder|vorher|danach/i, 'Pink oder Rot: Heißt das neutral? Denk an die Reihe der Gläser.'],
    [/(?=.*gold)(?=.*\bweg\b)(?=.*weil)(?=.*s(ä|ae)ure)/i, /nicht|nie|kein|w(ä|ae)re|falk (lag|war)/i, 'Fehlt das Gold, weil die Säure es aufgelöst hat? Denk an deinen Säuretest.']];
  // Aufbau: [Muster, Ausnahme, Rückfrage, Ausnahme im ganzen Text, 1 = am ganzen Satz prüfen statt am Teilsatz]
  // Typische Fehler in den eigenen Sätzen der Kapitel, nach Merksatz geordnet. „nachricht“ ist die Nachricht an Hellwig.
  var SAUGT = [/saugt|saugen|aufgesaugt|schwamm/i, NEIN, 'Saugt die Tablette die Säure auf, oder reagiert sie mit ihr?'], SATZ = {
    m1: [[/schmeck/i, NEIN, 'Im Labor wird nie probiert. Was hat dir der Rotkohlsaft gezeigt?'], [/\b(leiche|mensch|falk)\b/i, /nicht|kein|vielleicht|ob |vermut/i, 'Das ist Hellwigs Vermutung. Was hast du bisher bewiesen?'], [/salzs(ä|ae)ure|schwefels(ä|ae)ure|salpeters(ä|ae)ure/i, NEIN, 'Rotkohlsaft zeigt nur: sauer oder nicht. Woher weißt du, welche Säure es ist?'], [/(?=.*(\brot(?!kohl)|\bpink))(?=.*(laug|alkal|basisch))/i, /blau|gr(ü|ue)n|gelb|nicht|kein/i, 'Rot und Pink: Heißt das sauer oder alkalisch?'], [/(?=.*(s(ä|ae)ure|sauer))(?=.*\b(blau|gr(ü|ue)n|gelb))/i, /\brot(?!kohl)|pink|laug|alkal|basisch|natron|seife|nicht|kein|neutral|w(ä|ae)re/i, 'Welche Farbe hatte die Probe aus dem Fass? Und was heißt Blau?', null, 1], [/\bes (sehr |so )?gef(ä|ae)hrlich ist/i, NEIN, 'Woran hast du es gesehen? Denk an den Rotkohlsaft.']],
    m2: [[/3 (ist )?(mehr|gr(ö|oe)(ß|ss)er)( ist)?|(mehr|gr(ö|oe)(ß|ss)er) (ist )?als (die )?1/i, /weniger|sauer|nicht|kein/i, 'Die 3 ist größer. Heißt das saurer oder weniger sauer?', /weniger sauer|kanister[^.]*saurer|100|hundert|umso|je /i], [/fass[^,]*mehr s(ä|ae)ure/i, NEIN, 'Welcher Wert ist saurer: pH 1 oder pH 3?'], [/doppelt|h(ä|ae)lfte|halb so/i, NEIN, 'Nur doppelt? Denk an die Verdünnungsreihe: Ein Schritt ist ein Faktor 10.'], [/(ph ?3|fass)((?!kanister|ph ?1)[^,;])*(saurer|st(ä|ae)rker)/i, /weniger|nicht|kein/i, 'Welcher Wert ist saurer: pH 1 oder pH 3?'], [/(^|[^0-9a-z])(2|3|zwei|drei)[- ]?mal/i, /10|zehn|100|hundert|verd(ü|ue)nn|nicht/i, 'Nur 2-mal oder 3-mal? Denk an die Verdünnungsreihe: Ein Schritt ist ein Faktor 10.']],
    m3a: [[/elektron|neutron/i, NEIN, 'Meinst du Elektronen? Schau noch einmal auf das Phantombild: Welches Ion hatten alle drei?'], [/\boh\b ?-?|\bchlor\b|enth(a|ä|ae)lt[^,]*\bsalz\b/i, NEIN, 'Steckt das wirklich in allen drei Säuren? Schau noch einmal auf das Phantombild.', /wasserstoff-? ?ion|\bh ?(\+|⁺)/i], [/chlorid|sulfat|nitrat|hydroxid|metall/i, /nicht|kein|ander|verschieden|dazu/i, 'Steckt das wirklich in allen drei Säuren? Schau noch einmal auf das Phantombild.', /wasserstoff-? ?ion|\bh ?(\+|⁺)/i], [/gef(ä|ae)hrlich|(ä|ae)tzend|giftig/i, NEIN, 'Ätzend sind viele. Aber welches Teilchen steckt in allen dreien?', /ion|\bh ?(\+|⁺)/i]],
    m3: [[/schwefels(ä|ae)ure|salpeters(ä|ae)ure/i, /nicht|kein|klar/i, 'Welche der drei Säuren wurde mit Silbernitrat trüb?'], [/mara|siepmann|fliesenleger/i, NEIN, 'Reicht das als Beweis? Salzsäure hat fast jeder. Was hat Silbernitrat gezeigt?', /chlorid|silbernitrat/i]],
    m4: [[/\b(alle )?metalle? (nicht|nie)|keine? metalle?\b/i, /ed(el|le)|gold|kupfer/i, 'Kein einziges Metall? Was hat Zink in deinem Säuretest gemacht?'], [/zu (glatt|schwer|stark|fest|leicht)\b/i, NEIN, 'Liegt es wirklich daran? Denk an edel und unedel.'], [/(zink|magnesium|kalk|kalkstein|aluminium|eisen) (nicht|nie)/i, /gold|kupfer|kunststoff|glas/i, 'Was haben Zink und Kalkstein in deinem Säuretest gemacht?'], [/(l(ö|oe)st|frisst) (einfach )?alles/i, NEIN, 'Wirklich alles? Was ist mit dem Gold passiert?'], [/\b(weich|hart|dick|d(ü|ue)nn)\b/i, NEIN, 'Kommt es auf weich oder hart an? Denk an edel und unedel.']],
    m5a: [[/\bh ?(\+|⁺)[^,]*\bund\b[^,]*\boh\b|\boh ?(-|⁻)?[^,]*\bund\b[^,]*\bh ?(\+|⁺)/i, /reagier|neutral|treff|zusammen|verbind|wasser|nicht|kein|weder/i, 'Sind {H^+} und {OH^-} noch da, wenn die Lösung neutral ist?'], [/((ü|ue)brig|bleib)[^.]*wasser|wasser[^.]*((ü|ue)brig|bleib)/i, /nicht|kein/i, 'Nur Wasser? Die LED hat danach noch geleuchtet. Was ist also noch gelöst?', /salz(?!s(ä|ae)ure)|natriumchlorid|ionen|chlorid/i, 1], [/(bleib\w*|ist) (dann |gar |da |nur )*nichts|nichts (mehr )?(ü|ue)brig/i, /(^)$/, 'Wirklich nichts? Was lag nach dem Eindampfen in der Schale?'], [/(s(ä|ae)ure|lauge) und (s(ä|ae)ure|lauge)/i, /reagier|neutral|treff|zusammen|misch|nicht|wasser|salz/i, 'Sind Säure und Lauge noch da, wenn die Lösung neutral ist?']],
    m6: [[/(?=.*wasser)(?=.*\bfl(ü|ue)ssig\b)|\b(dicker|d(ü|ue)nner|z(ä|ae)her|(ö|oe)liger|k(ä|ae)lter|w(ä|ae)rmer)\b/i, NEIN, 'Benzin ist auch flüssig. Denk an den geladenen Stab: Was ist an Wasser anders?', /seite|dipol|plus|minus|ladung|geladen|\bpol/i, 1], [/wasser[^,]*(aus ionen|ionen (besteht|ist|hat))/i, /seite|salz|kristall|h(ü|ue)lle|umgeb|zieh|nicht|kein/i, 'Aus Ionen besteht das Salz. Woraus besteht Wasser?'], [/\bweich/i, NEIN, 'Wird Salz weich? Was ist mit seinen Ionen passiert?'], [/wasser(molek\w*)? (ist |sind |insgesamt |ganz )*(positiv|negativ|geladen)/i, /seite|leicht|pol\b|pole|und (negativ|positiv)|nicht|kein/i, 'Das ganze Wassermolekül ist neutral. Aber was ist mit seinen beiden Seiten?'], [/verschw(i|u)nd|schm(e|i)lz|geschmolzen/i, NEIN, 'Ist das Salz verschwunden oder geschmolzen? Was ist mit seinen Ionen passiert?'], [/wasser[^,]*(fl(ü|ue)ssiger|n(ä|ae)sser|d(ü|ue)nner|st(ä|ae)rker) ist/i, NEIN, 'Benzin ist auch flüssig. Was ist an den Wassermolekülen anders?']],
    m7: [[/schmeck/i, NEIN, 'Im Labor wird nie probiert. Womit hast du die Krusten geprüft?'], [/(?=.*s(ä|ae)ure)(?=.*flamme)/i, /metall|silber|chlorid|nicht|kein/i, 'Was zeigt die Flamme: das Metall oder den Säurerest?', null, 1], [/noch s(ä|ae)ure\b|s(ä|ae)ure (noch )?(im|in dem) salz/i, NEIN, 'Steckt im Salz noch Säure? Oder nur ihr Säurerest?'], [/metall[^,]*(aus|von) der s(ä|ae)ure/i, NEIN, 'Was kommt aus der Säure: das Metall oder der Säurerest?'], [/(?=.*metall)(?=.*(verr(ä|ae)t|zeigt|sagt))(?=.*s(ä|ae)ure)/i, /s(ä|ae)urerest|name|nicht|kein/i, 'Verrät das Metall die Säure? Welcher Teil des Namens ist es?'], [/(?=.*flamme)(?=.*(verr(ä|ae)t|zeigt|sagt))(?=.*s(ä|ae)ure)/i, /metall|silber|nicht|kein/i, 'Was zeigt die Flamme: das Metall oder den Säurerest?'], [/(?=.*farbe)(?=.*(pulver|kruste|vom salz|des salzes))/i, /flamme|nicht|kein/i, 'Alle drei Krusten sind weiß. Woran erkennst du die Säure wirklich?']],
    m8a: [[/elektron/i, NEIN, 'Elektronen? Welches Teilchen wandert vom Chlorwasserstoff zum Wasser?'], [/\bwasser\b[^,]*(abgibt|abgeben)/i, /chlorwasserstoff|hcl|s(ä|ae)ure|nicht|kein|nimmt/i, 'Wer gibt das Wasserstoff-Ion ab: das Wasser oder der Chlorwasserstoff?'], [/giftig|gef(ä|ae)hrlich|(ä|ae)tzend|sauer ist|stark ist/i, /ion|proton|wasser|nicht|kein/i, 'Das stimmt. Aber was passiert genau, wenn der Dampf auf die feuchte Nase trifft?', /ion|proton|\bh ?(\+|⁺)/i], [/(chlorwasserstoff|hcl|salzs(ä|ae)ure|die s(ä|ae)ure)[^,]*(\bnimmt\b|aufnimmt)/i, /gibt|wasser nimmt|nase nimmt|nicht|kein/i, 'Nimmt Chlorwasserstoff ein Wasserstoff-Ion auf, oder gibt er es ab?'], [/\b(das wasser|wasser)\b[^,]*\bgibt\b/i, /chlorwasserstoff|hcl|s(ä|ae)ure|nicht|kein/i, 'Wer gibt das Wasserstoff-Ion ab: das Wasser oder der Chlorwasserstoff?']],
    m8: [[/so lange (den |einen |mehr |etwas )*indikator/i, NEIN, 'Der Indikator zeigt nur an. Was tropft aus der Bürette?'], [/bis[^,]*(alkalisch|basisch)/i, NEIN, 'Bis sie alkalisch ist? Wann genau ist die Säure verbraucht?'], [/so lange (die |eine |etwas |immer )*(s(ä|ae)ure|wasser)\b/i, NEIN, 'Womit neutralisierst du eine Säure? Was kommt aus der Bürette?'], [/teststreifen/i, /nicht|kein|ungenau|reicht|statt/i, 'Alle drei Proben zeigen auf dem Streifen pH 1. Wie misst du genauer?']],
    nachricht: [[/zu wenig (magen)?s(ä|ae)ure/i, NEIN, 'Zu wenig Säure? Was brennt dann in seinem Hals?'], [/blut/i, NEIN, 'Bis ins Blut kommt die Tablette dafür nicht. Wo trifft sie auf die Säure?'], [/wasser (wird |ist |wurde )?(dabei )?(verbrauch|aufgebraucht|verschwind|weg\b)|verbraucht (das |dabei |auch )*wasser/i, NEIN, 'Wird dabei Wasser verbraucht, oder entsteht es?'], [/tablette ist (auch |selbst )*(eine )?s(ä|ae)ure/i, NEIN, 'Ist die Tablette eine Säure? Was macht sie mit der Säure im Magen?'], SAUGT, [/(?=.*hilft)(?=.*(natronlauge|starke lauge|cola|zitrone|essig))/i, NEIN, 'Würdest du das wirklich schlucken? Denk an Hellwigs Tablette.'], [/(?=.*(entsteh|wird))(?=.*(zucker|sauerstoff|luft|gold))/i, NEIN, 'Was entsteht wirklich, wenn Säure und Base reagieren? Denk an „Tropfen für Tropfen“.'], [/tablette[^,]*(ist|enth(ä|ae)lt|steckt)[^,]*s(ä|ae)ure/i, /base|laug|gegen|reagier|neutral|nicht|kein/i, 'Steckt in der Tablette Säure? Denk an das, was sie mit der Säure im Magen macht.']]
  };
  // Der Kern jeder Leitfrage: Danach fragt Dr. Aydin beim Vergleich mit dem Merksatz. [Frage, Muster, die alle im eigenen Satz vorkommen müssen]
  SR.KERNSATZ = {
    m1: ['Steht bei dir, woran man die Säure erkennt?', [/rotkohl|indikator|pink|\brot\b|farb/i]],
    m2: ['Steht bei dir, wie viel saurer der Kanister ist?', [/100|hundert/i]],
    m3a: ['Steht bei dir, welches Teilchen in jeder Säure steckt?', [/wasserstoff ?-? ?ion|\bh ?(\+|⁺)|proton/i]],
    m3: ['Steht bei dir, welcher Säurerest die Säure verraten hat?', [/chlorid|\bcl\b/i]],
    m4: ['Steht bei dir ein Stoff, der reagiert, und einer, der übrig bleibt?', [/gold|kupfer|\bed(el|le)|glas|kunststoff|plastik/i, /zink|eisen|magnesium|alumin|uned(el|le)|kalk/i]],
    m5a: ['Stehen bei dir beide Stoffe, die übrig bleiben?', [/wasser/i, /salz(?!s(ä|ae)ure)|natriumchlorid/i]],
    m6: ['Steht bei dir, was Wassermoleküle haben und Benzinmoleküle nicht?', [/dipol|seite|\bpol|plus|minus|ladung|geladen/i]],
    m7: ['Steht bei dir, welcher Teil des Namens von der Säure kommt?', [/chlorid|sulfat|nitrat|s(ä|ae)urerest|nachname|zweite|hinten|ende/i]],
    m8a: ['Steht bei dir, was von der Säure zum Wasser wandert?', [/wasserstoff ?-? ?ion|proton|\bh ?(\+|⁺)/i]],
    m8: ['Steht bei dir, was du gemessen hast?', [/lauge|verbrauch|milliliter|\bml\b/i]]
  };
  SR.kernDrin = function (id, t) { var k = SR.KERNSATZ[id]; return !k || k[1].every(function (r) { return r.test(t || ''); }); };
  // Beleidigungen in eigenen Texten: Was hier steht, kann vorn am Beamer landen
  SR.grob = function (t) { return /hurens|hurre|\bhure|\bnutte|\bfick|gefickt|verfick|fotze|wichs|arschl|\barsch\b|missgeburt|schlampe|\bspast|schwuchtel|kanake|\bnigger|\bneger|hitler|\bnazi|bastard|\bhuso|\bhdf\b|\bschwanz|\btitten|\bmuschi|\bpenis|\bmongo\b|\bstinkt nach\b.*\bdu\b/i.test(String(t || '').replace(/[1!|]/g, 'i').replace(/0/g, 'o').replace(/3/g, 'e').replace(/\$/g, 's')); };
  // Ein eigener Satz, der noch keiner ist: Lücke aus dem Satzanfang nicht gefüllt oder dieselben Wörter aneinandergereiht
  SR.unfertig = function (t) { var w = (String(t || '').toLowerCase().match(/[a-zäöüß0-9+-]+/g) || []), e = {}; if (/…|\.\.\./.test(t)) return 'Da ist noch eine Lücke (…). Schreib den Satz zu Ende.'; w.forEach(function (x) { e[x] = (e[x] || 0) + 1; }); return w.length >= 6 && Object.keys(e).length / w.length < 0.62 || w.length < 16 && w.some(function (x) { return x.length > 4 && e[x] > 2; }) ? 'Das sind erst einzelne Wörter. Mach einen Satz daraus.' : ''; };
  // Eine Rückfrage zum Satz eines Kindes, wenn ein typischer Fehler darin steckt, sonst ''
  SR.satzFehler = function (id, t) {
    var f = '', M = (SATZ[id] || []).concat(FEHLER); String(t || '').replace(/^\s*(das )?stimmt nicht,?\s*(weil|denn)?/i, ' ').split(/[.!?\n]+/).some(function (s) {
      if (/sagt|behaupt|meint|glaubt|dachte|angeblich|widerleg/i.test(s)) return false;
      if (GANZ.some(function (F, n) { if (!n && id === 'm1' || !F[0].test(s) || F[1].test(s)) return false; f = F[2]; return true; })) return true;
      return s.split(/,|;| weil | denn | aber | sondern /).some(function (z) { return M.some(function (F) { var q = F[4] ? s : z; if (!F[0].test(q) || F[1].test(q) || F[3] && F[3].test(t)) return false; f = F[2]; return true; }); });
    }); return f;
  };
  // Gibt ein Satz nur wieder, was andere behaupten, ist er kein Fehler
  SR.berichtFehler = function (t) { var l = []; t.split(/[.!?\n]+/).forEach(function (s) { if (/sagt|behaupt|meint|glaubt|dachte|angeblich|stimmt nicht|falsch|widerleg/i.test(s)) return; GANZ.forEach(function (F) { if (F[0].test(s) && !F[1].test(s)) l.push([s.trim(), F[2]]); }); s.split(/,|;| weil | denn | aber /).forEach(function (z) { FEHLER.forEach(function (F) { if (F[0].test(z) && !F[1].test(z)) l.push([s.trim(), F[2]]); }); }); }); return l; };
  // Leitfrage, die vor einem Schritt zuletzt gestellt wurde. Der Merksatz ist die Antwort darauf.
  SR.frageVor = function (K, s) { var q = K.frage, i; for (i = 0; i < K.s.length && K.s[i] !== s; i++) if (K.s[i].frage && !K.s[i].wahl && !K.s[i].stopp) q = K.s[i].frage === 1 ? K.frage : K.s[i].frage; return q; };
  SR.kap = function (id) { return SR.KAP.filter(function (k) { return k.id === id; })[0]; };
})();
