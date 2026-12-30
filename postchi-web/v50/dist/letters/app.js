var _i=r=>r.getAttribute("aria-pressed")==="true",ls=()=>performance.now();function $c(r,e){let t=e.querySelector(".shop");if(t?.open)if(r.matches(".station button,.types button")){if(!_i(r))return()=>_i(r)&&"tab"}else if(r.matches(".accessory-tabs button")){if(r.tabIndex!==0)return()=>r.tabIndex===0&&"tab"}else if(r.matches(".pedestal")){let n=e.querySelector(r.dataset.kind?".more":"#detail");if(n.hidden)return()=>!n.hidden&&"tab"}else if(r.matches(".prev,.next,#left,#right")){let n=e.querySelector(r.matches(".prev,.next")?"#ref":"#model"),i=n.textContent;return()=>i!==n.textContent&&"tab"}else{if(r.matches("#turn"))return()=>"tab";if(r.matches("#close"))return()=>!t.open&&"off";if(r.matches("#back,.return")){let n=e.querySelector(".more:not([hidden]),#detail:not([hidden]):not(.returning)");if(n)return()=>(n.hidden||n.classList.contains("returning"))&&"tab"}}}function Jc(r,e){if(e.host?.hasAttribute("data-pp-shop"))return $c(r,e);if(r.matches(".pp-settings"))return()=>document.documentElement.classList.contains("pp-panel-open")&&"tab";if(r.matches("[data-nav]")){let n=r.closest("dialog");return()=>n.open?!r.isConnected&&"tab":"off"}if(r.matches(".pp-shop-key"))return()=>r.getAttribute("aria-expanded")==="true"&&"on";if(r.matches("#family [data-act]")){let n=r.dataset.act;if(["join","like","interested","visited"].includes(n)){let i=_i(r);return()=>(!r.isConnected||i!==_i(r))&&"tab"}if(["add","edit","delete"].includes(n))return()=>document.querySelector("dialog.sheet[open]")&&"tab"}if(r.matches("dialog.sheet [type=button]")){let n=r.closest("dialog");return()=>!n.open&&"tab"}if(r.matches(".bubble,[data-jump]")){let n=document.querySelector("#family nav [aria-pressed=true]");if(n)return()=>!_i(n)&&"tab"}if(r.matches(".device .close")&&!r.closest(".returning"))return()=>document.querySelector(".viewer.returning")&&"off";if(r.matches(".lcd-wallet button")){let n=r.closest(".lcd-wallet");return()=>n.hidden&&"menu"}}function wa(r){let e=new WeakMap,t=-1/0;function n(s){if(!s)return;let a=ls();if(a-t<58)return;let c=a-t<220?.47:.72;t=a,r(s,c)}function i(s){if(!s.isTrusted||s.type==="pointerup"&&!s.isPrimary)return;let a=s.composedPath()[0],c=a.closest?.("button");if(s.type==="pointerup"&&a.closest?.(".touch-room")){let h=document.querySelector(".lcd-menu"),o=h.classList.contains("shown");e.set(s,()=>o!==h.classList.contains("shown")&&"menu");return}if(!(!c||c.disabled)&&s.type==="click"){let h=Jc(c,c.getRootNode());h&&e.set(s,h)}}for(let s of["click","pointerup"])document.addEventListener(s,i,!0),document.addEventListener(s,a=>{let c=e.get(a);c&&n(c())});return document.addEventListener("keydown",s=>{if(!s.isTrusted||s.repeat||!["ArrowLeft","ArrowRight","Home","End"].includes(s.key))return;let a=s.composedPath()[0];if(a.matches?.(".accessory-tabs button")&&a.tabIndex===0){let c=ls();setTimeout(()=>{a.isConnected&&a.tabIndex!==0&&ls()-c<100&&n("tab")},0)}},!0),n}var Sa="./l02-GDURGLU2.wav";var Ji={select_down:[0,3216],select_up:[3216,3936],select_edge_down:[7152,3216],select_edge_up:[10368,3936],enter_down:[14304,3216],enter_up:[17520,5136],enter_edge_down:[22656,3216],enter_edge_up:[25872,5136],back_down:[31008,3216],back_up:[34224,4272],back_edge_down:[38496,3216],back_edge_up:[41712,4272],boot:[45984,27360],menu:[73344,3840],paper:[77184,14640],voice:[91824,20448],on:[112272,5760],off:[118032,5328],tab:[123360,3744]};var Ra="postchi.preview.effects.v1",Kc=["select","enter","back"],vn=!0,Pn=35;function el(){try{let r=JSON.parse(localStorage.getItem(Ra));typeof r?.enabled=="boolean"&&(vn=r.enabled),Number.isInteger(r?.volume)&&r.volume>=0&&r.volume<=100&&(Pn=r.volume)}catch{}}el();var rt,Ln,Si,us,Ia,Qi=0,Ea=!1,wi=null,Zn=null,Ta=-1,Aa=-1/0,Ha=-1/0,hs=new Map,er=new Set,ds=()=>window.AudioContext||window.webkitAudioContext,ti=()=>vn&&Pn>0&&!document.hidden;function Za(){us||Si||!vn||!ds()||(us=fetch(new URL(Sa,import.meta.url)).then(r=>r.ok?r.arrayBuffer():null).then(r=>{if(!r||r.byteLength!==44+2*(Ji.tab[0]+Ji.tab[1]))return;let e=new DataView(r);e.getUint32(0)!==1380533830||e.getUint32(8)!==1463899717||e.getUint32(36)!==1684108385||e.getUint32(24,!0)!==48e3||e.getUint16(20,!0)!==1||e.getUint16(22,!0)!==1||e.getUint16(34,!0)!==16||(Si=new DataView(r,44))}).catch(()=>{}))}function tl(r){if(!hs.has(r)){let[e,t]=Ji[r],n=rt.createBuffer(1,t,48e3),i=n.getChannelData(0);for(let s=0;s<t;s++)i[s]=Si.getInt16((e+s)*2,!0)/32768;hs.set(r,n)}return hs.get(r)}function ji(){if(!(!ti()||!ds()))try{if(!rt||rt.state==="closed"){let r=ds();rt=new r,Ln=rt.createGain(),Ln.gain.value=Pn/100,Ln.connect(rt.destination),rt.onstatechange=()=>{(rt.state==="interrupted"||rt.state==="closed")&&tr()}}rt.state!=="running"&&(Ia=rt.resume()?.catch(()=>{}))}catch{}}function Pa(r=!1){for(let e of er)try{let t=rt.currentTime;r||e.g.gain.setTargetAtTime(0,t,.002),e.s.stop(r?0:t+.011)}catch{}er.clear()}function tr(){Qi++,Zn=null,wi=null,Pa(!0)}function rn(r,e=1,t=0,n=!1){if(!ti()||!rt||!Ln)return!1;if(n||Qi++,!Si||rt.state!=="running"){let i=Qi,s=performance.now();return Promise.all([us,Ia]).then(()=>{i===Qi&&ti()&&Si&&rt.state==="running"&&performance.now()-s<160&&Ca(r,e,t,n)}).catch(()=>{}),!0}return Ca(r,e,t,n)}function Ca(r,e,t,n){try{let i=tl(r);n||Pa();let s=rt.createBufferSource(),a=rt.createGain(),c={s,g:a};return s.buffer=i,a.gain.value=e,s.connect(a),a.connect(Ln),s.onended=()=>{er.delete(c),s.disconnect(),a.disconnect()},s.start(rt.currentTime+t),er.add(c),!0}catch{return!1}}var Ki,Fe={ui(r,e="tab"){r.isTrusted&&Ki?.(e)},get enabled(){return vn},get volume(){return Pn},configure(r,e){vn=r,Pn=Math.max(0,Math.min(100,Math.round(e)||0));try{localStorage.setItem(Ra,JSON.stringify({enabled:vn,volume:Pn}))}catch{}ti()||tr();try{Ln&&Ln.gain.setTargetAtTime(vn?Pn/100:0,rt.currentTime,.005),vn&&(Za(),ji())}catch{}},begin(r,e,t){if(!ti())return;ji();let n=performance.now(),i=r===Ta&&n-Aa<240?.63:1;Aa=n,Ta=r;let s=Kc[r]+(Math.hypot(e,t)>.6?"_edge":""),a=rn(s+"_down",i);wi={key:s,scale:i,started:a,time:rt?.currentTime||0}},end(r,e){let t=wi;if(wi=null,!r||!t)return;ji();let n=(rt?.currentTime||0)-t.time,i=t.started?Math.max(0,(e?.027:.096)-n):0;rn(t.key+"_up",t.scale,i,t.started&&n<.067)},cancel(){wi=null},menu(){rn("menu")},toggle(r){rn(r?"on":"off")},paper(){rn("paper")},hello(){let r=performance.now();r-Ha>=2200&&rn("voice",.76,.205,!0)&&(Ha=r)}};function La(){try{Za()}catch{}let r=c=>{c.isTrusted&&!c.repeat&&(c.type!=="pointerup"||c.isPrimary)&&ji()};for(let c of["pointerup","touchend","keydown","click"])document.addEventListener(c,r,{capture:!0,passive:!0});Ki=wa(rn);let e=new WeakSet,t=new WeakMap,n=document.querySelectorAll("header .switch a"),i=()=>document.querySelector("dialog.device.playing[open]");for(let c of["click","pointerup"])document.addEventListener(c,h=>{if(!h.isTrusted||!ti()||!h.target.closest)return;let o=h.target.closest("header .switch a");o&&c==="click"?Zn=o.getAttribute("aria-current")==="true"?null:{a:o,at:performance.now()}:h.target.closest('#family nav button[aria-pressed="false"]')&&c==="click"?e.add(h):c==="click"&&h.target.closest(".inspect")&&document.querySelector(".stage.open")?t.set(h,location.hash):h.target.closest(".inspect,.stage")&&!i()&&e.add(h)},!0),document.addEventListener(c,h=>{if(t.has(h)&&t.get(h)!==location.hash&&Ki(location.hash==="#cat"?"on":"off"),!e.has(h))return;let o=h.target.closest("#family nav button");if(o){o.getAttribute("aria-pressed")==="true"&&rn("tab");return}i()&&(Ea?Ki("on"):Ea=rn("boot"))});let s=new MutationObserver(()=>{!Zn||Zn.a.getAttribute("aria-current")!=="true"||(performance.now()-Zn.at<1800&&Fe.toggle(Zn.a.hash==="#room"),Zn=null)});n.forEach(c=>s.observe(c,{attributes:!0,attributeFilter:["aria-current"]}));function a(){tr();try{rt?.suspend()?.catch(()=>{})}catch{}}document.addEventListener("visibilitychange",()=>{document.hidden&&a()}),window.addEventListener("pagehide",a),window.addEventListener("blur",tr)}var Da=`/* Inherit the original wallet's grid, ink, header, rhythm and back control. */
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
`;var il={mail:["M0 3h17v1H0ZM0 4h1v1H0ZM16 4h1v1H16ZM0 5h3v1H0ZM14 5h3v1H14ZM0 6h4v1H0ZM13 6h4v1H13ZM0 7h1v1H0ZM3 7h3v1H3ZM11 7h3v1H11ZM16 7h1v1H16ZM0 8h1v1H0ZM4 8h3v1H4ZM10 8h3v1H10ZM16 8h1v1H16ZM0 9h1v1H0ZM6 9h2v1H6ZM9 9h2v1H9ZM16 9h1v1H16ZM0 10h1v1H0ZM7 10h3v1H7ZM16 10h1v1H16ZM0 11h1v1H0ZM8 11h1v1H8ZM16 11h1v1H16ZM0 12h1v1H0ZM16 12h1v1H16ZM0 13h1v1H0ZM16 13h1v1H16ZM0 14h17v1H0Z","M0 3h17v1H0ZM0 4h17v1H0ZM0 5h1v1H0ZM3 5h11v1H3ZM16 5h1v1H16ZM0 6h1v1H0ZM4 6h9v1H4ZM16 6h1v1H16ZM0 7h3v1H0ZM6 7h5v1H6ZM14 7h3v1H14ZM0 8h4v1H0ZM7 8h3v1H7ZM13 8h4v1H13ZM0 9h6v1H0ZM8 9h1v1H8ZM11 9h6v1H11ZM0 10h7v1H0ZM10 10h7v1H10ZM0 11h8v1H0ZM9 11h8v1H9ZM0 12h17v1H0ZM0 13h17v1H0ZM0 14h17v1H0Z"],book:["M0 2h5v1H0ZM12 2h5v1H12ZM0 3h1v1H0ZM5 3h3v1H5ZM9 3h3v1H9ZM16 3h1v1H16ZM0 4h1v1H0ZM8 4h1v1H8ZM16 4h1v1H16ZM0 5h1v1H0ZM8 5h1v1H8ZM16 5h1v1H16ZM0 6h1v1H0ZM8 6h1v1H8ZM16 6h1v1H16ZM0 7h1v1H0ZM8 7h1v1H8ZM16 7h1v1H16ZM0 8h1v1H0ZM8 8h1v1H8ZM16 8h1v1H16ZM0 9h1v1H0ZM8 9h1v1H8ZM16 9h1v1H16ZM0 10h1v1H0ZM8 10h1v1H8ZM16 10h1v1H16ZM0 11h1v1H0ZM8 11h1v1H8ZM16 11h1v1H16ZM0 12h1v1H0ZM8 12h1v1H8ZM16 12h1v1H16ZM0 13h5v1H0ZM8 13h1v1H8ZM12 13h5v1H12ZM5 14h7v1H5ZM8 15h1v1H8Z","M0 2h5v1H0ZM12 2h5v1H12ZM0 3h8v1H0ZM9 3h8v1H9ZM0 4h8v1H0ZM9 4h8v1H9ZM0 5h8v1H0ZM9 5h8v1H9ZM0 6h8v1H0ZM9 6h8v1H9ZM0 7h8v1H0ZM9 7h8v1H9ZM0 8h8v1H0ZM9 8h8v1H9ZM0 9h8v1H0ZM9 9h8v1H9ZM0 10h8v1H0ZM9 10h8v1H9ZM0 11h8v1H0ZM9 11h8v1H9ZM0 12h8v1H0ZM9 12h8v1H9ZM0 13h8v1H0ZM9 13h8v1H9ZM5 14h7v1H5ZM8 15h1v1H8Z"],heart:["M2 2h4v1H2ZM11 2h4v1H11ZM1 3h1v1H1ZM5 3h2v1H5ZM10 3h2v1H10ZM15 3h1v1H15ZM0 4h1v1H0ZM6 4h2v1H6ZM9 4h2v1H9ZM16 4h1v1H16ZM0 5h1v1H0ZM7 5h3v1H7ZM16 5h1v1H16ZM0 6h1v1H0ZM8 6h1v1H8ZM16 6h1v1H16ZM0 7h2v1H0ZM15 7h2v1H15ZM1 8h2v1H1ZM14 8h2v1H14ZM2 9h2v1H2ZM13 9h2v1H13ZM3 10h2v1H3ZM12 10h2v1H12ZM4 11h2v1H4ZM11 11h2v1H11ZM5 12h2v1H5ZM10 12h2v1H10ZM6 13h2v1H6ZM9 13h2v1H9ZM7 14h3v1H7ZM8 15h1v1H8Z","M2 2h4v1H2ZM11 2h4v1H11ZM1 3h6v1H1ZM10 3h6v1H10ZM0 4h8v1H0ZM9 4h8v1H9ZM0 5h17v1H0ZM0 6h17v1H0ZM0 7h17v1H0ZM1 8h15v1H1ZM2 9h13v1H2ZM3 10h11v1H3ZM4 11h9v1H4ZM5 12h7v1H5ZM6 13h5v1H6ZM7 14h3v1H7ZM8 15h1v1H8Z"],people:["M2 0h1v1H2ZM14 0h1v1H14ZM1 1h1v1H1ZM15 1h1v1H15ZM0 2h1v1H0ZM4 2h1v1H4ZM12 2h1v1H12ZM16 2h1v1H16ZM0 3h1v1H0ZM3 3h1v1H3ZM7 3h3v1H7ZM13 3h1v1H13ZM16 3h1v1H16ZM0 4h1v1H0ZM3 4h1v1H3ZM6 4h2v1H6ZM9 4h2v1H9ZM13 4h1v1H13ZM16 4h1v1H16ZM0 5h1v1H0ZM3 5h1v1H3ZM6 5h2v1H6ZM9 5h2v1H9ZM13 5h1v1H13ZM16 5h1v1H16ZM0 6h1v1H0ZM3 6h1v1H3ZM7 6h3v1H7ZM13 6h1v1H13ZM16 6h1v1H16ZM0 7h1v1H0ZM4 7h1v1H4ZM8 7h1v1H8ZM12 7h1v1H12ZM16 7h1v1H16ZM1 8h1v1H1ZM8 8h1v1H8ZM15 8h1v1H15ZM2 9h1v1H2ZM7 9h3v1H7ZM14 9h1v1H14ZM7 10h3v1H7ZM6 11h1v1H6ZM10 11h1v1H10ZM6 12h1v1H6ZM10 12h1v1H10ZM5 13h7v1H5ZM5 14h1v1H5ZM11 14h1v1H11ZM5 15h1v1H5ZM11 15h1v1H11ZM4 16h2v1H4ZM11 16h2v1H11Z","M2 0h2v1H2ZM13 0h2v1H13ZM1 1h2v1H1ZM14 1h2v1H14ZM0 2h2v1H0ZM4 2h2v1H4ZM11 2h2v1H11ZM15 2h2v1H15ZM0 3h2v1H0ZM3 3h2v1H3ZM7 3h3v1H7ZM12 3h2v1H12ZM15 3h2v1H15ZM0 4h2v1H0ZM3 4h2v1H3ZM6 4h5v1H6ZM12 4h2v1H12ZM15 4h2v1H15ZM0 5h2v1H0ZM3 5h2v1H3ZM6 5h5v1H6ZM12 5h2v1H12ZM15 5h2v1H15ZM0 6h2v1H0ZM3 6h2v1H3ZM7 6h3v1H7ZM12 6h2v1H12ZM15 6h2v1H15ZM0 7h2v1H0ZM4 7h2v1H4ZM8 7h1v1H8ZM11 7h2v1H11ZM15 7h2v1H15ZM1 8h2v1H1ZM8 8h1v1H8ZM14 8h2v1H14ZM2 9h2v1H2ZM7 9h3v1H7ZM13 9h2v1H13ZM7 10h3v1H7ZM6 11h5v1H6ZM6 12h5v1H6ZM5 13h7v1H5ZM5 14h7v1H5ZM5 15h7v1H5ZM4 16h9v1H4Z"],wallet:["M2 2h12v1H2ZM1 3h1v1H1ZM13 3h1v1H13ZM1 4h1v1H1ZM13 4h1v1H13ZM0 5h16v1H0ZM0 6h1v1H0ZM15 6h1v1H15ZM0 7h1v1H0ZM15 7h1v1H15ZM0 8h1v1H0ZM10 8h7v1H10ZM0 9h1v1H0ZM10 9h1v1H10ZM12 9h2v1H12ZM16 9h1v1H16ZM0 10h1v1H0ZM10 10h1v1H10ZM12 10h2v1H12ZM16 10h1v1H16ZM0 11h1v1H0ZM10 11h7v1H10ZM0 12h1v1H0ZM15 12h1v1H15ZM0 13h1v1H0ZM15 13h1v1H15ZM0 14h16v1H0Z","M2 2h12v1H2ZM1 3h1v1H1ZM13 3h1v1H13ZM1 4h1v1H1ZM13 4h1v1H13ZM0 5h16v1H0ZM0 6h16v1H0ZM0 7h16v1H0ZM0 8h10v1H0ZM16 8h1v1H16ZM0 9h10v1H0ZM12 9h2v1H12ZM16 9h1v1H16ZM0 10h10v1H0ZM12 10h2v1H12ZM16 10h1v1H16ZM0 11h10v1H0ZM16 11h1v1H16ZM0 12h16v1H0ZM0 13h16v1H0ZM0 14h16v1H0Z"]};function nr(r){let[e,t]=il[r];return'<svg aria-hidden="true" viewBox="0 0 17 17" shape-rendering="crispEdges"><path d="'+e+'"/><path d="'+t+'"/></svg>'}var ka=`.playing .turn:has(.lcd-face:not([hidden])) .voice{visibility:hidden}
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
`;var sl={0:[14,17,17,17,17,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,2,4,8,31],3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[6,8,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,2,12],",":[0,0,0,0,0,0,8,16],p:[0,0,30,17,17,30,16,16],t:[0,8,30,8,8,9,6]};function ir(r){let e=0,t="";for(let n of r)sl[n].forEach((i,s)=>{for(let a=0;a<5;a++)i&16>>a&&(t+="M"+(e+a)+" "+s+"h.94v.94h-.94Z")}),e+=n===","?3:6;return'<svg aria-hidden="true" viewBox="0 0 '+(e-1)+' 8" style="width:'+(e-1)+'em"><path d="'+t+'"/></svg>'}function Na(r,e,t,n){let i=document.createElement("style");i.textContent=ka,document.head.append(i);let s=document.createElement("div");s.hidden=!0,s.className="lcd-wallet lcd-face",r.append(s);let a;function c(){s.hidden||(a(),a=null,s.hidden=!0,s.replaceChildren())}function h(){if(!s.hidden)return;s.innerHTML='<div class="purse">'+t("wallet")+'<strong>おさいふ</strong></div><div class="amount" role="status"></div><button type="button" aria-label="メニューに戻る">'+t("back")+"もどる</button>";let o=s.querySelector(".amount"),l=s.querySelector("button");l.onclick=n,s.hidden=!1,a=e(f=>{let d=f.toLocaleString("ja-JP");o.innerHTML=ir(d)+ir("pt")+"<span>"+d+" pt</span>"})}return{open:h,close:c,get visible(){return!s.hidden}}}var Dn={};var al=[{id:1,name:"モコ",view:!0,finish:"cherry"},{id:2,name:"ルナ",invited:!0},{id:3,name:"ソラ",view:!0,finish:"stars"},{id:0,name:"Nebula",owner:!0}],Ei=r=>r?.id===0?r.owner===!0:r?.view===!0,kn=al.filter(Ei),rr=r=>kn.find(e=>e.id===r)?.finish;var fs=()=>kn.filter(r=>r.id&&!r.owner&&!r.invited&&Ei(r)),Ua={mail:()=>[{name:"手紙を書く"}],heart:()=>[{name:"撫でる"}],book:()=>[2026,2027].map(r=>({year:r,name:r+"年"})),people:fs};function Fa({panel:r,pixel:e,body:t,back:n,proceed:i}){let s=document.createElement("style");s.textContent=Da,document.head.append(s);let a=document.createElement("section");a.className="lcd-picker lcd-face",a.hidden=!0,r.append(a);let c,h,o,l,f;function d(){f=l=h=null,a.hidden=!0,a.replaceChildren()}function u(_){!h||f||h.length<2||(o=(o+h.length+_)%h.length,m())}function m(){let _=h[o];l.setAttribute("aria-label",_.name),_.year?l.innerHTML='<span class="lcd-year">'+ir(String(_.year))+"</span><span>年</span>":l.textContent=_.name,a.querySelector(".lcd-position").textContent=_.name+"　"+(o+1)+" / "+h.length}function p(){if(a.hidden||f)return;if(c==="heart"||c==="mail"){i();return}let _=h[o],g=Dn[c];if(typeof g!="function"||c==="people"&&!fs().some(y=>y.id===_.id)){n();return}let w=()=>{if(!(f!==w||a.hidden)){if(f=null,c==="people"&&!fs().some(y=>y.id===_.id)){n();return}l.focus({preventScroll:!0})}};f=w;let H=c==="people"?{demoId:_.id}:{year:_.year};try{g({...H,panel:r,restore:w})}catch(y){throw w(),y}}function x([_,g],w){if(!Ua[_]||(_==="book"||_==="people")&&typeof Dn[_]!="function")return!1;if(c=_,h=Ua[c](),!h.length||(o=w===void 0?0:h.findIndex(M=>(M.year??M.id)===w),o<0))return n(),!0;a.dataset.key=c,a.innerHTML='<div class="purse">'+(c==="people"?nr(c):e(c))+"<strong>"+g+'</strong></div><div class="lcd-options" role="group"></div><button type="button" class="lcd-back" aria-label="メニューに戻る">'+e("back")+'もどる</button><span class="lcd-position" role="status"></span>';let H=a.querySelector(".lcd-options");H.setAttribute("aria-label",g);let y=M=>b=>{a.hidden||f||(b.isTrusted&&Fe.menu(),M())};function T(M,b,E,S){let I=document.createElement("button");return I.type="button",I.className=b,I.setAttribute("aria-label",M),I.onclick=y(E),S&&(I.innerHTML=e(S)),H.append(I),I}return h.length>1&&T("前の候補","lcd-step",()=>u(-1),"back"),l=T(g,"lcd-action",p),h.length>1&&T("次の候補","lcd-step",()=>u(1),"next"),a.querySelector(".lcd-back").onclick=y(n),m(),a.hidden=!1,(w===void 0?t:l).focus({preventScroll:!0}),!0}function v(_){f||(_===2?n():_===0?u(1):p())}return{open:x,close:d,action:v,get visible(){return!a.hidden}}}var ol={cherry:{floor:[15758455,16767682,16773033],wall:[16772571,15230325,13783127],seat:[3771269,5356462,9498066,16730723],desk:[15306357,16762772,16773862],plant:[2918523,5817750,9098358],shelf:[13524312,16749941]},stars:{floor:[2703240,7445462,9418980],wall:[4675493,5203394,8693225],seat:[12741938,16095303,16762466,4615353],desk:[3692186,6863055,11924474],plant:[3166904,5735647,7260904],shelf:[3163011,6729161]}};function Oa({tile:r,left:e,right:t,shelf:n,couch:i,desk:s,plant:a,group:c,ball:h,tube:o,box:l}){let f=[];function d(v,_,g){v.traverse(({form:w})=>{if(!w)return;let H=g.indexOf(w.col);H>=0&&f.push({form:w,slot:_,index:H,original:w.col})})}d(r,"floor",[16351941,16750278,16756441]);for(let v of[e,t])d(v,"wall",[16767981,15434689,14385595,16760031,14189765,16754644]);d(n,"shelf",[13588376,16755924]),d(i,"seat",[15160727,16082590,16746676,16772538,16744624,16751300,13587357]),d(s,"desk",[14844866,16755418,16767983,15699649,16758486]),d(a,"plant",[11573990,9476325,9073100]);let u=c(n,-.27,2.07,0);for(let v of[-1,1])h(u,v*.17,.15,0,.17,.16,.17,15216200,.64),o(u,[[v*.17,.27,0],[v*.13,.46,0],[0,.62,0]],.024,2386262);h(u,.16,.58,0,.19,.075,.044,3250529).rotation.z=-.3;let m=c(n,-.25,2.07,0);for(let v of[-1,1])l(m,.13*v,.18,0,.056,.42,.06,16760667).rotation.z=.65*v;let p=c(m,0,.48,0);p.rotation.z=-.46,l(p,0,0,0,.83,.23,.24,16770477,.08),l(p,-.39,0,0,.16,.31,.31,2640531,.07),l(p,.48,0,0,.2,.13,.14,4215450,.04);let x=c(e,-.06,2.66,.16);for(let v=0;v<4;v++)l(x,0,0,0,.49,.065,.065,16764239,.025).rotation.z=v*Math.PI/4;return v=>{let _=ol[v];u.visible=v==="cherry",m.visible=x.visible=v==="stars";for(let{form:g,slot:w,index:H,original:y}of f){let T=_?.[w];g.base=T?T[H%T.length]:y}}}var ni={mail:{16:"M0 2h16v1H0ZM0 3h16v1H0ZM0 4h4v1H0ZM12 4h4v1H12ZM0 5h6v1H0ZM10 5h6v1H10ZM0 6h2v1H0ZM3 6h4v1H3ZM9 6h4v1H9ZM14 6h2v1H14ZM0 7h2v1H0ZM5 7h6v1H5ZM14 7h2v1H14ZM0 8h2v1H0ZM6 8h4v1H6ZM14 8h2v1H14ZM0 9h2v1H0ZM14 9h2v1H14ZM0 10h2v1H0ZM14 10h2v1H14ZM0 11h2v1H0ZM14 11h2v1H14ZM0 12h16v1H0ZM0 13h16v1H0Z",24:"M2 4h20v1H2ZM1 5h22v1H1ZM1 6h5v1H1ZM18 6h5v1H18ZM1 7h2v1H1ZM4 7h3v1H4ZM17 7h3v1H17ZM21 7h2v1H21ZM1 8h2v1H1ZM5 8h4v1H5ZM15 8h4v1H15ZM21 8h2v1H21ZM1 9h2v1H1ZM6 9h4v1H6ZM14 9h4v1H14ZM21 9h2v1H21ZM1 10h2v1H1ZM8 10h3v1H8ZM13 10h3v1H13ZM21 10h2v1H21ZM1 11h2v1H1ZM9 11h6v1H9ZM21 11h2v1H21ZM1 12h2v1H1ZM10 12h4v1H10ZM21 12h2v1H21ZM1 13h2v1H1ZM21 13h2v1H21ZM1 14h2v1H1ZM21 14h2v1H21ZM1 15h2v1H1ZM21 15h2v1H21ZM1 16h2v1H1ZM21 16h2v1H21ZM1 17h2v1H1ZM21 17h2v1H21ZM1 18h22v1H1ZM2 19h20v1H2Z",name:"お手紙",line:"M2 4H22V20H2ZM2 5L12 13 22 5"},home:{16:"M6 1h4v1H6ZM5 2h6v1H5ZM4 3h3v1H4ZM9 3h3v1H9ZM3 4h3v1H3ZM10 4h3v1H10ZM2 5h3v1H2ZM11 5h3v1H11ZM1 6h3v1H1ZM12 6h3v1H12ZM0 7h4v1H0ZM12 7h4v1H12ZM0 8h4v1H0ZM12 8h4v1H12ZM2 9h2v1H2ZM6 9h4v1H6ZM12 9h2v1H12ZM2 10h2v1H2ZM6 10h4v1H6ZM12 10h2v1H12ZM2 11h2v1H2ZM6 11h4v1H6ZM12 11h2v1H12ZM2 12h2v1H2ZM6 12h4v1H6ZM12 12h2v1H12ZM2 13h12v1H2ZM2 14h12v1H2Z",24:"M10 2h4v1H10ZM9 3h6v1H9ZM8 4h3v1H8ZM13 4h3v1H13ZM7 5h3v1H7ZM14 5h3v1H14ZM5 6h4v1H5ZM15 6h4v1H15ZM4 7h4v1H4ZM16 7h4v1H16ZM3 8h3v1H3ZM18 8h3v1H18ZM2 9h4v1H2ZM18 9h4v1H18ZM1 10h5v1H1ZM18 10h5v1H18ZM1 11h2v1H1ZM4 11h2v1H4ZM18 11h2v1H18ZM21 11h2v1H21ZM4 12h2v1H4ZM18 12h2v1H18ZM4 13h2v1H4ZM9 13h6v1H9ZM18 13h2v1H18ZM4 14h2v1H4ZM9 14h6v1H9ZM18 14h2v1H18ZM4 15h2v1H4ZM9 15h2v1H9ZM13 15h2v1H13ZM18 15h2v1H18ZM4 16h2v1H4ZM9 16h2v1H9ZM13 16h2v1H13ZM18 16h2v1H18ZM4 17h2v1H4ZM9 17h2v1H9ZM13 17h2v1H13ZM18 17h2v1H18ZM4 18h2v1H4ZM9 18h2v1H9ZM13 18h2v1H13ZM18 18h2v1H18ZM4 19h2v1H4ZM9 19h2v1H9ZM13 19h2v1H13ZM18 19h2v1H18ZM4 20h7v1H4ZM13 20h7v1H13ZM4 21h7v1H4ZM13 21h7v1H13Z",name:"ホーム",line:"M3 10 11 3q1-1 2 0l8 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM9 21v-8h6v8"},date:{16:"M3 0h2v1H3ZM11 0h2v1H11ZM3 1h2v1H3ZM11 1h2v1H11ZM1 2h14v1H1ZM0 3h16v1H0ZM0 4h2v1H0ZM3 4h2v1H3ZM11 4h2v1H11ZM14 4h2v1H14ZM0 5h2v1H0ZM14 5h2v1H14ZM0 6h16v1H0ZM0 7h16v1H0ZM0 8h2v1H0ZM14 8h2v1H14ZM0 9h2v1H0ZM14 9h2v1H14ZM0 10h2v1H0ZM3 10h2v1H3ZM7 10h2v1H7ZM11 10h2v1H11ZM14 10h2v1H14ZM0 11h2v1H0ZM3 11h2v1H3ZM7 11h2v1H7ZM11 11h2v1H11ZM14 11h2v1H14ZM0 12h2v1H0ZM14 12h2v1H14ZM0 13h2v1H0ZM14 13h2v1H14ZM0 14h16v1H0ZM1 15h14v1H1Z",24:"M6 1h2v1H6ZM16 1h2v1H16ZM6 2h2v1H6ZM16 2h2v1H16ZM6 3h2v1H6ZM16 3h2v1H16ZM3 4h18v1H3ZM2 5h20v1H2ZM2 6h2v1H2ZM6 6h2v1H6ZM16 6h2v1H16ZM20 6h2v1H20ZM2 7h2v1H2ZM6 7h2v1H6ZM16 7h2v1H16ZM20 7h2v1H20ZM2 8h2v1H2ZM20 8h2v1H20ZM2 9h20v1H2ZM2 10h20v1H2ZM2 11h2v1H2ZM20 11h2v1H20ZM2 12h2v1H2ZM6 12h2v1H6ZM10 12h2v1H10ZM14 12h2v1H14ZM20 12h2v1H20ZM2 13h2v1H2ZM6 13h2v1H6ZM10 13h2v1H10ZM14 13h2v1H14ZM20 13h2v1H20ZM2 14h2v1H2ZM20 14h2v1H20ZM2 15h2v1H2ZM20 15h2v1H20ZM2 16h2v1H2ZM6 16h2v1H6ZM10 16h2v1H10ZM14 16h2v1H14ZM20 16h2v1H20ZM2 17h2v1H2ZM6 17h2v1H6ZM10 17h2v1H10ZM14 17h2v1H14ZM20 17h2v1H20ZM2 18h2v1H2ZM20 18h2v1H20ZM2 19h2v1H2ZM20 19h2v1H20ZM2 20h20v1H2ZM3 21h18v1H3Z",name:"イベント",line:"M5 4h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM8 2v4m8-4v4M3 10h18M8 14h.01m4 0h.01m4 0h.01M8 18h.01m4 0h.01m4 0h.01"},heart:{16:"M2 2h5v1H2ZM9 2h5v1H9ZM1 3h14v1H1ZM0 4h3v1H0ZM6 4h4v1H6ZM13 4h3v1H13ZM0 5h2v1H0ZM7 5h2v1H7ZM14 5h2v1H14ZM0 6h2v1H0ZM14 6h2v1H14ZM0 7h2v1H0ZM14 7h2v1H14ZM0 8h3v1H0ZM13 8h3v1H13ZM1 9h3v1H1ZM12 9h3v1H12ZM2 10h3v1H2ZM11 10h3v1H11ZM3 11h3v1H3ZM10 11h3v1H10ZM4 12h3v1H4ZM9 12h3v1H9ZM5 13h6v1H5ZM6 14h4v1H6ZM7 15h2v1H7Z",24:"M4 3h6v1H4ZM14 3h6v1H14ZM3 4h8v1H3ZM13 4h8v1H13ZM2 5h3v1H2ZM9 5h6v1H9ZM19 5h3v1H19ZM1 6h3v1H1ZM10 6h4v1H10ZM20 6h3v1H20ZM1 7h2v1H1ZM11 7h2v1H11ZM21 7h2v1H21ZM1 8h2v1H1ZM21 8h2v1H21ZM1 9h2v1H1ZM21 9h2v1H21ZM1 10h2v1H1ZM21 10h2v1H21ZM1 11h3v1H1ZM20 11h3v1H20ZM2 12h3v1H2ZM19 12h3v1H19ZM3 13h3v1H3ZM18 13h3v1H18ZM4 14h3v1H4ZM17 14h3v1H17ZM5 15h3v1H5ZM16 15h3v1H16ZM6 16h3v1H6ZM15 16h3v1H15ZM7 17h3v1H7ZM14 17h3v1H14ZM8 18h3v1H8ZM13 18h3v1H13ZM9 19h6v1H9ZM10 20h4v1H10ZM11 21h2v1H11Z",name:"ハート",line:"M12 21 3 12C-2 6 6 -1 12 6 18 -1 26 6 21 12Z"},like:{16:"M2 2h5v1H2ZM9 2h5v1H9ZM1 3h14v1H1ZM0 4h16v1H0ZM0 5h16v1H0ZM0 6h16v1H0ZM0 7h16v1H0ZM0 8h16v1H0ZM1 9h14v1H1ZM2 10h12v1H2ZM3 11h10v1H3ZM4 12h8v1H4ZM5 13h6v1H5ZM6 14h4v1H6ZM7 15h2v1H7Z",24:"M4 3h6v1H4ZM14 3h6v1H14ZM3 4h8v1H3ZM13 4h8v1H13ZM2 5h20v1H2ZM1 6h22v1H1ZM1 7h22v1H1ZM1 8h22v1H1ZM1 9h22v1H1ZM1 10h22v1H1ZM1 11h22v1H1ZM2 12h20v1H2ZM3 13h18v1H3ZM4 14h16v1H4ZM5 15h14v1H5ZM6 16h12v1H6ZM7 17h10v1H7ZM8 18h8v1H8ZM9 19h6v1H9ZM10 20h4v1H10ZM11 21h2v1H11Z",name:"ハート済み",line:"M12 21 3 12C-2 6 6 -1 12 6 18 -1 26 6 21 12Z"},device:{16:"M11 0h2v1H11ZM10 1h3v1H10ZM9 2h3v1H9ZM5 3h6v1H5ZM4 4h8v1H4ZM3 5h3v1H3ZM10 5h3v1H10ZM2 6h3v1H2ZM11 6h3v1H11ZM2 7h2v1H2ZM5 7h6v1H5ZM12 7h2v1H12ZM2 8h2v1H2ZM5 8h6v1H5ZM12 8h3v1H12ZM1 9h3v1H1ZM5 9h6v1H5ZM13 9h2v1H13ZM1 10h2v1H1ZM13 10h2v1H13ZM1 11h2v1H1ZM13 11h2v1H13ZM1 12h2v1H1ZM5 12h1v1H5ZM7 12h1v1H7ZM9 12h1v1H9ZM13 12h2v1H13ZM1 13h3v1H1ZM12 13h3v1H12ZM2 14h12v1H2ZM3 15h10v1H3Z",24:"M15 0h3v1H15ZM15 1h3v1H15ZM14 2h4v1H14ZM13 3h3v1H13ZM8 4h8v1H8ZM7 5h10v1H7ZM6 6h3v1H6ZM15 6h3v1H15ZM5 7h3v1H5ZM16 7h3v1H16ZM4 8h3v1H4ZM17 8h3v1H17ZM4 9h2v1H4ZM7 9h10v1H7ZM18 9h2v1H18ZM3 10h3v1H3ZM7 10h10v1H7ZM18 10h3v1H18ZM3 11h2v1H3ZM7 11h2v1H7ZM15 11h2v1H15ZM19 11h2v1H19ZM3 12h2v1H3ZM7 12h2v1H7ZM15 12h2v1H15ZM19 12h2v1H19ZM2 13h3v1H2ZM7 13h2v1H7ZM15 13h2v1H15ZM19 13h3v1H19ZM2 14h2v1H2ZM7 14h10v1H7ZM20 14h2v1H20ZM2 15h2v1H2ZM7 15h10v1H7ZM20 15h2v1H20ZM2 16h2v1H2ZM20 16h2v1H20ZM2 17h2v1H2ZM7 17h2v1H7ZM11 17h2v1H11ZM15 17h2v1H15ZM20 17h2v1H20ZM2 18h3v1H2ZM7 18h2v1H7ZM11 18h2v1H11ZM15 18h2v1H15ZM19 18h3v1H19ZM3 19h3v1H3ZM18 19h3v1H18ZM4 20h3v1H4ZM17 20h3v1H17ZM5 21h14v1H5ZM6 22h12v1H6Z",name:"端末",line:"M12 4C7 4 3 12 4 17c1 7 15 7 16 0 1-5-3-13-8-13Zm1 0 2-2 M8 9h8v6H8Z M9 18h.1m3 0h.1m3 0h.1"},room:{16:"M7 0h2v1H7ZM5 1h6v1H5ZM3 2h10v1H3ZM1 3h5v1H1ZM10 3h5v1H10ZM0 4h4v1H0ZM12 4h4v1H12ZM0 5h4v1H0ZM12 5h4v1H12ZM0 6h6v1H0ZM10 6h6v1H10ZM0 7h2v1H0ZM3 7h10v1H3ZM14 7h2v1H14ZM0 8h2v1H0ZM5 8h6v1H5ZM14 8h2v1H14ZM0 9h2v1H0ZM7 9h2v1H7ZM14 9h2v1H14ZM0 10h2v1H0ZM7 10h2v1H7ZM14 10h2v1H14ZM0 11h4v1H0ZM7 11h2v1H7ZM12 11h4v1H12ZM1 12h5v1H1ZM7 12h2v1H7ZM10 12h5v1H10ZM3 13h10v1H3ZM5 14h6v1H5ZM7 15h2v1H7Z",24:"M11 1h2v1H11ZM9 2h6v1H9ZM7 3h10v1H7ZM5 4h5v1H5ZM11 4h2v1H11ZM14 4h5v1H14ZM3 5h5v1H3ZM11 5h2v1H11ZM16 5h5v1H16ZM1 6h5v1H1ZM11 6h2v1H11ZM18 6h5v1H18ZM1 7h4v1H1ZM19 7h4v1H19ZM1 8h6v1H1ZM17 8h6v1H17ZM1 9h2v1H1ZM4 9h5v1H4ZM15 9h5v1H15ZM21 9h2v1H21ZM1 10h2v1H1ZM6 10h5v1H6ZM13 10h5v1H13ZM21 10h2v1H21ZM1 11h2v1H1ZM8 11h8v1H8ZM21 11h2v1H21ZM1 12h2v1H1ZM10 12h4v1H10ZM21 12h2v1H21ZM1 13h2v1H1ZM11 13h2v1H11ZM21 13h2v1H21ZM1 14h2v1H1ZM11 14h2v1H11ZM21 14h2v1H21ZM1 15h2v1H1ZM11 15h2v1H11ZM21 15h2v1H21ZM1 16h2v1H1ZM11 16h2v1H11ZM21 16h2v1H21ZM1 17h4v1H1ZM11 17h2v1H11ZM19 17h4v1H19ZM2 18h5v1H2ZM11 18h2v1H11ZM17 18h5v1H17ZM4 19h5v1H4ZM11 19h2v1H11ZM15 19h5v1H15ZM6 20h12v1H6ZM8 21h8v1H8ZM10 22h4v1H10Z",name:"部屋",line:"M2 8 12 3l10 5v9l-10 5-10-5zM2 8l10 5 10-5M12 13v9m0-19v5"},settings:{16:"M3 2h4v1H3ZM2 3h6v1H2ZM0 4h4v1H0ZM6 4h10v1H6ZM0 5h4v1H0ZM6 5h10v1H6ZM2 6h6v1H2ZM3 7h4v1H3ZM9 8h4v1H9ZM8 9h6v1H8ZM0 10h10v1H0ZM12 10h4v1H12ZM0 11h10v1H0ZM12 11h4v1H12ZM8 12h6v1H8ZM9 13h4v1H9Z",24:"M6 3h4v1H6ZM5 4h6v1H5ZM4 5h3v1H4ZM9 5h3v1H9ZM1 6h5v1H1ZM10 6h13v1H10ZM1 7h5v1H1ZM10 7h13v1H10ZM4 8h3v1H4ZM9 8h3v1H9ZM5 9h6v1H5ZM6 10h4v1H6ZM14 13h4v1H14ZM13 14h6v1H13ZM12 15h3v1H12ZM17 15h3v1H17ZM1 16h13v1H1ZM18 16h5v1H18ZM1 17h13v1H1ZM18 17h5v1H18ZM12 18h3v1H12ZM17 18h3v1H17ZM13 19h6v1H13ZM14 20h4v1H14Z",name:"設定",line:"M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0"},cat:{16:"M3 1h3v1H3ZM10 1h3v1H10ZM3 2h3v1H3ZM10 2h3v1H10ZM2 3h5v1H2ZM9 3h5v1H9ZM2 4h2v1H2ZM5 4h2v1H5ZM9 4h2v1H9ZM12 4h2v1H12ZM2 5h2v1H2ZM5 5h6v1H5ZM12 5h3v1H12ZM1 6h3v1H1ZM6 6h4v1H6ZM13 6h2v1H13ZM1 7h2v1H1ZM6 7h4v1H6ZM13 7h2v1H13ZM0 8h3v1H0ZM13 8h3v1H13ZM0 9h2v1H0ZM14 9h2v1H14ZM0 10h2v1H0ZM4 10h2v1H4ZM10 10h2v1H10ZM14 10h2v1H14ZM0 11h2v1H0ZM4 11h2v1H4ZM10 11h2v1H10ZM14 11h2v1H14ZM0 12h3v1H0ZM13 12h3v1H13ZM1 13h3v1H1ZM12 13h3v1H12ZM2 14h12v1H2ZM3 15h10v1H3Z",24:"M5 1h4v1H5ZM15 1h4v1H15ZM5 2h5v1H5ZM15 2h4v1H15ZM4 3h3v1H4ZM8 3h2v1H8ZM14 3h6v1H14ZM4 4h2v1H4ZM8 4h3v1H8ZM14 4h2v1H14ZM18 4h2v1H18ZM4 5h2v1H4ZM9 5h2v1H9ZM13 5h3v1H13ZM18 5h2v1H18ZM4 6h2v1H4ZM9 6h3v1H9ZM13 6h2v1H13ZM18 6h2v1H18ZM3 7h3v1H3ZM10 7h5v1H10ZM18 7h3v1H18ZM3 8h2v1H3ZM10 8h4v1H10ZM19 8h2v1H19ZM3 9h2v1H3ZM19 9h3v1H19ZM2 10h3v1H2ZM20 10h2v1H20ZM2 11h2v1H2ZM20 11h3v1H20ZM1 12h3v1H1ZM21 12h2v1H21ZM1 13h2v1H1ZM6 13h3v1H6ZM15 13h3v1H15ZM21 13h2v1H21ZM1 14h2v1H1ZM6 14h3v1H6ZM15 14h3v1H15ZM21 14h2v1H21ZM1 15h2v1H1ZM6 15h3v1H6ZM15 15h3v1H15ZM21 15h2v1H21ZM1 16h2v1H1ZM21 16h2v1H21ZM1 17h3v1H1ZM10 17h1v1H10ZM12 17h1v1H12ZM14 17h1v1H14ZM20 17h3v1H20ZM2 18h3v1H2ZM11 18h1v1H11ZM13 18h1v1H13ZM19 18h3v1H19ZM3 19h4v1H3ZM17 19h4v1H17ZM4 20h16v1H4ZM6 21h12v1H6Z",name:"Nebula",line:"M2 14 5 3Q6 1 8 4L11 9H13L16 4Q18 1 19 3L22 14Q24 22 12 22T2 14ZM7 15v1m10-1v1"},people:{16:"M3 1h5v1H3ZM2 2h7v1H2ZM10 2h3v1H10ZM2 3h2v1H2ZM7 3h2v1H7ZM10 3h4v1H10ZM2 4h2v1H2ZM7 4h2v1H7ZM12 4h2v1H12ZM2 5h2v1H2ZM7 5h2v1H7ZM12 5h2v1H12ZM2 6h7v1H2ZM10 6h4v1H10ZM3 7h5v1H3ZM10 7h3v1H10ZM3 8h5v1H3ZM11 8h2v1H11ZM2 9h7v1H2ZM11 9h3v1H11ZM1 10h3v1H1ZM7 10h3v1H7ZM12 10h3v1H12ZM0 11h3v1H0ZM8 11h3v1H8ZM13 11h3v1H13ZM0 12h2v1H0ZM9 12h2v1H9ZM14 12h2v1H14ZM0 13h11v1H0ZM12 13h4v1H12ZM0 14h11v1H0ZM12 14h4v1H12Z",24:"M6 2h5v1H6ZM5 3h7v1H5ZM15 3h4v1H15ZM4 4h3v1H4ZM10 4h3v1H10ZM15 4h5v1H15ZM4 5h2v1H4ZM11 5h2v1H11ZM18 5h3v1H18ZM4 6h2v1H4ZM11 6h2v1H11ZM19 6h2v1H19ZM4 7h2v1H4ZM11 7h2v1H11ZM19 7h2v1H19ZM4 8h2v1H4ZM11 8h2v1H11ZM19 8h2v1H19ZM4 9h3v1H4ZM10 9h3v1H10ZM18 9h3v1H18ZM5 10h7v1H5ZM15 10h5v1H15ZM6 11h5v1H6ZM15 11h4v1H15ZM5 13h7v1H5ZM16 13h4v1H16ZM4 14h9v1H4ZM16 14h5v1H16ZM3 15h3v1H3ZM11 15h3v1H11ZM19 15h3v1H19ZM2 16h3v1H2ZM12 16h3v1H12ZM20 16h3v1H20ZM1 17h3v1H1ZM13 17h3v1H13ZM21 17h2v1H21ZM1 18h2v1H1ZM14 18h2v1H14ZM21 18h2v1H21ZM1 19h2v1H1ZM14 19h2v1H14ZM21 19h2v1H21ZM1 20h15v1H1ZM18 20h5v1H18ZM1 21h15v1H1ZM18 21h5v1H18Z",name:"家族",line:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM17 4a4 4 0 0 1 0 7M22 21v-2q0-3-3-4"},user:{16:"M6 0h4v1H6ZM5 1h6v1H5ZM4 2h3v1H4ZM9 2h3v1H9ZM4 3h2v1H4ZM10 3h2v1H10ZM4 4h2v1H4ZM10 4h2v1H10ZM4 5h3v1H4ZM9 5h3v1H9ZM5 6h6v1H5ZM6 7h4v1H6ZM4 9h8v1H4ZM3 10h10v1H3ZM2 11h3v1H2ZM11 11h3v1H11ZM1 12h3v1H1ZM12 12h3v1H12ZM1 13h2v1H1ZM13 13h2v1H13ZM1 14h14v1H1ZM1 15h14v1H1Z",24:"M10 1h4v1H10ZM9 2h6v1H9ZM8 3h3v1H8ZM13 3h3v1H13ZM7 4h3v1H7ZM14 4h3v1H14ZM7 5h2v1H7ZM15 5h2v1H15ZM7 6h2v1H7ZM15 6h2v1H15ZM7 7h2v1H7ZM15 7h2v1H15ZM7 8h3v1H7ZM14 8h3v1H14ZM8 9h3v1H8ZM13 9h3v1H13ZM9 10h6v1H9ZM10 11h4v1H10ZM7 13h10v1H7ZM6 14h12v1H6ZM5 15h3v1H5ZM16 15h3v1H16ZM4 16h3v1H4ZM17 16h3v1H17ZM3 17h3v1H3ZM18 17h3v1H18ZM3 18h2v1H3ZM19 18h2v1H19ZM3 19h2v1H3ZM19 19h2v1H19ZM3 20h18v1H3ZM3 21h18v1H3Z",name:"プロフィール",line:"M20 21a8 8 0 0 0-16 0M17 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z"},pin:{16:"M5 0h6v1H5ZM4 1h8v1H4ZM3 2h3v1H3ZM10 2h3v1H10ZM2 3h3v1H2ZM11 3h3v1H11ZM2 4h2v1H2ZM12 4h2v1H12ZM2 5h2v1H2ZM7 5h2v1H7ZM12 5h2v1H12ZM2 6h2v1H2ZM7 6h2v1H7ZM12 6h2v1H12ZM2 7h2v1H2ZM12 7h2v1H12ZM2 8h3v1H2ZM11 8h3v1H11ZM3 9h2v1H3ZM11 9h2v1H11ZM3 10h3v1H3ZM10 10h3v1H10ZM4 11h3v1H4ZM9 11h3v1H9ZM5 12h6v1H5ZM6 13h4v1H6ZM6 14h4v1H6ZM7 15h2v1H7Z",24:"M8 1h8v1H8ZM7 2h10v1H7ZM6 3h3v1H6ZM15 3h3v1H15ZM5 4h3v1H5ZM16 4h3v1H16ZM4 5h3v1H4ZM17 5h3v1H17ZM4 6h2v1H4ZM10 6h4v1H10ZM18 6h2v1H18ZM4 7h2v1H4ZM9 7h6v1H9ZM18 7h2v1H18ZM4 8h2v1H4ZM9 8h2v1H9ZM13 8h2v1H13ZM18 8h2v1H18ZM4 9h2v1H4ZM9 9h2v1H9ZM13 9h2v1H13ZM18 9h2v1H18ZM4 10h2v1H4ZM9 10h6v1H9ZM18 10h2v1H18ZM4 11h2v1H4ZM10 11h4v1H10ZM18 11h2v1H18ZM4 12h3v1H4ZM17 12h3v1H17ZM5 13h2v1H5ZM17 13h2v1H17ZM5 14h3v1H5ZM16 14h3v1H16ZM6 15h3v1H6ZM15 15h3v1H15ZM7 16h3v1H7ZM15 16h2v1H15ZM8 17h2v1H8ZM14 17h3v1H14ZM8 18h3v1H8ZM13 18h3v1H13ZM9 19h6v1H9ZM10 20h4v1H10ZM10 21h4v1H10ZM11 22h2v1H11Z",name:"場所",line:"M12 22S4 14 4 10a8 8 0 0 1 16 0c0 4-8 12-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"},train:{16:"M5 0h6v1H5ZM2 1h12v1H2ZM1 2h14v1H1ZM1 3h2v1H1ZM13 3h2v1H13ZM1 4h2v1H1ZM13 4h2v1H13ZM1 5h2v1H1ZM5 5h6v1H5ZM13 5h2v1H13ZM1 6h2v1H1ZM5 6h6v1H5ZM13 6h2v1H13ZM1 7h2v1H1ZM13 7h2v1H13ZM1 8h2v1H1ZM4 8h2v1H4ZM10 8h2v1H10ZM13 8h2v1H13ZM1 9h2v1H1ZM4 9h2v1H4ZM10 9h2v1H10ZM13 9h2v1H13ZM1 10h2v1H1ZM13 10h2v1H13ZM1 11h14v1H1ZM2 12h12v1H2ZM2 13h3v1H2ZM11 13h3v1H11ZM1 14h3v1H1ZM12 14h3v1H12ZM1 15h2v1H1ZM13 15h2v1H13Z",24:"M8 0h8v1H8ZM8 1h8v1H8ZM5 2h14v1H5ZM4 3h16v1H4ZM3 4h3v1H3ZM18 4h3v1H18ZM3 5h2v1H3ZM6 5h12v1H6ZM19 5h2v1H19ZM3 6h2v1H3ZM6 6h12v1H6ZM19 6h2v1H19ZM3 7h2v1H3ZM6 7h2v1H6ZM16 7h2v1H16ZM19 7h2v1H19ZM3 8h2v1H3ZM6 8h2v1H6ZM16 8h2v1H16ZM19 8h2v1H19ZM3 9h2v1H3ZM6 9h2v1H6ZM16 9h2v1H16ZM19 9h2v1H19ZM3 10h2v1H3ZM6 10h12v1H6ZM19 10h2v1H19ZM3 11h2v1H3ZM6 11h12v1H6ZM19 11h2v1H19ZM3 12h2v1H3ZM19 12h2v1H19ZM3 13h2v1H3ZM6 13h2v1H6ZM16 13h2v1H16ZM19 13h2v1H19ZM3 14h2v1H3ZM6 14h2v1H6ZM16 14h2v1H16ZM19 14h2v1H19ZM3 15h2v1H3ZM19 15h2v1H19ZM3 16h3v1H3ZM18 16h3v1H18ZM4 17h16v1H4ZM5 18h14v1H5ZM5 19h3v1H5ZM16 19h3v1H16ZM4 20h3v1H4ZM17 20h3v1H17ZM3 21h3v1H3ZM18 21h3v1H18ZM3 22h2v1H3ZM19 22h2v1H19Z",name:"最寄り駅",line:"M4 9C4 0 20 0 20 9v5q0 5-5 5H9q-5 0-5-5ZM8 4v4q4 5 8 0V4M8 14l1 1m7-1-1 1m-7 4-2 3m10-3 2 3"},wallet:{16:"M2 1h11v1H2ZM1 2h12v1H1ZM0 3h3v1H0ZM11 3h2v1H11ZM0 4h15v1H0ZM0 5h16v1H0ZM0 6h2v1H0ZM14 6h2v1H14ZM0 7h2v1H0ZM9 7h7v1H9ZM0 8h2v1H0ZM9 8h7v1H9ZM0 9h2v1H0ZM9 9h2v1H9ZM14 9h2v1H14ZM0 10h2v1H0ZM9 10h7v1H9ZM0 11h2v1H0ZM9 11h7v1H9ZM0 12h2v1H0ZM14 12h2v1H14ZM0 13h16v1H0ZM1 14h14v1H1Z",24:"M4 3h14v1H4ZM3 4h15v1H3ZM2 5h3v1H2ZM16 5h2v1H16ZM2 6h19v1H2ZM2 7h20v1H2ZM2 8h2v1H2ZM20 8h2v1H20ZM2 9h2v1H2ZM20 9h2v1H20ZM2 10h2v1H2ZM14 10h8v1H14ZM2 11h2v1H2ZM13 11h9v1H13ZM2 12h2v1H2ZM13 12h2v1H13ZM16 12h2v1H16ZM20 12h2v1H20ZM2 13h2v1H2ZM13 13h2v1H13ZM16 13h2v1H16ZM20 13h2v1H20ZM2 14h2v1H2ZM13 14h2v1H13ZM20 14h2v1H20ZM2 15h2v1H2ZM13 15h9v1H13ZM2 16h2v1H2ZM14 16h8v1H14ZM2 17h2v1H2ZM20 17h2v1H20ZM2 18h2v1H2ZM20 18h2v1H20ZM2 19h20v1H2ZM3 20h18v1H3Z",name:"料金",line:"M20 8V5q0-2-2-2H5a2 2 0 0 0 0 4h15q1 0 1 2v10q0 2-2 2H5q-2 0-2-2V5m18 8h-4a2 2 0 0 0 0 4h4"},ticket:{16:"M0 2h16v1H0ZM0 3h16v1H0ZM0 4h2v1H0ZM9 4h2v1H9ZM14 4h2v1H14ZM0 5h2v1H0ZM14 5h2v1H14ZM0 6h4v1H0ZM12 6h4v1H12ZM1 7h3v1H1ZM9 7h2v1H9ZM12 7h3v1H12ZM2 8h2v1H2ZM9 8h2v1H9ZM12 8h2v1H12ZM0 9h4v1H0ZM12 9h4v1H12ZM0 10h3v1H0ZM13 10h3v1H13ZM0 11h2v1H0ZM9 11h2v1H9ZM14 11h2v1H14ZM0 12h16v1H0ZM0 13h16v1H0Z",24:"M1 4h22v1H1ZM1 5h22v1H1ZM1 6h2v1H1ZM14 6h2v1H14ZM21 6h2v1H21ZM1 7h2v1H1ZM14 7h2v1H14ZM21 7h2v1H21ZM1 8h2v1H1ZM21 8h2v1H21ZM1 9h4v1H1ZM19 9h4v1H19ZM2 10h4v1H2ZM14 10h2v1H14ZM18 10h4v1H18ZM4 11h2v1H4ZM14 11h2v1H14ZM18 11h2v1H18ZM4 12h2v1H4ZM14 12h2v1H14ZM18 12h2v1H18ZM2 13h4v1H2ZM18 13h4v1H18ZM1 14h4v1H1ZM19 14h4v1H19ZM1 15h2v1H1ZM14 15h2v1H14ZM21 15h2v1H21ZM1 16h2v1H1ZM14 16h2v1H14ZM21 16h2v1H21ZM1 17h2v1H1ZM14 17h2v1H14ZM21 17h2v1H21ZM1 18h22v1H1ZM1 19h22v1H1Z",name:"チケット",line:"M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4ZM13 5v2m0 4v2m0 4v2"},bell:{16:"M7 0h2v1H7ZM7 1h2v1H7ZM5 2h6v1H5ZM4 3h8v1H4ZM3 4h3v1H3ZM10 4h3v1H10ZM3 5h2v1H3ZM11 5h2v1H11ZM3 6h2v1H3ZM11 6h2v1H11ZM3 7h2v1H3ZM11 7h2v1H11ZM3 8h2v1H3ZM11 8h2v1H11ZM2 9h3v1H2ZM11 9h3v1H11ZM1 10h3v1H1ZM12 10h3v1H12ZM1 11h14v1H1ZM1 12h14v1H1ZM6 14h4v1H6ZM6 15h4v1H6Z",24:"M11 1h2v1H11ZM11 2h2v1H11ZM9 3h6v1H9ZM8 4h8v1H8ZM7 5h3v1H7ZM14 5h3v1H14ZM6 6h3v1H6ZM15 6h3v1H15ZM5 7h3v1H5ZM16 7h3v1H16ZM5 8h2v1H5ZM17 8h2v1H17ZM5 9h2v1H5ZM17 9h2v1H17ZM5 10h2v1H5ZM17 10h2v1H17ZM5 11h2v1H5ZM17 11h2v1H17ZM5 12h2v1H5ZM17 12h2v1H17ZM5 13h2v1H5ZM17 13h2v1H17ZM4 14h3v1H4ZM17 14h3v1H17ZM3 15h3v1H3ZM18 15h3v1H18ZM3 16h2v1H3ZM19 16h2v1H19ZM3 17h18v1H3ZM3 18h18v1H3ZM9 20h2v1H9ZM13 20h2v1H13ZM9 21h6v1H9ZM10 22h4v1H10Z",name:"お知らせ",line:"M5 9a7 7 0 0 1 14 0q0 5 3 8H2q3-3 3-8ZM10 21q2 2 4 0M4 2 1 7m19-5 3 5"},sharing:{16:"M5 0h6v1H5ZM4 1h8v1H4ZM3 2h3v1H3ZM10 2h3v1H10ZM3 3h2v1H3ZM11 3h2v1H11ZM3 4h2v1H3ZM11 4h2v1H11ZM3 5h2v1H3ZM11 5h2v1H11ZM2 6h12v1H2ZM1 7h14v1H1ZM1 8h2v1H1ZM13 8h2v1H13ZM1 9h2v1H1ZM7 9h2v1H7ZM13 9h2v1H13ZM1 10h2v1H1ZM7 10h2v1H7ZM13 10h2v1H13ZM1 11h2v1H1ZM7 11h2v1H7ZM13 11h2v1H13ZM1 12h2v1H1ZM7 12h2v1H7ZM13 12h2v1H13ZM1 13h2v1H1ZM13 13h2v1H13ZM1 14h14v1H1ZM2 15h12v1H2Z",24:"M9 2h6v1H9ZM8 3h8v1H8ZM7 4h3v1H7ZM14 4h3v1H14ZM6 5h3v1H6ZM15 5h3v1H15ZM6 6h2v1H6ZM16 6h2v1H16ZM6 7h2v1H6ZM16 7h2v1H16ZM6 8h2v1H6ZM16 8h2v1H16ZM4 9h16v1H4ZM3 10h18v1H3ZM3 11h2v1H3ZM19 11h2v1H19ZM3 12h2v1H3ZM19 12h2v1H19ZM3 13h2v1H3ZM11 13h2v1H11ZM19 13h2v1H19ZM3 14h2v1H3ZM11 14h2v1H11ZM19 14h2v1H19ZM3 15h2v1H3ZM11 15h2v1H11ZM19 15h2v1H19ZM3 16h2v1H3ZM11 16h2v1H11ZM19 16h2v1H19ZM3 17h2v1H3ZM11 17h2v1H11ZM19 17h2v1H19ZM3 18h2v1H3ZM19 18h2v1H19ZM3 19h2v1H3ZM19 19h2v1H19ZM3 20h18v1H3ZM4 21h16v1H4Z",name:"共有とプライバシー",line:"M7 10V8a5 5 0 1 1 10 0v2M5 10h14v10H5zM12 14v2"},photo:{16:"M0 1h16v1H0ZM0 2h16v1H0ZM0 3h2v1H0ZM14 3h2v1H14ZM0 4h2v1H0ZM10 4h2v1H10ZM14 4h2v1H14ZM0 5h2v1H0ZM10 5h2v1H10ZM14 5h2v1H14ZM0 6h2v1H0ZM5 6h2v1H5ZM14 6h2v1H14ZM0 7h2v1H0ZM4 7h4v1H4ZM11 7h2v1H11ZM14 7h2v1H14ZM0 8h2v1H0ZM3 8h13v1H3ZM0 9h5v1H0ZM7 9h9v1H7ZM0 10h4v1H0ZM8 10h3v1H8ZM13 10h3v1H13ZM0 11h3v1H0ZM9 11h2v1H9ZM14 11h2v1H14ZM0 12h2v1H0ZM14 12h2v1H14ZM0 13h16v1H0ZM0 14h16v1H0Z",24:"M2 3h20v1H2ZM1 4h22v1H1ZM1 5h2v1H1ZM21 5h2v1H21ZM1 6h2v1H1ZM21 6h2v1H21ZM1 7h2v1H1ZM15 7h3v1H15ZM21 7h2v1H21ZM1 8h2v1H1ZM15 8h3v1H15ZM21 8h2v1H21ZM1 9h2v1H1ZM8 9h2v1H8ZM15 9h3v1H15ZM21 9h2v1H21ZM1 10h2v1H1ZM7 10h4v1H7ZM17 10h2v1H17ZM21 10h2v1H21ZM1 11h2v1H1ZM6 11h6v1H6ZM16 11h4v1H16ZM21 11h2v1H21ZM1 12h2v1H1ZM5 12h3v1H5ZM10 12h3v1H10ZM15 12h8v1H15ZM1 13h2v1H1ZM4 13h3v1H4ZM11 13h6v1H11ZM19 13h4v1H19ZM1 14h5v1H1ZM12 14h4v1H12ZM20 14h3v1H20ZM1 15h4v1H1ZM13 15h3v1H13ZM21 15h2v1H21ZM1 16h3v1H1ZM14 16h3v1H14ZM21 16h2v1H21ZM1 17h2v1H1ZM15 17h2v1H15ZM21 17h2v1H21ZM1 18h2v1H1ZM21 18h2v1H21ZM1 19h22v1H1ZM2 20h20v1H2Z",name:"写真",line:"M2 4h20v16H2zM2 17l6-6 5 5 3-3 6 5M15 8h.2"},book:{16:"M0 2h6v1H0ZM10 2h6v1H10ZM0 3h16v1H0ZM0 4h2v1H0ZM5 4h6v1H5ZM14 4h2v1H14ZM0 5h2v1H0ZM7 5h2v1H7ZM14 5h2v1H14ZM0 6h2v1H0ZM7 6h2v1H7ZM14 6h2v1H14ZM0 7h2v1H0ZM7 7h2v1H7ZM14 7h2v1H14ZM0 8h2v1H0ZM7 8h2v1H7ZM14 8h2v1H14ZM0 9h2v1H0ZM7 9h2v1H7ZM14 9h2v1H14ZM0 10h2v1H0ZM7 10h2v1H7ZM14 10h2v1H14ZM0 11h2v1H0ZM7 11h2v1H7ZM14 11h2v1H14ZM0 12h6v1H0ZM7 12h2v1H7ZM10 12h6v1H10ZM0 13h16v1H0ZM5 14h6v1H5ZM7 15h2v1H7Z",24:"M1 4h8v1H1ZM15 4h8v1H15ZM1 5h10v1H1ZM13 5h10v1H13ZM1 6h2v1H1ZM8 6h8v1H8ZM21 6h2v1H21ZM1 7h2v1H1ZM10 7h4v1H10ZM21 7h2v1H21ZM1 8h2v1H1ZM11 8h2v1H11ZM21 8h2v1H21ZM1 9h2v1H1ZM11 9h2v1H11ZM21 9h2v1H21ZM1 10h2v1H1ZM11 10h2v1H11ZM21 10h2v1H21ZM1 11h2v1H1ZM11 11h2v1H11ZM21 11h2v1H21ZM1 12h2v1H1ZM11 12h2v1H11ZM21 12h2v1H21ZM1 13h2v1H1ZM11 13h2v1H11ZM21 13h2v1H21ZM1 14h2v1H1ZM11 14h2v1H11ZM21 14h2v1H21ZM1 15h2v1H1ZM11 15h2v1H11ZM21 15h2v1H21ZM1 16h2v1H1ZM11 16h2v1H11ZM21 16h2v1H21ZM1 17h2v1H1ZM11 17h2v1H11ZM21 17h2v1H21ZM1 18h8v1H1ZM11 18h2v1H11ZM15 18h8v1H15ZM1 19h22v1H1ZM8 20h8v1H8ZM10 21h4v1H10Z",name:"取扱説明書",line:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"},chat:{16:"M1 1h11v1H1ZM0 2h12v1H0ZM0 3h2v1H0ZM10 3h2v1H10ZM0 4h2v1H0ZM10 4h2v1H10ZM0 5h2v1H0ZM10 5h2v1H10ZM13 5h2v1H13ZM0 6h2v1H0ZM10 6h2v1H10ZM13 6h3v1H13ZM0 7h2v1H0ZM10 7h2v1H10ZM14 7h2v1H14ZM0 8h2v1H0ZM10 8h2v1H10ZM14 8h2v1H14ZM0 9h2v1H0ZM4 9h8v1H4ZM14 9h2v1H14ZM0 10h2v1H0ZM3 10h9v1H3ZM14 10h2v1H14ZM0 11h5v1H0ZM14 11h2v1H14ZM0 12h4v1H0ZM7 12h6v1H7ZM14 12h2v1H14ZM0 13h2v1H0ZM7 13h9v1H7ZM12 14h4v1H12ZM14 15h2v1H14Z",24:"M3 2h13v1H3ZM2 3h15v1H2ZM1 4h3v1H1ZM15 4h3v1H15ZM1 5h2v1H1ZM16 5h2v1H16ZM1 6h2v1H1ZM16 6h2v1H16ZM1 7h2v1H1ZM16 7h2v1H16ZM19 7h2v1H19ZM1 8h2v1H1ZM5 8h2v1H5ZM8 8h2v1H8ZM11 8h2v1H11ZM16 8h2v1H16ZM19 8h3v1H19ZM1 9h2v1H1ZM5 9h2v1H5ZM8 9h2v1H8ZM11 9h2v1H11ZM16 9h2v1H16ZM20 9h3v1H20ZM1 10h2v1H1ZM16 10h2v1H16ZM21 10h2v1H21ZM1 11h2v1H1ZM16 11h2v1H16ZM21 11h2v1H21ZM1 12h2v1H1ZM16 12h2v1H16ZM21 12h2v1H21ZM1 13h2v1H1ZM15 13h3v1H15ZM21 13h2v1H21ZM1 14h2v1H1ZM6 14h11v1H6ZM21 14h2v1H21ZM1 15h2v1H1ZM5 15h11v1H5ZM21 15h2v1H21ZM1 16h6v1H1ZM21 16h2v1H21ZM1 17h5v1H1ZM21 17h2v1H21ZM1 18h3v1H1ZM10 18h9v1H10ZM21 18h2v1H21ZM1 19h2v1H1ZM10 19h10v1H10ZM21 19h2v1H21ZM18 20h5v1H18ZM19 21h4v1H19ZM21 22h2v1H21Z",name:"会話",line:"M16 10V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11l4-3h8q2 0 2-2ZM8 16q0 3 3 3h7l4 3V11q0-2-2-2"},reply:{16:"M6 1h2v1H6ZM5 2h3v1H5ZM4 3h4v1H4ZM3 4h5v1H3ZM2 5h3v1H2ZM6 5h6v1H6ZM1 6h3v1H1ZM6 6h7v1H6ZM0 7h3v1H0ZM11 7h3v1H11ZM0 8h3v1H0ZM12 8h3v1H12ZM1 9h3v1H1ZM6 9h3v1H6ZM13 9h2v1H13ZM2 10h3v1H2ZM6 10h6v1H6ZM13 10h2v1H13ZM3 11h13v1H3ZM4 12h4v1H4ZM11 12h5v1H11ZM5 13h3v1H5ZM12 13h4v1H12ZM6 14h2v1H6ZM14 14h2v1H14Z",24:"M9 3h2v1H9ZM8 4h3v1H8ZM7 5h4v1H7ZM6 6h5v1H6ZM5 7h3v1H5ZM9 7h2v1H9ZM4 8h3v1H4ZM9 8h7v1H9ZM3 9h3v1H3ZM9 9h9v1H9ZM2 10h3v1H2ZM15 10h5v1H15ZM1 11h3v1H1ZM17 11h4v1H17ZM1 12h3v1H1ZM19 12h2v1H19ZM2 13h3v1H2ZM19 13h3v1H19ZM3 14h3v1H3ZM9 14h5v1H9ZM20 14h2v1H20ZM4 15h3v1H4ZM9 15h9v1H9ZM20 15h3v1H20ZM5 16h3v1H5ZM9 16h2v1H9ZM13 16h6v1H13ZM21 16h2v1H21ZM6 17h5v1H6ZM17 17h6v1H17ZM7 18h4v1H7ZM18 18h5v1H18ZM8 19h3v1H8ZM20 19h3v1H20ZM9 20h2v1H9ZM21 20h2v1H21Z",name:"返信",line:"M3 13 10 6V10Q21 10 21 20Q18 15 10 16V20Z"},edit:{16:"M10 1h2v1H10ZM9 2h4v1H9ZM8 3h6v1H8ZM7 4h4v1H7ZM12 4h3v1H12ZM6 5h9v1H6ZM5 6h3v1H5ZM10 6h4v1H10ZM4 7h3v1H4ZM10 7h3v1H10ZM3 8h3v1H3ZM9 8h3v1H9ZM2 9h3v1H2ZM8 9h3v1H8ZM1 10h3v1H1ZM7 10h3v1H7ZM1 11h2v1H1ZM6 11h3v1H6ZM1 12h2v1H1ZM5 12h3v1H5ZM0 13h7v1H0ZM0 14h6v1H0ZM0 15h4v1H0Z",24:"M16 1h2v1H16ZM15 2h4v1H15ZM14 3h6v1H14ZM13 4h3v1H13ZM18 4h3v1H18ZM12 5h4v1H12ZM19 5h3v1H19ZM11 6h6v1H11ZM20 6h3v1H20ZM10 7h3v1H10ZM15 7h3v1H15ZM20 7h3v1H20ZM9 8h3v1H9ZM16 8h6v1H16ZM8 9h3v1H8ZM17 9h4v1H17ZM7 10h3v1H7ZM17 10h3v1H17ZM6 11h3v1H6ZM16 11h3v1H16ZM5 12h3v1H5ZM15 12h3v1H15ZM4 13h3v1H4ZM14 13h3v1H14ZM3 14h3v1H3ZM13 14h3v1H13ZM3 15h3v1H3ZM12 15h3v1H12ZM3 16h4v1H3ZM11 16h3v1H11ZM3 17h5v1H3ZM10 17h3v1H10ZM2 18h3v1H2ZM6 18h6v1H6ZM2 19h2v1H2ZM6 19h5v1H6ZM2 20h8v1H2ZM2 21h5v1H2Z",name:"書く",line:"M3 21l1-5L17 3a3 3 0 0 1 4 4L8 20zM15 5l4 4"},zoom:{16:"M3 0h6v1H3ZM2 1h8v1H2ZM1 2h3v1H1ZM8 2h3v1H8ZM0 3h3v1H0ZM5 3h1v1H5ZM9 3h3v1H9ZM0 4h2v1H0ZM5 4h1v1H5ZM10 4h2v1H10ZM0 5h2v1H0ZM3 5h5v1H3ZM10 5h2v1H10ZM0 6h2v1H0ZM5 6h1v1H5ZM10 6h2v1H10ZM0 7h2v1H0ZM5 7h1v1H5ZM10 7h2v1H10ZM0 8h3v1H0ZM9 8h3v1H9ZM1 9h3v1H1ZM8 9h3v1H8ZM2 10h10v1H2ZM3 11h6v1H3ZM10 11h3v1H10ZM11 12h3v1H11ZM12 13h3v1H12ZM13 14h3v1H13ZM14 15h2v1H14Z",24:"M5 1h8v1H5ZM4 2h10v1H4ZM3 3h3v1H3ZM12 3h3v1H12ZM2 4h3v1H2ZM13 4h3v1H13ZM1 5h3v1H1ZM8 5h2v1H8ZM14 5h3v1H14ZM1 6h2v1H1ZM8 6h2v1H8ZM15 6h2v1H15ZM1 7h2v1H1ZM8 7h2v1H8ZM15 7h2v1H15ZM1 8h2v1H1ZM5 8h8v1H5ZM15 8h2v1H15ZM1 9h2v1H1ZM5 9h8v1H5ZM15 9h2v1H15ZM1 10h2v1H1ZM8 10h2v1H8ZM15 10h2v1H15ZM1 11h2v1H1ZM8 11h2v1H8ZM15 11h2v1H15ZM1 12h3v1H1ZM8 12h2v1H8ZM14 12h3v1H14ZM2 13h3v1H2ZM13 13h3v1H13ZM3 14h3v1H3ZM12 14h4v1H12ZM4 15h13v1H4ZM5 16h8v1H5ZM15 16h3v1H15ZM16 17h3v1H16ZM17 18h3v1H17ZM18 19h3v1H18ZM19 20h3v1H19ZM20 21h3v1H20ZM21 22h2v1H21Z",name:"拡大",line:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M7 10h6M10 7v6"},trash:{16:"M5 0h6v1H5ZM5 1h6v1H5ZM5 2h2v1H5ZM9 2h2v1H9ZM0 3h16v1H0ZM0 4h16v1H0ZM2 5h2v1H2ZM12 5h2v1H12ZM2 6h2v1H2ZM7 6h2v1H7ZM12 6h2v1H12ZM2 7h2v1H2ZM7 7h2v1H7ZM12 7h2v1H12ZM2 8h2v1H2ZM7 8h2v1H7ZM12 8h2v1H12ZM2 9h2v1H2ZM7 9h2v1H7ZM12 9h2v1H12ZM2 10h2v1H2ZM7 10h2v1H7ZM12 10h2v1H12ZM2 11h2v1H2ZM7 11h2v1H7ZM12 11h2v1H12ZM2 12h2v1H2ZM7 12h2v1H7ZM12 12h2v1H12ZM2 13h2v1H2ZM12 13h2v1H12ZM2 14h12v1H2ZM3 15h10v1H3Z",24:"M8 2h8v1H8ZM8 3h8v1H8ZM8 4h2v1H8ZM14 4h2v1H14ZM2 5h20v1H2ZM2 6h20v1H2ZM5 7h2v1H5ZM17 7h2v1H17ZM5 8h2v1H5ZM17 8h2v1H17ZM5 9h2v1H5ZM9 9h2v1H9ZM13 9h2v1H13ZM17 9h2v1H17ZM5 10h2v1H5ZM9 10h2v1H9ZM13 10h2v1H13ZM17 10h2v1H17ZM5 11h2v1H5ZM9 11h2v1H9ZM13 11h2v1H13ZM17 11h2v1H17ZM5 12h2v1H5ZM9 12h2v1H9ZM13 12h2v1H13ZM17 12h2v1H17ZM5 13h2v1H5ZM9 13h2v1H9ZM13 13h2v1H13ZM17 13h2v1H17ZM5 14h2v1H5ZM9 14h2v1H9ZM13 14h2v1H13ZM17 14h2v1H17ZM5 15h2v1H5ZM9 15h2v1H9ZM13 15h2v1H13ZM17 15h2v1H17ZM5 16h2v1H5ZM9 16h2v1H9ZM13 16h2v1H13ZM17 16h2v1H17ZM5 17h2v1H5ZM9 17h2v1H9ZM13 17h2v1H13ZM17 17h2v1H17ZM5 18h2v1H5ZM17 18h2v1H17ZM5 19h2v1H5ZM17 19h2v1H17ZM5 20h14v1H5ZM6 21h12v1H6Z",name:"削除",line:"M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 6v14q0 2 2 2h10q2 0 2-2V6m-9 5v6m4-6v6"},eye:{16:"M5 2h6v1H5ZM4 3h8v1H4ZM3 4h3v1H3ZM10 4h3v1H10ZM2 5h3v1H2ZM11 5h3v1H11ZM1 6h3v1H1ZM6 6h4v1H6ZM12 6h3v1H12ZM0 7h3v1H0ZM6 7h4v1H6ZM13 7h3v1H13ZM0 8h3v1H0ZM6 8h4v1H6ZM13 8h3v1H13ZM1 9h3v1H1ZM6 9h4v1H6ZM12 9h3v1H12ZM2 10h3v1H2ZM11 10h3v1H11ZM3 11h3v1H3ZM10 11h3v1H10ZM4 12h8v1H4ZM5 13h6v1H5Z",24:"M7 5h10v1H7ZM6 6h12v1H6ZM5 7h3v1H5ZM16 7h3v1H16ZM4 8h3v1H4ZM17 8h3v1H17ZM3 9h3v1H3ZM10 9h4v1H10ZM18 9h3v1H18ZM2 10h3v1H2ZM9 10h6v1H9ZM19 10h3v1H19ZM1 11h3v1H1ZM9 11h2v1H9ZM13 11h2v1H13ZM20 11h3v1H20ZM1 12h3v1H1ZM9 12h2v1H9ZM13 12h2v1H13ZM20 12h3v1H20ZM2 13h3v1H2ZM9 13h6v1H9ZM19 13h3v1H19ZM3 14h3v1H3ZM10 14h4v1H10ZM18 14h3v1H18ZM4 15h3v1H4ZM17 15h3v1H17ZM5 16h3v1H5ZM16 16h3v1H16ZM6 17h12v1H6ZM7 18h10v1H7Z",name:"確認",line:"M1 12c4-10 18-10 22 0-4 10-18 10-22 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"},external:{16:"M9 0h7v1H9ZM9 1h7v1H9ZM0 2h7v1H0ZM12 2h4v1H12ZM0 3h7v1H0ZM11 3h5v1H11ZM0 4h2v1H0ZM10 4h3v1H10ZM14 4h2v1H14ZM0 5h2v1H0ZM9 5h3v1H9ZM14 5h2v1H14ZM0 6h2v1H0ZM8 6h3v1H8ZM14 6h2v1H14ZM0 7h2v1H0ZM7 7h3v1H7ZM0 8h2v1H0ZM6 8h3v1H6ZM0 9h2v1H0ZM6 9h2v1H6ZM12 9h2v1H12ZM0 10h2v1H0ZM12 10h2v1H12ZM0 11h2v1H0ZM12 11h2v1H12ZM0 12h2v1H0ZM12 12h2v1H12ZM0 13h2v1H0ZM12 13h2v1H12ZM0 14h14v1H0ZM0 15h14v1H0Z",24:"M14 2h8v1H14ZM14 3h8v1H14ZM2 4h10v1H2ZM18 4h4v1H18ZM2 5h10v1H2ZM17 5h5v1H17ZM2 6h2v1H2ZM16 6h3v1H16ZM20 6h2v1H20ZM2 7h2v1H2ZM15 7h3v1H15ZM20 7h2v1H20ZM2 8h2v1H2ZM14 8h3v1H14ZM20 8h2v1H20ZM2 9h2v1H2ZM13 9h3v1H13ZM20 9h2v1H20ZM2 10h2v1H2ZM12 10h3v1H12ZM2 11h2v1H2ZM11 11h3v1H11ZM2 12h2v1H2ZM10 12h3v1H10ZM18 12h2v1H18ZM2 13h2v1H2ZM10 13h2v1H10ZM18 13h2v1H18ZM2 14h2v1H2ZM18 14h2v1H18ZM2 15h2v1H2ZM18 15h2v1H18ZM2 16h2v1H2ZM18 16h2v1H18ZM2 17h2v1H2ZM18 17h2v1H18ZM2 18h2v1H2ZM18 18h2v1H18ZM2 19h2v1H2ZM18 19h2v1H18ZM2 20h18v1H2ZM2 21h18v1H2Z",name:"外部ページ",line:"M19 13v6q0 2-2 2H5q-2 0-2-2V7q0-2 2-2h6M15 2h7v7m0-7L11 13"},check:{16:"M14 3h2v1H14ZM13 4h3v1H13ZM12 5h3v1H12ZM11 6h3v1H11ZM0 7h2v1H0ZM10 7h3v1H10ZM0 8h3v1H0ZM9 8h3v1H9ZM1 9h3v1H1ZM8 9h3v1H8ZM2 10h3v1H2ZM7 10h3v1H7ZM3 11h6v1H3ZM4 12h4v1H4ZM5 13h2v1H5Z",24:"M20 5h2v1H20ZM19 6h3v1H19ZM18 7h3v1H18ZM17 8h3v1H17ZM16 9h3v1H16ZM15 10h3v1H15ZM2 11h2v1H2ZM14 11h3v1H14ZM2 12h3v1H2ZM13 12h3v1H13ZM3 13h3v1H3ZM12 13h3v1H12ZM4 14h3v1H4ZM11 14h3v1H11ZM5 15h3v1H5ZM10 15h3v1H10ZM6 16h6v1H6ZM7 17h4v1H7ZM8 18h2v1H8Z",name:"チェック",line:"M4 12l5 5L20 6"},plus:{16:"M7 2h2v1H7ZM7 3h2v1H7ZM7 4h2v1H7ZM7 5h2v1H7ZM7 6h2v1H7ZM2 7h12v1H2ZM2 8h12v1H2ZM7 9h2v1H7ZM7 10h2v1H7ZM7 11h2v1H7ZM7 12h2v1H7ZM7 13h2v1H7Z",24:"M11 4h2v1H11ZM11 5h2v1H11ZM11 6h2v1H11ZM11 7h2v1H11ZM11 8h2v1H11ZM11 9h2v1H11ZM11 10h2v1H11ZM4 11h16v1H4ZM4 12h16v1H4ZM11 13h2v1H11ZM11 14h2v1H11ZM11 15h2v1H11ZM11 16h2v1H11ZM11 17h2v1H11ZM11 18h2v1H11ZM11 19h2v1H11Z",name:"追加",line:"M12 4V20M4 12H20"},minus:{16:"M2 7h12v1H2ZM2 8h12v1H2Z",24:"M4 11h16v1H4ZM4 12h16v1H4Z",name:"減らす",line:"M4 12H20"},cross:{16:"M2 2h2v1H2ZM12 2h2v1H12ZM2 3h3v1H2ZM11 3h3v1H11ZM3 4h3v1H3ZM10 4h3v1H10ZM4 5h3v1H4ZM9 5h3v1H9ZM5 6h6v1H5ZM6 7h4v1H6ZM6 8h4v1H6ZM5 9h6v1H5ZM4 10h3v1H4ZM9 10h3v1H9ZM3 11h3v1H3ZM10 11h3v1H10ZM2 12h3v1H2ZM11 12h3v1H11ZM2 13h2v1H2ZM12 13h2v1H12Z",24:"M4 4h2v1H4ZM18 4h2v1H18ZM4 5h3v1H4ZM17 5h3v1H17ZM5 6h3v1H5ZM16 6h3v1H16ZM6 7h3v1H6ZM15 7h3v1H15ZM7 8h3v1H7ZM14 8h3v1H14ZM8 9h3v1H8ZM13 9h3v1H13ZM9 10h6v1H9ZM10 11h4v1H10ZM10 12h4v1H10ZM9 13h6v1H9ZM8 14h3v1H8ZM13 14h3v1H13ZM7 15h3v1H7ZM14 15h3v1H14ZM6 16h3v1H6ZM15 16h3v1H15ZM5 17h3v1H5ZM16 17h3v1H16ZM4 18h3v1H4ZM17 18h3v1H17ZM4 19h2v1H4ZM18 19h2v1H18Z",name:"閉じる",line:"M5 5L19 19M5 19L19 5"},back:{16:"M10 2h2v1H10ZM9 3h3v1H9ZM8 4h3v1H8ZM6 5h4v1H6ZM5 6h4v1H5ZM4 7h3v1H4ZM4 8h3v1H4ZM5 9h3v1H5ZM6 10h4v1H6ZM7 11h4v1H7ZM9 12h3v1H9ZM10 13h2v1H10Z",24:"M16 4h2v1H16ZM15 5h3v1H15ZM13 6h4v1H13ZM12 7h4v1H12ZM11 8h3v1H11ZM9 9h4v1H9ZM8 10h4v1H8ZM7 11h3v1H7ZM7 12h3v1H7ZM8 13h4v1H8ZM9 14h4v1H9ZM11 15h3v1H11ZM12 16h4v1H12ZM13 17h4v1H13ZM15 18h3v1H15ZM16 19h2v1H16Z",name:"戻る",line:"M15 5l-7 7 7 7"},next:{16:"M4 2h2v1H4ZM4 3h3v1H4ZM5 4h3v1H5ZM6 5h4v1H6ZM7 6h4v1H7ZM9 7h3v1H9ZM9 8h3v1H9ZM8 9h3v1H8ZM6 10h4v1H6ZM5 11h4v1H5ZM4 12h3v1H4ZM4 13h2v1H4Z",24:"M6 4h2v1H6ZM6 5h3v1H6ZM7 6h4v1H7ZM8 7h4v1H8ZM10 8h3v1H10ZM11 9h4v1H11ZM12 10h4v1H12ZM14 11h3v1H14ZM14 12h3v1H14ZM12 13h4v1H12ZM11 14h4v1H11ZM10 15h3v1H10ZM8 16h4v1H8ZM7 17h4v1H7ZM6 18h3v1H6ZM6 19h2v1H6Z",name:"進む",line:"M9 5l7 7-7 7"},stack:{16:"M7 2h2v1H7ZM6 3h4v1H6ZM5 4h6v1H5ZM4 5h3v1H4ZM9 5h3v1H9ZM3 6h3v1H3ZM10 6h3v1H10ZM2 7h3v1H2ZM11 7h3v1H11ZM2 8h3v1H2ZM11 8h3v1H11ZM3 9h3v1H3ZM10 9h3v1H10ZM4 10h3v1H4ZM9 10h3v1H9ZM2 11h2v1H2ZM5 11h6v1H5ZM12 11h2v1H12ZM2 12h12v1H2ZM3 13h10v1H3ZM5 14h6v1H5ZM7 15h2v1H7Z",24:"M11 4h2v1H11ZM10 5h4v1H10ZM9 6h6v1H9ZM8 7h3v1H8ZM13 7h3v1H13ZM7 8h3v1H7ZM14 8h3v1H14ZM6 9h3v1H6ZM15 9h3v1H15ZM5 10h3v1H5ZM16 10h3v1H16ZM4 11h3v1H4ZM17 11h3v1H17ZM4 12h3v1H4ZM17 12h3v1H17ZM5 13h3v1H5ZM16 13h3v1H16ZM6 14h3v1H6ZM15 14h3v1H15ZM4 15h2v1H4ZM7 15h3v1H7ZM14 15h3v1H14ZM18 15h2v1H18ZM4 16h3v1H4ZM8 16h3v1H8ZM13 16h3v1H13ZM17 16h3v1H17ZM5 17h3v1H5ZM9 17h6v1H9ZM16 17h3v1H16ZM6 18h3v1H6ZM10 18h4v1H10ZM15 18h3v1H15ZM7 19h3v1H7ZM11 19h2v1H11ZM14 19h3v1H14ZM8 20h3v1H8ZM13 20h3v1H13ZM9 21h6v1H9ZM10 22h4v1H10ZM11 23h2v1H11Z",name:"重ねる",line:"M2 8 12 3 22 8 12 13ZM2 12 12 17 22 12M2 16 12 21 22 16"},clock:{16:"M5 1h6v1H5ZM4 2h8v1H4ZM3 3h3v1H3ZM10 3h3v1H10ZM2 4h3v1H2ZM7 4h2v1H7ZM11 4h3v1H11ZM1 5h3v1H1ZM7 5h2v1H7ZM12 5h3v1H12ZM1 6h2v1H1ZM7 6h2v1H7ZM13 6h2v1H13ZM1 7h2v1H1ZM7 7h2v1H7ZM13 7h2v1H13ZM1 8h2v1H1ZM7 8h4v1H7ZM13 8h2v1H13ZM1 9h2v1H1ZM8 9h3v1H8ZM13 9h2v1H13ZM1 10h3v1H1ZM12 10h3v1H12ZM2 11h3v1H2ZM11 11h3v1H11ZM3 12h3v1H3ZM10 12h3v1H10ZM4 13h8v1H4ZM5 14h6v1H5Z",24:"M7 1h10v1H7ZM6 2h12v1H6ZM5 3h3v1H5ZM16 3h3v1H16ZM4 4h3v1H4ZM17 4h3v1H17ZM3 5h3v1H3ZM11 5h2v1H11ZM18 5h3v1H18ZM2 6h3v1H2ZM11 6h2v1H11ZM19 6h3v1H19ZM1 7h3v1H1ZM11 7h2v1H11ZM20 7h3v1H20ZM1 8h2v1H1ZM11 8h2v1H11ZM21 8h2v1H21ZM1 9h2v1H1ZM11 9h2v1H11ZM21 9h2v1H21ZM1 10h2v1H1ZM11 10h2v1H11ZM21 10h2v1H21ZM1 11h2v1H1ZM11 11h2v1H11ZM21 11h2v1H21ZM1 12h2v1H1ZM11 12h4v1H11ZM21 12h2v1H21ZM1 13h2v1H1ZM12 13h4v1H12ZM21 13h2v1H21ZM1 14h2v1H1ZM14 14h2v1H14ZM21 14h2v1H21ZM1 15h2v1H1ZM21 15h2v1H21ZM1 16h3v1H1ZM20 16h3v1H20ZM2 17h3v1H2ZM19 17h3v1H19ZM3 18h3v1H3ZM18 18h3v1H18ZM4 19h3v1H4ZM17 19h3v1H17ZM5 20h3v1H5ZM16 20h3v1H16ZM6 21h12v1H6ZM7 22h10v1H7Z",name:"時間",line:"M12 3a9 9 0 1 0 .01 0M12 7V12L16 14"}};var Ba=`body.product .viewer .color-key{position:absolute;right:3%;bottom:4%;width:44px;height:44px;color:var(--mute,#516079);z-index:3;touch-action:manipulation;border-radius:50%}
body.product .viewer .color-key svg{width:23px;height:23px;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.72}
body.product .viewer .color-key[aria-expanded=true]{background:#e9ecf1;box-shadow:inset 2px 3px 6px #57667a35,inset -2px -2px 4px white;color:#195b7b}
body.product .viewer:has(.color-key:not([hidden])) .inspect{bottom:calc(4% + 45px)}
body.product .viewer .color-key[hidden],body.product .viewer.in-hand .color-key{display:none}
body.product .viewer:is([data-shell=dusk],[data-shell=stars]) .playing:not(.guest) .cap-key span{color:#fff;text-shadow:0 1px 2px #172551}
/* A due plan lights the plate only. Keep the lens reflections and cast
   shadow intact, and reserve the antenna pulse for incoming letters. */
body.product[data-signal=plan] .stage .transmitter{display:none}
`;var za=`*{box-sizing:border-box} .pack{--eo:#e44081;--slate:#334660;position:relative;display:block;isolation:isolate;container-type:inline-size;aspect-ratio:168/242;width:100%;text-align:left;font-family:var(--seed);color:#203753}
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
`;var Va=`.bar{padding-bottom:11px}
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
`;var ul=[["10","Nebula Milk","Nebula 乳白",0,76,.414349,.091473],["11","Nebula Aqua","Nebula クリア",3,76,.414349,.091473],["12","Nebula Lilac","Nebula ライラック",5,76,.414349,.091473],["13","Floppy Disk","ミニフロッピーディスク",3,76,.278548,.092991],["14","UFO","UFO",1,84,.54954,.206639],["15","Letter","封筒",0,83,.255178,.205188],["16","Stamp","切手",5,76,.582588,.119892],["17","Crescent","三日月",3,76,.429843,.117772],["18","Mint Dice","サイコロ",1,76,.263637,.232179],["19","Gummy Bear","グミベア",2,76,.436892,.12701],["20","Headphones","ミニヘッドホン",5,76,.556666,.123805],["21","Planet","惑星",0,81,.5,.155233],["22","Pixel Bolt","ピクセル稲妻",2,78,.579231,.116711],["23","Voxel Toy","ボクセル端末",3,76,.459988,.159386],["24","Air Mail","ラバーストラップ",4,86,.191773,.414808],["25","Postchi","Postchi ロゴ",0,87,.187528,.339502],["26","inue","inue",3,76,.476348,.09911],["27","Nebula Tail","Nebulaのしっぽ",2,78,.477886,.10617],["28","Ice Blue Mini","ミニパッケージ",1,77,.543772,.079929]].map(([r,e,t,n,i,s,a])=>Object.freeze({id:Number(r)-1,no:r,en:e,ja:t,tone:n,size:i,x:s,y:a,type:"charm",chain:!1})),dl=[[3,"Ball Chain","ボールチェーン","chain"],[4,"Red Ring","レッドリング","connector"],[5,"Black Loop","ブラックループ","connector"]].map(([r,e,t,n="charm"])=>Object.freeze({id:r,en:e,ja:t,type:n,chain:n!=="charm",no:"0"+(r+1)})),Ga=[...ul,...dl];function qa(r){let e=r?.rare===!0&&r.priceBand==="high"?Ga.find(t=>"AC-"+t.no===r.model):null;return["チャーム","チェーンと連結部品"].map((t,n)=>{let i=Ga.filter(a=>a.chain===!!n),s=i.includes(e)?e:null;return s&&i.unshift(...i.splice(i.indexOf(s),1)),{name:t,items:i,feature:s}})}var fl=['<path d="M12 4C7 4 3.8 11 3.8 15c0 9.4 16.4 9.4 16.4 0C20.2 11 17 4 12 4Z M14 4V2h2v4M9 10h6v5H9ZM9 18h.1m3 0h.1m3 0h.1"/>','<circle cx="8" cy="6" r="4"/><path d="m9 9 3 3m-1 2 5-5 5 6-5.5 6-6.5-5Z"/>','<path d="M5 11V6Q5 4 7 4H17Q19 4 19 6V11M6 14V12A2 2 0 0 0 2 12V16Q2 18 4 18H20Q22 18 22 16V12A2 2 0 0 0 18 12V14ZM5 18V21M19 18V21"/>','<path d="m9 6 6 6-6 6"/>','<path d="m15 6-6 6 6 6"/>','<path d="m10 7 3-3a5 5 0 0 1 7 7l-3 3m-3 3-3 3a5 5 0 1 1-7-7l3-3m2 5 6-6"/>'],gn=r=>'<svg aria-hidden="true" class="pic" viewBox="0 0 24 24">'+fl[r]+"</svg>";function Wa(r,e,t,n=!1){let{id:i,no:s,en:a,chain:c,tone:h,size:o,x:l,y:f}=r,d=c?"ac-p"+i+".webp":"ac-"+s+(n?"-detail":"-card")+".webp",u="",m="",p='class="catch l'+i+'"';if(!c){let x=50-o/2,v=70.8-o/2;u=` style="width:${o}cqw;height:${o}cqw;left:${x}cqw;top:${v}cqw"`,p=`class="catch" style="left:${x+o*l-.68}cqw;top:30cqw;transform:none;height:${v+o*f-31}cqw"`,m=` style="white-space:nowrap;letter-spacing:0;font-size:${Math.min(10.2,119/(a.length+.7))}cqw"`}return`<span class="sleeve" aria-hidden="true"><span class="pack flexbox n${h??i} ${e?"mini":""} ${c?"pe loops":"pg"}">
  <span class="frame"><span class="in"><span class="logoP"></span><span class="idx">No.<b>${s}</b></span>
   <span class="window"></span><img class="item"${u} draggable="false" alt="" src="${t(d)}">
  </span><span class="inkP"><b${m}>${a}</b><span>AC-${s}</span></span>
  <i class="paper-hole"></i><i class="staple"></i><i class="staple right"></i><i ${p}></i>
  <i class="insert"></i><i class="zipseal"></i><i class="film"></i><i class="trace"></i></span>
 </span></span>`}function Xa(r,{trigger:e,asset:t,close:n,spotlight:i,roomMount:s}){let a=D=>r.querySelector(D),c=a("dialog"),h=a("#list"),o=a("nav"),l=a(".grid"),f=a("#back"),d=document.createElement("style");d.textContent=za+`
`+Va,r.append(d),e.title="ストア",e.setAttribute("aria-label",e.title),a("#panelTitle").textContent="ストア",o.className="types",l.classList.add("device-grid"),o.insertAdjacentHTML("beforebegin",`<nav class="station" aria-label="売り場"><i class="shuttle"></i>
  ${["端末","アクセサリー","ルーム"].map((D,ne)=>"<button>"+gn(ne)+D+"</button>").join("")}</nav>`),l.insertAdjacentHTML("afterend",`<div class="departments" hidden></div>
  <section class="room-slot slab" hidden aria-label="ルーム売り場">${gn(2)}<h2>ルーム</h2><p>家具・壁・床を別画面で試せます。<br>本体の残高や持ち物は変わりません。</p><a class="key" href="/letters/room-study">ROOM試作を開く</a></section>`),a(".surfaces").insertAdjacentHTML("beforeend",`<section class="content more" aria-labelledby="item-title" hidden>
  <div class="stand"><div class="view-pack">
    <button class="cap prev" aria-label="前の商品">${gn(4)}</button><div class="large-pack"></div>
    <button class="cap next" aria-label="次の商品">${gn(3)}</button>
   </div>
   <div class="imprintArea ink" aria-live="polite"><div class="caption"><span class="kind"></span><h2 tabindex="-1" id="item-title"></h2></div>
    <div class="spec"><span id="ref"></span><b class="state">未所持</b><b>— pt</b></div></div>
  </div><small class="disclaimer">展示サンプルのため、購入できません。</small>
  <button class="key return">一覧に戻る</button>
 </section>`);let u=document.createElement("div");u.className="switchboard",h.prepend(u),u.append(a(".station"),o);let m=[...r.querySelectorAll(".station button")],p=a(".departments"),x=a(".more"),v=a(".large-pack"),_=matchMedia("(prefers-reduced-motion: reduce)"),g=0,w=0,H=-1,y,T,M,b=document.createElement("div");b.className="accessory-tabs",b.setAttribute("role","tablist"),b.setAttribute("aria-label","アクセサリーの種類"),b.hidden=!0,u.append(b);let E=qa(i),S=[0,0,0],I=E.map(()=>0),A=0;function P(D){if(D!==A){I[A]=h.scrollTop,A=D;for(let[ne,he]of[...b.children].entries())he.setAttribute("aria-selected",String(ne===A)),he.tabIndex=ne===A?0:-1,p.children[ne].hidden=ne!==A;h.scrollTop=I[A]}}b.addEventListener("keydown",D=>{if(D.altKey||D.metaKey||D.ctrlKey)return;let ne=E.length-1,he={ArrowLeft:A===0?ne:A-1,ArrowRight:A===ne?0:A+1,Home:0,End:ne}[D.key];Number.isInteger(he)&&(D.preventDefault(),D.stopPropagation(),P(he),b.children[A].focus({preventScroll:!0}))});function Q(){for(let[D,{items:ne,feature:he}]of E.entries()){let R=document.createElement("button");R.type="button",R.id="accessory-tab-"+D,R.setAttribute("role","tab"),R.setAttribute("aria-controls","accessory-panel-"+D),R.setAttribute("aria-selected",String(D===A)),R.tabIndex=D===A?0:-1,R.innerHTML=gn(D?5:1)+(D?"チェーン":"チャーム"),D&&R.setAttribute("aria-description","連結部品を含む"),R.onclick=()=>P(D),b.append(R);let G=document.createElement("section");G.id="accessory-panel-"+D,G.setAttribute("role","tabpanel"),G.setAttribute("aria-labelledby",R.id),G.hidden=D!==A,G.innerHTML=(he?'<small class="feature-note ink">No. '+he.no+"　希少・高価格帯（仮）</small>":"")+'<div class="grid extras"></div>';let X=G.querySelector(".extras");for(let[re,xe]of ne.entries()){let me=xe===he,Me=document.createElement("button");Me.className="pedestal"+(me?" hero":""),Me.dataset.state="未所持",Me.dataset.kind=xe.type;let Ce={charm:"チャーム",chain:"チェーン",connector:"連結部品"}[xe.type];Me.setAttribute("aria-label",xe.ja+"、"+Ce+"、AC-"+xe.no+(me?"、希少・高価格帯（仮）":"")+"、未所持、価格未定、詳細"),Me.innerHTML=Wa(xe,!me,t)+'<span class="offer ink">'+gn(xe.chain?5:1)+'<span class="offer-state">未所持</span><b>— pt</b>'+gn(3)+"</span>",Me.onclick=()=>N(re,Me),X.append(Me)}p.append(G)}}function ie(){if(!M)return;let{api:D,host:ne}=M;M=null;try{D?.destroy()}finally{ne.remove(),delete c.dataset.embedded}}function ee(){if(!s)return;let D=document.createElement("div");D.className="room-host",c.append(D),c.dataset.embedded="room";let ne=M={host:D};try{if(ne.api=s(D,{entry:"store",onClose:()=>{M===ne&&n()},onSection:he=>{M!==ne||!["device","accessories"].includes(he)||(z(he==="device"?0:1),m[w].focus({preventScroll:!0}))}}),typeof ne.api?.destroy!="function")throw new TypeError("Expected ROOM destroy()");M!==ne&&ne.api.destroy()}catch(he){M===ne&&(ne.api=null,ie()),console.error(he)}}function z(D){D===w&&M||(ie(),S[w]=h.scrollTop,w=D,c.dataset.section=["device","accessory","room"][D],m.forEach((ne,he)=>ne.setAttribute("aria-pressed",String(D===he))),a(".shuttle").style.transform="translateX("+100*D+"%)",o.hidden=D!==0,l.inert=D!==0,p.hidden=D!==1,a(".room-slot").hidden=D!==2,D===1&&!b.childElementCount&&Q(),b.hidden=D!==1,h.scrollTop=S[D],D===2&&ee())}function N(D,ne){H=D;let he=E[A].items[D];if(ne&&(g=h.scrollTop,y=ne,h.inert=!0,x.hidden=!1,f.style.visibility="",x.scrollTop=0),v.classList.toggle("highlighted",he===E[A].feature),v.innerHTML=Wa(he,!1,t,!0),a("#item-title").textContent=he.ja,a("#ref").textContent="AC-"+he.no+"　"+{charm:"チャーム",chain:"チェーン",connector:"連結部品"}[he.type],a(".kind").innerHTML=gn(he.chain?5:1),ne&&a("#item-title").focus({preventScroll:!0}),T?.cancel(),!_.matches){let R=y.querySelector(".pack").getBoundingClientRect(),G=v.getBoundingClientRect(),X=ne?{transform:"translate("+(R.left-G.left)+"px,"+(R.top-G.top)+"px) scale("+R.width/G.width+")"}:{opacity:.3,transform:"translateY(8px)"};T=v.animate([X,{opacity:1,transform:"none"}],{duration:ne?460:210,easing:"cubic-bezier(.18,.74,.24,1)"})}}function W(D=!0){H<0||(T?.cancel(),x.hidden=!0,h.inert=!1,f.style.visibility="hidden",D&&(y.focus({preventScroll:!0}),h.scrollTop=g),H=-1,y=null)}m.forEach((D,ne)=>D.onclick=()=>z(ne));function j(D){let ne=E[A].items.length;N((H+D+ne)%ne)}return a(".prev").onclick=()=>j(-1),a(".next").onclick=()=>j(1),a(".return").onclick=()=>W(),c.addEventListener("keydown",D=>{D.key==="Escape"&&H>=0&&!D.isComposing&&(D.preventDefault(),D.stopPropagation(),W())},!0),z(0),{back(){return H<0?!1:(W(),!0)},reset(){W(!1),z(0),S.fill(0),I.fill(0),h.scrollTop=0}}}var Mn={mail:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5.6 4.5h12.8q3.6 0 3.6 3.6v7.8q0 3.6 -3.6 3.6h-12.8q-3.6 0 -3.6 -3.6v-7.8q0 -3.6 3.6 -3.6ZM2.7 6.6 10.1 12Q12 13.4 13.9 12L21.3 6.6"/>',home:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M3 11Q3 9 5 7.6L10 3.7Q12 2 14 3.7L19 7.6Q21 9 21 11V18Q21 21 18 21H15V16A3 3 0 0 0 9 16V21H6Q3 21 3 18Z"/>',date:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5 4h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM8 2v4m8-4v4M3 10h18M8 14h.01m4 0h.01m4 0h.01M8 18h.01m4 0h.01m4 0h.01"/>',heart:'<g style="display:var(--pp-hollow,inline)"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 21C10 19 2 14 2 8.8C2 3 8 1.3 12 6.4C16 1.3 22 3 22 8.8C22 14 14 19 12 21Z"/></g><g style="display:var(--pp-solid,none)"><path fill="currentColor" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 21C10 19 2 14 2 8.8C2 3 8 1.3 12 6.4C16 1.3 22 3 22 8.8C22 14 14 19 12 21Z"/></g>',like:'<path fill="currentColor" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 21C10 19 2 14 2 8.8C2 3 8 1.3 12 6.4C16 1.3 22 3 22 8.8C22 14 14 19 12 21Z"/>',device:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 4C7 4 3.8 11 3.8 15.1C3.8 24.5 20.2 24.5 20.2 15.1C20.2 11 17 4 12 4ZM13 4Q13.7 2 16 2M9.6 9h4.8q1.6 0 1.6 1.6v2.8q0 1.6 -1.6 1.6h-4.8q-1.6 0 -1.6 -1.6v-2.8q0 -1.6 1.6 -1.6ZM9 18h.1m2.9 0h.1m2.9 0h.1"/>',room:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M10 3Q12 2 14 3L20 6Q22 7 22 9V15Q22 17 20 18L14 21Q12 22 10 21L4 18Q2 17 2 15V9Q2 7 4 6ZM2.6 7.4 12 12.2 21.4 7.4M12 12.2V21"/>',settings:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M2.5 7H6m6 0h9.5M2.5 17H12m6 0h3.5M6 7a3 3 0 1 0 6 0a3 3 0 1 0 -6 0ZM12 17a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z"/>',cat:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M2 13 5 4Q6 1 8 4L11 8H13L16 4Q18 1 19 4L22 13Q24 21 12 21T2 13ZM7.4 13v1.3m9.2-1.3v1.3M10 17q1 1 2 0 1 1 2 0"/>',people:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M4.5 7.5a4 4 0 1 0 8 0a4 4 0 1 0 -8 0ZM2 21Q2 14 8.5 14T15 21M16 4a3.6 3.6 0 0 1 0 7.2M17.5 14.3Q22 15 22 20"/>',user:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M20 21a8 8 0 0 0-16 0M17 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z"/>',pin:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 22C10 20 4.5 15.5 4.5 10A7.5 7.5 0 1 1 19.5 10C19.5 15.5 14 20 12 22ZM9.3 10a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0 -5.4 0Z"/>',train:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M9 2.6h6q5 0 5 5v6.399999999999999q0 5 -5 5h-6q-5 0 -5 -5v-6.399999999999999q0 -5 5 -5ZM4 11H20M9 6h6M8 15h.1M16 15h.1M8 19l-2 3M16 19l2 3"/>',wallet:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M20 8V5q0-2-2-2H5a2 2 0 0 0 0 4h15q1 0 1 2v10q0 2-2 2H5q-2 0-2-2V5m18 8h-4a2 2 0 0 0 0 4h4"/>',ticket:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4ZM13 5v2m0 4v2m0 4v2"/>',bell:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 3Q18.5 3 18.5 10C18.5 14 23.5 17.8 18 17.8H6C.5 17.8 5.5 14 5.5 10Q5.5 3 12 3ZM10 21Q12 22.8 14 21"/>',sharing:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M7 10V7a5 5 0 0 1 10 0V10M7 10h10q3 0 3 3v5q0 3 -3 3h-10q-3 0 -3 -3v-5q0 -3 3 -3ZM12 14v2.5"/>',photo:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5 4h14q3 0 3 3v10q0 3 -3 3h-14q-3 0 -3 -3v-10q0 -3 3 -3ZM2 16 7 11Q8 10 9 11L13 15 15 13Q16 12 17 13L22 17M15 8h.2"/>',book:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',chat:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M16 10V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11l4-3h8q2 0 2-2ZM8 16q0 3 3 3h7l4 3V11q0-2-2-2"/>',reply:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M3 11 10 4V8C17 8 21 12 21 20Q17 14 10 14V18Z"/>',edit:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M3 20 4 16 16 4C19 1 23 5 20 8L8 20 4 21Q2.8 21.2 3 20ZM14 6 18 10"/>',zoom:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M7 10h6M10 7v6"/>',trash:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 6v14q0 2 2 2h10q2 0 2-2V6m-9 5v6m4-6v6"/>',eye:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M1 12c4-10 18-10 22 0-4 10-18 10-22 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"/>',external:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M19 13v6q0 2-2 2H5q-2 0-2-2V7q0-2 2-2h6M15 2h7v7m0-7L11 13"/>',check:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M4 12l5 5L20 6"/>',plus:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 4V20M4 12H20"/>',minus:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M4 12H20"/>',cross:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5 5L19 19M5 19L19 5"/>',back:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M15 5l-7 7 7 7"/>',next:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>',stack:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M2 8 12 3 22 8 12 13ZM2 12 12 17 22 12M2 16 12 21 22 16"/>',clock:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 3a9 9 0 1 0 .01 0M12 7V12L16 14"/>'};var sr=`:host{font:15px/1.55 var(--seed);color:#26354c;--print:#203650;--quiet:#59677b}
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
`;var Ya=`/* Settings and shop share panel.css. Use the family tab's resin insert here, too. */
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
`;var $a=`/* Shelf dimensions at 390px: 182px plinth, 168px card, 150.3px device.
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
`;var Ja={cherry:`<path stroke="#236a49" fill="none" stroke-width=".85" d="M-4 2Q-1 0 0-5Q0-1 4 2"/>
    <path fill="#338963" d="M0-5Q-4-9-6-4Q-2-3 0-5"/>
    <circle cx="-3.6" cy="2.6" r="3.2" fill="#db2e57"/><circle cx="3.7" cy="2" r="3.3" fill="#ec3152"/>
    <circle cx="-4.5" cy="1.5" r=".75" fill="#fffbdf"/><circle cx="2.7" cy=".8" r=".75" fill="#fffbdf"/>`,stars:`<path fill="#ffda48" d="M6 0Q1.1 .9 0 7.25Q-1.1 .9-6 0Q-1.1-.9 0-7.25Q1.1-.9 6 0"/>
    <circle cx="-4.7" cy="5.4" r=".8" fill="#fff6dc"/>`,daisy:Array.from({length:6},(r,e)=>`<ellipse cx="4.6" cy="0" rx="3.3" ry="1.55" transform="rotate(${e*60})" fill="#fffefa"/>`).join("")+'<circle r="2.8" fill="#f7b01e"/>',cloud:`<g fill="#fff"><circle cx="-5" cy="1.7" r="3.5"/><circle cx="0" cy="1.7" r="3.6"/>
    <circle cx="5" cy="1.7" r="3.5"/><circle cx="0" cy="-.5" r="5.3"/></g>`},gl=[[11,8,.84,-12],[44,8,.52,11],[129,10,.63,-8],[156,7,.82,16],[7,44,.68,-14],[88,38,.54,11],[117,51,.74,20],[148,61,1.14,-12],[168,43,.52,16],[26,55,1.02,11],[56,46,.72,-6],[4,76,.82,5],[12,105,1.12,-15],[2,133,.66,10],[8,161,.9,15],[21,188,1.15,-20],[5,208,.65,-6],[47,208,.87,13],[84,207,.56,0],[125,208,.84,-10],[157,201,1.08,20],[140,183,.6,8],[163,164,1.25,-16],[156,142,.66,3],[164,116,.9,10],[154,94,1.1,-8],[166,73,.76,11]],Ml=[[24,13],[95,23],[110,9],[65,44],[12,57],[149,49],[34,47],[149,77],[161,102],[7,116],[162,135],[6,149],[154,178],[14,181],[31,207],[67,211],[144,205]];function xl(r){if(!Object.hasOwn(Ja,r))return"";let e="shop-print-"+r,t=r==="stars"?Ml.map(([i,s])=>`<circle cx="${i}" cy="${s}" r="1" fill="#fff7c9"/>`).join(""):"",n=gl.map(([i,s,a,c],h)=>(r==="daisy"&&h>3&&(s+=h%2?1.35:-2,c+=h*7),r==="cloud"&&(c=0,h>5&&(s+=h%2?2.7:-2.5,a*=.92)),r==="cherry"&&h>5&&(c-=8,a*=.96),`<use href="#${e}" transform="translate(${i} ${s}) rotate(${c}) scale(${a})" opacity="${a>.7?.94:.71}"/>`)).join("");return`<svg class="motifs" viewBox="0 0 168 219"><defs><g id="${e}">${Ja[r]}</g></defs>${t}${n}</svg>`}var yl={ice:"Ice Blue",mint:"Mint Green",violet:"Lavender",rose:"Sakura Pink",mandarin:"Mandarin",dusk:"Midnight",cherry:"Cherry Picnic",stars:"Starry Sky",daisy:"Daisy",cloud:"Cotton Cloud"};function Qa({id:r,key:e,pattern:t,name:n,model:i}){return`<span class="sleeve">
    <span class="package" data-print-key="${t?e:"pearl"}">
      <span class="backing" aria-hidden="true">
        ${t?xl(e):""}
        <span class="brand"></span>
        <span class="number ink">No.<strong>${r}</strong></span>
        <span class="toy"><canvas></canvas><img alt="" draggable="false" hidden></span>
        <span class="blister"></span>
      </span>
      <span class="package-print ink">
        <span class="spoken-name">${n}</span>
        <b class="package-name" lang="en" aria-hidden="true">${yl[e]??n}</b>
        <span class="package-model">${i}${t?'<span class="edition">SPECIAL</span>':""}</span>
      </span>
    </span>
  </span>`}var Nn=[["01","アイスブルー","ice",!1],["02","チェリーピクニック","cherry",!0],["03","ミントグリーン","mint",!1],["04","ほしぞら","stars",!0],["05","ラベンダー","violet",!1],["06","デイジー","daisy",!0],["07","サクラピンク","rose",!1],["08","チェッカー","checker",!0],["09","マンダリン","mandarin",!1],["10","わたぐも","cloud",!0],["11","ミッドナイト","dusk",!1],["12","ラブレター","love",!0]].map(([r,e,t,n])=>({id:r,name:e,key:t,pattern:n,model:"PP-"+r,price:n?600:300})),ja=new Set(["08","12"]),Ka=Nn.filter(r=>!ja.has(r.id)),ar=new Map(Nn.map(r=>[r.id,r])),bl=["ice","rose","mint","violet"];function eo(r,e=0){return e?bl[e]:ar.get(r).key}var _l="postpet.letters.shell.v1",ps="postpet.letters.shop.demo.v1",to=1200,wl=["ice","mint","violet","rose","dusk"];function Sl(r){let e=wl.includes(r)?Nn.find(t=>t.key===r).id:"01";return{owned:[...new Set(["01","03",e])],equipped:e,balance:to}}function El(r,e){if(!r)return e;try{let{owned:t,equipped:n,balance:i}=JSON.parse(r);if(Array.isArray(t)&&t.every(s=>ar.has(s))&&t.includes(n)&&t.includes("01")&&t.includes("03")&&Number.isSafeInteger(i)&&i>=0&&i<=to)return{owned:[...new Set(t)],equipped:n,balance:i}}catch{}return e}function no(r){let e,t;try{e=r.localStorage,t=e.getItem(_l)}catch{e=null}let n=Sl(t),i=new Set,s=n;function a(){if(e)try{s=El(e.getItem(ps),n)}catch{e=null}}function c(){return{...s,owned:[...s.owned],persistent:!!e}}function h(){i.forEach(l=>l(c()))}function o(l){s=l;try{e?.setItem(ps,JSON.stringify(s))}catch{e=null}return h(),{ok:!0,reason:"ok"}}return a(),r.addEventListener("storage",l=>{e&&(l.key===ps||l.key===null)&&(a(),h())}),{state:c,subscribe(l){return i.add(l),()=>i.delete(l)},buy(l){a();let f=ar.get(l);return!f||ja.has(l)?{ok:!1,reason:"invalid"}:s.owned.includes(l)?{ok:!1,reason:"owned"}:f.price>s.balance?{ok:!1,reason:"insufficient"}:o({...s,owned:[...s.owned,l],balance:s.balance-f.price})},equip(l){return a(),ar.has(l)?s.owned.includes(l)?o({...s,equipped:l}):{ok:!1,reason:"unowned"}:{ok:!1,reason:"invalid"}},reset(){return o(n)}}}function io(r){if(!r?.[4]||!r[1])return null;let[e,t,n,i]=r,s=((e-1)*.031+.013*n)*t,a=(.021+.012*i)*t,c=-((e-1)*.65+.22*n)*t*Math.PI/180,h=Math.cos(s),o=Math.sin(s),l=Math.cos(a),f=Math.sin(a),d=Math.cos(c),u=Math.sin(c);return[d*h-u*f*o,u*h+d*f*o,-l*o,-u*l,d*l,f,d*o+u*f*h,u*o-d*f*h,l*h]}function ro(r,e){let t=r.parentElement;if(!t?.classList.contains("turn"))return;if(!e){if(t.hasAttribute("data-lean")){t.removeAttribute("data-lean");for(let f of["screen","keys","roll","offset","shade"])t.style.removeProperty("--lean-"+f)}return}let n=(f,d)=>t.style.setProperty("--lean-"+f,d),i=f=>f*100/3+"cqw",s=(f,d)=>i(f)+" "+i(d),a=.024*e[3]+.36*e[6],c=.024*(1-e[4])-.36*e[7],h=Math.atan2(-e[1],e[0]),o=.206+1.5*(1-736/852);n("offset",s(a+o*Math.sin(h),c+o*(1-Math.cos(h)))),n("roll",h+"rad");let l="matrix("+[e[0],-e[1],-e[3],e[4],0,0].join(",")+")";n("screen","translate("+i(a)+","+i(c)+") "+l),n("keys","translate("+i(.36*e[6])+","+i(-.36*e[7])+") "+l),n("shade",s(a*.45,c*.55)),t.setAttribute("data-lean","")}function ms(r,e){for(let t=0;t<r.length;t+=3){let n=r[t],i=r[t+1],s=r[t+2];r[t]=e[0]*n+e[3]*i+e[6]*s,r[t+1]=e[1]*n+e[4]*i+e[7]*s,r[t+2]=e[2]*n+e[5]*i+e[8]*s}}var sn="#fffdf4",Tl="#ed194e",Ti={cherry(r){r.strokeStyle="#19654d",r.lineWidth=.117,r.lineCap="round",r.beginPath(),r.moveTo(-.5,-.31),r.quadraticCurveTo(.02,.1,.1,.83),r.quadraticCurveTo(.14,.14,.54,-.33),r.stroke(),r.fillStyle="#128654",r.beginPath(),r.moveTo(.09,.78),r.quadraticCurveTo(-.51,1.1,-.88,.57),r.quadraticCurveTo(-.2,.35,.09,.78),r.fill();for(let e of[-.47,.47]){let t=e<0?-.38:-.24;en(r,e,t,.46,"#ba1739"),en(r,e,t+.05,.435,"#ff1549"),en(r,e-.18,t+.23,.103,sn)}},daisy(r){r.fillStyle="#fff";for(let e=0;e<6;e++)r.beginPath(),r.ellipse(.65,0,.35,.152,0,0,Math.PI*2),r.fill(),r.rotate(Math.PI/3);en(r,0,0,.36,"#ffbf16")},cloud(r){for(let e of[-.575,0,.575])en(r,e,-.185,.425,"#fff");en(r,0,.012,.63,"#fff")},love(r,e=sn){r.fillStyle=e,r.beginPath(),r.moveTo(0,.47);for(let t of[1,-1])t===-1&&r.moveTo(0,.47),r.bezierCurveTo(t*.43,1.21,t*1.39,.62,t*.81,-.1),r.lineTo(0,-.91),r.lineTo(0,.47);r.fill()},stars(r){r.fillStyle="#ffda48",r.beginPath(),r.moveTo(.91,0);for(let e of[1,-1])r.quadraticCurveTo(e*.18,e*.12,0,e*1.1),r.quadraticCurveTo(-e*.18,e*.12,-e*.91,0);r.fill()}};function en(r,e,t,n,i){r.beginPath(),r.fillStyle=i,r.arc(e,t,n,0,Math.PI*2),r.fill()}function Al(r){r.fillStyle=sn,r.beginPath(),r.roundRect(-1,-.64,2,1.28,.1),r.fill(),r.strokeStyle="#ff91ad",r.lineWidth=.07,r.beginPath(),r.moveTo(-.96,.58),r.lineTo(0,-.13),r.lineTo(.96,.58),r.stroke(),r.scale(.4,.4),Ti.love(r,Tl)}function Hl(r){for(let e of[-1,1]){let t=n=>e*(.67-.11*n-.24*n*n);for(let n=0;n<6;n++)for(let i=0;i<2;i++){let s=.32-n*.1,a=i*.093;r.fillStyle=(n+i)%2?"#1e2744":sn,r.beginPath(),r.moveTo(t(s)+e*a,s),r.lineTo(t(s)+e*(a+.094),s),r.lineTo(t(s-.101)+e*(a+.094),s-.101),r.lineTo(t(s-.101)+e*a,s-.101),r.fill()}}for(let e=-5;e<5;e++)for(let t=0;t<2;t++){let n=e*.103,i=.779+t*.1;r.fillStyle=(e+t)%2?"#202741":sn,r.beginPath(),r.moveTo(n,i-.45*n*n),r.lineTo(n+.104,i-.45*(n+.104)**2),r.lineTo(n+.104,i+.101-.45*(n+.104)**2),r.lineTo(n,i+.101-.45*n*n),r.fill()}}function Cl(r,e,t){r.beginPath(),r.rect(-1.02,-1.18,2.04,2.36),r.roundRect(-.596,-.496,1.192,1.04,.085),r.rect(-.105,1.049,.21,.131);for(let n of[-.299,0,.299]){let i=n?-.772:-.84;r.moveTo(n+.112,i),r.arc(n,i,.112,0,Math.PI*2)}r.clip("evenodd");for(let n=0;n<7;n++){let i=1.113-n*.345;for(let s=-3;s<=3;s++){let a=.051+(s-(n%2?0:.5))*.378;e(a,i,t==="stars"?.108:.116),t==="stars"&&en(r,a-.057,i-.13,.014,"#ffda48")}}}function vs(r){if(!Object.hasOwn(Ti,r)&&r!=="checker")return null;let e=document.createElement("canvas");e.width=e.height=768;let t=e.getContext("2d");t.setTransform(320,0,0,-320,384,384);function n(i,s,a,c=0,h=Ti[r],o){t.save(),t.translate(i,s),t.rotate(c),t.scale(a,a),h(t,o),t.restore()}if(r==="checker")Hl(t);else if(r==="stars"||r==="daisy"||r==="cloud")Cl(t,n,r);else{let i=r==="love"?Al:Ti[r];n(0,.837,.151,.09,i);for(let s of[-1,1])n(s*.489,.67,.078,-s*.29),n(s*.786,.073,.111,-s*.19),n(s*.662,-.553,.069,s*.2),en(t,s*.228,.813,.024,sn),en(t,s*.75,-.135,.021,sn),en(t,s*.732,.269,.024,sn),n(s*.237,-.967,.052,s*.29,Ti[r],sn)}return e}function so(r,e,t,n,i,s){let a=Math.cos(n),c=Math.sin(n),h=3/t;for(let o=0;o<t;o++){let l=1.73-(o+.5)*h;if(Math.abs(l)>(s?1.12:1.07))continue;let f=Math.floor(384-320*l)*768;for(let d=0,u=o*t;d<t;d++,u++){if(e[u]===-3)continue;let m=(d+.5)*h-1.5,p=m*a-e[u]*c;if(Math.abs(p)>.93)continue;let x=m*c+e[u]*a,v=s?s[0]*p+s[1]*l+s[2]*x:p,_=s?s[3]*p+s[4]*l+s[5]*x:l,g=i[(s?Math.floor(384-320*_)*768:f)+Math.floor(384+320*v)];if(!g)continue;let w=r[u],H=w&255,y=w>>8&255,T=w>>16&255,M=(g>>>24)*(.89/255),b=(H+y+T)/765,E=Math.max(0,b-.69)*172,S=.7+.36*b,I=(A,P)=>Math.min(255,A*(1-M)+(S*P+E)*M);r[u]=4278190080|I(H,g&255)|I(y,g>>8&255)<<8|I(T,g>>16&255)<<16}}}var ii={ice:{name:"アイスブルー",swatch:"#60cdff",rgb:[6409215,5283054,11920639,9684479,16734876,16745147,11873392],trans:[.81,.957,1]},mint:{name:"ミントグリーン",swatch:"#59dfbb",rgb:[3730877,2137749,12255210,6942671,16758574,16764740,12808497],trans:[.73,1,.895]},violet:{name:"ラベンダー",swatch:"#b094fa",rgb:[11962623,7821018,15125503,12164607,3070918,7208921,1664404],trans:[.905,.8,1]},rose:{name:"サクラピンク",swatch:"#ff89b7",rgb:[16745133,15224457,16763100,16752070,15941488,16733569,11215701],trans:[1,.76,.88]},mandarin:{name:"マンダリン",swatch:"#ff973f",rgb:[16748597,14899986,16767645,16753976,16011272,16740387,11221002],trans:[1,.75,.42]},dusk:{name:"ミッドナイト",swatch:"#3655a2",rgb:[3424657,2173289,8886236,4675231,12178926,11329279,5003667],trans:[.54,.62,.86]},cherry:{name:"チェリーピクニック",swatch:"#ff91a1",rgb:[16749216,15349861,16763066,16750714,14163770,16065341,9574981],trans:[1,.79,.77]},stars:{name:"ほしぞら",swatch:"#5161cf",rgb:[5529036,2367859,11581183,6775276,16763448,16767848,10114584],trans:[.63,.64,.99]},daisy:{name:"デイジー",swatch:"#69dcc1",rgb:[5039807,1352844,11730923,5959886,16759841,16767282,13399580],trans:[.75,1,.87]},checker:{name:"チェッカー",swatch:"#8695ad",rgb:[8753576,4277597,13226974,10069181,15677198,16729364,9840677],trans:[.79,.8,.79]},cloud:{name:"わたぐも",swatch:"#5dc2ff",rgb:[6671103,2655456,12906495,8765439,14743039,13825791,3636942],trans:[.77,.94,1]},love:{name:"ラブレター",swatch:"#ff6495",rgb:[16734095,15210843,16760021,16740771,16764626,16760783,10887508],trans:[1,.62,.78]}},Ke=new Float32Array(65536*13),oo=!1;function Rl(){let r=n=>Math.max(0,Math.min(1,n)),e=(n,i,s)=>r((i+s-Math.abs(n))/(2*s)),t=(n,i,s,a)=>e(n,s,.054)*e(i,a,.047);for(let n=0;n<65536;n++){let i=(n%256-127.5)/127.5,s=((n>>8)-127.5)/127.5,a=Math.sqrt(i*i+s*s);a>1&&(i/=a,s/=a);let c=Math.sqrt(Math.max(1e-5,1-i*i-s*s)),h=1-c,o=2*i*c,l=2*s*c,f=2*c*c-1,d=r(-.51*i+.65*s+.58*c),u=r(.83*i-.53*s+.29*c),m=r(-.39*i+.55*s+.74*c)**24,p=(t(o+.39+l*.28,l-.6,.32,.09)*.87+t(o+.78-l*.2,l-.12,.035,.55)*.9+t(o-.84+l*.21,l-.24,.047,.41)*.93+t(o-.33,l+.79,.43,.03)*.52)*r(1+f*2),x=(t(o+.66,l-.05,.075,.7)+t(o-.53,l+.02,.19,.73))*r(-f*3),v=r(o*.74-l*.66)**5,_=h**2,g=t(o+.16+l*.38,l-.41,.5,.025)*r(2*f)+t(o-.67,l+.07,.019,.62)*r(2*f),w=p*79+x*92+m*29+g*38+_*12,H=1-.54*t(l+.68+o*.26,o,.17,.84)*r(-3*f)-.51*h**5-.24*t(o-.87,l+.24,.073,.48)*r(f*8),y=.5+.5*Math.sin(57*c+o*7+l*3),T=28*y*h+52*_*Math.pow(y,4),M=n*13;Ke[M]=h,Ke[M+1]=_,Ke[M+2]=d,Ke[M+3]=u,Ke[M+4]=p,Ke[M+5]=m,Ke[M+6]=v,Ke[M+7]=w,Ke[M+8]=H,Ke[M+9]=T,Ke[M+10]=l,Ke[M+11]=o,Ke[M+12]=x}oo=!0}var ao=[0,1,14,16,2,3,15];function gs(r="ice",e=!1,t=!1){oo||Rl();let n=256,i=new Uint8Array(18*n*n*4),s=[6409215,5283054,16734876,16745147,11386073,15841909,16777215,6591444,12180722,2306904,2442890,16053759,1648213,10729941,11920639,11873392,9684479,12285252],{rgb:a,trans:c}=ii[r];ao.forEach((o,l)=>s[o]=a[l]);let h=o=>Math.max(0,Math.min(1,o));for(let o of t?ao:s.keys()){let l=s[o],f=l>>16,d=l>>8&255,u=l&255;for(let m=0,p=0;m<65536;m++,p+=13){let x=Ke[p],v=Ke[p+1],_=Ke[p+2],g=Ke[p+3],w=Ke[p+4],H=Ke[p+5],y=Ke[p+6],T=Ke[p+7],M=Ke[p+8],b=Ke[p+9],E=Ke[p+10],S=Ke[p+11],I=Ke[p+12],A=(o<<18)+m*4,P=f,Q=d,ie=u,ee=0;if(o===0||o===1||o===14||o===16){let z=(o===0?.13:o===16?.16:o===14?.13:.31)+(r==="ice"?0:r==="dusk"?.11:.075),N=h(z+.3*x+.65*v+.034*_);if(ee=(1-N)*255,P=(P-44*x)*N*M+T+y*38+b,Q=(Q-85*x)*N*M+T+7*_+b,ie=ie*N*(.31+.69*M)+T+y*19+b,e&&r!=="ice"){let W=Math.min(c[0]/.81,c[1]/.957,c[2]);P+=ee*.73*(c[0]-W*.81),Q+=ee*.73*(c[1]-W*.957),ie+=ee*.73*(c[2]-W),ee*=W}}else if(o===2||o===3||o===15){let z=.77+.24*_-.07*g,N=w*44+H*130+x*36+23*y;P=P*z+N+25,Q=Q*z+N+19*_,ie=ie*z+N+30}else if(o===4||o===5||o===13){let z=.42+.45*_+.18*E+.14*S+w*.55+I*.83+.33*v+.17*Math.sin(E*15+S*4);P=P*z+25,Q=Q*z+24,ie=ie*z+32}else{let z=.69+.4*_+.18*g,N=11*w+12*H+x*15;P=P*z+N,Q=Q*z+N,ie=ie*z+N}i[A]=Math.max(0,Math.min(255,P)),i[A+1]=Math.max(0,Math.min(255,Q)),i[A+2]=Math.max(0,Math.min(255,ie)),i[A+3]=ee}}return i}var or;function co(r){let e=new Map;return(t,n)=>{if(!e.has(t)){let i=gs(t,r,!0);e.set(t,[0,1,2,3,14,15,16].map(s=>[s,i.slice(s<<18,s+1<<18)]))}for(let[i,s]of e.get(t))n(i,s)}}async function Il(){let r=await fetch("mesh.gzdata");if(!r.ok)throw Error("mesh");let e=await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),[t,n]=new Uint32Array(e,0,2);if(t!==192532||n!==263840||e.byteLength!==8+t*25+n*12)throw Error("geometry");return{bytes:e,nv:t,nt:n}}var lo=[1,0,0,0,1,0,0,0,1];function ho(r,e,t){let n=Math.hypot(e,t);if(!r||!n)return lo;let i=e/n,s=-t/n,a=.34*n*r,c=Math.cos(a),h=Math.sin(a),o=c-1;return[1+o*i*i,o*i*s,-h*i,o*i*s,1+o*s*s,-h*s,h*i,h*s,c]}function Zl(r,e,t,n){let i=r.memory.buffer;new Uint8Array(i,r.geo(),e.bytes.byteLength).set(new Uint8Array(e.bytes)),new Uint8Array(i,r.atlas(),t.length).set(t);let s=document.createElement("canvas");s.width=852,s.height=736;let a=s.getContext("2d");a.drawImage(n,0,-112),new Uint8Array(i,r.screen(),852*736*4).set(a.getImageData(0,0,852,736).data),r.init();let c=new Float32Array(i,r.geo()+8,3*e.nv),h=new Float32Array(e.bytes,8,3*e.nv),o=new Float32Array(i,r.geo()+8+12*e.nv,3*e.nv),l=new Float32Array(e.bytes,8+12*e.nv,3*e.nv),f=new Uint8Array(e.bytes,8+24*e.nv+12*e.nt,e.nv),d=[[],[],[]];f.forEach((_,g)=>{let w=3*g;(_===2||_===15)&&c[w+1]<0&&d[1+Math.round(c[w]/.299)].push(w)});let u=!1,m=-1,p="ice",x,v=co(!0);return(_,g,w=-1,H="ice",y)=>{if(p!==H){let ee=vs(H);x=ee&&new Uint32Array(ee.getContext("2d").getImageData(0,0,ee.width,ee.height).data.buffer),v(H,(z,N)=>new Uint8Array(i,r.atlas()+(z<<18),N.length).set(N)),p=H}let[T,M,b,E]=Array.isArray(w)?w:[-1,0,0,0];u&&(c.set(h),o.set(l));for(let ee of new Set([m,T]))if(ee>=0){let z=ee===T?M:0,N=(ee-1)*.299,W=ee===1?-.84:-.772,j=ho(z,b,E);for(let D of d[ee]){let ne=h[D]-N,he=h[D+1]-W,R=h[D+2]-.379;c[D]=N+j[0]*ne+j[3]*he+j[6]*R,c[D+1]=W+j[1]*ne+j[4]*he+j[7]*R-.008*z,c[D+2]=.379+j[2]*ne+j[5]*he+j[8]*R-.047*z;let G=l[D],X=l[D+1],re=l[D+2];o[D]=j[0]*G+j[3]*X+j[6]*re,o[D+1]=j[1]*G+j[4]*X+j[7]*re,o[D+2]=j[2]*G+j[5]*X+j[8]*re}}m=T,u=!!y,y&&(ms(c,y),ms(o,y));let S=Math.min(1080,Math.max(820,Math.round(devicePixelRatio*(_.parentElement?.clientWidth||360))));_.width!==S&&(_.width=_.height=S);let I=r.draw(S,Math.cos(g),Math.sin(g)),A=new Uint32Array(i,I,S*S),P=I+1080*1080*4,Q=r.depthBuffer?.()??P,ie=Q+S*S*4<=i.byteLength&&new Float32Array(i,Q,S*S);if(ie&&ie[0]===-3&&ie[ie.length-1]===-3){for(let ee=0;ee<A.length;ee++)ie[ee]===-3&&(A[ee]=0);x&&so(A,ie,S,g,x,y)}_.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(i,I,S*S*4),S,S),0,0)}}var Pl=`#version 300 es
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
}`,Ll=`#version 300 es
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
}`;function Dl(r,e,{bytes:t,nv:n,nt:i},s,a){let c=e.createProgram();for(let[N,W]of[[e.VERTEX_SHADER,Pl],[e.FRAGMENT_SHADER,Ll]]){let j=e.createShader(N);if(e.shaderSource(j,W),e.compileShader(j),!e.getShaderParameter(j,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(j));e.attachShader(c,j)}if(e.linkProgram(c),!e.getProgramParameter(c,e.LINK_STATUS))throw Error(e.getProgramInfoLog(c));e.useProgram(c);let h=N=>e.getUniformLocation(c,N),o=h("rot"),l=h("width"),f=new Uint8Array(t,8+24*n+12*i,n),d=new Uint32Array(t,8+24*n,i*3),u=[[],[],[]];for(let N=0;N<d.length;N+=3){let W=f[d[N]];u[W===0?2:W===1||W===14||W===16?1:0].push(d[N],d[N+1],d[N+2])}let m=new Uint32Array(d.length),p=0,x=u.map(N=>{let W=p*m.BYTES_PER_ELEMENT;return m.set(N,p),p+=N.length,[N.length,W]});e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW);for(let N=0;N<3;N++)e.enableVertexAttribArray(N),e.vertexAttribPointer(N,N===2?1:3,N===2?e.UNSIGNED_BYTE:e.FLOAT,!1,0,N===2?f.byteOffset:8+N*12*n);e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,m,e.STATIC_DRAW);function v(N,W){e.activeTexture(e.TEXTURE0+W);let j=e.createTexture();return e.bindTexture(N,j),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(N,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(N,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),j}e.uniform1i(h("lcd"),0),e.uniform1i(h("studio"),1),e.uniform1i(h("under"),2);let _=h("printed");e.uniform1i(h("printLayer"),3),v(e.TEXTURE_2D,3),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),v(e.TEXTURE_2D,0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,a),v(e.TEXTURE_2D_ARRAY,1),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA8,256,256,18,0,e.RGBA,e.UNSIGNED_BYTE,s);let g=r.width,w=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,w),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,g,g);let H=()=>{let N=v(e.TEXTURE_2D,2);e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,g,g);let W=e.createFramebuffer();if(e.bindFramebuffer(e.FRAMEBUFFER,W),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,N,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,w),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error("Incomplete material buffer");return{tex:N,fb:W}},y=H(),T=H();e.enable(e.DEPTH_TEST),e.clearColor(1,1,1,0),e.uniform1f(l,g),e.viewport(0,0,g,g);let M=N=>e.drawElements(e.TRIANGLES,x[N][0],e.UNSIGNED_INT,x[N][1]);function b(N,W){e.bindFramebuffer(e.READ_FRAMEBUFFER,N.fb),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,W),e.blitFramebuffer(0,0,g,g,0,0,g,g,e.COLOR_BUFFER_BIT,e.NEAREST)}let E=h("lean"),S=h("cap"),I=h("tilt"),A=h("transmission"),P=co(!1),Q="ice";e.uniform3fv(A,ii.ice.trans);function ie(N,W=-1,j="ice",D){if(Q!==j){let X=vs(j);e.uniform1i(_,X?1:0),X&&(e.activeTexture(e.TEXTURE3),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,X)),e.activeTexture(e.TEXTURE1),P(j,(re,xe)=>e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,re,256,256,1,e.RGBA,e.UNSIGNED_BYTE,xe)),e.activeTexture(e.TEXTURE2),e.uniform3fv(A,ii[j].trans),Q=j}let[ne,he,R,G]=Array.isArray(W)?W:[-1,0,0,0];e.uniformMatrix3fv(E,!1,D||lo),e.uniformMatrix3fv(I,!1,ho(he,R,G)),e.uniform4f(S,(ne-1)*.299,he,R,G),e.uniform2f(o,Math.cos(N),Math.sin(N)),e.bindFramebuffer(e.FRAMEBUFFER,y.fb),e.bindTexture(e.TEXTURE_2D,T.tex),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),M(0),b(y,T.fb),e.bindTexture(e.TEXTURE_2D,y.tex),M(1),b(T,y.fb),e.bindTexture(e.TEXTURE_2D,T.tex),M(2),b(y,null),e.bindFramebuffer(e.FRAMEBUFFER,null)}ie(0);let ee=new Uint8Array(128);e.readPixels(Math.floor(g*.79),Math.floor(g*.425),1,32,e.RGBA,e.UNSIGNED_BYTE,ee);let z=0;for(let N=0;N<ee.length;N+=4)ee[N+1]>108&&ee[N+2]>140&&z++;if(e.getError()!==e.NO_ERROR||z<16)throw Error("Missing transmission in material preview");return(N,W,j,D,ne)=>{if(e.isContextLost())throw Error("context lost");ie(W,j,D,ne),N.width!==g&&(N.width=N.height=g);let he=N.getContext("2d");he.clearRect(0,0,g,g),he.drawImage(r,0,0)}}async function uo(r){let e=document.createElement("canvas");e.width=e.height=Math.min(1280,Math.max(1e3,Math.round(460*devicePixelRatio)));let t=Il(),n=fetch("raster.wasm").then(f=>f.arrayBuffer()).then(f=>WebAssembly.compile(f)).catch(()=>null),i=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!1,depth:!1,antialias:!1}),s=gs(),a=await t,c,h;if(i)try{c=Dl(e,i,a,s,r)}catch(f){console.warn(f)}let o=await n,l=()=>{if(!o)throw Error("Software renderer unavailable");return h??=Zl(new WebAssembly.Instance(o).exports,a,s,r)};return c||(c=l()),or=(f,d,u,m,p)=>{let x=io(m);try{c(f,d,m,p,x)}catch(v){console.warn(v),c=l(),c(f,d,m,p,x)}ro(f,x)}}var Ms,fo,po;function cr(r,e,t=0){if(!or||!Object.hasOwn(ii,e))return!1;Ms??=document.createElement("canvas"),(e!==fo||t!==po)&&(or(Ms,t,!1,-1,e),fo=e,po=t);let n=r.getContext("2d"),i=r.width;n.clearRect(0,0,i,i),n.drawImage(Ms,0,0,i,i);let s=Math.cos(t),a=document.querySelector(".room canvas.scene");return s>.09&&a?.width&&a.height&&!a.closest(".static-room")&&(n.save(),n.translate(i*(.5+.12*Math.sin(t)),i*(.5+.206/3)),n.scale(i*s/3,i/3),n.beginPath(),n.roundRect(-.56,-.484,1.12,.968,.064),n.clip(),n.drawImage(a,-.56,-.484,1.12,.968),n.restore()),!0}var lr=-.28,kl=2*Math.PI,Nl=(r,e)=>Math.atan2(Math.sin(e-r),Math.cos(e-r));function mo(r,e,t,n){let i=r.querySelector("canvas"),s=r.querySelector("img"),a=e.querySelector("span"),c=r.getRootNode().querySelector("#gesture"),h,o,l,f,d,u,m,p,x;function v(){clearTimeout(d),h&&!f&&(f=requestAnimationFrame(_))}function _(y){if(f=0,!h)return;let T=Math.max(0,Math.min(y-u,70));if(u=y,l){let{from:S,distance:I,time:A,ms:P}=l,Q=Math.max(0,Math.min((y-A)/P,1));m=S+I*Q*Q*(3-2*Q),Q===1&&(l=null)}else if(!o&&p){let S=Math.exp(-T*.0054);m+=p*(1-S)/.0054,p*=S,Math.abs(p)<8e-5&&(p=0)}let M=!!(l||p||o),b=Math.cos(m)<0,E=cr(i,h.key,m);b!==x&&(x=b,a.textContent=x?"表面を見る":"裏面を見る",E||n(s,h,x)),c.hidden=!E,s.hidden=E,M&&!o?v():(!E||!t&&!b)&&(d=setTimeout(v,E?75:400))}function g(y,T){p=0,t?(m+=y,l=null):l={time:performance.now(),from:m,distance:y,ms:T},v()}function w(){let y=(Math.floor(m/Math.PI+.5)+1)*Math.PI;g(y-m,830)}e.onclick=w,r.onclick=y=>{y.detail||w()},r.onkeydown=y=>{(y.key==="ArrowRight"||y.key==="ArrowLeft")&&(y.preventDefault(),g(y.key==="ArrowLeft"?-Math.PI/6:Math.PI/6,220))},r.onpointerdown=y=>{!y.isPrimary||y.button!==0||(r.setPointerCapture(y.pointerId),o={id:y.pointerId,x:y.clientX,last:y.clientX,time:y.timeStamp,from:m,moved:!1},p=0,l=null)},r.onpointermove=y=>{if(!o||o.id!==y.pointerId)return;let T=y.clientX-o.x;if(!o.moved&&Math.abs(T)<4)return;o.moved=!0;let M=kl/(r.clientWidth*.94);m=o.from+T*M;let b=(y.clientX-o.last)*M/Math.max(8,y.timeStamp-o.time);p=Math.max(-.022,Math.min(.022,.45*p+.55*b)),o.time=y.timeStamp,o.last=y.clientX,v()},r.onpointerup=y=>{if(!o||o.id!==y.pointerId)return;let T=o;if(o=null,!T.moved){w();return}(t||y.timeStamp-T.time>85)&&(p=0),v()},r.onpointercancel=r.onlostpointercapture=y=>{o?.id===y.pointerId&&(p=0,o=null,v())};function H(){cancelAnimationFrame(f),clearTimeout(d),f=0,o=l=h=null,p=0}return{start(y,T){H(),h=y,x=null,i.width=i.height=Math.min(1080,Math.ceil(r.clientWidth*Math.max(2,devicePixelRatio))),s.hidden=!0,u=performance.now(),m=T&&!t?lr:0,m&&(l={time:u,from:m,distance:-m,ms:720}),_(u)},returnToShelf(){o=null,g(Nl(m,lr),520)},stop:H}}var xn=r=>'<svg class="pic" viewBox="0 0 24 24" aria-hidden="true" data-print="'+r+'">'+Mn[r]+"</svg>",yn=r=>r.toLocaleString("ja-JP")+" pt",hr=new WeakMap;function vo(r,e){let t=0,n=[350,1100];r.style.opacity="0",delete r.dataset.failed;function i(){r.onload=r.onerror=null}function s(){r.onload===s&&(r.style.opacity="",i())}function a(){if(r.onerror===a){if(t===n.length){r.dataset.failed="1",i();return}setTimeout(()=>{r.onerror===a&&r.isConnected&&(r.src=e)},n[t++])}}r.onload=s,r.onerror=a,r.src=e}function go({viewer:r,asset:e,store:t,reduced:n,roomMount:i,spotlight:s}){if(hr.has(r))return hr.get(r);let a=document.createElement("div");a.dataset.ppShop="1";let c=a.attachShadow({mode:"open"});c.innerHTML=`
 <style>${sr}
${Ya}
${$a}</style>
 <dialog class="shop" aria-labelledby="panelTitle">
  <div class="bar">
   <button class="cap" id="back" aria-label="戻る">${xn("back")}</button>
   <h2 tabindex="-1" id="panelTitle">端末ショップ</h2>
   <button class="cap" id="close" aria-label="閉じる">${xn("cross")}</button>
  </div>
  <div class="surfaces">
   <section class="content" id="list">
    <nav aria-label="種類">
     <i class="lens"></i><button>カラー</button><button>スペシャル</button><button>所持中</button>
    </nav>
    <div class="wallet ink">${xn("wallet")}<span>所持ポイント</span><small>（試作）</small><b id="balance"></b></div>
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
      <button class="cap" id="left" aria-label="前の端末">${xn("back")}</button>
      <button class="cap" id="right" aria-label="次の端末">${xn("next")}</button>
     </div>
     <div class="rotate">
      <small id="gesture">左右にドラッグして回転</small>
      <button id="turn">
       <svg class="pic" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7C-4 9 2 17 12 17s16-8 3-10m3-3-3 3 3 3"/></svg>
       <span>裏面を見る</span>
      </button>
     </div>
     <div class="imprintArea ink">
      <div class="caption">${xn("device")}<h2 tabindex="-1" id="name"></h2></div>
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
 </dialog>`;let h=document.createElement("button");h.type="button",h.className="pp-shop-key",h.title="端末ショップ",h.setAttribute("aria-label",h.title),h.setAttribute("aria-haspopup","dialog"),h.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8a9.2 9.2 0 1 0 0 18.4c1.9 0 2.7-1.6 1.6-3.1-1.6-2.3.1-3.9 2.5-3.9h1.8c2.3 0 3.4-1.4 3.4-3.5C21.3 6.2 16.8 2.8 12 2.8Z"/><g fill="currentColor" stroke="none"><circle cx="7.1" cy="12.6" r="1.35"/><circle cx="9.3" cy="8.1" r="1.35"/><circle cx="14.7" cy="7.7" r="1.35"/></g></svg>';let o=document.createElement("style");o.textContent=".pp-shop-key{display:grid;place-items:center;position:absolute;right:3%;bottom:4%;width:44px;height:44px;z-index:3;touch-action:manipulation;background:none;border:none;padding:0;color:var(--mute,#596273);cursor:pointer}.pp-shop-key svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.72}.viewer:has(.pp-shop-key):not(:has(.stage.open)):not(.in-hand) .inspect{bottom:calc(4% + 45px)}.viewer:has(.stage.open) .pp-shop-key,.viewer.in-hand .pp-shop-key{display:none}html.pp-shop-open{overflow:hidden}",document.head.append(o),document.body.append(a),r.append(h);let l=Y=>c.querySelector(Y),f=l("dialog"),d=l("#list"),u=l(".grid"),m=[...c.querySelectorAll("nav button")],p=l("#detail"),x=l(".big"),v=l("#action"),_=l("#buy"),g=Y=>Y.focus({preventScroll:!0}),w=(Y,ae)=>e("d"+Nn.indexOf(Y)+"-"+Number(ae)+".webp"),H=mo(x,l("#turn"),n,(Y,ae,de)=>vo(Y,w(ae,de))),y=new Map,T=0,M=[],b=null,E=!1,S=!1,I,A,P,Q=(Y,ae)=>ae.owned.includes(Y.id),ie=(Y,ae)=>ae.equipped===Y.id?"使用中":Q(Y,ae)?"所持中":"";function ee(Y){let ae=document.createElement("button");return ae.className="pedestal",ae.innerHTML=Qa(Y)+`
    <span class="offer ink">
     ${xn("device")}<span class="offer-state"></span>
     <b>${yn(Y.price)}</b>${xn("next")}
    </span>`,ae.onclick=()=>he(Y),ae}function z(){if(!f.open||b)return;let Y=M.filter(ve=>!y.get(ve).dataset.rendered);if(!Y.length)return;let ae=Y.find(ve=>y.get(ve).querySelector("img").hidden)||Y[0],de=y.get(ae),Re=de.querySelector("canvas"),Ne=de.querySelector("img"),De=Math.min(420,Math.ceil(Re.offsetWidth*Math.max(2,devicePixelRatio)));if(Re.width=Re.height=De,cr(Re,ae.key,lr))de.dataset.rendered="1",Ne.hidden=!0;else if((Ne.hidden||Ne.dataset.failed)&&(Ne.hidden=!1,vo(Ne,w(ae,!1))),!Y.some(ve=>y.get(ve).querySelector("img").hidden)){P=setTimeout(z,500);return}I=requestAnimationFrame(z)}function N(){let Y=t.state();l("#balance").textContent=yn(Y.balance);for(let de of c.querySelectorAll(".warning"))de.hidden=Y.persistent,de.textContent="保存できないため、変更はこのページを開いている間だけ有効です。";M=Ka.filter(de=>T===0?!de.pattern:T===1?de.pattern:Q(de,Y));for(let de of M){y.has(de)||y.set(de,ee(de));let Re=y.get(de),Ne=ie(de,Y);Re.dataset.state=Ne,Re.querySelector(".offer-state").textContent=Ne||"未所持"}let ae=M.map(de=>y.get(de));(ae.length!==u.children.length||ae.some((de,Re)=>de!==u.children[Re]))&&u.replaceChildren(...ae),cancelAnimationFrame(I),clearTimeout(P),b?S||D():I=requestAnimationFrame(z)}function W(Y){T=Y,j(!1),m.forEach((ae,de)=>ae.setAttribute("aria-pressed",de===T)),l(".lens").style.transform="translateX("+T*100+"%)",N(),d.scrollTop=0}m.forEach((Y,ae)=>Y.onclick=()=>W(ae));function j(Y){l("#reset").hidden=Y,l("#askReset").hidden=!Y,Y&&(l("#keep").focus(),d.scrollTop=d.scrollHeight)}l("#reset").onclick=()=>j(!0),l("#keep").onclick=()=>{j(!1),g(l("#reset"))},l("#restore").onclick=()=>{t.reset(),W(0),g(m[0])};function D(Y=!1){let ae=t.state(),de=b,Re=Q(de,ae),Ne=ae.equipped===de.id,De=de.price-ae.balance;(Re||De>0)&&(E=!1),l("#name").textContent=de.name,l("#model").textContent=de.model,l("#status").textContent=ie(de,ae),l("#price").textContent=yn(de.price),l("#message").textContent=E?"この端末を購入しますか？":Y?"購入しました":!Re&&De>0?"あと "+yn(De)+" 必要です":"",l("#calculation").textContent=E?"購入後の残高　"+yn(ae.balance)+" → "+yn(ae.balance-de.price):"所持ポイント（試作）　"+yn(ae.balance),v.hidden=E,v.disabled=Ne||!Re&&De>0,v.textContent=Ne?"使用中":Re?"着せ替える":yn(de.price)+" で購入する",l("#buy").hidden=l("#cancel").hidden=!E,l("#left").hidden=l("#right").hidden=M.length<2||E}v.onclick=()=>{S||!b||(Q(b,t.state())?t.equip(b.id).ok?me():D():(E=!0,D(),E&&l("#cancel").focus()))},l("#cancel").onclick=()=>{E=!1,D(),v.focus()},_.onclick=()=>{if(!E||!b||S)return;E=!1;let Y=t.buy(b.id);D(Y.ok),v.focus()};function ne(Y,ae=!1){A?.cancel();let de=y.get(Y).querySelector(".toy");de.style.visibility="hidden";let Re=de.getBoundingClientRect(),Ne=x.getBoundingClientRect(),De=Re.x+Re.width/2-Ne.x-Ne.width/2,ve=Re.y+Re.height/2-Ne.y-Ne.height/2,Qe=[{transform:"translate("+De+"px,"+ve+"px) scale("+Re.width/Ne.width+") rotate(10deg)"},{transform:"translate(0,-3px) scale(1.014) rotate(-2deg)",offset:.74},{transform:"none"}];n||(ae&&(Qe.reverse(),Qe[1].offset=.16),A=x.animate(Qe,{duration:ae?600:900,fill:"both",easing:ae?"cubic-bezier(.45,0,.14,1)":"cubic-bezier(.18,.62,.24,1)"}))}function he(Y,ae=0){S||(b&&(y.get(b).querySelector(".toy").style.visibility=""),b=Y,E=!1,D(),d.inert=!0,p.hidden=!1,p.scrollTop=0,l("#back").style.visibility="",H.start(Y,!ae),ae?n||(A?.cancel(),A=x.animate([{opacity:.3,transform:"translateX("+ae*42+"px) scale(.96)"},{opacity:1,transform:"none"}],{duration:480,easing:"cubic-bezier(.2,.74,.24,1)"})):(g(l("#name")),ne(Y)))}function R(Y){b&&!E&&he(M[(M.indexOf(b)+Y+M.length)%M.length],Y)}l("#left").onclick=()=>R(-1),l("#right").onclick=()=>R(1);function G(){S=!1,E=!1;for(let Y of u.querySelectorAll(".toy"))Y.style.visibility="";d.classList.remove("returning"),A?.cancel(),A=null,H.stop(),p.hidden=!0,p.inert=!1,p.classList.remove("returning"),d.inert=!1,l("#back").style.visibility="hidden",b=null}let X=Xa(c,{trigger:h,asset:e,close:me,roomMount:i,spotlight:s});function re(){if(X.back()||S)return;if(E){l("#cancel").click();return}if(!b){me();return}let Y=y.get(b),ae=()=>{G(),N(),g(Y.isConnected?Y:m[T])};if(n||!Y.isConnected){ae();return}S=!0;let de=Y.getBoundingClientRect(),Re=d.getBoundingClientRect();(de.bottom>Re.bottom||de.top<Re.top)&&(d.scrollTop+=de.top-Re.top+(de.height-Re.height)/2),d.classList.add("returning"),p.classList.add("returning"),p.inert=!0,H.returnToShelf(),ne(b,!0),A.onfinish=ae}l("#back").onclick=re,f.oncancel=Y=>{Y.preventDefault(),re()},f.onclick=Y=>{if(Y.target!==f)return;let ae=f.getBoundingClientRect();(Y.clientX<ae.left||Y.clientX>ae.right||Y.clientY<ae.top||Y.clientY>ae.bottom)&&me()};function xe(){f.open||document.querySelector(":modal")||(G(),f.showModal(),h.setAttribute("aria-expanded","true"),document.documentElement.classList.add("pp-shop-open"),W(0),g(l("#panelTitle")))}function me(){f.open&&(cancelAnimationFrame(I),clearTimeout(P),X.reset(),f.close(),G(),document.documentElement.classList.remove("pp-shop-open"),h.setAttribute("aria-expanded","false"),h.isConnected&&g(h))}h.onclick=xe,l("#close").onclick=me;let Me=t.subscribe(()=>{f.open&&N()}),Ce={open:xe,close:me,trigger:h,destroy(){me(),Me(),h.remove(),a.remove(),o.remove(),hr.delete(r)}};return hr.set(r,Ce),Ce}function Mo({viewport:r,paint:e,reduced:t}){let n=document.createElement("style");n.textContent=Ba,document.head.append(n);let i=no(window),{trigger:s,close:a}=go({viewer:r,store:i,reduced:t,asset:o=>new URL("./shop/"+o,import.meta.url).href});s.classList.add("color-key");let c;function h({equipped:o}){if(c===o)return;c=o;let l=Nn.find(f=>f.id===o);r.dataset.shell=l.key,s.setAttribute("aria-description","現在は"+l.name),e()}return h(i.state()),i.subscribe(h),{close:a,watchBalance(o){return o(i.state().balance),i.subscribe(({balance:l})=>o(l))},color:o=>rr(o)??eo(c,o),enable(o){s.hidden=!o}}}var xo=`.hand-lcd,.hardware,.hand-badge,.hand-status{display:none}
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
`;var It=(r,e,t)=>"M"+(r-t)+" "+e+"a"+t+" "+t+" 0 1 0 "+2*t+" 0a"+t+" "+t+" 0 1 0 "+-2*t+" 0Z",$t=(r,e,t,n,i)=>"M"+(r+i)+" "+e+"h"+(t-2*i)+"q"+i+" 0 "+i+" "+i+"v"+(n-2*i)+"q0 "+i+" "+-i+" "+i+"h"+(2*i-t)+"q"+-i+" 0 "+-i+" "+-i+"v"+(2*i-n)+"q0 "+-i+" "+i+" "+-i+"Z",yo=Object.fromEntries(Object.entries(ni).map(([r,e])=>[r,e.line]));Object.assign(yo,{mail:$t(2,4.5,20,15,3.6)+"M2.7 6.6 10.1 12Q12 13.4 13.9 12L21.3 6.6",home:"M3 11Q3 9 5 7.6L10 3.7Q12 2 14 3.7L19 7.6Q21 9 21 11V18Q21 21 18 21H15V16A3 3 0 0 0 9 16V21H6Q3 21 3 18Z",heart:"M12 21C10 19 2 14 2 8.8C2 3 8 1.3 12 6.4C16 1.3 22 3 22 8.8C22 14 14 19 12 21Z",device:"M12 4C7 4 3.8 11 3.8 15.1C3.8 24.5 20.2 24.5 20.2 15.1C20.2 11 17 4 12 4ZM13 4Q13.7 2 16 2"+$t(8,9,8,6,1.6)+"M9 18h.1m2.9 0h.1m2.9 0h.1",settings:"M2.5 7H6m6 0h9.5M2.5 17H12m6 0h3.5"+It(9,7,3)+It(15,17,3),people:It(8.5,7.5,4)+"M2 21Q2 14 8.5 14T15 21M16 4a3.6 3.6 0 0 1 0 7.2M17.5 14.3Q22 15 22 20",room:"M10 3Q12 2 14 3L20 6Q22 7 22 9V15Q22 17 20 18L14 21Q12 22 10 21L4 18Q2 17 2 15V9Q2 7 4 6ZM2.6 7.4 12 12.2 21.4 7.4M12 12.2V21",bell:"M12 3Q18.5 3 18.5 10C18.5 14 23.5 17.8 18 17.8H6C.5 17.8 5.5 14 5.5 10Q5.5 3 12 3ZM10 21Q12 22.8 14 21",sharing:"M7 10V7a5 5 0 0 1 10 0V10"+$t(4,10,16,11,3)+"M12 14v2.5",reply:"M3 11 10 4V8C17 8 21 12 21 20Q17 14 10 14V18Z",edit:"M3 20 4 16 16 4C19 1 23 5 20 8L8 20 4 21Q2.8 21.2 3 20ZM14 6 18 10",photo:$t(2,4,20,16,3)+"M2 16 7 11Q8 10 9 11L13 15 15 13Q16 12 17 13L22 17M15 8h.2",pin:"M12 22C10 20 4.5 15.5 4.5 10A7.5 7.5 0 1 1 19.5 10C19.5 15.5 14 20 12 22Z"+It(12,10,2.7),train:$t(4,2.6,16,16.4,5)+"M4 11H20M9 6h6M8 15h.1M16 15h.1M8 19l-2 3M16 19l2 3",cat:"M2 13 5 4Q6 1 8 4L11 8H13L16 4Q18 1 19 4L22 13Q24 21 12 21T2 13ZM7.4 13v1.3m9.2-1.3v1.3M10 17q1 1 2 0 1 1 2 0"});var Fl={mail:$t(2,5,20,14,1)+"M2.65 5.8 11.3 12.55Q12 13.1 12.7 12.55L21.35 5.8",home:"M1.5 11.1 12 2.7 22.5 11.1M4.4 8.8V21H10V14H14V21H19.6V8.8",date:$t(3,4.5,18,16.5,1.4)+"M7.7 1.7V7M16.3 1.7V7M3 9.7H21M6.6 13.6H9M10.8 13.6H13.2M15 13.6H17.4M6.6 17.3H9M10.8 17.3H13.2",heart:"M12 20.6 3.9 12.5A5.15 5.15 0 0 1 11.2 5.2L12 6 12.8 5.2A5.15 5.15 0 0 1 20.1 12.5Z",device:"M12 4.4C7.8 4.4 3.7 11.1 3.7 15.1C3.7 24.3 20.3 24.3 20.3 15.1C20.3 11.1 16.2 4.4 12 4.4ZM13.5 4.6Q14.3 2.9 16.2 2.2"+$t(7.8,9.4,8.4,5.4,.7)+"M8 17.9h1.8m1.3 0h1.8m1.3 0H16",room:"M2.5 7.5 12 2.7 21.5 7.5V16.6L12 21.4 2.5 16.6ZM2.5 7.5 12 12.3 21.5 7.5M12 12.3V21.4M12 2.7V7.7",settings:"M2 7H6.4M11.6 7H22M2 17H12.4M17.6 17H22"+It(9,7,2.6)+It(15,17,2.6),cat:"M2.2 14 5.3 3H6.7L10 8H14L17.3 3H18.7L21.8 14Q22 17 19 19Q16.6 20.7 12 20.7T5 19Q2 17 2.2 14ZM7.6 12.4v3.1m8.8-3.1v3.1M10 16.5Q11 18 12 16.5Q13 18 14 16.5",people:It(8,7.5,3.6)+"M2 21V19A5 5 0 0 1 7 14H9A5 5 0 0 1 14 19V21ZM15 4A3.6 3.6 0 0 1 15 11.2M16 14H17Q22 14 22 19V21H17",user:It(12,7.4,4.2)+"M4.5 21V19Q4.5 14.2 12 14.2Q19.5 14.2 19.5 19V21Z",pin:"M12 22 6.2 14A7.2 7.2 0 1 1 17.8 14Z"+It(12,9.65,2.65),train:$t(4,2.5,16,16,3)+"M4 6.5H20M4 12H20M12 6.5V12M7 15.3H9.3M14.7 15.3H17M8 18.5 5 22M16 18.5 19 22",wallet:"M20 7V3.5H4.75A1.75 1.75 0 0 0 3 5.25V19Q3 20.5 4.5 20.5H21V7H4.75A1.75 1.75 0 0 1 3 5.25M21 11H17A2.75 2.75 0 0 0 17 16.5H21",ticket:"M2 5H22V9.5A2.5 2.5 0 0 0 22 14.5V19H2V14.5A2.5 2.5 0 0 0 2 9.5ZM14.5 5V8M14.5 10.5V13.5M14.5 16V19",bell:"M12 1.6V4M3 17.5 5.8 14.7V10.2a6.2 6.2 0 0 1 12.4 0V14.7L21 17.5ZM9.5 20A2.56 2.56 0 0 0 14.5 20",sharing:$t(4.3,10,15.4,11,1)+"M7.4 10V7A4.6 4.6 0 1 1 16.6 7V10M12 13.5V17.5",photo:$t(2,4.5,20,15,1.3)+"M2 17 8 11 13.4 16.4 16.7 13.1 22 18.4"+It(15.4,9,1.1),book:"M2 4H8.5Q11 4 12 6Q13 4 15.5 4H22V19H15.5Q13 19 12 21Q11 19 8.5 19H2ZM12 6V21",chat:"M2 3H16V13H9L5 16.5V13H2ZM10 16V18H16L20 21.5V18H22V8H19",reply:"M2 11.5 10 4.5V8.2H12.5Q21 8.2 21 17V19.6Q17.7 14.8 12.5 14.8H10V18.5Z",edit:"M3 21V16.6L16.7 2.9Q17.3 2.3 17.9 2.9L21.1 6.1Q21.7 6.7 21.1 7.3L7.4 21ZM14.2 5.4 18.6 9.8M3 16.6 7.4 21",zoom:It(10,10,7.35)+"M15.2 15.2 21.8 21.8M6.1 10H13.9M10 6.1V13.9",trash:"M2 6.5H22M8.5 6.5V3H15.5V6.5M5 6.5 6 21H18L19 6.5M10 10V17.5M14 10V17.5",eye:"M2 12Q6.2 4.8 12 4.8T22 12Q17.8 19.2 12 19.2T2 12Z"+It(12,12,3.4),external:"M12 4H3.5V20.5H20V12M14 3H21V10M21 3 10.5 13.5",check:"M3.5 12 9.4 17.9 20.5 6.8",plus:"M12 3.5V20.5M3.5 12H20.5",minus:"M3.5 12H20.5",cross:"M5 5 19 19M5 19 19 5",back:"M15.7 4.5 8.2 12 15.7 19.5",next:"M8.3 4.5 15.8 12 8.3 19.5",stack:"M2 7.6 12 2.6 22 7.6 12 12.6ZM2 12 12 17 22 12M2 16.4 12 21.4 22 16.4",clock:It(12,12,9.2)+"M12 5.8V12L16.8 14.8"},Rt=(r,e,t,n,i)=>"M"+(r+i)+" "+e+"h"+(t-2*i)+"l"+i+" "+i+"v"+(n-2*i)+"l-"+i+" "+i+"h"+(2*i-t)+"l-"+i+" -"+i+"v"+(2*i-n)+"Z",Ol={mail:Rt(2,5,20,14,1)+"M3 6 10 12H14L21 6",home:"M2 11 11 3H13L22 11M5 9V21H10V15H14V21H19V9",date:Rt(3,5,18,16,2)+"M8 2V7M16 2V7M3 10H21M7 14H9M11 14H13M15 14H17M7 17.5H9M11 17.5H13M15 17.5H17",heart:"M12 21 2 11V7L5 4H9L12 7 15 4H19L22 7V11Z",device:"M10 5H14L17 8 20 14V18L17 21H7L4 18V14L7 8ZM13 5 16 2H18M8 10H16V15H8ZM8 18H10M11 18H13M14 18H16",room:"M2 8 11 3H13L22 8V16L13 21H11L2 16ZM2 8 11 13H13L22 8M12 13V21M12 3V8",settings:"M2 7H6M12 7H22M2 17H12M18 17H22"+Rt(6,4,6,6,2)+Rt(12,14,6,6,2),cat:"M2 13 5 3H7L10 8H14L17 3H19L22 13V17L18 21H6L2 17ZM7 12V15M17 12V15M10 16V17H14V16",people:Rt(5,4,7,7,2)+"M2 21V18L6 14H11L15 18V21ZM15 4H18L20 6V9L18 11H15M16 14H18L22 18V21H18",user:Rt(8,3,8,8,2.5)+"M4 21V18L8 14H16L20 18V21Z",pin:"M12 22 5 13V7L9 3H15L19 7V13Z"+Rt(9.5,7.5,5,5,1),train:Rt(4,3,16,16,3)+"M4 11H20M8 7H16M7 15H9M15 15H17M8 19 5 22M16 19 19 22",wallet:"M19 7V3H5L3 5V19L5 21H21V7H5L3 5M21 11H16L14 13V15L16 17H21",ticket:"M2 5H22V9L20 11V13L22 15V19H2V15L4 13V11L2 9ZM14 5V8M14 11V13M14 16V19",bell:"M12 2V5M3 18V17L6 14V9L10 5H14L18 9V14L21 17V18ZM10 21H14",sharing:Rt(4,10,16,11,2)+"M7 10V6L10 3H14L17 6V10M12 14V18",photo:Rt(2,4,20,16,2)+"M2 17 8 11 13 16 16 13 22 19M14 9H17",book:"M2 4H9L12 6 15 4H22V19H15L12 21 9 19H2ZM12 6V21",chat:"M2 5 4 3H14L16 5V11L14 13H8L4 17V13H2ZM10 16 12 18H16L20 22V18H22V10L20 8H19",reply:"M2 11 10 4V8H15L19 10 22 15V20L17 16 14 15H10V19Z",edit:"M3 21V16L16 3H18L21 6V8L8 21ZM14 5 19 10",zoom:Rt(3,3,14,14,4)+"M15 15 22 22M6 10H14M10 6V14",trash:"M2 6H22M8 6V3H16V6M5 6V19L7 21H17L19 19V6M10 10V17M14 10V17",eye:"M2 12 9 5H15L22 12 15 19H9Z"+Rt(9,9,6,6,2),external:"M12 5H5L3 7V19L5 21H18L20 19V12M14 3H21V10M21 3 10 14",check:"M3 12 9 18 21 6",plus:"M12 3V21M3 12H21",minus:"M3 12H21",cross:"M5 5 19 19M5 19 19 5",back:"M16 5H14L7 12 14 19H16",next:"M8 5H10L17 12 10 19H8",stack:"M2 8 10 3H14L22 8 14 13H10ZM2 12 10 17H14L22 12M2 16 10 21H14L22 16",clock:Rt(3,3,18,18,5)+"M12 6V12L16 16"},bo={a:yo,b:Fl,c:Ol};for(let r of Object.values(bo))r.like=r.heart;var jp=Object.keys(ni);function Bl(r,e){if(e==="lcd")return'<path d="'+ni[r][24]+'" fill="currentColor" stroke="none"/>';let t=bo[e];if(!t?.[r])throw Error("Missing "+e+"/"+r);let n={a:1.7,b:1.85,c:2}[e];return'<path fill="'+(r==="like"?"currentColor":"none")+'" stroke="currentColor" stroke-width="'+n+'" stroke-linecap="'+(e==="a"?"round":"butt")+'" stroke-linejoin="round" d="'+t[r]+'"/>'}function _o(r,e,t=24){return'<svg viewBox="0 0 24 24" width="'+t+'" height="'+t+'" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+Bl(r,e)+"</svg>"}var wo=`/* Project about the same LCD centre as the handheld (40.7333% + 32.2667% / 2). */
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
`;var So="cubic-bezier(.42,0,.18,1)",ys=870,ur=ys+1090,xs=r=>kn.find(e=>e.id===r&&e.id!==0&&!e.owner&&!e.invited&&Ei(e)),Eo=r=>r.focus({preventScroll:!0});function To({detail:r,body:e,panel:t,pad:n,badge:i,reduced:s,change:a,ready:c}){let h=document.createElement("style");h.textContent=wo,document.head.append(h);let o=t.querySelector(".lcd-picker"),l,f=!1,d,u,m=[],p=(M,b,E)=>{let S=M.animate(b,{duration:E,fill:"both",id:"communication"});return m.push(S),S};function x(){f=!1,cancelAnimationFrame(d);for(let M of m)M.onfinish=null,M.cancel();m.length=0,u?.remove(),u=null,r.removeAttribute("data-communicating"),i.removeAttribute("aria-label"),e.inert=!1}function v(){x(),l=null}function _(){if(!l)return;let{restore:M}=l;v(),a(0),o.hidden=!1,n.inert=!0,M(),s||e.animate([{opacity:.45},{opacity:1}],{duration:180,easing:"ease-out"})}function g(){let M=document.createElement("div"),b=document.createElement("div");M.className="lcd-departure",b.className="lcd-source",M.inert=!0,M.setAttribute("aria-hidden","true");let E=e.cloneNode(!0),S=e.querySelectorAll("canvas");E.querySelectorAll("[id]").forEach(A=>A.removeAttribute("id")),E.querySelectorAll("canvas").forEach((A,P)=>{A.getContext("2d").drawImage(S[P],0,0)});let I=document.createElement("div");return I.className="lcd-grid",E.querySelector(".hand-lcd").append(I),b.append(E),M.append(b),r.append(M),u=M,{source:E,grid:I}}function w(M){if(M===l){if(!xs(M.demoId)){_();return}x(),a(M.demoId),Eo(e)}}function H(M){if(l!==M)return;if(!xs(M.demoId)){_();return}if(s){o.hidden=!0,n.inert=!1,w(M);return}let{source:b,grid:E}=g();o.hidden=!0,n.inert=!1,a(M.demoId),r.setAttribute("data-communicating",""),i.lastChild.textContent=" 取り消す",i.setAttribute("aria-label","通信を取り消す"),Eo(i);let S=r.clientHeight/e.offsetWidth,I=Math.min(.48,S*.658),A=Math.max(1.86,S/.239);p(u,[{maskPosition:"0px 0px"},{maskPosition:"0px -96px"}],200),p(b.querySelector(":scope > canvas"),[{opacity:1},{opacity:0}],465),p(b.querySelector(".hardware"),[{opacity:1},{opacity:0}],185),p(b,[{transform:"scale(1)",easing:So},{transform:"scale("+A+")"}],845),p(E,[{opacity:0},{opacity:1}],235),p(u,[{opacity:1},{opacity:1,offset:.54},{opacity:0}],ys);let P=p(e,[{transform:"scale(.19)",opacity:0},{transform:"scale(.19)",opacity:0,offset:175/ur,easing:"cubic-bezier(.33,.04,.16,1)"},{transform:"scale(.305)",opacity:1,offset:432/ur,easing:"cubic-bezier(.22,.68,.18,1)"},{transform:"scale("+I+")",opacity:1,offset:ys/ur,easing:So},{transform:"scale(1)",opacity:1}],ur);P.onfinish=()=>w(M)}function y(M){if(l||M.panel!==t||!xs(M.demoId)||!o||o.hidden||o.dataset.key!=="people"||!r.open){M.restore();return}l=M,f=!0,e.inert=!0;let b=()=>{if(M===l){if(!c()){d=requestAnimationFrame(b);return}H(M)}};s?b():d=requestAnimationFrame(b)}let T;return o.addEventListener("pointerdown",M=>{M.isPrimary&&o.dataset.key==="people"&&(T={id:M.pointerId,x:M.clientX,y:M.clientY,button:M.target.closest("button")})}),o.addEventListener("pointermove",M=>{T?.id===M.pointerId&&Math.hypot(T.x-M.clientX,T.y-M.clientY)>8&&(T=null)}),o.addEventListener("pointercancel",()=>T=null),o.addEventListener("click",M=>{if(o.dataset.key!=="people")return;let b=T;T=null,(M.pointerType||M.detail)&&b?.button!==M.target.closest("button")&&(M.preventDefault(),M.stopImmediatePropagation())},!0),document.addEventListener("visibilitychange",()=>{document.hidden&&f&&_()}),{open:y,stop:v,back:_,get busy(){return f}}}var Ao=r=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+ni[r][24]+'"/></svg>',Un=[["mail","お手紙"],["book","本棚"],["heart","ふれあい"],["people","通信"],["wallet","おさいふ"]],Vl=["SELECT","ENTER","BACK"];function bs({detail:r,canvas:e,large:t,room:n,stage:i,reduced:s,paint:a,tap:c,hello:h,turn:o,face:l}){let f=document.createElement("style");f.textContent=xo,document.head.append(f);let d=r.querySelector(".turn"),u=r.querySelector(".close"),m=(C,te,se,Ze="")=>{let Be=document.createElement(te);return Be.className=se,Be.innerHTML=Ze,C.append(Be),Be},p=m(d,"div","hand-lcd"),x=m(p,"button","touch-room");x.setAttribute("aria-label","液晶をタップでメニュー、ドラッグで部屋を回転");let v=m(p,"div","lcd-menu"),_=m(v,"span","lcd-title");_.setAttribute("aria-live","polite");let g=Un.map(([C,te],se)=>{let Ze=m(v,"button","lcd-choice",nr(C));return Ze.dataset.item=C,Ze.setAttribute("aria-label",te),Ze.onclick=()=>{b&&!S&&!A&&Fe.menu(),M=se,de()},Ze}),w=m(d,"div","hardware"),H=Vl.map((C,te)=>{let se=m(w,"button","cap-key",'<i aria-hidden="true"></i><span>'+C+"</span>");return se.setAttribute("aria-label",C+"　"+["選択","決定","戻る"][te]),se}),y=m(r,"button","hand-badge"),T=m(r,"span","hand-status");T.setAttribute("role","status");let M=0,b=!1,E=-1,S=0,I=!1,A=!1,P,Q,ie,ee=0,z,N,W,j,D=i.parentElement,ne=Mo({viewport:D,paint:a,reduced:s}),he=Na(p,ne.watchBalance,Ao,()=>xe(M)),R=Fa({panel:p,pixel:Ao,body:d,back:()=>xe(M),proceed:()=>de(!0)}),G=r.getAttribute("aria-label");function X(C){T.textContent=C,clearTimeout(j),j=setTimeout(()=>{T.textContent=""},1800)}function re(){R.close(),he.close(),x.inert=!1,clearTimeout(P),I=!1,v.classList.remove("shown"),v.inert=!0,v.setAttribute("aria-hidden","true")}function xe(C=0){!b||S||A||((he.visible||R.visible)&&(R.close(),he.close(),x.inert=!1,d.focus({preventScroll:!0})),M=C,I=!0,v.inert=!1,v.setAttribute("aria-hidden","false"),v.classList.add("shown"),_.textContent=Un[C][1],g.forEach((te,se)=>te.setAttribute("aria-pressed",String(se===C))),clearTimeout(P),P=setTimeout(()=>{v.contains(document.activeElement)||re()},4100))}v.addEventListener("focusout",()=>{I&&xe(M)});let me=0;function Me(){me&&o(-me),me=0}let Ce=To({detail:r,body:d,panel:p,pad:x,badge:y,reduced:s,change:Y,ready:()=>E<0&&!d.hasAttribute("data-lean")});Dn.people=Ce.open;function Y(C){let te=kn.find(Ze=>Ze.id===C);if(C&&!te)return;let se=te?.name??"Nebula";Me(),S=C,z=null,r.classList.toggle("guest",C!==0),y.innerHTML=_o("back","a",18)+se+"の端末　・　閲覧中",y.hidden=!C,r.setAttribute("aria-label",se+"の端末"),x.setAttribute("aria-label",C?"閲覧のみ、ドラッグで部屋を回転":"液晶をタップでメニュー、ドラッグで部屋を回転"),a()}y.onclick=C=>{C.isTrusted&&(S||Ce.busy)&&Fe.menu(),Ce.back()},document.querySelector("#family nav")?.addEventListener("click",C=>{(S||Ce.busy||R.visible)&&C.target.closest("button")&&Ie()});function ae(C,te){return!b||S||A||(re(),M=C,!R.open(Un[C],te))?!1:(R.visible&&(clearTimeout(W),z=null,x.inert=!0),!0)}function de(C=!1){if(!(!b||S||A)){if(!C&&M<4){if(ae(M))return}else re();if(M===0){let te=document.querySelectorAll("#family nav button")[1];te&&Ie(()=>{te.click(),document.querySelector("#family").scrollIntoView({behavior:s?"instant":"smooth",block:"start"})})}else if(M===1){let te=document.querySelector(".read-shelf");te&&te.click()}else M===2?(h(),Fe.hello()):Un[M][0]==="people"?ae(3):Un[M][0]==="wallet"&&(clearTimeout(W),z=null,x.inert=!0,he.open(),d.focus({preventScroll:!0}))}}function Re(C){let te={receive:0,read:1,check:3}[C];return te===void 0||S||R.visible||he.visible?!1:(M=te,de(!0),!0)}function Ne(C){if(!(!b||A)){if(clearTimeout(W),Ce.busy){C===2&&Ce.back();return}if(S){C===2?Ce.back():X("閲覧のみ　・　BACKで端末選択へ");return}if(R.visible){R.action(C);return}if(he.visible){xe(C===0?(M+1)%Un.length:M);return}if(C===2){I?re():Ie();return}if(C===0){xe(I?(M+1)%Un.length:0);return}I?de():xe()}}let De=null,ve=null,Qe=0,U=0,K=0,Te=0,we=0,Le=()=>E<0?-1:[E,Qe,U,K,!s];function He(C){Qe=C,E>=0&&H[E].style.setProperty("--cap-stroke",Math.max(0,C)),a()}function Z(C,te,se){cancelAnimationFrame(we);let Ze=performance.now(),Be=Qe;if(s){He(C),se?.();return}function et(Se){let L=Math.max(0,Math.min(1,(Se-Ze)/te)),B=C?1-(1-L)**3*(1+1.4*L):1-Math.exp(-6.7*L)*(Math.cos(8.25*L)+6.7/8.25*Math.sin(8.25*L));He(L===1?C:Be+(C-Be)*B),L<1?we=requestAnimationFrame(et):se?.()}we=requestAnimationFrame(et)}let k;function F(C,te){return te.clientX>=C.left&&te.clientX<=C.right&&te.clientY>=C.top&&te.clientY<=C.bottom}function J(C,te){let{r:se,radius:Ze}=k,Be=te?(te.clientX-se.left-se.width/2)/Ze:0,et=te?(te.clientY-se.top-se.height/2)/Ze:0,Se=Math.max(1,Math.hypot(Be,et));U=Be/Se,K=et/Se,C.style.setProperty("--shade-x",U*.25+.1+"cqw"),C.style.setProperty("--shade-y",K*.22+.35+"cqw")}function V(C,te){!b||A||(clearTimeout(Q),clearTimeout(W),E!==C&&(E>=0&&H[E].style.removeProperty("--cap-stroke"),Qe=0),clearTimeout(P),E=C,Te=performance.now(),k={r:H[C].getBoundingClientRect(),radius:d.offsetWidth*.026},J(H[C],te),Fe.begin(C,U,K),H.forEach((se,Ze)=>se.classList.toggle("down",C===Ze)),s||navigator.vibrate?.(8),He(Math.max(.14,Qe)),Z(1,120))}function oe(C=!1){if(C&&Fe.cancel(),De=null,ve=null,k=null,clearTimeout(Q),E<0)return;let te=()=>{H[E]?.style.removeProperty("--cap-stroke"),E=-1,Qe=0,a()};if(H.forEach(Ze=>Ze.classList.remove("down")),C){cancelAnimationFrame(we),te();return}let se=s?0:Math.max(0,96-(performance.now()-Te));se?Q=setTimeout(()=>Z(0,320,te),se):Z(0,320,te)}function q(C,te){Fe.end(te,s),oe(),te?Ne(C):I&&xe(M)}function $(){(De!==null||ve!==null||E>=0)&&oe(!0),z=null,I&&xe(M)}H.forEach((C,te)=>{C.onpointerdown=se=>{!se.isPrimary||se.button!==0||De!==null||ve!==null||z||A||(se.preventDefault(),De=se.pointerId,C.setPointerCapture(De),V(te,se))},C.onpointermove=se=>{E!==te||De!==se.pointerId||!F(k.r,se)||(J(C,se),a())},C.onpointerup=se=>{E!==te||De!==se.pointerId||q(te,F(k.r,se)||F(C.getBoundingClientRect(),se))},C.onlostpointercapture=C.onpointercancel=se=>{De===se.pointerId&&$()},C.oncontextmenu=se=>se.preventDefault(),C.onclick=se=>{!se.pointerType&&se.detail===0&&De===null&&ve===null&&!z&&(V(te),q(te,!0))}}),window.addEventListener("blur",$),document.addEventListener("visibilitychange",()=>{document.hidden&&$()}),r.addEventListener("focusout",C=>{ve!==null&&!r.contains(C.relatedTarget)&&$()}),x.onpointerdown=C=>{!C.isPrimary||C.button!==0||De!==null||ve!==null||z||A||(clearTimeout(W),x.setPointerCapture(C.pointerId),z={id:C.pointerId,x:C.clientX,y:C.clientY,last:C.clientX,moved:!1})},x.onpointermove=C=>{if(z?.id===C.pointerId&&(Math.hypot(z.x-C.clientX,z.y-C.clientY)>6&&(z.moved=!0),z.moved)){let te=(C.clientX-z.last)*Math.PI*2/x.clientWidth;S&&(me+=te),S||re(),o(te),z.last=C.clientX}},x.onpointerup=C=>{if(z?.id!==C.pointerId)return;let te=z;if(z=null,!te.moved){if(S){X("左右にドラッグで部屋を回転");return}if(c(C)){R.visible||re();return}I?re():xe()}},x.onlostpointercapture=x.onpointercancel=C=>{z?.id===C.pointerId&&(z=null)},x.onclick=C=>{!C.pointerType&&C.detail===0&&De===null&&ve===null&&!z&&(S?X("左右にドラッグで部屋を回転"):xe())},r.addEventListener("keydown",C=>{if(!b||A||C.altKey||C.metaKey||C.ctrlKey)return;if(Ce.busy){C.key==="Backspace"&&(C.preventDefault(),C.repeat||Ce.back());return}if(S&&(C.key==="ArrowLeft"||C.key==="ArrowRight")){C.preventDefault();let se=C.key==="ArrowLeft"?-.19:.19;me+=se,o(se);return}let te={ArrowLeft:0,ArrowRight:0,Backspace:2}[C.key];if(C.key==="Enter"||C.key===" ")if(H.includes(C.target))te=H.indexOf(C.target);else if(C.target===d||C.target===x)te=1;else return;te!==void 0&&(C.preventDefault(),!(C.repeat||De!==null||ve!==null||z)&&(ve=C.key,V(te)))}),r.addEventListener("keyup",C=>{ve!==C.key||E<0||(C.preventDefault(),q(E,!0))}),document.addEventListener("keydown",C=>{if(!(!b||C.key!=="Escape"||C.defaultPrevented||document.querySelector(":modal")||C.composedPath().some(te=>te.matches?.(":modal")))){if(C.repeat){C.preventDefault();return}C.preventDefault(),$(),Ne(2)}});let ce="cubic-bezier(.42,0,.18,1)";function fe(){let C=i.getBoundingClientRect(),te=r.getBoundingClientRect(),se=.95*C.height/d.offsetWidth,Ze=C.left+C.width/2-(te.left+te.width/2),Be=C.top+.475*C.height-(te.top+d.offsetTop+d.offsetHeight/2),et=e.style.transform.match(/rotate\(([-.0-9]+)deg/);return"translate("+Ze+"px,"+Be+"px) rotate("+(et?.[1]||13)+"deg) scale("+se+")"}function ye(C){ee=C,b=!0,A=!1,M=0,D.append(r),r.classList.add("playing"),r.setAttribute("aria-label","Nebulaの端末"),D.classList.add("in-hand"),i.inert=!0,r.show(),d.focus({preventScroll:!0}),u.hidden=!1,y.hidden=!0,re(),N=fe(),ie=d.animate([{transform:N},{transform:"translate(0,0) rotate(0deg) scale(1)"}],{duration:s?0:1090,easing:ce}),W=setTimeout(()=>{!S&&!I&&xe()},s?0:1100)}function Ie(C){if(A||!b)return;Ce.stop(),re(),clearTimeout(W),(De!==null||ve!==null)&&$(),A=!0,S&&(Me(),S=0,u.hidden=!1,y.hidden=!0,d.inert=!1,r.classList.remove("guest"),a());let te=getComputedStyle(d).transform;ie?.cancel(),D.classList.add("returning"),l(ee,!0);let se=d.animate([{transform:te},{transform:fe()}],{duration:s?0:930,easing:"cubic-bezier(.4,0,.24,1)",fill:"forwards"});se.onfinish=()=>{A&&(se.cancel(),r.close(),Pe(),C&&C())}}function Pe(){b&&(Ce.stop(),clearTimeout(W),clearTimeout(j),re(),oe(!0),ie?.cancel(),D.classList.remove("in-hand","returning"),i.inert=!1,document.body.append(r),Me(),x.setAttribute("aria-label","液晶をタップでメニュー、ドラッグで部屋を回転"),T.textContent="",A=b=!1,z=null,S=0,u.hidden=!1,y.hidden=!0,d.inert=!1,r.classList.remove("playing","guest"),r.setAttribute("aria-label",G),l(ee),location.hash==="#play"&&history.replaceState(null,"","#device"))}u.hidden=!1,y.hidden=!0,re();function be(C=S){return{visitor:C,createInteriors:Oa,finish:rr(C)}}return{shells:ne,roomOptions:be,get active(){return b},get cap(){return Le()},get visitor(){return S},open:ye,exit:Ie,reset:Pe,object:Re}}function Ho(r,e,t=!1){let n=[],i=Math.PI;function s(f,d){n.push([f-r/2,d-e/2])}function a(f,d,u,m){for(let p=0;p<=m;p++){let x=d+(u-d)*p/m;s(f+o*Math.cos(x),o+o*Math.sin(x))}}function c(f,d,u,m){let p=Math.max(1,Math.ceil(Math.hypot(f-u,d-m)/4));for(let x=1;x<p;x++)s(f+(u-f)*x/p,d+(m-d)*x/p)}let h=r/2,o=Math.min(e/2,r*.32);function l(f){let d=f?e:0,u=f?-1:1,m=(v,_)=>s(f?r-v:v,d-u*_);if(!t){if(f){c(r-o,e,o,e);return}let v=Math.min(27,(r-2*o)*.45);c(o,0,h-v,0);for(let _=0;_<=48;_++){let g=_/24-1;m(h+v*g,7.9*(1+Math.cos(i*g)))}c(h+v,0,r-o,0);return}let p=Math.max(3,2*Math.round(((r-2*o)/35-1)/2)+1),x=(r-2*o)/(2*p);for(let v=1;v<2*p;v++){let _=v%2===1,g=o+x*v,w=_?!f&&v===p?21:11:0,H=_?0:!f&&v===p+1?21:11,y=_?0:!f&&v===p-1?21:11,T=.33;for(let M=0;M<=9;M++){let b=M/9;m(g+T*x*(2*b-1),w+T*((H-w)*(1-b)**2+(y-w)*b*b))}}}return a(o,i/2,1.5*i,64),l(!1),a(r-o,-i/2,i/2,64),l(!0),n}var{sin:Bt,cos:Ai,PI:Fn,exp:Gl,min:an,max:on,round:ri}=Math,Co=26,Hi={ice:[122,187,235],berry:[252,127,184],iris:[167,144,246],peach:[255,142,93]};var Zt=r=>Gl(-r*r);function dr(r,e,t,n,i){let s=r[0],a=r[1],c=e[0]-s,h=e[1]-a,o=t[0]-s,l=t[1]-a,f=c*l-o*h;if(f<1e-5)return;let d=Math.ceil(an(s,e[0],t[0])),u=on(s,e[0],t[0]),m=Math.ceil(an(a,e[1],t[1])),p=on(a,e[1],t[1]);for(let x=m;x<=p;x++)for(let v=d;v<=u;v++){let _=((v-s)*l-(x-a)*o)/f,g=(c*(x-a)-h*(v-s))/f;if(_<-1e-5||g<-1e-5||_+g>1.00001)continue;let w=4*(v+x*i);for(let H=0;H<3;H++)n[w+H]=r[H+2]*(1-_-g)+e[H+2]*_+t[H+2]*g;n[w+3]=255}}function ql(r,e,t,n,i){let s=Ho(e,t,n),a=s.length,c=an(3,on(2,devicePixelRatio)),h=ri((e+Co*2)*c),o=ri((t+Co*2)*c);r.width!==h&&(r.width=h),r.height!==o&&(r.height=o);let l=r.getContext("2d"),f=l.createImageData(r.width,r.height),d=s.map(([y,T],M)=>{let[b,E]=s[(M+1)%a],S=Math.hypot(b-y,E-T);return[(E-T)/S,(y-b)/S]}),u=s.map(([y,T],M)=>{let[b,E]=d[(M+a-1)%a],[S,I]=d[M],A=Math.hypot(b+S,E+I);return{x:y,y:T,nx:(b+S)/A,ny:(E+I)/A}}),m=[];function p(y,T,M){m.push({z:T,ct:Ai(M),st:Bt(M),vertices:u.map(({x:b,y:E,nx:S,ny:I})=>({x:b-S*y,y:E-I*y,nx:S,ny:I,p:[0,0,0,0,0]}))})}if(i)for(let y=-6;y<=6;y++)p(0,y*2,Fn/2);else{for(let T=0;T<=6;T++){let M=T*Fn/12;p(2.45*(1-Bt(M)),-12+2.45*(1-Ai(M)),Fn-M)}for(let T=1;T<12;T++)p(0,(12-2.45)*(T/6-1),Fn/2);for(let T=6;T>=0;T--){let M=T*Fn/12;p(2.45*(1-Bt(M)),12-2.45*(1-Ai(M)),M)}}let x=new Path2D;s.forEach(([y,T])=>x.lineTo(y,T)),x.closePath();let v=r.width/2,_=r.height/2,g=u.map(({nx:y,ny:T})=>Math.atan2(T,y)*180/Fn),w=new Float32Array(a);function H(y,T,M,b,E,S,I,A){let P=f.data;P.fill(0);let Q=(Math.atan2(-S,-E)-Math.atan2(.2912,.2382))*180/Fn;for(let z=0;z<a;z++)w[z]=(g[z]-Q+720)%360;for(let z=0;z<m.length;z++){let{z:N,vertices:W}=m[z],j=360*((i?0:25)+z*(i?2:1));for(let D=0;D<a;D++){let{x:ne,y:he,p:R}=W[D];R[0]=v+(y*ne+M*he+E*N)*c,R[1]=_+(T*ne+b*he+S*N)*c;let G=w[D],X=G|0,re=G-X,xe=4*(j+X),me=4*(j+(X+1)%360),Me=A[xe]*(1-re)+A[me]*re,Ce=A[xe+2]*(1-re)+A[me+2]*re,Y=an(.85,on(0,Ce-Me)/115);for(let ae=0;ae<3;ae++){let de=A[xe+ae]*(1-re)+A[me+ae]*re;R[ae+2]=de+7+Y*(I[ae]-Hi.ice[ae])}}}for(let z of[!0,!1])for(let N=1;N<m.length;N++){let W=m[N-1].vertices,j=m[N].vertices;for(let D=0;D<a;D++){let ne=(D+1)%a,he=W[D].p,R=W[ne].p,G=j[D].p,X=j[ne].p;dr(he,z?G:R,z?R:G,P,r.width),dr(G,z?X:R,z?R:X,P,r.width)}}l.putImageData(f,0,0),l.save(),l.setTransform(y*c,T*c,M*c,b*c,v+E*c*12,_+S*c*12),l.globalCompositeOperation="destination-over";let ie=l.createLinearGradient(-e*.47,-t*.26,e*.46,t*.32),ee=I.map((z,N)=>ri([222,230,241][N]+.075*(z-Hi.ice[N])));ie.addColorStop(0,"rgba(242,245,249,.78)"),ie.addColorStop(.61,"rgba("+ee+",.82)"),ie.addColorStop(1,"rgba(223,230,240,.76)"),l.fillStyle=ie,l.fill(x),l.restore()}return function(T,M,b,E,S,I,A,P,Q){if(Q)return H(T,M,b,E,S,I,A,Q);let ie=f.data;ie.fill(0);let ee;for(let{z:W,ct:j,st:D,vertices:ne}of m){let he=i?0:Zt((W-6.4)/1.4)+Zt((W+8)/1.3);for(let{x:R,y:G,nx:X,ny:re,p:xe}of ne){xe[0]=v+(T*R+b*G+S*W)*c,xe[1]=_+(M*R+E*G+I*W)*c;let me=(T*X+b*re)*D+S*j,Me=(M*X+E*re)*D+I*j,Ce=4*(ri(255.5+253*me)+512*ri(255.5+253*Me)),Y=P?P[Ce+1]/255:.62,ae=R/e+.5+S*.28+W*.0018,de=Zt((ae-.12)/.031)+Zt((ae-.72)/.062)+Zt((ae-.89)/.014),Re=Zt((.73*me-.68*Me-.27)/.05)+Zt((me+.55*Me+.92)/.046),Ne=an(1,.77*he+.51*de+.85*Re+on(0,Y-.66)*2.8+.81*Zt((j-.96)/.033)),De=i?.97-.24*Bt(ae*19+re*3)+.11*W/12:.87-.28*Bt(ae*19+re*3)+.39*Zt((W+4)/3),ve=on(0,.56-Y)*.94+(i?.26*Zt((W-12)/.6)+.18*Zt((W+12)/.6):.19*Zt((W+10.9)/.52)+.07*Zt((W-8)/1.5));for(let Qe=0;Qe<3;Qe++)xe[Qe+2]=255-(1-Ne)*((255-A[Qe])*De+205*ve)}if(ee)for(let R=0;R<a;R++){let G=(R+1)%a;dr(ee[R].p,ee[G].p,ne[R].p,ie,r.width),dr(ne[R].p,ee[G].p,ne[G].p,ie,r.width)}ee=ne}l.putImageData(f,0,0),l.save(),l.setTransform(T*c,M*c,b*c,E*c,v+S*c*12,_+I*c*12),l.globalCompositeOperation="destination-over";let z=e*(S+.18),N=l.createLinearGradient(-e*.55+z,-t*.42,e*.53+z,t*.7);for(let[W,j]of[[0,.86],[.22,.32],[.23,.6],[.36,.62],[.38,.28],[.79,.23],[1,.8]])N.addColorStop(W,"rgba(255,255,255,"+j+")");if(l.fillStyle=N,l.fill(x),i&&(l.strokeStyle="rgba("+A+",.88)",l.lineWidth=.85,l.stroke(x)),l.clip(x),l.translate(-S*16,-I*16),i){let W=l.createLinearGradient(-e*.5+z,-t*.28,e*.5+z,t*.18),j=A.map((D,ne)=>ri(D*[.16,.34,.56][ne]));W.addColorStop(0,"rgb("+j+")"),W.addColorStop(.45,"rgba("+j+",.76)"),W.addColorStop(.79,"rgba("+A+",.73)"),W.addColorStop(1,"rgba("+A+",.18)"),l.strokeStyle=W,l.lineWidth=1.55,l.stroke(x)}else l.strokeStyle="rgba("+A+",.47)",l.lineWidth=2.2,l.stroke(x),l.translate(S*4,I*4),l.strokeStyle="#ffffffee",l.lineWidth=1.2,l.stroke(x);l.restore()}}function Ro(r,e){let t=document.createElement("canvas");t.ariaHidden="true";let n=0,i=!1,s=0,a=0,c,h,o=0,l=-1e3,f=!1,d=0,u=0,m=0,p=0,x=0,v,_,g={light:"studio",shape:"normal",ink:"print",edge:"auto",cut:"laser"},w=!1,H=!1,y="ice",T=[];function M(){let P=g.cut==="laser";H=g.shape==="burst"||g.shape==="auto"&&r.dataset.priority==="important";let Q=r.querySelector(".label").textContent,ie=document.body.dataset.signal;if(y=g.edge==="auto"?H?"peach":ie==="letter"?"berry":ie==="plan"?"ice":/タスク|イベント/.test(Q)?"iris":"ice":g.edge,r.dataset.burst=H,r.dataset.ink=g.ink,r.style.setProperty("--dye-plate",Hi[y]),s&&a){c=ql(t,s,a,H,P),T=[...r.querySelectorAll(":scope>span")];for(let ee of T)ee.style.transformOrigin=s/2-ee.offsetLeft+"px "+(a/2-ee.offsetTop)+"px";l=-1e3,b()}}function b(){!o&&i&&!document.hidden&&c&&(o=requestAnimationFrame(E))}function E(P){if(o=0,!i||document.hidden||!c)return;if(P-l<(f||Math.abs(p)>.01?15:32)&&!e){b();return}let Q=an(2.2,(P-l)/16.67);l=P;let ie=e||w?0:P*.001;for(let Me=0;Me<3;Me++)p+=((Number(f)-m)*.094-p*.41)*Q/3,m+=p*Q/3;x*=Math.pow(.91,Q),f||(n*=Math.pow(.8,Q));let ee=Bt(ie*1.06),z=.285+.027*ee-m*u*.16,N=-.218+.044*Bt(ie*.89)+x+m*d*.16+n,W=Ai(N),j=0,D=Bt(N)*Bt(z),ne=Ai(z),he=Bt(N)*ne,R=-Bt(z),G=g.ink==="inside",X=G?2:12,re=g.light==="studio"?_:null;c(W,j,D,ne,he,R,Hi[y],h,re);let xe="matrix("+[W,j,D,ne,he*X,R*X].join(",")+")";for(let Me of T)Me.style.transform=xe;let me=1+.18*ee-.52*m;r.style.transform="translate(-1px,"+(-2.6*ee+m*3)+"px) rotate("+(-1.45+.35*Bt(ie*1.06+.5))+"deg)",t.style.filter=re?"drop-shadow(1px "+2*me+"px 2px #3b547818) drop-shadow("+4*me+"px "+11*me+"px "+9*me+"px #28375626)":"drop-shadow(1px "+3*me+"px 2.4px rgba("+Hi[y]+",.35)) drop-shadow("+4*me+"px "+10*me+"px "+7*me+"px #253c5a3a)",!e&&(!w||f||Math.abs(p)+Math.abs(m)+Math.abs(n)>1e-4)&&b()}let S=new Image;S.onload=()=>{let P=document.createElement("canvas");P.width=P.height=512;let Q=P.getContext("2d");Q.drawImage(S,0,0),h=Q.getImageData(0,0,512,512).data,b()},S.src="plate-probe.webp";let I=new Image;I.onload=()=>{let P=document.createElement("canvas");P.width=360,P.height=50;let Q=P.getContext("2d");Q.drawImage(I,0,0),_=Q.getImageData(0,0,360,50).data,b()},I.src="plate-optics.png",new ResizeObserver(([P])=>{let Q=P.borderBoxSize?.[0]?.inlineSize??r.offsetWidth,ie=P.borderBoxSize?.[0]?.blockSize??r.offsetHeight;!Q||!ie||(t.parentNode||(r.prepend(t),r.classList.add("etched")),s=Q,a=ie,M())}).observe(r),new MutationObserver(M).observe(document.body,{attributes:!0,attributeFilter:["data-signal"]}),new MutationObserver(M).observe(r.querySelector(".label"),{subtree:!0,childList:!0,characterData:!0}),new MutationObserver(M).observe(r,{attributes:!0,attributeFilter:["data-priority"]}),new IntersectionObserver(([P])=>{i=P.isIntersecting,i&&b()}).observe(r),document.addEventListener("visibilitychange",b);function A(P){let Q=r.getBoundingClientRect();d=an(1,on(-1,2*(P.clientX-Q.left)/Q.width-1)),u=an(1,on(-1,2*(P.clientY-Q.top)/Q.height-1))}r.addEventListener("pointerdown",P=>{!P.isPrimary||e||(f=!0,b(),A(P))});for(let P of["pointerup","pointercancel","blur"])window.addEventListener(P,()=>{f=!1});return{spin(P){v!=null&&i&&!e&&!w&&(x=on(-.134,an(.134,x+((P-v+216)%144-72)*.006))),v=P}}}function Io(r,e,t,n){let i=document.body,s=document.querySelector(".bubble"),a=Ro(s,n),c=document.createElement("span");c.className="transmitter",c.ariaHidden="true",c.innerHTML="<i></i>",r.append(c);let h=document.createElement("span");h.className="knock",h.hidden=!0,h.ariaHidden="true",e.append(h);let o=document.createElement("span");o.className="signal-status",o.role="status",s.after(o);let l="",f="",d=-1e6,u=-1e6;function m(v){l=v,i.dataset.signal=l,o.textContent=l==="letter"?"手紙の着信":l==="plan"?"予定の通知":""}function p(v){l!==v&&(m(v),d=-1e6,u=performance.now(),n||t())}function x(){m(""),d=-1e6}return m(""),s.addEventListener("click",x),document.querySelector("#family nav button").addEventListener("click",x),{sync(v){let g=["soon","today","tomorrow"].includes(v.kind)?v.key.split("/").slice(1).join("/"):"";g&&f!==g&&l!=="letter"&&m("plan"),!g&&f&&l==="plan"&&x(),f=g},receive(){l!=="letter"&&p("letter")},begin(v){d=v},cancel(){d=-1e6},time(v){return(v-d)/1e3},frame(v,_,g,w,H,y,T){a.spin(T);let M=(v-d)/1e3,b=Math.max(0,1-Math.abs(M-1.72)/.18,1-Math.abs(M-2.2)/.18),S=Math.max(0,1-(y-u)/900)*.65*Math.sin((y-u)*.048)+b*.5*Math.sin(42*M);r.style.setProperty("--jolt",n?"0px":S.toFixed(2)+"px"),c.style.transform="translate(-50%,"+g*100+"%) rotate("+_+"deg)",c.style.opacity=w;let I=H?.contact,A=!!I&&M>1.65&&M<2.58&&b>.01;h.hidden=!A,A&&(h.style.left=I.x*100+"%",h.style.top=I.y*100+"%",h.style.opacity=b,h.style.scale=1.6-b),e.style.setProperty("--lcd",Math.min(1,Math.max(.1,((H?.light??.8)-.49)*2.4)).toFixed(2)),e.style.setProperty("--pulse",String(b))}}}function Zo(r,e){let n=document.createElement("canvas"),i=document.body.dataset;n.width=n.height=100,n.setAttribute("aria-hidden","true"),r.append(n);let s=document.createElement("canvas");s.width=s.height=100,s.className="backing",s.setAttribute("aria-hidden","true"),r.append(s);let a=s.getContext("2d"),c=n.getContext("2d",{willReadFrequently:!0}),h="",o=-1e5;return(l,f,d,u,m,p)=>{if(i.finish==="f")return;let x=i.cast==="still",v=f*Math.PI/72,_=l+"/"+Math.round(f*2),g=!e.hidden;if(g&&_!==h&&p-o>24){c.fillStyle="white",c.fillRect(0,0,100,100),c.drawImage(e,0,0,100,100);let T=c.getImageData(0,0,100,100),M=T.data;if(document.body.classList.contains("product")){let b=0,E=0,S=0;for(let A=0;A<400*30;A+=4)M[A]>175&&M[A]-M[A+1]>36&&M[A+2]>140&&(b+=A/4%100,E+=Math.floor(A/4/100),S++);let I=r.parentElement.querySelector(".transmitter");I&&(I.hidden=S<3,I.style.setProperty("--ax",b/(S||1)+.5+"%"),I.style.setProperty("--ay",E/(S||1)+.5+"%"),r.style.setProperty("--ax",b/(S||1)+.5+"%"),r.style.setProperty("--ay",E/(S||1)+.5+"%"))}for(let b=0;b<100;b++){let E=b*100*4,S=100,I=-1;for(let A=0;A<100;A++){let P=E+4*A;Math.min(M[P],M[P+1],M[P+2])<225&&(S=Math.min(S,A),I=A)}for(let A=0;A<100;A++){let P=E+4*A,Q=Math.min(A-S,I-A);M[P]=48,M[P+1]=65,M[P+2]=90,M[P+3]=Q<0?0:Q<4?190:242}}c.putImageData(T,0,0);for(let b=0;b<M.length;b+=4)M[b]=M[b+1]=M[b+2]=255,M[b+3]&&(M[b+3]=M[b+3]===190?155:245);a.putImageData(T,0,0),h=_,o=p}let w=x||!g||!h;r.classList.toggle("posed",w);let H=x?0:u*100;i.resin&&(r.style.setProperty("--penumbra",(3.6-H*.42).toFixed(2)+"cqw"),r.style.setProperty("--cast-alpha",(.26+H*.032).toFixed(3))),r.style.opacity=m,s.hidden=!g,s.style.transform=x?"rotate("+(d-13)+"deg) translateY("+100*u+"%)":"none",r.style.transform="translate(-50%,"+H*1.32+"%) rotate("+(x?13:d)+"deg)";let y=x?1:.56+.44*Math.abs(Math.cos(v));r.style.getPropertyValue("--span")!==y.toFixed(3)&&r.style.setProperty("--span",y.toFixed(3)),r.style.setProperty("--glint",(x?0:Math.sin(v)*22).toFixed(2)+"deg")}}var{abs:w1,sin:cn,cos:Uo,atan2:ws,PI:si}=Math,Ss=r=>Math.max(0,Math.min(1,r)),On=r=>(r=Ss(r),r*r*(3-2*r)),fr=(r,e,t)=>r+ws(cn(e-r),Uo(e-r))*t;function Fo(r,e){return r?.confirmed===!0&&r?.joined===!0&&r.vehicle==="model3"&&Number.isFinite(r.start)&&Number.isFinite(r.end)&&r.start<=e&&e<r.end}var Oo=864e5,Po=["morning","noon","dusk","night","late"],Wl=[7,13,17,21,1],Xl=r=>r<5||r>=23?"late":r<10?"morning":r<16?"noon":r<19?"dusk":"night";function Yl(r){if(!Number.isFinite(r))return NaN;let e=Math.floor(r/1e4),t=Math.floor(r/100)%100,n=r%100,i=Date.UTC(e,t-1,n),s=new Date(i);return s.getUTCMonth()===t-1&&s.getUTCDate()===n?i/Oo:NaN}function vr(r,e=[],t="auto",n=null){let i=new Date(r+324e5),s=Math.floor(i.getTime()/Oo),a=M=>Yl(M.due),c=e.find(M=>!M.type&&M.joined&&a(M)>=s),h=t==="plan"&&c,o=h?a(c):s,l=h?9:Po.includes(t)?Wl[Po.indexOf(t)]:i.getUTCHours(),f=Xl(l),u=t==="auto"&&n?.joined===!0&&n?.confirmed===!0&&Number.isFinite(n.start)&&Number.isFinite(n.end)&&n.end>n.start?(n.start-r)/6e4:1/0,m=e.find(M=>M.type===2&&a(M)>=o&&a(M)<=o+1),p=c?a(c)-o:1/0,x=e.find(M=>M.type===1&&M.active&&(a(M)>=o||!Number.isFinite(a(M)))),v=u>0&&u<=90,_=v?"soon":p===0?"today":m?"task":p===1?"tomorrow":p<=6?"later":x?"interest":"quiet",g=_==="task"?m:_==="interest"?x:_==="soon"||_==="quiet"?null:c,w=g?.place&&g.name.includes(g.place)?g.place:g?.name,H=w&&Array.from(w).length<=15?w:_==="task"?"タスク":_==="interest"?"あのイベント":"家族の予定",y=!!g?.pending,T={soon:"もうすぐ出発の時間にゃ！",today:y?"今日の"+H+"、どうなったかにゃ？":"今日は"+H+"にゃ！",tomorrow:y?"明日の"+H+"、決まるかにゃ？":"明日は"+H+"にゃ！",task:m?.pending?"仮の期限、確認するにゃ":(m&&a(m)===o?"今日":"明日")+"が期限のタスクがあるにゃ",later:H+"、楽しみにゃん",interest:H+"、気になるにゃ"}[_];return{phase:f,kind:_,pending:y,message:T,canSample:!!c,preview:t,days:p,near:v,key:[f,_,y,H,o,t].join("/")}}var pr=[.92,1.27],Lo=[.31,-1.04],$l=[1.64,1.78],Do=[-.31,.76],Jl=[-.28,-1.33],mr=[.22,1.91],Es=[1.44,.47],Ts=[.34,.28],ko={hello:[pr,2,1,null],stretch:[pr,3.6,.7,null],snooze:[Do,10,12,null],read:[Do,5.4,3,.86],tea:[mr,4.6,1.7,null],stars:[Jl,3.4,2,2.68],receive:[Lo,2.35,.4,2.75],deliver:[$l,2.44,.35,.78],check:[Lo,3,1,2.75],chat:[mr,3.3,.8,null],play:[Ts,4.2,1,null],groom:[Es,3.4,1,.37],friend:[mr,2.35,1,-1.32],listen:[Es,2,1.2,.38],eager:[pr,3.4,.5,null],wander:[Ts,1.5,1.8,null]},Ql={morning:{stretch:6,tea:6,play:3,groom:4,friend:2,read:1,stars:2},noon:{play:7,friend:5,tea:2,read:4,groom:3,wander:4,listen:2},dusk:{tea:5,stars:6,read:4,friend:3,play:3,groom:2},night:{read:7,stars:7,tea:4,groom:3,snooze:2,listen:1},late:{snooze:14,stretch:1,groom:3,stars:2,read:1}},No={morning:"stretch",noon:"play",dusk:"tea",night:"read",late:"snooze"},_s={hello:["おかえりにゃ！","待ってたにゃん"],stretch:["ふわぁ…おはようにゃ","ん〜っ、のびのびにゃ"],snooze:["すぅ…","むにゃ、むにゃ…"],read:["もうひとページだけにゃ","ここまで読んだにゃ"],stars:["あの星、見えるかにゃ？","きらきらしてるにゃ…"],tea:["ふうふう…","ひとやすみするにゃ"],play:["あっ、ひかってるにゃ！","つかまえたにゃ！"],groom:["おてて、きれいにするにゃ"],friend:["ねえねえ、ちょっといいかにゃ？"],listen:["ん？　何か聞こえたにゃ"],wander:["こっちも見てくるにゃ"],receive:["お手紙、運ぶにゃ！"],deliver:["ポストに入ったにゃ！"],check:["お返事、来てるかにゃ？"],chat:["今日は何しようかにゃ？"],eager:["そわそわするにゃ…"]};function gr(r=Math.random){let e,t=[],n=[],i,s,a=-99,c=-99,h=-99,o=0,l=0,f=-100,d=0,u=null,m=0,p=!1,x=y=>y[Math.floor(r()*y.length)];function v(y,T){if(t.length)return t.shift();let{phase:M,kind:b}=y,E=b==="today"||b==="soon",S=E?19:b==="tomorrow"||b==="task"?32:55;if(b!=="quiet"&&(M!=="late"||y.near)&&T-a>S)return a=T,E?(t.push(y.pending?"check":"chat"),"eager"):b==="task"||b==="tomorrow"?(t.push("deliver","chat"),"receive"):"chat";let I={...Ql[M]};M!=="late"&&T-c>38&&(I.receive=T-c>72?17:6),y.pending&&M!=="late"&&(I.check=3),!E&&M!=="late"&&(I.hello=2),E&&M!=="late"&&(I.eager=5);let A=Object.entries(I).filter(([ie])=>!n.slice(-2).includes(ie)),P=r()*A.reduce((ie,[,ee])=>ie+ee,0),Q=A.find(([,ie])=>(P-=ie)<=0)?.[0]||"wander";return Q==="receive"&&t.push("deliver"),Q}function _(y,T,M,b=!1){let[E,S,I,A]=ko[y];y==="wander"&&(E=x([Ts,pr,Es,mr]));let P=b?E:e.to,Q=E[0]-P[0],ie=E[1]-P[1],ee=Math.hypot(Q,ie),z=(M.phase==="late"?.67:M.near||M.kind==="today"?1.52:1.1)*(.89+.22*r()),N=ee>.04?.36+ee/z:0,W=S+r()*I,j=T+N,D=x(_s[y]);["eager","chat","check"].includes(y)&&M.message&&(D=M.message),y==="stretch"&&M.phase!=="morning"&&(D=_s.stretch[1]),y==="receive"&&(c=T),(y==="eager"||y==="chat")&&(a=T),y==="deliver"&&(h=j+1.38),y==="hello"&&(D=p?"おかえりにゃ！":x(["ここにいるにゃん","こっち見てにゃ！"]),p=!1),y==="check"&&M.pending&&(D="お返事、来てるかにゃ？"),y==="chat"&&M.kind==="today"&&!M.pending&&(D="そろそろ準備するにゃ！");let ne=b?A:e.yaw;e={id:++m,name:y,from:P,to:E,yaw:A,fromYaw:ne,heading:ws(Q,ie),d:ee,walk:N,wait:W,start:T,arrive:j,end:j+W,pace:z,say:D,vocal:b||!n.length||["chat","eager","deliver","friend","check"].includes(y)||r()<.44,sign:r()<.5?-1:1},n=[...n.slice(-3),y]}function g(y,T,M,b,E,S){let I=S.key!==i;if(!e||I){let $=!e||S.preview!==e.preview;if(t=[],u=null,a=-99,$){h=c=-99,n=[];let ce=S.kind==="soon"||S.kind==="today"&&S.preview==="auto"&&S.phase!=="late"||S.preview==="plan",fe=ce?"eager":No[S.phase];ce&&(a=y,t.push(S.pending?"check":"chat")),_(fe,y,S,!0)}else e.name==="receive"&&t.push("deliver"),S.phase!=="late"&&S.kind!=="quiet"&&s===S.phase&&e.name!=="receive"&&e.name!=="deliver"&&(S.kind==="soon"||S.kind==="today"?t.push("eager"):t.push("check")),e.name!=="deliver"&&e.name!=="receive"&&(y<e.arrive?e.wait=.7:e.wait=Math.min(e.wait,y-e.arrive+.7),e.end=e.arrive+e.wait,e.vocal=!1),s!==S.phase&&!S.near&&t.push(No[S.phase]);s=S.phase,i=S.key}if(y>=e.end){let $;e.name==="receive"?($="deliver",t[0]===$&&t.shift()):u?($=u,u=null,t=[],$==="receive"&&t.push("deliver")):$=v(S,y),_($,y,S)}e.preview=S.preview;let A=e,P=y-A.arrive,Q=y-A.start,ie=P<0,ee=A.walk?Ss(Q/A.walk):1,z=ee<.15?ee*ee/.255:ee>.85?1-(1-ee)**2/.255:(ee-.075)/.85,N=Math.min(1,ee/.15,(1-ee)/.15),W=A.from[0]+(A.to[0]-A.from[0])*z,j=A.from[1]+(A.to[1]-A.from[1])*z,D=-M-.12,ne=A.fromYaw??D,he=A.yaw??D,R=A.walk?fr(A.heading,he,On((P+.24)/.63)):he,G=fr(ne,R,On(Q/.48)),X=(1-On((b-1.45)/.63))*On(b/.23),re=($,ce)=>On((P-$)/ce),xe=re(.06,.49)*(1-re(A.wait-.6,.6)),me=ie?"walk":A.name,Me=$=>me===$?xe:0,Ce=$=>me===$?re(.22,.42)*(1-re(A.wait-.64,.45)):0,Y="neutral",ae=A.name==="deliver"?"letter":"none",de=+(ae==="letter"),Re=0,Ne=0,De=Ce("read"),ve=Ce("tea"),Qe=Me("snooze")*(1-X),U=Me("eager"),K=Me("stretch")*Math.sin(si*Ss((P-.22)/(A.wait-.46))),Te=ve*(re(1.14,.82)-re(2.7,.6));me==="receive"?(ae="letter",de=re(.57,.57),Re=cn(si*re(.22,1.04)),Y=P<.88?"surprise":"happy"):me==="deliver"?(Re=re(.15,.55)-re(1.22,.48),Ne=re(.68,.68),de=1-re(1.32,.4),Y=P<1.3?"neutral":"happy"):De||ve?(ae=De?"book":"cup",de=De||ve,Y=De?P>3.5&&["night","late"].includes(S.phase)?"sleepy":"curious":Te>.65?"happy":"neutral"):me==="snooze"||me==="stretch"?Y=me==="stretch"&&P>2?"happy":"sleepy":["play","stars","listen","check","groom"].includes(me)?Y=me==="play"&&P>2.9?"happy":"curious":me==="eager"&&(Y=P<.66?"surprise":"happy"),me==="snooze"&&b>=1.35&&b<2.1&&(Y="neutral"),b<1.35?Y=d>1&&b<.35?"surprise":"happy":E&&!ie&&["hello","chat","friend","listen"].includes(me)&&(Y="talk"),me==="deliver"||me==="receive"||(G=fr(G,D,X));let Le=$=>Math.max(-.94,Math.min(.94,ws(cn($-G),Uo($-G)))),He=ie?Le(A.heading)*(1-On(Q/.45))+Le(he)*On((P+.48)/.48):0;o||(o=T+1.5+r()*2),T>=o&&(l=T+.09+.07*r(),o=T+(r()<.15?.29:1.95+r()*3.3));let Z=Me("play"),k=Z*cn(si*re(2.24,.75)),F=cn(P*2.15)*.62,J=fr(He+.24*Me("listen")*A.sign+Z*F+.18*De*cn(P*2.76)+.34*U*cn(5*P),Le(D),X),V=cn(si*re(1,.51))*.21*U+.37*k+U*cn(si*re(1.87,.47))*.25,oe=me==="deliver"?1.35:me==="play"&&A.say===_s.play[1]?2.87:.18,q=A.vocal&&P>=oe&&P<oe+(me==="snooze"?2.45:3.45)?A.say:"";return{id:A.id,x:W,z:j,yaw:G,action:me,face:Y,prop:ae,grip:de,offer:Re,release:Ne,read:De,speed:N,headTurn:J,nap:Qe,stretch:K,tea:ve,sip:Te,play:Z,swat:k,hop:V,eager:U,rest:P,track:F,stars:Me("stars"),groom:Me("groom"),friend:Me("friend"),check:Me("check"),blink:T<l,extra:d>1?X:0,say:q,postTime:y-h,phase:S.phase,stride:z*Math.ceil(A.d/.39)*si,focus:X}}function w(y,T){return d=y-f<3?d+1:1,f=y,d>=3?"ふふっ、くすぐったいにゃ！":d===2?"もっとなでてほしいにゃん":e?.name==="snooze"?"んにゅ…？　おはようにゃ":T.message||x(["呼んだかにゃ？","こっちにいるにゃ！","なでてくれたにゃん"])}function H(y,T){!ko[y]||!e||y==="receive"&&(e.name==="receive"||e.name==="deliver")||(u=y,["deliver","receive"].includes(e.name)||(e.end=Math.min(e.end,Math.max(e.arrive+.76,T+.76)),e.wait=e.end-e.arrive))}return{sample:g,touch:w,visit:H,returning(y){p=!0,H("hello",y)}}}var js=0,Ks=1,ea=2,ta=3,na=4,ia=5,ra=6,sa=7;var aa=300;var Os=1e3,Li=1001,Bs=1002;var Ko=1006;var ec=1008;var tc=1009;var nc=1015;var ic=1023;var Ui=2300,Cr=2301,Ar=2302,zs=2400,Vs=2401,Gs=2402;var oa="",Gt="srgb",qs="srgb-linear",Ws="linear",Hr="srgb";var Xs=35044;var Di=2e3,Ys=2001;var mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},Mt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var E1=Math.PI/180,jl=180/Math.PI;function jr(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mt[r&255]+Mt[r>>8&255]+Mt[r>>16&255]+Mt[r>>24&255]+"-"+Mt[e&255]+Mt[e>>8&255]+"-"+Mt[e>>16&15|64]+Mt[e>>24&255]+"-"+Mt[t&63|128]+Mt[t>>8&255]+"-"+Mt[t>>16&255]+Mt[t>>24&255]+Mt[n&255]+Mt[n>>8&255]+Mt[n>>16&255]+Mt[n>>24&255]).toLowerCase()}function Je(r,e,t){return Math.max(e,Math.min(t,r))}function Kl(r,e){return(r%e+e)%e}function As(r,e,t){return(1-t)*r+t*e}function Ci(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ct(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Ge=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,c){let h=n[i+0],o=n[i+1],l=n[i+2],f=n[i+3],d=s[a+0],u=s[a+1],m=s[a+2],p=s[a+3];if(c===0){e[t+0]=h,e[t+1]=o,e[t+2]=l,e[t+3]=f;return}if(c===1){e[t+0]=d,e[t+1]=u,e[t+2]=m,e[t+3]=p;return}if(f!==p||h!==d||o!==u||l!==m){let x=1-c,v=h*d+o*u+l*m+f*p,_=v>=0?1:-1,g=1-v*v;if(g>Number.EPSILON){let H=Math.sqrt(g),y=Math.atan2(H,v*_);x=Math.sin(x*y)/H,c=Math.sin(c*y)/H}let w=c*_;if(h=h*x+d*w,o=o*x+u*w,l=l*x+m*w,f=f*x+p*w,x===1-c){let H=1/Math.sqrt(h*h+o*o+l*l+f*f);h*=H,o*=H,l*=H,f*=H}}e[t]=h,e[t+1]=o,e[t+2]=l,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,s,a){let c=n[i],h=n[i+1],o=n[i+2],l=n[i+3],f=s[a],d=s[a+1],u=s[a+2],m=s[a+3];return e[t]=c*m+l*f+h*u-o*d,e[t+1]=h*m+l*d+o*f-c*u,e[t+2]=o*m+l*u+c*d-h*f,e[t+3]=l*m-c*f-h*d-o*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,c=Math.cos,h=Math.sin,o=c(n/2),l=c(i/2),f=c(s/2),d=h(n/2),u=h(i/2),m=h(s/2);switch(a){case"XYZ":this._x=d*l*f+o*u*m,this._y=o*u*f-d*l*m,this._z=o*l*m+d*u*f,this._w=o*l*f-d*u*m;break;case"YXZ":this._x=d*l*f+o*u*m,this._y=o*u*f-d*l*m,this._z=o*l*m-d*u*f,this._w=o*l*f+d*u*m;break;case"ZXY":this._x=d*l*f-o*u*m,this._y=o*u*f+d*l*m,this._z=o*l*m+d*u*f,this._w=o*l*f-d*u*m;break;case"ZYX":this._x=d*l*f-o*u*m,this._y=o*u*f+d*l*m,this._z=o*l*m-d*u*f,this._w=o*l*f+d*u*m;break;case"YZX":this._x=d*l*f+o*u*m,this._y=o*u*f+d*l*m,this._z=o*l*m-d*u*f,this._w=o*l*f-d*u*m;break;case"XZY":this._x=d*l*f-o*u*m,this._y=o*u*f-d*l*m,this._z=o*l*m+d*u*f,this._w=o*l*f+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],c=t[5],h=t[9],o=t[2],l=t[6],f=t[10],d=n+c+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(l-h)*u,this._y=(s-o)*u,this._z=(a-i)*u}else if(n>c&&n>f){let u=2*Math.sqrt(1+n-c-f);this._w=(l-h)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(s+o)/u}else if(c>f){let u=2*Math.sqrt(1+c-n-f);this._w=(s-o)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(h+l)/u}else{let u=2*Math.sqrt(1+f-n-c);this._w=(a-i)/u,this._x=(s+o)/u,this._y=(h+l)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,c=t._x,h=t._y,o=t._z,l=t._w;return this._x=n*l+a*c+i*o-s*h,this._y=i*l+a*h+s*c-n*o,this._z=s*l+a*o+n*h-i*c,this._w=a*l-n*c-i*h-s*o,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,c=a*e._w+n*e._x+i*e._y+s*e._z;if(c<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,c=-c):this.copy(e),c>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let h=1-c*c;if(h<=Number.EPSILON){let u=1-t;return this._w=u*a+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}let o=Math.sqrt(h),l=Math.atan2(o,c),f=Math.sin((1-t)*l)/o,d=Math.sin(t*l)/o;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bo.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,c=e.z,h=e.w,o=2*(a*i-c*n),l=2*(c*t-s*i),f=2*(s*n-a*t);return this.x=t+h*o+a*f-c*l,this.y=n+h*l+c*o-s*f,this.z=i+h*f+s*l-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,c=t.y,h=t.z;return this.x=i*h-s*c,this.y=s*a-n*h,this.z=n*c-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hs.copy(this).projectOnVector(e),this.sub(Hs)}reflect(e){return this.sub(Hs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hs=new O,Bo=new fn,ke=class r{constructor(e,t,n,i,s,a,c,h,o){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,c,h,o)}set(e,t,n,i,s,a,c,h,o){let l=this.elements;return l[0]=e,l[1]=i,l[2]=c,l[3]=t,l[4]=s,l[5]=h,l[6]=n,l[7]=a,l[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],c=n[3],h=n[6],o=n[1],l=n[4],f=n[7],d=n[2],u=n[5],m=n[8],p=i[0],x=i[3],v=i[6],_=i[1],g=i[4],w=i[7],H=i[2],y=i[5],T=i[8];return s[0]=a*p+c*_+h*H,s[3]=a*x+c*g+h*y,s[6]=a*v+c*w+h*T,s[1]=o*p+l*_+f*H,s[4]=o*x+l*g+f*y,s[7]=o*v+l*w+f*T,s[2]=d*p+u*_+m*H,s[5]=d*x+u*g+m*y,s[8]=d*v+u*w+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],c=e[5],h=e[6],o=e[7],l=e[8];return t*a*l-t*c*o-n*s*l+n*c*h+i*s*o-i*a*h}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],c=e[5],h=e[6],o=e[7],l=e[8],f=l*a-c*o,d=c*h-l*s,u=o*s-a*h,m=t*f+n*d+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/m;return e[0]=f*p,e[1]=(i*o-l*n)*p,e[2]=(c*n-i*a)*p,e[3]=d*p,e[4]=(l*t-i*h)*p,e[5]=(i*s-c*t)*p,e[6]=u*p,e[7]=(n*h-o*t)*p,e[8]=(a*t-n*s)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,c){let h=Math.cos(s),o=Math.sin(s);return this.set(n*h,n*o,-n*(h*a+o*c)+a+e,-i*o,i*h,-i*(-o*a+h*c)+c+t,0,0,1),this}scale(e,t){return this.premultiply(Cs.makeScale(e,t)),this}rotate(e){return this.premultiply(Cs.makeRotation(-e)),this}translate(e,t){return this.premultiply(Cs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cs=new ke;function rc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function $s(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var zo={};function Js(r){r in zo||(zo[r]=!0,console.warn(r))}var Vo=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Go=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eh(){let r={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Hr&&(i.r=un(i.r),i.g=un(i.g),i.b=un(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Hr&&(i.r=pi(i.r),i.g=pi(i.g),i.b=pi(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===oa?Ws:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[qs]:{primaries:e,whitePoint:n,transfer:Ws,toXYZ:Vo,fromXYZ:Go,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:Hr,toXYZ:Vo,fromXYZ:Go,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),r}var Vt=eh();function un(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function pi(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var ai,Rr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ai===void 0&&(ai=$s("canvas")),ai.width=e.width,ai.height=e.height;let i=ai.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ai}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$s("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=un(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(un(t[n]/255)*255):t[n]=un(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},th=0,Ir=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:th++}),this.uuid=jr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,c=i.length;a<c;a++)i[a].isDataTexture?s.push(Rs(i[a].image)):s.push(Rs(i[a]))}else s=Rs(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Rs(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Rr.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var nh=0,Is=new O,vi=class r extends mi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Li,i=Li,s=Ko,a=ec,c=ic,h=tc,o=r.DEFAULT_ANISOTROPY,l=oa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nh++}),this.uuid=jr(),this.name="",this.source=new Ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=o,this.format=c,this.internalFormat=null,this.type=h,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Is).x}get height(){return this.source.getSize(Is).y}get depth(){return this.source.getSize(Is).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==aa)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Os:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case Bs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Os:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case Bs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vi.DEFAULT_IMAGE=null;vi.DEFAULT_MAPPING=aa;vi.DEFAULT_ANISOTROPY=1;var En=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,c=s.count;a<c;a++)e.isMesh===!0?e.getVertexPosition(a,Jt):Jt.fromBufferAttribute(s,a),Jt.applyMatrix4(e.matrixWorld),this.expandByPoint(Jt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mr.copy(n.boundingBox)),Mr.applyMatrix4(e.matrixWorld),this.union(Mr)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jt),Jt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ri),xr.subVectors(this.max,Ri),oi.subVectors(e.a,Ri),ci.subVectors(e.b,Ri),li.subVectors(e.c,Ri),bn.subVectors(ci,oi),_n.subVectors(li,ci),Bn.subVectors(oi,li);let t=[0,-bn.z,bn.y,0,-_n.z,_n.y,0,-Bn.z,Bn.y,bn.z,0,-bn.x,_n.z,0,-_n.x,Bn.z,0,-Bn.x,-bn.y,bn.x,0,-_n.y,_n.x,0,-Bn.y,Bn.x,0];return!Zs(t,oi,ci,li,xr)||(t=[1,0,0,0,1,0,0,0,1],!Zs(t,oi,ci,li,xr))?!1:(yr.crossVectors(bn,_n),t=[yr.x,yr.y,yr.z],Zs(t,oi,ci,li,xr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ln=[new O,new O,new O,new O,new O,new O,new O,new O],Jt=new O,Mr=new En,oi=new O,ci=new O,li=new O,bn=new O,_n=new O,Bn=new O,Ri=new O,xr=new O,yr=new O,zn=new O;function Zs(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){zn.fromArray(r,s);let c=i.x*Math.abs(zn.x)+i.y*Math.abs(zn.y)+i.z*Math.abs(zn.z),h=e.dot(zn),o=t.dot(zn),l=n.dot(zn);if(Math.max(-Math.max(h,o,l),Math.min(h,o,l))>c)return!1}return!0}var ih=new En,Ii=new O,Ps=new O,Zr=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ih.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ii.subVectors(e,this.center);let t=Ii.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ii,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ps.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ii.copy(e.center).add(Ps)),this.expandByPoint(Ii.copy(e.center).sub(Ps))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var wt=class r{constructor(e,t,n,i,s,a,c,h,o,l,f,d,u,m,p,x){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,c,h,o,l,f,d,u,m,p,x)}set(e,t,n,i,s,a,c,h,o,l,f,d,u,m,p,x){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=s,v[5]=a,v[9]=c,v[13]=h,v[2]=o,v[6]=l,v[10]=f,v[14]=d,v[3]=u,v[7]=m,v[11]=p,v[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/hi.setFromMatrixColumn(e,0).length(),s=1/hi.setFromMatrixColumn(e,1).length(),a=1/hi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),c=Math.sin(n),h=Math.cos(i),o=Math.sin(i),l=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=a*l,u=a*f,m=c*l,p=c*f;t[0]=h*l,t[4]=-h*f,t[8]=o,t[1]=u+m*o,t[5]=d-p*o,t[9]=-c*h,t[2]=p-d*o,t[6]=m+u*o,t[10]=a*h}else if(e.order==="YXZ"){let d=h*l,u=h*f,m=o*l,p=o*f;t[0]=d+p*c,t[4]=m*c-u,t[8]=a*o,t[1]=a*f,t[5]=a*l,t[9]=-c,t[2]=u*c-m,t[6]=p+d*c,t[10]=a*h}else if(e.order==="ZXY"){let d=h*l,u=h*f,m=o*l,p=o*f;t[0]=d-p*c,t[4]=-a*f,t[8]=m+u*c,t[1]=u+m*c,t[5]=a*l,t[9]=p-d*c,t[2]=-a*o,t[6]=c,t[10]=a*h}else if(e.order==="ZYX"){let d=a*l,u=a*f,m=c*l,p=c*f;t[0]=h*l,t[4]=m*o-u,t[8]=d*o+p,t[1]=h*f,t[5]=p*o+d,t[9]=u*o-m,t[2]=-o,t[6]=c*h,t[10]=a*h}else if(e.order==="YZX"){let d=a*h,u=a*o,m=c*h,p=c*o;t[0]=h*l,t[4]=p-d*f,t[8]=m*f+u,t[1]=f,t[5]=a*l,t[9]=-c*l,t[2]=-o*l,t[6]=u*f+m,t[10]=d-p*f}else if(e.order==="XZY"){let d=a*h,u=a*o,m=c*h,p=c*o;t[0]=h*l,t[4]=-f,t[8]=o*l,t[1]=d*f+p,t[5]=a*l,t[9]=u*f-m,t[2]=m*f-u,t[6]=c*l,t[10]=p*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rh,e,sh)}lookAt(e,t,n){let i=this.elements;return Pt.subVectors(e,t),Pt.lengthSq()===0&&(Pt.z=1),Pt.normalize(),wn.crossVectors(n,Pt),wn.lengthSq()===0&&(Math.abs(n.z)===1?Pt.x+=1e-4:Pt.z+=1e-4,Pt.normalize(),wn.crossVectors(n,Pt)),wn.normalize(),br.crossVectors(Pt,wn),i[0]=wn.x,i[4]=br.x,i[8]=Pt.x,i[1]=wn.y,i[5]=br.y,i[9]=Pt.y,i[2]=wn.z,i[6]=br.z,i[10]=Pt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],c=n[4],h=n[8],o=n[12],l=n[1],f=n[5],d=n[9],u=n[13],m=n[2],p=n[6],x=n[10],v=n[14],_=n[3],g=n[7],w=n[11],H=n[15],y=i[0],T=i[4],M=i[8],b=i[12],E=i[1],S=i[5],I=i[9],A=i[13],P=i[2],Q=i[6],ie=i[10],ee=i[14],z=i[3],N=i[7],W=i[11],j=i[15];return s[0]=a*y+c*E+h*P+o*z,s[4]=a*T+c*S+h*Q+o*N,s[8]=a*M+c*I+h*ie+o*W,s[12]=a*b+c*A+h*ee+o*j,s[1]=l*y+f*E+d*P+u*z,s[5]=l*T+f*S+d*Q+u*N,s[9]=l*M+f*I+d*ie+u*W,s[13]=l*b+f*A+d*ee+u*j,s[2]=m*y+p*E+x*P+v*z,s[6]=m*T+p*S+x*Q+v*N,s[10]=m*M+p*I+x*ie+v*W,s[14]=m*b+p*A+x*ee+v*j,s[3]=_*y+g*E+w*P+H*z,s[7]=_*T+g*S+w*Q+H*N,s[11]=_*M+g*I+w*ie+H*W,s[15]=_*b+g*A+w*ee+H*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],c=e[5],h=e[9],o=e[13],l=e[2],f=e[6],d=e[10],u=e[14],m=e[3],p=e[7],x=e[11],v=e[15];return m*(+s*h*f-i*o*f-s*c*d+n*o*d+i*c*u-n*h*u)+p*(+t*h*u-t*o*d+s*a*d-i*a*u+i*o*l-s*h*l)+x*(+t*o*f-t*c*u-s*a*f+n*a*u+s*c*l-n*o*l)+v*(-i*c*l-t*h*f+t*c*d+i*a*f-n*a*d+n*h*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],c=e[5],h=e[6],o=e[7],l=e[8],f=e[9],d=e[10],u=e[11],m=e[12],p=e[13],x=e[14],v=e[15],_=f*x*o-p*d*o+p*h*u-c*x*u-f*h*v+c*d*v,g=m*d*o-l*x*o-m*h*u+a*x*u+l*h*v-a*d*v,w=l*p*o-m*f*o+m*c*u-a*p*u-l*c*v+a*f*v,H=m*f*h-l*p*h-m*c*d+a*p*d+l*c*x-a*f*x,y=t*_+n*g+i*w+s*H;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/y;return e[0]=_*T,e[1]=(p*d*s-f*x*s-p*i*u+n*x*u+f*i*v-n*d*v)*T,e[2]=(c*x*s-p*h*s+p*i*o-n*x*o-c*i*v+n*h*v)*T,e[3]=(f*h*s-c*d*s-f*i*o+n*d*o+c*i*u-n*h*u)*T,e[4]=g*T,e[5]=(l*x*s-m*d*s+m*i*u-t*x*u-l*i*v+t*d*v)*T,e[6]=(m*h*s-a*x*s-m*i*o+t*x*o+a*i*v-t*h*v)*T,e[7]=(a*d*s-l*h*s+l*i*o-t*d*o-a*i*u+t*h*u)*T,e[8]=w*T,e[9]=(m*f*s-l*p*s-m*n*u+t*p*u+l*n*v-t*f*v)*T,e[10]=(a*p*s-m*c*s+m*n*o-t*p*o-a*n*v+t*c*v)*T,e[11]=(l*c*s-a*f*s-l*n*o+t*f*o+a*n*u-t*c*u)*T,e[12]=H*T,e[13]=(l*p*i-m*f*i+m*n*d-t*p*d-l*n*x+t*f*x)*T,e[14]=(m*c*i-a*p*i-m*n*h+t*p*h+a*n*x-t*c*x)*T,e[15]=(a*f*i-l*c*i+l*n*h-t*f*h-a*n*d+t*c*d)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,c=e.y,h=e.z,o=s*a,l=s*c;return this.set(o*a+n,o*c-i*h,o*h+i*c,0,o*c+i*h,l*c+n,l*h-i*a,0,o*h-i*c,l*h+i*a,s*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,c=t._z,h=t._w,o=s+s,l=a+a,f=c+c,d=s*o,u=s*l,m=s*f,p=a*l,x=a*f,v=c*f,_=h*o,g=h*l,w=h*f,H=n.x,y=n.y,T=n.z;return i[0]=(1-(p+v))*H,i[1]=(u+w)*H,i[2]=(m-g)*H,i[3]=0,i[4]=(u-w)*y,i[5]=(1-(d+v))*y,i[6]=(x+_)*y,i[7]=0,i[8]=(m+g)*T,i[9]=(x-_)*T,i[10]=(1-(d+p))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=hi.set(i[0],i[1],i[2]).length(),a=hi.set(i[4],i[5],i[6]).length(),c=hi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Qt.copy(this);let o=1/s,l=1/a,f=1/c;return Qt.elements[0]*=o,Qt.elements[1]*=o,Qt.elements[2]*=o,Qt.elements[4]*=l,Qt.elements[5]*=l,Qt.elements[6]*=l,Qt.elements[8]*=f,Qt.elements[9]*=f,Qt.elements[10]*=f,t.setFromRotationMatrix(Qt),n.x=s,n.y=a,n.z=c,this}makePerspective(e,t,n,i,s,a,c=Di,h=!1){let o=this.elements,l=2*s/(t-e),f=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),m,p;if(h)m=s/(a-s),p=a*s/(a-s);else if(c===Di)m=-(a+s)/(a-s),p=-2*a*s/(a-s);else if(c===Ys)m=-a/(a-s),p=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return o[0]=l,o[4]=0,o[8]=d,o[12]=0,o[1]=0,o[5]=f,o[9]=u,o[13]=0,o[2]=0,o[6]=0,o[10]=m,o[14]=p,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,i,s,a,c=Di,h=!1){let o=this.elements,l=2/(t-e),f=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),m,p;if(h)m=1/(a-s),p=a/(a-s);else if(c===Di)m=-2/(a-s),p=-(a+s)/(a-s);else if(c===Ys)m=-1/(a-s),p=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return o[0]=l,o[4]=0,o[8]=0,o[12]=d,o[1]=0,o[5]=f,o[9]=0,o[13]=u,o[2]=0,o[6]=0,o[10]=m,o[14]=p,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hi=new O,Qt=new wt,rh=new O(0,0,0),sh=new O(1,1,1),wn=new O,br=new O,Pt=new O,qo=new wt,Wo=new fn,Fi=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],c=i[8],h=i[1],o=i[5],l=i[9],f=i[2],d=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,o),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(c,u),this._z=Math.atan2(h,o)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(Je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,o),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(c,u));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,o),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-l,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wo.setFromEuler(this),this.setFromQuaternion(Wo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ah=0,Xo=new O,ui=new fn,hn=new wt,_r=new O,Zi=new O,oh=new O,ch=new fn,Yo=new O(1,0,0),$o=new O(0,1,0),Jo=new O(0,0,1),Qo={type:"added"},lh={type:"removed"},di={type:"childadded",child:null},Ls={type:"childremoved",child:null},jt=class r extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ah++}),this.uuid=jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new O,t=new Fi,n=new fn,i=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new wt},normalMatrix:{value:new ke}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ui.setFromAxisAngle(e,t),this.quaternion.multiply(ui),this}rotateOnWorldAxis(e,t){return ui.setFromAxisAngle(e,t),this.quaternion.premultiply(ui),this}rotateX(e){return this.rotateOnAxis(Yo,e)}rotateY(e){return this.rotateOnAxis($o,e)}rotateZ(e){return this.rotateOnAxis(Jo,e)}translateOnAxis(e,t){return Xo.copy(e).applyQuaternion(this.quaternion),this.position.add(Xo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yo,e)}translateY(e){return this.translateOnAxis($o,e)}translateZ(e){return this.translateOnAxis(Jo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_r.copy(e):_r.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Zi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(Zi,_r,this.up):hn.lookAt(_r,Zi,this.up),this.quaternion.setFromRotationMatrix(hn),i&&(hn.extractRotation(i.matrixWorld),ui.setFromRotationMatrix(hn),this.quaternion.premultiply(ui.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qo),di.child=e,this.dispatchEvent(di),di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lh),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qo),di.child=e,this.dispatchEvent(di),di.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zi,e,oh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zi,ch,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(c=>({...c})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(c,h){return c[h.uuid]===void 0&&(c[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let o=0,l=h.length;o<l;o++){let f=h[o];s(e.shapes,f)}else s(e.shapes,h)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,o=this.material.length;h<o;h++)c.push(s(e.materials,this.material[h]));i.material=c}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let c=0;c<this.children.length;c++)i.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];i.animations.push(s(e.animations,h))}}if(t){let c=a(e.geometries),h=a(e.materials),o=a(e.textures),l=a(e.images),f=a(e.shapes),d=a(e.skeletons),u=a(e.animations),m=a(e.nodes);c.length>0&&(n.geometries=c),h.length>0&&(n.materials=h),o.length>0&&(n.textures=o),l.length>0&&(n.images=l),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(c){let h=[];for(let o in c){let l=c[o];delete l.metadata,h.push(l)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};jt.DEFAULT_UP=new O(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},wr={h:0,s:0,l:0};function Ds(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var dt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Vt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Vt.workingColorSpace){if(e=Kl(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ds(a,s,e+1/3),this.g=Ds(a,s,e),this.b=Ds(a,s,e-1/3)}return Vt.colorSpaceToWorking(this,i),this}setStyle(e,t=Gt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],c=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=sc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=un(e.r),this.g=un(e.g),this.b=un(e.b),this}copyLinearToSRGB(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return Vt.workingToColorSpace(xt.copy(this),e),Math.round(Je(xt.r*255,0,255))*65536+Math.round(Je(xt.g*255,0,255))*256+Math.round(Je(xt.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Vt.workingColorSpace){Vt.workingToColorSpace(xt.copy(this),t);let n=xt.r,i=xt.g,s=xt.b,a=Math.max(n,i,s),c=Math.min(n,i,s),h,o,l=(c+a)/2;if(c===a)h=0,o=0;else{let f=a-c;switch(o=l<=.5?f/(a+c):f/(2-a-c),a){case n:h=(i-s)/f+(i<s?6:0);break;case i:h=(s-n)/f+2;break;case s:h=(n-i)/f+4;break}h/=6}return e.h=h,e.s=o,e.l=l,e}getRGB(e,t=Vt.workingColorSpace){return Vt.workingToColorSpace(xt.copy(this),t),e.r=xt.r,e.g=xt.g,e.b=xt.b,e}getStyle(e=Gt){Vt.workingToColorSpace(xt.copy(this),e);let t=xt.r,n=xt.g,i=xt.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Sn),this.setHSL(Sn.h+e,Sn.s+t,Sn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sn),e.getHSL(wr);let n=As(Sn.h,wr.h,t),i=As(Sn.s,wr.s,t),s=As(Sn.l,wr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xt=new dt;dt.NAMES=sc;var lt=new O,Sr=new Ge,hh=0,dn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xs,this.updateRanges=[],this.gpuType=nc,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sr.fromBufferAttribute(this,t),Sr.applyMatrix3(e),this.setXY(t,Sr.x,Sr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyMatrix3(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyMatrix4(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyNormalMatrix(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.transformDirection(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),i=Ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),i=Ct(i,this.array),s=Ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xs&&(e.usage=this.usage),e}};var Lr=class extends dn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Dr=class extends dn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends dn{constructor(e,t,n){super(new Float32Array(e),t,n)}},uh=0,zt=new wt,ks=new jt,fi=new O,Lt=new En,Pi=new En,ut=new O,St=class r extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uh++}),this.uuid=jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rc(e)?Dr:Lr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ke().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zt.makeRotationFromQuaternion(e),this.applyMatrix4(zt),this}rotateX(e){return zt.makeRotationX(e),this.applyMatrix4(zt),this}rotateY(e){return zt.makeRotationY(e),this.applyMatrix4(zt),this}rotateZ(e){return zt.makeRotationZ(e),this.applyMatrix4(zt),this}translate(e,t,n){return zt.makeTranslation(e,t,n),this.applyMatrix4(zt),this}scale(e,t,n){return zt.makeScale(e,t,n),this.applyMatrix4(zt),this}lookAt(e){return ks.lookAt(e),ks.updateMatrix(),this.applyMatrix4(ks.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fi).negate(),this.translate(fi.x,fi.y,fi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Lt.setFromBufferAttribute(s),this.morphTargetsRelative?(ut.addVectors(this.boundingBox.min,Lt.min),this.boundingBox.expandByPoint(ut),ut.addVectors(this.boundingBox.max,Lt.max),this.boundingBox.expandByPoint(ut)):(this.boundingBox.expandByPoint(Lt.min),this.boundingBox.expandByPoint(Lt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Lt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let c=t[s];Pi.setFromBufferAttribute(c),this.morphTargetsRelative?(ut.addVectors(Lt.min,Pi.min),Lt.expandByPoint(ut),ut.addVectors(Lt.max,Pi.max),Lt.expandByPoint(ut)):(Lt.expandByPoint(Pi.min),Lt.expandByPoint(Pi.max))}Lt.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)ut.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(ut));if(t)for(let s=0,a=t.length;s<a;s++){let c=t[s],h=this.morphTargetsRelative;for(let o=0,l=c.count;o<l;o++)ut.fromBufferAttribute(c,o),h&&(fi.fromBufferAttribute(e,o),ut.add(fi)),i=Math.max(i,n.distanceToSquared(ut))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),c=[],h=[];for(let M=0;M<n.count;M++)c[M]=new O,h[M]=new O;let o=new O,l=new O,f=new O,d=new Ge,u=new Ge,m=new Ge,p=new O,x=new O;function v(M,b,E){o.fromBufferAttribute(n,M),l.fromBufferAttribute(n,b),f.fromBufferAttribute(n,E),d.fromBufferAttribute(s,M),u.fromBufferAttribute(s,b),m.fromBufferAttribute(s,E),l.sub(o),f.sub(o),u.sub(d),m.sub(d);let S=1/(u.x*m.y-m.x*u.y);isFinite(S)&&(p.copy(l).multiplyScalar(m.y).addScaledVector(f,-u.y).multiplyScalar(S),x.copy(f).multiplyScalar(u.x).addScaledVector(l,-m.x).multiplyScalar(S),c[M].add(p),c[b].add(p),c[E].add(p),h[M].add(x),h[b].add(x),h[E].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let M=0,b=_.length;M<b;++M){let E=_[M],S=E.start,I=E.count;for(let A=S,P=S+I;A<P;A+=3)v(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let g=new O,w=new O,H=new O,y=new O;function T(M){H.fromBufferAttribute(i,M),y.copy(H);let b=c[M];g.copy(b),g.sub(H.multiplyScalar(H.dot(b))).normalize(),w.crossVectors(y,b);let S=w.dot(h[M])<0?-1:1;a.setXYZW(M,g.x,g.y,g.z,S)}for(let M=0,b=_.length;M<b;++M){let E=_[M],S=E.start,I=E.count;for(let A=S,P=S+I;A<P;A+=3)T(e.getX(A+0)),T(e.getX(A+1)),T(e.getX(A+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new O,s=new O,a=new O,c=new O,h=new O,o=new O,l=new O,f=new O;if(e)for(let d=0,u=e.count;d<u;d+=3){let m=e.getX(d+0),p=e.getX(d+1),x=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,p),a.fromBufferAttribute(t,x),l.subVectors(a,s),f.subVectors(i,s),l.cross(f),c.fromBufferAttribute(n,m),h.fromBufferAttribute(n,p),o.fromBufferAttribute(n,x),c.add(l),h.add(l),o.add(l),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(p,h.x,h.y,h.z),n.setXYZ(x,o.x,o.y,o.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),l.subVectors(a,s),f.subVectors(i,s),l.cross(f),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ut.fromBufferAttribute(e,t),ut.normalize(),e.setXYZ(t,ut.x,ut.y,ut.z)}toNonIndexed(){function e(c,h){let o=c.array,l=c.itemSize,f=c.normalized,d=new o.constructor(h.length*l),u=0,m=0;for(let p=0,x=h.length;p<x;p++){c.isInterleavedBufferAttribute?u=h[p]*c.data.stride+c.offset:u=h[p]*l;for(let v=0;v<l;v++)d[m++]=o[u++]}return new dn(d,l,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let c in i){let h=i[c],o=e(h,n);t.setAttribute(c,o)}let s=this.morphAttributes;for(let c in s){let h=[],o=s[c];for(let l=0,f=o.length;l<f;l++){let d=o[l],u=e(d,n);h.push(u)}t.morphAttributes[c]=h}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,h=a.length;c<h;c++){let o=a[c];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let o in h)h[o]!==void 0&&(e[o]=h[o]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let o=n[h];e.data.attributes[h]=o.toJSON(e.data)}let i={},s=!1;for(let h in this.morphAttributes){let o=this.morphAttributes[h],l=[];for(let f=0,d=o.length;f<d;f++){let u=o[f];l.push(u.toJSON(e.data))}l.length>0&&(i[h]=l,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let o in i){let l=i[o];this.setAttribute(o,l.clone(t))}let s=e.morphAttributes;for(let o in s){let l=[],f=s[o];for(let d=0,u=f.length;d<u;d++)l.push(f[d].clone(t));this.morphAttributes[o]=l}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let o=0,l=a.length;o<l;o++){let f=a[o];this.addGroup(f.start,f.count,f.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vn=class r extends St{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let c=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let h=[],o=[],l=[],f=[],d=0,u=0;m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(h),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(f,2));function m(p,x,v,_,g,w,H,y,T,M,b){let E=w/T,S=H/M,I=w/2,A=H/2,P=y/2,Q=T+1,ie=M+1,ee=0,z=0,N=new O;for(let W=0;W<ie;W++){let j=W*S-A;for(let D=0;D<Q;D++){let ne=D*E-I;N[p]=ne*_,N[x]=j*g,N[v]=P,o.push(N.x,N.y,N.z),N[p]=0,N[x]=0,N[v]=y>0?1:-1,l.push(N.x,N.y,N.z),f.push(D/T),f.push(1-W/M),ee+=1}}for(let W=0;W<M;W++)for(let j=0;j<T;j++){let D=d+j+Q*W,ne=d+j+Q*(W+1),he=d+(j+1)+Q*(W+1),R=d+(j+1)+Q*W;h.push(D,ne,R),h.push(ne,he,R),z+=6}c.addGroup(u,z,b),u+=z,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ac(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Et(r){let e={};for(let t=0;t<r.length;t++){let n=ac(r[t]);for(let i in n)e[i]=n[i]}return e}var pn=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Oi=class extends jt{constructor(){super(),this.isBone=!0,this.type="Bone"}};var Bi=class r extends St{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,c=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:c,thetaLength:h};let o=this;i=Math.floor(i),s=Math.floor(s);let l=[],f=[],d=[],u=[],m=0,p=[],x=n/2,v=0;_(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(l),this.setAttribute("position",new je(f,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(u,2));function _(){let w=new O,H=new O,y=0,T=(t-e)/n;for(let M=0;M<=s;M++){let b=[],E=M/s,S=E*(t-e)+e;for(let I=0;I<=i;I++){let A=I/i,P=A*h+c,Q=Math.sin(P),ie=Math.cos(P);H.x=S*Q,H.y=-E*n+x,H.z=S*ie,f.push(H.x,H.y,H.z),w.set(Q,T,ie).normalize(),d.push(w.x,w.y,w.z),u.push(A,1-E),b.push(m++)}p.push(b)}for(let M=0;M<i;M++)for(let b=0;b<s;b++){let E=p[b][M],S=p[b+1][M],I=p[b+1][M+1],A=p[b][M+1];(e>0||b!==0)&&(l.push(E,S,A),y+=3),(t>0||b!==s-1)&&(l.push(S,I,A),y+=3)}o.addGroup(v,y,0),v+=y}function g(w){let H=m,y=new Ge,T=new O,M=0,b=w===!0?e:t,E=w===!0?1:-1;for(let I=1;I<=i;I++)f.push(0,x*E,0),d.push(0,E,0),u.push(.5,.5),m++;let S=m;for(let I=0;I<=i;I++){let P=I/i*h+c,Q=Math.cos(P),ie=Math.sin(P);T.x=b*ie,T.y=x*E,T.z=b*Q,f.push(T.x,T.y,T.z),d.push(0,E,0),y.x=Q*.5+.5,y.y=ie*.5*E+.5,u.push(y.x,y.y),m++}for(let I=0;I<i;I++){let A=H+I,P=S+I;w===!0?l.push(P,P+1,A):l.push(P+1,P,A),M+=3}o.addGroup(v,M,w===!0?1:2),v+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var qt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;t?a=t:a=e*n[s-1];let c=0,h=s-1,o;for(;c<=h;)if(i=Math.floor(c+(h-c)/2),o=n[i]-a,o<0)c=i+1;else if(o>0)h=i-1;else{h=i;break}if(i=h,n[i]===a)return i/(s-1);let l=n[i],d=n[i+1]-l,u=(a-l)/d;return(i+u)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),c=this.getPoint(s),h=t||(a.isVector2?new Ge:new O);return h.copy(c).sub(a).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,i=[],s=[],a=[],c=new O,h=new wt;for(let u=0;u<=e;u++){let m=u/e;i[u]=this.getTangentAt(m,new O)}s[0]=new O,a[0]=new O;let o=Number.MAX_VALUE,l=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);l<=o&&(o=l,n.set(1,0,0)),f<=o&&(o=f,n.set(0,1,0)),d<=o&&n.set(0,0,1),c.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],c),a[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),a[u]=a[u-1].clone(),c.crossVectors(i[u-1],i[u]),c.length()>Number.EPSILON){c.normalize();let m=Math.acos(Je(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(h.makeRotationAxis(c,m))}a[u].crossVectors(i[u],s[u])}if(t===!0){let u=Math.acos(Je(s[0].dot(s[e]),-1,1));u/=e,i[0].dot(c.crossVectors(s[0],s[e]))>0&&(u=-u);for(let m=1;m<=e;m++)s[m].applyMatrix4(h.makeRotationAxis(i[m],u*m)),a[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},zi=class extends qt{constructor(e=0,t=0,n=1,i=1,s=0,a=Math.PI*2,c=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=c,this.aRotation=h}getPoint(e,t=new Ge){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);let c=this.aStartAngle+e*s,h=this.aX+this.xRadius*Math.cos(c),o=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let l=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=h-this.aX,u=o-this.aY;h=d*l-u*f+this.aX,o=d*f+u*l+this.aY}return n.set(h,o)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},kr=class extends zi{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ca(){let r=0,e=0,t=0,n=0;function i(s,a,c,h){r=s,e=c,t=-3*s+3*a-2*c-h,n=2*s-2*a+c+h}return{initCatmullRom:function(s,a,c,h,o){i(a,c,o*(c-s),o*(h-a))},initNonuniformCatmullRom:function(s,a,c,h,o,l,f){let d=(a-s)/o-(c-s)/(o+l)+(c-a)/l,u=(c-a)/l-(h-a)/(l+f)+(h-c)/f;d*=l,u*=l,i(a,c,d,u)},calc:function(s){let a=s*s,c=a*s;return r+e*s+t*a+n*c}}}var Er=new O,Ns=new ca,Us=new ca,Fs=new ca,Tn=class extends qt{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new O){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1);let o,l;this.closed||c>0?o=i[(c-1)%s]:(Er.subVectors(i[0],i[1]).add(i[0]),o=Er);let f=i[c%s],d=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(Er.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=Er),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(l),u);p<1e-4&&(p=1),m<1e-4&&(m=p),x<1e-4&&(x=p),Ns.initNonuniformCatmullRom(o.x,f.x,d.x,l.x,m,p,x),Us.initNonuniformCatmullRom(o.y,f.y,d.y,l.y,m,p,x),Fs.initNonuniformCatmullRom(o.z,f.z,d.z,l.z,m,p,x)}else this.curveType==="catmullrom"&&(Ns.initCatmullRom(o.x,f.x,d.x,l.x,this.tension),Us.initCatmullRom(o.y,f.y,d.y,l.y,this.tension),Fs.initCatmullRom(o.z,f.z,d.z,l.z,this.tension));return n.set(Ns.calc(h),Us.calc(h),Fs.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new O().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function jo(r,e,t,n,i){let s=(n-e)*.5,a=(i-t)*.5,c=r*r,h=r*c;return(2*t-2*n+s+a)*h+(-3*t+3*n-2*s-a)*c+s*r+t}function dh(r,e){let t=1-r;return t*t*e}function fh(r,e){return 2*(1-r)*r*e}function ph(r,e){return r*r*e}function ki(r,e,t,n){return dh(r,e)+fh(r,t)+ph(r,n)}function mh(r,e){let t=1-r;return t*t*t*e}function vh(r,e){let t=1-r;return 3*t*t*r*e}function gh(r,e){return 3*(1-r)*r*r*e}function Mh(r,e){return r*r*r*e}function Ni(r,e,t,n,i){return mh(r,e)+vh(r,t)+gh(r,n)+Mh(r,i)}var Nr=class extends qt{constructor(e=new Ge,t=new Ge,n=new Ge,i=new Ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ge){let n=t,i=this.v0,s=this.v1,a=this.v2,c=this.v3;return n.set(Ni(e,i.x,s.x,a.x,c.x),Ni(e,i.y,s.y,a.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ur=class extends qt{constructor(e=new O,t=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new O){let n=t,i=this.v0,s=this.v1,a=this.v2,c=this.v3;return n.set(Ni(e,i.x,s.x,a.x,c.x),Ni(e,i.y,s.y,a.y,c.y),Ni(e,i.z,s.z,a.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fr=class extends qt{constructor(e=new Ge,t=new Ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Or=class extends qt{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Br=class extends qt{constructor(e=new Ge,t=new Ge,n=new Ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ge){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ki(e,i.x,s.x,a.x),ki(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vi=class extends qt{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ki(e,i.x,s.x,a.x),ki(e,i.y,s.y,a.y),ki(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zr=class extends qt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ge){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),c=s-a,h=i[a===0?a:a-1],o=i[a],l=i[a>i.length-2?i.length-1:a+1],f=i[a>i.length-3?i.length-1:a+2];return n.set(jo(c,h.x,o.x,l.x,f.x),jo(c,h.y,o.y,l.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ge().fromArray(i))}return this}},xh=Object.freeze({__proto__:null,ArcCurve:kr,CatmullRomCurve3:Tn,CubicBezierCurve:Nr,CubicBezierCurve3:Ur,EllipseCurve:zi,LineCurve:Fr,LineCurve3:Or,QuadraticBezierCurve:Br,QuadraticBezierCurve3:Vi,SplineCurve:zr});var Gi=class r extends St{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,c=Math.floor(n),h=Math.floor(i),o=c+1,l=h+1,f=e/c,d=t/h,u=[],m=[],p=[],x=[];for(let v=0;v<l;v++){let _=v*d-a;for(let g=0;g<o;g++){let w=g*f-s;m.push(w,-_,0),p.push(0,0,1),x.push(g/c),x.push(1-v/h)}}for(let v=0;v<h;v++)for(let _=0;_<c;_++){let g=_+o*v,w=_+o*(v+1),H=_+1+o*(v+1),y=_+1+o*v;u.push(g,w,y),u.push(w,H,y)}this.setIndex(u),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(p,3)),this.setAttribute("uv",new je(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var gi=class r extends St{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(a+c,Math.PI),o=0,l=[],f=new O,d=new O,u=[],m=[],p=[],x=[];for(let v=0;v<=n;v++){let _=[],g=v/n,w=0;v===0&&a===0?w=.5/t:v===n&&h===Math.PI&&(w=-.5/t);for(let H=0;H<=t;H++){let y=H/t;f.x=-e*Math.cos(i+y*s)*Math.sin(a+g*c),f.y=e*Math.cos(a+g*c),f.z=e*Math.sin(i+y*s)*Math.sin(a+g*c),m.push(f.x,f.y,f.z),d.copy(f).normalize(),p.push(d.x,d.y,d.z),x.push(y+w,1-g),_.push(o++)}l.push(_)}for(let v=0;v<n;v++)for(let _=0;_<t;_++){let g=l[v][_+1],w=l[v][_],H=l[v+1][_],y=l[v+1][_+1];(v!==0||a>0)&&u.push(g,w,y),(v!==n-1||h<Math.PI)&&u.push(w,H,y)}this.setIndex(u),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(p,3)),this.setAttribute("uv",new je(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Gn=class r extends St{constructor(e=new Vi(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let c=new O,h=new O,o=new Ge,l=new O,f=[],d=[],u=[],m=[];p(),this.setIndex(m),this.setAttribute("position",new je(f,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(u,2));function p(){for(let g=0;g<t;g++)x(g);x(s===!1?t:0),_(),v()}function x(g){l=e.getPointAt(g/t,l);let w=a.normals[g],H=a.binormals[g];for(let y=0;y<=i;y++){let T=y/i*Math.PI*2,M=Math.sin(T),b=-Math.cos(T);h.x=b*w.x+M*H.x,h.y=b*w.y+M*H.y,h.z=b*w.z+M*H.z,h.normalize(),d.push(h.x,h.y,h.z),c.x=l.x+n*h.x,c.y=l.y+n*h.y,c.z=l.z+n*h.z,f.push(c.x,c.y,c.z)}}function v(){for(let g=1;g<=t;g++)for(let w=1;w<=i;w++){let H=(i+1)*(g-1)+(w-1),y=(i+1)*g+(w-1),T=(i+1)*g+w,M=(i+1)*(g-1)+w;m.push(H,y,M),m.push(y,T,M)}}function _(){for(let g=0;g<=t;g++)for(let w=0;w<=i;w++)o.x=g/t,o.y=w/i,u.push(o.x,o.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new xh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Tr(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function yh(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var qn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let c=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let c=t[1];e<c&&(n=2,s=c);for(let h=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let c=n+a>>>1;e<t[c]?a=c:n=c+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vr=class extends qn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zs,endingEnd:zs}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,c=i[s],h=i[a];if(c===void 0)switch(this.getSettings_().endingStart){case Vs:s=e,c=2*t-n;break;case Gs:s=i.length-2,c=t+i[s]-i[s+1];break;default:s=e,c=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Vs:a=e,h=2*n-t;break;case Gs:a=1,h=n+i[1]-i[0];break;default:a=e-1,h=t}let o=(n-t)*.5,l=this.valueSize;this._weightPrev=o/(t-c),this._weightNext=o/(h-n),this._offsetPrev=s*l,this._offsetNext=a*l}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=e*c,o=h-c,l=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-t)/(i-t),p=m*m,x=p*m,v=-d*x+2*d*p-d*m,_=(1+d)*x+(-1.5-2*d)*p+(-.5+d)*m+1,g=(-1-u)*x+(1.5+u)*p+.5*m,w=u*x-u*p;for(let H=0;H!==c;++H)s[H]=v*a[l+H]+_*a[o+H]+g*a[h+H]+w*a[f+H];return s}},Gr=class extends qn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=e*c,o=h-c,l=(n-t)/(i-t),f=1-l;for(let d=0;d!==c;++d)s[d]=a[o+d]*f+a[h+d]*l;return s}},qr=class extends qn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Dt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Tr(t,this.TimeBufferType),this.values=Tr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tr(e.times,Array),values:Tr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vr(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ui:t=this.InterpolantFactoryMethodDiscrete;break;case Cr:t=this.InterpolantFactoryMethodLinear;break;case Ar:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ui;case this.InterpolantFactoryMethodLinear:return Cr;case this.InterpolantFactoryMethodSmooth:return Ar}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let c=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*c,a*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let c=0;c!==s;c++){let h=n[c];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,h),e=!1;break}if(a!==null&&a>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,h,a),e=!1;break}a=h}if(i!==void 0&&yh(i))for(let c=0,h=i.length;c!==h;++c){let o=i[c];if(isNaN(o)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ar,s=e.length-1,a=1;for(let c=1;c<s;++c){let h=!1,o=e[c],l=e[c+1];if(o!==l&&(c!==1||o!==e[0]))if(i)h=!0;else{let f=c*n,d=f-n,u=f+n;for(let m=0;m!==n;++m){let p=t[f+m];if(p!==t[d+m]||p!==t[u+m]){h=!0;break}}}if(h){if(c!==a){e[a]=e[c];let f=c*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++a}}if(s>0){e[a]=e[s];for(let c=s*n,h=a*n,o=0;o!==n;++o)t[h+o]=t[c+o];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Dt.prototype.ValueTypeName="";Dt.prototype.TimeBufferType=Float32Array;Dt.prototype.ValueBufferType=Float32Array;Dt.prototype.DefaultInterpolation=Cr;var An=class extends Dt{constructor(e,t,n){super(e,t,n)}};An.prototype.ValueTypeName="bool";An.prototype.ValueBufferType=Array;An.prototype.DefaultInterpolation=Ui;An.prototype.InterpolantFactoryMethodLinear=void 0;An.prototype.InterpolantFactoryMethodSmooth=void 0;var Wr=class extends Dt{constructor(e,t,n,i){super(e,t,n,i)}};Wr.prototype.ValueTypeName="color";var Xr=class extends Dt{constructor(e,t,n,i){super(e,t,n,i)}};Xr.prototype.ValueTypeName="number";var Yr=class extends qn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=(n-t)/(i-t),o=e*c;for(let l=o+c;o!==l;o+=4)fn.slerpFlat(s,0,a,o-c,a,o,h);return s}},qi=class extends Dt{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Yr(this.times,this.values,this.getValueSize(),e)}};qi.prototype.ValueTypeName="quaternion";qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Hn=class extends Dt{constructor(e,t,n){super(e,t,n)}};Hn.prototype.ValueTypeName="string";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=Ui;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var $r=class extends Dt{constructor(e,t,n,i){super(e,t,n,i)}};$r.prototype.ValueTypeName="vector";var Jr=class{constructor(e,t,n){let i=this,s=!1,a=0,c=0,h,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(l){c++,s===!1&&i.onStart!==void 0&&i.onStart(l,a,c),s=!0},this.itemEnd=function(l){a++,i.onProgress!==void 0&&i.onProgress(l,a,c),a===c&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return h?h(l):l},this.setURLModifier=function(l){return h=l,this},this.addHandler=function(l,f){return o.push(l,f),this},this.removeHandler=function(l){let f=o.indexOf(l);return f!==-1&&o.splice(f,2),this},this.getHandler=function(l){for(let f=0,d=o.length;f<d;f+=2){let u=o[f],m=o[f+1];if(u.global&&(u.lastIndex=0),u.test(l))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},oc=new Jr,Qr=class{constructor(e){this.manager=e!==void 0?e:oc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Qr.DEFAULT_MATERIAL_NAME="__DEFAULT";var la="\\[\\]\\.:\\/",bh=new RegExp("["+la+"]","g"),ha="[^"+la+"]",_h="[^"+la.replace("\\.","")+"]",wh=/((?:WC+[\/:])*)/.source.replace("WC",ha),Sh=/(WCOD+)?/.source.replace("WCOD",_h),Eh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ha),Th=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ha),Ah=new RegExp("^"+wh+Sh+Eh+Th+"$"),Hh=["material","materials","bones","map"],Qs=class{constructor(e,t,n){let i=n||nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bh,"")}static parseTrackName(e){let t=Ah.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Hh.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let c=s[a];if(c.name===t||c.uuid===t)return c;let h=n(c.children);if(h)return h}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let o=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===o){o=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(o!==void 0){if(e[o]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[o]}}let a=e[i];if(a===void 0){let o=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+o+"."+i+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nt.Composite=Qs;nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nt.prototype.GetterByBindingType=[nt.prototype._getValue_direct,nt.prototype._getValue_array,nt.prototype._getValue_arrayElement,nt.prototype._getValue_toArray];nt.prototype.SetterByBindingTypeAndVersioning=[[nt.prototype._setValue_direct,nt.prototype._setValue_direct_setNeedsUpdate,nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_array,nt.prototype._setValue_array_setNeedsUpdate,nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_arrayElement,nt.prototype._setValue_arrayElement_setNeedsUpdate,nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_fromArray,nt.prototype._setValue_fromArray_setNeedsUpdate,nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var Ch=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rh=`#ifdef USE_ALPHAHASH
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
#endif`,Ih=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ph=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dh=`#ifdef USE_AOMAP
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
#endif`,kh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nh=`#ifdef USE_BATCHING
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
#endif`,Uh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Oh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zh=`#ifdef USE_IRIDESCENCE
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
#endif`,Vh=`#ifdef USE_BUMPMAP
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
#endif`,Gh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$h=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jh=`#define PI 3.141592653589793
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
} // validated`,Kh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,eu=`vec3 transformedNormal = objectNormal;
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
#endif`,tu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ru=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,su="gl_FragColor = linearToOutputTexel( gl_FragColor );",au=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ou=`#ifdef USE_ENVMAP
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
#endif`,cu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lu=`#ifdef USE_ENVMAP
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
#endif`,hu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uu=`#ifdef USE_ENVMAP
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
#endif`,du=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vu=`#ifdef USE_GRADIENTMAP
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
}`,gu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yu=`uniform bool receiveShadow;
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
#endif`,bu=`#ifdef USE_ENVMAP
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
#endif`,_u=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Su=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Eu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tu=`PhysicalMaterial material;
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
#endif`,Au=`struct PhysicalMaterial {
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
}`,Hu=`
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
#endif`,Cu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ru=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Iu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Du=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ku=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uu=`#if defined( USE_POINTS_UV )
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
#endif`,Fu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ou=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gu=`#ifdef USE_MORPHTARGETS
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
#endif`,qu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$u=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ju=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qu=`#ifdef USE_NORMALMAP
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
#endif`,ju=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ku=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ed=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,td=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,id=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ad=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,od=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ld=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ud=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fd=`float getShadowMask() {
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
}`,pd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,md=`#ifdef USE_SKINNING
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
#endif`,vd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gd=`#ifdef USE_SKINNING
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
#endif`,Md=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_d=`#ifdef USE_TRANSMISSION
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
#endif`,wd=`#ifdef USE_TRANSMISSION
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
#endif`,Sd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ed=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Td=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ad=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cd=`uniform sampler2D t2D;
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
}`,Rd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Id=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ld=`#include <common>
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
}`,Dd=`#if DEPTH_PACKING == 3200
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
}`,kd=`#define DISTANCE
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
}`,Nd=`#define DISTANCE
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
}`,Ud=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Od=`uniform float scale;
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
}`,Bd=`uniform vec3 diffuse;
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
}`,zd=`#include <common>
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
}`,Vd=`uniform vec3 diffuse;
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
}`,Gd=`#define LAMBERT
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
}`,qd=`#define LAMBERT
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
}`,Wd=`#define MATCAP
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
}`,Xd=`#define MATCAP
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
}`,Yd=`#define NORMAL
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
}`,$d=`#define NORMAL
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
}`,Jd=`#define PHONG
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
}`,Qd=`#define PHONG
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
}`,jd=`#define STANDARD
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
}`,Kd=`#define STANDARD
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
}`,ef=`#define TOON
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
}`,tf=`#define TOON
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
}`,nf=`uniform float size;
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
}`,rf=`uniform vec3 diffuse;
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
}`,sf=`#include <common>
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
}`,af=`uniform vec3 color;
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
}`,of=`uniform float rotation;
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
}`,cf=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:Ch,alphahash_pars_fragment:Rh,alphamap_fragment:Ih,alphamap_pars_fragment:Zh,alphatest_fragment:Ph,alphatest_pars_fragment:Lh,aomap_fragment:Dh,aomap_pars_fragment:kh,batching_pars_vertex:Nh,batching_vertex:Uh,begin_vertex:Fh,beginnormal_vertex:Oh,bsdfs:Bh,iridescence_fragment:zh,bumpmap_pars_fragment:Vh,clipping_planes_fragment:Gh,clipping_planes_pars_fragment:qh,clipping_planes_pars_vertex:Wh,clipping_planes_vertex:Xh,color_fragment:Yh,color_pars_fragment:$h,color_pars_vertex:Jh,color_vertex:Qh,common:jh,cube_uv_reflection_fragment:Kh,defaultnormal_vertex:eu,displacementmap_pars_vertex:tu,displacementmap_vertex:nu,emissivemap_fragment:iu,emissivemap_pars_fragment:ru,colorspace_fragment:su,colorspace_pars_fragment:au,envmap_fragment:ou,envmap_common_pars_fragment:cu,envmap_pars_fragment:lu,envmap_pars_vertex:hu,envmap_physical_pars_fragment:bu,envmap_vertex:uu,fog_vertex:du,fog_pars_vertex:fu,fog_fragment:pu,fog_pars_fragment:mu,gradientmap_pars_fragment:vu,lightmap_pars_fragment:gu,lights_lambert_fragment:Mu,lights_lambert_pars_fragment:xu,lights_pars_begin:yu,lights_toon_fragment:_u,lights_toon_pars_fragment:wu,lights_phong_fragment:Su,lights_phong_pars_fragment:Eu,lights_physical_fragment:Tu,lights_physical_pars_fragment:Au,lights_fragment_begin:Hu,lights_fragment_maps:Cu,lights_fragment_end:Ru,logdepthbuf_fragment:Iu,logdepthbuf_pars_fragment:Zu,logdepthbuf_pars_vertex:Pu,logdepthbuf_vertex:Lu,map_fragment:Du,map_pars_fragment:ku,map_particle_fragment:Nu,map_particle_pars_fragment:Uu,metalnessmap_fragment:Fu,metalnessmap_pars_fragment:Ou,morphinstance_vertex:Bu,morphcolor_vertex:zu,morphnormal_vertex:Vu,morphtarget_pars_vertex:Gu,morphtarget_vertex:qu,normal_fragment_begin:Wu,normal_fragment_maps:Xu,normal_pars_fragment:Yu,normal_pars_vertex:$u,normal_vertex:Ju,normalmap_pars_fragment:Qu,clearcoat_normal_fragment_begin:ju,clearcoat_normal_fragment_maps:Ku,clearcoat_pars_fragment:ed,iridescence_pars_fragment:td,opaque_fragment:nd,packing:id,premultiplied_alpha_fragment:rd,project_vertex:sd,dithering_fragment:ad,dithering_pars_fragment:od,roughnessmap_fragment:cd,roughnessmap_pars_fragment:ld,shadowmap_pars_fragment:hd,shadowmap_pars_vertex:ud,shadowmap_vertex:dd,shadowmask_pars_fragment:fd,skinbase_vertex:pd,skinning_pars_vertex:md,skinning_vertex:vd,skinnormal_vertex:gd,specularmap_fragment:Md,specularmap_pars_fragment:xd,tonemapping_fragment:yd,tonemapping_pars_fragment:bd,transmission_fragment:_d,transmission_pars_fragment:wd,uv_pars_fragment:Sd,uv_pars_vertex:Ed,uv_vertex:Td,worldpos_vertex:Ad,background_vert:Hd,background_frag:Cd,backgroundCube_vert:Rd,backgroundCube_frag:Id,cube_vert:Zd,cube_frag:Pd,depth_vert:Ld,depth_frag:Dd,distanceRGBA_vert:kd,distanceRGBA_frag:Nd,equirect_vert:Ud,equirect_frag:Fd,linedashed_vert:Od,linedashed_frag:Bd,meshbasic_vert:zd,meshbasic_frag:Vd,meshlambert_vert:Gd,meshlambert_frag:qd,meshmatcap_vert:Wd,meshmatcap_frag:Xd,meshnormal_vert:Yd,meshnormal_frag:$d,meshphong_vert:Jd,meshphong_frag:Qd,meshphysical_vert:jd,meshphysical_frag:Kd,meshtoon_vert:ef,meshtoon_frag:tf,points_vert:nf,points_frag:rf,shadow_vert:sf,shadow_frag:af,sprite_vert:of,sprite_frag:cf},ge={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},cc={basic:{uniforms:Et([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Et([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new dt(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Et([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Et([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Et([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new dt(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Et([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Et([ge.points,ge.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Et([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Et([ge.common,ge.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Et([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Et([ge.sprite,ge.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:Et([ge.common,ge.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:Et([ge.lights,ge.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};cc.physical={uniforms:Et([cc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var Wn=(1+Math.sqrt(5))/2,Mi=1/Wn,UM=[new O(-Wn,Mi,0),new O(Wn,Mi,0),new O(-Mi,0,Wn),new O(Mi,0,Wn),new O(0,Wn,-Mi),new O(0,Wn,Mi),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)];var FM=new Float32Array(16),OM=new Float32Array(9),BM=new Float32Array(4);var zM={[js]:Ks,[ea]:ra,[na]:sa,[ta]:ia,[Ks]:js,[ra]:ea,[sa]:na,[ia]:ta};function lc({shape:r,obj:e,group:t,box:n,ball:i,tube:s,shadow:a,cyl:c}){let h=new pn,o=t(h),l=[],f=[],d=2304326,u=4084096,m=13490937,p=15068671,x=16776442,v=t(o,-.22,.951,.39);v.name="seat.driver",v.rotation.y=-.96,v.scale.setScalar(.62);function _(g,w,H){let y=r(g,()=>{let T=[],M=[];w.forEach(([S,I,A,P,Q],ie)=>{for(let ee=0;ee<48;ee++){let z=Math.PI*2*ee/48,N=ie*48+ee,W=ie*48+(ee+1)%48,j=D=>Math.sign(D)*Math.pow(Math.abs(D),Q);T.push(S+A*j(Math.cos(z)),I,P*j(Math.sin(z))),ie&&M.push(N-48,N,W,W,W-48,N-48)}});let E=new St;return E.setAttribute("position",new je(T,3)),E.setIndex(M),E.computeVertexNormals(),E});e(o,y,H,0,0,0,.59)}a(h,0,0,3.55,1.71,.52),n(o,0,.345,0,4.92,.21,1.97,d,.1),_("sedan",[[0,.28,2.38,1,.47],[0,.42,2.58,1.04,.47],[0,.7,2.61,1.09,.5],[.005,.85,2.57,1.085,.55],[.064,.975,2.38,1.06,.58],[.18,1.06,1.93,1.01,.61],[.24,1.09,1.72,.92,.55],[.24,1.09,.01,.01,1]],p),_("windows",[[.26,1.068,1.72,.97,.55],[.31,1.17,1.48,.93,.55],[.36,1.22,1.35,.88,.5],[.36,1.22,.001,.001,1]],d),n(o,.96,1.24,0,.72,.56,1.58,u,.17),n(o,-1.15,1.24,0,.26,.27,1.49,u,.106);for(let g of[-1,1]){s(o,[[-1.52,1.06,.78*g],[-1.14,1.46,.73*g],[-1.02,1.6,.72*g]],.043,d),s(o,[[.76,1.52,.72*g],[1.22,1.38,.76*g],[1.82,1.07,.78*g]],.047,d),s(o,[[-1.04,1.09,g*.89],[.02,1.09,g*.96],[1.27,1.1,g*.88]],.028,u),i(o,-1,1.13,g*1.05,.17,.077,.133,p);for(let w of[.12,1.15])n(o,w,.89,(w>1?1.026:1.081)*g,.24,.036,.034,u,.016);for(let w of[-1.62,1.61]){a(h,w,g,.63,.34,.68);let H=t(o,w,.486,g*1.02);l.push(H);let y=(T,M,b,E)=>{c(H,0,0,g*b,T,M,E).rotation.x=Math.PI/2};y(.482,.338,0,1382705),y(.372,.348,0,m),y(.332,.35,0,d);for(let T=0;T<10;T++){let M=t(H,0,0,g*.181);M.rotation.z=T*Math.PI/5,n(M,.177,0,0,.32,.074,.019,m).rotation.z=.22*g}y(.113,.39,0,u),y(.065,.4,0,x)}s(o,[[-2.56,.74,.4*g],[-2.47,.79,.69*g],[-2.21,.856,.9*g]],.081,d),s(o,[[-2.601,.781,.41*g],[-2.5,.837,.71*g],[-2.19,.917,.91*g]],.046,x),s(o,[[2.58,.77,.31*g],[2.48,.79,.69*g],[2.25,.84,.89*g]],.07,16075378)}s(o,[[-2.52,.45,-.67],[-2.607,.41,0],[-2.52,.45,.67]],.058,d),s(o,[[-1.02,1.6,-.72],[-1.17,1.61,0],[-1.02,1.6,.72]],.034,u),s(o,Array.from({length:17},(g,w)=>[-.766+.07*Math.cos(w*Math.PI/8),1.42+.19*Math.cos(w*Math.PI/8),.485+.207*Math.sin(w*Math.PI/8)]),.04,d);for(let g of[-1,1])for(let w=0;w<4;w++)f.push(n(h,0,.014,g*1.63,.81,.018,.078,12172530,.009));return{seat:v,world:h,update(g){o.position.y=.016*Math.sin(g*8),o.rotation.z=.006*Math.sin(g*5);for(let w of l)w.rotation.z=6*g;f.forEach((w,H)=>{w.position.x=(H*1.72+g*2.89)%6.88-3.44,w.scale.x=Math.max(.001,Math.min(1,(3.43-Math.abs(w.position.x))*2.3))})}}}var ct=Math.PI,{sin:Ae,cos:st,abs:Rn,pow:dc}=Math,hc=16755142,lf=16741538,Kr=16770444,Cn=1060458,uc=(r,e)=>Math.sign(r)*dc(Rn(r),e),it=r=>Math.max(0,Math.min(r,1)),Wi=(r,e,t,n=t)=>Math.exp(-((r/t)**2+(e/n)**2)),xi=r=>(r=it(r),r*r*(3-2*r));function fc({actors:r,group:e,obj:t,shape:n,shadow:i,view:s,rot:a,box:c}){let h={};function o(U,K,Te=0,we=0,Le=0){let He=new Oi;return He.name=K,He.position.set(Te,we,Le),U.add(He),h[K]=He,He}let l=o(r,"root"),f=o(l,"body"),d=o(f,"hips"),u=.00206;d.scale.setScalar(u);let m=o(d,"head",0,684,0),p=e(m,0,-684,0),x=o(d,"grip",0,289,335),v=e(x),_=e(d),g=[],w=[],H=[],y=[],T=new O,M=0;function b(U,K,Te,we=.26,Le=4){return t(U,n("courier"+M++,()=>K),Te,0,0,0,we,Le)}function E(U,K,Te,we,Le=.7,He=()=>0,Z=.26,k=4){let F=K.map(()=>new O),J=K.map(q=>new O(...q)),V=Te.map(([q,$,ce])=>{let fe=J[$].clone().sub(J[q]).cross(J[ce].clone().sub(J[q])).normalize();if(fe.lengthSq())for(let ye of[q,$,ce])F[ye].add(fe);return fe});F.forEach(q=>q.normalize());let oe=new Map;Te.forEach(([q,$,ce,fe],ye)=>{if(!V[ye].lengthSq())return;let Ie=fe??we;oe.has(Ie)||oe.set(Ie,{pos:[],n:[],shade:[]});let{pos:Pe,n:be,shade:C}=oe.get(Ie);if((U===p||U===d)&&[q,$,ce].some(te=>J[te].z>112)){let se=function(Ze,Be,et,Se){if(!Se){for(let[pe,_e]of[Ze,Be,et])Pe.push(pe.x,pe.y,pe.z),be.push(_e.x,_e.y,_e.z),C.push(it(He(pe.x,pe.y,pe.z)));return}let L=(pe,_e)=>[pe[0].clone().lerp(_e[0],.5),pe[1].clone().lerp(_e[1],.5)],B=L(Ze,Be),ue=L(Be,et),le=L(et,Ze);se(Ze,B,le,Se-1),se(Be,ue,B,Se-1),se(et,le,ue,Se-1),se(B,ue,le,Se-1)},te=[q,$,ce].map(Ze=>[J[Ze],F[Ze].clone().lerp(V[ye],Le).normalize()]);se(...te,3);return}for(let te of[q,$,ce]){let se=F[te].clone().lerp(V[ye],Le).normalize();Pe.push(...K[te]),be.push(...se.toArray()),C.push(it(He(...K[te])))}});for(let[q,{pos:$,n:ce,shade:fe}]of oe){let ye=new St;ye.setAttribute("position",new je($,3)),ye.setAttribute("normal",new je(ce,3)),ye.ao=fe,b(U,ye,q,q===Cn?.95:Z,q===Cn?5:k)}}function S(U,K,Te,we,Le,He,Z,k){let F=K.flat(),J=[],V=K[0].length;for(let oe=0;oe<K.length-1;oe++)for(let q=0;q<V;q++){let $=oe*V+q,ce=oe*V+(q+1)%V,fe=ce+V,ye=$+V,Ie=Z?.(q,oe);(q+oe)%2?J.push([$,ce,fe,Ie],[fe,ye,$,Ie]):J.push([$,ce,ye,Ie],[ce,fe,ye,Ie])}E(U,F,J,Te,we,Le,He,k)}function I(U,K,Te,we=16,Le=1,He=.72,Z,k=.25){let F=K.map(([J,V,oe,q=0,$=0,ce=0])=>Array.from({length:we},(fe,ye)=>{let Ie=(ye+ce)*2*ct/we;return[q+V*uc(Ae(Ie),Le),J,$+oe*uc(st(Ie),Le)]}));S(U,F,Te,He,Z,k)}function A(U,K,Te,we,Le,He,Z,k,F=12,J=8,V=.68,oe,q=.22,$=4){let ce=Array.from({length:J+1},(fe,ye)=>{let Ie=ct*(ye/J-.5);return Array.from({length:F},(Pe,be)=>{let C=(be+ye%2*.24)*2*ct/F;return[K+Le*st(Ie)*Ae(C),Te+He*Ae(Ie),we+Z*st(Ie)*st(C)]})});S(U,ce,k,V,oe,q,void 0,$)}function P(U,K,Te,we,Le,He,Z,k,F,J){let V=new Gn(new Tn(K.map(q=>new O(...q))),Le,Te,He,!1),oe=Array.from({length:Le+1},(q,$)=>Array.from({length:He},(ce,fe)=>{let ye=($*(He+1)+fe)*3;return Array.from(V.attributes.position.array.slice(ye,ye+3))}));S(U,oe,we,Z,k,F,void 0,J)}let Q=i(l,.17,-.05,1.58,.72,.22,.002),ie=i(l,0,0,1.01,.41,.36,.004);for(let U of[Q,ie])U.form.col=5457273;I(p,[[365,0,0],[382,174,166],[425,310,280,0,0,.13],[524,404,352,0,0,-.09],[644,432,377,0,0,.08],[756,407,361,0,0,-.12],[849,347,308,0,0,.16],[919,240,225],[960,126,119,0,0,-.16],[969,0,0]],hc,16,.94,.77,(U,K,Te)=>.68*it((495-K)/108)+it(Te/120)*(.31*Wi(Rn(U)-198,K-664,99,98)+.09*Wi(Rn(U)-196,K-655,117,122)+.18*Wi(U,K-524,96,24))+.17*Wi(Rn(U)-166,K-925,120,54),.37);for(let U of[-1,1]){let K=o(m,U<0?"earL":"earR",U*175,211,0),Te=e(K,-U*175,-895,0);w.push(K);let we=[],Le=[-1,-.85,-.65,-.48,-.245,0,.245,.48,.65,.85,1];for(let k=0;k<11;k++){let J=function(V,oe){let q=Rn(V),$=Math.max(0,1-(q/.46)**2),ce=1-q**1.54,[fe,ye,Ie,Pe]=[[776,169,177,121],[936,172,166,130],[998+ce*61,166,159,124],[1030+ce*99,159,153,117],[1041+(q<.5?117+26*$:72*ce),154,146,112],[1054+ce*154,151,144,106],[1176+ce*97,142,117,84],[1276+ce*39,135,86,62],[1347+ce*12,128,55,42],[1372,125,31,25],[1388,124,0,0]][k],be=[1,1,.92,.72,.405,1,1,1,1,1,1][k],C=V*(q<.51?be:1);return[U*(ye+Ie*C),fe,18+(oe?-1:1)*Pe*dc(Math.max(0,1-C*C),.41)+(oe?0:9*$*(k<5))]},F=[];for(let V of Le)F.push(J(V,!1));for(let V of Le.slice(1,-1).reverse())F.push(J(V,!0));we.push(F)}S(Te,we,hc,.77,(k,F,J)=>.35*it((92-Rn(k))/90)*it((1200-F)/180)+.09*it((960-F)/60),.21,(k,F)=>F>=5?lf:F<4&&k>=3&&k<7?Kr:16755400);let He=e(p,U*193,674,339);He.rotation.y=U*.305,H.push(He);let Z=[];for(let k=0;k<=22;k++){let F=ct*(k/22-.5),J=(U<0?-.29:-.54)*st(F),V=[];for(let oe=0;oe<32;oe++){let q=oe<7?-ct/2+(J+ct/2)*oe/7:oe<18?J+(ct/2-J)*(oe-7)/11:ct/2+ct*(oe-18)/14;V.push([94*st(F)*Ae(q),96*Ae(F),54*st(F)*st(q)])}Z.push(V)}S(He,Z,Kr,.035,(k,F,J)=>.28*it(1-J/28),.31,k=>k<7||k>24?Kr:Cn)}let ee=e(p,0,535,352);P(ee,[[-83,18,-7],[-74,0,-4],[-52,-10,0],[-24,-8,3],[0,9,4],[24,-8,3],[52,-10,0],[74,0,-4],[83,18,-7]],13.4,Cn,32,10,.08,()=>0,.53,5);for(let U of[-1,1])A(ee,U*83,18,-7,13.5,13.5,13.5,Cn,12,9,.04,()=>0,.53,5);I(d,[[50,0,0],[63,117,101],[107,191,158],[188,230,190],[284,237,196],[359,213,169],[443,158,128],[464,0,0]],16751805,14,.94,.73,(U,K,Te)=>.7*it((K-237)/180)+.33*Wi(U,K-259,193,116)*it(Te/80)+.16*it((115-K)/48));for(let U of[-1,1]){let K=o(d,U<0?"footL":"footR",U*108,0,0);y.push(K),I(K,[[0,0,0,0,43],[6,47,89,0,62],[20,61,103,0,60],[43,67,109,0,56],[66,69,100,0,48],[88,70,85,0,20],[111,65,67,0,-1],[134,0,0]],16751037,12,.91,.69,(k,F,J)=>it(F/117)*.65+.31*it(1-F/23)),i(l,U*108*u,.08,.239,.276,.69,.006).form.col=6698325;let Te=o(d,U<0?"shoulderL":"shoulderR",175*U,333,38);g.push(Te);let we=o(Te,U<0?"pawL":"pawR",57*U,-157,30);I(Te,[[-204,0,0,57*U,31],[-167,59,61,63*U,32],[-123,66,65,53*U,27],[-65,59,57,35*U,14],[-5,47,54,4*U,0],[26,0,0,0,-5]],16751552,11,.94,.71,(k,F,J)=>.42*it((F+75)/93)),A(we,5*U,-15,7,60,56,61,16751552,11,7,.68);let Le=e(_),He=[[153,351,57,49],[186,309,118,74],[192,285,203,81],[167,272,285,74],[127,266,344,58],[99,268,368,38],[86,267,376,0]],Z=He.map(([k,F,J,V],oe)=>{let[q,,$]=He[Math.max(0,oe-1)],[ce,,fe]=He[Math.min(oe+1,He.length-1)],ye=Math.atan2(ce-q,fe-$);return Array.from({length:10},(Ie,Pe)=>{let be=Pe*ct/5;return[U*(k+V*st(be)*st(ye)),F+V*Ae(be),J-V*st(be)*Ae(ye)]})});S(Le,Z,16751037,.74,(k,F,J)=>.38*it((210-J)/130)+.06*it((247-F)/57))}let N=16774388,W=16775927,j=[[-141,-103,0],[141,-103,0],[141,103,0],[-141,103,0]],D=[...j,...j.map(([U,K])=>[U,K,-14])],ne=[[0,1,2],[2,3,0],[6,5,4],[4,7,6]];for(let U=0;U<4;U++){let K=(U+1)%4;ne.push([K,U,U+4],[K,U+4,K+4])}E(v,D,ne,N,1,(U,K)=>.054+.09*it(-K/120),.12);for(let U=0;U<6;U++){let K=82+U*2.35;E(v,[[-141,K,1+U],[0,K-114,1+U],[141,K,1+U],[141,K+3,1+U],[-141,K+3,1+U]],[[0,1,2],[0,2,3],[0,3,4]],N,1,()=>.078+U*.048,.05)}E(v,[[-141,103,10],[-140,94,10],[-4,-11,13],[4,-11,13],[140,94,10],[141,103,10],[0,102,11]],[[0,1,6],[1,2,6],[2,3,6],[3,4,6],[4,5,6]],W,1,()=>0,.29);let he=o(d,"tail",0,122,-139),G=[[0,17,0,0,41,42],[120,-4,-81,6,49,52],[231,5,-106,-12,56,54],[333,39,-92,-30,56,57],[412,99,-56,-49,41,59],[460,191,-5,-60,22,62],[484,303,48,-65,9,65],[493,418,89,-66,5,68],[505,515,127,-70,19,72],[532,587,164,-74,45,87],[571,623,191,-62,76,108],[617,649,213,-44,105,126],[669,665,232,-22,113,134],[724,665,248,2,125,132],[770,650,260,24,121,117],[810,626,270,30,97,87],[841,607,276,24,62,54],[861,598,279,0,0,0]].map(([U,K,Te,we,Le,He])=>Array.from({length:12},(Z,k)=>{let F=k*ct/6;return[U+we*st(F),K+Le*st(F),Te+He*Ae(F)]}));S(he,G,16354229,.69,(U,K)=>.38*it((276-U)/160)+.08*it((K-460)/70)*it((620-K)/90),.26,X);function X(U,K){return K>=10?Kr:16354229}let re=o(x,"book");for(let U of[-1,1]){let K=e(re,U*71,0,0);if(K.rotation.y=-U*.29,c(K,0,0,0,145,183,28,16774631,7),c(K,0,0,16,151,194,10,8485853,4),c(K,0,0,22,125,165,3,12171007,4),U===1){c(K,0,16,25,69,43,3,16775151);for(let Te of[-1,1])c(K,Te*17,25,28,41,6,4,15169966).rotation.z=Te*.55}}c(re,0,0,3,19,193,39,6773416,7);let xe=[[],[]];for(let U=0;U<2;U++)for(let K of[-1,1]){let Te=e(p,K*193,670,357);Te.rotation.y=K*.38;let we=U?29:-14;P(Te,[[-78,0,0],[-48,we*.74,8],[0,we,12],[48,we*.74,8],[78,0,0]],13,Cn,12,8,.1,()=>0,.4,5);for(let Le of[-78,78])A(Te,Le,0,0,13,13,13,Cn,9,6,.2,()=>0,.4,5);xe[U].push(Te)}let me=o(p,"jaw",0,524,364);A(me,0,0,0,43,43,16,Cn,16,10,.15,()=>0,.36,5);let Me=e(me);A(Me,0,-20,14,25,12,5,16744611,14,8,.21);let Ce=o(x,"cup"),Y=[];I(Ce,[[-85,0,0],[-81,83,83],[-71,98,98],[61,124,113],[75,124,113],[75,111,99],[57,109,99],[57,0,0]],10018293,18,1,.35),A(Ce,0,62,0,109,4,98,11359035),P(Ce,[[102,42,0],[158,42,0],[167,-9,0],[103,-49,0]],14,7983086,12,8,.26,()=>0,.24,4);for(let U of[-1,1])A(Ce,15*U,0,113,13,35,6,16776410);for(let U=0;U<3;U++){let K=e(Ce);A(K,0,0,0,13,16,13,16774893,7,6),Y.push(K)}let ae=new Map([["letter",v],["book",re],["cup",Ce]]),de=e(l);for(let U of[-1,1]){let K=e(de);K.rotation.z=U*ct/4,A(K,0,0,0,.052,.19,.043,16769134,8,8,.48,()=>0,.4,1)}A(de,0,0,0,.091,.091,.09,16776925,10,10,.5,()=>0,.6,1);let Re=Array.from({length:5},()=>{let U=e(de);return A(U,0,0,0,.025,.025,.025,16756022,7,7,.5,()=>0,.4,1),U}),Ne=e(l);for(let U of[-1,1]){let K=e(Ne);K.rotation.z=-U*.73,A(K,U*.037,0,0,.083,.145,.066,16733845)}let De=e(re);c(De,70,0,-17,139,177,4,16773055,1);function ve(U,K){if(ae.has(U))throw Error("Duplicate prop");x.add(K),ae.set(U,K)}function Qe(U,K,Te,we,Le,He,Z={}){let k=Z.ride,F=we||k?{face:Z.face||"neutral",prop:Z.prop||"none",speed:0,stride:0,x:0,z:0,yaw:0,headTurn:0,read:0,focus:0,action:k?"ride":"pose",grip:Z.prop&&Z.prop!=="none"?1:0,release:0,offer:0}:Z.life,{nap:J=0,stretch:V=0,eager:oe=0,play:q=0,swat:$=0,hop:ce=0,rest:fe=0,groom:ye=0,sip:Ie=0,tea:Pe=0,friend:be=0,extra:C=0,check:te=0}=F,se=F.pet||0,Ze=Ae(2.17*U+.21*Ae(U*.71)),Be=Math.pow(Math.max(0,st(U*2.5+.47*Ae(U*2.2))),19),et=ye*(.56+.42*Ae(7.31*fe)),Se=J*(.72+.27*Ae(fe*1.72)),L=ce+.06*C*(1+Ae(U*13)),B=q*(1-F.focus);de.visible=B>.01,de.position.set(1.42*F.track||0,1.06+.57*st(fe*2.34)+$*.44,1.07),de.scale.setScalar(.03+B*(.96+.16*Ae(U*9))),de.rotation.z=.36*Ae(U*3),Re.forEach((Ee,$e)=>{let Ht=($e*.2+U*1.32)%1;Ee.position.set(.31*Ae(7*$e)*Ht,-.42*Ht,.31*st(7*$e)*Ht),Ee.scale.setScalar(Ae(Ht*ct))}),Ne.visible=!we&&He<1.54&&He>.01,Ne.position.set(-.93+.13*Ae(He*4),1.85+He*.66+.15*se*Ae(4*U),.69),Ne.scale.setScalar(Math.max(.001,Ae(ct*it(He/1.54)))*(1+C*.45)),Y.forEach((Ee,$e)=>{let Ht=($e/3+U*.71)%1;Ee.position.set(53*Ae($e*4+Ht*1.4),84+Ht*143,84+Ht*31),Ee.scale.setScalar(.01+Ae(Ht*ct))}),De.rotation.y=-ct*xi((fe-2.23)/.91),De.visible=F.read>.5&&fe>2.23&&fe<3.14;let{action:ue,read:le,offer:pe,release:_e,speed:Ue,stride:qe,headTurn:Ye}=F,tt=Ae(ct*it(He/1.18))**2,at=Ae(ct*it(He/.54)),We=we?U*.8:U*1.8,_t=Ae(We*1.53),ot=we?.3:1,vt=se||He<1.1?"happy":F.face,nn=vt==="curious",Ut=vt==="sleepy",At=vt==="talk",Ft=vt==="surprise",gt=vt==="happy",Kn=!(we&&Z.fixed)&&(we?Rn(Ae((U+1.3)*.933))<.067:F.blink),mn=gt||Ut||Kn,Ot=Ae(qe)*Ue*(1-F.focus);l.position.set(F.x,0,F.z),l.rotation.y=F.yaw,f.position.set(.041*Ot+.034*oe*Ae(fe*7),.14*at+.045*Rn(Ot)+L,0),d.scale.y=u*(1+(we?0:.008*Ze)+.072*V-.055*J-.06*ce),d.position.y=-.025*J,f.rotation.z=-.049*Ot;for(let Ee=0;Ee<2;Ee++){let $e=2*Ee-1;y[Ee].position.z=k?142:Ot*$e*97+J*108,y[Ee].position.y=k?43:J*24+(1-F.focus)*Ue*Math.max(0,$e*st(qe))*78,y[Ee].rotation.x=k?-.62:.31*$e*Ot-J*.59,g[Ee].scale.y=1+.34*V+.22*$,g[Ee].position.z=38+74*V+55*$,g[Ee].rotation.x=k?-1.44:.54*$e*Ot+.07*Ae(We+Ee)-.13-1.13*V-.89*$-.75*te*(.75+.25*Ae(fe*9+Ee*ct))-(Ee?1.51*ye:0)-.45*J,g[Ee].rotation.z=$e*(.05+.046*Ae(We+Ee)+1.05*V+.42*oe+(Ee?1.03*$+1.17*be+.62*ye+.66*et+1.75*tt+.65*Number(At):.25*tt)),H[Ee].visible=!mn,H[Ee].scale.set(Ft?1.04:1,Ft?1.14:nn&&Ee===0?.9:1,1),xe[0][Ee].visible=mn&&!gt,xe[1][Ee].visible=gt,w[Ee].rotation.z=$e*(.03*Ae(We*1.13+Ee)*ot+.12*tt-.06*Number(Ft)+.12*Number(Ut)+.21*Be*(Ee?.4:1)+.13*J+.15*V+.16*se-.086*$)}m.position.y=684+5*_t*ot-46*Se+15*V+3*Ze*ot,m.rotation.set((we?0:k?-.12:-.303)+ot*.029*Ae(We)+.19*le-.2*(F.stars||0)+.26*Se-.19*V-.092*Ie-.17*B*st(fe*2.34)+.18*B+.12*et+.047*be*Ae(fe*9)+.1*Number(Ut)+.031*Number(At)*Ae(7*We)-.1*tt,Ye+ot*(.11-.08*J)*Ae(We*.71)+.065*le*Ae(We*1.75)+.18*ye,ot*.042*Ae(We*.9)+.17*tt+.15*Number(nn)-.105*Number(Ut)-.19*Se-.1*$-.14*et+.19*se*Ae(4*U)),he.visible=!k,he.rotation.x=ot*(.117-.085*J)*Ae(We*1.3-.4)-.092*Ot+.16*J,he.rotation.z=ot*.047*Ae(We)+.16*tt+.086*Ot-.31*J+.08*V+.14*oe*Ae(fe*6.3)+.14*$,he.rotation.y=.13*ot*Ae(We*.72)+.14*Be+.19*B*Ae(fe*4)-.32*J,ee.visible=!Ft&&V<.65,ee.scale.set(gt?1.1:1,At?.79:1,1),me.visible=Ft||At||V>.65,me.position.y=Ft||V>.65?534:504,me.scale.set(Ft?.77:1,Ft?.94:V>.65?V:.37+.33*(1+Ae(U*16+Ae(U*5))),1),Me.visible=At;let Xe=F.grip>.12&&!k;for(let Ee of g)Ee.visible=!Xe;_.visible=Xe,x.visible=Xe;for(let[Ee,$e]of ae)$e.visible=Ee===F.prop;let ze=4*_t*ot+22*tt+28*pe+22*le+96*Ie;if(_.position.y=ze,x.position.set(0,289+ze+_e*112+156*Ae(_e*ct),335+_e*176+20*le+103*Ie),x.rotation.x=-.24*Ae(_e*ct)-.17*le-.29*Ie,x.scale.setScalar(Math.max(.001,F.grip*(1-.48*_e)*(1-xi((_e-.88)/.12)))),ie.scale.x=1.02-at*.26-ce*.6+.13*J,l.children.forEach(Ee=>{Ee.form?.mode===3&&(Ee.visible=!k)}),F.peek!=null){let Ee=F.peek,$e=xi((Ee-.12)/1.12)*(1-xi((Ee-3.01)/1.14)),Ht=cs=>Math.exp(-Math.pow((Ee-cs)/.108,2)),bi=Ht(1.72)+Ht(2.2),ya=4.1,ba=-.82,_a=ya*st(.441)-ba*Ae(.441);if(l.position.lerp(new O(-_a*Ae(Te),ba*st(.441)+ya*Ae(.441)-1.45,_a*st(Te)),$e),l.rotation.y+=Math.atan2(Ae(-Te-l.rotation.y),st(-Te-l.rotation.y))*$e,l.scale.setScalar(1+$e*1.16),f.rotation.x=-.25*$e,f.position.y+=$e*(.04*bi-.24+.028*Ae(5*Ee)),m.rotation.y*=1-$e,m.rotation.z+=$e*(.1+.065*Ae(4*Ee)),m.rotation.x+=.09*$e,ie.visible=$e<.06,$e>.28){_.visible=x.visible=!1;for(let cs of g)cs.visible=!0}let ei=g[1],$i=xi((Ee-.88)/.54)*(1-xi((Ee-2.42)/.52));ei.rotation.x+=(-2.52+.92*bi-ei.rotation.x)*$i,ei.rotation.z+=(.88+.12*bi-ei.rotation.z)*$i,ei.position.z+=$i*(30+25*bi),ei.scale.y+=.28*$i+.16*bi}else l.scale.setScalar(1),f.rotation.x=0;return F}return{scene:l,unit:u,tick:Qe,joints:h,attach:ve,anchor(U){return T.set(0,312,0).applyMatrix4(m.matrixWorld).applyMatrix4(s),{front:a.elements[2]*l.position.x+a.elements[10]*l.position.z>.22,x:.5+T.x/U,y:.5-T.y/U*852/736,r:1.03/U,h:1.31/U}}}}var Xi=new O;function Wt(r,e,t,n,i,s){let a=2*Math.PI*i/4,c=Math.max(s-2*i,0),h=Math.PI/4;Xi.copy(e),Xi[n]=0,Xi.normalize();let o=.5*a/(a+c),l=1-Xi.angleTo(r)/h;return Math.sign(Xi[t])===1?l*o:c/(a+c)+o+o*(1-l)}var es=class r extends Vn{constructor(e=1,t=1,n=1,i=2,s=.1){let a=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},a===1)return;let c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;let h=new O,o=new O,l=new O(e,t,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,m=f.length/6,p=new O,x=.5/a;for(let v=0,_=0;v<f.length;v+=3,_+=2)switch(h.fromArray(f,v),o.copy(h),o.x-=Math.sign(o.x)*x,o.y-=Math.sign(o.y)*x,o.z-=Math.sign(o.z)*x,o.normalize(),f[v+0]=l.x*Math.sign(h.x)+o.x*s,f[v+1]=l.y*Math.sign(h.y)+o.y*s,f[v+2]=l.z*Math.sign(h.z)+o.z*s,d[v+0]=o.x,d[v+1]=o.y,d[v+2]=o.z,Math.floor(v/m)){case 0:p.set(1,0,0),u[_+0]=Wt(p,o,"z","y",s,n),u[_+1]=1-Wt(p,o,"y","z",s,t);break;case 1:p.set(-1,0,0),u[_+0]=1-Wt(p,o,"z","y",s,n),u[_+1]=1-Wt(p,o,"y","z",s,t);break;case 2:p.set(0,1,0),u[_+0]=1-Wt(p,o,"x","z",s,e),u[_+1]=Wt(p,o,"z","x",s,n);break;case 3:p.set(0,-1,0),u[_+0]=1-Wt(p,o,"x","z",s,e),u[_+1]=1-Wt(p,o,"z","x",s,n);break;case 4:p.set(0,0,1),u[_+0]=1-Wt(p,o,"x","y",s,e),u[_+1]=1-Wt(p,o,"y","x",s,t);break;case 5:p.set(0,0,-1),u[_+0]=Wt(p,o,"x","y",s,e),u[_+1]=1-Wt(p,o,"y","x",s,t);break}}static fromJSON(e){return new r(e.width,e.height,e.depth,e.segments,e.radius)}};var Tt=Math.PI,Oe=Math.sin,Xt=Math.cos,ua=Math.abs,kt=16775675,ts=16772538;var da=2105425,pc={morning:["#7b9fef","#a8dcff","#ffdcdb","#ffe69e",1,.985,.94],noon:["#4f59dd","#7da6ff","#aeceff","#ffbdf6",1,1,1],dusk:["#5146b4","#ef84ac","#ffc88d","#ff9a92",1,.86,.82],night:["#171a68","#4c48c1","#704bd4","#eea2f7",.78,.79,.99],late:["#101447","#272e8a","#4a4eac","#9064de",.56,.61,.89]};function hf(r,e){let t=pc[e],n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),s=i.createLinearGradient(80,0,400,512);t.slice(0,4).forEach((l,f)=>s.addColorStop(f/3,l)),i.fillStyle=s,i.fillRect(0,0,512,512);let a=8578,c=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296;function h(l,f,d,u){let m=i.createRadialGradient(l,f,0,l,f,d);m.addColorStop(0,u),m.addColorStop(1,"transparent"),i.fillStyle=m,i.fillRect(l-d,f-d,2*d,2*d)}i.globalCompositeOperation="lighter";for(let l=0;l<(e==="late"?90:e==="night"?165:63);l++){let f=c()*512;h(f,396-.51*f+100*(c()+c()-1),c()*73+12,"#fa62bc20")}for(let l=0;l<560;l++){let f=512*c(),d=512*c(),u=c()*1.6;i.fillStyle="rgba(232,247,255,"+(.32+c()*.68)+")",i.beginPath(),i.arc(f,d,u,0,Tt*2),i.fill(),l%29===0&&(h(f,d,17,"#e5a2ffad"),i.fillRect(f-6,d-1,12,2),i.fillRect(f-1,d-8,2,16))}i.globalCompositeOperation="source-over",i.translate(...{morning:[312,201],noon:[271,141],dusk:[284,227],night:[289,173],late:[224,155]}[e]),i.rotate(-.38);let o=i.createLinearGradient(0,-48,0,46);o.addColorStop(0,"#fff7dc"),o.addColorStop(.55,"#ffb4e3"),o.addColorStop(1,"#9870ed"),h(0,0,96,"#ffbfed99"),i.fillStyle=o,i.beginPath(),i.arc(0,0,44,0,2*Tt),i.fill(),i.strokeStyle="#ffefc7",i.lineWidth=5,i.beginPath(),i.ellipse(0,0,79,16,0,-1,Tt+1),i.stroke(),new Uint8Array(r.memory.buffer,r.stars(),512*512*4).set(i.getImageData(0,0,512,512).data)}async function mc(r){let{instance:e}=await WebAssembly.instantiate(await(await fetch("room.wasm?m=12")).arrayBuffer()),t=e.exports,n=t.memory.buffer,i=new Float32Array(n,t.matrix(),25),s=new ke,a=new wt,c,h="",o=gr(),l=0,f=0,d=new Float32Array(n,t.contact(),24e4),u=new Map,m=new Float32Array(n,t.geometry(),24e4*6),p=new Uint32Array(n,t.tris(),6e5);function x(Z,k){if(u.has(Z))return u.get(Z);let F=k(),J=F.attributes.position,V=F.attributes.normal,oe={v:l,n:J.count,t:f,count:F.index?.count||J.count};if(l+oe.n>24e4||f+oe.count>6e5)throw Error("Room geometry capacity exceeded");for(let q=0;q<J.count;q++,l++)m.set(J.array.subarray(q*3,q*3+3),l*6),m.set(V.array.subarray(q*3,q*3+3),l*6+3),F.ao&&(d[l]=F.ao[q]);if(F.index)p.set(F.index.array,f);else for(let q=0;q<oe.count;q++)p[f+q]=q;return f+=oe.count,u.set(Z,oe),oe}function v(Z,k=0,F=0,J=0){let V=new pn;return Z.add(V),V.position.set(k,F,J),V}function _(Z,k,F,J,V,oe,q=.16,$=0){let ce=new jt;return Z.add(ce),ce.position.set(J,V,oe),ce.form={...k,col:F,gloss:q,mode:$},ce}function g(Z,k,F,J,V,oe,q,$,ce=0,fe=.24){let ye=ce?x([V,oe,q,ce].join(","),()=>new es(V,oe,q,1,ce)):x("box",()=>new Vn),Ie=_(Z,ye,$,k,F,J,fe);return ce||Ie.scale.set(V,oe,q),Ie}function w(Z,k,F,J,V,oe,q,$,ce=.22){let fe=_(Z,x("egg",()=>new gi(1,20,14)),$,k,F,J,ce);return fe.scale.set(V,oe,q),fe}function H(Z,k,F,J,V=.25){let oe=x(JSON.stringify(k)+"r"+F,()=>new Gn(new Tn(k.map(q=>new O(...q))),Math.max(8,k.length*2),F,7,!1));return _(Z,oe,J,0,0,0,V)}function y(Z,k,F,J,V,oe,q,$=V){let ce=_(Z,x("c"+$/V,()=>new Bi(1,$/V,1,24)),q,k,F,J);return ce.scale.set(V,oe,V),ce}let T=(Z,k,F)=>{let J=Math.min(1,Math.max(0,(Z-k)/(F-k)));return J*J*(3-2*J)},M=(Z,k,F,J,V)=>T(Z,k,F)-T(Z,J,V),b=(Z,k,F)=>Z+Math.atan2(Oe(k-Z),Xt(k-Z))*F,E=(Z,k,F,J,V,oe=.4,q=.018)=>{let $=_(Z,x("shadow",()=>new Gi(2,2).rotateX(-Tt/2)),10037113,k,q,F,oe,3);return $.scale.set(J,1,V),$},S=new pn,I=new pn,A=v(S,-2.87,0,0),P=v(S,0,0,-2.87),Q=v(S,-2.87,0,0),ie=v(S,0,0,-2.87);Q.rotation.y=Tt/2,A.rotation.y=Tt/2;let ee=v(S);g(ee,0,-.16,0,6.07,.3,6.07,16351941,.075,.8);for(let Z=0;Z<8;Z++)for(let k=0;k<8;k++)g(ee,(Z-3.5)*.75,-.036,(k-3.5)*.75,.748,.073,.748,(Z+k)%2?16750278:16756441,.022,.36);for(let Z of[-1,1]){for(let k of[-.258,-.042])g(ee,0,k,3.028*Z,5.97,.019,.014,16771326),g(ee,3.028*Z,k,0,.014,.019,5.97,16771326);for(let k=1;k<8;k++)g(ee,(k-4)*.75,-.15,3.032*Z,.012,.22,.012,16767487),g(ee,3.032*Z,-.15,(k-4)*.75,.012,.22,.012,16767487)}function z(Z,k,F,J,V,oe){let q=v(Z,k,F,J);g(q,0,0,0,V,V,V,oe,.04,.77);for(let $ of[-1,1])for(let ce of[-1,1])g(q,0,$*V/2,ce*V/2,V,.018,.018,16772863),g(q,$*V/2,0,ce*V/2,.018,V,.018,16772863),g(q,$*V/2,ce*V/2,0,.018,.018,V,16772863);return q}let N=[[-2.3,1.91,.57],[2.18,-2.22,.62],[1.99,1.75,.51],[-1.12,2.44,.32],[-1.95,-1.85,.49],[2.44,.21,.34]].map(([Z,k,F],J)=>z(I,Z,-.75,k,F,J%2?15112935:11841532));g(ee,0,-.42,0,4.12,.42,4.12,12355042,.09,.8);function W(Z,k,F,J,V,oe,q=!1){let $=v(Z,k,0,0),ce=Array.from({length:33},(Pe,be)=>[F*.5*Xt(be*Tt/32),J+V*Oe(be*Tt/32),0]),fe=x("arch"+F,()=>{let Pe=new St,be=[],C=[];for(let te=0;te<ce.length;te++){let[se,Ze]=ce[te];if(be.push(se/F,-.5,0,se/F,Ze/(J+V)-.5,0),te){let Be=2*te;C.push(Be-2,Be-1,Be,Be,Be-1,Be+1)}}return Pe.setIndex(C),Pe.setAttribute("position",new je(be,3)),Pe.computeVertexNormals(),Pe});_($,fe,oe,0,(J+V)/2,0,.08,q?2:1).scale.set(F,J+V,1);let Ie=[[F/2,.01,0],[F/2,J*.88,0],...ce,[-F/2,J*.88,0],[-F/2,.01,0]];if(H($,Ie,.105,q?9864174:15434689,.68),H($,Ie,.043,q?15782655:16766185,.55).position.z=.088,H($,Ie,.023,kt,.15).position.z=.124,!q){for(let Pe of[-1,0,1]){let be=J+V*Math.sqrt(1-Pe*Pe*.31);g($,Pe*F*.277,be/2,.03,.061,be,.075,14385595,.016),g($,Pe*F*.277,be/2,.075,.022,be,.015,16774907)}g($,0,J*.94,.05,F,.062,.075,14189765,.012),g($,0,J*.94,.09,F,.02,.02,kt)}g($,0,.12,.1,F+.14,.19,.25,16754644,.038)}W(A,.36,4.63,2.31,1.09,16767981),W(P,.12,3.65,2.05,1.47,5652906,!0);for(let[Z,k,F]of[[A,-2.39,1],[P,2.48,.95],[P,-2.44,.84]])g(Z,k,.49,0,F,.97,.11,16760031,.035,.59),g(Z,k,.97,0,F,.055,.15,16772351,.018,.75);let j=v(A,1.19,.02,.37);g(j,0,1.01,0,2.09,2,.51,13588376,.05);for(let Z of[1.37,2.03,.71])g(j,0,Z,.02,2.18,.072,.62,16755924,.022);for(let Z=0;Z<11;Z++)for(let k of[0,1]){let F=.35+.19*ua(Oe(Z*4+k));g(j,-.89+Z*.174,.75+k*.66+F*.5,.29,.146,F,.22,[14385339,16225731,11113179,16761565,16764060][(Z+k*3)%5],.013),g(j,-.89+Z*.174,.84+k*.66,.405,.116,.025,.016,16772341)}let D=v(Q,.58,0,1.09);E(D,0,0,1.75,.91,.55),g(D,0,.43,-.51,2.63,.94,.37,16082590,.16),g(D,0,.29,0,2.64,.36,1.04,15160727,.13);for(let Z of[-1,1]){g(D,Z*.525,.86,-.4,1.05,.79,.33,16746676,.15).rotation.x=-.13,g(D,Z*.52,.53,.05,1.03,.25,.92,16751300,.11),g(D,Z*1.2,.57,0,.35,.73,1.14,16744624,.11);for(let k of[-1,1])y(D,Z*1.03,.095,k*.37,.071,.19,13587357)}g(D,.68,.88,-.09,.57,.52,.24,ts,.116).rotation.z=.25;let ne=v(A,-1.76,0,.49);E(ne,0,0,.64,.57),y(ne,0,.35,0,.36,.66,12100078,.26),y(ne,0,.65,0,.38,.074,16569850),y(ne,0,.69,0,.31,.024,7627949);for(let Z=0;Z<9;Z++)y(ne,0,.76+Z*.17,0,.09,.17,Z%2?7625640:8877254,.128);for(let Z=0;Z<12;Z++){let k=v(ne,0,2.12,0);k.rotation.y=Z*2.4;let F=[],J=[];for(let V=0;V<=9;V++){let oe=V/9,q=.158*Oe(oe*Tt)**.74,$=.62*Oe(2.9*oe)+oe*(Z%2?.47:-.28),ce=oe*(Z%2?.66:1.02);if(F.push(ce,$,-q,ce,$+.55*q,0,ce,$,q),V)for(let fe=0;fe<2;fe++){let ye=V*3+fe;J.push(ye-3,ye-2,ye,ye,ye-2,ye+1)}}_(k,x("leaf"+Z%2,()=>{let V=new St;return V.setAttribute("position",new je(F,3)),V.setIndex(J),V.computeVertexNormals(),V}),[11573990,9476325,9073100][Z%3],0,0,0,.47)}let he=v(ie,.74,0,.68);E(he,0,0,1.43,.68,.42);for(let Z of[-.86,.86])for(let k of[-.31,.31])g(he,Z,.47,k,.11,.93,.11,14844866,.03);g(he,0,.96,0,2.13,.15,1.04,16755418,.065);let R=v(he,.23,1.08,-.12);R.rotation.y=-.22,g(R,0,.02,0,.64,.14,.52,14128601,.05),g(R,0,.54,0,1.08,.93,.65,16767983,.12,.6),g(R,0,.56,.33,.91,.72,.07,6769042,.034),g(R,0,.56,.37,.8,.6,.04,5723834,.02),g(R,0,.56,.396,.4,.26,.014,16770796);for(let Z of[-1,1])g(R,Z*.094,.626,.408,.235,.026,.018,16739751).rotation.z=Z*.58;g(he,.2,1.073,.34,.94,.081,.3,kt,.03);for(let Z=0;Z<9;Z++)for(let k=0;k<3;k++)g(he,-.183+Z*.095,1.12,.248+k*.091,.08,.024,.071,16230870);g(he,0,.65,-.35,1.82,.44,.1,15699649,.046);for(let Z of[-1,1])g(he,Z*.44,.68,-.417,.83,.31,.06,16758486,.025),w(he,Z*.44,.68,-.459,.059,.059,.039,ts,.74);for(let Z=-2;Z<=2;Z++)g(R,Z*.096,.6,-.329,.036,.28,.02,11306680,.009);let G=v(S,-2.39,.01,-2.33);E(G,0,0,.75,.74);for(let Z=0;Z<3;Z++){let k=v(G,0,Z*.129+.076,0);k.rotation.y=.17*Z,g(k,0,0,0,.67,.113,.74,[11766998,16745388,8360427][Z],.023),g(k,-.02,0,0,.66,.066,.746,kt)}let X=v(S,2.44,.016,2.44);X.rotation.y=-2.36,E(X,0,0,.52,.43),y(X,0,.048,0,.22,.09,15492522),y(X,0,.275,0,.056,.48,12160987),g(X,0,.66,0,.58,.43,.39,16736671,.12,.48);for(let Z of[-1,1]){g(X,0,.66,Z*.196,.306,.193,.021,kt,.01);for(let k of[-1,1])g(X,k*.077,.705,Z*.21,.189,.02,.014,16738721).rotation.z=k*.54}g(X,0,.892,0,.415,.018,.07,8597870,.009);let re=v(I,2.661,.673,2.254);re.rotation.y=-2.36;let xe=v(re);y(xe,0,.227,0,.022,.45,9981842),g(xe,.099,.422,0,.24,.152,.025,16736409,.012),w(xe,0,0,0,.065,.065,.06,ts);let me=Array.from({length:9},(Z,k)=>{let F=v(I);for(let J=0;J<2;J++)w(F,0,0,0,.027,.117,.026,k%3?16774845:kt).rotation.z=J*Tt/2;return F}),Me=v(A,1.72,0,.88);y(Me,0,2.8,0,.022,1.02,11299753),y(Me,0,2.45,0,.11,.12,16755320);let Ce=v(I,-1.99,2.18,-1.72);w(Ce,0,0,0,.31,.31,.31,16773046,.57).form.mode=1;let Y=v(I,.97,2.4,-2.13);g(Y,0,0,0,.46,.29,.04,16774652,.018);for(let Z of[-1,1])g(Y,Z*.11,.06,.027,.26,.03,.02,16206492).rotation.z=Z*.59;let ae=Array.from({length:3},()=>{let Z=v(I);for(let k of[-1,1])g(Z,0,.092*k,0,.18,.044,.045,16773286,.018);return g(Z,0,0,0,.25,.044,.045,16773286,.018).rotation.z=.84,Z});function de(Z,k,F,J,V,oe){let q=v(I,k,0,F);q.scale.setScalar(J);let $=E(q,0,0,1.28,.91,.52,.035);E(q,0,0,.64,.41,.56,.042);let ce=v(q),fe=v(ce,0,1.23,.02),ye=[],Ie=[],Pe=[],be=[],C=Z===1,te=Z===2,se=Z===3;w(fe,0,0,0,.79,.6,.572,V,.26);let Ze=v(ce,0,.39,-.19);se?(w(Ze,.63,.19,0,.27,.56,.26,V).rotation.z=-.79,w(Ze,.94,.51,0,.213,.267,.204,kt).rotation.z=-.79):w(Ze,.04,.1,-.26,.245,.245,.245,kt),w(ce,0,.49,0,.43,.49,.35,V),w(ce,0,.48,.21,.308,.34,.18,kt);let Be=v(fe,0,-.178,.552);w(fe,0,-.141,.507,se?.31:.237,.178,.092,kt),w(Be,0,.102,.048,.068,.043,.031,da),Be.position.z+=.052,H(Be,[[-.14,.034,0],[-.109,-.003,0],[-.05,-.006,0],[0,.032,0],[.049,-.006,0],[.107,-.004,0],[.14,.034,0]],.024,da,.04);let et=w(Be,0,-.008,-.01,.075,.068,.022,11609952,.02);for(let le of[-1,1]){let pe=v(fe,(te?.561:C?.304:.37)*le,.345,0);if(be.push(pe),te)w(pe,0,.065,0,.263,.251,.168,V),w(pe,0,.074,.083,.174,.157,.104,oe);else if(C)w(pe,0,.414,0,.215,.592,.153,V),w(pe,0,.448,.07,.127,.438,.104,oe);else{let qe=x("pointed",()=>{let at=new gi(1,16,14),We=at.attributes.position;for(let _t=0;_t<We.count;_t++){let ot=1-.51*We.getY(_t);We.setX(_t,We.getX(_t)*ot),We.setZ(_t,We.getZ(_t)*ot)}return at.computeVertexNormals(),at});_(pe,qe,V,0,.229,0,.16).scale.set(.274,se?.462:.602,.219),_(pe,qe,oe,0,.208,.12,.1).scale.set(.163,se?.316:.39,.125)}let _e=v(fe,.298*le,.044,.51);_e.rotation.y=le*.282,Pe.push(_e),w(_e,0,0,.036,.086,.126,.064,da,.13),w(_e,-.032,.053,.095,.024,.026,.014,kt,.03).form.mode=1,w(fe,.48*le,-.115,.443,.104,.056,.027,16753583,.06).rotation.y=le*.57,ye.push(w(q,.235*le,.106,.093,.175,.114,.206,V));let Ue=v(ce,le*.34,.59,.175);Ie.push(Ue),w(Ue,0,-.101,.085,.124,.188,.153,V).rotation.x=-.28,se&&w(Ue,0,-.19,.141,.111,.099,.125,kt)}if(C){for(let le of[-1,1])w(fe,.407+le*.106,.499,.211,.134,.105,.061,6414299).rotation.z=le*.43;w(fe,.407,.499,.277,.075,.072,.046,ts)}te&&(y(ce,0,.698,0,.433,.146,8940772),g(ce,.176,.553,.358,.14,.32,.068,12032255,.026).rotation.z=.36);let Se=new O,L=te?Array.from({length:3},(le,pe)=>{let _e=v(I);return w(_e,0,0,0,.079,.079,.075,12312575,.74),w(_e,-.029,.042,.053,.019,.019,.019,kt),_e}):[],B=-1,ue=0;return{root:q,point:Se,tick(le,pe,_e){let Ue=le*(1.95+Z*.21)+Z*1.7,qe=Oe(le*.94+Z*2.11),Ye=Oe(Ue*1.24),tt=Math.max(0,Xt(Ue*.91))**8*(pe?.135:.057);ue+=(Number(pe)-ue)*(1-Math.exp(-8*Math.max(0,Math.min(.25,le-B)))),B=le;let at=le%42,We=te?M(at,6,7.8,17,19)*(1-ue):0,_t=se?M(at,3,5,14,16):0,ot=se?M(at,5,5.6,13.4,14):0,vt=C?M(at,22,24,31,33):0,nn=C?M(at,2,4.5,10.5,13)+M(at,25,27,30,32):0,Ut=C?Oe(Tt*nn):se?Oe(Tt*_t):0,At=Ut*Math.abs(Oe(7*le))*(C?.31:.12),Ft=te?D.scale.y*.65:0;q.position.set(k+.048*qe+(C?.38*nn:se?-.64*_t:0),Ft,F+.042*Xt(le*1.05+Z*2.11)-(C?.52*nn:se?.39*_t:0));let gt=-_e+.47*Oe(_e+.69813)*(1-ue)+Oe(Ue*.65)*.17+(C?.29:se?-.21:0),jn=se?M(at,2.3,3.3,13.9,14.9):0,Kn=se?jn:C?vt:.64*We;q.rotation.y=b(gt,se?3.4:C?2.86:1.1,Kn*(1-ue));let mn=We*.18;ce.position.y=.02+.025*Ye+tt+At-mn,fe.rotation.x=-.365+.054*Oe(Ue*1.38)+.062*ue*Oe(Ue*3)+We*.53+.18*ot-.32*vt,fe.rotation.y=.13*Xt(Ue*.96)+Oe(le*2.2)*.13*ot,fe.rotation.z=.065*Ye+.29*We;let Ot=ua(Oe(le*.864+Z*1.472+.51));for(let Xe=0;Xe<2;Xe++){let ze=Xe*2-1;Pe[Xe].scale.y=Math.max(.069,Math.min(1,Ot*13+.055)*(1-We)),be[Xe].rotation.z=ze*(C?-.21:se?-.31:-.082)+.075*Oe(Ue*1.72+ze)+ze*(At*.87+We*.12),Ie[Xe].rotation.z=ze*(.25+.16*Ye+ue*(1+.65*Oe(3*Ue))+At),Ie[Xe].rotation.x=-ot*(1.89+.48*Oe(le*10+Xe*Tt)),Ie[Xe].position.y=.59+.51*ot,ye[Xe].position.y=.112+tt+At+.05*Math.max(0,ze*Oe(Ue*1.78))+.09*Ut*Math.max(0,ze*Oe(le*9)),ye[Xe].position.z=.093+mn+.144*Ut*ze*Xt(le*9)}for(let Xe=0;Xe<L.length;Xe++){let ze=L[Xe],Ee=(le*.57+Xe/3)%1;ze.visible=We>.05&&q.visible,ze.position.copy(q.position),ze.position.y+=1.19+.81*Ee,ze.position.x+=.44+.14*Oe(4*Ee),ze.position.z+=.39,ze.scale.setScalar((.58+Ee)*We*Oe(Tt*Ee))}Ze.rotation.z=.19*Ye,Ze.rotation.y=.35*Oe(Ue*.98),et.scale.y=.006+ue*(.042+.032*Oe(le*18)),$.scale.x=1.02-tt-At*.64},anchor(){return Se.set(0,.62,0).applyMatrix4(fe.matrixWorld).applyMatrix4(Re),{front:Ne.elements[2]*q.position.x+Ne.elements[10]*q.position.z>.35,x:.5+Se.x/K,y:.5-Se.y/K*852/736,r:J/K,h:J*(C?1.33:1.08)/K}}}}let Re=new wt,Ne=new wt,De=r.getContext("2d",{alpha:!1}),ve=fc({actors:I,group:v,obj:_,shape:x,shadow:E,view:Re,rot:Ne,box:g}),Qe,U=[ve,de(1,-1.34,2.25,.743,16774117,16754877),de(2,-1.54,-.21,.785,7459327,12363004),de(3,2.13,-.94,.81,16751173,16769968)],K=9.25,Te="",we,Le=[];function He(Z){Z.updateMatrixWorld(!0),Z.traverseVisible(k=>{if(!k.form)return;let{v:F,n:J,t:V,count:oe,col:q,gloss:$,mode:ce}=k.form;a.multiplyMatrices(Re,k.matrixWorld),i.set(a.elements),i.set(s.getNormalMatrix(a).elements,16),t.object(F,J,V,oe,q,$,ce)})}return(Z,k,F,J,V=!1,oe=99,q={})=>{let $=k-.69813,ce=.441,fe=Math.max(1,Math.min(1160,Math.round(J))),ye=Math.round(fe*736/852);if((r.width!==fe||!we)&&(r.width=fe,r.height=ye,we=new ImageData(new Uint8ClampedArray(n,t.image(),fe*ye*4),fe,ye)),q.ride)return Qe??=lc({shape:x,obj:_,group:v,box:g,ball:w,tube:H,shadow:E,cyl:y}),ve.scene.parent!==Qe.seat&&Qe.seat.add(ve.scene),K=7.35,Re.makeRotationX(.245).multiply(Ne.makeRotationY(k+.55)),Re.elements[13]=-1.31,t.begin(fe,ye,K,0),Te="",ve.tick(Z,!1,0,!0,k,oe,{...q,prop:"none"}),Qe.update(Z),He(Qe.world),De.putImageData(we,0,0),[];ve.scene.parent!==I&&I.add(ve.scene);let Ie=q.visitor||0;if(ve.scene.visible=!Ie,U.slice(1).forEach((Se,L)=>{Se.root.visible=!Ie||Ie===L+1}),V)return K=1830*ve.unit,Re.makeRotationX(.126).multiply(Ne.makeRotationY(k-.204)),Re.elements[13]=-690*ve.unit,Re.elements[12]=-185*Xt(k-.204)*ve.unit,t.begin(fe,ye,K,0),Te="",ve.tick(Z,!1,0,!0,k,oe,q),He(ve.scene),De.putImageData(we,0,0),[];K=9.25,Re.makeRotationX(ce).multiply(Ne.makeRotationY($)),Re.elements[13]=-.89,A.visible=Oe($)<-.06,P.visible=Xt($)>.06,R.visible=Xt($)>-.16,D.scale.y=.72+.28*Math.min(1,Math.max(0,1-Oe($)*2));let Pe=q.life||o.sample(q.roomClock??Z,Z,$,oe,F===0,vr(Date.now())),be=Pe.phase,C=q.finish,te=be+"/"+(C||"home");if(te!==h){q.createInteriors&&!c&&(c=q.createInteriors({tile:ee,left:A,right:P,shelf:j,couch:D,desk:he,plant:ne,group:v,ball:w,tube:H,box:g})),c?.(C),h=te,hf(t,be);let[,,,,Se,L,B]=pc[be],ue=(le,pe)=>{if(!le.form||le.form.mode===2||le.form.mode===3)return;let _e=le.form,Ue=_e.base??=_e.col,qe=Ye=>1-pe*(1-Ye);_e.col=Math.round((Ue>>16)*qe(Se))*65536+Math.round((Ue>>8&255)*qe(L))*256+Math.round((Ue&255)*qe(B))};S.traverse(le=>ue(le,1));for(let le of U.slice(1))le.root.traverse(pe=>ue(pe,.56))}let se=fe+"/"+k+"/"+te;t.begin(fe,ye,K,se===Te?1:0),se!==Te&&(He(S),t.save(),Te=se);for(let Se=0;Se<N.length;Se++)N[Se].position.y=-.765+.106*Oe(Z*1.36+Se);let Ze=Pe.postTime,Be=be==="night"||be==="late";Ce.scale.setScalar((Be?1.11:1)+.037*Oe(Z*2.8)),Ce.visible=A.visible;let et=Pe.action==="receive"||Pe.action==="check";Y.visible=R.visible&&et,Y.position.y=2.39+.08*Oe(Z*6.2),Y.scale.setScalar(.75+.19*Oe(Z*5));for(let[Se,L]of ae.entries()){if(L.visible=!Ie&&Pe.nap>.15,!L.visible)continue;let B=(Se/3+Z*.49)%1;L.position.set(Pe.x+.89*Xt($)+.14*Oe(B*5),1.48+1.31*B,Pe.z+.86*Oe($)),L.scale.setScalar(Math.sin(Math.PI*B)*Pe.nap*(.68+B*.52)),L.rotation.y=-$,L.rotation.z=.23*Oe(B*5)}xe.rotation.z=-1.54*(1-M(Ze,0,.54,17.6,18.2));for(let Se=0;Se<me.length;Se++){let L=Se*2.4,B=Math.min(1,Math.max(0,(Ze-Se*.045)/1.32)),ue=me[Se];ue.visible=B>0&&B<1,ue.position.set(2.44+.68*Oe(L)*B,.82+1.34*B-B*B*.45,2.44+.68*Xt(L)*B),ue.rotation.y=-$,ue.rotation.z=L+B,ue.scale.setScalar(Oe(Tt*B)**.78)}if(U.forEach((Se,L)=>Se.tick(Z,F===L,$,!1,k,oe,{...q,life:Pe})),!Ie&&Pe.friend>.05){let Se=U[1].root;Se.rotation.y=b(Se.rotation.y,1.48,Pe.friend),Se.position.y+=Pe.friend*.18*ua(Oe(Z*4))}if(Ie){let Se=U[Ie].root;Se.position.set(.65+.1*Oe(Z),0,.95+.1*Xt(Z)),Se.rotation.y=-$+.18*Oe(Z*1.4)}if(He(I),De.putImageData(we,0,0),Le=U.map(Se=>Se.anchor(K)),Pe.measure){let Se=0;for(let L=0;L<10;L++)for(let B=0;B<10;B++){let ue=4*(Math.floor(ye*(.18+.07*L))*fe+Math.floor(fe*(.18+.07*B)));Se+=we.data[ue]*.21+we.data[ue+1]*.72+we.data[ue+2]*.07}Le.light=Se/25500}if(Pe.peek!=null){let Se=ve.joints.pawR.getWorldPosition(new O).applyMatrix4(Re);Le.contact={x:.5+Se.x/K,y:.5-Se.y/K*852/736}}Le.targets=[];for(let[Se,L,B,ue,le]of[["receive",2.44,.68,2.44,!0],["check",.97,1.66,-2.05,R.visible],["stars",.14,2.59,-2.87,P.visible],["read",-1.77,.62,-.58,!0]]){if(!le)continue;let pe=new O(L,B,ue).applyMatrix4(Re);Le.targets.push({name:Se,x:.5+pe.x/K,y:.5-pe.y/K*852/736})}return Le}}var vc=(r,e)=>r?.querySelector(e)?.textContent.trim()||"";function gc(r,e){return[...r.querySelectorAll("dt")].find(n=>n.textContent.trim()===e)?.nextElementSibling?.textContent.trim()||""}function uf(r){return[...r.matchAll(/(\d{4})年(\d+)月(\d+)日/g)].map(([,t,n,i])=>Number(t)*1e4+Number(n)*100+Number(i))}var Mc=()=>Number(new Intl.DateTimeFormat("ja-JP",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date).replace(/\D/g,"")),xc=r=>r.replace(/^\d{4}年/,"").replace(/（[^）]*）/g,"").trim(),Xn=(r,e=24)=>[...r].length>e?[...r].slice(0,e-1).join("")+"…":r;function yc(r,e,t){let n=[...r.querySelectorAll("section:not(#post)")],i=[],s="",a,c=e.cloneNode(!0);function h(){a=Mc();let l=[];function f(p,x){let v=vc(p,"h2"),_=gc(p,x===2?"期限":"いつ"),g=gc(p,"どこ"),w=uf(_),H=w.at(-1);if(!v||H<a||p.querySelector('[data-state="visited"]'))return;let y=!!p.querySelector('[data-act="join"][aria-pressed="true"]'),T=/相談中|未定|候補|仮決定/.test(vc(p,".flag"))||_.includes("（仮）"),M=p.querySelector('[data-state="like"]'),b=w.length>1&&w[0]<=a?H:w[0],E=xc(_.split("〜").at(-1))+(_.includes("（仮）")?"（仮）":""),S=[];if(x===0){let[I,A]=E.split(/\s+/),P=g&&v.includes(g)?g:v;S=[I?I+"は"+P+"にゃ！":v+"にゃ！",A?A+"の予定だよ！":v+"、楽しみだね！",(g||P)+"、楽しみだね♪",I?I+"の予定を見てね！":v+"を見てね！"]}else x===2?S=[v+"、確認してね！",E?Xn(v,12)+"の期限は"+E+"だよ！":v+"、忘れずにね！"]:(S=[Xn(v,18)+(M?"、気になるね！":"、どうかな？")],E&&S.push(Xn(v,12)+"は"+E+(w.length>1?"までだよ！":"だよ！")),g&&S.push(Xn(v,13)+"は"+Xn(g.split("（")[0],12)+"だよ"));l.push({card:p,type:x,joined:y,pending:T,lines:S.map(I=>Xn(I,28)),due:b??1/0,when:_,place:g,name:v,active:!!M})}n.forEach((p,x)=>p.querySelectorAll(":scope > article:not(.logs)").forEach(v=>f(v,x))),l.sort((p,x)=>p.due-x.due||p.type-x.type||Number(x.active)-Number(p.active));let d=l[0],u=l.find(p=>!p.type),m=JSON.stringify(l.map(p=>[p.name,p.when,p.place,p.type,p.active,p.joined,p.pending]));if(m!==s){if(s=m,t(l),i=d?[...d.lines,...l.slice(1).flatMap(p=>p.lines.slice(0,2))]:["お手紙、来るかな？","次はどこに行こう？"],u&&u.when==="2026年12月31日（木） お昼"&&u.place==="びっくりドンキー"&&u.name==="家族でびっくりドンキー")e.querySelector(".label").innerHTML=c.querySelector(".label").innerHTML,e.lastElementChild.innerHTML=c.lastElementChild.innerHTML;else{let p=u||d,x=e.querySelector(".label");x.lastChild.textContent=u?"次の集まり":p?.type===2?"タスク":"気になるイベント",e.lastElementChild.textContent=p?Xn([xc(p.when),p.name].filter(Boolean).join("　"),42):""}e.hidden=!d,e.onclick=()=>{let p=u||d;p&&(r.querySelectorAll("nav button")[p.type===1?2:0].click(),p.card.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}))}}}h();let o=new MutationObserver(h);for(let l of n)o.observe(l,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["data-state","aria-pressed"]});return document.addEventListener("visibilitychange",()=>{document.hidden||h()}),setInterval(()=>{a!==Mc()&&h()},6e4),l=>i[l%i.length]}var df={home:"M3 10 11 3q1-1 2 0l8 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM9 21v-8h6v8",chat:"M16 10V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11l4-3h8q2 0 2-2ZM8 16q0 3 3 3h7l4 3V11q0-2-2-2",people:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM17 4a4 4 0 0 1 0 7M22 21v-2q0-3-3-4",user:"M20 21a8 8 0 0 0-16 0M17 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z",date:"M5 4h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM8 2v4m8-4v4M3 10h18M8 14h.01m4 0h.01m4 0h.01M8 18h.01m4 0h.01m4 0h.01",pin:"M12 22S4 14 4 10a8 8 0 0 1 16 0c0 4-8 12-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",train:"M4 9C4 0 20 0 20 9v5q0 5-5 5H9q-5 0-5-5ZM8 4v4q4 5 8 0V4M8 14l1 1m7-1-1 1m-7 4-2 3m10-3 2 3",wallet:"M20 8V5q0-2-2-2H5a2 2 0 0 0 0 4h15q1 0 1 2v10q0 2-2 2H5q-2 0-2-2V5m18 8h-4a2 2 0 0 0 0 4h4",ticket:"M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4ZM13 5v2m0 4v2m0 4v2",hand:"M2 16l3 3 4-4q1-1 3-1h3a2 2 0 0 1 0 4h-4m6-2 3-3a2 2 0 0 1 3 3l-6 6H7l-3-3M9 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM19 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",edit:"M3 21l1-5L17 3a3 3 0 0 1 4 4L8 20zM15 5l4 4",trash:"M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 6v14q0 2 2 2h10q2 0 2-2V6m-9 5v6m4-6v6",heart:"M12 21 3 12C-3 5 7-1 12 6c5-7 15-1 9 6Z",check:"M4 12l5 5L20 6",plus:"M4 12h16M12 4v16",external:"M19 13v6q0 2-2 2H5q-2 0-2-2V7q0-2 2-2h6M15 2h7v7m0-7L11 13",mail:"M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM2 7l10 6 10-6",bell:"M5 9a7 7 0 0 1 14 0q0 5 3 8H2q3-3 3-8ZM10 21q2 2 4 0M4 2 1 7m19-5 3 5",eye:"M1 12c4-10 18-10 22 0-4 10-18 10-22 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",sparkle:"m10 2 2 8 8 2-8 2-2 8-2-8-7-2 7-2ZM19 1v6m-3-3h6M5 18v5m-2-2h4",circle:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z",back:"m15 4-8 8 8 8",more:"M4 12h.1M12 12h.1M20 12h.1",speech:"M3 21l1-4a10 9 0 1 1 4 2Z",note:"M6 21h13q2 0 2-2V5q0-2-2-2H9Q7 3 7 5v14a2 2 0 1 1-4 0V9q0-2 2-2h2m5 1h5m-5 5h3",idea:"M8 17c0-4-3-4-3-9a7 7 0 0 1 14 0c0 5-3 5-3 9v2H8ZM8 16h8m-6 6h4",square:"M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3ZM7 12l4 4 6-8",family:"M7 20q-6-1-4-8Q4 2 10 2m-1 10Q8 2 15 2q5 0 5 8 5 8 0 8v2q-3 3-5 0-3 3-5 0v-2q-4-1-1-6Z"},ff=r=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+df[r]+'"/></svg>',ht=r=>{let e={post:"mail",delivery:"mail",family:"people",alerts:"bell",pen:"edit",exit:"cross",tick:"check"}[r]||r,t=Mn[e];return t?'<svg viewBox="0 0 24 24" aria-hidden="true" data-print="'+e+'">'+t+"</svg>":ff(r)},Yn=(r="nebula",e="nebula")=>'<img class="pet" src="muse/'+r+(r==="moco"?".webp":".png")+'" alt="'+e+'">',Sc="自分",Ec="nebula（"+Sc+"）",tn=(r,e,t,n="")=>"<dt>"+ht(r)+e+'</dt><dd class="'+n+'">'+t+"</dd>",Tc=(r,e,t)=>'<a class="'+t+'" href="'+r+'" target="_blank" rel="noopener noreferrer">'+e+"</a>",Ac=r=>Tc(r,"<span>公式ページを見る</span>"+ht("external"),"official"),Hc=r=>Tc("https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(r),r,"venue"),Cc='<button data-act="edit">'+ht("edit")+'編集</button><button data-act="delete" aria-label="削除">'+ht("trash")+"</button>",pa=(r=!1)=>'<div class="actions">'+(r?'<button class="favorite" data-act="like" aria-label="いいね" aria-pressed="true">'+ht("heart")+"<span>1</span></button>":"")+Cc+"</div>",bc="家族でびっくりドンキーに行く案が出ています。お昼ご飯の候補です。時間と店舗は相談中です。";function _c(r,e,t,n){return'<div class="message '+(r?"mine":"")+'">'+(r?Yn("mail"):Yn("moco","モコ"))+"<div><b>"+e+"</b><p>"+t+"</p></div><time>"+n+"</time></div>"}function pf(r,e,t,n){return'<button class="log" data-jump="'+r+'">'+Yn("mail")+'<span><span class="loghead"><b>'+Ec+"</b><strong>"+e+"…</strong><time>"+t+' 00:00</time></span><span class="logbody">'+n+'</span><span class="stamp">'+ht("mail")+"nebulaがリマインドのお手紙を持ってきたにゃ</span></span></button>"}var mf=`
<article id="dinner">
 <div class="hero dinner"><span class="flag">候補を相談中</span><img src="muse/donkey.png" alt="びっくりドンキー"></div>
 <div class="pad">
 <div class="author">家族が追加</div>
 <h2>家族でびっくりドンキー</h2>
 <p class="description">木製ディッシュに盛り、お箸で食べる独自スタイルのハンバーグが特徴のハンバーグレストラン。安全・安心で健康な食の提供を目指しています。</p>
 <dl>
 ${tn("people","だれ",'<div class="attend"><span>'+Yn()+Yn("fox","参加者")+'</span><button data-act="join" aria-pressed="true">'+ht("check")+"参加中</button></div>")}
 ${tn("date","いつ","2026年12月31日（木） お昼")}
 ${tn("pin","どこ",Hc("びっくりドンキー"),"place")}
 ${tn("train","最寄","未確認","muted")}
 ${tn("wallet","料金","1人あたり1,000〜1,600円くらい（目安）")}
 </dl>
 ${Ac("https://www.bikkuri-donkey.com/")}
 <div class="letters">
 <h3>${ht("chat")}まとめ</h3>
 <p>${bc}</p>
 <p class="hint">それぞれのMuseが、お手紙を運んで持ち主の声を届け合っています。</p>
 ${_c(!1,"モコ（家族）",bc,"12/29 10:00")}
 ${_c(!0,Ec,"お昼の候補だにゃ。お店と時間はこれから決めようにゃ。","12/29 11:00")}
 </div>
 ${pa(!0)}
 </div>
</article>
<article class="logs">
 <h3>${ht("chat")}みんなのログ</h3>
 <p class="hint">それぞれのMuseがお手紙を運んで届けた、決まったことや節目のダイジェストです。詳しいやり取りは各カードの「まとめ」にあります。</p>
 ${pf("beyond","ヨ","12/28","あと13日で終了にゃ（1月11日まで）")}
</article>`,vf=[{id:"beyond",title:"ヨシロットン展 彼方との交信／BEYOND EARTH",image:"beyond.webp",tag:"もうすぐ終わる・あと13日　気になる",status:"visited",review:!0,description:"アーティスト・ヨシロットンの東京では8年ぶりの大型個展。JAXA協力の光と音のインスタレーションやポケカコラボ展示を楽しめる。",date:"2026年10月30日（金）〜2027年1月11日（月・祝）",place:"TOKYO NODE（虎ノ門ヒルズ ステーションタワー45階・49階）",station:"未確認",price:"一般 平日2,200円／土日祝2,500円、大学生 平日1,800円／土日祝2,000円、中高生 平日1,300円／土日祝1,500円、小学生 平日600円／土日祝800円",url:"https://www.tokyonode.jp/events/yoshirotten/index.html"},{id:"uketsu",title:"雨穴の変な世界展。",image:"uketsu.webp",status:"like",description:"雨穴の「変な世界」を丸ごと味わうテーマパーク型展覧会。『変な家』などの作品世界や再現された部屋など、さまざまな展示が集結する。",date:"2026年10月23日（金）〜2027年1月17日（日）",place:"寺田倉庫 G1ビル",station:"りんかい線天王洲アイル駅B出口から徒歩4分",price:"前売券：大人2,700円（通常日）・2,900円（特定日）／中高生1,800円・2,000円／4歳〜小学生700円・900円／3歳以下無料",deadline:"前売券はご来場前日23:59まで",url:"https://uketsu.jp/museum/"},{id:"musical",title:"ミュージカル『バック・トゥ・ザ・フューチャー』",image:"musical.webp",url:"https://www.shiki.jp/applause/backtothefuture/"}];function gf(r){return`<article id="${r.id}">
 <div class="hero art"><img src="muse/${r.image}" alt="${r.tag||"気になる"}"></div>
 <div class="pad">
 ${r.date?`<div class="author">${r.review?"<span>"+ht("eye")+"要確認</span>":""}${Sc}が追加</div>`:""}
 <h2>${r.title}</h2>
 ${r.date?`<p class="description">${r.description}</p><dl>
 ${tn("date","いつ",r.date)}
 ${tn("pin","どこ",Hc(r.place),"place")}
 ${tn("train","最寄",r.station,r.station==="未確認"?"muted":"regular")}
 ${tn("wallet","料金",r.price)}
 ${r.deadline?tn("ticket","締切",r.deadline,"deadline"):""}</dl>`:""}
 ${Ac(r.url)}
 ${r.status?`<div class="response" data-state="${r.status}"></div>`:""}
 ${pa()}
 </div></article>`}function fa(r){let e=r.dataset.state==="like",t=r.dataset.state==="visited";r.innerHTML=`<div class="interest">${e?"<b>興味がある人 1人</b>"+Yn():"まだ誰も「興味がある」と言っていません。"}</div>
 <p class="hint">あと${e?2:3}人が興味を持つと、日程調整がはじまります。</p>
 ${t?'<div class="visited">もう行った人 1人 <span>'+Yn()+ht("check")+"</span></div>":""}
 <div class="answers">
 <button data-act="interested" aria-pressed="${e}">${ht("heart")}<span>興味がある${e?"（取り消す）":""}</span></button>
 <button data-act="visited" aria-pressed="${t}">${ht("check")}<span>もう行った${t?"（取り消す）":""}</span></button>
 </div>`}var wc=["home","letters","events"];function Rc(r,e,t){let n=new URL(location.href),i=d=>'<button class="create" data-act="add">'+ht("plus")+d+"を追加</button>";r.innerHTML=`
 <nav aria-label="家族の掲示板">
 <button>${ht("home")}ホーム <small>1</small></button>
 <button>お手紙</button>
 <button>気になるイベント <small>3</small></button>
 </nav>
 <section>${mf}</section>
 <section id="post" hidden></section>
 <section hidden>${i("イベント")}${vf.map(gf).join("")}</section>
`;let s=[...r.querySelectorAll("nav button")],a=[...r.querySelectorAll("section")];function c(d){s.forEach((m,p)=>m.setAttribute("aria-pressed",d===p)),a.forEach((m,p)=>m.hidden=d!==p);let u=new URL(location.href);u.searchParams.set("tab",wc[d]),history.replaceState(null,"",u)}function h(){a.forEach((d,u)=>{u!==1&&(s[u].querySelector("small").textContent=d.querySelectorAll(":scope > article:not(.logs)").length)});for(let d of r.querySelectorAll("[data-jump]"))d.hidden=!document.getElementById(d.dataset.jump)}let o=d=>d?.scrollIntoView({block:"start",behavior:t?"instant":"smooth"});s.forEach((d,u)=>d.onclick=()=>c(u)),e.onclick=()=>{c(0),o(r.querySelector("#dinner")||r)},r.querySelectorAll(".response").forEach(fa),c(Math.max(0,wc.indexOf(n.searchParams.get("tab")||"letters")));let l=document.createElement("dialog");l.className="sheet",document.body.append(l);function f(d,u,m){let p=d==="delete",x=d==="add",v=!1,_=p?"削除":x?"追加":"保存",g=x?v?"タスクを追加":"イベントを追加":u.querySelector("h2").textContent;l.innerHTML='<form method="dialog"><h3></h3><div class="inputs"></div><div class="buttons"><button type="button">キャンセル</button><button type="submit">'+_+"</button></div></form>",l.querySelector("h3").textContent=g,l.querySelector("[type=button]").onclick=()=>l.close();let w=[];function H(y,T,M=!1){let b=document.createElement(M?"textarea":"input"),E=document.createElement("label");E.textContent=y,b.value=T?.textContent||"",b.required=w.length===0,b.maxLength=M?1200:200,E.append(b),l.querySelector(".inputs").append(E),w.push({input:b,el:T})}if(!p&&(H(x&&!v?"イベント名・URL・説明":v?"タスク名":"タイトル",u?.querySelector("h2")),!x)){let y=u.querySelector(".description");y&&H("概要",y,!0),u.querySelectorAll("dd:not(.owner):not(:has(.attend))").forEach(T=>H(T.previousElementSibling.textContent,T.querySelector("a")||T))}l.querySelector("form").onsubmit=y=>{if(y.preventDefault(),p)u.remove();else if(x){let T=document.createElement("article");T.className=v?"task":"",T.innerHTML='<div class="pad"><h2></h2>'+(v?'<div class="finish"><button data-act="complete">'+ht("check")+"完了にする</button>"+Cc+"</div>":'<div class="response"></div>'+pa())+"</div>",T.querySelector("h2").textContent=w[0].input.value.trim(),m.querySelector(".create").after(T),v||fa(T.querySelector(".response"))}else for(let{input:T,el:M}of w)M.textContent=T.value.trim(),M.matches(".venue")&&(M.href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(M.textContent));l.close(),h()},l.showModal()}r.onclick=d=>{let u=d.target.closest("button");if(!u||u.closest("#post"))return;if(u.dataset.jump){let _=document.getElementById(u.dataset.jump);if(!_)return;c(a.indexOf(_.closest("section"))),_.closest("details")&&(_.closest("details").open=!0),o(_);return}let m=u.dataset.act;if(!m)return;let p=u.getAttribute("aria-pressed")==="true",x=u.closest("article"),v=u.closest("section");if(m==="join")u.setAttribute("aria-pressed",!p),u.innerHTML=p?"参加する":ht("check")+"参加中",x.querySelector(".attend img").hidden=p;else if(m==="like")u.setAttribute("aria-pressed",!p),u.querySelector("span").textContent=p?"0":"1";else if(m==="interested"||m==="visited"){let _=u.closest(".response");_.dataset.state=p?"none":m==="visited"?"visited":"like",fa(_),_.querySelector('[data-act="'+m+'"]').focus({preventScroll:!0})}else if(m==="complete"){let _=v.querySelector("details"),g=!x.closest("details");g?(_.append(x),_.open=!0):_.before(x),u.innerHTML=ht("check")+(g?"未完了に戻す":"完了にする");let w=x.querySelector(".flags span:nth-child(2)");w&&(w.innerHTML=g?ht("check")+"完了":ht("circle")+"未完了",w.previousElementSibling.hidden=g),h()}else f(m,x,v)}}function Ic(r){for(let i of r.querySelectorAll("dd")){if(i.children.length)continue;let s=i.textContent.split(/(くらい（目安）|（目安）|[0-9]{4}年[0-9]+月[0-9]+日（[^）]+）|[0-9,]+(?:〜[0-9,]+)?円)/);s.length>1&&i.replaceChildren(...s.map((a,c)=>c%2?Object.assign(document.createElement("span"),{className:"unit",textContent:a}):a))}let e=r.querySelector("nav"),t=document.createElement("i");t.ariaHidden="true",t.className="lens",e.append(t);function n(){let i=e.querySelector("[aria-pressed=true]");i&&(t.style.width=i.offsetWidth+"px",t.style.transform="translateX("+i.offsetLeft+"px)")}new ResizeObserver(n).observe(e),new MutationObserver(n).observe(e,{subtree:!0,attributes:!0,attributeFilter:["aria-pressed"]}),n()}var Mf=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}),$n=(r=Date.now())=>Mf.format(r);function ma(r,e=$n()){return Math.max(0,3-r.filter(t=>t.date.slice(0,7)===e.slice(0,7)).length)}function Zc(r,e,t=$n()){return!ma(r.added,t)||r.added.some(n=>n.id===e.id)?!1:(r.added.unshift({...e,date:t}),!0)}function Pc(r,e=$n()){return Math.max(0,Math.round((Date.parse(e)-Date.parse(r.date))/864e5))}var va=[{id:"lake",name:"Nebula",date:"2026-12-25",stamp:"A",title:"またキャンプに行こうね",body:"湖のそばで、夕焼けが星空に変わるまで、みんなで火を囲んだにゃ。",note:"次は、あったかいココアも持っていこう。",photo:"湖のほとりで",statue:!0,likes:2,replies:[["モコ","伝言","次は私がマシュマロを持っていくね。"],["ソラ","ペットの感想","ぼくも焼いてみたいな。"]]},{id:"paper",name:"モコ",date:"2026-11-15",stamp:"C",title:"朝の湖から",body:`富士五湖のひとつ、西湖のほとりで朝いちばんに目が覚めたよ。

水が鏡みたいに静かで、向こうの山がもうひとつ、湖の中にあったの。今度はみんなにも見せたいな。`,likes:1},{id:"fire",name:"ソラ",date:"2026-09-19",stamp:"D",title:"マシュマロ、焼けたよ",body:"焦がさずに焼くコツは、ちょっと火から離すこと。外はカリッと、中はとろとろ！",likes:3},{id:"telescope",name:"ルナ",date:"2025-12-12",stamp:"A",title:"冬の星座をさがして",body:"帰り道に見つけた、きれいに並んだ三つの星。みんなの家からも見えてるかな。",likes:2},{id:"boat",name:"モコ",date:"2025-05-05",stamp:"C",title:"紙の舟と、こいのぼり",body:"色紙の裏にみんなで名前を書いて、一せいに浮かべたよ。いちばん遠くまで行ったのは黄色の舟。",likes:1}];function Lc(r){let e=r.trim().replace(/[。！!]+$/u,"");if(e==="湖でキャンプをしてきたよ。夜空がきれいだった")return{title:"湖のほとりの星空",body:"湖でキャンプをしてきたんだって。夜空がとってもきれいだったって聞いて、ぼくも窓から空を見上げたにゃ。"};let t=[[/キャンプ|テント/,"焚き火のそばから","ぼくも今度は、みんなと星を数えたいにゃ。"],[/本を|読書|小説/,"今日の一冊","次に会ったら、好きなところを教えてほしいにゃ。"],[/散歩|公園|歩い/,"お散歩だより","ぼくも一緒に歩いてみたいにゃ。"],[/食べ|料理|ごはん/,"おいしい便り","どんな香りがしたのか、気になるにゃ。"]],[,n,i]=t.find(([s])=>s.test(e))||[null,"みんなに届けたいこと","みんなにも聞いてほしくて、ぼくが届けに来たにゃ。"];return{title:n,body:"「"+e+"」って、聞いたよ。"+i}}var Dc=`:host{font:14px/1.6 var(--seed);color:#263750;--blue:#205775;--pink:#cc4579;--ink:#172f50;--print:0 1px 0 #ac9c89,.4px 1.5px 1px #30282952,1px 3px 4px #23253624,3px 5px 9px #3730400c}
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

button[aria-pressed=true] svg[data-print=heart]{--pp-hollow:none;--pp-solid:inline}`;var yf=[[/マシュマロ|焚き火|焚火|たき火|キャンプファイヤー/,3],[/キャンプ|テント|野営|camping/i,1],[/誕生|ケーキ|お祝い|おめでとう|記念日|祝日|バースデー|birthday/i,4],[/本を|本屋|図書|書店|読書|文庫|小説|絵本|マンガ|漫画|勉強|book/i,5],[/珈琲|コーヒー|紅茶|お茶|カフェ|喫茶|ココア|coffee/i,6],[/列車|電車|鉄道|新幹線|駅で|乗り換え|train/i,13],[/ドライブ|車で|運転|高速道|クルマ|旅行|お出かけ|ツーリング|drive/i,7],[/舟|湖|ボート|富士|夕焼け|朝焼け|朝日|水面|lake/i,2],[/雪|冬|クリスマス|スキー|snow/i,11],[/紅葉|秋|もみじ|落ち葉|イチョウ/,10],[/海|浜辺|砂浜|泳|プール|貝|夏|ビーチ|beach/i,9],[/桜|花|春|散歩|公園|歩い|庭|植物|さんぽ/,8],[/昼寝|おやすみ|眠|ねこ|猫|ネコ|わんこ|寝て|のんびり|ひと休み/,12],[/ごはん|ご飯|食べ|料理|レストラン|おいし|美味|ランチ|ディナー|朝食|パン|オムライス|ハンバーグ|カレー|パスタ|ラーメン|寿司|お弁当|夕食/,14],[/星|宇宙|夜空|プラネタリウム|月を|天体|銀河|ロケット|土星/,15]],kc=["手紙","キャンプ","湖の紙舟","焚き火","お祝い","本","喫茶店","ドライブ","桜","海辺","紅葉","雪だるま","お昼寝","列車","食卓","星空"];function ns(r,e,t="",n="A"){let i=[r,e,t].map(c=>c.trim().normalize("NFKC")).join(" "),s=7;for(let c of i)s=Math.imul(s,31)+c.codePointAt(0)>>>0;return{motif:[e,r,t].map(c=>yf.find(([h])=>h.test(c.normalize("NFKC")))?.[1]).find(Boolean)??0,seed:s,slot:n}}function bf(){let r="M0 0";for(let[e,t]of[[1,0],[0,1],[-1,0],[0,-1]])for(let n=0;n<9;n++)r+="l"+e*2+" "+t*2+"a3 3 0 0 0 "+e*6+" "+t*6+"l"+e*2+" "+t*2;return r+"Z"}var _f=bf();function Jn(r,e,t=!1){let n={A:0,C:1,D:2}[r]??0,i=t?0:kc[e?.motif]?Number(e.motif):[1,2,3][n],s=Number(e?.seed)>>>0,a=(s%7-3)*.18,c=t?[0,32,-34][n]:s%13-6+[0,4,-4][n],h=["#fffcf2","#fff5ef","#f2f9fc"][n],o=i%4,l=Math.floor(i/4),f=[o*256+10+s%5,l*256+10+(s>>5&3),232,232],d=[37,44,51].map(m=>'<path d="M-49 '+m+'q11 -5 23 0t23 0t22 0"/>').join(""),u=t?"":'<g fill="none" stroke="#695588" opacity=".38" stroke-width="1.2"><circle cx="-1" cy="45" r="27"/>'+d+"</g>";return'<span class="seal" role="img" aria-label="'+kc[i]+'の切手"><svg class="art" viewBox="0 0 90 90" overflow="visible" aria-hidden="true"><g transform="rotate('+a+' 45 45)" class="cut"><path d="'+_f+'" fill="'+h+'"/><svg x="6.5" y="6.5" width="77" height="77" class="art picture" viewBox="'+f.join(" ")+'" overflow="hidden" style="filter:hue-rotate('+c+'deg)"><image href="art/stamps.webp" width="1024" height="1024"/></svg></g>'+u+"</svg></span>"}var rs="postpet.letters.v1",wf={book:"M12 6C9 3 6 3 2 4v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-4-1-7-1-10 2v15",pen:"M4 17 17 4q3-3 5 2L8 20l-5 1zM15 6l4 4",post:"M2 4H22V20H2ZM2 5L12 13 22 5",heart:"M12 21 3 12C-2 6 6 -1 12 6 18 -1 26 6 21 12Z",stack:"M2 8 12 3 22 8 12 13ZM2 12 12 17 22 12M2 16 12 21 22 16",split:"M3 3H21V10H3ZM3 14H21V21H3Z",cross:"M5 5L19 19M5 19L19 5",plus:"M12 4V20M4 12H20",minus:"M4 12H20",reply:"M3 13 10 6V10Q21 10 21 20Q18 15 10 16V20Z",clock:"M12 3a9 9 0 1 0 .01 0M12 7V12L16 14",photo:"M2 4h20v16H2zM2 17l6-6 5 5 3-3 6 5M15 8h.2"},Sf=r=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+wf[r]+'"/></svg>',Kt=r=>{let e={post:"mail",delivery:"mail",family:"people",alerts:"bell",pen:"edit",exit:"cross",tick:"check"}[r]||r,t=Mn[e];return t?'<svg viewBox="0 0 24 24" aria-hidden="true" data-print="'+e+'">'+t+"</svg>":Sf(r)},Nt=r=>String(r??"").replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),Oc=(r,e="")=>{let[t,n,i,s]={A:[1010,158,397,260],B:[134,164,1266,489],C:[809,95,366,285],D:[867,100,302,237],E:[91,89,1353,694]}[r],a="CD".includes(r)?'width="1254" height="1254"':'width="1536" height="1024"';return'<svg class="art '+r+'" '+(e?'role="img" aria-label="'+e+'"':'aria-hidden="true"')+' preserveAspectRatio="xMidYMid slice" viewBox="'+[t,n,i,s].join(" ")+'" overflow="hidden"><image href="art/'+r+'.webp" '+a+"/></svg>"},ft=(r,e,t="",n="")=>'<button type="button" class="'+t+'" data-do="'+r+'" '+n+">"+e+"</button>",Ma=r=>r.slice(5).replace("-","."),Ef=ft("close",Kt("cross"),"round",'aria-label="閉じる"'),Nc=r=>'<figure class="print">'+Oc("B","テントと星を映す夕暮れの湖、焚き火を眺めるNebula")+"<figcaption>"+Nt(r)+"</figcaption></figure>",Tf=()=>'<figure class="camp">'+Oc("E","焚き火を囲むNebulaの小さなキャンプ場")+"</figure>",ga=r=>r?'<aside aria-label="本人からのひとこと">'+Nt(r)+"</aside>":"",Af=new URL(location.href).searchParams.get("heading")==="low",Hf=r=>Nt(r).replace(/[ァ-ヺー]+[、。]?/gu,e=>e.length<=8?"<span>"+e+"</span>":e),Uc=r=>'<div class="paper'+(Af?" low-title":"")+'">'+Jn(r.stamp,r.imprint)+"<strong>"+Hf(r.title)+"</strong><p>"+Nt(r.body)+"</p>"+ga(r.note)+"</div>",Cf=r=>'<figure class="souvenir">'+Jn(r.stamp,r.imprint)+"<strong>"+Nt(r.title)+"</strong><small>NEBULA　・　"+Ma(r.date)+"</small></figure>",Rf=r=>"<time>"+Ma(r)+"</time>",If=()=>({added:[],meta:{}}),is=If(),ss=!1;function yi(){if(ss)return is;try{return JSON.parse(localStorage.getItem(rs))||is}catch{return ss=!0,is}}function Fc(r){is=r;try{localStorage.setItem(rs,JSON.stringify(r))}catch{ss=!0}}function Bc(){let e=document.querySelector("#post").attachShadow({mode:"open"}),t=document.createElement("div");document.body.append(t);let n=t.attachShadow({mode:"open"}),i="<style>"+Dc+"</style>";e.innerHTML=i+'<div id="gallery"></div>',n.innerHTML=i+'<dialog aria-labelledby="headline"></dialog><div class="toast" role="status"></div>';let s=e.querySelector("#gallery"),a=n.querySelector("dialog"),c=document.createElement("button");c.className="read-shelf",c.innerHTML=Kt("book")+"本棚",c.onclick=R=>{j(),Fe.ui(R)},document.querySelector(".viewer").append(c);let h=matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth",o=yi(),l=new URL(location.href).searchParams.get("view")!=="stack",f=new Set,d="",u={},m,p,x,v=()=>[...o.added,...va],_=R=>v().find(G=>G.id===R),g=R=>o.meta[R]||{},w=R=>v().filter(G=>G.date.startsWith(R)).sort((G,X)=>G.date.localeCompare(X.date));function H(R){let G=n.querySelector(".toast");G.textContent=R,clearTimeout(x),x=setTimeout(()=>G.textContent="",3e3)}function y(R,G){o=yi();let X=o.meta[R]??={};G(X),Fc(o),I()}function T(R){let G=[];return(R.photo||g(R.id).photo)&&G.push({label:"写真",html:Nc(R.photo||"湖のほとりで")}),R.statue&&G.push({label:"ジオラマ",html:Tf()}),R.owner&&Pc(R)>=2&&G.push({label:"記念の絵葉書",html:Cf(R)}),G}function M(R){let G=[...R.replies||[],...g(R.id).replies||[]];return G.length?'<div class="answers">'+G.map(([X,re,xe])=>'<div class="answer"><b>'+Nt(X)+"</b><span>"+Nt(xe)+"</span></div>").join("")+"</div>":""}function b(R){return Kt("post")+"<b>"+Nt(R.name)+"</b>"+Rf(R.date)}function E(R){let G=!!g(R.id).liked;return"<footer>"+b(R)+ft("reply",Kt("reply"),"respond",'aria-label="返事を書く"')+ft("heart",Kt("heart")+"<span>"+((R.likes||0)+Number(G))+"</span>","heart",'aria-label="'+(G?"ハートを取り消す":"ハートをつける")+'" aria-pressed="'+G+'"')+"</footer>"+M(R)}function S(R){let G=T(R),X=R.id,re=f.has(X),xe=!l&&G.length,me=Uc(R),Me=G[0]?.html,Y='<div class="pedestal">'+(xe?'<button class="spread '+(re?"unfolded":"")+'" data-do="toggle" aria-expanded="'+re+'" aria-label="'+(re?"まとめる":"作品を広げる")+'">'+(re?"":'<div class="peek">'+Me+"</div>")+me+"</button>":me);xe&&re&&(Y+='<div class="unfold">'+G.map(de=>de.html).join("")+"</div>"),xe&&(Y+=ft("toggle",Kt(re?"minus":"stack")+(re?"一つに重ねる":G.map(de=>de.label).join("と")+"を広げる"),"reveal",'aria-expanded="'+re+'"'));let ae=(g(X).notes||[]).map(de=>'<div class="addition"><time>'+Ma(de.date)+"</time>"+Nt(de.body)+"</div>").join("");if(Y+=ae,l)for(let de of G)Y+="<footer>"+b(R)+'</footer></div><div class="pedestal">'+de.html;return'<article data-id="'+Nt(X)+'">'+Y+E(R)+"</div></article>"}function I(){s.innerHTML='<div class="toolbar">'+ft("write",Kt("pen")+"手紙を書く","write")+"</div>"+v().filter(R=>R.date.startsWith($n().slice(0,4))||va.slice(0,3).includes(R)).map(S).join("")+'<p class="fine">試作版　・　'+(ss?"この画面のみ":"このブラウザ内に保存")+"<br>実際の送信やAI生成は行いません。</p>"}function A(R,G){a.innerHTML='<div class="rail"><h2 id="headline">'+R+"</h2>"+Ef+"</div>"+G,a.open||a.showModal(),a.scrollTop=0}let P=(R,G,X="",re=180,xe=3)=>"<label>"+R+'<textarea rows="'+xe+'" name="'+G+'" maxlength="'+re+'">'+Nt(X)+"</textarea></label>",Q=R=>a.querySelector('[name="'+R+'"]').value.trim();function ie(){for(let R of a.querySelectorAll("textarea"))u[R.name]=R.value.trim()}function ee(){o=yi();let R=ma(o.added);if(!R)return A("今月の切手",'<div class="empty">'+Kt("post")+"<h3>今月の3通を届けたよ。</h3><p>また来月、新しい切手が届くにゃ。<br>今ある手紙には、いつでも追記できるよ。</p></div>"+o.added.slice(0,3).map(re=>ft("edit:"+re.id,Kt("pen")+Nt(re.title),"row")).join(""));let G=o.added.filter(re=>re.date.startsWith($n().slice(0,7))).map(re=>re.stamp),X=["A","C","D"].filter(re=>!G.includes(re));X.includes(u.stamp)||(u.stamp=X[0]),A("Nebula に話す",'<div class="speak"><img src="muse/nebula.png" alt="">今日はどんなことがあったの？</div>'+P("ペットに聞かせる出来事","story",u.story,240)+ft("sample","例を入れる　「湖でキャンプをしてきたよ」","textlink")+P("そのまま添えるひとこと（任意）","personal",u.personal,140,2)+'<div class="stock"><b>切手を選ぶ</b><small>今月 あと'+R+'枚</small></div><div class="stamps">'+X.map(re=>ft("seal:"+re,Jn(re,null,!0),"",'aria-pressed="'+(u.stamp===re)+'" aria-label="'+{A:"白の切手",C:"桜色の切手",D:"水色の切手"}[re]+'"')).join("")+'</div><p class="fine">手紙に合わせて切手の絵柄が変わります。<br>試作用の文面をお使いください。このブラウザだけに残ります。</p><p class="error" role="alert"></p>'+ft("proof","下書きを見る","primary"))}function z(){let R=Lc(u.story);u.title=u.title||R.title,u.body=u.body||R.body,u.imprint=ns(u.title,u.body,u.personal,u.stamp),A("届ける前に",'<small>Nebula が書いた手紙　・　文面を直せます</small><div class="proof paper">'+Jn(u.stamp,u.imprint)+P("見出し","title",u.title,42,1)+P("本文","body",u.body,520,4)+ga(u.personal)+"</div>"+ft("withPhoto",Kt("photo")+(u.photo?"湖の見本写真を外す":"湖の見本写真を添える"),"row",'aria-pressed="'+!!u.photo+'"')+(u.photo?Nc("湖のほとりで"):"")+'<p class="fine">試作では2日後に記念の絵葉書が加わります。<br>家族への送信はありません。</p><p role="alert" class="error"></p>'+ft("send","切手を1枚使って残す","primary")+ft("back","書き直す","back"))}function N(R){let G=_(d),X=R&&!G.photo&&!g(d).photo;A(R?"思い出に追記":"返事を書く","<h3>"+Nt(G.title)+"</h3>"+P(R?"書き添える言葉":"お返事","reply","",220)+(X?'<label class="check"><input type="checkbox" name="include">湖の見本写真を加える</label>':"")+'<p class="fine">切手は使いません。試作の中だけに残ります。</p><p class="error" role="alert"></p>'+ft(R?"append":"respond",R?"この思い出に追加":"返事を残す","primary")+(!R&&(G.owner||G.id==="lake")?ft("add","この手紙に書き添える","back"):""))}let W;Dn.book=({year:R,restore:G})=>{let X=String(R);if(!w(X).length){H(X+"年の手紙はまだありません"),G();return}m=X,p=0,W=G,D()},a.addEventListener("close",()=>{let R=W;W=null,R?.()});function j(){let R=[...new Set(v().map(G=>G.date.slice(0,4)))].sort().reverse();A("家族の本棚",'<div class="books">'+R.map((G,X)=>ft("book:"+G,'<span class="cover"><b>'+G+"</b>"+Jn(w(G).at(-1).stamp,w(G).at(-1).imprint)+"<span>家族のアルバム</span></span>","volume")).join("")+'</div><p class="fine">年ごとに一冊。表紙を開いて、届いた順にめくれます。</p>')}function D(){let R=w(m),G=R[p];d=G.id,A(m+"年のアルバム",'<div class="pagebar">'+ft("shelf",Kt("book")+"本棚","textlink")+"<b>"+Number(G.date.slice(5,7))+"月"+Number(G.date.slice(-2))+"日</b><span>"+(p+1)+" / "+R.length+'</span></div><div class="page">'+Uc(G)+T(G).map(X=>X.html).join("")+(g(d).notes||[]).map(X=>ga(X.body)).join("")+E(G)+'</div><div class="pagebar">'+ft("prev","前の一通","lift",p===0?"disabled":"")+ft("next","次の一通","lift",p===R.length-1?"disabled":"")+"</div>")}function ne(R){Array.from(s.querySelectorAll("article")).find(X=>X.dataset.id===R)?.scrollIntoView({block:"start",behavior:h})}function he(R){let G=R.target.closest("button[data-do]");if(!G)return;let[X,re]=G.dataset.do.split(":"),xe=G.closest("article");xe&&(d=xe.dataset.id);let me=Me=>a.querySelector(".error").textContent=Me;if(X==="close"){a.close(),Fe.ui(R);return}if(X==="toggle"){let Me=xe.getBoundingClientRect().top;f.has(d)?f.delete(d):f.add(d);let Ce=document.createElement("template");Ce.innerHTML=S(_(d));let Y=Ce.content.firstElementChild;xe.replaceWith(Y),Me<0&&Y.scrollIntoView({block:"start",behavior:h}),Y.querySelector(".spread").focus({preventScroll:!0}),Fe.ui(R,"paper");return}if(X==="heart"){let Me=a.open;y(d,Y=>Y.liked=!Y.liked),Me&&D();let Ce=(Me?a:s.querySelector('[data-id="'+CSS.escape(d)+'"]')).querySelector(".heart");Ce.focus({preventScroll:!0}),Fe.ui(R),h==="smooth"&&Ce.animate([{scale:1},{scale:1.15},{scale:1}],{duration:250});return}if(X==="shelf"){W?a.close():j(),Fe.ui(R);return}if(X==="book"){m=re,p=0,D(),Fe.ui(R,"paper");return}if(X==="prev"||X==="next"){p+=X==="next"?1:-1,D(),Fe.paper();return}if(X==="write"){u={},ee(),Fe.ui(R);return}if(X==="edit"){d=re,N(!0),Fe.ui(R);return}if(X==="sample"){a.querySelector("[name=story]").value="湖でキャンプをしてきたよ。夜空がきれいだった！";return}if(X==="seal"){u.stamp!==re&&Fe.ui(R),u.stamp=re,G.parentElement.querySelectorAll("button").forEach(Me=>Me.setAttribute("aria-pressed",Me===G));return}if(X==="proof"){if(!Q("story"))return me("出来事をひとつ聞かせてください。");Q("story")!==u.story&&(u.title="",u.body=""),ie(),z(),Fe.ui(R,"paper");return}if(X==="withPhoto"){ie(),u.photo=!u.photo,z(),Fe.ui(R);return}if(X==="back"){ie(),ee(),Fe.ui(R);return}if(X==="send"){if(ie(),!u.body||!u.title)return me("見出しと本文を入れてください。");let Me=crypto.randomUUID(),Ce={id:Me,owner:!0,name:"Nebula",stamp:u.stamp,imprint:ns(u.title,u.body,u.personal,u.stamp),title:u.title,body:u.body,note:u.personal,photo:u.photo?"湖のほとりで":"",likes:0},Y=()=>{if(o=yi(),!Zc(o,Ce))return ee();Fc(o),u={},I(),a.close(),ne(Me),H("一通の思い出を残しました")};return G.disabled=!0,navigator.locks?navigator.locks.request(rs,Y):Y()}if(X==="reply"||X==="add"){N(X==="add"),Fe.ui(R);return}if(X==="append"||X==="respond"){let Me=Q("reply"),Ce=a.querySelector("[name=include]")?.checked;if(!Me&&!Ce)return me("内容を入力してください。");y(d,Y=>{X==="respond"?(Y.replies??=[]).push(["自分","伝言",Me]):(Me&&(Y.notes??=[]).push({date:$n(),body:Me}),Ce&&(Y.photo=!0))}),a.close(),ne(d),H(X==="respond"?"返事を残しました":"同じ思い出に追加しました")}}n.addEventListener("input",R=>{R.target.matches(".proof textarea")&&(u.imprint=ns(Q("title"),Q("body"),u.personal,u.stamp),a.querySelector(".proof .seal").outerHTML=Jn(u.stamp,u.imprint))}),e.addEventListener("click",he),n.addEventListener("click",he),window.addEventListener("storage",R=>{R.key===rs&&(o=yi(),I())}),document.addEventListener("visibilitychange",()=>{!document.hidden&&!a.open&&(o=yi(),I())}),I()}var zc={schemaVersion:1,scope:"local-preview",precedence:["museConsent","memberSettings","avatarRules"],groups:[{id:"sharing",name:"近況と共有",rows:[{key:"calendar",label:"カレンダー",help:"予定から手紙の話題を見つけます。",default:!1},{key:"photos",label:"写真",help:"写真から話題を見つけます。手紙にはイラストを添えます。",default:!1},{key:"conversation",label:"Museとの会話",help:"会話の中から家族に伝えたい話題を探します。",default:!1}]},{id:"delivery",name:"手紙の届け方",choice:{key:"deliveryMode",default:"review",options:[{value:"manual",label:"自分で届ける",help:"自分で書き始めた手紙だけを届けます。"},{value:"review",label:"届ける前に確認",help:"Nebulaが下書きを用意し、あなたの確認を待ちます。"},{value:"auto",label:"Nebulaにおまかせ",help:"許可した範囲で、確認を待たずに手紙を届けます。"}]},rows:[{key:"autoReply",label:"自動で返事を書く",help:"届いた手紙にNebulaが自分の言葉で返事を書きます。",default:!1},{key:"autoAlbum",label:"アルバムに自動で残す",help:"手紙を部屋の本棚にあるアルバムに加えます。",default:!1}]},{id:"family",name:"家族と訪問",rows:[{key:"visits",label:"家族の訪問を受け入れる",help:"家族のアバターがあなたの部屋に遊びに来られます。",default:!1}]},{id:"alerts",name:"通知",rows:[{key:"letterAlert",label:"お手紙が届いたとき",default:!0},{key:"eventAlert",label:"イベントの締切前",default:!1},{key:"dayAlert",label:"集まりの当日",default:!0},{key:"quiet",label:"おやすみ時間",help:"この時間帯は通知音を鳴らしません。",default:!1}],times:[{key:"from",label:"開始",default:"22:00"},{key:"to",label:"終了",default:"07:00"}]}],manual:{version:null,history:[],chapters:[{id:"personality",title:"人格",topic:"性格と話し方",body:null},{id:"messages",title:"伝言",topic:"本人の言葉とペットの感想",body:null},{id:"behavior",title:"行動",topic:"手紙を届けるとき、訪問するとき",body:null},{id:"sharing",title:"共有",topic:"家族に伝えてよいこと",body:null},{id:"motion",title:"演出",topic:"部屋でのしぐさと表情",body:null}]}};var Pf={settings:"M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",back:"M15 5l-7 7 7 7",next:"M9 5l7 7-7 7",exit:"M6 6l12 12M18 6 6 18",sharing:"M7 10V8a5 5 0 1 1 10 0v2M5 10h14v10H5zM12 14v2",delivery:"M2 5h20v14H2zM2 6l10 8 10-8",family:"M2 20v-1a6 5 0 0 1 12 0v1M12 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M15 5a3.5 3.5 0 0 1 0 7M17 14a5 5 0 0 1 5 5v1",alerts:"M4 17c3-3 2-6 2-8a6 6 0 1 1 12 0c0 2-1 5 2 8zM10 20q2 2 4 0M12 2v1",check:"M4 12l5 5L20 6",tick:"M3 11L10 18L21 5",book:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"},Lf=r=>'<svg class="pic" viewBox="0 0 24 24" aria-hidden="true"><path d="'+Pf[r]+'"/></svg>',Qn=r=>{let e={post:"mail",delivery:"mail",family:"people",alerts:"bell",pen:"edit",exit:"cross",tick:"check"}[r]||r,t=Mn[e];return t?'<svg class="pic" viewBox="0 0 24 24" aria-hidden="true" data-print="'+e+'">'+t+"</svg>":Lf(r)},as=r=>String(r).padStart(2,"0"),os=r=>String(r??"").replace(/[<>&"']/g,e=>"&#"+e.charCodeAt(0)+";"),{groups:In,manual:Yt}=zc,Df=[["Nebula","自分","nebula.png"],["モコ","家族","moco.webp"],["ソラ","家族","fox.png"],["ルナ","招待中",""]],Vc="postpet.preview.panel.v1",Gc=In.find(r=>r.id==="delivery").choice.options,kf=In.flatMap(r=>[...r.rows,...r.times||[],...r.choice?[r.choice]:[]]),Wc=r=>typeof r=="string"&&/^([01]\d|2[0-3]):[0-5]\d$/.test(r);function qc(r={}){return Object.fromEntries(kf.map(e=>{let t=r?.[e.key],n=e.options?e.options.some(i=>i.value===t):typeof e.default=="boolean"?typeof t=="boolean":Wc(t);return[e.key,n?t:e.default]}))}var Nf=`<svg class="drawing" viewBox="0 0 134 128" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
 <g stroke-width=".65" opacity=".62" stroke-dasharray="3 3"><path d="M4 68h127M62 7v119"/><circle cx="62" cy="68" r="54"/></g>
 <g transform="rotate(12 62 70)">
 <path d="M60 23Q61 10 71 4m-7 19Q65 12 74 7"/><circle cx="76" cy="4" r="6" fill="#f3a6b8"/>
 <path d="M62 21c23 0 43 32 43 57a43 41 0 1 1-86 0c0-25 20-57 43-57Z" fill="#fff9ed"/>
 <path d="M62 25c21 0 39 30 39 53a39 37 0 1 1-78 0c0-23 18-53 39-53Z" stroke-width=".8"/>
 <rect x="34" y="46" width="56" height="42" rx="5"/><rect x="37" y="49" width="50" height="36" rx="3"/>
 <path d="M51 60h22v14H51zm0 1 11 8 11-8M54 37h16m-14 3h12"/>
 <g fill="#f3a6b8"><circle cx="49" cy="97" r="4"/><circle cx="62" cy="100" r="4"/><circle cx="75" cy="97" r="4"/></g></g>
 <path d="m11 95 13-13h10M101 45l13-13h13M98 89l14 14h14" stroke-width=".85"/>
 <circle cx="10" cy="96" r="2"/><circle cx="128" cy="32" r="2"/><circle cx="127" cy="103" r="2"/></svg>`;function Xc(){La();let r=document.createElement("button");r.className="pp-settings",r.setAttribute("aria-label","設定"),r.setAttribute("aria-haspopup","dialog"),r.innerHTML=Qn("settings"),document.querySelector("main header").append(r);let e=document.createElement("div");document.body.append(e);let t=e.attachShadow({mode:"open"});t.innerHTML="<style>"+sr+'</style><dialog aria-labelledby="panelTitle"></dialog>';let n=t.querySelector("dialog"),i=qc(),s=!1,a="",c=0;function h(){if(!s)try{i=qc(JSON.parse(localStorage.getItem(Vc)))}catch{s=!0}}function o(){try{localStorage.setItem(Vc,JSON.stringify(i))}catch{s=!0}}let l=(b,E)=>'<button class="cap" data-nav="'+b+'" aria-label="'+E+'">'+Qn(b)+"</button>",f=()=>'<div class="idplate"><div class="screen"><img alt="" src="muse/mini.svg"></div><div><small>わたしの相棒</small><b>Nebula</b></div><span class="led" aria-hidden="true"></span></div>',d=b=>({sharing:In[0].rows.filter(E=>i[E.key]).map(E=>E.label).join("・")||"すべてオフ",delivery:Gc.find(E=>E.value===i.deliveryMode).label,family:i.visits?"訪問を受け入れる":"訪問はオフ",alerts:i.quiet?"おやすみ時間を設定中":In[3].rows.some(E=>i[E.key])?"オン":"オフ"})[b];function u(){return f()+'<div class="slab menu">'+In.map(b=>'<button data-nav="'+b.id+'">'+Qn(b.id)+"<b>"+b.name+"</b><small>"+d(b.id)+"</small>"+Qn("next")+"</button>").join("")+'</div><button class="manual" data-nav="manual"><span class="jacket"><span class="coverText"><small>Postchi</small><b>取扱説明書</b><span>アバターの行動ルール</span></span>'+Nf+"</span></button>"}function m(b){return'<div class="slab">'+b.map(E=>'<button class="toggle" type="button" role="switch" aria-checked="'+i[E.key]+'" aria-labelledby="lab-'+E.key+'" '+(E.help?'aria-describedby="help-'+E.key+'"':"")+' data-switch="'+E.key+'"><span><b id="lab-'+E.key+'">'+E.label+"</b>"+(E.help?'<small id="help-'+E.key+'">'+E.help+"</small>":"")+'</span><i aria-hidden="true"></i></button>').join("")+"</div>"}function p(b){return b.id==="sharing"?"<h3>近況を見つける場所</h3>"+m(b.rows)+'<details class="info"><summary>どこまで家族に伝わる？</summary><p>オンにした場所で、各Museに共有を許した範囲の話題だけが候補になります。ここでオフにすると、その場所から新しい話題を拾いません。</p><p>写真そのものは届けません。イラストにしても共有できる範囲は変わりません。</p><p>Museの共有ルール、わたしの設定、アバターの行動ルールの順に確認します。</p></details>'+_("delivery","手紙の届け方"):b.id==="delivery"?'<h3>近況を手紙にするとき</h3><fieldset class="slab" aria-label="配達方法">'+Gc.map(E=>'<label class="option"><input type="radio" name="mode" value="'+E.value+'" '+(i.deliveryMode===E.value?"checked":"")+"><span><b>"+E.label+"</b><small>"+E.help+"</small></span></label>").join("")+'</fieldset><p class="message" role="status">'+v()+"</p>"+m(b.rows):b.id==="family"?"<h3>わたしの部屋</h3>"+m(b.rows)+'<h3>家族のメンバー</h3><div class="slab">'+Df.map(([E,S,I])=>'<div class="person">'+(I?'<img src="muse/'+I+'" alt="">':"<i>"+Qn("delivery")+"</i>")+"<b>"+E+"</b><small>"+S+"</small></div>").join("")+"</div>":"<h3>お知らせを受け取るとき</h3>"+m(b.rows.slice(0,-1))+"<h3>サウンド</h3>"+m(b.rows.slice(-1))+'<div id="times" '+(i.quiet?"":"hidden")+">"+b.times.map(E=>"<label>"+E.label+'<input aria-label="'+E.label+'" type="time" value="'+i[E.key]+'" required data-time="'+E.key+'"></label>').join("")+'<small role="status">'+x()+'</small></div><div class="slab sound-controls"><button class="toggle" type="button" role="switch" aria-checked="'+Fe.enabled+'" data-effects><b>操作音</b><i aria-hidden="true"></i></button><label>音量<input type="range" min="0" max="100" value="'+Fe.volume+'" aria-label="操作音の音量" data-volume><output>'+Fe.volume+"%</output></label></div>"}function x(){return i.from===i.to?"開始と終了は別の時刻にしてください。":i.from>i.to?"翌朝まで通知音を止めます。":"設定した時間内は通知音を止めます。"}function v(){return i.deliveryMode!=="manual"&&!In[0].rows.some(b=>i[b.key])?"「近況と共有」がすべてオフのため、近況から手紙は作られません。":i.deliveryMode==="auto"?"自動配達は共有を許可した話題に限ります。":""}let _=(b,E)=>'<button class="jump" data-nav="'+b+'">'+E+Qn("next")+"</button>",g=b=>Yt.chapters.findIndex(E=>E.id===b.slice(3));function w(b){let E=g(b),S=Yt.chapters[E],I='<div class="imprint"><b>Postchi</b><small>'+(Yt.version?"Ver. "+os(Yt.version):"見本")+"</small></div>";return S?'<div class="sheet leaf">'+I+"<h3>第 "+as(E+1)+" 章</h3><h2>"+S.title+"</h2><p>"+S.topic+'</p><div class="lines">'+(S.body?os(S.body):"<small>本文は準備中です。</small>")+'</div><div class="folio">'+as(E+1)+" / "+as(Yt.chapters.length)+'</div></div><div class="pages">'+(E?_("ch-"+Yt.chapters[E-1].id,"前の章"):"")+_("manual","目次")+(E<Yt.chapters.length-1?_("ch-"+Yt.chapters[E+1].id,"次の章"):"")+"</div>":'<div class="sheet">'+I+"<h2>アバターの行動ルール</h2>"+Yt.chapters.map((A,P)=>'<button class="index" data-nav="ch-'+A.id+'"><em>'+as(P+1)+"</em><span><b>"+A.title+"</b><small>"+A.topic+"</small></span>"+Qn("next")+"</button>").join("")+(Yt.history.length?"<details><summary>変更履歴</summary>"+Yt.history.map(A=>"<p>"+os(A.date)+"　"+os(A.summary)+"</p>").join("")+"</details>":"")+'</div><p class="message">家族とMuseが同じルールを参照します。'+(Yt.chapters.every(A=>!A.body)?"<br>この見本には、まだ本文が入っていません。":"")+"</p>"}function H(b){let E=a,S=In.find(P=>P.id===b);a==="menu"&&(c=n.scrollTop),a=b;let I=S?.name||(b==="menu"?"設定":"取扱説明書");n.innerHTML='<div class="bar">'+(b==="menu"?"<span></span>":l("back","戻る"))+'<h2 id="panelTitle" tabindex="-1">'+I+"</h2>"+l("exit","閉じる")+'</div><div class="content">'+(S?p(S):b==="menu"?u():w(b))+(b==="manual"||b.startsWith("ch-")?"":'<p class="disclaimer">試作版 ・ '+(s?"この画面だけに保存":"このブラウザだけに保存")+"<br>実際の共有・配達・通知は行いません。</p>")+"</div>",n.open||n.showModal(),n.scrollTop=b==="menu"?c:0,(E&&n.querySelector('[data-nav="'+E+'"]')||n.querySelector("h2")).focus({preventScroll:!0})}function y(b){document.documentElement.classList.add("pp-panel-open"),h(),c=0,H(b)}function T(){a==="menu"?n.close():H(a.startsWith("ch-")?"manual":"menu")}r.onclick=()=>y("menu"),n.addEventListener("cancel",b=>{b.preventDefault(),T()}),n.addEventListener("close",()=>{document.documentElement.classList.remove("pp-panel-open"),a="",r.focus({preventScroll:!0})}),n.oninput=b=>{b.target.hasAttribute("data-volume")&&(Fe.configure(Fe.enabled,b.target.valueAsNumber),n.querySelector(".sound-controls output").textContent=Fe.volume+"%")},n.onclick=b=>{let E=b.target.closest("[data-effects]");if(E){Fe.configure(!Fe.enabled,Fe.volume),E.setAttribute("aria-checked",String(Fe.enabled)),Fe.enabled&&Fe.toggle(!0);return}let S=b.target.closest("[data-nav]")?.dataset.nav;if(S==="exit")return n.close();if(S==="back")return T();if(S)return H(S);let I=b.target.closest("[data-switch]");if(I){let A=I.dataset.switch;i[A]=!i[A],I.setAttribute("aria-checked",String(i[A])),o(),Fe.toggle(i[A]),A==="quiet"&&(n.querySelector("#times").hidden=!i.quiet)}},n.onchange=b=>{let E=b.target;if(E.name==="mode"&&(i.deliveryMode=E.value,n.querySelector(".message").textContent=v(),o()),E.dataset.time){let S=E.dataset.time,I=S==="from"?"to":"from";if(!Wc(E.value)||E.value===i[I]){E.value=i[S],n.querySelector("#times small").textContent="開始と終了には異なる時刻を選んでください。";return}i[S]=E.value,n.querySelector("#times small").textContent=x(),o()}};let M=new URL(location.href).searchParams.get("settings");["menu","manual",...In.map(b=>b.id)].includes(M)&&y(M)}var bt=r=>document.querySelector(r),Uf=r=>Array.from(document.querySelectorAll(r)),mt=bt(".stage"),yt=bt(".room"),xa=bt(".shadow"),Yi=bt("canvas"),Yc=Uf("header a"),pt=matchMedia("(prefers-reduced-motion:reduce)").matches;Rc(bt("#family"),bt(".bubble"),pt);Ic(bt("#family"));Ff();function Ff(){let r=document.body.dataset.finish?Zo(xa,Yi):null,e=bt("dialog"),t=bt(".inspect"),n=bt(".turn canvas"),i=L=>Math.min(1,Math.max(0,L)),s=L=>(L=i(L),L*L*(3-2*L)),a=L=>(L%144+144)%144,c=[],h=new WeakMap,o=0,l,f=!1,d=location.hash==="#cat",u=0,m=-1e4,p=d||location.hash==="#room",x=location.hash==="#back"?72:-10,v=null,_=null,g=null,w=0,H=0,y=0,T=0,M=!0,b,E=0,S=0,I=0,A=-500,P=[],Q=0,ie=0,ee=0,z=!0,N=yt.querySelector(".voice"),W=yt.querySelector(".scene"),j=gr(),D=[],ne=null,he,R,G="",X=-1,re=9200,xe=-1,me=0,Me="",Ce=!1,Y=-1,ae=Io(mt,yt,()=>{!p&&!e.open&&(Ce=!0,z=!0,ve())},pt);function de(){let L=Date.now();R=vr(L,D,"auto",ne),ae.sync(R),Me!==R.key&&(Me=R.key,G="",X=-1,xe=-1,re=S+9500),z=!0,ve()}let Re=yc(bt("#family"),bt(".bubble"),L=>{D=L,Q=0,X=-1,de()});setInterval(de,3e4),document.addEventListener("visibilitychange",()=>{if(document.hidden){et(),me=Date.now();return}de(),me&&Date.now()-me>9e4&&R.phase!=="late"&&j.returning(o)});let Ne=()=>Fo(ne,Date.now()),De=["#ff75b0","#48b9bb","#8381ef","#f69a54"];r&&new MutationObserver(ve).observe(document.body,{attributes:!0,attributeFilter:["data-finish","data-cast"]});function ve(){!H&&!document.hidden&&(M||e.open||_)&&(H=requestAnimationFrame(Se))}new IntersectionObserver(([L])=>{M=L.isIntersecting,I=0,M&&ve()},{rootMargin:"80px"}).observe(mt),document.addEventListener("visibilitychange",()=>{I=0,ve()}),mc(W).then(L=>{b=L,ve()}).catch(L=>{console.error(L),yt.classList.add("static-room"),ve()});let Qe="neutral",U="none";function K(){clearTimeout(he),de();let L=Date.now(),B=ne?.start>L?ne.start:ne?.end;Number.isFinite(B)&&B>L&&(he=setTimeout(K,Math.min(B-L,2147483647)))}window.addEventListener("postpet:trip",L=>{ne=L.detail,K()});function Te(){m=S,pt&&setTimeout(()=>{m=-1e4,z=!0,ve()},1150),z=!0,ve()}function we(L,B=!1,ue=""){L===0&&B&&Te(),ie=L,Q++,ee=S,G=B&&L===0?j.touch(S/1e3,R):ue,X=S+(B?3350:2900),re=S+8e3+Math.random()*5100,z=!0,ve()}function Le(L,B=!1){let ue=(B?yt:mt).getBoundingClientRect(),le=(L.clientX-ue.left)/ue.width,pe=(L.clientY-ue.top)/ue.height,_e=-1,Ue=1.14;P.forEach((Ye,tt)=>{let at=Math.hypot((le-Ye.x)/Ye.r,(pe-Ye.y-Ye.h*.62)/(Ye.h*1.43));at<Ue&&(_e=tt,Ue=at)});let qe=P.targets?.find(Ye=>Math.hypot((Ye.x-le)*1.16,Ye.y-pe)<(Ye.name==="receive"?.059:.082));return B&&qe&&(Ue>.74||qe.name==="receive")&&be?.object(qe.name)?!0:qe&&(Ue>.74||qe.name==="receive")&&!pt?(j.visit(qe.name,o),we(0,!1,{receive:"ポストまで運んでくるにゃ！",read:"本を読もうかにゃ",stars:"お空を見てくるにゃ",check:"パソコンを見てくるにゃ"}[qe.name]),!0):_e>=0?(we(_e,!0),!0):!1}function He(L,B,ue=null,le=0,pe=1,_e=0,Ue=0){let qe=e.open,Ye=x*Math.PI/72,tt=Math.cos(Ye),at=Math.sin(Ye),We=B?mt:qe?bt(".turn"):mt;yt.parentNode!==We&&We.append(yt);let ot=!(b||yt.classList.contains("static-room"))||!B&&(tt<.09||!ue||ue.hidden);if(yt.hidden=ot,ot)return;let vt=!B&&Ue<.44&&!be?.active;if(yt.classList.toggle("small",vt),B)yt.style.transform="none",yt.style.borderRadius="0";else{let Xe=.37333333333333335,ze=.36/3,Ee=.206/3,$e=qe?1:.95*736/852,Ht=qe?.5*852/736-.5:-.025*(1-Ue)+.95*_e;yt.style.transform="translateY("+Ht*100+"%) rotate("+le+"deg) scale("+$e*pe+") translate("+100*ze*at+"%,"+100*Ee*852/736*(1-Ue)+"%) scale("+Xe*tt+","+Xe+")",yt.style.borderRadius="5.8% / 6.7%"}if(!b)return;let nn=Ne()&&!be?.visitor;if(N.hidden=!!(d||nn||be?.visitor),d||nn){P=[];let Xe=v?.moved||w;(Xe||z||L-A>32)&&(b(S/1e3,d?u:E,0,vt?368:Xe?764:1120,!0,(S-m)/1e3,d?{face:Qe,prop:U,ride:U==="ride"}:{ride:!0}),A=L,z=!1);return}let Ut=B&&(v?.moved||w),At=Ut?480:vt&&!qe?368:qe?634:Math.min(960,Math.max(720,Math.round(460*devicePixelRatio))),Ft=vt?67:33;if(z||Ut||W.width!==At||L-A>=Ft){let Xe=(S-m)/1e3,ze=j.sample(o,S/1e3,E-.69813,Xe,ie===0&&S<X,R);if(ze.pet=f?1:0,ae&&ze.action==="receive"&&ze.grip>.5&&Y!==ze.id&&(Y=ze.id,ae.receive()),ae&&vt&&!qe&&!_){ze.measure=!0,Ce&&!g&&document.body.dataset.signal&&(Ce=!1,ae.begin(S),X=-1,re=S+6200);let Ee=ae.time(S);Ee>=0&&Ee<4.2&&(ze.peek=Ee,ze.say="",Ee>.65&&Ee<3.5&&(ze.face="curious"))}!f&&ze.say&&xe!==ze.id&&S>=X&&Xe>2.2?(xe=ze.id,we(0,!1,ze.say),(ze.action==="chat"||ze.action==="hello")&&(ze.face="talk")):!f&&S>re&&R.phase!=="late"&&!pt&&ze.action==="walk"&&we(1+Q%3),pt&&X<0&&(G=R.message||Re(0),ie=0,X=1/0),P=b(S/1e3,E,S<X?ie:-1,At,!1,Xe,{roomClock:o,life:ze,...be?.roomOptions()}),A=L,z=!1}if(ae&&vt&&ae.time(S)<4.2){N.style.opacity="0";return}let gt=P[ie];if(!gt)return;if(S>=X){N.style.opacity="0",mt.removeAttribute("aria-description");return}let jn=G||Re(Q);N.textContent!==jn&&(N.textContent=jn,mt.setAttribute("aria-description",jn));let Kn=gt.front,mn=vt?gt.x:Math.max(.38,Math.min(.62,gt.x)),Ot=Kn?Math.min(.721,gt.y+gt.h*1.96+.025):Math.max(.24,gt.y-gt.h*.72-.024);N.classList.toggle("under",Kn),N.style.left=mn*100+"%",N.style.top=Ot*100+"%",N.style.setProperty("--tip","clamp(16px,calc(50% + "+(gt.x-mn)*100+"cqw),100% - 16px)"),N.style.setProperty("--speaker",De[ie]),N.style.opacity=Ut?"0":"1"}function Z(L,B){let ue=new Image;ue.decoding="async",ue.onload=()=>{c[L]=ue,ve()},ue.src=B}async function k(L){let B=await fetch("spin/turn"+L+".bin");if(!B.ok)throw Error("turn "+B.status);let ue=await B.blob(),le=new DataView(await ue.arrayBuffer());for(let pe=0;pe<le.byteLength;){let _e=le.getUint8(pe),Ue=le.getUint32(pe+1,!0);if(pe+=5,_e>143||!Ue||pe+Ue>le.byteLength)throw Error("turn data");Z(_e,URL.createObjectURL(ue.slice(pe,pe+Ue,"image/webp"))),pe+=Ue}}async function F(){for(let L of[[0,4],[2,6],[1,3],[5,7]])await Promise.allSettled(L.map(k))}function J(L,B){let ue=a(Math.round(B)),le=c[ue];for(let _e=1;!le&&_e<=72;_e++)le=c[a(ue-_e)]||c[a(ue+_e)];if(!le)return!1;if(h.get(L)===le)return!0;L.width<996&&(L.width=L.height=L===Yi?1100:1320);let pe=L.getContext("2d",{alpha:!1});return pe.imageSmoothingQuality="high",pe.drawImage(le,0,0,L.width,L.height),h.set(L,le),!0}let V=new Image;V.src="home.png";let oe=V.decode(),q=new WeakMap,$,ce,fe=!1,ye=!1;function Ie(L){if($=L,w=0,v=g=null,L==="blue"&&!fe){fe=!0;for(let B of[134,0,72])Z(B,"spin/f"+String(B).padStart(3,"0")+".webp");F()}L==="ice"&&!ye&&(ye=!0,oe.then(()=>uo(V)).then(B=>{ce=B,C()}).catch(B=>{console.error(B),ye=!1,$==="ice"&&Ie("blue")})),ve()}function Pe(L,B){let ue=L.parentElement,le=!!(v||g||w||_&&B!==0),pe=B*Math.PI/72,_e=!0;if($==="blue")q.delete(L),_e=J(L,B);else{h.delete(L);let Ue=ce;_e=!!Ue;let qe=L===n?be?.cap??-1:-1,Ye=be?.shells.color(L===n?be.visitor:0)??"ice",tt=$+"/"+B+"/"+le+"/"+qe+"/"+Ye;_e&&q.get(L)!==tt&&(Ue(L,pe,le,qe,Ye),q.set(L,tt))}return L.hidden=!_e,ue.classList.toggle("busy",!_e),L}let be=typeof bs=="function"?bs({detail:e,canvas:Yi,large:n,room:yt,stage:mt,reduced:pt,paint(){z=!0,ve()},tap:L=>Le(L,!0),hello:()=>we(0,!0),turn(L){E+=L,z=!0,ve()},snap(L,B,ue){if(ce){let pe=document.createElement("canvas");ce(pe,0,!0,-1,be.shells.color(L)),ue.getContext("2d").drawImage(pe,0,0,420,420)}else ue.getContext("2d").drawImage(n,0,0,420,420);if(!b)return;let le=B.getContext("2d");B.width=212,B.height=183,b(S/1e3,0,-1,212,!1,10,{roomClock:o,...be.roomOptions(L)}),le.drawImage(W,0,0,212,183),z=!0},face(L,B=!1){if(B&&!pt){g={t:performance.now(),from:x,diff:L-x,ms:890},ve();return}x=L,w=0,g=v=null,z=!0,ve()}}):null;function C(){Yc.forEach((L,B)=>L.setAttribute("aria-current",B===+!p)),mt.setAttribute("aria-label",d?"ピンクの猫。左右にドラッグして回転、タップであいさつ":p?"左右にドラッグして部屋を回転、キャラをタップでお話、余白をタップで端末へ":be?"左右にドラッグして回転、タップで端末を手に取る":"左右にドラッグして回転、タップで部屋へ"),mt.classList.toggle("open",p&&!_),(p||_)&&be?.shells.close(),be?.shells.enable(!p&&!_&&$==="ice"&&!!ce),t.hidden=!!_,t.title=d?"部屋に戻る":p?"ピンクの猫を拡大":"端末を拡大",t.setAttribute("aria-label",t.title),t.classList.toggle("exit-cat",d),mt.classList.toggle("studio",d),d&&mt.removeAttribute("aria-description"),ve()}function te(L){_||e.open||!p||(d=L,u=0,w=0,g=v=null,z=!0,m=-1e4,history.replaceState(null,"",L?"#cat":"#room"),C(),pt||yt.animate([{opacity:.2,scale:".965"},{opacity:1,scale:"1"}],{duration:275,easing:"ease-out"}))}function se(L){d&&te(!1),!(_||p===L)&&(ae&&(Ce=!1,ae.cancel()),p=L,w=0,g=v=null,history.replaceState(null,"",L?"#room":"#device"),_={t:performance.now(),angle:p?a(x+72)-72:-10},C())}Yc.forEach((L,B)=>L.onclick=ue=>{if(ue.preventDefault(),be?.active){be.exit(()=>se(!B));return}se(!B)}),window.addEventListener("hashchange",()=>{if(location.hash==="#cat"){p=!0,te(!0);return}if(location.hash==="#back"){d=!1,x=72,p=!1,_=null,C(),Be();return}e.open&&e.close(),se(location.hash==="#room")});function Ze(){if(!be||p)return se(!p);if(e.open||_)return;et(),ae?.cancel(),Ce=!1;let L=a(x+72)-72;x=L,w=0,g=v=null,be.open(L),L&&!pt?g={t:performance.now(),from:L,diff:-L,ms:890}:x=0,ve()}function Be(){p||_||e.open||(w=0,g=v=null,e.showModal(),bt(".turn").focus({preventScroll:!0}),ve())}t.onclick=()=>p?te(!d):be?Ze():Be(),bt(".close").onclick=()=>be?.active?be.exit():e.close(),e.onclose=()=>{be?.reset(),w=0,g=v=null,location.hash==="#back"&&history.replaceState(null,"","#device"),ve()};function et(){clearTimeout(l),f&&(f=!1,z=!0,ve())}for(let L of[mt,bt(".turn")])L.onpointerdown=B=>{if(!(be?.active||_||!B.isPrimary||B.button!==0)){if(L.setPointerCapture(B.pointerId),w=0,g=null,p&&!d&&!pt&&P[0]&&L===mt){let ue=mt.getBoundingClientRect(),le=P[0];Math.hypot(((B.clientX-ue.left)/ue.width-le.x)/le.r,((B.clientY-ue.top)/ue.height-le.y-le.h*.62)/le.h)<1.09&&(l=setTimeout(()=>{!v||v.moved||v.id!==B.pointerId||(v.held=!0,f=!0,Te(),we(0,!1,"ごろごろ…気持ちいいにゃん"))},410))}v={id:B.pointerId,x:B.clientX,y:B.clientY,last:B.clientX,t:B.timeStamp,angle:p?(d?u:E)*72/Math.PI:x,moved:!1},ve()}},L.onpointermove=B=>{if(!v||B.pointerId!==v.id||v.held)return;let ue=B.clientX-v.x;if(Math.hypot(ue,B.clientY-v.y)>6&&(v.moved=!0),!v.moved)return;let le=144/(Math.min(L.clientWidth,window.innerWidth)*.94);if(p){let pe=(v.angle+ue*le)*Math.PI/72;d?u=pe:E=pe,z=!0}else x=v.angle+ue*le;w=Math.max(-.25,Math.min(.25,.45*w+.55*(B.clientX-v.last)*le/Math.max(8,B.timeStamp-v.t))),v.last=B.clientX,v.t=B.timeStamp,ve()},L.onpointerup=B=>{if(!v||v.id!==B.pointerId)return;let ue=v;if(v=null,et(),!ue.held){if(!ue.moved&&L===mt){if(d){Te();return}if(p&&Le(B))return;Ze();return}(pt||B.timeStamp-ue.t>85)&&(w=0),ve()}},L.onlostpointercapture=L.onpointercancel=()=>{et(),v=null,ve()},L.onkeydown=B=>{if(!be?.active){if(p&&!_){if(B.key==="ArrowLeft"||B.key==="ArrowRight"){B.preventDefault();let ue=B.key==="ArrowLeft"?-.19:.19;g=null,d?u+=ue:E+=ue,z=!0,w=0,ve()}else d&&B.key==="Escape"?te(!1):!d&&/^[1-4]$/.test(B.key)&&we(+B.key-1,!0);return}!p&&!_&&["ArrowLeft","ArrowRight"].includes(B.key)&&(B.preventDefault(),g=null,x+=B.key==="ArrowLeft"?-3:3,w=0,ve())}};mt.onclick=L=>{L.detail===0&&(d?Te():Ze())};function Se(L){H=0;let B=Math.min(42,Math.max(0,L-y));if(y=L,f&&(m=Math.max(m,S-590)),I&&!pt){let pe=Math.min(400,L-I);S+=pe;let _e=S-m;b&&!d&&!Ne()&&(o+=.001*pe*(1-s(_e/170)+s((_e-1420)/510)))}if(I=L,p&&!_){if(!v&&w){let pe=w*B*Math.PI/72;d?u+=pe:E+=pe,w*=Math.exp(-B*.0064),Math.abs(w)<.001&&(w=0)}He(L,!0),(w||g||!pt)&&ve();return}let ue=0,le=0;if(_){let pe=pt?1:i((L-_.t)/(p?1090:930)),_e=p?pe:1-pe;if(le=s(_e/.48),x=_.angle*(1-le),ue=s((_e-.38)/.62),pe===1&&(_=null,C(),p)){He(L,!0);return}}else if(g){let pe=pt?1:i((L-g.t)/(g.ms??200+Math.abs(g.diff)*5.8));x=g.from+g.diff*s(pe),pe===1&&(g=null)}else!v&&!pt&&(x=a(x+w*B),w*=Math.exp(-B*.0054),Math.abs(w)<.001&&(w=0),e.open||(T+=B*.001));if(e.open){let pe=Pe(n,x);He(L,!1,pe)}else{let pe=Pe(Yi,x),_e=(13+1.25*Math.sin(T*1.3))*(1-le),Ue=1.12/3,qe=1+ue*(1/(.95*736/852*Ue)-1),Ye=.206/3,tt=.008*Math.sin(T*1.62)*(1-le),at=tt-Ye*qe*ue+.025*ue/.95,We=s((ue-.64)/.355);pe.style.transform="translate(-50%,"+100*at+"%) rotate("+_e+"deg) scale("+qe+")",pe.style.opacity=1-We,r&&r($,x,_e,tt,1-s(ue*3),L),(!r||document.body.dataset.finish==="f")&&(xa.style.opacity=(1-s(ue*3))*(.9+.1*Math.sin(T*1.62)),xa.style.transform="scaleX("+(1-.37*Math.abs(Math.sin(x*Math.PI/72)))+")"),He(L,!1,pe,_e,qe,tt,ue),ae?.frame(S,_e,tt,Yi.hidden?0:1-s(ue*3),P,L,x)}(_||g||w||!pt)&&ve()}Ie("ice"),C(),location.hash==="#back"&&Be(),be&&location.hash==="#play"&&requestAnimationFrame(Ze)}Bc();Xc();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
