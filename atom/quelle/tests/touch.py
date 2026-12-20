import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        c=await b.new_context(viewport={'width':1180,'height':820},has_touch=True); pg=await c.new_page(); errs=[]
        pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('file:///home/claude/atomtest/test.html'); await pg.wait_for_timeout(2500)
        await pg.fill('#code',''); await pg.fill('#nick','Tipptest'); await pg.tap('[data-lvl="2"]'); await pg.tap('#go'); await pg.wait_for_timeout(600)
        async def val(): return await pg.evaluate("()=>document.querySelector('#readout')?document.querySelector('#readout').innerText.replace(/\\n/g,' '):''")
        bx=await pg.locator('#tray [data-t="p"][data-d="1"]').bounding_box(); x=bx['x']+bx['width']/2; y=bx['y']+bx['height']/2
        print('vorher:',(await val())[:60])
        for i in range(5): await pg.touchscreen.tap(x,y); await pg.wait_for_timeout(90)
        await pg.wait_for_timeout(300); print('nach 5 schnellen Tippern:',(await val())[:60])
        print('Zoom:',await pg.evaluate("()=>window.visualViewport?window.visualViewport.scale:1"),'ERR',errs); await b.close()
asyncio.run(main())
