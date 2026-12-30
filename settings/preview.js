import {initPanel} from './settings-panel.js?m=16';
const members=[['Nebula','自分','nebula.png'],['モコ','家族','moco.webp'],['ソラ','家族','fox.png'],['ルナ','招待中','']];
const key='postpet.preview.panel.v1';
initPanel({
 members,
 initial:new URL(location.href).searchParams.get('settings'),
 read:()=>JSON.parse(localStorage.getItem(key)),
 write:state=>localStorage.setItem(key,JSON.stringify(state))
});
