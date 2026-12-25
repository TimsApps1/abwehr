# Störfälle einer Klassenrunde gegen den Nachbau: Funkloch der Lehrkraft, Doppeltipp, schnelles Umschalten, Kind entfernen, Neuladen mit Code, Runde nie beendet
# Aufruf: erst python3 nachbau.py ../.. 8766 im Hintergrund starten, dann python3 stoer_test.py
import asyncio,json,sys,urllib.request
from playwright.async_api import async_playwright
B='http://127.0.0.1:8766/';ARGS=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-proxy-server'];LO=open(sys.path[0]+'/loeser.js').read()
def http(m,p,b=None,a='T-lehrer'):
    r=urllib.request.Request(B+p+('' if '?' in p else '?auth='+a),method=m,data=json.dumps(b).encode() if b is not None else None);return json.loads(urllib.request.urlopen(r).read() or b'null')
gut=0;schlecht=[]
def pruef(t,ok,zusatz=''):
    global gut
    print(('  ok   ' if ok else '  FEHL ')+t+(' · '+str(zusatz) if zusatz!='' else ''),flush=True);gut+=bool(ok)
    if not ok: schlecht.append(t)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=ARGS);errs=[]
        def watch(pg,n): pg.on('pageerror',lambda e: errs.append(n+' PE '+str(e.stack)[:300]))
        async def knopf(pg,t): return await pg.evaluate("t=>{const b=[...document.querySelectorAll('button')].filter(x=>x.textContent.trim().startsWith(t)&&!x.disabled).pop();if(b)b.click();return !!b}",t)
        lc=await b.new_context(viewport={'width':1280,'height':720});l=await lc.new_page();watch(l,'Lehrkraft');await l.route('**/three.min.js',lambda r:r.abort())
        await l.goto(B+'lehrer.html?dauer=26');await l.fill('input[type=email]','t@example.org');await l.fill('input[type=password]','geheim');await knopf(l,'Anmelden');await l.wait_for_selector('input[placeholder^="zum"]');await l.fill('input[placeholder^="zum"]','7a');await knopf(l,'Anlegen');await l.wait_for_selector('.codegross .kn');await l.click('.codegross .kn');await l.wait_for_selector('.codek');code=(await l.inner_text('.codek b')).strip()
        def meta(): return http('GET','db/rooms/w%s/meta.json'%code)
        kinder={}
        async def kind(name):
            c=await b.new_context(viewport={'width':1080,'height':735},has_touch=True);pg=await c.new_page();watch(pg,name);await pg.route('**/three.min.js',lambda r:r.abort());await pg.goto(B+'index.html?code='+code);await pg.fill('input[aria-label=Spielname]',name);await knopf(pg,'Mitmachen');await pg.wait_for_selector('.pkarte',timeout=8000);await pg.evaluate("()=>document.querySelector('.pkarte').click()");await pg.wait_for_selector('.heim',timeout=8000);await pg.evaluate(LO);kinder[name]=(c,pg);return pg
        a,e,x=await kind('Moosmaus'),await kind('Blitzfuchs'),await kind('Quatschkopf');await l.wait_for_timeout(4000)
        print('Bausteine schnell umschalten');await knopf(l,'Bausteine')
        for i in (2,5,2,7,5,2): await l.evaluate("i=>document.querySelectorAll('.bst .schieb')[i].click()",i);await l.wait_for_timeout(260)
        await l.wait_for_timeout(5200);ui=await l.evaluate("()=>[...document.querySelectorAll('.bst .schieb')].map(b=>b.textContent==='offen')");db=[bool((meta().get('open') or {}).get(k)) for k in await l.evaluate("()=>WW.BLOECKE.map(b=>b.id)")];pruef('Anzeige und Datenbank sind gleich',ui==db,[i+1 for i,v in enumerate(db) if not v]);pruef('dreimal getippt ist gesperrt, zweimal ist offen',db[2] is False and db[5] is True and db[7] is False)
        await l.evaluate("()=>[2,7].forEach((i,n)=>setTimeout(()=>document.querySelectorAll('.bst .schieb')[i].click(),n*500))");await l.wait_for_timeout(1500)
        print('Kind entfernen');await knopf(l,'Auswertung');await l.wait_for_timeout(400);await knopf(l,'Zeigen');await l.wait_for_timeout(400);await l.screenshot(path='/tmp/st_ausw.jpg',type='jpeg');print('   Namen:',await l.evaluate("()=>[...document.querySelectorAll('.nk')].map(b=>b.textContent)"));await l.evaluate("()=>[...document.querySelectorAll('.nk')].find(b=>b.parentNode.textContent.includes('Quatschkopf')).click()");await l.wait_for_timeout(300);print('   Knöpfe:',await l.evaluate("()=>[...document.querySelectorAll('.lkh button')].map(b=>b.textContent.trim()).filter(Boolean).slice(-6)"))
        await l.evaluate("()=>[...document.querySelectorAll('button')].filter(b=>/ntfern/.test(b.textContent)).pop().click()");await l.wait_for_timeout(400);await l.evaluate("()=>{const v=document.querySelector('.vorh');if(v)[...v.querySelectorAll('button')].pop().click()}");await l.wait_for_timeout(4200)
        pruef('Kind landet bei der Namenswahl',await x.evaluate("()=>!!document.querySelector('input[aria-label=Spielname]')"));pruef('Spielcode steht noch da',await x.input_value('input[aria-label=Spielcode]')==code);await x.fill('input[aria-label=Spielname]','Neuer Name');await knopf(x,'Mitmachen');await x.wait_for_selector('.heim',timeout=8000);await l.wait_for_timeout(4200);namen=sorted(v['name'] for v in http('GET','db/rooms/w%s/players.json'%code).values());pruef('altes Kind ist weg, neues da',namen==['Blitzfuchs','Moosmaus','Neuer Name'],namen)
        print('Rundenende im Funkloch der Lehrkraft');await knopf(l,'Spielen');await knopf(l,'Wettwachsen');await knopf(l,'Vorbereiten');await l.wait_for_selector('.lteams');await l.wait_for_timeout(2500);await knopf(l,'Start');await l.wait_for_selector('.stage');await a.wait_for_selector('.wachs',timeout=8000)
        for _ in range(4):
            for pg in (a,e):
                if await pg.query_selector('.wlinks .aufg'): await pg.evaluate('ok=>window.loese(ok)',True)
                await pg.wait_for_timeout(250)
                await pg.evaluate("()=>{const k=document.querySelector('.wlinks .warum .wk:not([disabled])');if(k)k.click()}");await pg.wait_for_timeout(250);await pg.evaluate("()=>{const k=document.querySelector('.pkarte:not(.zu)');if(k)k.click()}");await pg.wait_for_timeout(500)
        # Neuladen mit ?code= mitten in der Runde
        vor=await a.evaluate("()=>JSON.parse(localStorage.getItem('wildwuchs1-runde')).p");await a.goto(B+'index.html?code='+code);ok=True
        try: await a.wait_for_selector('.wachs',timeout=9000)
        except Exception: ok=False
        pruef('Neuladen mit Code führt zurück in die Runde',ok,await a.evaluate("()=>document.querySelector('.schirm').className"))
        if ok: pruef('Punkte bleiben',int(await a.inner_text('.wtop b'))==vor,vor)
        await l.wait_for_function("()=>/^0:0[0-5]$/.test((document.querySelector('.buhr')||{}).textContent||'')",timeout=40000);await lc.set_offline(True);await l.wait_for_selector('.fin',timeout=30000);pruef('Treppchen erscheint auch ohne Netz',True);await l.wait_for_timeout(2500);pruef('Kind sieht „Zeit!“',await a.evaluate("()=>/Zeit!/.test(document.body.innerText)"));await lc.set_offline(False)
        for n in ('Moosmaus','Blitzfuchs'):
            try: await kinder[n][1].wait_for_selector('.erg',timeout=12000);ok=True
            except Exception: ok=False
            pruef(n+' bekommt nach dem Funkloch sein Ergebnis',ok)
        await l.wait_for_timeout(9000);await knopf(l,'Weiter');await l.wait_for_timeout(700);await knopf(l,'Noch eine');await l.wait_for_timeout(3500);pruef('Kind ist wieder im Revier',await a.evaluate("()=>!!document.querySelector('.heim')"));pruef('Runde ist aus der Datenbank',meta().get('r') is None)
        print('Fragerunde: Auflösen ohne Netz, Doppeltipp auf „Nächste Frage“');await knopf(l,'Fragerunde');await l.evaluate("()=>[...document.querySelectorAll('.opt button')].find(b=>b.textContent==='5').click()");await knopf(l,'Vorbereiten');await l.wait_for_selector('.lteams');await l.wait_for_timeout(2300);await knopf(l,'Start');await l.wait_for_selector('.bfrage');await l.wait_for_timeout(2500)
        await lc.set_offline(True);await knopf(l,'Auflösen');await l.wait_for_timeout(1500);pruef('Ohne Netz bleibt die Frage offen',await l.evaluate("()=>!document.querySelector('.bfrage.geloest')&&[...document.querySelectorAll('.bfuss .kn')].some(b=>b.textContent.startsWith('Auflösen')&&!b.disabled)"));await lc.set_offline(False);await l.wait_for_timeout(500);await knopf(l,'Auflösen');await l.wait_for_selector('.bfrage.geloest',timeout=9000);pruef('Danach klappt Auflösen',True)
        await l.evaluate("()=>{const b=[...document.querySelectorAll('.bfuss .kn')].pop();b.click();b.click();b.click()}");await l.wait_for_timeout(2500);pruef('Dreifachtipp springt nur eine Frage weiter',meta()['r']['k']==1,meta()['r']['k']);await l.wait_for_timeout(2500);pruef('Kinder sind bei Frage 2',await a.evaluate("()=>/Frage 2 von/.test(document.body.innerText)"))
        await knopf(l,'Auflösen');await l.wait_for_selector('.bfrage.geloest',timeout=9000);await lc.set_offline(True);await knopf(l,'Nächste Frage');await l.wait_for_timeout(1500);pruef('„Nächste Frage“ ohne Netz bleibt stehen',await l.evaluate("()=>/Frage 2 von/.test(document.querySelector('.bkopf').innerText)"));await lc.set_offline(False);await l.wait_for_timeout(400);await knopf(l,'Nächste Frage');await l.wait_for_timeout(1800);pruef('und geht danach genau eine weiter',meta()['r']['k']==2,meta()['r']['k'])
        await knopf(l,'Beenden');await l.wait_for_timeout(300);await l.evaluate("()=>[...document.querySelectorAll('.vorh button')].pop().click()");await l.wait_for_selector('.fin',timeout=12000);await l.wait_for_timeout(9000);await knopf(l,'Weiter');await l.wait_for_timeout(700);await knopf(l,'Noch eine');await l.wait_for_timeout(3000)
        print('Lehrkraft schließt das Gerät mitten im Turnier');await knopf(l,'Turnier');await knopf(l,'Vorbereiten');await l.wait_for_selector('.lteams');await l.wait_for_timeout(2300);await knopf(l,'Start');await a.wait_for_selector('.spielfeld',timeout=9000);await lc.close();http('PUT','db/rooms/w%s/meta/r/live.json'%code,{'rest':9})
        await a.wait_for_timeout(52000);ok=await a.evaluate("()=>!!document.querySelector('#leer')");pruef('Nach 45 Sekunden ohne Lebenszeichen gibt es einen Ausgang',ok);await a.screenshot(path='/tmp/n_leer.jpg',type='jpeg');await a.evaluate("()=>document.querySelector('#leer button').click()");await a.wait_for_timeout(6000);pruef('Kind ist im Revier und bleibt dort',await a.evaluate("()=>!!document.querySelector('.heim')&&!document.querySelector('#leer')"))
        await e.goto(B+'index.html');await e.wait_for_timeout(52000);ok=await e.evaluate("()=>!!document.querySelector('#leer')");pruef('Auch wer das Spiel erst später zu Hause öffnet, kommt heraus',ok);await e.evaluate("()=>document.querySelector('#leer button').click()");await e.wait_for_timeout(5000);pruef('und bleibt im Revier',await e.evaluate("()=>!!document.querySelector('.heim')"))
        print('\n%d in Ordnung, %d Fehler'%(gut,len(schlecht)),schlecht);print('Skriptfehler:',errs[:8]);await b.close()
asyncio.run(main())
