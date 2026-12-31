/* Kapitel 4: Meisterprüfung. Je Thema zwei Fragen, die zweite richtet sich nach der ersten Antwort. Ergebnis: sitzt, fast, üben. */
window.ATOM_SPIEL=window.ATOM_SPIEL||{};
window.ATOM_SPIEL.fit=function(S){
'use strict';
var D=S.z,$=S.$,A=S.actions;
// Je Thema: l = leicht, m = mittel, s = schwer. Eintrag: [Frage, richtig, falsch, falsch, falsch, Erklärung, Kennung]. Kennung 1: nur Profi und E-Kurs, 2: nur alle anderen
var P={
atom:{l:[
 ['Welche Teilchen sitzen im Atomkern?','Protonen und Neutronen','Protonen und Elektronen','nur Elektronen','Elektronen und Neutronen','Im Kern sitzen Protonen und Neutronen. Die Elektronen sind in der Hülle.'],
 ['Welche Ladung hat ein Elektron?','negativ','positiv','gar keine','mal positiv, mal negativ','Elektronen sind negativ, Protonen positiv, Neutronen ungeladen.']],m:[
 ['Ein Atom hat 12 Protonen. Wie viele Elektronen hat es?','12','24','6','10','Ein Atom ist ungeladen. Es hat gleich viele Elektronen wie Protonen.'],
 ['Fast alle Teilchen flogen gerade durch die Goldfolie. Was zeigt das?','Atome sind fast leer.','Atome sind massive Kugeln.','Zwischen den Goldatomen sind große Lücken.','Goldatome sind sehr leicht.','Die Goldatome liegen dicht an dicht. Der Kern ist winzig, der Rest des Atoms ist fast leerer Raum.'],
 ['Was legt fest, zu welchem Element ein Atom gehört?','die Zahl der Protonen','die Zahl der Neutronen','die Zahl der Elektronen','die Zahl der Schalen','Die Zahl der Protonen ist die Ordnungszahl. Sie ist bei jedem Element anders.'],
 ['Welche Teilchen machen fast die ganze Masse eines Atoms aus?','Protonen und Neutronen','Protonen und Elektronen','nur die Elektronen','nur die Neutronen','Ein Elektron wiegt fast nichts. Protonen und Neutronen wiegen je etwa 1 u.'],
 ['Ein Teilchen hat 3 Protonen und 2 Elektronen. Was stimmt?','Es hat die Ladung 1+.','Es hat die Ladung 1−.','Es ist ungeladen.','Es ist ein Helium-Atom.','3 plus und 2 minus: Eine Plusladung bleibt übrig. 3 Protonen hat nur Lithium.']],s:[
 ['Ein Teilchen hat 13 Protonen, 14 Neutronen und 10 Elektronen. Was stimmt?','Es ist dreifach positiv geladen.','Es ist ungeladen.','Es ist vierfach negativ geladen.','Es ist ein Neon-Atom.','13 plus und 10 minus: Drei Plusladungen bleiben übrig. 13 Protonen hat nur Aluminium.'],
 ['Ganz wenige Teilchen kamen von der Goldfolie zurück. Warum?','Sie kamen einem winzigen, schweren, positiven Kern sehr nah.','Sie stießen in der Hülle mit den vielen Elektronen zusammen.','Sie trafen auf die harte Außenhaut der Goldatome und prallten ab.','Sie trafen auf Goldatome, die innen ganz gefüllt sind.','Nur ein schwerer, positiver Kern kann die schnellen positiven Teilchen zurückwerfen.'],
 ['Ein Atom wäre so groß wie ein Fußballstadion. Wie groß wäre der Kern?','etwa wie eine Erbse','wie der Mittelkreis','wie ein Auto','wie das halbe Stadion','Der Kern ist über zehntausendmal kleiner als das Atom.']]},
schale:{l:[
 ['Wie viele Elektronen passen höchstens in die erste Schale?','2','8','1','18','Die erste Schale fasst 2 Elektronen, die zweite 8.'],
 ['Wie heißen die Elektronen in der äußersten Schale?','Außenelektronen','Kernelektronen','Randelektronen','freie Elektronen','Die Außenelektronen bestimmen, wie ein Atom reagiert.']],m:[
 ['Welche Schalen hat ein Natrium-Atom mit 11 Elektronen?','2 | 8 | 1','2 | 9','8 | 3','1 | 8 | 2','Erst wenn eine Schale voll ist, wird die nächste besetzt: 2, dann 8, dann 1.'],
 ['Wie viele Außenelektronen hat Schwefel mit 16 Elektronen?','6','8','16','2','2 | 8 | 6: In der äußersten Schale sind 6 Elektronen.'],
 ['Welches Atom hat die Schalen 2 | 8 | 2?','Magnesium','Calcium','Beryllium','Neon','2 + 8 + 2 = 12 Elektronen, also 12 Protonen. Das ist Magnesium.'],
 ['Wie viele Schalen sind bei einem Atom mit 17 Elektronen besetzt?','3','2','4','7','2 | 8 | 7: Drei Schalen sind besetzt.'],
 ['Bei welchem Atom ist die äußerste Schale voll?','2 | 8','2 | 6','2 | 8 | 2','2 | 1','Die zweite Schale fasst 8 Elektronen. 2 | 8 ist Neon, ein Edelgas.']],s:[
 ['Natrium: Das zweite Elektron abzureißen kostet viel mehr Energie als das erste. Warum?','Es sitzt in einer Schale, die näher am Kern ist.','Es ist schwerer als das erste und hängt deshalb fester.','Der Kern bekommt nach dem ersten ein Proton dazu.','Es war mit dem ersten Elektron ein Paar.','Das erste kommt aus der dritten Schale, das zweite aus der zweiten. Sie liegt näher am Kern.'],
 ['Calcium hat 20 Elektronen. Wie sind sie verteilt?','2 | 8 | 8 | 2','2 | 8 | 10','2 | 18','8 | 8 | 4','Bis zum Calcium fasst auch die dritte Schale 8 Elektronen. Dann beginnt die vierte.'],
 ['Kalium und Natrium haben je 1 Außenelektron. Bei welchem geht es leichter ab?','Bei Kalium, es ist weiter vom Kern entfernt.','Bei Natrium, sein Kern hat weniger Protonen und zieht schwächer.','Bei beiden gleich, denn es ist je ein Elektron.','Bei Natrium, es ist näher am Kern.','Je weiter weg vom Kern, desto schwächer wird ein Elektron festgehalten.']]},
isotop:{l:[
 ['Was haben zwei Isotope desselben Elements gemeinsam?','die Zahl der Protonen','die Zahl der Neutronen','die Masse','die Massenzahl','Gleiche Protonenzahl heißt gleiches Element. Verschieden ist die Zahl der Neutronen.'],
 ['Was bedeutet die 35 in Chlor-35?','Protonen und Neutronen zusammen','Protonen und Elektronen zusammen','nur die Neutronen','nur die Protonen','Die Massenzahl zählt alle Teilchen im Kern.']],m:[
 ['Wie viele Neutronen hat Chlor-37? Chlor hat 17 Protonen.','20','37','17','54','37 − 17 = 20.'],
 ['Im Periodensystem steht bei Chlor 35,5. Gibt es halbe Neutronen?','Nein. 35,5 ist ein Durchschnitt.','Ja. Jedes Chlor-Atom hat 18 ganze und ein halbes.','Nein. Man hat die Masse nur ungenau gemessen.','Ja, aber nur in jedem zweiten Atom.','Es gibt Chlor-35 und Chlor-37. Der Durchschnitt liegt bei 35,5 u.'],
 ['Was ist bei Kohlenstoff-12 und Kohlenstoff-14 verschieden?','die Zahl der Neutronen','die Zahl der Protonen','die Zahl der Elektronen','das Element','Beide haben 6 Protonen. C-12 hat 6 Neutronen, C-14 hat 8.'],
 ['Ein Atom hat 6 Protonen und 8 Neutronen. Wie heißt es?','Kohlenstoff-14','Kohlenstoff-8','Sauerstoff-14','Stickstoff-14','6 Protonen: Das ist Kohlenstoff. 6 + 8 = 14.'],
 ['Ein Atom hat 17 Protonen und 18 Neutronen. Welches ist ein Isotop davon?','17 Protonen, 20 Neutronen','18 Protonen, 18 Neutronen','18 Protonen, 17 Neutronen','16 Protonen, 19 Neutronen','Isotope haben gleich viele Protonen und verschieden viele Neutronen.']],s:[
 ['Kupfer: 69 % Kupfer-63 und 31 % Kupfer-65. Wo liegt die mittlere Atommasse?','bei 63,6 u','bei 64,0 u','bei 64,9 u','bei 128 u','Es gibt mehr leichte Atome. Deshalb liegt der Durchschnitt näher an 63.'],
 ['Lithium hat im Durchschnitt 6,9 u. Es gibt Lithium-6 und Lithium-7. Was folgt daraus?','Lithium-7 kommt viel häufiger vor.','Lithium-6 kommt viel häufiger vor.','Beide kommen gleich oft vor.','Es gibt nur Lithium-7.','6,9 liegt ganz nah an 7. Also gibt es viel mehr schwere Atome.'],
 ['Tritium ist Wasserstoff-3. Wie viele Neutronen hat es?','2','3','1','4','Wasserstoff hat 1 Proton. 3 − 1 = 2.']]},
pse:{l:[
 ['Was haben Elemente gemeinsam, die in einer Hauptgruppe untereinander stehen?','gleich viele Außenelektronen','gleich viele Elektronen insgesamt','gleich viele Schalen','die gleiche Masse','Deshalb verhalten sie sich ähnlich.'],
 ['Natrium hat die Ordnungszahl 11. Was heißt das?','Es hat 11 Protonen.','Es hat 11 Neutronen.','Es hat 11 Außenelektronen.','Es wiegt 11 u.','Die Ordnungszahl ist die Zahl der Protonen.']],m:[
 ['Ein Element steht in Periode 3 und Hauptgruppe VI. Welche Schalen hat es?','2 | 8 | 6','2 | 6','3 | 6','2 | 8 | 8 | 6','Periode 3: drei Schalen. Hauptgruppe VI: sechs Außenelektronen.'],
 ['Woran erkennst du im Periodensystem, wie viele Schalen ein Atom hat?','an der Periode, also der Zeile','an der Hauptgruppe, also der Spalte','an der Atommasse','an der Ordnungszahl','In Periode 3 haben alle Atome drei Schalen.'],
 ['Welches Element hat 2 Schalen und 5 Außenelektronen?','Stickstoff','Phosphor','Sauerstoff','Bor','Periode 2, Hauptgruppe V: Dort steht Stickstoff.'],
 ['Brom steht in Periode 4 und Hauptgruppe VII. Wie viele Außenelektronen hat ein Brom-Atom?','7','4','1','35','Die Nummer der Hauptgruppe zeigt die Zahl der Außenelektronen.'],
 ['Fluor hat die Schalen 2 | 7. Welche Schalen hat das Element direkt darunter?','2 | 8 | 7','2 | 8','2 | 8 | 8','3 | 7','Eine Schale mehr, gleich viele Außenelektronen: Das ist Chlor.']],s:[
 ['Mendelejew beschrieb Elemente, die noch niemand kannte. Wie ging das?','Er kannte die Elemente darüber und darunter.','Er kannte schon die Zahl ihrer Protonen und Elektronen.','Er hatte ihre Masse schon gewogen.','Er hat geraten und Glück gehabt.','Elemente in einer Spalte verhalten sich ähnlich. Protonen und Elektronen waren damals noch gar nicht entdeckt.'],
 ['Tellur ist schwerer als Iod und steht trotzdem davor. Warum stimmt das?','Heute zählt die Zahl der Protonen: Tellur 52, Iod 53.','Mendelejew hat sich verrechnet, und niemand hat es geändert.','Iod hat weniger Außenelektronen als Tellur.','Die Masse von Tellur wurde falsch gemessen.','Das Periodensystem ist nach der Zahl der Protonen geordnet.'],
 ['Radium steht in Periode 7 und Hauptgruppe II. Was weißt du sofort?','Es hat 7 Schalen und 2 Außenelektronen.','Es hat 2 Schalen und 7 Außenelektronen.','Es hat 7 Protonen.','Es ist ein Edelgas.','Die Periode zeigt die Schalen, die Hauptgruppe die Außenelektronen.']]},
familie:{l:[
 ['Zu welcher Familie gehört Natrium?','Alkalimetalle','Halogene','Edelgase','Erdalkalimetalle','Natrium steht in Hauptgruppe I.'],
 ['Welche Elemente reagieren fast nie?','die Edelgase','die Alkalimetalle','die Halogene','die Erdalkalimetalle','Ihre äußerste Schale ist voll.']],m:[
 ['Was entsteht, wenn Natrium mit Wasser reagiert?','Natronlauge und Wasserstoff','Natronlauge und Kohlenstoffdioxid','Kochsalz und Wasserstoff','Salzsäure und Wasserstoff','Der Indikator wird blau: Lauge. Das Gas ploppt an der Flamme: Wasserstoff.'],
 ['Welches Metall reagiert am heftigsten mit Wasser?','Kalium','Natrium','Lithium','alle gleich heftig','Bei Kalium ist das Außenelektron am weitesten vom Kern entfernt.'],
 ['Warum reagiert Neon fast nie?','Seine äußerste Schale ist voll.','Es hat überhaupt keine Außenelektronen.','Es ist ein Gas, und Gase reagieren nicht.','Es hat nur ein Außenelektron.','2 | 8: Die zweite Schale ist mit 8 Elektronen voll.'],
 ['Ein Atom hat die Schalen 2 | 8 | 7. Zu welcher Familie gehört es?','Halogene','Edelgase','Alkalimetalle','Erdalkalimetalle','7 Außenelektronen, eins fehlt bis zur vollen Schale: Das ist Chlor.'],
 ['Natrium und Kalium reagieren ähnlich mit Wasser. Warum?','Beide haben ein Außenelektron.','Beide haben gleich viele Schalen.','Beide haben gleich viele Protonen.','Beide haben eine volle Außenschale.','Sie stehen in Hauptgruppe I. Das eine Außenelektron geht leicht ab.']],s:[
 ['Chlor und Brom reagieren ähnlich. Warum?','Beide haben 7 Außenelektronen.','Beide haben genau ein Außenelektron.','Beide haben gleich viele Schalen.','Beide haben gleich viele Protonen.','Beide stehen in Hauptgruppe VII. Ihnen fehlt ein Elektron bis zur vollen Schale.'],
 ['Calcium reagiert ruhiger mit Wasser als Kalium. Was passt dazu?','Calcium muss zwei Außenelektronen abgeben.','Calcium-Atome sind viel schwerer als Kalium-Atome.','Calcium hat eine volle Außenschale.','Calcium hat weniger Protonen als Kalium.','Calcium: 2 | 8 | 8 | 2. Zwei Elektronen abzugeben kostet mehr Energie.'],
 ['Rubidium steht unter Kalium. Was passiert mit Wasser?','Es reagiert noch heftiger als Kalium.','Es reagiert ruhiger, denn seine Atome sind schwerer.','Es reagiert genauso ruhig wie Lithium.','Es bildet eine Säure.','Von oben nach unten reagieren die Alkalimetalle immer heftiger.']]},
nachweis:{l:[
 ['Welches Gas macht an der Flamme „plopp“?','Wasserstoff','Sauerstoff','Kohlenstoffdioxid','Helium','Das ist die Knallgasprobe.'],
 ['Welche Farbe hat die Flamme bei Natrium?','gelb','violett','ziegelrot','grün','Natrium gelb, Kalium violett, Calcium ziegelrot, Lithium karminrot.']],m:[
 ['Kalkwasser wird trüb. Welches Gas ist das?','Kohlenstoffdioxid','Wasserstoff','Sauerstoff','Chlor','Kohlenstoffdioxid bildet im Kalkwasser festen weißen Kalk.'],
 ['Mit Silbernitrat entsteht ein weißer Niederschlag. Was ist vermutlich gelöst?','Chlorid','Bromid','Natrium','Kalium','Weiß: Chlorid. Hellgelb: Bromid.'],
 ['Wozu braucht man das Cobaltglas?','Es schluckt das störende Gelb von Natrium.','Es schützt die Augen vor dem hellen Licht der Flamme.','Es färbt die Flamme von Kalium violett.','Es zeigt, ob Chlorid gelöst ist.','Schon eine Spur Natrium überstrahlt das Violett von Kalium. Durch das Glas siehst du es.'],
 ['Wie prüfst du, ob ein Gas Kohlenstoffdioxid ist?','Ich leite es in Kalkwasser.','Ich halte es an eine Flamme und warte auf ein Plopp.','Ich gebe Silbernitrat dazu.','Ich gebe Universalindikator dazu.','Kohlenstoffdioxid macht Kalkwasser trüb.'],
 ['Ein Salz färbt die Flamme ziegelrot. Welches Metall ist vermutlich dabei?','Calcium','Natrium','Kalium','Magnesium','Calcium ziegelrot, Natrium gelb, Kalium violett. Magnesium färbt die Flamme nicht.']],s:[
 ['Durch das Cobaltglas violett, mit Silbernitrat hellgelb. Welches Salz ist es?','Kaliumbromid','Kaliumchlorid','Natriumbromid','Natriumchlorid','Violett: Kalium. Hellgelb: Bromid.'],
 ['Ein Rückstand leuchtet gelb. Was darfst du daraus schließen?','Natrium ist dabei. Mehr weiß ich nicht sicher.','Es ist reines Natriumchlorid ohne andere Salze.','Natrium ist dabei, Calcium aber sicher nicht.','Es ist Chlorid gelöst.','Natrium leuchtet so stark, dass schon eine Spur genügt. Andere Metalle können überdeckt sein.'],
 ['Warum gibt man Silbernitrat auch in destilliertes Wasser?','Als Blindprobe: So sieht es ohne Chlorid aus.','Vielleicht ist dort auch Chlorid. Das muss man prüfen.','Um das Silbernitrat für die anderen Gläser zu verdünnen.','Damit alle Gläser gleich voll sind.','Ohne Vergleich weißt du nicht, ob die Trübung vom Chlorid kommt.']]},
ion:{l:[
 ['Was ist ein Ion?','ein geladenes Teilchen aus einem oder mehreren Atomen','ein ungeladenes Teilchen aus einem oder mehreren Atomen','ein Teilchen, das im Atomkern sitzt','ein anderes Wort für Elektron','Es entsteht, wenn ein Atom Elektronen abgibt oder aufnimmt.'],
 ['Ein Natrium-Atom gibt ein Elektron ab. Welche Ladung hat es dann?','1+','1−','0','11+','11 Protonen und 10 Elektronen: Eine Plusladung bleibt übrig.']],m:[
 ['Welche Ladung hat das Ion von Magnesium aus Hauptgruppe II?','2+','2−','1+','6−','Es gibt seine zwei Außenelektronen ab.'],
 ['Wie wird aus einem Chlor-Atom ein Chlorid-Ion?','Es nimmt ein Elektron auf.','Es gibt ein Elektron ab.','Es nimmt ein Proton auf.','Es gibt sieben Elektronen ab.','7 Außenelektronen: Eins fehlt bis zur vollen Schale.'],
 ['Im Mineralwasser ist Natrium und nichts zischt. Warum?','Dort sind Natrium-Ionen, kein Natrium-Metall.','Das Natrium-Metall ist im Wasser ganz fein verteilt.','Es ist einfach zu wenig Natrium-Metall.','Die Kohlensäure verhindert die Reaktion.','Die Ionen haben ihr Außenelektron schon abgegeben. Sie reagieren nicht mehr heftig mit Wasser.'],
 ['Aus einem Natrium-Atom wird ein Natrium-Ion. Was ändert sich?','die Zahl der Elektronen','die Zahl der Protonen','die Zahl der Neutronen','das Element','Der Kern bleibt gleich. Nur ein Elektron ist weg.'],
 ['Sauerstoff hat 6 Außenelektronen. Welche Ladung hat sein Ion?','2−','2+','6−','6+','Zwei Elektronen fehlen bis zur vollen Schale. Nimmt es zwei auf, ist es zweifach negativ geladen.']],s:[
 ['Was haben ein Natrium-Ion und ein Neon-Atom gemeinsam?','die Zahl der Elektronen','die Zahl der Protonen','die Ladung des Atomkerns','die Masse','Beide haben 10 Elektronen: 2 | 8. Die Protonen sind verschieden.'],
 ['Natrium und Chlor reagieren grell und heiß. Wobei wird die meiste Energie frei?','Wenn sich die Ionen zum Gitter ordnen.','Wenn Natrium sein Elektron abgibt.','Wenn das Chlor-Molekül gespalten wird.','Wenn das Natrium schmilzt.','Die anderen drei Schritte kosten Energie.'],
 ['Ein Teilchen hat 16 Protonen und 18 Elektronen. Was ist es?','ein Schwefel-Ion mit der Ladung 2−','ein Argon-Atom','ein Schwefel-Ion mit der Ladung 2+','ein Sauerstoff-Ion mit der Ladung 2−','16 Protonen: Schwefel. Zwei Elektronen zu viel: 2−.']]},
salz:{l:[
 ['Woraus besteht Kochsalz?','aus Natrium-Ionen und Chlorid-Ionen','aus Natrium-Atomen und Chlor-Molekülen','aus einzelnen NaCl-Molekülen','aus Salz-Atomen','Die Ionen bilden ein regelmäßiges Gitter.'],
 ['Was hält die Ionen im Salzkristall zusammen?','die Anziehung zwischen Plus und Minus','die Anziehung zwischen gleichen Ladungen','gemeinsame Elektronen','die Magnetkraft der Ionen','Diese Anziehung heißt Ionenbindung.']],m:[
 ['Warum leitet festes Kochsalz den Strom nicht?','Die Ionen sitzen fest im Gitter.','Ionen entstehen erst, wenn es im Wasser liegt.','Zum Leiten braucht man immer Wasser.','Es enthält nur ungeladene Teilchen.','Erst in Wasser gelöst können die Ionen wandern.'],
 ['Welche Formel hat Magnesiumchlorid? Ionen: Mg²⁺ und Cl⁻','MgCl₂','MgCl','Mg₂Cl','Mg₂Cl₂','Zwei Cl⁻ gleichen ein Mg²⁺ aus.'],
 ['Warum leitet Mineralwasser den Strom?','Darin sind Ionen gelöst, die wandern können.','Jedes Wasser leitet gleich gut, auch destilliertes.','Darin schwimmen freie Elektronen.','Das machen die Bläschen der Kohlensäure.','Destilliertes Wasser enthält praktisch keine Ionen und leitet fast nicht.'],
 ['Welche Formel hat Calciumchlorid? Ionen: Ca²⁺ und Cl⁻','CaCl₂','CaCl','Ca₂Cl','CaCl₃','Zwei Cl⁻ gleichen ein Ca²⁺ aus.'],
 ['Festes Kochsalz leitet nicht. Was musst du tun, damit es leitet?','das Salz in Wasser lösen','mehr Salz nehmen','das Salz fein mahlen','das Salz gut trocknen','Im Wasser lösen sich die Ionen aus dem Gitter und können wandern.']],s:[
 ['Welche Formel hat Aluminiumoxid? Ionen: Al³⁺ und O²⁻','Al₂O₃','AlO','Al₃O₂','AlO₃','Zwei Al³⁺ sind sechs Plus, drei O²⁻ sind sechs Minus.',1],
 ['Welche Formel hat Natriumsulfat? Ionen: Na⁺ und SO₄²⁻','Na₂SO₄','NaSO₄','Na(SO₄)₂','Na₃SO₄','Zwei Na⁺ gleichen ein SO₄²⁻ aus.',2],
 ['Zu welchem Chlorid-Ion gehört ein Natrium-Ion im Salzkristall?','Zu keinem allein. Alle Nachbarn ziehen gleich stark.','Zu dem, das sein Elektron bekommen hat.','Zu dem Chlorid-Ion rechts daneben.','Zu gar keinem, denn Ionen ziehen sich nicht an.','Um jedes Natrium-Ion liegen sechs Chlorid-Ionen. Feste Paare gibt es nicht.'],
 ['Warum zerspringt ein Salzkristall beim Schlag mit dem Hammer?','Gleiche Ladungen rutschen übereinander und stoßen sich ab.','Der Hammer zerquetscht die Ionen, dazwischen entstehen Lücken.','Der Schlag schleudert Elektronen aus dem Kristall.','Das Salz schmilzt kurz.','Verschiebt sich eine Schicht um ein Ion, liegt Plus über Plus und Minus über Minus.',1]]},
neutral:{l:[
 ['Welche Farbe zeigt der Universalindikator in einer neutralen Lösung?','grün','blau','rot','farblos','Blau heißt Lauge, rot heißt Säure, grün heißt neutral.'],
 ['Natronlauge und Salzsäure reagieren miteinander. Wie heißt das?','Neutralisation','Flammenfärbung','Knallgasprobe','Eindampfen','Säure und Lauge werden zu Salz und Wasser.']],m:[
 ['Natronlauge und Salzsäure treffen in genau passender Menge zusammen. Was entsteht?','Kochsalz-Lösung','giftiges Chlorgas','Natrium-Metall und Wasser','eine noch stärkere Säure','Natronlauge + Salzsäure → Natriumchlorid + Wasser. Das Salz bleibt gelöst.'],
 ['Welche zwei Ionen werden bei der Neutralisation zu Wasser?','H⁺ und OH⁻','Na⁺ und Cl⁻','Na⁺ und OH⁻','H⁺ und Cl⁻','H⁺ kommt aus der Säure, OH⁻ aus der Lauge.'],
 ['Was heißt „neutral“ bei einer Lösung?','weder sauer noch alkalisch','ohne gelöste Ionen','ohne Farbe','weder heiß noch kalt','Eine neutrale Kochsalz-Lösung enthält viele Ionen. Der Universalindikator ist grün.'],
 ['Welches Ion enthält jede Lauge?','OH⁻','H⁺','Na⁺','Cl⁻','Das Hydroxid-Ion OH⁻ macht eine Lösung alkalisch. H⁺ macht sie sauer.']],s:[
 ['Die neutrale Lösung leitet den Strom. Warum?','Na⁺ und Cl⁻ können darin wandern.','Es ist noch ein Rest Säure übrig.','Jedes Wasser leitet den Strom.','Darin schwimmen freie Elektronen.','Neutral heißt: weder sauer noch alkalisch. Ionen sind trotzdem da.'],
 ['Du gibst zu viel Salzsäure in die Natronlauge. Was passiert?','Der Indikator wird rot, weil H⁺ übrig bleibt.','Der Indikator wird blau, weil OH⁻ übrig bleibt.','Es bleibt grün, weil beides da ist.','Das Kochsalz färbt die Lösung rot.','Jedes H⁺ braucht ein OH⁻. Sind alle OH⁻ verbraucht, bleibt H⁺ übrig.'],
 ['Aus Natronlauge und Salzsäure ist genau neutrale Lösung geworden. Was ist jetzt im Glas?','Wasser mit Natrium-Ionen und Chlorid-Ionen','reines Wasser ohne Ionen','verdünnte Natronlauge und verdünnte Salzsäure','Natrium-Metall und Chlorgas','H⁺ und OH⁻ sind zu Wasser geworden. Na⁺ und Cl⁻ bleiben übrig.']]},
mol:{l:[
 ['Wie viele Teilchen sind 1 mol?','6,022 · 10²³','6022','eine Milliarde','23','Das ist eine riesige Portion, so wie ein Dutzend 12 Stück sind.'],
 ['Welche Einheit hat die molare Masse?','g/mol','mol','u','g','Sie sagt, wie viel Gramm 1 mol wiegt.']],m:[
 ['Wie viel wiegt 1 mol Wasser? H: 1,0 u, O: 16,0 u','18,0 g','17,0 g','33,0 g','1,0 g','H₂O: zweimal 1 und einmal 16 sind 18.'],
 ['Wie berechnest du die Stoffmenge?','n = m : M','n = M : m','n = m · M','n = m + M','Masse geteilt durch molare Masse.'],
 ['Wie viel Mol sind 36 g Wasser? M = 18,0 g/mol','2 mol','0,5 mol','18 mol','648 mol','36 : 18 = 2.'],
 ['1 mol Natrium und 1 mol Blei: Was ist gleich?','die Zahl der Atome','die Masse','die Größe der Atome','die Zahl der Protonen','1 mol sind immer 6,022 · 10²³ Teilchen. Blei wiegt aber viel mehr.']],s:[
 ['Wie viel Mol sind 117 g Kochsalz? M = 58,5 g/mol','2 mol','0,5 mol','58,5 mol','117 mol','117 : 58,5 = 2.'],
 ['Wie viel wiegen 0,1 mol Kochsalz? M = 58,5 g/mol','5,85 g','585 g','58,4 g','0,0017 g','m = n · M = 0,1 · 58,5 g = 5,85 g.'],
 ['10 g Natrium oder 10 g Kalium: Wo sind mehr Atome drin? Na 23,0 u, K 39,1 u','in 10 g Natrium, denn seine Atome sind leichter','in 10 g Kalium, denn seine Atome sind schwerer','in 10 g Kalium, denn Kalium hat mehr Protonen','in beiden gleich viele, denn beide Portionen wiegen 10 g','Von leichten Atomen braucht man mehr für dieselbe Masse.']]}
};
var KURZ={atom:['Atom-','bau'],schale:['Schalen'],isotop:['Isotope'],pse:['Perioden-','system'],familie:['Familien'],nachweis:['Nach-','weise'],ion:['Ionen'],salz:['Salze'],neutral:['Neutrali-','sation'],mol:['Mol']};
var TH=(window.ATOM_FIT||[]).filter(function(t){return !t[3]||S.profiAn()}),FI=S.saved.fit=S.saved.fit||{},akt='',neu={};
/* ----- Meisterschild ----- */
function schild(){
  var gl={};return S.labor({name:'Meisterschild mit einem Feld für jedes Thema',tisch:false,schritt:function(dt){TH.forEach(function(t){gl[t[0]]=Math.max(0,(gl[t[0]]||0)-dt);if(neu[t[0]]){neu[t[0]]=0;gl[t[0]]=1.4}})},
    mal:function(g,L){var n=TH.length,R=272,r=128,cx=400,cy=312,t=L.t,gold=TH.filter(function(x){return FI[x[0]]===2}).length;D.glow(g,cx,cy,370,'255,150,70',0.10+0.25*gold/n);
      TH.forEach(function(x,i){var a=-Math.PI/2+i*2*Math.PI/n+0.025,b=-Math.PI/2+(i+1)*2*Math.PI/n-0.025,s=FI[x[0]],m=(a+b)/2,q=g.createLinearGradient(cx-R,cy-R,cx+R,cy+R),an=akt===x[0];
        if(s===2){q.addColorStop(0,'#fff1b8');q.addColorStop(0.5,'#ffc93c');q.addColorStop(1,'#b06a10')}else if(s===1){q.addColorStop(0,'#ffffff');q.addColorStop(0.5,'#b8c2d0');q.addColorStop(1,'#5f6b7e')}else if(s===0){q.addColorStop(0,'#46587a');q.addColorStop(1,'#26324a')}else{q.addColorStop(0,'#232d3f');q.addColorStop(1,'#171e2b')}
        g.fillStyle=q;g.beginPath();g.arc(cx,cy,R,a,b);g.arc(cx,cy,r,b,a,true);g.closePath();g.fill();g.strokeStyle=an?'rgba(255,122,60,'+(0.7+0.3*Math.sin(t*5))+')':'rgba(243,239,230,.18)';g.lineWidth=an?7:2;g.stroke();if(gl[x[0]]>0)D.glow(g,cx+Math.cos(m)*200,cy+Math.sin(m)*200,150,s===2?'255,214,107':s===1?'220,230,245':'120,160,220',gl[x[0]]*0.6);
        var z=KURZ[x[0]],X=cx+Math.cos(m)*203,Y=cy+Math.sin(m)*203-(z.length-1)*12+(s?-3:7);z.forEach(function(w,j){D.text(g,w,X,Y+j*24,21,s===2||s===1?'#1a1206':'#f3efe6',{schmuck:1})});if(s)D.text(g,s===2?'sitzt':'fast',X,Y+z.length*24-2,17,s===2||s===1?'#3b2a10':'#ffd66b')});
      var k=g.createRadialGradient(cx-40,cy-50,10,cx,cy,r);k.addColorStop(0,gold===n?'#ffe9a0':'#3a4456');k.addColorStop(1,gold===n?'#c07a18':'#151b27');g.fillStyle=k;g.beginPath();g.arc(cx,cy,r-10,0,7);g.fill();g.strokeStyle='rgba(243,239,230,.3)';g.lineWidth=3;g.stroke();
      D.text(g,gold?gold+' von '+n:'Dein Schild',cx,cy-2,gold?40:30,gold===n?'#2a1a05':'#ffd66b',{schmuck:1});D.text(g,gold?'Themen sitzen':'füllt sich noch',cx,cy+32,20,gold===n?'#2a1a05':'#f3efe6')}});
}
/* ----- eine Frage mit vier Antworten, ein Versuch ----- */
function frage(kopf,q,key,punkte,next){
  var o=S.misch([[q[1],1],[q[2]],[q[3]],[q[4]]]),fertig=false;
  S.panel('<div class="eyebrow">'+kopf+'</div><h2>'+q[0]+'</h2><div class="answers">'+o.map(function(x,i){return '<button class="ans" type="button" data-act="fq" data-i="'+i+'">'+x[0]+'</button>'}).join('')+'</div><button class="btn ghost" type="button" data-act="fw" id="fw">Weiß ich noch nicht</button><p class="fb" id="fb" role="status"></p><button class="btn" type="button" data-act="sweiter" id="sweiter" hidden>Weiter</button>');
  function ende(ok,b){fertig=true;$('fw').hidden=true;[].forEach.call(document.querySelectorAll('.ans'),function(x,i){x.disabled=true;if(o[i][1])x.classList.add('right')});if(ok){S.gut();S.awardK(key,punkte);S.planMsg('Richtig. '+q[5],'ok')}else{S.nein();if(b)b.classList.add('wrong');S.planMsg((b?'Das stimmt nicht. ':'Gut zu wissen. ')+'Richtig ist: '+q[1]+(/[.!?]$/.test(q[1])?' ':'. ')+q[5])}A.sweiter=function(){next(ok)};S.frei()}
  A.fq=function(b){if(fertig)return;var x=o[+b.getAttribute('data-i')];if(!x[1])S.merkFehler(q[0],x[0]);ende(!!x[1],b)};
  A.fw=function(){if(fertig)return;S.merkFehler(q[0],'weiß ich noch nicht');ende(false,null)};
}
// Eine Frage ziehen, die in diesem Thema noch nicht dran war. Erst wenn alle dran waren, geht es von vorn los.
var WAR=S.saved.fitq=S.saved.fitq||{};
function zieh(t,st){
  var l=P[t][st].map(function(q,i){return i}).filter(function(i){var q=P[t][st][i];return !q[6]||(q[6]===1)===!!S.profiAn()}),w=WAR[t+st]=WAR[t+st]||[],f=l.filter(function(i){return w.indexOf(i)<0});
  if(!f.length){var letzte=w[w.length-1];WAR[t+st]=w=[];f=l.filter(function(i){return i!==letzte})}
  var i=f[Math.floor(Math.random()*f.length)];w.push(i);return P[t][st][i];
}
// Wann darf ein Thema noch einmal geprüft werden? Nach einer gelungenen Übungsrunde oder an einem anderen Tag
var ZEIT=S.saved.fitz=S.saved.fitz||{};
function bereit(t){var z=ZEIT[t[0]];return FI[t[0]]==null||(FI[t[0]]<2&&(!z||z.d!==S.today()||z.u))}
/* Normal: zwei mittlere Fragen, bei einem Fehler danach eine leichte. Profi: Die zweite ist schwer. */
function thema(t,nr,von,next){
  akt=t[0];
  frage(t[1]+' · Thema '+nr+' von '+von,zieh(t[0],'m'),'fit-'+t[0]+'-m',20,function(ok){
    var st=ok?(S.profiAn()?'s':'m'):'l';
    frage(t[1]+(ok?S.profiAn()?' · Jetzt schwerer':' · Zweite Frage':' · Noch ein Versuch'),zieh(t[0],st),'fit-'+t[0]+'-'+st+'2',ok?30:10,function(ok2){
      var neuW=ok&&ok2?2:ok||ok2?1:0;FI[t[0]]=Math.max(FI[t[0]]||0,neuW);ZEIT[t[0]]={d:S.today()};neu[t[0]]=1;akt='';S.keep();S.push();S.tone(neuW===2?520:400,neuW===2?1300:600,0.35,'triangle',0.1);
      S.toast(t[1]+': '+['übst du noch','fast','sitzt!'][neuW],2400,1);next()})});
}
function lauf(liste){schild();var i=0;(function weiter(){if(i>=liste.length){ergebnis(true);return}var t=liste[i++];thema(t,i,liste.length,weiter)})()}
// Übungsrunde zu einem Thema: Ab vier Fünfteln richtig darf das Kind das Thema noch einmal prüfen
function ueben(t){S.ueben(t[0],t[1],function(gut,n,falsch){var ok=gut*5>=n*4,ziel=t[2],zahl={};
  // Wohin zurück? Zu dem Baustein, aus dem die meisten falschen Antworten kamen
  (falsch||[]).forEach(function(id){var f=(window.ATOM_TASKS||[]).filter(function(x){return x.id===id})[0],m=f&&window.ATOM_VON(f);if(m&&S.isOpen(m)){zahl[m]=(zahl[m]||0)+1;if(zahl[m]>(zahl[ziel]||0))ziel=m}});
  var name=((window.ATOM_MODS||[]).filter(function(m){return m.id===ziel||m[0]===ziel})[0]||{}).t||'';if(ok){ZEIT[t[0]]={d:(ZEIT[t[0]]||{}).d||'',u:1};S.keep()}schild();
  S.seite({kopf:'Üben · '+t[1],titel:gut+' von '+n+' richtig',html:'<p>'+(ok?'Das reicht. Jetzt kannst du das Thema noch einmal prüfen.':'Spiel am besten den Baustein noch einmal. Dort siehst du, warum es so ist. Oder übe gleich eine neue Runde.')+'</p>'+(ok||!S.isOpen(ziel)?'':'<button class="btn ghost" type="button" data-act="fbau">'+(name?'Zu „'+name+'“':'Zum ganzen Baustein')+'</button>')+(ok?'':'<button class="btn ghost" type="button" data-act="fneu">Neue Runde üben</button>'),knopf:'Zum Ergebnis'},function(){ergebnis(false)});A.fbau=function(){S.oeffne(ziel)};A.fneu=function(){ueben(t)};var zb=document.querySelector('[data-act="fbau"]'),se=document.querySelector('#sweiter');if(zb&&se){zb.classList.remove('ghost');se.classList.add('ghost')}})}
// Meisterfrage: freiwillig, wenn alles sitzt. Eine schwere Frage je Thema
function meisterfrage(){var MF=S.saved.fitm=S.saved.fitm||{},l=TH.filter(function(t){return !MF[t[0]]});if(!l.length){ergebnis(false);return}var t=S.misch(l)[0];schild();akt=t[0];
  frage('Meisterfrage '+(TH.length-l.length+1)+' von '+TH.length+' · '+t[1],zieh(t[0],'s'),'fit-mf-'+t[0],40,function(){MF[t[0]]=1;akt='';S.keep();ergebnis(false)})}
function ergebnis(frisch){
  schild();akt='';var n=TH.length,g=TH.filter(function(t){return FI[t[0]]===2}).length,u=TH.filter(function(t){return FI[t[0]]===0}).length,fehlt=TH.filter(function(t){return FI[t[0]]==null}).length,meister=!fehlt&&!u,gold=meister&&g>=n-2;
  if(!fehlt)S.markDone('fit');if(meister&&frisch){S.fxForge();S.awardK('fit-meister',gold?150:100)}
  var rest=TH.filter(function(t){return FI[t[0]]!==2}),dran=rest.filter(bereit),schwach=rest.slice().sort(function(a,b){return FI[a[0]]-FI[b[0]]})[0],mf=TH.filter(function(t){return !(S.saved.fitm||{})[t[0]]}).length,viel=!fehlt&&u>=4,orange=viel?'fub':dran.length?'fr':rest.length?'fub':'',mfk=meister&&mf&&!S.profiAn()?'<button class="btn'+(rest.length?' ghost':'')+'" type="button" data-act="fmf">Meisterfrage für 40 Extrapunkte ('+(n-mf+1)+' von '+n+')</button>':'';
  S.panel('<div class="eyebrow">Meisterprüfung</div><h2>'+(gold?'Du hast den goldenen Meisterbrief!':meister?'Du hast den Meisterbrief!':fehlt?'Deine Prüfung läuft noch':viel?'Jetzt weißt du, wo du anfängst':'Dein Ergebnis')+'</h2>'+(meister?S.brief(gold?'Goldener Meisterbrief':'Meisterbrief',gold):'')+'<p>'+(gold?'Du kennst Atome, Ionen und Salze. Die Schmiede verneigt sich.':meister?'Kein Thema steht mehr auf „üben“. Golden wird dein Brief, wenn höchstens zwei Themen auf „fast“ stehen.':fehlt?(fehlt===1?'Es fehlt noch ein Thema.':'Es fehlen noch '+fehlt+' Themen.'):viel?'Genau dafür ist diese Prüfung da. Nimm dir heute nur ein Thema vor: <b>'+schwach[1]+'</b>. Es sind fünf Fragen, zu jeder gibt es eine Erklärung. Das nächste Thema hat Zeit.':'Den Meisterbrief bekommst du, wenn kein Thema mehr auf „üben“ steht. Erst üben, dann noch einmal prüfen.')+'</p>'+
    (orange==='fub'?'<button class="btn" type="button" data-act="fub" data-t="'+schwach[0]+'">Üben: '+schwach[1]+'</button>':'')+
    (dran.length?'<button class="btn'+(viel?' ghost':'')+'" type="button" data-act="fr">'+(fehlt?'Weiter prüfen':dran.length===1?dran[0][1]+' noch einmal prüfen':dran.length+' Themen noch einmal prüfen')+'</button>':'')+(rest.length?'':mfk)+
    (viel?'<details class="heftd"><summary>Alle '+n+' Themen zeigen</summary>':'')+'<div class="fitl">'+
    TH.map(function(t){var s=FI[t[0]];return '<div class="fz s'+(s==null?'x':s)+'"><b>'+t[1]+'</b><i>'+(s==null?'offen':['üben','fast','sitzt'][s])+'</i>'+(s===0||s===1?'<button class="btn ghost" type="button" data-act="fub" data-t="'+t[0]+'">Üben</button>':'')+'</div>'}).join('')+'</div>'+(viel?'</details>':'')+(rest.length?mfk:'')+'<button class="btn ghost" type="button" data-act="fh">Zurück zur Übersicht</button>');
  A.fub=function(b){var k=b.getAttribute('data-t');ueben(TH.filter(function(t){return t[0]===k})[0])};A.fr=function(){lauf(dran)};A.fmf=meisterfrage;A.fh=function(){if(!fehlt)S.modDone('fit',gold?3:meister?2:1);else S.hub()};
}
/* ----- Ablauf ----- */
if(TH.some(function(t){return FI[t[0]]!=null})){ergebnis(false);return}
schild();
S.panel('<div class="eyebrow">Meisterprüfung</div><h2>Bist du fit für den Test?</h2><p class="lead">'+TH.length+' Themen, je zwei Fragen. Danach siehst du, was sitzt und was du noch üben kannst.</p><p>Rate nicht. Wenn du etwas nicht weißt, tippe auf „Weiß ich noch nicht“. Dann weißt du am Ende genau, was du üben musst.</p><p class="dim">Es gibt keine Note. Deine Lehrkraft sieht, welche Themen noch wackeln. Dann könnt ihr gezielt üben.</p><button class="btn" type="button" data-act="flos">Prüfung beginnen</button>');
A.flos=function(){lauf(TH)};
};
