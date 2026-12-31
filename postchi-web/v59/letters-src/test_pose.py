"""After building letters, run with Playwright and CHROMIUM_PATH if needed.
--baseline /path/to/v37/dist measures the unmodified app without requiring lean.
"""
import argparse
from functools import partial
from http.server import ThreadingHTTPServer
import json
import os
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright
from test_render import PROBE, Quiet, center


def run(browser,url,w,args):
    page=browser.new_page(viewport={'width':w,'height':{320:667,390:844,440:956}[w]},
        is_mobile=True,has_touch=True,device_scale_factor=3,timezone_id='Asia/Tokyo')
    page.set_default_timeout(60000)
    page.add_init_script(PROBE+"""
      const proto=WebGL2RenderingContext.prototype;
      const lookup=proto.getUniformLocation, submit=proto.uniformMatrix3fv;
      const uniforms=new WeakMap();
      proto.getUniformLocation=function(p,name){
        const loc=lookup.apply(this,arguments);
        if(loc) uniforms.set(loc,name);
        return loc;
      };
      proto.uniformMatrix3fv=function(loc,t,m){
        if(uniforms.get(loc)==='lean')renderQA.lean=Array.from(m);
        return submit.apply(this,arguments);
      };
    """)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(url,wait_until='domcontentloaded')
    page.wait_for_function("document.querySelector('.stage > canvas')?.width===1280")
    page.locator('#family nav button').first.tap()
    page.locator('.inspect').tap()
    page.wait_for_selector('.lcd-menu.shown')
    page.evaluate("""()=>{
      for(const a of document.querySelector('.turn').getAnimations())
        if(a.animationName==='breathe-hand'){a.pause();a.currentTime=0}
    }""")
    page.clock.install(time='2026-12-30T14:05:00Z')
    page.clock.pause_at('2026-12-30T14:05:01Z')
    keys=page.locator('.cap-key')
    radius=page.locator('.turn').bounding_box()['width']*.026
    cdp=page.context.new_cdp_session(page)
    def touch(kind,*points):
        cdp.send('Input.dispatchTouchEvent',dict(type='touch'+kind,touchPoints=[
            dict(x=x,y=y,id=i+1) for i,(x,y) in enumerate(points)]))

    def measure(name,dt=0,photo=False):
        if dt: page.clock.run_for(dt)
        m=page.evaluate("""()=>{
          const xy=el=>{let r=el.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]};
          const q=s=>document.querySelector(s);
          const draws=renderQA.draws.splice(0);
          if(draws.length)renderQA.frame=draws.at(-1);
          const f=renderQA.frame,root=document.documentElement;
          return {lean:renderQA.lean||[1,0,0,0,1,0,0,0,1],cap:f.cap,rot:f.rotation,
            room:xy(q('.turn .room')),menu:xy(q('.hand-lcd')),
            buttons:[...document.querySelectorAll('.cap-key')].map(xy),
            pressed:!!q('.cap-key.down'),x:scrollX,width:root.scrollWidth,
            zoom:renderQA.zoom[0],draws:draws.length,quality:draws.every(f=>f.width===1280 &&
              f.height===1280 && f.passes.reduce((n,p)=>n+p[0],0)===263840)};
        }""")
        print(w,name,json.dumps(m),flush=True)
        assert not errors and m['quality'] and m['width']==w and not m['x'] and m['zoom']==1090
        assert max(abs(u-v) for u,v in zip(m['room'],m['menu']))<1
        if args.shots and w==390 and photo:
            page.screenshot(path=args.shots/(name+'.png'),scale='css',
                            clip={'x':0,'y':0,'width':390,'height':620})
        return m

    idle=measure('idle',64,True)
    for name,i,dx,dy in [('enter',1,0,0),('back',2,0,0),('left',1,-1,0),('right',1,1,0),
                         ('top',1,0,-1),('bottom',1,0,1),('select',0,0,0)]:
        x,y=center(keys.nth(i))
        touch('Start',(x+.86*dx*radius,y+.86*dy*radius))
        m=measure(name,160,name in ('enter','select','back'))
        assert m['pressed'] and m['cap'][1]==1
        if not args.baseline:
            a=m['lean']
            assert a[5]>0 and (a[2]*(i-1+dx)<0 if dx or i!=1 else abs(a[2])<.001)
            if dy: assert (a[5]>.021)==(dy>0)
            assert all(abs(x-u)<10 and abs(y-v)<10 for (x,y),(u,v) in zip(m['buttons'],idle['buttons']))
        if name!='select':
            touch('Cancel')
            page.clock.run_for(48)
    page.clock.fast_forward(1040)
    held=measure('held',16,True)
    assert held['lean']==m['lean'] and held['pressed']
    touch('End')
    last=0
    for ms in [32,64,96,144,192,256,352]:
        rest=measure('up'+str(ms),ms-last,ms in (64,144,352))
        last=ms
        if not args.baseline and ms==144: assert -.005<rest['lean'][2]<0
    assert rest['rot']==idle['rot'] and rest['lean']==idle['lean'] and not rest['pressed']
    assert rest['buttons']==idle['buttons']
    touch('Start',center(keys.first))
    touch('Start',center(keys.first),center(keys.last))
    assert measure('multi',160)['cap'][0]<0
    touch('Cancel')
    assert measure('cancel',64)['lean']==idle['lean']
    x,y=center(keys.first)
    touch('Start',(x,y))
    touch('Move',(x-65,y))
    touch('End')
    assert measure('outside',448)['lean']==idle['lean']
    if not args.baseline:
        x,y=center(keys.nth(1))
        touch('Start',(x,y))
        page.clock.fast_forward(160)
        for sign in (-1,1):
            touch('Move',(x+sign*.8*radius,y))
            moving=measure('follow'+str(sign),48)
            assert moving['pressed'] and moving['cap'][1]==1 and moving['lean'][2]*sign<0
        touch('Cancel')
        assert measure('cancel-follow',64)['lean']==idle['lean']
    assert page.locator('dialog.device[open]').count()==1
    assert not errors,errors
    page.close()


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--shots',type=Path)
    parser.add_argument('--baseline',type=Path)
    parser.add_argument('--widths',type=int,nargs='+',default=[390,320,440])
    args=parser.parse_args()
    root=args.baseline or Path(__file__).resolve().parents[1]/'dist'
    with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(root))) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),
                args=['--enable-unsafe-swiftshader','--disable-gpu-compositing'])
            for w in args.widths:
                run(browser,f'http://127.0.0.1:{server.server_port}/letters/',w,args)
            browser.close()
        server.shutdown()
