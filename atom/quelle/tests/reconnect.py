import asyncio,subprocess,time
from playwright.async_api import async_playwright
B='http://127.0.0.1:8765/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-proxy-server'])
        pg=await b.new_page(viewport={'width':1180,'height':820})
        srv=subprocess.Popen(['python3','mock.py'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
        # Raum anlegen über die Datenbank-Attrappe
        import urllib.request,json
        urllib.request.urlopen(urllib.request.Request(B+'db/rooms/123456/meta.json?auth=T-teacher',data=json.dumps({'t':1,'g':'atom','kurs':'G','open':{'gold':True}}).encode(),method='PUT'))
        await pg.goto(B+'index.html?code=123456'); await pg.wait_for_timeout(2000)
        srv.terminate(); srv.wait(); time.sleep(0.5)
        # Seite ist geladen, Server weg: Start schlägt fehl
        import shutil
        await pg.fill('#nick','Glut'); await pg.evaluate("()=>{document.querySelector('[data-lvl=\"2\"]').click();document.querySelector('#go').click()}"); await pg.wait_for_timeout(2500)
        print('ohne Verbindung:',await pg.evaluate("()=>document.querySelector('#toast').innerText+' | '+[].map.call(document.querySelectorAll('.mod i'),function(i){return i.innerText}).join('/')"))
        srv=subprocess.Popen(['python3','mock.py'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
        urllib.request.urlopen(urllib.request.Request(B+'db/rooms/123456/meta.json?auth=T-teacher',data=json.dumps({'t':1,'g':'atom','kurs':'G','open':{'gold':True}}).encode(),method='PUT'))
        await pg.wait_for_timeout(9000); print('Toast:',await pg.evaluate("()=>document.querySelector('#toast').innerText")); await pg.wait_for_timeout(4000)
        print('nach Neustart Server:',await pg.evaluate("()=>document.querySelector('#toast').innerText+' | '+[].map.call(document.querySelectorAll('.mod i'),function(i){return i.innerText}).join('/')"))
        srv.terminate(); await b.close()
asyncio.run(main())
