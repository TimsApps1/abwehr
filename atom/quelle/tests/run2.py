import asyncio
from playwright.async_api import async_playwright
Z=[2,3,6,8,10,11,13,17,20]
def fill(e): return [min(e,2),min(max(e-2,0),8),min(max(e-10,0),8),max(e-18,0)]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':1180,'height':820}); errs=[]
        pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
        pg.on('pageerror',lambda e: errs.append('PAGEERROR '+str(e)))
        await pg.goto('file:///home/claude/atomtest/test.html'); await pg.wait_for_timeout(3500)
        print('fps:',await pg.inner_text('#fps'))
        await pg.screenshot(path='d1_start.jpg',type='jpeg',quality=80)
        await pg.fill('#code',''); await pg.click('[data-lvl="3"]'); await pg.click('#go')
        async def tap(sel): await pg.evaluate("s=>document.querySelector(s).click()",sel)
        for k in ['p','n','e','e','e']: await tap(f'#tray [data-t="{k}"][data-d="1"]')
        await tap('#tray [data-t="e"][data-d="-1"]')
        print('explore:',await pg.inner_text('#x-live'),'|',await pg.inner_text('#ro-count'),'|',await pg.inner_text('#ro-charge'))
        await pg.click('#xdone')
        async def answer():
            for bt in await pg.query_selector_all('.ans'):
                if await pg.is_visible('#qnext'): break
                if await bt.is_enabled(): await bt.click()
            fb=await pg.inner_text('#fb'); await pg.click('#qnext'); return fb
        await answer(); await answer(); await pg.click('[data-act="first"]'); await pg.wait_for_timeout(1500)
        async def ring(i):
            return await pg.evaluate("""i=>{var s=document.getElementById('stage').getBoundingClientRect(),c=document.querySelectorAll('.rl')[i].getBoundingClientRect();
              var cx=s.left+s.width/2,cy=s.top+s.height/2;return [cx,cy,cy-(c.top+c.height/2)]}""",i)
        async def place(i,n):
            for k in range(n):
                cx,cy,r=await ring(i); ang=2.55+k*0.15
                import math
                await pg.mouse.click(cx+math.cos(ang)*r, cy+math.sin(ang)*r*0.98)
        for idx,z in enumerate(Z[:2]):
            if await pg.query_selector('#forge') is None: await answer(); await pg.wait_for_timeout(1300)
            for _ in range(z-1): await tap('#tray [data-t="p"][data-d="1"]')
            f=fill(z)
            if idx==0:
                # Elektron ziehen: erst auf den Kern (Hinweis), dann auf Schale 1
                o=await (await pg.query_selector('#tray .orb.e')).bounding_box(); cx,cy,r=await ring(0)
                await pg.mouse.move(o['x']+20,o['y']+20); await pg.mouse.down(); await pg.mouse.move(cx,cy,steps=6); await pg.mouse.up()
                print(' auf Kern gezogen:',await pg.inner_text('#fb'))
                await pg.mouse.move(o['x']+20,o['y']+20); await pg.mouse.down(); await pg.mouse.move(cx-r,cy,steps=6); await pg.screenshot(path='d2_drag.jpg',type='jpeg',quality=80); await pg.mouse.up()
                print(' nach Ziehen:',await pg.inner_text('#s-live'))
                await place(0,2); print(' drei in Schale 1:',await pg.inner_text('#s-live'))
                await pg.click('#forge'); print(' falsch:',await pg.inner_text('#fb'))
                await pg.click('.rl[data-i="0"] button'); print(' nach Minus:',await pg.inner_text('#s-live'),'|',await pg.inner_text('#ro-charge'))
            else:
                for sidx in range(4): await place(sidx,f[sidx])
            got=await pg.inner_text('#s-live')
            if idx==5: await pg.screenshot(path='d3_plan.jpg',type='jpeg',quality=80)
            await pg.click('#forge')
            if idx==5: await pg.wait_for_timeout(260); await pg.screenshot(path='d4_forge.jpg',type='jpeg',quality=80)
            try: await pg.wait_for_selector('[data-act="next"]',timeout=6000)
            except Exception: print('  FEHLER bei',z,'|',got,'|',await pg.inner_text('#fb')); break
            print('mission',z,'ok |',got,'| score',await pg.inner_text('#h-score'))
            if idx==5: await pg.wait_for_timeout(900); await pg.screenshot(path='d5_card.jpg',type='jpeg',quality=80)
            if idx==1: break
            await pg.click('[data-act="next"]')
            if await pg.query_selector('.ans') is not None and await pg.query_selector('#forge') is None and (await pg.inner_text('.eyebrow')).lower()=='profi-frage': await answer()
        print('readout:',await pg.inner_text('#ro-count'))
        print('karte:',(await pg.inner_text('.karte')).replace('\n',' | '))
        await pg.click('[data-act="next"]'); await answer(); await pg.wait_for_timeout(1200)
        print('bauplan:',await pg.inner_text('#p-live'),'||',(await pg.inner_text('.tile')).replace('\n',' | '))
        print('ERRORS:',errs); await b.close()
asyncio.run(main())
