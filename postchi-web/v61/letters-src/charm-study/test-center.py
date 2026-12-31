"""Run with CHROMIUM_PATH after building the v41 trial. No external requests."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright
import os
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
def serve(root):
 s=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(root)))
 Thread(target=s.serve_forever,daemon=True).start()
 return f'http://127.0.0.1:{s.server_port}/letters/charm-study.html'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--enable-unsafe-swiftshader','--disable-gpu-compositing'])
 p=b.new_page(viewport=dict(width=390,height=844),device_scale_factor=3,is_mobile=True,has_touch=True,reduced_motion='reduce',locale='ja-JP')
 errs=[]
 p.on('pageerror',lambda e: errs.append(str(e)))
 p.set_default_timeout(60000)
 url=serve('dist')
 def go(target):
  p.goto(target);p.wait_for_function("document.querySelector('#model').dataset.yaw!=null");p.evaluate('document.fonts.ready')
 def select(key,i):
  p.locator(f'[data-{key}="{i}"]').evaluate('b=>b.click()')
 def front():p.locator('#front').evaluate('b=>b.click()')
 def dims():
  return p.evaluate("""()=>{
    const s=document.querySelector('#stage'),f=document.querySelector('#frame'),m=document.querySelector('#model');
    const marker=document.createElement('i');marker.style.cssText='position:absolute;top:57.66666667%;left:50%;width:0;height:0';
    f.append(marker);const xy=marker.getBoundingClientRect();marker.remove();
    const rect=s.getBoundingClientRect(),css=getComputedStyle(f);
    return [innerWidth,rect.height,parseFloat(css.height),parseFloat(getComputedStyle(s).overflowClipMargin)||0,xy.x,xy.y-rect.y,document.documentElement.scrollWidth,m.width,document.querySelector('#overlay').width]
  }""")
 go(url)
 # Layout fractions are quantized by Chromium before applying the transform.
 def verify():
  d=dims();assert abs(d[4]-W/2)<.03 and abs(d[5]-d[1]*.54)<.03 and d[6:]==[W,1280,1280],d
  return d
 for W,H in [(320,568),(390,844),(440,956)]:
  p.set_viewport_size(dict(width=W,height=H))
  for v in [3,4,1,2]:
   front()
   select('composition',v)
   first=verify()
   p.locator('#zoom').tap()
   assert p.locator('#zoom').inner_text()=='戻る'
   zoom=verify()
   delta=max(abs(zoom[i]-first[i]) for i in [4,5])
   assert delta<.01 and zoom[:4]==first[:4],(zoom,first)
   for key,i in [('scale',1),('count',0),('scale',2),('finish',2),('count',2),('finish',1),('scale',3),('count',3),('finish',0)]:
    select(key,i)
    assert verify()==zoom
   p.keyboard.press('ArrowRight')
   assert verify()==zoom
   p.keyboard.press('Escape')
   assert verify()==first
   print(W,v,first,"zoom drift",delta,flush=True)
 assert not errs,errs
 b.close()
