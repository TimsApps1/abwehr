# Eine ganze Klasse gegen den Nachbau: Lehrkraft, 5 echte Browser-Kinder, 20 einfache Computer-Kinder. Neuladen, Funkloch, Nachzügler.
import asyncio,json,random,sys,urllib.request
from playwright.async_api import async_playwright
B='http://127.0.0.1:8766/';ARGS=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-proxy-server'];LO=open(sys.path[0]+'/loeser.js').read()
def http(m,p,b=None,a='T-lehrer'):
    r=urllib.request.Request(B+p+('' if '?' in p else '?auth='+a),method=m,data=json.dumps(b).encode() if b is not None else None);return json.loads(urllib.request.urlopen(r).read() or b'null')
async def ah(*a): return await asyncio.to_thread(http,*a)
stop=False
async def compkind(code,i):   # schreibt wie ein echtes Kind, ohne Browser
    u=(await ah('POST','auth/accounts:signUp?x=1',{}));uid,tok=u['localId'],u['idToken'];k=random.uniform(.4,.95);r=None;d={'name':'Kind%02d'%i,'score':random.randint(0,400),'t':1,'st':{'stock':random.randint(0,9)},'tr':{'stock':[random.randint(3,9),10]},'h':[['w',30,60,0]],'fl':[]}
    while not stop:
        m=await ah('GET','rooms/w%s/meta.json'%code if False else 'db/rooms/w%s/meta.json'%code,None,tok);R=(m or {}).get('r')
        if R:
            if not r or r['id']!=R['id']: r={'id':R['id'],'p':0,'q':0,'ok':0,'s':0,'z':{},'fl':[],'a':{}}
            if R['st']=='lauf': r['q']+=1;ok=random.random()<k;r['ok']+=ok;r['p']+=5*ok if R['typ']=='wachsen' else 11*ok;r['s']=max(r['s'],3);z=random.choice(['buche','fichte','eiche','kraeuter','maus','amsel','habicht']);r['z'][z]=r['z'].get(z,0)+ok
            if R['st']=='q' and random.random()<.7 and str(R.get('k',0)) not in r['a']: ok=int(random.random()<k);r['a'][str(R.get('k',0))]=[0 if ok else 1,ok,int(random.random()<.6)];r['ok']+=ok;r['q']+=1;r['p']+=100*ok
            d['r']=r
        d['t']+=1
        try: await ah('PUT','db/rooms/w%s/players/%s.json'%(code,uid),d,tok)
        except Exception as e: print('Kind',i,e)
        await asyncio.sleep(random.uniform(2.2,3.4))
