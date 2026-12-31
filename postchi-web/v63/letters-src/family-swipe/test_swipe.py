"""Run after node letters-src/build.mjs with Playwright and CHROMIUM_PATH."""
from functools import partial
from http.server import ThreadingHTTPServer
import os
from pathlib import Path
import sys
from threading import Thread

from playwright.sync_api import expect, sync_playwright

source = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(source))
from test_render import PROBE, Quiet, center


def run(browser, url, width):
    reduced = width == 320
    page = browser.new_page(
        viewport={'width': width, 'height': {320: 568, 390: 844, 440: 956}[width]},
        device_scale_factor=3, is_mobile=True, has_touch=True, locale='ja-JP',
        reduced_motion='reduce' if reduced else 'no-preference')
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.add_init_script(PROBE)
    page.set_default_timeout(20000)
    page.goto(url)
    page.wait_for_function("document.querySelector('.stage > canvas')?.width === 1280", timeout=60000)
    find = page.locator
    family = find('.family-swipe')
    current = family.locator('.model[tabindex="0"]')
    held = family.locator('.held-shell')
    screen = held.locator('canvas')
    keys = find('.cap-key')
    keyboard, mouse = page.keyboard, page.mouse
    cdp = page.context.new_cdp_session(page)

    def touch(kind, x=0, y=0):
        points = [{'x': x, 'y': y}] if kind in ('Start', 'Move') else []
        cdp.send('Input.dispatchTouchEvent', {'type': 'touch'+kind, 'touchPoints': points})

    def enter():
        find('.inspect').tap()
        choice = find('.lcd-menu.shown [aria-label="通信"]')
        choice.wait_for()
        page.touchscreen.tap(*center(choice))
        expect(current).to_have_text('ソラ', timeout=20000)
        assert family.locator('.model').all_text_contents() == ['モコ', 'ソラ', '自分']
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        assert abs(center(current)[0]-width/2) < 1
        assert not find('.color-key').is_visible()

    def pixels(canvas):
        return canvas.evaluate("""c=>{
            const data=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
            let h=0;
            for(let i=0;i<data.length;i+=52)h=(Math.imul(h,31)+data[i])|0;
            return h;
        }""")

    enter()
    saved = page.evaluate('JSON.stringify(localStorage)')
    x, y = center(current)
    touch('Start', x, y)
    touch('Move', x-width*.34, y)
    touch('Cancel')
    page.wait_for_timeout(450)
    assert abs(center(current)[0]-x) < 1
    expect(current).to_have_text('ソラ')
    # Swipe through the centre and tap immediately during settling.
    mouse.move(x, y)
    mouse.down()
    mouse.move(x+width*.38, y)
    mouse.up()
    mouse.click(x, y)
    page.wait_for_timeout(530)
    expect(current).to_be_visible()
    expect(current).to_have_text('モコ')
    assert abs(center(current)[0]-x) < 1
    assert current.evaluate('e=>getComputedStyle(e.parentElement).transitionDuration') == ('0s' if reduced else '0.35s')
    keyboard.press('ArrowRight')
    expect(current).to_have_text('ソラ')
    keyboard.press('ArrowLeft')
    page.wait_for_timeout(400)
    keyboard.press('Enter')
    expect(held).to_be_visible()
    page.wait_for_timeout(1200)
    assert screen.evaluate('e=>e.width') == 1280
    a = pixels(screen)
    if not reduced:
        page.wait_for_timeout(1100)
        assert pixels(screen) != a, 'LCD stopped'
    x, y = center(held)
    touch('Start', x, y)
    touch('Move', x+width*.32, y)
    touch('End')
    page.wait_for_timeout(800)
    expect(held).to_be_visible()
    assert pixels(screen) != a
    keyboard.press('ArrowLeft')
    keyboard.press('Backspace')
    expect(current).to_have_text('モコ')
    current.click()
    expect(held).to_be_visible()
    family.locator('#zoom').click()
    expect(find('.hand-badge')).to_contain_text('モコ')
    page.wait_for_timeout(1500)
    assert page.evaluate('renderQA.zoom.at(-1)') == (0 if reduced else 1090)
    lcd = find('.turn canvas.scene')
    before = pixels(lcd)
    x, y = center(find('.touch-room'))
    mouse.move(x, y)
    mouse.down()
    mouse.move(x+70, y)
    mouse.up()
    page.wait_for_timeout(600)
    assert pixels(lcd) != before
    for key in (0, 1):
        page.touchscreen.tap(*center(keys.nth(key)))
        expect(find('.lcd-menu')).not_to_have_class('lcd-menu shown')
        expect(find('.hand-badge')).to_be_visible()
    keyboard.press('ArrowLeft')
    x, y = center(keys.last)
    touch('Start', x, y)
    page.wait_for_timeout(320)
    expect(keys.last).to_have_class('cap-key down')
    touch('End')
    expect(current).to_have_text('モコ')
    expect(current).to_be_visible()
    assert saved == page.evaluate('JSON.stringify(localStorage)')
    draws = page.evaluate('renderQA.draws')
    assert any(f['target'] == 'shop' for f in draws)  # probe groups secondary canvases
    for frame in draws:
        assert frame['width'] == frame['height'] == 1280
        assert sum(p[0] for p in frame['passes']) == 263840
        assert all(p[1:] == [0, 0, 1280, 1280] for p in frame['passes'])
    print(width, len(draws), 'frames, swipe, shell, LCD, BACK and permissions OK', flush=True)
    keyboard.press('Enter')
    keyboard.press('Escape')
    expect(current).to_be_visible()
    tabs = find('#family nav button')
    tabs.last.tap()
    expect(find('dialog.device')).to_be_hidden(timeout=15000)
    expect(tabs.last).to_have_attribute('aria-pressed', 'true')
    page.evaluate('window.scrollTo(0,0)')
    enter()
    find('.pp-settings').tap()
    settings = page.get_by_role('heading', name='設定', exact=True)
    expect(settings).to_be_visible()
    keyboard.press('Escape')
    expect(settings).to_be_hidden()
    expect(current).to_be_visible()
    family.locator('#close').tap()
    expect(find('dialog.device')).to_be_hidden(timeout=15000)
    expect(find('.inspect')).to_be_visible()
    assert not errors, errors
    print(width, 'tab, close and home OK', flush=True)
    page.close()


if __name__ == '__main__':
    handler = partial(Quiet, directory=str(source.parent / 'dist'))
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),
                args=['--enable-unsafe-swiftshader'])
            for width in (list(map(int, sys.argv[1:])) or [390, 320, 440]):
                run(browser, f'http://127.0.0.1:{server.server_port}/letters/', width)
            browser.close()
        server.shutdown()
