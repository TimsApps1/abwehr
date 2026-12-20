# Atomschmiede (Chemie 9) – Sicherung vom 20.12.2026

Lernspiel „Atomschmiede“ für Chemie 9 (G- und E-Kurs), Reihe „Was die Welt zusammenhält“.
Online: https://timsapps1.github.io/abwehr/atom/ (Kinder) und .../atom/lehrer.html (Lehrkraft).

## Ordner
- seite/: die fertige Fassung, genau so wie sie online liegt (index.html, lehrer.html, net.js, tasks.js, config.js).
- artefakt/: Einzelspieler-Fassung ohne Klassenraum (eine einzige HTML-Datei).
- basis/: Ausgangsdatei, auf die alle Bauschritte aufsetzen.
- bauen/: Bauschritte und Bausteine. gold.js (Goldfolie), gold3d.js (3D-Labor), iso.js (Isotope), pse.js (Mendelejew), round.js (Klassenrunde) sowie patch_r6.py bis patch_r12.py.
- tests/: automatische Tests (Playwright), mock.py als Ersatz für Firebase, mksite.sh baut die Raum-Fassung.
- zwischenstaende/: ältere Stände zum Nachschlagen.

## Bauen (Reihenfolge)
1. python3 patch_r6.py … patch_r12.py nacheinander (r6 baut aus basis/index_runde6_vor_hub.html die Einzelspieler-Fassung).
2. mksite.sh (patch_gh.py + patch_round.py) erzeugt daraus seite/index.html mit Klassenraum.
Die Skripte erwarten die Pfade /home/claude/... aus der Arbeitsumgebung. Wer neu baut, passt die Pfade oben in den Skripten an.

## Wichtig
- config.js enthält die Firebase-Webkonfiguration. Dieser Schlüssel ist für Webseiten öffentlich gedacht, die Sicherheit liegt in den Firebase-Regeln.
- Alte Elektronen-Darstellung ohne Paare: Link mit ?frei.
