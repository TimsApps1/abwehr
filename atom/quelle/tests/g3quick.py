import asyncio,time
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':1180,'height':820}); errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto('file:///home/claude/atomtest/test.html'); await pg.wait_for_timeout(3000); await pg.evaluate("()=>{window.__g3=1}")
        async def tap(sel): await pg.evaluate("s=>{var e=document.querySelector(s);if(e)e.click()}",sel)
        async def txt(sel): return await pg.evaluate("s=>{var e=document.querySelector(s);return e?e.innerText:''}",sel)
        await pg.fill('#code',''); await pg.fill('#nick','Testi'); await tap('#go'); await pg.wait_for_timeout(1500)
        await tap('.mod[data-m="gold"]'); await tap('[data-act="gguess"]'); await pg.wait_for_timeout(1000)
        t0=time.time(); f0=await pg.evaluate("()=>new Promise(r=>{var n=0,s=performance.now();function f(){n++;if(performance.now()-s<2000)requestAnimationFrame(f);else r(n/2)}requestAnimationFrame(f)})"); print('fps leer',f0)
        for i in range(10): await tap('[data-act="gshoot"][data-n="1"]'); await pg.wait_for_timeout(100)
        await pg.wait_for_timeout(800)
        for i in range(3): await tap('[data-act="gshoot"][data-n="50"]'); await pg.wait_for_timeout(1500)
        await tap('[data-act="gshoot"][data-n="10"]'); await pg.wait_for_timeout(400); await pg.screenshot(path='g1_flug.jpg',type='jpeg',quality=80)
        await pg.wait_for_timeout(1500); await pg.screenshot(path='g2_folie.jpg',type='jpeg',quality=80)
        print('zähler',await txt('#g-n'),await txt('#g-b'),'gq',await pg.evaluate("()=>document.getElementById('gold3')&&!document.getElementById('gold3').hidden"))
        await tap('#g-next'); await pg.wait_for_timeout(200)
        for k in range(6):
            n=await pg.evaluate("()=>document.querySelectorAll('.ans').length")
            if not n: break
            for i in range(n):
                await pg.evaluate("i=>{var b=document.querySelectorAll('.ans')[i];if(b&&!b.disabled)b.click()}",i); await pg.wait_for_timeout(100)
                if await pg.evaluate("()=>{var q=document.getElementById('qnext');return q&&!q.hidden}"): await tap('#qnext'); break
            await pg.wait_for_timeout(200)
        await pg.wait_for_timeout(700); await pg.screenshot(path='g3_zoom.jpg',type='jpeg',quality=80); await pg.wait_for_timeout(1500)
        bx=await pg.locator('#gold').bounding_box()
        await pg.mouse.click(bx['x']+bx['width']*0.04,bx['y']+bx['height']*0.5-25); await pg.wait_for_timeout(900); await pg.screenshot(path='g4_flug.jpg',type='jpeg',quality=80); await pg.wait_for_timeout(1500)
        print('live',await txt('#g-live'))
        await pg.mouse.click(bx['x']+bx['width']*0.04,bx['y']+bx['height']*0.5+2); await pg.wait_for_timeout(1300); await pg.screenshot(path='g5_treffer.jpg',type='jpeg',quality=80); await pg.wait_for_timeout(1500)
        print('nach Treffer',(await txt('h2'))[:60]); print('ERR',errs[:5],'zeit',round(time.time()-t0))
        await b.close()
asyncio.run(main())
