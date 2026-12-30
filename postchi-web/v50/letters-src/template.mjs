import fs from 'node:fs';
export function lettersTemplate(){
 return fs.readFileSync('dist/muse-v15/index.html','utf8').replace('content="muse-v15"','content="settings-study-1"').replace('<title>PostPet</title>','<title>お手紙と家族のアルバム ｜ Postchi</title>\n<link rel="stylesheet" href="gallery.css?m=settings1">')
  .replace('src="postpet-b.webp"', 'src="shop/postchi-c.webp"')
  .replace('alt="PostPet"', 'alt="Postchi"')
  .replace('app.js?m=15','app.js?m=settings1');
}
