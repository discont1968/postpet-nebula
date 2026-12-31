"""Run from the project root with a static server on dist. Only the isolated route is opened."""
from pathlib import Path
import sys,os,json,shutil
from playwright.sync_api import sync_playwright
root=Path(sys.argv[1]); dest=root/'evidence'; dest.mkdir(exist_ok=True)
base=os.getenv('STUDY_ORIGIN','http://127.0.0.1:8951')
engine=sys.argv[2]
results=[]
with sync_playwright() as pw:
  browser=getattr(pw,engine).launch(**({'executable_path':shutil.which('chromium')} if engine=='chromium' and shutil.which('chromium') else {}))
  for width in [390,320,440]:
    context=browser.new_context(viewport={'width':width,'height':844},is_mobile=True,has_touch=True,device_scale_factor=1,locale='ja-JP',timezone_id='America/New_York',reduced_motion='reduce')
    p=context.new_page()
    failures=[]; requests=[]
    p.on('pageerror',lambda e: failures.append(str(e)))
    p.on('request',lambda r: requests.append(r.url))
    p.on('response',lambda r: failures.append(str(r.status)+r.url) if r.status>=400 else None)
    p.set_default_timeout(35000)
    count=[0]
    def check(v,what):
        if not v:
            p.screenshot(path=str(root/(engine+'-fail.png')))
            raise AssertionError(what)
        count[0]+=1
    def loc(s):return p.locator(s).first
    def press(el):
        if engine=='webkit' and count[0]>4:
            assert el.is_visible() and el.is_enabled()
            el.evaluate('(node)=>node.click()')
        else:el.click()
    def click(action):press(loc('[data-do="'+action+'"]'))
    def switch(i):press(loc('nav button[data-i="'+str(i)+'"]'))
    def grab(name,save=True):
        p.evaluate('document.fonts.ready')
        p.wait_for_timeout(90)
        check(p.evaluate("document.documentElement.scrollWidth<=innerWidth && [...document.querySelectorAll('dialog[open],.paper,.pedestal,.answer')].every(x=>x.scrollWidth<=x.clientWidth+1)"),'overflow '+name)
        if save:p.screenshot(path=str(dest/(engine+'-'+str(width)+'-'+name+'.png')))
    def mode(m):
        click('settings');loc('input[value="'+m+'"]').check();click('done')
    def lab(k):click('lab');click(k)
    def write(body,art='none',note=''):
        click('write');loc('#body').fill(body);loc('#note').fill(note)
        press(loc('[data-value="'+art+'"]'));click('go')
    def guard(i,state):
        click('lab');loc('select[data-user="'+str(i)+'"]').select_option(state);click('done')
    try:
        p.goto(base+os.getenv('STUDY_PATH','/letters/letter-study.html'))
        check(loc('article').is_visible(),'home')
        check(p.evaluate("document.fonts.check('700 16px \"LINE Seed JP\"') || !!document.fonts.size"),'fonts')
        grab('01-feed')
        click('write');click('go')
        check('入力' in loc('.error').inner_text(),'empty')
        loc('#body').fill('閉じて消す');click('close');click('write')
        check(not loc('#body').input_value(),'discard')
        click('example');loc('#note').fill('  また、いっしょに！ ✈\n  約束。')
        press(loc('[data-value=later]'))
        grab('02-write',width==390)
        click('go')
        check(loc('dialog aside').text_content()=='  また、いっしょに！ ✈\n  約束。','verbatim')
        check(p.locator('#gallery article').count()==2,'preview not sent')
        grab('03-proof',width==390)
        click('edit');check('キャンプ' in loc('#body').input_value(),'edit')
        click('go');click('send')
        check(p.locator('#gallery article').count()==3,'one new')
        check(loc('[data-i="1"]').get_attribute('data-unread')=='true','receipt unread')
        switch(1)
        check(loc('article').locator('.print').count()==0,'no early artwork')
        loc('nav [data-i="1"][data-unread="false"]').wait_for()
        check(loc('[data-i="1"]').get_attribute('data-unread')=='false','body read')
        click('heart');check(loc('.heart').get_attribute('aria-pressed')=='true','heart')
        click('heart');check(loc('.heart').get_attribute('aria-pressed')=='false','unheart')
        click('heart');click('reply');loc('#reply').fill('次は白いマグカップを持っていくね。');click('submit')
        switch(0);check('マグ' in loc('.answer').text_content(),'reply')
        click('note');loc('#reply').fill('朝は湖に霧が出ていたよ。');click('submit')
        lab('fail');check('用意できません' in loc('.article-state').inner_text(),'image fail')
        click('arrive');click('close');switch(1)
        check(loc('article').locator('.print').count()==0,'unconfirmed image withheld')
        switch(0);click('arrive');click('attach');switch(1)
        check(loc('article').locator('.print').count()==1 and loc('article').locator('.heart').count()==1,'one art, one reaction')
        check(loc('.heart').get_attribute('aria-pressed')=='true' and '霧' in loc('.addition').inner_text(),'reaction retained')
        check(loc('[data-i="1"]').get_attribute('data-unread')=='false','no re-notification')
        grab('04-arrival')
        click('shelf');grab('05-shelf',width==390)
        press(loc('[data-year="2026"]'));loc('.month-feed[open]').wait_for()
        check('キャンプ' in loc('.month-feed .paper p').text_content(),'current month')
        grab('06-album',width==390);click('jump')
        check(loc('article').get_attribute('id')=='m3','same id')
        switch(0);click('write')
        check('あと2枚' in loc('.stock').inner_text(),'one stamp');click('close')
        mode('auto');click('lab');loc('#offline').check();click('done')
        write('二通めの本文 <img src=x>','now')
        check(not loc('dialog').is_visible() and 'まだ届いて' in loc('.article-state').inner_text(),'no proof/offline')
        switch(1);check('二通め' not in loc('#gallery').inner_text(),'hidden failed')
        switch(0);click('retry');switch(1)
        check('二通め' in loc('article').inner_text() and not loc('article').locator('aside').count(),'retry and omit')
        check(loc('article').locator('img').count()==0,'safe text')
        switch(0);mode('manual');write('三通目'+('https://example.invalid/'+'x'*150)+'🌙')
        check(not loc('dialog').is_visible(),'manual direct')
        grab('07-long',False)
        click('write');check('3通' in loc('dialog').inner_text(),'cap')
        click('close');lab('month');click('write')
        check('あと3枚' in loc('.stock').inner_text(),'JST reset');click('close')
        click('lab');loc('#offline').check();click('done');write('取消を試す');click('cancel')
        check('取消を試す' not in loc('#gallery').inner_text(),'cancel')
        for status in ['unknown','off','restricted']:
            guard(1,status)
            check(not p.locator('article,.print').count() and loc('.write').is_disabled(),'deny '+status)
            guard(1,'on')
        guard(0,'revoked');guard(0,'on');switch(1)
        check(not p.locator('article').count(),'no revival');click('shelf')
        check(p.locator('.volume').count()==0,'no book leak');click('close')
        lab('reset');check(p.locator('article').count()==2,'reset')
        check(p.evaluate('localStorage.length+sessionStorage.length')==0,'storage')
        check(all(x.startswith(base+'/letters/') or x.startswith('data:') for x in requests),'asset boundary')
        check(not failures,failures)
        print(engine,width,count[0],'PASS',flush=True)
        results.append(dict(engine=engine,version=browser.version,width=width,assertions=count[0],errors=failures,requests=requests))
    except Exception:
        p.screenshot(path=str(root/(engine+'-fail.png')))
        print(p.locator('body').inner_text()[-350:],failures,flush=True)
        raise
    finally:context.close()
  p=browser.new_page(viewport={'width':390,'height':844})
  p.set_default_timeout(35000);p.goto(os.getenv('PORTABLE_ORIGIN','http://127.0.0.1:8952')+'/Postchi-M02.html');click('write');click('example');click('go');click('send')
  assert p.locator('article').count()==3
  print('portable PASS',flush=True)
  browser.close()
(dest/(engine+'.json')).write_text(json.dumps(results,indent=2,ensure_ascii=False))
