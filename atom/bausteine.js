/* Alle Bausteine der Atomschmiede. Diese Liste nutzen das Spiel und die Lehrkraft-Seite.
   id: Kennung zum Freischalten und im Spielstand, k: Kapitel, t: Titel, s: Text für die Kinder,
   l: Thema für die Lehrkraft, z: Zeitbedarf in Minuten, i: Hinweis für die Lehrkraft, w: wann der Baustein passt, g: warum es ihn gibt, e: 1 = für den E-Kurs gedacht */
window.ATOM_KAPITEL=['','Der Fall Mineralwasser','Im Atom','Die Familien','Ionen und Salze'];
window.ATOM_MODS=[
 {k:1,id:'wasser',t:'Das Rätsel im Wasser',s:'Welches Wasser leitet den Strom? Und was steckt darin?',l:'Leitfähigkeit, Eindampfen, Leitfrage der Reihe',z:10,w:'nach dem Versuch',g:'Drei klare Gläser leiten verschieden gut. Aus diesem Widerspruch schreibt jedes Kind die Frage der ganzen Reihe auf. Das Spiel legt dazu die Akte an.',i:'Das Spiel zeigt alle Messwerte, deshalb erst nach dem echten Versuch. Mit diesem Baustein beginnt die Akte zur Leitfrage. Ohne ihn fehlt sie in der Übersicht der Kinder.'},
 {k:2,id:'gold',t:'Goldfolien-Versuch, Teil 1',s:'Schieß Teilchen auf eine Goldfolie und zähl mit.',l:'vermuten, schießen, zählen',z:12,w:'zum Erarbeiten',g:'In ein Atom kann niemand hineinsehen. An ihren eigenen Zahlen merken die Kinder, dass volle Kugeln nicht passen. Erst dieser Widerspruch macht ein neues Atommodell nötig.',i:'Endet mit den eigenen Zahlen. Dann iPads zu: Jedes Kind zeichnet sein Atom aufs Blatt. Die Zahlen der ganzen Klasse stehen in der Beameransicht.'},
 {k:2,id:'gold2',t:'Goldfolien-Versuch, Teil 2',s:'Passt deine Idee zu deinen Zahlen? Finde es heraus.',l:'Idee prüfen, Modelle vergleichen, Merksatz',z:12,w:'nach der Zeichnung',g:'Die Kinder prüfen ihre eigene Zeichnung an Zahlen, so wie man in der Forschung ein Modell prüft. Drei andere Modelle scheitern sichtbar.',i:'Erst freischalten, wenn jedes Kind ein Atom gezeichnet hat. Das Spiel testet vier Atommodelle. Nach der eigenen Erklärung wartet es, bis du „Kern und Hülle“ öffnest. Erst dann löst es auf. Codewort für das zweite Kind am selben iPad: Erbse.'},
 {k:2,id:'probier',t:'Kern und Hülle',s:'Setz Protonen, Neutronen und Elektronen zusammen.',l:'Protonen, Neutronen, Elektronen, Ordnungszahl',z:10,w:'zum Erarbeiten',g:'Der Kern ist gefunden, jetzt geht es um seinen Inhalt. Die Kinder ändern immer nur eine Teilchensorte und sehen, was davon abhängt: Element, Masse oder Ladung.',i:'Vier Bau-Zettel zu Proton, Neutron und Elektron. Vor dem Goldfolien-Versuch heißt er bei den Kindern „Die Bausteine der Atome“. Zettel 3 baut ein geladenes Teilchen. Das Wort Ion kommt erst später.'},
 {k:2,id:'abreiss',t:'Elektronen abreißen',s:'Wie fest sitzen die Elektronen? Reiß sie ab und miss nach.',l:'Ionisierungsenergien, Schalenmodell finden',z:12,w:'zum Erarbeiten',g:'Das Schalenmodell erklärt später Familien, Ionen und Salze. Hier finden die Kinder es selbst, weil die nötige Energie in Sprüngen steigt.',i:'Dieselbe Entdeckung wie auf dem Blatt mit den Energiewerten. Nimm eins zum Herausfinden und das andere zum Festigen. Danach zeichnen die Kinder das Natrium-Atom ins Heft.'},
 {k:2,id:'auftraege',t:'Aufträge der Schmiede',s:'Bau 11 Atome für deine Kunden.',l:'Atome im Schalenmodell bauen, Außenelektronen',z:45,w:'zum Üben',g:'Ohne sicheres Schalenmodell bleiben Familien und Ionen geraten. Elf kurze Aufträge üben es. Dabei entdecken die Kinder: Gleich viele Außenelektronen heißt ähnliches Verhalten.',i:'Elf Atome, gut teilbar, der Stand bleibt gespeichert. Für eine Stunde reichen die ersten vier. Ab Auftrag 5 finden die Kinder die Regel zu den Außenelektronen. Das ist der Kern der Stunde zum Periodensystem.'},
 {k:2,id:'isotop',t:'Isotope',s:'Hat Chlor wirklich 18,5 Neutronen? Lös das Rätsel.',l:'Massenzahl und mittlere Atommasse',z:15,w:'zum Erarbeiten',g:'Die gewohnte Rechnung liefert bei Chlor eine halbe Zahl. Das kann nicht stimmen, und genau deshalb wollen die Kinder eine Erklärung.',i:'Löst das Rätsel um die 18,5 Neutronen. Jedes Kind schreibt vorher seine eigene Erklärung auf. Danach die Steckbriefe im Heft verbessern.'},
 {k:2,id:'pse',t:'Ordnung wie Mendelejew',s:'Bring Ordnung in die Elemente, nur mit Masse und Verhalten.',l:'Periodensystem, Hauptgruppen und Perioden',z:20,w:'zum Erarbeiten',g:'Die Kinder legen die Karten der Masse nach und erleben, dass ein Verhalten wiederkehrt. Deshalb stehen ähnliche Elemente untereinander. Eine fertige Tabelle müssten sie auswendig lernen.',i:'Zehn Karten nach Masse und Verhalten legen, wie in der Gruppenarbeit. Das Spiel verrät auch Tellur, Iod und Germanium. Wer das im Heft lösen soll, spielt danach.'},
 {k:2,id:'pruefung',t:'Gesellenprüfung',s:'Ein unbekanntes Atom, zwei Rätsel, dein Gesellenbrief.',l:'Abschluss: Schalenmodell und Periodensystem',z:15,w:'zum Abschluss',g:'Jedes Kind zeigt ohne Hilfe, dass es Schalen und Platz im Periodensystem auseinander herleiten kann. Ab Kapitel 3 braucht es das in jeder Stunde.',i:'Erst nach dem Periodensystem. Braucht sechs Karten aus den Aufträgen. Schnelle Kinder füllen danach die Lücken im Album.'},
 {k:3,id:'alkali',t:'Natrium trifft Wasser',s:'Lithium, Natrium, Kalium: Wer reagiert am heftigsten?',l:'Alkalimetalle, Außenelektron, Flammenfarben',z:15,w:'nach dem Versuch',g:'Kalium und Rubidium zeigst du im Unterricht nicht. Im Spiel prüfen die Kinder ihre Vorhersage trotzdem und erklären sie mit dem Außenelektron.',i:'Erst nach dem Lehrerversuch und wenn die Vorhersage zu Lithium und Kalium im Heft steht. Versuch 3 kann dann die Bilderserie ersetzen. Welches Gas entsteht, bleibt offen.'},
 {k:3,id:'gas',t:'Das Gas-Rätsel',s:'Zwei Gläser sprudeln. Ist es dasselbe Gas?',l:'Calcium und Brausetablette, zwei Nachweise',z:15,w:'nach dem Protokoll',g:'Viele Kinder halten Sprudeln für einen Beweis. Zwei Nachweise trennen Wasserstoff und Kohlenstoffdioxid. Am Ende entscheidet jedes Kind allein, welcher Nachweis genügt.',i:'Erst freischalten, wenn das bewertete Protokoll abgegeben ist. Das Spiel nennt Beobachtung, Ergebnis und Begründung. Wer das Protokoll nachholt, spielt erst danach.'},
 {k:3,id:'halogen',t:'Chlor oder Chlorid?',s:'Auf dem Etikett steht Chlorid. Ist Mineralwasser giftig?',l:'Halogene, Edelgase, Nachweis mit Silbernitrat',z:15,w:'nach dem Versuch',g:'Chlor und Chlorid klingen fast gleich. Das eine ist giftig, das andere steht auf der Wasserflasche. Das muss klar sein, bevor die Ionen kommen.',i:'Erst nach dem Nachweis im Reagenzglas und wenn die eigene Antwort an Mira im Heft steht. Im Spiel vergleichen die Kinder sie mit einem Lückentext.'},
 {k:3,id:'familien',t:'Familientreffen',s:'Karten fallen vom Himmel. Schick jede zu ihrer Familie.',l:'Übungsspiel: Elemente den Familien zuordnen',z:5,w:'zum Üben',g:'Wer ein Element schnell seiner Familie zuordnet, hat den Kopf frei für Ionen und Formeln. Deshalb wird es kurz und auf Tempo geübt.',i:'Für die letzten Minuten, wenn alle vier Familien dran waren. Geschafft ab zehn richtigen Karten.'},
 {k:4,id:'ionen',t:'Die Ionen-Werkstatt',s:'Zieh Elektronen von Atom zu Atom. Was entsteht?',l:'Ionen, Ionenladung, Energie bei der Salzbildung',z:25,w:'zum Erarbeiten',g:'Die Kinder verschieben die Elektronen selbst und zählen die Ladung nach. Danach lesen sie jede Ionenladung aus der Hauptgruppe ab.',i:'Zwei Teile: bis zur Ladungsregel etwa 15 Minuten, dann Energie und Gleichung. Die Regel kommt ins Heft. Die Antwort an Lena schreibt jedes Kind zuerst selbst.'},
 {k:4,id:'gitter',t:'Das Geheimnis im Salz',s:'Bau einen Kristall und lös den Fall.',l:'Ionengitter, Ionenbindung, Leitfähigkeit',z:20,w:'nach dem Versuch',g:'Hier löst sich die Leitfrage der Reihe. Festes Salz leitet nicht, gelöster Zucker auch nicht. So finden die Kinder beide Bedingungen: Die Teilchen müssen geladen sein und wandern können.',i:'Erst nach dem Versuch zur Leitfähigkeit. Die Lupe im Spiel zeigt, warum festes Salz nicht leitet. Die Antwort auf die Leitfrage schreibt jedes Kind zuerst selbst ins Heft.'},
 {k:4,id:'neutral',t:'Lauge trifft Säure',s:'Triff genau das Grün. Was bleibt übrig?',l:'Neutralisation mit Ionen erklärt',z:15,w:'nach dem Versuch',g:'Aus zwei ätzenden Lösungen wird Salzwasser. Mit den Ionen können die Kinder erklären, wie das geht und warum die Menge genau stimmen muss.',i:'Erst nach dem Lehrerversuch. Das Spiel ersetzt oder wiederholt das Legen der Ionen-Kärtchen. Am Ende warnt es vor dem Mischen von Reinigern. Sprich das an.'},
 {k:4,id:'mol',t:'Zählen durch Wiegen',s:'Wie viele Ionen trinkst du mit einem Glas Wasser?',l:'Stoffmenge, Mol, molare Masse (nur E-Kurs)',z:30,e:1,w:'nach der Stunde',g:'Ionen kann niemand einzeln zählen. Über das Wiegen wird aus der Angabe auf dem Etikett eine Teilchenzahl. Der E-Kurs braucht das in Klasse 10 für Konzentrationen.',i:'Rechnet dasselbe Glas Wasser vor wie die Stunde, deshalb erst danach. Taschenrechner bereitlegen. Im G-Kurs sehen ihn alle, sobald er frei ist. Sag dazu, dass er freiwillig ist.'},
 {k:4,id:'detektiv',t:'Salz-Detektive',s:'Welches Salz ist im Glas? Drei Fälle warten.',l:'Flammenfärbung und Silbernitrat, unbekanntes Salz',z:15,w:'vor der Lernzielkontrolle',g:'Die Kinder planen einen Nachweis mit Blindprobe und Vergleich und begründen ihr Ergebnis. Genau das verlangt die praktische Lernzielkontrolle.',i:'Übt das Vorgehen der praktischen Lernzielkontrolle. Lass alle in der Schule spielen, dann sind die Chancen gleich. Klärt auch die Frage nach dem gelben Rückstand.'},
 {k:4,id:'formel',t:'Zurück zum Etikett',s:'Bau Salzformeln und berate Tante Paula.',l:'Verhältnisformeln, Wasser nach Kriterien auswählen',z:15,w:'nach der Stunde',g:'Die kleinen Zahlen in Formeln wirken oft willkürlich. An der Ladungswaage ergeben sie sich von selbst. Danach nutzen die Kinder ihr Wissen für eine Entscheidung, die es im Alltag gibt.',i:'Formeln an der Ladungswaage, dann drei erfundene Wässer für Tante Paula. Der Brief ins Heft braucht noch einmal 20 Minuten. Wer ihn schon hat, prüft ihn mit der Liste.'},
 {k:4,id:'fit',t:'Meisterprüfung',s:'Bist du fit? Finde heraus, was schon sitzt.',l:'Diagnose über die ganze Reihe',z:20,w:'vor dem Test',g:'Vor dem Test soll jedes Kind wissen, woran es üben muss. Zwei Fragen je Thema zeigen es ihm und dir.',i:'Zwei Fragen je Thema. Das Ergebnis sagt jedem Kind, womit es auf dem Übungsblatt beginnt. Zeichnen und Begründen übt ihr auf Papier.'}
];
/* Die Akte mit zwei Fällen. Jede Spur bekommt das Kind, wenn es den Baustein geschafft hat.
   spuren: Baustein, Text, zwei Zeilen für die Karte an der Pinnwand, bei Bedarf ein anderer Text für den gelösten Fall. ende: In diesem Baustein wird der Fall gelöst. */
