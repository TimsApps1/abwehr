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
        await tap('.mod[data-m="isotop"]'); print('iso:',await txt('h2')); await tap('[data-act="iguess"]'); await pg.wait_for_timeout(300)
        for mass,start in ((35,10),(37,12)):
            print(' bauen:',await txt('h2'),'| Readout sichtbar:',await has('#readout'))
            await tap('[data-act="icheck"]'); print('  falsch:',await txt('#fb'))
            for _ in range(mass-17-start): await tap('#tray [data-t="n"][data-d="1"]')
            if mass==35: await pg.screenshot(path='m1_iso_bau.jpg',type='jpeg',quality=80)
            await tap('[data-act="icheck"]'); await pg.wait_for_timeout(300); print('  richtig:',await txt('h2')); await tap('[data-act="inext"]'); await pg.wait_for_timeout(300)
        while await has('.ans'): print(' Q:',(await answer())[:60]); await pg.wait_for_timeout(200)
        print(' mischen:',await txt('h2'),'|',await txt('#i-avg')); await tap('[data-act="imixcheck"]'); print('  falsch:',await txt('#fb'))
        for d in ('10','10','1','1','1','1','1'): await tap('[data-act="imix"][data-d="%s"]'%d)
        print('  jetzt:',await txt('#i-a'),await txt('#i-avg')); await pg.screenshot(path='m2_iso_mix.jpg',type='jpeg',quality=80)
        await tap('[data-act="imixcheck"]'); await pg.wait_for_timeout(200); print('  ',await txt('#fb')); await tap('[data-act="iend"]'); print(' ende:',await txt('h2'),'|',(await txt('#panel-body p'))[:90])
        await tap('[data-act="ilast"]'); await pg.wait_for_timeout(200)
        while await has('.ans'): print(' Q:',(await answer())[:60]); await pg.wait_for_timeout(200)
        await pg.wait_for_timeout(300); print('Übersicht:',await hubline(),'| Punkte',await txt('#h-score'))
        await tap('.mod[data-m="pse"]'); print('pse:',await txt('h2')); await tap('[data-act="pgo"]'); await pg.wait_for_timeout(200)
        await tap('.raster button[data-r="2"][data-c="1"]'); print(' falsch 1:',await txt('#fb')); await tap('.raster button[data-r="1"][data-c="3"]'); print(' falsch 2:',(await txt('#fb'))[:110])
        for z in [1,4,5,7,8,13,14,15,16]:
            f=[x for x in fill(z) if x>0]; h=await txt('h2')
            await tap('.raster button[data-r="%d"][data-c="%d"]'%(len(f),f[-1])); await pg.wait_for_timeout(120)
            if z==8: print(' nach',h,':',await txt('#fb')); await pg.screenshot(path='n1_pse.jpg',type='jpeg',quality=80)
        print(' fertig:',await txt('h2')); await pg.screenshot(path='n2_pse_voll.jpg',type='jpeg',quality=80); await tap('[data-act="pq"]'); await pg.wait_for_timeout(200)
        while await has('.ans'): print(' Q:',(await answer())[:70]); await pg.wait_for_timeout(200)
        await pg.wait_for_timeout(300); print('Übersicht:',await hubline(),'| Punkte',await txt('#h-score'))
        print('ERRORS:',errs); await b.close()
asyncio.run(main())
