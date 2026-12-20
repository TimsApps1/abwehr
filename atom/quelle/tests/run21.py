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
        await pg.fill('#code',''); await pg.fill('#nick','Funkenflug'); await tap('[data-lvl="2"]'); await tap('#go'); await pg.wait_for_timeout(400)
        print('Übersicht sofort:',await hubline()); await pg.wait_for_timeout(2500); print('nach 2,5 s:',await hubline())
        await pg.screenshot(path='k0_hub.jpg',type='jpeg',quality=80)
        # Goldfolie
        await tap('.mod[data-m="gold"]'); print('gold:',await txt('h2')); await tap('[data-act="gguess"]'); await pg.wait_for_timeout(300)
        for i in range(10): await tap('[data-act="gshoot"][data-n="1"]'); await pg.wait_for_timeout(120)
        await pg.wait_for_timeout(900)
        for i in range(3): await tap('[data-act="gshoot"][data-n="50"]'); await pg.wait_for_timeout(1700)
        await tap('[data-act="gshoot"][data-n="10"]'); await pg.wait_for_timeout(420); await pg.screenshot(path='k0_flug.jpg',type='jpeg',quality=80); await pg.wait_for_timeout(900)
        await pg.screenshot(path='k1_folie.jpg',type='jpeg',quality=80)
        print(' Zähler:',await txt('#g-n'),await txt('#g-t'),await txt('#g-d'),await txt('#g-b'),'| weiter sichtbar:',await has('#g-next'))
        await tap('#g-next'); await pg.wait_for_timeout(200)
        while await has('.ans'): print(' Q:',(await answer())[:60]); await pg.wait_for_timeout(200)
        await pg.wait_for_timeout(700); await pg.screenshot(path='k15_zoom.jpg',type='jpeg',quality=80); await pg.wait_for_timeout(1200)
        print(' zielen:',await txt('h2')); bx=await pg.locator('#gold').bounding_box()
        await pg.mouse.click(bx['x']+bx['width']*0.04,bx['y']+bx['height']*0.3); await pg.wait_for_timeout(2500); print(' Schuss daneben:',await txt('#g-live'))
        await pg.mouse.click(bx['x']+bx['width']*0.04,bx['y']+bx['height']*0.5-25); await pg.wait_for_timeout(2500); print(' Schuss nah:',await txt('#g-live'))
        await pg.mouse.click(bx['x']+bx['width']*0.04,bx['y']+bx['height']*0.5+2); await pg.wait_for_timeout(1500); await pg.screenshot(path='k3_treffer.jpg',type='jpeg',quality=80); await pg.wait_for_timeout(2000); print(' Schuss Mitte:',await txt('#g-live'),'|',(await txt('#g-won'))[:60])
        await pg.screenshot(path='k2_atom.jpg',type='jpeg',quality=80)
        await tap('[data-act="gend"]'); print(' ende:',await txt('h2')); await tap('[data-act="gdone"]'); await pg.wait_for_timeout(300); print('Übersicht:',await hubline(),'| Punkte',await txt('#h-score'))
        # Kern und Hülle
        await tap('.mod[data-m="probier"]'); await pg.wait_for_timeout(300); await pg.screenshot(path='p1_teilchen.jpg',type='jpeg',quality=80); await tap('[data-act="pgo"]'); await pg.wait_for_timeout(200)
        while await has('.ans'): print(' Q:',(await answer())[:60]); await pg.wait_for_timeout(200)
        for k in ['p','n','e']: await tap(f'#tray [data-t="{k}"][data-d="1"]')
        await tap('#xdone'); await pg.wait_for_timeout(200)
        while await has('.ans'): await answer(); await pg.wait_for_timeout(200)
        print('nach Kern und Hülle:',await hubline())
        # Abreißen
        await tap('.mod[data-m="abreiss"]'); await tap('[data-act="guess"]')
        for i in range(11): await tap('#ripbtn'); await pg.wait_for_timeout(50)
        await pg.wait_for_timeout(500); await pg.screenshot(path='a1_balken.jpg',type='jpeg',quality=80); await tap('#ripbtn'); await pg.wait_for_timeout(200)
        while await has('.ans'):
            print(' Q:',(await answer())[:60]); await pg.wait_for_timeout(200)
            if not await has('.ans'): await pg.screenshot(path='a2_schalen.jpg',type='jpeg',quality=80)
        await tap('[data-act="first"]'); await pg.wait_for_timeout(300); print('nach Abreißen:',await hubline())
        # Prüfung ohne Karten
        await tap('.mod[data-m="pruefung"]'); print('Prüfung ohne Karten:',await txt('h2')); await tap('[data-act="tohub"]')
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
            try: await pg.wait_for_selector('.karte',timeout=6000)
            except Exception: print('FEHLER',z,await txt('#fb')); break
            au=f[[i for i in range(4) if f[i]>0][-1]]; await tap('.au[data-k="%d"]'%au); await pg.wait_for_timeout(80)
            await tap('[data-act="next"]'); await pg.wait_for_timeout(200)
            while await has('.ans') and not await has('#forge') and not await has('.mod'): await answer(); await pg.wait_for_timeout(200)
        await pg.wait_for_timeout(300); print('nach Aufträgen:',await hubline(),'| Punkte',await txt('#h-score'),'| Album',await txt('#h-album'))
        await pg.evaluate("()=>{var s=JSON.parse(localStorage.getItem('atomschmiede-w1'));s.best=4395;localStorage.setItem('atomschmiede-w1',JSON.stringify(s))}"); await pg.reload(); await pg.wait_for_timeout(2500); await pg.fill('#nick','Funkenflug'); await tap('#go'); await pg.wait_for_timeout(800)
        # Wiederholen
        await tap('.mod[data-m="auftraege"]'); await pg.wait_for_timeout(500); print('Wiederholen:',await txt('h2'))
        await tap('[data-act="quick"]'); await pg.wait_for_timeout(500)
        for step in range(3):
            print(' Schritt',step,':',(await txt('h2'))[:60],'| forge:',await has('#forge'))
            k=0
            while not await has('#forge') and k<8: k+=1; print('   frage:',(await txt('h2'))[:50]); await answer(); await pg.wait_for_timeout(250)
            z=[2,3,6][step]; f=fill(z)
            cur=await pg.evaluate("()=>[parseInt(document.querySelector('#tc-p').textContent,10)].concat([].map.call(document.querySelectorAll('.rl b'),function(b){return parseInt(b.textContent,10)}))")
            for _ in range(z-cur[0]): await tap('#tray [data-t="p"][data-d="1"]')
            for _ in range(cur[0]-z): await tap('#tray [data-t="p"][data-d="-1"]')
            for i in range(4):
                for _ in range(cur[1+i]-f[i]): await tap('.rl[data-i="%d"] button[data-d="-1"]'%i)
                for _ in range(f[i]-cur[1+i]): await tap('.rl[data-i="%d"] button[data-d="1"]'%i)
            await tap('#forge')
            try: await pg.wait_for_selector('.karte',timeout=6000)
            except Exception: print('FEHLER',z,await txt('#fb')); break
            print('  Karte:',(await txt('#panel-body'))[:160].replace('\n',' '))
            au=f[[i for i in range(4) if f[i]>0][-1]]; await tap('.au[data-k="%d"]'%au); await pg.wait_for_timeout(150)
            print('  next sichtbar:',await pg.evaluate("()=>{var b=document.querySelector('[data-act=next]');return b?getComputedStyle(b).display+' '+!b.closest('[hidden]'):'kein Knopf'}"))
            await tap('[data-act="next"]'); await pg.wait_for_timeout(300)
        print('ERRORS:',errs); await b.close()
asyncio.run(main())
