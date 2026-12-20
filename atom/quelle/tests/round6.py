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
        print('Kurs:',await t.inner_text('#join-head'),'|',await t.inner_text('#r-kurs')); await t.select_option('#r-ds','4'); await t.select_option('#r-n','4'); await t.click('#r-start'); await t.wait_for_timeout(600)
        rd=db('rooms/'+code+'/meta/r'); print('Runde:',rd['tasks'],rd['st'],rd.get('kurs')); tk0=await pg.evaluate("()=>{var o={};window.ATOM_TASKS.forEach(function(t){o[t.id]=t.nv||'-'});return o}"); print('Niveaus:',[tk0[i] for i in rd['tasks']]); rd['tasks']=rd['tasks'][:8]
        tasks=await pg.evaluate("()=>{var o={};window.ATOM_TASKS.forEach(function(t){o[t.id]=t});return o}")
        for k,tid in enumerate(rd['tasks']):
            tk=tasks[tid]
            await pg.wait_for_function("t=>{var h=document.querySelector('#panel-body h2');return h&&h.innerText===t}",arg=tk['text'],timeout=9000)
            right=(k!=1)
            if tk['typ']=='wahl':
                await tap('.ans[data-i="%d"]'%(0 if right else 1))
                if k!=2: await tap('#rsend')
            else:
                z=tk['z'] if right else (tk['z']%19)+1; f=fill(z)
                cur=await pg.evaluate("()=>[parseInt(document.querySelector('#tc-p').textContent,10)].concat([].map.call(document.querySelectorAll('.rl b'),function(b){return parseInt(b.textContent,10)}))")
                for _ in range(z-cur[0]): await tap('#tray [data-t="p"][data-d="1"]')
                for _ in range(cur[0]-z): await tap('#tray [data-t="p"][data-d="-1"]')
                for i in range(4):
                    for _ in range(cur[1+i]-f[i]): await tap('.rl[data-i="%d"] button[data-d="-1"]'%i)
                    for _ in range(f[i]-cur[1+i]): await tap('.rl[data-i="%d"] button[data-d="1"]'%i)
                if k==0: await pg.screenshot(path='g1_bau.jpg',type='jpeg',quality=80)
                await tap('#rsend'); await pg.wait_for_timeout(200); print('  Knopf:',await txt('#rsend')); await pg.wait_for_timeout(600)
                if k!=2: await tap('#rsend')
            await pg.wait_for_timeout(300); print(k+1,tk['typ'],tid,'| Kind:',await txt('#panel-body h2'),'|',(await txt('#panel-body .eyebrow')))
            if k==0:
                await joinS(); await pg.wait_for_timeout(2600); print('  nach Neuladen:',await txt('#panel-body h2'))
            await t.wait_for_timeout(2800); print('  Lehrkraft:',await t.inner_text('#r-stat'),'| Knopf:',await t.inner_text('#r-next'))
            if k==0: await t.screenshot(path='g2_lehrer_frage.jpg',type='jpeg',quality=80)
            await t.click('#r-next'); await t.click('#r-next'); await pg.wait_for_timeout(2600)
            print('  Auflösung Kind:',await txt('#panel-body h2'),'|',(await txt('#panel-body .fb')),'|',(await txt('#panel-body .merk')).replace('\n',' ')[:60])
            await t.wait_for_timeout(600); print('  Lehrkraft:',await t.inner_text('#r-stat'),'| Knopf:',await t.inner_text('#r-next'),'|',(await t.inner_text('#r-sol')).replace('\n',' ')[-90:])
            if k==1:
                await t.click('#r-explain'); await t.wait_for_timeout(300)
                if await t.is_visible('#ex-model'): await t.click('#ex-model')
                print('  Regel verborgen:',not await t.is_visible('#ex-stat'),'| Zähler:',await t.inner_text('#ex-count'),'| Kopf:',await t.inner_text('#ex-head')); await t.click('#ex-rule')
                print('  Seite höher als Fenster:',await t.evaluate('()=>document.documentElement.scrollHeight>window.innerHeight+4'),await t.evaluate('()=>document.documentElement.scrollHeight'))
                print('  ERKLÄREN:',await t.inner_text('#ex-text'),'|',await t.inner_text('#ex-stat'),'| Hinweis:',(await t.inner_text('#ex-hint'))[:60])
                await t.screenshot(path='h1_erklaeren.jpg',type='jpeg',quality=80)
                if await t.is_visible('.exopt'):
                    await t.click('.exopt >> nth=0'); print('  aufgedeckt:',(await t.inner_text('#ex-opts li >> nth=0')).replace('\n',' ')[:110])
                await t.click('#ex-ctl button[data-x="0"][data-d="1"]'); print('  nach Plus:',await t.inner_text('#ex-stat'))
                if await t.is_visible('#ex-sol'): await t.click('#ex-sol'); print('  Lösung:',await t.inner_text('#ex-stat'))
                await t.screenshot(path='h2_erklaeren_loesung.jpg',type='jpeg',quality=80)
                await t.click('#ex-close'); print('  zurück, Runde sichtbar:',await t.is_visible('#r-next'))
            if k==0: await t.screenshot(path='g3_lehrer_loesung.jpg',type='jpeg',quality=80); await pg.screenshot(path='g4_kind_loesung.jpg',type='jpeg',quality=80)
            await t.wait_for_timeout(1100); await t.click('#r-next'); await t.wait_for_timeout(500)
        await pg.wait_for_timeout(2600); print('Ende Kind:',(await txt('#panel-body')).replace('\n',' | ')[:170])
        print('Ende Lehrkraft:',(await t.inner_text('#r-pod')).replace('\n',' ')[:90],'|',await t.inner_text('#r-stat'))
        await t.screenshot(path='g5_lehrer_ende.jpg',type='jpeg',quality=80)
        print('DB:',db('rooms/'+code+'/players'))
        await t.wait_for_timeout(1600); await t.click('#r-stop'); print('Schließen-Knopf:',await t.inner_text('#r-stop')); await t.wait_for_timeout(900); await t.click('#r-stop'); await pg.wait_for_timeout(2800); print('nach Schließen Kind:',await txt('#panel-body h2'),'| Lehrkraft idle sichtbar:',await t.is_visible('#r-start'))
        print('ERRORS:',errs); await b.close()
asyncio.run(main())
