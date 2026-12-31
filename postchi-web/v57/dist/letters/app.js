var _i=r=>r.getAttribute("aria-pressed")==="true",ds=()=>performance.now();function pl(r,e){let t=e.querySelector(".shop");if(t?.open)if(r.matches(".station button,.types button")){if(!_i(r))return()=>_i(r)&&"tab"}else if(r.matches(".accessory-tabs button")){if(r.tabIndex!==0)return()=>r.tabIndex===0&&"tab"}else if(r.matches(".pedestal")){let n=e.querySelector(r.dataset.kind?".more":"#detail");if(n.hidden)return()=>!n.hidden&&"tab"}else if(r.matches(".prev,.next,#left,#right")){let n=e.querySelector(r.matches(".prev,.next")?"#ref":"#model"),i=n.textContent;return()=>i!==n.textContent&&"tab"}else{if(r.matches("#turn"))return()=>"tab";if(r.matches("#close"))return()=>!t.open&&"off";if(r.matches("#back,.return")){let n=e.querySelector(".more:not([hidden]),#detail:not([hidden]):not(.returning)");if(n)return()=>(n.hidden||n.classList.contains("returning"))&&"tab"}}}function ml(r,e){if(e.host?.hasAttribute("data-pp-shop"))return pl(r,e);if(r.matches(".pp-settings"))return()=>document.documentElement.classList.contains("pp-panel-open")&&"tab";if(r.matches("[data-nav]")){let n=r.closest("dialog");return()=>n.open?!r.isConnected&&"tab":"off"}if(r.matches(".pp-shop-key"))return()=>r.getAttribute("aria-expanded")==="true"&&"on";if(r.matches("#family [data-act]")){let n=r.dataset.act;if(["join","like","interested","visited"].includes(n)){let i=_i(r);return()=>(!r.isConnected||i!==_i(r))&&"tab"}if(["add","edit","delete"].includes(n))return()=>document.querySelector("dialog.sheet[open]")&&"tab"}if(r.matches("dialog.sheet [type=button]")){let n=r.closest("dialog");return()=>!n.open&&"tab"}if(r.matches(".bubble,[data-jump]")){let n=document.querySelector("#family nav [aria-pressed=true]");if(n)return()=>!_i(n)&&"tab"}if(r.matches(".device .close")&&!r.closest(".returning"))return()=>document.querySelector(".viewer.returning")&&"off";if(r.matches(".lcd-wallet button")){let n=r.closest(".lcd-wallet");return()=>n.hidden&&"menu"}}function Ta(r){let e=new WeakMap,t=-1/0;function n(s){if(!s)return;let a=ds();if(a-t<58)return;let o=a-t<220?.47:.72;t=a,r(s,o)}function i(s){if(!s.isTrusted||s.type==="pointerup"&&!s.isPrimary)return;let a=s.composedPath()[0],o=a.closest?.("button");if(s.type==="pointerup"&&a.closest?.(".touch-room")){let h=document.querySelector(".lcd-menu"),c=h.classList.contains("shown");e.set(s,()=>c!==h.classList.contains("shown")&&"menu");return}if(!(!o||o.disabled)&&s.type==="click"){let h=ml(o,o.getRootNode());h&&e.set(s,h)}}for(let s of["click","pointerup"])document.addEventListener(s,i,!0),document.addEventListener(s,a=>{let o=e.get(a);o&&n(o())});return document.addEventListener("keydown",s=>{if(!s.isTrusted||s.repeat||!["ArrowLeft","ArrowRight","Home","End"].includes(s.key))return;let a=s.composedPath()[0];if(a.matches?.(".accessory-tabs button")&&a.tabIndex===0){let o=ds();setTimeout(()=>{a.isConnected&&a.tabIndex!==0&&ds()-o<100&&n("tab")},0)}},!0),n}var Aa="./l02-GDURGLU2.wav";var Qi={select_down:[0,3216],select_up:[3216,3936],select_edge_down:[7152,3216],select_edge_up:[10368,3936],enter_down:[14304,3216],enter_up:[17520,5136],enter_edge_down:[22656,3216],enter_edge_up:[25872,5136],back_down:[31008,3216],back_up:[34224,4272],back_edge_down:[38496,3216],back_edge_up:[41712,4272],boot:[45984,27360],menu:[73344,3840],paper:[77184,14640],voice:[91824,20448],on:[112272,5760],off:[118032,5328],tab:[123360,3744]};var Pa="postchi.preview.effects.v1",xl=["select","enter","back"],vn=!0,Ln=35;function Ml(){try{let r=JSON.parse(localStorage.getItem(Pa));typeof r?.enabled=="boolean"&&(vn=r.enabled),Number.isInteger(r?.volume)&&r.volume>=0&&r.volume<=100&&(Ln=r.volume)}catch{}}Ml();var at,kn,Si,fs,La,ji=0,Ha=!1,wi=null,Pn=null,Ca=-1,Ra=-1/0,Ia=-1/0,us=new Map,tr=new Set,ps=()=>window.AudioContext||window.webkitAudioContext,ni=()=>vn&&Ln>0&&!document.hidden;function ka(){fs||Si||!vn||!ps()||(fs=fetch(new URL(Aa,import.meta.url)).then(r=>r.ok?r.arrayBuffer():null).then(r=>{if(!r||r.byteLength!==44+2*(Qi.tab[0]+Qi.tab[1]))return;let e=new DataView(r);e.getUint32(0)!==1380533830||e.getUint32(8)!==1463899717||e.getUint32(36)!==1684108385||e.getUint32(24,!0)!==48e3||e.getUint16(20,!0)!==1||e.getUint16(22,!0)!==1||e.getUint16(34,!0)!==16||(Si=new DataView(r,44))}).catch(()=>{}))}function yl(r){if(!us.has(r)){let[e,t]=Qi[r],n=at.createBuffer(1,t,48e3),i=n.getChannelData(0);for(let s=0;s<t;s++)i[s]=Si.getInt16((e+s)*2,!0)/32768;us.set(r,n)}return us.get(r)}function Ki(){if(!(!ni()||!ps()))try{if(!at||at.state==="closed"){let r=ps();at=new r,kn=at.createGain(),kn.gain.value=Ln/100,kn.connect(at.destination),at.onstatechange=()=>{(at.state==="interrupted"||at.state==="closed")&&nr()}}at.state!=="running"&&(La=at.resume()?.catch(()=>{}))}catch{}}function Da(r=!1){for(let e of tr)try{let t=at.currentTime;r||e.g.gain.setTargetAtTime(0,t,.002),e.s.stop(r?0:t+.011)}catch{}tr.clear()}function nr(){ji++,Pn=null,wi=null,Da(!0)}function rn(r,e=1,t=0,n=!1){if(!ni()||!at||!kn)return!1;if(n||ji++,!Si||at.state!=="running"){let i=ji,s=performance.now();return Promise.all([fs,La]).then(()=>{i===ji&&ni()&&Si&&at.state==="running"&&performance.now()-s<160&&Za(r,e,t,n)}).catch(()=>{}),!0}return Za(r,e,t,n)}function Za(r,e,t,n){try{let i=yl(r);n||Da();let s=at.createBufferSource(),a=at.createGain(),o={s,g:a};return s.buffer=i,a.gain.value=e,s.connect(a),a.connect(kn),s.onended=()=>{tr.delete(o),s.disconnect(),a.disconnect()},s.start(at.currentTime+t),tr.add(o),!0}catch{return!1}}var er,ze={ui(r,e="tab"){r.isTrusted&&er?.(e)},get enabled(){return vn},get volume(){return Ln},configure(r,e){vn=r,Ln=Math.max(0,Math.min(100,Math.round(e)||0));try{localStorage.setItem(Pa,JSON.stringify({enabled:vn,volume:Ln}))}catch{}ni()||nr();try{kn&&kn.gain.setTargetAtTime(vn?Ln/100:0,at.currentTime,.005),vn&&(ka(),Ki())}catch{}},begin(r,e,t){if(!ni())return;Ki();let n=performance.now(),i=r===Ca&&n-Ra<240?.63:1;Ra=n,Ca=r;let s=xl[r]+(Math.hypot(e,t)>.6?"_edge":""),a=rn(s+"_down",i);wi={key:s,scale:i,started:a,time:at?.currentTime||0}},end(r,e){let t=wi;if(wi=null,!r||!t)return;Ki();let n=(at?.currentTime||0)-t.time,i=t.started?Math.max(0,(e?.027:.096)-n):0;rn(t.key+"_up",t.scale,i,t.started&&n<.067)},cancel(){wi=null},menu(){rn("menu")},toggle(r){rn(r?"on":"off")},paper(){rn("paper")},hello(){let r=performance.now();r-Ia>=2200&&rn("voice",.76,.205,!0)&&(Ia=r)}};function Na(){try{ka()}catch{}let r=o=>{o.isTrusted&&!o.repeat&&(o.type!=="pointerup"||o.isPrimary)&&Ki()};for(let o of["pointerup","touchend","keydown","click"])document.addEventListener(o,r,{capture:!0,passive:!0});er=Ta(rn);let e=new WeakSet,t=new WeakMap,n=document.querySelectorAll("header .switch a"),i=()=>document.querySelector("dialog.device.playing[open]");for(let o of["click","pointerup"])document.addEventListener(o,h=>{if(!h.isTrusted||!ni()||!h.target.closest)return;let c=h.target.closest("header .switch a");c&&o==="click"?Pn=c.getAttribute("aria-current")==="true"?null:{a:c,at:performance.now()}:h.target.closest('#family nav button[aria-pressed="false"]')&&o==="click"?e.add(h):o==="click"&&h.target.closest(".inspect")&&document.querySelector(".stage.open")?t.set(h,location.hash):h.target.closest(".inspect,.stage")&&!i()&&e.add(h)},!0),document.addEventListener(o,h=>{if(t.has(h)&&t.get(h)!==location.hash&&er(location.hash==="#cat"?"on":"off"),!e.has(h))return;let c=h.target.closest("#family nav button");if(c){c.getAttribute("aria-pressed")==="true"&&rn("tab");return}i()&&(Ha?er("on"):Ha=rn("boot"))});let s=new MutationObserver(()=>{!Pn||Pn.a.getAttribute("aria-current")!=="true"||(performance.now()-Pn.at<1800&&ze.toggle(Pn.a.hash==="#room"),Pn=null)});n.forEach(o=>s.observe(o,{attributes:!0,attributeFilter:["aria-current"]}));function a(){nr();try{at?.suspend()?.catch(()=>{})}catch{}}document.addEventListener("visibilitychange",()=>{document.hidden&&a()}),window.addEventListener("pagehide",a),window.addEventListener("blur",nr)}var Ua=`/* Inherit the original wallet's grid, ink, header, rhythm and back control. */
.lcd-picker .lcd-options{display:flex;align-items:center;justify-content:center;height:5.52cqw;width:94%;flex:none}
.lcd-picker .lcd-options button{position:relative;min-width:44px;height:44px;flex:none;border:0;padding:0;background:none;white-space:nowrap;touch-action:manipulation}
.lcd-picker .lcd-options button:focus-visible{outline:2px solid #1b4763;outline-offset:-3px}
.lcd-picker .lcd-options .lcd-action{
 font:700 clamp(17px,2.84cqw,25px)/1.15 var(--seed);letter-spacing:.06em;
 color:#193f5a;gap:.23em;min-width:52%;text-shadow:0 0 2px #ffffffcc}
.lcd-picker .lcd-action::after{content:"";position:absolute;bottom:0;width:17px;height:3px;background:#dd2a64;left:50%;transform:translateX(-50%)}
.lcd-picker .lcd-step svg{width:clamp(16px,2.6cqw,22px);height:auto}
.lcd-picker .lcd-year{font-size:clamp(2.75px,.45cqw,4px)}
.lcd-picker .lcd-year svg{height:8em}
.lcd-picker .lcd-position{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
.lcd-picker[data-key=people] .purse svg path:last-child{display:none}
`;var _l={mail:["M0 3h17v1H0ZM0 4h1v1H0ZM16 4h1v1H16ZM0 5h3v1H0ZM14 5h3v1H14ZM0 6h4v1H0ZM13 6h4v1H13ZM0 7h1v1H0ZM3 7h3v1H3ZM11 7h3v1H11ZM16 7h1v1H16ZM0 8h1v1H0ZM4 8h3v1H4ZM10 8h3v1H10ZM16 8h1v1H16ZM0 9h1v1H0ZM6 9h2v1H6ZM9 9h2v1H9ZM16 9h1v1H16ZM0 10h1v1H0ZM7 10h3v1H7ZM16 10h1v1H16ZM0 11h1v1H0ZM8 11h1v1H8ZM16 11h1v1H16ZM0 12h1v1H0ZM16 12h1v1H16ZM0 13h1v1H0ZM16 13h1v1H16ZM0 14h17v1H0Z","M0 3h17v1H0ZM0 4h17v1H0ZM0 5h1v1H0ZM3 5h11v1H3ZM16 5h1v1H16ZM0 6h1v1H0ZM4 6h9v1H4ZM16 6h1v1H16ZM0 7h3v1H0ZM6 7h5v1H6ZM14 7h3v1H14ZM0 8h4v1H0ZM7 8h3v1H7ZM13 8h4v1H13ZM0 9h6v1H0ZM8 9h1v1H8ZM11 9h6v1H11ZM0 10h7v1H0ZM10 10h7v1H10ZM0 11h8v1H0ZM9 11h8v1H9ZM0 12h17v1H0ZM0 13h17v1H0ZM0 14h17v1H0Z"],book:["M0 2h5v1H0ZM12 2h5v1H12ZM0 3h1v1H0ZM5 3h3v1H5ZM9 3h3v1H9ZM16 3h1v1H16ZM0 4h1v1H0ZM8 4h1v1H8ZM16 4h1v1H16ZM0 5h1v1H0ZM8 5h1v1H8ZM16 5h1v1H16ZM0 6h1v1H0ZM8 6h1v1H8ZM16 6h1v1H16ZM0 7h1v1H0ZM8 7h1v1H8ZM16 7h1v1H16ZM0 8h1v1H0ZM8 8h1v1H8ZM16 8h1v1H16ZM0 9h1v1H0ZM8 9h1v1H8ZM16 9h1v1H16ZM0 10h1v1H0ZM8 10h1v1H8ZM16 10h1v1H16ZM0 11h1v1H0ZM8 11h1v1H8ZM16 11h1v1H16ZM0 12h1v1H0ZM8 12h1v1H8ZM16 12h1v1H16ZM0 13h5v1H0ZM8 13h1v1H8ZM12 13h5v1H12ZM5 14h7v1H5ZM8 15h1v1H8Z","M0 2h5v1H0ZM12 2h5v1H12ZM0 3h8v1H0ZM9 3h8v1H9ZM0 4h8v1H0ZM9 4h8v1H9ZM0 5h8v1H0ZM9 5h8v1H9ZM0 6h8v1H0ZM9 6h8v1H9ZM0 7h8v1H0ZM9 7h8v1H9ZM0 8h8v1H0ZM9 8h8v1H9ZM0 9h8v1H0ZM9 9h8v1H9ZM0 10h8v1H0ZM9 10h8v1H9ZM0 11h8v1H0ZM9 11h8v1H9ZM0 12h8v1H0ZM9 12h8v1H9ZM0 13h8v1H0ZM9 13h8v1H9ZM5 14h7v1H5ZM8 15h1v1H8Z"],heart:["M2 2h4v1H2ZM11 2h4v1H11ZM1 3h1v1H1ZM5 3h2v1H5ZM10 3h2v1H10ZM15 3h1v1H15ZM0 4h1v1H0ZM6 4h2v1H6ZM9 4h2v1H9ZM16 4h1v1H16ZM0 5h1v1H0ZM7 5h3v1H7ZM16 5h1v1H16ZM0 6h1v1H0ZM8 6h1v1H8ZM16 6h1v1H16ZM0 7h2v1H0ZM15 7h2v1H15ZM1 8h2v1H1ZM14 8h2v1H14ZM2 9h2v1H2ZM13 9h2v1H13ZM3 10h2v1H3ZM12 10h2v1H12ZM4 11h2v1H4ZM11 11h2v1H11ZM5 12h2v1H5ZM10 12h2v1H10ZM6 13h2v1H6ZM9 13h2v1H9ZM7 14h3v1H7ZM8 15h1v1H8Z","M2 2h4v1H2ZM11 2h4v1H11ZM1 3h6v1H1ZM10 3h6v1H10ZM0 4h8v1H0ZM9 4h8v1H9ZM0 5h17v1H0ZM0 6h17v1H0ZM0 7h17v1H0ZM1 8h15v1H1ZM2 9h13v1H2ZM3 10h11v1H3ZM4 11h9v1H4ZM5 12h7v1H5ZM6 13h5v1H6ZM7 14h3v1H7ZM8 15h1v1H8Z"],people:["M2 0h1v1H2ZM14 0h1v1H14ZM1 1h1v1H1ZM15 1h1v1H15ZM0 2h1v1H0ZM4 2h1v1H4ZM12 2h1v1H12ZM16 2h1v1H16ZM0 3h1v1H0ZM3 3h1v1H3ZM7 3h3v1H7ZM13 3h1v1H13ZM16 3h1v1H16ZM0 4h1v1H0ZM3 4h1v1H3ZM6 4h2v1H6ZM9 4h2v1H9ZM13 4h1v1H13ZM16 4h1v1H16ZM0 5h1v1H0ZM3 5h1v1H3ZM6 5h2v1H6ZM9 5h2v1H9ZM13 5h1v1H13ZM16 5h1v1H16ZM0 6h1v1H0ZM3 6h1v1H3ZM7 6h3v1H7ZM13 6h1v1H13ZM16 6h1v1H16ZM0 7h1v1H0ZM4 7h1v1H4ZM8 7h1v1H8ZM12 7h1v1H12ZM16 7h1v1H16ZM1 8h1v1H1ZM8 8h1v1H8ZM15 8h1v1H15ZM2 9h1v1H2ZM7 9h3v1H7ZM14 9h1v1H14ZM7 10h3v1H7ZM6 11h1v1H6ZM10 11h1v1H10ZM6 12h1v1H6ZM10 12h1v1H10ZM5 13h7v1H5ZM5 14h1v1H5ZM11 14h1v1H11ZM5 15h1v1H5ZM11 15h1v1H11ZM4 16h2v1H4ZM11 16h2v1H11Z","M2 0h2v1H2ZM13 0h2v1H13ZM1 1h2v1H1ZM14 1h2v1H14ZM0 2h2v1H0ZM4 2h2v1H4ZM11 2h2v1H11ZM15 2h2v1H15ZM0 3h2v1H0ZM3 3h2v1H3ZM7 3h3v1H7ZM12 3h2v1H12ZM15 3h2v1H15ZM0 4h2v1H0ZM3 4h2v1H3ZM6 4h5v1H6ZM12 4h2v1H12ZM15 4h2v1H15ZM0 5h2v1H0ZM3 5h2v1H3ZM6 5h5v1H6ZM12 5h2v1H12ZM15 5h2v1H15ZM0 6h2v1H0ZM3 6h2v1H3ZM7 6h3v1H7ZM12 6h2v1H12ZM15 6h2v1H15ZM0 7h2v1H0ZM4 7h2v1H4ZM8 7h1v1H8ZM11 7h2v1H11ZM15 7h2v1H15ZM1 8h2v1H1ZM8 8h1v1H8ZM14 8h2v1H14ZM2 9h2v1H2ZM7 9h3v1H7ZM13 9h2v1H13ZM7 10h3v1H7ZM6 11h5v1H6ZM6 12h5v1H6ZM5 13h7v1H5ZM5 14h7v1H5ZM5 15h7v1H5ZM4 16h9v1H4Z"],wallet:["M2 2h12v1H2ZM1 3h1v1H1ZM13 3h1v1H13ZM1 4h1v1H1ZM13 4h1v1H13ZM0 5h16v1H0ZM0 6h1v1H0ZM15 6h1v1H15ZM0 7h1v1H0ZM15 7h1v1H15ZM0 8h1v1H0ZM10 8h7v1H10ZM0 9h1v1H0ZM10 9h1v1H10ZM12 9h2v1H12ZM16 9h1v1H16ZM0 10h1v1H0ZM10 10h1v1H10ZM12 10h2v1H12ZM16 10h1v1H16ZM0 11h1v1H0ZM10 11h7v1H10ZM0 12h1v1H0ZM15 12h1v1H15ZM0 13h1v1H0ZM15 13h1v1H15ZM0 14h16v1H0Z","M2 2h12v1H2ZM1 3h1v1H1ZM13 3h1v1H13ZM1 4h1v1H1ZM13 4h1v1H13ZM0 5h16v1H0ZM0 6h16v1H0ZM0 7h16v1H0ZM0 8h10v1H0ZM16 8h1v1H16ZM0 9h10v1H0ZM12 9h2v1H12ZM16 9h1v1H16ZM0 10h10v1H0ZM12 10h2v1H12ZM16 10h1v1H16ZM0 11h10v1H0ZM16 11h1v1H16ZM0 12h16v1H0ZM0 13h16v1H0ZM0 14h16v1H0Z"]};function ir(r){let[e,t]=_l[r];return'<svg aria-hidden="true" viewBox="0 0 17 17" shape-rendering="crispEdges"><path d="'+e+'"/><path d="'+t+'"/></svg>'}var Fa=`.playing .turn:has(.lcd-face:not([hidden])) .voice{visibility:hidden}
.playing .lcd-face:not([hidden]){
 position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;
 justify-content:center;gap:2.25cqw;color:#1b4763;
 background:radial-gradient(#2953700e .6px,transparent .9px) 0 0/3px 3px,rgb(255 255 255 / 30%);
 box-shadow:inset 0 2px 9px #16365526;
}
.lcd-face .purse,.lcd-wallet .amount,.lcd-face button{display:flex;align-items:center;justify-content:center}
.lcd-face svg{display:block;fill:currentColor;stroke:none}
.lcd-face .purse{flex-direction:column;gap:.5cqw;font:700 clamp(13px,2cqw,18px)/1.2 var(--seed);letter-spacing:.1em}
.lcd-face .purse svg{width:6cqw;height:6cqw}
.lcd-wallet .amount{align-items:flex-end;gap:1.35cqw;font-size:.69cqw;max-width:94%}
.lcd-wallet .amount svg{height:8em}
.lcd-wallet .amount svg+svg{font-size:62%;margin-bottom:.35em}
.lcd-wallet .amount span{position:absolute;clip-path:inset(50%);height:1px;width:1px;overflow:hidden}
.lcd-face button{height:44px;gap:.55cqw;min-width:88px;color:inherit;font:700 clamp(12px,1.8cqw,16px)/1 var(--seed);letter-spacing:.08em}
.lcd-face button svg{width:16px;height:16px}
.lcd-face button:active{opacity:.6}
/* A translucent LCD must never show the old menu's 180 ms exit fade. */
.hand-lcd:has(.lcd-face:not([hidden])) .lcd-menu:not(.shown){visibility:hidden;transition:none}
`;var Sl={0:[14,17,17,17,17,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,2,4,8,31],3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[6,8,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,2,12],",":[0,0,0,0,0,0,8,16],p:[0,0,30,17,17,30,16,16],t:[0,8,30,8,8,9,6]};function rr(r){let e=0,t="";for(let n of r)Sl[n].forEach((i,s)=>{for(let a=0;a<5;a++)i&16>>a&&(t+="M"+(e+a)+" "+s+"h.94v.94h-.94Z")}),e+=n===","?3:6;return'<svg aria-hidden="true" viewBox="0 0 '+(e-1)+' 8" style="width:'+(e-1)+'em"><path d="'+t+'"/></svg>'}function Oa(r,e,t,n){let i=document.createElement("style");i.textContent=Fa,document.head.append(i);let s=document.createElement("div");s.hidden=!0,s.className="lcd-wallet lcd-face",r.append(s);let a;function o(){s.hidden||(a(),a=null,s.hidden=!0,s.replaceChildren())}function h(){if(!s.hidden)return;s.innerHTML='<div class="purse">'+t("wallet")+'<strong>おさいふ</strong></div><div class="amount" role="status"></div><button type="button" aria-label="メニューに戻る">'+t("back")+"もどる</button>";let c=s.querySelector(".amount"),l=s.querySelector("button");l.onclick=n,s.hidden=!1,a=e(f=>{let d=f.toLocaleString("ja-JP");c.innerHTML=rr(d)+rr("pt")+"<span>"+d+" pt</span>"})}return{open:h,close:o,get visible(){return!s.hidden}}}var Dn={};var El=[{id:1,name:"モコ",view:!0,finish:"cherry"},{id:2,name:"ルナ",invited:!0},{id:3,name:"ソラ",view:!0,finish:"stars"},{id:0,name:"Nebula",owner:!0}],Ei=r=>r?.id===0?r.owner===!0:r?.view===!0,Nn=El.filter(Ei),sr=r=>Nn.find(e=>e.id===r)?.finish;var ms=()=>Nn.filter(r=>r.id&&!r.owner&&!r.invited&&Ei(r)),Ba={mail:()=>[{name:"手紙を書く"}],heart:()=>[{name:"撫でる"}],book:()=>[2026,2027].map(r=>({year:r,name:r+"年"})),people:ms};function za({panel:r,pixel:e,body:t,back:n,proceed:i}){let s=document.createElement("style");s.textContent=Ua,document.head.append(s);let a=document.createElement("section");a.className="lcd-picker lcd-face",a.hidden=!0,r.append(a);let o,h,c,l,f,d;function u(){d=f=l=h=null,a.hidden=!0,a.replaceChildren()}function m(v){!h||f||h.length<2||(c=(c+h.length+v)%h.length,p())}function p(){let v=h[c];l.setAttribute("aria-label",v.name),v.year?l.innerHTML='<span class="lcd-year">'+rr(String(v.year))+"</span><span>年</span>":l.textContent=v.name,a.querySelector(".lcd-position").textContent=v.name+"　"+(c+1)+" / "+h.length}function y(){if(a.hidden||f)return;if(o==="heart"||o==="mail"){i();return}let v=h[c],E=Dn[o];if(typeof E!="function"||o==="people"&&!ms().some(T=>T.id===v.id)){n();return}let I=()=>{if(!(f!==I||a.hidden)){if(d=f=null,o==="people"&&!ms().some(T=>T.id===v.id)){n();return}l.focus({preventScroll:!0})}};f=I;let b=o==="people"?{demoId:v.id}:{year:v.year};o==="book"&&(b.onBack=T=>{f===I&&(d=T)},b.resume=()=>{!a.hidden&&!f&&h[c]===v&&y()});try{E({...b,panel:r,restore:I})}catch(T){throw I(),T}}function g([v,E],I){if(!Ba[v]||(v==="book"||v==="people")&&typeof Dn[v]!="function")return!1;if(o=v,h=Ba[o](),!h.length||(c=I===void 0?0:h.findIndex(_=>(_.year??_.id)===I),c<0))return n(),!0;a.dataset.key=o,a.innerHTML='<div class="purse">'+(o==="people"?ir(o):e(o))+"<strong>"+E+'</strong></div><div class="lcd-options" role="group"></div><button type="button" class="lcd-back" aria-label="メニューに戻る">'+e("back")+'もどる</button><span class="lcd-position" role="status"></span>';let b=a.querySelector(".lcd-options");b.setAttribute("aria-label",E);let T=_=>S=>{a.hidden||f||(S.isTrusted&&ze.menu(),_())};function M(_,S,x,C){let w=document.createElement("button");return w.type="button",w.className=S,w.setAttribute("aria-label",_),w.onclick=T(x),C&&(w.innerHTML=e(C)),b.append(w),w}return h.length>1&&M("前の候補","lcd-step",()=>m(-1),"back"),l=M(E,"lcd-action",y),h.length>1&&M("次の候補","lcd-step",()=>m(1),"next"),a.querySelector(".lcd-back").onclick=T(n),p(),a.hidden=!1,(I===void 0?t:l).focus({preventScroll:!0}),!0}function A(v){if(f){v===2&&d?.();return}v===2?n():v===0?m(1):y()}return{open:g,close:u,action:A,get visible(){return!a.hidden}}}var Tl={cherry:{floor:[15758455,16767682,16773033],wall:[16772571,15230325,13783127],seat:[3771269,5356462,9498066,16730723],desk:[15306357,16762772,16773862],plant:[2918523,5817750,9098358],shelf:[13524312,16749941]},stars:{floor:[2703240,7445462,9418980],wall:[4675493,5203394,8693225],seat:[12741938,16095303,16762466,4615353],desk:[3692186,6863055,11924474],plant:[3166904,5735647,7260904],shelf:[3163011,6729161]}};function Va({tile:r,left:e,right:t,shelf:n,couch:i,desk:s,plant:a,group:o,ball:h,tube:c,box:l}){let f=[];function d(g,A,v){g.traverse(({form:E})=>{if(!E)return;let I=v.indexOf(E.col);I>=0&&f.push({form:E,slot:A,index:I,original:E.col})})}d(r,"floor",[16351941,16750278,16756441]);for(let g of[e,t])d(g,"wall",[16767981,15434689,14385595,16760031,14189765,16754644]);d(n,"shelf",[13588376,16755924]),d(i,"seat",[15160727,16082590,16746676,16772538,16744624,16751300,13587357]),d(s,"desk",[14844866,16755418,16767983,15699649,16758486]),d(a,"plant",[11573990,9476325,9073100]);let u=o(n,-.27,2.07,0);for(let g of[-1,1])h(u,g*.17,.15,0,.17,.16,.17,15216200,.64),c(u,[[g*.17,.27,0],[g*.13,.46,0],[0,.62,0]],.024,2386262);h(u,.16,.58,0,.19,.075,.044,3250529).rotation.z=-.3;let m=o(n,-.25,2.07,0);for(let g of[-1,1])l(m,.13*g,.18,0,.056,.42,.06,16760667).rotation.z=.65*g;let p=o(m,0,.48,0);p.rotation.z=-.46,l(p,0,0,0,.83,.23,.24,16770477,.08),l(p,-.39,0,0,.16,.31,.31,2640531,.07),l(p,.48,0,0,.2,.13,.14,4215450,.04);let y=o(e,-.06,2.66,.16);for(let g=0;g<4;g++)l(y,0,0,0,.49,.065,.065,16764239,.025).rotation.z=g*Math.PI/4;return g=>{let A=Tl[g];u.visible=g==="cherry",m.visible=y.visible=g==="stars";for(let{form:v,slot:E,index:I,original:b}of f){let T=A?.[E];v.base=T?T[I%T.length]:b}}}var ii={mail:{16:"M0 2h16v1H0ZM0 3h16v1H0ZM0 4h4v1H0ZM12 4h4v1H12ZM0 5h6v1H0ZM10 5h6v1H10ZM0 6h2v1H0ZM3 6h4v1H3ZM9 6h4v1H9ZM14 6h2v1H14ZM0 7h2v1H0ZM5 7h6v1H5ZM14 7h2v1H14ZM0 8h2v1H0ZM6 8h4v1H6ZM14 8h2v1H14ZM0 9h2v1H0ZM14 9h2v1H14ZM0 10h2v1H0ZM14 10h2v1H14ZM0 11h2v1H0ZM14 11h2v1H14ZM0 12h16v1H0ZM0 13h16v1H0Z",24:"M2 4h20v1H2ZM1 5h22v1H1ZM1 6h5v1H1ZM18 6h5v1H18ZM1 7h2v1H1ZM4 7h3v1H4ZM17 7h3v1H17ZM21 7h2v1H21ZM1 8h2v1H1ZM5 8h4v1H5ZM15 8h4v1H15ZM21 8h2v1H21ZM1 9h2v1H1ZM6 9h4v1H6ZM14 9h4v1H14ZM21 9h2v1H21ZM1 10h2v1H1ZM8 10h3v1H8ZM13 10h3v1H13ZM21 10h2v1H21ZM1 11h2v1H1ZM9 11h6v1H9ZM21 11h2v1H21ZM1 12h2v1H1ZM10 12h4v1H10ZM21 12h2v1H21ZM1 13h2v1H1ZM21 13h2v1H21ZM1 14h2v1H1ZM21 14h2v1H21ZM1 15h2v1H1ZM21 15h2v1H21ZM1 16h2v1H1ZM21 16h2v1H21ZM1 17h2v1H1ZM21 17h2v1H21ZM1 18h22v1H1ZM2 19h20v1H2Z",name:"お手紙",line:"M2 4H22V20H2ZM2 5L12 13 22 5"},home:{16:"M6 1h4v1H6ZM5 2h6v1H5ZM4 3h3v1H4ZM9 3h3v1H9ZM3 4h3v1H3ZM10 4h3v1H10ZM2 5h3v1H2ZM11 5h3v1H11ZM1 6h3v1H1ZM12 6h3v1H12ZM0 7h4v1H0ZM12 7h4v1H12ZM0 8h4v1H0ZM12 8h4v1H12ZM2 9h2v1H2ZM6 9h4v1H6ZM12 9h2v1H12ZM2 10h2v1H2ZM6 10h4v1H6ZM12 10h2v1H12ZM2 11h2v1H2ZM6 11h4v1H6ZM12 11h2v1H12ZM2 12h2v1H2ZM6 12h4v1H6ZM12 12h2v1H12ZM2 13h12v1H2ZM2 14h12v1H2Z",24:"M10 2h4v1H10ZM9 3h6v1H9ZM8 4h3v1H8ZM13 4h3v1H13ZM7 5h3v1H7ZM14 5h3v1H14ZM5 6h4v1H5ZM15 6h4v1H15ZM4 7h4v1H4ZM16 7h4v1H16ZM3 8h3v1H3ZM18 8h3v1H18ZM2 9h4v1H2ZM18 9h4v1H18ZM1 10h5v1H1ZM18 10h5v1H18ZM1 11h2v1H1ZM4 11h2v1H4ZM18 11h2v1H18ZM21 11h2v1H21ZM4 12h2v1H4ZM18 12h2v1H18ZM4 13h2v1H4ZM9 13h6v1H9ZM18 13h2v1H18ZM4 14h2v1H4ZM9 14h6v1H9ZM18 14h2v1H18ZM4 15h2v1H4ZM9 15h2v1H9ZM13 15h2v1H13ZM18 15h2v1H18ZM4 16h2v1H4ZM9 16h2v1H9ZM13 16h2v1H13ZM18 16h2v1H18ZM4 17h2v1H4ZM9 17h2v1H9ZM13 17h2v1H13ZM18 17h2v1H18ZM4 18h2v1H4ZM9 18h2v1H9ZM13 18h2v1H13ZM18 18h2v1H18ZM4 19h2v1H4ZM9 19h2v1H9ZM13 19h2v1H13ZM18 19h2v1H18ZM4 20h7v1H4ZM13 20h7v1H13ZM4 21h7v1H4ZM13 21h7v1H13Z",name:"ホーム",line:"M3 10 11 3q1-1 2 0l8 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM9 21v-8h6v8"},date:{16:"M3 0h2v1H3ZM11 0h2v1H11ZM3 1h2v1H3ZM11 1h2v1H11ZM1 2h14v1H1ZM0 3h16v1H0ZM0 4h2v1H0ZM3 4h2v1H3ZM11 4h2v1H11ZM14 4h2v1H14ZM0 5h2v1H0ZM14 5h2v1H14ZM0 6h16v1H0ZM0 7h16v1H0ZM0 8h2v1H0ZM14 8h2v1H14ZM0 9h2v1H0ZM14 9h2v1H14ZM0 10h2v1H0ZM3 10h2v1H3ZM7 10h2v1H7ZM11 10h2v1H11ZM14 10h2v1H14ZM0 11h2v1H0ZM3 11h2v1H3ZM7 11h2v1H7ZM11 11h2v1H11ZM14 11h2v1H14ZM0 12h2v1H0ZM14 12h2v1H14ZM0 13h2v1H0ZM14 13h2v1H14ZM0 14h16v1H0ZM1 15h14v1H1Z",24:"M6 1h2v1H6ZM16 1h2v1H16ZM6 2h2v1H6ZM16 2h2v1H16ZM6 3h2v1H6ZM16 3h2v1H16ZM3 4h18v1H3ZM2 5h20v1H2ZM2 6h2v1H2ZM6 6h2v1H6ZM16 6h2v1H16ZM20 6h2v1H20ZM2 7h2v1H2ZM6 7h2v1H6ZM16 7h2v1H16ZM20 7h2v1H20ZM2 8h2v1H2ZM20 8h2v1H20ZM2 9h20v1H2ZM2 10h20v1H2ZM2 11h2v1H2ZM20 11h2v1H20ZM2 12h2v1H2ZM6 12h2v1H6ZM10 12h2v1H10ZM14 12h2v1H14ZM20 12h2v1H20ZM2 13h2v1H2ZM6 13h2v1H6ZM10 13h2v1H10ZM14 13h2v1H14ZM20 13h2v1H20ZM2 14h2v1H2ZM20 14h2v1H20ZM2 15h2v1H2ZM20 15h2v1H20ZM2 16h2v1H2ZM6 16h2v1H6ZM10 16h2v1H10ZM14 16h2v1H14ZM20 16h2v1H20ZM2 17h2v1H2ZM6 17h2v1H6ZM10 17h2v1H10ZM14 17h2v1H14ZM20 17h2v1H20ZM2 18h2v1H2ZM20 18h2v1H20ZM2 19h2v1H2ZM20 19h2v1H20ZM2 20h20v1H2ZM3 21h18v1H3Z",name:"イベント",line:"M5 4h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM8 2v4m8-4v4M3 10h18M8 14h.01m4 0h.01m4 0h.01M8 18h.01m4 0h.01m4 0h.01"},heart:{16:"M2 2h5v1H2ZM9 2h5v1H9ZM1 3h14v1H1ZM0 4h3v1H0ZM6 4h4v1H6ZM13 4h3v1H13ZM0 5h2v1H0ZM7 5h2v1H7ZM14 5h2v1H14ZM0 6h2v1H0ZM14 6h2v1H14ZM0 7h2v1H0ZM14 7h2v1H14ZM0 8h3v1H0ZM13 8h3v1H13ZM1 9h3v1H1ZM12 9h3v1H12ZM2 10h3v1H2ZM11 10h3v1H11ZM3 11h3v1H3ZM10 11h3v1H10ZM4 12h3v1H4ZM9 12h3v1H9ZM5 13h6v1H5ZM6 14h4v1H6ZM7 15h2v1H7Z",24:"M4 3h6v1H4ZM14 3h6v1H14ZM3 4h8v1H3ZM13 4h8v1H13ZM2 5h3v1H2ZM9 5h6v1H9ZM19 5h3v1H19ZM1 6h3v1H1ZM10 6h4v1H10ZM20 6h3v1H20ZM1 7h2v1H1ZM11 7h2v1H11ZM21 7h2v1H21ZM1 8h2v1H1ZM21 8h2v1H21ZM1 9h2v1H1ZM21 9h2v1H21ZM1 10h2v1H1ZM21 10h2v1H21ZM1 11h3v1H1ZM20 11h3v1H20ZM2 12h3v1H2ZM19 12h3v1H19ZM3 13h3v1H3ZM18 13h3v1H18ZM4 14h3v1H4ZM17 14h3v1H17ZM5 15h3v1H5ZM16 15h3v1H16ZM6 16h3v1H6ZM15 16h3v1H15ZM7 17h3v1H7ZM14 17h3v1H14ZM8 18h3v1H8ZM13 18h3v1H13ZM9 19h6v1H9ZM10 20h4v1H10ZM11 21h2v1H11Z",name:"ハート",line:"M12 21 3 12C-2 6 6 -1 12 6 18 -1 26 6 21 12Z"},like:{16:"M2 2h5v1H2ZM9 2h5v1H9ZM1 3h14v1H1ZM0 4h16v1H0ZM0 5h16v1H0ZM0 6h16v1H0ZM0 7h16v1H0ZM0 8h16v1H0ZM1 9h14v1H1ZM2 10h12v1H2ZM3 11h10v1H3ZM4 12h8v1H4ZM5 13h6v1H5ZM6 14h4v1H6ZM7 15h2v1H7Z",24:"M4 3h6v1H4ZM14 3h6v1H14ZM3 4h8v1H3ZM13 4h8v1H13ZM2 5h20v1H2ZM1 6h22v1H1ZM1 7h22v1H1ZM1 8h22v1H1ZM1 9h22v1H1ZM1 10h22v1H1ZM1 11h22v1H1ZM2 12h20v1H2ZM3 13h18v1H3ZM4 14h16v1H4ZM5 15h14v1H5ZM6 16h12v1H6ZM7 17h10v1H7ZM8 18h8v1H8ZM9 19h6v1H9ZM10 20h4v1H10ZM11 21h2v1H11Z",name:"ハート済み",line:"M12 21 3 12C-2 6 6 -1 12 6 18 -1 26 6 21 12Z"},device:{16:"M11 0h2v1H11ZM10 1h3v1H10ZM9 2h3v1H9ZM5 3h6v1H5ZM4 4h8v1H4ZM3 5h3v1H3ZM10 5h3v1H10ZM2 6h3v1H2ZM11 6h3v1H11ZM2 7h2v1H2ZM5 7h6v1H5ZM12 7h2v1H12ZM2 8h2v1H2ZM5 8h6v1H5ZM12 8h3v1H12ZM1 9h3v1H1ZM5 9h6v1H5ZM13 9h2v1H13ZM1 10h2v1H1ZM13 10h2v1H13ZM1 11h2v1H1ZM13 11h2v1H13ZM1 12h2v1H1ZM5 12h1v1H5ZM7 12h1v1H7ZM9 12h1v1H9ZM13 12h2v1H13ZM1 13h3v1H1ZM12 13h3v1H12ZM2 14h12v1H2ZM3 15h10v1H3Z",24:"M15 0h3v1H15ZM15 1h3v1H15ZM14 2h4v1H14ZM13 3h3v1H13ZM8 4h8v1H8ZM7 5h10v1H7ZM6 6h3v1H6ZM15 6h3v1H15ZM5 7h3v1H5ZM16 7h3v1H16ZM4 8h3v1H4ZM17 8h3v1H17ZM4 9h2v1H4ZM7 9h10v1H7ZM18 9h2v1H18ZM3 10h3v1H3ZM7 10h10v1H7ZM18 10h3v1H18ZM3 11h2v1H3ZM7 11h2v1H7ZM15 11h2v1H15ZM19 11h2v1H19ZM3 12h2v1H3ZM7 12h2v1H7ZM15 12h2v1H15ZM19 12h2v1H19ZM2 13h3v1H2ZM7 13h2v1H7ZM15 13h2v1H15ZM19 13h3v1H19ZM2 14h2v1H2ZM7 14h10v1H7ZM20 14h2v1H20ZM2 15h2v1H2ZM7 15h10v1H7ZM20 15h2v1H20ZM2 16h2v1H2ZM20 16h2v1H20ZM2 17h2v1H2ZM7 17h2v1H7ZM11 17h2v1H11ZM15 17h2v1H15ZM20 17h2v1H20ZM2 18h3v1H2ZM7 18h2v1H7ZM11 18h2v1H11ZM15 18h2v1H15ZM19 18h3v1H19ZM3 19h3v1H3ZM18 19h3v1H18ZM4 20h3v1H4ZM17 20h3v1H17ZM5 21h14v1H5ZM6 22h12v1H6Z",name:"端末",line:"M12 4C7 4 3 12 4 17c1 7 15 7 16 0 1-5-3-13-8-13Zm1 0 2-2 M8 9h8v6H8Z M9 18h.1m3 0h.1m3 0h.1"},room:{16:"M7 0h2v1H7ZM5 1h6v1H5ZM3 2h10v1H3ZM1 3h5v1H1ZM10 3h5v1H10ZM0 4h4v1H0ZM12 4h4v1H12ZM0 5h4v1H0ZM12 5h4v1H12ZM0 6h6v1H0ZM10 6h6v1H10ZM0 7h2v1H0ZM3 7h10v1H3ZM14 7h2v1H14ZM0 8h2v1H0ZM5 8h6v1H5ZM14 8h2v1H14ZM0 9h2v1H0ZM7 9h2v1H7ZM14 9h2v1H14ZM0 10h2v1H0ZM7 10h2v1H7ZM14 10h2v1H14ZM0 11h4v1H0ZM7 11h2v1H7ZM12 11h4v1H12ZM1 12h5v1H1ZM7 12h2v1H7ZM10 12h5v1H10ZM3 13h10v1H3ZM5 14h6v1H5ZM7 15h2v1H7Z",24:"M11 1h2v1H11ZM9 2h6v1H9ZM7 3h10v1H7ZM5 4h5v1H5ZM11 4h2v1H11ZM14 4h5v1H14ZM3 5h5v1H3ZM11 5h2v1H11ZM16 5h5v1H16ZM1 6h5v1H1ZM11 6h2v1H11ZM18 6h5v1H18ZM1 7h4v1H1ZM19 7h4v1H19ZM1 8h6v1H1ZM17 8h6v1H17ZM1 9h2v1H1ZM4 9h5v1H4ZM15 9h5v1H15ZM21 9h2v1H21ZM1 10h2v1H1ZM6 10h5v1H6ZM13 10h5v1H13ZM21 10h2v1H21ZM1 11h2v1H1ZM8 11h8v1H8ZM21 11h2v1H21ZM1 12h2v1H1ZM10 12h4v1H10ZM21 12h2v1H21ZM1 13h2v1H1ZM11 13h2v1H11ZM21 13h2v1H21ZM1 14h2v1H1ZM11 14h2v1H11ZM21 14h2v1H21ZM1 15h2v1H1ZM11 15h2v1H11ZM21 15h2v1H21ZM1 16h2v1H1ZM11 16h2v1H11ZM21 16h2v1H21ZM1 17h4v1H1ZM11 17h2v1H11ZM19 17h4v1H19ZM2 18h5v1H2ZM11 18h2v1H11ZM17 18h5v1H17ZM4 19h5v1H4ZM11 19h2v1H11ZM15 19h5v1H15ZM6 20h12v1H6ZM8 21h8v1H8ZM10 22h4v1H10Z",name:"部屋",line:"M2 8 12 3l10 5v9l-10 5-10-5zM2 8l10 5 10-5M12 13v9m0-19v5"},settings:{16:"M3 2h4v1H3ZM2 3h6v1H2ZM0 4h4v1H0ZM6 4h10v1H6ZM0 5h4v1H0ZM6 5h10v1H6ZM2 6h6v1H2ZM3 7h4v1H3ZM9 8h4v1H9ZM8 9h6v1H8ZM0 10h10v1H0ZM12 10h4v1H12ZM0 11h10v1H0ZM12 11h4v1H12ZM8 12h6v1H8ZM9 13h4v1H9Z",24:"M6 3h4v1H6ZM5 4h6v1H5ZM4 5h3v1H4ZM9 5h3v1H9ZM1 6h5v1H1ZM10 6h13v1H10ZM1 7h5v1H1ZM10 7h13v1H10ZM4 8h3v1H4ZM9 8h3v1H9ZM5 9h6v1H5ZM6 10h4v1H6ZM14 13h4v1H14ZM13 14h6v1H13ZM12 15h3v1H12ZM17 15h3v1H17ZM1 16h13v1H1ZM18 16h5v1H18ZM1 17h13v1H1ZM18 17h5v1H18ZM12 18h3v1H12ZM17 18h3v1H17ZM13 19h6v1H13ZM14 20h4v1H14Z",name:"設定",line:"M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0"},cat:{16:"M3 1h3v1H3ZM10 1h3v1H10ZM3 2h3v1H3ZM10 2h3v1H10ZM2 3h5v1H2ZM9 3h5v1H9ZM2 4h2v1H2ZM5 4h2v1H5ZM9 4h2v1H9ZM12 4h2v1H12ZM2 5h2v1H2ZM5 5h6v1H5ZM12 5h3v1H12ZM1 6h3v1H1ZM6 6h4v1H6ZM13 6h2v1H13ZM1 7h2v1H1ZM6 7h4v1H6ZM13 7h2v1H13ZM0 8h3v1H0ZM13 8h3v1H13ZM0 9h2v1H0ZM14 9h2v1H14ZM0 10h2v1H0ZM4 10h2v1H4ZM10 10h2v1H10ZM14 10h2v1H14ZM0 11h2v1H0ZM4 11h2v1H4ZM10 11h2v1H10ZM14 11h2v1H14ZM0 12h3v1H0ZM13 12h3v1H13ZM1 13h3v1H1ZM12 13h3v1H12ZM2 14h12v1H2ZM3 15h10v1H3Z",24:"M5 1h4v1H5ZM15 1h4v1H15ZM5 2h5v1H5ZM15 2h4v1H15ZM4 3h3v1H4ZM8 3h2v1H8ZM14 3h6v1H14ZM4 4h2v1H4ZM8 4h3v1H8ZM14 4h2v1H14ZM18 4h2v1H18ZM4 5h2v1H4ZM9 5h2v1H9ZM13 5h3v1H13ZM18 5h2v1H18ZM4 6h2v1H4ZM9 6h3v1H9ZM13 6h2v1H13ZM18 6h2v1H18ZM3 7h3v1H3ZM10 7h5v1H10ZM18 7h3v1H18ZM3 8h2v1H3ZM10 8h4v1H10ZM19 8h2v1H19ZM3 9h2v1H3ZM19 9h3v1H19ZM2 10h3v1H2ZM20 10h2v1H20ZM2 11h2v1H2ZM20 11h3v1H20ZM1 12h3v1H1ZM21 12h2v1H21ZM1 13h2v1H1ZM6 13h3v1H6ZM15 13h3v1H15ZM21 13h2v1H21ZM1 14h2v1H1ZM6 14h3v1H6ZM15 14h3v1H15ZM21 14h2v1H21ZM1 15h2v1H1ZM6 15h3v1H6ZM15 15h3v1H15ZM21 15h2v1H21ZM1 16h2v1H1ZM21 16h2v1H21ZM1 17h3v1H1ZM10 17h1v1H10ZM12 17h1v1H12ZM14 17h1v1H14ZM20 17h3v1H20ZM2 18h3v1H2ZM11 18h1v1H11ZM13 18h1v1H13ZM19 18h3v1H19ZM3 19h4v1H3ZM17 19h4v1H17ZM4 20h16v1H4ZM6 21h12v1H6Z",name:"Nebula",line:"M2 14 5 3Q6 1 8 4L11 9H13L16 4Q18 1 19 3L22 14Q24 22 12 22T2 14ZM7 15v1m10-1v1"},people:{16:"M3 1h5v1H3ZM2 2h7v1H2ZM10 2h3v1H10ZM2 3h2v1H2ZM7 3h2v1H7ZM10 3h4v1H10ZM2 4h2v1H2ZM7 4h2v1H7ZM12 4h2v1H12ZM2 5h2v1H2ZM7 5h2v1H7ZM12 5h2v1H12ZM2 6h7v1H2ZM10 6h4v1H10ZM3 7h5v1H3ZM10 7h3v1H10ZM3 8h5v1H3ZM11 8h2v1H11ZM2 9h7v1H2ZM11 9h3v1H11ZM1 10h3v1H1ZM7 10h3v1H7ZM12 10h3v1H12ZM0 11h3v1H0ZM8 11h3v1H8ZM13 11h3v1H13ZM0 12h2v1H0ZM9 12h2v1H9ZM14 12h2v1H14ZM0 13h11v1H0ZM12 13h4v1H12ZM0 14h11v1H0ZM12 14h4v1H12Z",24:"M6 2h5v1H6ZM5 3h7v1H5ZM15 3h4v1H15ZM4 4h3v1H4ZM10 4h3v1H10ZM15 4h5v1H15ZM4 5h2v1H4ZM11 5h2v1H11ZM18 5h3v1H18ZM4 6h2v1H4ZM11 6h2v1H11ZM19 6h2v1H19ZM4 7h2v1H4ZM11 7h2v1H11ZM19 7h2v1H19ZM4 8h2v1H4ZM11 8h2v1H11ZM19 8h2v1H19ZM4 9h3v1H4ZM10 9h3v1H10ZM18 9h3v1H18ZM5 10h7v1H5ZM15 10h5v1H15ZM6 11h5v1H6ZM15 11h4v1H15ZM5 13h7v1H5ZM16 13h4v1H16ZM4 14h9v1H4ZM16 14h5v1H16ZM3 15h3v1H3ZM11 15h3v1H11ZM19 15h3v1H19ZM2 16h3v1H2ZM12 16h3v1H12ZM20 16h3v1H20ZM1 17h3v1H1ZM13 17h3v1H13ZM21 17h2v1H21ZM1 18h2v1H1ZM14 18h2v1H14ZM21 18h2v1H21ZM1 19h2v1H1ZM14 19h2v1H14ZM21 19h2v1H21ZM1 20h15v1H1ZM18 20h5v1H18ZM1 21h15v1H1ZM18 21h5v1H18Z",name:"家族",line:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM17 4a4 4 0 0 1 0 7M22 21v-2q0-3-3-4"},user:{16:"M6 0h4v1H6ZM5 1h6v1H5ZM4 2h3v1H4ZM9 2h3v1H9ZM4 3h2v1H4ZM10 3h2v1H10ZM4 4h2v1H4ZM10 4h2v1H10ZM4 5h3v1H4ZM9 5h3v1H9ZM5 6h6v1H5ZM6 7h4v1H6ZM4 9h8v1H4ZM3 10h10v1H3ZM2 11h3v1H2ZM11 11h3v1H11ZM1 12h3v1H1ZM12 12h3v1H12ZM1 13h2v1H1ZM13 13h2v1H13ZM1 14h14v1H1ZM1 15h14v1H1Z",24:"M10 1h4v1H10ZM9 2h6v1H9ZM8 3h3v1H8ZM13 3h3v1H13ZM7 4h3v1H7ZM14 4h3v1H14ZM7 5h2v1H7ZM15 5h2v1H15ZM7 6h2v1H7ZM15 6h2v1H15ZM7 7h2v1H7ZM15 7h2v1H15ZM7 8h3v1H7ZM14 8h3v1H14ZM8 9h3v1H8ZM13 9h3v1H13ZM9 10h6v1H9ZM10 11h4v1H10ZM7 13h10v1H7ZM6 14h12v1H6ZM5 15h3v1H5ZM16 15h3v1H16ZM4 16h3v1H4ZM17 16h3v1H17ZM3 17h3v1H3ZM18 17h3v1H18ZM3 18h2v1H3ZM19 18h2v1H19ZM3 19h2v1H3ZM19 19h2v1H19ZM3 20h18v1H3ZM3 21h18v1H3Z",name:"プロフィール",line:"M20 21a8 8 0 0 0-16 0M17 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z"},pin:{16:"M5 0h6v1H5ZM4 1h8v1H4ZM3 2h3v1H3ZM10 2h3v1H10ZM2 3h3v1H2ZM11 3h3v1H11ZM2 4h2v1H2ZM12 4h2v1H12ZM2 5h2v1H2ZM7 5h2v1H7ZM12 5h2v1H12ZM2 6h2v1H2ZM7 6h2v1H7ZM12 6h2v1H12ZM2 7h2v1H2ZM12 7h2v1H12ZM2 8h3v1H2ZM11 8h3v1H11ZM3 9h2v1H3ZM11 9h2v1H11ZM3 10h3v1H3ZM10 10h3v1H10ZM4 11h3v1H4ZM9 11h3v1H9ZM5 12h6v1H5ZM6 13h4v1H6ZM6 14h4v1H6ZM7 15h2v1H7Z",24:"M8 1h8v1H8ZM7 2h10v1H7ZM6 3h3v1H6ZM15 3h3v1H15ZM5 4h3v1H5ZM16 4h3v1H16ZM4 5h3v1H4ZM17 5h3v1H17ZM4 6h2v1H4ZM10 6h4v1H10ZM18 6h2v1H18ZM4 7h2v1H4ZM9 7h6v1H9ZM18 7h2v1H18ZM4 8h2v1H4ZM9 8h2v1H9ZM13 8h2v1H13ZM18 8h2v1H18ZM4 9h2v1H4ZM9 9h2v1H9ZM13 9h2v1H13ZM18 9h2v1H18ZM4 10h2v1H4ZM9 10h6v1H9ZM18 10h2v1H18ZM4 11h2v1H4ZM10 11h4v1H10ZM18 11h2v1H18ZM4 12h3v1H4ZM17 12h3v1H17ZM5 13h2v1H5ZM17 13h2v1H17ZM5 14h3v1H5ZM16 14h3v1H16ZM6 15h3v1H6ZM15 15h3v1H15ZM7 16h3v1H7ZM15 16h2v1H15ZM8 17h2v1H8ZM14 17h3v1H14ZM8 18h3v1H8ZM13 18h3v1H13ZM9 19h6v1H9ZM10 20h4v1H10ZM10 21h4v1H10ZM11 22h2v1H11Z",name:"場所",line:"M12 22S4 14 4 10a8 8 0 0 1 16 0c0 4-8 12-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"},train:{16:"M5 0h6v1H5ZM2 1h12v1H2ZM1 2h14v1H1ZM1 3h2v1H1ZM13 3h2v1H13ZM1 4h2v1H1ZM13 4h2v1H13ZM1 5h2v1H1ZM5 5h6v1H5ZM13 5h2v1H13ZM1 6h2v1H1ZM5 6h6v1H5ZM13 6h2v1H13ZM1 7h2v1H1ZM13 7h2v1H13ZM1 8h2v1H1ZM4 8h2v1H4ZM10 8h2v1H10ZM13 8h2v1H13ZM1 9h2v1H1ZM4 9h2v1H4ZM10 9h2v1H10ZM13 9h2v1H13ZM1 10h2v1H1ZM13 10h2v1H13ZM1 11h14v1H1ZM2 12h12v1H2ZM2 13h3v1H2ZM11 13h3v1H11ZM1 14h3v1H1ZM12 14h3v1H12ZM1 15h2v1H1ZM13 15h2v1H13Z",24:"M8 0h8v1H8ZM8 1h8v1H8ZM5 2h14v1H5ZM4 3h16v1H4ZM3 4h3v1H3ZM18 4h3v1H18ZM3 5h2v1H3ZM6 5h12v1H6ZM19 5h2v1H19ZM3 6h2v1H3ZM6 6h12v1H6ZM19 6h2v1H19ZM3 7h2v1H3ZM6 7h2v1H6ZM16 7h2v1H16ZM19 7h2v1H19ZM3 8h2v1H3ZM6 8h2v1H6ZM16 8h2v1H16ZM19 8h2v1H19ZM3 9h2v1H3ZM6 9h2v1H6ZM16 9h2v1H16ZM19 9h2v1H19ZM3 10h2v1H3ZM6 10h12v1H6ZM19 10h2v1H19ZM3 11h2v1H3ZM6 11h12v1H6ZM19 11h2v1H19ZM3 12h2v1H3ZM19 12h2v1H19ZM3 13h2v1H3ZM6 13h2v1H6ZM16 13h2v1H16ZM19 13h2v1H19ZM3 14h2v1H3ZM6 14h2v1H6ZM16 14h2v1H16ZM19 14h2v1H19ZM3 15h2v1H3ZM19 15h2v1H19ZM3 16h3v1H3ZM18 16h3v1H18ZM4 17h16v1H4ZM5 18h14v1H5ZM5 19h3v1H5ZM16 19h3v1H16ZM4 20h3v1H4ZM17 20h3v1H17ZM3 21h3v1H3ZM18 21h3v1H18ZM3 22h2v1H3ZM19 22h2v1H19Z",name:"最寄り駅",line:"M4 9C4 0 20 0 20 9v5q0 5-5 5H9q-5 0-5-5ZM8 4v4q4 5 8 0V4M8 14l1 1m7-1-1 1m-7 4-2 3m10-3 2 3"},wallet:{16:"M2 1h11v1H2ZM1 2h12v1H1ZM0 3h3v1H0ZM11 3h2v1H11ZM0 4h15v1H0ZM0 5h16v1H0ZM0 6h2v1H0ZM14 6h2v1H14ZM0 7h2v1H0ZM9 7h7v1H9ZM0 8h2v1H0ZM9 8h7v1H9ZM0 9h2v1H0ZM9 9h2v1H9ZM14 9h2v1H14ZM0 10h2v1H0ZM9 10h7v1H9ZM0 11h2v1H0ZM9 11h7v1H9ZM0 12h2v1H0ZM14 12h2v1H14ZM0 13h16v1H0ZM1 14h14v1H1Z",24:"M4 3h14v1H4ZM3 4h15v1H3ZM2 5h3v1H2ZM16 5h2v1H16ZM2 6h19v1H2ZM2 7h20v1H2ZM2 8h2v1H2ZM20 8h2v1H20ZM2 9h2v1H2ZM20 9h2v1H20ZM2 10h2v1H2ZM14 10h8v1H14ZM2 11h2v1H2ZM13 11h9v1H13ZM2 12h2v1H2ZM13 12h2v1H13ZM16 12h2v1H16ZM20 12h2v1H20ZM2 13h2v1H2ZM13 13h2v1H13ZM16 13h2v1H16ZM20 13h2v1H20ZM2 14h2v1H2ZM13 14h2v1H13ZM20 14h2v1H20ZM2 15h2v1H2ZM13 15h9v1H13ZM2 16h2v1H2ZM14 16h8v1H14ZM2 17h2v1H2ZM20 17h2v1H20ZM2 18h2v1H2ZM20 18h2v1H20ZM2 19h20v1H2ZM3 20h18v1H3Z",name:"料金",line:"M20 8V5q0-2-2-2H5a2 2 0 0 0 0 4h15q1 0 1 2v10q0 2-2 2H5q-2 0-2-2V5m18 8h-4a2 2 0 0 0 0 4h4"},ticket:{16:"M0 2h16v1H0ZM0 3h16v1H0ZM0 4h2v1H0ZM9 4h2v1H9ZM14 4h2v1H14ZM0 5h2v1H0ZM14 5h2v1H14ZM0 6h4v1H0ZM12 6h4v1H12ZM1 7h3v1H1ZM9 7h2v1H9ZM12 7h3v1H12ZM2 8h2v1H2ZM9 8h2v1H9ZM12 8h2v1H12ZM0 9h4v1H0ZM12 9h4v1H12ZM0 10h3v1H0ZM13 10h3v1H13ZM0 11h2v1H0ZM9 11h2v1H9ZM14 11h2v1H14ZM0 12h16v1H0ZM0 13h16v1H0Z",24:"M1 4h22v1H1ZM1 5h22v1H1ZM1 6h2v1H1ZM14 6h2v1H14ZM21 6h2v1H21ZM1 7h2v1H1ZM14 7h2v1H14ZM21 7h2v1H21ZM1 8h2v1H1ZM21 8h2v1H21ZM1 9h4v1H1ZM19 9h4v1H19ZM2 10h4v1H2ZM14 10h2v1H14ZM18 10h4v1H18ZM4 11h2v1H4ZM14 11h2v1H14ZM18 11h2v1H18ZM4 12h2v1H4ZM14 12h2v1H14ZM18 12h2v1H18ZM2 13h4v1H2ZM18 13h4v1H18ZM1 14h4v1H1ZM19 14h4v1H19ZM1 15h2v1H1ZM14 15h2v1H14ZM21 15h2v1H21ZM1 16h2v1H1ZM14 16h2v1H14ZM21 16h2v1H21ZM1 17h2v1H1ZM14 17h2v1H14ZM21 17h2v1H21ZM1 18h22v1H1ZM1 19h22v1H1Z",name:"チケット",line:"M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4ZM13 5v2m0 4v2m0 4v2"},bell:{16:"M7 0h2v1H7ZM7 1h2v1H7ZM5 2h6v1H5ZM4 3h8v1H4ZM3 4h3v1H3ZM10 4h3v1H10ZM3 5h2v1H3ZM11 5h2v1H11ZM3 6h2v1H3ZM11 6h2v1H11ZM3 7h2v1H3ZM11 7h2v1H11ZM3 8h2v1H3ZM11 8h2v1H11ZM2 9h3v1H2ZM11 9h3v1H11ZM1 10h3v1H1ZM12 10h3v1H12ZM1 11h14v1H1ZM1 12h14v1H1ZM6 14h4v1H6ZM6 15h4v1H6Z",24:"M11 1h2v1H11ZM11 2h2v1H11ZM9 3h6v1H9ZM8 4h8v1H8ZM7 5h3v1H7ZM14 5h3v1H14ZM6 6h3v1H6ZM15 6h3v1H15ZM5 7h3v1H5ZM16 7h3v1H16ZM5 8h2v1H5ZM17 8h2v1H17ZM5 9h2v1H5ZM17 9h2v1H17ZM5 10h2v1H5ZM17 10h2v1H17ZM5 11h2v1H5ZM17 11h2v1H17ZM5 12h2v1H5ZM17 12h2v1H17ZM5 13h2v1H5ZM17 13h2v1H17ZM4 14h3v1H4ZM17 14h3v1H17ZM3 15h3v1H3ZM18 15h3v1H18ZM3 16h2v1H3ZM19 16h2v1H19ZM3 17h18v1H3ZM3 18h18v1H3ZM9 20h2v1H9ZM13 20h2v1H13ZM9 21h6v1H9ZM10 22h4v1H10Z",name:"お知らせ",line:"M5 9a7 7 0 0 1 14 0q0 5 3 8H2q3-3 3-8ZM10 21q2 2 4 0M4 2 1 7m19-5 3 5"},sharing:{16:"M5 0h6v1H5ZM4 1h8v1H4ZM3 2h3v1H3ZM10 2h3v1H10ZM3 3h2v1H3ZM11 3h2v1H11ZM3 4h2v1H3ZM11 4h2v1H11ZM3 5h2v1H3ZM11 5h2v1H11ZM2 6h12v1H2ZM1 7h14v1H1ZM1 8h2v1H1ZM13 8h2v1H13ZM1 9h2v1H1ZM7 9h2v1H7ZM13 9h2v1H13ZM1 10h2v1H1ZM7 10h2v1H7ZM13 10h2v1H13ZM1 11h2v1H1ZM7 11h2v1H7ZM13 11h2v1H13ZM1 12h2v1H1ZM7 12h2v1H7ZM13 12h2v1H13ZM1 13h2v1H1ZM13 13h2v1H13ZM1 14h14v1H1ZM2 15h12v1H2Z",24:"M9 2h6v1H9ZM8 3h8v1H8ZM7 4h3v1H7ZM14 4h3v1H14ZM6 5h3v1H6ZM15 5h3v1H15ZM6 6h2v1H6ZM16 6h2v1H16ZM6 7h2v1H6ZM16 7h2v1H16ZM6 8h2v1H6ZM16 8h2v1H16ZM4 9h16v1H4ZM3 10h18v1H3ZM3 11h2v1H3ZM19 11h2v1H19ZM3 12h2v1H3ZM19 12h2v1H19ZM3 13h2v1H3ZM11 13h2v1H11ZM19 13h2v1H19ZM3 14h2v1H3ZM11 14h2v1H11ZM19 14h2v1H19ZM3 15h2v1H3ZM11 15h2v1H11ZM19 15h2v1H19ZM3 16h2v1H3ZM11 16h2v1H11ZM19 16h2v1H19ZM3 17h2v1H3ZM11 17h2v1H11ZM19 17h2v1H19ZM3 18h2v1H3ZM19 18h2v1H19ZM3 19h2v1H3ZM19 19h2v1H19ZM3 20h18v1H3ZM4 21h16v1H4Z",name:"共有とプライバシー",line:"M7 10V8a5 5 0 1 1 10 0v2M5 10h14v10H5zM12 14v2"},photo:{16:"M0 1h16v1H0ZM0 2h16v1H0ZM0 3h2v1H0ZM14 3h2v1H14ZM0 4h2v1H0ZM10 4h2v1H10ZM14 4h2v1H14ZM0 5h2v1H0ZM10 5h2v1H10ZM14 5h2v1H14ZM0 6h2v1H0ZM5 6h2v1H5ZM14 6h2v1H14ZM0 7h2v1H0ZM4 7h4v1H4ZM11 7h2v1H11ZM14 7h2v1H14ZM0 8h2v1H0ZM3 8h13v1H3ZM0 9h5v1H0ZM7 9h9v1H7ZM0 10h4v1H0ZM8 10h3v1H8ZM13 10h3v1H13ZM0 11h3v1H0ZM9 11h2v1H9ZM14 11h2v1H14ZM0 12h2v1H0ZM14 12h2v1H14ZM0 13h16v1H0ZM0 14h16v1H0Z",24:"M2 3h20v1H2ZM1 4h22v1H1ZM1 5h2v1H1ZM21 5h2v1H21ZM1 6h2v1H1ZM21 6h2v1H21ZM1 7h2v1H1ZM15 7h3v1H15ZM21 7h2v1H21ZM1 8h2v1H1ZM15 8h3v1H15ZM21 8h2v1H21ZM1 9h2v1H1ZM8 9h2v1H8ZM15 9h3v1H15ZM21 9h2v1H21ZM1 10h2v1H1ZM7 10h4v1H7ZM17 10h2v1H17ZM21 10h2v1H21ZM1 11h2v1H1ZM6 11h6v1H6ZM16 11h4v1H16ZM21 11h2v1H21ZM1 12h2v1H1ZM5 12h3v1H5ZM10 12h3v1H10ZM15 12h8v1H15ZM1 13h2v1H1ZM4 13h3v1H4ZM11 13h6v1H11ZM19 13h4v1H19ZM1 14h5v1H1ZM12 14h4v1H12ZM20 14h3v1H20ZM1 15h4v1H1ZM13 15h3v1H13ZM21 15h2v1H21ZM1 16h3v1H1ZM14 16h3v1H14ZM21 16h2v1H21ZM1 17h2v1H1ZM15 17h2v1H15ZM21 17h2v1H21ZM1 18h2v1H1ZM21 18h2v1H21ZM1 19h22v1H1ZM2 20h20v1H2Z",name:"写真",line:"M2 4h20v16H2zM2 17l6-6 5 5 3-3 6 5M15 8h.2"},book:{16:"M0 2h6v1H0ZM10 2h6v1H10ZM0 3h16v1H0ZM0 4h2v1H0ZM5 4h6v1H5ZM14 4h2v1H14ZM0 5h2v1H0ZM7 5h2v1H7ZM14 5h2v1H14ZM0 6h2v1H0ZM7 6h2v1H7ZM14 6h2v1H14ZM0 7h2v1H0ZM7 7h2v1H7ZM14 7h2v1H14ZM0 8h2v1H0ZM7 8h2v1H7ZM14 8h2v1H14ZM0 9h2v1H0ZM7 9h2v1H7ZM14 9h2v1H14ZM0 10h2v1H0ZM7 10h2v1H7ZM14 10h2v1H14ZM0 11h2v1H0ZM7 11h2v1H7ZM14 11h2v1H14ZM0 12h6v1H0ZM7 12h2v1H7ZM10 12h6v1H10ZM0 13h16v1H0ZM5 14h6v1H5ZM7 15h2v1H7Z",24:"M1 4h8v1H1ZM15 4h8v1H15ZM1 5h10v1H1ZM13 5h10v1H13ZM1 6h2v1H1ZM8 6h8v1H8ZM21 6h2v1H21ZM1 7h2v1H1ZM10 7h4v1H10ZM21 7h2v1H21ZM1 8h2v1H1ZM11 8h2v1H11ZM21 8h2v1H21ZM1 9h2v1H1ZM11 9h2v1H11ZM21 9h2v1H21ZM1 10h2v1H1ZM11 10h2v1H11ZM21 10h2v1H21ZM1 11h2v1H1ZM11 11h2v1H11ZM21 11h2v1H21ZM1 12h2v1H1ZM11 12h2v1H11ZM21 12h2v1H21ZM1 13h2v1H1ZM11 13h2v1H11ZM21 13h2v1H21ZM1 14h2v1H1ZM11 14h2v1H11ZM21 14h2v1H21ZM1 15h2v1H1ZM11 15h2v1H11ZM21 15h2v1H21ZM1 16h2v1H1ZM11 16h2v1H11ZM21 16h2v1H21ZM1 17h2v1H1ZM11 17h2v1H11ZM21 17h2v1H21ZM1 18h8v1H1ZM11 18h2v1H11ZM15 18h8v1H15ZM1 19h22v1H1ZM8 20h8v1H8ZM10 21h4v1H10Z",name:"取扱説明書",line:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"},chat:{16:"M1 1h11v1H1ZM0 2h12v1H0ZM0 3h2v1H0ZM10 3h2v1H10ZM0 4h2v1H0ZM10 4h2v1H10ZM0 5h2v1H0ZM10 5h2v1H10ZM13 5h2v1H13ZM0 6h2v1H0ZM10 6h2v1H10ZM13 6h3v1H13ZM0 7h2v1H0ZM10 7h2v1H10ZM14 7h2v1H14ZM0 8h2v1H0ZM10 8h2v1H10ZM14 8h2v1H14ZM0 9h2v1H0ZM4 9h8v1H4ZM14 9h2v1H14ZM0 10h2v1H0ZM3 10h9v1H3ZM14 10h2v1H14ZM0 11h5v1H0ZM14 11h2v1H14ZM0 12h4v1H0ZM7 12h6v1H7ZM14 12h2v1H14ZM0 13h2v1H0ZM7 13h9v1H7ZM12 14h4v1H12ZM14 15h2v1H14Z",24:"M3 2h13v1H3ZM2 3h15v1H2ZM1 4h3v1H1ZM15 4h3v1H15ZM1 5h2v1H1ZM16 5h2v1H16ZM1 6h2v1H1ZM16 6h2v1H16ZM1 7h2v1H1ZM16 7h2v1H16ZM19 7h2v1H19ZM1 8h2v1H1ZM5 8h2v1H5ZM8 8h2v1H8ZM11 8h2v1H11ZM16 8h2v1H16ZM19 8h3v1H19ZM1 9h2v1H1ZM5 9h2v1H5ZM8 9h2v1H8ZM11 9h2v1H11ZM16 9h2v1H16ZM20 9h3v1H20ZM1 10h2v1H1ZM16 10h2v1H16ZM21 10h2v1H21ZM1 11h2v1H1ZM16 11h2v1H16ZM21 11h2v1H21ZM1 12h2v1H1ZM16 12h2v1H16ZM21 12h2v1H21ZM1 13h2v1H1ZM15 13h3v1H15ZM21 13h2v1H21ZM1 14h2v1H1ZM6 14h11v1H6ZM21 14h2v1H21ZM1 15h2v1H1ZM5 15h11v1H5ZM21 15h2v1H21ZM1 16h6v1H1ZM21 16h2v1H21ZM1 17h5v1H1ZM21 17h2v1H21ZM1 18h3v1H1ZM10 18h9v1H10ZM21 18h2v1H21ZM1 19h2v1H1ZM10 19h10v1H10ZM21 19h2v1H21ZM18 20h5v1H18ZM19 21h4v1H19ZM21 22h2v1H21Z",name:"会話",line:"M16 10V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11l4-3h8q2 0 2-2ZM8 16q0 3 3 3h7l4 3V11q0-2-2-2"},reply:{16:"M6 1h2v1H6ZM5 2h3v1H5ZM4 3h4v1H4ZM3 4h5v1H3ZM2 5h3v1H2ZM6 5h6v1H6ZM1 6h3v1H1ZM6 6h7v1H6ZM0 7h3v1H0ZM11 7h3v1H11ZM0 8h3v1H0ZM12 8h3v1H12ZM1 9h3v1H1ZM6 9h3v1H6ZM13 9h2v1H13ZM2 10h3v1H2ZM6 10h6v1H6ZM13 10h2v1H13ZM3 11h13v1H3ZM4 12h4v1H4ZM11 12h5v1H11ZM5 13h3v1H5ZM12 13h4v1H12ZM6 14h2v1H6ZM14 14h2v1H14Z",24:"M9 3h2v1H9ZM8 4h3v1H8ZM7 5h4v1H7ZM6 6h5v1H6ZM5 7h3v1H5ZM9 7h2v1H9ZM4 8h3v1H4ZM9 8h7v1H9ZM3 9h3v1H3ZM9 9h9v1H9ZM2 10h3v1H2ZM15 10h5v1H15ZM1 11h3v1H1ZM17 11h4v1H17ZM1 12h3v1H1ZM19 12h2v1H19ZM2 13h3v1H2ZM19 13h3v1H19ZM3 14h3v1H3ZM9 14h5v1H9ZM20 14h2v1H20ZM4 15h3v1H4ZM9 15h9v1H9ZM20 15h3v1H20ZM5 16h3v1H5ZM9 16h2v1H9ZM13 16h6v1H13ZM21 16h2v1H21ZM6 17h5v1H6ZM17 17h6v1H17ZM7 18h4v1H7ZM18 18h5v1H18ZM8 19h3v1H8ZM20 19h3v1H20ZM9 20h2v1H9ZM21 20h2v1H21Z",name:"返信",line:"M3 13 10 6V10Q21 10 21 20Q18 15 10 16V20Z"},edit:{16:"M10 1h2v1H10ZM9 2h4v1H9ZM8 3h6v1H8ZM7 4h4v1H7ZM12 4h3v1H12ZM6 5h9v1H6ZM5 6h3v1H5ZM10 6h4v1H10ZM4 7h3v1H4ZM10 7h3v1H10ZM3 8h3v1H3ZM9 8h3v1H9ZM2 9h3v1H2ZM8 9h3v1H8ZM1 10h3v1H1ZM7 10h3v1H7ZM1 11h2v1H1ZM6 11h3v1H6ZM1 12h2v1H1ZM5 12h3v1H5ZM0 13h7v1H0ZM0 14h6v1H0ZM0 15h4v1H0Z",24:"M16 1h2v1H16ZM15 2h4v1H15ZM14 3h6v1H14ZM13 4h3v1H13ZM18 4h3v1H18ZM12 5h4v1H12ZM19 5h3v1H19ZM11 6h6v1H11ZM20 6h3v1H20ZM10 7h3v1H10ZM15 7h3v1H15ZM20 7h3v1H20ZM9 8h3v1H9ZM16 8h6v1H16ZM8 9h3v1H8ZM17 9h4v1H17ZM7 10h3v1H7ZM17 10h3v1H17ZM6 11h3v1H6ZM16 11h3v1H16ZM5 12h3v1H5ZM15 12h3v1H15ZM4 13h3v1H4ZM14 13h3v1H14ZM3 14h3v1H3ZM13 14h3v1H13ZM3 15h3v1H3ZM12 15h3v1H12ZM3 16h4v1H3ZM11 16h3v1H11ZM3 17h5v1H3ZM10 17h3v1H10ZM2 18h3v1H2ZM6 18h6v1H6ZM2 19h2v1H2ZM6 19h5v1H6ZM2 20h8v1H2ZM2 21h5v1H2Z",name:"書く",line:"M3 21l1-5L17 3a3 3 0 0 1 4 4L8 20zM15 5l4 4"},zoom:{16:"M3 0h6v1H3ZM2 1h8v1H2ZM1 2h3v1H1ZM8 2h3v1H8ZM0 3h3v1H0ZM5 3h1v1H5ZM9 3h3v1H9ZM0 4h2v1H0ZM5 4h1v1H5ZM10 4h2v1H10ZM0 5h2v1H0ZM3 5h5v1H3ZM10 5h2v1H10ZM0 6h2v1H0ZM5 6h1v1H5ZM10 6h2v1H10ZM0 7h2v1H0ZM5 7h1v1H5ZM10 7h2v1H10ZM0 8h3v1H0ZM9 8h3v1H9ZM1 9h3v1H1ZM8 9h3v1H8ZM2 10h10v1H2ZM3 11h6v1H3ZM10 11h3v1H10ZM11 12h3v1H11ZM12 13h3v1H12ZM13 14h3v1H13ZM14 15h2v1H14Z",24:"M5 1h8v1H5ZM4 2h10v1H4ZM3 3h3v1H3ZM12 3h3v1H12ZM2 4h3v1H2ZM13 4h3v1H13ZM1 5h3v1H1ZM8 5h2v1H8ZM14 5h3v1H14ZM1 6h2v1H1ZM8 6h2v1H8ZM15 6h2v1H15ZM1 7h2v1H1ZM8 7h2v1H8ZM15 7h2v1H15ZM1 8h2v1H1ZM5 8h8v1H5ZM15 8h2v1H15ZM1 9h2v1H1ZM5 9h8v1H5ZM15 9h2v1H15ZM1 10h2v1H1ZM8 10h2v1H8ZM15 10h2v1H15ZM1 11h2v1H1ZM8 11h2v1H8ZM15 11h2v1H15ZM1 12h3v1H1ZM8 12h2v1H8ZM14 12h3v1H14ZM2 13h3v1H2ZM13 13h3v1H13ZM3 14h3v1H3ZM12 14h4v1H12ZM4 15h13v1H4ZM5 16h8v1H5ZM15 16h3v1H15ZM16 17h3v1H16ZM17 18h3v1H17ZM18 19h3v1H18ZM19 20h3v1H19ZM20 21h3v1H20ZM21 22h2v1H21Z",name:"拡大",line:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M7 10h6M10 7v6"},trash:{16:"M5 0h6v1H5ZM5 1h6v1H5ZM5 2h2v1H5ZM9 2h2v1H9ZM0 3h16v1H0ZM0 4h16v1H0ZM2 5h2v1H2ZM12 5h2v1H12ZM2 6h2v1H2ZM7 6h2v1H7ZM12 6h2v1H12ZM2 7h2v1H2ZM7 7h2v1H7ZM12 7h2v1H12ZM2 8h2v1H2ZM7 8h2v1H7ZM12 8h2v1H12ZM2 9h2v1H2ZM7 9h2v1H7ZM12 9h2v1H12ZM2 10h2v1H2ZM7 10h2v1H7ZM12 10h2v1H12ZM2 11h2v1H2ZM7 11h2v1H7ZM12 11h2v1H12ZM2 12h2v1H2ZM7 12h2v1H7ZM12 12h2v1H12ZM2 13h2v1H2ZM12 13h2v1H12ZM2 14h12v1H2ZM3 15h10v1H3Z",24:"M8 2h8v1H8ZM8 3h8v1H8ZM8 4h2v1H8ZM14 4h2v1H14ZM2 5h20v1H2ZM2 6h20v1H2ZM5 7h2v1H5ZM17 7h2v1H17ZM5 8h2v1H5ZM17 8h2v1H17ZM5 9h2v1H5ZM9 9h2v1H9ZM13 9h2v1H13ZM17 9h2v1H17ZM5 10h2v1H5ZM9 10h2v1H9ZM13 10h2v1H13ZM17 10h2v1H17ZM5 11h2v1H5ZM9 11h2v1H9ZM13 11h2v1H13ZM17 11h2v1H17ZM5 12h2v1H5ZM9 12h2v1H9ZM13 12h2v1H13ZM17 12h2v1H17ZM5 13h2v1H5ZM9 13h2v1H9ZM13 13h2v1H13ZM17 13h2v1H17ZM5 14h2v1H5ZM9 14h2v1H9ZM13 14h2v1H13ZM17 14h2v1H17ZM5 15h2v1H5ZM9 15h2v1H9ZM13 15h2v1H13ZM17 15h2v1H17ZM5 16h2v1H5ZM9 16h2v1H9ZM13 16h2v1H13ZM17 16h2v1H17ZM5 17h2v1H5ZM9 17h2v1H9ZM13 17h2v1H13ZM17 17h2v1H17ZM5 18h2v1H5ZM17 18h2v1H17ZM5 19h2v1H5ZM17 19h2v1H17ZM5 20h14v1H5ZM6 21h12v1H6Z",name:"削除",line:"M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 6v14q0 2 2 2h10q2 0 2-2V6m-9 5v6m4-6v6"},eye:{16:"M5 2h6v1H5ZM4 3h8v1H4ZM3 4h3v1H3ZM10 4h3v1H10ZM2 5h3v1H2ZM11 5h3v1H11ZM1 6h3v1H1ZM6 6h4v1H6ZM12 6h3v1H12ZM0 7h3v1H0ZM6 7h4v1H6ZM13 7h3v1H13ZM0 8h3v1H0ZM6 8h4v1H6ZM13 8h3v1H13ZM1 9h3v1H1ZM6 9h4v1H6ZM12 9h3v1H12ZM2 10h3v1H2ZM11 10h3v1H11ZM3 11h3v1H3ZM10 11h3v1H10ZM4 12h8v1H4ZM5 13h6v1H5Z",24:"M7 5h10v1H7ZM6 6h12v1H6ZM5 7h3v1H5ZM16 7h3v1H16ZM4 8h3v1H4ZM17 8h3v1H17ZM3 9h3v1H3ZM10 9h4v1H10ZM18 9h3v1H18ZM2 10h3v1H2ZM9 10h6v1H9ZM19 10h3v1H19ZM1 11h3v1H1ZM9 11h2v1H9ZM13 11h2v1H13ZM20 11h3v1H20ZM1 12h3v1H1ZM9 12h2v1H9ZM13 12h2v1H13ZM20 12h3v1H20ZM2 13h3v1H2ZM9 13h6v1H9ZM19 13h3v1H19ZM3 14h3v1H3ZM10 14h4v1H10ZM18 14h3v1H18ZM4 15h3v1H4ZM17 15h3v1H17ZM5 16h3v1H5ZM16 16h3v1H16ZM6 17h12v1H6ZM7 18h10v1H7Z",name:"確認",line:"M1 12c4-10 18-10 22 0-4 10-18 10-22 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"},external:{16:"M9 0h7v1H9ZM9 1h7v1H9ZM0 2h7v1H0ZM12 2h4v1H12ZM0 3h7v1H0ZM11 3h5v1H11ZM0 4h2v1H0ZM10 4h3v1H10ZM14 4h2v1H14ZM0 5h2v1H0ZM9 5h3v1H9ZM14 5h2v1H14ZM0 6h2v1H0ZM8 6h3v1H8ZM14 6h2v1H14ZM0 7h2v1H0ZM7 7h3v1H7ZM0 8h2v1H0ZM6 8h3v1H6ZM0 9h2v1H0ZM6 9h2v1H6ZM12 9h2v1H12ZM0 10h2v1H0ZM12 10h2v1H12ZM0 11h2v1H0ZM12 11h2v1H12ZM0 12h2v1H0ZM12 12h2v1H12ZM0 13h2v1H0ZM12 13h2v1H12ZM0 14h14v1H0ZM0 15h14v1H0Z",24:"M14 2h8v1H14ZM14 3h8v1H14ZM2 4h10v1H2ZM18 4h4v1H18ZM2 5h10v1H2ZM17 5h5v1H17ZM2 6h2v1H2ZM16 6h3v1H16ZM20 6h2v1H20ZM2 7h2v1H2ZM15 7h3v1H15ZM20 7h2v1H20ZM2 8h2v1H2ZM14 8h3v1H14ZM20 8h2v1H20ZM2 9h2v1H2ZM13 9h3v1H13ZM20 9h2v1H20ZM2 10h2v1H2ZM12 10h3v1H12ZM2 11h2v1H2ZM11 11h3v1H11ZM2 12h2v1H2ZM10 12h3v1H10ZM18 12h2v1H18ZM2 13h2v1H2ZM10 13h2v1H10ZM18 13h2v1H18ZM2 14h2v1H2ZM18 14h2v1H18ZM2 15h2v1H2ZM18 15h2v1H18ZM2 16h2v1H2ZM18 16h2v1H18ZM2 17h2v1H2ZM18 17h2v1H18ZM2 18h2v1H2ZM18 18h2v1H18ZM2 19h2v1H2ZM18 19h2v1H18ZM2 20h18v1H2ZM2 21h18v1H2Z",name:"外部ページ",line:"M19 13v6q0 2-2 2H5q-2 0-2-2V7q0-2 2-2h6M15 2h7v7m0-7L11 13"},check:{16:"M14 3h2v1H14ZM13 4h3v1H13ZM12 5h3v1H12ZM11 6h3v1H11ZM0 7h2v1H0ZM10 7h3v1H10ZM0 8h3v1H0ZM9 8h3v1H9ZM1 9h3v1H1ZM8 9h3v1H8ZM2 10h3v1H2ZM7 10h3v1H7ZM3 11h6v1H3ZM4 12h4v1H4ZM5 13h2v1H5Z",24:"M20 5h2v1H20ZM19 6h3v1H19ZM18 7h3v1H18ZM17 8h3v1H17ZM16 9h3v1H16ZM15 10h3v1H15ZM2 11h2v1H2ZM14 11h3v1H14ZM2 12h3v1H2ZM13 12h3v1H13ZM3 13h3v1H3ZM12 13h3v1H12ZM4 14h3v1H4ZM11 14h3v1H11ZM5 15h3v1H5ZM10 15h3v1H10ZM6 16h6v1H6ZM7 17h4v1H7ZM8 18h2v1H8Z",name:"チェック",line:"M4 12l5 5L20 6"},plus:{16:"M7 2h2v1H7ZM7 3h2v1H7ZM7 4h2v1H7ZM7 5h2v1H7ZM7 6h2v1H7ZM2 7h12v1H2ZM2 8h12v1H2ZM7 9h2v1H7ZM7 10h2v1H7ZM7 11h2v1H7ZM7 12h2v1H7ZM7 13h2v1H7Z",24:"M11 4h2v1H11ZM11 5h2v1H11ZM11 6h2v1H11ZM11 7h2v1H11ZM11 8h2v1H11ZM11 9h2v1H11ZM11 10h2v1H11ZM4 11h16v1H4ZM4 12h16v1H4ZM11 13h2v1H11ZM11 14h2v1H11ZM11 15h2v1H11ZM11 16h2v1H11ZM11 17h2v1H11ZM11 18h2v1H11ZM11 19h2v1H11Z",name:"追加",line:"M12 4V20M4 12H20"},minus:{16:"M2 7h12v1H2ZM2 8h12v1H2Z",24:"M4 11h16v1H4ZM4 12h16v1H4Z",name:"減らす",line:"M4 12H20"},cross:{16:"M2 2h2v1H2ZM12 2h2v1H12ZM2 3h3v1H2ZM11 3h3v1H11ZM3 4h3v1H3ZM10 4h3v1H10ZM4 5h3v1H4ZM9 5h3v1H9ZM5 6h6v1H5ZM6 7h4v1H6ZM6 8h4v1H6ZM5 9h6v1H5ZM4 10h3v1H4ZM9 10h3v1H9ZM3 11h3v1H3ZM10 11h3v1H10ZM2 12h3v1H2ZM11 12h3v1H11ZM2 13h2v1H2ZM12 13h2v1H12Z",24:"M4 4h2v1H4ZM18 4h2v1H18ZM4 5h3v1H4ZM17 5h3v1H17ZM5 6h3v1H5ZM16 6h3v1H16ZM6 7h3v1H6ZM15 7h3v1H15ZM7 8h3v1H7ZM14 8h3v1H14ZM8 9h3v1H8ZM13 9h3v1H13ZM9 10h6v1H9ZM10 11h4v1H10ZM10 12h4v1H10ZM9 13h6v1H9ZM8 14h3v1H8ZM13 14h3v1H13ZM7 15h3v1H7ZM14 15h3v1H14ZM6 16h3v1H6ZM15 16h3v1H15ZM5 17h3v1H5ZM16 17h3v1H16ZM4 18h3v1H4ZM17 18h3v1H17ZM4 19h2v1H4ZM18 19h2v1H18Z",name:"閉じる",line:"M5 5L19 19M5 19L19 5"},back:{16:"M10 2h2v1H10ZM9 3h3v1H9ZM8 4h3v1H8ZM6 5h4v1H6ZM5 6h4v1H5ZM4 7h3v1H4ZM4 8h3v1H4ZM5 9h3v1H5ZM6 10h4v1H6ZM7 11h4v1H7ZM9 12h3v1H9ZM10 13h2v1H10Z",24:"M16 4h2v1H16ZM15 5h3v1H15ZM13 6h4v1H13ZM12 7h4v1H12ZM11 8h3v1H11ZM9 9h4v1H9ZM8 10h4v1H8ZM7 11h3v1H7ZM7 12h3v1H7ZM8 13h4v1H8ZM9 14h4v1H9ZM11 15h3v1H11ZM12 16h4v1H12ZM13 17h4v1H13ZM15 18h3v1H15ZM16 19h2v1H16Z",name:"戻る",line:"M15 5l-7 7 7 7"},next:{16:"M4 2h2v1H4ZM4 3h3v1H4ZM5 4h3v1H5ZM6 5h4v1H6ZM7 6h4v1H7ZM9 7h3v1H9ZM9 8h3v1H9ZM8 9h3v1H8ZM6 10h4v1H6ZM5 11h4v1H5ZM4 12h3v1H4ZM4 13h2v1H4Z",24:"M6 4h2v1H6ZM6 5h3v1H6ZM7 6h4v1H7ZM8 7h4v1H8ZM10 8h3v1H10ZM11 9h4v1H11ZM12 10h4v1H12ZM14 11h3v1H14ZM14 12h3v1H14ZM12 13h4v1H12ZM11 14h4v1H11ZM10 15h3v1H10ZM8 16h4v1H8ZM7 17h4v1H7ZM6 18h3v1H6ZM6 19h2v1H6Z",name:"進む",line:"M9 5l7 7-7 7"},stack:{16:"M7 2h2v1H7ZM6 3h4v1H6ZM5 4h6v1H5ZM4 5h3v1H4ZM9 5h3v1H9ZM3 6h3v1H3ZM10 6h3v1H10ZM2 7h3v1H2ZM11 7h3v1H11ZM2 8h3v1H2ZM11 8h3v1H11ZM3 9h3v1H3ZM10 9h3v1H10ZM4 10h3v1H4ZM9 10h3v1H9ZM2 11h2v1H2ZM5 11h6v1H5ZM12 11h2v1H12ZM2 12h12v1H2ZM3 13h10v1H3ZM5 14h6v1H5ZM7 15h2v1H7Z",24:"M11 4h2v1H11ZM10 5h4v1H10ZM9 6h6v1H9ZM8 7h3v1H8ZM13 7h3v1H13ZM7 8h3v1H7ZM14 8h3v1H14ZM6 9h3v1H6ZM15 9h3v1H15ZM5 10h3v1H5ZM16 10h3v1H16ZM4 11h3v1H4ZM17 11h3v1H17ZM4 12h3v1H4ZM17 12h3v1H17ZM5 13h3v1H5ZM16 13h3v1H16ZM6 14h3v1H6ZM15 14h3v1H15ZM4 15h2v1H4ZM7 15h3v1H7ZM14 15h3v1H14ZM18 15h2v1H18ZM4 16h3v1H4ZM8 16h3v1H8ZM13 16h3v1H13ZM17 16h3v1H17ZM5 17h3v1H5ZM9 17h6v1H9ZM16 17h3v1H16ZM6 18h3v1H6ZM10 18h4v1H10ZM15 18h3v1H15ZM7 19h3v1H7ZM11 19h2v1H11ZM14 19h3v1H14ZM8 20h3v1H8ZM13 20h3v1H13ZM9 21h6v1H9ZM10 22h4v1H10ZM11 23h2v1H11Z",name:"重ねる",line:"M2 8 12 3 22 8 12 13ZM2 12 12 17 22 12M2 16 12 21 22 16"},clock:{16:"M5 1h6v1H5ZM4 2h8v1H4ZM3 3h3v1H3ZM10 3h3v1H10ZM2 4h3v1H2ZM7 4h2v1H7ZM11 4h3v1H11ZM1 5h3v1H1ZM7 5h2v1H7ZM12 5h3v1H12ZM1 6h2v1H1ZM7 6h2v1H7ZM13 6h2v1H13ZM1 7h2v1H1ZM7 7h2v1H7ZM13 7h2v1H13ZM1 8h2v1H1ZM7 8h4v1H7ZM13 8h2v1H13ZM1 9h2v1H1ZM8 9h3v1H8ZM13 9h2v1H13ZM1 10h3v1H1ZM12 10h3v1H12ZM2 11h3v1H2ZM11 11h3v1H11ZM3 12h3v1H3ZM10 12h3v1H10ZM4 13h8v1H4ZM5 14h6v1H5Z",24:"M7 1h10v1H7ZM6 2h12v1H6ZM5 3h3v1H5ZM16 3h3v1H16ZM4 4h3v1H4ZM17 4h3v1H17ZM3 5h3v1H3ZM11 5h2v1H11ZM18 5h3v1H18ZM2 6h3v1H2ZM11 6h2v1H11ZM19 6h3v1H19ZM1 7h3v1H1ZM11 7h2v1H11ZM20 7h3v1H20ZM1 8h2v1H1ZM11 8h2v1H11ZM21 8h2v1H21ZM1 9h2v1H1ZM11 9h2v1H11ZM21 9h2v1H21ZM1 10h2v1H1ZM11 10h2v1H11ZM21 10h2v1H21ZM1 11h2v1H1ZM11 11h2v1H11ZM21 11h2v1H21ZM1 12h2v1H1ZM11 12h4v1H11ZM21 12h2v1H21ZM1 13h2v1H1ZM12 13h4v1H12ZM21 13h2v1H21ZM1 14h2v1H1ZM14 14h2v1H14ZM21 14h2v1H21ZM1 15h2v1H1ZM21 15h2v1H21ZM1 16h3v1H1ZM20 16h3v1H20ZM2 17h3v1H2ZM19 17h3v1H19ZM3 18h3v1H3ZM18 18h3v1H18ZM4 19h3v1H4ZM17 19h3v1H17ZM5 20h3v1H5ZM16 20h3v1H16ZM6 21h12v1H6ZM7 22h10v1H7Z",name:"時間",line:"M12 3a9 9 0 1 0 .01 0M12 7V12L16 14"}};var Ga=`body.product .viewer .color-key{position:absolute;right:3%;bottom:4%;width:44px;height:44px;color:var(--mute,#516079);z-index:3;touch-action:manipulation;border-radius:50%}
body.product .viewer .color-key svg{width:23px;height:23px;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.72}
body.product .viewer .color-key[aria-expanded=true]{background:#e9ecf1;box-shadow:inset 2px 3px 6px #57667a35,inset -2px -2px 4px white;color:#195b7b}
body.product .viewer:has(.color-key:not([hidden])) .inspect{bottom:calc(4% + 45px)}
body.product .viewer .color-key[hidden],body.product .viewer.in-hand .color-key{display:none}
body.product .viewer:is([data-shell=dusk],[data-shell=stars]) .playing:not(.guest) .cap-key span{color:#fff;text-shadow:0 1px 2px #172551}
/* A due plan lights the plate only. Keep the lens reflections and cast
   shadow intact, and reserve the antenna pulse for incoming letters. */
body.product[data-signal=plan] .stage .transmitter{display:none}
`;var qa=`*{box-sizing:border-box} .pack{--eo:#e44081;--slate:#334660;position:relative;display:block;isolation:isolate;container-type:inline-size;aspect-ratio:168/242;width:100%;text-align:left;font-family:var(--seed);color:#203753}
.frame{position:absolute;inset:0;display:block;border-radius:7.74cqw 7.74cqw 4.17cqw 4.17cqw;background:white;overflow:hidden;box-shadow:inset .24cqw .43cqw .3cqw #fff,inset -.4cqw -.5cqw .5cqw #586b8536}
.frame:after{content:"";position:absolute;inset:0;pointer-events:none;background:url(art/rag.svg) 0 0/93cqw 93cqw;mix-blend-mode:multiply;opacity:.095}
.in{position:absolute;inset:0 0 23.14%;isolation:isolate}
.logoP{display:block;position:absolute;top:10.55cqw;left:6.54cqw;width:40.8cqw;height:10.38cqw;background:url(shop/postchi-c.webp) center/contain no-repeat;z-index:3}
.idx{position:absolute;display:flex;align-items:baseline;gap:2cqw;top:10.35cqw;right:7cqw;color:#405471;font-weight:700;font-size:5.95cqw;line-height:1;letter-spacing:.022em;z-index:3}
.idx b{font-size:10.85cqw;letter-spacing:.01em}
.in:after{content:'';position:absolute;left:0;bottom:0;right:0;height:1.8cqw;background:linear-gradient(90deg,#adbace 75%,var(--eo) 75%)}
.pack .item{height:76cqw;width:71cqw;position:absolute;top:28.8cqw;left:14.5cqw;object-fit:contain;display:block;filter:saturate(1.09) drop-shadow(.3cqw .66cqw .75cqw #222a4465) drop-shadow(2.35cqw 3.8cqw 2.1cqw #172c533f) drop-shadow(4cqw 7cqw 4.4cqw #35407520)}
.pack .inkP{position:absolute;bottom:0;left:0;right:0;height:23.14%;display:flex;flex-direction:column;justify-content:center;gap:1.78cqw;padding:0 7.143cqw;background:url(frost-grain.svg) 0 0/92px 92px repeat,linear-gradient(145deg,#fff,#fcfcfd);line-height:1.3;color:#203753;text-shadow:0 .14cqw .2cqw #25375124}
.inkP b{letter-spacing:.035em;font-size:7.44cqw;line-height:1.35}
.inkP span{letter-spacing:.085em;font-size:5.952cqw;color:#546579;line-height:1.3}
.inkP:after{content:"";position:absolute;right:7.143cqw;bottom:8.19cqw;width:14.881cqw;height:5.952cqw;opacity:.76;background:repeating-linear-gradient(90deg,#364a64 0 .595cqw,transparent .595cqw 1.155cqw,#364a64 1.155cqw 1.43cqw,transparent 1.43cqw 2.03cqw,#364a64 2.03cqw 2.95cqw,transparent 2.95cqw 3.57cqw,#364a64 3.57cqw 3.84cqw,transparent 3.84cqw 4.6cqw)}
.pack .film,.pack .window,.pack .peg,.pack .screw,.pack .trace{display:none}
.pack.mini .inkP b{font-size:10.25cqw;letter-spacing:.025em;white-space:nowrap}
.pack.mini .inkP span{font-size:8.39cqw}
.pack.mini .idx{font-size:6.6cqw}
.pack.mini .idx b{font-size:11.4cqw}
.pack.mini .inkP:after{height:7.3cqw;bottom:6.5cqw;width:17cqw}
.pack.mini .inkP{gap:1.25cqw}
.pack.mini .logoP{width:43cqw;height:11cqw}
.flexbox .frame{overflow:visible;background:none;box-shadow:none;border-radius:0}
.flexbox .frame:after,.flexbox .in:after{display:none}
.flexbox .in{inset:0;isolation:auto}
.flexbox .film{display:block;position:absolute;inset:25cqw 2cqw 0;z-index:4;background:url(shop/ac-foldcube.webp) center/100% 100%;opacity:.9;pointer-events:none}
.flexbox.loops .film{background-image:url(shop/ac-foldloop.webp)}
.flexbox .item{top:36cqw;height:75cqw;left:14.5cqw;z-index:3;filter:saturate(1.14) drop-shadow(.1cqw .54cqw .57cqw #2834478f) drop-shadow(1.4cqw 1.7cqw 1.24cqw #1223403f) drop-shadow(3cqw 4.4cqw 2.2cqw #192a4438)}
.flexbox .inkP{z-index:3;inset:auto 6cqw 5.65cqw;height:30.7cqw;padding:0 5cqw;border-radius:1.6cqw;background:url(frost-grain.svg) 0 0/92px 92px repeat,linear-gradient(141deg,#fff 10%,#fafbfd);box-shadow:0 .4cqw .23cqw #48526950,0 .68cqw 1.12cqw #4555701a}
.flexbox .inkP:before{content:'';position:absolute;top:0;left:0;right:0;border-radius:1.5cqw 1.5cqw 0 0;height:1.4cqw;background:linear-gradient(90deg,#9eb0c5 75%,#df5187 75%)}
.flexbox .inkP:after{right:4.85cqw}
.flexbox .inkP b{font-size:7.44cqw;letter-spacing:.027em}
.flexbox.mini .inkP b{font-size:10.25cqw}
.flexbox.mini .inkP span{font-size:8.39cqw}
.flexbox.mini .inkP:after{bottom:5.45cqw}
.flexbox .window{display:block;position:absolute;inset:26.4cqw 1.45cqw .1cqw;background:linear-gradient(113deg,#fff8 2%,#adb6ca38 7%,#fff5 12%,#eaecf248 27%,#fdfdff54 54%,#bdc9d933 74%,#fcfdffaa 97%),linear-gradient(72deg,#cbd3df53,#eff3fa76);box-shadow:inset -.35cqw -.21cqw .45cqw #7d829953,inset .31cqw .45cqw .55cqw #fff,0 .17cqw .19cqw #49558088;border-radius:.2cqw .4cqw .68cqw 1.4cqw;clip-path:polygon(.14% 0,99.8% 0,99.5% 23%,100% 36%,99.44% 72%,99.93% 99.65%,79% 99.55%,67% 99.9%,52% 99.58%,24% 100%,2% 99.52%,.1% 99.65%,.34% 81%,0 52%,.42% 33%)}
.flexbox .window:before{content:'';position:absolute;inset:0;border:1.63cqw solid #fafbff59;border-top:0;box-shadow:inset .33cqw 0 .2cqw #919fb14f,inset -.39cqw -.54cqw .43cqw #65728156,inset 0 -.73cqw .48cqw #ffffffe3;outline:.26cqw solid #aab2c284;outline-offset:-.37cqw}
.flexbox .window:after{content:'';position:absolute;inset:auto 0 0;height:1.8cqw;background:repeating-linear-gradient(90deg,#ffffffc0 0 .25cqw,#94abc478 .31cqw .55cqw,#f9fafc4a .68cqw .9cqw)}
.flexbox .trace{display:block;position:absolute;inset:0 0 auto 0;height:31.24cqw;z-index:5;background:url(frost-grain.svg) 0 0/92px 92px repeat,linear-gradient(172deg,#fff,#f7f9fc 65%,#e7ebf1);border-radius:.68cqw .8cqw .26cqw .18cqw;box-shadow:inset 0 .52cqw .3cqw #fff9,inset 0 -.54cqw .18cqw #8b7c7438,inset -.16cqw 0 .28cqw #5b5c6823,0 .43cqw .17cqw #5b4a49b5,.05cqw 1.1cqw .65cqw #262b3c45,.6cqw 2.5cqw 1.4cqw #29365a1b;mask:radial-gradient(circle at 50% 5.23cqw,transparent 2.36cqw,#000 2.53cqw)}
.flexbox .trace:before{content:'';position:absolute;inset:.3cqw 0 auto;height:.55cqw;background:linear-gradient(180deg,#0002,#fff9)}
.flexbox .trace:after{content:'';position:absolute;inset:0;background:url(art/rag.svg) center/75cqw;mix-blend-mode:multiply;opacity:.2}
.flexbox .paper-hole{position:absolute;left:47.49cqw;top:2.72cqw;width:5.02cqw;height:5.02cqw;border-radius:50%;box-shadow:inset .25cqw .63cqw .44cqw #453e3885,0 .32cqw .2cqw #ffffffbc;z-index:6}
.flexbox .logoP{left:8cqw;top:9.5cqw;width:43cqw;height:10.98cqw;z-index:7}
.flexbox .idx{top:9.6cqw;right:7.8cqw;z-index:7}
.flexbox .staple{position:absolute;z-index:7;top:25.15cqw;left:8cqw;display:block;height:.86cqw;width:12.25cqw;background:linear-gradient(#505556 0%,#f4f5fc 24%,#fff 35%,#879299 56%,#343945 83%);border-radius:1cqw;box-shadow:.08cqw .35cqw .17cqw #151a2a88,.24cqw .55cqw .5cqw #39354251;transform:rotate(.9deg)}
.flexbox .staple.right{left:auto;right:8cqw;transform:rotate(-1.3deg)}
.staple:before,.staple:after{content:'';position:absolute;top:-.05cqw;left:-.15cqw;width:.74cqw;height:1cqw;border-radius:100%;background:linear-gradient(90deg,#2c2729,#c9d4da 88%);box-shadow:0 .06cqw .21cqw #33242098}
.staple:after{right:-.13cqw;left:auto;transform:scaleX(-1)}
.flexbox .catch{position:absolute;left:47.68cqw;top:29.4cqw;height:16.6cqw;width:1.36cqw;background:linear-gradient(90deg,#b1c3d8,#fff 28%,#b5bdc5 44%,#434a59 81%,#cedde2);z-index:2;box-shadow:.3cqw .69cqw .49cqw #2c396250;transform:rotate(-3deg);transform-origin:top}
.flexbox .catch:after{content:'';position:absolute;left:-1.84cqw;bottom:-2.23cqw;width:5cqw;height:6.4cqw;border-radius:50%;background:linear-gradient(65deg,#505463,#e4eff9 32%,#30384c 56%,#fff 74%,#475970 96%);mask:radial-gradient(ellipse at center,transparent 38%,#000 42%)}
.flexbox .catch.l1,.flexbox .catch.l7,.flexbox .catch.l8{left:52cqw;transform:rotate(-7deg);height:14.2cqw}
.flexbox .catch.l2{left:44cqw;transform:rotate(.8deg);height:18.5cqw}
.flexbox .catch.l3,.flexbox .catch.l4,.flexbox .catch.l5{left:49cqw;height:16.5cqw}
.pg .trace{background-color:var(--hue,#ffbece);background-image:url(frost-grain.svg),linear-gradient(135deg,#fff3,#fffbef06 54%,#5544460a);background-size:94px,cover}
.pg .idx{color:#283d58}
.pg.n0,.pg.n8{--hue:#ffacc5}
.pg.n1,.pg.n6{--hue:#90e4d9}
.pg.n2,.pg.n7{--hue:#ffda7a}
.pg.n3{--hue:#a9d7ff}
.pg.n4{--hue:#ffb59e}
.pg.n5{--hue:#cfc6eb}
.pe .catch,.pe .staple,.pe .paper-hole{display:none}
.pe .window{inset:.18cqw .12cqw .12cqw;border-radius:5.14cqw;clip-path:none;background:linear-gradient(105deg,#a7b4c8 0,#ecf3fb 2%,#aab8c8 4%,#fafcfe 5%,#d2dbe6 14%,#e6edf4 26%,#d4ddeb 46%,#f8fbff 69%,#dddfea 79%,#f1f5fa 95%,#9aabba 97%,#dde2e9);box-shadow:inset .32cqw .44cqw .43cqw #fff,inset -.22cqw -.28cqw .38cqw #718298,0 .31cqw .25cqw #68788875}
.pe .window:before{border-radius:5cqw;inset:.22cqw;border-width:4.6cqw;border-style:solid;box-shadow:inset 0 0 0 .32cqw #bac8d9,0 0 .26cqw #8792a6, inset 0 .83cqw .58cqw #fff;outline:none;border-image:repeating-linear-gradient(64deg,#79879a82 0 .13cqw,#fdfdff91 .32cqw .6cqw) 9% round}
.pe .window:after{inset:22.3cqw 4.3cqw 4.25cqw;height:auto;background:url(shop/ac-foil.webp) center bottom/100% 119%;border-radius:.75cqw;opacity:.47;box-shadow:inset .25cqw .4cqw .3cqw #606c8088}
.pe .trace{inset:.4cqw 4.4cqw auto 4.4cqw;mask:none;border-radius:.77cqw;height:22.6cqw;background:linear-gradient(113deg,#b5becb 1%,#fff 14%,#e0e8f4 22%,#fafcfd 69%,#c4ccdb 94%,#e0e9f3 97%);box-shadow:inset .22cqw .28cqw .31cqw #fff,inset -.3cqw .2cqw .48cqw #a9b4c6,0 .69cqw .69cqw #44536c52}
.pe .trace:after{inset:auto -1cqw 1.2cqw;height:7.7cqw;mix-blend-mode:normal;opacity:.87;background:linear-gradient(180deg,#52667ca3,#f2f5fe .6cqw,#a9b5c6 1.25cqw,#fafcff 1.6cqw,#858ea3 2cqw,#fff 2.57cqw,#8c9fb9 3.35cqw,#acb9cd 3.7cqw,#fff 4.1cqw,#b4bfce 5.11cqw,#fff 5.42cqw,#71829a 6.16cqw,#fff 6.61cqw,#afb9c9 7.5cqw);box-shadow:0 .54cqw .57cqw #44557399}
.pe .trace:before{height:1.6cqw;inset:8.2cqw -.4cqw auto;box-shadow:0 .38cqw .41cqw #2c415956;background:linear-gradient(180deg,#fff,#cdd9e6 68%,#acb9c5 100%)}
.pe .logoP{top:29.2cqw;left:13.1cqw;width:36cqw;height:9.1cqw;z-index:3}
.pe .idx{top:29.15cqw;right:13.1cqw;font-size:5.4cqw;z-index:3}
.pe .idx b{font-size:9.2cqw}
.pe .film{inset:21cqw 4.1cqw 4cqw;z-index:4;background-image:url(shop/ac-zipcube.webp);opacity:.93}
.pe.loops .film{background-image:url(shop/ac-ziploop.webp)}
.pe .insert{position:absolute;inset:24.8cqw 9.3cqw 7.9cqw;display:block;z-index:1;border-radius:1.45cqw;background:url(frost-grain.svg) 0 0/92px 92px repeat,linear-gradient(152deg,#fff,#f5f8fb 46%,#eff4fa 88%,#f1f4f9);box-shadow:0 0 .6cqw #7580915c,-.08cqw .55cqw .26cqw #79869977,1.55cqw 1.31cqw 1.85cqw #475b773e}
.pe .item{top:34.9cqw;height:75cqw}
.pe .inkP{inset:104cqw 9.3cqw 7.9cqw;height:auto;border-radius:0 0 1.38cqw 1.38cqw;box-shadow:none;z-index:5;padding:0 4cqw;background:linear-gradient(125deg,#fff9,#fffc 47%,#fff7)}
.pe .inkP:after{right:3.75cqw}
.pe.mini .inkP b{letter-spacing:.012em}
.pe .zipseal{z-index:6;position:absolute;inset:0 1cqw auto;height:5.1cqw;display:block;border-radius:10cqw 10cqw 0 0;background:linear-gradient(168deg,#ffffff91 4%,#ffffff00 97%)}

.flexbox .inkP{z-index:5}
.flexbox .trace:after{opacity:.075}
.flexbox .film{opacity:.79;mask:radial-gradient(ellipse 33% 32% at 50% 34%,#0001 0%,#0004 76%,#000 134%)}
:is(.pf,.pg) .window{background-color:#f9fbff91}
:is(.pf,.pg) .inkP{box-shadow:0 .2cqw .23cqw #30394d64,0 .48cqw .55cqw #3f4a6148}
.pe .logoP,.pe .idx{z-index:6}
.pe .film{opacity:.82;mask:radial-gradient(ellipse 42% 39% at 50% 36%,#0002 0%,#0003 56%,#000 117%)}
.pe .inkP{background:linear-gradient(100deg,#fffc,#fffd,#fffa)}
.pg.n0,.pg.n8{--hue:#ffc9d4}
.pg.n1,.pg.n6{--hue:#afece1}
.pg.n2,.pg.n7{--hue:#ffe18e}
.pg.n3{--hue:#b7ddff}
.pg.n4{--hue:#ffcdaf}
.pg.n5{--hue:#d4ccef}

.pe.pack.mini .logoP{width:37cqw;height:9.5cqw}.pe.pack.mini .idx{font-size:5.6cqw;gap:1.5cqw}.pe.pack.mini .idx b{font-size:9.8cqw}
`;var Wa=`.bar{padding-bottom:11px}
.bar #panelTitle{font-size:17px}
dialog:not(:has(#list[inert])) .bar:after{content:'';position:absolute;top:calc(25px + env(safe-area-inset-top));left:15px;width:78px;height:22px;background:url(shop/postchi-c.webp) center/contain no-repeat;pointer-events:none}
.station{margin-inline:-1px}
.station button{gap:5px;white-space:nowrap;min-width:0}
.station svg{width:18px;height:18px}
.station button[aria-pressed=true] svg{stroke-width:1.9}
.wallet{margin:1px 5px 17px}
dialog{--dot:#0879ac;--label:#236386}
.types{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-radius:0;background:none;box-shadow:none;padding:0;min-height:45px}
.types .lens{display:none}
.types button{font-size:clamp(11.5px,3.23vw,14px);letter-spacing:.025em;position:relative;justify-content:center;gap:5px;min-height:44px;font-weight:700;white-space:nowrap;color:var(--quiet);text-shadow:0 .3px .45px #1120383d}
.types button+button:after{content:'';position:absolute;left:0;top:35%;height:30%;width:1px;background:#b1bac883}
.types button[aria-pressed=true]{color:var(--label)}
.types button[aria-pressed=true]:before{content:'';height:6px;width:6px;border-radius:50%;background:var(--dot);box-shadow:inset 1px 1px 1px #10406055,0 1px 0 white}
.types button:active{transform:translateY(1px)}
dialog:not([data-section=device]) .device-grid{position:absolute;inset-inline:15px;top:140px;max-height:0;overflow:hidden;visibility:hidden}
dialog[data-section=room] .wallet{display:none}
.room-slot{margin:22px 0;padding:54px 8px;text-align:center}
.room-slot svg{margin:0 auto 16px;width:42px;height:42px;color:#397360}
.room-slot p{margin-top:8px;font-size:13px;color:var(--quiet)}
#list{container-type:inline-size}
#list .extras{margin-inline:-12px;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px 8px;grid-auto-rows:calc((100cqw - 28px)*.48016 + 45.4px)}
.extras .pedestal{padding:7px 6px 0;display:flex;flex-direction:column;justify-content:space-between;gap:0;border-radius:16px}
.extras .sleeve{width:100%}
.extras .offer{width:100%;margin:0;gap:2px;padding-inline:1.5px;font-size:11px;min-height:38px}
.extras .offer b{font-size:12px}
.extras .offer svg:first-child{width:13px;height:14px}
.extras .offer svg:last-child{width:9px;height:12px;margin-left:1px}
.extras .hero{grid-column:span 2;grid-row:span 2;padding:20px 9px 0;border-radius:23px}
.extras .hero .offer{font-size:12px;gap:5px;min-height:38px;padding-inline:5px 7px}
.extras .hero .offer b{font-size:13px}
.extras .hero .offer svg:first-child{width:16px;height:16px}
.extras .hero .offer svg:last-child{width:11px;height:14px}
.hero .inkP b{font-size:6.68cqw}
.hero .inkP span{font-size:5cqw}
.pack .in img.item{bottom:auto;right:auto}
.more .stand{display:grid;gap:22px}
.view-pack{display:flex;align-items:center;justify-content:space-between;padding-inline:3%;gap:5px}
.large-pack{width:min(70%,max(145px,62dvh - 125px));transform-origin:top left}
.more .cap{flex:0 0 44px}
.more .spec{justify-content:flex-start}
.more .state{color:var(--quiet);font-size:13px}
.more .spec b:last-child{margin-left:auto;font-size:17px}
.more .return{width:calc(100% - 12px);margin:15px auto}
@media(max-width:365px){
 .station button{gap:3px;font-size:11px}
 .station svg{width:15px;height:15px}
 .extras .offer{font-size:10px;gap:1px;padding:0}
 .extras .offer svg:first-child{width:11px}
 .extras .offer svg:last-child{width:7px;margin-left:0}
 .extras .offer b{font-size:11px}
 .view-pack{padding-inline:1%}
 .pack.mini .inkP b{font-size:10.7cqw}
 .pack.mini .inkP span{font-size:9.2cqw}
}
@media(prefers-reduced-motion:reduce){.shuttle,#list,.extras .pedestal{transition:none!important}}
.shuttle{position:absolute;top:4px;left:4px;width:calc((100% - 8px)/3);height:calc(100% - 8px);border-radius:50px}
nav .shuttle{
 pointer-events:none;
 background:url(frost-grain.svg) 0 0/92px 92px repeat,linear-gradient(1.5deg,rgb(var(--flash)/.16),transparent 36%,transparent 82%,rgb(var(--flash)/.13)),
  linear-gradient(0deg,rgb(var(--pool)/.32),transparent 15%,transparent 85%,rgb(var(--pool)/.26)),rgb(var(--dye));
 box-shadow:inset 0 .8px 1px #efffffeb,inset 1px 0 1px #ffffff89,inset 0 -1.1px .9px rgb(var(--rim-dye)/.88),
    inset 0 -2.4px 1px rgb(var(--flash)/.44),inset 0 0 4px 1.4px rgb(var(--pool)/.9),
    0 0 0 .55px rgb(var(--rim-dye)/.46),0 1px 1px rgb(var(--rim-dye)/.45),1px 2px 3px #222c492b,
    2px 4px 7px -2px rgb(var(--pool)/.39),3px 7px 12px -6px rgb(var(--pool)/.36);
 transition:transform .3s cubic-bezier(.2,.78,.24,1.045),width .3s cubic-bezier(.2,.78,.24,1.045),translate .16s ease-out;
}
nav .shuttle:after{
 content:'';position:absolute;inset:1px 4px auto;height:21%;pointer-events:none;
 border-radius:40px 40px 60% 50%;background:linear-gradient(173deg,#ffffff70,transparent 40%);
 mask-image:linear-gradient(90deg,transparent 1%,black 14%,transparent 90%);
}
nav:has(button:active) .shuttle{translate:0 1px;filter:brightness(.96)}
/* Keep the store switch usable after browsing the entire shelf. */
#list{scroll-padding-top:102px}
.switchboard{position:sticky;top:6px;z-index:4;isolation:isolate}
.switchboard:before{content:'';position:absolute;inset:-7px -15px 0;z-index:-1;background:var(--base);background:url(frost-grain.svg) 0 0/92px 92px repeat,var(--base)}
[data-section=device] .types{margin-block:-2px -5px;min-height:44px}
[data-section=device] .wallet{margin:0 5px 10px}

[data-section=device] .switchboard{top:0}
[data-section=device] .switchboard:before{bottom:4px}
@media(max-width:370px){
 .switchboard:before{inset-inline:-9px}
 #list .extras{margin-inline:-6px;grid-auto-rows:calc((100cqw - 40px)*.48016 + 45.4px)}
 .pack.mini.n7 .inkP b{font-size:10cqw;letter-spacing:0}
 .pack.mini.n7 .inkP{padding-inline:4cqw}
}
/* Same printed rail as the device categories, with two accessory tabs. */
[data-section=accessory] .switchboard{top:0}
[data-section=accessory] .departments{display:flow-root}
.accessory-tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));min-height:45px}
.accessory-tabs button{
 position:relative;justify-content:center;min-height:44px;gap:6px;white-space:nowrap;
 font-size:clamp(12px,3.23vw,14px);font-weight:700;letter-spacing:.035em;color:var(--quiet);
 text-shadow:0 .3px .45px #1120383d;
}
.accessory-tabs button+button:after{content:'';position:absolute;left:0;top:35%;height:30%;width:1px;background:#b1bac883}
.accessory-tabs .pic{width:17px;height:17px}
.accessory-tabs [aria-selected=true]{color:#963059;--signal:#c83b77}
.accessory-tabs [aria-selected=true]:last-child{color:#236386;--signal:#0879ac}
.accessory-tabs [aria-selected=true]:before{
 content:'';width:6px;height:6px;border-radius:50%;background:var(--signal);
 box-shadow:inset 1px 1px 1px #10406055,0 1px 0 white;
}
.accessory-tabs button:active{transform:translateY(1px)}
.accessory-tabs button:focus-visible{outline-offset:-4px;border-radius:12px}
.departments .feature-note{color:#775327;text-align:right;font-size:11px;letter-spacing:.03em;font-weight:700;margin:-7px 5px 14px}
.large-pack.highlighted .inkP:before,.extras .hero .inkP:before{background:linear-gradient(105deg,#ac7b3f,#f1d799 23%,#a17139 49%,#f6e5a9 84%,#bc9056)}
#list .extras .offer{line-height:1.6}
[data-section=accessory] .more .spec{gap:9px;font-size:13px}
[data-section=accessory] .more .spec span{letter-spacing:.02em}
[data-section=accessory] .more .spec b{white-space:nowrap}
dialog:not([data-section=device]) #list>:is(#reset,#askReset,.warning){display:none}
dialog[data-embedded=room]>:is(.bar,.surfaces){display:none}
dialog[data-embedded=room]{padding:0}
.room-host{width:100%;height:100%;min-height:0;position:relative}
@media(max-width:346px){
 .more .spec #ref{font-size:11px}
}
/* Match the optical print baseline of the smaller neighbour. */
.extras .hero .offer b{position:relative;bottom:.6px}
@media(max-width:365px){.extras .hero .offer b{bottom:1.2px}}

.room-slot a.key{display:flex;align-items:center;width:min(218px,90%);margin:20px auto 0;text-decoration:none}
`;var Rl=[["10","Nebula Milk","Nebula 乳白",0,76,.414349,.091473],["11","Nebula Aqua","Nebula クリア",3,76,.414349,.091473],["12","Nebula Lilac","Nebula ライラック",5,76,.414349,.091473],["13","Floppy Disk","ミニフロッピーディスク",3,76,.278548,.092991],["14","UFO","UFO",1,84,.54954,.206639],["15","Letter","封筒",0,83,.255178,.205188],["16","Stamp","切手",5,76,.582588,.119892],["17","Crescent","三日月",3,76,.429843,.117772],["18","Mint Dice","サイコロ",1,76,.263637,.232179],["19","Gummy Bear","グミベア",2,76,.436892,.12701],["20","Headphones","ミニヘッドホン",5,76,.556666,.123805],["21","Planet","惑星",0,81,.5,.155233],["22","Pixel Bolt","ピクセル稲妻",2,78,.579231,.116711],["23","Voxel Toy","ボクセル端末",3,76,.459988,.159386],["24","Air Mail","ラバーストラップ",4,86,.191773,.414808],["25","Postchi","Postchi ロゴ",0,87,.187528,.339502],["26","inue","inue",3,76,.476348,.09911],["27","Nebula Tail","Nebulaのしっぽ",2,78,.477886,.10617],["28","Ice Blue Mini","ミニパッケージ",1,77,.543772,.079929]].map(([r,e,t,n,i,s,a])=>Object.freeze({id:Number(r)-1,no:r,en:e,ja:t,tone:n,size:i,x:s,y:a,type:"charm",chain:!1})),Il=[[3,"Ball Chain","ボールチェーン","chain"],[4,"Red Ring","レッドリング","connector"],[5,"Black Loop","ブラックループ","connector"]].map(([r,e,t,n="charm"])=>Object.freeze({id:r,en:e,ja:t,type:n,chain:n!=="charm",no:"0"+(r+1)})),Xa=[...Rl,...Il];function Ya(r){let e=r?.rare===!0&&r.priceBand==="high"?Xa.find(t=>"AC-"+t.no===r.model):null;return["チャーム","チェーンと連結部品"].map((t,n)=>{let i=Xa.filter(a=>a.chain===!!n),s=i.includes(e)?e:null;return s&&i.unshift(...i.splice(i.indexOf(s),1)),{name:t,items:i,feature:s}})}var Zl=['<path d="M12 4C7 4 3.8 11 3.8 15c0 9.4 16.4 9.4 16.4 0C20.2 11 17 4 12 4Z M14 4V2h2v4M9 10h6v5H9ZM9 18h.1m3 0h.1m3 0h.1"/>','<circle cx="8" cy="6" r="4"/><path d="m9 9 3 3m-1 2 5-5 5 6-5.5 6-6.5-5Z"/>','<path d="M5 11V6Q5 4 7 4H17Q19 4 19 6V11M6 14V12A2 2 0 0 0 2 12V16Q2 18 4 18H20Q22 18 22 16V12A2 2 0 0 0 18 12V14ZM5 18V21M19 18V21"/>','<path d="m9 6 6 6-6 6"/>','<path d="m15 6-6 6 6 6"/>','<path d="m10 7 3-3a5 5 0 0 1 7 7l-3 3m-3 3-3 3a5 5 0 1 1-7-7l3-3m2 5 6-6"/>'],xn=r=>'<svg aria-hidden="true" class="pic" viewBox="0 0 24 24">'+Zl[r]+"</svg>";function $a(r,e,t,n=!1){let{id:i,no:s,en:a,chain:o,tone:h,size:c,x:l,y:f}=r,d=o?"ac-p"+i+".webp":"ac-"+s+(n?"-detail":"-card")+".webp",u="",m="",p='class="catch l'+i+'"';if(!o){let y=50-c/2,g=70.8-c/2;u=` style="width:${c}cqw;height:${c}cqw;left:${y}cqw;top:${g}cqw"`,p=`class="catch" style="left:${y+c*l-.68}cqw;top:30cqw;transform:none;height:${g+c*f-31}cqw"`,m=` style="white-space:nowrap;letter-spacing:0;font-size:${Math.min(10.2,119/(a.length+.7))}cqw"`}return`<span class="sleeve" aria-hidden="true"><span class="pack flexbox n${h??i} ${e?"mini":""} ${o?"pe loops":"pg"}">
  <span class="frame"><span class="in"><span class="logoP"></span><span class="idx">No.<b>${s}</b></span>
   <span class="window"></span><img class="item"${u} draggable="false" alt="" src="${t(d)}">
  </span><span class="inkP"><b${m}>${a}</b><span>AC-${s}</span></span>
  <i class="paper-hole"></i><i class="staple"></i><i class="staple right"></i><i ${p}></i>
  <i class="insert"></i><i class="zipseal"></i><i class="film"></i><i class="trace"></i></span>
 </span></span>`}function Ja(r,{trigger:e,asset:t,close:n,spotlight:i,roomMount:s}){let a=P=>r.querySelector(P),o=a("dialog"),h=a("#list"),c=a("nav"),l=a(".grid"),f=a("#back"),d=document.createElement("style");d.textContent=qa+`
`+Wa,r.append(d),e.title="ストア",e.setAttribute("aria-label",e.title),a("#panelTitle").textContent="ストア",c.className="types",l.classList.add("device-grid"),c.insertAdjacentHTML("beforebegin",`<nav class="station" aria-label="売り場"><i class="shuttle"></i>
  ${["端末","アクセサリー","ルーム"].map((P,Q)=>"<button>"+xn(Q)+P+"</button>").join("")}</nav>`),l.insertAdjacentHTML("afterend",`<div class="departments" hidden></div>
  <section class="room-slot slab" hidden aria-label="ルーム売り場">${xn(2)}<h2>ルーム</h2><p>家具・壁・床を別画面で試せます。<br>本体の残高や持ち物は変わりません。</p><a class="key" href="/letters/room-study">ROOM試作を開く</a></section>`),a(".surfaces").insertAdjacentHTML("beforeend",`<section class="content more" aria-labelledby="item-title" hidden>
  <div class="stand"><div class="view-pack">
    <button class="cap prev" aria-label="前の商品">${xn(4)}</button><div class="large-pack"></div>
    <button class="cap next" aria-label="次の商品">${xn(3)}</button>
   </div>
   <div class="imprintArea ink" aria-live="polite"><div class="caption"><span class="kind"></span><h2 tabindex="-1" id="item-title"></h2></div>
    <div class="spec"><span id="ref"></span><b class="state">未所持</b><b>— pt</b></div></div>
  </div><small class="disclaimer">展示サンプルのため、購入できません。</small>
  <button class="key return">一覧に戻る</button>
 </section>`);let u=document.createElement("div");u.className="switchboard",h.prepend(u),u.append(a(".station"),c);let m=[...r.querySelectorAll(".station button")],p=a(".departments"),y=a(".more"),g=a(".large-pack"),A=matchMedia("(prefers-reduced-motion: reduce)"),v=0,E=0,I=-1,b,T,M,_=document.createElement("div");_.className="accessory-tabs",_.setAttribute("role","tablist"),_.setAttribute("aria-label","アクセサリーの種類"),_.hidden=!0,u.append(_);let S=Ya(i),x=[0,0,0],C=S.map(()=>0),w=0;function H(P){if(P!==w){C[w]=h.scrollTop,w=P;for(let[Q,ce]of[..._.children].entries())ce.setAttribute("aria-selected",String(Q===w)),ce.tabIndex=Q===w?0:-1,p.children[Q].hidden=Q!==w;h.scrollTop=C[w]}}_.addEventListener("keydown",P=>{if(P.altKey||P.metaKey||P.ctrlKey)return;let Q=S.length-1,ce={ArrowLeft:w===0?Q:w-1,ArrowRight:w===Q?0:w+1,Home:0,End:Q}[P.key];Number.isInteger(ce)&&(P.preventDefault(),P.stopPropagation(),H(ce),_.children[w].focus({preventScroll:!0}))});function z(){for(let[P,{items:Q,feature:ce}]of S.entries()){let Z=document.createElement("button");Z.type="button",Z.id="accessory-tab-"+P,Z.setAttribute("role","tab"),Z.setAttribute("aria-controls","accessory-panel-"+P),Z.setAttribute("aria-selected",String(P===w)),Z.tabIndex=P===w?0:-1,Z.innerHTML=xn(P?5:1)+(P?"チェーン":"チャーム"),P&&Z.setAttribute("aria-description","連結部品を含む"),Z.onclick=()=>H(P),_.append(Z);let te=document.createElement("section");te.id="accessory-panel-"+P,te.setAttribute("role","tabpanel"),te.setAttribute("aria-labelledby",Z.id),te.hidden=P!==w,te.innerHTML=(ce?'<small class="feature-note ink">No. '+ce.no+"　希少・高価格帯（仮）</small>":"")+'<div class="grid extras"></div>';let ie=te.querySelector(".extras");for(let[ae,we]of Q.entries()){let ge=we===ce,ye=document.createElement("button");ye.className="pedestal"+(ge?" hero":""),ye.dataset.state="未所持",ye.dataset.kind=we.type;let Ze={charm:"チャーム",chain:"チェーン",connector:"連結部品"}[we.type];ye.setAttribute("aria-label",we.ja+"、"+Ze+"、AC-"+we.no+(ge?"、希少・高価格帯（仮）":"")+"、未所持、価格未定、詳細"),ye.innerHTML=$a(we,!ge,t)+'<span class="offer ink">'+xn(we.chain?5:1)+'<span class="offer-state">未所持</span><b>— pt</b>'+xn(3)+"</span>",ye.onclick=()=>L(ae,ye),ie.append(ye)}p.append(te)}}function q(){if(!M)return;let{api:P,host:Q}=M;M=null;try{P?.destroy()}finally{Q.remove(),delete o.dataset.embedded}}function k(){if(!s)return;let P=document.createElement("div");P.className="room-host",o.append(P),o.dataset.embedded="room";let Q=M={host:P};try{if(Q.api=s(P,{entry:"store",onClose:()=>{M===Q&&n()},onSection:ce=>{M!==Q||!["device","accessories"].includes(ce)||(F(ce==="device"?0:1),m[E].focus({preventScroll:!0}))}}),typeof Q.api?.destroy!="function")throw new TypeError("Expected ROOM destroy()");M!==Q&&Q.api.destroy()}catch(ce){M===Q&&(Q.api=null,q()),console.error(ce)}}function F(P){P===E&&M||(q(),x[E]=h.scrollTop,E=P,o.dataset.section=["device","accessory","room"][P],m.forEach((Q,ce)=>Q.setAttribute("aria-pressed",String(P===ce))),a(".shuttle").style.transform="translateX("+100*P+"%)",c.hidden=P!==0,l.inert=P!==0,p.hidden=P!==1,a(".room-slot").hidden=P!==2,P===1&&!_.childElementCount&&z(),_.hidden=P!==1,h.scrollTop=x[P],P===2&&k())}function L(P,Q){I=P;let ce=S[w].items[P];if(Q&&(v=h.scrollTop,b=Q,h.inert=!0,y.hidden=!1,f.style.visibility="",y.scrollTop=0),g.classList.toggle("highlighted",ce===S[w].feature),g.innerHTML=$a(ce,!1,t,!0),a("#item-title").textContent=ce.ja,a("#ref").textContent="AC-"+ce.no+"　"+{charm:"チャーム",chain:"チェーン",connector:"連結部品"}[ce.type],a(".kind").innerHTML=xn(ce.chain?5:1),Q&&a("#item-title").focus({preventScroll:!0}),T?.cancel(),!A.matches){let Z=b.querySelector(".pack").getBoundingClientRect(),te=g.getBoundingClientRect(),ie=Q?{transform:"translate("+(Z.left-te.left)+"px,"+(Z.top-te.top)+"px) scale("+Z.width/te.width+")"}:{opacity:.3,transform:"translateY(8px)"};T=g.animate([ie,{opacity:1,transform:"none"}],{duration:Q?460:210,easing:"cubic-bezier(.18,.74,.24,1)"})}}function X(P=!0){I<0||(T?.cancel(),y.hidden=!0,h.inert=!1,f.style.visibility="hidden",P&&(b.focus({preventScroll:!0}),h.scrollTop=v),I=-1,b=null)}m.forEach((P,Q)=>P.onclick=()=>F(Q));function J(P){let Q=S[w].items.length;L((I+P+Q)%Q)}return a(".prev").onclick=()=>J(-1),a(".next").onclick=()=>J(1),a(".return").onclick=()=>X(),o.addEventListener("keydown",P=>{P.key==="Escape"&&I>=0&&!P.isComposing&&(P.preventDefault(),P.stopPropagation(),X())},!0),F(0),{back(){return I<0?!1:(X(),!0)},reset(){X(!1),F(0),x.fill(0),C.fill(0),h.scrollTop=0}}}var Mn={mail:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5.6 4.5h12.8q3.6 0 3.6 3.6v7.8q0 3.6 -3.6 3.6h-12.8q-3.6 0 -3.6 -3.6v-7.8q0 -3.6 3.6 -3.6ZM2.7 6.6 10.1 12Q12 13.4 13.9 12L21.3 6.6"/>',home:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M3 11Q3 9 5 7.6L10 3.7Q12 2 14 3.7L19 7.6Q21 9 21 11V18Q21 21 18 21H15V16A3 3 0 0 0 9 16V21H6Q3 21 3 18Z"/>',date:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5 4h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM8 2v4m8-4v4M3 10h18M8 14h.01m4 0h.01m4 0h.01M8 18h.01m4 0h.01m4 0h.01"/>',heart:'<g style="display:var(--pp-hollow,inline)"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 21C10 19 2 14 2 8.8C2 3 8 1.3 12 6.4C16 1.3 22 3 22 8.8C22 14 14 19 12 21Z"/></g><g style="display:var(--pp-solid,none)"><path fill="currentColor" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 21C10 19 2 14 2 8.8C2 3 8 1.3 12 6.4C16 1.3 22 3 22 8.8C22 14 14 19 12 21Z"/></g>',like:'<path fill="currentColor" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 21C10 19 2 14 2 8.8C2 3 8 1.3 12 6.4C16 1.3 22 3 22 8.8C22 14 14 19 12 21Z"/>',device:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 4C7 4 3.8 11 3.8 15.1C3.8 24.5 20.2 24.5 20.2 15.1C20.2 11 17 4 12 4ZM13 4Q13.7 2 16 2M9.6 9h4.8q1.6 0 1.6 1.6v2.8q0 1.6 -1.6 1.6h-4.8q-1.6 0 -1.6 -1.6v-2.8q0 -1.6 1.6 -1.6ZM9 18h.1m2.9 0h.1m2.9 0h.1"/>',room:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M10 3Q12 2 14 3L20 6Q22 7 22 9V15Q22 17 20 18L14 21Q12 22 10 21L4 18Q2 17 2 15V9Q2 7 4 6ZM2.6 7.4 12 12.2 21.4 7.4M12 12.2V21"/>',settings:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M2.5 7H6m6 0h9.5M2.5 17H12m6 0h3.5M6 7a3 3 0 1 0 6 0a3 3 0 1 0 -6 0ZM12 17a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z"/>',cat:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M2 13 5 4Q6 1 8 4L11 8H13L16 4Q18 1 19 4L22 13Q24 21 12 21T2 13ZM7.4 13v1.3m9.2-1.3v1.3M10 17q1 1 2 0 1 1 2 0"/>',people:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M4.5 7.5a4 4 0 1 0 8 0a4 4 0 1 0 -8 0ZM2 21Q2 14 8.5 14T15 21M16 4a3.6 3.6 0 0 1 0 7.2M17.5 14.3Q22 15 22 20"/>',user:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M20 21a8 8 0 0 0-16 0M17 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z"/>',pin:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 22C10 20 4.5 15.5 4.5 10A7.5 7.5 0 1 1 19.5 10C19.5 15.5 14 20 12 22ZM9.3 10a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0 -5.4 0Z"/>',train:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M9 2.6h6q5 0 5 5v6.399999999999999q0 5 -5 5h-6q-5 0 -5 -5v-6.399999999999999q0 -5 5 -5ZM4 11H20M9 6h6M8 15h.1M16 15h.1M8 19l-2 3M16 19l2 3"/>',wallet:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M20 8V5q0-2-2-2H5a2 2 0 0 0 0 4h15q1 0 1 2v10q0 2-2 2H5q-2 0-2-2V5m18 8h-4a2 2 0 0 0 0 4h4"/>',ticket:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4ZM13 5v2m0 4v2m0 4v2"/>',bell:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 3Q18.5 3 18.5 10C18.5 14 23.5 17.8 18 17.8H6C.5 17.8 5.5 14 5.5 10Q5.5 3 12 3ZM10 21Q12 22.8 14 21"/>',sharing:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M7 10V7a5 5 0 0 1 10 0V10M7 10h10q3 0 3 3v5q0 3 -3 3h-10q-3 0 -3 -3v-5q0 -3 3 -3ZM12 14v2.5"/>',photo:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5 4h14q3 0 3 3v10q0 3 -3 3h-14q-3 0 -3 -3v-10q0 -3 3 -3ZM2 16 7 11Q8 10 9 11L13 15 15 13Q16 12 17 13L22 17M15 8h.2"/>',book:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',chat:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M16 10V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11l4-3h8q2 0 2-2ZM8 16q0 3 3 3h7l4 3V11q0-2-2-2"/>',reply:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M3 11 10 4V8C17 8 21 12 21 20Q17 14 10 14V18Z"/>',edit:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M3 20 4 16 16 4C19 1 23 5 20 8L8 20 4 21Q2.8 21.2 3 20ZM14 6 18 10"/>',zoom:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M7 10h6M10 7v6"/>',trash:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 6v14q0 2 2 2h10q2 0 2-2V6m-9 5v6m4-6v6"/>',eye:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M1 12c4-10 18-10 22 0-4 10-18 10-22 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"/>',external:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M19 13v6q0 2-2 2H5q-2 0-2-2V7q0-2 2-2h6M15 2h7v7m0-7L11 13"/>',check:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M4 12l5 5L20 6"/>',plus:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 4V20M4 12H20"/>',minus:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M4 12H20"/>',cross:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5 5L19 19M5 19L19 5"/>',back:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M15 5l-7 7 7 7"/>',next:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>',stack:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M2 8 12 3 22 8 12 13ZM2 12 12 17 22 12M2 16 12 21 22 16"/>',clock:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 3a9 9 0 1 0 .01 0M12 7V12L16 14"/>'};var ar=`:host{font:15px/1.55 var(--seed);color:#26354c;--print:#203650;--quiet:#59677b}
*{box-sizing:border-box}
dialog{position:fixed;inset:0;width:min(100%,460px);height:100dvh;max-height:100dvh;max-width:100%;overscroll-behavior:contain;overflow:auto;margin:auto;border:0;padding:0 5px max(24px,env(safe-area-inset-bottom));background:var(--matte);color:inherit;box-shadow:0 15px 76px #1a304722;scrollbar-width:thin}
dialog::backdrop{background:#eff1f5d9;backdrop-filter:blur(14px)}
@media(min-width:510px) and (min-height:680px){dialog{max-height:min(880px,94dvh);border-radius:34px;border:1px solid white}}
button,input{font:inherit;color:inherit}button,label,summary{cursor:pointer;-webkit-tap-highlight-color:transparent}
button{border:0;padding:0;background:none;min-height:44px;text-align:left;display:flex;align-items:center;gap:12px}
button:focus-visible,summary:focus-visible,input:focus-visible{outline:2px solid #1284b8;outline-offset:2px}
.pic{display:block;width:21px;height:21px;flex:none;stroke:currentColor;stroke-width:1.7;stroke-linejoin:round;stroke-linecap:round;fill:none}
h2,h3,p{margin:0}h2{font-size:18px;letter-spacing:.04em;outline:none}h3{font-size:13px;color:var(--quiet);margin:27px 5px 11px}h3:first-child{margin-top:6px}
small{display:block;font-size:12px;line-height:1.65;font-weight:400;color:var(--quiet)}
.bar{position:sticky;z-index:4;top:0;background:var(--matte);padding:calc(14px + env(safe-area-inset-top)) 15px 18px;display:grid;align-items:center;grid-template-columns:44px 1fr 44px;text-align:center}
.cap{border-radius:50%;justify-content:center;box-shadow:var(--lift);background:var(--top);color:#314761}
.cap:active,.manual:active,.jump:active{box-shadow:var(--recess);transform:translateY(1px)}
.content{padding:6px 15px 10px;animation:arrive .21s ease-out}
@keyframes arrive{from{opacity:.35;transform:translateY(6px)}}
.idplate{border-radius:24px;padding:14px 20px 14px 15px;display:flex;align-items:center;gap:17px;background:var(--grain),linear-gradient(110deg,#f3faff,#d9eaf7);box-shadow:inset 1px 1px 1px #fff,inset -1px -1px 2px #7c98ae4f,1px 2px 1px #c0d2e1,3px 7px 12px -4px #53688248,-6px -5px 14px white;position:relative}
.idplate b{font-size:24px;letter-spacing:.018em;color:var(--print)}.idplate small{font-weight:700;color:#436880;letter-spacing:.04em}
.screen{width:76px;height:70px;display:grid;place-items:center;border-radius:14px;box-shadow:var(--groove);background:repeating-linear-gradient(#35678107 0 1px,transparent 1px 3px),repeating-linear-gradient(90deg,#35678107 0 1px,transparent 1px 3px),#e2f0f8}
.screen img{width:58px;filter:drop-shadow(0 2px 0 #33537619)}
.led{margin-left:auto;align-self:flex-start;margin-top:9px;width:10px;height:10px;border-radius:50%;background:radial-gradient(circle at 34% 23%,white,#ffc9e6 19%,#f278b3 48%,#d24988 77%,#ffe2f3);box-shadow:0 0 1px 2px #fff9,0 2px 2px #85265946,inset 0 0 1px #923c74}
.slab,.manual{box-shadow:var(--card);border-radius:23px;background:var(--matte);margin:0;width:100%;padding:2px 17px;border:none;min-width:0}
.menu,.manual{margin-top:24px}
.slab>*+*{border-top:1px solid #c8cfd977}
.menu button,.person,.toggle,.option{display:flex;gap:12px;width:100%;min-height:61px;align-items:center;padding:14px 0}
.menu button:active,.index:active{color:#0d7bad}
.menu button>.pic:first-child{color:#205775}
.menu b,.person b{white-space:nowrap}
.menu small,.person small{text-align:right;margin-left:auto}
.menu button>.pic:last-child,.index>.pic{width:16px;color:#63788b}
.menu small{max-width:44%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.disclaimer,.message{font-size:12px;line-height:1.8;color:var(--quiet);text-align:center;margin:22px auto 0}
.message{margin:18px 5px 25px}.message:empty{margin:24px 0 0}
.manual{position:relative;padding:17px 18px 20px;justify-content:center}
.jacket,.sheet{position:relative;isolation:isolate;color:#243e61;background:var(--grain),linear-gradient(120deg,#fffdf6,#fcf4e8);box-shadow:0 1px #b8a893,0 2px #fcf3e6,0 3px #beae98,0 4px #f8eee0,0 5px #a79986,1px 6px 3px #2f30482b,3px 9px 10px #2e344722}
.jacket:before,.sheet:before{content:"";position:absolute;inset:0;pointer-events:none;z-index:-1;background:url(art/rag.svg) 0 0 / 140px;mix-blend-mode:multiply;opacity:.074}
.jacket{display:flex;align-items:center;width:100%;min-height:127px;padding:16px 2% 16px 9%;border-radius:3px 1px 1px 3px}
.jacket:after,.sheet:after{content:"";position:absolute;inset:0 auto 0 0;width:15px;background:linear-gradient(90deg,#bf5278,#e590a6 11%,#dc7794 44%,#a54e67 50%,#fff0 53%,#694a3828 78%,#fff6 90%,#f9efe900);border-radius:3px 0 0 3px}
.coverText{white-space:nowrap;display:flex;flex-direction:column;align-items:flex-start;gap:5px;mix-blend-mode:multiply}
.coverText b{font-size:clamp(18px,5.1vw,22px);letter-spacing:.075em}
.coverText small,.imprint b{color:#ae416c;font-weight:700;letter-spacing:.02em;font-size:14px}
.coverText>span{font-size:11px;letter-spacing:.02em}
.drawing{width:44%;max-height:125px;margin-left:auto;color:#2b5075;mix-blend-mode:multiply;overflow:visible;min-width:0}
.sheet{margin:6px 1px 0;padding:22px 19px 26px 27px;min-height:420px}
.imprint,.pages,.jump,.info summary{display:flex;justify-content:space-between;align-items:center}
.imprint{border-bottom:1px solid #344e703b;padding-bottom:9px}
.sheet h2{margin:19px 0 15px}
.index{width:100%;padding:13px 0;border-top:1px solid #24426025;gap:16px}
.index em,.folio{font-size:13px;font-style:normal;color:#9f4263;letter-spacing:.06em;font-variant-numeric:tabular-nums}
.index .pic{margin-left:auto}
.leaf h3{color:#a53d61;margin:30px 0 0}.leaf h2{font-size:24px;margin:5px 0 0}.leaf p{font-size:14px}
.lines{margin:25px 0 20px;min-height:210px;line-height:30px;white-space:pre-wrap;overflow-wrap:anywhere;background:repeating-linear-gradient(transparent 0 29px,#213b591c 29px 30px)}
.lines small{line-height:30px}
.folio{text-align:center}
.pages{gap:10px;justify-content:center}
.jump{margin:20px auto 0;padding:9px 16px;border-radius:26px;box-shadow:var(--lift);background:var(--top);color:var(--cue);font-size:14px;font-weight:700;gap:6px}
.jump .pic{width:15px}.pages .jump{font-size:13px;padding:9px 13px}.pages .pic{display:none}
.toggle{justify-content:space-between}.toggle small,.option small{margin-top:4px}
.toggle i{flex:none;position:relative;width:54px;height:31px;border-radius:30px;background:var(--grain),#dfe5ec;box-shadow:var(--groove);transition:background-color .2s}
.toggle i:before{content:"";position:absolute;inset:3px auto auto 3px;width:25px;height:25px;border-radius:50%;background:var(--grain),linear-gradient(#fff,#f3f6fa);box-shadow:0 1px 1px #69768b66,1px 2px 5px #14244540,inset 0 0 1px 1px white;transition:transform .21s ease}
.toggle[aria-checked=true] i{background:linear-gradient(169deg,#8cdef8,#298fc4 40%,#0d74aa 80%,#47bee8);box-shadow:inset 1px 2px 3px #14457369,inset 0 -1px 2px #96eaff,0 1px 1px white}
.toggle[aria-checked=true] i:before{transform:translateX(23px)}
.option{align-items:flex-start}.option input{flex:none;margin:2px 0 0;width:22px;height:22px;appearance:none;background:#e5ebf0;box-shadow:var(--groove);border-radius:50%}
.option input:checked{background:radial-gradient(circle at 40% 35%,#62caf2,#137aaa 50%,#025681);box-shadow:var(--groove),inset 0 0 0 4px #e7f4fb}
.option:has(input:checked) b{color:#076a9a}
.info{padding:17px;color:var(--quiet);font-size:13px;line-height:1.85}
.info summary{font-weight:bold;color:var(--cue);min-height:42px;list-style:none}
.info summary:after{content:"＋";font-size:18px}.info[open] summary:after{content:"−"}.info p{margin-top:7px}
.person img,.person i{width:39px;height:39px;object-fit:contain;border-radius:50%;background:white;display:grid;place-items:center;box-shadow:var(--lift);color:var(--quiet)}
#times:not([hidden]){display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:23px 5px}
#times input{background:#edf0f5;box-shadow:var(--recess);border:0;padding:8px;border-radius:11px;width:100%;display:block;margin-top:5px}
#times small{grid-column:1/-1}
@media(max-width:370px){.bar{padding-inline:10px}.content{padding-inline:9px}.slab{padding-inline:13px}.menu button{gap:7px;font-size:14px}.menu small{font-size:11px;max-width:38%}.manual{padding:14px}.jacket{padding-left:8%}.coverText>span{font-size:10px}.sheet{padding-inline:22px 12px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}

.sound-controls{margin-top:12px}
.sound-controls label{display:flex;gap:14px;min-height:54px;align-items:center;font-weight:600}
.sound-controls input{min-width:0;flex:1;accent-color:#237eb0;height:40px}
.sound-controls output{min-width:44px;text-align:right;font-size:13px;color:var(--quiet);font-variant-numeric:tabular-nums}
`;var Qa=`/* Settings and shop share panel.css. Use the family tab's resin insert here, too. */
:host{font-synthesis:none;-webkit-text-size-adjust:100%;font-variant-numeric:tabular-nums}
[hidden]{display:none!important}
dialog[open]{display:flex;flex-direction:column;overflow:hidden;padding-bottom:0}
.bar{position:relative;flex:none}
.surfaces{position:relative;flex:1;min-height:0}
.content{position:absolute;inset:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:none;padding-bottom:max(22px,env(safe-area-inset-bottom));animation:none}
.content::-webkit-scrollbar{display:none}
button{touch-action:manipulation}
nav{position:relative;display:grid;grid-template-columns:repeat(3,1fr);padding:4px;border-radius:50px;background:var(--grain),#eceef1;box-shadow:var(--groove)}
nav button{z-index:1;min-height:40px;border-radius:50px;justify-content:center;font-size:clamp(12px,3.38vw,14px);font-weight:700;color:#515d6c;transition:color .16s}
nav button[aria-pressed=true]{color:white}
.lens{position:absolute;top:4px;left:4px;width:calc((100% - 8px)/3);height:calc(100% - 8px);border-radius:50px}
nav .lens{
 pointer-events:none;
 background:var(--grain),linear-gradient(1.5deg,rgb(var(--flash)/.16),transparent 36%,transparent 82%,rgb(var(--flash)/.13)),
  linear-gradient(0deg,rgb(var(--pool)/.32),transparent 15%,transparent 85%,rgb(var(--pool)/.26)),rgb(var(--dye));
 box-shadow:inset 0 .8px 1px #efffffeb,inset 1px 0 1px #ffffff89,inset 0 -1.1px .9px rgb(var(--rim-dye)/.88),
    inset 0 -2.4px 1px rgb(var(--flash)/.44),inset 0 0 4px 1.4px rgb(var(--pool)/.9),
    0 0 0 .55px rgb(var(--rim-dye)/.46),0 1px 1px rgb(var(--rim-dye)/.45),1px 2px 3px #222c492b,
    2px 4px 7px -2px rgb(var(--pool)/.39),3px 7px 12px -6px rgb(var(--pool)/.36);
 transition:transform .3s cubic-bezier(.2,.78,.24,1.045),width .3s cubic-bezier(.2,.78,.24,1.045),translate .16s ease-out;
}
nav .lens:after{
 content:'';position:absolute;inset:1px 4px auto;height:21%;pointer-events:none;
 border-radius:40px 40px 60% 50%;background:linear-gradient(173deg,#ffffff70,transparent 40%);
 mask-image:linear-gradient(90deg,transparent 1%,black 14%,transparent 90%);
}
nav:has(button:active) .lens{translate:0 1px;filter:brightness(.96)}

.ink{
 color:var(--print);mix-blend-mode:multiply;
 -webkit-mask-image:url(art/press.svg);mask-image:url(art/press.svg);mask-size:163px 163px;
 text-shadow:0 .32px .48px #1120383d,0 -.22px .3px #11203820
}
.wallet{display:flex;align-items:center;margin:18px 5px 17px;color:var(--quiet);font-size:13px;line-height:23px}
.wallet .pic{width:18px;height:18px;color:var(--cue);margin-right:7px}
.wallet b{margin-left:auto;font-size:16px;letter-spacing:.015em;color:var(--print)}
.stand:before{background:var(--matte);box-shadow:var(--card);border-radius:24px}
.big{display:block;margin:auto;aspect-ratio:1;position:relative;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
canvas,img{display:block;width:100%;height:auto;pointer-events:none}
img{position:absolute;inset:0;height:100%;object-fit:contain}
.caption,.spec{display:flex;align-items:center;gap:6px}
.caption{font-size:clamp(12px,3.38vw,14px);line-height:1.4;letter-spacing:.01em}
.caption .pic{color:#d74b86;width:1.34em;height:1.34em}
.spec{justify-content:space-between;margin-top:6px;line-height:1.4;font-size:clamp(11px,2.98vw,13px);color:var(--quiet)}
.spec span{letter-spacing:.075em}
.spec b{font-size:1.06em;letter-spacing:.025em;color:var(--print)}
#status{color:#a73364}
#reset{color:var(--quiet);font-size:12px;margin:20px auto 0}
#askReset{font-size:14px;margin:28px 0 10px}
#restore{color:#a73364}
.warning{color:#a73364;margin:12px 4px 0}

/* Stack both surfaces so the original shelf never loses its scroll offset. */
#list{transition:opacity .32s ease}
#list[inert]{opacity:0;pointer-events:none}
#list.returning{opacity:1;transition-delay:.14s}
#detail{display:flex;flex-direction:column}
.stand{position:relative;padding:clamp(10px,3.3dvh,30px) 0 20px;isolation:isolate}
.stand:before{content:'';position:absolute;inset:0;z-index:-1}
#detail:not(.returning) .stand:before{animation:plate-in .36s ease both}
@keyframes plate-in{from{opacity:0}}
#detail.returning .stand:before{opacity:0;transition:opacity .22s}
.stage{position:relative}
.big{width:min(100%,max(180px,100dvh - 394px - env(safe-area-inset-top) - env(safe-area-inset-bottom)));touch-action:none;cursor:grab;border-radius:30%;outline-offset:-1px}
.big:active{cursor:grabbing}
.big canvas,.big img{filter:drop-shadow(1px 3px 3px #1c29473b) drop-shadow(7px 11px 7px #27304d38) drop-shadow(13px 18px 13px #27345321)}
.stage .cap{width:44px;height:44px;position:absolute;top:50%;margin-top:-22px}
#left{left:1.8%}
#right{right:1.8%}
.rotate{display:flex;align-items:center;justify-content:space-between;margin:clamp(4px,2.4dvh,22px) 6.5% 11px;gap:4px}
#turn{gap:5px;justify-content:center;font-size:13px;color:var(--cue);font-weight:700;margin-left:auto}
#turn:active{transform:translateY(1px)}
.imprintArea{margin:0 6.5%;border-top:1px solid var(--edge);padding-top:16px}
.imprintArea .caption{gap:8px}
.imprintArea .pic{width:24px;height:24px}
#name{font-size:clamp(18px,5.2vw,23px)}
.imprintArea .spec{font-size:14px;gap:16px;margin-top:10px}
#price{margin-left:auto;font-size:17px}
.controls{margin:24px 2px auto}
#summary{text-align:center;min-height:45px;display:grid;align-content:center}
#message{font-size:15px;font-weight:700}
#calculation{font-size:13px}
.keys{display:flex;gap:16px;margin:14px 0 6px}
.key{flex:1;justify-content:center;min-height:52px;border-radius:30px;box-shadow:var(--lift);background:var(--top);color:var(--cue);font-weight:700;transition:transform .16s}
.key:disabled{color:var(--quiet);box-shadow:var(--recess);background:var(--matte);cursor:default}
.key:active:not(:disabled){transform:translateY(1.5px);box-shadow:var(--recess)}
#buy{color:#a73364}
#keep,#cancel{font-weight:400;color:var(--quiet)}
#detail:not(.returning) :is(.controls,.imprintArea,.rotate,.stage .cap){animation:arrive .44s .16s both}
#detail.returning{pointer-events:none}
#detail.returning :is(.controls,.imprintArea,.rotate,.stage .cap){opacity:0;transition:opacity .19s}
@media(max-width:370px){
 .caption{gap:4px}
 .rotate{margin-inline:5%}
 #turn,.rotate small{font-size:11.5px}
 .stage .cap{box-shadow:none;background:none}
 #left{left:0}
 #right{right:0}
}
@media(max-height:700px){
 .stand{padding:10px 0 16px}
 .big{width:min(100%,max(190px,100dvh - 370px - env(safe-area-inset-top) - env(safe-area-inset-bottom)))}
 .rotate{margin-block:6px 5px}
 .imprintArea{padding-top:12px}
 .controls{margin-top:14px}
 .keys{margin-top:9px}
}
`;var ja=`/* Shelf dimensions at 390px: 182px plinth, 168px card, 150.3px device.
   Keep the canvas and fallback in one square so lift() uses the same camera. */
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px 10px;margin:-7px -12px 0}
@media(max-width:370px){.grid{margin-inline:-6px}}
.pedestal{
 display:block;min-width:0;padding:8px 7px 0;container-type:inline-size;isolation:isolate;
 background:var(--matte);box-shadow:var(--card);border-radius:21px;transition:transform .2s ease;
}
.pedestal:active{transform:translateY(1px)}
.sleeve{
 display:block;
 filter:drop-shadow(.1px .88px .24px #9da4af) drop-shadow(.35px 1.7px 1.1px #20283547)
        drop-shadow(2px 4.1px 3px #1a2a4720) drop-shadow(4px 6px 5px #161e360d);
}
.package{
 --accent:#a3b6cc;--pale:#e8ecf3;--key-color:#dc4c83;--deep:#495f7b;
 display:block;position:relative;overflow:hidden;border-radius:13px 13px 7px 7px;
 background:var(--grain),linear-gradient(142deg,#fff 30%,#fdfdfd 80%,#f9fafb);
 box-shadow:inset .6px .9px .7px #fff,inset -.5px -.55px .55px #53627a38;
 /* Die cut through the backing, independent of the card's display size. */
 --die:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 168 277' preserveAspectRatio='none'%3E%3Cpath fill-rule='evenodd' d='M0 0H168V277H0ZM66 9h11q2-4 6-4t6 4h11a3.1 3.1 0 0 1 0 6.2H66a3.1 3.1 0 0 1 0-6.2Z'/%3E%3C/svg%3E");
 -webkit-mask:var(--die) center/100% 100%;mask:var(--die) center/100% 100%;
}
.package:after{
 content:"";position:absolute;inset:0;pointer-events:none;
 background:url(art/rag.svg) 0 0/153px 153px;mix-blend-mode:multiply;opacity:.065;
}
.backing{
 display:block;position:relative;aspect-ratio:168/219;isolation:isolate;
 background:var(--grain),linear-gradient(121deg,color-mix(in srgb,var(--pale) 55%,white),var(--pale) 62%,color-mix(in srgb,var(--accent) 55%,var(--pale)));
}
.backing:before{
 content:"";position:absolute;top:26.03%;left:3.57%;width:92.86%;aspect-ratio:1;border-radius:50%;
 background:linear-gradient(120deg,#ffffffdc,#ffffff63);box-shadow:0 0 0 4px #ffffff51,0 0 0 5px #ffffff90;
}
.backing:after{
 content:"";position:absolute;bottom:0;left:0;right:0;height:1.48%;
 background:linear-gradient(90deg,var(--accent) 75%,var(--key-color) 75%);
}
.brand{position:absolute;top:9.13%;left:6.55%;width:41.07%;aspect-ratio:1140/290;background:url(shop/postchi-c.webp) center/contain no-repeat}
.number{
 position:absolute;top:8.22%;right:7.14%;display:flex;align-items:baseline;gap:4px;
 font-weight:700;font-size:clamp(9px,5.95cqi,12px);letter-spacing:.02em;line-height:11.31cqi;color:var(--deep);
}
.number strong{font-size:10.71cqi;letter-spacing:.01em}
.toy{display:block;position:absolute;top:25.11%;left:5.27%;width:89.46%;aspect-ratio:1;pointer-events:none}
.toy canvas,.toy img{
 transform:rotate(10deg);
 filter:drop-shadow(.55px 1.35px 1.2px #101c3e6b) drop-shadow(2.6px 5.4px 3.5px #13284039) drop-shadow(9px 13px 9px #34475d22);
}
/* Keep the transparent film separate from the rotating device and its shadow. */
.blister{
 position:absolute;top:20.09%;left:5.65%;width:88.69%;aspect-ratio:740/860;
 background:url(shop/blister.webp) center/contain no-repeat;pointer-events:none;
}
/* White label A, measured against a 168px-wide card at 390px. */
.spoken-name{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.package-print{
 display:flex;position:relative;flex-direction:column;justify-content:center;gap:1.786cqi;
 min-height:34.524cqi;padding:0 7.143%;letter-spacing:.035em;line-height:1.3;
 color:#203753;text-shadow:0 .23px .37px #25375124;
}
.package-name{font-size:clamp(11px,7.44cqi,14px);font-weight:700}
.package-model{
 display:flex;align-items:baseline;gap:4.167cqi;
 color:#546579;font-size:clamp(9px,5.952cqi,11.5px);letter-spacing:.085em;
}
.edition{
 color:#8a6426;letter-spacing:.12em;font-size:clamp(8px,5.06cqi,10px);font-weight:700;
 padding-left:4.167cqi;border-left:.6px solid #bc934eb0;line-height:1.09;
}
/* Decorative bars only. They do not encode a product or purchase ID. */
.package-print:after{
 content:"";position:absolute;right:7.143%;bottom:8.185cqi;width:14.881cqi;height:5.952cqi;opacity:.76;
 background:repeating-linear-gradient(90deg,#364a64 0 1px,transparent 1px 1.94px,#364a64 1.94px 2.4px,
  transparent 2.4px 3.42px,#364a64 3.42px 4.95px,transparent 4.95px 6px,#364a64 6px 6.45px,transparent 6.45px 7.72px);
}
/* Special editions follow product identity even on the mixed owned shelf. */
[data-print-key=cherry]{--accent:#d64e74;--pale:#ffced5;--deep:#972440}
[data-print-key=stars]{--deep:#273d82}
[data-print-key=daisy]{--accent:#279b8c;--pale:#8bdec3;--deep:#156b68}
[data-print-key=cloud]{--deep:#246095}
[data-print-key=stars] .backing{background:var(--grain),linear-gradient(151deg,#c4d2fa,#8099df 40%,#374880 96%)}
[data-print-key=stars] .backing:before{background:linear-gradient(120deg,#ffffffc5,#ffffff45)}
[data-print-key=cloud] .backing{background:var(--grain),linear-gradient(150deg,#b6e7ff,#69aee8 76%,#83b8df)}
.motifs{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
.package:not([data-print-key=pearl]) .backing:before{width:85.12%;top:26.94%;left:7.44%}
.package:not([data-print-key=pearl]) .backing:after{background:linear-gradient(111deg,#b78d48 2%,#f9dd9b 27%,#b49047 54%,#fff1b7 79%,#ba914a)}
.offer{
 display:flex;align-items:center;gap:5px;margin:0 7px 0 5px;min-height:38px;
 color:#273c57;font-size:12px;line-height:1.6;white-space:nowrap;
}
.offer .pic{width:16px;height:16px;color:#db6294}
.offer .pic:last-child{width:11px;height:14px;margin-left:3px}
.offer b{font-size:13px;letter-spacing:.015em;margin-left:auto}
.offer-state{color:#596273}
[data-state="使用中"] .offer-state{font-weight:700;color:#ac3363}
[data-state="所持中"] .offer-state{font-weight:700;color:#16618a}
@container(max-width:150px){
 .offer{margin:0 3px;gap:3px;font-size:11px}
 .offer b{font-size:12px}
 .offer .pic:last-child{margin-left:0}
 .package-print{min-height:48px}
 .package-model{gap:3cqi}
 .edition{padding-left:3cqi}
}
`;var Ka={cherry:`<path stroke="#236a49" fill="none" stroke-width=".85" d="M-4 2Q-1 0 0-5Q0-1 4 2"/>
    <path fill="#338963" d="M0-5Q-4-9-6-4Q-2-3 0-5"/>
    <circle cx="-3.6" cy="2.6" r="3.2" fill="#db2e57"/><circle cx="3.7" cy="2" r="3.3" fill="#ec3152"/>
    <circle cx="-4.5" cy="1.5" r=".75" fill="#fffbdf"/><circle cx="2.7" cy=".8" r=".75" fill="#fffbdf"/>`,stars:`<path fill="#ffda48" d="M6 0Q1.1 .9 0 7.25Q-1.1 .9-6 0Q-1.1-.9 0-7.25Q1.1-.9 6 0"/>
    <circle cx="-4.7" cy="5.4" r=".8" fill="#fff6dc"/>`,daisy:Array.from({length:6},(r,e)=>`<ellipse cx="4.6" cy="0" rx="3.3" ry="1.55" transform="rotate(${e*60})" fill="#fffefa"/>`).join("")+'<circle r="2.8" fill="#f7b01e"/>',cloud:`<g fill="#fff"><circle cx="-5" cy="1.7" r="3.5"/><circle cx="0" cy="1.7" r="3.6"/>
    <circle cx="5" cy="1.7" r="3.5"/><circle cx="0" cy="-.5" r="5.3"/></g>`},Dl=[[11,8,.84,-12],[44,8,.52,11],[129,10,.63,-8],[156,7,.82,16],[7,44,.68,-14],[88,38,.54,11],[117,51,.74,20],[148,61,1.14,-12],[168,43,.52,16],[26,55,1.02,11],[56,46,.72,-6],[4,76,.82,5],[12,105,1.12,-15],[2,133,.66,10],[8,161,.9,15],[21,188,1.15,-20],[5,208,.65,-6],[47,208,.87,13],[84,207,.56,0],[125,208,.84,-10],[157,201,1.08,20],[140,183,.6,8],[163,164,1.25,-16],[156,142,.66,3],[164,116,.9,10],[154,94,1.1,-8],[166,73,.76,11]],Nl=[[24,13],[95,23],[110,9],[65,44],[12,57],[149,49],[34,47],[149,77],[161,102],[7,116],[162,135],[6,149],[154,178],[14,181],[31,207],[67,211],[144,205]];function Ul(r){if(!Object.hasOwn(Ka,r))return"";let e="shop-print-"+r,t=r==="stars"?Nl.map(([i,s])=>`<circle cx="${i}" cy="${s}" r="1" fill="#fff7c9"/>`).join(""):"",n=Dl.map(([i,s,a,o],h)=>(r==="daisy"&&h>3&&(s+=h%2?1.35:-2,o+=h*7),r==="cloud"&&(o=0,h>5&&(s+=h%2?2.7:-2.5,a*=.92)),r==="cherry"&&h>5&&(o-=8,a*=.96),`<use href="#${e}" transform="translate(${i} ${s}) rotate(${o}) scale(${a})" opacity="${a>.7?.94:.71}"/>`)).join("");return`<svg class="motifs" viewBox="0 0 168 219"><defs><g id="${e}">${Ka[r]}</g></defs>${t}${n}</svg>`}var Fl={ice:"Ice Blue",mint:"Mint Green",violet:"Lavender",rose:"Sakura Pink",mandarin:"Mandarin",dusk:"Midnight",cherry:"Cherry Picnic",stars:"Starry Sky",daisy:"Daisy",cloud:"Cotton Cloud"};function eo({id:r,key:e,pattern:t,name:n,model:i}){return`<span class="sleeve">
    <span class="package" data-print-key="${t?e:"pearl"}">
      <span class="backing" aria-hidden="true">
        ${t?Ul(e):""}
        <span class="brand"></span>
        <span class="number ink">No.<strong>${r}</strong></span>
        <span class="toy"><canvas></canvas><img alt="" draggable="false" hidden></span>
        <span class="blister"></span>
      </span>
      <span class="package-print ink">
        <span class="spoken-name">${n}</span>
        <b class="package-name" lang="en" aria-hidden="true">${Fl[e]??n}</b>
        <span class="package-model">${i}${t?'<span class="edition">SPECIAL</span>':""}</span>
      </span>
    </span>
  </span>`}var Un=[["01","アイスブルー","ice",!1],["02","チェリーピクニック","cherry",!0],["03","ミントグリーン","mint",!1],["04","ほしぞら","stars",!0],["05","ラベンダー","violet",!1],["06","デイジー","daisy",!0],["07","サクラピンク","rose",!1],["08","チェッカー","checker",!0],["09","マンダリン","mandarin",!1],["10","わたぐも","cloud",!0],["11","ミッドナイト","dusk",!1],["12","ラブレター","love",!0]].map(([r,e,t,n])=>({id:r,name:e,key:t,pattern:n,model:"PP-"+r,price:n?600:300})),to=new Set(["08","12"]),no=Un.filter(r=>!to.has(r.id)),or=new Map(Un.map(r=>[r.id,r])),Ol=["ice","rose","mint","violet"];function io(r,e=0){return e?Ol[e]:or.get(r).key}var Bl="postpet.letters.shell.v1",gs="postpet.letters.shop.demo.v1",ro=1200,zl=["ice","mint","violet","rose","dusk"];function Vl(r){let e=zl.includes(r)?Un.find(t=>t.key===r).id:"01";return{owned:[...new Set(["01","03",e])],equipped:e,balance:ro}}function Gl(r,e){if(!r)return e;try{let{owned:t,equipped:n,balance:i}=JSON.parse(r);if(Array.isArray(t)&&t.every(s=>or.has(s))&&t.includes(n)&&t.includes("01")&&t.includes("03")&&Number.isSafeInteger(i)&&i>=0&&i<=ro)return{owned:[...new Set(t)],equipped:n,balance:i}}catch{}return e}function so(r){let e,t;try{e=r.localStorage,t=e.getItem(Bl)}catch{e=null}let n=Vl(t),i=new Set,s=n;function a(){if(e)try{s=Gl(e.getItem(gs),n)}catch{e=null}}function o(){return{...s,owned:[...s.owned],persistent:!!e}}function h(){i.forEach(l=>l(o()))}function c(l){s=l;try{e?.setItem(gs,JSON.stringify(s))}catch{e=null}return h(),{ok:!0,reason:"ok"}}return a(),r.addEventListener("storage",l=>{e&&(l.key===gs||l.key===null)&&(a(),h())}),{state:o,subscribe(l){return i.add(l),()=>i.delete(l)},buy(l){a();let f=or.get(l);return!f||to.has(l)?{ok:!1,reason:"invalid"}:s.owned.includes(l)?{ok:!1,reason:"owned"}:f.price>s.balance?{ok:!1,reason:"insufficient"}:c({...s,owned:[...s.owned,l],balance:s.balance-f.price})},equip(l){return a(),or.has(l)?s.owned.includes(l)?c({...s,equipped:l}):{ok:!1,reason:"unowned"}:{ok:!1,reason:"invalid"}},reset(){return c(n)}}}function ao(r){if(!r?.[4]||!r[1])return null;let[e,t,n,i]=r,s=((e-1)*.031+.013*n)*t,a=(.021+.012*i)*t,o=-((e-1)*.65+.22*n)*t*Math.PI/180,h=Math.cos(s),c=Math.sin(s),l=Math.cos(a),f=Math.sin(a),d=Math.cos(o),u=Math.sin(o);return[d*h-u*f*c,u*h+d*f*c,-l*c,-u*l,d*l,f,d*c+u*f*h,u*c-d*f*h,l*h]}function oo(r,e){let t=r.parentElement;if(!t?.classList.contains("turn"))return;if(!e){if(t.hasAttribute("data-lean")){t.removeAttribute("data-lean");for(let f of["screen","keys","roll","offset","shade"])t.style.removeProperty("--lean-"+f)}return}let n=(f,d)=>t.style.setProperty("--lean-"+f,d),i=f=>f*100/3+"cqw",s=(f,d)=>i(f)+" "+i(d),a=.024*e[3]+.36*e[6],o=.024*(1-e[4])-.36*e[7],h=Math.atan2(-e[1],e[0]),c=.206+1.5*(1-736/852);n("offset",s(a+c*Math.sin(h),o+c*(1-Math.cos(h)))),n("roll",h+"rad");let l="matrix("+[e[0],-e[1],-e[3],e[4],0,0].join(",")+")";n("screen","translate("+i(a)+","+i(o)+") "+l),n("keys","translate("+i(.36*e[6])+","+i(-.36*e[7])+") "+l),n("shade",s(a*.45,o*.55)),t.setAttribute("data-lean","")}function vs(r,e){for(let t=0;t<r.length;t+=3){let n=r[t],i=r[t+1],s=r[t+2];r[t]=e[0]*n+e[3]*i+e[6]*s,r[t+1]=e[1]*n+e[4]*i+e[7]*s,r[t+2]=e[2]*n+e[5]*i+e[8]*s}}var sn="#fffdf4",ql="#ed194e",Ti={cherry(r){r.strokeStyle="#19654d",r.lineWidth=.117,r.lineCap="round",r.beginPath(),r.moveTo(-.5,-.31),r.quadraticCurveTo(.02,.1,.1,.83),r.quadraticCurveTo(.14,.14,.54,-.33),r.stroke(),r.fillStyle="#128654",r.beginPath(),r.moveTo(.09,.78),r.quadraticCurveTo(-.51,1.1,-.88,.57),r.quadraticCurveTo(-.2,.35,.09,.78),r.fill();for(let e of[-.47,.47]){let t=e<0?-.38:-.24;tn(r,e,t,.46,"#ba1739"),tn(r,e,t+.05,.435,"#ff1549"),tn(r,e-.18,t+.23,.103,sn)}},daisy(r){r.fillStyle="#fff";for(let e=0;e<6;e++)r.beginPath(),r.ellipse(.65,0,.35,.152,0,0,Math.PI*2),r.fill(),r.rotate(Math.PI/3);tn(r,0,0,.36,"#ffbf16")},cloud(r){for(let e of[-.575,0,.575])tn(r,e,-.185,.425,"#fff");tn(r,0,.012,.63,"#fff")},love(r,e=sn){r.fillStyle=e,r.beginPath(),r.moveTo(0,.47);for(let t of[1,-1])t===-1&&r.moveTo(0,.47),r.bezierCurveTo(t*.43,1.21,t*1.39,.62,t*.81,-.1),r.lineTo(0,-.91),r.lineTo(0,.47);r.fill()},stars(r){r.fillStyle="#ffda48",r.beginPath(),r.moveTo(.91,0);for(let e of[1,-1])r.quadraticCurveTo(e*.18,e*.12,0,e*1.1),r.quadraticCurveTo(-e*.18,e*.12,-e*.91,0);r.fill()}};function tn(r,e,t,n,i){r.beginPath(),r.fillStyle=i,r.arc(e,t,n,0,Math.PI*2),r.fill()}function Wl(r){r.fillStyle=sn,r.beginPath(),r.roundRect(-1,-.64,2,1.28,.1),r.fill(),r.strokeStyle="#ff91ad",r.lineWidth=.07,r.beginPath(),r.moveTo(-.96,.58),r.lineTo(0,-.13),r.lineTo(.96,.58),r.stroke(),r.scale(.4,.4),Ti.love(r,ql)}function Xl(r){for(let e of[-1,1]){let t=n=>e*(.67-.11*n-.24*n*n);for(let n=0;n<6;n++)for(let i=0;i<2;i++){let s=.32-n*.1,a=i*.093;r.fillStyle=(n+i)%2?"#1e2744":sn,r.beginPath(),r.moveTo(t(s)+e*a,s),r.lineTo(t(s)+e*(a+.094),s),r.lineTo(t(s-.101)+e*(a+.094),s-.101),r.lineTo(t(s-.101)+e*a,s-.101),r.fill()}}for(let e=-5;e<5;e++)for(let t=0;t<2;t++){let n=e*.103,i=.779+t*.1;r.fillStyle=(e+t)%2?"#202741":sn,r.beginPath(),r.moveTo(n,i-.45*n*n),r.lineTo(n+.104,i-.45*(n+.104)**2),r.lineTo(n+.104,i+.101-.45*(n+.104)**2),r.lineTo(n,i+.101-.45*n*n),r.fill()}}function Yl(r,e,t){r.beginPath(),r.rect(-1.02,-1.18,2.04,2.36),r.roundRect(-.596,-.496,1.192,1.04,.085),r.rect(-.105,1.049,.21,.131);for(let n of[-.299,0,.299]){let i=n?-.772:-.84;r.moveTo(n+.112,i),r.arc(n,i,.112,0,Math.PI*2)}r.clip("evenodd");for(let n=0;n<7;n++){let i=1.113-n*.345;for(let s=-3;s<=3;s++){let a=.051+(s-(n%2?0:.5))*.378;e(a,i,t==="stars"?.108:.116),t==="stars"&&tn(r,a-.057,i-.13,.014,"#ffda48")}}}function xs(r){if(!Object.hasOwn(Ti,r)&&r!=="checker")return null;let e=document.createElement("canvas");e.width=e.height=768;let t=e.getContext("2d");t.setTransform(320,0,0,-320,384,384);function n(i,s,a,o=0,h=Ti[r],c){t.save(),t.translate(i,s),t.rotate(o),t.scale(a,a),h(t,c),t.restore()}if(r==="checker")Xl(t);else if(r==="stars"||r==="daisy"||r==="cloud")Yl(t,n,r);else{let i=r==="love"?Wl:Ti[r];n(0,.837,.151,.09,i);for(let s of[-1,1])n(s*.489,.67,.078,-s*.29),n(s*.786,.073,.111,-s*.19),n(s*.662,-.553,.069,s*.2),tn(t,s*.228,.813,.024,sn),tn(t,s*.75,-.135,.021,sn),tn(t,s*.732,.269,.024,sn),n(s*.237,-.967,.052,s*.29,Ti[r],sn)}return e}function co(r,e,t,n,i,s){let a=Math.cos(n),o=Math.sin(n),h=3/t;for(let c=0;c<t;c++){let l=1.73-(c+.5)*h;if(Math.abs(l)>(s?1.12:1.07))continue;let f=Math.floor(384-320*l)*768;for(let d=0,u=c*t;d<t;d++,u++){if(e[u]===-3)continue;let m=(d+.5)*h-1.5,p=m*a-e[u]*o;if(Math.abs(p)>.93)continue;let y=m*o+e[u]*a,g=s?s[0]*p+s[1]*l+s[2]*y:p,A=s?s[3]*p+s[4]*l+s[5]*y:l,v=i[(s?Math.floor(384-320*A)*768:f)+Math.floor(384+320*g)];if(!v)continue;let E=r[u],I=E&255,b=E>>8&255,T=E>>16&255,M=(v>>>24)*(.89/255),_=(I+b+T)/765,S=Math.max(0,_-.69)*172,x=.7+.36*_,C=(w,H)=>Math.min(255,w*(1-M)+(x*H+S)*M);r[u]=4278190080|C(I,v&255)|C(b,v>>8&255)<<8|C(T,v>>16&255)<<16}}}var ri={ice:{name:"アイスブルー",swatch:"#60cdff",rgb:[6409215,5283054,11920639,9684479,16734876,16745147,11873392],trans:[.81,.957,1]},mint:{name:"ミントグリーン",swatch:"#59dfbb",rgb:[3730877,2137749,12255210,6942671,16758574,16764740,12808497],trans:[.73,1,.895]},violet:{name:"ラベンダー",swatch:"#b094fa",rgb:[11962623,7821018,15125503,12164607,3070918,7208921,1664404],trans:[.905,.8,1]},rose:{name:"サクラピンク",swatch:"#ff89b7",rgb:[16745133,15224457,16763100,16752070,15941488,16733569,11215701],trans:[1,.76,.88]},mandarin:{name:"マンダリン",swatch:"#ff973f",rgb:[16748597,14899986,16767645,16753976,16011272,16740387,11221002],trans:[1,.75,.42]},dusk:{name:"ミッドナイト",swatch:"#3655a2",rgb:[3424657,2173289,8886236,4675231,12178926,11329279,5003667],trans:[.54,.62,.86]},cherry:{name:"チェリーピクニック",swatch:"#ff91a1",rgb:[16749216,15349861,16763066,16750714,14163770,16065341,9574981],trans:[1,.79,.77]},stars:{name:"ほしぞら",swatch:"#5161cf",rgb:[5529036,2367859,11581183,6775276,16763448,16767848,10114584],trans:[.63,.64,.99]},daisy:{name:"デイジー",swatch:"#69dcc1",rgb:[5039807,1352844,11730923,5959886,16759841,16767282,13399580],trans:[.75,1,.87]},checker:{name:"チェッカー",swatch:"#8695ad",rgb:[8753576,4277597,13226974,10069181,15677198,16729364,9840677],trans:[.79,.8,.79]},cloud:{name:"わたぐも",swatch:"#5dc2ff",rgb:[6671103,2655456,12906495,8765439,14743039,13825791,3636942],trans:[.77,.94,1]},love:{name:"ラブレター",swatch:"#ff6495",rgb:[16734095,15210843,16760021,16740771,16764626,16760783,10887508],trans:[1,.62,.78]}},it=new Float32Array(65536*13),ho=!1;function $l(){let r=n=>Math.max(0,Math.min(1,n)),e=(n,i,s)=>r((i+s-Math.abs(n))/(2*s)),t=(n,i,s,a)=>e(n,s,.054)*e(i,a,.047);for(let n=0;n<65536;n++){let i=(n%256-127.5)/127.5,s=((n>>8)-127.5)/127.5,a=Math.sqrt(i*i+s*s);a>1&&(i/=a,s/=a);let o=Math.sqrt(Math.max(1e-5,1-i*i-s*s)),h=1-o,c=2*i*o,l=2*s*o,f=2*o*o-1,d=r(-.51*i+.65*s+.58*o),u=r(.83*i-.53*s+.29*o),m=r(-.39*i+.55*s+.74*o)**24,p=(t(c+.39+l*.28,l-.6,.32,.09)*.87+t(c+.78-l*.2,l-.12,.035,.55)*.9+t(c-.84+l*.21,l-.24,.047,.41)*.93+t(c-.33,l+.79,.43,.03)*.52)*r(1+f*2),y=(t(c+.66,l-.05,.075,.7)+t(c-.53,l+.02,.19,.73))*r(-f*3),g=r(c*.74-l*.66)**5,A=h**2,v=t(c+.16+l*.38,l-.41,.5,.025)*r(2*f)+t(c-.67,l+.07,.019,.62)*r(2*f),E=p*79+y*92+m*29+v*38+A*12,I=1-.54*t(l+.68+c*.26,c,.17,.84)*r(-3*f)-.51*h**5-.24*t(c-.87,l+.24,.073,.48)*r(f*8),b=.5+.5*Math.sin(57*o+c*7+l*3),T=28*b*h+52*A*Math.pow(b,4),M=n*13;it[M]=h,it[M+1]=A,it[M+2]=d,it[M+3]=u,it[M+4]=p,it[M+5]=m,it[M+6]=g,it[M+7]=E,it[M+8]=I,it[M+9]=T,it[M+10]=l,it[M+11]=c,it[M+12]=y}ho=!0}var lo=[0,1,14,16,2,3,15];function Ms(r="ice",e=!1,t=!1){ho||$l();let n=256,i=new Uint8Array(18*n*n*4),s=[6409215,5283054,16734876,16745147,11386073,15841909,16777215,6591444,12180722,2306904,2442890,16053759,1648213,10729941,11920639,11873392,9684479,12285252],{rgb:a,trans:o}=ri[r];lo.forEach((c,l)=>s[c]=a[l]);let h=c=>Math.max(0,Math.min(1,c));for(let c of t?lo:s.keys()){let l=s[c],f=l>>16,d=l>>8&255,u=l&255;for(let m=0,p=0;m<65536;m++,p+=13){let y=it[p],g=it[p+1],A=it[p+2],v=it[p+3],E=it[p+4],I=it[p+5],b=it[p+6],T=it[p+7],M=it[p+8],_=it[p+9],S=it[p+10],x=it[p+11],C=it[p+12],w=(c<<18)+m*4,H=f,z=d,q=u,k=0;if(c===0||c===1||c===14||c===16){let F=(c===0?.13:c===16?.16:c===14?.13:.31)+(r==="ice"?0:r==="dusk"?.11:.075),L=h(F+.3*y+.65*g+.034*A);if(k=(1-L)*255,H=(H-44*y)*L*M+T+b*38+_,z=(z-85*y)*L*M+T+7*A+_,q=q*L*(.31+.69*M)+T+b*19+_,e&&r!=="ice"){let X=Math.min(o[0]/.81,o[1]/.957,o[2]);H+=k*.73*(o[0]-X*.81),z+=k*.73*(o[1]-X*.957),q+=k*.73*(o[2]-X),k*=X}}else if(c===2||c===3||c===15){let F=.77+.24*A-.07*v,L=E*44+I*130+y*36+23*b;H=H*F+L+25,z=z*F+L+19*A,q=q*F+L+30}else if(c===4||c===5||c===13){let F=.42+.45*A+.18*S+.14*x+E*.55+C*.83+.33*g+.17*Math.sin(S*15+x*4);H=H*F+25,z=z*F+24,q=q*F+32}else{let F=.69+.4*A+.18*v,L=11*E+12*I+y*15;H=H*F+L,z=z*F+L,q=q*F+L}i[w]=Math.max(0,Math.min(255,H)),i[w+1]=Math.max(0,Math.min(255,z)),i[w+2]=Math.max(0,Math.min(255,q)),i[w+3]=k}}return i}var cr;function uo(r){let e=new Map;return(t,n)=>{if(!e.has(t)){let i=Ms(t,r,!0);e.set(t,[0,1,2,3,14,15,16].map(s=>[s,i.slice(s<<18,s+1<<18)]))}for(let[i,s]of e.get(t))n(i,s)}}async function Jl(){let r=await fetch("mesh.gzdata");if(!r.ok)throw Error("mesh");let e=await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),[t,n]=new Uint32Array(e,0,2);if(t!==192532||n!==263840||e.byteLength!==8+t*25+n*12)throw Error("geometry");return{bytes:e,nv:t,nt:n}}var fo=[1,0,0,0,1,0,0,0,1];function po(r,e,t){let n=Math.hypot(e,t);if(!r||!n)return fo;let i=e/n,s=-t/n,a=.34*n*r,o=Math.cos(a),h=Math.sin(a),c=o-1;return[1+c*i*i,c*i*s,-h*i,c*i*s,1+c*s*s,-h*s,h*i,h*s,o]}function Ql(r,e,t,n){let i=r.memory.buffer;new Uint8Array(i,r.geo(),e.bytes.byteLength).set(new Uint8Array(e.bytes)),new Uint8Array(i,r.atlas(),t.length).set(t);let s=document.createElement("canvas");s.width=852,s.height=736;let a=s.getContext("2d");a.drawImage(n,0,-112),new Uint8Array(i,r.screen(),852*736*4).set(a.getImageData(0,0,852,736).data),r.init();let o=new Float32Array(i,r.geo()+8,3*e.nv),h=new Float32Array(e.bytes,8,3*e.nv),c=new Float32Array(i,r.geo()+8+12*e.nv,3*e.nv),l=new Float32Array(e.bytes,8+12*e.nv,3*e.nv),f=new Uint8Array(e.bytes,8+24*e.nv+12*e.nt,e.nv),d=[[],[],[]];f.forEach((A,v)=>{let E=3*v;(A===2||A===15)&&o[E+1]<0&&d[1+Math.round(o[E]/.299)].push(E)});let u=!1,m=-1,p="ice",y,g=uo(!0);return(A,v,E=-1,I="ice",b)=>{if(p!==I){let k=xs(I);y=k&&new Uint32Array(k.getContext("2d").getImageData(0,0,k.width,k.height).data.buffer),g(I,(F,L)=>new Uint8Array(i,r.atlas()+(F<<18),L.length).set(L)),p=I}let[T,M,_,S]=Array.isArray(E)?E:[-1,0,0,0];u&&(o.set(h),c.set(l));for(let k of new Set([m,T]))if(k>=0){let F=k===T?M:0,L=(k-1)*.299,X=k===1?-.84:-.772,J=po(F,_,S);for(let P of d[k]){let Q=h[P]-L,ce=h[P+1]-X,Z=h[P+2]-.379;o[P]=L+J[0]*Q+J[3]*ce+J[6]*Z,o[P+1]=X+J[1]*Q+J[4]*ce+J[7]*Z-.008*F,o[P+2]=.379+J[2]*Q+J[5]*ce+J[8]*Z-.047*F;let te=l[P],ie=l[P+1],ae=l[P+2];c[P]=J[0]*te+J[3]*ie+J[6]*ae,c[P+1]=J[1]*te+J[4]*ie+J[7]*ae,c[P+2]=J[2]*te+J[5]*ie+J[8]*ae}}m=T,u=!!b,b&&(vs(o,b),vs(c,b));let x=Math.min(1080,Math.max(820,Math.round(devicePixelRatio*(A.parentElement?.clientWidth||360))));A.width!==x&&(A.width=A.height=x);let C=r.draw(x,Math.cos(v),Math.sin(v)),w=new Uint32Array(i,C,x*x),H=C+1080*1080*4,z=r.depthBuffer?.()??H,q=z+x*x*4<=i.byteLength&&new Float32Array(i,z,x*x);if(q&&q[0]===-3&&q[q.length-1]===-3){for(let k=0;k<w.length;k++)q[k]===-3&&(w[k]=0);y&&co(w,q,x,v,y,b)}A.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(i,C,x*x*4),x,x),0,0)}}var jl=`#version 300 es
precision highp float;
layout(location=0)in vec3 pos;
layout(location=1)in vec3 normal;
layout(location=2)in float material;
uniform vec2 rot;
uniform vec4 cap;
uniform mat3 tilt;
uniform mat3 lean;
out vec3 point;
out vec3 norm;
flat out int id;
void main(){
 mat3 m=mat3(rot.x,0.,-rot.y,0.,1.,0.,rot.y,0.,rot.x);
 vec3 v=pos;
 vec3 n=normal;
 if((material==2.||material==15.)&&pos.y<0.&&abs(pos.x-cap.x)<.1){
  vec3 pivot=vec3(cap.x,abs(cap.x)<.01?-.84:-.772,.379);
  v=pivot+tilt*(pos-pivot)-cap.y*vec3(0.,.008,.047);
  n=tilt*normal;
 }
 m=m*lean;
 vec3 p=m*v;
 gl_Position=vec4(p.x/1.5,(p.y-.23)/1.5,-p.z/2.,1.);
 point=pos;norm=m*n;id=int(material);
}`,Kl=`#version 300 es
precision highp float;
precision highp int;
in vec3 point;
in vec3 norm;
flat in int id;
uniform sampler2D lcd;
uniform sampler2D printLayer;
uniform bool printed;
uniform highp sampler2DArray studio;
uniform sampler2D under;
uniform vec3 transmission;
uniform float width;
out vec4 result;
void main(){
 if(id==0){
 bool front=point.z>0.;
 vec2 d=max(abs(point.xy-vec2(0.,front?.024:-.314))-(front?vec2(.49,.42):vec2(.39,.41)),vec2(0.));
 if(dot(d,d)<(front?.0104:.0196))discard;
 }
 if(id==14&&point.z>.35&&abs(point.x)<.571&&abs(point.y-.024)<.496)discard;
 if(id==6){
 result=texture(lcd,vec2(.5+point.x/1.12,(112.+(.5-(point.y-.024)/.968)*736.)/1846.));return;
 }
 vec3 n=normalize(norm);if(n.z<0.)n=-n;
 vec4 light=texture(studio,vec3((n.xy*.5+.5)*(255./256.)+.5/256.,float(id)));
 vec3 c=light.rgb;
 if(id==7||id==8){
 vec2 q=point.xy;
 float r=length(max(abs(q-vec2(0.,.024))-vec2(.65,.585),vec2(0.)));
 float s=length(vec2(abs(q.x)-.779,q.y+.39));
 float shadow=(point.z>0.?.55/(1.+190.*r*r):0.)+.34/(1.+510.*s*s);
 c*=.99-shadow+.12*sin(q.x*4.+q.y*5.);
 }
 if(id==13){
 vec2 v=point.xy+vec2(0.,.32);
 float rad=length(v);
 float k=.94+.38*(v.y*v.y-v.x*v.x)/(.001+dot(v,v))+.035*sin(rad*525.)-.34*pow(min(1.,rad/.34),10.);
 c=c*k+vec3(.16,.17,.2);
 }
 if(id==0||id==1||id==14||id==16){
 vec2 uv=gl_FragCoord.xy/width;
 if(id==0)uv-=n.xy*.016*(1.-n.z);
 vec3 src=texture(under,uv).rgb;
 float f=id==0?clamp(.66+.36*n.z+.075*sin(n.z*27.)*(1.-n.z)+.07*point.y,0.,1.08):1.;
 c+=src*light.a*transmission*f;
 if(id==0)c+=vec3(.055,.096,.14)*max(0.,1.-13.*abs(point.y+.22*(gl_FragCoord.x/width-.5)-.754))*n.z;
 }
 // Registered in object coordinates beneath the polished surface. The
 // plate never touches the screen, key wells, chrome or battery cover.
 if(id==0&&printed){
  vec4 paint=texture(printLayer,.5+point.xy*vec2(1.,-1.)/2.4);
  float illumination=dot(min(c,vec3(1.)),vec3(.3333));
  float shine=max(0.,illumination-.69)*.675;
  c=mix(c,paint.rgb*(.70+.36*illumination)+shine,.89*paint.a);
 }
 result=vec4(c,1.);
}`;function eh(r,e,{bytes:t,nv:n,nt:i},s,a){let o=e.createProgram();for(let[L,X]of[[e.VERTEX_SHADER,jl],[e.FRAGMENT_SHADER,Kl]]){let J=e.createShader(L);if(e.shaderSource(J,X),e.compileShader(J),!e.getShaderParameter(J,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(J));e.attachShader(o,J)}if(e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))throw Error(e.getProgramInfoLog(o));e.useProgram(o);let h=L=>e.getUniformLocation(o,L),c=h("rot"),l=h("width"),f=new Uint8Array(t,8+24*n+12*i,n),d=new Uint32Array(t,8+24*n,i*3),u=[[],[],[]];for(let L=0;L<d.length;L+=3){let X=f[d[L]];u[X===0?2:X===1||X===14||X===16?1:0].push(d[L],d[L+1],d[L+2])}let m=new Uint32Array(d.length),p=0,y=u.map(L=>{let X=p*m.BYTES_PER_ELEMENT;return m.set(L,p),p+=L.length,[L.length,X]});e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW);for(let L=0;L<3;L++)e.enableVertexAttribArray(L),e.vertexAttribPointer(L,L===2?1:3,L===2?e.UNSIGNED_BYTE:e.FLOAT,!1,0,L===2?f.byteOffset:8+L*12*n);e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,m,e.STATIC_DRAW);function g(L,X){e.activeTexture(e.TEXTURE0+X);let J=e.createTexture();return e.bindTexture(L,J),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(L,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(L,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),J}e.uniform1i(h("lcd"),0),e.uniform1i(h("studio"),1),e.uniform1i(h("under"),2);let A=h("printed");e.uniform1i(h("printLayer"),3),g(e.TEXTURE_2D,3),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),g(e.TEXTURE_2D,0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,a),g(e.TEXTURE_2D_ARRAY,1),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA8,256,256,18,0,e.RGBA,e.UNSIGNED_BYTE,s);let v=r.width,E=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,E),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,v,v);let I=()=>{let L=g(e.TEXTURE_2D,2);e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,v,v);let X=e.createFramebuffer();if(e.bindFramebuffer(e.FRAMEBUFFER,X),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,L,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,E),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error("Incomplete material buffer");return{tex:L,fb:X}},b=I(),T=I();e.enable(e.DEPTH_TEST),e.clearColor(1,1,1,0),e.uniform1f(l,v),e.viewport(0,0,v,v);let M=L=>e.drawElements(e.TRIANGLES,y[L][0],e.UNSIGNED_INT,y[L][1]);function _(L,X){e.bindFramebuffer(e.READ_FRAMEBUFFER,L.fb),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,X),e.blitFramebuffer(0,0,v,v,0,0,v,v,e.COLOR_BUFFER_BIT,e.NEAREST)}let S=h("lean"),x=h("cap"),C=h("tilt"),w=h("transmission"),H=uo(!1),z="ice";e.uniform3fv(w,ri.ice.trans);function q(L,X=-1,J="ice",P){if(z!==J){let ie=xs(J);e.uniform1i(A,ie?1:0),ie&&(e.activeTexture(e.TEXTURE3),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,ie)),e.activeTexture(e.TEXTURE1),H(J,(ae,we)=>e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ae,256,256,1,e.RGBA,e.UNSIGNED_BYTE,we)),e.activeTexture(e.TEXTURE2),e.uniform3fv(w,ri[J].trans),z=J}let[Q,ce,Z,te]=Array.isArray(X)?X:[-1,0,0,0];e.uniformMatrix3fv(S,!1,P||fo),e.uniformMatrix3fv(C,!1,po(ce,Z,te)),e.uniform4f(x,(Q-1)*.299,ce,Z,te),e.uniform2f(c,Math.cos(L),Math.sin(L)),e.bindFramebuffer(e.FRAMEBUFFER,b.fb),e.bindTexture(e.TEXTURE_2D,T.tex),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),M(0),_(b,T.fb),e.bindTexture(e.TEXTURE_2D,b.tex),M(1),_(T,b.fb),e.bindTexture(e.TEXTURE_2D,T.tex),M(2),_(b,null),e.bindFramebuffer(e.FRAMEBUFFER,null)}q(0);let k=new Uint8Array(128);e.readPixels(Math.floor(v*.79),Math.floor(v*.425),1,32,e.RGBA,e.UNSIGNED_BYTE,k);let F=0;for(let L=0;L<k.length;L+=4)k[L+1]>108&&k[L+2]>140&&F++;if(e.getError()!==e.NO_ERROR||F<16)throw Error("Missing transmission in material preview");return(L,X,J,P,Q)=>{if(e.isContextLost())throw Error("context lost");q(X,J,P,Q),L.width!==v&&(L.width=L.height=v);let ce=L.getContext("2d");ce.clearRect(0,0,v,v),ce.drawImage(r,0,0)}}async function mo(r){let e=document.createElement("canvas");e.width=e.height=Math.min(1280,Math.max(1e3,Math.round(460*devicePixelRatio)));let t=Jl(),n=fetch("raster.wasm").then(f=>f.arrayBuffer()).then(f=>WebAssembly.compile(f)).catch(()=>null),i=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!1,depth:!1,antialias:!1}),s=Ms(),a=await t,o,h;if(i)try{o=eh(e,i,a,s,r)}catch(f){console.warn(f)}let c=await n,l=()=>{if(!c)throw Error("Software renderer unavailable");return h??=Ql(new WebAssembly.Instance(c).exports,a,s,r)};return o||(o=l()),cr=(f,d,u,m,p)=>{let y=ao(m);try{o(f,d,m,p,y)}catch(g){console.warn(g),o=l(),o(f,d,m,p,y)}oo(f,y)}}var ys,go,vo;function lr(r,e,t=0){if(!cr||!Object.hasOwn(ri,e))return!1;ys??=document.createElement("canvas"),(e!==go||t!==vo)&&(cr(ys,t,!1,-1,e),go=e,vo=t);let n=r.getContext("2d"),i=r.width;n.clearRect(0,0,i,i),n.drawImage(ys,0,0,i,i);let s=Math.cos(t),a=document.querySelector(".room canvas.scene");return s>.09&&a?.width&&a.height&&!a.closest(".static-room")&&(n.save(),n.translate(i*(.5+.12*Math.sin(t)),i*(.5+.206/3)),n.scale(i*s/3,i/3),n.beginPath(),n.roundRect(-.56,-.484,1.12,.968,.064),n.clip(),n.drawImage(a,-.56,-.484,1.12,.968),n.restore()),!0}var hr=-.28,th=2*Math.PI,nh=(r,e)=>Math.atan2(Math.sin(e-r),Math.cos(e-r));function xo(r,e,t,n){let i=r.querySelector("canvas"),s=r.querySelector("img"),a=e.querySelector("span"),o=r.getRootNode().querySelector("#gesture"),h,c,l,f,d,u,m,p,y;function g(){clearTimeout(d),h&&!f&&(f=requestAnimationFrame(A))}function A(b){if(f=0,!h)return;let T=Math.max(0,Math.min(b-u,70));if(u=b,l){let{from:x,distance:C,time:w,ms:H}=l,z=Math.max(0,Math.min((b-w)/H,1));m=x+C*z*z*(3-2*z),z===1&&(l=null)}else if(!c&&p){let x=Math.exp(-T*.0054);m+=p*(1-x)/.0054,p*=x,Math.abs(p)<8e-5&&(p=0)}let M=!!(l||p||c),_=Math.cos(m)<0,S=lr(i,h.key,m);_!==y&&(y=_,a.textContent=y?"表面を見る":"裏面を見る",S||n(s,h,y)),o.hidden=!S,s.hidden=S,M&&!c?g():(!S||!t&&!_)&&(d=setTimeout(g,S?75:400))}function v(b,T){p=0,t?(m+=b,l=null):l={time:performance.now(),from:m,distance:b,ms:T},g()}function E(){let b=(Math.floor(m/Math.PI+.5)+1)*Math.PI;v(b-m,830)}e.onclick=E,r.onclick=b=>{b.detail||E()},r.onkeydown=b=>{(b.key==="ArrowRight"||b.key==="ArrowLeft")&&(b.preventDefault(),v(b.key==="ArrowLeft"?-Math.PI/6:Math.PI/6,220))},r.onpointerdown=b=>{!b.isPrimary||b.button!==0||(r.setPointerCapture(b.pointerId),c={id:b.pointerId,x:b.clientX,last:b.clientX,time:b.timeStamp,from:m,moved:!1},p=0,l=null)},r.onpointermove=b=>{if(!c||c.id!==b.pointerId)return;let T=b.clientX-c.x;if(!c.moved&&Math.abs(T)<4)return;c.moved=!0;let M=th/(r.clientWidth*.94);m=c.from+T*M;let _=(b.clientX-c.last)*M/Math.max(8,b.timeStamp-c.time);p=Math.max(-.022,Math.min(.022,.45*p+.55*_)),c.time=b.timeStamp,c.last=b.clientX,g()},r.onpointerup=b=>{if(!c||c.id!==b.pointerId)return;let T=c;if(c=null,!T.moved){E();return}(t||b.timeStamp-T.time>85)&&(p=0),g()},r.onpointercancel=r.onlostpointercapture=b=>{c?.id===b.pointerId&&(p=0,c=null,g())};function I(){cancelAnimationFrame(f),clearTimeout(d),f=0,c=l=h=null,p=0}return{start(b,T){I(),h=b,y=null,i.width=i.height=Math.min(1080,Math.ceil(r.clientWidth*Math.max(2,devicePixelRatio))),s.hidden=!0,u=performance.now(),m=T&&!t?hr:0,m&&(l={time:u,from:m,distance:-m,ms:720}),A(u)},returnToShelf(){c=null,v(nh(m,hr),520)},stop:I}}var yn=r=>'<svg class="pic" viewBox="0 0 24 24" aria-hidden="true" data-print="'+r+'">'+Mn[r]+"</svg>",bn=r=>r.toLocaleString("ja-JP")+" pt",dr=new WeakMap;function Mo(r,e){let t=0,n=[350,1100];r.style.opacity="0",delete r.dataset.failed;function i(){r.onload=r.onerror=null}function s(){r.onload===s&&(r.style.opacity="",i())}function a(){if(r.onerror===a){if(t===n.length){r.dataset.failed="1",i();return}setTimeout(()=>{r.onerror===a&&r.isConnected&&(r.src=e)},n[t++])}}r.onload=s,r.onerror=a,r.src=e}function yo({viewer:r,asset:e,store:t,reduced:n,roomMount:i,spotlight:s}){if(dr.has(r))return dr.get(r);let a=document.createElement("div");a.dataset.ppShop="1";let o=a.attachShadow({mode:"open"});o.innerHTML=`
 <style>${ar}
${Qa}
${ja}</style>
 <dialog class="shop" aria-labelledby="panelTitle">
  <div class="bar">
   <button class="cap" id="back" aria-label="戻る">${yn("back")}</button>
   <h2 tabindex="-1" id="panelTitle">端末ショップ</h2>
   <button class="cap" id="close" aria-label="閉じる">${yn("cross")}</button>
  </div>
  <div class="surfaces">
   <section class="content" id="list">
    <nav aria-label="種類">
     <i class="lens"></i><button>カラー</button><button>スペシャル</button><button>所持中</button>
    </nav>
    <div class="wallet ink">${yn("wallet")}<span>所持ポイント</span><small>（試作）</small><b id="balance"></b></div>
    <div class="grid"></div>
    <small class="warning" hidden></small>
    <button id="reset">試作の購入履歴とポイントをリセット</button>
    <div id="askReset" hidden>
     <p>購入した端末とポイントを最初の状態に戻しますか？</p>
     <div class="keys"><button class="key" id="keep">やめる</button><button class="key" id="restore">リセットする</button></div>
    </div>
   </section>
   <section class="content" id="detail" hidden aria-labelledby="name">
    <div class="stand">
     <div class="stage">
      <button class="big" aria-label="端末を回す" aria-describedby="gesture">
       <canvas></canvas><img alt="" draggable="false" hidden>
      </button>
      <button class="cap" id="left" aria-label="前の端末">${yn("back")}</button>
      <button class="cap" id="right" aria-label="次の端末">${yn("next")}</button>
     </div>
     <div class="rotate">
      <small id="gesture">左右にドラッグして回転</small>
      <button id="turn">
       <svg class="pic" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7C-4 9 2 17 12 17s16-8 3-10m3-3-3 3 3 3"/></svg>
       <span>裏面を見る</span>
      </button>
     </div>
     <div class="imprintArea ink">
      <div class="caption">${yn("device")}<h2 tabindex="-1" id="name"></h2></div>
      <div class="spec"><span id="model"></span><b id="status"></b><b id="price"></b></div>
     </div>
    </div>
    <div class="controls">
     <div id="summary" role="status">
      <p id="message"></p>
      <small id="calculation"></small>
      <small class="warning" hidden></small>
     </div>
     <div class="keys">
      <button class="key" id="cancel">やめる</button>
      <button class="key" id="action"></button>
      <button class="key" id="buy">購入を確定</button>
     </div>
    </div>
   </section>
  </div>
 </dialog>`;let h=document.createElement("button");h.type="button",h.className="pp-shop-key",h.title="端末ショップ",h.setAttribute("aria-label",h.title),h.setAttribute("aria-haspopup","dialog"),h.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8a9.2 9.2 0 1 0 0 18.4c1.9 0 2.7-1.6 1.6-3.1-1.6-2.3.1-3.9 2.5-3.9h1.8c2.3 0 3.4-1.4 3.4-3.5C21.3 6.2 16.8 2.8 12 2.8Z"/><g fill="currentColor" stroke="none"><circle cx="7.1" cy="12.6" r="1.35"/><circle cx="9.3" cy="8.1" r="1.35"/><circle cx="14.7" cy="7.7" r="1.35"/></g></svg>';let c=document.createElement("style");c.textContent=".pp-shop-key{display:grid;place-items:center;position:absolute;right:3%;bottom:4%;width:44px;height:44px;z-index:3;touch-action:manipulation;background:none;border:none;padding:0;color:var(--mute,#596273);cursor:pointer}.pp-shop-key svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.72}.viewer:has(.pp-shop-key):not(:has(.stage.open)):not(.in-hand) .inspect{bottom:calc(4% + 45px)}.viewer:has(.stage.open) .pp-shop-key,.viewer.in-hand .pp-shop-key{display:none}html.pp-shop-open{overflow:hidden}",document.head.append(c),document.body.append(a),r.append(h);let l=se=>o.querySelector(se),f=l("dialog"),d=l("#list"),u=l(".grid"),m=[...o.querySelectorAll("nav button")],p=l("#detail"),y=l(".big"),g=l("#action"),A=l("#buy"),v=se=>se.focus({preventScroll:!0}),E=(se,he)=>e("d"+Un.indexOf(se)+"-"+Number(he)+".webp"),I=xo(y,l("#turn"),n,(se,he,fe)=>Mo(se,E(he,fe))),b=new Map,T=0,M=[],_=null,S=!1,x=!1,C,w,H,z=(se,he)=>he.owned.includes(se.id),q=(se,he)=>he.equipped===se.id?"使用中":z(se,he)?"所持中":"";function k(se){let he=document.createElement("button");return he.className="pedestal",he.innerHTML=eo(se)+`
    <span class="offer ink">
     ${yn("device")}<span class="offer-state"></span>
     <b>${bn(se.price)}</b>${yn("next")}
    </span>`,he.onclick=()=>ce(se),he}function F(){if(!f.open||_)return;let se=M.filter(O=>!b.get(O).dataset.rendered);if(!se.length)return;let he=se.find(O=>b.get(O).querySelector("img").hidden)||se[0],fe=b.get(he),Me=fe.querySelector("canvas"),Ne=fe.querySelector("img"),Be=Math.min(420,Math.ceil(Me.offsetWidth*Math.max(2,devicePixelRatio)));if(Me.width=Me.height=Be,lr(Me,he.key,hr))fe.dataset.rendered="1",Ne.hidden=!0;else if((Ne.hidden||Ne.dataset.failed)&&(Ne.hidden=!1,Mo(Ne,E(he,!1))),!se.some(O=>b.get(O).querySelector("img").hidden)){H=setTimeout(F,500);return}C=requestAnimationFrame(F)}function L(){let se=t.state();l("#balance").textContent=bn(se.balance);for(let fe of o.querySelectorAll(".warning"))fe.hidden=se.persistent,fe.textContent="保存できないため、変更はこのページを開いている間だけ有効です。";M=no.filter(fe=>T===0?!fe.pattern:T===1?fe.pattern:z(fe,se));for(let fe of M){b.has(fe)||b.set(fe,k(fe));let Me=b.get(fe),Ne=q(fe,se);Me.dataset.state=Ne,Me.querySelector(".offer-state").textContent=Ne||"未所持"}let he=M.map(fe=>b.get(fe));(he.length!==u.children.length||he.some((fe,Me)=>fe!==u.children[Me]))&&u.replaceChildren(...he),cancelAnimationFrame(C),clearTimeout(H),_?x||P():C=requestAnimationFrame(F)}function X(se){T=se,J(!1),m.forEach((he,fe)=>he.setAttribute("aria-pressed",fe===T)),l(".lens").style.transform="translateX("+T*100+"%)",L(),d.scrollTop=0}m.forEach((se,he)=>se.onclick=()=>X(he));function J(se){l("#reset").hidden=se,l("#askReset").hidden=!se,se&&(l("#keep").focus(),d.scrollTop=d.scrollHeight)}l("#reset").onclick=()=>J(!0),l("#keep").onclick=()=>{J(!1),v(l("#reset"))},l("#restore").onclick=()=>{t.reset(),X(0),v(m[0])};function P(se=!1){let he=t.state(),fe=_,Me=z(fe,he),Ne=he.equipped===fe.id,Be=fe.price-he.balance;(Me||Be>0)&&(S=!1),l("#name").textContent=fe.name,l("#model").textContent=fe.model,l("#status").textContent=q(fe,he),l("#price").textContent=bn(fe.price),l("#message").textContent=S?"この端末を購入しますか？":se?"購入しました":!Me&&Be>0?"あと "+bn(Be)+" 必要です":"",l("#calculation").textContent=S?"購入後の残高　"+bn(he.balance)+" → "+bn(he.balance-fe.price):"所持ポイント（試作）　"+bn(he.balance),g.hidden=S,g.disabled=Ne||!Me&&Be>0,g.textContent=Ne?"使用中":Me?"着せ替える":bn(fe.price)+" で購入する",l("#buy").hidden=l("#cancel").hidden=!S,l("#left").hidden=l("#right").hidden=M.length<2||S}g.onclick=()=>{x||!_||(z(_,t.state())?t.equip(_.id).ok?ge():P():(S=!0,P(),S&&l("#cancel").focus()))},l("#cancel").onclick=()=>{S=!1,P(),g.focus()},A.onclick=()=>{if(!S||!_||x)return;S=!1;let se=t.buy(_.id);P(se.ok),g.focus()};function Q(se,he=!1){w?.cancel();let fe=b.get(se).querySelector(".toy");fe.style.visibility="hidden";let Me=fe.getBoundingClientRect(),Ne=y.getBoundingClientRect(),Be=Me.x+Me.width/2-Ne.x-Ne.width/2,O=Me.y+Me.height/2-Ne.y-Ne.height/2,Se=[{transform:"translate("+Be+"px,"+O+"px) scale("+Me.width/Ne.width+") rotate(10deg)"},{transform:"translate(0,-3px) scale(1.014) rotate(-2deg)",offset:.74},{transform:"none"}];n||(he&&(Se.reverse(),Se[1].offset=.16),w=y.animate(Se,{duration:he?600:900,fill:"both",easing:he?"cubic-bezier(.45,0,.14,1)":"cubic-bezier(.18,.62,.24,1)"}))}function ce(se,he=0){x||(_&&(b.get(_).querySelector(".toy").style.visibility=""),_=se,S=!1,P(),d.inert=!0,p.hidden=!1,p.scrollTop=0,l("#back").style.visibility="",I.start(se,!he),he?n||(w?.cancel(),w=y.animate([{opacity:.3,transform:"translateX("+he*42+"px) scale(.96)"},{opacity:1,transform:"none"}],{duration:480,easing:"cubic-bezier(.2,.74,.24,1)"})):(v(l("#name")),Q(se)))}function Z(se){_&&!S&&ce(M[(M.indexOf(_)+se+M.length)%M.length],se)}l("#left").onclick=()=>Z(-1),l("#right").onclick=()=>Z(1);function te(){x=!1,S=!1;for(let se of u.querySelectorAll(".toy"))se.style.visibility="";d.classList.remove("returning"),w?.cancel(),w=null,I.stop(),p.hidden=!0,p.inert=!1,p.classList.remove("returning"),d.inert=!1,l("#back").style.visibility="hidden",_=null}let ie=Ja(o,{trigger:h,asset:e,close:ge,roomMount:i,spotlight:s});function ae(){if(ie.back()||x)return;if(S){l("#cancel").click();return}if(!_){ge();return}let se=b.get(_),he=()=>{te(),L(),v(se.isConnected?se:m[T])};if(n||!se.isConnected){he();return}x=!0;let fe=se.getBoundingClientRect(),Me=d.getBoundingClientRect();(fe.bottom>Me.bottom||fe.top<Me.top)&&(d.scrollTop+=fe.top-Me.top+(fe.height-Me.height)/2),d.classList.add("returning"),p.classList.add("returning"),p.inert=!0,I.returnToShelf(),Q(_,!0),w.onfinish=he}l("#back").onclick=ae,f.oncancel=se=>{se.preventDefault(),ae()},f.onclick=se=>{if(se.target!==f)return;let he=f.getBoundingClientRect();(se.clientX<he.left||se.clientX>he.right||se.clientY<he.top||se.clientY>he.bottom)&&ge()};function we(){f.open||document.querySelector(":modal")||(te(),f.showModal(),h.setAttribute("aria-expanded","true"),document.documentElement.classList.add("pp-shop-open"),X(0),v(l("#panelTitle")))}function ge(){f.open&&(cancelAnimationFrame(C),clearTimeout(H),ie.reset(),f.close(),te(),document.documentElement.classList.remove("pp-shop-open"),h.setAttribute("aria-expanded","false"),h.isConnected&&v(h))}h.onclick=we,l("#close").onclick=ge;let ye=t.subscribe(()=>{f.open&&L()}),Ze={open:we,close:ge,trigger:h,destroy(){ge(),ye(),h.remove(),a.remove(),c.remove(),dr.delete(r)}};return dr.set(r,Ze),Ze}function bo({viewport:r,paint:e,reduced:t}){let n=document.createElement("style");n.textContent=Ga,document.head.append(n);let i=so(window),{trigger:s,close:a}=yo({viewer:r,store:i,reduced:t,asset:c=>new URL("./shop/"+c,import.meta.url).href});s.classList.add("color-key");let o;function h({equipped:c}){if(o===c)return;o=c;let l=Un.find(f=>f.id===c);r.dataset.shell=l.key,s.setAttribute("aria-description","現在は"+l.name),e()}return h(i.state()),i.subscribe(h),{close:a,watchBalance(c){return c(i.state().balance),i.subscribe(({balance:l})=>c(l))},color:c=>sr(c)??io(o,c),enable(c){s.hidden=!c}}}var _o=`.hand-lcd,.hardware,.hand-badge,.hand-status{display:none}
dialog.device.playing{background:#f4f5f7;isolation:isolate;font-family:var(--seed);color:#234460;overscroll-behavior:none}
dialog.device.playing::backdrop{background:transparent}
.playing [hidden]{display:none!important}
.playing .close{width:44px;height:44px;z-index:12;top:calc(max(14px,env(safe-area-inset-top)) + 2px);right:max(16px,env(safe-area-inset-right));background:#f8fafdde;box-shadow:inset 1px 1px 1px white,0 3px 13px #29456728,0 1px 1px #2c39532e;border-radius:50%;backdrop-filter:blur(8px);color:#284962}
.playing .close svg{height:23px;width:23px}
body.product dialog.device.playing .turn{width:min(205vw,98dvh);position:relative;isolation:isolate;container-type:inline-size;mix-blend-mode:multiply;touch-action:none;cursor:default;flex:none}
@media(max-aspect-ratio: 7/10){
 body.product dialog.device.playing .turn{width:min(205vw,115dvh);top:clamp(-8dvh,49dvh - 98vw,0px)}
}
.playing .turn:before{content:"";position:absolute;inset:15% 15% 1%;border-radius:50%;background:#384e7519;filter:blur(3.5cqw);transform:translate(2cqw,1cqw);z-index:-1}
.playing .turn>canvas{mix-blend-mode:multiply}
.playing .turn>.room{z-index:1;pointer-events:none;mix-blend-mode:normal}
.playing .turn>.room .voice{font:700 clamp(27px,3.9cqw,38px)/1.36 var(--seed);padding:10px 24px;border-radius:38px;box-shadow:0 4px 13px #78307124,0 0 0 3px var(--speaker)}
.playing .turn:has(.lcd-menu.shown) .voice{visibility:hidden}
.playing .turn>.room .voice:after{width:19px;height:19px;border-width:0 3px 3px 0}
.playing .turn.busy :is(.hand-lcd,.hardware){visibility:hidden}
.playing .turn.busy:after{content:"端末を準備しています";font:700 14px var(--seed);position:absolute;inset:46% 0 auto;text-align:center;color:#374f69}
.playing .hand-lcd{display:block;position:absolute;left:31.3333%;top:40.7333%;width:37.3333%;height:32.2667%;border-radius:5.8%/6.7%;z-index:3;overflow:hidden;touch-action:none}
.touch-room{width:100%;height:100%;cursor:grab;touch-action:none}
.touch-room:active{cursor:grabbing}
/* Bare LCD glyphs. Keep the touch area larger than the artwork. */
.lcd-menu{position:absolute;inset:0;opacity:0;transition:opacity .18s;pointer-events:none;
 display:flex;align-items:flex-end;justify-content:center;--glyph:clamp(17px,2.81cqw,22px)}
.lcd-menu.shown{opacity:1}
.lcd-title{position:absolute;top:1.6%;width:100%;text-align:center;color:#193e59;
 font:700 clamp(10px,1.54cqw,12px)/1.35 var(--seed);letter-spacing:.055em}
.lcd-choice{position:relative;display:grid;place-items:center;flex:0 0 clamp(44px,18.48%,54px);
 height:44px;padding:0;background:none;color:#1a3f56}
/* Below 220px the transparent edge targets extend onto the bezel.
   Pull the ink inwards by the difference between the touch and visual pitch. */
.playing .hand-lcd:has(.lcd-menu.shown){overflow:visible}
.lcd-menu{--inset:max(0px,44px - 7.46667cqw)}
.lcd-choice:nth-of-type(1){--shift:calc(2 * var(--inset))}
.lcd-choice:nth-of-type(2){--shift:var(--inset)}
.lcd-choice:nth-of-type(4){--shift:calc(-1 * var(--inset))}
.lcd-choice:nth-of-type(5){--shift:calc(-2 * var(--inset))}
.lcd-choice svg,.lcd-choice::after{translate:var(--shift,0) 0}
.lcd-menu.shown .lcd-choice{pointer-events:auto}
.lcd-choice svg{position:absolute;bottom:calc(2.64cqw - var(--glyph)/2);width:var(--glyph);height:var(--glyph);fill:currentColor;stroke:none}
.lcd-choice[aria-pressed=false] path:last-child,.lcd-choice[aria-pressed=true] path:first-child{display:none}
.lcd-choice[aria-pressed=true]{color:#133d59}
.lcd-choice[aria-pressed=true]::after{content:"";position:absolute;bottom:.72cqw;width:13px;height:2.5px;background:#dd2a64}
.playing .hardware{display:block;position:absolute;inset:0;pointer-events:none;z-index:4}
.cap-key{position:absolute;pointer-events:auto;top:83.4%;left:40.03333%;width:max(7.8%,44px);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;touch-action:none;user-select:none;-webkit-user-select:none}
.cap-key:nth-child(2){left:50%;top:85.66667%}
.cap-key:nth-child(3){left:59.96667%}
.cap-key span{position:absolute;top:calc(50% + 5.65cqw);font:700 clamp(9px,1.4cqw,16px)/1.1 var(--seed);letter-spacing:.085em;color:#133c62;text-shadow:0 1px 2px #ffffffa3;pointer-events:auto}
.cap-key.down span{color:#53264c}
.playing:not(.exhibiting) .turn{animation:breathe-hand 5.6s ease-in-out infinite;animation-delay:.72s}
@keyframes breathe-hand{0%,100%{translate:0 0}50%{translate:0 -3px}}
.playing.exhibiting .turn{visibility:hidden;animation:none}
.playing .hand-badge{display:flex;gap:7px;background:#f6f8faef;box-shadow:var(--lift);border-radius:30px;font-weight:700;font-size:14px;min-height:44px;padding:12px 20px;flex:none}
.hand-badge svg{width:17px;height:17px}
.playing .hand-badge{position:absolute;z-index:5;top:max(16px,env(safe-area-inset-top));left:max(14px,env(safe-area-inset-left));box-shadow:0 2px 9px #25396420}
.hand-status:not(:empty){display:block;z-index:6;position:absolute;bottom:10%;background:#234563ef;color:white;border-radius:40px;padding:8px 15px;font-size:13px}
@media(prefers-reduced-motion:reduce){.playing *{transition:none!important;animation:none!important}}
/* The zoomed shell stays in the same page. Header, plate and tabs remain live. */
body.product:has(.in-hand):not(:has(dialog:modal)){overflow-x:clip;overflow-y:auto}
body.product .viewer{--case-width:clamp(164cqw,calc((100svh - 49cqw - 140px)/.655),204cqw);--case-height:calc(var(--case-width)*.655);padding-bottom:0;transition:padding-bottom .93s cubic-bezier(.4,0,.24,1)}
body.product .viewer.in-hand:not(.returning){padding-bottom:calc(var(--case-height) - 86.38498cqw);transition:padding-bottom 1.09s cubic-bezier(.42,0,.18,1)}
.in-hand .stage,.in-hand .inspect{visibility:hidden;pointer-events:none}
body.product .viewer dialog.device.playing{position:absolute;inset:0 auto auto 0;width:100%;height:var(--case-height);margin:0;overflow:visible;background:transparent;display:block;pointer-events:none;z-index:2}
body.product .viewer dialog.device.playing .turn{position:absolute;top:calc(var(--case-height) - var(--case-width)*.97);left:calc((100% - var(--case-width))*.5);width:var(--case-width);mix-blend-mode:multiply}
body.product .viewer .playing :is(.close,.hand-lcd,.hand-badge){pointer-events:auto}
body.product .viewer .playing .close{top:10px;right:12px;width:40px;height:40px;background:#fafcffed}
body.product .viewer .hand-badge{top:10px;left:12px;min-height:40px}
body.product .viewer .hand-status{left:50%;transform:translateX(-50%);white-space:nowrap}
body.product .viewer .playing .turn{animation-delay:1.09s}
body.product .viewer .playing .turn:has(.down){animation-play-state:paused}
body.product .viewer .playing .cap-key{--cap-stroke:0;overflow:visible;box-shadow:none;background:transparent}
body.product .viewer .cap-key>i{position:absolute;border-radius:50%;width:5.38cqw;height:5.38cqw;left:50%;top:50%;transform:translate(-50%,-50%) translateY(calc(var(--cap-stroke,0)*.22cqw)) scale(calc(1 - var(--cap-stroke,0)*.035));background:transparent;box-shadow:inset var(--shade-x,.1cqw) var(--shade-y,.35cqw) .87cqw #28092f9e,inset -.08cqw -.15cqw .4cqw #5719516b;opacity:var(--cap-stroke,0);transition:none;pointer-events:none}
body.product .viewer .cap-key span{top:calc(50% + 5.38cqw);font-size:clamp(9px,1.6cqw,15px);text-shadow:0 1px 3px #fff;pointer-events:none}
body.product .viewer .cap-key.down span{color:#133c62}
/* Keep the wall's horizontal clip during zoom. The 164–204cqw turntable
   must not enlarge the page, but the shell can still rise above the viewer. */
body.product:has(.in-hand) header{z-index:5}
body.product .viewer.in-hand .playing .turn:before{inset:30% 21% 2%;filter:blur(2cqw)}
body.product .viewer .playing.exhibiting .turn{visibility:hidden}
@media(prefers-reduced-motion:reduce){body.product .viewer,body.product .viewer.in-hand:not(.returning){transition:none}}
/* Back the small legends with white ink over the guests' shell prints. */
body.product .viewer .playing.guest .cap-key span{paint-order:stroke fill;-webkit-text-stroke:.22cqw #fffefaed}

/* Motion belongs to the mesh. Only the LCD overlays, key hit targets and
   contact shadow follow its projection. Keep the zoom and wall untouched. */
.playing .turn[data-lean]>.room{translate:var(--lean-offset);rotate:var(--lean-roll)}
.playing .turn[data-lean]>.hand-lcd{transform:var(--lean-screen)}
.playing .turn[data-lean]>.hardware{transform-origin:50% 57.666667%;transform:var(--lean-keys)}
.playing .turn[data-lean]:before{translate:var(--lean-shade);rotate:var(--lean-roll)}
`;var Lt=(r,e,t)=>"M"+(r-t)+" "+e+"a"+t+" "+t+" 0 1 0 "+2*t+" 0a"+t+" "+t+" 0 1 0 "+-2*t+" 0Z",Qt=(r,e,t,n,i)=>"M"+(r+i)+" "+e+"h"+(t-2*i)+"q"+i+" 0 "+i+" "+i+"v"+(n-2*i)+"q0 "+i+" "+-i+" "+i+"h"+(2*i-t)+"q"+-i+" 0 "+-i+" "+-i+"v"+(2*i-n)+"q0 "+-i+" "+i+" "+-i+"Z",wo=Object.fromEntries(Object.entries(ii).map(([r,e])=>[r,e.line]));Object.assign(wo,{mail:Qt(2,4.5,20,15,3.6)+"M2.7 6.6 10.1 12Q12 13.4 13.9 12L21.3 6.6",home:"M3 11Q3 9 5 7.6L10 3.7Q12 2 14 3.7L19 7.6Q21 9 21 11V18Q21 21 18 21H15V16A3 3 0 0 0 9 16V21H6Q3 21 3 18Z",heart:"M12 21C10 19 2 14 2 8.8C2 3 8 1.3 12 6.4C16 1.3 22 3 22 8.8C22 14 14 19 12 21Z",device:"M12 4C7 4 3.8 11 3.8 15.1C3.8 24.5 20.2 24.5 20.2 15.1C20.2 11 17 4 12 4ZM13 4Q13.7 2 16 2"+Qt(8,9,8,6,1.6)+"M9 18h.1m2.9 0h.1m2.9 0h.1",settings:"M2.5 7H6m6 0h9.5M2.5 17H12m6 0h3.5"+Lt(9,7,3)+Lt(15,17,3),people:Lt(8.5,7.5,4)+"M2 21Q2 14 8.5 14T15 21M16 4a3.6 3.6 0 0 1 0 7.2M17.5 14.3Q22 15 22 20",room:"M10 3Q12 2 14 3L20 6Q22 7 22 9V15Q22 17 20 18L14 21Q12 22 10 21L4 18Q2 17 2 15V9Q2 7 4 6ZM2.6 7.4 12 12.2 21.4 7.4M12 12.2V21",bell:"M12 3Q18.5 3 18.5 10C18.5 14 23.5 17.8 18 17.8H6C.5 17.8 5.5 14 5.5 10Q5.5 3 12 3ZM10 21Q12 22.8 14 21",sharing:"M7 10V7a5 5 0 0 1 10 0V10"+Qt(4,10,16,11,3)+"M12 14v2.5",reply:"M3 11 10 4V8C17 8 21 12 21 20Q17 14 10 14V18Z",edit:"M3 20 4 16 16 4C19 1 23 5 20 8L8 20 4 21Q2.8 21.2 3 20ZM14 6 18 10",photo:Qt(2,4,20,16,3)+"M2 16 7 11Q8 10 9 11L13 15 15 13Q16 12 17 13L22 17M15 8h.2",pin:"M12 22C10 20 4.5 15.5 4.5 10A7.5 7.5 0 1 1 19.5 10C19.5 15.5 14 20 12 22Z"+Lt(12,10,2.7),train:Qt(4,2.6,16,16.4,5)+"M4 11H20M9 6h6M8 15h.1M16 15h.1M8 19l-2 3M16 19l2 3",cat:"M2 13 5 4Q6 1 8 4L11 8H13L16 4Q18 1 19 4L22 13Q24 21 12 21T2 13ZM7.4 13v1.3m9.2-1.3v1.3M10 17q1 1 2 0 1 1 2 0"});var rh={mail:Qt(2,5,20,14,1)+"M2.65 5.8 11.3 12.55Q12 13.1 12.7 12.55L21.35 5.8",home:"M1.5 11.1 12 2.7 22.5 11.1M4.4 8.8V21H10V14H14V21H19.6V8.8",date:Qt(3,4.5,18,16.5,1.4)+"M7.7 1.7V7M16.3 1.7V7M3 9.7H21M6.6 13.6H9M10.8 13.6H13.2M15 13.6H17.4M6.6 17.3H9M10.8 17.3H13.2",heart:"M12 20.6 3.9 12.5A5.15 5.15 0 0 1 11.2 5.2L12 6 12.8 5.2A5.15 5.15 0 0 1 20.1 12.5Z",device:"M12 4.4C7.8 4.4 3.7 11.1 3.7 15.1C3.7 24.3 20.3 24.3 20.3 15.1C20.3 11.1 16.2 4.4 12 4.4ZM13.5 4.6Q14.3 2.9 16.2 2.2"+Qt(7.8,9.4,8.4,5.4,.7)+"M8 17.9h1.8m1.3 0h1.8m1.3 0H16",room:"M2.5 7.5 12 2.7 21.5 7.5V16.6L12 21.4 2.5 16.6ZM2.5 7.5 12 12.3 21.5 7.5M12 12.3V21.4M12 2.7V7.7",settings:"M2 7H6.4M11.6 7H22M2 17H12.4M17.6 17H22"+Lt(9,7,2.6)+Lt(15,17,2.6),cat:"M2.2 14 5.3 3H6.7L10 8H14L17.3 3H18.7L21.8 14Q22 17 19 19Q16.6 20.7 12 20.7T5 19Q2 17 2.2 14ZM7.6 12.4v3.1m8.8-3.1v3.1M10 16.5Q11 18 12 16.5Q13 18 14 16.5",people:Lt(8,7.5,3.6)+"M2 21V19A5 5 0 0 1 7 14H9A5 5 0 0 1 14 19V21ZM15 4A3.6 3.6 0 0 1 15 11.2M16 14H17Q22 14 22 19V21H17",user:Lt(12,7.4,4.2)+"M4.5 21V19Q4.5 14.2 12 14.2Q19.5 14.2 19.5 19V21Z",pin:"M12 22 6.2 14A7.2 7.2 0 1 1 17.8 14Z"+Lt(12,9.65,2.65),train:Qt(4,2.5,16,16,3)+"M4 6.5H20M4 12H20M12 6.5V12M7 15.3H9.3M14.7 15.3H17M8 18.5 5 22M16 18.5 19 22",wallet:"M20 7V3.5H4.75A1.75 1.75 0 0 0 3 5.25V19Q3 20.5 4.5 20.5H21V7H4.75A1.75 1.75 0 0 1 3 5.25M21 11H17A2.75 2.75 0 0 0 17 16.5H21",ticket:"M2 5H22V9.5A2.5 2.5 0 0 0 22 14.5V19H2V14.5A2.5 2.5 0 0 0 2 9.5ZM14.5 5V8M14.5 10.5V13.5M14.5 16V19",bell:"M12 1.6V4M3 17.5 5.8 14.7V10.2a6.2 6.2 0 0 1 12.4 0V14.7L21 17.5ZM9.5 20A2.56 2.56 0 0 0 14.5 20",sharing:Qt(4.3,10,15.4,11,1)+"M7.4 10V7A4.6 4.6 0 1 1 16.6 7V10M12 13.5V17.5",photo:Qt(2,4.5,20,15,1.3)+"M2 17 8 11 13.4 16.4 16.7 13.1 22 18.4"+Lt(15.4,9,1.1),book:"M2 4H8.5Q11 4 12 6Q13 4 15.5 4H22V19H15.5Q13 19 12 21Q11 19 8.5 19H2ZM12 6V21",chat:"M2 3H16V13H9L5 16.5V13H2ZM10 16V18H16L20 21.5V18H22V8H19",reply:"M2 11.5 10 4.5V8.2H12.5Q21 8.2 21 17V19.6Q17.7 14.8 12.5 14.8H10V18.5Z",edit:"M3 21V16.6L16.7 2.9Q17.3 2.3 17.9 2.9L21.1 6.1Q21.7 6.7 21.1 7.3L7.4 21ZM14.2 5.4 18.6 9.8M3 16.6 7.4 21",zoom:Lt(10,10,7.35)+"M15.2 15.2 21.8 21.8M6.1 10H13.9M10 6.1V13.9",trash:"M2 6.5H22M8.5 6.5V3H15.5V6.5M5 6.5 6 21H18L19 6.5M10 10V17.5M14 10V17.5",eye:"M2 12Q6.2 4.8 12 4.8T22 12Q17.8 19.2 12 19.2T2 12Z"+Lt(12,12,3.4),external:"M12 4H3.5V20.5H20V12M14 3H21V10M21 3 10.5 13.5",check:"M3.5 12 9.4 17.9 20.5 6.8",plus:"M12 3.5V20.5M3.5 12H20.5",minus:"M3.5 12H20.5",cross:"M5 5 19 19M5 19 19 5",back:"M15.7 4.5 8.2 12 15.7 19.5",next:"M8.3 4.5 15.8 12 8.3 19.5",stack:"M2 7.6 12 2.6 22 7.6 12 12.6ZM2 12 12 17 22 12M2 16.4 12 21.4 22 16.4",clock:Lt(12,12,9.2)+"M12 5.8V12L16.8 14.8"},Pt=(r,e,t,n,i)=>"M"+(r+i)+" "+e+"h"+(t-2*i)+"l"+i+" "+i+"v"+(n-2*i)+"l-"+i+" "+i+"h"+(2*i-t)+"l-"+i+" -"+i+"v"+(2*i-n)+"Z",sh={mail:Pt(2,5,20,14,1)+"M3 6 10 12H14L21 6",home:"M2 11 11 3H13L22 11M5 9V21H10V15H14V21H19V9",date:Pt(3,5,18,16,2)+"M8 2V7M16 2V7M3 10H21M7 14H9M11 14H13M15 14H17M7 17.5H9M11 17.5H13M15 17.5H17",heart:"M12 21 2 11V7L5 4H9L12 7 15 4H19L22 7V11Z",device:"M10 5H14L17 8 20 14V18L17 21H7L4 18V14L7 8ZM13 5 16 2H18M8 10H16V15H8ZM8 18H10M11 18H13M14 18H16",room:"M2 8 11 3H13L22 8V16L13 21H11L2 16ZM2 8 11 13H13L22 8M12 13V21M12 3V8",settings:"M2 7H6M12 7H22M2 17H12M18 17H22"+Pt(6,4,6,6,2)+Pt(12,14,6,6,2),cat:"M2 13 5 3H7L10 8H14L17 3H19L22 13V17L18 21H6L2 17ZM7 12V15M17 12V15M10 16V17H14V16",people:Pt(5,4,7,7,2)+"M2 21V18L6 14H11L15 18V21ZM15 4H18L20 6V9L18 11H15M16 14H18L22 18V21H18",user:Pt(8,3,8,8,2.5)+"M4 21V18L8 14H16L20 18V21Z",pin:"M12 22 5 13V7L9 3H15L19 7V13Z"+Pt(9.5,7.5,5,5,1),train:Pt(4,3,16,16,3)+"M4 11H20M8 7H16M7 15H9M15 15H17M8 19 5 22M16 19 19 22",wallet:"M19 7V3H5L3 5V19L5 21H21V7H5L3 5M21 11H16L14 13V15L16 17H21",ticket:"M2 5H22V9L20 11V13L22 15V19H2V15L4 13V11L2 9ZM14 5V8M14 11V13M14 16V19",bell:"M12 2V5M3 18V17L6 14V9L10 5H14L18 9V14L21 17V18ZM10 21H14",sharing:Pt(4,10,16,11,2)+"M7 10V6L10 3H14L17 6V10M12 14V18",photo:Pt(2,4,20,16,2)+"M2 17 8 11 13 16 16 13 22 19M14 9H17",book:"M2 4H9L12 6 15 4H22V19H15L12 21 9 19H2ZM12 6V21",chat:"M2 5 4 3H14L16 5V11L14 13H8L4 17V13H2ZM10 16 12 18H16L20 22V18H22V10L20 8H19",reply:"M2 11 10 4V8H15L19 10 22 15V20L17 16 14 15H10V19Z",edit:"M3 21V16L16 3H18L21 6V8L8 21ZM14 5 19 10",zoom:Pt(3,3,14,14,4)+"M15 15 22 22M6 10H14M10 6V14",trash:"M2 6H22M8 6V3H16V6M5 6V19L7 21H17L19 19V6M10 10V17M14 10V17",eye:"M2 12 9 5H15L22 12 15 19H9Z"+Pt(9,9,6,6,2),external:"M12 5H5L3 7V19L5 21H18L20 19V12M14 3H21V10M21 3 10 14",check:"M3 12 9 18 21 6",plus:"M12 3V21M3 12H21",minus:"M3 12H21",cross:"M5 5 19 19M5 19 19 5",back:"M16 5H14L7 12 14 19H16",next:"M8 5H10L17 12 10 19H8",stack:"M2 8 10 3H14L22 8 14 13H10ZM2 12 10 17H14L22 12M2 16 10 21H14L22 16",clock:Pt(3,3,18,18,5)+"M12 6V12L16 16"},So={a:wo,b:rh,c:sh};for(let r of Object.values(So))r.like=r.heart;var w1=Object.keys(ii);function ah(r,e){if(e==="lcd")return'<path d="'+ii[r][24]+'" fill="currentColor" stroke="none"/>';let t=So[e];if(!t?.[r])throw Error("Missing "+e+"/"+r);let n={a:1.7,b:1.85,c:2}[e];return'<path fill="'+(r==="like"?"currentColor":"none")+'" stroke="currentColor" stroke-width="'+n+'" stroke-linecap="'+(e==="a"?"round":"butt")+'" stroke-linejoin="round" d="'+t[r]+'"/>'}function Eo(r,e,t=24){return'<svg viewBox="0 0 24 24" width="'+t+'" height="'+t+'" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+ah(r,e)+"</svg>"}var To=`/* Project about the same LCD centre as the handheld (40.7333% + 32.2667% / 2). */
body.product .viewer .playing[data-communicating] .turn{
 animation-play-state:paused;transform-origin:50% 56.8667%;pointer-events:none
}
.playing[data-communicating] .turn>*{pointer-events:none!important}
.playing[data-communicating] .turn>.voice,.playing[data-communicating] .voice{visibility:hidden}
.playing[data-communicating]>.turn{z-index:2}
.playing[data-communicating]>.close,.playing[data-communicating]>.hand-badge{z-index:8}
.lcd-departure{position:absolute;inset:-100px 0 -12px;z-index:1;pointer-events:none;overflow:hidden;mask-image:linear-gradient(#000 calc(100% - 85px),transparent 100%);mask-size:100% calc(100% + 96px);mask-repeat:no-repeat;isolation:isolate}
.lcd-departure .hand-lcd .lcd-grid{display:grid;place-content:center;position:absolute;inset:0;background:radial-gradient(#2953700e .6px,transparent .9px) 0 0/3px 3px,#f4f6f8;box-shadow:inset 0 2px 9px #16365526}
.lcd-departure .turn:before{display:none}
.playing[data-communicating]>.turn>canvas{filter:drop-shadow(8px 15px 12px #18345222) drop-shadow(26px 36px 24px #1f365722)}
.playing[data-communicating]>.turn{animation:none!important}

.lcd-source{position:absolute;inset:100px 0 12px}
`;var Ao="cubic-bezier(.42,0,.18,1)",_s=870,ur=_s+1090,bs=r=>Nn.find(e=>e.id===r&&e.id!==0&&!e.owner&&!e.invited&&Ei(e)),Ho=r=>r.focus({preventScroll:!0});function Co({detail:r,body:e,panel:t,pad:n,badge:i,reduced:s,change:a,ready:o}){let h=document.createElement("style");h.textContent=To,document.head.append(h);let c=t.querySelector(".lcd-picker"),l,f=!1,d,u,m=[],p=(M,_,S)=>{let x=M.animate(_,{duration:S,fill:"both",id:"communication"});return m.push(x),x};function y(){f=!1,cancelAnimationFrame(d);for(let M of m)M.onfinish=null,M.cancel();m.length=0,u?.remove(),u=null,r.removeAttribute("data-communicating"),i.removeAttribute("aria-label"),e.inert=!1}function g(){y(),l=null}function A(){if(!l)return;let{restore:M}=l;g(),a(0),c.hidden=!1,n.inert=!0,M(),s||e.animate([{opacity:.45},{opacity:1}],{duration:180,easing:"ease-out"})}function v(){let M=document.createElement("div"),_=document.createElement("div");M.className="lcd-departure",_.className="lcd-source",M.inert=!0,M.setAttribute("aria-hidden","true");let S=e.cloneNode(!0),x=e.querySelectorAll("canvas");S.querySelectorAll("[id]").forEach(w=>w.removeAttribute("id")),S.querySelectorAll("canvas").forEach((w,H)=>{w.getContext("2d").drawImage(x[H],0,0)});let C=document.createElement("div");return C.className="lcd-grid",S.querySelector(".hand-lcd").append(C),_.append(S),M.append(_),r.append(M),u=M,{source:S,grid:C}}function E(M){if(M===l){if(!bs(M.demoId)){A();return}y(),a(M.demoId),Ho(e)}}function I(M){if(l!==M)return;if(!bs(M.demoId)){A();return}if(s){c.hidden=!0,n.inert=!1,E(M);return}let{source:_,grid:S}=v();c.hidden=!0,n.inert=!1,a(M.demoId),r.setAttribute("data-communicating",""),i.lastChild.textContent=" 取り消す",i.setAttribute("aria-label","通信を取り消す"),Ho(i);let x=r.clientHeight/e.offsetWidth,C=Math.min(.48,x*.658),w=Math.max(1.86,x/.239);p(u,[{maskPosition:"0px 0px"},{maskPosition:"0px -96px"}],200),p(_.querySelector(":scope > canvas"),[{opacity:1},{opacity:0}],465),p(_.querySelector(".hardware"),[{opacity:1},{opacity:0}],185),p(_,[{transform:"scale(1)",easing:Ao},{transform:"scale("+w+")"}],845),p(S,[{opacity:0},{opacity:1}],235),p(u,[{opacity:1},{opacity:1,offset:.54},{opacity:0}],_s);let H=p(e,[{transform:"scale(.19)",opacity:0},{transform:"scale(.19)",opacity:0,offset:175/ur,easing:"cubic-bezier(.33,.04,.16,1)"},{transform:"scale(.305)",opacity:1,offset:432/ur,easing:"cubic-bezier(.22,.68,.18,1)"},{transform:"scale("+C+")",opacity:1,offset:_s/ur,easing:Ao},{transform:"scale(1)",opacity:1}],ur);H.onfinish=()=>E(M)}function b(M){if(l||M.panel!==t||!bs(M.demoId)||!c||c.hidden||c.dataset.key!=="people"||!r.open){M.restore();return}l=M,f=!0,e.inert=!0;let _=()=>{if(M===l){if(!o()){d=requestAnimationFrame(_);return}I(M)}};s?_():d=requestAnimationFrame(_)}let T;return c.addEventListener("pointerdown",M=>{M.isPrimary&&c.dataset.key==="people"&&(T={id:M.pointerId,x:M.clientX,y:M.clientY,button:M.target.closest("button")})}),c.addEventListener("pointermove",M=>{T?.id===M.pointerId&&Math.hypot(T.x-M.clientX,T.y-M.clientY)>8&&(T=null)}),c.addEventListener("pointercancel",()=>T=null),c.addEventListener("click",M=>{if(c.dataset.key!=="people")return;let _=T;T=null,(M.pointerType||M.detail)&&_?.button!==M.target.closest("button")&&(M.preventDefault(),M.stopImmediatePropagation())},!0),document.addEventListener("visibilitychange",()=>{document.hidden&&f&&A()}),{open:b,stop:g,back:A,get busy(){return f}}}var Ro=r=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+ii[r][24]+'"/></svg>',Fn=[["mail","お手紙"],["book","本棚"],["heart","ふれあい"],["people","通信"],["wallet","おさいふ"]],ch=["SELECT","ENTER","BACK"];function ws({detail:r,canvas:e,large:t,room:n,stage:i,reduced:s,paint:a,tap:o,hello:h,turn:c,face:l}){let f=document.createElement("style");f.textContent=_o,document.head.append(f);let d=r.querySelector(".turn"),u=r.querySelector(".close"),m=(R,Y,ne,Ee="")=>{let Te=document.createElement(Y);return Te.className=ne,Te.innerHTML=Ee,R.append(Te),Te},p=m(d,"div","hand-lcd"),y=m(p,"button","touch-room");y.setAttribute("aria-label","液晶をタップでメニュー、ドラッグで部屋を回転");let g=m(p,"div","lcd-menu"),A=m(g,"span","lcd-title");A.setAttribute("aria-live","polite");let v=Fn.map(([R,Y],ne)=>{let Ee=m(g,"button","lcd-choice",ir(R));return Ee.dataset.item=R,Ee.setAttribute("aria-label",Y),Ee.onclick=()=>{_&&!x&&!w&&ze.menu(),M=ne,fe()},Ee}),E=m(d,"div","hardware"),I=ch.map((R,Y)=>{let ne=m(E,"button","cap-key",'<i aria-hidden="true"></i><span>'+R+"</span>");return ne.setAttribute("aria-label",R+"　"+["選択","決定","戻る"][Y]),ne}),b=m(r,"button","hand-badge"),T=m(r,"span","hand-status");T.setAttribute("role","status");let M=0,_=!1,S=-1,x=0,C=!1,w=!1,H,z,q,k=0,F,L,X,J,P=i.parentElement,Q=bo({viewport:P,paint:a,reduced:s}),ce=Oa(p,Q.watchBalance,Ro,()=>we(M)),Z=za({panel:p,pixel:Ro,body:d,back:()=>we(M),proceed:()=>fe(!0)}),te=r.getAttribute("aria-label");function ie(R){T.textContent=R,clearTimeout(J),J=setTimeout(()=>{T.textContent=""},1800)}function ae(){Z.close(),ce.close(),y.inert=!1,clearTimeout(H),C=!1,g.classList.remove("shown"),g.inert=!0,g.setAttribute("aria-hidden","true")}function we(R=0){!_||x||w||((ce.visible||Z.visible)&&(Z.close(),ce.close(),y.inert=!1,d.focus({preventScroll:!0})),M=R,C=!0,g.inert=!1,g.setAttribute("aria-hidden","false"),g.classList.add("shown"),A.textContent=Fn[R][1],v.forEach((Y,ne)=>Y.setAttribute("aria-pressed",String(ne===R))),clearTimeout(H),H=setTimeout(()=>{g.contains(document.activeElement)||ae()},4100))}g.addEventListener("focusout",()=>{C&&we(M)});let ge=0;function ye(){ge&&c(-ge),ge=0}let Ze=Co({detail:r,body:d,panel:p,pad:y,badge:b,reduced:s,change:se,ready:()=>S<0&&!d.hasAttribute("data-lean")});Dn.people=Ze.open;function se(R){let Y=Nn.find(Ee=>Ee.id===R);if(R&&!Y)return;let ne=Y?.name??"Nebula";ye(),x=R,F=null,r.classList.toggle("guest",R!==0),b.innerHTML=Eo("back","a",18)+ne+"の端末　・　閲覧中",b.hidden=!R,r.setAttribute("aria-label",ne+"の端末"),y.setAttribute("aria-label",R?"閲覧のみ、ドラッグで部屋を回転":"液晶をタップでメニュー、ドラッグで部屋を回転"),a()}b.onclick=R=>{R.isTrusted&&(x||Ze.busy)&&ze.menu(),Ze.back()},document.querySelector("#family nav")?.addEventListener("click",R=>{(x||Ze.busy||Z.visible)&&R.target.closest("button")&&Ce()});function he(R,Y){return!_||x||w||(ae(),M=R,!Z.open(Fn[R],Y))?!1:(Z.visible&&(clearTimeout(X),F=null,y.inert=!0),!0)}function fe(R=!1){if(!(!_||x||w)){if(!R&&M<4){if(he(M))return}else ae();if(M===0){let Y=document.querySelectorAll("#family nav button")[1];Y&&Ce(()=>{Y.click(),document.querySelector("#family").scrollIntoView({behavior:s?"instant":"smooth",block:"start"})})}else if(M===1){let Y=document.querySelector(".read-shelf");Y&&Y.click()}else M===2?(h(),ze.hello()):Fn[M][0]==="people"?he(3):Fn[M][0]==="wallet"&&(clearTimeout(X),F=null,y.inert=!0,ce.open(),d.focus({preventScroll:!0}))}}function Me(R){let Y={receive:0,read:1,check:3}[R];return Y===void 0||x||Z.visible||ce.visible?!1:(M=Y,fe(!0),!0)}function Ne(R){if(!(!_||w)){if(clearTimeout(X),Ze.busy){R===2&&Ze.back();return}if(x){R===2?Ze.back():ie("閲覧のみ　・　BACKで端末選択へ");return}if(Z.visible){Z.action(R);return}if(ce.visible){we(R===0?(M+1)%Fn.length:M);return}if(R===2){C?ae():Ce();return}if(R===0){we(C?(M+1)%Fn.length:0);return}C?fe():we()}}let Be=null,O=null,Se=0,U=0,j=0,be=0,Re=0,De=()=>S<0?-1:[S,Se,U,j,!s];function Ie(R){Se=R,S>=0&&I[S].style.setProperty("--cap-stroke",Math.max(0,R)),a()}function N(R,Y,ne){cancelAnimationFrame(Re);let Ee=performance.now(),Te=Se;if(s){Ie(R),ne?.();return}function Fe(ve){let D=Math.max(0,Math.min(1,(ve-Ee)/Y)),G=R?1-(1-D)**3*(1+1.4*D):1-Math.exp(-6.7*D)*(Math.cos(8.25*D)+6.7/8.25*Math.sin(8.25*D));Ie(D===1?R:Te+(R-Te)*G),D<1?Re=requestAnimationFrame(Fe):ne?.()}Re=requestAnimationFrame(Fe)}let B;function V(R,Y){return Y.clientX>=R.left&&Y.clientX<=R.right&&Y.clientY>=R.top&&Y.clientY<=R.bottom}function re(R,Y){let{r:ne,radius:Ee}=B,Te=Y?(Y.clientX-ne.left-ne.width/2)/Ee:0,Fe=Y?(Y.clientY-ne.top-ne.height/2)/Ee:0,ve=Math.max(1,Math.hypot(Te,Fe));U=Te/ve,j=Fe/ve,R.style.setProperty("--shade-x",U*.25+.1+"cqw"),R.style.setProperty("--shade-y",j*.22+.35+"cqw")}function K(R,Y){!_||w||(clearTimeout(z),clearTimeout(X),S!==R&&(S>=0&&I[S].style.removeProperty("--cap-stroke"),Se=0),clearTimeout(H),S=R,be=performance.now(),B={r:I[R].getBoundingClientRect(),radius:d.offsetWidth*.026},re(I[R],Y),ze.begin(R,U,j),I.forEach((ne,Ee)=>ne.classList.toggle("down",R===Ee)),s||navigator.vibrate?.(8),Ie(Math.max(.14,Se)),N(1,120))}function ue(R=!1){if(R&&ze.cancel(),Be=null,O=null,B=null,clearTimeout(z),S<0)return;let Y=()=>{I[S]?.style.removeProperty("--cap-stroke"),S=-1,Se=0,a()};if(I.forEach(Ee=>Ee.classList.remove("down")),R){cancelAnimationFrame(Re),Y();return}let ne=s?0:Math.max(0,96-(performance.now()-be));ne?z=setTimeout(()=>N(0,320,Y),ne):N(0,320,Y)}function W(R,Y){ze.end(Y,s),ue(),Y?Ne(R):C&&we(M)}function ee(){(Be!==null||O!==null||S>=0)&&ue(!0),F=null,C&&we(M)}I.forEach((R,Y)=>{R.onpointerdown=ne=>{!ne.isPrimary||ne.button!==0||Be!==null||O!==null||F||w||(ne.preventDefault(),Be=ne.pointerId,R.setPointerCapture(Be),K(Y,ne))},R.onpointermove=ne=>{S!==Y||Be!==ne.pointerId||!V(B.r,ne)||(re(R,ne),a())},R.onpointerup=ne=>{S!==Y||Be!==ne.pointerId||W(Y,V(B.r,ne)||V(R.getBoundingClientRect(),ne))},R.onlostpointercapture=R.onpointercancel=ne=>{Be===ne.pointerId&&ee()},R.oncontextmenu=ne=>ne.preventDefault(),R.onclick=ne=>{!ne.pointerType&&ne.detail===0&&Be===null&&O===null&&!F&&(K(Y),W(Y,!0))}}),window.addEventListener("blur",ee),document.addEventListener("visibilitychange",()=>{document.hidden&&ee()}),r.addEventListener("focusout",R=>{O!==null&&!r.contains(R.relatedTarget)&&ee()}),y.onpointerdown=R=>{!R.isPrimary||R.button!==0||Be!==null||O!==null||F||w||(clearTimeout(X),y.setPointerCapture(R.pointerId),F={id:R.pointerId,x:R.clientX,y:R.clientY,last:R.clientX,moved:!1})},y.onpointermove=R=>{if(F?.id===R.pointerId&&(Math.hypot(F.x-R.clientX,F.y-R.clientY)>6&&(F.moved=!0),F.moved)){let Y=(R.clientX-F.last)*Math.PI*2/y.clientWidth;x&&(ge+=Y),x||ae(),c(Y),F.last=R.clientX}},y.onpointerup=R=>{if(F?.id!==R.pointerId)return;let Y=F;if(F=null,!Y.moved){if(x){ie("左右にドラッグで部屋を回転");return}if(o(R)){Z.visible||ae();return}C?ae():we()}},y.onlostpointercapture=y.onpointercancel=R=>{F?.id===R.pointerId&&(F=null)},y.onclick=R=>{!R.pointerType&&R.detail===0&&Be===null&&O===null&&!F&&(x?ie("左右にドラッグで部屋を回転"):we())},r.addEventListener("keydown",R=>{if(!_||w||R.altKey||R.metaKey||R.ctrlKey)return;if(Ze.busy){R.key==="Backspace"&&(R.preventDefault(),R.repeat||Ze.back());return}if(x&&(R.key==="ArrowLeft"||R.key==="ArrowRight")){R.preventDefault();let ne=R.key==="ArrowLeft"?-.19:.19;ge+=ne,c(ne);return}let Y={ArrowLeft:0,ArrowRight:0,Backspace:2}[R.key];if(R.key==="Enter"||R.key===" ")if(I.includes(R.target))Y=I.indexOf(R.target);else if(R.target===d||R.target===y)Y=1;else return;Y!==void 0&&(R.preventDefault(),!(R.repeat||Be!==null||O!==null||F)&&(O=R.key,K(Y)))}),r.addEventListener("keyup",R=>{O!==R.key||S<0||(R.preventDefault(),W(S,!0))}),document.addEventListener("keydown",R=>{if(!(!_||R.key!=="Escape"||R.defaultPrevented||document.querySelector(":modal")||R.composedPath().some(Y=>Y.matches?.(":modal")))){if(R.repeat){R.preventDefault();return}R.preventDefault(),ee(),Ne(2)}});let oe="cubic-bezier(.42,0,.18,1)";function me(){let R=i.getBoundingClientRect(),Y=r.getBoundingClientRect(),ne=.95*R.height/d.offsetWidth,Ee=R.left+R.width/2-(Y.left+Y.width/2),Te=R.top+.475*R.height-(Y.top+d.offsetTop+d.offsetHeight/2),Fe=e.style.transform.match(/rotate\(([-.0-9]+)deg/);return"translate("+Ee+"px,"+Te+"px) rotate("+(Fe?.[1]||13)+"deg) scale("+ne+")"}function Ae(R){k=R,_=!0,w=!1,M=0,P.append(r),r.classList.add("playing"),r.setAttribute("aria-label","Nebulaの端末"),P.classList.add("in-hand"),i.inert=!0,r.show(),d.focus({preventScroll:!0}),u.hidden=!1,b.hidden=!0,ae(),L=me(),q=d.animate([{transform:L},{transform:"translate(0,0) rotate(0deg) scale(1)"}],{duration:s?0:1090,easing:oe}),X=setTimeout(()=>{!x&&!C&&we()},s?0:1100)}function Ce(R){if(w||!_)return;Ze.stop(),ae(),clearTimeout(X),(Be!==null||O!==null)&&ee(),w=!0,x&&(ye(),x=0,u.hidden=!1,b.hidden=!0,d.inert=!1,r.classList.remove("guest"),a());let Y=getComputedStyle(d).transform;q?.cancel(),P.classList.add("returning"),l(k,!0);let ne=d.animate([{transform:Y},{transform:me()}],{duration:s?0:930,easing:"cubic-bezier(.4,0,.24,1)",fill:"forwards"});ne.onfinish=()=>{w&&(ne.cancel(),r.close(),Ue(),R&&R())}}function Ue(){_&&(Ze.stop(),clearTimeout(X),clearTimeout(J),ae(),ue(!0),q?.cancel(),P.classList.remove("in-hand","returning"),i.inert=!1,document.body.append(r),ye(),y.setAttribute("aria-label","液晶をタップでメニュー、ドラッグで部屋を回転"),T.textContent="",w=_=!1,F=null,x=0,u.hidden=!1,b.hidden=!0,d.inert=!1,r.classList.remove("playing","guest"),r.setAttribute("aria-label",te),l(k),location.hash==="#play"&&history.replaceState(null,"","#device"))}u.hidden=!1,b.hidden=!0,ae();function He(R=x){return{visitor:R,createInteriors:Va,finish:sr(R)}}return{shells:Q,roomOptions:He,get active(){return _},get cap(){return De()},get visitor(){return x},open:Ae,exit:Ce,reset:Ue,object:Me}}function Io(r,e,t=!1){let n=[],i=Math.PI;function s(f,d){n.push([f-r/2,d-e/2])}function a(f,d,u,m){for(let p=0;p<=m;p++){let y=d+(u-d)*p/m;s(f+c*Math.cos(y),c+c*Math.sin(y))}}function o(f,d,u,m){let p=Math.max(1,Math.ceil(Math.hypot(f-u,d-m)/4));for(let y=1;y<p;y++)s(f+(u-f)*y/p,d+(m-d)*y/p)}let h=r/2,c=Math.min(e/2,r*.32);function l(f){let d=f?e:0,u=f?-1:1,m=(g,A)=>s(f?r-g:g,d-u*A);if(!t){if(f){o(r-c,e,c,e);return}let g=Math.min(27,(r-2*c)*.45);o(c,0,h-g,0);for(let A=0;A<=48;A++){let v=A/24-1;m(h+g*v,7.9*(1+Math.cos(i*v)))}o(h+g,0,r-c,0);return}let p=Math.max(3,2*Math.round(((r-2*c)/35-1)/2)+1),y=(r-2*c)/(2*p);for(let g=1;g<2*p;g++){let A=g%2===1,v=c+y*g,E=A?!f&&g===p?21:11:0,I=A?0:!f&&g===p+1?21:11,b=A?0:!f&&g===p-1?21:11,T=.33;for(let M=0;M<=9;M++){let _=M/9;m(v+T*y*(2*_-1),E+T*((I-E)*(1-_)**2+(b-E)*_*_))}}}return a(c,i/2,1.5*i,64),l(!1),a(r-c,-i/2,i/2,64),l(!0),n}var{sin:Vt,cos:Ai,PI:On,exp:lh,min:an,max:on,round:si}=Math,Zo=26,Hi={ice:[122,187,235],berry:[252,127,184],iris:[167,144,246],peach:[255,142,93]};var kt=r=>lh(-r*r);function fr(r,e,t,n,i){let s=r[0],a=r[1],o=e[0]-s,h=e[1]-a,c=t[0]-s,l=t[1]-a,f=o*l-c*h;if(f<1e-5)return;let d=Math.ceil(an(s,e[0],t[0])),u=on(s,e[0],t[0]),m=Math.ceil(an(a,e[1],t[1])),p=on(a,e[1],t[1]);for(let y=m;y<=p;y++)for(let g=d;g<=u;g++){let A=((g-s)*l-(y-a)*c)/f,v=(o*(y-a)-h*(g-s))/f;if(A<-1e-5||v<-1e-5||A+v>1.00001)continue;let E=4*(g+y*i);for(let I=0;I<3;I++)n[E+I]=r[I+2]*(1-A-v)+e[I+2]*A+t[I+2]*v;n[E+3]=255}}function hh(r,e,t,n,i){let s=Io(e,t,n),a=s.length,o=an(3,on(2,devicePixelRatio)),h=si((e+Zo*2)*o),c=si((t+Zo*2)*o);r.width!==h&&(r.width=h),r.height!==c&&(r.height=c);let l=r.getContext("2d"),f=l.createImageData(r.width,r.height),d=s.map(([b,T],M)=>{let[_,S]=s[(M+1)%a],x=Math.hypot(_-b,S-T);return[(S-T)/x,(b-_)/x]}),u=s.map(([b,T],M)=>{let[_,S]=d[(M+a-1)%a],[x,C]=d[M],w=Math.hypot(_+x,S+C);return{x:b,y:T,nx:(_+x)/w,ny:(S+C)/w}}),m=[];function p(b,T,M){m.push({z:T,ct:Ai(M),st:Vt(M),vertices:u.map(({x:_,y:S,nx:x,ny:C})=>({x:_-x*b,y:S-C*b,nx:x,ny:C,p:[0,0,0,0,0]}))})}if(i)for(let b=-6;b<=6;b++)p(0,b*2,On/2);else{for(let T=0;T<=6;T++){let M=T*On/12;p(2.45*(1-Vt(M)),-12+2.45*(1-Ai(M)),On-M)}for(let T=1;T<12;T++)p(0,(12-2.45)*(T/6-1),On/2);for(let T=6;T>=0;T--){let M=T*On/12;p(2.45*(1-Vt(M)),12-2.45*(1-Ai(M)),M)}}let y=new Path2D;s.forEach(([b,T])=>y.lineTo(b,T)),y.closePath();let g=r.width/2,A=r.height/2,v=u.map(({nx:b,ny:T})=>Math.atan2(T,b)*180/On),E=new Float32Array(a);function I(b,T,M,_,S,x,C,w){let H=f.data;H.fill(0);let z=(Math.atan2(-x,-S)-Math.atan2(.2912,.2382))*180/On;for(let F=0;F<a;F++)E[F]=(v[F]-z+720)%360;for(let F=0;F<m.length;F++){let{z:L,vertices:X}=m[F],J=360*((i?0:25)+F*(i?2:1));for(let P=0;P<a;P++){let{x:Q,y:ce,p:Z}=X[P];Z[0]=g+(b*Q+M*ce+S*L)*o,Z[1]=A+(T*Q+_*ce+x*L)*o;let te=E[P],ie=te|0,ae=te-ie,we=4*(J+ie),ge=4*(J+(ie+1)%360),ye=w[we]*(1-ae)+w[ge]*ae,Ze=w[we+2]*(1-ae)+w[ge+2]*ae,se=an(.85,on(0,Ze-ye)/115);for(let he=0;he<3;he++){let fe=w[we+he]*(1-ae)+w[ge+he]*ae;Z[he+2]=fe+7+se*(C[he]-Hi.ice[he])}}}for(let F of[!0,!1])for(let L=1;L<m.length;L++){let X=m[L-1].vertices,J=m[L].vertices;for(let P=0;P<a;P++){let Q=(P+1)%a,ce=X[P].p,Z=X[Q].p,te=J[P].p,ie=J[Q].p;fr(ce,F?te:Z,F?Z:te,H,r.width),fr(te,F?ie:Z,F?Z:ie,H,r.width)}}l.putImageData(f,0,0),l.save(),l.setTransform(b*o,T*o,M*o,_*o,g+S*o*12,A+x*o*12),l.globalCompositeOperation="destination-over";let q=l.createLinearGradient(-e*.47,-t*.26,e*.46,t*.32),k=C.map((F,L)=>si([222,230,241][L]+.075*(F-Hi.ice[L])));q.addColorStop(0,"rgba(242,245,249,.78)"),q.addColorStop(.61,"rgba("+k+",.82)"),q.addColorStop(1,"rgba(223,230,240,.76)"),l.fillStyle=q,l.fill(y),l.restore()}return function(T,M,_,S,x,C,w,H,z){if(z)return I(T,M,_,S,x,C,w,z);let q=f.data;q.fill(0);let k;for(let{z:X,ct:J,st:P,vertices:Q}of m){let ce=i?0:kt((X-6.4)/1.4)+kt((X+8)/1.3);for(let{x:Z,y:te,nx:ie,ny:ae,p:we}of Q){we[0]=g+(T*Z+_*te+x*X)*o,we[1]=A+(M*Z+S*te+C*X)*o;let ge=(T*ie+_*ae)*P+x*J,ye=(M*ie+S*ae)*P+C*J,Ze=4*(si(255.5+253*ge)+512*si(255.5+253*ye)),se=H?H[Ze+1]/255:.62,he=Z/e+.5+x*.28+X*.0018,fe=kt((he-.12)/.031)+kt((he-.72)/.062)+kt((he-.89)/.014),Me=kt((.73*ge-.68*ye-.27)/.05)+kt((ge+.55*ye+.92)/.046),Ne=an(1,.77*ce+.51*fe+.85*Me+on(0,se-.66)*2.8+.81*kt((J-.96)/.033)),Be=i?.97-.24*Vt(he*19+ae*3)+.11*X/12:.87-.28*Vt(he*19+ae*3)+.39*kt((X+4)/3),O=on(0,.56-se)*.94+(i?.26*kt((X-12)/.6)+.18*kt((X+12)/.6):.19*kt((X+10.9)/.52)+.07*kt((X-8)/1.5));for(let Se=0;Se<3;Se++)we[Se+2]=255-(1-Ne)*((255-w[Se])*Be+205*O)}if(k)for(let Z=0;Z<a;Z++){let te=(Z+1)%a;fr(k[Z].p,k[te].p,Q[Z].p,q,r.width),fr(Q[Z].p,k[te].p,Q[te].p,q,r.width)}k=Q}l.putImageData(f,0,0),l.save(),l.setTransform(T*o,M*o,_*o,S*o,g+x*o*12,A+C*o*12),l.globalCompositeOperation="destination-over";let F=e*(x+.18),L=l.createLinearGradient(-e*.55+F,-t*.42,e*.53+F,t*.7);for(let[X,J]of[[0,.86],[.22,.32],[.23,.6],[.36,.62],[.38,.28],[.79,.23],[1,.8]])L.addColorStop(X,"rgba(255,255,255,"+J+")");if(l.fillStyle=L,l.fill(y),i&&(l.strokeStyle="rgba("+w+",.88)",l.lineWidth=.85,l.stroke(y)),l.clip(y),l.translate(-x*16,-C*16),i){let X=l.createLinearGradient(-e*.5+F,-t*.28,e*.5+F,t*.18),J=w.map((P,Q)=>si(P*[.16,.34,.56][Q]));X.addColorStop(0,"rgb("+J+")"),X.addColorStop(.45,"rgba("+J+",.76)"),X.addColorStop(.79,"rgba("+w+",.73)"),X.addColorStop(1,"rgba("+w+",.18)"),l.strokeStyle=X,l.lineWidth=1.55,l.stroke(y)}else l.strokeStyle="rgba("+w+",.47)",l.lineWidth=2.2,l.stroke(y),l.translate(x*4,C*4),l.strokeStyle="#ffffffee",l.lineWidth=1.2,l.stroke(y);l.restore()}}function Po(r,e){let t=document.createElement("canvas");t.ariaHidden="true";let n=0,i=!1,s=0,a=0,o,h,c=0,l=-1e3,f=!1,d=0,u=0,m=0,p=0,y=0,g,A,v={light:"studio",shape:"normal",ink:"print",edge:"auto",cut:"laser"},E=!1,I=!1,b="ice",T=[];function M(){let H=v.cut==="laser";I=v.shape==="burst"||v.shape==="auto"&&r.dataset.priority==="important";let z=r.querySelector(".label").textContent,q=document.body.dataset.signal;if(b=v.edge==="auto"?I?"peach":q==="letter"?"berry":q==="plan"?"ice":/タスク|イベント/.test(z)?"iris":"ice":v.edge,r.dataset.burst=I,r.dataset.ink=v.ink,r.style.setProperty("--dye-plate",Hi[b]),s&&a){o=hh(t,s,a,I,H),T=[...r.querySelectorAll(":scope>span")];for(let k of T)k.style.transformOrigin=s/2-k.offsetLeft+"px "+(a/2-k.offsetTop)+"px";l=-1e3,_()}}function _(){!c&&i&&!document.hidden&&o&&(c=requestAnimationFrame(S))}function S(H){if(c=0,!i||document.hidden||!o)return;if(H-l<(f||Math.abs(p)>.01?15:32)&&!e){_();return}let z=an(2.2,(H-l)/16.67);l=H;let q=e||E?0:H*.001;for(let ye=0;ye<3;ye++)p+=((Number(f)-m)*.094-p*.41)*z/3,m+=p*z/3;y*=Math.pow(.91,z),f||(n*=Math.pow(.8,z));let k=Vt(q*1.06),F=.285+.027*k-m*u*.16,L=-.218+.044*Vt(q*.89)+y+m*d*.16+n,X=Ai(L),J=0,P=Vt(L)*Vt(F),Q=Ai(F),ce=Vt(L)*Q,Z=-Vt(F),te=v.ink==="inside",ie=te?2:12,ae=v.light==="studio"?A:null;o(X,J,P,Q,ce,Z,Hi[b],h,ae);let we="matrix("+[X,J,P,Q,ce*ie,Z*ie].join(",")+")";for(let ye of T)ye.style.transform=we;let ge=1+.18*k-.52*m;r.style.transform="translate(-1px,"+(-2.6*k+m*3)+"px) rotate("+(-1.45+.35*Vt(q*1.06+.5))+"deg)",t.style.filter=ae?"drop-shadow(1px "+2*ge+"px 2px #3b547818) drop-shadow("+4*ge+"px "+11*ge+"px "+9*ge+"px #28375626)":"drop-shadow(1px "+3*ge+"px 2.4px rgba("+Hi[b]+",.35)) drop-shadow("+4*ge+"px "+10*ge+"px "+7*ge+"px #253c5a3a)",!e&&(!E||f||Math.abs(p)+Math.abs(m)+Math.abs(n)>1e-4)&&_()}let x=new Image;x.onload=()=>{let H=document.createElement("canvas");H.width=H.height=512;let z=H.getContext("2d");z.drawImage(x,0,0),h=z.getImageData(0,0,512,512).data,_()},x.src="plate-probe.webp";let C=new Image;C.onload=()=>{let H=document.createElement("canvas");H.width=360,H.height=50;let z=H.getContext("2d");z.drawImage(C,0,0),A=z.getImageData(0,0,360,50).data,_()},C.src="plate-optics.png",new ResizeObserver(([H])=>{let z=H.borderBoxSize?.[0]?.inlineSize??r.offsetWidth,q=H.borderBoxSize?.[0]?.blockSize??r.offsetHeight;!z||!q||(t.parentNode||(r.prepend(t),r.classList.add("etched")),s=z,a=q,M())}).observe(r),new MutationObserver(M).observe(document.body,{attributes:!0,attributeFilter:["data-signal"]}),new MutationObserver(M).observe(r.querySelector(".label"),{subtree:!0,childList:!0,characterData:!0}),new MutationObserver(M).observe(r,{attributes:!0,attributeFilter:["data-priority"]}),new IntersectionObserver(([H])=>{i=H.isIntersecting,i&&_()}).observe(r),document.addEventListener("visibilitychange",_);function w(H){let z=r.getBoundingClientRect();d=an(1,on(-1,2*(H.clientX-z.left)/z.width-1)),u=an(1,on(-1,2*(H.clientY-z.top)/z.height-1))}r.addEventListener("pointerdown",H=>{!H.isPrimary||e||(f=!0,_(),w(H))});for(let H of["pointerup","pointercancel","blur"])window.addEventListener(H,()=>{f=!1});return{spin(H){g!=null&&i&&!e&&!E&&(y=on(-.134,an(.134,y+((H-g+216)%144-72)*.006))),g=H}}}function Lo(r,e,t,n){let i=document.body,s=document.querySelector(".bubble"),a=Po(s,n),o=document.createElement("span");o.className="transmitter",o.ariaHidden="true",o.innerHTML="<i></i>",r.append(o);let h=document.createElement("span");h.className="knock",h.hidden=!0,h.ariaHidden="true",e.append(h);let c=document.createElement("span");c.className="signal-status",c.role="status",s.after(c);let l="",f="",d=-1e6,u=-1e6;function m(g){l=g,i.dataset.signal=l,c.textContent=l==="letter"?"手紙の着信":l==="plan"?"予定の通知":""}function p(g){l!==g&&(m(g),d=-1e6,u=performance.now(),n||t())}function y(){m(""),d=-1e6}return m(""),s.addEventListener("click",y),document.querySelector("#family nav button").addEventListener("click",y),{sync(g){let v=["soon","today","tomorrow"].includes(g.kind)?g.key.split("/").slice(1).join("/"):"";v&&f!==v&&l!=="letter"&&m("plan"),!v&&f&&l==="plan"&&y(),f=v},receive(){l!=="letter"&&p("letter")},begin(g){d=g},cancel(){d=-1e6},time(g){return(g-d)/1e3},frame(g,A,v,E,I,b,T){a.spin(T);let M=(g-d)/1e3,_=Math.max(0,1-Math.abs(M-1.72)/.18,1-Math.abs(M-2.2)/.18),x=Math.max(0,1-(b-u)/900)*.65*Math.sin((b-u)*.048)+_*.5*Math.sin(42*M);r.style.setProperty("--jolt",n?"0px":x.toFixed(2)+"px"),o.style.transform="translate(-50%,"+v*100+"%) rotate("+A+"deg)",o.style.opacity=E;let C=I?.contact,w=!!C&&M>1.65&&M<2.58&&_>.01;h.hidden=!w,w&&(h.style.left=C.x*100+"%",h.style.top=C.y*100+"%",h.style.opacity=_,h.style.scale=1.6-_),e.style.setProperty("--lcd",Math.min(1,Math.max(.1,((I?.light??.8)-.49)*2.4)).toFixed(2)),e.style.setProperty("--pulse",String(_))}}}function ko(r,e){let n=document.createElement("canvas"),i=document.body.dataset;n.width=n.height=100,n.setAttribute("aria-hidden","true"),r.append(n);let s=document.createElement("canvas");s.width=s.height=100,s.className="backing",s.setAttribute("aria-hidden","true"),r.append(s);let a=s.getContext("2d"),o=n.getContext("2d",{willReadFrequently:!0}),h="",c=-1e5;return(l,f,d,u,m,p)=>{if(i.finish==="f")return;let y=i.cast==="still",g=f*Math.PI/72,A=l+"/"+Math.round(f*2),v=!e.hidden;if(v&&A!==h&&p-c>24){o.fillStyle="white",o.fillRect(0,0,100,100),o.drawImage(e,0,0,100,100);let T=o.getImageData(0,0,100,100),M=T.data;if(document.body.classList.contains("product")){let _=0,S=0,x=0;for(let w=0;w<400*30;w+=4)M[w]>175&&M[w]-M[w+1]>36&&M[w+2]>140&&(_+=w/4%100,S+=Math.floor(w/4/100),x++);let C=r.parentElement.querySelector(".transmitter");C&&(C.hidden=x<3,C.style.setProperty("--ax",_/(x||1)+.5+"%"),C.style.setProperty("--ay",S/(x||1)+.5+"%"),r.style.setProperty("--ax",_/(x||1)+.5+"%"),r.style.setProperty("--ay",S/(x||1)+.5+"%"))}for(let _=0;_<100;_++){let S=_*100*4,x=100,C=-1;for(let w=0;w<100;w++){let H=S+4*w;Math.min(M[H],M[H+1],M[H+2])<225&&(x=Math.min(x,w),C=w)}for(let w=0;w<100;w++){let H=S+4*w,z=Math.min(w-x,C-w);M[H]=48,M[H+1]=65,M[H+2]=90,M[H+3]=z<0?0:z<4?190:242}}o.putImageData(T,0,0);for(let _=0;_<M.length;_+=4)M[_]=M[_+1]=M[_+2]=255,M[_+3]&&(M[_+3]=M[_+3]===190?155:245);a.putImageData(T,0,0),h=A,c=p}let E=y||!v||!h;r.classList.toggle("posed",E);let I=y?0:u*100;i.resin&&(r.style.setProperty("--penumbra",(3.6-I*.42).toFixed(2)+"cqw"),r.style.setProperty("--cast-alpha",(.26+I*.032).toFixed(3))),r.style.opacity=m,s.hidden=!v,s.style.transform=y?"rotate("+(d-13)+"deg) translateY("+100*u+"%)":"none",r.style.transform="translate(-50%,"+I*1.32+"%) rotate("+(y?13:d)+"deg)";let b=y?1:.56+.44*Math.abs(Math.cos(g));r.style.getPropertyValue("--span")!==b.toFixed(3)&&r.style.setProperty("--span",b.toFixed(3)),r.style.setProperty("--glint",(y?0:Math.sin(g)*22).toFixed(2)+"deg")}}var{abs:Y1,sin:cn,cos:Bo,atan2:Es,PI:ai}=Math,Ts=r=>Math.max(0,Math.min(1,r)),Bn=r=>(r=Ts(r),r*r*(3-2*r)),pr=(r,e,t)=>r+Es(cn(e-r),Bo(e-r))*t;function zo(r,e){return r?.confirmed===!0&&r?.joined===!0&&r.vehicle==="model3"&&Number.isFinite(r.start)&&Number.isFinite(r.end)&&r.start<=e&&e<r.end}var Vo=864e5,Do=["morning","noon","dusk","night","late"],dh=[7,13,17,21,1],uh=r=>r<5||r>=23?"late":r<10?"morning":r<16?"noon":r<19?"dusk":"night";function fh(r){if(!Number.isFinite(r))return NaN;let e=Math.floor(r/1e4),t=Math.floor(r/100)%100,n=r%100,i=Date.UTC(e,t-1,n),s=new Date(i);return s.getUTCMonth()===t-1&&s.getUTCDate()===n?i/Vo:NaN}function vr(r,e=[],t="auto",n=null){let i=new Date(r+324e5),s=Math.floor(i.getTime()/Vo),a=M=>fh(M.due),o=e.find(M=>!M.type&&M.joined&&a(M)>=s),h=t==="plan"&&o,c=h?a(o):s,l=h?9:Do.includes(t)?dh[Do.indexOf(t)]:i.getUTCHours(),f=uh(l),u=t==="auto"&&n?.joined===!0&&n?.confirmed===!0&&Number.isFinite(n.start)&&Number.isFinite(n.end)&&n.end>n.start?(n.start-r)/6e4:1/0,m=e.find(M=>M.type===2&&a(M)>=c&&a(M)<=c+1),p=o?a(o)-c:1/0,y=e.find(M=>M.type===1&&M.active&&(a(M)>=c||!Number.isFinite(a(M)))),g=u>0&&u<=90,A=g?"soon":p===0?"today":m?"task":p===1?"tomorrow":p<=6?"later":y?"interest":"quiet",v=A==="task"?m:A==="interest"?y:A==="soon"||A==="quiet"?null:o,E=v?.place&&v.name.includes(v.place)?v.place:v?.name,I=E&&Array.from(E).length<=15?E:A==="task"?"タスク":A==="interest"?"あのイベント":"家族の予定",b=!!v?.pending,T={soon:"もうすぐ出発の時間にゃ！",today:b?"今日の"+I+"、どうなったかにゃ？":"今日は"+I+"にゃ！",tomorrow:b?"明日の"+I+"、決まるかにゃ？":"明日は"+I+"にゃ！",task:m?.pending?"仮の期限、確認するにゃ":(m&&a(m)===c?"今日":"明日")+"が期限のタスクがあるにゃ",later:I+"、楽しみにゃん",interest:I+"、気になるにゃ"}[A];return{phase:f,kind:A,pending:b,message:T,canSample:!!o,preview:t,days:p,near:g,key:[f,A,b,I,c,t].join("/")}}var mr=[.92,1.27],No=[.31,-1.04],ph=[1.64,1.78],Uo=[-.31,.76],mh=[-.28,-1.33],gr=[.22,1.91],As=[1.44,.47],Hs=[.34,.28],Fo={hello:[mr,2,1,null],stretch:[mr,3.6,.7,null],snooze:[Uo,10,12,null],read:[Uo,5.4,3,.86],tea:[gr,4.6,1.7,null],stars:[mh,3.4,2,2.68],receive:[No,2.35,.4,2.75],deliver:[ph,2.44,.35,.78],check:[No,3,1,2.75],chat:[gr,3.3,.8,null],play:[Hs,4.2,1,null],groom:[As,3.4,1,.37],friend:[gr,2.35,1,-1.32],listen:[As,2,1.2,.38],eager:[mr,3.4,.5,null],wander:[Hs,1.5,1.8,null]},gh={morning:{stretch:6,tea:6,play:3,groom:4,friend:2,read:1,stars:2},noon:{play:7,friend:5,tea:2,read:4,groom:3,wander:4,listen:2},dusk:{tea:5,stars:6,read:4,friend:3,play:3,groom:2},night:{read:7,stars:7,tea:4,groom:3,snooze:2,listen:1},late:{snooze:14,stretch:1,groom:3,stars:2,read:1}},Oo={morning:"stretch",noon:"play",dusk:"tea",night:"read",late:"snooze"},Ss={hello:["おかえりにゃ！","待ってたにゃん"],stretch:["ふわぁ…おはようにゃ","ん〜っ、のびのびにゃ"],snooze:["すぅ…","むにゃ、むにゃ…"],read:["もうひとページだけにゃ","ここまで読んだにゃ"],stars:["あの星、見えるかにゃ？","きらきらしてるにゃ…"],tea:["ふうふう…","ひとやすみするにゃ"],play:["あっ、ひかってるにゃ！","つかまえたにゃ！"],groom:["おてて、きれいにするにゃ"],friend:["ねえねえ、ちょっといいかにゃ？"],listen:["ん？　何か聞こえたにゃ"],wander:["こっちも見てくるにゃ"],receive:["お手紙、運ぶにゃ！"],deliver:["ポストに入ったにゃ！"],check:["お返事、来てるかにゃ？"],chat:["今日は何しようかにゃ？"],eager:["そわそわするにゃ…"]};function xr(r=Math.random){let e,t=[],n=[],i,s,a=-99,o=-99,h=-99,c=0,l=0,f=-100,d=0,u=null,m=0,p=!1,y=b=>b[Math.floor(r()*b.length)];function g(b,T){if(t.length)return t.shift();let{phase:M,kind:_}=b,S=_==="today"||_==="soon",x=S?19:_==="tomorrow"||_==="task"?32:55;if(_!=="quiet"&&(M!=="late"||b.near)&&T-a>x)return a=T,S?(t.push(b.pending?"check":"chat"),"eager"):_==="task"||_==="tomorrow"?(t.push("deliver","chat"),"receive"):"chat";let C={...gh[M]};M!=="late"&&T-o>38&&(C.receive=T-o>72?17:6),b.pending&&M!=="late"&&(C.check=3),!S&&M!=="late"&&(C.hello=2),S&&M!=="late"&&(C.eager=5);let w=Object.entries(C).filter(([q])=>!n.slice(-2).includes(q)),H=r()*w.reduce((q,[,k])=>q+k,0),z=w.find(([,q])=>(H-=q)<=0)?.[0]||"wander";return z==="receive"&&t.push("deliver"),z}function A(b,T,M,_=!1){let[S,x,C,w]=Fo[b];b==="wander"&&(S=y([Hs,mr,As,gr]));let H=_?S:e.to,z=S[0]-H[0],q=S[1]-H[1],k=Math.hypot(z,q),F=(M.phase==="late"?.67:M.near||M.kind==="today"?1.52:1.1)*(.89+.22*r()),L=k>.04?.36+k/F:0,X=x+r()*C,J=T+L,P=y(Ss[b]);["eager","chat","check"].includes(b)&&M.message&&(P=M.message),b==="stretch"&&M.phase!=="morning"&&(P=Ss.stretch[1]),b==="receive"&&(o=T),(b==="eager"||b==="chat")&&(a=T),b==="deliver"&&(h=J+1.38),b==="hello"&&(P=p?"おかえりにゃ！":y(["ここにいるにゃん","こっち見てにゃ！"]),p=!1),b==="check"&&M.pending&&(P="お返事、来てるかにゃ？"),b==="chat"&&M.kind==="today"&&!M.pending&&(P="そろそろ準備するにゃ！");let Q=_?w:e.yaw;e={id:++m,name:b,from:H,to:S,yaw:w,fromYaw:Q,heading:Es(z,q),d:k,walk:L,wait:X,start:T,arrive:J,end:J+X,pace:F,say:P,vocal:_||!n.length||["chat","eager","deliver","friend","check"].includes(b)||r()<.44,sign:r()<.5?-1:1},n=[...n.slice(-3),b]}function v(b,T,M,_,S,x){let C=x.key!==i;if(!e||C){let ee=!e||x.preview!==e.preview;if(t=[],u=null,a=-99,ee){h=o=-99,n=[];let oe=x.kind==="soon"||x.kind==="today"&&x.preview==="auto"&&x.phase!=="late"||x.preview==="plan",me=oe?"eager":Oo[x.phase];oe&&(a=b,t.push(x.pending?"check":"chat")),A(me,b,x,!0)}else e.name==="receive"&&t.push("deliver"),x.phase!=="late"&&x.kind!=="quiet"&&s===x.phase&&e.name!=="receive"&&e.name!=="deliver"&&(x.kind==="soon"||x.kind==="today"?t.push("eager"):t.push("check")),e.name!=="deliver"&&e.name!=="receive"&&(b<e.arrive?e.wait=.7:e.wait=Math.min(e.wait,b-e.arrive+.7),e.end=e.arrive+e.wait,e.vocal=!1),s!==x.phase&&!x.near&&t.push(Oo[x.phase]);s=x.phase,i=x.key}if(b>=e.end){let ee;e.name==="receive"?(ee="deliver",t[0]===ee&&t.shift()):u?(ee=u,u=null,t=[],ee==="receive"&&t.push("deliver")):ee=g(x,b),A(ee,b,x)}e.preview=x.preview;let w=e,H=b-w.arrive,z=b-w.start,q=H<0,k=w.walk?Ts(z/w.walk):1,F=k<.15?k*k/.255:k>.85?1-(1-k)**2/.255:(k-.075)/.85,L=Math.min(1,k/.15,(1-k)/.15),X=w.from[0]+(w.to[0]-w.from[0])*F,J=w.from[1]+(w.to[1]-w.from[1])*F,P=-M-.12,Q=w.fromYaw??P,ce=w.yaw??P,Z=w.walk?pr(w.heading,ce,Bn((H+.24)/.63)):ce,te=pr(Q,Z,Bn(z/.48)),ie=(1-Bn((_-1.45)/.63))*Bn(_/.23),ae=(ee,oe)=>Bn((H-ee)/oe),we=ae(.06,.49)*(1-ae(w.wait-.6,.6)),ge=q?"walk":w.name,ye=ee=>ge===ee?we:0,Ze=ee=>ge===ee?ae(.22,.42)*(1-ae(w.wait-.64,.45)):0,se="neutral",he=w.name==="deliver"?"letter":"none",fe=+(he==="letter"),Me=0,Ne=0,Be=Ze("read"),O=Ze("tea"),Se=ye("snooze")*(1-ie),U=ye("eager"),j=ye("stretch")*Math.sin(ai*Ts((H-.22)/(w.wait-.46))),be=O*(ae(1.14,.82)-ae(2.7,.6));ge==="receive"?(he="letter",fe=ae(.57,.57),Me=cn(ai*ae(.22,1.04)),se=H<.88?"surprise":"happy"):ge==="deliver"?(Me=ae(.15,.55)-ae(1.22,.48),Ne=ae(.68,.68),fe=1-ae(1.32,.4),se=H<1.3?"neutral":"happy"):Be||O?(he=Be?"book":"cup",fe=Be||O,se=Be?H>3.5&&["night","late"].includes(x.phase)?"sleepy":"curious":be>.65?"happy":"neutral"):ge==="snooze"||ge==="stretch"?se=ge==="stretch"&&H>2?"happy":"sleepy":["play","stars","listen","check","groom"].includes(ge)?se=ge==="play"&&H>2.9?"happy":"curious":ge==="eager"&&(se=H<.66?"surprise":"happy"),ge==="snooze"&&_>=1.35&&_<2.1&&(se="neutral"),_<1.35?se=d>1&&_<.35?"surprise":"happy":S&&!q&&["hello","chat","friend","listen"].includes(ge)&&(se="talk"),ge==="deliver"||ge==="receive"||(te=pr(te,P,ie));let De=ee=>Math.max(-.94,Math.min(.94,Es(cn(ee-te),Bo(ee-te)))),Ie=q?De(w.heading)*(1-Bn(z/.45))+De(ce)*Bn((H+.48)/.48):0;c||(c=T+1.5+r()*2),T>=c&&(l=T+.09+.07*r(),c=T+(r()<.15?.29:1.95+r()*3.3));let N=ye("play"),B=N*cn(ai*ae(2.24,.75)),V=cn(H*2.15)*.62,re=pr(Ie+.24*ye("listen")*w.sign+N*V+.18*Be*cn(H*2.76)+.34*U*cn(5*H),De(P),ie),K=cn(ai*ae(1,.51))*.21*U+.37*B+U*cn(ai*ae(1.87,.47))*.25,ue=ge==="deliver"?1.35:ge==="play"&&w.say===Ss.play[1]?2.87:.18,W=w.vocal&&H>=ue&&H<ue+(ge==="snooze"?2.45:3.45)?w.say:"";return{id:w.id,x:X,z:J,yaw:te,action:ge,face:se,prop:he,grip:fe,offer:Me,release:Ne,read:Be,speed:L,headTurn:re,nap:Se,stretch:j,tea:O,sip:be,play:N,swat:B,hop:K,eager:U,rest:H,track:V,stars:ye("stars"),groom:ye("groom"),friend:ye("friend"),check:ye("check"),blink:T<l,extra:d>1?ie:0,say:W,postTime:b-h,phase:x.phase,stride:F*Math.ceil(w.d/.39)*ai,focus:ie}}function E(b,T){return d=b-f<3?d+1:1,f=b,d>=3?"ふふっ、くすぐったいにゃ！":d===2?"もっとなでてほしいにゃん":e?.name==="snooze"?"んにゅ…？　おはようにゃ":T.message||y(["呼んだかにゃ？","こっちにいるにゃ！","なでてくれたにゃん"])}function I(b,T){!Fo[b]||!e||b==="receive"&&(e.name==="receive"||e.name==="deliver")||(u=b,["deliver","receive"].includes(e.name)||(e.end=Math.min(e.end,Math.max(e.arrive+.76,T+.76)),e.wait=e.end-e.arrive))}return{sample:v,touch:E,visit:I,returning(b){p=!0,I("hello",b)}}}var ea=0,ta=1,na=2,ia=3,ra=4,sa=5,aa=6,oa=7;var ca=300;var zs=1e3,Li=1001,Vs=1002;var nc=1006;var ic=1008;var rc=1009;var sc=1015;var ac=1023;var Ui=2300,Rr=2301,Hr=2302,Gs=2400,qs=2401,Ws=2402;var la="",Wt="srgb",Xs="srgb-linear",Ys="linear",Cr="srgb";var $s=35044;var ki=2e3,Js=2001;var gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},_t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var J1=Math.PI/180,vh=180/Math.PI;function Kr(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_t[r&255]+_t[r>>8&255]+_t[r>>16&255]+_t[r>>24&255]+"-"+_t[e&255]+_t[e>>8&255]+"-"+_t[e>>16&15|64]+_t[e>>24&255]+"-"+_t[t&63|128]+_t[t>>8&255]+"-"+_t[t>>16&255]+_t[t>>24&255]+_t[n&255]+_t[n>>8&255]+_t[n>>16&255]+_t[n>>24&255]).toLowerCase()}function et(r,e,t){return Math.max(e,Math.min(t,r))}function xh(r,e){return(r%e+e)%e}function Cs(r,e,t){return(1-t)*r+t*e}function Ci(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function It(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var $e=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let h=n[i+0],c=n[i+1],l=n[i+2],f=n[i+3],d=s[a+0],u=s[a+1],m=s[a+2],p=s[a+3];if(o===0){e[t+0]=h,e[t+1]=c,e[t+2]=l,e[t+3]=f;return}if(o===1){e[t+0]=d,e[t+1]=u,e[t+2]=m,e[t+3]=p;return}if(f!==p||h!==d||c!==u||l!==m){let y=1-o,g=h*d+c*u+l*m+f*p,A=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let I=Math.sqrt(v),b=Math.atan2(I,g*A);y=Math.sin(y*b)/I,o=Math.sin(o*b)/I}let E=o*A;if(h=h*y+d*E,c=c*y+u*E,l=l*y+m*E,f=f*y+p*E,y===1-o){let I=1/Math.sqrt(h*h+c*c+l*l+f*f);h*=I,c*=I,l*=I,f*=I}}e[t]=h,e[t+1]=c,e[t+2]=l,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],h=n[i+1],c=n[i+2],l=n[i+3],f=s[a],d=s[a+1],u=s[a+2],m=s[a+3];return e[t]=o*m+l*f+h*u-c*d,e[t+1]=h*m+l*d+c*f-o*u,e[t+2]=c*m+l*u+o*d-h*f,e[t+3]=l*m-o*f-h*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,h=Math.sin,c=o(n/2),l=o(i/2),f=o(s/2),d=h(n/2),u=h(i/2),m=h(s/2);switch(a){case"XYZ":this._x=d*l*f+c*u*m,this._y=c*u*f-d*l*m,this._z=c*l*m+d*u*f,this._w=c*l*f-d*u*m;break;case"YXZ":this._x=d*l*f+c*u*m,this._y=c*u*f-d*l*m,this._z=c*l*m-d*u*f,this._w=c*l*f+d*u*m;break;case"ZXY":this._x=d*l*f-c*u*m,this._y=c*u*f+d*l*m,this._z=c*l*m+d*u*f,this._w=c*l*f-d*u*m;break;case"ZYX":this._x=d*l*f-c*u*m,this._y=c*u*f+d*l*m,this._z=c*l*m-d*u*f,this._w=c*l*f+d*u*m;break;case"YZX":this._x=d*l*f+c*u*m,this._y=c*u*f+d*l*m,this._z=c*l*m-d*u*f,this._w=c*l*f-d*u*m;break;case"XZY":this._x=d*l*f-c*u*m,this._y=c*u*f-d*l*m,this._z=c*l*m+d*u*f,this._w=c*l*f+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],h=t[9],c=t[2],l=t[6],f=t[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(l-h)*u,this._y=(s-c)*u,this._z=(a-i)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(l-h)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(s+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(s-c)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(h+l)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-i)/u,this._x=(s+c)/u,this._y=(h+l)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,h=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+i*c-s*h,this._y=i*l+a*h+s*o-n*c,this._z=s*l+a*c+n*h-i*o,this._w=a*l-n*o-i*h-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let h=1-o*o;if(h<=Number.EPSILON){let u=1-t;return this._w=u*a+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}let c=Math.sqrt(h),l=Math.atan2(c,o),f=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Go.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Go.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,h=e.w,c=2*(a*i-o*n),l=2*(o*t-s*i),f=2*(s*n-a*t);return this.x=t+h*c+a*f-o*l,this.y=n+h*l+o*c-s*f,this.z=i+h*f+s*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,h=t.z;return this.x=i*h-s*o,this.y=s*a-n*h,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rs.copy(this).projectOnVector(e),this.sub(Rs)}reflect(e){return this.sub(Rs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rs=new $,Go=new fn,Ve=class r{constructor(e,t,n,i,s,a,o,h,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,h,c)}set(e,t,n,i,s,a,o,h,c){let l=this.elements;return l[0]=e,l[1]=i,l[2]=o,l[3]=t,l[4]=s,l[5]=h,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],h=n[6],c=n[1],l=n[4],f=n[7],d=n[2],u=n[5],m=n[8],p=i[0],y=i[3],g=i[6],A=i[1],v=i[4],E=i[7],I=i[2],b=i[5],T=i[8];return s[0]=a*p+o*A+h*I,s[3]=a*y+o*v+h*b,s[6]=a*g+o*E+h*T,s[1]=c*p+l*A+f*I,s[4]=c*y+l*v+f*b,s[7]=c*g+l*E+f*T,s[2]=d*p+u*A+m*I,s[5]=d*y+u*v+m*b,s[8]=d*g+u*E+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],h=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*s*l+n*o*h+i*s*c-i*a*h}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],h=e[6],c=e[7],l=e[8],f=l*a-o*c,d=o*h-l*s,u=c*s-a*h,m=t*f+n*d+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/m;return e[0]=f*p,e[1]=(i*c-l*n)*p,e[2]=(o*n-i*a)*p,e[3]=d*p,e[4]=(l*t-i*h)*p,e[5]=(i*s-o*t)*p,e[6]=u*p,e[7]=(n*h-c*t)*p,e[8]=(a*t-n*s)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let h=Math.cos(s),c=Math.sin(s);return this.set(n*h,n*c,-n*(h*a+c*o)+a+e,-i*c,i*h,-i*(-c*a+h*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Is.makeScale(e,t)),this}rotate(e){return this.premultiply(Is.makeRotation(-e)),this}translate(e,t){return this.premultiply(Is.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Is=new Ve;function oc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Qs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var qo={};function js(r){r in qo||(qo[r]=!0,console.warn(r))}var Wo=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xo=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mh(){let r={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Cr&&(i.r=dn(i.r),i.g=dn(i.g),i.b=dn(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Cr&&(i.r=mi(i.r),i.g=mi(i.g),i.b=mi(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===la?Ys:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Xs]:{primaries:e,whitePoint:n,transfer:Ys,toXYZ:Wo,fromXYZ:Xo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:Cr,toXYZ:Wo,fromXYZ:Xo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),r}var qt=Mh();function dn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function mi(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var oi,Ir=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{oi===void 0&&(oi=Qs("canvas")),oi.width=e.width,oi.height=e.height;let i=oi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=oi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=dn(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(dn(t[n]/255)*255):t[n]=dn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yh=0,Zr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=Kr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Zs(i[a].image)):s.push(Zs(i[a]))}else s=Zs(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Zs(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ir.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bh=0,Ps=new $,vi=class r extends gi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Li,i=Li,s=nc,a=ic,o=ac,h=rc,c=r.DEFAULT_ANISOTROPY,l=la){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=Kr(),this.name="",this.source=new Zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=h,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ps).x}get height(){return this.source.getSize(Ps).y}get depth(){return this.source.getSize(Ps).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ca)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zs:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case Vs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zs:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case Vs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vi.DEFAULT_IMAGE=null;vi.DEFAULT_MAPPING=ca;vi.DEFAULT_ANISOTROPY=1;var Tn=class{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,jt):jt.fromBufferAttribute(s,a),jt.applyMatrix4(e.matrixWorld),this.expandByPoint(jt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mr.copy(n.boundingBox)),Mr.applyMatrix4(e.matrixWorld),this.union(Mr)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jt),jt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ri),yr.subVectors(this.max,Ri),ci.subVectors(e.a,Ri),li.subVectors(e.b,Ri),hi.subVectors(e.c,Ri),_n.subVectors(li,ci),wn.subVectors(hi,li),zn.subVectors(ci,hi);let t=[0,-_n.z,_n.y,0,-wn.z,wn.y,0,-zn.z,zn.y,_n.z,0,-_n.x,wn.z,0,-wn.x,zn.z,0,-zn.x,-_n.y,_n.x,0,-wn.y,wn.x,0,-zn.y,zn.x,0];return!Ls(t,ci,li,hi,yr)||(t=[1,0,0,0,1,0,0,0,1],!Ls(t,ci,li,hi,yr))?!1:(br.crossVectors(_n,wn),t=[br.x,br.y,br.z],Ls(t,ci,li,hi,yr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ln=[new $,new $,new $,new $,new $,new $,new $,new $],jt=new $,Mr=new Tn,ci=new $,li=new $,hi=new $,_n=new $,wn=new $,zn=new $,Ri=new $,yr=new $,br=new $,Vn=new $;function Ls(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Vn.fromArray(r,s);let o=i.x*Math.abs(Vn.x)+i.y*Math.abs(Vn.y)+i.z*Math.abs(Vn.z),h=e.dot(Vn),c=t.dot(Vn),l=n.dot(Vn);if(Math.max(-Math.max(h,c,l),Math.min(h,c,l))>o)return!1}return!0}var _h=new Tn,Ii=new $,ks=new $,Pr=class{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_h.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ii.subVectors(e,this.center);let t=Ii.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ii,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ks.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ii.copy(e.center).add(ks)),this.expandByPoint(Ii.copy(e.center).sub(ks))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var Tt=class r{constructor(e,t,n,i,s,a,o,h,c,l,f,d,u,m,p,y){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,h,c,l,f,d,u,m,p,y)}set(e,t,n,i,s,a,o,h,c,l,f,d,u,m,p,y){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=o,g[13]=h,g[2]=c,g[6]=l,g[10]=f,g[14]=d,g[3]=u,g[7]=m,g[11]=p,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/di.setFromMatrixColumn(e,0).length(),s=1/di.setFromMatrixColumn(e,1).length(),a=1/di.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(i),c=Math.sin(i),l=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=a*l,u=a*f,m=o*l,p=o*f;t[0]=h*l,t[4]=-h*f,t[8]=c,t[1]=u+m*c,t[5]=d-p*c,t[9]=-o*h,t[2]=p-d*c,t[6]=m+u*c,t[10]=a*h}else if(e.order==="YXZ"){let d=h*l,u=h*f,m=c*l,p=c*f;t[0]=d+p*o,t[4]=m*o-u,t[8]=a*c,t[1]=a*f,t[5]=a*l,t[9]=-o,t[2]=u*o-m,t[6]=p+d*o,t[10]=a*h}else if(e.order==="ZXY"){let d=h*l,u=h*f,m=c*l,p=c*f;t[0]=d-p*o,t[4]=-a*f,t[8]=m+u*o,t[1]=u+m*o,t[5]=a*l,t[9]=p-d*o,t[2]=-a*c,t[6]=o,t[10]=a*h}else if(e.order==="ZYX"){let d=a*l,u=a*f,m=o*l,p=o*f;t[0]=h*l,t[4]=m*c-u,t[8]=d*c+p,t[1]=h*f,t[5]=p*c+d,t[9]=u*c-m,t[2]=-c,t[6]=o*h,t[10]=a*h}else if(e.order==="YZX"){let d=a*h,u=a*c,m=o*h,p=o*c;t[0]=h*l,t[4]=p-d*f,t[8]=m*f+u,t[1]=f,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=u*f+m,t[10]=d-p*f}else if(e.order==="XZY"){let d=a*h,u=a*c,m=o*h,p=o*c;t[0]=h*l,t[4]=-f,t[8]=c*l,t[1]=d*f+p,t[5]=a*l,t[9]=u*f-m,t[2]=m*f-u,t[6]=o*l,t[10]=p*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wh,e,Sh)}lookAt(e,t,n){let i=this.elements;return Dt.subVectors(e,t),Dt.lengthSq()===0&&(Dt.z=1),Dt.normalize(),Sn.crossVectors(n,Dt),Sn.lengthSq()===0&&(Math.abs(n.z)===1?Dt.x+=1e-4:Dt.z+=1e-4,Dt.normalize(),Sn.crossVectors(n,Dt)),Sn.normalize(),_r.crossVectors(Dt,Sn),i[0]=Sn.x,i[4]=_r.x,i[8]=Dt.x,i[1]=Sn.y,i[5]=_r.y,i[9]=Dt.y,i[2]=Sn.z,i[6]=_r.z,i[10]=Dt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],h=n[8],c=n[12],l=n[1],f=n[5],d=n[9],u=n[13],m=n[2],p=n[6],y=n[10],g=n[14],A=n[3],v=n[7],E=n[11],I=n[15],b=i[0],T=i[4],M=i[8],_=i[12],S=i[1],x=i[5],C=i[9],w=i[13],H=i[2],z=i[6],q=i[10],k=i[14],F=i[3],L=i[7],X=i[11],J=i[15];return s[0]=a*b+o*S+h*H+c*F,s[4]=a*T+o*x+h*z+c*L,s[8]=a*M+o*C+h*q+c*X,s[12]=a*_+o*w+h*k+c*J,s[1]=l*b+f*S+d*H+u*F,s[5]=l*T+f*x+d*z+u*L,s[9]=l*M+f*C+d*q+u*X,s[13]=l*_+f*w+d*k+u*J,s[2]=m*b+p*S+y*H+g*F,s[6]=m*T+p*x+y*z+g*L,s[10]=m*M+p*C+y*q+g*X,s[14]=m*_+p*w+y*k+g*J,s[3]=A*b+v*S+E*H+I*F,s[7]=A*T+v*x+E*z+I*L,s[11]=A*M+v*C+E*q+I*X,s[15]=A*_+v*w+E*k+I*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],h=e[9],c=e[13],l=e[2],f=e[6],d=e[10],u=e[14],m=e[3],p=e[7],y=e[11],g=e[15];return m*(+s*h*f-i*c*f-s*o*d+n*c*d+i*o*u-n*h*u)+p*(+t*h*u-t*c*d+s*a*d-i*a*u+i*c*l-s*h*l)+y*(+t*c*f-t*o*u-s*a*f+n*a*u+s*o*l-n*c*l)+g*(-i*o*l-t*h*f+t*o*d+i*a*f-n*a*d+n*h*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],h=e[6],c=e[7],l=e[8],f=e[9],d=e[10],u=e[11],m=e[12],p=e[13],y=e[14],g=e[15],A=f*y*c-p*d*c+p*h*u-o*y*u-f*h*g+o*d*g,v=m*d*c-l*y*c-m*h*u+a*y*u+l*h*g-a*d*g,E=l*p*c-m*f*c+m*o*u-a*p*u-l*o*g+a*f*g,I=m*f*h-l*p*h-m*o*d+a*p*d+l*o*y-a*f*y,b=t*A+n*v+i*E+s*I;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return e[0]=A*T,e[1]=(p*d*s-f*y*s-p*i*u+n*y*u+f*i*g-n*d*g)*T,e[2]=(o*y*s-p*h*s+p*i*c-n*y*c-o*i*g+n*h*g)*T,e[3]=(f*h*s-o*d*s-f*i*c+n*d*c+o*i*u-n*h*u)*T,e[4]=v*T,e[5]=(l*y*s-m*d*s+m*i*u-t*y*u-l*i*g+t*d*g)*T,e[6]=(m*h*s-a*y*s-m*i*c+t*y*c+a*i*g-t*h*g)*T,e[7]=(a*d*s-l*h*s+l*i*c-t*d*c-a*i*u+t*h*u)*T,e[8]=E*T,e[9]=(m*f*s-l*p*s-m*n*u+t*p*u+l*n*g-t*f*g)*T,e[10]=(a*p*s-m*o*s+m*n*c-t*p*c-a*n*g+t*o*g)*T,e[11]=(l*o*s-a*f*s-l*n*c+t*f*c+a*n*u-t*o*u)*T,e[12]=I*T,e[13]=(l*p*i-m*f*i+m*n*d-t*p*d-l*n*y+t*f*y)*T,e[14]=(m*o*i-a*p*i-m*n*h+t*p*h+a*n*y-t*o*y)*T,e[15]=(a*f*i-l*o*i+l*n*h-t*f*h-a*n*d+t*o*d)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,h=e.z,c=s*a,l=s*o;return this.set(c*a+n,c*o-i*h,c*h+i*o,0,c*o+i*h,l*o+n,l*h-i*a,0,c*h-i*o,l*h+i*a,s*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,h=t._w,c=s+s,l=a+a,f=o+o,d=s*c,u=s*l,m=s*f,p=a*l,y=a*f,g=o*f,A=h*c,v=h*l,E=h*f,I=n.x,b=n.y,T=n.z;return i[0]=(1-(p+g))*I,i[1]=(u+E)*I,i[2]=(m-v)*I,i[3]=0,i[4]=(u-E)*b,i[5]=(1-(d+g))*b,i[6]=(y+A)*b,i[7]=0,i[8]=(m+v)*T,i[9]=(y-A)*T,i[10]=(1-(d+p))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=di.set(i[0],i[1],i[2]).length(),a=di.set(i[4],i[5],i[6]).length(),o=di.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Kt.copy(this);let c=1/s,l=1/a,f=1/o;return Kt.elements[0]*=c,Kt.elements[1]*=c,Kt.elements[2]*=c,Kt.elements[4]*=l,Kt.elements[5]*=l,Kt.elements[6]*=l,Kt.elements[8]*=f,Kt.elements[9]*=f,Kt.elements[10]*=f,t.setFromRotationMatrix(Kt),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=ki,h=!1){let c=this.elements,l=2*s/(t-e),f=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),m,p;if(h)m=s/(a-s),p=a*s/(a-s);else if(o===ki)m=-(a+s)/(a-s),p=-2*a*s/(a-s);else if(o===Js)m=-a/(a-s),p=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=ki,h=!1){let c=this.elements,l=2/(t-e),f=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),m,p;if(h)m=1/(a-s),p=a/(a-s);else if(o===ki)m=-2/(a-s),p=-(a+s)/(a-s);else if(o===Js)m=-1/(a-s),p=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},di=new $,Kt=new Tt,wh=new $(0,0,0),Sh=new $(1,1,1),Sn=new $,_r=new $,Dt=new $,Yo=new Tt,$o=new fn,Fi=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],h=i[1],c=i[5],l=i[9],f=i[2],d=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-l,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $o.setFromEuler(this),this.setFromQuaternion($o,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Eh=0,Jo=new $,ui=new fn,hn=new Tt,wr=new $,Zi=new $,Th=new $,Ah=new fn,Qo=new $(1,0,0),jo=new $(0,1,0),Ko=new $(0,0,1),ec={type:"added"},Hh={type:"removed"},fi={type:"childadded",child:null},Ds={type:"childremoved",child:null},en=class r extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=Kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new $,t=new Fi,n=new fn,i=new $(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Tt},normalMatrix:{value:new Ve}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ui.setFromAxisAngle(e,t),this.quaternion.multiply(ui),this}rotateOnWorldAxis(e,t){return ui.setFromAxisAngle(e,t),this.quaternion.premultiply(ui),this}rotateX(e){return this.rotateOnAxis(Qo,e)}rotateY(e){return this.rotateOnAxis(jo,e)}rotateZ(e){return this.rotateOnAxis(Ko,e)}translateOnAxis(e,t){return Jo.copy(e).applyQuaternion(this.quaternion),this.position.add(Jo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qo,e)}translateY(e){return this.translateOnAxis(jo,e)}translateZ(e){return this.translateOnAxis(Ko,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wr.copy(e):wr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Zi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(Zi,wr,this.up):hn.lookAt(wr,Zi,this.up),this.quaternion.setFromRotationMatrix(hn),i&&(hn.extractRotation(i.matrixWorld),ui.setFromRotationMatrix(hn),this.quaternion.premultiply(ui.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ec),fi.child=e,this.dispatchEvent(fi),fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hh),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ec),fi.child=e,this.dispatchEvent(fi),fi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zi,e,Th),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zi,Ah,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let c=0,l=h.length;c<l;c++){let f=h[c];s(e.shapes,f)}else s(e.shapes,h)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,c=this.material.length;h<c;h++)o.push(s(e.materials,this.material[h]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];i.animations.push(s(e.animations,h))}}if(t){let o=a(e.geometries),h=a(e.materials),c=a(e.textures),l=a(e.images),f=a(e.shapes),d=a(e.skeletons),u=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let h=[];for(let c in o){let l=o[c];delete l.metadata,h.push(l)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};en.DEFAULT_UP=new $(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var cc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},Sr={h:0,s:0,l:0};function Ns(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var mt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=qt.workingColorSpace){return this.r=e,this.g=t,this.b=n,qt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=qt.workingColorSpace){if(e=xh(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ns(a,s,e+1/3),this.g=Ns(a,s,e),this.b=Ns(a,s,e-1/3)}return qt.colorSpaceToWorking(this,i),this}setStyle(e,t=Wt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let n=cc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dn(e.r),this.g=dn(e.g),this.b=dn(e.b),this}copyLinearToSRGB(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return qt.workingToColorSpace(wt.copy(this),e),Math.round(et(wt.r*255,0,255))*65536+Math.round(et(wt.g*255,0,255))*256+Math.round(et(wt.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qt.workingColorSpace){qt.workingToColorSpace(wt.copy(this),t);let n=wt.r,i=wt.g,s=wt.b,a=Math.max(n,i,s),o=Math.min(n,i,s),h,c,l=(o+a)/2;if(o===a)h=0,c=0;else{let f=a-o;switch(c=l<=.5?f/(a+o):f/(2-a-o),a){case n:h=(i-s)/f+(i<s?6:0);break;case i:h=(s-n)/f+2;break;case s:h=(n-i)/f+4;break}h/=6}return e.h=h,e.s=c,e.l=l,e}getRGB(e,t=qt.workingColorSpace){return qt.workingToColorSpace(wt.copy(this),t),e.r=wt.r,e.g=wt.g,e.b=wt.b,e}getStyle(e=Wt){qt.workingToColorSpace(wt.copy(this),e);let t=wt.r,n=wt.g,i=wt.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(En),this.setHSL(En.h+e,En.s+t,En.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(En),e.getHSL(Sr);let n=Cs(En.h,Sr.h,t),i=Cs(En.s,Sr.s,t),s=Cs(En.l,Sr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wt=new mt;mt.NAMES=cc;var dt=new $,Er=new $e,Ch=0,un=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ch++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$s,this.updateRanges=[],this.gpuType=sc,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.applyMatrix3(e),this.setXY(t,Er.x,Er.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix3(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix4(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyNormalMatrix(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.transformDirection(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=It(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),i=It(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),i=It(i,this.array),s=It(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$s&&(e.usage=this.usage),e}};var kr=class extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Dr=class extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nt=class extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}},Rh=0,Gt=new Tt,Us=new en,pi=new $,Nt=new Tn,Pi=new Tn,pt=new $,At=class r extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=Kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(oc(e)?Dr:kr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ve().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gt.makeRotationFromQuaternion(e),this.applyMatrix4(Gt),this}rotateX(e){return Gt.makeRotationX(e),this.applyMatrix4(Gt),this}rotateY(e){return Gt.makeRotationY(e),this.applyMatrix4(Gt),this}rotateZ(e){return Gt.makeRotationZ(e),this.applyMatrix4(Gt),this}translate(e,t,n){return Gt.makeTranslation(e,t,n),this.applyMatrix4(Gt),this}scale(e,t,n){return Gt.makeScale(e,t,n),this.applyMatrix4(Gt),this}lookAt(e){return Us.lookAt(e),Us.updateMatrix(),this.applyMatrix4(Us.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pi).negate(),this.translate(pi.x,pi.y,pi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Nt.setFromBufferAttribute(s),this.morphTargetsRelative?(pt.addVectors(this.boundingBox.min,Nt.min),this.boundingBox.expandByPoint(pt),pt.addVectors(this.boundingBox.max,Nt.max),this.boundingBox.expandByPoint(pt)):(this.boundingBox.expandByPoint(Nt.min),this.boundingBox.expandByPoint(Nt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){let n=this.boundingSphere.center;if(Nt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Pi.setFromBufferAttribute(o),this.morphTargetsRelative?(pt.addVectors(Nt.min,Pi.min),Nt.expandByPoint(pt),pt.addVectors(Nt.max,Pi.max),Nt.expandByPoint(pt)):(Nt.expandByPoint(Pi.min),Nt.expandByPoint(Pi.max))}Nt.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)pt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(pt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],h=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)pt.fromBufferAttribute(o,c),h&&(pi.fromBufferAttribute(e,c),pt.add(pi)),i=Math.max(i,n.distanceToSquared(pt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],h=[];for(let M=0;M<n.count;M++)o[M]=new $,h[M]=new $;let c=new $,l=new $,f=new $,d=new $e,u=new $e,m=new $e,p=new $,y=new $;function g(M,_,S){c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,_),f.fromBufferAttribute(n,S),d.fromBufferAttribute(s,M),u.fromBufferAttribute(s,_),m.fromBufferAttribute(s,S),l.sub(c),f.sub(c),u.sub(d),m.sub(d);let x=1/(u.x*m.y-m.x*u.y);isFinite(x)&&(p.copy(l).multiplyScalar(m.y).addScaledVector(f,-u.y).multiplyScalar(x),y.copy(f).multiplyScalar(u.x).addScaledVector(l,-m.x).multiplyScalar(x),o[M].add(p),o[_].add(p),o[S].add(p),h[M].add(y),h[_].add(y),h[S].add(y))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let M=0,_=A.length;M<_;++M){let S=A[M],x=S.start,C=S.count;for(let w=x,H=x+C;w<H;w+=3)g(e.getX(w+0),e.getX(w+1),e.getX(w+2))}let v=new $,E=new $,I=new $,b=new $;function T(M){I.fromBufferAttribute(i,M),b.copy(I);let _=o[M];v.copy(_),v.sub(I.multiplyScalar(I.dot(_))).normalize(),E.crossVectors(b,_);let x=E.dot(h[M])<0?-1:1;a.setXYZW(M,v.x,v.y,v.z,x)}for(let M=0,_=A.length;M<_;++M){let S=A[M],x=S.start,C=S.count;for(let w=x,H=x+C;w<H;w+=3)T(e.getX(w+0)),T(e.getX(w+1)),T(e.getX(w+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new $,s=new $,a=new $,o=new $,h=new $,c=new $,l=new $,f=new $;if(e)for(let d=0,u=e.count;d<u;d+=3){let m=e.getX(d+0),p=e.getX(d+1),y=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,p),a.fromBufferAttribute(t,y),l.subVectors(a,s),f.subVectors(i,s),l.cross(f),o.fromBufferAttribute(n,m),h.fromBufferAttribute(n,p),c.fromBufferAttribute(n,y),o.add(l),h.add(l),c.add(l),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(p,h.x,h.y,h.z),n.setXYZ(y,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),l.subVectors(a,s),f.subVectors(i,s),l.cross(f),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pt.fromBufferAttribute(e,t),pt.normalize(),e.setXYZ(t,pt.x,pt.y,pt.z)}toNonIndexed(){function e(o,h){let c=o.array,l=o.itemSize,f=o.normalized,d=new c.constructor(h.length*l),u=0,m=0;for(let p=0,y=h.length;p<y;p++){o.isInterleavedBufferAttribute?u=h[p]*o.data.stride+o.offset:u=h[p]*l;for(let g=0;g<l;g++)d[m++]=c[u++]}return new un(d,l,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let h=i[o],c=e(h,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let h=[],c=s[o];for(let l=0,f=c.length;l<f;l++){let d=c[l],u=e(d,n);h.push(u)}t.morphAttributes[o]=h}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let c=n[h];e.data.attributes[h]=c.toJSON(e.data)}let i={},s=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],l=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];l.push(u.toJSON(e.data))}l.length>0&&(i[h]=l,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let l=i[c];this.setAttribute(c,l.clone(t))}let s=e.morphAttributes;for(let c in s){let l=[],f=s[c];for(let d=0,u=f.length;d<u;d++)l.push(f[d].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,l=a.length;c<l;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gn=class r extends At{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let h=[],c=[],l=[],f=[],d=0,u=0;m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(h),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(f,2));function m(p,y,g,A,v,E,I,b,T,M,_){let S=E/T,x=I/M,C=E/2,w=I/2,H=b/2,z=T+1,q=M+1,k=0,F=0,L=new $;for(let X=0;X<q;X++){let J=X*x-w;for(let P=0;P<z;P++){let Q=P*S-C;L[p]=Q*A,L[y]=J*v,L[g]=H,c.push(L.x,L.y,L.z),L[p]=0,L[y]=0,L[g]=b>0?1:-1,l.push(L.x,L.y,L.z),f.push(P/T),f.push(1-X/M),k+=1}}for(let X=0;X<M;X++)for(let J=0;J<T;J++){let P=d+J+z*X,Q=d+J+z*(X+1),ce=d+(J+1)+z*(X+1),Z=d+(J+1)+z*X;h.push(P,Q,Z),h.push(Q,ce,Z),F+=6}o.addGroup(u,F,_),u+=F,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function lc(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ht(r){let e={};for(let t=0;t<r.length;t++){let n=lc(r[t]);for(let i in n)e[i]=n[i]}return e}var pn=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Oi=class extends en{constructor(){super(),this.isBone=!0,this.type="Bone"}};var Bi=class r extends At{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:h};let c=this;i=Math.floor(i),s=Math.floor(s);let l=[],f=[],d=[],u=[],m=0,p=[],y=n/2,g=0;A(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute("position",new nt(f,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(u,2));function A(){let E=new $,I=new $,b=0,T=(t-e)/n;for(let M=0;M<=s;M++){let _=[],S=M/s,x=S*(t-e)+e;for(let C=0;C<=i;C++){let w=C/i,H=w*h+o,z=Math.sin(H),q=Math.cos(H);I.x=x*z,I.y=-S*n+y,I.z=x*q,f.push(I.x,I.y,I.z),E.set(z,T,q).normalize(),d.push(E.x,E.y,E.z),u.push(w,1-S),_.push(m++)}p.push(_)}for(let M=0;M<i;M++)for(let _=0;_<s;_++){let S=p[_][M],x=p[_+1][M],C=p[_+1][M+1],w=p[_][M+1];(e>0||_!==0)&&(l.push(S,x,w),b+=3),(t>0||_!==s-1)&&(l.push(x,C,w),b+=3)}c.addGroup(g,b,0),g+=b}function v(E){let I=m,b=new $e,T=new $,M=0,_=E===!0?e:t,S=E===!0?1:-1;for(let C=1;C<=i;C++)f.push(0,y*S,0),d.push(0,S,0),u.push(.5,.5),m++;let x=m;for(let C=0;C<=i;C++){let H=C/i*h+o,z=Math.cos(H),q=Math.sin(H);T.x=_*q,T.y=y*S,T.z=_*z,f.push(T.x,T.y,T.z),d.push(0,S,0),b.x=z*.5+.5,b.y=q*.5*S+.5,u.push(b.x,b.y),m++}for(let C=0;C<i;C++){let w=I+C,H=x+C;E===!0?l.push(H,H+1,w):l.push(H+1,H,w),M+=3}c.addGroup(g,M,E===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Xt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,h=s-1,c;for(;o<=h;)if(i=Math.floor(o+(h-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)h=i-1;else{h=i;break}if(i=h,n[i]===a)return i/(s-1);let l=n[i],d=n[i+1]-l,u=(a-l)/d;return(i+u)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),h=t||(a.isVector2?new $e:new $);return h.copy(o).sub(a).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new $,i=[],s=[],a=[],o=new $,h=new Tt;for(let u=0;u<=e;u++){let m=u/e;i[u]=this.getTangentAt(m,new $)}s[0]=new $,a[0]=new $;let c=Number.MAX_VALUE,l=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);l<=c&&(c=l,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(et(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(h.makeRotationAxis(o,m))}a[u].crossVectors(i[u],s[u])}if(t===!0){let u=Math.acos(et(s[0].dot(s[e]),-1,1));u/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(u=-u);for(let m=1;m<=e;m++)s[m].applyMatrix4(h.makeRotationAxis(i[m],u*m)),a[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},zi=class extends Xt{constructor(e=0,t=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=h}getPoint(e,t=new $e){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+e*s,h=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let l=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=h-this.aX,u=c-this.aY;h=d*l-u*f+this.aX,c=d*f+u*l+this.aY}return n.set(h,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Nr=class extends zi{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ha(){let r=0,e=0,t=0,n=0;function i(s,a,o,h){r=s,e=o,t=-3*s+3*a-2*o-h,n=2*s-2*a+o+h}return{initCatmullRom:function(s,a,o,h,c){i(a,o,c*(o-s),c*(h-a))},initNonuniformCatmullRom:function(s,a,o,h,c,l,f){let d=(a-s)/c-(o-s)/(c+l)+(o-a)/l,u=(o-a)/l-(h-a)/(l+f)+(h-o)/f;d*=l,u*=l,i(a,o,d,u)},calc:function(s){let a=s*s,o=a*s;return r+e*s+t*a+n*o}}}var Tr=new $,Fs=new ha,Os=new ha,Bs=new ha,An=class extends Xt{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new $){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),h=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:h===0&&o===s-1&&(o=s-2,h=1);let c,l;this.closed||o>0?c=i[(o-1)%s]:(Tr.subVectors(i[0],i[1]).add(i[0]),c=Tr);let f=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s?l=i[(o+2)%s]:(Tr.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=Tr),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(l),u);p<1e-4&&(p=1),m<1e-4&&(m=p),y<1e-4&&(y=p),Fs.initNonuniformCatmullRom(c.x,f.x,d.x,l.x,m,p,y),Os.initNonuniformCatmullRom(c.y,f.y,d.y,l.y,m,p,y),Bs.initNonuniformCatmullRom(c.z,f.z,d.z,l.z,m,p,y)}else this.curveType==="catmullrom"&&(Fs.initCatmullRom(c.x,f.x,d.x,l.x,this.tension),Os.initCatmullRom(c.y,f.y,d.y,l.y,this.tension),Bs.initCatmullRom(c.z,f.z,d.z,l.z,this.tension));return n.set(Fs.calc(h),Os.calc(h),Bs.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new $().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tc(r,e,t,n,i){let s=(n-e)*.5,a=(i-t)*.5,o=r*r,h=r*o;return(2*t-2*n+s+a)*h+(-3*t+3*n-2*s-a)*o+s*r+t}function Ih(r,e){let t=1-r;return t*t*e}function Zh(r,e){return 2*(1-r)*r*e}function Ph(r,e){return r*r*e}function Di(r,e,t,n){return Ih(r,e)+Zh(r,t)+Ph(r,n)}function Lh(r,e){let t=1-r;return t*t*t*e}function kh(r,e){let t=1-r;return 3*t*t*r*e}function Dh(r,e){return 3*(1-r)*r*r*e}function Nh(r,e){return r*r*r*e}function Ni(r,e,t,n,i){return Lh(r,e)+kh(r,t)+Dh(r,n)+Nh(r,i)}var Ur=class extends Xt{constructor(e=new $e,t=new $e,n=new $e,i=new $e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new $e){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ni(e,i.x,s.x,a.x,o.x),Ni(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fr=class extends Xt{constructor(e=new $,t=new $,n=new $,i=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new $){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ni(e,i.x,s.x,a.x,o.x),Ni(e,i.y,s.y,a.y,o.y),Ni(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Or=class extends Xt{constructor(e=new $e,t=new $e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new $e){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Br=class extends Xt{constructor(e=new $,t=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new $){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zr=class extends Xt{constructor(e=new $e,t=new $e,n=new $e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $e){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Di(e,i.x,s.x,a.x),Di(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vi=class extends Xt{constructor(e=new $,t=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Di(e,i.x,s.x,a.x),Di(e,i.y,s.y,a.y),Di(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vr=class extends Xt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new $e){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,h=i[a===0?a:a-1],c=i[a],l=i[a>i.length-2?i.length-1:a+1],f=i[a>i.length-3?i.length-1:a+2];return n.set(tc(o,h.x,c.x,l.x,f.x),tc(o,h.y,c.y,l.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new $e().fromArray(i))}return this}},Uh=Object.freeze({__proto__:null,ArcCurve:Nr,CatmullRomCurve3:An,CubicBezierCurve:Ur,CubicBezierCurve3:Fr,EllipseCurve:zi,LineCurve:Or,LineCurve3:Br,QuadraticBezierCurve:zr,QuadraticBezierCurve3:Vi,SplineCurve:Vr});var Gi=class r extends At{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),h=Math.floor(i),c=o+1,l=h+1,f=e/o,d=t/h,u=[],m=[],p=[],y=[];for(let g=0;g<l;g++){let A=g*d-a;for(let v=0;v<c;v++){let E=v*f-s;m.push(E,-A,0),p.push(0,0,1),y.push(v/o),y.push(1-g/h)}}for(let g=0;g<h;g++)for(let A=0;A<o;A++){let v=A+c*g,E=A+c*(g+1),I=A+1+c*(g+1),b=A+1+c*g;u.push(v,E,b),u.push(E,I,b)}this.setIndex(u),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(p,3)),this.setAttribute("uv",new nt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var xi=class r extends At{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(a+o,Math.PI),c=0,l=[],f=new $,d=new $,u=[],m=[],p=[],y=[];for(let g=0;g<=n;g++){let A=[],v=g/n,E=0;g===0&&a===0?E=.5/t:g===n&&h===Math.PI&&(E=-.5/t);for(let I=0;I<=t;I++){let b=I/t;f.x=-e*Math.cos(i+b*s)*Math.sin(a+v*o),f.y=e*Math.cos(a+v*o),f.z=e*Math.sin(i+b*s)*Math.sin(a+v*o),m.push(f.x,f.y,f.z),d.copy(f).normalize(),p.push(d.x,d.y,d.z),y.push(b+E,1-v),A.push(c++)}l.push(A)}for(let g=0;g<n;g++)for(let A=0;A<t;A++){let v=l[g][A+1],E=l[g][A],I=l[g+1][A],b=l[g+1][A+1];(g!==0||a>0)&&u.push(v,E,b),(g!==n-1||h<Math.PI)&&u.push(E,I,b)}this.setIndex(u),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(p,3)),this.setAttribute("uv",new nt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qn=class r extends At{constructor(e=new Vi(new $(-1,-1,0),new $(-1,1,0),new $(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new $,h=new $,c=new $e,l=new $,f=[],d=[],u=[],m=[];p(),this.setIndex(m),this.setAttribute("position",new nt(f,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(u,2));function p(){for(let v=0;v<t;v++)y(v);y(s===!1?t:0),A(),g()}function y(v){l=e.getPointAt(v/t,l);let E=a.normals[v],I=a.binormals[v];for(let b=0;b<=i;b++){let T=b/i*Math.PI*2,M=Math.sin(T),_=-Math.cos(T);h.x=_*E.x+M*I.x,h.y=_*E.y+M*I.y,h.z=_*E.z+M*I.z,h.normalize(),d.push(h.x,h.y,h.z),o.x=l.x+n*h.x,o.y=l.y+n*h.y,o.z=l.z+n*h.z,f.push(o.x,o.y,o.z)}}function g(){for(let v=1;v<=t;v++)for(let E=1;E<=i;E++){let I=(i+1)*(v-1)+(E-1),b=(i+1)*v+(E-1),T=(i+1)*v+E,M=(i+1)*(v-1)+E;m.push(I,b,M),m.push(b,T,M)}}function A(){for(let v=0;v<=t;v++)for(let E=0;E<=i;E++)c.x=v/t,c.y=E/i,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Uh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ar(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Fh(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Wn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let h=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gr=class extends Wn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gs,endingEnd:Gs}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],h=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case qs:s=e,o=2*t-n;break;case Ws:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(h===void 0)switch(this.getSettings_().endingEnd){case qs:a=e,h=2*n-t;break;case Ws:a=1,h=n+i[1]-i[0];break;default:a=e-1,h=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(h-n),this._offsetPrev=s*l,this._offsetNext=a*l}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,c=h-o,l=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-t)/(i-t),p=m*m,y=p*m,g=-d*y+2*d*p-d*m,A=(1+d)*y+(-1.5-2*d)*p+(-.5+d)*m+1,v=(-1-u)*y+(1.5+u)*p+.5*m,E=u*y-u*p;for(let I=0;I!==o;++I)s[I]=g*a[l+I]+A*a[c+I]+v*a[h+I]+E*a[f+I];return s}},qr=class extends Wn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,c=h-o,l=(n-t)/(i-t),f=1-l;for(let d=0;d!==o;++d)s[d]=a[c+d]*f+a[h+d]*l;return s}},Wr=class extends Wn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ut=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ar(t,this.TimeBufferType),this.values=Ar(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ar(e.times,Array),values:Ar(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gr(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ui:t=this.InterpolantFactoryMethodDiscrete;break;case Rr:t=this.InterpolantFactoryMethodLinear;break;case Hr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ui;case this.InterpolantFactoryMethodLinear:return Rr;case this.InterpolantFactoryMethodSmooth:return Hr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let h=n[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),e=!1;break}if(a!==null&&a>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,a),e=!1;break}a=h}if(i!==void 0&&Fh(i))for(let o=0,h=i.length;o!==h;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Hr,s=e.length-1,a=1;for(let o=1;o<s;++o){let h=!1,c=e[o],l=e[o+1];if(c!==l&&(o!==1||c!==e[0]))if(i)h=!0;else{let f=o*n,d=f-n,u=f+n;for(let m=0;m!==n;++m){let p=t[f+m];if(p!==t[d+m]||p!==t[u+m]){h=!0;break}}}if(h){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,h=a*n,c=0;c!==n;++c)t[h+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Ut.prototype.ValueTypeName="";Ut.prototype.TimeBufferType=Float32Array;Ut.prototype.ValueBufferType=Float32Array;Ut.prototype.DefaultInterpolation=Rr;var Hn=class extends Ut{constructor(e,t,n){super(e,t,n)}};Hn.prototype.ValueTypeName="bool";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=Ui;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var Xr=class extends Ut{constructor(e,t,n,i){super(e,t,n,i)}};Xr.prototype.ValueTypeName="color";var Yr=class extends Ut{constructor(e,t,n,i){super(e,t,n,i)}};Yr.prototype.ValueTypeName="number";var $r=class extends Wn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(n-t)/(i-t),c=e*o;for(let l=c+o;c!==l;c+=4)fn.slerpFlat(s,0,a,c-o,a,c,h);return s}},qi=class extends Ut{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new $r(this.times,this.values,this.getValueSize(),e)}};qi.prototype.ValueTypeName="quaternion";qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Cn=class extends Ut{constructor(e,t,n){super(e,t,n)}};Cn.prototype.ValueTypeName="string";Cn.prototype.ValueBufferType=Array;Cn.prototype.DefaultInterpolation=Ui;Cn.prototype.InterpolantFactoryMethodLinear=void 0;Cn.prototype.InterpolantFactoryMethodSmooth=void 0;var Jr=class extends Ut{constructor(e,t,n,i){super(e,t,n,i)}};Jr.prototype.ValueTypeName="vector";var Qr=class{constructor(e,t,n){let i=this,s=!1,a=0,o=0,h,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(l){o++,s===!1&&i.onStart!==void 0&&i.onStart(l,a,o),s=!0},this.itemEnd=function(l){a++,i.onProgress!==void 0&&i.onProgress(l,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return h?h(l):l},this.setURLModifier=function(l){return h=l,this},this.addHandler=function(l,f){return c.push(l,f),this},this.removeHandler=function(l){let f=c.indexOf(l);return f!==-1&&c.splice(f,2),this},this.getHandler=function(l){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(l))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},hc=new Qr,jr=class{constructor(e){this.manager=e!==void 0?e:hc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};jr.DEFAULT_MATERIAL_NAME="__DEFAULT";var da="\\[\\]\\.:\\/",Oh=new RegExp("["+da+"]","g"),ua="[^"+da+"]",Bh="[^"+da.replace("\\.","")+"]",zh=/((?:WC+[\/:])*)/.source.replace("WC",ua),Vh=/(WCOD+)?/.source.replace("WCOD",Bh),Gh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ua),qh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ua),Wh=new RegExp("^"+zh+Vh+Gh+qh+"$"),Xh=["material","materials","bones","map"],Ks=class{constructor(e,t,n){let i=n||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Oh,"")}static parseTrackName(e){let t=Wh.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Xh.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let h=n(o.children);if(h)return h}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=Ks;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var Yh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$h=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Jh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ed=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,td=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,id=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ad=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,od=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,cd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,md=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,vd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,xd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Md=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,yd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ed=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Td=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ad=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Cd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Id=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ld=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Dd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ud=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Od=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Bd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Wd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Xd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Yd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$d=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,iu=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ru=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,su=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,au=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ou=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lu=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,hu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,du=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,uu=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,fu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gu=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,vu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_u=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,wu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Su=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Eu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Au=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cu=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ru=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Iu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Zu=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Pu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lu=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ku=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Du=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Nu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ou=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bu=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zu=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Vu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Gu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Wu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yu=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$u=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ju=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ju=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ku=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ef=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,tf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,nf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,af=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,of=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,lf=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hf=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,df=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uf=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ff=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pf=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,mf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,gf=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Mf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_f=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,wf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sf=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ef=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Tf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Af=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ye={alphahash_fragment:Yh,alphahash_pars_fragment:$h,alphamap_fragment:Jh,alphamap_pars_fragment:Qh,alphatest_fragment:jh,alphatest_pars_fragment:Kh,aomap_fragment:ed,aomap_pars_fragment:td,batching_pars_vertex:nd,batching_vertex:id,begin_vertex:rd,beginnormal_vertex:sd,bsdfs:ad,iridescence_fragment:od,bumpmap_pars_fragment:cd,clipping_planes_fragment:ld,clipping_planes_pars_fragment:hd,clipping_planes_pars_vertex:dd,clipping_planes_vertex:ud,color_fragment:fd,color_pars_fragment:pd,color_pars_vertex:md,color_vertex:gd,common:vd,cube_uv_reflection_fragment:xd,defaultnormal_vertex:Md,displacementmap_pars_vertex:yd,displacementmap_vertex:bd,emissivemap_fragment:_d,emissivemap_pars_fragment:wd,colorspace_fragment:Sd,colorspace_pars_fragment:Ed,envmap_fragment:Td,envmap_common_pars_fragment:Ad,envmap_pars_fragment:Hd,envmap_pars_vertex:Cd,envmap_physical_pars_fragment:Od,envmap_vertex:Rd,fog_vertex:Id,fog_pars_vertex:Zd,fog_fragment:Pd,fog_pars_fragment:Ld,gradientmap_pars_fragment:kd,lightmap_pars_fragment:Dd,lights_lambert_fragment:Nd,lights_lambert_pars_fragment:Ud,lights_pars_begin:Fd,lights_toon_fragment:Bd,lights_toon_pars_fragment:zd,lights_phong_fragment:Vd,lights_phong_pars_fragment:Gd,lights_physical_fragment:qd,lights_physical_pars_fragment:Wd,lights_fragment_begin:Xd,lights_fragment_maps:Yd,lights_fragment_end:$d,logdepthbuf_fragment:Jd,logdepthbuf_pars_fragment:Qd,logdepthbuf_pars_vertex:jd,logdepthbuf_vertex:Kd,map_fragment:eu,map_pars_fragment:tu,map_particle_fragment:nu,map_particle_pars_fragment:iu,metalnessmap_fragment:ru,metalnessmap_pars_fragment:su,morphinstance_vertex:au,morphcolor_vertex:ou,morphnormal_vertex:cu,morphtarget_pars_vertex:lu,morphtarget_vertex:hu,normal_fragment_begin:du,normal_fragment_maps:uu,normal_pars_fragment:fu,normal_pars_vertex:pu,normal_vertex:mu,normalmap_pars_fragment:gu,clearcoat_normal_fragment_begin:vu,clearcoat_normal_fragment_maps:xu,clearcoat_pars_fragment:Mu,iridescence_pars_fragment:yu,opaque_fragment:bu,packing:_u,premultiplied_alpha_fragment:wu,project_vertex:Su,dithering_fragment:Eu,dithering_pars_fragment:Tu,roughnessmap_fragment:Au,roughnessmap_pars_fragment:Hu,shadowmap_pars_fragment:Cu,shadowmap_pars_vertex:Ru,shadowmap_vertex:Iu,shadowmask_pars_fragment:Zu,skinbase_vertex:Pu,skinning_pars_vertex:Lu,skinning_vertex:ku,skinnormal_vertex:Du,specularmap_fragment:Nu,specularmap_pars_fragment:Uu,tonemapping_fragment:Fu,tonemapping_pars_fragment:Ou,transmission_fragment:Bu,transmission_pars_fragment:zu,uv_pars_fragment:Vu,uv_pars_vertex:Gu,uv_vertex:qu,worldpos_vertex:Wu,background_vert:Xu,background_frag:Yu,backgroundCube_vert:$u,backgroundCube_frag:Ju,cube_vert:Qu,cube_frag:ju,depth_vert:Ku,depth_frag:ef,distanceRGBA_vert:tf,distanceRGBA_frag:nf,equirect_vert:rf,equirect_frag:sf,linedashed_vert:af,linedashed_frag:of,meshbasic_vert:cf,meshbasic_frag:lf,meshlambert_vert:hf,meshlambert_frag:df,meshmatcap_vert:uf,meshmatcap_frag:ff,meshnormal_vert:pf,meshnormal_frag:mf,meshphong_vert:gf,meshphong_frag:vf,meshphysical_vert:xf,meshphysical_frag:Mf,meshtoon_vert:yf,meshtoon_frag:bf,points_vert:_f,points_frag:wf,shadow_vert:Sf,shadow_frag:Ef,sprite_vert:Tf,sprite_frag:Af},_e={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},dc={basic:{uniforms:Ht([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Ht([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new mt(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Ht([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Ht([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Ht([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new mt(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Ht([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Ht([_e.points,_e.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Ht([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Ht([_e.common,_e.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Ht([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Ht([_e.sprite,_e.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Ht([_e.common,_e.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Ht([_e.lights,_e.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};dc.physical={uniforms:Ht([dc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Xn=(1+Math.sqrt(5))/2,Mi=1/Xn,lM=[new $(-Xn,Mi,0),new $(Xn,Mi,0),new $(-Mi,0,Xn),new $(Mi,0,Xn),new $(0,Xn,-Mi),new $(0,Xn,Mi),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)];var hM=new Float32Array(16),dM=new Float32Array(9),uM=new Float32Array(4);var fM={[ea]:ta,[na]:aa,[ra]:oa,[ia]:sa,[ta]:ea,[aa]:na,[oa]:ra,[sa]:ia};function uc({shape:r,obj:e,group:t,box:n,ball:i,tube:s,shadow:a,cyl:o}){let h=new pn,c=t(h),l=[],f=[],d=2304326,u=4084096,m=13490937,p=15068671,y=16776442,g=t(c,-.22,.951,.39);g.name="seat.driver",g.rotation.y=-.96,g.scale.setScalar(.62);function A(v,E,I){let b=r(v,()=>{let T=[],M=[];E.forEach(([x,C,w,H,z],q)=>{for(let k=0;k<48;k++){let F=Math.PI*2*k/48,L=q*48+k,X=q*48+(k+1)%48,J=P=>Math.sign(P)*Math.pow(Math.abs(P),z);T.push(x+w*J(Math.cos(F)),C,H*J(Math.sin(F))),q&&M.push(L-48,L,X,X,X-48,L-48)}});let S=new At;return S.setAttribute("position",new nt(T,3)),S.setIndex(M),S.computeVertexNormals(),S});e(c,b,I,0,0,0,.59)}a(h,0,0,3.55,1.71,.52),n(c,0,.345,0,4.92,.21,1.97,d,.1),A("sedan",[[0,.28,2.38,1,.47],[0,.42,2.58,1.04,.47],[0,.7,2.61,1.09,.5],[.005,.85,2.57,1.085,.55],[.064,.975,2.38,1.06,.58],[.18,1.06,1.93,1.01,.61],[.24,1.09,1.72,.92,.55],[.24,1.09,.01,.01,1]],p),A("windows",[[.26,1.068,1.72,.97,.55],[.31,1.17,1.48,.93,.55],[.36,1.22,1.35,.88,.5],[.36,1.22,.001,.001,1]],d),n(c,.96,1.24,0,.72,.56,1.58,u,.17),n(c,-1.15,1.24,0,.26,.27,1.49,u,.106);for(let v of[-1,1]){s(c,[[-1.52,1.06,.78*v],[-1.14,1.46,.73*v],[-1.02,1.6,.72*v]],.043,d),s(c,[[.76,1.52,.72*v],[1.22,1.38,.76*v],[1.82,1.07,.78*v]],.047,d),s(c,[[-1.04,1.09,v*.89],[.02,1.09,v*.96],[1.27,1.1,v*.88]],.028,u),i(c,-1,1.13,v*1.05,.17,.077,.133,p);for(let E of[.12,1.15])n(c,E,.89,(E>1?1.026:1.081)*v,.24,.036,.034,u,.016);for(let E of[-1.62,1.61]){a(h,E,v,.63,.34,.68);let I=t(c,E,.486,v*1.02);l.push(I);let b=(T,M,_,S)=>{o(I,0,0,v*_,T,M,S).rotation.x=Math.PI/2};b(.482,.338,0,1382705),b(.372,.348,0,m),b(.332,.35,0,d);for(let T=0;T<10;T++){let M=t(I,0,0,v*.181);M.rotation.z=T*Math.PI/5,n(M,.177,0,0,.32,.074,.019,m).rotation.z=.22*v}b(.113,.39,0,u),b(.065,.4,0,y)}s(c,[[-2.56,.74,.4*v],[-2.47,.79,.69*v],[-2.21,.856,.9*v]],.081,d),s(c,[[-2.601,.781,.41*v],[-2.5,.837,.71*v],[-2.19,.917,.91*v]],.046,y),s(c,[[2.58,.77,.31*v],[2.48,.79,.69*v],[2.25,.84,.89*v]],.07,16075378)}s(c,[[-2.52,.45,-.67],[-2.607,.41,0],[-2.52,.45,.67]],.058,d),s(c,[[-1.02,1.6,-.72],[-1.17,1.61,0],[-1.02,1.6,.72]],.034,u),s(c,Array.from({length:17},(v,E)=>[-.766+.07*Math.cos(E*Math.PI/8),1.42+.19*Math.cos(E*Math.PI/8),.485+.207*Math.sin(E*Math.PI/8)]),.04,d);for(let v of[-1,1])for(let E=0;E<4;E++)f.push(n(h,0,.014,v*1.63,.81,.018,.078,12172530,.009));return{seat:g,world:h,update(v){c.position.y=.016*Math.sin(v*8),c.rotation.z=.006*Math.sin(v*5);for(let E of l)E.rotation.z=6*v;f.forEach((E,I)=>{E.position.x=(I*1.72+v*2.89)%6.88-3.44,E.scale.x=Math.max(.001,Math.min(1,(3.43-Math.abs(E.position.x))*2.3))})}}}var lt=Math.PI,{sin:ke,cos:ot,abs:In,pow:mc}=Math,fc=16755142,Hf=16741538,es=16770444,Rn=1060458,pc=(r,e)=>Math.sign(r)*mc(In(r),e),st=r=>Math.max(0,Math.min(r,1)),Wi=(r,e,t,n=t)=>Math.exp(-((r/t)**2+(e/n)**2)),yi=r=>(r=st(r),r*r*(3-2*r));function gc({actors:r,group:e,obj:t,shape:n,shadow:i,view:s,rot:a,box:o}){let h={};function c(U,j,be=0,Re=0,De=0){let Ie=new Oi;return Ie.name=j,Ie.position.set(be,Re,De),U.add(Ie),h[j]=Ie,Ie}let l=c(r,"root"),f=c(l,"body"),d=c(f,"hips"),u=.00206;d.scale.setScalar(u);let m=c(d,"head",0,684,0),p=e(m,0,-684,0),y=c(d,"grip",0,289,335),g=e(y),A=e(d),v=[],E=[],I=[],b=[],T=new $,M=0;function _(U,j,be,Re=.26,De=4){return t(U,n("courier"+M++,()=>j),be,0,0,0,Re,De)}function S(U,j,be,Re,De=.7,Ie=()=>0,N=.26,B=4){let V=j.map(()=>new $),re=j.map(W=>new $(...W)),K=be.map(([W,ee,oe])=>{let me=re[ee].clone().sub(re[W]).cross(re[oe].clone().sub(re[W])).normalize();if(me.lengthSq())for(let Ae of[W,ee,oe])V[Ae].add(me);return me});V.forEach(W=>W.normalize());let ue=new Map;be.forEach(([W,ee,oe,me],Ae)=>{if(!K[Ae].lengthSq())return;let Ce=me??Re;ue.has(Ce)||ue.set(Ce,{pos:[],n:[],shade:[]});let{pos:Ue,n:He,shade:R}=ue.get(Ce);if((U===p||U===d)&&[W,ee,oe].some(Y=>re[Y].z>112)){let ne=function(Ee,Te,Fe,ve){if(!ve){for(let[pe,xe]of[Ee,Te,Fe])Ue.push(pe.x,pe.y,pe.z),He.push(xe.x,xe.y,xe.z),R.push(st(Ie(pe.x,pe.y,pe.z)));return}let D=(pe,xe)=>[pe[0].clone().lerp(xe[0],.5),pe[1].clone().lerp(xe[1],.5)],G=D(Ee,Te),le=D(Te,Fe),de=D(Fe,Ee);ne(Ee,G,de,ve-1),ne(Te,le,G,ve-1),ne(Fe,de,le,ve-1),ne(G,le,de,ve-1)},Y=[W,ee,oe].map(Ee=>[re[Ee],V[Ee].clone().lerp(K[Ae],De).normalize()]);ne(...Y,3);return}for(let Y of[W,ee,oe]){let ne=V[Y].clone().lerp(K[Ae],De).normalize();Ue.push(...j[Y]),He.push(...ne.toArray()),R.push(st(Ie(...j[Y])))}});for(let[W,{pos:ee,n:oe,shade:me}]of ue){let Ae=new At;Ae.setAttribute("position",new nt(ee,3)),Ae.setAttribute("normal",new nt(oe,3)),Ae.ao=me,_(U,Ae,W,W===Rn?.95:N,W===Rn?5:B)}}function x(U,j,be,Re,De,Ie,N,B){let V=j.flat(),re=[],K=j[0].length;for(let ue=0;ue<j.length-1;ue++)for(let W=0;W<K;W++){let ee=ue*K+W,oe=ue*K+(W+1)%K,me=oe+K,Ae=ee+K,Ce=N?.(W,ue);(W+ue)%2?re.push([ee,oe,me,Ce],[me,Ae,ee,Ce]):re.push([ee,oe,Ae,Ce],[oe,me,Ae,Ce])}S(U,V,re,be,Re,De,Ie,B)}function C(U,j,be,Re=16,De=1,Ie=.72,N,B=.25){let V=j.map(([re,K,ue,W=0,ee=0,oe=0])=>Array.from({length:Re},(me,Ae)=>{let Ce=(Ae+oe)*2*lt/Re;return[W+K*pc(ke(Ce),De),re,ee+ue*pc(ot(Ce),De)]}));x(U,V,be,Ie,N,B)}function w(U,j,be,Re,De,Ie,N,B,V=12,re=8,K=.68,ue,W=.22,ee=4){let oe=Array.from({length:re+1},(me,Ae)=>{let Ce=lt*(Ae/re-.5);return Array.from({length:V},(Ue,He)=>{let R=(He+Ae%2*.24)*2*lt/V;return[j+De*ot(Ce)*ke(R),be+Ie*ke(Ce),Re+N*ot(Ce)*ot(R)]})});x(U,oe,B,K,ue,W,void 0,ee)}function H(U,j,be,Re,De,Ie,N,B,V,re){let K=new qn(new An(j.map(W=>new $(...W))),De,be,Ie,!1),ue=Array.from({length:De+1},(W,ee)=>Array.from({length:Ie},(oe,me)=>{let Ae=(ee*(Ie+1)+me)*3;return Array.from(K.attributes.position.array.slice(Ae,Ae+3))}));x(U,ue,Re,N,B,V,void 0,re)}let z=i(l,.17,-.05,1.58,.72,.22,.002),q=i(l,0,0,1.01,.41,.36,.004);for(let U of[z,q])U.form.col=5457273;C(p,[[365,0,0],[382,174,166],[425,310,280,0,0,.13],[524,404,352,0,0,-.09],[644,432,377,0,0,.08],[756,407,361,0,0,-.12],[849,347,308,0,0,.16],[919,240,225],[960,126,119,0,0,-.16],[969,0,0]],fc,16,.94,.77,(U,j,be)=>.68*st((495-j)/108)+st(be/120)*(.31*Wi(In(U)-198,j-664,99,98)+.09*Wi(In(U)-196,j-655,117,122)+.18*Wi(U,j-524,96,24))+.17*Wi(In(U)-166,j-925,120,54),.37);for(let U of[-1,1]){let j=c(m,U<0?"earL":"earR",U*175,211,0),be=e(j,-U*175,-895,0);E.push(j);let Re=[],De=[-1,-.85,-.65,-.48,-.245,0,.245,.48,.65,.85,1];for(let B=0;B<11;B++){let re=function(K,ue){let W=In(K),ee=Math.max(0,1-(W/.46)**2),oe=1-W**1.54,[me,Ae,Ce,Ue]=[[776,169,177,121],[936,172,166,130],[998+oe*61,166,159,124],[1030+oe*99,159,153,117],[1041+(W<.5?117+26*ee:72*oe),154,146,112],[1054+oe*154,151,144,106],[1176+oe*97,142,117,84],[1276+oe*39,135,86,62],[1347+oe*12,128,55,42],[1372,125,31,25],[1388,124,0,0]][B],He=[1,1,.92,.72,.405,1,1,1,1,1,1][B],R=K*(W<.51?He:1);return[U*(Ae+Ce*R),me,18+(ue?-1:1)*Ue*mc(Math.max(0,1-R*R),.41)+(ue?0:9*ee*(B<5))]},V=[];for(let K of De)V.push(re(K,!1));for(let K of De.slice(1,-1).reverse())V.push(re(K,!0));Re.push(V)}x(be,Re,fc,.77,(B,V,re)=>.35*st((92-In(B))/90)*st((1200-V)/180)+.09*st((960-V)/60),.21,(B,V)=>V>=5?Hf:V<4&&B>=3&&B<7?es:16755400);let Ie=e(p,U*193,674,339);Ie.rotation.y=U*.305,I.push(Ie);let N=[];for(let B=0;B<=22;B++){let V=lt*(B/22-.5),re=(U<0?-.29:-.54)*ot(V),K=[];for(let ue=0;ue<32;ue++){let W=ue<7?-lt/2+(re+lt/2)*ue/7:ue<18?re+(lt/2-re)*(ue-7)/11:lt/2+lt*(ue-18)/14;K.push([94*ot(V)*ke(W),96*ke(V),54*ot(V)*ot(W)])}N.push(K)}x(Ie,N,es,.035,(B,V,re)=>.28*st(1-re/28),.31,B=>B<7||B>24?es:Rn)}let k=e(p,0,535,352);H(k,[[-83,18,-7],[-74,0,-4],[-52,-10,0],[-24,-8,3],[0,9,4],[24,-8,3],[52,-10,0],[74,0,-4],[83,18,-7]],13.4,Rn,32,10,.08,()=>0,.53,5);for(let U of[-1,1])w(k,U*83,18,-7,13.5,13.5,13.5,Rn,12,9,.04,()=>0,.53,5);C(d,[[50,0,0],[63,117,101],[107,191,158],[188,230,190],[284,237,196],[359,213,169],[443,158,128],[464,0,0]],16751805,14,.94,.73,(U,j,be)=>.7*st((j-237)/180)+.33*Wi(U,j-259,193,116)*st(be/80)+.16*st((115-j)/48));for(let U of[-1,1]){let j=c(d,U<0?"footL":"footR",U*108,0,0);b.push(j),C(j,[[0,0,0,0,43],[6,47,89,0,62],[20,61,103,0,60],[43,67,109,0,56],[66,69,100,0,48],[88,70,85,0,20],[111,65,67,0,-1],[134,0,0]],16751037,12,.91,.69,(B,V,re)=>st(V/117)*.65+.31*st(1-V/23)),i(l,U*108*u,.08,.239,.276,.69,.006).form.col=6698325;let be=c(d,U<0?"shoulderL":"shoulderR",175*U,333,38);v.push(be);let Re=c(be,U<0?"pawL":"pawR",57*U,-157,30);C(be,[[-204,0,0,57*U,31],[-167,59,61,63*U,32],[-123,66,65,53*U,27],[-65,59,57,35*U,14],[-5,47,54,4*U,0],[26,0,0,0,-5]],16751552,11,.94,.71,(B,V,re)=>.42*st((V+75)/93)),w(Re,5*U,-15,7,60,56,61,16751552,11,7,.68);let De=e(A),Ie=[[153,351,57,49],[186,309,118,74],[192,285,203,81],[167,272,285,74],[127,266,344,58],[99,268,368,38],[86,267,376,0]],N=Ie.map(([B,V,re,K],ue)=>{let[W,,ee]=Ie[Math.max(0,ue-1)],[oe,,me]=Ie[Math.min(ue+1,Ie.length-1)],Ae=Math.atan2(oe-W,me-ee);return Array.from({length:10},(Ce,Ue)=>{let He=Ue*lt/5;return[U*(B+K*ot(He)*ot(Ae)),V+K*ke(He),re-K*ot(He)*ke(Ae)]})});x(De,N,16751037,.74,(B,V,re)=>.38*st((210-re)/130)+.06*st((247-V)/57))}let L=16774388,X=16775927,J=[[-141,-103,0],[141,-103,0],[141,103,0],[-141,103,0]],P=[...J,...J.map(([U,j])=>[U,j,-14])],Q=[[0,1,2],[2,3,0],[6,5,4],[4,7,6]];for(let U=0;U<4;U++){let j=(U+1)%4;Q.push([j,U,U+4],[j,U+4,j+4])}S(g,P,Q,L,1,(U,j)=>.054+.09*st(-j/120),.12);for(let U=0;U<6;U++){let j=82+U*2.35;S(g,[[-141,j,1+U],[0,j-114,1+U],[141,j,1+U],[141,j+3,1+U],[-141,j+3,1+U]],[[0,1,2],[0,2,3],[0,3,4]],L,1,()=>.078+U*.048,.05)}S(g,[[-141,103,10],[-140,94,10],[-4,-11,13],[4,-11,13],[140,94,10],[141,103,10],[0,102,11]],[[0,1,6],[1,2,6],[2,3,6],[3,4,6],[4,5,6]],X,1,()=>0,.29);let ce=c(d,"tail",0,122,-139),te=[[0,17,0,0,41,42],[120,-4,-81,6,49,52],[231,5,-106,-12,56,54],[333,39,-92,-30,56,57],[412,99,-56,-49,41,59],[460,191,-5,-60,22,62],[484,303,48,-65,9,65],[493,418,89,-66,5,68],[505,515,127,-70,19,72],[532,587,164,-74,45,87],[571,623,191,-62,76,108],[617,649,213,-44,105,126],[669,665,232,-22,113,134],[724,665,248,2,125,132],[770,650,260,24,121,117],[810,626,270,30,97,87],[841,607,276,24,62,54],[861,598,279,0,0,0]].map(([U,j,be,Re,De,Ie])=>Array.from({length:12},(N,B)=>{let V=B*lt/6;return[U+Re*ot(V),j+De*ot(V),be+Ie*ke(V)]}));x(ce,te,16354229,.69,(U,j)=>.38*st((276-U)/160)+.08*st((j-460)/70)*st((620-j)/90),.26,ie);function ie(U,j){return j>=10?es:16354229}let ae=c(y,"book");for(let U of[-1,1]){let j=e(ae,U*71,0,0);if(j.rotation.y=-U*.29,o(j,0,0,0,145,183,28,16774631,7),o(j,0,0,16,151,194,10,8485853,4),o(j,0,0,22,125,165,3,12171007,4),U===1){o(j,0,16,25,69,43,3,16775151);for(let be of[-1,1])o(j,be*17,25,28,41,6,4,15169966).rotation.z=be*.55}}o(ae,0,0,3,19,193,39,6773416,7);let we=[[],[]];for(let U=0;U<2;U++)for(let j of[-1,1]){let be=e(p,j*193,670,357);be.rotation.y=j*.38;let Re=U?29:-14;H(be,[[-78,0,0],[-48,Re*.74,8],[0,Re,12],[48,Re*.74,8],[78,0,0]],13,Rn,12,8,.1,()=>0,.4,5);for(let De of[-78,78])w(be,De,0,0,13,13,13,Rn,9,6,.2,()=>0,.4,5);we[U].push(be)}let ge=c(p,"jaw",0,524,364);w(ge,0,0,0,43,43,16,Rn,16,10,.15,()=>0,.36,5);let ye=e(ge);w(ye,0,-20,14,25,12,5,16744611,14,8,.21);let Ze=c(y,"cup"),se=[];C(Ze,[[-85,0,0],[-81,83,83],[-71,98,98],[61,124,113],[75,124,113],[75,111,99],[57,109,99],[57,0,0]],10018293,18,1,.35),w(Ze,0,62,0,109,4,98,11359035),H(Ze,[[102,42,0],[158,42,0],[167,-9,0],[103,-49,0]],14,7983086,12,8,.26,()=>0,.24,4);for(let U of[-1,1])w(Ze,15*U,0,113,13,35,6,16776410);for(let U=0;U<3;U++){let j=e(Ze);w(j,0,0,0,13,16,13,16774893,7,6),se.push(j)}let he=new Map([["letter",g],["book",ae],["cup",Ze]]),fe=e(l);for(let U of[-1,1]){let j=e(fe);j.rotation.z=U*lt/4,w(j,0,0,0,.052,.19,.043,16769134,8,8,.48,()=>0,.4,1)}w(fe,0,0,0,.091,.091,.09,16776925,10,10,.5,()=>0,.6,1);let Me=Array.from({length:5},()=>{let U=e(fe);return w(U,0,0,0,.025,.025,.025,16756022,7,7,.5,()=>0,.4,1),U}),Ne=e(l);for(let U of[-1,1]){let j=e(Ne);j.rotation.z=-U*.73,w(j,U*.037,0,0,.083,.145,.066,16733845)}let Be=e(ae);o(Be,70,0,-17,139,177,4,16773055,1);function O(U,j){if(he.has(U))throw Error("Duplicate prop");y.add(j),he.set(U,j)}function Se(U,j,be,Re,De,Ie,N={}){let B=N.ride,V=Re||B?{face:N.face||"neutral",prop:N.prop||"none",speed:0,stride:0,x:0,z:0,yaw:0,headTurn:0,read:0,focus:0,action:B?"ride":"pose",grip:N.prop&&N.prop!=="none"?1:0,release:0,offer:0}:N.life,{nap:re=0,stretch:K=0,eager:ue=0,play:W=0,swat:ee=0,hop:oe=0,rest:me=0,groom:Ae=0,sip:Ce=0,tea:Ue=0,friend:He=0,extra:R=0,check:Y=0}=V,ne=V.pet||0,Ee=ke(2.17*U+.21*ke(U*.71)),Te=Math.pow(Math.max(0,ot(U*2.5+.47*ke(U*2.2))),19),Fe=Ae*(.56+.42*ke(7.31*me)),ve=re*(.72+.27*ke(me*1.72)),D=oe+.06*R*(1+ke(U*13)),G=W*(1-V.focus);fe.visible=G>.01,fe.position.set(1.42*V.track||0,1.06+.57*ot(me*2.34)+ee*.44,1.07),fe.scale.setScalar(.03+G*(.96+.16*ke(U*9))),fe.rotation.z=.36*ke(U*3),Me.forEach((Pe,Ke)=>{let Rt=(Ke*.2+U*1.32)%1;Pe.position.set(.31*ke(7*Ke)*Rt,-.42*Rt,.31*ot(7*Ke)*Rt),Pe.scale.setScalar(ke(Rt*lt))}),Ne.visible=!Re&&Ie<1.54&&Ie>.01,Ne.position.set(-.93+.13*ke(Ie*4),1.85+Ie*.66+.15*ne*ke(4*U),.69),Ne.scale.setScalar(Math.max(.001,ke(lt*st(Ie/1.54)))*(1+R*.45)),se.forEach((Pe,Ke)=>{let Rt=(Ke/3+U*.71)%1;Pe.position.set(53*ke(Ke*4+Rt*1.4),84+Rt*143,84+Rt*31),Pe.scale.setScalar(.01+ke(Rt*lt))}),Be.rotation.y=-lt*yi((me-2.23)/.91),Be.visible=V.read>.5&&me>2.23&&me<3.14;let{action:le,read:de,offer:pe,release:xe,speed:Le,stride:Oe,headTurn:We}=V,Je=ke(lt*st(Ie/1.18))**2,Qe=ke(lt*st(Ie/.54)),Ge=Re?U*.8:U*1.8,ht=ke(Ge*1.53),tt=Re?.3:1,ct=ne||Ie<1.1?"happy":V.face,xt=ct==="curious",ft=ct==="sleepy",Mt=ct==="talk",Bt=ct==="surprise",bt=ct==="happy",ei=!(Re&&N.fixed)&&(Re?In(ke((U+1.3)*.933))<.067:V.blink),gn=bt||ft||ei,zt=ke(Oe)*Le*(1-V.focus);l.position.set(V.x,0,V.z),l.rotation.y=V.yaw,f.position.set(.041*zt+.034*ue*ke(me*7),.14*Qe+.045*In(zt)+D,0),d.scale.y=u*(1+(Re?0:.008*Ee)+.072*K-.055*re-.06*oe),d.position.y=-.025*re,f.rotation.z=-.049*zt;for(let Pe=0;Pe<2;Pe++){let Ke=2*Pe-1;b[Pe].position.z=B?142:zt*Ke*97+re*108,b[Pe].position.y=B?43:re*24+(1-V.focus)*Le*Math.max(0,Ke*ot(Oe))*78,b[Pe].rotation.x=B?-.62:.31*Ke*zt-re*.59,v[Pe].scale.y=1+.34*K+.22*ee,v[Pe].position.z=38+74*K+55*ee,v[Pe].rotation.x=B?-1.44:.54*Ke*zt+.07*ke(Ge+Pe)-.13-1.13*K-.89*ee-.75*Y*(.75+.25*ke(me*9+Pe*lt))-(Pe?1.51*Ae:0)-.45*re,v[Pe].rotation.z=Ke*(.05+.046*ke(Ge+Pe)+1.05*K+.42*ue+(Pe?1.03*ee+1.17*He+.62*Ae+.66*Fe+1.75*Je+.65*Number(Mt):.25*Je)),I[Pe].visible=!gn,I[Pe].scale.set(Bt?1.04:1,Bt?1.14:xt&&Pe===0?.9:1,1),we[0][Pe].visible=gn&&!bt,we[1][Pe].visible=bt,E[Pe].rotation.z=Ke*(.03*ke(Ge*1.13+Pe)*tt+.12*Je-.06*Number(Bt)+.12*Number(ft)+.21*Te*(Pe?.4:1)+.13*re+.15*K+.16*ne-.086*ee)}m.position.y=684+5*ht*tt-46*ve+15*K+3*Ee*tt,m.rotation.set((Re?0:B?-.12:-.303)+tt*.029*ke(Ge)+.19*de-.2*(V.stars||0)+.26*ve-.19*K-.092*Ce-.17*G*ot(me*2.34)+.18*G+.12*Fe+.047*He*ke(me*9)+.1*Number(ft)+.031*Number(Mt)*ke(7*Ge)-.1*Je,We+tt*(.11-.08*re)*ke(Ge*.71)+.065*de*ke(Ge*1.75)+.18*Ae,tt*.042*ke(Ge*.9)+.17*Je+.15*Number(xt)-.105*Number(ft)-.19*ve-.1*ee-.14*Fe+.19*ne*ke(4*U)),ce.visible=!B,ce.rotation.x=tt*(.117-.085*re)*ke(Ge*1.3-.4)-.092*zt+.16*re,ce.rotation.z=tt*.047*ke(Ge)+.16*Je+.086*zt-.31*re+.08*K+.14*ue*ke(me*6.3)+.14*ee,ce.rotation.y=.13*tt*ke(Ge*.72)+.14*Te+.19*G*ke(me*4)-.32*re,k.visible=!Bt&&K<.65,k.scale.set(bt?1.1:1,Mt?.79:1,1),ge.visible=Bt||Mt||K>.65,ge.position.y=Bt||K>.65?534:504,ge.scale.set(Bt?.77:1,Bt?.94:K>.65?K:.37+.33*(1+ke(U*16+ke(U*5))),1),ye.visible=Mt;let je=V.grip>.12&&!B;for(let Pe of v)Pe.visible=!je;A.visible=je,y.visible=je;for(let[Pe,Ke]of he)Ke.visible=Pe===V.prop;let Xe=4*ht*tt+22*Je+28*pe+22*de+96*Ce;if(A.position.y=Xe,y.position.set(0,289+Xe+xe*112+156*ke(xe*lt),335+xe*176+20*de+103*Ce),y.rotation.x=-.24*ke(xe*lt)-.17*de-.29*Ce,y.scale.setScalar(Math.max(.001,V.grip*(1-.48*xe)*(1-yi((xe-.88)/.12)))),q.scale.x=1.02-Qe*.26-oe*.6+.13*re,l.children.forEach(Pe=>{Pe.form?.mode===3&&(Pe.visible=!B)}),V.peek!=null){let Pe=V.peek,Ke=yi((Pe-.12)/1.12)*(1-yi((Pe-3.01)/1.14)),Rt=hs=>Math.exp(-Math.pow((Pe-hs)/.108,2)),bi=Rt(1.72)+Rt(2.2),wa=4.1,Sa=-.82,Ea=wa*ot(.441)-Sa*ke(.441);if(l.position.lerp(new $(-Ea*ke(be),Sa*ot(.441)+wa*ke(.441)-1.45,Ea*ot(be)),Ke),l.rotation.y+=Math.atan2(ke(-be-l.rotation.y),ot(-be-l.rotation.y))*Ke,l.scale.setScalar(1+Ke*1.16),f.rotation.x=-.25*Ke,f.position.y+=Ke*(.04*bi-.24+.028*ke(5*Pe)),m.rotation.y*=1-Ke,m.rotation.z+=Ke*(.1+.065*ke(4*Pe)),m.rotation.x+=.09*Ke,q.visible=Ke<.06,Ke>.28){A.visible=y.visible=!1;for(let hs of v)hs.visible=!0}let ti=v[1],Ji=yi((Pe-.88)/.54)*(1-yi((Pe-2.42)/.52));ti.rotation.x+=(-2.52+.92*bi-ti.rotation.x)*Ji,ti.rotation.z+=(.88+.12*bi-ti.rotation.z)*Ji,ti.position.z+=Ji*(30+25*bi),ti.scale.y+=.28*Ji+.16*bi}else l.scale.setScalar(1),f.rotation.x=0;return V}return{scene:l,unit:u,tick:Se,joints:h,attach:O,anchor(U){return T.set(0,312,0).applyMatrix4(m.matrixWorld).applyMatrix4(s),{front:a.elements[2]*l.position.x+a.elements[10]*l.position.z>.22,x:.5+T.x/U,y:.5-T.y/U*852/736,r:1.03/U,h:1.31/U}}}}var Xi=new $;function Yt(r,e,t,n,i,s){let a=2*Math.PI*i/4,o=Math.max(s-2*i,0),h=Math.PI/4;Xi.copy(e),Xi[n]=0,Xi.normalize();let c=.5*a/(a+o),l=1-Xi.angleTo(r)/h;return Math.sign(Xi[t])===1?l*c:o/(a+o)+c+c*(1-l)}var ts=class r extends Gn{constructor(e=1,t=1,n=1,i=2,s=.1){let a=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let h=new $,c=new $,l=new $(e,t,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,m=f.length/6,p=new $,y=.5/a;for(let g=0,A=0;g<f.length;g+=3,A+=2)switch(h.fromArray(f,g),c.copy(h),c.x-=Math.sign(c.x)*y,c.y-=Math.sign(c.y)*y,c.z-=Math.sign(c.z)*y,c.normalize(),f[g+0]=l.x*Math.sign(h.x)+c.x*s,f[g+1]=l.y*Math.sign(h.y)+c.y*s,f[g+2]=l.z*Math.sign(h.z)+c.z*s,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/m)){case 0:p.set(1,0,0),u[A+0]=Yt(p,c,"z","y",s,n),u[A+1]=1-Yt(p,c,"y","z",s,t);break;case 1:p.set(-1,0,0),u[A+0]=1-Yt(p,c,"z","y",s,n),u[A+1]=1-Yt(p,c,"y","z",s,t);break;case 2:p.set(0,1,0),u[A+0]=1-Yt(p,c,"x","z",s,e),u[A+1]=Yt(p,c,"z","x",s,n);break;case 3:p.set(0,-1,0),u[A+0]=1-Yt(p,c,"x","z",s,e),u[A+1]=1-Yt(p,c,"z","x",s,n);break;case 4:p.set(0,0,1),u[A+0]=1-Yt(p,c,"x","y",s,e),u[A+1]=1-Yt(p,c,"y","x",s,t);break;case 5:p.set(0,0,-1),u[A+0]=Yt(p,c,"x","y",s,e),u[A+1]=1-Yt(p,c,"y","x",s,t);break}}static fromJSON(e){return new r(e.width,e.height,e.depth,e.segments,e.radius)}};var Ct=Math.PI,qe=Math.sin,$t=Math.cos,fa=Math.abs,Ft=16775675,ns=16772538;var pa=2105425,vc={morning:["#7b9fef","#a8dcff","#ffdcdb","#ffe69e",1,.985,.94],noon:["#4f59dd","#7da6ff","#aeceff","#ffbdf6",1,1,1],dusk:["#5146b4","#ef84ac","#ffc88d","#ff9a92",1,.86,.82],night:["#171a68","#4c48c1","#704bd4","#eea2f7",.78,.79,.99],late:["#101447","#272e8a","#4a4eac","#9064de",.56,.61,.89]};function Cf(r,e){let t=vc[e],n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),s=i.createLinearGradient(80,0,400,512);t.slice(0,4).forEach((l,f)=>s.addColorStop(f/3,l)),i.fillStyle=s,i.fillRect(0,0,512,512);let a=8578,o=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296;function h(l,f,d,u){let m=i.createRadialGradient(l,f,0,l,f,d);m.addColorStop(0,u),m.addColorStop(1,"transparent"),i.fillStyle=m,i.fillRect(l-d,f-d,2*d,2*d)}i.globalCompositeOperation="lighter";for(let l=0;l<(e==="late"?90:e==="night"?165:63);l++){let f=o()*512;h(f,396-.51*f+100*(o()+o()-1),o()*73+12,"#fa62bc20")}for(let l=0;l<560;l++){let f=512*o(),d=512*o(),u=o()*1.6;i.fillStyle="rgba(232,247,255,"+(.32+o()*.68)+")",i.beginPath(),i.arc(f,d,u,0,Ct*2),i.fill(),l%29===0&&(h(f,d,17,"#e5a2ffad"),i.fillRect(f-6,d-1,12,2),i.fillRect(f-1,d-8,2,16))}i.globalCompositeOperation="source-over",i.translate(...{morning:[312,201],noon:[271,141],dusk:[284,227],night:[289,173],late:[224,155]}[e]),i.rotate(-.38);let c=i.createLinearGradient(0,-48,0,46);c.addColorStop(0,"#fff7dc"),c.addColorStop(.55,"#ffb4e3"),c.addColorStop(1,"#9870ed"),h(0,0,96,"#ffbfed99"),i.fillStyle=c,i.beginPath(),i.arc(0,0,44,0,2*Ct),i.fill(),i.strokeStyle="#ffefc7",i.lineWidth=5,i.beginPath(),i.ellipse(0,0,79,16,0,-1,Ct+1),i.stroke(),new Uint8Array(r.memory.buffer,r.stars(),512*512*4).set(i.getImageData(0,0,512,512).data)}async function xc(r){let{instance:e}=await WebAssembly.instantiate(await(await fetch("room.wasm?m=12")).arrayBuffer()),t=e.exports,n=t.memory.buffer,i=new Float32Array(n,t.matrix(),25),s=new Ve,a=new Tt,o,h="",c=xr(),l=0,f=0,d=new Float32Array(n,t.contact(),24e4),u=new Map,m=new Float32Array(n,t.geometry(),24e4*6),p=new Uint32Array(n,t.tris(),6e5);function y(N,B){if(u.has(N))return u.get(N);let V=B(),re=V.attributes.position,K=V.attributes.normal,ue={v:l,n:re.count,t:f,count:V.index?.count||re.count};if(l+ue.n>24e4||f+ue.count>6e5)throw Error("Room geometry capacity exceeded");for(let W=0;W<re.count;W++,l++)m.set(re.array.subarray(W*3,W*3+3),l*6),m.set(K.array.subarray(W*3,W*3+3),l*6+3),V.ao&&(d[l]=V.ao[W]);if(V.index)p.set(V.index.array,f);else for(let W=0;W<ue.count;W++)p[f+W]=W;return f+=ue.count,u.set(N,ue),ue}function g(N,B=0,V=0,re=0){let K=new pn;return N.add(K),K.position.set(B,V,re),K}function A(N,B,V,re,K,ue,W=.16,ee=0){let oe=new en;return N.add(oe),oe.position.set(re,K,ue),oe.form={...B,col:V,gloss:W,mode:ee},oe}function v(N,B,V,re,K,ue,W,ee,oe=0,me=.24){let Ae=oe?y([K,ue,W,oe].join(","),()=>new ts(K,ue,W,1,oe)):y("box",()=>new Gn),Ce=A(N,Ae,ee,B,V,re,me);return oe||Ce.scale.set(K,ue,W),Ce}function E(N,B,V,re,K,ue,W,ee,oe=.22){let me=A(N,y("egg",()=>new xi(1,20,14)),ee,B,V,re,oe);return me.scale.set(K,ue,W),me}function I(N,B,V,re,K=.25){let ue=y(JSON.stringify(B)+"r"+V,()=>new qn(new An(B.map(W=>new $(...W))),Math.max(8,B.length*2),V,7,!1));return A(N,ue,re,0,0,0,K)}function b(N,B,V,re,K,ue,W,ee=K){let oe=A(N,y("c"+ee/K,()=>new Bi(1,ee/K,1,24)),W,B,V,re);return oe.scale.set(K,ue,K),oe}let T=(N,B,V)=>{let re=Math.min(1,Math.max(0,(N-B)/(V-B)));return re*re*(3-2*re)},M=(N,B,V,re,K)=>T(N,B,V)-T(N,re,K),_=(N,B,V)=>N+Math.atan2(qe(B-N),$t(B-N))*V,S=(N,B,V,re,K,ue=.4,W=.018)=>{let ee=A(N,y("shadow",()=>new Gi(2,2).rotateX(-Ct/2)),10037113,B,W,V,ue,3);return ee.scale.set(re,1,K),ee},x=new pn,C=new pn,w=g(x,-2.87,0,0),H=g(x,0,0,-2.87),z=g(x,-2.87,0,0),q=g(x,0,0,-2.87);z.rotation.y=Ct/2,w.rotation.y=Ct/2;let k=g(x);v(k,0,-.16,0,6.07,.3,6.07,16351941,.075,.8);for(let N=0;N<8;N++)for(let B=0;B<8;B++)v(k,(N-3.5)*.75,-.036,(B-3.5)*.75,.748,.073,.748,(N+B)%2?16750278:16756441,.022,.36);for(let N of[-1,1]){for(let B of[-.258,-.042])v(k,0,B,3.028*N,5.97,.019,.014,16771326),v(k,3.028*N,B,0,.014,.019,5.97,16771326);for(let B=1;B<8;B++)v(k,(B-4)*.75,-.15,3.032*N,.012,.22,.012,16767487),v(k,3.032*N,-.15,(B-4)*.75,.012,.22,.012,16767487)}function F(N,B,V,re,K,ue){let W=g(N,B,V,re);v(W,0,0,0,K,K,K,ue,.04,.77);for(let ee of[-1,1])for(let oe of[-1,1])v(W,0,ee*K/2,oe*K/2,K,.018,.018,16772863),v(W,ee*K/2,0,oe*K/2,.018,K,.018,16772863),v(W,ee*K/2,oe*K/2,0,.018,.018,K,16772863);return W}let L=[[-2.3,1.91,.57],[2.18,-2.22,.62],[1.99,1.75,.51],[-1.12,2.44,.32],[-1.95,-1.85,.49],[2.44,.21,.34]].map(([N,B,V],re)=>F(C,N,-.75,B,V,re%2?15112935:11841532));v(k,0,-.42,0,4.12,.42,4.12,12355042,.09,.8);function X(N,B,V,re,K,ue,W=!1){let ee=g(N,B,0,0),oe=Array.from({length:33},(Ue,He)=>[V*.5*$t(He*Ct/32),re+K*qe(He*Ct/32),0]),me=y("arch"+V,()=>{let Ue=new At,He=[],R=[];for(let Y=0;Y<oe.length;Y++){let[ne,Ee]=oe[Y];if(He.push(ne/V,-.5,0,ne/V,Ee/(re+K)-.5,0),Y){let Te=2*Y;R.push(Te-2,Te-1,Te,Te,Te-1,Te+1)}}return Ue.setIndex(R),Ue.setAttribute("position",new nt(He,3)),Ue.computeVertexNormals(),Ue});A(ee,me,ue,0,(re+K)/2,0,.08,W?2:1).scale.set(V,re+K,1);let Ce=[[V/2,.01,0],[V/2,re*.88,0],...oe,[-V/2,re*.88,0],[-V/2,.01,0]];if(I(ee,Ce,.105,W?9864174:15434689,.68),I(ee,Ce,.043,W?15782655:16766185,.55).position.z=.088,I(ee,Ce,.023,Ft,.15).position.z=.124,!W){for(let Ue of[-1,0,1]){let He=re+K*Math.sqrt(1-Ue*Ue*.31);v(ee,Ue*V*.277,He/2,.03,.061,He,.075,14385595,.016),v(ee,Ue*V*.277,He/2,.075,.022,He,.015,16774907)}v(ee,0,re*.94,.05,V,.062,.075,14189765,.012),v(ee,0,re*.94,.09,V,.02,.02,Ft)}v(ee,0,.12,.1,V+.14,.19,.25,16754644,.038)}X(w,.36,4.63,2.31,1.09,16767981),X(H,.12,3.65,2.05,1.47,5652906,!0);for(let[N,B,V]of[[w,-2.39,1],[H,2.48,.95],[H,-2.44,.84]])v(N,B,.49,0,V,.97,.11,16760031,.035,.59),v(N,B,.97,0,V,.055,.15,16772351,.018,.75);let J=g(w,1.19,.02,.37);v(J,0,1.01,0,2.09,2,.51,13588376,.05);for(let N of[1.37,2.03,.71])v(J,0,N,.02,2.18,.072,.62,16755924,.022);for(let N=0;N<11;N++)for(let B of[0,1]){let V=.35+.19*fa(qe(N*4+B));v(J,-.89+N*.174,.75+B*.66+V*.5,.29,.146,V,.22,[14385339,16225731,11113179,16761565,16764060][(N+B*3)%5],.013),v(J,-.89+N*.174,.84+B*.66,.405,.116,.025,.016,16772341)}let P=g(z,.58,0,1.09);S(P,0,0,1.75,.91,.55),v(P,0,.43,-.51,2.63,.94,.37,16082590,.16),v(P,0,.29,0,2.64,.36,1.04,15160727,.13);for(let N of[-1,1]){v(P,N*.525,.86,-.4,1.05,.79,.33,16746676,.15).rotation.x=-.13,v(P,N*.52,.53,.05,1.03,.25,.92,16751300,.11),v(P,N*1.2,.57,0,.35,.73,1.14,16744624,.11);for(let B of[-1,1])b(P,N*1.03,.095,B*.37,.071,.19,13587357)}v(P,.68,.88,-.09,.57,.52,.24,ns,.116).rotation.z=.25;let Q=g(w,-1.76,0,.49);S(Q,0,0,.64,.57),b(Q,0,.35,0,.36,.66,12100078,.26),b(Q,0,.65,0,.38,.074,16569850),b(Q,0,.69,0,.31,.024,7627949);for(let N=0;N<9;N++)b(Q,0,.76+N*.17,0,.09,.17,N%2?7625640:8877254,.128);for(let N=0;N<12;N++){let B=g(Q,0,2.12,0);B.rotation.y=N*2.4;let V=[],re=[];for(let K=0;K<=9;K++){let ue=K/9,W=.158*qe(ue*Ct)**.74,ee=.62*qe(2.9*ue)+ue*(N%2?.47:-.28),oe=ue*(N%2?.66:1.02);if(V.push(oe,ee,-W,oe,ee+.55*W,0,oe,ee,W),K)for(let me=0;me<2;me++){let Ae=K*3+me;re.push(Ae-3,Ae-2,Ae,Ae,Ae-2,Ae+1)}}A(B,y("leaf"+N%2,()=>{let K=new At;return K.setAttribute("position",new nt(V,3)),K.setIndex(re),K.computeVertexNormals(),K}),[11573990,9476325,9073100][N%3],0,0,0,.47)}let ce=g(q,.74,0,.68);S(ce,0,0,1.43,.68,.42);for(let N of[-.86,.86])for(let B of[-.31,.31])v(ce,N,.47,B,.11,.93,.11,14844866,.03);v(ce,0,.96,0,2.13,.15,1.04,16755418,.065);let Z=g(ce,.23,1.08,-.12);Z.rotation.y=-.22,v(Z,0,.02,0,.64,.14,.52,14128601,.05),v(Z,0,.54,0,1.08,.93,.65,16767983,.12,.6),v(Z,0,.56,.33,.91,.72,.07,6769042,.034),v(Z,0,.56,.37,.8,.6,.04,5723834,.02),v(Z,0,.56,.396,.4,.26,.014,16770796);for(let N of[-1,1])v(Z,N*.094,.626,.408,.235,.026,.018,16739751).rotation.z=N*.58;v(ce,.2,1.073,.34,.94,.081,.3,Ft,.03);for(let N=0;N<9;N++)for(let B=0;B<3;B++)v(ce,-.183+N*.095,1.12,.248+B*.091,.08,.024,.071,16230870);v(ce,0,.65,-.35,1.82,.44,.1,15699649,.046);for(let N of[-1,1])v(ce,N*.44,.68,-.417,.83,.31,.06,16758486,.025),E(ce,N*.44,.68,-.459,.059,.059,.039,ns,.74);for(let N=-2;N<=2;N++)v(Z,N*.096,.6,-.329,.036,.28,.02,11306680,.009);let te=g(x,-2.39,.01,-2.33);S(te,0,0,.75,.74);for(let N=0;N<3;N++){let B=g(te,0,N*.129+.076,0);B.rotation.y=.17*N,v(B,0,0,0,.67,.113,.74,[11766998,16745388,8360427][N],.023),v(B,-.02,0,0,.66,.066,.746,Ft)}let ie=g(x,2.44,.016,2.44);ie.rotation.y=-2.36,S(ie,0,0,.52,.43),b(ie,0,.048,0,.22,.09,15492522),b(ie,0,.275,0,.056,.48,12160987),v(ie,0,.66,0,.58,.43,.39,16736671,.12,.48);for(let N of[-1,1]){v(ie,0,.66,N*.196,.306,.193,.021,Ft,.01);for(let B of[-1,1])v(ie,B*.077,.705,N*.21,.189,.02,.014,16738721).rotation.z=B*.54}v(ie,0,.892,0,.415,.018,.07,8597870,.009);let ae=g(C,2.661,.673,2.254);ae.rotation.y=-2.36;let we=g(ae);b(we,0,.227,0,.022,.45,9981842),v(we,.099,.422,0,.24,.152,.025,16736409,.012),E(we,0,0,0,.065,.065,.06,ns);let ge=Array.from({length:9},(N,B)=>{let V=g(C);for(let re=0;re<2;re++)E(V,0,0,0,.027,.117,.026,B%3?16774845:Ft).rotation.z=re*Ct/2;return V}),ye=g(w,1.72,0,.88);b(ye,0,2.8,0,.022,1.02,11299753),b(ye,0,2.45,0,.11,.12,16755320);let Ze=g(C,-1.99,2.18,-1.72);E(Ze,0,0,0,.31,.31,.31,16773046,.57).form.mode=1;let se=g(C,.97,2.4,-2.13);v(se,0,0,0,.46,.29,.04,16774652,.018);for(let N of[-1,1])v(se,N*.11,.06,.027,.26,.03,.02,16206492).rotation.z=N*.59;let he=Array.from({length:3},()=>{let N=g(C);for(let B of[-1,1])v(N,0,.092*B,0,.18,.044,.045,16773286,.018);return v(N,0,0,0,.25,.044,.045,16773286,.018).rotation.z=.84,N});function fe(N,B,V,re,K,ue){let W=g(C,B,0,V);W.scale.setScalar(re);let ee=S(W,0,0,1.28,.91,.52,.035);S(W,0,0,.64,.41,.56,.042);let oe=g(W),me=g(oe,0,1.23,.02),Ae=[],Ce=[],Ue=[],He=[],R=N===1,Y=N===2,ne=N===3;E(me,0,0,0,.79,.6,.572,K,.26);let Ee=g(oe,0,.39,-.19);ne?(E(Ee,.63,.19,0,.27,.56,.26,K).rotation.z=-.79,E(Ee,.94,.51,0,.213,.267,.204,Ft).rotation.z=-.79):E(Ee,.04,.1,-.26,.245,.245,.245,Ft),E(oe,0,.49,0,.43,.49,.35,K),E(oe,0,.48,.21,.308,.34,.18,Ft);let Te=g(me,0,-.178,.552);E(me,0,-.141,.507,ne?.31:.237,.178,.092,Ft),E(Te,0,.102,.048,.068,.043,.031,pa),Te.position.z+=.052,I(Te,[[-.14,.034,0],[-.109,-.003,0],[-.05,-.006,0],[0,.032,0],[.049,-.006,0],[.107,-.004,0],[.14,.034,0]],.024,pa,.04);let Fe=E(Te,0,-.008,-.01,.075,.068,.022,11609952,.02);for(let de of[-1,1]){let pe=g(me,(Y?.561:R?.304:.37)*de,.345,0);if(He.push(pe),Y)E(pe,0,.065,0,.263,.251,.168,K),E(pe,0,.074,.083,.174,.157,.104,ue);else if(R)E(pe,0,.414,0,.215,.592,.153,K),E(pe,0,.448,.07,.127,.438,.104,ue);else{let Oe=y("pointed",()=>{let Qe=new xi(1,16,14),Ge=Qe.attributes.position;for(let ht=0;ht<Ge.count;ht++){let tt=1-.51*Ge.getY(ht);Ge.setX(ht,Ge.getX(ht)*tt),Ge.setZ(ht,Ge.getZ(ht)*tt)}return Qe.computeVertexNormals(),Qe});A(pe,Oe,K,0,.229,0,.16).scale.set(.274,ne?.462:.602,.219),A(pe,Oe,ue,0,.208,.12,.1).scale.set(.163,ne?.316:.39,.125)}let xe=g(me,.298*de,.044,.51);xe.rotation.y=de*.282,Ue.push(xe),E(xe,0,0,.036,.086,.126,.064,pa,.13),E(xe,-.032,.053,.095,.024,.026,.014,Ft,.03).form.mode=1,E(me,.48*de,-.115,.443,.104,.056,.027,16753583,.06).rotation.y=de*.57,Ae.push(E(W,.235*de,.106,.093,.175,.114,.206,K));let Le=g(oe,de*.34,.59,.175);Ce.push(Le),E(Le,0,-.101,.085,.124,.188,.153,K).rotation.x=-.28,ne&&E(Le,0,-.19,.141,.111,.099,.125,Ft)}if(R){for(let de of[-1,1])E(me,.407+de*.106,.499,.211,.134,.105,.061,6414299).rotation.z=de*.43;E(me,.407,.499,.277,.075,.072,.046,ns)}Y&&(b(oe,0,.698,0,.433,.146,8940772),v(oe,.176,.553,.358,.14,.32,.068,12032255,.026).rotation.z=.36);let ve=new $,D=Y?Array.from({length:3},(de,pe)=>{let xe=g(C);return E(xe,0,0,0,.079,.079,.075,12312575,.74),E(xe,-.029,.042,.053,.019,.019,.019,Ft),xe}):[],G=-1,le=0;return{root:W,point:ve,tick(de,pe,xe){let Le=de*(1.95+N*.21)+N*1.7,Oe=qe(de*.94+N*2.11),We=qe(Le*1.24),Je=Math.max(0,$t(Le*.91))**8*(pe?.135:.057);le+=(Number(pe)-le)*(1-Math.exp(-8*Math.max(0,Math.min(.25,de-G)))),G=de;let Qe=de%42,Ge=Y?M(Qe,6,7.8,17,19)*(1-le):0,ht=ne?M(Qe,3,5,14,16):0,tt=ne?M(Qe,5,5.6,13.4,14):0,ct=R?M(Qe,22,24,31,33):0,xt=R?M(Qe,2,4.5,10.5,13)+M(Qe,25,27,30,32):0,ft=R?qe(Ct*xt):ne?qe(Ct*ht):0,Mt=ft*Math.abs(qe(7*de))*(R?.31:.12),Bt=Y?P.scale.y*.65:0;W.position.set(B+.048*Oe+(R?.38*xt:ne?-.64*ht:0),Bt,V+.042*$t(de*1.05+N*2.11)-(R?.52*xt:ne?.39*ht:0));let bt=-xe+.47*qe(xe+.69813)*(1-le)+qe(Le*.65)*.17+(R?.29:ne?-.21:0),Kn=ne?M(Qe,2.3,3.3,13.9,14.9):0,ei=ne?Kn:R?ct:.64*Ge;W.rotation.y=_(bt,ne?3.4:R?2.86:1.1,ei*(1-le));let gn=Ge*.18;oe.position.y=.02+.025*We+Je+Mt-gn,me.rotation.x=-.365+.054*qe(Le*1.38)+.062*le*qe(Le*3)+Ge*.53+.18*tt-.32*ct,me.rotation.y=.13*$t(Le*.96)+qe(de*2.2)*.13*tt,me.rotation.z=.065*We+.29*Ge;let zt=fa(qe(de*.864+N*1.472+.51));for(let je=0;je<2;je++){let Xe=je*2-1;Ue[je].scale.y=Math.max(.069,Math.min(1,zt*13+.055)*(1-Ge)),He[je].rotation.z=Xe*(R?-.21:ne?-.31:-.082)+.075*qe(Le*1.72+Xe)+Xe*(Mt*.87+Ge*.12),Ce[je].rotation.z=Xe*(.25+.16*We+le*(1+.65*qe(3*Le))+Mt),Ce[je].rotation.x=-tt*(1.89+.48*qe(de*10+je*Ct)),Ce[je].position.y=.59+.51*tt,Ae[je].position.y=.112+Je+Mt+.05*Math.max(0,Xe*qe(Le*1.78))+.09*ft*Math.max(0,Xe*qe(de*9)),Ae[je].position.z=.093+gn+.144*ft*Xe*$t(de*9)}for(let je=0;je<D.length;je++){let Xe=D[je],Pe=(de*.57+je/3)%1;Xe.visible=Ge>.05&&W.visible,Xe.position.copy(W.position),Xe.position.y+=1.19+.81*Pe,Xe.position.x+=.44+.14*qe(4*Pe),Xe.position.z+=.39,Xe.scale.setScalar((.58+Pe)*Ge*qe(Ct*Pe))}Ee.rotation.z=.19*We,Ee.rotation.y=.35*qe(Le*.98),Fe.scale.y=.006+le*(.042+.032*qe(de*18)),ee.scale.x=1.02-Je-Mt*.64},anchor(){return ve.set(0,.62,0).applyMatrix4(me.matrixWorld).applyMatrix4(Me),{front:Ne.elements[2]*W.position.x+Ne.elements[10]*W.position.z>.35,x:.5+ve.x/j,y:.5-ve.y/j*852/736,r:re/j,h:re*(R?1.33:1.08)/j}}}}let Me=new Tt,Ne=new Tt,Be=r.getContext("2d",{alpha:!1}),O=gc({actors:C,group:g,obj:A,shape:y,shadow:S,view:Me,rot:Ne,box:v}),Se,U=[O,fe(1,-1.34,2.25,.743,16774117,16754877),fe(2,-1.54,-.21,.785,7459327,12363004),fe(3,2.13,-.94,.81,16751173,16769968)],j=9.25,be="",Re,De=[];function Ie(N){N.updateMatrixWorld(!0),N.traverseVisible(B=>{if(!B.form)return;let{v:V,n:re,t:K,count:ue,col:W,gloss:ee,mode:oe}=B.form;a.multiplyMatrices(Me,B.matrixWorld),i.set(a.elements),i.set(s.getNormalMatrix(a).elements,16),t.object(V,re,K,ue,W,ee,oe)})}return(N,B,V,re,K=!1,ue=99,W={})=>{let ee=B-.69813,oe=.441,me=Math.max(1,Math.min(1160,Math.round(re))),Ae=Math.round(me*736/852);if((r.width!==me||!Re)&&(r.width=me,r.height=Ae,Re=new ImageData(new Uint8ClampedArray(n,t.image(),me*Ae*4),me,Ae)),W.ride)return Se??=uc({shape:y,obj:A,group:g,box:v,ball:E,tube:I,shadow:S,cyl:b}),O.scene.parent!==Se.seat&&Se.seat.add(O.scene),j=7.35,Me.makeRotationX(.245).multiply(Ne.makeRotationY(B+.55)),Me.elements[13]=-1.31,t.begin(me,Ae,j,0),be="",O.tick(N,!1,0,!0,B,ue,{...W,prop:"none"}),Se.update(N),Ie(Se.world),Be.putImageData(Re,0,0),[];O.scene.parent!==C&&C.add(O.scene);let Ce=W.visitor||0;if(O.scene.visible=!Ce,U.slice(1).forEach((ve,D)=>{ve.root.visible=!Ce||Ce===D+1}),K)return j=1830*O.unit,Me.makeRotationX(.126).multiply(Ne.makeRotationY(B-.204)),Me.elements[13]=-690*O.unit,Me.elements[12]=-185*$t(B-.204)*O.unit,t.begin(me,Ae,j,0),be="",O.tick(N,!1,0,!0,B,ue,W),Ie(O.scene),Be.putImageData(Re,0,0),[];j=9.25,Me.makeRotationX(oe).multiply(Ne.makeRotationY(ee)),Me.elements[13]=-.89,w.visible=qe(ee)<-.06,H.visible=$t(ee)>.06,Z.visible=$t(ee)>-.16,P.scale.y=.72+.28*Math.min(1,Math.max(0,1-qe(ee)*2));let Ue=W.life||c.sample(W.roomClock??N,N,ee,ue,V===0,vr(Date.now())),He=Ue.phase,R=W.finish,Y=He+"/"+(R||"home");if(Y!==h){W.createInteriors&&!o&&(o=W.createInteriors({tile:k,left:w,right:H,shelf:J,couch:P,desk:ce,plant:Q,group:g,ball:E,tube:I,box:v})),o?.(R),h=Y,Cf(t,He);let[,,,,ve,D,G]=vc[He],le=(de,pe)=>{if(!de.form||de.form.mode===2||de.form.mode===3)return;let xe=de.form,Le=xe.base??=xe.col,Oe=We=>1-pe*(1-We);xe.col=Math.round((Le>>16)*Oe(ve))*65536+Math.round((Le>>8&255)*Oe(D))*256+Math.round((Le&255)*Oe(G))};x.traverse(de=>le(de,1));for(let de of U.slice(1))de.root.traverse(pe=>le(pe,.56))}let ne=me+"/"+B+"/"+Y;t.begin(me,Ae,j,ne===be?1:0),ne!==be&&(Ie(x),t.save(),be=ne);for(let ve=0;ve<L.length;ve++)L[ve].position.y=-.765+.106*qe(N*1.36+ve);let Ee=Ue.postTime,Te=He==="night"||He==="late";Ze.scale.setScalar((Te?1.11:1)+.037*qe(N*2.8)),Ze.visible=w.visible;let Fe=Ue.action==="receive"||Ue.action==="check";se.visible=Z.visible&&Fe,se.position.y=2.39+.08*qe(N*6.2),se.scale.setScalar(.75+.19*qe(N*5));for(let[ve,D]of he.entries()){if(D.visible=!Ce&&Ue.nap>.15,!D.visible)continue;let G=(ve/3+N*.49)%1;D.position.set(Ue.x+.89*$t(ee)+.14*qe(G*5),1.48+1.31*G,Ue.z+.86*qe(ee)),D.scale.setScalar(Math.sin(Math.PI*G)*Ue.nap*(.68+G*.52)),D.rotation.y=-ee,D.rotation.z=.23*qe(G*5)}we.rotation.z=-1.54*(1-M(Ee,0,.54,17.6,18.2));for(let ve=0;ve<ge.length;ve++){let D=ve*2.4,G=Math.min(1,Math.max(0,(Ee-ve*.045)/1.32)),le=ge[ve];le.visible=G>0&&G<1,le.position.set(2.44+.68*qe(D)*G,.82+1.34*G-G*G*.45,2.44+.68*$t(D)*G),le.rotation.y=-ee,le.rotation.z=D+G,le.scale.setScalar(qe(Ct*G)**.78)}if(U.forEach((ve,D)=>ve.tick(N,V===D,ee,!1,B,ue,{...W,life:Ue})),!Ce&&Ue.friend>.05){let ve=U[1].root;ve.rotation.y=_(ve.rotation.y,1.48,Ue.friend),ve.position.y+=Ue.friend*.18*fa(qe(N*4))}if(Ce){let ve=U[Ce].root;ve.position.set(.65+.1*qe(N),0,.95+.1*$t(N)),ve.rotation.y=-ee+.18*qe(N*1.4)}if(Ie(C),Be.putImageData(Re,0,0),De=U.map(ve=>ve.anchor(j)),Ue.measure){let ve=0;for(let D=0;D<10;D++)for(let G=0;G<10;G++){let le=4*(Math.floor(Ae*(.18+.07*D))*me+Math.floor(me*(.18+.07*G)));ve+=Re.data[le]*.21+Re.data[le+1]*.72+Re.data[le+2]*.07}De.light=ve/25500}if(Ue.peek!=null){let ve=O.joints.pawR.getWorldPosition(new $).applyMatrix4(Me);De.contact={x:.5+ve.x/j,y:.5-ve.y/j*852/736}}De.targets=[];for(let[ve,D,G,le,de]of[["receive",2.44,.68,2.44,!0],["check",.97,1.66,-2.05,Z.visible],["stars",.14,2.59,-2.87,H.visible],["read",-1.77,.62,-.58,!0]]){if(!de)continue;let pe=new $(D,G,le).applyMatrix4(Me);De.targets.push({name:ve,x:.5+pe.x/j,y:.5-pe.y/j*852/736})}return De}}var Mc=(r,e)=>r?.querySelector(e)?.textContent.trim()||"";function yc(r,e){return[...r.querySelectorAll("dt")].find(n=>n.textContent.trim()===e)?.nextElementSibling?.textContent.trim()||""}function Rf(r){return[...r.matchAll(/(\d{4})年(\d+)月(\d+)日/g)].map(([,t,n,i])=>Number(t)*1e4+Number(n)*100+Number(i))}var bc=()=>Number(new Intl.DateTimeFormat("ja-JP",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date).replace(/\D/g,"")),_c=r=>r.replace(/^\d{4}年/,"").replace(/（[^）]*）/g,"").trim(),Yn=(r,e=24)=>[...r].length>e?[...r].slice(0,e-1).join("")+"…":r;function wc(r,e,t){let n=[...r.querySelectorAll("section:not(#post)")],i=[],s="",a,o=e.cloneNode(!0);function h(){a=bc();let l=[];function f(p,y){let g=Mc(p,"h2"),A=yc(p,y===2?"期限":"いつ"),v=yc(p,"どこ"),E=Rf(A),I=E.at(-1);if(!g||I<a||p.querySelector('[data-state="visited"]'))return;let b=!!p.querySelector('[data-act="join"][aria-pressed="true"]'),T=/相談中|未定|候補|仮決定/.test(Mc(p,".flag"))||A.includes("（仮）"),M=p.querySelector('[data-state="like"]'),_=E.length>1&&E[0]<=a?I:E[0],S=_c(A.split("〜").at(-1))+(A.includes("（仮）")?"（仮）":""),x=[];if(y===0){let[C,w]=S.split(/\s+/),H=v&&g.includes(v)?v:g;x=[C?C+"は"+H+"にゃ！":g+"にゃ！",w?w+"の予定だよ！":g+"、楽しみだね！",(v||H)+"、楽しみだね♪",C?C+"の予定を見てね！":g+"を見てね！"]}else y===2?x=[g+"、確認してね！",S?Yn(g,12)+"の期限は"+S+"だよ！":g+"、忘れずにね！"]:(x=[Yn(g,18)+(M?"、気になるね！":"、どうかな？")],S&&x.push(Yn(g,12)+"は"+S+(E.length>1?"までだよ！":"だよ！")),v&&x.push(Yn(g,13)+"は"+Yn(v.split("（")[0],12)+"だよ"));l.push({card:p,type:y,joined:b,pending:T,lines:x.map(C=>Yn(C,28)),due:_??1/0,when:A,place:v,name:g,active:!!M})}n.forEach((p,y)=>p.querySelectorAll(":scope > article:not(.logs)").forEach(g=>f(g,y))),l.sort((p,y)=>p.due-y.due||p.type-y.type||Number(y.active)-Number(p.active));let d=l[0],u=l.find(p=>!p.type),m=JSON.stringify(l.map(p=>[p.name,p.when,p.place,p.type,p.active,p.joined,p.pending]));if(m!==s){if(s=m,t(l),i=d?[...d.lines,...l.slice(1).flatMap(p=>p.lines.slice(0,2))]:["お手紙、来るかな？","次はどこに行こう？"],u&&u.when==="2026年12月31日（木） お昼"&&u.place==="びっくりドンキー"&&u.name==="家族でびっくりドンキー")e.querySelector(".label").innerHTML=o.querySelector(".label").innerHTML,e.lastElementChild.innerHTML=o.lastElementChild.innerHTML;else{let p=u||d,y=e.querySelector(".label");y.lastChild.textContent=u?"次の集まり":p?.type===2?"タスク":"気になるイベント",e.lastElementChild.textContent=p?Yn([_c(p.when),p.name].filter(Boolean).join("　"),42):""}e.hidden=!d,e.onclick=()=>{let p=u||d;p&&(r.querySelectorAll("nav button")[p.type===1?2:0].click(),p.card.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}))}}}h();let c=new MutationObserver(h);for(let l of n)c.observe(l,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["data-state","aria-pressed"]});return document.addEventListener("visibilitychange",()=>{document.hidden||h()}),setInterval(()=>{a!==bc()&&h()},6e4),l=>i[l%i.length]}var If={home:"M3 10 11 3q1-1 2 0l8 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM9 21v-8h6v8",chat:"M16 10V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11l4-3h8q2 0 2-2ZM8 16q0 3 3 3h7l4 3V11q0-2-2-2",people:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM17 4a4 4 0 0 1 0 7M22 21v-2q0-3-3-4",user:"M20 21a8 8 0 0 0-16 0M17 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z",date:"M5 4h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM8 2v4m8-4v4M3 10h18M8 14h.01m4 0h.01m4 0h.01M8 18h.01m4 0h.01m4 0h.01",pin:"M12 22S4 14 4 10a8 8 0 0 1 16 0c0 4-8 12-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",train:"M4 9C4 0 20 0 20 9v5q0 5-5 5H9q-5 0-5-5ZM8 4v4q4 5 8 0V4M8 14l1 1m7-1-1 1m-7 4-2 3m10-3 2 3",wallet:"M20 8V5q0-2-2-2H5a2 2 0 0 0 0 4h15q1 0 1 2v10q0 2-2 2H5q-2 0-2-2V5m18 8h-4a2 2 0 0 0 0 4h4",ticket:"M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4ZM13 5v2m0 4v2m0 4v2",hand:"M2 16l3 3 4-4q1-1 3-1h3a2 2 0 0 1 0 4h-4m6-2 3-3a2 2 0 0 1 3 3l-6 6H7l-3-3M9 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM19 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",edit:"M3 21l1-5L17 3a3 3 0 0 1 4 4L8 20zM15 5l4 4",trash:"M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 6v14q0 2 2 2h10q2 0 2-2V6m-9 5v6m4-6v6",heart:"M12 21 3 12C-3 5 7-1 12 6c5-7 15-1 9 6Z",check:"M4 12l5 5L20 6",plus:"M4 12h16M12 4v16",external:"M19 13v6q0 2-2 2H5q-2 0-2-2V7q0-2 2-2h6M15 2h7v7m0-7L11 13",mail:"M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM2 7l10 6 10-6",bell:"M5 9a7 7 0 0 1 14 0q0 5 3 8H2q3-3 3-8ZM10 21q2 2 4 0M4 2 1 7m19-5 3 5",eye:"M1 12c4-10 18-10 22 0-4 10-18 10-22 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",sparkle:"m10 2 2 8 8 2-8 2-2 8-2-8-7-2 7-2ZM19 1v6m-3-3h6M5 18v5m-2-2h4",circle:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z",back:"m15 4-8 8 8 8",more:"M4 12h.1M12 12h.1M20 12h.1",speech:"M3 21l1-4a10 9 0 1 1 4 2Z",note:"M6 21h13q2 0 2-2V5q0-2-2-2H9Q7 3 7 5v14a2 2 0 1 1-4 0V9q0-2 2-2h2m5 1h5m-5 5h3",idea:"M8 17c0-4-3-4-3-9a7 7 0 0 1 14 0c0 5-3 5-3 9v2H8ZM8 16h8m-6 6h4",square:"M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3ZM7 12l4 4 6-8",family:"M7 20q-6-1-4-8Q4 2 10 2m-1 10Q8 2 15 2q5 0 5 8 5 8 0 8v2q-3 3-5 0-3 3-5 0v-2q-4-1-1-6Z"},Zf=r=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+If[r]+'"/></svg>',ut=r=>{let e={post:"mail",delivery:"mail",family:"people",alerts:"bell",pen:"edit",exit:"cross",tick:"check"}[r]||r,t=Mn[e];return t?'<svg viewBox="0 0 24 24" aria-hidden="true" data-print="'+e+'">'+t+"</svg>":Zf(r)},$n=(r="nebula",e="nebula")=>'<img class="pet" src="muse/'+r+(r==="moco"?".webp":".png")+'" alt="'+e+'">',Ac="自分",Hc="nebula（"+Ac+"）",nn=(r,e,t,n="")=>"<dt>"+ut(r)+e+'</dt><dd class="'+n+'">'+t+"</dd>",Cc=(r,e,t)=>'<a class="'+t+'" href="'+r+'" target="_blank" rel="noopener noreferrer">'+e+"</a>",Rc=r=>Cc(r,"<span>公式ページを見る</span>"+ut("external"),"official"),Ic=r=>Cc("https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(r),r,"venue"),Zc='<button data-act="edit">'+ut("edit")+'編集</button><button data-act="delete" aria-label="削除">'+ut("trash")+"</button>",ga=(r=!1)=>'<div class="actions">'+(r?'<button class="favorite" data-act="like" aria-label="いいね" aria-pressed="true">'+ut("heart")+"<span>1</span></button>":"")+Zc+"</div>",Sc="家族でびっくりドンキーに行く案が出ています。お昼ご飯の候補です。時間と店舗は相談中です。";function Ec(r,e,t,n){return'<div class="message '+(r?"mine":"")+'">'+(r?$n("mail"):$n("moco","モコ"))+"<div><b>"+e+"</b><p>"+t+"</p></div><time>"+n+"</time></div>"}function Pf(r,e,t,n){return'<button class="log" data-jump="'+r+'">'+$n("mail")+'<span><span class="loghead"><b>'+Hc+"</b><strong>"+e+"…</strong><time>"+t+' 00:00</time></span><span class="logbody">'+n+'</span><span class="stamp">'+ut("mail")+"nebulaがリマインドのお手紙を持ってきたにゃ</span></span></button>"}var Lf=`
<article id="dinner">
 <div class="hero dinner"><span class="flag">候補を相談中</span><img src="muse/donkey.png" alt="びっくりドンキー"></div>
 <div class="pad">
 <div class="author">家族が追加</div>
 <h2>家族でびっくりドンキー</h2>
 <p class="description">木製ディッシュに盛り、お箸で食べる独自スタイルのハンバーグが特徴のハンバーグレストラン。安全・安心で健康な食の提供を目指しています。</p>
 <dl>
 ${nn("people","だれ",'<div class="attend"><span>'+$n()+$n("fox","参加者")+'</span><button data-act="join" aria-pressed="true">'+ut("check")+"参加中</button></div>")}
 ${nn("date","いつ","2026年12月31日（木） お昼")}
 ${nn("pin","どこ",Ic("びっくりドンキー"),"place")}
 ${nn("train","最寄","未確認","muted")}
 ${nn("wallet","料金","1人あたり1,000〜1,600円くらい（目安）")}
 </dl>
 ${Rc("https://www.bikkuri-donkey.com/")}
 <div class="letters">
 <h3>${ut("chat")}まとめ</h3>
 <p>${Sc}</p>
 <p class="hint">それぞれのMuseが、お手紙を運んで持ち主の声を届け合っています。</p>
 ${Ec(!1,"モコ（家族）",Sc,"12/29 10:00")}
 ${Ec(!0,Hc,"お昼の候補だにゃ。お店と時間はこれから決めようにゃ。","12/29 11:00")}
 </div>
 ${ga(!0)}
 </div>
</article>
<article class="logs">
 <h3>${ut("chat")}みんなのログ</h3>
 <p class="hint">それぞれのMuseがお手紙を運んで届けた、決まったことや節目のダイジェストです。詳しいやり取りは各カードの「まとめ」にあります。</p>
 ${Pf("beyond","ヨ","12/28","あと13日で終了にゃ（1月11日まで）")}
</article>`,kf=[{id:"beyond",title:"ヨシロットン展 彼方との交信／BEYOND EARTH",image:"beyond.webp",tag:"もうすぐ終わる・あと13日　気になる",status:"visited",review:!0,description:"アーティスト・ヨシロットンの東京では8年ぶりの大型個展。JAXA協力の光と音のインスタレーションやポケカコラボ展示を楽しめる。",date:"2026年10月30日（金）〜2027年1月11日（月・祝）",place:"TOKYO NODE（虎ノ門ヒルズ ステーションタワー45階・49階）",station:"未確認",price:"一般 平日2,200円／土日祝2,500円、大学生 平日1,800円／土日祝2,000円、中高生 平日1,300円／土日祝1,500円、小学生 平日600円／土日祝800円",url:"https://www.tokyonode.jp/events/yoshirotten/index.html"},{id:"uketsu",title:"雨穴の変な世界展。",image:"uketsu.webp",status:"like",description:"雨穴の「変な世界」を丸ごと味わうテーマパーク型展覧会。『変な家』などの作品世界や再現された部屋など、さまざまな展示が集結する。",date:"2026年10月23日（金）〜2027年1月17日（日）",place:"寺田倉庫 G1ビル",station:"りんかい線天王洲アイル駅B出口から徒歩4分",price:"前売券：大人2,700円（通常日）・2,900円（特定日）／中高生1,800円・2,000円／4歳〜小学生700円・900円／3歳以下無料",deadline:"前売券はご来場前日23:59まで",url:"https://uketsu.jp/museum/"},{id:"musical",title:"ミュージカル『バック・トゥ・ザ・フューチャー』",image:"musical.webp",url:"https://www.shiki.jp/applause/backtothefuture/"}];function Df(r){return`<article id="${r.id}">
 <div class="hero art"><img src="muse/${r.image}" alt="${r.tag||"気になる"}"></div>
 <div class="pad">
 ${r.date?`<div class="author">${r.review?"<span>"+ut("eye")+"要確認</span>":""}${Ac}が追加</div>`:""}
 <h2>${r.title}</h2>
 ${r.date?`<p class="description">${r.description}</p><dl>
 ${nn("date","いつ",r.date)}
 ${nn("pin","どこ",Ic(r.place),"place")}
 ${nn("train","最寄",r.station,r.station==="未確認"?"muted":"regular")}
 ${nn("wallet","料金",r.price)}
 ${r.deadline?nn("ticket","締切",r.deadline,"deadline"):""}</dl>`:""}
 ${Rc(r.url)}
 ${r.status?`<div class="response" data-state="${r.status}"></div>`:""}
 ${ga()}
 </div></article>`}function ma(r){let e=r.dataset.state==="like",t=r.dataset.state==="visited";r.innerHTML=`<div class="interest">${e?"<b>興味がある人 1人</b>"+$n():"まだ誰も「興味がある」と言っていません。"}</div>
 <p class="hint">あと${e?2:3}人が興味を持つと、日程調整がはじまります。</p>
 ${t?'<div class="visited">もう行った人 1人 <span>'+$n()+ut("check")+"</span></div>":""}
 <div class="answers">
 <button data-act="interested" aria-pressed="${e}">${ut("heart")}<span>興味がある${e?"（取り消す）":""}</span></button>
 <button data-act="visited" aria-pressed="${t}">${ut("check")}<span>もう行った${t?"（取り消す）":""}</span></button>
 </div>`}var Tc=["home","letters","events"];function Pc(r,e,t){let n=new URL(location.href),i=d=>'<button class="create" data-act="add">'+ut("plus")+d+"を追加</button>";r.innerHTML=`
 <nav aria-label="家族の掲示板">
 <button>${ut("home")}ホーム <small>1</small></button>
 <button>お手紙</button>
 <button>気になるイベント <small>3</small></button>
 </nav>
 <section>${Lf}</section>
 <section id="post" hidden></section>
 <section hidden>${i("イベント")}${kf.map(Df).join("")}</section>
`;let s=[...r.querySelectorAll("nav button")],a=[...r.querySelectorAll("section")];function o(d){s.forEach((m,p)=>m.setAttribute("aria-pressed",d===p)),a.forEach((m,p)=>m.hidden=d!==p);let u=new URL(location.href);u.searchParams.set("tab",Tc[d]),history.replaceState(null,"",u)}function h(){a.forEach((d,u)=>{u!==1&&(s[u].querySelector("small").textContent=d.querySelectorAll(":scope > article:not(.logs)").length)});for(let d of r.querySelectorAll("[data-jump]"))d.hidden=!document.getElementById(d.dataset.jump)}let c=d=>d?.scrollIntoView({block:"start",behavior:t?"instant":"smooth"});s.forEach((d,u)=>d.onclick=()=>o(u)),e.onclick=()=>{o(0),c(r.querySelector("#dinner")||r)},r.querySelectorAll(".response").forEach(ma),o(Math.max(0,Tc.indexOf(n.searchParams.get("tab")||"letters")));let l=document.createElement("dialog");l.className="sheet",document.body.append(l);function f(d,u,m){let p=d==="delete",y=d==="add",g=!1,A=p?"削除":y?"追加":"保存",v=y?g?"タスクを追加":"イベントを追加":u.querySelector("h2").textContent;l.innerHTML='<form method="dialog"><h3></h3><div class="inputs"></div><div class="buttons"><button type="button">キャンセル</button><button type="submit">'+A+"</button></div></form>",l.querySelector("h3").textContent=v,l.querySelector("[type=button]").onclick=()=>l.close();let E=[];function I(b,T,M=!1){let _=document.createElement(M?"textarea":"input"),S=document.createElement("label");S.textContent=b,_.value=T?.textContent||"",_.required=E.length===0,_.maxLength=M?1200:200,S.append(_),l.querySelector(".inputs").append(S),E.push({input:_,el:T})}if(!p&&(I(y&&!g?"イベント名・URL・説明":g?"タスク名":"タイトル",u?.querySelector("h2")),!y)){let b=u.querySelector(".description");b&&I("概要",b,!0),u.querySelectorAll("dd:not(.owner):not(:has(.attend))").forEach(T=>I(T.previousElementSibling.textContent,T.querySelector("a")||T))}l.querySelector("form").onsubmit=b=>{if(b.preventDefault(),p)u.remove();else if(y){let T=document.createElement("article");T.className=g?"task":"",T.innerHTML='<div class="pad"><h2></h2>'+(g?'<div class="finish"><button data-act="complete">'+ut("check")+"完了にする</button>"+Zc+"</div>":'<div class="response"></div>'+ga())+"</div>",T.querySelector("h2").textContent=E[0].input.value.trim(),m.querySelector(".create").after(T),g||ma(T.querySelector(".response"))}else for(let{input:T,el:M}of E)M.textContent=T.value.trim(),M.matches(".venue")&&(M.href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(M.textContent));l.close(),h()},l.showModal()}r.onclick=d=>{let u=d.target.closest("button");if(!u||u.closest("#post"))return;if(u.dataset.jump){let A=document.getElementById(u.dataset.jump);if(!A)return;o(a.indexOf(A.closest("section"))),A.closest("details")&&(A.closest("details").open=!0),c(A);return}let m=u.dataset.act;if(!m)return;let p=u.getAttribute("aria-pressed")==="true",y=u.closest("article"),g=u.closest("section");if(m==="join")u.setAttribute("aria-pressed",!p),u.innerHTML=p?"参加する":ut("check")+"参加中",y.querySelector(".attend img").hidden=p;else if(m==="like")u.setAttribute("aria-pressed",!p),u.querySelector("span").textContent=p?"0":"1";else if(m==="interested"||m==="visited"){let A=u.closest(".response");A.dataset.state=p?"none":m==="visited"?"visited":"like",ma(A),A.querySelector('[data-act="'+m+'"]').focus({preventScroll:!0})}else if(m==="complete"){let A=g.querySelector("details"),v=!y.closest("details");v?(A.append(y),A.open=!0):A.before(y),u.innerHTML=ut("check")+(v?"未完了に戻す":"完了にする");let E=y.querySelector(".flags span:nth-child(2)");E&&(E.innerHTML=v?ut("check")+"完了":ut("circle")+"未完了",E.previousElementSibling.hidden=v),h()}else f(m,y,g)}}function Lc(r){for(let i of r.querySelectorAll("dd")){if(i.children.length)continue;let s=i.textContent.split(/(くらい（目安）|（目安）|[0-9]{4}年[0-9]+月[0-9]+日（[^）]+）|[0-9,]+(?:〜[0-9,]+)?円)/);s.length>1&&i.replaceChildren(...s.map((a,o)=>o%2?Object.assign(document.createElement("span"),{className:"unit",textContent:a}):a))}let e=r.querySelector("nav"),t=document.createElement("i");t.ariaHidden="true",t.className="lens",e.append(t);function n(){let i=e.querySelector("[aria-pressed=true]");i&&(t.style.width=i.offsetWidth+"px",t.style.transform="translateX("+i.offsetLeft+"px)")}new ResizeObserver(n).observe(e),new MutationObserver(n).observe(e,{subtree:!0,attributes:!0,attributeFilter:["aria-pressed"]}),n()}var kc=`/* Full page with the settings bar's surface, cap and safe-area spacing. */
.month-feed[hidden]{display:none}
.month-feed{
 position:fixed;inset:0;z-index:30;height:100vh;height:100dvh;
 display:grid;grid-template-rows:auto minmax(0,1fr);overflow:hidden;
 background:var(--matte);overscroll-behavior:contain;
 --gutter:20px;
}
.months,.month-feed .entries{width:min(100%,460px);margin-inline:auto;padding-inline:var(--gutter)}
.months{
 display:grid;grid-template-columns:1fr auto 1fr;align-items:center;row-gap:18px;
 padding-block:calc(14px + env(safe-area-inset-top)) 6px;
}
.months h2{margin:0;font-size:18px;letter-spacing:.04em;line-height:1.55;color:#26354c;text-align:center;font-variant-numeric:tabular-nums}
.months button{width:44px;height:44px;justify-content:center;border-radius:50%;background:var(--top);box-shadow:var(--lift);color:#314761}
.months button:active:not(:disabled),.months button:disabled{box-shadow:var(--recess)}
.months button svg:not(.art){width:21px;height:21px;stroke-width:1.7}
.months .steps{justify-self:end;display:flex;gap:7px}
@media(max-width:370px){.month-feed{--gutter:15px}.months h2{font-size:16px}.months .steps{gap:4px}}
.months .ticks{display:flex;gap:5px;grid-column:1/-1;align-items:center}
.months .ticks i{flex:1;height:3px;background:#d6dbe3;border-radius:5px}
.months .ticks .filled{background:#8294a8}
.months .ticks .now{background:var(--pink);height:5px}
.month-view{min-width:0;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y pinch-zoom;scrollbar-width:none;min-height:0;outline-offset:-5px}
.month-view:focus-visible{outline:2px solid #57748c}
.month-view::-webkit-scrollbar{display:none}
.month-feed .entries{padding-block:18px max(28px,env(safe-area-inset-bottom));container-type:inline-size}
@media(prefers-reduced-motion:no-preference){
 .month-view{animation:album-arrive .21s ease-out}
 @keyframes album-arrive{from{opacity:.35;transform:translateY(6px)}}
}
.month-feed .paper aside{font-size:14px;padding:12px 0 0;line-height:1.7}
.month-feed footer .respond,.month-feed footer .heart{display:flex;align-items:center;justify-content:center;gap:6px;min-width:44px}
.month-feed footer .heart.liked{color:var(--pink)}
.month-feed footer .heart.liked svg{fill:currentColor}
.month-view.vacant{display:grid;place-items:center}
.month-feed .quiet{display:grid;justify-items:center;gap:26px;padding-bottom:10dvh;color:#586880}
.month-feed .quiet p{margin:0;font-size:14px;letter-spacing:.03em}
.month-feed .quiet span{display:grid;place-items:center;border-radius:24px;width:118px;height:88px;box-shadow:var(--card);color:#a2afbf}
.month-feed .quiet svg:not(.art){width:57px;height:57px;stroke-width:1.2;filter:drop-shadow(0 1px 0 #fff)}
@media(prefers-reduced-motion:reduce){.months button{transition:none}}
@media(forced-colors:active){.month-feed .ticks .now{outline:2px solid Highlight}}
`;var Uf=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}),mn=(r=Date.now())=>Uf.format(r);function va(r,e=mn()){return Math.max(0,3-r.filter(t=>t.date.slice(0,7)===e.slice(0,7)).length)}function Dc(r,e,t=mn()){return!va(r.added,t)||r.added.some(n=>n.id===e.id)?!1:(r.added.unshift({...e,date:t}),!0)}function Nc(r,e=mn()){return Math.max(0,Math.round((Date.parse(e)-Date.parse(r.date))/864e5))}var xa=[{id:"lake",name:"Nebula",date:"2026-12-25",stamp:"A",title:"またキャンプに行こうね",body:"湖のそばで、夕焼けが星空に変わるまで、みんなで火を囲んだにゃ。",note:"次は、あったかいココアも持っていこう。",photo:"湖のほとりで",statue:!0,likes:2,replies:[["モコ","伝言","次は私がマシュマロを持っていくね。"],["ソラ","ペットの感想","ぼくも焼いてみたいな。"]]},{id:"paper",name:"モコ",date:"2026-11-15",stamp:"C",title:"朝の湖から",body:`富士五湖のひとつ、西湖のほとりで朝いちばんに目が覚めたよ。

水が鏡みたいに静かで、向こうの山がもうひとつ、湖の中にあったの。今度はみんなにも見せたいな。`,likes:1},{id:"fire",name:"ソラ",date:"2026-09-19",stamp:"D",title:"マシュマロ、焼けたよ",body:"焦がさずに焼くコツは、ちょっと火から離すこと。外はカリッと、中はとろとろ！",likes:3},{id:"telescope",name:"ルナ",date:"2025-12-12",stamp:"A",title:"冬の星座をさがして",body:"帰り道に見つけた、きれいに並んだ三つの星。みんなの家からも見えてるかな。",likes:2},{id:"boat",name:"モコ",date:"2025-05-05",stamp:"C",title:"紙の舟と、こいのぼり",body:"色紙の裏にみんなで名前を書いて、一せいに浮かべたよ。いちばん遠くまで行ったのは黄色の舟。",likes:1}];function Uc(r){let e=r.trim().replace(/[。！!]+$/u,"");if(e==="湖でキャンプをしてきたよ。夜空がきれいだった")return{title:"湖のほとりの星空",body:"湖でキャンプをしてきたんだって。夜空がとってもきれいだったって聞いて、ぼくも窓から空を見上げたにゃ。"};let t=[[/キャンプ|テント/,"焚き火のそばから","ぼくも今度は、みんなと星を数えたいにゃ。"],[/本を|読書|小説/,"今日の一冊","次に会ったら、好きなところを教えてほしいにゃ。"],[/散歩|公園|歩い/,"お散歩だより","ぼくも一緒に歩いてみたいにゃ。"],[/食べ|料理|ごはん/,"おいしい便り","どんな香りがしたのか、気になるにゃ。"]],[,n,i]=t.find(([s])=>s.test(e))||[null,"みんなに届けたいこと","みんなにも聞いてほしくて、ぼくが届けに来たにゃ。"];return{title:n,body:"「"+e+"」って、聞いたよ。"+i}}function Fc({overlay:r,entries:e,card:t,icon:n}){let i=document.createElement("style");i.textContent=kc;let s=document.createElement("section");s.hidden=!0,s.className="month-feed",s.setAttribute("aria-labelledby","month-title"),s.innerHTML='<div class="months"><button type="button" class="years" aria-label="年の選択に戻る">'+n("back")+'</button><h2 id="month-title" aria-live="polite" aria-atomic="true"></h2><div class="steps"><button type="button" aria-label="前の月">'+n("back")+'</button><button type="button" aria-label="次の月">'+n("next")+'</button></div><div class="ticks" aria-hidden="true"></div></div><div class="month-view" role="region" aria-labelledby="month-title" tabindex="0"><div class="entries"></div></div>',r.append(i,s);let a=k=>s.querySelector(k),o=a(".month-view"),h=a(".entries"),c=a(".years"),[l,f]=s.querySelectorAll(".steps button"),d=new Map,u,m,p,y,g,A=k=>Number(k.date.slice(5,7));function v(){u.offsets.set(u.month,o.scrollTop)}function E(k=0){g?.cancel();let F=e(m),L=u.month,X=new Set(F.map(A)),J=F.filter(P=>A(P)===L);a("#month-title").textContent=m+"年"+L+"月",l.disabled=L===1,f.disabled=L===12,a(".ticks").innerHTML=Array.from({length:12},(P,Q)=>'<i class="'+(Q+1===L?"now":X.has(Q+1)?"filled":"")+'"></i>').join(""),o.classList.toggle("vacant",!J.length),h.innerHTML=J.length?J.map(P=>t(P,!0)).join(""):'<div class="quiet"><span aria-hidden="true">'+n("post")+"</span><p>"+(F.length?"この月の手紙はありません":"この年の手紙はまだありません")+"</p></div>",o.scrollTop=u.offsets.get(L)??0,k&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(g=h.animate([{opacity:.4,transform:"translateX("+k*12+"px)"},{opacity:1,transform:"none"}],{duration:185,easing:"ease-out"}))}function I(k){if(y=null,!u||s.hidden||k===u.month||k<1||k>12)return;let F=Math.sign(k-u.month),L=r.activeElement;v(),u.month=k,E(F),L?.disabled&&o.focus({preventScroll:!0}),ze.paper()}l.onclick=()=>I(u.month-1),f.onclick=()=>I(u.month+1),c.onclick=z;function b(k){if(k.altKey||k.ctrlKey||k.metaKey||k.shiftKey||!u)return;let F={ArrowLeft:u.month-1,ArrowRight:u.month+1,Home:1,End:12}[k.key],L=["Escape","Backspace","GoBack","BrowserBack"].includes(k.key);!Number.isInteger(F)&&!L||(k.preventDefault(),k.stopPropagation(),!k.repeat&&(L?z():I(F)))}o.addEventListener("pointerdown",k=>{y=null;let F=o.getBoundingClientRect();!k.isPrimary||k.button!==0||k.clientX-F.left<14||F.right-k.clientX<14||(y={id:k.pointerId,x:k.clientX,y:k.clientY,top:o.scrollTop},o.setPointerCapture(k.pointerId))});function T(k){if(!y||k.pointerId!==y.id)return;let F=k.clientX-y.x,L=k.clientY-y.y;if(Math.abs(o.scrollTop-y.top)>3||Math.hypot(F,L)>=10&&Math.abs(F)<Math.abs(L)*1.45){y=null;return}return F}o.addEventListener("pointermove",T),o.addEventListener("pointerup",k=>{let F=T(k);y=null,Math.abs(F)>=Math.max(42,o.clientWidth*.14)&&I(u.month-Math.sign(F))});for(let k of["pointercancel","lostpointercapture"])o.addEventListener(k,()=>{y=null});let M=0,_,S,x=!1,C=[],w;function H(){if(!u)return;v(),g?.cancel();let k=p;u=y=p=null,document.removeEventListener("keydown",b,!0),s.hidden=!0,h.replaceChildren();for(let F of C)F.inert=!1;C=[],w||document.documentElement.classList.remove("pp-panel-open"),x=!1,k?.()}function z(){if(!(!u||x)){if(_&&history.state?.postchiAlbum===_){x=!0;try{history.back();return}catch{}}H()}}window.addEventListener("popstate",k=>{if(_){if(k.state?.postchiAlbum!==_){H();return}u||S?.()}});function q(){s.hidden||!u||(v(),E())}return{refresh:q,open({year:k,restore:F,onBack:L,resume:X}){if(u)return;m=String(k);let J=mn(),P=e(m).at(-1);if(u=d.get(m)??{month:m===J.slice(0,4)?Number(J.slice(5,7)):P?A(P):1,offsets:new Map},d.set(m,u),p=F,S=X,L?.(z),!_||history.state?.postchiAlbum!==_){_=performance.timeOrigin+"-"+ ++M;try{history.pushState({...history.state,postchiAlbum:_},"")}catch{_=null}}w=document.documentElement.classList.contains("pp-panel-open"),document.documentElement.classList.add("pp-panel-open"),C=[...document.body.children].filter(Q=>Q!==r.host&&!Q.inert&&!Q.matches("style,script,link"));for(let Q of C)Q.inert=!0;document.addEventListener("keydown",b,!0),s.hidden=!1,E(),o.focus({preventScroll:!0})}}}var Oc=`:host{font:14px/1.6 var(--seed);color:#263750;--blue:#205775;--pink:#cc4579;--ink:#172f50;--print:0 1px 0 #ac9c89,.4px 1.5px 1px #30282952,1px 3px 4px #23253624,3px 5px 9px #3730400c}
*{box-sizing:border-box}
svg:not(.art){width:18px;height:18px;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;fill:none;flex:none}button{border:none;padding:0;display:flex;gap:7px;align-items:center;justify-content:center;cursor:pointer;font:inherit;font-weight:700;color:var(--blue);background:transparent;min-height:44px;transition:filter .15s,translate .17s;-webkit-tap-highlight-color:transparent}
button:disabled{opacity:.35;cursor:default}
button:active:not(:disabled){translate:0 1px;filter:brightness(.96)}
button:focus-visible,textarea:focus-visible{outline:2px solid #1880b7;outline-offset:2px}
article{scroll-margin-top:15px}article+article{margin-top:26px}
#gallery{container-type:inline-size}
.toolbar,footer,.pagebar,.stock,.rail,.speak,.check{display:flex;align-items:center;gap:12px}
.toolbar{padding:2px 0 23px}
.write,.lift,.primary,.round{border-radius:32px;background:var(--top);box-shadow:var(--lift);padding:0 18px}
.write{box-shadow:var(--main-shadow);flex:1;height:46px;font-size:15px}






.pedestal{background:var(--matte);border-radius:24px;padding:clamp(14px,5cqw,21px);padding-bottom:6px;box-shadow:var(--card)}
.pedestal+.pedestal{margin-top:18px}
p,h2,h3,figure{margin:0}
.paper,.print,.souvenir{color:var(--ink);box-shadow:var(--print);border-radius:1.5px}
.paper{--edge:clamp(43px,14.2cqw,61px);position:relative;isolation:isolate;overflow:hidden;background:var(--grain),linear-gradient(138deg,#fffefa 0%,#fffaf4 58%,#fff9f1 100%);padding:17px 17px 21px;white-space:pre-wrap;overflow-wrap:anywhere;line-break:strict}

.paper:before{content:'';position:absolute;inset:0;z-index:-1;background:url(art/rag.svg) 0 0/153px 153px, #faf1e6;mix-blend-mode:multiply;opacity:.044}
.paper strong{display:block;font-size:clamp(16px,5cqw,19px);letter-spacing:.02em;line-height:1.48;margin:0 0 8px;min-height:calc(var(--edge) - 5px);padding-top:calc(var(--edge)*.5 - .74em - 6px);padding-right:calc(var(--edge)*1.56 + 1px);text-wrap:balance}
.paper strong span{white-space:nowrap}
.paper.low-title strong{padding:calc(var(--edge) + 1px) 0 0;margin-bottom:10px}
.paper p{font-size:15px;line-height:1.82;color:#29374a;letter-spacing:.012em}
.paper strong,.paper p,.paper aside,.print figcaption,.answer,.addition,footer :is(b,time){
  mix-blend-mode:multiply; -webkit-mask-image:url(art/press.svg);mask-image:url(art/press.svg);mask-size:163px 163px;
  text-shadow:0 .32px .48px #1120383d,0 -.22px .3px #11203820;
}
.paper .seal{top:11px;right:11px;width:var(--edge)}
.seal{position:absolute;pointer-events:none;line-height:0}
.art{display:block;width:100%}
.seal .cut{filter:drop-shadow(.35px .85px .53px #563e2088) drop-shadow(1px 2px 2.3px #432b171c)}
.seal .art{max-width:none}
.seal>.art{overflow:visible}
.seal .picture{overflow:hidden}
.seal>.art>g:last-child:not(.cut){mask-image:url(art/press.svg)}
.paper aside,.addition{border-top:1px solid #9d80642e;margin-top:14px;padding-top:11px;color:#445268;white-space:pre-wrap;overflow-wrap:anywhere}
small,.fine{font-size:12px;font-weight:400;color:#5a6577}
aside small,.addition small{display:block;margin:0 0 3px;color:#79624c;font-weight:700}
.addition{padding:6px 0 3px;border:0}
.print{padding:5px 5px 0;background:#fffefa}
.print figcaption{font-weight:700;line-height:1.45;padding:6px 8px 8px;font-size:13px}
.camp{mask-image:linear-gradient(to bottom,transparent,#000 6%,#000 92%,transparent),linear-gradient(to right,transparent,#000 7%,#000 93%,transparent);mask-composite:intersect;mix-blend-mode:multiply}
.souvenir{background:var(--grain),linear-gradient(155deg,#ffefe5,#fffdf5);position:relative;text-align:center;padding:104px 14px 20px}
.souvenir .seal{right:calc(50% - 30px);width:60px;top:24px}.souvenir small{display:block;letter-spacing:.06em}
.spread{display:block;width:100%;text-align:left;position:relative;font-weight:400;color:inherit}
.spread:not(.unfolded){padding-top:clamp(51px,17cqw,79px)}
.peek{position:absolute;top:2px;left:2.6%;width:95%;transform:rotate(-3.6deg);transition:transform .35s ease-out}
.peek .print{box-shadow:0 1px 2px #41445b55,2px 3px 6px #272d4324}
.peek .print figcaption{display:none}
.peek .print .art{height:clamp(78px,26cqw,120px);object-fit:cover}
.peek .souvenir{padding:80px 15px 0}
.peek .souvenir .seal{width:48px;top:8px}
@media(hover:hover){.spread:hover .peek{transform:translateY(-4px) rotate(-4.6deg)}}
.reveal{margin:5px auto 0;gap:6px;font-size:13px}.reveal svg:not(.art){width:16px}
.unfold{animation:appear .36s ease-out}
.unfold>*,.page>figure{margin-top:19px}
footer{gap:7px;font-size:13px;color:#273c57;min-height:46px}
footer>svg:not(.art){color:#db6294;stroke-linejoin:miter;width:16px;stroke-width:2.1}
footer time{font-size:12px;color:#596273}
footer button{min-width:44px;font-weight:400}
.respond{margin-left:auto}.respond,.heart{color:#606a7e}
.heart[aria-pressed=true]{color:var(--pink)}
.heart[aria-pressed=true] svg{fill:currentColor}
.heart svg:not(.art){stroke-width:1.55}
.answers{border-top:1px solid #ced4dd;padding:10px 0;display:grid;gap:11px}
.answer{display:grid;grid-template-columns:23% 1fr;gap:6px;align-items:baseline;color:#243955;font-size:13px;line-height:1.65;white-space:pre-wrap;overflow-wrap:anywhere}
.answer b{display:flex;align-items:baseline;flex-wrap:wrap;gap:3px}

.textlink{font-size:13px;gap:5px}
.textlink svg:not(.art){width:16px;height:16px}

#gallery>.fine{margin-top:28px}.fine{text-align:center;line-height:1.8;margin-top:14px}
dialog{width:min(93vw,420px);max-width:none;max-height:90dvh;padding:0 19px 24px;overflow:auto;overscroll-behavior:contain;border:1px solid #fff;border-radius:27px;background:var(--matte);color:var(--ink);box-shadow:0 16px 52px #222d4e40;font:14px/1.6 var(--seed)}
dialog[open]{animation:appear .22s ease-out;container-type:inline-size}
dialog::backdrop{background:#2c395936;backdrop-filter:blur(7px)}
.rail{position:sticky;top:0;z-index:4;justify-content:space-between;background:var(--matte);padding:15px 0 13px;margin-bottom:3px}
.rail h2{font-size:19px;letter-spacing:.02em}.round{width:40px;min-height:40px;padding:0}
.speak img{width:51px;filter:drop-shadow(0 3px 4px #34204416)}.speak{margin-bottom:18px}
label{display:block;font-weight:700;margin:12px 0 0;font-size:14px}
textarea{display:block;resize:vertical;background:var(--grain),#eef0f4;border:0;box-shadow:var(--recess);padding:12px;color:var(--ink);border-radius:14px;margin-top:6px;font:400 16px/1.6 var(--seed);width:100%}
.proof{margin:14px 0 6px;padding-top:calc(var(--edge) + 9px)}.proof textarea{background:#ffffff85;box-shadow:inset 0 0 0 1px #8f75502d;border-radius:6px}
.primary{background:linear-gradient(#167db0,#126998);box-shadow:inset 0 1px 2px #abe0f9,0 3px 7px #22466533;color:white;padding:10px 17px;width:100%;margin-top:14px;font-size:15px;min-height:48px}
.back,.row{width:100%;margin-top:6px}.row{overflow-wrap:anywhere}
.stock,.pagebar{justify-content:space-between;margin:16px 0 12px}.stock small{font-size:13px}
.stamps{display:flex;gap:10px;justify-content:center}
.stamps button{width:30%;position:relative;aspect-ratio:1.15;border:2px solid transparent;border-radius:14px;background:var(--top);box-shadow:var(--lift)}
.stamps .seal{position:relative;width:67%;display:block}
.stamps [aria-pressed=true]{border-color:#2387b8;background:#e4f4fc;box-shadow:var(--recess)}
.check input{width:21px;height:21px;accent-color:#126998}
.empty{text-align:center;margin:20px 0}
.empty svg:not(.art){width:42px;height:42px;color:var(--pink)}
.error{color:#a11c52;margin:6px 0}.toast:not(:empty){position:fixed;bottom:max(25px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);border-radius:28px;padding:10px 20px;background:#263750ed;color:white;z-index:20;font-size:13px;white-space:nowrap}



.books{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:32px 18px;margin:20px 0 25px;position:relative;padding:0 5px 8px;background:linear-gradient(transparent calc(100% - 8px),#fff calc(100% - 8px),#e9ecf4 calc(100% - 3px),#cbd3e1);box-shadow:0 14px 14px -15px #243252}
.volume{display:block;position:relative;perspective:600px;padding:0 5px 6px}
.cover{position:relative;display:flex;justify-content:space-between;align-items:center;flex-direction:column;aspect-ratio:.77;padding:11% 4% 11% 9%;border:1px solid #7faed0;border-radius:5px 10px 10px 5px;transform:rotateY(-11deg);transition:transform .25s;background:linear-gradient(116deg,#ecf7ffb0 12%,#fff9 23%,#fff0 27%),linear-gradient(154deg,#bedff6,#f2f9ff 58%,#b3d3f2);box-shadow:inset 2px 0 2px white,inset -1px -1px 2px #4777b98c,inset -3px 0 3px #fff,1px 1px #719aca,2px 2px #fff,3px 3px #d0d7de,4px 4px #fff,5px 5px #8fa6c0,6px 6px #94acd2,6px 9px 8px #2132522b}
.cover:before{content:'';position:absolute;left:7%;width:2px;top:1px;bottom:1px;box-shadow:1px 0 1px white;background:#415f952b}
.volume:nth-child(even) .cover{filter:hue-rotate(81deg)}
.volume:hover .cover{transform:rotateY(0deg) translateY(-4px)}
.cover .seal{width:35%;top:35%;right:30%}
.cover b{font-size:clamp(23px,8cqw,31px);font-weight:400;letter-spacing:.03em}.cover span{font-size:12px}
.page{animation:appear .25s ease-out}.pagebar span{font-size:12px}
@keyframes appear{from{opacity:0;transform:translateY(5px)}}
@container(max-width:340px){.paper{padding:13px}.paper strong{font-size:16px;min-height:calc(var(--edge) - 1px);padding-top:calc(var(--edge)*.5 - .74em - 2px)}.paper.low-title strong{padding-top:calc(var(--edge) + 5px)}.paper p{font-size:14px}.proof{padding-top:calc(var(--edge) + 9px)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}

footer{padding-top:3px;min-height:49px;letter-spacing:.012em}
footer time{font-size:12.5px;font-variant-numeric:tabular-nums}
footer button{gap:6px}
.addition time{font-size:12px;color:#576177;margin-right:10px}
#gallery .paper aside{font-size:14px;padding:12px 0 0;line-height:1.7}
.paper,.print{border-radius:1px;box-shadow:inset 0 1px #ffffff9c,0 .75px #d8c7b3,0 1.25px #aa9782,.25px 1.75px 1.3px #30282938,1px 3px 5px #28273824,3px 6px 13px #302c3f0a}
@media(forced-colors:active){.paper strong,.paper p,.paper aside,.print figcaption,.answer,.addition,footer :is(b,time){mask-image:none;mix-blend-mode:normal;text-shadow:none}}

button[aria-pressed=true] svg[data-print=heart]{--pp-hollow:none;--pp-solid:inline}`;var Of=[[/マシュマロ|焚き火|焚火|たき火|キャンプファイヤー/,3],[/キャンプ|テント|野営|camping/i,1],[/誕生|ケーキ|お祝い|おめでとう|記念日|祝日|バースデー|birthday/i,4],[/本を|本屋|図書|書店|読書|文庫|小説|絵本|マンガ|漫画|勉強|book/i,5],[/珈琲|コーヒー|紅茶|お茶|カフェ|喫茶|ココア|coffee/i,6],[/列車|電車|鉄道|新幹線|駅で|乗り換え|train/i,13],[/ドライブ|車で|運転|高速道|クルマ|旅行|お出かけ|ツーリング|drive/i,7],[/舟|湖|ボート|富士|夕焼け|朝焼け|朝日|水面|lake/i,2],[/雪|冬|クリスマス|スキー|snow/i,11],[/紅葉|秋|もみじ|落ち葉|イチョウ/,10],[/海|浜辺|砂浜|泳|プール|貝|夏|ビーチ|beach/i,9],[/桜|花|春|散歩|公園|歩い|庭|植物|さんぽ/,8],[/昼寝|おやすみ|眠|ねこ|猫|ネコ|わんこ|寝て|のんびり|ひと休み/,12],[/ごはん|ご飯|食べ|料理|レストラン|おいし|美味|ランチ|ディナー|朝食|パン|オムライス|ハンバーグ|カレー|パスタ|ラーメン|寿司|お弁当|夕食/,14],[/星|宇宙|夜空|プラネタリウム|月を|天体|銀河|ロケット|土星/,15]],Bc=["手紙","キャンプ","湖の紙舟","焚き火","お祝い","本","喫茶店","ドライブ","桜","海辺","紅葉","雪だるま","お昼寝","列車","食卓","星空"];function is(r,e,t="",n="A"){let i=[r,e,t].map(o=>o.trim().normalize("NFKC")).join(" "),s=7;for(let o of i)s=Math.imul(s,31)+o.codePointAt(0)>>>0;return{motif:[e,r,t].map(o=>Of.find(([h])=>h.test(o.normalize("NFKC")))?.[1]).find(Boolean)??0,seed:s,slot:n}}function Bf(){let r="M0 0";for(let[e,t]of[[1,0],[0,1],[-1,0],[0,-1]])for(let n=0;n<9;n++)r+="l"+e*2+" "+t*2+"a3 3 0 0 0 "+e*6+" "+t*6+"l"+e*2+" "+t*2;return r+"Z"}var zf=Bf();function Jn(r,e,t=!1){let n={A:0,C:1,D:2}[r]??0,i=t?0:Bc[e?.motif]?Number(e.motif):[1,2,3][n],s=Number(e?.seed)>>>0,a=(s%7-3)*.18,o=t?[0,32,-34][n]:s%13-6+[0,4,-4][n],h=["#fffcf2","#fff5ef","#f2f9fc"][n],c=i%4,l=Math.floor(i/4),f=[c*256+10+s%5,l*256+10+(s>>5&3),232,232],d=[37,44,51].map(m=>'<path d="M-49 '+m+'q11 -5 23 0t23 0t22 0"/>').join(""),u=t?"":'<g fill="none" stroke="#695588" opacity=".38" stroke-width="1.2"><circle cx="-1" cy="45" r="27"/>'+d+"</g>";return'<span class="seal" role="img" aria-label="'+Bc[i]+'の切手"><svg class="art" viewBox="0 0 90 90" overflow="visible" aria-hidden="true"><g transform="rotate('+a+' 45 45)" class="cut"><path d="'+zf+'" fill="'+h+'"/><svg x="6.5" y="6.5" width="77" height="77" class="art picture" viewBox="'+f.join(" ")+'" overflow="hidden" style="filter:hue-rotate('+o+'deg)"><image href="art/stamps.webp" width="1024" height="1024"/></svg></g>'+u+"</svg></span>"}var ss="postpet.letters.v1",Vf={book:"M12 6C9 3 6 3 2 4v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-4-1-7-1-10 2v15",pen:"M4 17 17 4q3-3 5 2L8 20l-5 1zM15 6l4 4",post:"M2 4H22V20H2ZM2 5L12 13 22 5",heart:"M12 21 3 12C-2 6 6 -1 12 6 18 -1 26 6 21 12Z",stack:"M2 8 12 3 22 8 12 13ZM2 12 12 17 22 12M2 16 12 21 22 16",split:"M3 3H21V10H3ZM3 14H21V21H3Z",cross:"M5 5L19 19M5 19L19 5",plus:"M12 4V20M4 12H20",minus:"M4 12H20",reply:"M3 13 10 6V10Q21 10 21 20Q18 15 10 16V20Z",clock:"M12 3a9 9 0 1 0 .01 0M12 7V12L16 14",photo:"M2 4h20v16H2zM2 17l6-6 5 5 3-3 6 5M15 8h.2"},Gf=r=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+Vf[r]+'"/></svg>',Zt=r=>{let e={post:"mail",delivery:"mail",family:"people",alerts:"bell",pen:"edit",exit:"cross",tick:"check"}[r]||r,t=Mn[e];return t?'<svg viewBox="0 0 24 24" aria-hidden="true" data-print="'+e+'">'+t+"</svg>":Gf(r)},Ot=r=>String(r??"").replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),qc=(r,e="")=>{let[t,n,i,s]={A:[1010,158,397,260],B:[134,164,1266,489],C:[809,95,366,285],D:[867,100,302,237],E:[91,89,1353,694]}[r],a="CD".includes(r)?'width="1254" height="1254"':'width="1536" height="1024"';return'<svg class="art '+r+'" '+(e?'role="img" aria-label="'+e+'"':'aria-hidden="true"')+' preserveAspectRatio="xMidYMid slice" viewBox="'+[t,n,i,s].join(" ")+'" overflow="hidden"><image href="art/'+r+'.webp" '+a+"/></svg>"},gt=(r,e,t="",n="")=>'<button type="button" class="'+t+'" data-do="'+r+'" '+n+">"+e+"</button>",ya=r=>r.slice(5).replace("-","."),qf=gt("close",Zt("cross"),"round",'aria-label="閉じる"'),zc=r=>'<figure class="print">'+qc("B","テントと星を映す夕暮れの湖、焚き火を眺めるNebula")+"<figcaption>"+Ot(r)+"</figcaption></figure>",Wf=()=>'<figure class="camp">'+qc("E","焚き火を囲むNebulaの小さなキャンプ場")+"</figure>",Ma=r=>r?'<aside aria-label="本人からのひとこと">'+Ot(r)+"</aside>":"",Xf=new URL(location.href).searchParams.get("heading")==="low",Yf=r=>Ot(r).replace(/[ァ-ヺー]+[、。]?/gu,e=>e.length<=8?"<span>"+e+"</span>":e),Vc=(r,e="")=>'<div class="paper'+(Xf?" low-title":"")+'">'+Jn(r.stamp,r.imprint)+"<strong>"+Yf(r.title)+"</strong><p>"+Ot(r.body)+"</p>"+Ma(r.note)+e+"</div>",$f=r=>'<figure class="souvenir">'+Jn(r.stamp,r.imprint)+"<strong>"+Ot(r.title)+"</strong><small>NEBULA　・　"+ya(r.date)+"</small></figure>",Jf=r=>"<time>"+ya(r)+"</time>",Qf=()=>({added:[],meta:{}}),rs=Qf(),as=!1;function Qn(){if(as)return rs;try{return JSON.parse(localStorage.getItem(ss))||rs}catch{return as=!0,rs}}function Gc(r){rs=r;try{localStorage.setItem(ss,JSON.stringify(r))}catch{as=!0}}function Wc(){let e=document.querySelector("#post").attachShadow({mode:"open"}),t=document.createElement("div");document.body.append(t);let n=t.attachShadow({mode:"open"}),i="<style>"+Oc+"</style>";e.innerHTML=i+'<div id="gallery"></div>',n.innerHTML=i+'<dialog aria-labelledby="headline"></dialog><div class="toast" role="status"></div>';let s=e.querySelector("#gallery"),a=n.querySelector("dialog"),o=document.createElement("button");o.className="read-shelf",o.innerHTML=Zt("book")+"本棚",o.onclick=Z=>{J(),ze.ui(Z)},document.querySelector(".viewer").append(o);let h=matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth",c=Qn(),l=new URL(location.href).searchParams.get("view")!=="stack",f=new Set,d="",u={},m,p,y,g=()=>[...c.added,...xa],A=Z=>g().find(te=>te.id===Z),v=Z=>c.meta[Z]||{},E=Z=>g().filter(te=>te.date.startsWith(Z)).sort((te,ie)=>te.date.localeCompare(ie.date));function I(Z){let te=n.querySelector(".toast");te.textContent=Z,clearTimeout(y),y=setTimeout(()=>te.textContent="",3e3)}function b(Z,te){c=Qn();let ie=c.meta[Z]??={};te(ie),Gc(c),C()}function T(Z){let te=[];return(Z.photo||v(Z.id).photo)&&te.push({label:"写真",html:zc(Z.photo||"湖のほとりで")}),Z.statue&&te.push({label:"ジオラマ",html:Wf()}),Z.owner&&Nc(Z)>=2&&te.push({label:"記念の絵葉書",html:$f(Z)}),te}function M(Z){let te=[...Z.replies||[],...v(Z.id).replies||[]];return te.length?'<div class="answers">'+te.map(([ie,ae,we])=>'<div class="answer"><b>'+Ot(ie)+"</b><span>"+Ot(we)+"</span></div>").join("")+"</div>":""}function _(Z){return Zt("post")+"<b>"+Ot(Z.name)+"</b>"+Jf(Z.date)}function S(Z,te){let ie=!!v(Z.id).liked;if(te){let ae=(Z.likes||0)+Number(ie);return"<footer>"+_(Z)+'<span class="respond" role="img" aria-label="返信">'+Zt("reply")+'</span><span class="heart'+(ie?" liked":"")+'" role="img" aria-label="ハート '+ae+'">'+Zt("heart")+ae+"</span></footer>"+M(Z)}return"<footer>"+_(Z)+gt("reply",Zt("reply"),"respond",'aria-label="返事を書く"')+gt("heart",Zt("heart")+"<span>"+((Z.likes||0)+Number(ie))+"</span>","heart",'aria-label="'+(ie?"ハートを取り消す":"ハートをつける")+'" aria-pressed="'+ie+'"')+"</footer>"+M(Z)}function x(Z,te=!1){let ie=T(Z),ae=Z.id,we=f.has(ae),ge=!te&&!l&&ie.length,ye=(v(ae).notes||[]).map(Me=>'<div class="addition"><time>'+ya(Me.date)+"</time>"+Ot(Me.body)+"</div>").join(""),Ze=Vc(Z,te?ye:""),se=ie[0]?.html,fe='<div class="pedestal">'+(ge?'<button class="spread '+(we?"unfolded":"")+'" data-do="toggle" aria-expanded="'+we+'" aria-label="'+(we?"まとめる":"作品を広げる")+'">'+(we?"":'<div class="peek">'+se+"</div>")+Ze+"</button>":Ze);if(ge&&we&&(fe+='<div class="unfold">'+ie.map(Me=>Me.html).join("")+"</div>"),ge&&(fe+=gt("toggle",Zt(we?"minus":"stack")+(we?"一つに重ねる":ie.map(Me=>Me.label).join("と")+"を広げる"),"reveal",'aria-expanded="'+we+'"')),te||(fe+=ye),te||l)for(let Me of ie)fe+="<footer>"+_(Z)+'</footer></div><div class="pedestal">'+Me.html;return'<article data-id="'+Ot(ae)+'">'+fe+S(Z,te)+"</div></article>"}function C(){s.innerHTML='<div class="toolbar">'+gt("write",Zt("pen")+"手紙を書く","write")+"</div>"+g().filter(Z=>Z.date.startsWith(mn().slice(0,4))||xa.slice(0,3).includes(Z)).map(Z=>x(Z)).join("")+'<p class="fine">試作版　・　'+(as?"この画面のみ":"このブラウザ内に保存")+"<br>実際の送信やAI生成は行いません。</p>"}function w(Z,te){a.innerHTML='<div class="rail"><h2 id="headline">'+Z+"</h2>"+qf+"</div>"+te,a.open||a.showModal(),a.scrollTop=0}let H=(Z,te,ie="",ae=180,we=3)=>"<label>"+Z+'<textarea rows="'+we+'" name="'+te+'" maxlength="'+ae+'">'+Ot(ie)+"</textarea></label>",z=Z=>a.querySelector('[name="'+Z+'"]').value.trim();function q(){for(let Z of a.querySelectorAll("textarea"))u[Z.name]=Z.value.trim()}function k(){c=Qn();let Z=va(c.added);if(!Z)return w("今月の切手",'<div class="empty">'+Zt("post")+"<h3>今月の3通を届けたよ。</h3><p>また来月、新しい切手が届くにゃ。<br>今ある手紙には、いつでも追記できるよ。</p></div>"+c.added.slice(0,3).map(ae=>gt("edit:"+ae.id,Zt("pen")+Ot(ae.title),"row")).join(""));let te=c.added.filter(ae=>ae.date.startsWith(mn().slice(0,7))).map(ae=>ae.stamp),ie=["A","C","D"].filter(ae=>!te.includes(ae));ie.includes(u.stamp)||(u.stamp=ie[0]),w("Nebula に話す",'<div class="speak"><img src="muse/nebula.png" alt="">今日はどんなことがあったの？</div>'+H("ペットに聞かせる出来事","story",u.story,240)+gt("sample","例を入れる　「湖でキャンプをしてきたよ」","textlink")+H("そのまま添えるひとこと（任意）","personal",u.personal,140,2)+'<div class="stock"><b>切手を選ぶ</b><small>今月 あと'+Z+'枚</small></div><div class="stamps">'+ie.map(ae=>gt("seal:"+ae,Jn(ae,null,!0),"",'aria-pressed="'+(u.stamp===ae)+'" aria-label="'+{A:"白の切手",C:"桜色の切手",D:"水色の切手"}[ae]+'"')).join("")+'</div><p class="fine">手紙に合わせて切手の絵柄が変わります。<br>試作用の文面をお使いください。このブラウザだけに残ります。</p><p class="error" role="alert"></p>'+gt("proof","下書きを見る","primary"))}function F(){let Z=Uc(u.story);u.title=u.title||Z.title,u.body=u.body||Z.body,u.imprint=is(u.title,u.body,u.personal,u.stamp),w("届ける前に",'<small>Nebula が書いた手紙　・　文面を直せます</small><div class="proof paper">'+Jn(u.stamp,u.imprint)+H("見出し","title",u.title,42,1)+H("本文","body",u.body,520,4)+Ma(u.personal)+"</div>"+gt("withPhoto",Zt("photo")+(u.photo?"湖の見本写真を外す":"湖の見本写真を添える"),"row",'aria-pressed="'+!!u.photo+'"')+(u.photo?zc("湖のほとりで"):"")+'<p class="fine">試作では2日後に記念の絵葉書が加わります。<br>家族への送信はありません。</p><p role="alert" class="error"></p>'+gt("send","切手を1枚使って残す","primary")+gt("back","書き直す","back"))}function L(Z){let te=A(d),ie=Z&&!te.photo&&!v(d).photo;w(Z?"思い出に追記":"返事を書く","<h3>"+Ot(te.title)+"</h3>"+H(Z?"書き添える言葉":"お返事","reply","",220)+(ie?'<label class="check"><input type="checkbox" name="include">湖の見本写真を加える</label>':"")+'<p class="fine">切手は使いません。試作の中だけに残ります。</p><p class="error" role="alert"></p>'+gt(Z?"append":"respond",Z?"この思い出に追加":"返事を残す","primary")+(!Z&&(te.owner||te.id==="lake")?gt("add","この手紙に書き添える","back"):""))}let X=Fc({overlay:n,entries:E,card:x,icon:Zt});Dn.book=Z=>{c=Qn(),X.open(Z)};function J(){let Z=[...new Set(g().map(te=>te.date.slice(0,4)))].sort().reverse();w("家族の本棚",'<div class="books">'+Z.map((te,ie)=>gt("book:"+te,'<span class="cover"><b>'+te+"</b>"+Jn(E(te).at(-1).stamp,E(te).at(-1).imprint)+"<span>家族のアルバム</span></span>","volume")).join("")+'</div><p class="fine">年ごとに一冊。表紙を開いて、届いた順にめくれます。</p>')}function P(){let Z=E(m),te=Z[p];d=te.id,w(m+"年のアルバム",'<div class="pagebar">'+gt("shelf",Zt("book")+"本棚","textlink")+"<b>"+Number(te.date.slice(5,7))+"月"+Number(te.date.slice(-2))+"日</b><span>"+(p+1)+" / "+Z.length+'</span></div><div class="page">'+Vc(te)+T(te).map(ie=>ie.html).join("")+(v(d).notes||[]).map(ie=>Ma(ie.body)).join("")+S(te)+'</div><div class="pagebar">'+gt("prev","前の一通","lift",p===0?"disabled":"")+gt("next","次の一通","lift",p===Z.length-1?"disabled":"")+"</div>")}function Q(Z){Array.from(s.querySelectorAll("article")).find(ie=>ie.dataset.id===Z)?.scrollIntoView({block:"start",behavior:h})}function ce(Z){let te=Z.target.closest("button[data-do]");if(!te)return;let[ie,ae]=te.dataset.do.split(":"),we=te.closest("article");we&&(d=we.dataset.id);let ge=ye=>a.querySelector(".error").textContent=ye;if(ie==="close"){a.close(),ze.ui(Z);return}if(ie==="toggle"){let ye=we.getBoundingClientRect().top;f.has(d)?f.delete(d):f.add(d);let Ze=document.createElement("template");Ze.innerHTML=x(A(d));let se=Ze.content.firstElementChild;we.replaceWith(se),ye<0&&se.scrollIntoView({block:"start",behavior:h}),se.querySelector(".spread").focus({preventScroll:!0}),ze.ui(Z,"paper");return}if(ie==="heart"){let ye=a.open;b(d,se=>se.liked=!se.liked),ye&&P();let Ze=(ye?a:s.querySelector('[data-id="'+CSS.escape(d)+'"]')).querySelector(".heart");Ze.focus({preventScroll:!0}),ze.ui(Z),h==="smooth"&&Ze.animate([{scale:1},{scale:1.15},{scale:1}],{duration:250});return}if(ie==="shelf"){J(),ze.ui(Z);return}if(ie==="book"){m=ae,p=0,P(),ze.ui(Z,"paper");return}if(ie==="prev"||ie==="next"){p+=ie==="next"?1:-1,P(),ze.paper();return}if(ie==="write"){u={},k(),ze.ui(Z);return}if(ie==="edit"){d=ae,L(!0),ze.ui(Z);return}if(ie==="sample"){a.querySelector("[name=story]").value="湖でキャンプをしてきたよ。夜空がきれいだった！";return}if(ie==="seal"){u.stamp!==ae&&ze.ui(Z),u.stamp=ae,te.parentElement.querySelectorAll("button").forEach(ye=>ye.setAttribute("aria-pressed",ye===te));return}if(ie==="proof"){if(!z("story"))return ge("出来事をひとつ聞かせてください。");z("story")!==u.story&&(u.title="",u.body=""),q(),F(),ze.ui(Z,"paper");return}if(ie==="withPhoto"){q(),u.photo=!u.photo,F(),ze.ui(Z);return}if(ie==="back"){q(),k(),ze.ui(Z);return}if(ie==="send"){if(q(),!u.body||!u.title)return ge("見出しと本文を入れてください。");let ye=crypto.randomUUID(),Ze={id:ye,owner:!0,name:"Nebula",stamp:u.stamp,imprint:is(u.title,u.body,u.personal,u.stamp),title:u.title,body:u.body,note:u.personal,photo:u.photo?"湖のほとりで":"",likes:0},se=()=>{if(c=Qn(),!Dc(c,Ze))return k();Gc(c),u={},C(),a.close(),Q(ye),I("一通の思い出を残しました")};return te.disabled=!0,navigator.locks?navigator.locks.request(ss,se):se()}if(ie==="reply"||ie==="add"){L(ie==="add"),ze.ui(Z);return}if(ie==="append"||ie==="respond"){let ye=z("reply"),Ze=a.querySelector("[name=include]")?.checked;if(!ye&&!Ze)return ge("内容を入力してください。");b(d,se=>{ie==="respond"?(se.replies??=[]).push(["自分","伝言",ye]):(ye&&(se.notes??=[]).push({date:mn(),body:ye}),Ze&&(se.photo=!0))}),a.close(),Q(d),I(ie==="respond"?"返事を残しました":"同じ思い出に追加しました")}}n.addEventListener("input",Z=>{Z.target.matches(".proof textarea")&&(u.imprint=is(z("title"),z("body"),u.personal,u.stamp),a.querySelector(".proof .seal").outerHTML=Jn(u.stamp,u.imprint))}),e.addEventListener("click",ce),n.addEventListener("click",ce),window.addEventListener("storage",Z=>{(Z.key===ss||Z.key===null)&&(c=Qn(),C(),X.refresh())}),document.addEventListener("visibilitychange",()=>{!document.hidden&&!a.open&&(c=Qn(),C(),X.refresh())}),C()}function os(){let r="#17294c",e="#d82b67",t="#fffaf0",n="#f9dae3",i='"LINE Seed JP","LINE Seed JP Extra","Hiragino Sans",sans-serif',s=async x=>{let C=new Image;return C.src=new URL("../paper/"+x,import.meta.url),await C.decode(),C},a,o;async function h(){[o]=await Promise.all([s("logo.svg"),document.fonts.load('700 30px "LINE Seed JP"'),document.fonts.load('400 30px "LINE Seed JP"'),document.fonts.load('700 30px "LINE Seed JP Extra"'),document.fonts.load('400 30px "LINE Seed JP Extra"')])}function c(x,C,w,H=1.5){let z=document.createElement("canvas");return z.width=x*H,z.height=C*H,a=z.getContext("2d",{willReadFrequently:!0}),a.scale(H,H),a.lineCap=a.lineJoin="round",a.fillStyle=w,a.fillRect(0,0,x,C),z}function l(x,C,w,H){a.save(),a.translate(x,C),a.scale(w,w),H(),a.restore()}function f(x,C,w,H,z=r,q=700,k=i){a.font=q+" "+H+"px "+k,a.fillStyle=z,a.fillText(x,C,w)}function d(x,C=r,w=3,H=null){let z=new Path2D(x);H&&(a.fillStyle=H,a.fill(z)),w&&(a.lineWidth=w,a.strokeStyle=C,a.stroke(z))}function u(x,C,w,H=r){d("M"+x+" "+C+"h"+w,H,2)}function m(x,C,w,H=r,z=null,q=3){a.beginPath(),a.arc(x,C,w,0,Math.PI*2),z&&(a.fillStyle=z,a.fill()),q&&(a.lineWidth=q,a.strokeStyle=H,a.stroke())}function p(x,C,w){for(let H=0;H<w;H++)d("M"+(x+H*14)+" "+C+"l12 -17",e,5)}function y(x,C,w,H,z=1){a.save(),a.globalAlpha=z;for(let q=0;q<w;q+=6)for(let k=0;k<H;k+=6)m(x+q,C+k+q%12*.5,1.8,e,e,0);a.restore()}function g(x,C,w){a.drawImage(o,x,C,w,w/3.93)}function A(x,C,w,H=!0){l(x,C,w,()=>{d("M-48 -9Q-45 -39 -34 -63Q-24 -87 -13 -63L0 -33Q18 -98 31 -64Q41 -49 47 -11Q62 4 52 23C43 45 -31 48 -49 28Q-66 9 -48 -9Z",r,4,t),d("M-41 -21L-29 -51L-18 -27M15 -26L27 -51L39 -20",r,3),H?(m(-24,8,11,r,r),m(24,8,11,r,r),d("M-28 2q-7 6 0 12M20 2q-7 6 0 12",t,2)):d("M-37 12q11 -19 22 0M13 12q11 -19 22 0",r,5),d("M-12 20q5 9 12 1q7 8 12 -1",r,4)})}function v(x,C,w,H=0){l(x,C,w,()=>{a.save(),a.beginPath(),a.ellipse(-6,131,127,25,-.06,0,Math.PI*2),a.clip(),y(-147,97,300,68,.65),a.restore();let z="M0 -145C72 -145 137 -22 133 27C127 175 -127 175 -133 27C-137 -22 -72 -145 0 -145Z";d("M62 -107L99 -176L113 -170L76 -101Z",r,4,t),m(107,-178,21,r,t,4),d(z,r,4,t),a.save(),a.clip(new Path2D(z)),a.translate(8,4),y(-151,-156,300,310,.67),a.translate(-15,-9),d(z,r,2,t),a.restore(),g(-42,-107,84),d("M-72 -66h144q12 0 12 12V38q0 13 -13 13H-71q-13 0 -13 -13V-54q0 -12 12 -12Z",r,4),d("M-68 -57h136q7 0 7 7V34q0 8 -7 8H-68q-7 0 -7 -8v-84q0 -7 7 -7Z",r,2.3),y(-70,-52,140,91,.24),A(0,1,.77,H!==2);for(let q=-1;q<2;q++)m(49*q,89-Math.abs(q)*9,15,r,t,4),d("M"+(49*q-12)+" "+(88-Math.abs(q)*9)+"q7 18 23 6",r,1.6)})}function E(x,C){f("0"+x,48,99,66,e,900,"Arial,sans-serif"),f(C,155,95,43),p(653,91,7),u(48,122,704)}function I(x){u(48,639,704),f("POSTPET   /   USER GUIDE",48,677,19,r,700,"Arial,sans-serif"),f("0"+x,720,677,21,e)}function b(){g(51,60,375),f("取扱説明書",52,238,69),f("家族とつながる通信端末",55,302,27),p(57,355,10),f("はじめに",55,438,26,e),["端末をくるっと回したり、","部屋をのぞいたり。","まずは、ペットに","会いに行きましょう。"].forEach((x,C)=>f(x,55,486+C*37,23,r,400)),v(533,395,1.23),d("M664 154l-15 -75h-90M585 375l117 -17h62M535 507l57 89h120",e,2.5),f("アンテナ",513,66,22),f("画面",713,344,20),f("操作ボタン",589,624,20),u(52,646,694),f("PP  –  01     /     USER GUIDE",53,687,20,r,700,"Arial,sans-serif"),f("保存版",670,687,22,e)}function T(x){l((x-1)%2*800,Math.floor((x-1)/2)*720,1,()=>{E(x,["端末を回す","部屋に入る","ペットにふれる","次の集まりを見る"][x-1]),[["端末に指を置いて、左右にすべらせます。","裏側までぐるっと回してみましょう。"],["端末の画面をタップすると、部屋が開きます。","右上の切り替えボタンからも移動できます。"],["部屋にいるペットをタップしてみましょう。","どんな反応が返ってくるかな？"],["端末の下にある吹き出しをタップすると、","次の集まりのカードに移動できます。"]][x-1].forEach((w,H)=>f(w,50,189+H*48,31,r,400)),l(400,414,1,()=>{x===1&&(v(0,10,.88),d("M-160 -34q-180 70 12 101l-27 -23m27 23l-36 12M160 -34q180 70 -12 101l27 -23m-27 23l36 12",e,7)),x===2&&(v(-203,8,.77),d("M-76 -8H24l-25 -18M24 -8L-1 10",e,7),d("M70 -44l126 -67 131 58V73l-135 51L70 70ZM70 70l126 -60 131 63M196 -111V10",r,4),d("M228 -77l68 26v70l-68 -29ZM260 -64V3M228 -39l68 26",r,3),y(144,51,122,22,.55),A(173,6,.82)),x===3&&(A(-50,20,1.82,!1),d("M-172 -74l-31 -26m25 48l-41 -4M67 -72l36 -32M75 -50l40 -5",e,6),d("M96 -89C54 -130 108 -156 118 -123C132 -157 182 -129 118 -75Z",e,3,e),d("M159 131L74 65Q56 45 72 34Q85 26 126 56L103 -14Q101 -42 128 -27L156 22Q171 10 187 29Q200 19 217 36Q240 29 250 58L258 103",r,4,t)),x===4&&(d("M-274 -85H262q32 0 32 32V39q0 35 -32 35H14L-17 103L-30 74H-274q-29 0 -29 -35V-53q0 -32 29 -32Z",r,4),d("M-238 -31h89v64h-89ZM-238 -31l45 36 44 -36",e,5),f("次の集まり",-93,15,43),d("M191 25l20 61 14 -20 31 -9z",e,4,e),d("M173 9l-19 -8m40 1l-1 -20m15 26l17 -12",e,4))}),f(["左右にドラッグ","端末から部屋へ","タップしてごあいさつ","吹き出しから予定へ"][x-1],50,606,26,e),I(x)})}function M(x){x?l(1100,0,1,()=>{a.scale(-1,1),g(52,52,250),f("アバター行動規定",53,200,47),f("AVATAR PROTOCOL",55,245,23,e,700,"Arial"),y(45,458,460,170,.57),S(300,463,1.94),u(48,648,457),f("保存版　 /　 見本",55,689,22),a.fillStyle=e,a.fillRect(0,0,18,720);for(let C of[125,535])a.fillStyle=r,a.fillRect(23,C,3,65)}):(g(52,54,240),f("アバター行動規定",51,218,46),f("この冊子について",53,345,30,e),["ペットがどう振る舞うかを、","家族とMuseで共有するための","冊子です。","本文は準備中です。"].forEach((C,w)=>f(C,54,400+w*47,28,r,400)),f("目次",610,107,41),["人格","伝言","行動","共有","演出"].forEach((C,w)=>{let H=178+w*101;u(610,H-20,432),f("0"+(w+1),610,H+36,31,e),f(C,688,H+36,32),f(["性格と話し方","本人の言葉と感想","手紙と訪問","伝えてよいこと","しぐさと表情"][w],785,H+36,22,r,400)}))}async function _(x,C=!1){let w=x===0?1600:x===1?1100:1672,H=x===1?720:x===2?941:1440,z;if(!C){let P=x===2?await s("model.png"):null;if(z=c(w,H,t,x===2?1:1.5),!x)for(let Q=1;Q<=4;Q++)T(Q);x===1&&M(!1),x===2&&a.drawImage(P,0,0,w,H)}let q=c(w,H,x===1?n:x===2?"#e3f5ff":t,C?.5:x===2?1:1.5);if(x===1)M(!0);else{if(x===2){for(let P=0;P<w;P+=20)d("M"+P+" 0v"+H,"#aad3e3",1);for(let P=0;P<H;P+=20)u(0,P,w,"#c8e3ec")}l(w,0,1,()=>{a.scale(-1,1),x?(g(42,47,205),f("NEBULA",40,181,83,r,900,"Arial"),f("キャラクター設定資料",43,239,32),S(580,221,2.32),f("MODEL SHEET   /   01",45,405,22),p(46,315,13)):b()}),l(0,H,1,()=>{a.scale(1,-1);for(let P=0;P<2;P++){let Q=w*(.25+.5*P),ce=H/4;A(Q,ce,1.3,!!P),g(Q-97,ce+95,194),p(Q-50,ce-138,7)}})}if(C)return q;let k=P=>P.getContext("2d").getImageData(0,0,P.width,P.height),F=k(z),L=k(q),X=399,J=()=>((X=Math.imul(1664525,X)+1013904223|0)>>>0)/4294967296;for(let P=0;P<F.data.length;P+=4){let Q=12*(J()+J()-1);for(let ce=P;ce<P+3;ce++){let Z=F.data[ce],te=L.data[ce];F.data[ce]=Z+Q-(255-te)*.029,L.data[ce]=te+Q-(255-Z)*.029}}return{front:F,back:L,aspect:w/H}}function S(x,C,w){l(x,C,w,()=>{let H="#f092b6",z="#ffe799",q="#e64c88",k="#123766";d("M20 54C72 56 56 -1 71 -10C78 -15 96 -5 88 4C73 6 87 73 25 64",k,3,H),d("M68 -6C69 -28 106 -31 107 -3C107 10 97 12 89 8C79 4 79 9 74 7Q67 6 68 -6Z",k,3,z),d("M-15 24C-65 76 -32 80 -26 65L-15 27M-17 20C-24 43 -35 56 -17 74Q-21 90 -11 89Q-4 89 -3 80H6Q4 91 15 90Q22 89 21 73C37 57 19 28 19 24Z",k,4,H),d("M15 43C17 65 22 78 34 73Q50 62 21 29",k,4,H);let F="M-47 -5Q-46 -35 -29 -68Q-18 -88 -9 -55Q-5 -40 0 -38Q8 -79 19 -78Q34 -78 47 -9C76 17 47 42 0 42C-52 42 -72 15 -47 -5Z";d(F,k,0,H),a.save(),a.clip(new Path2D(F)),d("M-45 -31Q-21 -72 -5 -41L7 -42Q17 -74 47 -26V-92H-45Z",q,0,q),a.restore(),d(F,k,4),d("M-38 -10Q-22 -76 -14 -13ZM10 -13Q21 -78 36 -6Z",z,0,z);for(let L of[-22,24])m(L,10,14,k,k),l(L,10,1,()=>d("M-3 -10Q-14 0 -3 10Q-7 0 -3 -10Z",z,1,z));d("M-10 22q0 8 9 3q8 7 12 -1",k,4)})}return{ready:h,printing:_}}async function Xc(r,e,t,n){let{ready:i,printing:s}=os(),a=O=>r.getElementById(O),o=a("stage"),h=o.getContext("2d"),c=a("fold"),l=[...r.querySelectorAll("nav button")],f=l.map(O=>O.textContent),d=document.createElement("canvas"),u=d.getContext("2d"),m=document.createElement("canvas"),p=m.getContext("2d"),{PI:y,sin:g,cos:A,exp:v,abs:E,min:I,max:b,hypot:T}=Math,M=(O,Se=0,U=1)=>b(Se,I(U,O)),_=O=>(O=M(O),O*O*(3-2*O)),S,x,C,w,H,z,q=1,k=0,F=0,L=0,X=0,J=0,P=0,Q=0,ce=0,Z=0,te=[0,0],ie=matchMedia("(prefers-reduced-motion:reduce)");function ae(O=!1){let Se=o.getBoundingClientRect();z=I(2.8,b(devicePixelRatio,1.5),Math.sqrt((O?36e4:27e5)/(Se.width*Se.height))),w=o.width=d.width=Math.round(Se.width*z),H=o.height=d.height=Math.round(Se.height*z),m.width=Math.ceil(w/3),m.height=Math.ceil(H/3),C=u.createImageData(w,H),x=new Float32Array(w*H),ge()}function we(O,Se,U){let j=O[0],be=O[1],Re=Se[0]-j,De=Se[1]-be,Ie=U[0]-j,N=U[1]-be,B=Re*N-De*Ie;if(E(B)<1e-4)return;let V=b(0,Math.ceil(I(j,Se[0],U[0]))),re=I(w-1,Math.floor(b(j,Se[0],U[0]))),K=b(0,Math.ceil(I(be,Se[1],U[1]))),ue=I(H-1,Math.floor(b(be,Se[1],U[1])));if(re<V||ue<K)return;let W=B>0?S.front:S.back,ee=W.data,oe=C.data,me=N/B,Ae=-De/B,Ce=W.width,Ue=W.height,He=Se[2]-O[2],R=U[2]-O[2],Y=Se[3]-O[3],ne=U[3]-O[3],Ee=Se[4]-O[4],Te=U[4]-O[4],Fe=Se[5]-O[5],ve=U[5]-O[5];for(let D=K;D<=ue;D++){let G=((V-j)*N-(D-be)*Ie)/B,le=((D-be)*Re-(V-j)*De)/B;for(let de=V,pe=D*w+de;de<=re;de++,pe++,G+=me,le+=Ae){if(G<-1e-4||le<-1e-4||G+le>1.0001)continue;let xe=O[2]+He*G+R*le;if(x[pe]>xe)continue;x[pe]=xe;let Le=(O[3]+Y*G+ne*le)*(Ce-1.001),Oe=(O[4]+Ee*G+Te*le)*(Ue-1.001),We=Le|0,Je=Oe|0,Qe=Le-We,Ge=Oe-Je,ht=4*(Je*Ce+We),tt=pe*4,ct=O[5]+Fe*G+ve*le;for(let xt=0;xt<3;xt++){let ft=ht+xt,Mt=ft+Ce*4;oe[tt+xt]=((ee[ft]*(1-Qe)+ee[ft+4]*Qe)*(1-Ge)+(ee[Mt]*(1-Qe)+ee[Mt+4]*Qe)*Ge)*ct}oe[tt+3]=255}}}function ge(){if(!S||!w)return;let O=L===1,Se=S.aspect,U=_(O?X:X/.53),j=O?1:_((X-.5)/.5),be=(1-U)*y,Re=(1-j)*y,De=g(y*X),Ie=(-.047*(1-U)+.018*g(y*j))*(O?-.78:1),N=-Se*.5*(1-U),B=-.5*(1-j),V=I(w*.79/Se,H*.8/(O?2:1),z*560),re=I(w*.9/(2*Se),H*.9/2,z*595);Z=q/((1-U)/V+U/re),te=[b(0,Z*Se*(1+U)*.5-w*.42),b(0,Z*(1+j)*.5-H*.42)],k=M(k,-te[0],te[0]),F=M(F,-te[1],te[1]);let K=w/2+k,ue=H/2+F,W=72,ee=O?34:64,oe=[],me=g(Ie),Ae=A(Ie),Ce=(R,Y)=>R*(W+1)+Y;function Ue(R,Y,ne,Ee){if(R<=0)return[R,0,0];let Te=Ee*Y,Fe=I(Y,R/Ee),ve=b(0,R-Te),D=.035*g(Y)*g(y*ve/ne);return[Ee*g(Fe)+ve*A(Fe)-D*g(Fe),Ee*(1-A(Fe))+ve*g(Fe)+D*A(Fe),Fe]}let He=[];for(let R=0;R<=W;R++){let Y=2*R/W-1,ne=Se*Y*(.26+.74*E(Y)),Ee=be+.095*g(be)*(1-E(Y));He.push([ne,...Ue(ne,Ee,Se,O?.008:.009)])}for(let R=0;R<=ee;R++){let Y=2*R/ee-1,ne=O?Y:Y*(.3+.7*E(Y)),[Ee,Te]=Ue(ne,Re,1,.003);for(let Fe=0;Fe<=W;Fe++){let[ve,D,G,le]=He[Fe],de=(ve/Se+1)/2,pe=(ne+1)/2,xe=D-g(le)*Te,Le=Ee,Oe=G+A(le)*Te,We=v(-E(ve)*24),Je=O?0:v(-E(ne)*23),Qe=.014*(.32*g(6*xe+Le)+.38*g(5*Le-xe)+.25*g(4*Le+xe*4))*(.3+.7*X);Oe+=Qe+.011*(1-We)*U+.009*(1-Je)*j+.012*(xe*xe+Le*Le)*X+.007*g(3*xe-2*Le)+.006*xe;let Ge=.09*De,ht=xe-N-.085*Oe,tt=Le-B-.058*Oe,ct=K+Z*(ht*Ae-tt*me),xt=ue+Z*(ht*me+tt*Ae),ft=1-(O?.135:.065)*We*U-.07*Je*j+.019*g(Le*14+xe*3)*X;O&&(ft-=.06*v(-E(ve)*7)*U),oe.push([ct,xt,Oe,de,pe,ft,ct+Z*(Ge+Oe*.24),xt+Z*(Ge+Oe*.34)])}}for(let R=0;R<=ee;R++)for(let Y=0;Y<=W;Y++){let ne=oe[Ce(R,Y)],Ee=oe[Ce(R,b(0,Y-1))],Te=oe[Ce(R,I(W,Y+1))],Fe=oe[Ce(b(R-1,0),Y)],ve=oe[Ce(I(R+1,ee),Y)],D=Te[0]-Ee[0],G=Te[1]-Ee[1],le=(Te[2]-Ee[2])*Z,de=ve[0]-Fe[0],pe=ve[1]-Fe[1],xe=(ve[2]-Fe[2])*Z,Le=G*xe-le*pe,Oe=le*de-D*xe,We=D*pe-G*de,Je=T(Le,Oe,We)||1,Qe=(-Le*.42-Oe*.55+We*.72)*(We<0?-1:1)/Je;ne[5]*=M(.53+.64*Qe,.58,1.08)}x.fill(-20),C.data.fill(0),p.clearRect(0,0,m.width,m.height),p.fillStyle="#342c36";for(let R=0;R<ee;R++)for(let Y=0;Y<W;Y++){let ne=Ce(R,Y),Ee=oe[ne],Te=oe[ne+1],Fe=oe[ne+W+1],ve=oe[ne+W+2];we(Ee,Te,Fe),we(Fe,Te,ve)}for(let R=0;R<4;R++){let Y=R%2*W/2,ne=(R>>1)*ee/2;p.beginPath();let Ee=(Te,Fe)=>{let ve=oe[Ce(Fe,Te)];p.lineTo(ve[6]/3,ve[7]/3)};for(let Te=0;Te<=W/2;Te++)Ee(Y+Te,ne);for(let Te=1;Te<=ee/2;Te++)Ee(Y+W/2,ne+Te);for(let Te=W/2-1;Te>=0;Te--)Ee(Y+Te,ne+ee/2);for(let Te=ee/2-1;Te>0;Te--)Ee(Y,ne+Te);p.closePath(),p.fill()}h.clearRect(0,0,w,H);for(let[R,Y,ne,Ee]of[[.018,.037,.051,.22],[.005,.011,.012,.21]])h.save(),h.globalAlpha=Ee,h.filter="blur("+b(1,Z*(ne+De*.05))+"px)",h.drawImage(m,Z*R,Z*Y,w,H),h.restore();u.putImageData(C,0,0),h.drawImage(d,0,b(1,Z*(O?.008:.006)*(1-.75*X))),h.globalCompositeOperation="source-atop",h.fillStyle="rgba(52,36,30,0.43)",h.fillRect(0,0,w,H),h.globalCompositeOperation="source-over",h.drawImage(d,0,0)}function ye(){r.getElementById("chapters").hidden=L!==1||!J;let O=J?"たたむ":"ひらく";L===1&&J&&(O="閉じる"),c.querySelector("span").textContent=O,o.setAttribute("aria-label",f[L]+"を"+O),c.disabled=!S,a("notice").textContent=S?L===2?"三面図の見本です。寸法・色番号は仮の値です。":q>1?"ドラッグして移動":J?"タップして拡大できます":L===1?"アバターの行動規定　・　本文は準備中です":"タップしてひらく":"印刷物を準備しています",a("small").disabled=q<=1,a("large").disabled=q>=4.5,o.style.cursor=q>1?"grab":J?"zoom-in":"pointer"}function Ze(O){P||(P=O),X+=Math.sign(J-X)*I(E(J-X),I(150,O-P)/(L===1?1150:2e3)),P=O,X!==J?(ge(),Q=requestAnimationFrame(Ze)):(Q=0,P=0,ae(),ye())}function se(){if(S){if(J=1-J,q=1,k=F=0,ye(),ie.matches){cancelAnimationFrame(Q),Q=P=0,X=J,ae();return}Q||(ae(!0),Q=requestAnimationFrame(Ze))}}async function he(O){Me.clear(),Ne=!0;let Se=++ce;L=O,S=null,l.forEach((j,be)=>j.setAttribute("aria-pressed",be===O)),cancelAnimationFrame(Q),Q=P=0,X=J=k=F=0,q=1,ae(),ye();let U=await s(O);t.aborted||Se!==ce||(S=U,ge(),ye())}function fe(O,Se=0,U=0){let j=M(q*O,1,4.5);k=Se-(Se-k)*j/q,F=U-(U-F)*j/q,q=j,j===1&&(k=F=0),ye(),ge()}let Me=new Map,Ne=!1,Be=()=>{let[O,Se]=[...Me.values()];return T(O.x-Se.x,O.y-Se.y)};o.onpointerdown=O=>{o.setPointerCapture(O.pointerId),Me.size||(Ne=!1),Me.set(O.pointerId,{x:O.clientX,y:O.clientY}),Me.size>1&&(Ne=!0)},o.onpointermove=O=>{let Se=Me.get(O.pointerId);if(!Se)return;let U=O.clientX-Se.x,j=O.clientY-Se.y;if(!Ne&&T(U,j)<5)return;Ne=!0;let be=Me.size===2?Be():0;if(Se.x=O.clientX,Se.y=O.clientY,be){fe(Be()/be);return}q>1&&(k+=U*z,F+=j*z,ge())},o.onpointercancel=O=>{Ne=!0,Me.delete(O.pointerId)},o.onpointerup=O=>{Me.has(O.pointerId)&&(Me.delete(O.pointerId),!(Ne||Me.size)&&(!J||Q?se():q>1?fe(1/q):fe(2.35,O.offsetX*z-w/2,O.offsetY*z-H/2)))},o.onwheel=O=>{O.preventDefault(),fe(Math.exp(-O.deltaY*.002),O.offsetX*z-w/2,O.offsetY*z-H/2)},o.onkeydown=O=>{["Enter"," "].includes(O.key)&&(O.preventDefault(),se())},c.onclick=se,a("large").onclick=()=>fe(1.55),a("small").onclick=()=>fe(1/1.55),l.forEach((O,Se)=>O.onclick=()=>{Se!==L&&he(Se).catch(n)}),window.addEventListener("resize",()=>{k=F=0,ae()},{signal:t}),t.addEventListener("abort",()=>{ce++,cancelAnimationFrame(Q),S=C=x=null}),ae(),await i(),!t.aborted&&(await he(e),!t.aborted&&L===e&&!J&&requestAnimationFrame(()=>{!t.aborted&&L===e&&!J&&se()}))}var ba=[];async function Yc(r){let{ready:e,printing:t}=os();await e();let n=[...r.querySelectorAll("canvas")];for(let i=0;i<n.length;i++){let s=n[i];if(!r.open||!s.isConnected)return;if(i===3){let a=new Image;a.src=new URL("../reference-r01/device.svg",import.meta.url),await a.decode();let o=s.getContext("2d");o.translate(240,240),o.rotate(.045),o.fillStyle="#d7eaf5",o.fillRect(-197,-170,394,340),o.strokeStyle="#1d436d",o.lineWidth=3,o.strokeRect(-185,-158,370,316),o.fillStyle="#1d436d",o.font="bold 32px sans-serif",o.fillText("PostPet   技術仕様書",-156,-102),o.drawImage(a,-153,-90,306,230);continue}if(!ba[i]){let a=await t(i,!0),o=a,h=document.createElement("canvas");h.width=480,h.height=480;let c=h.getContext("2d");c.imageSmoothingQuality="high",c.translate(240,240),c.rotate([-.08,.06,-.045][i]),c.scale(-1,1);let l=[409,273,411][i],f=[369,358,231][i];for(let d=3;d>=0;d--)c.fillStyle=d%2?"#b4a69e":"#f3eee1",c.fillRect(-l/2-d,-f/2+4*d,l,f);c.drawImage(a,o.width/2,0,o.width/2,i===1?o.height:o.height/2,-l/2,-f/2,l,f),ba[i]=h}s.getContext("2d").drawImage(ba[i],0,0)}}var Yi={id:"PP-TR-001",revision:"01",date:"2026.12.30",chapters:[["01","設計と運用","分担","ChatGPT が設計し、3Dモデルを作る。","Nebula が移植し、実機で確かめる。","結果を受けて ChatGPT が検収する。"],["02","ペットの役目","設計","本人の言葉とペットの感想を分ける。","管理者とペットの権限も分ける。","部屋のしぐさで既読を決めない。"],["03","手紙と作品","試作","一つの出来事を、一通にまとめる。","写真が遅れても手紙を先に届ける。","届いた写真は同じ一通に添える。"],["04","居場所と訪問","設計","一人一室。ペットの居場所は一つ。","留守中の部屋には置き手紙を残す。","訪問先は許可された人にだけ示す。"],["05","行動前の確認","設計","共有の許可、本人の設定、行動規定。","順番に確かめ、一つでも禁止なら止める。","確認できない間も自動では動かない。"],["06","改訂と検査","運用","変更した項目と戻し方を版ごとに残す。","適用と動作確認は別々に記録する。","未確認の項目は次の検査に引き継ぐ。"]]};function $c(r,e){let t=v=>r.getElementById(v),n=t("tray"),i=t("strip"),s=t("mode"),a=t("fold"),o=()=>{let v=document.createElement("section");return i.append(v),v},h=o();h.innerHTML='<div class="head">PostPet <small>TECHNICAL<br>REFERENCE</small></div><h1>技術仕様書</h1><img src="../reference-r01/device.svg" alt="架空の通信端末の分解イメージ"><div class="imprint"></div>',h.lastChild.textContent=Yi.id+"　 REV."+Yi.revision+"　 /　"+Yi.date;for(let v=0;v<3;v++){let E=o();for(let[b,T,M,..._]of Yi.chapters.slice(v*2,v*2+2)){let S=document.createElement("article");for(let[x,C]of[["small",M],["h2",b+"　"+T],..._.map(w=>["p",w])]){let w=document.createElement(x);w.textContent=C,S.append(w)}E.append(S)}let I=document.createElement("div");I.className="diagram";for(let b of[["設計","移植","検収"],["自室","訪問","帰宅"],["許可","設定","規定"]][v]){let T=document.createElement("span");T.textContent=b,I.append(T)}E.children[0].after(I)}let c=0,l=0,f=!1,d=0,u=0,m=[...i.children],p=matchMedia("(prefers-reduced-motion:reduce)");function y(){let v=n.clientWidth,E=n.clientHeight,I=c*c*(3-2*c),b=(1-I)*Math.PI*.499+I*.06,T=Math.cos(b),M=Math.sin(b),_=Math.min((v-30)/(420*(1+3*T)),(E-28)/510,1.22);i.style.transform="translate(-50%,-50%) scale("+_+")",i.style.width=(1+3*T)*420+"px",m.forEach((S,x)=>{let C=x?x%2?-b:b:0,w=x?(1+(x-1)*T)*420:0,H=x&&!(x%2)?420*M:0;S.style.transform="translate3d("+w+"px,0,"+(H-x*.05)+"px) rotateY("+C+"rad)",S.style.filter="brightness("+(1+(x%2?-.31:.08)*Math.sin(Math.abs(C)))+")",S.style.visibility=x&&c===0?"hidden":"visible"}),a.textContent=l?"たたむ":"ひらく",s.textContent=f?"全体":"拡大",t("hint").textContent=f?"上下にスクロールして読めます":l?"タップして拡大　・　全6章":"PP-TR-001　／　技術仕様書"}function g(v){u||(u=v),c+=Math.sign(l-c)*Math.min(Math.abs(l-c),(v-u)/1450),u=v,y(),l!==c?d=requestAnimationFrame(g):d=u=0}function A(v){f=!1,n.classList.remove("read"),l=v,p.matches?(c=v,y()):d||(d=requestAnimationFrame(g))}a.onclick=()=>A(1-l),s.onclick=()=>{cancelAnimationFrame(d),d=u=0,l=c=1,f=!f,n.classList.toggle("read",f),n.scrollTop=0,y()},i.onclick=()=>{l?f||s.click():A(1)},window.addEventListener("resize",y,{signal:e}),e.addEventListener("abort",()=>cancelAnimationFrame(d)),y(),requestAnimationFrame(()=>{e.aborted||A(1)})}var Jc=`<header><a href="settings.html" aria-label="設定に戻る"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></a><img src="../muse-v16/postpet-b.webp" alt="PostPet"><span>付属品</span><div class="tools">
<button id="small" aria-label="縮小" disabled><svg viewBox="0 0 24 24"><path d="M6 12H18"/></svg></button>
<button id="large" aria-label="拡大"><svg viewBox="0 0 24 24"><path d="M6 12H18M12 6v12"/></svg></button></div></header>
<main><canvas id="stage" role="button" tabindex="0" aria-label="取扱説明書をひらく"></canvas></main>
<footer>
<div id="notice" aria-live="polite">印刷物を準備しています</div>
<button id="fold" disabled><svg viewBox="0 0 24 24"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14m6-12v14"/></svg><span>ひらく</span></button>
<nav aria-label="付属品"><button aria-pressed="true">取扱説明書</button><button aria-pressed="false">行動規定</button><button aria-pressed="false">設定資料</button></nav>
</footer>
`;var Qc=`<header><a href="../paper/settings.html">‹　設定</a><strong>技術仕様書</strong><button id="mode">拡大</button></header>
<main id="tray"><div id="strip"></div></main>
<footer><span id="hint" aria-live="polite"></span><button id="fold">ひらく</button><a class="sample" href="states.html">設定と下書きの動作見本　›</a></footer>
`;var jc=`:root{color:#172d4b;background:#f1f3f6;--raised:inset 1px 1px 1px #fff,inset -1px -1px 1.5px #bcc5d24d,0 2px 3px #8492ab24,4px 7px 13px #6c7c9929,-5px -6px 12px #fff;--inlet:inset 2px 3px 6px #52607c30,inset -2px -2px 5px #fff}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
body{margin:0;height:100vh;height:100dvh;display:flex;flex-direction:column;overflow:hidden;background:url(../muse-v16/frost-grain.svg),radial-gradient(ellipse at 40% 32%,#fafbfd,#f3f5f8 60%,#eceff3);user-select:none;-webkit-user-select:none}
header,footer{position:relative;z-index:3;display:flex;align-items:center;align-self:center;width:min(100%,1040px)}
header{padding:calc(22px + env(safe-area-inset-top)) clamp(16px,5vw,45px) 10px;gap:16px}
header img{width:clamp(112px,21vw,174px);filter:drop-shadow(1px 4px 4px #7b274026)}
header span{font-size:14px;font-weight:700;letter-spacing:.1em;border-left:1px solid #abb4c4;padding-left:16px}
.tools{display:flex;gap:12px;margin-left:auto}
button{border:none;font:700 15px var(--seed);cursor:pointer;color:inherit;background:linear-gradient(155deg,#fafbfd,#f0f3f7);box-shadow:var(--raised);border-radius:80px;display:flex;align-items:center;justify-content:center;touch-action:manipulation}
button:disabled{color:#9ba6b4;cursor:default}
button:focus-visible,canvas:focus-visible{outline:2px solid #347bac;outline-offset:-1px}
button:active:not(:disabled){box-shadow:var(--inlet)}
svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.9}
.tools button{height:43px;width:43px}
main{flex:1;min-height:0;position:relative}
canvas{display:block;width:100%;height:100%;touch-action:none;cursor:pointer}
footer{flex-direction:column;gap:16px;padding:0 15px calc(24px + env(safe-area-inset-bottom))}
#notice{font-size:13px;color:#58667b;text-align:center;line-height:1.6}
#fold{width:158px;height:47px;gap:9px;letter-spacing:.08em;color:#19597e}#fold svg{width:20px}
nav{width:min(100%,424px);display:flex;align-items:center;padding:4px;border-radius:80px;background:#e8ecf1;box-shadow:var(--inlet);margin-top:6px}
nav button{height:46px;font-size:clamp(13px,3.8vw,15px);flex:1;color:#576478;box-shadow:none;background:none;white-space:nowrap}
nav button[aria-pressed=true]{background:linear-gradient(#79d6fc,#53bde9 15%,#479fd7 85%,#65c9ff);color:#092e4b;box-shadow:inset 0 1px 2px white,inset 0 -2px 2px #1477aa69,1px 3px 6px #286d9b4a,0 1px 1px #4d8eb0}
@media(max-width:365px){.tools{gap:6px}header{gap:8px}header span{padding-left:8px;font-size:12px}}
@media(max-height:680px){footer{gap:9px;padding-bottom:calc(12px + env(safe-area-inset-bottom))}header{padding-top:12px}nav{margin-top:0}}
@media(orientation:landscape) and (max-height:520px){header{position:absolute;left:0;top:0;width:100%;padding:10px 16px;pointer-events:none}header span{display:none}header img{width:95px}.tools{pointer-events:auto}footer{position:absolute;bottom:0;flex-direction:row;justify-content:space-between;pointer-events:none}#notice{display:none}nav,#fold{pointer-events:auto}#fold{width:120px;height:40px}nav{max-width:315px}nav button{height:35px;font-size:12px}main{margin:24px 0 46px}}
header a{width:42px;height:42px;display:grid;place-items:center;color:#1b3a56;background:#f8f9fc;box-shadow:var(--raised);border-radius:50%;pointer-events:auto}
@media(max-width:430px){header{gap:10px}header img{width:101px}header span{padding-left:10px;font-size:12px}}
@media(max-width:355px){header span{display:none}}
`;var Kc=`*{box-sizing:border-box}body{margin:0;background:#f4f6f9;color:#183555;font:15px "LINE Seed JP",sans-serif;display:grid;grid-template-rows:auto 1fr auto;height:100dvh}header,footer{padding:18px 5vw;display:flex;justify-content:space-between;align-items:center}a,button{color:inherit;text-decoration:none;font:inherit;font-weight:700}button,header a{border:1px solid #fff;background:#f8f9fb;border-radius:30px;min-width:78px;padding:11px 16px;box-shadow:-4px -4px 9px white,3px 4px 8px #20375026;cursor:pointer}main{min-height:0;position:relative;overflow:clip;background:radial-gradient(ellipse,#fff,transparent 75%)}#strip{position:absolute;top:50%;left:50%;height:510px;transform-style:preserve-3d;cursor:zoom-in}section{position:absolute;transform-origin:left center;width:420px;height:510px;padding:38px 27px 27px;background-color:#dfedf4;color:#14385e;background-image:linear-gradient(90deg,#04234120,transparent 3%,transparent 97%,#fff7),linear-gradient(#7aacc124 1px,transparent 1px),linear-gradient(90deg,#7aacc124 1px,transparent 1px);background-size:100% 100%,14px 14px,14px 14px;box-shadow:0 3px 2px #36577944,3px 13px 23px -9px #213e5d54;display:flex;flex-direction:column;justify-content:space-between}section:before{content:"";position:absolute;inset:13px;border:1.3px solid #27486a;outline:1px solid #6587a3;outline-offset:3px;pointer-events:none}.head,.imprint,small{font:bold 14px monospace;letter-spacing:.04em}.head{font:bold 39px Arial;letter-spacing:-2px;line-height:.9}.head small,article small{float:right;letter-spacing:.07em;border:1px solid;padding:4px 9px}h1{font-size:36px;letter-spacing:.08em;margin:4px 0 0}section img{width:100%;height:283px}.imprint{padding-top:10px;border-top:1px solid}h2{font-size:23px;margin:0 0 14px;padding-bottom:9px;border-bottom:2px solid}p{font-size:16px;line-height:1.7;margin:0}.diagram{display:flex;align-items:center;justify-content:space-between;margin:12px 0}.diagram span{font-size:15px;border:1px solid;padding:7px 19px;position:relative}.diagram span+span:before{content:"⟶";position:absolute;left:-51px;top:0;font-size:24px}footer{flex-direction:column;gap:14px;padding-bottom:max(16px,env(safe-area-inset-bottom))}#hint,.sample{color:#536a81;font-size:13px}#fold{min-width:168px;background:#e1f2fe;color:#135882}main.read{overflow-y:auto}.read #strip{position:static;transform:none!important;display:grid;gap:20px;height:auto;width:min(100% - 32px,510px)!important;margin:15px auto 24px;cursor:auto}.read section{width:100%;height:auto;position:relative;transform:none!important;filter:none!important;gap:14px}.read section img{height:auto}.read .head{font-size:28px}.read .diagram span{padding:8px 12px}.read .diagram span+span:before{display:none}.read .diagram:before{content:"";position:absolute;left:40px;right:40px;height:1px;background:currentColor}.read .diagram span{background:#e1eff7}.read h2{font-size:19px}.read article small{font-size:12px}@media(max-height:490px){header,footer{padding:6px 16px;flex-direction:row}#hint{display:none}}
`;var el=`.extras-title{margin:22px 2px 10px;font-size:15px;letter-spacing:.055em;color:var(--print)}
.extras{display:flex;align-items:stretch;justify-content:space-between;gap:7px;background:var(--matte);box-shadow:var(--card);border-radius:22px;padding:12px 9px 17px}
.sample{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;color:var(--print);font-size:13px;text-decoration:none}
.sample span{display:block;width:100%}
.sample canvas{width:100%;height:auto;display:block;filter:drop-shadow(1px 3px 3px #21284036);transition:transform .24s}
.sample:hover canvas,.sample:focus-visible canvas{transform:translateY(-4px)}
.sample b{margin-top:5px}
@media(max-width:360px){.sample{font-size:12px}.extras{padding:8px 5px 13px}}
.extras{display:grid;grid-template-columns:1fr 1fr;gap:15px 12px}.sample span{max-width:145px}.sample b{margin:0}.sample canvas{aspect-ratio:1}`;var tl=`dialog{position:fixed;inset:0;width:100%;max-width:none;height:100dvh;max-height:none;padding:0;margin:0;border:none;color:inherit;overflow:hidden;overscroll-behavior:contain}
dialog::backdrop{background:#f1f3f6}
.page{font-family:var(--seed);overscroll-behavior:contain}
#chapters{position:absolute;right:14px;bottom:calc(96px + env(safe-area-inset-bottom));min-height:44px;width:60px;font-size:13px}
#chapters[hidden]{display:none}
@media(max-height:680px){#chapters{bottom:calc(76px + env(safe-area-inset-bottom))}}
@media(orientation:landscape) and (max-height:520px){#chapters{position:static}}
@media(max-width:360px){.read section{padding:25px}.read .diagram span{padding:6px;font-size:13px}.read .head{font-size:23px}}
`;var nl=["取扱説明書","行動規定","設定資料","技術仕様書"],il='<h3 class="extras-title">付属品　旧版の復元</h3><p style="margin:0 2px 12px;font-size:12px;color:var(--quiet)">分析用の旧資料です。色・寸法は仮です。</p><div class="extras">'+nl.map((r,e)=>'<button type="button" class="sample" data-insert="'+e+'" aria-haspopup="dialog"><span><canvas width="480" height="480" aria-hidden="true"></canvas></span><b>'+r+"</b></button>").join("")+"</div>",rl=el+".sample{gap:0;font-weight:400}@media(prefers-reduced-motion:reduce){.sample canvas{transition:none;transform:none}}";function sl(r){Yc(r).catch(()=>{for(let e of r.querySelectorAll(".sample canvas"))e.hidden=!0})}function al(r,e){let t=Number(r.dataset.insert),n=t===3,i=document.createElement("div"),s=i.attachShadow({mode:"open"});document.body.append(i);let a=(n?Kc:jc).replaceAll(":root",":host").replaceAll("body{",".page{").replaceAll("../muse-v16/frost-grain.svg","frost-grain.svg");s.innerHTML="<style>"+a+tl+'</style><dialog aria-label="'+nl[t]+'"><div class="page">'+(n?Qc:Jc.replace("../muse-v16/postpet-b.webp","shop/postchi-c.webp").replace('alt="PostPet"','alt="Postchi"'))+"</div></dialog>";let o=s.querySelector("dialog"),h=s.querySelector("header a"),c=new AbortController,{signal:l}=c,f=r.closest("dialog").scrollTop;function d(m=!1){l.aborted||(c.abort(),o.close(),i.remove(),r.isConnected&&(r.closest("dialog").scrollTop=f,r.focus({preventScroll:!0}),m&&e()))}h.href="#",h.setAttribute("aria-label","設定に戻る"),h.onclick=m=>{m.preventDefault(),d()},o.oncancel=m=>{m.preventDefault(),d()},n?s.querySelector(".sample").remove():(s.querySelector("#notice").insertAdjacentHTML("afterend",'<button id="chapters" hidden>目次</button>'),s.querySelector("#chapters").onclick=()=>d(!0)),o.showModal();function u(){l.aborted||(s.getElementById("notice").textContent="紙面を読み込めませんでした。設定に戻ってもう一度お試しください。")}n?$c(s,l):Xc(s,t,l,u).catch(u)}var ol={schemaVersion:1,scope:"local-preview",precedence:["museConsent","memberSettings","avatarRules"],groups:[{id:"sharing",name:"近況と共有",rows:[{key:"calendar",label:"カレンダー",help:"予定から手紙の話題を見つけます。",default:!1},{key:"photos",label:"写真",help:"写真から話題を見つけます。手紙にはイラストを添えます。",default:!1},{key:"conversation",label:"Museとの会話",help:"会話の中から家族に伝えたい話題を探します。",default:!1}]},{id:"delivery",name:"手紙の届け方",choice:{key:"deliveryMode",default:"review",options:[{value:"manual",label:"自分で届ける",help:"自分で書き始めた手紙だけを届けます。"},{value:"review",label:"届ける前に確認",help:"Nebulaが下書きを用意し、あなたの確認を待ちます。"},{value:"auto",label:"Nebulaにおまかせ",help:"許可した範囲で、確認を待たずに手紙を届けます。"}]},rows:[{key:"autoReply",label:"自動で返事を書く",help:"届いた手紙にNebulaが自分の言葉で返事を書きます。",default:!1},{key:"autoAlbum",label:"アルバムに自動で残す",help:"手紙を部屋の本棚にあるアルバムに加えます。",default:!1}]},{id:"family",name:"家族と訪問",rows:[{key:"visits",label:"家族の訪問を受け入れる",help:"家族のアバターがあなたの部屋に遊びに来られます。",default:!1}]},{id:"alerts",name:"通知",rows:[{key:"letterAlert",label:"お手紙が届いたとき",default:!0},{key:"eventAlert",label:"イベントの締切前",default:!1},{key:"dayAlert",label:"集まりの当日",default:!0},{key:"quiet",label:"おやすみ時間",help:"この時間帯は通知音を鳴らしません。",default:!1}],times:[{key:"from",label:"開始",default:"22:00"},{key:"to",label:"終了",default:"07:00"}]}],manual:{version:null,history:[],chapters:[{id:"personality",title:"人格",topic:"性格と話し方",body:null},{id:"messages",title:"伝言",topic:"本人の言葉とペットの感想",body:null},{id:"behavior",title:"行動",topic:"手紙を届けるとき、訪問するとき",body:null},{id:"sharing",title:"共有",topic:"家族に伝えてよいこと",body:null},{id:"motion",title:"演出",topic:"部屋でのしぐさと表情",body:null}]}};var sp={settings:"M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",back:"M15 5l-7 7 7 7",next:"M9 5l7 7-7 7",exit:"M6 6l12 12M18 6 6 18",sharing:"M7 10V8a5 5 0 1 1 10 0v2M5 10h14v10H5zM12 14v2",delivery:"M2 5h20v14H2zM2 6l10 8 10-8",family:"M2 20v-1a6 5 0 0 1 12 0v1M12 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M15 5a3.5 3.5 0 0 1 0 7M17 14a5 5 0 0 1 5 5v1",alerts:"M4 17c3-3 2-6 2-8a6 6 0 1 1 12 0c0 2-1 5 2 8zM10 20q2 2 4 0M12 2v1",check:"M4 12l5 5L20 6",tick:"M3 11L10 18L21 5",book:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"},ap=r=>'<svg class="pic" viewBox="0 0 24 24" aria-hidden="true"><path d="'+sp[r]+'"/></svg>',jn=r=>{let e={post:"mail",delivery:"mail",family:"people",alerts:"bell",pen:"edit",exit:"cross",tick:"check"}[r]||r,t=Mn[e];return t?'<svg class="pic" viewBox="0 0 24 24" aria-hidden="true" data-print="'+e+'">'+t+"</svg>":ap(r)},cs=r=>String(r).padStart(2,"0"),ls=r=>String(r??"").replace(/[<>&"']/g,e=>"&#"+e.charCodeAt(0)+";"),{groups:Zn,manual:Jt}=ol,op=[["Nebula","自分","nebula.png"],["モコ","家族","moco.webp"],["ソラ","家族","fox.png"],["ルナ","招待中",""]],cl="postpet.preview.panel.v1",ll=Zn.find(r=>r.id==="delivery").choice.options,cp=Zn.flatMap(r=>[...r.rows,...r.times||[],...r.choice?[r.choice]:[]]),dl=r=>typeof r=="string"&&/^([01]\d|2[0-3]):[0-5]\d$/.test(r);function hl(r={}){return Object.fromEntries(cp.map(e=>{let t=r?.[e.key],n=e.options?e.options.some(i=>i.value===t):typeof e.default=="boolean"?typeof t=="boolean":dl(t);return[e.key,n?t:e.default]}))}function ul(){Na();let r=document.createElement("button");r.className="pp-settings",r.setAttribute("aria-label","設定"),r.setAttribute("aria-haspopup","dialog"),r.innerHTML=jn("settings"),document.querySelector("main header").append(r);let e=document.createElement("div");document.body.append(e);let t=e.attachShadow({mode:"open"});t.innerHTML="<style>"+ar+rl+'</style><dialog aria-labelledby="panelTitle"></dialog>';let n=t.querySelector("dialog"),i=hl(),s=!1,a="",o=0;function h(){if(!s)try{i=hl(JSON.parse(localStorage.getItem(cl)))}catch{s=!0}}function c(){try{localStorage.setItem(cl,JSON.stringify(i))}catch{s=!0}}let l=(_,S)=>'<button class="cap" data-nav="'+_+'" aria-label="'+S+'">'+jn(_)+"</button>",f=()=>'<div class="idplate"><div class="screen"><img alt="" src="muse/mini.svg"></div><div><small>わたしの相棒</small><b>Nebula</b></div><span class="led" aria-hidden="true"></span></div>',d=_=>({sharing:Zn[0].rows.filter(S=>i[S.key]).map(S=>S.label).join("・")||"すべてオフ",delivery:ll.find(S=>S.value===i.deliveryMode).label,family:i.visits?"訪問を受け入れる":"訪問はオフ",alerts:i.quiet?"おやすみ時間を設定中":Zn[3].rows.some(S=>i[S.key])?"オン":"オフ"})[_];function u(){return f()+'<div class="slab menu">'+Zn.map(_=>'<button data-nav="'+_.id+'">'+jn(_.id)+"<b>"+_.name+"</b><small>"+d(_.id)+"</small>"+jn("next")+"</button>").join("")+"</div>"+il}function m(_){return'<div class="slab">'+_.map(S=>'<button class="toggle" type="button" role="switch" aria-checked="'+i[S.key]+'" aria-labelledby="lab-'+S.key+'" '+(S.help?'aria-describedby="help-'+S.key+'"':"")+' data-switch="'+S.key+'"><span><b id="lab-'+S.key+'">'+S.label+"</b>"+(S.help?'<small id="help-'+S.key+'">'+S.help+"</small>":"")+'</span><i aria-hidden="true"></i></button>').join("")+"</div>"}function p(_){return _.id==="sharing"?"<h3>近況を見つける場所</h3>"+m(_.rows)+'<details class="info"><summary>どこまで家族に伝わる？</summary><p>オンにした場所で、各Museに共有を許した範囲の話題だけが候補になります。ここでオフにすると、その場所から新しい話題を拾いません。</p><p>写真そのものは届けません。イラストにしても共有できる範囲は変わりません。</p><p>Museの共有ルール、わたしの設定、アバターの行動ルールの順に確認します。</p></details>'+A("delivery","手紙の届け方"):_.id==="delivery"?'<h3>近況を手紙にするとき</h3><fieldset class="slab" aria-label="配達方法">'+ll.map(S=>'<label class="option"><input type="radio" name="mode" value="'+S.value+'" '+(i.deliveryMode===S.value?"checked":"")+"><span><b>"+S.label+"</b><small>"+S.help+"</small></span></label>").join("")+'</fieldset><p class="message" role="status">'+g()+"</p>"+m(_.rows):_.id==="family"?"<h3>わたしの部屋</h3>"+m(_.rows)+'<h3>家族のメンバー</h3><div class="slab">'+op.map(([S,x,C])=>'<div class="person">'+(C?'<img src="muse/'+C+'" alt="">':"<i>"+jn("delivery")+"</i>")+"<b>"+S+"</b><small>"+x+"</small></div>").join("")+"</div>":"<h3>お知らせを受け取るとき</h3>"+m(_.rows.slice(0,-1))+"<h3>サウンド</h3>"+m(_.rows.slice(-1))+'<div id="times" '+(i.quiet?"":"hidden")+">"+_.times.map(S=>"<label>"+S.label+'<input aria-label="'+S.label+'" type="time" value="'+i[S.key]+'" required data-time="'+S.key+'"></label>').join("")+'<small role="status">'+y()+'</small></div><div class="slab sound-controls"><button class="toggle" type="button" role="switch" aria-checked="'+ze.enabled+'" data-effects><b>操作音</b><i aria-hidden="true"></i></button><label>音量<input type="range" min="0" max="100" value="'+ze.volume+'" aria-label="操作音の音量" data-volume><output>'+ze.volume+"%</output></label></div>"}function y(){return i.from===i.to?"開始と終了は別の時刻にしてください。":i.from>i.to?"翌朝まで通知音を止めます。":"設定した時間内は通知音を止めます。"}function g(){return i.deliveryMode!=="manual"&&!Zn[0].rows.some(_=>i[_.key])?"「近況と共有」がすべてオフのため、近況から手紙は作られません。":i.deliveryMode==="auto"?"自動配達は共有を許可した話題に限ります。":""}let A=(_,S)=>'<button class="jump" data-nav="'+_+'">'+S+jn("next")+"</button>",v=_=>Jt.chapters.findIndex(S=>S.id===_.slice(3));function E(_){let S=v(_),x=Jt.chapters[S],C='<div class="imprint"><b>Postchi</b><small>'+(Jt.version?"Ver. "+ls(Jt.version):"見本")+"</small></div>";return x?'<div class="sheet leaf">'+C+"<h3>第 "+cs(S+1)+" 章</h3><h2>"+x.title+"</h2><p>"+x.topic+'</p><div class="lines">'+(x.body?ls(x.body):"<small>本文は準備中です。</small>")+'</div><div class="folio">'+cs(S+1)+" / "+cs(Jt.chapters.length)+'</div></div><div class="pages">'+(S?A("ch-"+Jt.chapters[S-1].id,"前の章"):"")+A("manual","目次")+(S<Jt.chapters.length-1?A("ch-"+Jt.chapters[S+1].id,"次の章"):"")+"</div>":'<div class="sheet">'+C+"<h2>アバターの行動ルール</h2>"+Jt.chapters.map((w,H)=>'<button class="index" data-nav="ch-'+w.id+'"><em>'+cs(H+1)+"</em><span><b>"+w.title+"</b><small>"+w.topic+"</small></span>"+jn("next")+"</button>").join("")+(Jt.history.length?"<details><summary>変更履歴</summary>"+Jt.history.map(w=>"<p>"+ls(w.date)+"　"+ls(w.summary)+"</p>").join("")+"</details>":"")+'</div><p class="message">家族とMuseが同じルールを参照します。'+(Jt.chapters.every(w=>!w.body)?"<br>この見本には、まだ本文が入っていません。":"")+"</p>"}function I(_){let S=a,x=Zn.find(H=>H.id===_);a==="menu"&&(o=n.scrollTop),a=_;let C=x?.name||(_==="menu"?"設定":"取扱説明書");n.innerHTML='<div class="bar">'+(_==="menu"?"<span></span>":l("back","戻る"))+'<h2 id="panelTitle" tabindex="-1">'+C+"</h2>"+l("exit","閉じる")+'</div><div class="content">'+(x?p(x):_==="menu"?u():E(_))+(_==="manual"||_.startsWith("ch-")?"":'<p class="disclaimer">試作版 ・ '+(s?"この画面だけに保存":"このブラウザだけに保存")+"<br>実際の共有・配達・通知は行いません。</p>")+"</div>",n.open||n.showModal(),_==="menu"&&sl(n),n.scrollTop=_==="menu"?o:0,(S&&n.querySelector(S==="manual"?'[data-insert="1"]':'[data-nav="'+S+'"]')||n.querySelector("h2")).focus({preventScroll:!0})}function b(_){document.documentElement.classList.add("pp-panel-open"),h(),o=0,I(_)}function T(){a==="menu"?n.close():I(a.startsWith("ch-")?"manual":"menu")}r.onclick=()=>b("menu"),n.addEventListener("cancel",_=>{_.preventDefault(),T()}),n.addEventListener("close",()=>{document.documentElement.classList.remove("pp-panel-open"),a="",r.focus({preventScroll:!0})}),n.oninput=_=>{_.target.hasAttribute("data-volume")&&(ze.configure(ze.enabled,_.target.valueAsNumber),n.querySelector(".sound-controls output").textContent=ze.volume+"%")},n.onclick=_=>{let S=_.target.closest("[data-insert]");if(S)return al(S,()=>I("manual"));let x=_.target.closest("[data-effects]");if(x){ze.configure(!ze.enabled,ze.volume),x.setAttribute("aria-checked",String(ze.enabled)),ze.enabled&&ze.toggle(!0);return}let C=_.target.closest("[data-nav]")?.dataset.nav;if(C==="exit")return n.close();if(C==="back")return T();if(C)return I(C);let w=_.target.closest("[data-switch]");if(w){let H=w.dataset.switch;i[H]=!i[H],w.setAttribute("aria-checked",String(i[H])),c(),ze.toggle(i[H]),H==="quiet"&&(n.querySelector("#times").hidden=!i.quiet)}},n.onchange=_=>{let S=_.target;if(S.name==="mode"&&(i.deliveryMode=S.value,n.querySelector(".message").textContent=g(),c()),S.dataset.time){let x=S.dataset.time,C=x==="from"?"to":"from";if(!dl(S.value)||S.value===i[C]){S.value=i[x],n.querySelector("#times small").textContent="開始と終了には異なる時刻を選んでください。";return}i[x]=S.value,n.querySelector("#times small").textContent=y(),c()}};let M=new URL(location.href).searchParams.get("settings");["menu","manual",...Zn.map(_=>_.id)].includes(M)&&b(M)}var Et=r=>document.querySelector(r),lp=r=>Array.from(document.querySelectorAll(r)),yt=Et(".stage"),St=Et(".room"),_a=Et(".shadow"),$i=Et("canvas"),fl=lp("header a"),vt=matchMedia("(prefers-reduced-motion:reduce)").matches;Pc(Et("#family"),Et(".bubble"),vt);Lc(Et("#family"));hp();function hp(){let r=document.body.dataset.finish?ko(_a,$i):null,e=Et("dialog"),t=Et(".inspect"),n=Et(".turn canvas"),i=D=>Math.min(1,Math.max(0,D)),s=D=>(D=i(D),D*D*(3-2*D)),a=D=>(D%144+144)%144,o=[],h=new WeakMap,c=0,l,f=!1,d=location.hash==="#cat",u=0,m=-1e4,p=d||location.hash==="#room",y=location.hash==="#back"?72:-10,g=null,A=null,v=null,E=0,I=0,b=0,T=0,M=!0,_,S=0,x=0,C=0,w=-500,H=[],z=0,q=0,k=0,F=!0,L=St.querySelector(".voice"),X=St.querySelector(".scene"),J=xr(),P=[],Q=null,ce,Z,te="",ie=-1,ae=9200,we=-1,ge=0,ye="",Ze=!1,se=-1,he=Lo(yt,St,()=>{!p&&!e.open&&(Ze=!0,F=!0,O())},vt);function fe(){let D=Date.now();Z=vr(D,P,"auto",Q),he.sync(Z),ye!==Z.key&&(ye=Z.key,te="",ie=-1,we=-1,ae=x+9500),F=!0,O()}let Me=wc(Et("#family"),Et(".bubble"),D=>{P=D,z=0,ie=-1,fe()});setInterval(fe,3e4),document.addEventListener("visibilitychange",()=>{if(document.hidden){Fe(),ge=Date.now();return}fe(),ge&&Date.now()-ge>9e4&&Z.phase!=="late"&&J.returning(c)});let Ne=()=>zo(Q,Date.now()),Be=["#ff75b0","#48b9bb","#8381ef","#f69a54"];r&&new MutationObserver(O).observe(document.body,{attributes:!0,attributeFilter:["data-finish","data-cast"]});function O(){!I&&!document.hidden&&(M||e.open||A)&&(I=requestAnimationFrame(ve))}new IntersectionObserver(([D])=>{M=D.isIntersecting,C=0,M&&O()},{rootMargin:"80px"}).observe(yt),document.addEventListener("visibilitychange",()=>{C=0,O()}),xc(X).then(D=>{_=D,O()}).catch(D=>{console.error(D),St.classList.add("static-room"),O()});let Se="neutral",U="none";function j(){clearTimeout(ce),fe();let D=Date.now(),G=Q?.start>D?Q.start:Q?.end;Number.isFinite(G)&&G>D&&(ce=setTimeout(j,Math.min(G-D,2147483647)))}window.addEventListener("postpet:trip",D=>{Q=D.detail,j()});function be(){m=x,vt&&setTimeout(()=>{m=-1e4,F=!0,O()},1150),F=!0,O()}function Re(D,G=!1,le=""){D===0&&G&&be(),q=D,z++,k=x,te=G&&D===0?J.touch(x/1e3,Z):le,ie=x+(G?3350:2900),ae=x+8e3+Math.random()*5100,F=!0,O()}function De(D,G=!1){let le=(G?St:yt).getBoundingClientRect(),de=(D.clientX-le.left)/le.width,pe=(D.clientY-le.top)/le.height,xe=-1,Le=1.14;H.forEach((We,Je)=>{let Qe=Math.hypot((de-We.x)/We.r,(pe-We.y-We.h*.62)/(We.h*1.43));Qe<Le&&(xe=Je,Le=Qe)});let Oe=H.targets?.find(We=>Math.hypot((We.x-de)*1.16,We.y-pe)<(We.name==="receive"?.059:.082));return G&&Oe&&(Le>.74||Oe.name==="receive")&&He?.object(Oe.name)?!0:Oe&&(Le>.74||Oe.name==="receive")&&!vt?(J.visit(Oe.name,c),Re(0,!1,{receive:"ポストまで運んでくるにゃ！",read:"本を読もうかにゃ",stars:"お空を見てくるにゃ",check:"パソコンを見てくるにゃ"}[Oe.name]),!0):xe>=0?(Re(xe,!0),!0):!1}function Ie(D,G,le=null,de=0,pe=1,xe=0,Le=0){let Oe=e.open,We=y*Math.PI/72,Je=Math.cos(We),Qe=Math.sin(We),Ge=G?yt:Oe?Et(".turn"):yt;St.parentNode!==Ge&&Ge.append(St);let tt=!(_||St.classList.contains("static-room"))||!G&&(Je<.09||!le||le.hidden);if(St.hidden=tt,tt)return;let ct=!G&&Le<.44&&!He?.active;if(St.classList.toggle("small",ct),G)St.style.transform="none",St.style.borderRadius="0";else{let je=.37333333333333335,Xe=.36/3,Pe=.206/3,Ke=Oe?1:.95*736/852,Rt=Oe?.5*852/736-.5:-.025*(1-Le)+.95*xe;St.style.transform="translateY("+Rt*100+"%) rotate("+de+"deg) scale("+Ke*pe+") translate("+100*Xe*Qe+"%,"+100*Pe*852/736*(1-Le)+"%) scale("+je*Je+","+je+")",St.style.borderRadius="5.8% / 6.7%"}if(!_)return;let xt=Ne()&&!He?.visitor;if(L.hidden=!!(d||xt||He?.visitor),d||xt){H=[];let je=g?.moved||E;(je||F||D-w>32)&&(_(x/1e3,d?u:S,0,ct?368:je?764:1120,!0,(x-m)/1e3,d?{face:Se,prop:U,ride:U==="ride"}:{ride:!0}),w=D,F=!1);return}let ft=G&&(g?.moved||E),Mt=ft?480:ct&&!Oe?368:Oe?634:Math.min(960,Math.max(720,Math.round(460*devicePixelRatio))),Bt=ct?67:33;if(F||ft||X.width!==Mt||D-w>=Bt){let je=(x-m)/1e3,Xe=J.sample(c,x/1e3,S-.69813,je,q===0&&x<ie,Z);if(Xe.pet=f?1:0,he&&Xe.action==="receive"&&Xe.grip>.5&&se!==Xe.id&&(se=Xe.id,he.receive()),he&&ct&&!Oe&&!A){Xe.measure=!0,Ze&&!v&&document.body.dataset.signal&&(Ze=!1,he.begin(x),ie=-1,ae=x+6200);let Pe=he.time(x);Pe>=0&&Pe<4.2&&(Xe.peek=Pe,Xe.say="",Pe>.65&&Pe<3.5&&(Xe.face="curious"))}!f&&Xe.say&&we!==Xe.id&&x>=ie&&je>2.2?(we=Xe.id,Re(0,!1,Xe.say),(Xe.action==="chat"||Xe.action==="hello")&&(Xe.face="talk")):!f&&x>ae&&Z.phase!=="late"&&!vt&&Xe.action==="walk"&&Re(1+z%3),vt&&ie<0&&(te=Z.message||Me(0),q=0,ie=1/0),H=_(x/1e3,S,x<ie?q:-1,Mt,!1,je,{roomClock:c,life:Xe,...He?.roomOptions()}),w=D,F=!1}if(he&&ct&&he.time(x)<4.2){L.style.opacity="0";return}let bt=H[q];if(!bt)return;if(x>=ie){L.style.opacity="0",yt.removeAttribute("aria-description");return}let Kn=te||Me(z);L.textContent!==Kn&&(L.textContent=Kn,yt.setAttribute("aria-description",Kn));let ei=bt.front,gn=ct?bt.x:Math.max(.38,Math.min(.62,bt.x)),zt=ei?Math.min(.721,bt.y+bt.h*1.96+.025):Math.max(.24,bt.y-bt.h*.72-.024);L.classList.toggle("under",ei),L.style.left=gn*100+"%",L.style.top=zt*100+"%",L.style.setProperty("--tip","clamp(16px,calc(50% + "+(bt.x-gn)*100+"cqw),100% - 16px)"),L.style.setProperty("--speaker",Be[q]),L.style.opacity=ft?"0":"1"}function N(D,G){let le=new Image;le.decoding="async",le.onload=()=>{o[D]=le,O()},le.src=G}async function B(D){let G=await fetch("spin/turn"+D+".bin");if(!G.ok)throw Error("turn "+G.status);let le=await G.blob(),de=new DataView(await le.arrayBuffer());for(let pe=0;pe<de.byteLength;){let xe=de.getUint8(pe),Le=de.getUint32(pe+1,!0);if(pe+=5,xe>143||!Le||pe+Le>de.byteLength)throw Error("turn data");N(xe,URL.createObjectURL(le.slice(pe,pe+Le,"image/webp"))),pe+=Le}}async function V(){for(let D of[[0,4],[2,6],[1,3],[5,7]])await Promise.allSettled(D.map(B))}function re(D,G){let le=a(Math.round(G)),de=o[le];for(let xe=1;!de&&xe<=72;xe++)de=o[a(le-xe)]||o[a(le+xe)];if(!de)return!1;if(h.get(D)===de)return!0;D.width<996&&(D.width=D.height=D===$i?1100:1320);let pe=D.getContext("2d",{alpha:!1});return pe.imageSmoothingQuality="high",pe.drawImage(de,0,0,D.width,D.height),h.set(D,de),!0}let K=new Image;K.src="home.png";let ue=K.decode(),W=new WeakMap,ee,oe,me=!1,Ae=!1;function Ce(D){if(ee=D,E=0,g=v=null,D==="blue"&&!me){me=!0;for(let G of[134,0,72])N(G,"spin/f"+String(G).padStart(3,"0")+".webp");V()}D==="ice"&&!Ae&&(Ae=!0,ue.then(()=>mo(K)).then(G=>{oe=G,R()}).catch(G=>{console.error(G),Ae=!1,ee==="ice"&&Ce("blue")})),O()}function Ue(D,G){let le=D.parentElement,de=!!(g||v||E||A&&G!==0),pe=G*Math.PI/72,xe=!0;if(ee==="blue")W.delete(D),xe=re(D,G);else{h.delete(D);let Le=oe;xe=!!Le;let Oe=D===n?He?.cap??-1:-1,We=He?.shells.color(D===n?He.visitor:0)??"ice",Je=ee+"/"+G+"/"+de+"/"+Oe+"/"+We;xe&&W.get(D)!==Je&&(Le(D,pe,de,Oe,We),W.set(D,Je))}return D.hidden=!xe,le.classList.toggle("busy",!xe),D}let He=typeof ws=="function"?ws({detail:e,canvas:$i,large:n,room:St,stage:yt,reduced:vt,paint(){F=!0,O()},tap:D=>De(D,!0),hello:()=>Re(0,!0),turn(D){S+=D,F=!0,O()},snap(D,G,le){if(oe){let pe=document.createElement("canvas");oe(pe,0,!0,-1,He.shells.color(D)),le.getContext("2d").drawImage(pe,0,0,420,420)}else le.getContext("2d").drawImage(n,0,0,420,420);if(!_)return;let de=G.getContext("2d");G.width=212,G.height=183,_(x/1e3,0,-1,212,!1,10,{roomClock:c,...He.roomOptions(D)}),de.drawImage(X,0,0,212,183),F=!0},face(D,G=!1){if(G&&!vt){v={t:performance.now(),from:y,diff:D-y,ms:890},O();return}y=D,E=0,v=g=null,F=!0,O()}}):null;function R(){fl.forEach((D,G)=>D.setAttribute("aria-current",G===+!p)),yt.setAttribute("aria-label",d?"ピンクの猫。左右にドラッグして回転、タップであいさつ":p?"左右にドラッグして部屋を回転、キャラをタップでお話、余白をタップで端末へ":He?"左右にドラッグして回転、タップで端末を手に取る":"左右にドラッグして回転、タップで部屋へ"),yt.classList.toggle("open",p&&!A),(p||A)&&He?.shells.close(),He?.shells.enable(!p&&!A&&ee==="ice"&&!!oe),t.hidden=!!A,t.title=d?"部屋に戻る":p?"ピンクの猫を拡大":"端末を拡大",t.setAttribute("aria-label",t.title),t.classList.toggle("exit-cat",d),yt.classList.toggle("studio",d),d&&yt.removeAttribute("aria-description"),O()}function Y(D){A||e.open||!p||(d=D,u=0,E=0,v=g=null,F=!0,m=-1e4,history.replaceState(null,"",D?"#cat":"#room"),R(),vt||St.animate([{opacity:.2,scale:".965"},{opacity:1,scale:"1"}],{duration:275,easing:"ease-out"}))}function ne(D){d&&Y(!1),!(A||p===D)&&(he&&(Ze=!1,he.cancel()),p=D,E=0,v=g=null,history.replaceState(null,"",D?"#room":"#device"),A={t:performance.now(),angle:p?a(y+72)-72:-10},R())}fl.forEach((D,G)=>D.onclick=le=>{if(le.preventDefault(),He?.active){He.exit(()=>ne(!G));return}ne(!G)}),window.addEventListener("hashchange",()=>{if(location.hash==="#cat"){p=!0,Y(!0);return}if(location.hash==="#back"){d=!1,y=72,p=!1,A=null,R(),Te();return}e.open&&e.close(),ne(location.hash==="#room")});function Ee(){if(!He||p)return ne(!p);if(e.open||A)return;Fe(),he?.cancel(),Ze=!1;let D=a(y+72)-72;y=D,E=0,v=g=null,He.open(D),D&&!vt?v={t:performance.now(),from:D,diff:-D,ms:890}:y=0,O()}function Te(){p||A||e.open||(E=0,v=g=null,e.showModal(),Et(".turn").focus({preventScroll:!0}),O())}t.onclick=()=>p?Y(!d):He?Ee():Te(),Et(".close").onclick=()=>He?.active?He.exit():e.close(),e.onclose=()=>{He?.reset(),E=0,v=g=null,location.hash==="#back"&&history.replaceState(null,"","#device"),O()};function Fe(){clearTimeout(l),f&&(f=!1,F=!0,O())}for(let D of[yt,Et(".turn")])D.onpointerdown=G=>{if(!(He?.active||A||!G.isPrimary||G.button!==0)){if(D.setPointerCapture(G.pointerId),E=0,v=null,p&&!d&&!vt&&H[0]&&D===yt){let le=yt.getBoundingClientRect(),de=H[0];Math.hypot(((G.clientX-le.left)/le.width-de.x)/de.r,((G.clientY-le.top)/le.height-de.y-de.h*.62)/de.h)<1.09&&(l=setTimeout(()=>{!g||g.moved||g.id!==G.pointerId||(g.held=!0,f=!0,be(),Re(0,!1,"ごろごろ…気持ちいいにゃん"))},410))}g={id:G.pointerId,x:G.clientX,y:G.clientY,last:G.clientX,t:G.timeStamp,angle:p?(d?u:S)*72/Math.PI:y,moved:!1},O()}},D.onpointermove=G=>{if(!g||G.pointerId!==g.id||g.held)return;let le=G.clientX-g.x;if(Math.hypot(le,G.clientY-g.y)>6&&(g.moved=!0),!g.moved)return;let de=144/(Math.min(D.clientWidth,window.innerWidth)*.94);if(p){let pe=(g.angle+le*de)*Math.PI/72;d?u=pe:S=pe,F=!0}else y=g.angle+le*de;E=Math.max(-.25,Math.min(.25,.45*E+.55*(G.clientX-g.last)*de/Math.max(8,G.timeStamp-g.t))),g.last=G.clientX,g.t=G.timeStamp,O()},D.onpointerup=G=>{if(!g||g.id!==G.pointerId)return;let le=g;if(g=null,Fe(),!le.held){if(!le.moved&&D===yt){if(d){be();return}if(p&&De(G))return;Ee();return}(vt||G.timeStamp-le.t>85)&&(E=0),O()}},D.onlostpointercapture=D.onpointercancel=()=>{Fe(),g=null,O()},D.onkeydown=G=>{if(!He?.active){if(p&&!A){if(G.key==="ArrowLeft"||G.key==="ArrowRight"){G.preventDefault();let le=G.key==="ArrowLeft"?-.19:.19;v=null,d?u+=le:S+=le,F=!0,E=0,O()}else d&&G.key==="Escape"?Y(!1):!d&&/^[1-4]$/.test(G.key)&&Re(+G.key-1,!0);return}!p&&!A&&["ArrowLeft","ArrowRight"].includes(G.key)&&(G.preventDefault(),v=null,y+=G.key==="ArrowLeft"?-3:3,E=0,O())}};yt.onclick=D=>{D.detail===0&&(d?be():Ee())};function ve(D){I=0;let G=Math.min(42,Math.max(0,D-b));if(b=D,f&&(m=Math.max(m,x-590)),C&&!vt){let pe=Math.min(400,D-C);x+=pe;let xe=x-m;_&&!d&&!Ne()&&(c+=.001*pe*(1-s(xe/170)+s((xe-1420)/510)))}if(C=D,p&&!A){if(!g&&E){let pe=E*G*Math.PI/72;d?u+=pe:S+=pe,E*=Math.exp(-G*.0064),Math.abs(E)<.001&&(E=0)}Ie(D,!0),(E||v||!vt)&&O();return}let le=0,de=0;if(A){let pe=vt?1:i((D-A.t)/(p?1090:930)),xe=p?pe:1-pe;if(de=s(xe/.48),y=A.angle*(1-de),le=s((xe-.38)/.62),pe===1&&(A=null,R(),p)){Ie(D,!0);return}}else if(v){let pe=vt?1:i((D-v.t)/(v.ms??200+Math.abs(v.diff)*5.8));y=v.from+v.diff*s(pe),pe===1&&(v=null)}else!g&&!vt&&(y=a(y+E*G),E*=Math.exp(-G*.0054),Math.abs(E)<.001&&(E=0),e.open||(T+=G*.001));if(e.open){let pe=Ue(n,y);Ie(D,!1,pe)}else{let pe=Ue($i,y),xe=(13+1.25*Math.sin(T*1.3))*(1-de),Le=1.12/3,Oe=1+le*(1/(.95*736/852*Le)-1),We=.206/3,Je=.008*Math.sin(T*1.62)*(1-de),Qe=Je-We*Oe*le+.025*le/.95,Ge=s((le-.64)/.355);pe.style.transform="translate(-50%,"+100*Qe+"%) rotate("+xe+"deg) scale("+Oe+")",pe.style.opacity=1-Ge,r&&r(ee,y,xe,Je,1-s(le*3),D),(!r||document.body.dataset.finish==="f")&&(_a.style.opacity=(1-s(le*3))*(.9+.1*Math.sin(T*1.62)),_a.style.transform="scaleX("+(1-.37*Math.abs(Math.sin(y*Math.PI/72)))+")"),Ie(D,!1,pe,xe,Oe,Je,le),he?.frame(x,xe,Je,$i.hidden?0:1-s(le*3),H,D,y)}(A||v||E||!vt)&&O()}Ce("ice"),R(),location.hash==="#back"&&Te(),He&&location.hash==="#play"&&requestAnimationFrame(Ee)}Wc();ul();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