window.ATOM_AKTEN=[
 {frage:'Warum leitet Mineralwasser den Strom, destilliertes Wasser aber nicht?',mitte:'lampe',ab:'wasser',ende:'gitter',spuren:[
  ['wasser','Im Mineralwasser sind Mineralstoffe gelöst. Im destillierten Wasser praktisch keine.',['gelöste','Mineralstoffe']],
  ['gold2','Strom braucht Ladungen, die sich bewegen. In jedem Atom stecken welche: Plus im Kern, Minus in der Hülle.',['Ladungen','im Atom']],
  ['abreiss','Die Elektronen ganz außen lassen sich am leichtesten abtrennen.',['außen sitzt es','am lockersten']],
  ['alkali','Natrium-Metall reagiert heftig mit Wasser. Auch im Mineralwasser ist Natrium, aber dort zischt nichts. Warum? Das ist noch offen.',['Natrium,','aber kein Zischen'],'Natrium-Metall reagiert heftig mit Wasser. Im Mineralwasser zischt nichts, denn dort sind Natrium-Ionen.'],
  ['halogen','Im Mineralwasser ist Chlorid. Giftiges Chlor ist nicht darin.',['Chlorid,','kein Chlor']],
  ['ionen','Aus Atomen können geladene Teilchen werden: Ionen.',['Atome werden','zu Ionen']],
  ['gitter','Im Wasser können die Ionen wandern. Deshalb leitet Mineralwasser den Strom.',['Ionen','wandern']]],
  loesung:'Mineralwasser leitet den Strom, weil darin Ionen gelöst sind. Sie sind geladen und können wandern. Destilliertes Wasser enthält praktisch keine.'},
 {frage:'Was ist das Weiße in der Schale?',mitte:'schale',ab:'gitter',ende:'formel',spuren:[
  ['wasser','Beim Eindampfen von Mineralwasser bleibt ein weißer Rückstand.',['weißer','Rückstand']],
  ['gas','Calcium färbt die Flamme ziegelrot.',['Calcium:','ziegelrot']],
  ['neutral','Dampft man Salzwasser ein, bleiben weiße Kristalle. Weiß allein verrät den Stoff also nicht.',['Weiß sind','viele Salze']],
  ['detektiv','Der Rückstand leuchtet gelb. Natrium ist dabei. Calcium kann trotzdem darin sein.',['gelb heißt nicht:','kein Calcium']],
  ['formel','Auf dem Etikett stehen am meisten Calcium und Hydrogencarbonat. Beim Eindampfen wird daraus Kalk, CaCO₃.',['Etikett:','viel Calcium']]],
  loesung:'In der Schale lag vor allem Kalk, also Calciumcarbonat. Du kennst ihn aus dem Wasserkocher.'}];
