import asyncio,json,urllib.request,subprocess,time
from playwright.async_api import async_playwright
B='http://127.0.0.1:8765/'
def db(path): return json.loads(urllib.request.urlopen(B+'db/'+path+'.json?auth=T-teacher').read())
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-proxy-server'])
        errs=[]
        tc=await b.new_context(viewport={'width':1280,'height':900}); t=await tc.new_page(); t.on('pageerror',lambda e: errs.append('lehrer '+str(e)))
        await t.goto(B+'lehrer.html'); await t.wait_for_selector('#login:not([hidden])')
        await t.fill('#email','tim@example.org'); await t.fill('#password','geheim'); await t.click('#login-go'); await t.wait_for_selector('#closed:not([hidden])'); await t.wait_for_timeout(600)
        await t.click('#open'); await t.wait_for_selector('#join:not([hidden])'); code=await t.inner_text('#code'); await t.wait_for_timeout(2800)
        for m in ['auftraege']: await t.click('#locks input[data-m="%s"]'%m); await t.wait_for_timeout(1500)
        sc=await b.new_context(viewport={'width':1180,'height':820}); pg=await sc.new_page(); pg.on('pageerror',lambda e: errs.append('kind '+str(e)))
        async def tap(sel): await pg.evaluate("s=>{var e=document.querySelector(s);if(e)e.click()}",sel)
        async def txt(sel): return await pg.evaluate("s=>{var e=document.querySelector(s);return e?e.innerText:''}",sel)
        await pg.goto(B+'index.html?code='+code); await pg.wait_for_timeout(2000)
        await pg.fill('#nick','Funkenflug'); await tap('[data-lvl="2"]'); await tap('#go'); await pg.wait_for_timeout(3000)
        # 1: Goldfolie, Lehrkraft schaltet um
        await tap('.mod[data-m="gold"]'); await tap('[data-act="gguess"]'); await pg.wait_for_timeout(300)
        for i in range(5): await tap('[data-act="gshoot"][data-n="1"]'); await pg.wait_for_timeout(150)
        await t.click('#locks input[data-m="isotop"]'); await pg.wait_for_timeout(3500)
        print('1 nach Umschalten noch im Versuch:',await txt('h2'),'| Schüsse',await txt('#g-n'))
        # 6: Drehen
        await pg.wait_for_timeout(1500); await pg.screenshot(path='q2_vor_drehen.jpg',type='jpeg',quality=70); n0='Bild'
        await pg.set_viewport_size({'width':820,'height':1180}); await pg.wait_for_timeout(600); await pg.screenshot(path='q3_nach_drehen.jpg',type='jpeg',quality=70); n1='Bild'
        print('6 Treffer vor/nach Drehen:',n0,n1); await pg.set_viewport_size({'width':1180,'height':820}); await pg.wait_for_timeout(400)
        # 2: Knopf zur Übersicht
        print('2 Knopf sichtbar:',await pg.is_visible('#b-hub')); await pg.click('#b-hub'); await pg.wait_for_timeout(300); print('  danach:',await txt('h2'),'| Knopf sichtbar:',await pg.is_visible('#b-hub'))
        # 3: Auftrag, dann Klassenrunde, dann zurück
        await tap('.mod[data-m="auftraege"]'); await pg.wait_for_timeout(500)
        while await pg.evaluate("()=>!!document.querySelector('.ans')&&!document.querySelector('#forge')"):
            await pg.evaluate("()=>{var a=document.querySelectorAll('.ans');for(var i=0;i<a.length;i++){if(!a[i].disabled){a[i].click();if(document.querySelector('#qnext'))break}}var q=document.querySelector('#qnext');if(q)q.click()}"); await pg.wait_for_timeout(200)
        before=await txt('h2'); print('3 im Auftrag:',before[:60])
        await pg.set_viewport_size({'width':820,'height':1180}); await pg.wait_for_timeout(400)
        for i in range(3): await tap('.rl[data-i="0"] button[data-d="1"]')
        await tap('#tray [data-t="p"][data-d="1"]'); await pg.wait_for_timeout(300); await pg.screenshot(path='q1_hoch_schalen.jpg',type='jpeg',quality=80)
        print('  Schilder sichtbar:',await pg.evaluate("()=>[].map.call(document.querySelectorAll('.rl'),function(r){return r.style.display!=='none'?1:0}).join('')"))
        await pg.set_viewport_size({'width':1180,'height':820}); await pg.wait_for_timeout(300)
        await t.select_option('#r-ds','2'); await t.select_option('#r-n','4'); await t.wait_for_timeout(1600); await t.click('#r-start'); await pg.wait_for_timeout(3000)
        print('  Runde läuft:',(await txt('#panel-body .eyebrow'))[:40])
        await t.wait_for_timeout(1600); await t.click('#r-stop'); await t.wait_for_timeout(900); await t.click('#r-stop'); await pg.wait_for_timeout(3500)
        print('  nach Abbruch zurück:',(await txt('h2'))[:60],'| gleicher Auftrag:',(await txt('h2'))==before)
        # 4: ohne Verbindung starten, Server später an
        print('ERRORS:',errs); await b.close()
asyncio.run(main())
