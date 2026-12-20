import asyncio,sys
from playwright.async_api import async_playwright
LV=sys.argv[1] if len(sys.argv)>1 else '2'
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
        async def answer(wrongfirst=False):
            # klickt Antworten durch, bis "Weiter" erscheint
            n=await pg.evaluate("()=>document.querySelectorAll('.ans').length")
            for i in range(n):
                if await has('#qnext'): break
                await pg.evaluate("i=>{var b=document.querySelectorAll('.ans')[i];if(!b.disabled)b.click()}",i)
            t=await txt('h2'); await tap('#qnext'); return t
        await pg.fill('#code',''); await pg.fill('#nick','Funkenflug'); await tap(f'[data-lvl="{LV}"]'); await tap('#go')
        for k in ['p','n','e']: await tap(f'#tray [data-t="{k}"][data-d="1"]')
        await tap('#xdone'); print('Q:',await answer()); print('Q:',await answer())
        print('rip:',await txt('h2')); await tap('[data-act="guess"]'); await pg.wait_for_timeout(100); await pg.screenshot(path='e0_rip_start.jpg',type='jpeg',quality=80)
        for i in range(11): await tap('#ripbtn'); await pg.wait_for_timeout(60)
        print(' ',await txt('#rip-live')); await pg.screenshot(path='e1_rip.jpg',type='jpeg',quality=80)
        await tap('#ripbtn'); await pg.screenshot(path='e2_ripq.jpg',type='jpeg',quality=80)
        await pg.wait_for_timeout(200)
        while await has('.ans'): print('Q:',await answer()); await pg.wait_for_timeout(200)
        await tap('[data-act="first"]'); await pg.wait_for_timeout(600)
        for step in range(11):
            while not await has('#forge'):
                print(' pre:',await answer()); await pg.wait_for_timeout(300)
            h=await txt('h2'); st=await pg.evaluate("()=>{var m=null;return document.querySelector('#s-live').innerText}")
            z=await pg.evaluate("()=>0")
            # Ziel aus dem Spiel lesen geht nicht (gekapselt): Ordnungszahlen fest
            z=[2,3,6,9,10,11,12,17,18,19,20][step]; f=fill(z)
            cur=await pg.evaluate("()=>[parseInt(document.querySelector('#tc-p').textContent,10)].concat([].map.call(document.querySelectorAll('.rl b'),function(b){return parseInt(b.textContent,10)}))")
            if step==4: await tap('#forge'); print(' rekl:',await txt('#fb'))
            if step==6:  # Steckbrief: erst falsches Atom
                await tap('#forge'); print(' steck falsch:',await txt('#fb'))
            for _ in range(z-cur[0]): await tap('#tray [data-t="p"][data-d="1"]')
            for i in range(4):
                for _ in range(cur[1+i]-f[i]): await tap('.rl[data-i="%d"] button[data-d="-1"]'%i)
                for _ in range(f[i]-cur[1+i]): await tap('.rl[data-i="%d"] button[data-d="1"]'%i)
            if step in (5,8): await pg.screenshot(path='e3_plan%d.jpg'%step,type='jpeg',quality=80)
            await tap('#forge')
            try: await pg.wait_for_selector('.karte',timeout=6000)
            except Exception: print('FEHLER',z,await txt('#fb')); break
            if step==4: await pg.wait_for_timeout(700); await pg.screenshot(path='e4_card_voll.jpg',type='jpeg',quality=80)
            au=f[[i for i in range(4) if f[i]>0][-1]]
            if step==1: await tap('.au[data-k="5"]'); print(' au falsch:',await txt('#fb'))
            await tap('.au[data-k="%d"]'%au); await pg.wait_for_timeout(100)
            if step==5: await pg.screenshot(path='e5_card.jpg',type='jpeg',quality=80,full_page=False)
            print('mission',step+1,z,'|',h[:40],'| start',cur,'| score',await txt('#h-score'),'|',(await txt('.karte .nm')).replace('\n',' '))
            await tap('[data-act="next"]'); await pg.wait_for_timeout(200)
            while await has('.ans') and not await has('#forge') and not await has('.raster button'):
                print(' post:',(await answer())[:70]); await pg.wait_for_timeout(200)
        print('raster:',await txt('h2'))
        await tap('.raster button[data-r="4"][data-c="8"]'); print(' falsch:',await txt('#fb'))
        for z in [2,3,6,9,10,11,12,17,18,19,20]:
            f=[x for x in fill(z) if x>0]
            if z==11: await pg.screenshot(path='e6_raster.jpg',type='jpeg',quality=80)
            await tap('.raster button[data-r="%d"][data-c="%d"]'%(len(f),f[-1])); await pg.wait_for_timeout(80)
        await pg.screenshot(path='e7_he.jpg',type='jpeg',quality=80)
        while await has('.ans'): print(' fin:',(await answer())[:60]); await pg.wait_for_timeout(200)
        print('satz:',await txt('h2'))
        await pg.evaluate("()=>{[].forEach.call(document.querySelectorAll('.satz select'),function(s,i){var w=['Protonen','2','8','voll','Außenelektronen'][i];s.value=w})}")
        await tap('#satzbtn'); print(' ',await txt('#fb')); await tap('#resbtn'); await pg.wait_for_timeout(500)
        print('ende:',(await txt('#panel-body')).replace('\n',' | ')[:330])
        await pg.screenshot(path='f0_ende.jpg',type='jpeg',quality=80); await tap('#b-album'); await pg.wait_for_timeout(300); await pg.screenshot(path='e8_album.jpg',type='jpeg',quality=80)
        await tap('#album-close'); await tap('[data-act="hunt"]'); await pg.wait_for_timeout(500); print('jagd:',(await txt('h2'))[:60],'|',await txt('#h-auftrag'))
        await pg.reload(); await pg.wait_for_timeout(2500); await tap('#b-album'); await pg.wait_for_timeout(200); print('album nach Neuladen:',await txt('#album-note')); await tap('#album-close')
        await pg.fill('#code',''); await tap('#go'); await pg.wait_for_timeout(400); print('zurueck:',(await txt('#panel-body')).replace('\n',' | ')[:200]); await pg.screenshot(path='f1_zurueck.jpg',type='jpeg',quality=80)
        await tap('[data-act="hunt0"]'); await pg.wait_for_timeout(500); print('jagd2:',(await txt('h2'))[:50],'|',await txt('#s-live'))
        print('ERRORS:',errs); await b.close()
asyncio.run(main())