/* Zweite Seite im Album: Stoffe. [Name, Formel, Text, Farbe, ab welchem Baustein] oder statt des Bausteins „s:KCl“ für ein gelöstes Salz im Detektiv-Fall */
window.ATOM_STOFFE=[
 ['Natronlauge','NaOH','Macht Laugenbrezeln braun. Ätzt die Haut.','#4d78e6','alkali'],
 ['Wasserstoff','H₂','Macht „plopp“. Treibt Busse und Raketen an.','#cfe3f2','gas'],
 ['Kohlenstoffdioxid','CO₂','Trübt Kalkwasser. Prickelt im Sprudel.','#aab4c3','gas'],
 ['Silberchlorid','AgCl','Weißer Niederschlag. Verrät dir Chlorid.','#f4f6fa','halogen'],
 ['Kochsalz','NaCl','Aus einem Metall und einem giftigen Gas. Schmeckt auf Pommes.','#ffffff','ionen'],
 ['Magnesiumoxid','MgO','Bleibt übrig, wenn Magnesium grell verbrennt.','#e9edf4','ionen'],
 ['Kaliumchlorid','KCl','Dünger. Pflanzen brauchen Kalium.','#c9a7ff','s:KCl'],
 ['Natriumbromid','NaBr','Hält Whirlpools sauber.','#ffd66b','s:NaBr'],
 ['Kaliumbromid','KBr','Hilft Hunden mit Epilepsie.','#d8b8ff','s:KBr'],
 ['Magnesiumchlorid','MgCl₂','Macht aus Sojamilch Tofu.','#9fe0d0','formel'],
 ['Natriumsulfat','Na₂SO₄','Steckt in vielen Waschpulvern.','#ffb347','formel'],
 ['Kalk','CaCO₃','Im Wasserkocher, in Muscheln, in Eierschalen.','#f1e4cf','formel']];
