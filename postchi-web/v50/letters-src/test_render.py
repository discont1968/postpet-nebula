"""Postcchi I07 / I01–03. Run after node letters-src/build.mjs.
Requires Python 3, playwright and Chromium (or CHROMIUM_PATH).
Example: python3 letters-src/test_render.py --shots /tmp/postcchi-shots
"""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright, expect

# Observe the original WebGL canvas, before the shop scales it into its
# presentation canvas. Width alone misses the old scissor + low-poly path.
PROBE = r"""
(() => {
  const gl = WebGL2RenderingContext.prototype;
  const frames = new WeakMap();
  const qa = window.renderQA = {draws: [], zoom: [], room: 0};
  function watch(proto, method, record) {
    const original = proto[method];
    proto[method] = function (...args) {
      const result = original.apply(this, args);
      record.apply(this, args);
      return result;
    };
  }
  watch(gl, 'getUniformLocation', function (program, name) {
    if (name === 'rot') frames.set(this.canvas, {passes: []});
  });
  watch(gl, 'uniform2f', function (loc, x, y) {
    const frame = frames.get(this.canvas);
    if (frame) frame.rotation = [x, y];
  });
  watch(gl, 'uniform4f', function (loc, x, depth, dx, dy) {
    const frame = frames.get(this.canvas);
    if (frame) frame.cap = [x, depth, dx, dy];
  });
  watch(gl, 'clear', function () {
    const frame = frames.get(this.canvas);
    if (frame) frame.passes = [];
  });
  watch(gl, 'drawElements', function (mode, count) {
    const frame = frames.get(this.canvas);
    if (frame && mode === this.TRIANGLES)
      frame.passes.push([count / 3, ...this.getParameter(this.VIEWPORT)]);
  });
  watch(CanvasRenderingContext2D.prototype, 'drawImage', function (source) {
    const frame = frames.get(source);
    if (frame) {
      const {width, height, parentElement} = this.canvas;
      qa.draws.push({...frame, width, height, target:
        parentElement?.matches('.stage') ? 'home' :
        parentElement?.matches('.turn') ? 'zoom' : 'shop'});
    }
  });
  watch(CanvasRenderingContext2D.prototype, 'putImageData', function () {
    if (this.canvas.matches('.scene')) qa.room++;
  });
  watch(Element.prototype, 'animate', function (keys, options) {
    if (this.matches('.turn') && keys[0]?.transform)
      qa.zoom.push(options.duration);
  });
})();
"""

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def center(item):
    rect = item.bounding_box()
    return rect['x'] + rect['width']/2, rect['y'] + rect['height']/2


