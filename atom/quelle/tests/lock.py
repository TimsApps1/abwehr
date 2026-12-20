import asyncio
from playwright.async_api import async_playwright
B='http://127.0.0.1:8765/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-proxy-server'])
        errs=[]
        tc=await b.new_context(viewport={'width':1280,'height':900}); t=await tc.new_page(); t.on('pageerror',lambda e: errs.append('lehrer '+str(e)))
        await t.goto(B+'lehrer.html'); await t.wait_for_selector('#login:not([hidden])')
        await t.fill('#email','tim@example.org'); await t.fill('#password','geheim'); await t.click('#login-go'); await t.wait_for_selector('#closed:not([hidden])'); await t.wait_for_timeout(600)
        await t.click('#open'); await t.wait_for_selector('#join:not([hidden])'); code=await t.inner_text('#code'); await t.wait_for_timeout(2800)
        print('Schalter am Anfang:',(await t.inner_text('#locks')).replace('\n',' ')[:170])
        sc=await b.new_context(viewport={'width':1180,'height':820}); pg=await sc.new_page(); pg.on('pageerror',lambda e: errs.append('kind '+str(e)))
        async def hubline(): return await pg.evaluate("()=>[].map.call(document.querySelectorAll('.mod'),function(m){return m.querySelector('i').innerText}).join(' / ')")
        await pg.goto(B+'index.html?code='+code); await pg.wait_for_timeout(2000)
        await pg.fill('#nick','Funkenflug'); await pg.evaluate("()=>{document.querySelector('[data-lvl=\"2\"]').click();document.querySelector('#go').click()}"); await pg.wait_for_timeout(700)
        print('Kind sofort:',await hubline()); await pg.wait_for_timeout(2500); print('Kind nach 2,5 s:',await hubline())
        await t.click('#locks input[data-m="probier"]'); await t.click('#locks input[data-m="auftraege"]'); await pg.wait_for_timeout(3000); print('nach Freischalten:',await hubline())
        await t.click('#locks input[data-m="gold"]'); await t.click('#locks input[data-m="probier"]'); await t.click('#locks input[data-m="auftraege"]'); await pg.wait_for_timeout(3000); print('alles gesperrt:',await hubline(),'|',await pg.evaluate("()=>document.querySelector('#panel-body .dim')?document.querySelector('#panel-body .dim').innerText:''"))
        await t.wait_for_timeout(2600); print('Schalter danach:',(await t.inner_text('#locks')).replace('\n',' ')[:120])
        await t.screenshot(path='k3_lehrer_schalter.jpg',type='jpeg',quality=80)
        print('ERRORS:',errs); await b.close()
asyncio.run(main())