/* Ränge: ab wie vielen Punkten, Name, Satz auf der Karte beim Aufstieg */
window.ATOM_RAENGE=[[0,'Lehrling'],
 [200,'Laborhilfe','Du darfst jetzt an die guten Reagenzgläser.'],
 [500,'Laborassistenz','Die anderen fragen dich, wo die Schutzbrillen liegen.'],
 [1000,'Schmiedeprofi','Dein Hammer hat jetzt einen Namen.'],
 [1700,'Versuchsleitung','Wenn es zischt, schauen alle zu dir.'],
 [2500,'Laborleitung','Du hast einen eigenen Schlüssel. Verlier ihn nicht.'],
 [3400,'Ruhige Hand','Kein Tropfen geht daneben.'],
 [4200,'Goldhand','Geiger und Marsden hätten dich sofort eingestellt.'],
 [5000,'Spurensicherung','Du findest Natrium, wo andere nur Wasser sehen.'],
 [5800,'Forschungsleitung','Andere lesen jetzt deine Laborbücher.'],
 [6600,'Professur','Man hält dir die Tür auf.'],
 [7400,'Nobelpreis-Verdacht','Stockholm hat nach deiner Adresse gefragt.'],
 [8300,'Legende der Schmiede','Am Brenner erzählt man sich Geschichten über dich.'],
 [9500,'Legende mit Silberhammer','Der Hammer glänzt. Du hast ihn dir verdient.'],
 [11000,'Legende mit Goldhammer','Die Schmiede trägt jetzt deinen Namen.'],
 [12500,'Legende mit Diamanthammer','Mehr geht nicht. Wirklich nicht.']];
/* Themen der Meisterprüfung: Kennung, Name, passender Baustein zum Üben, 1 = nur E-Kurs */
window.ATOM_FIT=[['atom','Atombau: Kern und Hülle','probier'],['schale','Schalenmodell','auftraege'],['isotop','Isotope und Atommasse','isotop'],['pse','Periodensystem lesen','pse'],['familie','Elementfamilien','familien'],['nachweis','Nachweise','detektiv'],['ion','Ionen und Salzbildung','ionen'],['salz','Salze, Gitter, Formeln','formel'],['neutral','Neutralisation','neutral'],['mol','Rechnen mit dem Mol','mol',1]];
