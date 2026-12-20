import asyncio
from playwright.async_api import async_playwright
def fill(e): return [min(e,2),min(max(e-2,0),8),min(max(e-10,0),8),max(e-18,0)]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':1180,'height':820}); errs=[]
        pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
        pg.on('pageerror',lambda e: errs.append('PAGEERROR '+str(e)))
        await pg.goto('file:///home/claude/atomtest/test.html'); await pg.wait_for_timeout(3000); await pg.screenshot(path='s0_start.jpg',type='jpeg',quality=80)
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
        await pg.fill('#code',''); await pg.fill('#nick','Funkenflug'); await tap('[data-lvl="3"]'); await tap('#go'); await pg.wait_for_timeout(400)
        print('Übersicht sofort:',await hubline()); await pg.wait_for_timeout(2500); print('nach 2,5 s:',await hubline())
        await pg.screenshot(path='k0_hub.jpg',type='jpeg',quality=80)
        # Aufträge
        await tap('.mod[data-m="auftraege"]'); await pg.wait_for_timeout(500)
        for step in range(11):
            while not await has('#forge'): await answer(); await pg.wait_for_timeout(250)
            z=[2,3,6,9,10,11,12,17,18,19,20][step]; f=fill(z)
            cur=await pg.evaluate("()=>[parseInt(document.querySelector('#tc-p').textContent,10)].concat([].map.call(document.querySelectorAll('.rl b'),function(b){return parseInt(b.textContent,10)}))")
            for _ in range(z-cur[0]): await tap('#tray [data-t="p"][data-d="1"]')
            for i in range(4):
                for _ in range(cur[1+i]-f[i]): await tap('.rl[data-i="%d"] button[data-d="-1"]'%i)
                for _ in range(f[i]-cur[1+i]): await tap('.rl[data-i="%d"] button[data-d="1"]'%i)
            await tap('#forge')
            if step<3: await pg.wait_for_timeout(1500); await pg.screenshot(path='hl%d.jpg'%step,type='jpeg',quality=80); print('  nach Schmieden:',(await txt('#panel-body'))[:220].replace('\n',' '))
            try: await pg.wait_for_selector('.karte',timeout=6000)
            except Exception: print('FEHLER',z,await txt('#fb')); break
            au=f[[i for i in range(4) if f[i]>0][-1]]; await tap('.au[data-k="%d"]'%au); await pg.wait_for_timeout(80)
            await tap('[data-act="next"]'); await pg.wait_for_timeout(300)
            if step<3: print(' danach:',(await txt('#panel-body'))[:220].replace('\n',' '))
            while await has('.ans') and not await has('#forge') and not await has('.mod'): await answer(); await pg.wait_for_timeout(200)
        print('Punkte',await txt('#h-score'))
        print('ERRORS:',errs); await b.close()
asyncio.run(main())
