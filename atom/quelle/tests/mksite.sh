#!/bin/sh
# baut die Raum-Fassung und den Testordner neu
set -e
cd /home/claude/atomschmiede-gh && python3 /home/claude/patch_gh.py >/dev/null && python3 /home/claude/r2/patch_round.py
S=/home/claude/atomtest/site
cp net.js tasks.js $S/
python3 - <<'P'
import re
g='/home/claude/atomschmiede-gh/';s='/home/claude/atomtest/site/'
h=open(g+'index.html').read()
h=h.replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','three.min.js')
h=re.sub(r'<script src="https://cdn\.jsdelivr\.net[^"]*"></script>\n?','',h)
open(s+'index.html','w').write(h)
l=open(g+'lehrer.html').read()
l=re.sub(r'<script src="https://cdnjs[^"]*qrcode[^"]*"></script>\n?','',l)
open(s+'lehrer.html','w').write(l)
P
