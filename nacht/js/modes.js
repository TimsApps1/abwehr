/* Nachtdienst – Nachtdienst-Schicht (Wiederholung) und Quiz-Show für den Beamer */
(function(){
'use strict';
const A = window.ND;
const P = h => `<div class="panel" style="background:var(--paper)">${h}</div>`;

/* ---------- Fragenpool für Schicht und Quiz ---------- */
A.POOL = [
 /* Nacht 2 fehlte im Pool ganz - die erste Station der Reihe kam in keiner
    Wiederholung, keiner Quiz-Show und keiner Notdienst-Minute vor. */
 {l:2, k:'E', q:'Warum braucht ein Test eine Vergleichsgruppe?', o:['Sonst weiß niemand, ob das Mittel gewirkt hat','Damit mehr Leute mitmachen können','Damit der Test länger dauert','Damit es gerechter zugeht'], w:'Ohne Vergleich kann alles Mögliche die Wirkung erklären.'},
 {l:2, k:'E', q:'Beim zweiten Durchgang ist jemand schneller. Was ist die nächstliegende Erklärung?', o:['Er hat beim ersten Mal geübt','Das Armband wirkt','Sein Blut ist dünner geworden','Der Raum war wärmer'], w:'Das heißt Störfaktor: Er erklärt das Ergebnis mit, ohne dass es am Mittel liegt.'},
 {l:2, k:'B', q:'Vier begeisterte Kundenstimmen auf einer Werbeseite beweisen …', o:['… gar nichts','… dass es bei den meisten hilft','… dass es wissenschaftlich geprüft ist','… dass es wenigstens nicht schadet'], w:'Wer unzufrieden war, schreibt dort nichts.'},
 {l:2, k:'E', q:'Was macht einen Test fair?', o:['Beide Gruppen werden gleich behandelt','Die Testgruppe bekommt mehr Zeit','Jeder sucht sich seine Gruppe aus','Nur die Schnellsten machen mit'], w:'Nur ein Unterschied darf übrig bleiben: das Mittel.'},
 {l:3, k:'UF', q:'Wo wird der Wirkstoff aus dem Fiebersaft fast vollständig ins Blut aufgenommen?', o:['Im Dünndarm','Im Magen','In der Mundhöhle','In der Leber'], w:'Die Darmwand ist dünn, der Magen schiebt nur weiter.'},
 {l:3, k:'UF', q:'Welches Organ macht den Wirkstoff unwirksam?', o:['Die Leber','Die Nieren','Das Herz','Der Magen'], w:'Die Leber baut ab, die Nieren scheiden die Reste aus.'},
 {l:3, k:'UF', q:'Warum wirkt ein Fiebersaft nur einige Stunden?', o:['Leber und Nieren räumen ihn weg','Der Magen verdaut ihn','Der Körper gewöhnt sich daran','Man schwitzt ihn wieder aus'], w:'Deshalb fällt die Wirkkurve wieder ab.'},
 {l:4, k:'UF', q:'Welche Arzneiform bringt den Wirkstoff am schnellsten ins Blut?', o:['Die Brausetablette','Die Tablette mit Hülle','Das Zäpfchen','Die Salbe'], w:'Schon gelöst heißt schneller aufgenommen.'},
 {l:4, k:'UF', q:'Warum darf man eine Tablette mit Schutzhülle nicht zerkauen?', o:['Der Magensaft zerstört sonst viel','Sie wirkt sonst viel zu stark','Sie schmeckt dann ziemlich bitter','Sie bleibt sonst im Hals kleben'], w:'Die Hülle soll sich erst im Darm öffnen.'},
 {l:4, k:'UF', q:'Ein Kind erbricht den Saft sofort. Welche Form hilft weiter?', o:['Das Zäpfchen','Noch einmal derselbe Saft','Die Brausetablette','Die Salbe auf der Brust'], w:'Das Zäpfchen geht nicht durch den Magen.'},
 {l:5, k:'UF', q:'Ein Medikament ist in einer Kanne Tee verrührt und nicht mehr zu sehen. Was gilt?', o:['Er ist noch da, nur verdünnt','Er ist beim Rühren vergangen','Er ist zu Wasser geworden','Er liegt unten am Boden'], w:'Wie Zucker im Tee: nicht zu sehen und trotzdem da.'},
 {l:5, k:'UF', q:'Wer nur die halbe Tasse trinkt, bekommt …', o:['… etwa die halbe Menge','… trotzdem die ganze Menge','… überhaupt keinen Wirkstoff','… mehr als die ganze Menge'], w:'Darum mischt man Medikamente nicht in große Mengen.'},
 {l:6, k:'E', q:'Wirkt die doppelte Menge doppelt so schnell?', o:['Nein, höher und länger','Ja, doppelt so schnell','Ja, sogar viermal so schnell','Nein, sie wirkt dann gar nicht'], w:'Auch die doppelte Menge muss erst durch Magen, Darm und Blut.'},
 {l:6, k:'E', q:'Wonach richtet sich die Menge Fiebersaft für ein Kind?', o:['Nach dem Gewicht','Nach dem Alter in Jahren','Nach der Höhe des Fiebers','Nach der Körpergröße'], w:'So steht es im Beipackzettel.'},
 {l:7, k:'UF', q:'Warum macht eine Schmerztablette manchmal Bauchweh?', o:['Dasselbe Schloss sitzt im Magen','Die Tablette kratzt die Wand auf','Man trinkt zu wenig Wasser dazu','Der Magen reagiert allergisch'], w:'Eine Nebenwirkung ist dieselbe Wirkung am falschen Ort.'},
 {l:7, k:'UF', q:'Was macht ein Schmerzmittel bei einer Verletzung?', o:['Es schaltet das Warnsignal ab','Es heilt die Verletzung aus','Es kühlt die verletzte Stelle','Es stärkt den Muskel darum'], w:'Darum ist Weiterspielen riskant.'},
 {l:8, k:'B', q:'Dicke Schwellung nur am Arm nach einem Wespenstich. Was tun?', o:['Kühlen und beobachten','Sofort den Notruf 112','Den Adrenalin-Pen benutzen','Gar nichts weiter machen'], w:'Nur an der Stichstelle ist meist harmlos.'},
 {l:8, k:'B', q:'Atemnot und Ausschlag am ganzen Körper nach einem Stich. Was tun?', o:['112 und Pen benutzen','Die Stelle gut kühlen','Tablette und abwarten','Montag zum Hausarzt'], w:'Alles, was die Atmung oder den ganzen Körper betrifft, ist ein Notfall.'},
 {l:9, k:'B', q:'„Natürlich ist immer harmlos.“ Stimmt das?', o:['Nein, vieles ist giftig','Ja, Natur schadet nicht','Nur bei Pilzen nicht','Nur bei Beeren nicht'], w:'Fingerhut, Tollkirsche, Eibe: alles natürlich, alles giftig.'},
 {l:9, k:'B', q:'Was heißt „Die Dosis macht das Gift“?', o:['Dieselbe Substanz hilft oder schadet','Jedes Gift wirkt tödlich','Medikamente sind stets gefährlich','Gift wirkt nur in kleinen Mengen'], w:'Beim Fingerhut ist der Wirkbereich besonders schmal.'},
 {l:10, k:'E', q:'Was kann Milch mit manchen Wirkstoffen machen?', o:['Sie hält sie im Darm fest','Sie verstärkt die Wirkung','Sie beschleunigt die Aufnahme','Sie verlängert die Wirkung'], w:'Darum Tabletten mit Wasser nehmen.'},
 {l:10, k:'E', q:'Was macht Grapefruitsaft mit manchen Medikamenten?', o:['Er bremst den Abbau','Er schwächt die Wirkung','Er macht sie haltbarer','Er beschleunigt die Aufnahme'], w:'Der Effekt hält noch einen Tag an.'},
 {l:11, k:'UF', q:'Was macht eine Betäubung beim Zahnarzt?', o:['Sie blockiert den Nerv','Sie schaltet das Gehirn aus','Sie härtet den Zahn','Sie tötet die Bakterien'], w:'Alles hinter dieser Stelle wird taub, darum auch die Lippe.'},
 {l:11, k:'UF', q:'Warum wirkt eine Betäubung bei einer Entzündung schlechter?', o:['Im Sauren kommt sie kaum hinein','Die Entzündung baut sie wieder ab','Im Gewebe ist kein Platz mehr','Die Bakterien fressen sie auf'], w:'Sauer heißt hier: der pH-Wert ist niedrig.'},
 {l:12, k:'UF', q:'Wogegen helfen Antibiotika?', o:['Gegen Bakterien','Gegen Viren','Gegen beides','Gegen Erkältung'], w:'Eine Erkältung kommt fast immer von Viren.'},
 {l:12, k:'UF', q:'Wer wird resistent?', o:['Die Bakterien','Der Mensch','Das Antibiotikum','Die Viren'], w:'Der wichtigste Satz dieser Nacht.'},
 {l:12, k:'UF', q:'Warum muss man ein Antibiotikum so lange nehmen wie verordnet?', o:['Sonst überleben die Zähesten','Damit die Packung auch leer wird','Damit es nicht schlecht wird','Damit der Körper sich gewöhnt'], w:'Genau das hast du in der Petrischale gesehen.'},
 {l:13, k:'E', q:'Was beweist eine gute Kundenbewertung über die Wirkung?', o:['Nichts, der Vergleich fehlt','Dass das Mittel wirkt','Dass es sicher ist','Dass es sein Geld wert ist'], w:'Niemand weiß, was ohne das Mittel passiert wäre.'},
 {l:13, k:'E', q:'Was ist ein Placebo?', o:['Ein Mittel ohne Wirkstoff','Ein besonders starkes Mittel','Ein Mittel aus Pflanzen','Ein gefälschtes Medikament'], w:'Es kann das Befinden bessern, heilt aber keine Krankheit.'},
 {l:13, k:'E', q:'Was macht einen Test fair?', o:['Los, Placebo, beide ahnungslos','Möglichst viele Kundenstimmen','Ein bekannter Hersteller','Ein schöner Versuchsaufbau'], w:'Diese drei Regeln hast du selbst gebaut.'},
 {l:14, k:'E', q:'Wie lange bleibt Koffein nach einem Energydrink im Blut?', o:['Viele Stunden lang','Etwa zwanzig Minuten','Etwa eine Stunde','Bis man einschläft'], w:'Auch Stunden später ist noch ein guter Teil davon im Blut.'},
 {l:14, k:'E', q:'Sind Melatonin-Gummis ein geprüftes Medikament?', o:['Nein, nur ein Ergänzungsmittel','Ja, wie jedes Schlafmittel','Ja, weil sie natürlich sind','Ja, in jeder Apotheke'], w:'Für Jugendliche nur nach Rücksprache mit dem Kinderarzt.'},
 {l:15, k:'B', q:'Was ist das größte Risiko bei einer Bestellung ohne Rezept im Internet?', o:['Ein ganz anderer Wirkstoff','Der sehr hohe Preis','Die lange Lieferzeit','Der schlechte Kundendienst'], w:'In gefälschten Pens wurde schon Insulin gefunden.'},
 {l:16, k:'B', q:'Wonach richtet sich, ob ein Mittel frei, nur in der Apotheke oder nur mit Rezept zu bekommen ist?', o:['Nach Nutzen und Risiko','Nach dem Verkaufspreis','Nach dem Hersteller','Nach der Arzneiform'], w:'Je größer das Risiko, desto strenger die Regel.'},
 {l:16, k:'B', q:'Warum muss jedes neue Medikament jahrelang getestet werden?', o:['Ungeprüftes kann schwer schaden','Damit es teurer verkauft wird','Weil die Apotheken das wollen','Damit es länger haltbar bleibt'], w:'Daraus entstand nach dem Contergan-Fall das heutige Arzneimittelrecht.'},
 {l:17, k:'B', q:'Was gehört nicht in die Hausapotheke?', o:['Antibiotika-Reste','Pflaster in Streifen','Fieberthermometer','Wunddesinfektion'], w:'Reste gehören nie in den Schrank.'},
 {l:17, k:'B', q:'Wohin mit abgelaufenen Medikamenten?', o:['In den Restmüll','In die Toilette','In den Ausguss','In den Gelben Sack'], w:'Nie ins Wasser, dort sind die Wirkstoffe kaum zu entfernen.'},
 {l:17, k:'B', q:'Wo steht die Hausapotheke am besten?', o:['Kühl und kindersicher','Im Badezimmerschrank','Im Schrank über dem Herd','Im Handschuhfach im Auto'], w:'Das Bad ist der klassische und schlechteste Ort.'},
 /* Fassung 4: Der Pool war mit 38 Fragen zu duenn - eine 60-Sekunden-Runde
    schafft 15 bis 20, nach zwei Runden kannte ein Kind alles. Jetzt sind es
    rund 110, mindestens sechs je Nacht. Die erste Antwort ist immer die
    richtige, angezeigt wird gemischt. */
 {l:2, k:'UF', q:'Wie heißt die Gruppe, die in einer Studie das Mittel NICHT bekommt?', o:['Vergleichsgruppe','Testgruppe','Kontrollprobe','Blindgruppe'], w:'Sie bekommt ein gleich aussehendes Mittel ohne Wirkstoff.'},
 {l:2, k:'B', q:'„Über 40.000 zufriedene Kunden" steht auf einer Werbeseite. Was folgt daraus?', o:['Nichts über die Wirkung','Dass es bei vielen wirkt','Dass es geprüft ist','Dass es ungefährlich ist'], w:'Verkaufszahlen sagen nichts darüber, ob etwas wirkt.'},
 {l:2, k:'E', q:'Wer entscheidet in einem fairen Test, wer in welche Gruppe kommt?', o:['Das Los','Die Teilnehmer selbst','Der Hersteller','Der schnellste Anmelder'], w:'Wer sich selbst meldet, ist meist schon motivierter.'},

 {l:3, k:'UF', q:'Welches Blutgefäß bringt das Blut vom Darm zur Leber?', o:['Die Pfortader','Die Hauptschlagader','Die Halsvene','Der Lymphgang'], w:'Deshalb kommt alles aus dem Darm zuerst an der Leber vorbei.'},
 {l:3, k:'E', q:'Warum ist das Fieber vier Stunden nach dem Saft wieder da?', o:['Es ist kaum noch Wirkstoff im Blut','Der Saft war kaputt','Das Kind hat zu wenig getrunken','Der Körper hat sich gewöhnt'], w:'Jede Wirkkurve fällt wieder ab. Das ist keine Panne.'},
 {l:3, k:'UF', q:'Was macht die Niere mit dem Wirkstoff?', o:['Sie filtert die Reste ins Urin','Sie baut ihn ab','Sie speichert ihn','Sie pumpt ihn weiter'], w:'Abbauen ist Sache der Leber, ausscheiden Sache der Niere.'},
 {l:3, k:'E', q:'Warum kommt beim Zäpfchen etwas mehr Wirkstoff im Blut an als beim Saft?', o:['Ein Teil geht an der Leber vorbei','Der Enddarm nimmt mehr auf','Zäpfchen enthalten mehr Wirkstoff','Es wirkt direkt am Darm'], w:'Gleich viel drin, aber ein anderer Weg.'},
 {l:3, k:'UF', q:'Wo im Körper wird fast nichts aufgenommen?', o:['Im Magen','Im Dünndarm','Im Enddarm','In der Mundschleimhaut'], w:'Der Magen löst auf und schiebt weiter.'},

 {l:4, k:'E', q:'Warum steigt die Kurve bei einer Brausetablette früher als bei einer Tablette?', o:['Der Wirkstoff ist schon gelöst','Es ist mehr Wirkstoff drin','Die Kohlensäure drückt ihn durch','Sie wird im Mund aufgenommen'], w:'Was schon gelöst ist, muss sich im Magen nicht erst auflösen.'},
 {l:4, k:'B', q:'Jemand will für eine Behandlung über eine Woche immer die schnellste Form. Was sagst du?', o:['Schnell hilft hier wenig, gleichmäßig ist wichtiger','Richtig, schnell ist immer besser','Egal, am Ende ist es dasselbe','Dann besser gleich eine Spritze'], w:'Der Vorteil einer Form hängt davon ab, was man erreichen will.'},
 {l:4, k:'UF', q:'Wofür ist eine Salbe gedacht?', o:['Für die Wirkung an einer Stelle der Haut','Für eine besonders schnelle Wirkung','Für Kinder, die nichts schlucken','Für die Wirkung im ganzen Körper'], w:'Sie bleibt im Wesentlichen dort, wo sie aufgetragen wird.'},
 {l:4, k:'UF', q:'Was macht die Schutzhülle einer Tablette?', o:['Sie löst sich erst im Darm','Sie macht die Wirkung stärker','Sie verlängert die Haltbarkeit','Sie verdeckt den Geschmack'], w:'So übersteht der Wirkstoff die Magensäure.'},

 {l:5, k:'E', q:'Ein Medikament wird in eine große Kanne Tee gerührt. Was ist das Problem?', o:['Wer nicht alles trinkt, bekommt zu wenig','Der Wirkstoff löst sich nicht','Der Tee zerstört den Wirkstoff','Es schmeckt zu bitter'], w:'Darum rührt man Medikamente nur in kleine Mengen.'},
 {l:5, k:'UF', q:'Was bedeutet „verdünnt"?', o:['Derselbe Stoff auf mehr Flüssigkeit verteilt','Der Stoff ist weniger geworden','Der Stoff ist unwirksam geworden','Der Stoff hat sich verändert'], w:'Verteilt ist nicht verschwunden.'},
 {l:5, k:'B', q:'Ein Vater will den Saft in Cola mischen, damit das Kind ihn trinkt. Was sagst du?', o:['Kleine Menge, und vorher im Beipackzettel nachsehen','Auf keinen Fall, nur Wasser ist erlaubt','Kein Problem, Hauptsache er nimmt es','Dann lieber die doppelte Menge'], w:'Was zusammen geht, steht im Zettel. Und was im Glas bleibt, fehlt.'},
 {l:5, k:'E', q:'Wie merkt man, dass ein gelöster Stoff noch da ist, obwohl man ihn nicht sieht?', o:['Man kann ihn schmecken oder messen','Gar nicht','Er setzt sich unten ab','Die Flüssigkeit wird dicker'], w:'Zucker im Tee sieht man auch nicht mehr.'},
 {l:5, k:'UF', q:'Warum steht auf manchen Säften „vor Gebrauch schütteln"?', o:['Der Wirkstoff setzt sich unten ab','Damit er kälter wird','Damit er besser schmeckt','Damit sich Luftblasen lösen'], w:'Ohne Schütteln bekommt der Erste zu wenig und der Letzte zu viel.'},

 {l:6, k:'UF', q:'Was ist der Wirkbereich?', o:['Der Bereich, in dem es hilft, ohne zu schaden','Die Zeit bis zur ersten Wirkung','Der Ort im Körper, wo es wirkt','Die Menge in einer Tablette'], w:'Darüber wird es gefährlich, darunter passiert nichts.'},
 {l:6, k:'E', q:'Wirkt die doppelte Menge doppelt so schnell?', o:['Nein, die Kurve steigt höher, nicht früher','Ja, ungefähr doppelt so schnell','Ja, aber nur bei Kindern','Nein, sie wirkt dann gar nicht'], w:'Der Weg durch Magen und Darm wird davon nicht kürzer.'},
 {l:6, k:'UF', q:'Wonach richtet sich die Menge bei Kindern?', o:['Nach dem Körpergewicht','Nach dem Alter','Nach der Körpergröße','Nach der Schwere der Beschwerden'], w:'Darum steht im Zettel eine Zahl pro Kilogramm.'},
 {l:6, k:'B', q:'„Bisher ist ja nie etwas passiert" – wie beurteilst du das als Begründung für mehr?', o:['Kein Gefühl heißt nicht kein Risiko','Stimmt, dann ist es verträglich','Stimmt, jeder Körper ist anders','Falsch, es passiert immer etwas'], w:'Magen und Nieren melden sich spät.'},
 {l:6, k:'UF', q:'Warum steht im Beipackzettel ein Mindestabstand zwischen zwei Gaben?', o:['Damit sich die Mengen nicht aufaddieren','Damit der Magen sich erholt','Damit es nicht so teuer wird','Damit man es nicht vergisst'], w:'Zu dicht hintereinander schiebt die Kurve in den roten Bereich.'},

 {l:7, k:'UF', q:'Wie heißt die Stelle an der Zelle, in die ein Wirkstoff passt?', o:['Rezeptor','Wirkort','Pfortader','Zellkern'], w:'Schlüssel und Schloss: nur was passt, löst etwas aus.'},
 {l:7, k:'E', q:'Warum hat eine Schmerztablette Nebenwirkungen im Magen?', o:['Dort gibt es dasselbe Schloss','Sie ätzt die Magenwand an','Sie bleibt im Magen liegen','Der Magen baut sie ab'], w:'Der Wirkstoff fährt überallhin, nicht nur zum Schmerz.'},
 {l:7, k:'UF', q:'Woher weiß eine Tablette, wo sie wirken soll?', o:['Gar nicht – sie wirkt dort, wo ihr Schloss ist','Sie folgt dem Schmerz','Der Körper lenkt sie hin','Über die Nerven'], w:'Das Blut bringt sie überallhin.'},
 {l:7, k:'B', q:'Jemand nimmt vorsorglich eine Schmerztablette vor dem Sport. Wie beurteilst du das?', o:['Schlecht: Der Schmerz ist ein Warnsignal','Gut, dann hält er länger durch','Egal, es schadet nicht','Gut, aber nur vor einem Wettkampf'], w:'Wer die Warnung ausschaltet, merkt die Verletzung zu spät.'},
 {l:7, k:'UF', q:'Was ist eine Nebenwirkung?', o:['Eine Wirkung, die man nicht haben will','Eine Wirkung, die zu spät kommt','Eine zu schwache Wirkung','Eine Wirkung bei anderen Menschen'], w:'Sie entsteht dort, wo dasselbe Schloss sitzt.'},

 {l:8, k:'UF', q:'Welcher Stoff macht bei einer Allergie Schwellung und Juckreiz?', o:['Histamin','Adrenalin','Insulin','Koffein'], w:'Er macht die Blutgefäße weit.'},
 {l:8, k:'E', q:'Wie hilft eine Allergietablette?', o:['Sie besetzt das Schloss, in das sonst Histamin passt','Sie zerlegt das Histamin','Sie kühlt die Haut','Sie beschleunigt den Abbau'], w:'Dasselbe Modell wie bei der Schmerztablette.'},
 {l:8, k:'B', q:'Nach dem Adrenalin-Pen geht es der Person sofort besser. Was tust du?', o:['Trotzdem 112 rufen','Abwarten und beobachten','Eine Allergietablette nachgeben','Zum Hausarzt schicken'], w:'Die Wirkung lässt nach, die Reaktion kann zurückkommen.'},
 {l:8, k:'UF', q:'Welche Nummer wählt man bei Atemnot nach einem Stich?', o:['112','116 117','0228 19240','110'], w:'Atemnot ist Lebensgefahr, das ist der Notruf.'},
 {l:8, k:'B', q:'Leichte Rötung um den Stich, sonst geht es gut. Was ist richtig?', o:['Kühlen und beobachten','Sofort 112','Adrenalin-Pen geben','Antibiotikum besorgen'], w:'Nicht jede Rötung ist ein Notfall.'},

 {l:9, k:'B', q:'„Ganz natürlich" steht auf einer Packung. Was heißt das für das Risiko?', o:['Gar nichts','Dass es harmlos ist','Dass es schwächer wirkt','Dass es besser verträglich ist'], w:'Fingerhut ist natürlich und trotzdem hochgiftig.'},
 {l:9, k:'E', q:'Warum macht man aus Fingerhutblättern keinen Tee?', o:['In jedem Blatt steckt anders viel','Der Wirkstoff löst sich nicht','Tee zerstört den Wirkstoff','Der Geschmack ist zu bitter'], w:'Bei einem schmalen Wirkbereich ist das lebensgefährlich.'},
 {l:9, k:'UF', q:'Was bedeutet ein schmaler Wirkbereich?', o:['Zwischen Wirkung und Schaden liegt wenig','Der Stoff wirkt nur kurz','Er wirkt nur an einer Stelle','Er wirkt nur bei wenigen Menschen'], w:'Darum muss die Menge genau abgemessen werden.'},
 {l:9, k:'UF', q:'Welche Nummer ruft man bei Verdacht auf eine Vergiftung?', o:['0228 19240','112','116 117','Die Apotheke'], w:'Der Giftnotruf. Bei Lebensgefahr zuerst die 112.'},
 {l:9, k:'B', q:'Ein Kind hat an einer unbekannten Pflanze geknabbert. Was ist falsch?', o:['Erbrechen auslösen','Den Giftnotruf anrufen','Reste der Pflanze aufheben','Den Mund ausspülen lassen'], w:'Erbrechen kann mehr schaden als nützen. Das entscheidet der Giftnotruf.'},

 {l:10, k:'UF', q:'Was macht Milch mit manchen Antibiotika?', o:['Sie bindet sie im Darm','Sie zerstört sie im Magen','Sie beschleunigt die Aufnahme','Sie bremst den Abbau'], w:'Gebunden heißt: Es kommt gar nicht erst ins Blut.'},
 {l:10, k:'E', q:'Warum ist Grapefruitsaft bei manchen Mitteln gefährlich?', o:['Er bremst den Abbau in der Leber','Er zerstört den Wirkstoff','Er beschleunigt die Aufnahme','Er macht den Magen sauer'], w:'Dann bleibt zu viel zu lange im Blut.'},
 {l:10, k:'B', q:'Reicht die Auskunft „Nehmen Sie alles mit Wasser"?', o:['Als Faustregel ja, als Auskunft zu wenig','Ja, das ist immer richtig','Nein, das ist meistens falsch','Nein, Tee ist genauso gut'], w:'Manche Mittel haben eigene Regeln, und die stehen im Zettel.'},
 {l:10, k:'E', q:'Ein Mittel wirkt bei jemandem gar nicht. Woran kann das liegen?', o:['Er nimmt es mit dem falschen Getränk','Die Tablette war zu alt','Er ist zu groß','Er nimmt es zu spät am Tag'], w:'Was im Glas ist, entscheidet mit.'},
 {l:10, k:'UF', q:'Wo steht, womit man ein Medikament einnehmen darf?', o:['Im Beipackzettel','Auf der Rückseite der Packung','Im Internet','Das weiß nur der Arzt'], w:'Dort steht es unter „Art der Anwendung".'},

 {l:11, k:'UF', q:'Was macht eine Betäubung am Nerv?', o:['Sie unterbricht die Weiterleitung','Sie heilt den Zahn','Sie tötet den Nerv ab','Sie kühlt das Gewebe'], w:'Das Signal kommt oben nicht mehr an.'},
 {l:11, k:'E', q:'Warum wirkt eine Betäubung bei einer Entzündung schlechter?', o:['Im sauren Gewebe kommt sie kaum in den Nerv','Die Entzündung baut sie ab','Es ist zu wenig Platz','Die Bakterien verbrauchen sie'], w:'Sie ist da, kommt aber nicht ans Ziel.'},
 {l:11, k:'B', q:'Dicke Backe am Samstagabend. Bis Montag warten?', o:['Nein, das gehört heute angesehen','Ja, mit Schmerzmittel geht das','Ja, Zähne warten immer','Nur wenn es pocht, sofort'], w:'Eine Schwellung kann sich schnell ausbreiten.'},
 {l:11, k:'UF', q:'Was macht ein Schmerzmittel bei Zahnschmerzen NICHT?', o:['Den Zahn heilen','Den Schmerz dämpfen','Die Entzündung bremsen','Die Nacht erträglicher machen'], w:'Es nimmt das Zeichen weg, nicht die Ursache.'},
 {l:11, k:'E', q:'Der Zahnarzt spritzt weiter weg vom entzündeten Zahn. Warum?', o:['Dort ist das Gewebe nicht sauer','Dort tut es weniger weh','Dort ist mehr Platz','Dort liegt der Nerv näher'], w:'Die Betäubung wirkt dann wieder normal.'},

 {l:12, k:'UF', q:'Gegen was hilft ein Antibiotikum?', o:['Gegen Bakterien','Gegen Viren','Gegen beides','Gegen Fieber'], w:'Gegen eine Erkältung durch Viren hilft es gar nicht.'},
 {l:12, k:'UF', q:'Was heißt „resistent"?', o:['Die Bakterien halten das Mittel aus','Der Mensch verträgt das Mittel nicht','Das Mittel ist abgelaufen','Der Körper hat sich gewöhnt'], w:'Resistent werden die Bakterien, nicht der Mensch.'},
 {l:12, k:'E', q:'Warum ist frühes Absetzen gefährlich?', o:['Die widerstandsfähigen bleiben übrig und vermehren sich','Das Mittel wirkt dann rückwärts','Der Körper gewöhnt sich daran','Die Bakterien werden größer'], w:'Beim nächsten Mal hilft dasselbe Mittel dann nicht mehr.'},
 {l:12, k:'B', q:'Eine halbe Packung Antibiotikum ist übrig. Was tust du damit?', o:['Zur Entsorgung geben','Für den nächsten Infekt aufheben','In die Toilette werfen','Einem Freund geben'], w:'Übrig bleiben sollte eigentlich nichts.'},
 {l:12, k:'E', q:'Nach drei Tagen fühlt man sich gesund. Warum weiterbehandeln?', o:['Die widerstandsfähigen leben noch','Damit die Packung leer wird','Damit es nicht zurückkommt wie bei einer Erkältung','Weil es der Arzt so aufgeschrieben hat'], w:'Erst wenn es nur noch wenige sind, schafft die Abwehr den Rest.'},

 {l:13, k:'UF', q:'Was ist ein Scheinmedikament?', o:['Eine Pille ohne Wirkstoff','Eine zu schwache Dosis','Ein gefälschtes Medikament','Ein Mittel ohne Zulassung'], w:'Auch Placebo genannt. Es sieht aus wie das echte.'},
 {l:13, k:'E', q:'Was ist ein Blindversuch?', o:['Niemand weiß bis zum Schluss, wer was bekommt','Die Teilnehmer sehen nichts','Der Arzt kennt das Mittel nicht','Die Ergebnisse werden nicht gezeigt'], w:'Wer Bescheid weiß, bewertet unbewusst anders.'},
 {l:13, k:'E', q:'Warum reichen zwanzig Teilnehmer nicht?', o:['Bei wenigen kann der Unterschied Zufall sein','Zwanzig sind zu teuer','Dann dauert es zu lange','Dann fehlt die Vergleichsgruppe'], w:'Je kleiner die Gruppe, desto stärker schwankt das Ergebnis.'},
 {l:13, k:'B', q:'Eine Zuckerpille macht Leute wacher. Was heißt das?', o:['Die Erwartung wirkt aufs Befinden','Zucker hilft gegen Müdigkeit','Die Leute lügen','Die Messung war falsch'], w:'Aufs Befinden ja – eine Krankheit heilt das nicht.'},
 {l:13, k:'UF', q:'Wer gehört in die Testgruppe?', o:['Wen das Los dorthin schickt','Wer sich freiwillig meldet','Wer am kränksten ist','Wer am jüngsten ist'], w:'Sonst sind die Gruppen von Anfang an verschieden.'},

 {l:14, k:'UF', q:'Wie lange hält Koffein ungefähr an?', o:['Stundenlang, oft bis in die Nacht','Etwa eine halbe Stunde','Etwa zwei Stunden','Bis zur nächsten Mahlzeit'], w:'Nach rund fünf Stunden ist erst die Hälfte weg.'},
 {l:14, k:'B', q:'Ein 14-Jähriger kann nicht einschlafen und will Melatonin-Gummis. Was zuerst?', o:['Nach der Ursache suchen','Die Gummis geben','Ein Schlafmittel empfehlen','Zum Arzt schicken'], w:'Erst die Ursache, dann das Mittel – hier sind es die Energydrinks.'},
 {l:14, k:'E', q:'Woran erkennst du auf einer Seite ein Nahrungsergänzungsmittel?', o:['Es steht klein auf der Packung','Am Preis','Am Wort „natürlich"','An den Kundenbewertungen'], w:'Es muss keine Wirkung nachweisen.'},
 {l:14, k:'UF', q:'Was hält außer Koffein noch wach?', o:['Helles Bildschirmlicht am Abend','Ein kühles Zimmer','Ein warmes Bad','Lesen im Bett'], w:'Licht sagt dem Körper: Es ist noch Tag.'},
 {l:14, k:'B', q:'Was hilft am ehesten gegen Einschlafprobleme?', o:['Abends keine Energydrinks mehr','Ein Mittel aus dem Internet','Später ins Bett gehen','Mehr Sport am späten Abend'], w:'Die Ursache weglassen wirkt besser als jedes Mittel dagegen.'},

 {l:15, k:'E', q:'Welches Zeichen spricht am stärksten gegen einen seriösen Shop?', o:['Kein Impressum und keine Adresse','Günstige Preise','Versand aus dem Ausland','Wenig Auswahl'], w:'Wer nicht sagt, wer er ist, ist nicht greifbar.'},
 {l:15, k:'UF', q:'Was bedeutet „rezeptpflichtig"?', o:['Es gibt es nur mit Rezept vom Arzt','Es ist besonders teuer','Es ist besonders stark','Es ist nur für Erwachsene'], w:'Wer es ohne Rezept anbietet, hält sich nicht an das Gesetz.'},
 {l:15, k:'B', q:'Ein Mittel im Netz verspricht „wirkt sofort gegen alles". Was heißt das?', o:['Ein klares Warnzeichen','Dass es breit wirkt','Dass es gut getestet ist','Dass es teuer ist'], w:'Kein geprüftes Medikament wirbt so.'},
 {l:15, k:'E', q:'Warum ist eine Fälschung gefährlich, auch wenn sie echt aussieht?', o:['Niemand weiß, was wirklich drin ist','Sie ist immer zu schwach','Sie ist immer zu stark','Sie ist meistens abgelaufen'], w:'Zu wenig, zu viel oder ein ganz anderer Stoff – alles kommt vor.'},
 {l:15, k:'UF', q:'Woran erkennt man eine echte Versandapotheke?', o:['Am Sicherheitslogo und am Impressum','An den Bewertungen','Am günstigen Preis','An der schönen Seite'], w:'Das Logo führt auf die Liste der zugelassenen Apotheken.'},

 {l:16, k:'UF', q:'Was heißt „apothekenpflichtig"?', o:['Nur in der Apotheke, aber ohne Rezept','Nur mit Rezept','Nur für Erwachsene','Nur auf Vorbestellung'], w:'Die Stufe dazwischen: Beratung ja, Arzttermin nein.'},
 {l:16, k:'B', q:'Wonach entscheidet die Behörde über die Stufe eines Mittels?', o:['Nutzen gegen Risiko','Nach dem Preis','Nach der Nachfrage','Nach der Meinung der Hersteller'], w:'Je größer das Risiko, desto enger die Stufe.'},
 {l:16, k:'E', q:'Warum fallen manche Nebenwirkungen erst nach der Zulassung auf?', o:['Sehr seltene zeigen sich erst bei Millionen','Die Studien waren schlecht','Der Hersteller verschweigt sie','Die Menschen ändern sich'], w:'Darum wird auch nach der Zulassung weiter gesammelt.'},
 {l:16, k:'UF', q:'Woraus ist das heutige Arzneimittelrecht entstanden?', o:['Aus dem Contergan-Skandal','Aus dem Ersten Weltkrieg','Aus der Pockenimpfung','Aus einem Gerichtsurteil über Werbung'], w:'Seitdem muss jedes Mittel in Stufen geprüft werden.'},
 {l:16, k:'B', q:'Ein Kunde schimpft über die Rezeptpflicht. Was ist die beste Antwort?', o:['Den Ärger annehmen, den Grund erklären, einen Weg anbieten','Auf die Vorschriften verweisen','Auf das Internet verweisen','Erklären, dass Ärzte es besser wissen'], w:'Erklären statt abwimmeln – und einen nächsten Schritt nennen.'},

 {l:17, k:'UF', q:'Welche drei Fragen stellt man an jede Packung im Schrank?', o:['Wofür, wie viel, bis wann haltbar','Wie teuer, wie alt, wie stark','Wer hat es gekauft, wofür, wie oft','Wo gekauft, wie gelagert, wie teuer'], w:'Fehlt eine Antwort, fliegt die Packung raus.'},
 {l:17, k:'E', q:'Warum gehört die Hausapotheke nicht ins Badezimmer?', o:['Dort ist es warm und feucht','Dort ist zu wenig Platz','Dort kommen Kinder leicht heran','Dort ist es zu dunkel'], w:'Wärme und Feuchtigkeit setzen Wirkstoffen zu.'},
 {l:17, k:'B', q:'Wohin mit abgelaufenen Tabletten?', o:['Restmüll oder Sammelstelle','In die Toilette','In den Ausguss','In den Gelben Sack'], w:'Im Wasser sind Wirkstoffe kaum wieder zu entfernen.'},
 {l:17, k:'B', q:'Das verschriebene Herzmittel der Großmutter – gehört es in den Familienschrank?', o:['Nein, es gehört zu einer Person','Ja, falls jemand es braucht','Ja, solange es haltbar ist','Nur wenn sie zustimmt'], w:'Verschriebene Mittel sind auf einen Menschen zugeschnitten.'},
 {l:17, k:'UF', q:'Was gehört in jede Hausapotheke?', o:['Pflaster, Kompressen, Fieberthermometer','Antibiotika für den Notfall','Ein Schmerzmittel für jeden','Nahrungsergänzungsmittel'], w:'Das Erste, was man sucht – und es hält lange.'}
];

/* ===================== Nachtdienst-Schicht ===================== */
A.room({
  id:'schicht', no:31, lesson:'alle', name:'Nachtdienst-Schicht', q:'Gemischte Fälle aus allen Stationen',
  code:'5603', free:true,
  /* Der Kompetenzbereich kommt aus der gezogenen Frage, nicht pauschal.
       Vorher waren alle zwanzig Punkte als Fachwissen verbucht. */
  tasks:Array.from({length:10},(_,i)=>({id:'q'+i, max:2, k:'', t:'Wiederholung, Frage '+(i+1)})),
  setup(S){
    const open = A.rooms.filter(r=>A.store.rooms[r.id]?.stars>0 && typeof r.lesson==='number').map(r=>r.lesson);
    const pool = open.length>=2 ? A.POOL.filter(q=>open.includes(q.l)) : A.POOL;
    S.fragen = A.shuffle(pool.length>=10?pool:A.POOL).slice(0,10);
    /* Eine eigene Aufgabenliste je Sitzung. Vorher wurde S.def.tasks selbst
       ueberschrieben, dadurch standen im Lernfortschritt die Bezeichnungen
       der zuletzt gezogenen Fragen - auch bei alten Ergebnissen. */
    /* Das Raumobjekt wird nicht angefasst. Vorher bekam es die Bezeichnungen
       der zuletzt gezogenen Fragen - auf dem Lehrergeraet, das die Schicht nie
       gespielt hat, blieben dagegen 'Frage 1..10' und pauschal k:'UF' stehen. */
    const eigene = S.def.tasks.map(t => ({...t}));
    S.fragen.forEach((f,i)=>{ const t=eigene[i]; if(t && f.k){ t.k=f.k; t.t='Nacht '+f.l+': '+f.q.slice(0,42); } });
    S.def = Object.create(S.def);
    S.def.tasks = eigene;
    S.def.parts = S.def.parts.map(p => Object.assign(Object.create(p), {tasks: p.tasks.map(pt => eigene.find(e=>e.id===pt.id) || pt)}));
    S.part = S.def.parts.find(p => p.no === S.part.no) || S.def.parts[0];
    S.steps = S.part.steps;
    S.nr = 0; S.right = 0;
  },
  steps:[
  { title:'Die Schicht beginnt', render(S, el){
    S.stage.innerHTML = P(`<h2 style="margin:0">Zehn Fälle, eine Schicht</h2>
      <p>Gemischte Fragen aus den Stationen, die du schon geschafft hast. Jede Frage gibt bis zu zwei Punkte: zwei beim ersten Versuch, einen beim zweiten.</p>
      <p class="small muted">Gut geeignet als Wiederholung vor einer Klassenarbeit.</p>`);
    el.innerHTML = `<p>Bereit für den Dienst?</p><p class="small muted">Du kannst die Schicht beliebig oft wiederholen, die Fragen werden jedes Mal neu gemischt.</p>`;
  }},
  { title:'Die Fälle', render(S, el){
    const run = () => {
      if(S.nr >= S.fragen.length){
        el.innerHTML = `<div class="fb ok"><b>Schicht geschafft.</b> ${S.right} von ${S.fragen.length} Fragen auf Anhieb richtig.</div>`;
        S.stage.innerHTML = P(`<h2 style="margin:0">Dienstschluss</h2><div class="kpi">
          <div><b>${S.right}</b><span class="small">auf Anhieb richtig</span></div>
          <div><b>${S.points()}</b><span class="small">von ${S.max()} Punkten</span></div></div>`);
        S.lockNext(false); return;
      }
      const f = S.fragen[S.nr];
      /* Frage und Antworten stehen zusammen. Vorher lagen 600 Pixel leere
         Flaeche dazwischen, weil die Frage oben auf der Buehne stand. */
      S.stage.innerHTML = P(`<div class="schichtstand">
          <div class="kpi"><div><b>${S.nr}</b><span class="small">von ${S.fragen.length} erledigt</span></div>
          <div><b>${S.right}</b><span class="small">auf Anhieb richtig</span></div>
          <div><b>${S.points()}</b><span class="small">Punkte</span></div></div>
          <div class="fortschritt">${S.fragen.map((_,i)=>`<i class="${i<S.nr?'done':i===S.nr?'now':''}"></i>`).join('')}</div>
          <p class="small muted" style="margin:10px 0 0">Fall ${S.nr+1} von ${S.fragen.length} · aus Nacht ${f.l}</p></div>`);
      el.innerHTML = '';
      A.choice(S, el, {id:'q'+S.nr, q:`<b>${A.esc(f.q)}</b>`, opts: f.o.map((t,i)=>({t:A.esc(t), ok:i===0, fb:i===0?f.w:'Noch nicht.'})),
        onDone:(tries)=>{ if(tries===1) S.right++;
          setTimeout(()=>{ S.nr++; run(); }, 1400); }});
    };
    S.lockNext(true); run();
  }},
  A.finishStep()]
});

/* ===================== Quiz-Show für den Beamer ===================== */
A.Quiz = {
  open(){
    window.scrollTo(0,0);
    const st = A.store;
    st.quiz ??= {teams:['Team 1','Team 2','Team 3'], scores:[0,0,0], lessons:[]};
    A.app().innerHTML = `
      <header class="top"><button class="btn ghost sm" id="qBack">‹ Apotheke</button><span class="title">Quiz-Show</span></header>
      <div class="wrap">
        <h1>Quiz-Show für den Beamer</h1>
        <p class="lead" style="color:#cdd5e6;max-width:40em">Eine Frage groß an der Wand, ein Countdown, die Klasse antwortet in Teams mit Buchstabenkarten oder Handzeichen. Du tippst nur, wer richtig lag. Kein Gerät für die Kinder nötig.</p>
        <div class="panel" style="margin-top:16px">
          <h3>1. Teams</h3>
          <div id="qTeams"></div>
          <button class="btn ghost sm" id="qAdd">Team hinzufügen</button>
          <h3 style="margin-top:18px">2. Welche Stunden?</h3>
          <p class="small muted" style="margin-top:0">Nichts auswählen heißt: alle Stunden.</p>
          <div class="opts" id="qLess"></div>
          <h3 style="margin-top:18px">3. Länge</h3>
          <div class="opts" id="qLen"></div>
          <div class="nav"><span></span><button class="btn" id="qGo">Quiz starten</button></div>
        </div>
        <p class="small" style="color:var(--dim);margin-top:14px">Tipp: Lass jedes Team vier Karten mit A, B, C und D malen. Auf „Jetzt!“ halten alle gleichzeitig hoch. So antwortet die ganze Klasse, nicht nur die Schnellsten.</p>
      </div>`;
    const q = st.quiz;
    const drawTeams = () => {
      A.$('#qTeams').innerHTML = q.teams.map((t,i)=>
        `<div class="row" style="margin-bottom:6px"><input type="text" value="${A.esc(t)}" data-t="${i}" style="flex:1" maxlength="18">
         ${q.teams.length>2?`<button class="btn ghost sm" data-rm="${i}">✕</button>`:''}</div>`).join('');
      A.$$('[data-t]').forEach(inp => inp.oninput = () => { q.teams[+inp.dataset.t] = inp.value; A.save(); });
      A.$$('[data-rm]').forEach(b => b.onclick = () => { q.teams.splice(+b.dataset.rm,1); q.scores.splice(+b.dataset.rm,1); A.save(); drawTeams(); });
    };
    drawTeams();
    A.$('#qAdd').onclick = () => { if(q.teams.length>=6) return; q.teams.push('Team '+(q.teams.length+1)); q.scores.push(0); A.save(); drawTeams(); };
    const lessons = [...new Set(A.POOL.map(p=>p.l))].sort((a,b)=>a-b);
    A.$('#qLess').innerHTML = lessons.map(l=>`<button class="chip ${q.lessons.includes(l)?'on':''}" data-l="${l}">Nacht ${l}</button>`).join('');
    A.$$('[data-l]').forEach(b => b.onclick = () => { const l=+b.dataset.l;
      const i=q.lessons.indexOf(l); if(i<0) q.lessons.push(l); else q.lessons.splice(i,1);
      b.classList.toggle('on'); A.save(); });
    let len = 10;
    A.$('#qLen').innerHTML = [5,10,15].map(n=>`<button class="chip ${n===10?'on':''}" data-n="${n}">${n} Fragen</button>`).join('');
    A.$$('[data-n]').forEach(b => b.onclick = () => { A.$$('[data-n]').forEach(x=>x.classList.remove('on')); b.classList.add('on'); len=+b.dataset.n; });
    A.$('#qBack').onclick = () => A.go('start');
    A.$('#qGo').onclick = () => {
      const pool = q.lessons.length ? A.POOL.filter(p=>q.lessons.includes(p.l)) : A.POOL;
      A.Quiz.run(A.shuffle(pool).slice(0, Math.min(len, pool.length)));
    };
  },

  run(fragen){
    const q = A.store.quiz;
    q.scores = q.teams.map(()=>0); A.save();
    let i = 0, timer = 0, secs = 0;
    const L = ['A','B','C','D'];

    const show = () => {
      if(i >= fragen.length) return done();
      const f = fragen[i];
      const order = A.shuffle(f.o.map((t,k)=>({t, ok:k===0})));
      A.app().innerHTML = `
        <div style="min-height:100vh;display:flex;flex-direction:column;padding:16px;padding-top:max(16px,env(safe-area-inset-top))">
          <div class="row" style="justify-content:space-between">
            <span class="badge">Frage ${i+1} von ${fragen.length} · Nacht ${f.l}</span>
            <span class="clock" id="qT" style="font-size:34px">–</span>
            <button class="btn ghost sm" id="qQuit">Beenden</button>
          </div>
          <h1 style="font-size:clamp(26px,4.6vw,52px);margin:18px 0 20px;max-width:22em">${A.esc(f.q)}</h1>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;flex:1;align-content:start">
            ${order.map((o,k)=>`<div class="room" style="min-height:0;padding:18px 18px" data-k="${k}">
              <span class="nm"><span style="color:var(--red);font-weight:800">${L[k]}</span> &nbsp;${A.esc(o.t)}</span></div>`).join('')}
          </div>
          <div class="nav"><button class="btn ghost" id="qSkip">Ohne Auflösung weiter</button><button class="btn" id="qSolve">Auflösen</button></div>
        </div>`;
      secs = 20;
      const tEl = A.$('#qT');
      tEl.textContent = secs + ' s';
      clearInterval(timer);
      timer = setInterval(() => { secs--; tEl.textContent = Math.max(0,secs) + ' s';
        tEl.style.color = secs<=5 ? 'var(--red)' : 'var(--light)';
        if(secs<=0){ clearInterval(timer); solve(order, f); } }, 1000);
      A.$('#qSolve').onclick = () => { clearInterval(timer); solve(order, f); };
      A.$('#qSkip').onclick = () => { clearInterval(timer); i++; show(); };
      A.$('#qQuit').onclick = () => { clearInterval(timer); A.Quiz.open(); };
    };

    const solve = (order, f) => {
      const ok = order.findIndex(o=>o.ok);
      A.$$('[data-k]').forEach((c,k) => { if(k===ok){ c.style.background='var(--mint2)'; c.style.boxShadow='0 0 0 4px var(--mint)'; }
        else c.style.opacity='.4'; });
      A.$('.nav').innerHTML = `<div style="width:100%">
        <div class="fb ok" style="font-size:18px"><b>Richtig ist ${L[ok]}.</b> ${A.esc(f.w)}</div>
        <p style="margin:10px 0 4px"><b>Welche Teams lagen richtig?</b></p>
        <div class="opts" id="qWho">${A.store.quiz.teams.map((t,ti)=>`<button class="chip" data-w="${ti}">${A.esc(t)}</button>`).join('')}</div>
        <div class="nav" style="margin-top:10px"><span></span><button class="btn" id="qNext">Nächste Frage</button></div></div>`;
      const picked = new Set();
      A.$$('[data-w]').forEach(b => b.onclick = () => { const t=+b.dataset.w;
        if(picked.has(t)){ picked.delete(t); b.classList.remove('right'); } else { picked.add(t); b.classList.add('right'); } });
      A.$('#qNext').onclick = () => { picked.forEach(t => A.store.quiz.scores[t] += 1); A.save(); i++; show(); };
    };

    const done = () => {
      const q = A.store.quiz;
      const rank = q.teams.map((t,ti)=>({t, s:q.scores[ti]})).sort((a,b)=>b.s-a.s);
      const max = Math.max(1, ...q.scores);
      A.app().innerHTML = `<div class="wrap" style="padding-top:28px">
        <h1>Endstand</h1>
        <div class="panel">
          ${rank.map((r,k)=>`<div style="margin-bottom:12px">
            <div class="row" style="justify-content:space-between"><b>${k===0?'🏆 ':''}${A.esc(r.t)}</b><b>${r.s} von ${fragen.length}</b></div>
            <div class="bar"><i style="width:${r.s/max*100}%"></i></div></div>`).join('')}
        </div>
        <div class="nav"><button class="btn ghost" id="qAgain">Neues Quiz</button><button class="btn" id="qHome">Zur Apotheke</button></div></div>`;
      A.$('#qAgain').onclick = () => A.Quiz.open();
      A.$('#qHome').onclick = () => A.go('start');
    };

    show();
  }
};
})();
