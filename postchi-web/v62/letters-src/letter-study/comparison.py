"""Render a contact sheet of the genuine QA captures, without retouching the images."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import shutil,base64,sys
root=Path(sys.argv[1])
def data(path,mime):return 'data:'+mime+';base64,'+base64.b64encode(path.read_bytes()).decode()
regular=data(Path('dist/letters/regular-extra.woff2'),'font/woff2')
bold=data(Path('dist/letters/bold-extra.woff2'),'font/woff2')
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'))
 for out,labels in [('Postchi-M02-flow',[('01　書く','chromium-390-02-write'),('02　本人確認 ON','chromium-390-03-proof'),('03　届いた絵と返事','chromium-390-04-arrival'),('04　年別アルバム','chromium-390-06-album')]),('Postchi-M02-widths',[(f'WebKit　{w}px',f'webkit-{w}-04-arrival') for w in (320,390,440)])]:
  total=sum(int(file.split('-')[1]) for _,file in labels)+32*(len(labels)+1)
  page=b.new_page(viewport={'width':total,'height':1056})
  html=f"""<meta charset=utf-8><style>@font-face{{font-family:seed;src:url({regular})}}@font-face{{font-family:seed;src:url({bold});font-weight:700}}
  body{{margin:32px;font:16px seed,sans-serif;color:#20314b;background:#e9edf2}}h1{{margin:0;font-size:27px;letter-spacing:.03em}}main{{display:flex;gap:32px}}img{{display:block;box-shadow:0 4px 13px #293a5820;border-radius:14px}}span{{float:right;font-size:15px;letter-spacing:.08em;color:#62718a;padding-top:8px}}p{{margin:20px 0 14px}}small{{margin-top:19px;display:block;color:#55647a}}</style>
  <h1><span>POSTCHI　/　M02</span>ふたりのお手紙</h1><main>"""
  for label,name in labels:
   html+='<section><p>'+label+'</p><img src="'+data(root/'evidence'/(name+'.png'),'image/png')+'"></section>'
  page.set_content(html+'</main><small>架空のふたりによる独立試作　・　実送信なし　・　ブラウザーでの画面確認</small>')
  page.evaluate('document.fonts.ready');page.screenshot(path=str(root/(out+'.png')))
  page.close()
 b.close()
