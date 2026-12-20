import asyncio
from playwright.async_api import async_playwright
Z=[2,3,6,8,10,11,13,17,20]
def fill(e): return [min(e,2),min(max(e-2,0),8),min(max(e-10,0),8),max(e-18,0)]
B='http://127.0.0.1:8765/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-proxy-server'])
        errs=[]
        def watch(pg,tag):
            pg.on('console',lambda m: errs.append(tag+': '+m.text) if m.type=='error' else None)
            pg.on('pageerror',lambda e: errs.append(tag+' PAGEERROR '+str(e)))
        tc=await b.new_context(viewport={'width':1180,'height':820}); t=await tc.new_page(); watch(t,'lehrer')
        await t.goto(B+'lehrer.html'); await t.wait_for_selector('#login:not([hidden])')
        await t.fill('#email','tim@example.org'); await t.fill('#password','falsch'); await t.click('#login-go'); await t.wait_for_timeout(400)
        print('falsches Passwort:',await t.inner_text('#login-msg'))
        await t.fill('#password','geheim'); await t.click('#login-go'); await t.wait_for_selector('#closed:not([hidden])')
        await t.click('#open'); await t.wait_for_selector('#join:not([hidden])'); code=await t.inner_text('#code'); print('Spielcode:',code,'| Adresse:',await t.inner_text('#url'))
        # Kind mit falschem Code
        c2=await b.new_context(viewport={'width':1180,'height':820}); x=await c2.new_page(); watch(x,'kind2')
        await x.goto(B+'index.html'); await x.wait_for_timeout(800)
        await x.fill('#code','123'); await x.fill('#nick','Zinkblitz'); await x.click('#go'); print('kurzer Code:',await x.inner_text('#start-msg'))
        await x.fill('#code','000000'); await x.click('#go'); await x.wait_for_timeout(700); print('falscher Code:',await x.inner_text('#start-msg'))
        await c2.close()
        # Kind mit richtigem Code über QR-Adresse
        sc=await b.new_context(viewport={'width':1180,'height':820}); pg=await sc.new_page(); watch(pg,'kind')
        await pg.goto(B+'index.html?code='+code); await pg.wait_for_timeout(1500)
        print('Code vorausgefüllt:',await pg.input_value('#code'))
        await pg.click('#go'); print('ohne Name:',await pg.inner_text('#start-msg'))
        await pg.screenshot(path='/home/claude/atomtest/r1_start.jpg',type='jpeg',quality=80)
        await pg.fill('#nick','Funkenflug'); await pg.click('[data-lvl="1"]'); await pg.click('#go'); await pg.wait_for_selector('#xdone')
        await t.wait_for_timeout(3000); print('Lehrkraft nach Beitritt:',await t.inner_text('#count'))
        async def tap(sel): await pg.evaluate("s=>document.querySelector(s).click()",sel)
        for k in ['p','n','e']: await tap(f'[data-s="{k}"][data-d="1"]')
        await pg.click('#xdone')
        async def answer():
            for bt in await pg.query_selector_all('.ans'):
                if await pg.is_visible('#qnext'): break
                if await bt.is_enabled(): await bt.click()
            await pg.click('#qnext')
        await answer(); await pg.click('[data-act="first"]')
        for idx,z in enumerate(Z):
            if await pg.query_selector('#forge') is None: await answer()
            for _ in range(z-1): await tap('[data-s="p"][data-d="1"]')
            f=fill(z)
            for s in range(4):
                for _ in range(f[s]): await tap(f'[data-s="{s}"][data-d="1"]')
            await pg.click('#forge'); await pg.wait_for_selector('[data-act="next"]',timeout=9000)
            if idx==3:
                await t.wait_for_timeout(2800); await t.click('#admin-box summary'); print('Lehrkraft mittendrin:',await t.inner_text('#count'),'|',(await t.inner_text('#board')).replace('\n',' / '))
            await pg.click('[data-act="next"]')
            if await pg.query_selector('.ans') is not None and await pg.query_selector('#forge') is None and (await pg.inner_text('.eyebrow')).lower()=='profi-frage': await answer()
        await answer()
        for i,v in enumerate(['Protonen','Elektronen','2','8','voll']): await pg.select_option(f'#gap{i}',v)
        await pg.click('#satzbtn'); await pg.click('#resbtn'); await pg.wait_for_timeout(900)
        print('Kind am Ende:',await pg.inner_text('#r-title'),'|',await pg.inner_text('#net-note'))
        await t.wait_for_timeout(3000)
        print('Lehrkraft am Ende:',await t.inner_text('#count'),'|',(await t.inner_text('#podium')).replace('\n',' / '))
        print('Liste:',(await t.inner_text('#board')).replace('\n',' / '))
        await t.screenshot(path='/home/claude/atomtest/r2_lehrer.jpg',type='jpeg',quality=80,full_page=True)
        # Raum schließen, dann spielt das Kind noch einmal und sendet
        await t.click('#close'); await t.wait_for_timeout(900); await t.click('#close'); await t.wait_for_selector('#closed:not([hidden])'); print('Raum geschlossen: ja')
        await pg.click('[data-act="again"]'); await pg.wait_for_selector('#xdone')
        st=await pg.evaluate("fetch('http://127.0.0.1:8765/db/rooms/"+code+"/players/x.json?auth=A-u2',{method:'PUT',body:JSON.stringify({name:'x',score:1})}).then(r=>r.status)")
        print('Schreiben nach dem Schließen:',st)
        st2=await pg.evaluate("fetch('http://127.0.0.1:8765/db/rooms.json?auth=A-u2').then(r=>r.status)")
        print('Kind liest Rangliste:',st2)
        print('ERRORS:',errs)
        await b.close()
asyncio.run(main())
