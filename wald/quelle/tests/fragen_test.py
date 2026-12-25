# Eigene Fragen der Kinder gegen den Nachbau: bauen, prüfen, freigeben, zurückgeben, in der Fragerunde spielen.   Aufruf: fragen_test.py (nachbau.py muss laufen)
import asyncio,json,sys,urllib.request,urllib.error
from playwright.async_api import async_playwright
B='http://127.0.0.1:8766/';ARGS=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-proxy-server']
def http(m,p,a='T-lehrer'): return json.loads(urllib.request.urlopen(urllib.request.Request(B+p+'?auth='+a,method=m)).read() or b'null')
schlecht=0
def pruef(t,ok,mehr=''):
    global schlecht; schlecht+=not ok; print('OK  ' if ok else 'FEHLT',t,mehr)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=ARGS);errs=[]
        def watch(pg,n): pg.on('pageerror',lambda e: errs.append(n+' PE '+str(e.stack)[:400]));pg.on('console',lambda m: errs.append(n+' '+m.text[:160]) if m.type=='error' and 'three.min' not in m.text and 'ERR_FAILED' not in m.text else None)
        async def kn(pg,t,w=450):
            r=await pg.evaluate("t=>{const b=[...document.querySelectorAll('button')].filter(x=>x.offsetParent&&x.textContent.trim().startsWith(t)).pop();if(!b)return false;b.click();return true}",t)
            if not r: pruef('Knopf „'+t+'“',False)
            await pg.wait_for_timeout(w)
        l=await (await b.new_context(viewport={'width':1280,'height':720})).new_page();watch(l,'Lehrkraft')
        await l.goto(B+'lehrer.html');await l.fill('input[type=email]','t@example.org');await l.fill('input[type=password]','geheim');await kn(l,'Anmelden');await l.wait_for_selector('input[placeholder^="zum"]');await l.fill('input[placeholder^="zum"]','7a');await kn(l,'Anlegen');await l.wait_for_selector('.codegross .kn');await l.click('.codegross .kn');await l.wait_for_selector('.codek');code=(await l.inner_text('.codek b')).strip()
        async def kind(name,gr):
            c=await b.new_context(viewport=gr,has_touch=True);pg=await c.new_page();watch(pg,name);await pg.route('**/three.min.js',lambda r:r.abort());await pg.goto(B+'index.html?code='+code);await pg.fill('input[aria-label=Spielname]',name);await kn(pg,'Mitmachen');await pg.wait_for_selector('.pkarte',timeout=8000);await pg.evaluate("()=>document.querySelector('.pkarte').click()");await pg.wait_for_selector('.heim',timeout=8000);return pg
        k1=await kind('Moosmaus',{'width':1080,'height':735});k2=await kind('Blitzfuchs',{'width':390,'height':664})
        async def baue(pg,block,f,a,w):
            await pg.evaluate("b=>{WW.stand().vm[b]=0;WW.eigene(b)}",block);await pg.wait_for_timeout(300)
            if await pg.query_selector('.ezeile'): await kn(pg,'Noch eine bauen')
            i=pg.locator('.qfeld input, .qfeld textarea');await i.nth(0).fill(f)
            for n in range(3): await i.nth(n+1).fill(a[n])
            await i.nth(4).fill(w);await pg.wait_for_timeout(400);await kn(pg,'Speichern')
        await baue(k1,'boden','Was machen Asseln mit dem Laub',['Sie fressen Löcher hinein.','Sie tragen es weg.','Sie bauen Nester daraus.'],'Danach kommen Pilze und Bakterien leichter hinein')
        await baue(k1,'neue','Warum pflanzen Vögel Springkraut',['Weil es schmeckt.','Weil es leuchtet.','Weil es rosa ist.'],'Vögel mögen einfach rosa Blumen')
        await k2.evaluate("()=>{WW.stand().falsch=['foto-1','boden-1'];WW.merke()}")
        await l.wait_for_timeout(4500);r=http('GET','db/rooms/w%s.json'%code);u=[x for x in r['players'] if r['players'][x]['name']=='Moosmaus'][0]
        pruef('Beide Fragen kommen an',len(r['players'][u].get('ef',[]))==2,str(await l.inner_text('.lko')).replace('\n',' ')[-60:]);pruef('Fragezeichen und Punkt ergänzt',r['players'][u]['ef'][0][2].endswith('?') and r['players'][u]['ef'][0][6].endswith('.'))
        await kn(l,'2 neue Fragen');await kn(l,'Zeigen');await l.fill('.eform textarea','Was machen Kellerasseln mit dem Laub?');await kn(l,'Freigeben',700);await kn(l,'Zurückgeben');await kn(l,'Fachlich falsch',700);pruef('Alles geprüft','Alles geprüft' in await l.inner_text('.pruefi'))
        await k1.wait_for_timeout(3200);s=await k1.evaluate("()=>WW.stand().ef.map(q=>[q.i,q.st])");pruef('Kind kennt beide Entscheidungen',s==[['n1',2],['n2',-1]],s);pruef('Ein Setzling für die freigegebene Frage',await k1.evaluate("()=>WW.stand().efl")==1)
        await l.wait_for_timeout(9500);r=http('GET','db/rooms/w%s.json'%code);pruef('Merker im Raum wieder weg',not any((r['meta'].get('kfr') or {}).values()),str(r['meta'].get('kfr')));pruef('Freigegebener Text liegt nur unter kf',list(r['kf'])==[u+'_n1'] and 'Kellerasseln' in json.dumps(r['kf']) and 'Kellerasseln' not in json.dumps(r['meta']))
        tok=await k2.evaluate("()=>JSON.parse(localStorage.getItem('wald-auth-anon')).idToken")
        try: http('GET','db/rooms/w%s/kf.json'%code,tok);pruef('Kinder können kf nicht lesen',False)
        except urllib.error.HTTPError as e: pruef('Kinder können kf nicht lesen',e.code in (401,403),e.code)
        # Fragerunde: erst die Kinderfrage, dann eine normale
        await kn(l,'Zu „Gemeinsam“',900);pruef('Frage steht oben in der Liste','Kellerasseln' in await l.inner_text('.gliste .gfr:first-child'));await kn(l,'Fragerunde starten',900);await kn(l,'Start',3200)
        t1=await k1.inner_text('#app');pruef('Wer sie gebaut hat, sieht „Das ist deine Frage!“','Das ist deine Frage!' in t1);t2=await k2.inner_text('.aufg');pruef('Andere sehen, von wem sie ist','Frage von ' in t2 and 'Kellerasseln' in t2,t2.split('\n')[0]);await k2.screenshot(path='/tmp/q_k2.jpg',type='jpeg');await k1.screenshot(path='/tmp/q_k1.jpg',type='jpeg')
        await k2.evaluate("()=>[...document.querySelectorAll('.antw .karte')].find(x=>x._i===0).click()");await l.wait_for_timeout(5200);pruef('Vorn zählt nur, wer antworten kann','1 von 1' in await l.inner_text('.bkopf .marke'),await l.inner_text('.bkopf .marke'));await kn(l,'Auflösen',4500)
        d1=await k1.evaluate("()=>JSON.parse(localStorage.getItem('wildwuchs1-runde'))");d2=await k2.evaluate("()=>JSON.parse(localStorage.getItem('wildwuchs1-runde'))");pruef('100 Punkte für die eigene Frage, keine Antwort gezählt',d1['p']==100 and d1['q']==0,[d1['p'],d1['q']]);pruef('Richtige Antwort zählt beim anderen Kind',d2['p']>=100 and d2['ok']==1,[d2['p'],d2['ok']]);pruef('Nicht im Lernstand',await k2.evaluate("()=>!Object.keys(WW.stand().lern).some(i=>/^kf_/.test(i))"));await k1.screenshot(path='/tmp/q_k1b.jpg',type='jpeg');await l.screenshot(path='/tmp/q_l.jpg',type='jpeg')
        # Neu laden mitten in der Runde
        await k2.reload();await k2.wait_for_timeout(3500);pruef('Nach dem Neuladen wieder in der Runde',bool(await k2.query_selector('.aufg')))
        r=http('GET','db/rooms/w%s/kf.json'%code);pruef('Als gespielt gemerkt',list(r.values())[0].get('g')==1)
        if await l.evaluate("()=>[...document.querySelectorAll('button')].some(b=>b.textContent.startsWith('Nächste Frage'))"): await kn(l,'Nächste Frage',3200);m=http('GET','db/rooms/w%s/meta/r.json'%code);pruef('Bei der nächsten Frage ist der Text weg','kf' not in m);pruef('Kinder sehen die nächste Frage',bool(await k1.query_selector('.aufg')) and bool(await k2.query_selector('.aufg')))
        print('Fehler im Browser:',errs[:6] or 'keine');print('Alles in Ordnung' if not schlecht and not errs else '%d Prüfungen fehlgeschlagen'%schlecht);await b.close()
asyncio.run(main())
