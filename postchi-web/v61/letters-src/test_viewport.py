"""Run after node letters-src/build.mjs. Requires Playwright + Chromium or WebKit."""
import argparse
import os
from functools import partial
from http.server import ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright
from test_render import Quiet

MEASURE = """() => {
  const root = document.documentElement;
  const main = document.querySelector('main');
  const screens = ['main', 'header', '.bubble', '#family nav',
    '.in-hand .turn', '.in-hand .hand-lcd', '.stage.open'];
  const rect = el => el.getBoundingClientRect();
  const centres = screens.map(s => document.querySelector(s)).filter(Boolean)
    .map(el => rect(el).x + rect(el).width/2);
  const hits = [...document.querySelectorAll('.cap-key,.playing .close,.touch-room')]
    .filter(el => el.checkVisibility?.() ?? el.offsetWidth)
    .every(el => rect(el).left >= -1 && rect(el).right <= root.clientWidth + 1);
  return {layout:root.clientWidth, root:root.scrollWidth, body:document.body.scrollWidth,
          x:scrollX, visual:visualViewport.width, scale:visualViewport.scale,
          main:rect(main).width, centres, hits};
}"""


def run(browser, url, width, height, shots):
    page = browser.new_page(viewport=dict(width=width, height=height),
                            device_scale_factor=3, is_mobile=True, has_touch=True,
                            reduced_motion='reduce', timezone_id='Asia/Tokyo')
    # Only in the isolated browser context. Match the reported shell without a purchase.
    page.add_init_script("""localStorage.setItem('postpet.letters.shop.demo.v1',
        JSON.stringify({owned:['01','03','10'], equipped:'10', balance:600}))""")

    def check(step):
        page.wait_for_timeout(160)
        m = page.evaluate(MEASURE)
        print(browser.browser_type.name, width, step, m, flush=True)
        if shots and step == 'pan':
            page.screenshot(path=shots / f'{browser.browser_type.name}-{width}.png')
        w = m['layout']
        assert abs(m['visual'] - w) < 1 and abs(m['scale'] - 1) < .01
        assert m['x'] == 0 and max(m['root'], m['body']) <= w + 1
        assert abs(m['main'] - min(460, w)) < 1 and m['hits']
        assert all(abs(x - w/2) < 1.5 for x in m['centres'])

    page.goto(url, wait_until='domcontentloaded')
    page.locator('.color-key').wait_for()
    page.locator('#family nav button').first.tap()
    check('home')
    page.locator('.inspect').tap()
    page.locator('.cap-key').first.wait_for()
    # Detect scroll extents even in engines that hide the scrollbar.
    page.evaluate('window.scrollTo(1000,0)')
    check('pan')
    page.set_viewport_size(dict(width=width, height=height+100))
    check('taller')
    page.set_viewport_size(dict(width=height, height=width))
    check('landscape')
    page.set_viewport_size(dict(width=width, height=height))
    check('portrait')
    page.locator('.device .close').tap()
    page.locator('.viewer:not(.in-hand)').wait_for()
    check('return')
    page.locator('header [href="#room"]').tap()
    page.locator('.stage.open').wait_for()
    check('room')
    page.locator('header [href="#device"]').tap()
    page.locator('.color-key').wait_for()
    check('device')
    page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--webkit', action='store_true')
    parser.add_argument('--shots', type=Path)
    args = parser.parse_args()
    root = Path(__file__).resolve().parents[1] / 'dist'
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(Quiet, directory=str(root))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        with sync_playwright() as pw:
            if args.webkit:
                browser = pw.webkit.launch(executable_path=os.getenv('WEBKIT_PATH'))
            else:
                browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),
                    args=['--enable-unsafe-swiftshader', '--disable-gpu-compositing'])
            for size in ((390, 704), (320, 568), (440, 956)):
                run(browser, f'http://127.0.0.1:{server.server_port}/letters/', *size, args.shots)
            browser.close()
        server.shutdown()
