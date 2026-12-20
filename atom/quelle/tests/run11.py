import asyncio
from playwright.async_api import async_playwright
def fill(e): return [min(e,2),min(max(e-2,0),8),min(max(e-10,0),8),max(e-18,0)]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':1180,'height':820}); errs=[]
        pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
        pg.on('pageerror',lambda e: errs.append('PAGEERROR '+str(e)))
        await pg.goto('file:///home/claude/atomtest/test.html'); await pg.wait_for_timeout(3000)
        async def tap(sel): await pg.evaluate("s=>{var e=document.querySelector(s);if(e)e.click()}",sel)
        async def has(sel): return await pg.evaluate("s=>{var e=document.querySelector(s);return !!e&&!e.hidden&&e.offsetParent!==null}",sel)
        async def txt(sel): return await pg.evaluate("s=>{var e=document.querySelector(s);return e?e.innerText:''}",sel)
        async def answer():
            n=await pg.evaluate("()=>document.querySelectorAll('.ans').length")
            for i in range(n):
                if await has('#qnext'): break
                await pg.evaluate("i=>{var b=document.querySelectorAll('.ans')[i];if(!b.disabled)b.click()}",i)
            t=await txt('h2'); await tap('#qnext'); return t
        async def hubline(): return (await pg.evaluate("()=>[].map.call(document.querySelectorAll('.mod'),function(m){return m.querySelector('i').innerText}).join(' / ')"))
        await pg.fill('#code',''); await pg.fill('#nick','Funkenflug'); await tap('[data-lvl="2"]'); await tap('#go'); await pg.wait_for_timeout(400)
        print('Übersicht sofort:',await hubline()); await pg.wait_for_timeout(2500); print('nach 2,5 s:',await hubline())
        await pg.screenshot(path='k0_hub.jpg',type='jpeg',quality=80)
        # Goldfolie
        await tap('.mod[data-m="gold"]'); print('gold:',await txt('h2')); await tap('[data-act="gguess"]'); await pg.wait_for_timeout(300)
        print(' 50er gesperrt:',await pg.evaluate("()=>document.querySelector('#g-50').disabled"))
        for i in range(10): await tap('[data-act="gshoot"][data-n="1"]'); await pg.wait_for_timeout(120)
        await pg.wait_for_timeout(900)
        for i in range(2): await tap('#g-50'); await pg.wait_for_timeout(1700)
        await pg.screenshot(path='k1_folie.jpg',type='jpeg',quality=80)
        print(' Zähler:',await txt('#g-n'),await txt('#g-t'),await txt('#g-d'),await txt('#g-b'),'| weiter sichtbar:',await has('#g-next'))
        await tap('#g-next'); await pg.wait_for_timeout(200)
        while await has('.ans'): print(' Q:',(await answer())[:60]); await pg.wait_for_timeout(200)
        print(' zielen:',await txt('h2')); bx=await pg.locator('#gold').bounding_box()
        await pg.mouse.click(bx['x']+bx['width']*0.04,bx['y']+bx['height']*0.3); await pg.wait_for_timeout(2500); print(' Schuss daneben:',await txt('#g-live'))
        await pg.mouse.click(bx['x']+bx['width']*0.04,bx['y']+bx['height']*0.5-25); await pg.wait_for_timeout(2500); print(' Schuss nah:',await txt('#g-live'))
        await pg.mouse.click(bx['x']+bx['width']*0.04,bx['y']+bx['height']*0.5+2); await pg.wait_for_timeout(3500); print(' Schuss Mitte:',await txt('#g-live'),'|',(await txt('#g-won'))[:60])
        await pg.screenshot(path='k2_atom.jpg',type='jpeg',quality=80)
        await tap('[data-act="gend"]'); print(' ende:',await txt('h2')); await tap('[data-act="gdone"]'); await pg.wait_for_timeout(300); print('Übersicht:',await hubline(),'| Punkte',await txt('#h-score'))
        print('ERRORS:',errs); await b.close()
asyncio.run(main())
