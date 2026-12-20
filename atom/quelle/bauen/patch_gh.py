import re,sys
p='index.html'; s=open('/home/claude/atomschmiede/index.html',encoding='utf-8').read()
a=s[s.index('<meta name="claude:search"'):s.index('<meta name="viewport"')]
s=s.replace(a,'<meta name="description" content="Lernspiel für Chemie Klasse 9 zum Atombau. Welt 1: Kern und Hülle.">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="theme-color" content="#0e1219">\n')
R=[
('''    <div>
      <label for="nick">Dein Spitzname (kein echter Name)</label>
      <input type="text" id="nick" maxlength="16" placeholder="zum Beispiel: Funkenflug" autocomplete="off">
    </div>''',
'''    <div class="fields">
      <div>
        <label for="nick">Dein Spielername (kein echter Name)</label>
        <input type="text" id="nick" maxlength="16" placeholder="zum Beispiel: Funkenflug" autocomplete="off" autocapitalize="off" spellcheck="false">
      </div>
      <div id="code-row" hidden>
        <label for="code">Spielcode der Klasse</label>
        <input type="text" id="code" maxlength="6" inputmode="numeric" placeholder="6 Ziffern" autocomplete="off">
      </div>
    </div>'''),
('''    <button class="btn" id="go" type="button" data-act="go">Schmiede öffnen</button>''',
'''    <p class="fb no" id="start-msg" role="alert"></p>
    <button class="btn" id="go" type="button" data-act="go">Schmiede öffnen</button>'''),
("label,.label{font-weight:700;font-size:16px}","label,.label{font-weight:700;font-size:16px}\n.fields{display:flex;gap:10px;flex-wrap:wrap}\n.fields>div{flex:1 1 150px}\n#start-msg:empty{display:none}"),
('<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>','<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>\n<script src="config.js"></script>\n<script src="net.js"></script>'),
("var A={p:11,n:12,shells:[2,8,1,0],hideE:false,anim:false,t0:0,delays:[0,0,0,0]};",
"""var A={p:11,n:12,shells:[2,8,1,0],hideE:false,anim:false,t0:0,delays:[0,0,0,0]};

/* ---------- Rangliste der Klasse ---------- */
var NET=window.AtomNet||{on:false},room=null,roomBest=0,sendT=null;
function keep(){store('atomschmiede-w1',saved)}
// Schickt den eigenen Stand an die Rangliste. Lesen kann sie nur die Lehrkraft. Es zählt das beste Ergebnis.
function push(done){
  if(!room)return Promise.resolve();
  var sc=Math.max(roomBest,G.score);
  saved.roomA=Math.max(saved.roomA||0,G.cards.length);
  if(done){roomBest=sc;saved.roomBest=sc;saved.roomDone=true}
  keep();
  return NET.putPlayer(room,{name:G.name,score:sc,a:saved.roomA,lv:G.level,done:!!saved.roomDone,t:Date.now()});
}
function sendFinal(){
  clearTimeout(sendT);var n=$('net-note');if(!n||!room)return;n.className='dim';n.textContent='Deine Punkte werden gesendet …';
  push(true).then(function(){var m=$('net-note');if(m){m.className='fb ok';m.textContent=(G.score<roomBest?'Dein bestes Ergebnis zählt. ':'')+'Deine '+roomBest+' Punkte sind angekommen. Die Rangliste zeigt deine Lehrkraft vorne.'}},
    function(e){var m=$('net-note');if(!m)return;m.className='fb no';
      if(e&&e.code==='DENIED'){m.textContent='Der Spielraum ist geschlossen. Deine Punkte wurden nicht gesendet.'}
      else{m.textContent='Deine Punkte konnten noch nicht gesendet werden. Neuer Versuch in 5 Sekunden.';sendT=setTimeout(sendFinal,5000)}});
}"""),
("function toast(msg){var t=$('toast');t.textContent=msg;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('on')},1500)}",
 "function toast(msg,ms){var t=$('toast');t.textContent=msg;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('on')},ms||1500)}"),
("function award(n){var before=rank(G.score);G.score+=n;hud();toast('+'+n+' Punkte');",
 "function award(n){var before=rank(G.score);G.score+=n;hud();toast('+'+n+' Punkte');push(false).catch(function(){});"),
("var best=Math.max(saved.best||0,G.score),neu=G.score>(saved.best||0);saved.best=best;saved.name=G.name;saved.level=G.level;store('atomschmiede-w1',saved);",
 "var best=Math.max(saved.best||0,G.score),neu=G.score>(saved.best||0);saved.best=best;saved.name=G.name;saved.level=G.level;keep();"),
("    '<p class=\"dim\">Rekord auf diesem iPad: '+best+' Punkte</p>'+",
 "    (room?'<p class=\"dim\" id=\"net-note\"></p>':'')+\n    '<p class=\"dim\">Rekord auf diesem iPad: '+best+' Punkte</p>'+"),
("  tone(392,1175,0.6,'triangle',0.1);\n  actions.again=",
 "  tone(392,1175,0.6,'triangle',0.1);sendFinal();\n  actions.again="),
("""actions.go=function(){
  try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(e){}
  G.name=($('nick').value||'').trim().slice(0,16);saved.name=G.name;saved.level=G.level;store('atomschmiede-w1',saved);
  tone(330,660,0.25,'triangle',0.1);begin();
};""",
"""actions.go=function(b){
  try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(e){}
  var name=($('nick').value||'').trim().replace(/\\s+/g,' ').slice(0,16),code=NET.on?$('code').value.replace(/\\D/g,''):'';
  function msg(t){$('start-msg').textContent=t}
  function start(note){G.name=name;saved.name=name;saved.level=G.level;keep();tone(330,660,0.25,'triangle',0.1);begin();if(note)toast(note,4500)}
  msg('');
  if(!code){room=null;start();return}
  if(!name){msg('Gib dir zuerst einen Spielernamen.');$('nick').focus();return}
  if(!NET.okCode(code)){msg('Der Spielcode hat 6 Ziffern.');$('code').focus();return}
  // Neuer Spielcode oder anderer Name am selben Gerät: Die Punkte beginnen neu, das Gerät bekommt eine neue Kennung.
  var fresh=saved.code!==code||(saved.roomName||'').toLowerCase()!==name.toLowerCase();
  if(fresh&&saved.code===code)NET.forget();
  b.disabled=true;
  NET.join().then(function(){return NET.roomExists(code)}).then(function(ok){
    b.disabled=false;
    if(!ok){msg('Diesen Spielcode gibt es nicht. Frag deine Lehrkraft nach dem neuen Code.');$('code').focus();return}
    if(fresh){saved.code=code;saved.roomName=name;saved.roomBest=0;saved.roomDone=false;saved.roomA=0}
    room=code;roomBest=saved.roomBest||0;start();push(false).catch(function(){});
  }).catch(function(){b.disabled=false;room=null;start('Keine Verbindung zur Rangliste. Du spielst ohne sie.')});
};"""),
("  $('nick').value=G.name;markLevel();",
 "  $('nick').value=G.name;markLevel();\n  if(NET.on){var q='';try{q=new URLSearchParams(location.search).get('code')||''}catch(e){}\n    $('code-row').hidden=false;$('code').value=(q||saved.code||'').replace(/\\D/g,'').slice(0,6)}"),
]
for a,b in R:
    assert s.count(a)==1,(s.count(a),a[:80])
    s=s.replace(a,b)
for a,b in [
  ('<label for="nick">Dein Spielername (kein echter Name)</label>\n        <input type="text" id="nick" maxlength="16" placeholder="zum Beispiel: Funkenflug"','<label for="nick">Dein Spielername</label>\n        <input type="text" id="nick" maxlength="16" placeholder="kein echter Name"')]:
    assert s.count(a)==1,(s.count(a),a[:60])
    s=s.replace(a,b)
open(p,'w',encoding='utf-8').write(s)
js=re.findall(r'<script>(.*?)</script>',s,re.S)[0]; open('/tmp/atom_game.js','w',encoding='utf-8').write(js)
print('patched',len(s))
