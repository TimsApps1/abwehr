import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':1180,'height':820}); errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/atomtest/test.html'); await pg.wait_for_timeout(3000)
        await pg.screenshot(path='st_3d.jpg',type='jpeg',quality=80)
        await pg.click('#b-view'); await pg.wait_for_timeout(600); await pg.screenshot(path='st_flat.jpg',type='jpeg',quality=80)
        print('ERR',errs); await b.close()
asyncio.run(main())
