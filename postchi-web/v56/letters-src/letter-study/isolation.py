"""Check normal app behavior with throwaway local actor state in a fresh context only."""
import shutil,os
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    page=browser.new_page(viewport={'width':390,'height':844})
    page.set_default_timeout(18000)
    url=os.getenv('STUDY_ORIGIN','http://127.0.0.1:8951')+'/letters/'
    page.goto(url)
    page.get_by_role('button',name='手紙を書く').wait_for()
    page.evaluate("""()=>{localStorage.setItem('postpet.letters.v1',JSON.stringify({added:[],meta:{},test:'M02-CONTROL'}));sessionStorage.setItem('normal-control','control')}""")
    page.goto(url+'letter-study.html')
    get=lambda:page.evaluate("()=>[JSON.stringify(localStorage),JSON.stringify(sessionStorage)]")
    original=get()
    for s in ['write','example','go','send','lab','reset']:
        page.locator('[data-do="'+s+'"]').first.click()
    assert original==get()
    print('PASS normal storage unchanged through compose, delivery and reset')
    page.goto(url)
    page.get_by_role('button',name='手紙を書く').wait_for()
    assert 'M02-CONTROL' in get()[0]
    assert not page.get_by_text('試作の操作').count()
    print('PASS normal route loads after study; control retained, study tools absent')
    browser.close()
