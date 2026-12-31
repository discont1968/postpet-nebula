"""Deterministic touch samples on the original /letters/ page, including its real WebGL draws."""
import argparse
from functools import partial
from http.server import ThreadingHTTPServer
import json
import os
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright
from test_render import PROBE, Quiet, center


def run(browser, url, width, shots):
    page = browser.new_page(viewport=dict(width=width, height={320:667,390:844,440:956}[width]),
                            device_scale_factor=3, has_touch=True, is_mobile=True)
    page.add_init_script(PROBE + """
      const proto = WebGL2RenderingContext.prototype;
      const submit = proto.uniformMatrix3fv;
      proto.uniformMatrix3fv = function(location, transpose, matrix) {
        renderQA.tilt = Array.from(matrix);
        return submit.apply(this, arguments);
      };
    """)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(url, wait_until='domcontentloaded')
    page.wait_for_function("document.querySelector('.stage > canvas')?.width===1280")
    page.locator('#family nav button').first.tap()
    page.locator('.inspect').tap()
    page.wait_for_selector('.lcd-menu.shown')
    page.wait_for_timeout(450)
    # Freeze only the breathing pose for matched photographs. The button
    # uses the actual app's rAF callbacks and real touch hit testing.
    page.evaluate("""() => {
        const turn = document.querySelector('.turn');
        for (const anim of turn.getAnimations()) {
            if (anim.animationName === 'breathe-hand') {
                anim.pause(); anim.currentTime = 0;
            }
        }
    }""")
    page.clock.install(time='2026-12-30T14:05:00Z')
    page.clock.pause_at('2026-12-30T14:05:01Z')
    keys = page.locator('.cap-key')
    x, y = center(keys.first)
    radius = page.locator('.turn').bounding_box()['width'] * .026
    cdp = page.context.new_cdp_session(page)
    def touch(kind, *points):
        cdp.send('Input.dispatchTouchEvent', {'type':'touch'+kind, 'touchPoints':[
            {'x':px, 'y':py, 'id':i+1} for i,(px,py) in enumerate(points)]})

    def sample(name, delta=0):
        if delta:
            page.clock.run_for(delta)
        result = page.evaluate("""() => {
          const key = document.querySelector('.cap-key');
          const frames = renderQA.draws.splice(0);
          if (frames.length) renderQA.last = frames.at(-1);
          return {stroke:Number(key.style.getPropertyValue('--cap-stroke')),
            cap:renderQA.last.cap, tilt:renderQA.tilt, down:key.matches('.down'),
            frames:frames.length, ok:frames.every(f=>f.width===1280 && f.height===1280 &&
              f.passes.reduce((n,p)=>n+p[0],0)===263840)};
        }""")
        print(width, name, json.dumps(result), flush=True)
        assert result['ok'] and not errors, errors
        if shots and width == 390:
            page.screenshot(path=shots / f'{name}.png',
                            clip={'x':round(x)-36,'y':round(y)-34,'width':72,'height':68})
        return result

    sample('idle')
    for name,dx,dy in [('centre',0,0),('left',-1,0),('right',1,0),('top',0,-1),('bottom',0,1)]:
        touch('Start', (x+.86*radius*dx, y+.86*radius*dy))
        if name=='right':
            sample('press-48',48)
            page.clock.run_for(112)
        else:
            page.clock.run_for(160)
        held = sample(name)
        assert held['down'] and held['stroke']==held['cap'][1]==1 and held['frames']
        # The contacted side goes into the well (-Z). A face-on press
        # stays parallel to the bezel. A surface normal points outwards.
        m = held['tilt']
        if dx or dy:
            assert -.35 < dx*m[2] - dy*m[5] < -.22
            assert .22 < dx*m[6] - dy*m[7] < .35
        else:
            assert m == [1,0,0,0,1,0,0,0,1]
        assert abs(held['cap'][2]-.86*dx)<.08 and abs(held['cap'][3]-.86*dy)<.08
        if name=='right':
            page.clock.fast_forward(1000)
            long = sample('hold-1192',32)
            assert long['cap']==held['cap'] and long['down']
            touch('End')
            depths=[]
            last=0
            for ms in (32,64,96,144,192,256,352):
                rest=sample('release-'+str(ms),ms-last)
                depths.append(rest['cap'][1])
                last=ms
            assert 1 > depths[0] > depths[1] > depths[2] and -.12 < min(depths) < -.015
            assert abs(depths[-2]) < .015
            assert not rest['down'] and rest['stroke']==0 and rest['cap'][1]==0
        else:
            touch('Cancel')
            page.clock.run_for(48)
    # Ignore a second finger without stealing the primary press.
    touch('Start',(x,y))
    touch('Start',(x,y),center(keys.last))
    page.clock.run_for(160)
    assert sample('multi')['down']
    touch('Cancel')
    assert not sample('abort',48)['down']
    selection = page.locator('.lcd-title').text_content()
    for i in range(4):
        touch('Start',center(keys.nth(i%2)))
        touch('Move',(x-65,y))
        touch('End')
        page.clock.run_for(32)
    rapid = sample('rapid',448)
    assert not rapid['down'] and rapid['cap'][1] == 0
    assert page.locator('.lcd-title').text_content() == selection
    assert not page.locator('.cap-key.down').count()
    assert page.locator('dialog.device[open]').count() == 1
    assert not errors, errors
    page.close()


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--shots', type=Path)
    parser.add_argument('--root', type=Path, default=Path(__file__).resolve().parents[1]/'dist')
    parser.add_argument('--widths', type=int, nargs='+', default=[390,320,440])
    args=parser.parse_args()
    with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(args.root))) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),
                args=['--enable-unsafe-swiftshader','--disable-gpu-compositing'])
            for w in args.widths:
                run(browser,f'http://127.0.0.1:{server.server_port}/letters/',w,args.shots)
            browser.close()
        server.shutdown()
