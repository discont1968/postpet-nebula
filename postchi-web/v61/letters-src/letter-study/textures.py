"""Optional regeneration of the static grain tiles from the unmodified Postchi SVGs."""
from pathlib import Path
import base64,shutil
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=shutil.which('chromium'))
    page=b.new_page()
    for name in ['art/rag','art/press','frost-grain']:
        data=base64.b64encode(Path('dist/letters/'+name+'.svg').read_bytes()).decode()
        result=page.evaluate("""async data=>{
            const im=new Image();im.src='data:image/svg+xml;base64,'+data;await im.decode();
            const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;
            c.getContext('2d').drawImage(im,0,0);return c.toDataURL('image/png').split(',')[1]
        }""",data)
        Path(__file__).with_name(name.split('/')[-1]+'.png').write_bytes(base64.b64decode(result))
    b.close()
