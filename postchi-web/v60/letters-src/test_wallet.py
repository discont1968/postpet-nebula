"""Test only the local mock. Run after node letters-src/build.mjs."""
import argparse
import os
from functools import partial
from http.server import ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright
from test_render import center, PROBE, Quiet


def run(browser, url, w, shots, reference=False):
    p = browser.new_page(viewport={'width':w, 'height':{320:667,390:844,440:956}[w]},
                         is_mobile=True, has_touch=True, device_scale_factor=3, locale='ja-JP',
                         timezone_id='Asia/Tokyo', reduced_motion='reduce' if w==320 else 'no-preference')
    p.clock.set_fixed_time('2026-12-30T14:05:00Z')
    p.set_default_timeout(45000)
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.add_init_script(PROBE)
    p.goto(url)
    p.wait_for_function("document.querySelector('.stage > canvas')?.width === 1280")
    p.evaluate('document.fonts.ready')
    assert p.evaluate("""document.fonts.check('700 14px "LINE Seed JP"')""")
    find = p.locator
    menu, title, keys = find('.lcd-menu'), find('.lcd-title'), find('.cap-key')
    wallet, icon = find('.lcd-wallet'), find('[data-item=wallet]')
    def touch(el):
        p.touchscreen.tap(*center(el))
    def shot(name):
        if shots:
            p.screenshot(path=shots/f'{w}-{name}.png')
    def untold():
        expect(wallet).to_be_hidden()
        assert wallet.inner_html() == ''
    def amount(text):
        expect(wallet).to_be_visible()
        expect(wallet.locator('.amount')).to_have_text(text)
        expect(menu).to_have_attribute('aria-hidden','true')
        assert wallet.locator('.amount svg').first.bounding_box()['height'] >= 27
        assert wallet.evaluate('e=>e.scrollWidth <= e.clientWidth && e.scrollHeight <= e.clientHeight')
    def select():
        for name in ['本棚','ふれあい','通信','おさいふ']:
            touch(keys.first)
            expect(title).to_have_text(name)
            untold()
    def zoom():
        find('.inspect').tap()
        expect(menu).to_have_attribute('aria-hidden','false',timeout=20000)
        p.wait_for_function("document.querySelector('.turn > canvas').width === 1280")
        p.wait_for_timeout(300)
    find('#family nav button').first.tap()
    before=p.evaluate('JSON.stringify(localStorage)')
    zoom()
    if reference:
        shot('original')
        p.close()
        return
    untold()
    assert find('.lcd-choice').evaluate_all("els=>els.map(e=>e.ariaLabel)") == ['お手紙','本棚','ふれあい','通信','おさいふ']
    assert icon.evaluate('e=>e.offsetWidth>=44 && e.offsetHeight>=44')
    shot('menu')
    select()
    p.wait_for_timeout(240)
    shot('selected')
    touch(keys.nth(1))
    amount('1,200 pt')
    p.wait_for_timeout(420)
    shot('balance')
    print(w,'selected, private balance, first captures OK',flush=True)
    if w==390:
        p.wait_for_timeout(4250)
        amount('1,200 pt')
    touch(keys.last)
    expect(title).to_have_text('おさいふ')
    untold()
    touch(icon)
    amount('1,200 pt')
    touch(wallet.locator('button'))
    expect(title).to_have_text('おさいふ')
    untold()
    touch(keys.first)
    expect(title).to_have_text('お手紙')
    touch(find('[aria-label="通信"].lcd-choice'))
    current=find('.family-swipe .model[tabindex="0"]')
    expect(current).to_have_text('ソラ',timeout=20000)
    untold()
    current.click()
    find('.family-swipe #zoom').click()
    expect(find('.hand-badge')).to_contain_text('ソラ')
    p.wait_for_timeout(1450)
    for k in [0,1]:
        touch(keys.nth(k))
        expect(menu).to_have_attribute('aria-hidden','true')
        untold()
    touch(keys.last)
    expect(current).to_have_text('ソラ')
    find('.family-swipe #close').tap()
    expect(find('dialog.device')).to_be_hidden(timeout=15000)
    assert p.evaluate('JSON.stringify(localStorage)')==before
    print(w,'BACK, tap, return, wrap and guest privacy OK',flush=True)
    find('.color-key').tap()
    expect(find('#balance')).to_have_text('1,200 pt')
    find('.shop .pedestal').filter(has_text='ラベンダー').tap()
    find('.shop #action').tap()
    expect(find('#calculation')).to_contain_text('1,200 pt → 900 pt')
    find('.shop #buy').tap()
    expect(find('#calculation')).to_contain_text('900 pt')
    find('.shop #close').tap()
    zoom()
    touch(icon)
    amount('900 pt')
    p.wait_for_timeout(360)
    shot('after')
    p.keyboard.press('Escape')
    untold()
    expect(title).to_have_text('おさいふ')
    touch(find('[aria-label="本棚"].lcd-choice'))
    expect(find('.books')).to_be_visible()
    p.keyboard.press('Escape')
    expect(find('.books')).to_be_hidden()
    touch(keys.nth(1))
    touch(find('[aria-label="ふれあい"].lcd-choice'))
    expect(menu).to_have_attribute('aria-hidden','true')
    touch(keys.nth(1))
    touch(find('[aria-label="お手紙"].lcd-choice'))
    expect(find('dialog.device')).to_be_hidden(timeout=15000)
    find('#post .write').tap()
    expect(find('.stock')).to_contain_text('あと3枚')
    assert not errors,errors
    print(w,'mock shop 1200→900, shelf, pet, mail, three stamps OK',flush=True)
    p.close()


if __name__=='__main__':
    cli=argparse.ArgumentParser()
    cli.add_argument('--shots',type=Path)
    cli.add_argument('--reference',type=Path,help='Optional original dist directory')
    cli.add_argument('--widths',type=int,nargs='+',default=[390,320,440])
    args=cli.parse_args()
    if args.shots:
        args.shots.mkdir(parents=True,exist_ok=True)
    root=Path(__file__).resolve().parents[1]/'dist'
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),
                                  args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--use-gl=angle','--disable-gpu-compositing'])
        for folder in filter(None,[root,args.reference]):
            with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(folder))) as server:
                Thread(target=server.serve_forever,daemon=True).start()
                for width in args.widths:
                    run(browser,f'http://127.0.0.1:{server.server_port}/letters/',width,args.shots,folder!=root)
                server.shutdown()
        browser.close()
