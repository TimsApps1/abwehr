import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':1180,'height':820}); errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/atomtest/test_hook.html'); await pg.wait_for_timeout(2500)
        for z,nm in [(11,'Na'),(18,'Ar'),(7,'N')]:
            await pg.evaluate("z=>{var a=window.__t;a.setAtom(z,a.EL[z][2],a.fill(z))}",z); await pg.wait_for_timeout(1200)
            await pg.screenshot(path=f'e_{nm}.jpg',type='jpeg',quality=80)
        await pg.evaluate("()=>window.__t.setView(false)"); await pg.evaluate("z=>{var a=window.__t;a.setAtom(11,12,a.fill(11))}",17); await pg.wait_for_timeout(500); await pg.screenshot(path='e_Na_flat.jpg',type='jpeg',quality=80)
        print(await pg.evaluate('()=>JSON.stringify(window.__t.A.shells)'));print('3D aktiv:',await pg.evaluate("()=>!!window.__t.T"),'ERR',errs)
        await b.close()
asyncio.run(main())
