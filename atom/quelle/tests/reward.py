import asyncio,json,urllib.request
from playwright.async_api import async_playwright
B='http://127.0.0.1:8765/'
def fill(e): return [min(e,2),min(max(e-2,0),8),min(max(e-10,0),8),max(e-18,0)]
def db(path): return json.loads(urllib.request.urlopen(B+'db/'+path+'.json?auth=T-teacher').read())
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-proxy-server'])
        errs=[]
        def watch(pg,tag):
            pg.on('console',lambda m: errs.append(tag+': '+m.text) if m.type=='error' else None)
            pg.on('pageerror',lambda e: errs.append(tag+' PAGEERROR '+str(e)))
        tc=await b.new_context(viewport={'width':1280,'height':720}); t=await tc.new_page(); watch(t,'lehrer')
        await t.goto(B+'lehrer.html'); await t.wait_for_selector('#login:not([hidden])')
        await t.fill('#email','tim@example.org'); await t.fill('#password','geheim'); await t.click('#login-go'); await t.wait_for_selector('#closed:not([hidden]),#join:not([hidden])')
        await t.wait_for_timeout(700); print('Übersicht:',(await t.inner_text('#closed')).replace('\n',' | ')[:150])
        await t.click('#open'); await t.wait_for_selector('#join:not([hidden])'); cg=await t.inner_text('#code'); await t.click('#switch'); await t.wait_for_timeout(800)
        print('nach G:',(await t.inner_text('#rooms')).replace('\n',' '),'| G-Knopf sichtbar:',await t.is_visible('#open'),'| E-Knopf:',await t.is_visible('#open-e'))
        await t.click('#open-e')
        await t.wait_for_selector('#join:not([hidden])'); code=await t.inner_text('#code'); print('Spielcode',code)
        sc=await b.new_context(viewport={'width':1180,'height':820}); pg=await sc.new_page(); watch(pg,'kind')
        async def tap(sel): await pg.evaluate("s=>{var e=document.querySelector(s);if(e)e.click()}",sel)
        async def txt(sel,page=None): return await (page or pg).evaluate("s=>{var e=document.querySelector(s);return e?e.innerText:''}",sel)
        async def joinS():
            await pg.goto(B+'index.html?code='+code); await pg.wait_for_timeout(2000)
            await pg.fill('#nick','Funkenflug'); await tap('[data-lvl="2"]'); await tap('#go'); await pg.wait_for_timeout(1200)
        await joinS(); print('Kind im Spiel:',await txt('#panel-body h2'))
        await t.wait_for_timeout(2800); print('Lehrkraft:',await t.inner_text('#count'))
        RES=[]
        for rnd in range(2):
            await t.select_option('#r-ds','4'); await t.select_option('#r-n','4'); await t.wait_for_timeout(1600); await t.click('#r-start'); await t.wait_for_timeout(700)
            rd=db('rooms/'+code+'/meta/r'); tasks=await pg.evaluate("()=>{var o={};window.ATOM_TASKS.forEach(function(t){o[t.id]=t});return o}")
            for k,tid in enumerate(rd['tasks']):
                tk=tasks[tid]; right=(rnd==1) or k==0
                await pg.wait_for_function("t=>{var h=document.querySelector('#panel-body h2');return h&&h.innerText===t}",arg=tk['text'],timeout=9000)
                if tk['typ']=='wahl':
                    await tap('.ans[data-i="%d"]'%(0 if right else 1)); await tap('#rsend')
                else:
                    z=tk['z'] if right else (tk['z']%19)+1; f=fill(z)
                    cur=await pg.evaluate("()=>[parseInt(document.querySelector('#tc-p').textContent,10)].concat([].map.call(document.querySelectorAll('.rl b'),function(b){return parseInt(b.textContent,10)}))")
                    for _ in range(z-cur[0]): await tap('#tray [data-t="p"][data-d="1"]')
                    for _ in range(cur[0]-z): await tap('#tray [data-t="p"][data-d="-1"]')
                    for i in range(4):
                        for _ in range(cur[1+i]-f[i]): await tap('.rl[data-i="%d"] button[data-d="-1"]'%i)
                        for _ in range(f[i]-cur[1+i]): await tap('.rl[data-i="%d"] button[data-d="1"]'%i)
                    await tap('#rsend'); await pg.wait_for_timeout(700); await tap('#rsend')
                await t.wait_for_timeout(2800); await t.click('#r-next'); await t.wait_for_timeout(1700); await t.click('#r-next'); await t.wait_for_timeout(1700)
            await pg.wait_for_timeout(2800); print('Runde',rnd+1,'Kind:',(await txt('#panel-body')).replace('\n',' | ')[:220])
            print('  Lehrkraft:',await t.inner_text('#r-stat'))
            await t.click('#r-stop'); await t.wait_for_timeout(900); await t.click('#r-stop'); await pg.wait_for_timeout(3000)
        await t.wait_for_timeout(2800); print('BELOHNUNGEN:',(await t.inner_text('#reward')).replace('\n',' | ')[:420])
        await t.screenshot(path='p1_belohnungen.jpg',type='jpeg',quality=80,full_page=True)
        print('DB:',db('rooms/'+code+'/players'))
        print('ERRORS:',errs); await b.close()
asyncio.run(main())