def run(browser, url, width, reduced, shots):
    context = browser.new_context(
        viewport={'width': width, 'height': {320: 667, 390: 844, 440: 956}[width]},
        is_mobile=True, has_touch=True, device_scale_factor=3,
        timezone_id='Asia/Tokyo', reduced_motion='reduce' if reduced else 'no-preference')
    page = context.new_page()
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.set_default_timeout(20000)
    page.add_init_script(PROBE)
    page.clock.set_fixed_time('2026-12-30T14:05:00Z')
    cdp = context.new_cdp_session(page)
    locate = page.locator
    wait = page.wait_for_function
    prefix = f"{width}-{'reduce' if reduced else 'normal'}"
    stage = locate('.viewer > .stage')
    detail = locate('dialog.device')
    keys = locate('.cap-key')
    menu = locate('.lcd-menu')

    def shot(name):
        if shots:
            page.screenshot(path=shots / f'{prefix}-{name}.png')

    def touch(kind, x=0, y=0):
        points = [{'x': x, 'y': y}] if kind in ('Start', 'Move') else []
        cdp.send('Input.dispatchTouchEvent', {'type': 'touch'+kind, 'touchPoints': points})

    def surface(canvas, *, remember=False):
        # A stationary shop reuses its last shell while the LCD keeps moving.
        # Compare the antenna and resin above the LCD, including alpha.
        assert canvas.evaluate("""(canvas, remember) => {
          const {width, height} = canvas;
          const pixels = canvas.getContext('2d').getImageData(0, 0, width, height/3).data;
          if (remember) {
            renderQA.sample = {pixels, width, height};
            return pixels.some(value => value > 0);
          }
          const original = renderQA.sample;
          return original.width === width && original.height === height &&
            pixels.every((value, i) => value === original.pixels[i]);
        }""", remember), 'Shell changed while held or cancelled'

    def checkpoint(name, target, *, cached=False):
        frames = page.evaluate('renderQA.draws.splice(0)')
        counts = {sum(p[0] for p in f['passes']) for f in frames}
        print(prefix, name, (len(frames), counts, {f['width'] for f in frames}) if frames else 'cached', flush=True)
        assert cached or any(f['target'] == target for f in frames), (name, frames[-1:])
        for frame in frames:
            assert frame['width'] == frame['height'] == 1280, (name, frame)
            assert sum(p[0] for p in frame['passes']) == 263840, (name, frame)
            assert all(p[1:] == [0, 0, 1280, 1280] for p in frame['passes']), (name, frame)
        return frames

    page.goto(url, wait_until='domcontentloaded')
    wait("document.querySelector('.stage > canvas')?.width === 1280")
    wait("renderQA.room > 0")
    page.evaluate('document.fonts.ready')
    assert page.evaluate("document.body.dataset.signal") == 'plan'
    assert page.evaluate("document.fonts.check('700 14px \"LINE Seed JP\"')")
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    idle = checkpoint('idle', 'home')[-1]
    shot('start')
    expect(stage.locator('.transmitter')).to_have_css('display', 'none')
    # Check the separate incoming-letter lamp without sending anything.
    assert page.evaluate("""() => {
        const led = document.querySelector('.transmitter');
        try {
          document.body.dataset.signal = 'letter';
          return getComputedStyle(led).display !== 'none' &&
            getComputedStyle(led.querySelector('i')).backgroundImage !== 'none';
        } finally { document.body.dataset.signal = 'plan' }
    }""")
    expect(keys.first).to_be_hidden()
    locate('#family nav button').first.tap()
    home = stage.locator(':scope > canvas')
    surface(home, remember=True)
    x, y = center(stage)
    touch('Start', x, y)
    page.wait_for_timeout(650)
    shot('held')
    surface(home)
    assert checkpoint('hold', 'home')[-1]['rotation'] == idle['rotation']
    touch('Cancel')
    page.wait_for_timeout(150)
    expect(detail).to_be_hidden()
    checkpoint('cancel', 'home', cached=True)
    surface(home)
    page.mouse.move(x, y)
    page.mouse.down()
    page.mouse.move(x+65, y, steps=3)
    page.wait_for_timeout(190)
    shot('drag')
    turned = checkpoint('drag', 'home')
    assert turned[-1]['rotation'] != idle['rotation']
    page.mouse.up()
    page.wait_for_timeout(180)
    expect(detail).to_be_hidden()
    checkpoint('up', 'home', cached=True)
    page.evaluate("""() => {
        const menu = document.querySelector('.lcd-menu');
        renderQA.scene = document.querySelector('.scene');
        renderQA.room = 0;
        new MutationObserver(() => {
          if (menu.classList.contains('shown')) renderQA.start = performance.now();
          else if (renderQA.start) renderQA.duration = performance.now() - renderQA.start;
        }).observe(menu, {attributes:true, attributeFilter:['class']});
    }""")
    stage.tap()
    expect(detail).to_be_visible()
    expect(menu).to_have_attribute('aria-hidden', 'false', timeout=10000)
    wait("document.querySelector('.turn > canvas').width === 1280")
    assert page.evaluate('renderQA.zoom[0]') == (0 if reduced else 1090)
    checkpoint('zoom', 'zoom')
    for selector in ('header h1 img', '.bubble', '#family nav', '.turn .room'):
        expect(locate(selector)).to_be_in_viewport()
    for cap in keys.all():
        expect(cap).to_be_in_viewport()
    assert keys.all_text_contents() == ['SELECT', 'ENTER', 'BACK']
    assert page.evaluate("renderQA.scene === document.querySelector('.turn .scene')")
    if not reduced:
        wait("renderQA.room >= 2")
    shot('zoom')
    expect(menu).to_have_attribute('aria-hidden', 'true', timeout=8000)
    assert 3900 <= page.evaluate('renderQA.duration') <= 6000
    sx, sy = center(keys.first)
    touch('Start', sx + 7, sy)
    wait("document.querySelector('.cap-key').style.getPropertyValue('--cap-stroke') === '1'")
    page.wait_for_timeout(600)
    expect(menu).to_have_attribute('aria-hidden', 'true')
    shot('select')
    pressed = checkpoint('press', 'zoom')
    assert pressed[-1]['cap'][1] == 1 and pressed[-1]['cap'][2] > 0
    touch('End')
    expect(locate('.lcd-title')).to_have_text('お手紙')
    expect(menu).to_have_attribute('aria-hidden', 'false')
    wait("!document.querySelector('.cap-key').style.getPropertyValue('--cap-stroke')")
    checkpoint('release', 'zoom')
    touch('Start', sx, sy)
    touch('Cancel')
    expect(keys.first).to_have_class('cap-key')
    expect(locate('.lcd-title')).to_have_text('お手紙')
    page.mouse.move(sx, sy)
    page.mouse.down()
    page.mouse.move(sx-65, sy)
    page.mouse.up()
    expect(locate('.lcd-title')).to_have_text('お手紙')
    # The shell breathes by 3px. Hit the controls using touch coordinates
    # instead of waiting for a motionless element.
    keys.first.focus()
    page.keyboard.press('Space')
    expect(locate('.lcd-title')).to_have_text('本棚')
    page.touchscreen.tap(*center(keys.last))
    expect(menu).to_have_attribute('aria-hidden', 'true')
    # Chromium can follow pointerup with a touch click whose detail is 0
    # after keyboard input. Reproduce it even when the browser returns 1.
    keys.last.evaluate("""b => b.dispatchEvent(new PointerEvent('click',
        {pointerType:'touch', detail:0, bubbles:true}))""")
    assert not locate('.viewer.returning').count()
    expect(detail).to_be_visible()
    page.touchscreen.tap(*center(keys.nth(1)))
    expect(menu).to_have_attribute('aria-hidden', 'false')
    page.touchscreen.tap(*center(keys.last))
    expect(menu).to_have_attribute('aria-hidden', 'true')
    expect(detail).to_be_visible()
    # Pointerless clicks from assistive technology still work.
    keys.last.evaluate("b => b.click()")
    expect(detail).to_be_hidden()
    checkpoint('buttons / return', 'zoom', cached=True)
    locate('.color-key').tap()
    ice = locate('.pedestal').filter(has_text='アイスブルー')
    ice.tap()
    big = locate('button.big')
    expect(big).to_be_visible()
    expect(big.locator('img')).to_be_hidden()
    page.wait_for_timeout(1200)
    shot('shop')
    checkpoint('shop lift', 'shop')
    product = big.locator('canvas')
    surface(product, remember=True)
    x, y = center(big)
    touch('Start', x, y)
    page.wait_for_timeout(620)
    checkpoint('shop hold', 'shop', cached=True)
    surface(product)
    touch('Move', x+55, y)
    page.wait_for_timeout(200)
    shot('shop-drag')
    rotated = checkpoint('shop drag', 'shop')
    assert abs(rotated[-1]['rotation'][1]) > .1
    surface(product, remember=True)
    touch('Cancel')
    page.wait_for_timeout(200)
    checkpoint('shop cancel', 'shop', cached=True)
    surface(product)
    big.tap()
    expect(locate('.shop #turn')).to_have_text('表面を見る')
    page.wait_for_timeout(900)
    shot('reverse')
    checkpoint('shop flip', 'shop')
    big.tap()
    expect(locate('.shop #turn')).to_have_text('裏面を見る')
    page.wait_for_timeout(950)
    checkpoint('shop front', 'shop')
    assert not errors, errors
    context.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--shots', type=Path, help='Optional screenshot directory')
    parser.add_argument('--widths', type=int, nargs='+', choices=[320, 390, 440],
                        default=[390, 320, 440], help='320 also tests reduced motion')
    opt = parser.parse_args()
    root = Path(__file__).resolve().parents[1] / 'dist'
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(Quiet, directory=str(root))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        url = f'http://127.0.0.1:{server.server_port}/letters/'
        with sync_playwright() as p:
            browser = p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),
                args=['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--use-gl=angle', '--disable-gpu-compositing'])
            for w in opt.widths:
                run(browser, url, w, w == 320, opt.shots)
            browser.close()
        server.shutdown()
