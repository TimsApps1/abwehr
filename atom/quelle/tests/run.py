import asyncio, sys
from playwright.async_api import async_playwright
Z=[2,3,6,8,10,11,13,17,20]
def fill(e): return [min(e,2),min(max(e-2,0),8),min(max(e-10,0),8),max(e-18,0)]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':1180,'height':820})
        errs=[]
        pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
        pg.on('pageerror',lambda e: errs.append('PAGEERROR '+str(e)))
        await pg.goto('file:///home/claude/atomtest/test.html')
        await pg.wait_for_timeout(3200)
        print('fps:',await pg.inner_text('#fps'))
        await pg.screenshot(path='s1_start.jpg',type='jpeg',quality=80)
        await pg.fill('#nick','Funkenflug'); await pg.fill('#code',''); await pg.click('[data-lvl="3"]'); await pg.click('#go')
        for k in ['p','n','e']: await pg.click(f'[data-s="{k}"][data-d="1"]')
        await pg.click('[data-s="p"][data-d="1"]')
        print('explore:',await pg.inner_text('#x-live'))
        await pg.click('#xdone')
        async def answer(wrong_first=False):
            btns=await pg.query_selector_all('.ans')
            for bt in btns:
                if await pg.is_visible('#qnext'): break
                if await bt.is_enabled(): await bt.click()
            fb=await pg.inner_text('#fb'); await pg.click('#qnext'); return fb
        print('Q explore ->',await answer())
        print('Frage 2:',await pg.inner_text('h2'))
        # erst falsch antworten, zurück zum Ausprobieren, dann darf die erste Frage nicht noch einmal kommen
        bts=await pg.query_selector_all('.ans')
        for bt in bts:
            if 'anderes Element' in (await bt.inner_text()): await bt.click()
        print(' falsch ->',await pg.inner_text('#fb')); await pg.click('#qback'); await pg.click('#xdone')
        print('nach Zurück wieder Frage:',await pg.inner_text('h2'))
        print('Q neutron ->',await answer())
        print('Info:',(await pg.inner_text('#panel-body')).replace('\n',' | ')[:520])
        await pg.click('[data-act="first"]')
        print('Kern-Zeile Start:',await pg.inner_text('#p-live'))
        for idx,z in enumerate(Z):
            if await pg.query_selector('#forge') is None:
                print(' pre-Q',z,'->',await answer())
            if idx==1:
                # absichtlich falsch: 3 Elektronen in Schale 1
                for _ in range(z-1): await pg.click('[data-s="p"][data-d="1"]')
                for _ in range(3): await pg.click('[data-s="0"][data-d="1"]')
                await pg.click('#forge'); print(' wrong1:',await pg.inner_text('#fb'))
                await pg.click('[data-s="0"][data-d="-1"]'); await pg.click('[data-s="0"][data-d="-1"]'); await pg.click('[data-s="1"][data-d="1"]'); await pg.click('[data-s="1"][data-d="1"]')
                await pg.click('#forge'); print(' wrong2:',await pg.inner_text('#fb'))
                await pg.click('[data-s="1"][data-d="-1"]'); await pg.click('[data-s="0"][data-d="1"]')
            else:
                for _ in range(z-1): await pg.evaluate("s=>document.querySelector(s).click()",'[data-s="p"][data-d="1"]')
                f=fill(z)
                for s in range(4):
                    for _ in range(f[s]): await pg.evaluate("s=>document.querySelector(s).click()",f'[data-s="{s}"][data-d="1"]')
            if idx==5: await pg.screenshot(path='s2_plan.jpg',type='jpeg',quality=80)
            await pg.click('#forge')
            await pg.wait_for_selector('[data-act="next"]',timeout=9000)
            if idx==5:
                await pg.wait_for_timeout(600); await pg.screenshot(path='s3_card.jpg',type='jpeg',quality=80)
            print('mission',z,'ok | score',await pg.inner_text('#h-score'),'| rang',await pg.inner_text('#h-rang'),'|',await pg.inner_text('#ro-count'))
            await pg.click('[data-act="next"]')
            if idx<len(Z)-1 or True:
                # Profi-Frage?
                if await pg.query_selector('.ans') is not None and await pg.query_selector('#forge') is None and (idx==len(Z)-1 or (await pg.inner_text('.eyebrow'))=='PROFI-FRAGE' or (await pg.inner_text('.eyebrow')).lower()=='profi-frage'):
                    print(' profi ->',await answer())
        print('eyebrow now:',await pg.inner_text('.eyebrow'))
        print('model ->',await answer())
        vals=['Protonen','ungeladen','Elektronen','2','8','voll']
        for i,v in enumerate(vals): await pg.select_option(f'#gap{i}',v if i!=3 else '8')
        await pg.click('#satzbtn'); print('satz wrong:',await pg.inner_text('#fb'))
        await pg.select_option('#gap3','2'); await pg.click('#satzbtn'); print('satz ok:',await pg.inner_text('#fb'))
        await pg.click('#resbtn'); await pg.wait_for_timeout(500)
        print('result:',await pg.inner_text('#r-title'),'| score',await pg.inner_text('#h-score'))
        await pg.click('#b-scale'); await pg.wait_for_timeout(900)
        await pg.screenshot(path='s4_result.jpg',type='jpeg',quality=80)
        await pg.click('#b-album'); print('album tiles:',len(await pg.query_selector_all('.mini'))); await pg.click('#album-close')
        await pg.click('#b-view'); await pg.set_viewport_size({'width':820,'height':1180}); await pg.wait_for_timeout(500)
        await pg.screenshot(path='s5_portrait_flat.jpg',type='jpeg',quality=80)
        print('ERRORS:',errs)
        await b.close()
asyncio.run(main())