async def main():
    global stop
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=ARGS);errs=[]
        def watch(pg,n): pg.on('pageerror',lambda e: errs.append(n+' PE '+str(e.stack)[:400]));pg.on('console',lambda m: errs.append(n+' '+m.text[:160]) if m.type=='error' and 'ERR_INTERNET' not in m.text and 'three.min' not in m.text and 'ERR_FAILED' not in m.text else None)
        lc=await b.new_context(viewport={'width':1280,'height':720});l=await lc.new_page();watch(l,'Lehrkraft')
        async def kn(t): await l.evaluate("t=>{const b=[...document.querySelectorAll('button')].filter(x=>x.textContent.trim().startsWith(t)).pop();if(!b)throw new Error('kein Knopf '+t);b.click()}",t)
        await l.goto(B+'lehrer.html?dauer=60');await l.fill('input[type=email]','t@example.org');await l.fill('input[type=password]','falsch');await kn('Anmelden');await l.wait_for_timeout(600);print('Falsches Passwort:',await l.inner_text('.rekord'))
        await l.fill('input[type=password]','geheim');await kn('Anmelden');await l.wait_for_selector('input[placeholder^="zum"]');await l.fill('input[placeholder^="zum"]','7a');await kn('Anlegen');await l.wait_for_selector('.codegross .kn');await l.click('.codegross .kn');await l.wait_for_selector('.codek');code=(await l.inner_text('.codek b')).strip();print('Raum',code)
        await kn('QR-Code');await l.wait_for_timeout(500);await l.screenshot(path='/tmp/n_code.jpg',type='jpeg');await l.evaluate("()=>document.querySelector('.vorh').click()")
        bots=[asyncio.create_task(compkind(code,i)) for i in range(20)]
        kinder=[]
        async def kind(n,name,groesse):
            c=await b.new_context(viewport=groesse,has_touch=True);pg=await c.new_page();watch(pg,name)
            if n: await pg.route('**/three.min.js',lambda r:r.abort())   # ohne 3D, spart Rechenzeit und prüft die Ersatzansicht
            await pg.goto(B+'index.html?code='+code);await pg.fill('input[aria-label=Spielname]',name);await pg.evaluate("()=>[...document.querySelectorAll('button')].find(b=>b.textContent.startsWith('Mitmachen')).click()");await pg.wait_for_selector('.pkarte',timeout=8000);await pg.evaluate("()=>document.querySelector('.pkarte').click()");await pg.wait_for_selector('.heim',timeout=8000);await pg.evaluate(LO);kinder.append([c,pg,name]);return pg
        G=[{'width':1080,'height':735},{'width':810,'height':1000},{'width':1180,'height':750},{'width':390,'height':660}]
        for i,g in enumerate(G): await kind(i,['Moosmaus','Blitzfuchs','Eule 7','Raupe Rita'][i],g)
        print('Kinder im Revier. Lehrkraft zählt:',end=' ');await l.wait_for_timeout(2600);print(await l.inner_text('.lko .marke:nth-of-type(1)'),'|',(await l.evaluate("()=>[...document.querySelectorAll('.lko .marke')].map(e=>e.textContent).join(' | ')")))
        # Selbst ausgedachte Namen stehen vorn erst nach der Freigabe
        print('Neue Namen:',await l.inner_text('.namk'),'| vorn heißt Moosmaus:',await l.evaluate("()=>'?'"));await l.click('.namk');await kn('Zeigen');await l.wait_for_timeout(300);await l.screenshot(path='/tmp/n_namen.jpg',type='jpeg');print('Freigabeliste:',(await l.inner_text('.nzeilen')).replace('\n',' ')[:200]);await l.evaluate("()=>{const z=[...document.querySelectorAll('.nzeile')].find(e=>e.textContent.startsWith('Eule 7'));z.querySelectorAll('button')[0].click()}");await kn('Alle zeigen');await l.wait_for_timeout(4200);print('Kind mit abgelehntem Namen sieht:',await kinder[2][1].evaluate("()=>{document.querySelector('.klchip').click();const t=document.querySelector('.vorh .tafel').innerText.replace(/\\n/g,' ');[...document.querySelectorAll('.vorh button')].pop().click();return t}"))
        # Leitfrage vorn
        await kn('Bausteine');await l.evaluate("()=>document.querySelector('.bstl .bkopfz').click()");await l.wait_for_timeout(300);await kn('Leitfrage vorn');await kinder[0][1].wait_for_selector('.verm',timeout=8000)
        for i,k in enumerate(kinder): await k[1].wait_for_selector('.verm',timeout=8000);await k[1].evaluate("i=>document.querySelectorAll('.vwahl .karte')[i%3].click()",i)
        await kinder[3][1].screenshot(path='/tmp/n_kleit.jpg',type='jpeg');await l.wait_for_timeout(5200);await kn('Verteilung');await l.wait_for_timeout(300);print('Leitfrage:',await l.inner_text('.bkopf .marke'));await l.screenshot(path='/tmp/n_leit.jpg',type='jpeg');await kn('Jetzt spielt');await l.wait_for_timeout(3600);print('Kinder zurück im Revier:',[await k[1].evaluate("()=>!!document.querySelector('.heim')") for k in kinder])
        # Baustein sperren: Kinder sehen es
        await kn('Bausteine');await l.evaluate("()=>document.querySelectorAll('.bst .schieb')[11].click()");await l.wait_for_timeout(3200);print('gesperrt beim Kind:',await kinder[0][1].evaluate("()=>document.querySelectorAll('.blk.zu').length"))
        await kn('Spielen');await kn('Wettwachsen');await kn('Vorbereiten');await l.wait_for_selector('.lteams');await l.wait_for_timeout(3500);print('Lobby Kind:',(await kinder[1][1].inner_text('.lob')).replace('\n',' ')[:80]);await l.screenshot(path='/tmp/n_lobby.jpg',type='jpeg');await kinder[3][1].screenshot(path='/tmp/n_klobby.jpg',type='jpeg')
        await kn('Start');await l.wait_for_selector('.stage')
        async def spiele(k,sek):
            pg=k[1];t=asyncio.get_event_loop().time()
            while asyncio.get_event_loop().time()-t<sek:
                try:
                    if await pg.query_selector('.pkarte:not(.zu):not(.nimm)'): await pg.evaluate("()=>document.querySelector('.pkarte:not(.zu)').click()");await pg.wait_for_timeout(800);continue
                    if await pg.query_selector('.evk .kn:not([disabled])'): await pg.evaluate("()=>document.querySelector('.evk .kn').click()");continue
                    if await pg.query_selector('.wlinks .warum .wk:not([disabled])'): await pg.evaluate("()=>document.querySelector('.wlinks .warum .wk').click()");await pg.wait_for_timeout(200);continue
                    if await pg.query_selector('.wlinks .aufg') and not await pg.query_selector('.liest'): await pg.evaluate('ok=>window.loese(ok)',random.random()<.8)
                    await pg.wait_for_timeout(500)
                except Exception as e: await pg.wait_for_timeout(300)
        async def stoer():
            await asyncio.sleep(14);a=await kinder[2][1].evaluate("()=>JSON.parse(localStorage.getItem('wildwuchs1-runde')).p");await kinder[2][1].goto(B+'index.html');await kinder[2][1].wait_for_selector('.wachs',timeout=9000);await kinder[2][1].evaluate(LO);print('Neuladen: vorher',a,'nachher',await kinder[2][1].inner_text('.wtop b'))
            await kinder[1][0].set_offline(True);await asyncio.sleep(11);print('Funkloch, Hinweis:',await kinder[1][1].evaluate("()=>!!document.querySelector('#offline')"));await kinder[1][0].set_offline(False)
            await l.goto(B+'lehrer.html?dauer=60');await l.wait_for_selector('.stage',timeout=9000);print('Lehrkraft neu geladen, Uhr:',await l.inner_text('.buhr'))
            pg=await b.new_context(viewport=G[0]);q=await pg.new_page();watch(q,'Nachzügler');await q.goto(B+'index.html?code='+code);await q.fill('input[aria-label=Spielname]','Spätzünder');await q.evaluate("()=>[...document.querySelectorAll('button')].find(b=>b.textContent.startsWith('Mitmachen')).click()");await q.wait_for_selector('.wachs',timeout=9000);await q.wait_for_timeout(6500);print('Nachzügler im Team:',(await q.inner_text('.wteam')));await pg.close()
        await asyncio.gather(*[spiele(k,57) for k in kinder],stoer());
        gs=http('GET','db/rooms/w%s/players.json'%code);ge=http('GET','db/rooms/w%s/meta/r/ge.json'%code) or {};print('Geschenke gemacht:',{x['name']:len(x.get('r',{}).get('gib',[])) for x in gs.values() if x.get('r',{}).get('gib')},'| zugestellt:',sum(len(v) for v in ge.values()),'an',len(ge),'Kinder')
        await l.screenshot(path='/tmp/n_stage.jpg',type='jpeg');await l.wait_for_selector('.fin',timeout=40000);print('Vor der Siegerehrung:',await l.inner_text('.bkopf .kt'));await l.wait_for_timeout(11500);print('Danach:',await l.inner_text('.bkopf .kt'));await l.screenshot(path='/tmp/n_fin.jpg',type='jpeg');print('Treppchen:',(await l.inner_text('.podest')).replace('\n',' '),'|',(await l.inner_text('.eseite')).replace('\n',' '))
        for c,pg,n in kinder: await pg.wait_for_selector('.erg',timeout=9000);print(' ',n,(await pg.inner_text('.ende')).replace('\n',' ')[:120],'| Datenbank:',next(x['r']['p'] for x in http('GET','db/rooms/w%s/players.json'%code).values() if x['name']==n))
        await kinder[1][1].screenshot(path='/tmp/n_kende.jpg',type='jpeg')
        await kn('Weiter');await l.wait_for_timeout(1500);await l.screenshot(path='/tmp/n_zus.jpg',type='jpeg');print('Schlussbild:',(await l.inner_text('.kwtext')).replace('\n',' '));await kn('Noch eine');await l.wait_for_timeout(2600);print('Kind wieder im Revier:',await kinder[0][1].evaluate("()=>!!document.querySelector('.heim')"))
        # Fragerunde
        await kn('Fragerunde');await l.evaluate("()=>[...document.querySelectorAll('.opt button')].find(b=>b.textContent==='5').click()");await kn('Vorbereiten');await l.wait_for_selector('.lteams');await l.wait_for_timeout(2300);await kn('Start')
        for f in range(5):
            await l.wait_for_timeout(2500)
            for i,k in enumerate(kinder):
                await k[1].evaluate("async ok=>{const c=WW.dran,a=c.a;const E=[...document.querySelectorAll('.aufg')].pop(),$$=s=>[...E.querySelectorAll(s)];if(a.t==='wahl')$$('.karte').find(b=>b._i===(ok?0:1)).click();if(a.t==='warum'){const g=$$('.antw');[...g[0].querySelectorAll('.karte')].find(b=>b._i===0).click();[...g[1].querySelectorAll('.karte')].find(b=>b._i===(ok?0:1)).click()}if(a.t==='stimmt')$$('.karte').find(b=>b._v===(ok?a.r:!a.r)).click();if(a.t==='mehrere')a.k.forEach(x=>{if(!!x[1]===ok)$$('.karte').find(b=>b.textContent===x[0]).click()});if(a.t==='zahl')for(const d of String(ok?a.r:7))$$('.tasten .kn').find(b=>b.textContent===d).click();if(a.t==='folgen')a.k.forEach((x,j)=>$$('.z')[j].children[(ok?x[1]:-x[1])>0?1:2].click())}",(i+f)%3!=0)
            await l.wait_for_timeout(900)
            for i,k in enumerate(kinder): await k[1].evaluate("i=>{const b=document.querySelectorAll('.sicherz .kn');if(b[i%2])b[i%2].click()}",i)
            await l.wait_for_timeout(3000)
            if f==1: await kinder[0][1].screenshot(path='/tmp/n_kfrage.jpg',type='jpeg')
            if f==2: await kn('Verteilung');await l.wait_for_timeout(2600);print(' Zwischenstand beim Kind:',await kinder[1][1].evaluate("()=>!!document.querySelector('.zwh')"),'| vorn:',await l.inner_text('.bt'));await l.screenshot(path='/tmp/n_zw.jpg',type='jpeg')
            await kn('Auflösen');await l.wait_for_timeout(3600);print(' Frage',f+1,await l.inner_text('.bfrage .warum h3'),'|',[ (await k[1].inner_text('.warum h3')) for k in kinder])
            if f==1: await kinder[0][1].screenshot(path='/tmp/n_kfrage2.jpg',type='jpeg');await l.screenshot(path='/tmp/n_frage.jpg',type='jpeg')
            await kn('Nächste Frage' if f<4 else 'Zum Treppchen')
        await l.wait_for_selector('.fin',timeout=12000);await l.wait_for_timeout(9000);print('Treppchen:',(await l.inner_text('.podest')).replace('\n',' '));await kn('Weiter');await l.wait_for_timeout(500);await kn('Noch eine');await l.wait_for_timeout(600)
        # Turnier
        await kn('Turnier');await kn('Vorbereiten');await l.wait_for_selector('.lteams');await l.wait_for_timeout(2300);await kn('Start');await kinder[0][1].wait_for_selector('.spielfeld',timeout=6000);await l.wait_for_timeout(6000);await kinder[0][1].screenshot(path='/tmp/n_kturnier.jpg',type='jpeg');await l.screenshot(path='/tmp/n_turnier.jpg',type='jpeg');await kn('Beenden');await l.evaluate("()=>[...document.querySelectorAll('.vorh button')].pop().click()");await l.wait_for_selector('.fin',timeout=12000);await l.wait_for_timeout(8000);print('Turnier zu Ende:',(await l.inner_text('.podest')).replace('\n',' '));await kn('Nachbesprechen');await l.wait_for_timeout(400);print('Nachbesprechen:',(await l.inner_text('.bfrage')).replace('\n',' ')[:90]);await kn('Fertig');await l.wait_for_timeout(500);await kn('Noch eine')
        await l.wait_for_timeout(1500);await kn('Auswertung');await kn('Zeigen');await l.wait_for_timeout(500);print('Zeilen in der Auswertung:',await l.evaluate("()=>document.querySelectorAll('.tabw tr').length-2"));await l.screenshot(path='/tmp/n_ausw.jpg',type='jpeg')
        await l.evaluate("()=>[...document.querySelectorAll('.nk')].find(b=>b.textContent.startsWith('Moosmaus')).click()");await l.wait_for_timeout(400);print('Seite von Moosmaus:',(await l.inner_text('.kzahlen')).replace('\n',' '),'| offen:',await l.evaluate("()=>document.querySelectorAll('.koffen li').length"),'| Spieltage:',await l.evaluate("()=>document.querySelectorAll('.ktage>div').length"))
        await l.evaluate("()=>document.querySelector('[aria-label=\"Zur Auswertung\"]').click()");await kn('Gemeinsam');await l.wait_for_timeout(400);print('Gemeinsam, oberste Aufgaben:',await l.evaluate("()=>[...document.querySelectorAll('.gfr')].slice(0,3).map(e=>e.innerText.replace(/\\s*\\n\\s*/g,' '))"))
        stop=True;print('Zähler',http('GET','zaehler?x=1'));print('FEHLER:',errs[:12]);await b.close()
asyncio.run(main())
