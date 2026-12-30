"""Build from the repo root, then run with CHROMIUM_PATH set. No remote traffic."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from threading import Thread
from pathlib import Path
import os,sys
from playwright.sync_api import sync_playwright

class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args): pass

def serve(root):
 s=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(root)))
 Thread(target=s.serve_forever,daemon=True).start()
 return f'http://127.0.0.1:{s.server_port}/letters/'

def test(browser,url,width,height,out):
 p=browser.new_page(viewport=dict(width=width,height=height),device_scale_factor=3,is_mobile=True,
     has_touch=True,locale='ja-JP',reduced_motion='reduce' if width!=440 else 'no-preference')
 errors=[];requests=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('request',lambda r:requests.append((r.method,r.url)))
 p.add_init_script("""if(location.pathname.endsWith('charm-study.html')){
    window.edits=[];for (const k of ['setItem','removeItem','clear']){
     Storage.prototype[k]=()=>{window.edits.push(k)}
    }
 }""")
 p.goto(url+'charm-study.html')
 p.wait_for_function("document.querySelector('#model').dataset.yaw!=null",timeout=30000)
 p.evaluate('document.fonts.ready')
 def shot(tag):p.screenshot(path=out/f'Postchi-Study-{width}-{tag}.png',scale='device')
 def tap(s):p.locator(s).tap()
 def yaw():return float(p.locator('#model').get_attribute('data-yaw'))
 assert p.locator('#model').evaluate('c=>c.width')==1280
 assert p.evaluate('document.documentElement.scrollWidth<=innerWidth && document.documentElement.scrollHeight<=innerHeight')
 assert p.evaluate("Array.from(document.querySelectorAll('button,a,summary')).filter(b=>!b.closest('details:not([open]) button')).every(b=>{let r=b.getBoundingClientRect();return r.width>=44 && r.height>=44 && r.top>=0 && r.bottom<=innerHeight})")
 assert p.locator('[data-length][aria-pressed=true]').get_attribute('data-length')=='1.5'
 assert p.locator('[data-scale][aria-pressed=true]').get_attribute('data-scale')=='3'
 shot('C3')
 hashes=set()
 for k in '012':
  tap(f'button[data-finish="{k}"]')
  for n in range(4):
   tap(f'[data-count="{n}"]')
   assert p.locator('button[aria-pressed=true][data-finish]').get_attribute('data-finish')==k
   assert p.locator('[aria-pressed=true][data-count]').get_attribute('data-count')==str(n)
   if width==440:p.wait_for_timeout(1450)
   h=p.locator('#overlay').evaluate('''c=>{let h=0;const a=c.getContext("2d").getImageData(0,0,1280,1280).data;for(let i=0;i<a.length;i+=16)h=Math.imul(h,31)+a[i]|0;return h}''')
   if n:assert h not in hashes
   hashes.add(h)
   if width==390:shot(k+str(n))
 assert len(hashes)==10,hashes
 tap('#zoom');assert p.locator('#zoom').inner_text()=='戻る'
 shot('Zoom')
 tap('#front');p.wait_for_function("Number(document.querySelector('#model').dataset.yaw)===0")
 shot('Front')
 session=p.context.new_cdp_session(p)
 def touch(phase,x,y):
  session.send('Input.dispatchTouchEvent',{'type':'touch'+phase,'touchPoints':[] if phase=='End' else [dict(x=round(x),y=round(y))]})
 rect=p.locator('#stage').bounding_box();y=rect['y']+rect['height']*.5
 touch('Start',width*.16,y)
 for x in [.35,.50,.64,.77]:touch('Move',width*x,y)
 touch('End',0,0)
 p.wait_for_function("Number(document.querySelector('#model').dataset.yaw)>2.9")
 p.wait_for_timeout(1400 if width==440 else 120)
 shot('Back')
 assert p.locator('#zoom').inner_text()=='戻る'
 tap('#zoom');assert p.locator('#zoom').inner_text()=='拡大'
 tap('#zoom');p.keyboard.press('Escape');assert p.locator('#zoom').inner_text()=='拡大'
 assert p.evaluate('window.edits.length===0 && !localStorage.length && !sessionStorage.length')
 assert all(method=='GET' and path.startswith(url) for method,path in requests)
 assert not errors,errors
 tap('#home')
 p.wait_for_url(url)
 p.wait_for_function("document.querySelector('.stage > canvas')?.width===1280",timeout=60000)
 assert p.locator('.inspect').is_visible()
 assert not errors,errors
 print(width,'12 selections, 10 distinct views, 44px, touch, back, no storage writes, home OK',flush=True)
 p.close()

if __name__=='__main__':
 out=Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--enable-unsafe-swiftshader'])
  url=serve('dist')
  for w,h in [(390,844),(320,568),(440,956)]:
   if os.getenv('ONLY_WIDTH') in (None,str(w)):test(b,url,w,h,out)
  b.close()
