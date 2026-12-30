function nr(l,t,e=!1){let n=[],i=Math.PI;function s(f,d){n.push([f-l/2,d-t/2])}function r(f,d,u,p){for(let m=0;m<=p;m++){let g=d+(u-d)*m/p;s(f+a*Math.cos(g),a+a*Math.sin(g))}}function o(f,d,u,p){let m=Math.max(1,Math.ceil(Math.hypot(f-u,d-p)/4));for(let g=1;g<m;g++)s(f+(u-f)*g/m,d+(p-d)*g/m)}let h=l/2,a=Math.min(t/2,l*.32);function c(f){let d=f?t:0,u=f?-1:1,p=(_,y)=>s(f?l-_:_,d-u*y);if(!e){if(f){o(l-a,t,a,t);return}let _=Math.min(27,(l-2*a)*.45);o(a,0,h-_,0);for(let y=0;y<=48;y++){let x=y/24-1;p(h+_*x,7.9*(1+Math.cos(i*x)))}o(h+_,0,l-a,0);return}let m=Math.max(3,2*Math.round(((l-2*a)/35-1)/2)+1),g=(l-2*a)/(2*m);for(let _=1;_<2*m;_++){let y=_%2===1,x=a+g*_,w=y?!f&&_===m?21:11:0,C=y?0:!f&&_===m+1?21:11,T=y?0:!f&&_===m-1?21:11,M=.33;for(let S=0;S<=9;S++){let v=S/9;p(x+M*g*(2*v-1),w+M*((C-w)*(1-v)**2+(T-w)*v*v))}}}return r(a,i/2,1.5*i,64),c(!1),r(l-a,-i/2,i/2,64),c(!0),n}var{sin:De,cos:Gn,PI:pn,exp:co,min:Ye,max:Ze,round:Tn}=Math,ir=26,Wn={ice:[122,187,235],berry:[252,127,184],iris:[167,144,246],peach:[255,142,93]};var we=l=>co(-l*l);function ui(l,t,e,n,i){let s=l[0],r=l[1],o=t[0]-s,h=t[1]-r,a=e[0]-s,c=e[1]-r,f=o*c-a*h;if(f<1e-5)return;let d=Math.ceil(Ye(s,t[0],e[0])),u=Ze(s,t[0],e[0]),p=Math.ceil(Ye(r,t[1],e[1])),m=Ze(r,t[1],e[1]);for(let g=p;g<=m;g++)for(let _=d;_<=u;_++){let y=((_-s)*c-(g-r)*a)/f,x=(o*(g-r)-h*(_-s))/f;if(y<-1e-5||x<-1e-5||y+x>1.00001)continue;let w=4*(_+g*i);for(let C=0;C<3;C++)n[w+C]=l[C+2]*(1-y-x)+t[C+2]*y+e[C+2]*x;n[w+3]=255}}function lo(l,t,e,n,i){let s=nr(t,e,n),r=s.length,o=Ye(3,Ze(2,devicePixelRatio)),h=Tn((t+ir*2)*o),a=Tn((e+ir*2)*o);l.width!==h&&(l.width=h),l.height!==a&&(l.height=a);let c=l.getContext("2d"),f=c.createImageData(l.width,l.height),d=s.map(([T,M],S)=>{let[v,I]=s[(S+1)%r],E=Math.hypot(v-T,I-M);return[(I-M)/E,(T-v)/E]}),u=s.map(([T,M],S)=>{let[v,I]=d[(S+r-1)%r],[E,z]=d[S],A=Math.hypot(v+E,I+z);return{x:T,y:M,nx:(v+E)/A,ny:(I+z)/A}}),p=[];function m(T,M,S){p.push({z:M,ct:Gn(S),st:De(S),vertices:u.map(({x:v,y:I,nx:E,ny:z})=>({x:v-E*T,y:I-z*T,nx:E,ny:z,p:[0,0,0,0,0]}))})}if(i)for(let T=-6;T<=6;T++)m(0,T*2,pn/2);else{for(let M=0;M<=6;M++){let S=M*pn/12;m(2.45*(1-De(S)),-12+2.45*(1-Gn(S)),pn-S)}for(let M=1;M<12;M++)m(0,(12-2.45)*(M/6-1),pn/2);for(let M=6;M>=0;M--){let S=M*pn/12;m(2.45*(1-De(S)),12-2.45*(1-Gn(S)),S)}}let g=new Path2D;s.forEach(([T,M])=>g.lineTo(T,M)),g.closePath();let _=l.width/2,y=l.height/2,x=u.map(({nx:T,ny:M})=>Math.atan2(M,T)*180/pn),w=new Float32Array(r);function C(T,M,S,v,I,E,z,A){let D=f.data;D.fill(0);let $=(Math.atan2(-E,-I)-Math.atan2(.2912,.2382))*180/pn;for(let K=0;K<r;K++)w[K]=(x[K]-$+720)%360;for(let K=0;K<p.length;K++){let{z:J,vertices:Q}=p[K],et=360*((i?0:25)+K*(i?2:1));for(let ht=0;ht<r;ht++){let{x:mt,y:Tt,p:vt}=Q[ht];vt[0]=_+(T*mt+S*Tt+I*J)*o,vt[1]=y+(M*mt+v*Tt+E*J)*o;let wt=w[ht],Lt=wt|0,xt=wt-Lt,Jt=4*(et+Lt),dt=4*(et+(Lt+1)%360),Ft=A[Jt]*(1-xt)+A[dt]*xt,Xt=A[Jt+2]*(1-xt)+A[dt+2]*xt,$t=Ye(.85,Ze(0,Xt-Ft)/115);for(let Et=0;Et<3;Et++){let Dt=A[Jt+Et]*(1-xt)+A[dt+Et]*xt;vt[Et+2]=Dt+7+$t*(z[Et]-Wn.ice[Et])}}}for(let K of[!0,!1])for(let J=1;J<p.length;J++){let Q=p[J-1].vertices,et=p[J].vertices;for(let ht=0;ht<r;ht++){let mt=(ht+1)%r,Tt=Q[ht].p,vt=Q[mt].p,wt=et[ht].p,Lt=et[mt].p;ui(Tt,K?wt:vt,K?vt:wt,D,l.width),ui(wt,K?Lt:vt,K?vt:Lt,D,l.width)}}c.putImageData(f,0,0),c.save(),c.setTransform(T*o,M*o,S*o,v*o,_+I*o*12,y+E*o*12),c.globalCompositeOperation="destination-over";let Y=c.createLinearGradient(-t*.47,-e*.26,t*.46,e*.32),it=z.map((K,J)=>Tn([222,230,241][J]+.075*(K-Wn.ice[J])));Y.addColorStop(0,"rgba(242,245,249,.78)"),Y.addColorStop(.61,"rgba("+it+",.82)"),Y.addColorStop(1,"rgba(223,230,240,.76)"),c.fillStyle=Y,c.fill(g),c.restore()}return function(M,S,v,I,E,z,A,D,$){if($)return C(M,S,v,I,E,z,A,$);let Y=f.data;Y.fill(0);let it;for(let{z:Q,ct:et,st:ht,vertices:mt}of p){let Tt=i?0:we((Q-6.4)/1.4)+we((Q+8)/1.3);for(let{x:vt,y:wt,nx:Lt,ny:xt,p:Jt}of mt){Jt[0]=_+(M*vt+v*wt+E*Q)*o,Jt[1]=y+(S*vt+I*wt+z*Q)*o;let dt=(M*Lt+v*xt)*ht+E*et,Ft=(S*Lt+I*xt)*ht+z*et,Xt=4*(Tn(255.5+253*dt)+512*Tn(255.5+253*Ft)),$t=D?D[Xt+1]/255:.62,Et=vt/t+.5+E*.28+Q*.0018,Dt=we((Et-.12)/.031)+we((Et-.72)/.062)+we((Et-.89)/.014),re=we((.73*dt-.68*Ft-.27)/.05)+we((dt+.55*Ft+.92)/.046),ae=Ye(1,.77*Tt+.51*Dt+.85*re+Ze(0,$t-.66)*2.8+.81*we((et-.96)/.033)),zt=i?.97-.24*De(Et*19+xt*3)+.11*Q/12:.87-.28*De(Et*19+xt*3)+.39*we((Q+4)/3),St=Ze(0,.56-$t)*.94+(i?.26*we((Q-12)/.6)+.18*we((Q+12)/.6):.19*we((Q+10.9)/.52)+.07*we((Q-8)/1.5));for(let fe=0;fe<3;fe++)Jt[fe+2]=255-(1-ae)*((255-A[fe])*zt+205*St)}if(it)for(let vt=0;vt<r;vt++){let wt=(vt+1)%r;ui(it[vt].p,it[wt].p,mt[vt].p,Y,l.width),ui(mt[vt].p,it[wt].p,mt[wt].p,Y,l.width)}it=mt}c.putImageData(f,0,0),c.save(),c.setTransform(M*o,S*o,v*o,I*o,_+E*o*12,y+z*o*12),c.globalCompositeOperation="destination-over";let K=t*(E+.18),J=c.createLinearGradient(-t*.55+K,-e*.42,t*.53+K,e*.7);for(let[Q,et]of[[0,.86],[.22,.32],[.23,.6],[.36,.62],[.38,.28],[.79,.23],[1,.8]])J.addColorStop(Q,"rgba(255,255,255,"+et+")");if(c.fillStyle=J,c.fill(g),i&&(c.strokeStyle="rgba("+A+",.88)",c.lineWidth=.85,c.stroke(g)),c.clip(g),c.translate(-E*16,-z*16),i){let Q=c.createLinearGradient(-t*.5+K,-e*.28,t*.5+K,e*.18),et=A.map((ht,mt)=>Tn(ht*[.16,.34,.56][mt]));Q.addColorStop(0,"rgb("+et+")"),Q.addColorStop(.45,"rgba("+et+",.76)"),Q.addColorStop(.79,"rgba("+A+",.73)"),Q.addColorStop(1,"rgba("+A+",.18)"),c.strokeStyle=Q,c.lineWidth=1.55,c.stroke(g)}else c.strokeStyle="rgba("+A+",.47)",c.lineWidth=2.2,c.stroke(g),c.translate(E*4,z*4),c.strokeStyle="#ffffffee",c.lineWidth=1.2,c.stroke(g);c.restore()}}function sr(l,t){let e=document.createElement("canvas");e.ariaHidden="true";let n=0,i=!1,s=0,r=0,o,h,a=0,c=-1e3,f=!1,d=0,u=0,p=0,m=0,g=0,_,y,x={light:"studio",shape:"normal",ink:"print",edge:"auto",cut:"laser"},w=!1,C=!1,T="ice",M=[];function S(){let D=x.cut==="laser";C=x.shape==="burst"||x.shape==="auto"&&l.dataset.priority==="important";let $=l.querySelector(".label").textContent,Y=document.body.dataset.signal;if(T=x.edge==="auto"?C?"peach":Y==="letter"?"berry":Y==="plan"?"ice":/タスク|イベント/.test($)?"iris":"ice":x.edge,l.dataset.burst=C,l.dataset.ink=x.ink,l.style.setProperty("--dye-plate",Wn[T]),s&&r){o=lo(e,s,r,C,D),M=[...l.querySelectorAll(":scope>span")];for(let it of M)it.style.transformOrigin=s/2-it.offsetLeft+"px "+(r/2-it.offsetTop)+"px";c=-1e3,v()}}function v(){!a&&i&&!document.hidden&&o&&(a=requestAnimationFrame(I))}function I(D){if(a=0,!i||document.hidden||!o)return;if(D-c<(f||Math.abs(m)>.01?15:32)&&!t){v();return}let $=Ye(2.2,(D-c)/16.67);c=D;let Y=t||w?0:D*.001;for(let Ft=0;Ft<3;Ft++)m+=((Number(f)-p)*.094-m*.41)*$/3,p+=m*$/3;g*=Math.pow(.91,$),f||(n*=Math.pow(.8,$));let it=De(Y*1.06),K=.285+.027*it-p*u*.16,J=-.218+.044*De(Y*.89)+g+p*d*.16+n,Q=Gn(J),et=0,ht=De(J)*De(K),mt=Gn(K),Tt=De(J)*mt,vt=-De(K),wt=x.ink==="inside",Lt=wt?2:12,xt=x.light==="studio"?y:null;o(Q,et,ht,mt,Tt,vt,Wn[T],h,xt);let Jt="matrix("+[Q,et,ht,mt,Tt*Lt,vt*Lt].join(",")+")";for(let Ft of M)Ft.style.transform=Jt;let dt=1+.18*it-.52*p;l.style.transform="translate(-1px,"+(-2.6*it+p*3)+"px) rotate("+(-1.45+.35*De(Y*1.06+.5))+"deg)",e.style.filter=xt?"drop-shadow(1px "+2*dt+"px 2px #3b547818) drop-shadow("+4*dt+"px "+11*dt+"px "+9*dt+"px #28375626)":"drop-shadow(1px "+3*dt+"px 2.4px rgba("+Wn[T]+",.35)) drop-shadow("+4*dt+"px "+10*dt+"px "+7*dt+"px #253c5a3a)",!t&&(!w||f||Math.abs(m)+Math.abs(p)+Math.abs(n)>1e-4)&&v()}let E=new Image;E.onload=()=>{let D=document.createElement("canvas");D.width=D.height=512;let $=D.getContext("2d");$.drawImage(E,0,0),h=$.getImageData(0,0,512,512).data,v()},E.src="plate-probe.webp";let z=new Image;z.onload=()=>{let D=document.createElement("canvas");D.width=360,D.height=50;let $=D.getContext("2d");$.drawImage(z,0,0),y=$.getImageData(0,0,360,50).data,v()},z.src="plate-optics.png",new ResizeObserver(([D])=>{let $=D.borderBoxSize?.[0]?.inlineSize??l.offsetWidth,Y=D.borderBoxSize?.[0]?.blockSize??l.offsetHeight;!$||!Y||(e.parentNode||(l.prepend(e),l.classList.add("etched")),s=$,r=Y,S())}).observe(l),new MutationObserver(S).observe(document.body,{attributes:!0,attributeFilter:["data-signal"]}),new MutationObserver(S).observe(l.querySelector(".label"),{subtree:!0,childList:!0,characterData:!0}),new MutationObserver(S).observe(l,{attributes:!0,attributeFilter:["data-priority"]}),new IntersectionObserver(([D])=>{i=D.isIntersecting,i&&v()}).observe(l),document.addEventListener("visibilitychange",v);function A(D){let $=l.getBoundingClientRect();d=Ye(1,Ze(-1,2*(D.clientX-$.left)/$.width-1)),u=Ye(1,Ze(-1,2*(D.clientY-$.top)/$.height-1))}l.addEventListener("pointerdown",D=>{!D.isPrimary||t||(f=!0,v(),A(D))});for(let D of["pointerup","pointercancel","blur"])window.addEventListener(D,()=>{f=!1});return{spin(D){_!=null&&i&&!t&&!w&&(g=Ze(-.134,Ye(.134,g+((D-_+216)%144-72)*.006))),_=D}}}function rr(l,t,e,n){let i=document.body,s=document.querySelector(".bubble"),r=sr(s,n),o=document.createElement("span");o.className="transmitter",o.ariaHidden="true",o.innerHTML="<i></i>",l.append(o);let h=document.createElement("span");h.className="knock",h.hidden=!0,h.ariaHidden="true",t.append(h);let a=document.createElement("span");a.className="signal-status",a.role="status",s.after(a);let c="",f="",d=-1e6,u=-1e6;function p(_){c=_,i.dataset.signal=c,a.textContent=c==="letter"?"手紙の着信":c==="plan"?"予定の通知":""}function m(_){c!==_&&(p(_),d=-1e6,u=performance.now(),n||e())}function g(){p(""),d=-1e6}return p(""),s.addEventListener("click",g),document.querySelector("#family nav button").addEventListener("click",g),{sync(_){let x=["soon","today","tomorrow"].includes(_.kind)?_.key.split("/").slice(1).join("/"):"";x&&f!==x&&c!=="letter"&&p("plan"),!x&&f&&c==="plan"&&g(),f=x},receive(){c!=="letter"&&m("letter")},begin(_){d=_},cancel(){d=-1e6},time(_){return(_-d)/1e3},frame(_,y,x,w,C,T,M){r.spin(M);let S=(_-d)/1e3,v=Math.max(0,1-Math.abs(S-1.72)/.18,1-Math.abs(S-2.2)/.18),E=Math.max(0,1-(T-u)/900)*.65*Math.sin((T-u)*.048)+v*.5*Math.sin(42*S);l.style.setProperty("--jolt",n?"0px":E.toFixed(2)+"px"),o.style.transform="translate(-50%,"+x*100+"%) rotate("+y+"deg)",o.style.opacity=w;let z=C?.contact,A=!!z&&S>1.65&&S<2.58&&v>.01;h.hidden=!A,A&&(h.style.left=z.x*100+"%",h.style.top=z.y*100+"%",h.style.opacity=v,h.style.scale=1.6-v),t.style.setProperty("--lcd",Math.min(1,Math.max(.1,((C?.light??.8)-.49)*2.4)).toFixed(2)),t.style.setProperty("--pulse",String(v))}}}function or(l,t){let n=document.createElement("canvas"),i=document.body.dataset;n.width=n.height=100,n.setAttribute("aria-hidden","true"),l.append(n);let s=document.createElement("canvas");s.width=s.height=100,s.className="backing",s.setAttribute("aria-hidden","true"),l.append(s);let r=s.getContext("2d"),o=n.getContext("2d",{willReadFrequently:!0}),h="",a=-1e5;return(c,f,d,u,p,m)=>{if(i.finish==="f")return;let g=i.cast==="still",_=f*Math.PI/72,y=c+"/"+Math.round(f*2),x=!t.hidden;if(x&&y!==h&&m-a>24){o.fillStyle="white",o.fillRect(0,0,100,100),o.drawImage(t,0,0,100,100);let M=o.getImageData(0,0,100,100),S=M.data;if(document.body.classList.contains("product")){let v=0,I=0,E=0;for(let A=0;A<400*30;A+=4)S[A]>175&&S[A]-S[A+1]>36&&S[A+2]>140&&(v+=A/4%100,I+=Math.floor(A/4/100),E++);let z=l.parentElement.querySelector(".transmitter");z&&(z.hidden=E<3,z.style.setProperty("--ax",v/(E||1)+.5+"%"),z.style.setProperty("--ay",I/(E||1)+.5+"%"),l.style.setProperty("--ax",v/(E||1)+.5+"%"),l.style.setProperty("--ay",I/(E||1)+.5+"%"))}for(let v=0;v<100;v++){let I=v*100*4,E=100,z=-1;for(let A=0;A<100;A++){let D=I+4*A;Math.min(S[D],S[D+1],S[D+2])<225&&(E=Math.min(E,A),z=A)}for(let A=0;A<100;A++){let D=I+4*A,$=Math.min(A-E,z-A);S[D]=48,S[D+1]=65,S[D+2]=90,S[D+3]=$<0?0:$<4?190:242}}o.putImageData(M,0,0);for(let v=0;v<S.length;v+=4)S[v]=S[v+1]=S[v+2]=255,S[v+3]&&(S[v+3]=S[v+3]===190?155:245);r.putImageData(M,0,0),h=y,a=m}let w=g||!x||!h;l.classList.toggle("posed",w);let C=g?0:u*100;i.resin&&(l.style.setProperty("--penumbra",(3.6-C*.42).toFixed(2)+"cqw"),l.style.setProperty("--cast-alpha",(.26+C*.032).toFixed(3))),l.style.opacity=p,s.hidden=!x,s.style.transform=g?"rotate("+(d-13)+"deg) translateY("+100*u+"%)":"none",l.style.transform="translate(-50%,"+C*1.32+"%) rotate("+(g?13:d)+"deg)";let T=g?1:.56+.44*Math.abs(Math.cos(_));l.style.getPropertyValue("--span")!==T.toFixed(3)&&l.style.setProperty("--span",T.toFixed(3)),l.style.setProperty("--glint",(g?0:Math.sin(_)*22).toFixed(2)+"deg")}}var{abs:Zl,sin:$e,cos:dr,atan2:rs,PI:wn}=Math,os=l=>Math.max(0,Math.min(1,l)),mn=l=>(l=os(l),l*l*(3-2*l)),di=(l,t,e)=>l+rs($e(t-l),dr(t-l))*e;function fr(l,t){return l?.confirmed===!0&&l?.joined===!0&&l.vehicle==="model3"&&Number.isFinite(l.start)&&Number.isFinite(l.end)&&l.start<=t&&t<l.end}var pr=864e5,ar=["morning","noon","dusk","night","late"],ho=[7,13,17,21,1],uo=l=>l<5||l>=23?"late":l<10?"morning":l<16?"noon":l<19?"dusk":"night";function fo(l){if(!Number.isFinite(l))return NaN;let t=Math.floor(l/1e4),e=Math.floor(l/100)%100,n=l%100,i=Date.UTC(t,e-1,n),s=new Date(i);return s.getUTCMonth()===e-1&&s.getUTCDate()===n?i/pr:NaN}function mi(l,t=[],e="auto",n=null){let i=new Date(l+324e5),s=Math.floor(i.getTime()/pr),r=S=>fo(S.due),o=t.find(S=>!S.type&&S.joined&&r(S)>=s),h=e==="plan"&&o,a=h?r(o):s,c=h?9:ar.includes(e)?ho[ar.indexOf(e)]:i.getUTCHours(),f=uo(c),u=e==="auto"&&n?.joined===!0&&n?.confirmed===!0&&Number.isFinite(n.start)&&Number.isFinite(n.end)&&n.end>n.start?(n.start-l)/6e4:1/0,p=t.find(S=>S.type===2&&r(S)>=a&&r(S)<=a+1),m=o?r(o)-a:1/0,g=t.find(S=>S.type===1&&S.active&&(r(S)>=a||!Number.isFinite(r(S)))),_=u>0&&u<=90,y=_?"soon":m===0?"today":p?"task":m===1?"tomorrow":m<=6?"later":g?"interest":"quiet",x=y==="task"?p:y==="interest"?g:y==="soon"||y==="quiet"?null:o,w=x?.place&&x.name.includes(x.place)?x.place:x?.name,C=w&&Array.from(w).length<=15?w:y==="task"?"タスク":y==="interest"?"あのイベント":"家族の予定",T=!!x?.pending,M={soon:"もうすぐ出発の時間にゃ！",today:T?"今日の"+C+"、どうなったかにゃ？":"今日は"+C+"にゃ！",tomorrow:T?"明日の"+C+"、決まるかにゃ？":"明日は"+C+"にゃ！",task:p?.pending?"仮の期限、確認するにゃ":(p&&r(p)===a?"今日":"明日")+"が期限のタスクがあるにゃ",later:C+"、楽しみにゃん",interest:C+"、気になるにゃ"}[y];return{phase:f,kind:y,pending:T,message:M,canSample:!!o,preview:e,days:m,near:_,key:[f,y,T,C,a,e].join("/")}}var fi=[.92,1.27],cr=[.31,-1.04],po=[1.64,1.78],lr=[-.31,.76],mo=[-.28,-1.33],pi=[.22,1.91],as=[1.44,.47],cs=[.34,.28],hr={hello:[fi,2,1,null],stretch:[fi,3.6,.7,null],snooze:[lr,10,12,null],read:[lr,5.4,3,.86],tea:[pi,4.6,1.7,null],stars:[mo,3.4,2,2.68],receive:[cr,2.35,.4,2.75],deliver:[po,2.44,.35,.78],check:[cr,3,1,2.75],chat:[pi,3.3,.8,null],play:[cs,4.2,1,null],groom:[as,3.4,1,.37],friend:[pi,2.35,1,-1.32],listen:[as,2,1.2,.38],eager:[fi,3.4,.5,null],wander:[cs,1.5,1.8,null]},go={morning:{stretch:6,tea:6,play:3,groom:4,friend:2,read:1,stars:2},noon:{play:7,friend:5,tea:2,read:4,groom:3,wander:4,listen:2},dusk:{tea:5,stars:6,read:4,friend:3,play:3,groom:2},night:{read:7,stars:7,tea:4,groom:3,snooze:2,listen:1},late:{snooze:14,stretch:1,groom:3,stars:2,read:1}},ur={morning:"stretch",noon:"play",dusk:"tea",night:"read",late:"snooze"},ss={hello:["おかえりにゃ！","待ってたにゃん"],stretch:["ふわぁ…おはようにゃ","ん〜っ、のびのびにゃ"],snooze:["すぅ…","むにゃ、むにゃ…"],read:["もうひとページだけにゃ","ここまで読んだにゃ"],stars:["あの星、見えるかにゃ？","きらきらしてるにゃ…"],tea:["ふうふう…","ひとやすみするにゃ"],play:["あっ、ひかってるにゃ！","つかまえたにゃ！"],groom:["おてて、きれいにするにゃ"],friend:["ねえねえ、ちょっといいかにゃ？"],listen:["ん？　何か聞こえたにゃ"],wander:["こっちも見てくるにゃ"],receive:["お手紙、運ぶにゃ！"],deliver:["ポストに入ったにゃ！"],check:["お返事、来てるかにゃ？"],chat:["今日は何しようかにゃ？"],eager:["そわそわするにゃ…"]};function gi(l=Math.random){let t,e=[],n=[],i,s,r=-99,o=-99,h=-99,a=0,c=0,f=-100,d=0,u=null,p=0,m=!1,g=T=>T[Math.floor(l()*T.length)];function _(T,M){if(e.length)return e.shift();let{phase:S,kind:v}=T,I=v==="today"||v==="soon",E=I?19:v==="tomorrow"||v==="task"?32:55;if(v!=="quiet"&&(S!=="late"||T.near)&&M-r>E)return r=M,I?(e.push(T.pending?"check":"chat"),"eager"):v==="task"||v==="tomorrow"?(e.push("deliver","chat"),"receive"):"chat";let z={...go[S]};S!=="late"&&M-o>38&&(z.receive=M-o>72?17:6),T.pending&&S!=="late"&&(z.check=3),!I&&S!=="late"&&(z.hello=2),I&&S!=="late"&&(z.eager=5);let A=Object.entries(z).filter(([Y])=>!n.slice(-2).includes(Y)),D=l()*A.reduce((Y,[,it])=>Y+it,0),$=A.find(([,Y])=>(D-=Y)<=0)?.[0]||"wander";return $==="receive"&&e.push("deliver"),$}function y(T,M,S,v=!1){let[I,E,z,A]=hr[T];T==="wander"&&(I=g([cs,fi,as,pi]));let D=v?I:t.to,$=I[0]-D[0],Y=I[1]-D[1],it=Math.hypot($,Y),K=(S.phase==="late"?.67:S.near||S.kind==="today"?1.52:1.1)*(.89+.22*l()),J=it>.04?.36+it/K:0,Q=E+l()*z,et=M+J,ht=g(ss[T]);["eager","chat","check"].includes(T)&&S.message&&(ht=S.message),T==="stretch"&&S.phase!=="morning"&&(ht=ss.stretch[1]),T==="receive"&&(o=M),(T==="eager"||T==="chat")&&(r=M),T==="deliver"&&(h=et+1.38),T==="hello"&&(ht=m?"おかえりにゃ！":g(["ここにいるにゃん","こっち見てにゃ！"]),m=!1),T==="check"&&S.pending&&(ht="お返事、来てるかにゃ？"),T==="chat"&&S.kind==="today"&&!S.pending&&(ht="そろそろ準備するにゃ！");let mt=v?A:t.yaw;t={id:++p,name:T,from:D,to:I,yaw:A,fromYaw:mt,heading:rs($,Y),d:it,walk:J,wait:Q,start:M,arrive:et,end:et+Q,pace:K,say:ht,vocal:v||!n.length||["chat","eager","deliver","friend","check"].includes(T)||l()<.44,sign:l()<.5?-1:1},n=[...n.slice(-3),T]}function x(T,M,S,v,I,E){let z=E.key!==i;if(!t||z){let V=!t||E.preview!==t.preview;if(e=[],u=null,r=-99,V){h=o=-99,n=[];let q=E.kind==="soon"||E.kind==="today"&&E.preview==="auto"&&E.phase!=="late"||E.preview==="plan",nt=q?"eager":ur[E.phase];q&&(r=T,e.push(E.pending?"check":"chat")),y(nt,T,E,!0)}else t.name==="receive"&&e.push("deliver"),E.phase!=="late"&&E.kind!=="quiet"&&s===E.phase&&t.name!=="receive"&&t.name!=="deliver"&&(E.kind==="soon"||E.kind==="today"?e.push("eager"):e.push("check")),t.name!=="deliver"&&t.name!=="receive"&&(T<t.arrive?t.wait=.7:t.wait=Math.min(t.wait,T-t.arrive+.7),t.end=t.arrive+t.wait,t.vocal=!1),s!==E.phase&&!E.near&&e.push(ur[E.phase]);s=E.phase,i=E.key}if(T>=t.end){let V;t.name==="receive"?(V="deliver",e[0]===V&&e.shift()):u?(V=u,u=null,e=[],V==="receive"&&e.push("deliver")):V=_(E,T),y(V,T,E)}t.preview=E.preview;let A=t,D=T-A.arrive,$=T-A.start,Y=D<0,it=A.walk?os($/A.walk):1,K=it<.15?it*it/.255:it>.85?1-(1-it)**2/.255:(it-.075)/.85,J=Math.min(1,it/.15,(1-it)/.15),Q=A.from[0]+(A.to[0]-A.from[0])*K,et=A.from[1]+(A.to[1]-A.from[1])*K,ht=-S-.12,mt=A.fromYaw??ht,Tt=A.yaw??ht,vt=A.walk?di(A.heading,Tt,mn((D+.24)/.63)):Tt,wt=di(mt,vt,mn($/.48)),Lt=(1-mn((v-1.45)/.63))*mn(v/.23),xt=(V,q)=>mn((D-V)/q),Jt=xt(.06,.49)*(1-xt(A.wait-.6,.6)),dt=Y?"walk":A.name,Ft=V=>dt===V?Jt:0,Xt=V=>dt===V?xt(.22,.42)*(1-xt(A.wait-.64,.45)):0,$t="neutral",Et=A.name==="deliver"?"letter":"none",Dt=+(Et==="letter"),re=0,ae=0,zt=Xt("read"),St=Xt("tea"),fe=Ft("snooze")*(1-Lt),R=Ft("eager"),W=Ft("stretch")*Math.sin(wn*os((D-.22)/(A.wait-.46))),rt=St*(xt(1.14,.82)-xt(2.7,.6));dt==="receive"?(Et="letter",Dt=xt(.57,.57),re=$e(wn*xt(.22,1.04)),$t=D<.88?"surprise":"happy"):dt==="deliver"?(re=xt(.15,.55)-xt(1.22,.48),ae=xt(.68,.68),Dt=1-xt(1.32,.4),$t=D<1.3?"neutral":"happy"):zt||St?(Et=zt?"book":"cup",Dt=zt||St,$t=zt?D>3.5&&["night","late"].includes(E.phase)?"sleepy":"curious":rt>.65?"happy":"neutral"):dt==="snooze"||dt==="stretch"?$t=dt==="stretch"&&D>2?"happy":"sleepy":["play","stars","listen","check","groom"].includes(dt)?$t=dt==="play"&&D>2.9?"happy":"curious":dt==="eager"&&($t=D<.66?"surprise":"happy"),dt==="snooze"&&v>=1.35&&v<2.1&&($t="neutral"),v<1.35?$t=d>1&&v<.35?"surprise":"happy":I&&!Y&&["hello","chat","friend","listen"].includes(dt)&&($t="talk"),dt==="deliver"||dt==="receive"||(wt=di(wt,ht,Lt));let At=V=>Math.max(-.94,Math.min(.94,rs($e(V-wt),dr(V-wt)))),b=Y?At(A.heading)*(1-mn($/.45))+At(Tt)*mn((D+.48)/.48):0;a||(a=M+1.5+l()*2),M>=a&&(c=M+.09+.07*l(),a=M+(l()<.15?.29:1.95+l()*3.3));let N=Ft("play"),O=N*$e(wn*xt(2.24,.75)),U=$e(D*2.15)*.62,F=di(b+.24*Ft("listen")*A.sign+N*U+.18*zt*$e(D*2.76)+.34*R*$e(5*D),At(ht),Lt),G=$e(wn*xt(1,.51))*.21*R+.37*O+R*$e(wn*xt(1.87,.47))*.25,k=dt==="deliver"?1.35:dt==="play"&&A.say===ss.play[1]?2.87:.18,H=A.vocal&&D>=k&&D<k+(dt==="snooze"?2.45:3.45)?A.say:"";return{id:A.id,x:Q,z:et,yaw:wt,action:dt,face:$t,prop:Et,grip:Dt,offer:re,release:ae,read:zt,speed:J,headTurn:F,nap:fe,stretch:W,tea:St,sip:rt,play:N,swat:O,hop:G,eager:R,rest:D,track:U,stars:Ft("stars"),groom:Ft("groom"),friend:Ft("friend"),check:Ft("check"),blink:M<c,extra:d>1?Lt:0,say:H,postTime:T-h,phase:E.phase,stride:K*Math.ceil(A.d/.39)*wn,focus:Lt}}function w(T,M){return d=T-f<3?d+1:1,f=T,d>=3?"ふふっ、くすぐったいにゃ！":d===2?"もっとなでてほしいにゃん":t?.name==="snooze"?"んにゅ…？　おはようにゃ":M.message||g(["呼んだかにゃ？","こっちにいるにゃ！","なでてくれたにゃん"])}function C(T,M){!hr[T]||!t||T==="receive"&&(t.name==="receive"||t.name==="deliver")||(u=T,["deliver","receive"].includes(t.name)||(t.end=Math.min(t.end,Math.max(t.arrive+.76,M+.76)),t.wait=t.end-t.arrive))}return{sample:x,touch:w,visit:C,returning(T){m=!0,C("hello",T)}}}var Us=0,Ns=1,Fs=2,Os=3,Bs=4,zs=5,ks=6,Vs=7;var Hs=300;var Ss=1e3,Jn=1001,bs=1002;var Ar=1006;var Rr=1008;var Cr=1009;var Ir=1015;var Pr=1023;var ti=2300,Ri=2301,wi=2302,Es=2400,Ts=2401,ws=2402;var Gs="",Fe="srgb",As="srgb-linear",Rs="linear",Ai="srgb";var Cs=35044;var Kn=2e3,Is=2001;var Fn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}},le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jl=Math.PI/180,_o=180/Math.PI;function Ki(){let l=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(le[l&255]+le[l>>8&255]+le[l>>16&255]+le[l>>24&255]+"-"+le[t&255]+le[t>>8&255]+"-"+le[t>>16&15|64]+le[t>>24&255]+"-"+le[e&63|128]+le[e>>8&255]+"-"+le[e>>16&255]+le[e>>24&255]+le[n&255]+le[n>>8&255]+le[n>>16&255]+le[n>>24&255]).toLowerCase()}function Bt(l,t,e){return Math.max(t,Math.min(e,l))}function xo(l,t){return(l%t+t)%t}function ls(l,t,e){return(1-e)*l+e*t}function Xn(l,t){switch(t.constructor){case Float32Array:return l;case Uint32Array:return l/4294967295;case Uint16Array:return l/65535;case Uint8Array:return l/255;case Int32Array:return Math.max(l/2147483647,-1);case Int16Array:return Math.max(l/32767,-1);case Int8Array:return Math.max(l/127,-1);default:throw new Error("Invalid component type.")}}function Se(l,t){switch(t.constructor){case Float32Array:return l;case Uint32Array:return Math.round(l*4294967295);case Uint16Array:return Math.round(l*65535);case Uint8Array:return Math.round(l*255);case Int32Array:return Math.round(l*2147483647);case Int16Array:return Math.round(l*32767);case Int8Array:return Math.round(l*127);default:throw new Error("Invalid component type.")}}var Ut=class l{constructor(t=0,e=0){l.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Bt(this.x,t.x,e.x),this.y=Bt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Bt(this.x,t,e),this.y=Bt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Bt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let h=n[i+0],a=n[i+1],c=n[i+2],f=n[i+3],d=s[r+0],u=s[r+1],p=s[r+2],m=s[r+3];if(o===0){t[e+0]=h,t[e+1]=a,t[e+2]=c,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=u,t[e+2]=p,t[e+3]=m;return}if(f!==m||h!==d||a!==u||c!==p){let g=1-o,_=h*d+a*u+c*p+f*m,y=_>=0?1:-1,x=1-_*_;if(x>Number.EPSILON){let C=Math.sqrt(x),T=Math.atan2(C,_*y);g=Math.sin(g*T)/C,o=Math.sin(o*T)/C}let w=o*y;if(h=h*g+d*w,a=a*g+u*w,c=c*g+p*w,f=f*g+m*w,g===1-o){let C=1/Math.sqrt(h*h+a*a+c*c+f*f);h*=C,a*=C,c*=C,f*=C}}t[e]=h,t[e+1]=a,t[e+2]=c,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,r){let o=n[i],h=n[i+1],a=n[i+2],c=n[i+3],f=s[r],d=s[r+1],u=s[r+2],p=s[r+3];return t[e]=o*p+c*f+h*u-a*d,t[e+1]=h*p+c*d+a*f-o*u,t[e+2]=a*p+c*u+o*d-h*f,t[e+3]=c*p-o*f-h*d-a*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,r=t._order,o=Math.cos,h=Math.sin,a=o(n/2),c=o(i/2),f=o(s/2),d=h(n/2),u=h(i/2),p=h(s/2);switch(r){case"XYZ":this._x=d*c*f+a*u*p,this._y=a*u*f-d*c*p,this._z=a*c*p+d*u*f,this._w=a*c*f-d*u*p;break;case"YXZ":this._x=d*c*f+a*u*p,this._y=a*u*f-d*c*p,this._z=a*c*p-d*u*f,this._w=a*c*f+d*u*p;break;case"ZXY":this._x=d*c*f-a*u*p,this._y=a*u*f+d*c*p,this._z=a*c*p+d*u*f,this._w=a*c*f-d*u*p;break;case"ZYX":this._x=d*c*f-a*u*p,this._y=a*u*f+d*c*p,this._z=a*c*p-d*u*f,this._w=a*c*f+d*u*p;break;case"YZX":this._x=d*c*f+a*u*p,this._y=a*u*f+d*c*p,this._z=a*c*p-d*u*f,this._w=a*c*f-d*u*p;break;case"XZY":this._x=d*c*f-a*u*p,this._y=a*u*f-d*c*p,this._z=a*c*p+d*u*f,this._w=a*c*f+d*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],h=e[9],a=e[2],c=e[6],f=e[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(c-h)*u,this._y=(s-a)*u,this._z=(r-i)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(c-h)/u,this._x=.25*u,this._y=(i+r)/u,this._z=(s+a)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(s-a)/u,this._x=(i+r)/u,this._y=.25*u,this._z=(h+c)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(r-i)/u,this._x=(s+a)/u,this._y=(h+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Bt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,o=e._x,h=e._y,a=e._z,c=e._w;return this._x=n*c+r*o+i*a-s*h,this._y=i*c+r*h+s*o-n*a,this._z=s*c+r*a+n*h-i*o,this._w=r*c-n*o-i*h-s*a,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,r=this._w,o=r*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let h=1-o*o;if(h<=Number.EPSILON){let u=1-e;return this._w=u*r+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*s+e*this._z,this.normalize(),this}let a=Math.sqrt(h),c=Math.atan2(a,o),f=Math.sin((1-e)*c)/a,d=Math.sin(e*c)/a;return this._w=r*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class l{constructor(t=0,e=0,n=0){l.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mr.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mr.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,o=t.z,h=t.w,a=2*(r*i-o*n),c=2*(o*e-s*i),f=2*(s*n-r*e);return this.x=e+h*a+r*f-o*c,this.y=n+h*c+o*a-s*f,this.z=i+h*f+s*c-r*a,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Bt(this.x,t.x,e.x),this.y=Bt(this.y,t.y,e.y),this.z=Bt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Bt(this.x,t,e),this.y=Bt(this.y,t,e),this.z=Bt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,r=e.x,o=e.y,h=e.z;return this.x=i*h-s*o,this.y=s*r-n*h,this.z=n*o-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hs.copy(this).projectOnVector(t),this.sub(hs)}reflect(t){return this.sub(hs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Bt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hs=new L,mr=new tn,Mt=class l{constructor(t,e,n,i,s,r,o,h,a){l.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,o,h,a)}set(t,e,n,i,s,r,o,h,a){let c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=s,c[5]=h,c[6]=n,c[7]=r,c[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],h=n[6],a=n[1],c=n[4],f=n[7],d=n[2],u=n[5],p=n[8],m=i[0],g=i[3],_=i[6],y=i[1],x=i[4],w=i[7],C=i[2],T=i[5],M=i[8];return s[0]=r*m+o*y+h*C,s[3]=r*g+o*x+h*T,s[6]=r*_+o*w+h*M,s[1]=a*m+c*y+f*C,s[4]=a*g+c*x+f*T,s[7]=a*_+c*w+f*M,s[2]=d*m+u*y+p*C,s[5]=d*g+u*x+p*T,s[8]=d*_+u*w+p*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],h=t[6],a=t[7],c=t[8];return e*r*c-e*o*a-n*s*c+n*o*h+i*s*a-i*r*h}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],h=t[6],a=t[7],c=t[8],f=c*r-o*a,d=o*h-c*s,u=a*s-r*h,p=e*f+n*d+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=f*m,t[1]=(i*a-c*n)*m,t[2]=(o*n-i*r)*m,t[3]=d*m,t[4]=(c*e-i*h)*m,t[5]=(i*s-o*e)*m,t[6]=u*m,t[7]=(n*h-a*e)*m,t[8]=(r*e-n*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){let h=Math.cos(s),a=Math.sin(s);return this.set(n*h,n*a,-n*(h*r+a*o)+r+t,-i*a,i*h,-i*(-a*r+h*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(us.makeScale(t,e)),this}rotate(t){return this.premultiply(us.makeRotation(-t)),this}translate(t,e){return this.premultiply(us.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},us=new Mt;function Lr(l){for(let t=l.length-1;t>=0;--t)if(l[t]>=65535)return!0;return!1}function Ps(l){return document.createElementNS("http://www.w3.org/1999/xhtml",l)}var gr={};function Ls(l){l in gr||(gr[l]=!0,console.warn(l))}var _r=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xr=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yo(){let l={enabled:!0,workingColorSpace:As,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Ai&&(i.r=je(i.r),i.g=je(i.g),i.b=je(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ai&&(i.r=Nn(i.r),i.g=Nn(i.g),i.b=Nn(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Gs?Rs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Ls("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),l.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Ls("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),l.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return l.define({[As]:{primaries:t,whitePoint:n,transfer:Rs,toXYZ:_r,fromXYZ:xr,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:Ai,toXYZ:_r,fromXYZ:xr,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),l}var Ne=yo();function je(l){return l<.04045?l*.0773993808:Math.pow(l*.9478672986+.0521327014,2.4)}function Nn(l){return l<.0031308?l*12.92:1.055*Math.pow(l,.41666)-.055}var An,Ci=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{An===void 0&&(An=Ps("canvas")),An.width=t.width,An.height=t.height;let i=An.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=An}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ps("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=je(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(je(e[n]/255)*255):e[n]=je(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vo=0,Ii=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vo++}),this.uuid=Ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(ds(i[r].image)):s.push(ds(i[r]))}else s=ds(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function ds(l){return typeof HTMLImageElement<"u"&&l instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&l instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&l instanceof ImageBitmap?Ci.getDataURL(l):l.data?{data:Array.from(l.data),width:l.width,height:l.height,type:l.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mo=0,fs=new L,On=class l extends Fn{constructor(t=l.DEFAULT_IMAGE,e=l.DEFAULT_MAPPING,n=Jn,i=Jn,s=Ar,r=Rr,o=Pr,h=Cr,a=l.DEFAULT_ANISOTROPY,c=Gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mo++}),this.uuid=Ki(),this.name="",this.source=new Ii(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=a,this.format=o,this.internalFormat=null,this.type=h,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fs).x}get height(){return this.source.getSize(fs).y}get depth(){return this.source.getSize(fs).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hs)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ss:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case bs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ss:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case bs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Hs;On.DEFAULT_ANISOTROPY=1;var an=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ze.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ze.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ze.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,ze):ze.fromBufferAttribute(s,r),ze.applyMatrix4(t.matrixWorld),this.expandByPoint(ze);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_i.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_i.copy(n.boundingBox)),_i.applyMatrix4(t.matrixWorld),this.union(_i)}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ze),ze.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qn),xi.subVectors(this.max,qn),Rn.subVectors(t.a,qn),Cn.subVectors(t.b,qn),In.subVectors(t.c,qn),nn.subVectors(Cn,Rn),sn.subVectors(In,Cn),gn.subVectors(Rn,In);let e=[0,-nn.z,nn.y,0,-sn.z,sn.y,0,-gn.z,gn.y,nn.z,0,-nn.x,sn.z,0,-sn.x,gn.z,0,-gn.x,-nn.y,nn.x,0,-sn.y,sn.x,0,-gn.y,gn.x,0];return!ps(e,Rn,Cn,In,xi)||(e=[1,0,0,0,1,0,0,0,1],!ps(e,Rn,Cn,In,xi))?!1:(yi.crossVectors(nn,sn),e=[yi.x,yi.y,yi.z],ps(e,Rn,Cn,In,xi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ze).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ze).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Je[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Je[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Je[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Je[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Je[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Je[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Je[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Je[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Je),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Je=[new L,new L,new L,new L,new L,new L,new L,new L],ze=new L,_i=new an,Rn=new L,Cn=new L,In=new L,nn=new L,sn=new L,gn=new L,qn=new L,xi=new L,yi=new L,_n=new L;function ps(l,t,e,n,i){for(let s=0,r=l.length-3;s<=r;s+=3){_n.fromArray(l,s);let o=i.x*Math.abs(_n.x)+i.y*Math.abs(_n.y)+i.z*Math.abs(_n.z),h=t.dot(_n),a=e.dot(_n),c=n.dot(_n);if(Math.max(-Math.max(h,a,c),Math.min(h,a,c))>o)return!1}return!0}var So=new an,Yn=new L,ms=new L,Pi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):So.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yn.subVectors(t,this.center);let e=Yn.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Yn,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ms.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yn.copy(t.center).add(ms)),this.expandByPoint(Yn.copy(t.center).sub(ms))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}};var pe=class l{constructor(t,e,n,i,s,r,o,h,a,c,f,d,u,p,m,g){l.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,o,h,a,c,f,d,u,p,m,g)}set(t,e,n,i,s,r,o,h,a,c,f,d,u,p,m,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=s,_[5]=r,_[9]=o,_[13]=h,_[2]=a,_[6]=c,_[10]=f,_[14]=d,_[3]=u,_[7]=p,_[11]=m,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new l().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Pn.setFromMatrixColumn(t,0).length(),s=1/Pn.setFromMatrixColumn(t,1).length(),r=1/Pn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),o=Math.sin(n),h=Math.cos(i),a=Math.sin(i),c=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=r*c,u=r*f,p=o*c,m=o*f;e[0]=h*c,e[4]=-h*f,e[8]=a,e[1]=u+p*a,e[5]=d-m*a,e[9]=-o*h,e[2]=m-d*a,e[6]=p+u*a,e[10]=r*h}else if(t.order==="YXZ"){let d=h*c,u=h*f,p=a*c,m=a*f;e[0]=d+m*o,e[4]=p*o-u,e[8]=r*a,e[1]=r*f,e[5]=r*c,e[9]=-o,e[2]=u*o-p,e[6]=m+d*o,e[10]=r*h}else if(t.order==="ZXY"){let d=h*c,u=h*f,p=a*c,m=a*f;e[0]=d-m*o,e[4]=-r*f,e[8]=p+u*o,e[1]=u+p*o,e[5]=r*c,e[9]=m-d*o,e[2]=-r*a,e[6]=o,e[10]=r*h}else if(t.order==="ZYX"){let d=r*c,u=r*f,p=o*c,m=o*f;e[0]=h*c,e[4]=p*a-u,e[8]=d*a+m,e[1]=h*f,e[5]=m*a+d,e[9]=u*a-p,e[2]=-a,e[6]=o*h,e[10]=r*h}else if(t.order==="YZX"){let d=r*h,u=r*a,p=o*h,m=o*a;e[0]=h*c,e[4]=m-d*f,e[8]=p*f+u,e[1]=f,e[5]=r*c,e[9]=-o*c,e[2]=-a*c,e[6]=u*f+p,e[10]=d-m*f}else if(t.order==="XZY"){let d=r*h,u=r*a,p=o*h,m=o*a;e[0]=h*c,e[4]=-f,e[8]=a*c,e[1]=d*f+m,e[5]=r*c,e[9]=u*f-p,e[2]=p*f-u,e[6]=o*c,e[10]=m*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bo,t,Eo)}lookAt(t,e,n){let i=this.elements;return Ae.subVectors(t,e),Ae.lengthSq()===0&&(Ae.z=1),Ae.normalize(),rn.crossVectors(n,Ae),rn.lengthSq()===0&&(Math.abs(n.z)===1?Ae.x+=1e-4:Ae.z+=1e-4,Ae.normalize(),rn.crossVectors(n,Ae)),rn.normalize(),vi.crossVectors(Ae,rn),i[0]=rn.x,i[4]=vi.x,i[8]=Ae.x,i[1]=rn.y,i[5]=vi.y,i[9]=Ae.y,i[2]=rn.z,i[6]=vi.z,i[10]=Ae.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],h=n[8],a=n[12],c=n[1],f=n[5],d=n[9],u=n[13],p=n[2],m=n[6],g=n[10],_=n[14],y=n[3],x=n[7],w=n[11],C=n[15],T=i[0],M=i[4],S=i[8],v=i[12],I=i[1],E=i[5],z=i[9],A=i[13],D=i[2],$=i[6],Y=i[10],it=i[14],K=i[3],J=i[7],Q=i[11],et=i[15];return s[0]=r*T+o*I+h*D+a*K,s[4]=r*M+o*E+h*$+a*J,s[8]=r*S+o*z+h*Y+a*Q,s[12]=r*v+o*A+h*it+a*et,s[1]=c*T+f*I+d*D+u*K,s[5]=c*M+f*E+d*$+u*J,s[9]=c*S+f*z+d*Y+u*Q,s[13]=c*v+f*A+d*it+u*et,s[2]=p*T+m*I+g*D+_*K,s[6]=p*M+m*E+g*$+_*J,s[10]=p*S+m*z+g*Y+_*Q,s[14]=p*v+m*A+g*it+_*et,s[3]=y*T+x*I+w*D+C*K,s[7]=y*M+x*E+w*$+C*J,s[11]=y*S+x*z+w*Y+C*Q,s[15]=y*v+x*A+w*it+C*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],h=t[9],a=t[13],c=t[2],f=t[6],d=t[10],u=t[14],p=t[3],m=t[7],g=t[11],_=t[15];return p*(+s*h*f-i*a*f-s*o*d+n*a*d+i*o*u-n*h*u)+m*(+e*h*u-e*a*d+s*r*d-i*r*u+i*a*c-s*h*c)+g*(+e*a*f-e*o*u-s*r*f+n*r*u+s*o*c-n*a*c)+_*(-i*o*c-e*h*f+e*o*d+i*r*f-n*r*d+n*h*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],h=t[6],a=t[7],c=t[8],f=t[9],d=t[10],u=t[11],p=t[12],m=t[13],g=t[14],_=t[15],y=f*g*a-m*d*a+m*h*u-o*g*u-f*h*_+o*d*_,x=p*d*a-c*g*a-p*h*u+r*g*u+c*h*_-r*d*_,w=c*m*a-p*f*a+p*o*u-r*m*u-c*o*_+r*f*_,C=p*f*h-c*m*h-p*o*d+r*m*d+c*o*g-r*f*g,T=e*y+n*x+i*w+s*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/T;return t[0]=y*M,t[1]=(m*d*s-f*g*s-m*i*u+n*g*u+f*i*_-n*d*_)*M,t[2]=(o*g*s-m*h*s+m*i*a-n*g*a-o*i*_+n*h*_)*M,t[3]=(f*h*s-o*d*s-f*i*a+n*d*a+o*i*u-n*h*u)*M,t[4]=x*M,t[5]=(c*g*s-p*d*s+p*i*u-e*g*u-c*i*_+e*d*_)*M,t[6]=(p*h*s-r*g*s-p*i*a+e*g*a+r*i*_-e*h*_)*M,t[7]=(r*d*s-c*h*s+c*i*a-e*d*a-r*i*u+e*h*u)*M,t[8]=w*M,t[9]=(p*f*s-c*m*s-p*n*u+e*m*u+c*n*_-e*f*_)*M,t[10]=(r*m*s-p*o*s+p*n*a-e*m*a-r*n*_+e*o*_)*M,t[11]=(c*o*s-r*f*s-c*n*a+e*f*a+r*n*u-e*o*u)*M,t[12]=C*M,t[13]=(c*m*i-p*f*i+p*n*d-e*m*d-c*n*g+e*f*g)*M,t[14]=(p*o*i-r*m*i-p*n*h+e*m*h+r*n*g-e*o*g)*M,t[15]=(r*f*i-c*o*i+c*n*h-e*f*h-r*n*d+e*o*d)*M,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,o=t.y,h=t.z,a=s*r,c=s*o;return this.set(a*r+n,a*o-i*h,a*h+i*o,0,a*o+i*h,c*o+n,c*h-i*r,0,a*h-i*o,c*h+i*r,s*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,r=e._y,o=e._z,h=e._w,a=s+s,c=r+r,f=o+o,d=s*a,u=s*c,p=s*f,m=r*c,g=r*f,_=o*f,y=h*a,x=h*c,w=h*f,C=n.x,T=n.y,M=n.z;return i[0]=(1-(m+_))*C,i[1]=(u+w)*C,i[2]=(p-x)*C,i[3]=0,i[4]=(u-w)*T,i[5]=(1-(d+_))*T,i[6]=(g+y)*T,i[7]=0,i[8]=(p+x)*M,i[9]=(g-y)*M,i[10]=(1-(d+m))*M,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Pn.set(i[0],i[1],i[2]).length(),r=Pn.set(i[4],i[5],i[6]).length(),o=Pn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],ke.copy(this);let a=1/s,c=1/r,f=1/o;return ke.elements[0]*=a,ke.elements[1]*=a,ke.elements[2]*=a,ke.elements[4]*=c,ke.elements[5]*=c,ke.elements[6]*=c,ke.elements[8]*=f,ke.elements[9]*=f,ke.elements[10]*=f,e.setFromRotationMatrix(ke),n.x=s,n.y=r,n.z=o,this}makePerspective(t,e,n,i,s,r,o=Kn,h=!1){let a=this.elements,c=2*s/(e-t),f=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),p,m;if(h)p=s/(r-s),m=r*s/(r-s);else if(o===Kn)p=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(o===Is)p=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return a[0]=c,a[4]=0,a[8]=d,a[12]=0,a[1]=0,a[5]=f,a[9]=u,a[13]=0,a[2]=0,a[6]=0,a[10]=p,a[14]=m,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=Kn,h=!1){let a=this.elements,c=2/(e-t),f=2/(n-i),d=-(e+t)/(e-t),u=-(n+i)/(n-i),p,m;if(h)p=1/(r-s),m=r/(r-s);else if(o===Kn)p=-2/(r-s),m=-(r+s)/(r-s);else if(o===Is)p=-1/(r-s),m=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return a[0]=c,a[4]=0,a[8]=0,a[12]=d,a[1]=0,a[5]=f,a[9]=0,a[13]=u,a[2]=0,a[6]=0,a[10]=p,a[14]=m,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Pn=new L,ke=new pe,bo=new L(0,0,0),Eo=new L(1,1,1),rn=new L,vi=new L,Ae=new L,yr=new pe,vr=new tn,ei=class l{constructor(t=0,e=0,n=0,i=l.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],o=i[8],h=i[1],a=i[5],c=i[9],f=i[2],d=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,a),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(h,a)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,a)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-Bt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-r,a));break;case"YZX":this._z=Math.asin(Bt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,a),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Bt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,a),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yr.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yr,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vr.setFromEuler(this),this.setFromQuaternion(vr,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var Li=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},To=0,Mr=new L,Ln=new tn,Ke=new pe,Mi=new L,Zn=new L,wo=new L,Ao=new tn,Sr=new L(1,0,0),br=new L(0,1,0),Er=new L(0,0,1),Tr={type:"added"},Ro={type:"removed"},Dn={type:"childadded",child:null},gs={type:"childremoved",child:null},Ve=class l extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:To++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=l.DEFAULT_UP.clone();let t=new L,e=new ei,n=new tn,i=new L(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pe},normalMatrix:{value:new Mt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=l.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=l.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Li,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ln.setFromAxisAngle(t,e),this.quaternion.multiply(Ln),this}rotateOnWorldAxis(t,e){return Ln.setFromAxisAngle(t,e),this.quaternion.premultiply(Ln),this}rotateX(t){return this.rotateOnAxis(Sr,t)}rotateY(t){return this.rotateOnAxis(br,t)}rotateZ(t){return this.rotateOnAxis(Er,t)}translateOnAxis(t,e){return Mr.copy(t).applyQuaternion(this.quaternion),this.position.add(Mr.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sr,t)}translateY(t){return this.translateOnAxis(br,t)}translateZ(t){return this.translateOnAxis(Er,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ke.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mi.copy(t):Mi.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Zn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ke.lookAt(Zn,Mi,this.up):Ke.lookAt(Mi,Zn,this.up),this.quaternion.setFromRotationMatrix(Ke),i&&(Ke.extractRotation(i.matrixWorld),Ln.setFromRotationMatrix(Ke),this.quaternion.premultiply(Ln.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tr),Dn.child=t,this.dispatchEvent(Dn),Dn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ro),gs.child=t,this.dispatchEvent(gs),gs.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ke.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ke.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ke),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tr),Dn.child=t,this.dispatchEvent(Dn),Dn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zn,t,wo),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zn,Ao,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let a=0,c=h.length;a<c;a++){let f=h[a];s(t.shapes,f)}else s(t.shapes,h)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,a=this.material.length;h<a;h++)o.push(s(t.materials,this.material[h]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];i.animations.push(s(t.animations,h))}}if(e){let o=r(t.geometries),h=r(t.materials),a=r(t.textures),c=r(t.images),f=r(t.shapes),d=r(t.skeletons),u=r(t.animations),p=r(t.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),a.length>0&&(n.textures=a),c.length>0&&(n.images=c),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(o){let h=[];for(let a in o){let c=o[a];delete c.metadata,h.push(c)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ve.DEFAULT_UP=new L(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},on={h:0,s:0,l:0},Si={h:0,s:0,l:0};function _s(l,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?l+(t-l)*6*e:e<1/2?t:e<2/3?l+(t-l)*6*(2/3-e):l}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ne.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ne.workingColorSpace){if(t=xo(t,1),e=Bt(e,0,1),n=Bt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=_s(r,s,t+1/3),this.g=_s(r,s,t),this.b=_s(r,s,t-1/3)}return Ne.colorSpaceToWorking(this,i),this}setStyle(t,e=Fe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let n=Dr[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=je(t.r),this.g=je(t.g),this.b=je(t.b),this}copyLinearToSRGB(t){return this.r=Nn(t.r),this.g=Nn(t.g),this.b=Nn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return Ne.workingToColorSpace(he.copy(this),t),Math.round(Bt(he.r*255,0,255))*65536+Math.round(Bt(he.g*255,0,255))*256+Math.round(Bt(he.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(he.copy(this),e);let n=he.r,i=he.g,s=he.b,r=Math.max(n,i,s),o=Math.min(n,i,s),h,a,c=(o+r)/2;if(o===r)h=0,a=0;else{let f=r-o;switch(a=c<=.5?f/(r+o):f/(2-r-o),r){case n:h=(i-s)/f+(i<s?6:0);break;case i:h=(s-n)/f+2;break;case s:h=(n-i)/f+4;break}h/=6}return t.h=h,t.s=a,t.l=c,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(he.copy(this),e),t.r=he.r,t.g=he.g,t.b=he.b,t}getStyle(t=Fe){Ne.workingToColorSpace(he.copy(this),t);let e=he.r,n=he.g,i=he.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(on),this.setHSL(on.h+t,on.s+e,on.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(on),t.getHSL(Si);let n=ls(on.h,Si.h,e),i=ls(on.s,Si.s,e),s=ls(on.l,Si.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},he=new se;se.NAMES=Dr;var Qt=new L,bi=new Ut,Co=0,Qe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Co++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cs,this.updateRanges=[],this.gpuType=Ir,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)bi.fromBufferAttribute(this,e),bi.applyMatrix3(t),this.setXY(e,bi.x,bi.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qt.fromBufferAttribute(this,e),Qt.applyMatrix3(t),this.setXYZ(e,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qt.fromBufferAttribute(this,e),Qt.applyMatrix4(t),this.setXYZ(e,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qt.fromBufferAttribute(this,e),Qt.applyNormalMatrix(t),this.setXYZ(e,Qt.x,Qt.y,Qt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qt.fromBufferAttribute(this,e),Qt.transformDirection(t),this.setXYZ(e,Qt.x,Qt.y,Qt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Se(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),i=Se(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),i=Se(i,this.array),s=Se(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Cs&&(t.usage=this.usage),t}};var Di=class extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ui=class extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Vt=class extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Io=0,Ue=new pe,xs=new Ve,Un=new L,Re=new an,$n=new an,ie=new L,me=class l extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Io++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lr(t)?Ui:Di)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Mt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ue.makeRotationFromQuaternion(t),this.applyMatrix4(Ue),this}rotateX(t){return Ue.makeRotationX(t),this.applyMatrix4(Ue),this}rotateY(t){return Ue.makeRotationY(t),this.applyMatrix4(Ue),this}rotateZ(t){return Ue.makeRotationZ(t),this.applyMatrix4(Ue),this}translate(t,e,n){return Ue.makeTranslation(t,e,n),this.applyMatrix4(Ue),this}scale(t,e,n){return Ue.makeScale(t,e,n),this.applyMatrix4(Ue),this}lookAt(t){return xs.lookAt(t),xs.updateMatrix(),this.applyMatrix4(xs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Un).negate(),this.translate(Un.x,Un.y,Un.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Vt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Re.setFromBufferAttribute(s),this.morphTargetsRelative?(ie.addVectors(this.boundingBox.min,Re.min),this.boundingBox.expandByPoint(ie),ie.addVectors(this.boundingBox.max,Re.max),this.boundingBox.expandByPoint(ie)):(this.boundingBox.expandByPoint(Re.min),this.boundingBox.expandByPoint(Re.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Re.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];$n.setFromBufferAttribute(o),this.morphTargetsRelative?(ie.addVectors(Re.min,$n.min),Re.expandByPoint(ie),ie.addVectors(Re.max,$n.max),Re.expandByPoint(ie)):(Re.expandByPoint($n.min),Re.expandByPoint($n.max))}Re.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)ie.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(ie));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],h=this.morphTargetsRelative;for(let a=0,c=o.count;a<c;a++)ie.fromBufferAttribute(o,a),h&&(Un.fromBufferAttribute(t,a),ie.add(Un)),i=Math.max(i,n.distanceToSquared(ie))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),o=[],h=[];for(let S=0;S<n.count;S++)o[S]=new L,h[S]=new L;let a=new L,c=new L,f=new L,d=new Ut,u=new Ut,p=new Ut,m=new L,g=new L;function _(S,v,I){a.fromBufferAttribute(n,S),c.fromBufferAttribute(n,v),f.fromBufferAttribute(n,I),d.fromBufferAttribute(s,S),u.fromBufferAttribute(s,v),p.fromBufferAttribute(s,I),c.sub(a),f.sub(a),u.sub(d),p.sub(d);let E=1/(u.x*p.y-p.x*u.y);isFinite(E)&&(m.copy(c).multiplyScalar(p.y).addScaledVector(f,-u.y).multiplyScalar(E),g.copy(f).multiplyScalar(u.x).addScaledVector(c,-p.x).multiplyScalar(E),o[S].add(m),o[v].add(m),o[I].add(m),h[S].add(g),h[v].add(g),h[I].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let S=0,v=y.length;S<v;++S){let I=y[S],E=I.start,z=I.count;for(let A=E,D=E+z;A<D;A+=3)_(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let x=new L,w=new L,C=new L,T=new L;function M(S){C.fromBufferAttribute(i,S),T.copy(C);let v=o[S];x.copy(v),x.sub(C.multiplyScalar(C.dot(v))).normalize(),w.crossVectors(T,v);let E=w.dot(h[S])<0?-1:1;r.setXYZW(S,x.x,x.y,x.z,E)}for(let S=0,v=y.length;S<v;++S){let I=y[S],E=I.start,z=I.count;for(let A=E,D=E+z;A<D;A+=3)M(t.getX(A+0)),M(t.getX(A+1)),M(t.getX(A+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new L,s=new L,r=new L,o=new L,h=new L,a=new L,c=new L,f=new L;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),m=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),c.subVectors(r,s),f.subVectors(i,s),c.cross(f),o.fromBufferAttribute(n,p),h.fromBufferAttribute(n,m),a.fromBufferAttribute(n,g),o.add(c),h.add(c),a.add(c),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(m,h.x,h.y,h.z),n.setXYZ(g,a.x,a.y,a.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,s),f.subVectors(i,s),c.cross(f),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ie.fromBufferAttribute(t,e),ie.normalize(),t.setXYZ(e,ie.x,ie.y,ie.z)}toNonIndexed(){function t(o,h){let a=o.array,c=o.itemSize,f=o.normalized,d=new a.constructor(h.length*c),u=0,p=0;for(let m=0,g=h.length;m<g;m++){o.isInterleavedBufferAttribute?u=h[m]*o.data.stride+o.offset:u=h[m]*c;for(let _=0;_<c;_++)d[p++]=a[u++]}return new Qe(d,c,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new l,n=this.index.array,i=this.attributes;for(let o in i){let h=i[o],a=t(h,n);e.setAttribute(o,a)}let s=this.morphAttributes;for(let o in s){let h=[],a=s[o];for(let c=0,f=a.length;c<f;c++){let d=a[c],u=t(d,n);h.push(u)}e.morphAttributes[o]=h}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,h=r.length;o<h;o++){let a=r[o];e.addGroup(a.start,a.count,a.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let a in h)h[a]!==void 0&&(t[a]=h[a]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let a=n[h];t.data.attributes[h]=a.toJSON(t.data)}let i={},s=!1;for(let h in this.morphAttributes){let a=this.morphAttributes[h],c=[];for(let f=0,d=a.length;f<d;f++){let u=a[f];c.push(u.toJSON(t.data))}c.length>0&&(i[h]=c,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let a in i){let c=i[a];this.setAttribute(a,c.clone(e))}let s=t.morphAttributes;for(let a in s){let c=[],f=s[a];for(let d=0,u=f.length;d<u;d++)c.push(f[d].clone(e));this.morphAttributes[a]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let a=0,c=r.length;a<c;a++){let f=r[a];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xn=class l extends me{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let h=[],a=[],c=[],f=[],d=0,u=0;p("z","y","x",-1,-1,n,e,t,r,s,0),p("z","y","x",1,-1,n,e,-t,r,s,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(h),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(f,2));function p(m,g,_,y,x,w,C,T,M,S,v){let I=w/M,E=C/S,z=w/2,A=C/2,D=T/2,$=M+1,Y=S+1,it=0,K=0,J=new L;for(let Q=0;Q<Y;Q++){let et=Q*E-A;for(let ht=0;ht<$;ht++){let mt=ht*I-z;J[m]=mt*y,J[g]=et*x,J[_]=D,a.push(J.x,J.y,J.z),J[m]=0,J[g]=0,J[_]=T>0?1:-1,c.push(J.x,J.y,J.z),f.push(ht/M),f.push(1-Q/S),it+=1}}for(let Q=0;Q<S;Q++)for(let et=0;et<M;et++){let ht=d+et+$*Q,mt=d+et+$*(Q+1),Tt=d+(et+1)+$*(Q+1),vt=d+(et+1)+$*Q;h.push(ht,mt,vt),h.push(mt,Tt,vt),K+=6}o.addGroup(u,K,v),u+=K,d+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new l(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ur(l){let t={};for(let e in l){t[e]={};for(let n in l[e]){let i=l[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function ge(l){let t={};for(let e=0;e<l.length;e++){let n=Ur(l[e]);for(let i in n)t[i]=n[i]}return t}var en=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ni=class extends Ve{constructor(){super(),this.isBone=!0,this.type="Bone"}};var ii=class l extends me{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:h};let a=this;i=Math.floor(i),s=Math.floor(s);let c=[],f=[],d=[],u=[],p=0,m=[],g=n/2,_=0;y(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(u,2));function y(){let w=new L,C=new L,T=0,M=(e-t)/n;for(let S=0;S<=s;S++){let v=[],I=S/s,E=I*(e-t)+t;for(let z=0;z<=i;z++){let A=z/i,D=A*h+o,$=Math.sin(D),Y=Math.cos(D);C.x=E*$,C.y=-I*n+g,C.z=E*Y,f.push(C.x,C.y,C.z),w.set($,M,Y).normalize(),d.push(w.x,w.y,w.z),u.push(A,1-I),v.push(p++)}m.push(v)}for(let S=0;S<i;S++)for(let v=0;v<s;v++){let I=m[v][S],E=m[v+1][S],z=m[v+1][S+1],A=m[v][S+1];(t>0||v!==0)&&(c.push(I,E,A),T+=3),(e>0||v!==s-1)&&(c.push(E,z,A),T+=3)}a.addGroup(_,T,0),_+=T}function x(w){let C=p,T=new Ut,M=new L,S=0,v=w===!0?t:e,I=w===!0?1:-1;for(let z=1;z<=i;z++)f.push(0,g*I,0),d.push(0,I,0),u.push(.5,.5),p++;let E=p;for(let z=0;z<=i;z++){let D=z/i*h+o,$=Math.cos(D),Y=Math.sin(D);M.x=v*Y,M.y=g*I,M.z=v*$,f.push(M.x,M.y,M.z),d.push(0,I,0),T.x=$*.5+.5,T.y=Y*.5*I+.5,u.push(T.x,T.y),p++}for(let z=0;z<i;z++){let A=C+z,D=E+z;w===!0?c.push(D,D+1,A):c.push(D+1,D,A),S+=3}a.addGroup(_,S,w===!0?1:2),_+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new l(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Oe=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;e?r=e:r=t*n[s-1];let o=0,h=s-1,a;for(;o<=h;)if(i=Math.floor(o+(h-o)/2),a=n[i]-r,a<0)o=i+1;else if(a>0)h=i-1;else{h=i;break}if(i=h,n[i]===r)return i/(s-1);let c=n[i],d=n[i+1]-c,u=(r-c)/d;return(i+u)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),o=this.getPoint(s),h=e||(r.isVector2?new Ut:new L);return h.copy(o).sub(r).normalize(),h}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,i=[],s=[],r=[],o=new L,h=new pe;for(let u=0;u<=t;u++){let p=u/t;i[u]=this.getTangentAt(p,new L)}s[0]=new L,r[0]=new L;let a=Number.MAX_VALUE,c=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);c<=a&&(a=c,n.set(1,0,0)),f<=a&&(a=f,n.set(0,1,0)),d<=a&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Bt(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(h.makeRotationAxis(o,p))}r[u].crossVectors(i[u],s[u])}if(e===!0){let u=Math.acos(Bt(s[0].dot(s[t]),-1,1));u/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(u=-u);for(let p=1;p<=t;p++)s[p].applyMatrix4(h.makeRotationAxis(i[p],u*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},si=class extends Oe{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=h}getPoint(t,e=new Ut){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+t*s,h=this.aX+this.xRadius*Math.cos(o),a=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=h-this.aX,u=a-this.aY;h=d*c-u*f+this.aX,a=d*f+u*c+this.aY}return n.set(h,a)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ni=class extends si{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Ws(){let l=0,t=0,e=0,n=0;function i(s,r,o,h){l=s,t=o,e=-3*s+3*r-2*o-h,n=2*s-2*r+o+h}return{initCatmullRom:function(s,r,o,h,a){i(r,o,a*(o-s),a*(h-r))},initNonuniformCatmullRom:function(s,r,o,h,a,c,f){let d=(r-s)/a-(o-s)/(a+c)+(o-r)/c,u=(o-r)/c-(h-r)/(c+f)+(h-o)/f;d*=c,u*=c,i(r,o,d,u)},calc:function(s){let r=s*s,o=r*s;return l+t*s+e*r+n*o}}}var Ei=new L,ys=new Ws,vs=new Ws,Ms=new Ws,cn=class extends Oe{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,o=Math.floor(r),h=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:h===0&&o===s-1&&(o=s-2,h=1);let a,c;this.closed||o>0?a=i[(o-1)%s]:(Ei.subVectors(i[0],i[1]).add(i[0]),a=Ei);let f=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s?c=i[(o+2)%s]:(Ei.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Ei),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(a.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(c),u);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),ys.initNonuniformCatmullRom(a.x,f.x,d.x,c.x,p,m,g),vs.initNonuniformCatmullRom(a.y,f.y,d.y,c.y,p,m,g),Ms.initNonuniformCatmullRom(a.z,f.z,d.z,c.z,p,m,g)}else this.curveType==="catmullrom"&&(ys.initCatmullRom(a.x,f.x,d.x,c.x,this.tension),vs.initCatmullRom(a.y,f.y,d.y,c.y,this.tension),Ms.initCatmullRom(a.z,f.z,d.z,c.z,this.tension));return n.set(ys.calc(h),vs.calc(h),Ms.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function wr(l,t,e,n,i){let s=(n-t)*.5,r=(i-e)*.5,o=l*l,h=l*o;return(2*e-2*n+s+r)*h+(-3*e+3*n-2*s-r)*o+s*l+e}function Po(l,t){let e=1-l;return e*e*t}function Lo(l,t){return 2*(1-l)*l*t}function Do(l,t){return l*l*t}function jn(l,t,e,n){return Po(l,t)+Lo(l,e)+Do(l,n)}function Uo(l,t){let e=1-l;return e*e*e*t}function No(l,t){let e=1-l;return 3*e*e*l*t}function Fo(l,t){return 3*(1-l)*l*l*t}function Oo(l,t){return l*l*l*t}function Qn(l,t,e,n,i){return Uo(l,t)+No(l,e)+Fo(l,n)+Oo(l,i)}var Fi=class extends Oe{constructor(t=new Ut,e=new Ut,n=new Ut,i=new Ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Ut){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Qn(t,i.x,s.x,r.x,o.x),Qn(t,i.y,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oi=class extends Oe{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Qn(t,i.x,s.x,r.x,o.x),Qn(t,i.y,s.y,r.y,o.y),Qn(t,i.z,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bi=class extends Oe{constructor(t=new Ut,e=new Ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zi=class extends Oe{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ki=class extends Oe{constructor(t=new Ut,e=new Ut,n=new Ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ut){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(jn(t,i.x,s.x,r.x),jn(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ri=class extends Oe{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(jn(t,i.x,s.x,r.x),jn(t,i.y,s.y,r.y),jn(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vi=class extends Oe{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ut){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),o=s-r,h=i[r===0?r:r-1],a=i[r],c=i[r>i.length-2?i.length-1:r+1],f=i[r>i.length-3?i.length-1:r+2];return n.set(wr(o,h.x,a.x,c.x,f.x),wr(o,h.y,a.y,c.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Ut().fromArray(i))}return this}},Bo=Object.freeze({__proto__:null,ArcCurve:Ni,CatmullRomCurve3:cn,CubicBezierCurve:Fi,CubicBezierCurve3:Oi,EllipseCurve:si,LineCurve:Bi,LineCurve3:zi,QuadraticBezierCurve:ki,QuadraticBezierCurve3:ri,SplineCurve:Vi});var oi=class l extends me{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,o=Math.floor(n),h=Math.floor(i),a=o+1,c=h+1,f=t/o,d=e/h,u=[],p=[],m=[],g=[];for(let _=0;_<c;_++){let y=_*d-r;for(let x=0;x<a;x++){let w=x*f-s;p.push(w,-y,0),m.push(0,0,1),g.push(x/o),g.push(1-_/h)}}for(let _=0;_<h;_++)for(let y=0;y<o;y++){let x=y+a*_,w=y+a*(_+1),C=y+1+a*(_+1),T=y+1+a*_;u.push(x,w,T),u.push(w,C,T)}this.setIndex(u),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(m,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new l(t.width,t.height,t.widthSegments,t.heightSegments)}};var Bn=class l extends me{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(r+o,Math.PI),a=0,c=[],f=new L,d=new L,u=[],p=[],m=[],g=[];for(let _=0;_<=n;_++){let y=[],x=_/n,w=0;_===0&&r===0?w=.5/e:_===n&&h===Math.PI&&(w=-.5/e);for(let C=0;C<=e;C++){let T=C/e;f.x=-t*Math.cos(i+T*s)*Math.sin(r+x*o),f.y=t*Math.cos(r+x*o),f.z=t*Math.sin(i+T*s)*Math.sin(r+x*o),p.push(f.x,f.y,f.z),d.copy(f).normalize(),m.push(d.x,d.y,d.z),g.push(T+w,1-x),y.push(a++)}c.push(y)}for(let _=0;_<n;_++)for(let y=0;y<e;y++){let x=c[_][y+1],w=c[_][y],C=c[_+1][y],T=c[_+1][y+1];(_!==0||r>0)&&u.push(x,w,T),(_!==n-1||h<Math.PI)&&u.push(w,C,T)}this.setIndex(u),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(m,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new l(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var yn=class l extends me{constructor(t=new ri(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new L,h=new L,a=new Ut,c=new L,f=[],d=[],u=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(u,2));function m(){for(let x=0;x<e;x++)g(x);g(s===!1?e:0),y(),_()}function g(x){c=t.getPointAt(x/e,c);let w=r.normals[x],C=r.binormals[x];for(let T=0;T<=i;T++){let M=T/i*Math.PI*2,S=Math.sin(M),v=-Math.cos(M);h.x=v*w.x+S*C.x,h.y=v*w.y+S*C.y,h.z=v*w.z+S*C.z,h.normalize(),d.push(h.x,h.y,h.z),o.x=c.x+n*h.x,o.y=c.y+n*h.y,o.z=c.z+n*h.z,f.push(o.x,o.y,o.z)}}function _(){for(let x=1;x<=e;x++)for(let w=1;w<=i;w++){let C=(i+1)*(x-1)+(w-1),T=(i+1)*x+(w-1),M=(i+1)*x+w,S=(i+1)*(x-1)+w;p.push(C,T,S),p.push(T,M,S)}}function y(){for(let x=0;x<=e;x++)for(let w=0;w<=i;w++)a.x=x/e,a.y=w/i,u.push(a.x,a.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new l(new Bo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ti(l,t){return!l||l.constructor===t?l:typeof t.BYTES_PER_ELEMENT=="number"?new t(l):Array.prototype.slice.call(l)}function zo(l){return ArrayBuffer.isView(l)&&!(l instanceof DataView)}var vn=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let h=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}for(;n<r;){let o=n+r>>>1;t<e[o]?r=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hi=class extends vn{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Es,endingEnd:Es}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,o=i[s],h=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Ts:s=t,o=2*e-n;break;case ws:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Ts:r=t,h=2*n-e;break;case ws:r=1,h=n+i[1]-i[0];break;default:r=t-1,h=e}let a=(n-e)*.5,c=this.valueSize;this._weightPrev=a/(e-o),this._weightNext=a/(h-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,h=t*o,a=h-o,c=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-e)/(i-e),m=p*p,g=m*p,_=-d*g+2*d*m-d*p,y=(1+d)*g+(-1.5-2*d)*m+(-.5+d)*p+1,x=(-1-u)*g+(1.5+u)*m+.5*p,w=u*g-u*m;for(let C=0;C!==o;++C)s[C]=_*r[c+C]+y*r[a+C]+x*r[h+C]+w*r[f+C];return s}},Gi=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,h=t*o,a=h-o,c=(n-e)/(i-e),f=1-c;for(let d=0;d!==o;++d)s[d]=r[a+d]*f+r[h+d]*c;return s}},Wi=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ce=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ti(e,this.TimeBufferType),this.values=Ti(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ti(t.times,Array),values:Ti(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wi(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gi(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hi(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ti:e=this.InterpolantFactoryMethodDiscrete;break;case Ri:e=this.InterpolantFactoryMethodLinear;break;case wi:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ti;case this.InterpolantFactoryMethodLinear:return Ri;case this.InterpolantFactoryMethodSmooth:return wi}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<t;)++s;for(;r!==-1&&n[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==s;o++){let h=n[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),t=!1;break}if(r!==null&&r>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,r),t=!1;break}r=h}if(i!==void 0&&zo(i))for(let o=0,h=i.length;o!==h;++o){let a=i[o];if(isNaN(a)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,a),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===wi,s=t.length-1,r=1;for(let o=1;o<s;++o){let h=!1,a=t[o],c=t[o+1];if(a!==c&&(o!==1||a!==t[0]))if(i)h=!0;else{let f=o*n,d=f-n,u=f+n;for(let p=0;p!==n;++p){let m=e[f+p];if(m!==e[d+p]||m!==e[u+p]){h=!0;break}}}if(h){if(o!==r){t[r]=t[o];let f=o*n,d=r*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++r}}if(s>0){t[r]=t[s];for(let o=s*n,h=r*n,a=0;a!==n;++a)e[h+a]=e[o+a];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Ce.prototype.ValueTypeName="";Ce.prototype.TimeBufferType=Float32Array;Ce.prototype.ValueBufferType=Float32Array;Ce.prototype.DefaultInterpolation=Ri;var ln=class extends Ce{constructor(t,e,n){super(t,e,n)}};ln.prototype.ValueTypeName="bool";ln.prototype.ValueBufferType=Array;ln.prototype.DefaultInterpolation=ti;ln.prototype.InterpolantFactoryMethodLinear=void 0;ln.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Ce{constructor(t,e,n,i){super(t,e,n,i)}};Xi.prototype.ValueTypeName="color";var qi=class extends Ce{constructor(t,e,n,i){super(t,e,n,i)}};qi.prototype.ValueTypeName="number";var Yi=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,h=(n-e)/(i-e),a=t*o;for(let c=a+o;a!==c;a+=4)tn.slerpFlat(s,0,r,a-o,r,a,h);return s}},ai=class extends Ce{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Yi(this.times,this.values,this.getValueSize(),t)}};ai.prototype.ValueTypeName="quaternion";ai.prototype.InterpolantFactoryMethodSmooth=void 0;var hn=class extends Ce{constructor(t,e,n){super(t,e,n)}};hn.prototype.ValueTypeName="string";hn.prototype.ValueBufferType=Array;hn.prototype.DefaultInterpolation=ti;hn.prototype.InterpolantFactoryMethodLinear=void 0;hn.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Ce{constructor(t,e,n,i){super(t,e,n,i)}};Zi.prototype.ValueTypeName="vector";var $i=class{constructor(t,e,n){let i=this,s=!1,r=0,o=0,h,a=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(c){o++,s===!1&&i.onStart!==void 0&&i.onStart(c,r,o),s=!0},this.itemEnd=function(c){r++,i.onProgress!==void 0&&i.onProgress(c,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return h?h(c):c},this.setURLModifier=function(c){return h=c,this},this.addHandler=function(c,f){return a.push(c,f),this},this.removeHandler=function(c){let f=a.indexOf(c);return f!==-1&&a.splice(f,2),this},this.getHandler=function(c){for(let f=0,d=a.length;f<d;f+=2){let u=a[f],p=a[f+1];if(u.global&&(u.lastIndex=0),u.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Nr=new $i,Ji=class{constructor(t){this.manager=t!==void 0?t:Nr,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ji.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xs="\\[\\]\\.:\\/",ko=new RegExp("["+Xs+"]","g"),qs="[^"+Xs+"]",Vo="[^"+Xs.replace("\\.","")+"]",Ho=/((?:WC+[\/:])*)/.source.replace("WC",qs),Go=/(WCOD+)?/.source.replace("WCOD",Vo),Wo=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qs),Xo=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qs),qo=new RegExp("^"+Ho+Go+Wo+Xo+"$"),Yo=["material","materials","bones","map"],Ds=class{constructor(t,e,n){let i=n||Wt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Wt=class l{constructor(t,e,n){this.path=e,this.parsedPath=n||l.parseTrackName(e),this.node=l.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new l.Composite(t,e,n):new l(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ko,"")}static parseTrackName(t){let e=qo.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Yo.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let h=n(o.children);if(h)return h}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=l.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let a=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===a){a=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(a!==void 0){if(t[a]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[a]}}let r=t[i];if(r===void 0){let a=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+a+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(h=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=Ds;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kl=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var Zo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$o=`#ifdef USE_ALPHAHASH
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
#endif`,Jo=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ko=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jo=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qo=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ta=`#ifdef USE_AOMAP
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
#endif`,ea=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,na=`#ifdef USE_BATCHING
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
#endif`,ia=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sa=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ra=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,oa=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,aa=`#ifdef USE_IRIDESCENCE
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
#endif`,ca=`#ifdef USE_BUMPMAP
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
#endif`,la=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ha=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ua=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,da=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fa=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pa=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ma=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ga=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_a=`#define PI 3.141592653589793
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
} // validated`,xa=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ya=`vec3 transformedNormal = objectNormal;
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
#endif`,va=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ma=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sa=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ba=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ea="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ta=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wa=`#ifdef USE_ENVMAP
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
#endif`,Aa=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ra=`#ifdef USE_ENVMAP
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
#endif`,Ca=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ia=`#ifdef USE_ENVMAP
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
#endif`,Pa=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,La=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Da=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ua=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Na=`#ifdef USE_GRADIENTMAP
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
}`,Fa=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Oa=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ba=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,za=`uniform bool receiveShadow;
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
#endif`,ka=`#ifdef USE_ENVMAP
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
#endif`,Va=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ha=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ga=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wa=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xa=`PhysicalMaterial material;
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
#endif`,qa=`struct PhysicalMaterial {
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
}`,Ya=`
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
#endif`,Za=`#if defined( RE_IndirectDiffuse )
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
#endif`,$a=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ja=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ka=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ja=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qa=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ec=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ic=`#if defined( USE_POINTS_UV )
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
#endif`,sc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ac=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lc=`#ifdef USE_MORPHTARGETS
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
#endif`,hc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gc=`#ifdef USE_NORMALMAP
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
#endif`,_c=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ec=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ac=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ic=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lc=`float getShadowMask() {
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
}`,Dc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uc=`#ifdef USE_SKINNING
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
#endif`,Nc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fc=`#ifdef USE_SKINNING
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
#endif`,Oc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vc=`#ifdef USE_TRANSMISSION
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
#endif`,Hc=`#ifdef USE_TRANSMISSION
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
#endif`,Gc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zc=`uniform sampler2D t2D;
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
}`,$c=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jc=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Kc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qc=`#include <common>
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
}`,tl=`#if DEPTH_PACKING == 3200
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
}`,el=`#define DISTANCE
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
}`,nl=`#define DISTANCE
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
}`,il=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rl=`uniform float scale;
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
}`,ol=`uniform vec3 diffuse;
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
}`,al=`#include <common>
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
}`,cl=`uniform vec3 diffuse;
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
}`,ll=`#define LAMBERT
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
}`,hl=`#define LAMBERT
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
}`,ul=`#define MATCAP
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
}`,dl=`#define MATCAP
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
}`,fl=`#define NORMAL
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
}`,pl=`#define NORMAL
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
}`,ml=`#define PHONG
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
}`,gl=`#define PHONG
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
}`,_l=`#define STANDARD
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
}`,xl=`#define STANDARD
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
}`,yl=`#define TOON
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
}`,vl=`#define TOON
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
}`,Ml=`uniform float size;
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
}`,Sl=`uniform vec3 diffuse;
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
}`,bl=`#include <common>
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
}`,El=`uniform vec3 color;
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
}`,Tl=`uniform float rotation;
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
}`,wl=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:Zo,alphahash_pars_fragment:$o,alphamap_fragment:Jo,alphamap_pars_fragment:Ko,alphatest_fragment:jo,alphatest_pars_fragment:Qo,aomap_fragment:ta,aomap_pars_fragment:ea,batching_pars_vertex:na,batching_vertex:ia,begin_vertex:sa,beginnormal_vertex:ra,bsdfs:oa,iridescence_fragment:aa,bumpmap_pars_fragment:ca,clipping_planes_fragment:la,clipping_planes_pars_fragment:ha,clipping_planes_pars_vertex:ua,clipping_planes_vertex:da,color_fragment:fa,color_pars_fragment:pa,color_pars_vertex:ma,color_vertex:ga,common:_a,cube_uv_reflection_fragment:xa,defaultnormal_vertex:ya,displacementmap_pars_vertex:va,displacementmap_vertex:Ma,emissivemap_fragment:Sa,emissivemap_pars_fragment:ba,colorspace_fragment:Ea,colorspace_pars_fragment:Ta,envmap_fragment:wa,envmap_common_pars_fragment:Aa,envmap_pars_fragment:Ra,envmap_pars_vertex:Ca,envmap_physical_pars_fragment:ka,envmap_vertex:Ia,fog_vertex:Pa,fog_pars_vertex:La,fog_fragment:Da,fog_pars_fragment:Ua,gradientmap_pars_fragment:Na,lightmap_pars_fragment:Fa,lights_lambert_fragment:Oa,lights_lambert_pars_fragment:Ba,lights_pars_begin:za,lights_toon_fragment:Va,lights_toon_pars_fragment:Ha,lights_phong_fragment:Ga,lights_phong_pars_fragment:Wa,lights_physical_fragment:Xa,lights_physical_pars_fragment:qa,lights_fragment_begin:Ya,lights_fragment_maps:Za,lights_fragment_end:$a,logdepthbuf_fragment:Ja,logdepthbuf_pars_fragment:Ka,logdepthbuf_pars_vertex:ja,logdepthbuf_vertex:Qa,map_fragment:tc,map_pars_fragment:ec,map_particle_fragment:nc,map_particle_pars_fragment:ic,metalnessmap_fragment:sc,metalnessmap_pars_fragment:rc,morphinstance_vertex:oc,morphcolor_vertex:ac,morphnormal_vertex:cc,morphtarget_pars_vertex:lc,morphtarget_vertex:hc,normal_fragment_begin:uc,normal_fragment_maps:dc,normal_pars_fragment:fc,normal_pars_vertex:pc,normal_vertex:mc,normalmap_pars_fragment:gc,clearcoat_normal_fragment_begin:_c,clearcoat_normal_fragment_maps:xc,clearcoat_pars_fragment:yc,iridescence_pars_fragment:vc,opaque_fragment:Mc,packing:Sc,premultiplied_alpha_fragment:bc,project_vertex:Ec,dithering_fragment:Tc,dithering_pars_fragment:wc,roughnessmap_fragment:Ac,roughnessmap_pars_fragment:Rc,shadowmap_pars_fragment:Cc,shadowmap_pars_vertex:Ic,shadowmap_vertex:Pc,shadowmask_pars_fragment:Lc,skinbase_vertex:Dc,skinning_pars_vertex:Uc,skinning_vertex:Nc,skinnormal_vertex:Fc,specularmap_fragment:Oc,specularmap_pars_fragment:Bc,tonemapping_fragment:zc,tonemapping_pars_fragment:kc,transmission_fragment:Vc,transmission_pars_fragment:Hc,uv_pars_fragment:Gc,uv_pars_vertex:Wc,uv_vertex:Xc,worldpos_vertex:qc,background_vert:Yc,background_frag:Zc,backgroundCube_vert:$c,backgroundCube_frag:Jc,cube_vert:Kc,cube_frag:jc,depth_vert:Qc,depth_frag:tl,distanceRGBA_vert:el,distanceRGBA_frag:nl,equirect_vert:il,equirect_frag:sl,linedashed_vert:rl,linedashed_frag:ol,meshbasic_vert:al,meshbasic_frag:cl,meshlambert_vert:ll,meshlambert_frag:hl,meshmatcap_vert:ul,meshmatcap_frag:dl,meshnormal_vert:fl,meshnormal_frag:pl,meshphong_vert:ml,meshphong_frag:gl,meshphysical_vert:_l,meshphysical_frag:xl,meshtoon_vert:yl,meshtoon_frag:vl,points_vert:Ml,points_frag:Sl,shadow_vert:bl,shadow_frag:El,sprite_vert:Tl,sprite_frag:wl},Z={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},Fr={basic:{uniforms:ge([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:ge([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new se(0)}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:ge([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:ge([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:ge([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new se(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:ge([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:ge([Z.points,Z.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:ge([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:ge([Z.common,Z.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:ge([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:ge([Z.sprite,Z.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distanceRGBA:{uniforms:ge([Z.common,Z.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distanceRGBA_vert,fragmentShader:It.distanceRGBA_frag},shadow:{uniforms:ge([Z.lights,Z.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};Fr.physical={uniforms:ge([Fr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};var Mn=(1+Math.sqrt(5))/2,zn=1/Mn,h0=[new L(-Mn,zn,0),new L(Mn,zn,0),new L(-zn,0,Mn),new L(zn,0,Mn),new L(0,Mn,-zn),new L(0,Mn,zn),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];var u0=new Float32Array(16),d0=new Float32Array(9),f0=new Float32Array(4);var p0={[Us]:Ns,[Fs]:ks,[Bs]:Vs,[Os]:zs,[Ns]:Us,[ks]:Fs,[Vs]:Bs,[zs]:Os};function Or({shape:l,obj:t,group:e,box:n,ball:i,tube:s,shadow:r,cyl:o}){let h=new en,a=e(h),c=[],f=[],d=2304326,u=4084096,p=13490937,m=15068671,g=16776442,_=e(a,-.22,.951,.39);_.name="seat.driver",_.rotation.y=-.96,_.scale.setScalar(.62);function y(x,w,C){let T=l(x,()=>{let M=[],S=[];w.forEach(([E,z,A,D,$],Y)=>{for(let it=0;it<48;it++){let K=Math.PI*2*it/48,J=Y*48+it,Q=Y*48+(it+1)%48,et=ht=>Math.sign(ht)*Math.pow(Math.abs(ht),$);M.push(E+A*et(Math.cos(K)),z,D*et(Math.sin(K))),Y&&S.push(J-48,J,Q,Q,Q-48,J-48)}});let I=new me;return I.setAttribute("position",new Vt(M,3)),I.setIndex(S),I.computeVertexNormals(),I});t(a,T,C,0,0,0,.59)}r(h,0,0,3.55,1.71,.52),n(a,0,.345,0,4.92,.21,1.97,d,.1),y("sedan",[[0,.28,2.38,1,.47],[0,.42,2.58,1.04,.47],[0,.7,2.61,1.09,.5],[.005,.85,2.57,1.085,.55],[.064,.975,2.38,1.06,.58],[.18,1.06,1.93,1.01,.61],[.24,1.09,1.72,.92,.55],[.24,1.09,.01,.01,1]],m),y("windows",[[.26,1.068,1.72,.97,.55],[.31,1.17,1.48,.93,.55],[.36,1.22,1.35,.88,.5],[.36,1.22,.001,.001,1]],d),n(a,.96,1.24,0,.72,.56,1.58,u,.17),n(a,-1.15,1.24,0,.26,.27,1.49,u,.106);for(let x of[-1,1]){s(a,[[-1.52,1.06,.78*x],[-1.14,1.46,.73*x],[-1.02,1.6,.72*x]],.043,d),s(a,[[.76,1.52,.72*x],[1.22,1.38,.76*x],[1.82,1.07,.78*x]],.047,d),s(a,[[-1.04,1.09,x*.89],[.02,1.09,x*.96],[1.27,1.1,x*.88]],.028,u),i(a,-1,1.13,x*1.05,.17,.077,.133,m);for(let w of[.12,1.15])n(a,w,.89,(w>1?1.026:1.081)*x,.24,.036,.034,u,.016);for(let w of[-1.62,1.61]){r(h,w,x,.63,.34,.68);let C=e(a,w,.486,x*1.02);c.push(C);let T=(M,S,v,I)=>{o(C,0,0,x*v,M,S,I).rotation.x=Math.PI/2};T(.482,.338,0,1382705),T(.372,.348,0,p),T(.332,.35,0,d);for(let M=0;M<10;M++){let S=e(C,0,0,x*.181);S.rotation.z=M*Math.PI/5,n(S,.177,0,0,.32,.074,.019,p).rotation.z=.22*x}T(.113,.39,0,u),T(.065,.4,0,g)}s(a,[[-2.56,.74,.4*x],[-2.47,.79,.69*x],[-2.21,.856,.9*x]],.081,d),s(a,[[-2.601,.781,.41*x],[-2.5,.837,.71*x],[-2.19,.917,.91*x]],.046,g),s(a,[[2.58,.77,.31*x],[2.48,.79,.69*x],[2.25,.84,.89*x]],.07,16075378)}s(a,[[-2.52,.45,-.67],[-2.607,.41,0],[-2.52,.45,.67]],.058,d),s(a,[[-1.02,1.6,-.72],[-1.17,1.61,0],[-1.02,1.6,.72]],.034,u),s(a,Array.from({length:17},(x,w)=>[-.766+.07*Math.cos(w*Math.PI/8),1.42+.19*Math.cos(w*Math.PI/8),.485+.207*Math.sin(w*Math.PI/8)]),.04,d);for(let x of[-1,1])for(let w=0;w<4;w++)f.push(n(h,0,.014,x*1.63,.81,.018,.078,12172530,.009));return{seat:_,world:h,update(x){a.position.y=.016*Math.sin(x*8),a.rotation.z=.006*Math.sin(x*5);for(let w of c)w.rotation.z=6*x;f.forEach((w,C)=>{w.position.x=(C*1.72+x*2.89)%6.88-3.44,w.scale.x=Math.max(.001,Math.min(1,(3.43-Math.abs(w.position.x))*2.3))})}}}var jt=Math.PI,{sin:ct,cos:Kt,abs:dn,pow:kr}=Math,Br=16755142,Al=16741538,ji=16770444,un=1060458,zr=(l,t)=>Math.sign(l)*kr(dn(l),t),Yt=l=>Math.max(0,Math.min(l,1)),ci=(l,t,e,n=e)=>Math.exp(-((l/e)**2+(t/n)**2)),kn=l=>(l=Yt(l),l*l*(3-2*l));function Vr({actors:l,group:t,obj:e,shape:n,shadow:i,view:s,rot:r,box:o}){let h={};function a(R,W,rt=0,ut=0,At=0){let b=new ni;return b.name=W,b.position.set(rt,ut,At),R.add(b),h[W]=b,b}let c=a(l,"root"),f=a(c,"body"),d=a(f,"hips"),u=.00206;d.scale.setScalar(u);let p=a(d,"head",0,684,0),m=t(p,0,-684,0),g=a(d,"grip",0,289,335),_=t(g),y=t(d),x=[],w=[],C=[],T=[],M=new L,S=0;function v(R,W,rt,ut=.26,At=4){return e(R,n("courier"+S++,()=>W),rt,0,0,0,ut,At)}function I(R,W,rt,ut,At=.7,b=()=>0,N=.26,O=4){let U=W.map(()=>new L),F=W.map(H=>new L(...H)),G=rt.map(([H,V,q])=>{let nt=F[V].clone().sub(F[H]).cross(F[q].clone().sub(F[H])).normalize();if(nt.lengthSq())for(let tt of[H,V,q])U[tt].add(nt);return nt});U.forEach(H=>H.normalize());let k=new Map;rt.forEach(([H,V,q,nt],tt)=>{if(!G[tt].lengthSq())return;let ft=nt??ut;k.has(ft)||k.set(ft,{pos:[],n:[],shade:[]});let{pos:Ot,n:bt,shade:Nt}=k.get(ft);if((R===m||R===d)&&[H,V,q].some(Ct=>F[Ct].z>112)){let at=function(pt,Pt,P,B){if(!B){for(let[yt,lt]of[pt,Pt,P])Ot.push(yt.x,yt.y,yt.z),bt.push(lt.x,lt.y,lt.z),Nt.push(Yt(b(yt.x,yt.y,yt.z)));return}let j=(yt,lt)=>[yt[0].clone().lerp(lt[0],.5),yt[1].clone().lerp(lt[1],.5)],st=j(pt,Pt),X=j(Pt,P),ot=j(P,pt);at(pt,st,ot,B-1),at(Pt,X,st,B-1),at(P,ot,X,B-1),at(st,X,ot,B-1)},Ct=[H,V,q].map(pt=>[F[pt],U[pt].clone().lerp(G[tt],At).normalize()]);at(...Ct,3);return}for(let Ct of[H,V,q]){let at=U[Ct].clone().lerp(G[tt],At).normalize();Ot.push(...W[Ct]),bt.push(...at.toArray()),Nt.push(Yt(b(...W[Ct])))}});for(let[H,{pos:V,n:q,shade:nt}]of k){let tt=new me;tt.setAttribute("position",new Vt(V,3)),tt.setAttribute("normal",new Vt(q,3)),tt.ao=nt,v(R,tt,H,H===un?.95:N,H===un?5:O)}}function E(R,W,rt,ut,At,b,N,O){let U=W.flat(),F=[],G=W[0].length;for(let k=0;k<W.length-1;k++)for(let H=0;H<G;H++){let V=k*G+H,q=k*G+(H+1)%G,nt=q+G,tt=V+G,ft=N?.(H,k);(H+k)%2?F.push([V,q,nt,ft],[nt,tt,V,ft]):F.push([V,q,tt,ft],[q,nt,tt,ft])}I(R,U,F,rt,ut,At,b,O)}function z(R,W,rt,ut=16,At=1,b=.72,N,O=.25){let U=W.map(([F,G,k,H=0,V=0,q=0])=>Array.from({length:ut},(nt,tt)=>{let ft=(tt+q)*2*jt/ut;return[H+G*zr(ct(ft),At),F,V+k*zr(Kt(ft),At)]}));E(R,U,rt,b,N,O)}function A(R,W,rt,ut,At,b,N,O,U=12,F=8,G=.68,k,H=.22,V=4){let q=Array.from({length:F+1},(nt,tt)=>{let ft=jt*(tt/F-.5);return Array.from({length:U},(Ot,bt)=>{let Nt=(bt+tt%2*.24)*2*jt/U;return[W+At*Kt(ft)*ct(Nt),rt+b*ct(ft),ut+N*Kt(ft)*Kt(Nt)]})});E(R,q,O,G,k,H,void 0,V)}function D(R,W,rt,ut,At,b,N,O,U,F){let G=new yn(new cn(W.map(H=>new L(...H))),At,rt,b,!1),k=Array.from({length:At+1},(H,V)=>Array.from({length:b},(q,nt)=>{let tt=(V*(b+1)+nt)*3;return Array.from(G.attributes.position.array.slice(tt,tt+3))}));E(R,k,ut,N,O,U,void 0,F)}let $=i(c,.17,-.05,1.58,.72,.22,.002),Y=i(c,0,0,1.01,.41,.36,.004);for(let R of[$,Y])R.form.col=5457273;z(m,[[365,0,0],[382,174,166],[425,310,280,0,0,.13],[524,404,352,0,0,-.09],[644,432,377,0,0,.08],[756,407,361,0,0,-.12],[849,347,308,0,0,.16],[919,240,225],[960,126,119,0,0,-.16],[969,0,0]],Br,16,.94,.77,(R,W,rt)=>.68*Yt((495-W)/108)+Yt(rt/120)*(.31*ci(dn(R)-198,W-664,99,98)+.09*ci(dn(R)-196,W-655,117,122)+.18*ci(R,W-524,96,24))+.17*ci(dn(R)-166,W-925,120,54),.37);for(let R of[-1,1]){let W=a(p,R<0?"earL":"earR",R*175,211,0),rt=t(W,-R*175,-895,0);w.push(W);let ut=[],At=[-1,-.85,-.65,-.48,-.245,0,.245,.48,.65,.85,1];for(let O=0;O<11;O++){let F=function(G,k){let H=dn(G),V=Math.max(0,1-(H/.46)**2),q=1-H**1.54,[nt,tt,ft,Ot]=[[776,169,177,121],[936,172,166,130],[998+q*61,166,159,124],[1030+q*99,159,153,117],[1041+(H<.5?117+26*V:72*q),154,146,112],[1054+q*154,151,144,106],[1176+q*97,142,117,84],[1276+q*39,135,86,62],[1347+q*12,128,55,42],[1372,125,31,25],[1388,124,0,0]][O],bt=[1,1,.92,.72,.405,1,1,1,1,1,1][O],Nt=G*(H<.51?bt:1);return[R*(tt+ft*Nt),nt,18+(k?-1:1)*Ot*kr(Math.max(0,1-Nt*Nt),.41)+(k?0:9*V*(O<5))]},U=[];for(let G of At)U.push(F(G,!1));for(let G of At.slice(1,-1).reverse())U.push(F(G,!0));ut.push(U)}E(rt,ut,Br,.77,(O,U,F)=>.35*Yt((92-dn(O))/90)*Yt((1200-U)/180)+.09*Yt((960-U)/60),.21,(O,U)=>U>=5?Al:U<4&&O>=3&&O<7?ji:16755400);let b=t(m,R*193,674,339);b.rotation.y=R*.305,C.push(b);let N=[];for(let O=0;O<=22;O++){let U=jt*(O/22-.5),F=(R<0?-.29:-.54)*Kt(U),G=[];for(let k=0;k<32;k++){let H=k<7?-jt/2+(F+jt/2)*k/7:k<18?F+(jt/2-F)*(k-7)/11:jt/2+jt*(k-18)/14;G.push([94*Kt(U)*ct(H),96*ct(U),54*Kt(U)*Kt(H)])}N.push(G)}E(b,N,ji,.035,(O,U,F)=>.28*Yt(1-F/28),.31,O=>O<7||O>24?ji:un)}let it=t(m,0,535,352);D(it,[[-83,18,-7],[-74,0,-4],[-52,-10,0],[-24,-8,3],[0,9,4],[24,-8,3],[52,-10,0],[74,0,-4],[83,18,-7]],13.4,un,32,10,.08,()=>0,.53,5);for(let R of[-1,1])A(it,R*83,18,-7,13.5,13.5,13.5,un,12,9,.04,()=>0,.53,5);z(d,[[50,0,0],[63,117,101],[107,191,158],[188,230,190],[284,237,196],[359,213,169],[443,158,128],[464,0,0]],16751805,14,.94,.73,(R,W,rt)=>.7*Yt((W-237)/180)+.33*ci(R,W-259,193,116)*Yt(rt/80)+.16*Yt((115-W)/48));for(let R of[-1,1]){let W=a(d,R<0?"footL":"footR",R*108,0,0);T.push(W),z(W,[[0,0,0,0,43],[6,47,89,0,62],[20,61,103,0,60],[43,67,109,0,56],[66,69,100,0,48],[88,70,85,0,20],[111,65,67,0,-1],[134,0,0]],16751037,12,.91,.69,(O,U,F)=>Yt(U/117)*.65+.31*Yt(1-U/23)),i(c,R*108*u,.08,.239,.276,.69,.006).form.col=6698325;let rt=a(d,R<0?"shoulderL":"shoulderR",175*R,333,38);x.push(rt);let ut=a(rt,R<0?"pawL":"pawR",57*R,-157,30);z(rt,[[-204,0,0,57*R,31],[-167,59,61,63*R,32],[-123,66,65,53*R,27],[-65,59,57,35*R,14],[-5,47,54,4*R,0],[26,0,0,0,-5]],16751552,11,.94,.71,(O,U,F)=>.42*Yt((U+75)/93)),A(ut,5*R,-15,7,60,56,61,16751552,11,7,.68);let At=t(y),b=[[153,351,57,49],[186,309,118,74],[192,285,203,81],[167,272,285,74],[127,266,344,58],[99,268,368,38],[86,267,376,0]],N=b.map(([O,U,F,G],k)=>{let[H,,V]=b[Math.max(0,k-1)],[q,,nt]=b[Math.min(k+1,b.length-1)],tt=Math.atan2(q-H,nt-V);return Array.from({length:10},(ft,Ot)=>{let bt=Ot*jt/5;return[R*(O+G*Kt(bt)*Kt(tt)),U+G*ct(bt),F-G*Kt(bt)*ct(tt)]})});E(At,N,16751037,.74,(O,U,F)=>.38*Yt((210-F)/130)+.06*Yt((247-U)/57))}let J=16774388,Q=16775927,et=[[-141,-103,0],[141,-103,0],[141,103,0],[-141,103,0]],ht=[...et,...et.map(([R,W])=>[R,W,-14])],mt=[[0,1,2],[2,3,0],[6,5,4],[4,7,6]];for(let R=0;R<4;R++){let W=(R+1)%4;mt.push([W,R,R+4],[W,R+4,W+4])}I(_,ht,mt,J,1,(R,W)=>.054+.09*Yt(-W/120),.12);for(let R=0;R<6;R++){let W=82+R*2.35;I(_,[[-141,W,1+R],[0,W-114,1+R],[141,W,1+R],[141,W+3,1+R],[-141,W+3,1+R]],[[0,1,2],[0,2,3],[0,3,4]],J,1,()=>.078+R*.048,.05)}I(_,[[-141,103,10],[-140,94,10],[-4,-11,13],[4,-11,13],[140,94,10],[141,103,10],[0,102,11]],[[0,1,6],[1,2,6],[2,3,6],[3,4,6],[4,5,6]],Q,1,()=>0,.29);let Tt=a(d,"tail",0,122,-139),wt=[[0,17,0,0,41,42],[120,-4,-81,6,49,52],[231,5,-106,-12,56,54],[333,39,-92,-30,56,57],[412,99,-56,-49,41,59],[460,191,-5,-60,22,62],[484,303,48,-65,9,65],[493,418,89,-66,5,68],[505,515,127,-70,19,72],[532,587,164,-74,45,87],[571,623,191,-62,76,108],[617,649,213,-44,105,126],[669,665,232,-22,113,134],[724,665,248,2,125,132],[770,650,260,24,121,117],[810,626,270,30,97,87],[841,607,276,24,62,54],[861,598,279,0,0,0]].map(([R,W,rt,ut,At,b])=>Array.from({length:12},(N,O)=>{let U=O*jt/6;return[R+ut*Kt(U),W+At*Kt(U),rt+b*ct(U)]}));E(Tt,wt,16354229,.69,(R,W)=>.38*Yt((276-R)/160)+.08*Yt((W-460)/70)*Yt((620-W)/90),.26,Lt);function Lt(R,W){return W>=10?ji:16354229}let xt=a(g,"book");for(let R of[-1,1]){let W=t(xt,R*71,0,0);if(W.rotation.y=-R*.29,o(W,0,0,0,145,183,28,16774631,7),o(W,0,0,16,151,194,10,8485853,4),o(W,0,0,22,125,165,3,12171007,4),R===1){o(W,0,16,25,69,43,3,16775151);for(let rt of[-1,1])o(W,rt*17,25,28,41,6,4,15169966).rotation.z=rt*.55}}o(xt,0,0,3,19,193,39,6773416,7);let Jt=[[],[]];for(let R=0;R<2;R++)for(let W of[-1,1]){let rt=t(m,W*193,670,357);rt.rotation.y=W*.38;let ut=R?29:-14;D(rt,[[-78,0,0],[-48,ut*.74,8],[0,ut,12],[48,ut*.74,8],[78,0,0]],13,un,12,8,.1,()=>0,.4,5);for(let At of[-78,78])A(rt,At,0,0,13,13,13,un,9,6,.2,()=>0,.4,5);Jt[R].push(rt)}let dt=a(m,"jaw",0,524,364);A(dt,0,0,0,43,43,16,un,16,10,.15,()=>0,.36,5);let Ft=t(dt);A(Ft,0,-20,14,25,12,5,16744611,14,8,.21);let Xt=a(g,"cup"),$t=[];z(Xt,[[-85,0,0],[-81,83,83],[-71,98,98],[61,124,113],[75,124,113],[75,111,99],[57,109,99],[57,0,0]],10018293,18,1,.35),A(Xt,0,62,0,109,4,98,11359035),D(Xt,[[102,42,0],[158,42,0],[167,-9,0],[103,-49,0]],14,7983086,12,8,.26,()=>0,.24,4);for(let R of[-1,1])A(Xt,15*R,0,113,13,35,6,16776410);for(let R=0;R<3;R++){let W=t(Xt);A(W,0,0,0,13,16,13,16774893,7,6),$t.push(W)}let Et=new Map([["letter",_],["book",xt],["cup",Xt]]),Dt=t(c);for(let R of[-1,1]){let W=t(Dt);W.rotation.z=R*jt/4,A(W,0,0,0,.052,.19,.043,16769134,8,8,.48,()=>0,.4,1)}A(Dt,0,0,0,.091,.091,.09,16776925,10,10,.5,()=>0,.6,1);let re=Array.from({length:5},()=>{let R=t(Dt);return A(R,0,0,0,.025,.025,.025,16756022,7,7,.5,()=>0,.4,1),R}),ae=t(c);for(let R of[-1,1]){let W=t(ae);W.rotation.z=-R*.73,A(W,R*.037,0,0,.083,.145,.066,16733845)}let zt=t(xt);o(zt,70,0,-17,139,177,4,16773055,1);function St(R,W){if(Et.has(R))throw Error("Duplicate prop");g.add(W),Et.set(R,W)}function fe(R,W,rt,ut,At,b,N={}){let O=N.ride,U=ut||O?{face:N.face||"neutral",prop:N.prop||"none",speed:0,stride:0,x:0,z:0,yaw:0,headTurn:0,read:0,focus:0,action:O?"ride":"pose",grip:N.prop&&N.prop!=="none"?1:0,release:0,offer:0}:N.life,{nap:F=0,stretch:G=0,eager:k=0,play:H=0,swat:V=0,hop:q=0,rest:nt=0,groom:tt=0,sip:ft=0,tea:Ot=0,friend:bt=0,extra:Nt=0,check:Ct=0}=U,at=U.pet||0,pt=ct(2.17*R+.21*ct(R*.71)),Pt=Math.pow(Math.max(0,Kt(R*2.5+.47*ct(R*2.2))),19),P=tt*(.56+.42*ct(7.31*nt)),B=F*(.72+.27*ct(nt*1.72)),j=q+.06*Nt*(1+ct(R*13)),st=H*(1-U.focus);Dt.visible=st>.01,Dt.position.set(1.42*U.track||0,1.06+.57*Kt(nt*2.34)+V*.44,1.07),Dt.scale.setScalar(.03+st*(.96+.16*ct(R*9))),Dt.rotation.z=.36*ct(R*3),re.forEach((_t,Gt)=>{let Le=(Gt*.2+R*1.32)%1;_t.position.set(.31*ct(7*Gt)*Le,-.42*Le,.31*Kt(7*Gt)*Le),_t.scale.setScalar(ct(Le*jt))}),ae.visible=!ut&&b<1.54&&b>.01,ae.position.set(-.93+.13*ct(b*4),1.85+b*.66+.15*at*ct(4*R),.69),ae.scale.setScalar(Math.max(.001,ct(jt*Yt(b/1.54)))*(1+Nt*.45)),$t.forEach((_t,Gt)=>{let Le=(Gt/3+R*.71)%1;_t.position.set(53*ct(Gt*4+Le*1.4),84+Le*143,84+Le*31),_t.scale.setScalar(.01+ct(Le*jt))}),zt.rotation.y=-jt*kn((nt-2.23)/.91),zt.visible=U.read>.5&&nt>2.23&&nt<3.14;let{action:X,read:ot,offer:yt,release:lt,speed:ye,stride:te,headTurn:Ge}=U,qt=ct(jt*Yt(b/1.18))**2,ee=ct(jt*Yt(b/.54)),kt=ut?R*.8:R*1.8,ne=ct(kt*1.53),ce=ut?.3:1,Te=at||b<1.1?"happy":U.face,We=Te==="curious",Pe=Te==="sleepy",oe=Te==="talk",ve=Te==="surprise",Xe=Te==="happy",bn=!(ut&&N.fixed)&&(ut?dn(ct((R+1.3)*.933))<.067:U.blink),Me=Xe||Pe||bn,gt=ct(te)*ye*(1-U.focus);c.position.set(U.x,0,U.z),c.rotation.y=U.yaw,f.position.set(.041*gt+.034*k*ct(nt*7),.14*ee+.045*dn(gt)+j,0),d.scale.y=u*(1+(ut?0:.008*pt)+.072*G-.055*F-.06*q),d.position.y=-.025*F,f.rotation.z=-.049*gt;for(let _t=0;_t<2;_t++){let Gt=2*_t-1;T[_t].position.z=O?142:gt*Gt*97+F*108,T[_t].position.y=O?43:F*24+(1-U.focus)*ye*Math.max(0,Gt*Kt(te))*78,T[_t].rotation.x=O?-.62:.31*Gt*gt-F*.59,x[_t].scale.y=1+.34*G+.22*V,x[_t].position.z=38+74*G+55*V,x[_t].rotation.x=O?-1.44:.54*Gt*gt+.07*ct(kt+_t)-.13-1.13*G-.89*V-.75*Ct*(.75+.25*ct(nt*9+_t*jt))-(_t?1.51*tt:0)-.45*F,x[_t].rotation.z=Gt*(.05+.046*ct(kt+_t)+1.05*G+.42*k+(_t?1.03*V+1.17*bt+.62*tt+.66*P+1.75*qt+.65*Number(oe):.25*qt)),C[_t].visible=!Me,C[_t].scale.set(ve?1.04:1,ve?1.14:We&&_t===0?.9:1,1),Jt[0][_t].visible=Me&&!Xe,Jt[1][_t].visible=Xe,w[_t].rotation.z=Gt*(.03*ct(kt*1.13+_t)*ce+.12*qt-.06*Number(ve)+.12*Number(Pe)+.21*Pt*(_t?.4:1)+.13*F+.15*G+.16*at-.086*V)}p.position.y=684+5*ne*ce-46*B+15*G+3*pt*ce,p.rotation.set((ut?0:O?-.12:-.303)+ce*.029*ct(kt)+.19*ot-.2*(U.stars||0)+.26*B-.19*G-.092*ft-.17*st*Kt(nt*2.34)+.18*st+.12*P+.047*bt*ct(nt*9)+.1*Number(Pe)+.031*Number(oe)*ct(7*kt)-.1*qt,Ge+ce*(.11-.08*F)*ct(kt*.71)+.065*ot*ct(kt*1.75)+.18*tt,ce*.042*ct(kt*.9)+.17*qt+.15*Number(We)-.105*Number(Pe)-.19*B-.1*V-.14*P+.19*at*ct(4*R)),Tt.visible=!O,Tt.rotation.x=ce*(.117-.085*F)*ct(kt*1.3-.4)-.092*gt+.16*F,Tt.rotation.z=ce*.047*ct(kt)+.16*qt+.086*gt-.31*F+.08*G+.14*k*ct(nt*6.3)+.14*V,Tt.rotation.y=.13*ce*ct(kt*.72)+.14*Pt+.19*st*ct(nt*4)-.32*F,it.visible=!ve&&G<.65,it.scale.set(Xe?1.1:1,oe?.79:1,1),dt.visible=ve||oe||G>.65,dt.position.y=ve||G>.65?534:504,dt.scale.set(ve?.77:1,ve?.94:G>.65?G:.37+.33*(1+ct(R*16+ct(R*5))),1),Ft.visible=oe;let Ht=U.grip>.12&&!O;for(let _t of x)_t.visible=!Ht;y.visible=Ht,g.visible=Ht;for(let[_t,Gt]of Et)Gt.visible=_t===U.prop;let qe=4*ne*ce+22*qt+28*yt+22*ot+96*ft;if(y.position.y=qe,g.position.set(0,289+qe+lt*112+156*ct(lt*jt),335+lt*176+20*ot+103*ft),g.rotation.x=-.24*ct(lt*jt)-.17*ot-.29*ft,g.scale.setScalar(Math.max(.001,U.grip*(1-.48*lt)*(1-kn((lt-.88)/.12)))),Y.scale.x=1.02-ee*.26-q*.6+.13*F,c.children.forEach(_t=>{_t.form?.mode===3&&(_t.visible=!O)}),U.peek!=null){let _t=U.peek,Gt=kn((_t-.12)/1.12)*(1-kn((_t-3.01)/1.14)),Le=is=>Math.exp(-Math.pow((_t-is)/.108,2)),Hn=Le(1.72)+Le(2.2),Qs=4.1,tr=-.82,er=Qs*Kt(.441)-tr*ct(.441);if(c.position.lerp(new L(-er*ct(rt),tr*Kt(.441)+Qs*ct(.441)-1.45,er*Kt(rt)),Gt),c.rotation.y+=Math.atan2(ct(-rt-c.rotation.y),Kt(-rt-c.rotation.y))*Gt,c.scale.setScalar(1+Gt*1.16),f.rotation.x=-.25*Gt,f.position.y+=Gt*(.04*Hn-.24+.028*ct(5*_t)),p.rotation.y*=1-Gt,p.rotation.z+=Gt*(.1+.065*ct(4*_t)),p.rotation.x+=.09*Gt,Y.visible=Gt<.06,Gt>.28){y.visible=g.visible=!1;for(let is of x)is.visible=!0}let En=x[1],hi=kn((_t-.88)/.54)*(1-kn((_t-2.42)/.52));En.rotation.x+=(-2.52+.92*Hn-En.rotation.x)*hi,En.rotation.z+=(.88+.12*Hn-En.rotation.z)*hi,En.position.z+=hi*(30+25*Hn),En.scale.y+=.28*hi+.16*Hn}else c.scale.setScalar(1),f.rotation.x=0;return U}return{scene:c,unit:u,tick:fe,joints:h,attach:St,anchor(R){return M.set(0,312,0).applyMatrix4(p.matrixWorld).applyMatrix4(s),{front:r.elements[2]*c.position.x+r.elements[10]*c.position.z>.22,x:.5+M.x/R,y:.5-M.y/R*852/736,r:1.03/R,h:1.31/R}}}}var li=new L;function Be(l,t,e,n,i,s){let r=2*Math.PI*i/4,o=Math.max(s-2*i,0),h=Math.PI/4;li.copy(t),li[n]=0,li.normalize();let a=.5*r/(r+o),c=1-li.angleTo(l)/h;return Math.sign(li[e])===1?c*a:o/(r+o)+a+a*(1-c)}var Qi=class l extends xn{constructor(t=1,e=1,n=1,i=2,s=.1){let r=i*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let h=new L,a=new L,c=new L(t,e,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,p=f.length/6,m=new L,g=.5/r;for(let _=0,y=0;_<f.length;_+=3,y+=2)switch(h.fromArray(f,_),a.copy(h),a.x-=Math.sign(a.x)*g,a.y-=Math.sign(a.y)*g,a.z-=Math.sign(a.z)*g,a.normalize(),f[_+0]=c.x*Math.sign(h.x)+a.x*s,f[_+1]=c.y*Math.sign(h.y)+a.y*s,f[_+2]=c.z*Math.sign(h.z)+a.z*s,d[_+0]=a.x,d[_+1]=a.y,d[_+2]=a.z,Math.floor(_/p)){case 0:m.set(1,0,0),u[y+0]=Be(m,a,"z","y",s,n),u[y+1]=1-Be(m,a,"y","z",s,e);break;case 1:m.set(-1,0,0),u[y+0]=1-Be(m,a,"z","y",s,n),u[y+1]=1-Be(m,a,"y","z",s,e);break;case 2:m.set(0,1,0),u[y+0]=1-Be(m,a,"x","z",s,t),u[y+1]=Be(m,a,"z","x",s,n);break;case 3:m.set(0,-1,0),u[y+0]=1-Be(m,a,"x","z",s,t),u[y+1]=1-Be(m,a,"z","x",s,n);break;case 4:m.set(0,0,1),u[y+0]=1-Be(m,a,"x","y",s,t),u[y+1]=1-Be(m,a,"y","x",s,e);break;case 5:m.set(0,0,-1),u[y+0]=Be(m,a,"x","y",s,t),u[y+1]=1-Be(m,a,"y","x",s,e);break}}static fromJSON(t){return new l(t.width,t.height,t.depth,t.segments,t.radius)}};var _e=Math.PI,Rt=Math.sin,He=Math.cos,Ys=Math.abs,Ie=16775675,ts=16772538;var Zs=2105425,Hr={morning:["#7b9fef","#a8dcff","#ffdcdb","#ffe69e",1,.985,.94],noon:["#4f59dd","#7da6ff","#aeceff","#ffbdf6",1,1,1],dusk:["#5146b4","#ef84ac","#ffc88d","#ff9a92",1,.86,.82],night:["#171a68","#4c48c1","#704bd4","#eea2f7",.78,.79,.99],late:["#101447","#272e8a","#4a4eac","#9064de",.56,.61,.89]};function Rl(l,t){let e=Hr[t],n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),s=i.createLinearGradient(80,0,400,512);e.slice(0,4).forEach((c,f)=>s.addColorStop(f/3,c)),i.fillStyle=s,i.fillRect(0,0,512,512);let r=8578,o=()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296;function h(c,f,d,u){let p=i.createRadialGradient(c,f,0,c,f,d);p.addColorStop(0,u),p.addColorStop(1,"transparent"),i.fillStyle=p,i.fillRect(c-d,f-d,2*d,2*d)}i.globalCompositeOperation="lighter";for(let c=0;c<(t==="late"?90:t==="night"?165:63);c++){let f=o()*512;h(f,396-.51*f+100*(o()+o()-1),o()*73+12,"#fa62bc20")}for(let c=0;c<560;c++){let f=512*o(),d=512*o(),u=o()*1.6;i.fillStyle="rgba(232,247,255,"+(.32+o()*.68)+")",i.beginPath(),i.arc(f,d,u,0,_e*2),i.fill(),c%29===0&&(h(f,d,17,"#e5a2ffad"),i.fillRect(f-6,d-1,12,2),i.fillRect(f-1,d-8,2,16))}i.globalCompositeOperation="source-over",i.translate(...{morning:[312,201],noon:[271,141],dusk:[284,227],night:[289,173],late:[224,155]}[t]),i.rotate(-.38);let a=i.createLinearGradient(0,-48,0,46);a.addColorStop(0,"#fff7dc"),a.addColorStop(.55,"#ffb4e3"),a.addColorStop(1,"#9870ed"),h(0,0,96,"#ffbfed99"),i.fillStyle=a,i.beginPath(),i.arc(0,0,44,0,2*_e),i.fill(),i.strokeStyle="#ffefc7",i.lineWidth=5,i.beginPath(),i.ellipse(0,0,79,16,0,-1,_e+1),i.stroke(),new Uint8Array(l.memory.buffer,l.stars(),512*512*4).set(i.getImageData(0,0,512,512).data)}async function Gr(l){let{instance:t}=await WebAssembly.instantiate(await(await fetch("room.wasm?m=12")).arrayBuffer()),e=t.exports,n=e.memory.buffer,i=new Float32Array(n,e.matrix(),25),s=new Mt,r=new pe,o="",h=gi(),a=0,c=0,f=new Float32Array(n,e.contact(),24e4),d=new Map,u=new Float32Array(n,e.geometry(),24e4*6),p=new Uint32Array(n,e.tris(),6e5);function m(b,N){if(d.has(b))return d.get(b);let O=N(),U=O.attributes.position,F=O.attributes.normal,G={v:a,n:U.count,t:c,count:O.index?.count||U.count};if(a+G.n>24e4||c+G.count>6e5)throw Error("Room geometry capacity exceeded");for(let k=0;k<U.count;k++,a++)u.set(U.array.subarray(k*3,k*3+3),a*6),u.set(F.array.subarray(k*3,k*3+3),a*6+3),O.ao&&(f[a]=O.ao[k]);if(O.index)p.set(O.index.array,c);else for(let k=0;k<G.count;k++)p[c+k]=k;return c+=G.count,d.set(b,G),G}function g(b,N=0,O=0,U=0){let F=new en;return b.add(F),F.position.set(N,O,U),F}function _(b,N,O,U,F,G,k=.16,H=0){let V=new Ve;return b.add(V),V.position.set(U,F,G),V.form={...N,col:O,gloss:k,mode:H},V}function y(b,N,O,U,F,G,k,H,V=0,q=.24){let nt=V?m([F,G,k,V].join(","),()=>new Qi(F,G,k,1,V)):m("box",()=>new xn),tt=_(b,nt,H,N,O,U,q);return V||tt.scale.set(F,G,k),tt}function x(b,N,O,U,F,G,k,H,V=.22){let q=_(b,m("egg",()=>new Bn(1,20,14)),H,N,O,U,V);return q.scale.set(F,G,k),q}function w(b,N,O,U,F=.25){let G=m(JSON.stringify(N)+"r"+O,()=>new yn(new cn(N.map(k=>new L(...k))),Math.max(8,N.length*2),O,7,!1));return _(b,G,U,0,0,0,F)}function C(b,N,O,U,F,G,k,H=F){let V=_(b,m("c"+H/F,()=>new ii(1,H/F,1,24)),k,N,O,U);return V.scale.set(F,G,F),V}let T=(b,N,O)=>{let U=Math.min(1,Math.max(0,(b-N)/(O-N)));return U*U*(3-2*U)},M=(b,N,O,U,F)=>T(b,N,O)-T(b,U,F),S=(b,N,O)=>b+Math.atan2(Rt(N-b),He(N-b))*O,v=(b,N,O,U,F,G=.4,k=.018)=>{let H=_(b,m("shadow",()=>new oi(2,2).rotateX(-_e/2)),10037113,N,k,O,G,3);return H.scale.set(U,1,F),H},I=new en,E=new en,z=g(I,-2.87,0,0),A=g(I,0,0,-2.87),D=g(I,-2.87,0,0),$=g(I,0,0,-2.87);D.rotation.y=_e/2,z.rotation.y=_e/2;let Y=g(I);y(Y,0,-.16,0,6.07,.3,6.07,16351941,.075,.8);for(let b=0;b<8;b++)for(let N=0;N<8;N++)y(Y,(b-3.5)*.75,-.036,(N-3.5)*.75,.748,.073,.748,(b+N)%2?16750278:16756441,.022,.36);for(let b of[-1,1]){for(let N of[-.258,-.042])y(Y,0,N,3.028*b,5.97,.019,.014,16771326),y(Y,3.028*b,N,0,.014,.019,5.97,16771326);for(let N=1;N<8;N++)y(Y,(N-4)*.75,-.15,3.032*b,.012,.22,.012,16767487),y(Y,3.032*b,-.15,(N-4)*.75,.012,.22,.012,16767487)}function it(b,N,O,U,F,G){let k=g(b,N,O,U);y(k,0,0,0,F,F,F,G,.04,.77);for(let H of[-1,1])for(let V of[-1,1])y(k,0,H*F/2,V*F/2,F,.018,.018,16772863),y(k,H*F/2,0,V*F/2,.018,F,.018,16772863),y(k,H*F/2,V*F/2,0,.018,.018,F,16772863);return k}let K=[[-2.3,1.91,.57],[2.18,-2.22,.62],[1.99,1.75,.51],[-1.12,2.44,.32],[-1.95,-1.85,.49],[2.44,.21,.34]].map(([b,N,O],U)=>it(E,b,-.75,N,O,U%2?15112935:11841532));y(Y,0,-.42,0,4.12,.42,4.12,12355042,.09,.8);function J(b,N,O,U,F,G,k=!1){let H=g(b,N,0,0),V=Array.from({length:33},(ft,Ot)=>[O*.5*He(Ot*_e/32),U+F*Rt(Ot*_e/32),0]),q=m("arch"+O,()=>{let ft=new me,Ot=[],bt=[];for(let Nt=0;Nt<V.length;Nt++){let[Ct,at]=V[Nt];if(Ot.push(Ct/O,-.5,0,Ct/O,at/(U+F)-.5,0),Nt){let pt=2*Nt;bt.push(pt-2,pt-1,pt,pt,pt-1,pt+1)}}return ft.setIndex(bt),ft.setAttribute("position",new Vt(Ot,3)),ft.computeVertexNormals(),ft});_(H,q,G,0,(U+F)/2,0,.08,k?2:1).scale.set(O,U+F,1);let tt=[[O/2,.01,0],[O/2,U*.88,0],...V,[-O/2,U*.88,0],[-O/2,.01,0]];if(w(H,tt,.105,k?9864174:15434689,.68),w(H,tt,.043,k?15782655:16766185,.55).position.z=.088,w(H,tt,.023,Ie,.15).position.z=.124,!k){for(let ft of[-1,0,1]){let Ot=U+F*Math.sqrt(1-ft*ft*.31);y(H,ft*O*.277,Ot/2,.03,.061,Ot,.075,14385595,.016),y(H,ft*O*.277,Ot/2,.075,.022,Ot,.015,16774907)}y(H,0,U*.94,.05,O,.062,.075,14189765,.012),y(H,0,U*.94,.09,O,.02,.02,Ie)}y(H,0,.12,.1,O+.14,.19,.25,16754644,.038)}J(z,.36,4.63,2.31,1.09,16767981),J(A,.12,3.65,2.05,1.47,5652906,!0);for(let[b,N,O]of[[z,-2.39,1],[A,2.48,.95],[A,-2.44,.84]])y(b,N,.49,0,O,.97,.11,16760031,.035,.59),y(b,N,.97,0,O,.055,.15,16772351,.018,.75);let Q=g(z,1.19,.02,.37);y(Q,0,1.01,0,2.09,2,.51,13588376,.05);for(let b of[1.37,2.03,.71])y(Q,0,b,.02,2.18,.072,.62,16755924,.022);for(let b=0;b<11;b++)for(let N of[0,1]){let O=.35+.19*Ys(Rt(b*4+N));y(Q,-.89+b*.174,.75+N*.66+O*.5,.29,.146,O,.22,[14385339,16225731,11113179,16761565,16764060][(b+N*3)%5],.013),y(Q,-.89+b*.174,.84+N*.66,.405,.116,.025,.016,16772341)}let et=g(D,.58,0,1.09);v(et,0,0,1.75,.91,.55),y(et,0,.43,-.51,2.63,.94,.37,16082590,.16),y(et,0,.29,0,2.64,.36,1.04,15160727,.13);for(let b of[-1,1]){y(et,b*.525,.86,-.4,1.05,.79,.33,16746676,.15).rotation.x=-.13,y(et,b*.52,.53,.05,1.03,.25,.92,16751300,.11),y(et,b*1.2,.57,0,.35,.73,1.14,16744624,.11);for(let N of[-1,1])C(et,b*1.03,.095,N*.37,.071,.19,13587357)}y(et,.68,.88,-.09,.57,.52,.24,ts,.116).rotation.z=.25;let ht=g(z,-1.76,0,.49);v(ht,0,0,.64,.57),C(ht,0,.35,0,.36,.66,12100078,.26),C(ht,0,.65,0,.38,.074,16569850),C(ht,0,.69,0,.31,.024,7627949);for(let b=0;b<9;b++)C(ht,0,.76+b*.17,0,.09,.17,b%2?7625640:8877254,.128);for(let b=0;b<12;b++){let N=g(ht,0,2.12,0);N.rotation.y=b*2.4;let O=[],U=[];for(let F=0;F<=9;F++){let G=F/9,k=.158*Rt(G*_e)**.74,H=.62*Rt(2.9*G)+G*(b%2?.47:-.28),V=G*(b%2?.66:1.02);if(O.push(V,H,-k,V,H+.55*k,0,V,H,k),F)for(let q=0;q<2;q++){let nt=F*3+q;U.push(nt-3,nt-2,nt,nt,nt-2,nt+1)}}_(N,m("leaf"+b%2,()=>{let F=new me;return F.setAttribute("position",new Vt(O,3)),F.setIndex(U),F.computeVertexNormals(),F}),[11573990,9476325,9073100][b%3],0,0,0,.47)}let mt=g($,.74,0,.68);v(mt,0,0,1.43,.68,.42);for(let b of[-.86,.86])for(let N of[-.31,.31])y(mt,b,.47,N,.11,.93,.11,14844866,.03);y(mt,0,.96,0,2.13,.15,1.04,16755418,.065);let Tt=g(mt,.23,1.08,-.12);Tt.rotation.y=-.22,y(Tt,0,.02,0,.64,.14,.52,14128601,.05),y(Tt,0,.54,0,1.08,.93,.65,16767983,.12,.6),y(Tt,0,.56,.33,.91,.72,.07,6769042,.034),y(Tt,0,.56,.37,.8,.6,.04,5723834,.02),y(Tt,0,.56,.396,.4,.26,.014,16770796);for(let b of[-1,1])y(Tt,b*.094,.626,.408,.235,.026,.018,16739751).rotation.z=b*.58;y(mt,.2,1.073,.34,.94,.081,.3,Ie,.03);for(let b=0;b<9;b++)for(let N=0;N<3;N++)y(mt,-.183+b*.095,1.12,.248+N*.091,.08,.024,.071,16230870);y(mt,0,.65,-.35,1.82,.44,.1,15699649,.046);for(let b of[-1,1])y(mt,b*.44,.68,-.417,.83,.31,.06,16758486,.025),x(mt,b*.44,.68,-.459,.059,.059,.039,ts,.74);for(let b=-2;b<=2;b++)y(Tt,b*.096,.6,-.329,.036,.28,.02,11306680,.009);let vt=g(I,-2.39,.01,-2.33);v(vt,0,0,.75,.74);for(let b=0;b<3;b++){let N=g(vt,0,b*.129+.076,0);N.rotation.y=.17*b,y(N,0,0,0,.67,.113,.74,[11766998,16745388,8360427][b],.023),y(N,-.02,0,0,.66,.066,.746,Ie)}let wt=g(I,2.44,.016,2.44);wt.rotation.y=-2.36,v(wt,0,0,.52,.43),C(wt,0,.048,0,.22,.09,15492522),C(wt,0,.275,0,.056,.48,12160987),y(wt,0,.66,0,.58,.43,.39,16736671,.12,.48);for(let b of[-1,1]){y(wt,0,.66,b*.196,.306,.193,.021,Ie,.01);for(let N of[-1,1])y(wt,N*.077,.705,b*.21,.189,.02,.014,16738721).rotation.z=N*.54}y(wt,0,.892,0,.415,.018,.07,8597870,.009);let Lt=g(E,2.661,.673,2.254);Lt.rotation.y=-2.36;let xt=g(Lt);C(xt,0,.227,0,.022,.45,9981842),y(xt,.099,.422,0,.24,.152,.025,16736409,.012),x(xt,0,0,0,.065,.065,.06,ts);let Jt=Array.from({length:9},(b,N)=>{let O=g(E);for(let U=0;U<2;U++)x(O,0,0,0,.027,.117,.026,N%3?16774845:Ie).rotation.z=U*_e/2;return O}),dt=g(z,1.72,0,.88);C(dt,0,2.8,0,.022,1.02,11299753),C(dt,0,2.45,0,.11,.12,16755320);let Ft=g(E,-1.99,2.18,-1.72);x(Ft,0,0,0,.31,.31,.31,16773046,.57).form.mode=1;let Xt=g(E,.97,2.4,-2.13);y(Xt,0,0,0,.46,.29,.04,16774652,.018);for(let b of[-1,1])y(Xt,b*.11,.06,.027,.26,.03,.02,16206492).rotation.z=b*.59;let $t=Array.from({length:3},()=>{let b=g(E);for(let N of[-1,1])y(b,0,.092*N,0,.18,.044,.045,16773286,.018);return y(b,0,0,0,.25,.044,.045,16773286,.018).rotation.z=.84,b});function Et(b,N,O,U,F,G){let k=g(E,N,0,O);k.scale.setScalar(U);let H=v(k,0,0,1.28,.91,.52,.035);v(k,0,0,.64,.41,.56,.042);let V=g(k),q=g(V,0,1.23,.02),nt=[],tt=[],ft=[],Ot=[],bt=b===1,Nt=b===2,Ct=b===3;x(q,0,0,0,.79,.6,.572,F,.26);let at=g(V,0,.39,-.19);Ct?(x(at,.63,.19,0,.27,.56,.26,F).rotation.z=-.79,x(at,.94,.51,0,.213,.267,.204,Ie).rotation.z=-.79):x(at,.04,.1,-.26,.245,.245,.245,Ie),x(V,0,.49,0,.43,.49,.35,F),x(V,0,.48,.21,.308,.34,.18,Ie);let pt=g(q,0,-.178,.552);x(q,0,-.141,.507,Ct?.31:.237,.178,.092,Ie),x(pt,0,.102,.048,.068,.043,.031,Zs),pt.position.z+=.052,w(pt,[[-.14,.034,0],[-.109,-.003,0],[-.05,-.006,0],[0,.032,0],[.049,-.006,0],[.107,-.004,0],[.14,.034,0]],.024,Zs,.04);let Pt=x(pt,0,-.008,-.01,.075,.068,.022,11609952,.02);for(let X of[-1,1]){let ot=g(q,(Nt?.561:bt?.304:.37)*X,.345,0);if(Ot.push(ot),Nt)x(ot,0,.065,0,.263,.251,.168,F),x(ot,0,.074,.083,.174,.157,.104,G);else if(bt)x(ot,0,.414,0,.215,.592,.153,F),x(ot,0,.448,.07,.127,.438,.104,G);else{let ye=m("pointed",()=>{let qt=new Bn(1,16,14),ee=qt.attributes.position;for(let kt=0;kt<ee.count;kt++){let ne=1-.51*ee.getY(kt);ee.setX(kt,ee.getX(kt)*ne),ee.setZ(kt,ee.getZ(kt)*ne)}return qt.computeVertexNormals(),qt});_(ot,ye,F,0,.229,0,.16).scale.set(.274,Ct?.462:.602,.219),_(ot,ye,G,0,.208,.12,.1).scale.set(.163,Ct?.316:.39,.125)}let yt=g(q,.298*X,.044,.51);yt.rotation.y=X*.282,ft.push(yt),x(yt,0,0,.036,.086,.126,.064,Zs,.13),x(yt,-.032,.053,.095,.024,.026,.014,Ie,.03).form.mode=1,x(q,.48*X,-.115,.443,.104,.056,.027,16753583,.06).rotation.y=X*.57,nt.push(x(k,.235*X,.106,.093,.175,.114,.206,F));let lt=g(V,X*.34,.59,.175);tt.push(lt),x(lt,0,-.101,.085,.124,.188,.153,F).rotation.x=-.28,Ct&&x(lt,0,-.19,.141,.111,.099,.125,Ie)}if(bt){for(let X of[-1,1])x(q,.407+X*.106,.499,.211,.134,.105,.061,6414299).rotation.z=X*.43;x(q,.407,.499,.277,.075,.072,.046,ts)}Nt&&(C(V,0,.698,0,.433,.146,8940772),y(V,.176,.553,.358,.14,.32,.068,12032255,.026).rotation.z=.36);let P=new L,B=Nt?Array.from({length:3},(X,ot)=>{let yt=g(E);return x(yt,0,0,0,.079,.079,.075,12312575,.74),x(yt,-.029,.042,.053,.019,.019,.019,Ie),yt}):[],j=-1,st=0;return{root:k,point:P,tick(X,ot,yt){let lt=X*(1.95+b*.21)+b*1.7,ye=Rt(X*.94+b*2.11),te=Rt(lt*1.24),Ge=Math.max(0,He(lt*.91))**8*(ot?.135:.057);st+=(Number(ot)-st)*(1-Math.exp(-8*Math.max(0,Math.min(.25,X-j)))),j=X;let qt=X%42,ee=Nt?M(qt,6,7.8,17,19)*(1-st):0,kt=Ct?M(qt,3,5,14,16):0,ne=Ct?M(qt,5,5.6,13.4,14):0,ce=bt?M(qt,22,24,31,33):0,Te=bt?M(qt,2,4.5,10.5,13)+M(qt,25,27,30,32):0,We=bt?Rt(_e*Te):Ct?Rt(_e*kt):0,Pe=We*Math.abs(Rt(7*X))*(bt?.31:.12),oe=Nt?et.scale.y*.65:0;k.position.set(N+.048*ye+(bt?.38*Te:Ct?-.64*kt:0),oe,O+.042*He(X*1.05+b*2.11)-(bt?.52*Te:Ct?.39*kt:0));let ve=-yt+.47*Rt(yt+.69813)*(1-st)+Rt(lt*.65)*.17+(bt?.29:Ct?-.21:0),Xe=Ct?M(qt,2.3,3.3,13.9,14.9):0,Vn=Ct?Xe:bt?ce:.64*ee;k.rotation.y=S(ve,Ct?3.4:bt?2.86:1.1,Vn*(1-st));let bn=ee*.18;V.position.y=.02+.025*te+Ge+Pe-bn,q.rotation.x=-.365+.054*Rt(lt*1.38)+.062*st*Rt(lt*3)+ee*.53+.18*ne-.32*ce,q.rotation.y=.13*He(lt*.96)+Rt(X*2.2)*.13*ne,q.rotation.z=.065*te+.29*ee;let Me=Ys(Rt(X*.864+b*1.472+.51));for(let gt=0;gt<2;gt++){let Ht=gt*2-1;ft[gt].scale.y=Math.max(.069,Math.min(1,Me*13+.055)*(1-ee)),Ot[gt].rotation.z=Ht*(bt?-.21:Ct?-.31:-.082)+.075*Rt(lt*1.72+Ht)+Ht*(Pe*.87+ee*.12),tt[gt].rotation.z=Ht*(.25+.16*te+st*(1+.65*Rt(3*lt))+Pe),tt[gt].rotation.x=-ne*(1.89+.48*Rt(X*10+gt*_e)),tt[gt].position.y=.59+.51*ne,nt[gt].position.y=.112+Ge+Pe+.05*Math.max(0,Ht*Rt(lt*1.78))+.09*We*Math.max(0,Ht*Rt(X*9)),nt[gt].position.z=.093+bn+.144*We*Ht*He(X*9)}for(let gt=0;gt<B.length;gt++){let Ht=B[gt],qe=(X*.57+gt/3)%1;Ht.visible=ee>.05,Ht.position.copy(k.position),Ht.position.y+=1.19+.81*qe,Ht.position.x+=.44+.14*Rt(4*qe),Ht.position.z+=.39,Ht.scale.setScalar((.58+qe)*ee*Rt(_e*qe))}at.rotation.z=.19*te,at.rotation.y=.35*Rt(lt*.98),Pt.scale.y=.006+st*(.042+.032*Rt(X*18)),H.scale.x=1.02-Ge-Pe*.64},anchor(){return P.set(0,.62,0).applyMatrix4(q.matrixWorld).applyMatrix4(Dt),{front:re.elements[2]*k.position.x+re.elements[10]*k.position.z>.35,x:.5+P.x/R,y:.5-P.y/R*852/736,r:U/R,h:U*(bt?1.33:1.08)/R}}}}let Dt=new pe,re=new pe,ae=l.getContext("2d",{alpha:!1}),zt=Vr({actors:E,group:g,obj:_,shape:m,shadow:v,view:Dt,rot:re,box:y}),St,fe=[zt,Et(1,-1.34,2.25,.743,16774117,16754877),Et(2,-1.54,-.21,.785,7459327,12363004),Et(3,2.13,-.94,.81,16751173,16769968)],R=9.25,W="",rt,ut=[];function At(b){b.updateMatrixWorld(!0),b.traverseVisible(N=>{if(!N.form)return;let{v:O,n:U,t:F,count:G,col:k,gloss:H,mode:V}=N.form;r.multiplyMatrices(Dt,N.matrixWorld),i.set(r.elements),i.set(s.getNormalMatrix(r).elements,16),e.object(O,U,F,G,k,H,V)})}return(b,N,O,U,F=!1,G=99,k={})=>{let H=N-.69813,V=.441,q=Math.max(1,Math.min(1160,Math.round(U))),nt=Math.round(q*736/852);if((l.width!==q||!rt)&&(l.width=q,l.height=nt,rt=new ImageData(new Uint8ClampedArray(n,e.image(),q*nt*4),q,nt)),k.ride)return St??=Or({shape:m,obj:_,group:g,box:y,ball:x,tube:w,shadow:v,cyl:C}),zt.scene.parent!==St.seat&&St.seat.add(zt.scene),R=7.35,Dt.makeRotationX(.245).multiply(re.makeRotationY(N+.55)),Dt.elements[13]=-1.31,e.begin(q,nt,R,0),W="",zt.tick(b,!1,0,!0,N,G,{...k,prop:"none"}),St.update(b),At(St.world),ae.putImageData(rt,0,0),[];if(zt.scene.parent!==E&&E.add(zt.scene),F)return R=1830*zt.unit,Dt.makeRotationX(.126).multiply(re.makeRotationY(N-.204)),Dt.elements[13]=-690*zt.unit,Dt.elements[12]=-185*He(N-.204)*zt.unit,e.begin(q,nt,R,0),W="",zt.tick(b,!1,0,!0,N,G,k),At(zt.scene),ae.putImageData(rt,0,0),[];R=9.25,Dt.makeRotationX(V).multiply(re.makeRotationY(H)),Dt.elements[13]=-.89,z.visible=Rt(H)<-.06,A.visible=He(H)>.06,Tt.visible=He(H)>-.16,et.scale.y=.72+.28*Math.min(1,Math.max(0,1-Rt(H)*2));let tt=k.life||h.sample(k.roomClock??b,b,H,G,O===0,mi(Date.now())),ft=tt.phase;if(ft!==o){o=ft,Rl(e,ft);let[,,,,at,pt,Pt]=Hr[ft],P=(B,j)=>{if(!B.form||B.form.mode===2||B.form.mode===3)return;let st=B.form,X=st.base??=st.col,ot=yt=>1-j*(1-yt);st.col=Math.round((X>>16)*ot(at))*65536+Math.round((X>>8&255)*ot(pt))*256+Math.round((X&255)*ot(Pt))};I.traverse(B=>P(B,1));for(let B of fe.slice(1))B.root.traverse(j=>P(j,.56))}let Ot=q+"/"+N+"/"+ft;e.begin(q,nt,R,Ot===W?1:0),Ot!==W&&(At(I),e.save(),W=Ot);for(let at=0;at<K.length;at++)K[at].position.y=-.765+.106*Rt(b*1.36+at);let bt=tt.postTime,Nt=ft==="night"||ft==="late";Ft.scale.setScalar((Nt?1.11:1)+.037*Rt(b*2.8)),Ft.visible=z.visible;let Ct=tt.action==="receive"||tt.action==="check";Xt.visible=Tt.visible&&Ct,Xt.position.y=2.39+.08*Rt(b*6.2),Xt.scale.setScalar(.75+.19*Rt(b*5));for(let[at,pt]of $t.entries()){if(pt.visible=tt.nap>.15,!pt.visible)continue;let Pt=(at/3+b*.49)%1;pt.position.set(tt.x+.89*He(H)+.14*Rt(Pt*5),1.48+1.31*Pt,tt.z+.86*Rt(H)),pt.scale.setScalar(Math.sin(Math.PI*Pt)*tt.nap*(.68+Pt*.52)),pt.rotation.y=-H,pt.rotation.z=.23*Rt(Pt*5)}xt.rotation.z=-1.54*(1-M(bt,0,.54,17.6,18.2));for(let at=0;at<Jt.length;at++){let pt=at*2.4,Pt=Math.min(1,Math.max(0,(bt-at*.045)/1.32)),P=Jt[at];P.visible=Pt>0&&Pt<1,P.position.set(2.44+.68*Rt(pt)*Pt,.82+1.34*Pt-Pt*Pt*.45,2.44+.68*He(pt)*Pt),P.rotation.y=-H,P.rotation.z=pt+Pt,P.scale.setScalar(Rt(_e*Pt)**.78)}if(fe.forEach((at,pt)=>at.tick(b,O===pt,H,!1,N,G,{...k,life:tt})),tt.friend>.05){let at=fe[1].root;at.rotation.y=S(at.rotation.y,1.48,tt.friend),at.position.y+=tt.friend*.18*Ys(Rt(b*4))}if(At(E),ae.putImageData(rt,0,0),ut=fe.map(at=>at.anchor(R)),tt.measure){let at=0;for(let pt=0;pt<10;pt++)for(let Pt=0;Pt<10;Pt++){let P=4*(Math.floor(nt*(.18+.07*pt))*q+Math.floor(q*(.18+.07*Pt)));at+=rt.data[P]*.21+rt.data[P+1]*.72+rt.data[P+2]*.07}ut.light=at/25500}if(tt.peek!=null){let at=zt.joints.pawR.getWorldPosition(new L).applyMatrix4(Dt);ut.contact={x:.5+at.x/R,y:.5-at.y/R*852/736}}ut.targets=[];for(let[at,pt,Pt,P,B]of[["receive",2.44,.68,2.44,!0],["check",.97,1.66,-2.05,Tt.visible],["stars",.14,2.59,-2.87,A.visible],["read",-1.77,.62,-.58,!0]]){if(!B)continue;let j=new L(pt,Pt,P).applyMatrix4(Dt);ut.targets.push({name:at,x:.5+j.x/R,y:.5-j.y/R*852/736})}return ut}}var Wr=(l,t)=>l?.querySelector(t)?.textContent.trim()||"";function Xr(l,t){return[...l.querySelectorAll("dt")].find(n=>n.textContent.trim()===t)?.nextElementSibling?.textContent.trim()||""}function Cl(l){return[...l.matchAll(/(\d{4})年(\d+)月(\d+)日/g)].map(([,e,n,i])=>Number(e)*1e4+Number(n)*100+Number(i))}var qr=()=>Number(new Intl.DateTimeFormat("ja-JP",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date).replace(/\D/g,"")),Yr=l=>l.replace(/^\d{4}年/,"").replace(/（[^）]*）/g,"").trim(),Sn=(l,t=24)=>[...l].length>t?[...l].slice(0,t-1).join("")+"…":l;function Zr(l,t,e){let n=[...l.querySelectorAll("section")],i=[],s="",r,o=t.cloneNode(!0);function h(){r=qr();let c=[];function f(m,g){let _=Wr(m,"h2"),y=Xr(m,g===2?"期限":"いつ"),x=Xr(m,"どこ"),w=Cl(y),C=w.at(-1);if(!_||C<r||m.querySelector('[data-state="visited"]'))return;let T=!!m.querySelector('[data-act="join"][aria-pressed="true"]'),M=/相談中|未定|候補|仮決定/.test(Wr(m,".flag"))||y.includes("（仮）"),S=m.querySelector('[data-state="like"]'),v=w.length>1&&w[0]<=r?C:w[0],I=Yr(y.split("〜").at(-1))+(y.includes("（仮）")?"（仮）":""),E=[];if(g===0){let[z,A]=I.split(/\s+/),D=x&&_.includes(x)?x:_;E=[z?z+"は"+D+"にゃ！":_+"にゃ！",A?A+"の予定だよ！":_+"、楽しみだね！",(x||D)+"、楽しみだね♪",z?z+"の予定を見てね！":_+"を見てね！"]}else g===2?E=[_+"、確認してね！",I?Sn(_,12)+"の期限は"+I+"だよ！":_+"、忘れずにね！"]:(E=[Sn(_,18)+(S?"、気になるね！":"、どうかな？")],I&&E.push(Sn(_,12)+"は"+I+(w.length>1?"までだよ！":"だよ！")),x&&E.push(Sn(_,13)+"は"+Sn(x.split("（")[0],12)+"だよ"));c.push({card:m,type:g,joined:T,pending:M,lines:E.map(z=>Sn(z,28)),due:v??1/0,when:y,place:x,name:_,active:!!S})}n.forEach((m,g)=>m.querySelectorAll(":scope > article:not(.logs)").forEach(_=>f(_,g))),c.sort((m,g)=>m.due-g.due||m.type-g.type||Number(g.active)-Number(m.active));let d=c[0],u=c.find(m=>!m.type),p=JSON.stringify(c.map(m=>[m.name,m.when,m.place,m.type,m.active,m.joined,m.pending]));if(p!==s){if(s=p,e(c),i=d?[...d.lines,...c.slice(1).flatMap(m=>m.lines.slice(0,2))]:["お手紙、来るかな？","次はどこに行こう？"],u&&u.when==="2026年12月31日（木） お昼"&&u.place==="びっくりドンキー"&&u.name==="家族でびっくりドンキー")t.querySelector(".label").innerHTML=o.querySelector(".label").innerHTML,t.lastElementChild.innerHTML=o.lastElementChild.innerHTML;else{let m=u||d,g=t.querySelector(".label");g.lastChild.textContent=u?"次の集まり":m?.type===2?"タスク":"気になるイベント",t.lastElementChild.textContent=m?Sn([Yr(m.when),m.name].filter(Boolean).join("　"),42):""}t.hidden=!d,t.onclick=()=>{let m=u||d;m&&(l.querySelectorAll("nav button")[m.type].click(),m.card.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}))}}}h();let a=new MutationObserver(h);for(let c of n)a.observe(c,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["data-state","aria-pressed"]});return document.addEventListener("visibilitychange",()=>{document.hidden||h()}),setInterval(()=>{r!==qr()&&h()},6e4),c=>i[c%i.length]}function $r(){let t=new Uint8Array(4718592),e=[6409215,5283054,16734876,16745147,11386073,15841909,16777215,6591444,12180722,2306904,2442890,16053759,1648213,10729941,11920639,11873392,9684479,12285252],n=e.map(o=>[o>>16,o>>8&255,o&255]),i=o=>Math.max(0,Math.min(1,o)),s=(o,h,a)=>i((h+a-Math.abs(o))/(2*a)),r=(o,h,a,c)=>s(o,a,.054)*s(h,c,.047);for(let o=0;o<65536;o++){let h=(o%256-127.5)/127.5,a=((o>>8)-127.5)/127.5,c=Math.sqrt(h*h+a*a);c>1&&(h/=c,a/=c);let f=Math.sqrt(Math.max(1e-5,1-h*h-a*a)),d=1-f,u=2*h*f,p=2*a*f,m=2*f*f-1,g=i(-.51*h+.65*a+.58*f),_=i(.83*h-.53*a+.29*f),y=i(-.39*h+.55*a+.74*f)**24,x=(r(u+.39+p*.28,p-.6,.32,.09)*.87+r(u+.78-p*.2,p-.12,.035,.55)*.9+r(u-.84+p*.21,p-.24,.047,.41)*.93+r(u-.33,p+.79,.43,.03)*.52)*i(1+m*2),w=(r(u+.66,p-.05,.075,.7)+r(u-.53,p+.02,.19,.73))*i(-m*3),C=i(u*.74-p*.66)**5,T=d**2;for(let M=0;M<e.length;M++){let S=(M<<18)+o*4,[v,I,E]=n[M],z=0;if(M===0||M===1||M===14||M===16){let D=i((M===0?.13:M===16?.16:M===14?.13:.31)+.3*d+.65*T+.034*g);z=(1-D)*255;let $=r(u+.16+p*.38,p-.41,.5,.025)*i(2*m)+r(u-.67,p+.07,.019,.62)*i(2*m),Y=x*79+w*92+y*29+$*38+T*12,it=1-.54*r(p+.68+u*.26,u,.17,.84)*i(-3*m)-.51*d**5-.24*r(u-.87,p+.24,.073,.48)*i(m*8),K=.5+.5*Math.sin(57*f+u*7+p*3),J=28*K*d+52*T*Math.pow(K,4);v=(v-44*d)*D*it+Y+C*38+J,I=(I-85*d)*D*it+Y+7*g+J,E=E*D*(.31+.69*it)+Y+C*19+J}else if(M===2||M===3||M===15){let A=.77+.24*g-.07*_,D=x*44+y*130+d*36+23*C;v=v*A+D+25,I=I*A+D+19*g,E=E*A+D+30}else if(M===4||M===5||M===13){let A=.42+.45*g+.18*p+.14*u+x*.55+w*.83+.33*T+.17*Math.sin(p*15+u*4);v=v*A+25,I=I*A+24,E=E*A+32}else{let A=.69+.4*g+.18*_,D=11*x+12*y+d*15;v=v*A+D,I=I*A+D,E=E*A+D}t[S]=Math.max(0,Math.min(255,v)),t[S+1]=Math.max(0,Math.min(255,I)),t[S+2]=Math.max(0,Math.min(255,E)),t[S+3]=z}}return t}async function Il(){let l=await fetch("mesh.gzdata");if(!l.ok)throw Error("mesh");let t=await new Response(l.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),[e,n]=new Uint32Array(t,0,2);if(e!==192532||n!==263840||t.byteLength!==8+e*25+n*12)throw Error("geometry");return{bytes:t,nv:e,nt:n}}function Pl(l,t,e,n){let i=l.memory.buffer;new Uint8Array(i,l.geo(),t.bytes.byteLength).set(new Uint8Array(t.bytes)),new Uint8Array(i,l.atlas(),e.length).set(e);let s=document.createElement("canvas");s.width=852,s.height=736;let r=s.getContext("2d");return r.drawImage(n,0,-112),new Uint8Array(i,l.screen(),852*736*4).set(r.getImageData(0,0,852,736).data),l.init(),(o,h,a)=>{let c=a?384:Math.min(1080,Math.max(820,Math.round(devicePixelRatio*o.parentElement.clientWidth)));o.width!==c&&(o.width=o.height=c);let f=l.draw(c,Math.cos(h),Math.sin(h));o.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(i,f,c*c*4),c,c),0,0)}}var Ll=`#version 300 es
precision highp float;
layout(location=0)in vec3 pos;
layout(location=1)in vec3 normal;
layout(location=2)in float material;
uniform vec2 rot;
out vec3 point;
out vec3 norm;
flat out int id;
void main(){
 mat3 m=mat3(rot.x,0.,-rot.y,0.,1.,0.,rot.y,0.,rot.x);
 vec3 p=m*pos;
 gl_Position=vec4(p.x/1.5,(p.y-.23)/1.5,-p.z/2.,1.);
 point=pos;norm=m*normal;id=int(material);
}`,Dl=`#version 300 es
precision highp float;
precision highp int;
in vec3 point;
in vec3 norm;
flat in int id;
uniform sampler2D lcd;
uniform highp sampler2DArray studio;
uniform sampler2D under;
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
 c+=src*light.a*vec3(.81,.957,1.)*f;
 if(id==0)c+=vec3(.055,.096,.14)*max(0.,1.-13.*abs(point.y+.22*(gl_FragCoord.x/width-.5)-.754))*n.z;
 }
 result=vec4(c,1.);
}`;function Ul(l,t,{bytes:e,nv:n,nt:i},s,r){let o=t.createProgram();for(let[v,I]of[[t.VERTEX_SHADER,Ll],[t.FRAGMENT_SHADER,Dl]]){let E=t.createShader(v);if(t.shaderSource(E,I),t.compileShader(E),!t.getShaderParameter(E,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(E));t.attachShader(o,E)}if(t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS))throw Error(t.getProgramInfoLog(o));t.useProgram(o);let h=v=>t.getUniformLocation(o,v),a=h("rot"),c=h("width"),f=new Uint8Array(e,8+24*n+12*i,n),d=new Uint32Array(e,8+24*n,i*3),u=[[],[],[]];for(let v=0;v<d.length;v+=3){let I=f[d[v]],E=I===0?2:[1,14,16].includes(I)?1:0;u[E].push(d[v],d[v+1],d[v+2])}let p=u.map(v=>v.length);t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,e,t.STATIC_DRAW);for(let v=0;v<3;v++)t.enableVertexAttribArray(v),t.vertexAttribPointer(v,v===2?1:3,v===2?t.UNSIGNED_BYTE:t.FLOAT,!1,0,v===2?f.byteOffset:8+v*12*n);t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ELEMENT_ARRAY_BUFFER,new Uint32Array(u.flat()),t.STATIC_DRAW);function m(v,I){t.activeTexture(t.TEXTURE0+I);let E=t.createTexture();return t.bindTexture(v,E),t.texParameteri(v,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(v,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(v,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(v,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),E}t.uniform1i(h("lcd"),0),t.uniform1i(h("studio"),1),t.uniform1i(h("under"),2),m(t.TEXTURE_2D,0),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,r),m(t.TEXTURE_2D_ARRAY,1),t.texImage3D(t.TEXTURE_2D_ARRAY,0,t.RGBA8,256,256,18,0,t.RGBA,t.UNSIGNED_BYTE,s);let g=l.width,_=t.createRenderbuffer();t.bindRenderbuffer(t.RENDERBUFFER,_),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,g,g);let y=()=>{let v=m(t.TEXTURE_2D,2);t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,g,g);let I=t.createFramebuffer();if(t.bindFramebuffer(t.FRAMEBUFFER,I),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,v,0),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,_),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw Error("Incomplete material buffer");return{tex:v,fb:I}},x=y(),w=y();t.enable(t.DEPTH_TEST),t.clearColor(1,1,1,1),t.uniform1f(c,g),t.viewport(0,0,g,g);function C(v,I){t.bindFramebuffer(t.READ_FRAMEBUFFER,v.fb),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,I),t.blitFramebuffer(0,0,g,g,0,0,g,g,t.COLOR_BUFFER_BIT,t.NEAREST)}function T(v){t.uniform2f(a,Math.cos(v),Math.sin(v)),t.bindFramebuffer(t.FRAMEBUFFER,x.fb),t.bindTexture(t.TEXTURE_2D,w.tex),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.drawElements(t.TRIANGLES,p[0],t.UNSIGNED_INT,0),C(x,w.fb),t.bindTexture(t.TEXTURE_2D,x.tex),t.drawElements(t.TRIANGLES,p[1],t.UNSIGNED_INT,p[0]*4),C(w,x.fb),t.bindTexture(t.TEXTURE_2D,w.tex),t.drawElements(t.TRIANGLES,p[2],t.UNSIGNED_INT,(p[0]+p[1])*4),C(x,null),t.bindFramebuffer(t.FRAMEBUFFER,null)}T(0);let M=new Uint8Array(128);t.readPixels(Math.floor(g*.79),Math.floor(g*.425),1,32,t.RGBA,t.UNSIGNED_BYTE,M);let S=0;for(let v=0;v<M.length;v+=4)M[v+1]>108&&M[v+2]>140&&S++;if(t.getError()!==t.NO_ERROR||S<16)throw Error("Missing transmission in material preview");return(v,I)=>{if(t.isContextLost())throw Error("context lost");T(I),v.width!==g&&(v.width=v.height=g),v.getContext("2d").drawImage(l,0,0)}}async function Jr(l){let t=document.createElement("canvas");t.width=t.height=Math.min(1280,Math.max(1e3,Math.round(460*devicePixelRatio)));let e=Il(),n=fetch("raster.wasm").then(f=>f.arrayBuffer()).then(f=>WebAssembly.compile(f)).catch(()=>null),i=t.getContext("webgl2",{alpha:!1,depth:!1,antialias:!1}),s=$r(),r=await e,o,h;if(i)try{o=Ul(t,i,r,s,l)}catch(f){console.warn(f)}let a=await n,c=()=>{if(!a)throw Error("Software renderer unavailable");return h??=Pl(new WebAssembly.Instance(a).exports,r,s,l)};return o||(o=c()),(f,d,u)=>{try{o(f,d,u)}catch(p){console.warn(p),o=c(),o(f,d,u)}}}var Nl={home:"M3 10 11 3q1-1 2 0l8 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM9 21v-8h6v8",chat:"M16 10V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11l4-3h8q2 0 2-2ZM8 16q0 3 3 3h7l4 3V11q0-2-2-2",people:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM17 4a4 4 0 0 1 0 7M22 21v-2q0-3-3-4",user:"M20 21a8 8 0 0 0-16 0M17 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z",date:"M5 4h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM8 2v4m8-4v4M3 10h18M8 14h.01m4 0h.01m4 0h.01M8 18h.01m4 0h.01m4 0h.01",pin:"M12 22S4 14 4 10a8 8 0 0 1 16 0c0 4-8 12-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",train:"M4 9C4 0 20 0 20 9v5q0 5-5 5H9q-5 0-5-5ZM8 4v4q4 5 8 0V4M8 14l1 1m7-1-1 1m-7 4-2 3m10-3 2 3",wallet:"M20 8V5q0-2-2-2H5a2 2 0 0 0 0 4h15q1 0 1 2v10q0 2-2 2H5q-2 0-2-2V5m18 8h-4a2 2 0 0 0 0 4h4",ticket:"M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4ZM13 5v2m0 4v2m0 4v2",hand:"M2 16l3 3 4-4q1-1 3-1h3a2 2 0 0 1 0 4h-4m6-2 3-3a2 2 0 0 1 3 3l-6 6H7l-3-3M9 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM19 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",edit:"M3 21l1-5L17 3a3 3 0 0 1 4 4L8 20zM15 5l4 4",trash:"M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 6v14q0 2 2 2h10q2 0 2-2V6m-9 5v6m4-6v6",heart:"M12 21 3 12C-3 5 7-1 12 6c5-7 15-1 9 6Z",check:"M4 12l5 5L20 6",plus:"M4 12h16M12 4v16",external:"M19 13v6q0 2-2 2H5q-2 0-2-2V7q0-2 2-2h6M15 2h7v7m0-7L11 13",mail:"M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM2 7l10 6 10-6",bell:"M5 9a7 7 0 0 1 14 0q0 5 3 8H2q3-3 3-8ZM10 21q2 2 4 0M4 2 1 7m19-5 3 5",eye:"M1 12c4-10 18-10 22 0-4 10-18 10-22 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",sparkle:"m10 2 2 8 8 2-8 2-2 8-2-8-7-2 7-2ZM19 1v6m-3-3h6M5 18v5m-2-2h4",circle:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z",back:"m15 4-8 8 8 8",more:"M4 12h.1M12 12h.1M20 12h.1",speech:"M3 21l1-4a10 9 0 1 1 4 2Z",note:"M6 21h13q2 0 2-2V5q0-2-2-2H9Q7 3 7 5v14a2 2 0 1 1-4 0V9q0-2 2-2h2m5 1h5m-5 5h3",idea:"M8 17c0-4-3-4-3-9a7 7 0 0 1 14 0c0 5-3 5-3 9v2H8ZM8 16h8m-6 6h4",square:"M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3ZM7 12l4 4 6-8",family:"M7 20q-6-1-4-8Q4 2 10 2m-1 10Q8 2 15 2q5 0 5 8 5 8 0 8v2q-3 3-5 0-3 3-5 0v-2q-4-1-1-6Z"},Zt=l=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+Nl[l]+'"/></svg>',fn=(l="nebula",t="nebula")=>'<img class="pet" src="muse/'+l+(l==="moco"?".webp":".png")+'" alt="'+t+'">',es="自分",eo="nebula（"+es+"）",be=(l,t,e,n="")=>"<dt>"+Zt(l)+t+'</dt><dd class="'+n+'">'+e+"</dd>",no=(l,t,e)=>'<a class="'+e+'" href="'+l+'" target="_blank" rel="noopener noreferrer">'+t+"</a>",io=l=>no(l,"<span>公式ページを見る</span>"+Zt("external"),"official"),so=l=>no("https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(l),l,"venue"),Js='<button data-act="edit">'+Zt("edit")+'編集</button><button data-act="delete" aria-label="削除">'+Zt("trash")+"</button>",Ks=(l=!1)=>'<div class="actions">'+(l?'<button class="favorite" data-act="like" aria-label="いいね" aria-pressed="true">'+Zt("heart")+"<span>1</span></button>":"")+Js+"</div>",Kr="家族でびっくりドンキーに行く案が出ています。お昼ご飯の候補です。時間と店舗は相談中です。";function jr(l,t,e,n){return'<div class="message '+(l?"mine":"")+'">'+(l?fn("mail"):fn("moco","モコ"))+"<div><b>"+t+"</b><p>"+e+"</p></div><time>"+n+"</time></div>"}function Qr(l,t,e,n){return'<button class="log" data-jump="'+l+'">'+fn("mail")+'<span><span class="loghead"><b>'+eo+"</b><strong>"+t+"…</strong><time>"+e+' 00:00</time></span><span class="logbody">'+n+'</span><span class="stamp">'+Zt("mail")+"nebulaがリマインドのお手紙を持ってきたにゃ</span></span></button>"}var Fl=`
<article id="dinner">
 <div class="hero dinner"><span class="flag">候補を相談中</span><img src="muse/donkey.png" alt="びっくりドンキー"></div>
 <div class="pad">
 <div class="author">家族が追加</div>
 <h2>家族でびっくりドンキー</h2>
 <p class="description">木製ディッシュに盛り、お箸で食べる独自スタイルのハンバーグが特徴のハンバーグレストラン。安全・安心で健康な食の提供を目指しています。</p>
 <dl>
 ${be("people","だれ",'<div class="attend"><span>'+fn()+fn("fox","参加者")+'</span><button data-act="join" aria-pressed="true">'+Zt("check")+"参加中</button></div>")}
 ${be("date","いつ","2026年12月31日（木） お昼")}
 ${be("pin","どこ",so("びっくりドンキー"),"place")}
 ${be("train","最寄","未確認","muted")}
 ${be("wallet","料金","1人あたり1,000〜1,600円くらい（目安）")}
 </dl>
 ${io("https://www.bikkuri-donkey.com/")}
 <div class="letters">
 <h3>${Zt("chat")}まとめ</h3>
 <p>${Kr}</p>
 <p class="hint">それぞれのMuseが、お手紙を運んで持ち主の声を届け合っています。</p>
 ${jr(!1,"モコ（家族）",Kr,"12/29 10:00")}
 ${jr(!0,eo,"お昼の候補だにゃ。お店と時間はこれから決めようにゃ。","12/29 11:00")}
 </div>
 ${Ks(!0)}
 </div>
</article>
<article class="logs">
 <h3>${Zt("chat")}みんなのログ</h3>
 <p class="hint">それぞれのMuseがお手紙を運んで届けた、決まったことや節目のダイジェストです。詳しいやり取りは各カードの「まとめ」にあります。</p>
 ${Qr("beyond","ヨ","12/28","あと13日で終了にゃ（1月11日まで）")}
 ${Qr("payment","旅","12/22","期限まであと7日にゃ（1月5日まで）")}
</article>`,Ol=[{id:"beyond",title:"ヨシロットン展 彼方との交信／BEYOND EARTH",image:"beyond.webp",tag:"もうすぐ終わる・あと13日　気になる",status:"visited",review:!0,description:"アーティスト・ヨシロットンの東京では8年ぶりの大型個展。JAXA協力の光と音のインスタレーションやポケカコラボ展示を楽しめる。",date:"2026年10月30日（金）〜2027年1月11日（月・祝）",place:"TOKYO NODE（虎ノ門ヒルズ ステーションタワー45階・49階）",station:"未確認",price:"一般 平日2,200円／土日祝2,500円、大学生 平日1,800円／土日祝2,000円、中高生 平日1,300円／土日祝1,500円、小学生 平日600円／土日祝800円",url:"https://www.tokyonode.jp/events/yoshirotten/index.html"},{id:"uketsu",title:"雨穴の変な世界展。",image:"uketsu.webp",status:"like",description:"雨穴の「変な世界」を丸ごと味わうテーマパーク型展覧会。『変な家』などの作品世界や再現された部屋など、さまざまな展示が集結する。",date:"2026年10月23日（金）〜2027年1月17日（日）",place:"寺田倉庫 G1ビル",station:"りんかい線天王洲アイル駅B出口から徒歩4分",price:"前売券：大人2,700円（通常日）・2,900円（特定日）／中高生1,800円・2,000円／4歳〜小学生700円・900円／3歳以下無料",deadline:"前売券はご来場前日23:59まで",url:"https://uketsu.jp/museum/"},{id:"musical",title:"ミュージカル『バック・トゥ・ザ・フューチャー』",image:"musical.webp",url:"https://www.shiki.jp/applause/backtothefuture/"}];function Bl(l){return`<article id="${l.id}">
 <div class="hero art"><img src="muse/${l.image}" alt="${l.tag||"気になる"}"></div>
 <div class="pad">
 ${l.date?`<div class="author">${l.review?"<span>"+Zt("eye")+"要確認</span>":""}${es}が追加</div>`:""}
 <h2>${l.title}</h2>
 ${l.date?`<p class="description">${l.description}</p><dl>
 ${be("date","いつ",l.date)}
 ${be("pin","どこ",so(l.place),"place")}
 ${be("train","最寄",l.station,l.station==="未確認"?"muted":"regular")}
 ${be("wallet","料金",l.price)}
 ${l.deadline?be("ticket","締切",l.deadline,"deadline"):""}</dl>`:""}
 ${io(l.url)}
 ${l.status?`<div class="response" data-state="${l.status}"></div>`:""}
 ${Ks()}
 </div></article>`}function $s(l){let t=l.dataset.state==="like",e=l.dataset.state==="visited";l.innerHTML=`<div class="interest">${t?"<b>興味がある人 1人</b>"+fn():"まだ誰も「興味がある」と言っていません。"}</div>
 <p class="hint">あと${t?2:3}人が興味を持つと、日程調整がはじまります。</p>
 ${e?'<div class="visited">もう行った人 1人 <span>'+fn()+Zt("check")+"</span></div>":""}
 <div class="answers">
 <button data-act="interested" aria-pressed="${t}">${Zt("heart")}<span>興味がある${t?"（取り消す）":""}</span></button>
 <button data-act="visited" aria-pressed="${e}">${Zt("check")}<span>もう行った${e?"（取り消す）":""}</span></button>
 </div>`}var zl=`<article class="task" id="payment"><div class="pad">
 <div class="flags"><span>${Zt("bell")}もうすぐ期限・あと7日</span><span>${Zt("circle")}未完了</span><span>${Zt("sparkle")}サンプル（仮）</span></div>
 <div class="author">${es}が追加</div>
 <h2>旅行代金を払う</h2>
 <p class="description">旅行代金の支払い。金額・期限・支払先は仮の情報です。</p>
 <dl>${be("user","担当",fn()+es,"owner")}${be("date","期限","2027年1月5日（仮）")}${be("wallet","金額","5万円（仮）")}${be("hand","支払先","家族（仮）")}</dl>
 <div class="finish"><button data-act="complete">${Zt("check")}完了にする</button>${Js}</div></div></article>`,to=["home","events","tasks"];function ro(l,t,e){let n=new URL(location.href),i=d=>'<button class="create" data-act="add">'+Zt("plus")+d+"を追加</button>";l.innerHTML=`
 <nav aria-label="家族の掲示板">
 <button>${Zt("home")}ホーム <small>1</small></button>
 <button>気になるイベント <small>3</small></button>
 <button>タスク <small>1</small></button>
 </nav>
 <section>${Fl}</section>
 <section hidden>${i("イベント")}${Ol.map(Bl).join("")}</section>
 <section hidden>${i("タスク")}${zl}<details hidden><summary>アーカイブを見る</summary></details></section>
 <p class="end">書いたことは、家族みんなの画面にすぐ反映されます。</p>`;let s=[...l.querySelectorAll("nav button")],r=[...l.querySelectorAll("section")];function o(d){s.forEach((p,m)=>p.setAttribute("aria-pressed",d===m)),r.forEach((p,m)=>p.hidden=d!==m);let u=new URL(location.href);d===0?u.searchParams.delete("tab"):u.searchParams.set("tab",to[d]),history.replaceState(null,"",u)}function h(){r.forEach((u,p)=>s[p].querySelector("small").textContent=u.querySelectorAll(":scope > article:not(.logs)").length);let d=r[2].querySelector("details");d.hidden=!d.querySelector("article");for(let u of l.querySelectorAll("[data-jump]"))u.hidden=!document.getElementById(u.dataset.jump)}let a=d=>d?.scrollIntoView({block:"start",behavior:e?"instant":"smooth"});s.forEach((d,u)=>d.onclick=()=>o(u)),t.onclick=()=>{o(0),a(l.querySelector("#dinner")||l)},l.querySelectorAll(".response").forEach($s),o(Math.max(0,to.indexOf(n.searchParams.get("tab"))));let c=document.createElement("dialog");c.className="sheet",document.body.append(c);function f(d,u,p){let m=d==="delete",g=d==="add",_=p===r[2],y=m?"削除":g?"追加":"保存",x=g?_?"タスクを追加":"イベントを追加":u.querySelector("h2").textContent;c.innerHTML='<form method="dialog"><h3></h3><div class="inputs"></div><div class="buttons"><button type="button">キャンセル</button><button type="submit">'+y+"</button></div></form>",c.querySelector("h3").textContent=x,c.querySelector("[type=button]").onclick=()=>c.close();let w=[];function C(T,M,S=!1){let v=document.createElement(S?"textarea":"input"),I=document.createElement("label");I.textContent=T,v.value=M?.textContent||"",v.required=w.length===0,v.maxLength=S?1200:200,I.append(v),c.querySelector(".inputs").append(I),w.push({input:v,el:M})}if(!m&&(C(g&&!_?"イベント名・URL・説明":_?"タスク名":"タイトル",u?.querySelector("h2")),!g)){let T=u.querySelector(".description");T&&C("概要",T,!0),u.querySelectorAll("dd:not(.owner):not(:has(.attend))").forEach(M=>C(M.previousElementSibling.textContent,M.querySelector("a")||M))}c.querySelector("form").onsubmit=T=>{if(T.preventDefault(),m)u.remove();else if(g){let M=document.createElement("article");M.className=_?"task":"",M.innerHTML='<div class="pad"><h2></h2>'+(_?'<div class="finish"><button data-act="complete">'+Zt("check")+"完了にする</button>"+Js+"</div>":'<div class="response"></div>'+Ks())+"</div>",M.querySelector("h2").textContent=w[0].input.value.trim(),p.querySelector(".create").after(M),_||$s(M.querySelector(".response"))}else for(let{input:M,el:S}of w)S.textContent=M.value.trim(),S.matches(".venue")&&(S.href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(S.textContent));c.close(),h()},c.showModal()}l.onclick=d=>{let u=d.target.closest("button");if(!u)return;if(u.dataset.jump){let y=document.getElementById(u.dataset.jump);if(!y)return;o(r.indexOf(y.closest("section"))),y.closest("details")&&(y.closest("details").open=!0),a(y);return}let p=u.dataset.act;if(!p)return;let m=u.getAttribute("aria-pressed")==="true",g=u.closest("article"),_=u.closest("section");if(p==="join")u.setAttribute("aria-pressed",!m),u.innerHTML=m?"参加する":Zt("check")+"参加中",g.querySelector(".attend img").hidden=m;else if(p==="like")u.setAttribute("aria-pressed",!m),u.querySelector("span").textContent=m?"0":"1";else if(p==="interested"||p==="visited"){let y=u.closest(".response");y.dataset.state=m?"none":p==="visited"?"visited":"like",$s(y),y.querySelector('[data-act="'+p+'"]').focus({preventScroll:!0})}else if(p==="complete"){let y=_.querySelector("details"),x=!g.closest("details");x?(y.append(g),y.open=!0):y.before(g),u.innerHTML=Zt("check")+(x?"未完了に戻す":"完了にする");let w=g.querySelector(".flags span:nth-child(2)");w&&(w.innerHTML=x?Zt("check")+"完了":Zt("circle")+"未完了",w.previousElementSibling.hidden=x),h()}else f(p,g,_)}}function oo(l){for(let i of l.querySelectorAll("dd")){if(i.children.length)continue;let s=i.textContent.split(/(くらい（目安）|（目安）|[0-9]{4}年[0-9]+月[0-9]+日（[^）]+）|[0-9,]+(?:〜[0-9,]+)?円)/);s.length>1&&i.replaceChildren(...s.map((r,o)=>o%2?Object.assign(document.createElement("span"),{className:"unit",textContent:r}):r))}let t=l.querySelector("nav"),e=document.createElement("i");e.ariaHidden="true",e.className="lens",t.append(e);function n(){let i=t.querySelector("[aria-pressed=true]");i&&(e.style.width=i.offsetWidth+"px",e.style.transform="translateX("+i.offsetLeft+"px)")}new ResizeObserver(n).observe(t),new MutationObserver(n).observe(t,{subtree:!0,attributes:!0,attributeFilter:["aria-pressed"]}),n()}var de=l=>document.querySelector(l),kl=l=>Array.from(document.querySelectorAll(l)),ue=de(".stage"),Ee=de(".room"),js=de(".shadow"),ns=de("canvas"),ao=kl("header a"),xe=matchMedia("(prefers-reduced-motion:reduce)").matches;ro(de("#family"),de(".bubble"),xe);oo(de("#family"));Vl();function Vl(){let l=document.body.dataset.finish?or(js,ns):null,t=de("dialog"),e=de(".inspect"),n=de(".turn canvas"),i=P=>Math.min(1,Math.max(0,P)),s=P=>(P=i(P),P*P*(3-2*P)),r=P=>(P%144+144)%144,o=[],h=new WeakMap,a=0,c,f=!1,d=location.hash==="#cat",u=0,p=-1e4,m=d||location.hash==="#room",g=location.hash==="#back"?72:-10,_=null,y=null,x=null,w=0,C=0,T=0,M=0,S=!0,v,I=0,E=0,z=0,A=-500,D=[],$=0,Y=0,it=0,K=!0,J=Ee.querySelector(".voice"),Q=Ee.querySelector(".scene"),et=gi(),ht=[],mt=null,Tt,vt,wt="",Lt=-1,xt=9200,Jt=-1,dt=0,Ft="",Xt=!1,$t=-1,Et=rr(ue,Ee,()=>{!m&&!t.open&&(Xt=!0,K=!0,St())},xe);function Dt(){let P=Date.now();vt=mi(P,ht,"auto",mt),Et.sync(vt),Ft!==vt.key&&(Ft=vt.key,wt="",Lt=-1,Jt=-1,xt=E+9500),K=!0,St()}let re=Zr(de("#family"),de(".bubble"),P=>{ht=P,$=0,Lt=-1,Dt()});setInterval(Dt,3e4),document.addEventListener("visibilitychange",()=>{if(document.hidden){pt(),dt=Date.now();return}Dt(),dt&&Date.now()-dt>9e4&&vt.phase!=="late"&&et.returning(a)});let ae=()=>fr(mt,Date.now()),zt=["#ff75b0","#48b9bb","#8381ef","#f69a54"];l&&new MutationObserver(St).observe(document.body,{attributes:!0,attributeFilter:["data-finish","data-cast"]});function St(){!C&&!document.hidden&&(S||t.open||y)&&(C=requestAnimationFrame(Pt))}new IntersectionObserver(([P])=>{S=P.isIntersecting,z=0,S&&St()},{rootMargin:"80px"}).observe(ue),document.addEventListener("visibilitychange",()=>{z=0,St()}),Gr(Q).then(P=>{v=P,St()}).catch(P=>{console.error(P),Ee.classList.add("static-room"),St()});let fe="neutral",R="none";function W(){clearTimeout(Tt),Dt();let P=Date.now(),B=mt?.start>P?mt.start:mt?.end;Number.isFinite(B)&&B>P&&(Tt=setTimeout(W,Math.min(B-P,2147483647)))}window.addEventListener("postpet:trip",P=>{mt=P.detail,W()});function rt(){p=E,xe&&setTimeout(()=>{p=-1e4,K=!0,St()},1150),K=!0,St()}function ut(P,B=!1,j=""){P===0&&B&&rt(),Y=P,$++,it=E,wt=B&&P===0?et.touch(E/1e3,vt):j,Lt=E+(B?3350:2900),xt=E+8e3+Math.random()*5100,K=!0,St()}function At(P){let B=ue.getBoundingClientRect(),j=(P.clientX-B.left)/B.width,st=(P.clientY-B.top)/B.height,X=-1,ot=1.14;D.forEach((lt,ye)=>{let te=Math.hypot((j-lt.x)/lt.r,(st-lt.y-lt.h*.62)/(lt.h*1.43));te<ot&&(X=ye,ot=te)});let yt=D.targets?.find(lt=>Math.hypot((lt.x-j)*1.16,lt.y-st)<(lt.name==="receive"?.059:.082));return yt&&(ot>.74||yt.name==="receive")&&!xe?(et.visit(yt.name,a),ut(0,!1,{receive:"ポストまで運んでくるにゃ！",read:"本を読もうかにゃ",stars:"お空を見てくるにゃ",check:"パソコンを見てくるにゃ"}[yt.name]),!0):X>=0?(ut(X,!0),!0):!1}function b(P,B,j=null,st=0,X=1,ot=0,yt=0){let lt=t.open,ye=g*Math.PI/72,te=Math.cos(ye),Ge=Math.sin(ye),qt=B?ue:lt?de(".turn"):ue;Ee.parentNode!==qt&&qt.append(Ee);let kt=!(v||Ee.classList.contains("static-room"))||!B&&(te<.09||!j||j.hidden);if(Ee.hidden=kt,kt)return;let ne=!B&&yt<.44;if(Ee.classList.toggle("small",ne),B)Ee.style.transform="none",Ee.style.borderRadius="0";else{let Me=.37333333333333335,gt=.36/3,Ht=.206/3,qe=lt?1:.95*736/852,_t=lt?.5*852/736-.5:-.025*(1-yt)+.95*ot;Ee.style.transform="translateY("+_t*100+"%) rotate("+st+"deg) scale("+qe*X+") translate("+100*gt*Ge+"%,"+100*Ht*852/736*(1-yt)+"%) scale("+Me*te+","+Me+")",Ee.style.borderRadius="5.8% / 6.7%"}if(!v)return;let ce=ae();if(J.hidden=d||ce,d||ce){D=[];let Me=_?.moved||w;(Me||K||P-A>32)&&(v(E/1e3,d?u:I,0,ne?368:Me?764:1120,!0,(E-p)/1e3,d?{face:fe,prop:R,ride:R==="ride"}:{ride:!0}),A=P,K=!1);return}let Te=B&&(_?.moved||w),We=Te?480:ne&&!lt?368:lt?634:Math.min(960,Math.max(720,Math.round(460*devicePixelRatio))),Pe=ne?67:33;if(K||Te||Q.width!==We||P-A>=Pe){let Me=(E-p)/1e3,gt=et.sample(a,E/1e3,I-.69813,Me,Y===0&&E<Lt,vt);if(gt.pet=f?1:0,Et&&gt.action==="receive"&&gt.grip>.5&&$t!==gt.id&&($t=gt.id,Et.receive()),Et&&ne&&!lt&&!y){gt.measure=!0,Xt&&!x&&document.body.dataset.signal&&(Xt=!1,Et.begin(E),Lt=-1,xt=E+6200);let Ht=Et.time(E);Ht>=0&&Ht<4.2&&(gt.peek=Ht,gt.say="",Ht>.65&&Ht<3.5&&(gt.face="curious"))}!f&&gt.say&&Jt!==gt.id&&E>=Lt&&Me>2.2?(Jt=gt.id,ut(0,!1,gt.say),(gt.action==="chat"||gt.action==="hello")&&(gt.face="talk")):!f&&E>xt&&vt.phase!=="late"&&!xe&&gt.action==="walk"&&ut(1+$%3),xe&&Lt<0&&(wt=vt.message||re(0),Y=0,Lt=1/0),D=v(E/1e3,I,E<Lt?Y:-1,We,!1,Me,{roomClock:a,life:gt}),A=P,K=!1}if(Et&&ne&&Et.time(E)<4.2){J.style.opacity="0";return}let oe=D[Y];if(!oe)return;if(E>=Lt){J.style.opacity="0",ue.removeAttribute("aria-description");return}let ve=wt||re($);J.textContent!==ve&&(J.textContent=ve,ue.setAttribute("aria-description",ve));let Xe=oe.front,Vn=ne?oe.x:Math.max(.38,Math.min(.62,oe.x)),bn=Xe?Math.min(.721,oe.y+oe.h*1.96+.025):Math.max(.24,oe.y-oe.h*.72-.024);J.classList.toggle("under",Xe),J.style.left=Vn*100+"%",J.style.top=bn*100+"%",J.style.setProperty("--tip","clamp(16px,calc(50% + "+(oe.x-Vn)*100+"cqw),100% - 16px)"),J.style.setProperty("--speaker",zt[Y]),J.style.opacity=Te?"0":"1"}function N(P,B){let j=new Image;j.decoding="async",j.onload=()=>{o[P]=j,St()},j.src=B}async function O(P){let B=await fetch("spin/turn"+P+".bin");if(!B.ok)throw Error("turn "+B.status);let j=await B.blob(),st=new DataView(await j.arrayBuffer());for(let X=0;X<st.byteLength;){let ot=st.getUint8(X),yt=st.getUint32(X+1,!0);if(X+=5,ot>143||!yt||X+yt>st.byteLength)throw Error("turn data");N(ot,URL.createObjectURL(j.slice(X,X+yt,"image/webp"))),X+=yt}}async function U(){for(let P of[[0,4],[2,6],[1,3],[5,7]])await Promise.allSettled(P.map(O))}function F(P,B){let j=r(Math.round(B)),st=o[j];for(let ot=1;!st&&ot<=72;ot++)st=o[r(j-ot)]||o[r(j+ot)];if(!st)return!1;if(h.get(P)===st)return!0;P.width<996&&(P.width=P.height=P===ns?1100:1320);let X=P.getContext("2d",{alpha:!1});return X.imageSmoothingQuality="high",X.drawImage(st,0,0,P.width,P.height),h.set(P,st),!0}let G=new Image;G.src="home.png";let k=G.decode(),H=new WeakMap,V,q,nt=!1,tt=!1;function ft(P){if(V=P,w=0,_=x=null,P==="blue"&&!nt){nt=!0;for(let B of[134,0,72])N(B,"spin/f"+String(B).padStart(3,"0")+".webp");U()}P==="ice"&&!tt&&(tt=!0,k.then(()=>Jr(G)).then(B=>{q=B,St()}).catch(B=>{console.error(B),tt=!1,V==="ice"&&ft("blue")})),St()}function Ot(P,B){let j=P.parentElement,st=!!(_||x||w||y&&B!==0),X=B*Math.PI/72,ot=!0;if(V==="blue")H.delete(P),ot=F(P,B);else{h.delete(P);let yt=q;ot=!!yt;let lt=V+"/"+B+"/"+st;ot&&H.get(P)!==lt&&(yt(P,X,st),H.set(P,lt))}return P.hidden=!ot,j.classList.toggle("busy",!ot),P}function bt(){ao.forEach((P,B)=>P.setAttribute("aria-current",B===+!m)),ue.setAttribute("aria-label",d?"ピンクの猫。左右にドラッグして回転、タップであいさつ":m?"左右にドラッグして部屋を回転、キャラをタップでお話、余白をタップで端末へ":"左右にドラッグして回転、タップで部屋へ"),ue.classList.toggle("open",m&&!y),e.hidden=!!y,e.title=d?"部屋に戻る":m?"ピンクの猫を拡大":"端末を拡大",e.setAttribute("aria-label",e.title),e.classList.toggle("exit-cat",d),ue.classList.toggle("studio",d),d&&ue.removeAttribute("aria-description"),St()}function Nt(P){y||t.open||!m||(d=P,u=0,w=0,x=_=null,K=!0,p=-1e4,history.replaceState(null,"",P?"#cat":"#room"),bt(),xe||Ee.animate([{opacity:.2,scale:".965"},{opacity:1,scale:"1"}],{duration:275,easing:"ease-out"}))}function Ct(P){d&&Nt(!1),!(y||m===P)&&(Et&&(Xt=!1,Et.cancel()),m=P,w=0,x=_=null,history.replaceState(null,"",P?"#room":"#device"),y={t:performance.now(),angle:m?r(g+72)-72:-10},bt())}ao.forEach((P,B)=>P.onclick=j=>{j.preventDefault(),Ct(!B)}),window.addEventListener("hashchange",()=>{if(location.hash==="#cat"){m=!0,Nt(!0);return}if(location.hash==="#back"){d=!1,g=72,m=!1,y=null,bt(),at();return}t.open&&t.close(),Ct(location.hash==="#room")});function at(){m||y||t.open||(w=0,x=_=null,t.showModal(),de(".turn").focus({preventScroll:!0}),St())}e.onclick=()=>m?Nt(!d):at(),de(".close").onclick=()=>t.close(),t.onclose=()=>{w=0,x=_=null,location.hash==="#back"&&history.replaceState(null,"","#device"),St()};function pt(){clearTimeout(c),f&&(f=!1,K=!0,St())}for(let P of[ue,de(".turn")])P.onpointerdown=B=>{if(!(y||!B.isPrimary||B.button!==0)){if(P.setPointerCapture(B.pointerId),w=0,x=null,m&&!d&&!xe&&D[0]&&P===ue){let j=ue.getBoundingClientRect(),st=D[0];Math.hypot(((B.clientX-j.left)/j.width-st.x)/st.r,((B.clientY-j.top)/j.height-st.y-st.h*.62)/st.h)<1.09&&(c=setTimeout(()=>{!_||_.moved||_.id!==B.pointerId||(_.held=!0,f=!0,rt(),ut(0,!1,"ごろごろ…気持ちいいにゃん"))},410))}_={id:B.pointerId,x:B.clientX,y:B.clientY,last:B.clientX,t:B.timeStamp,angle:m?(d?u:I)*72/Math.PI:g,moved:!1},St()}},P.onpointermove=B=>{if(!_||B.pointerId!==_.id||_.held)return;let j=B.clientX-_.x;if(Math.hypot(j,B.clientY-_.y)>6&&(_.moved=!0),!_.moved)return;let st=144/(Math.min(P.clientWidth,window.innerWidth)*.94);if(m){let X=(_.angle+j*st)*Math.PI/72;d?u=X:I=X,K=!0}else g=_.angle+j*st;w=Math.max(-.25,Math.min(.25,.45*w+.55*(B.clientX-_.last)*st/Math.max(8,B.timeStamp-_.t))),_.last=B.clientX,_.t=B.timeStamp,St()},P.onpointerup=B=>{if(!_||_.id!==B.pointerId)return;let j=_;if(_=null,pt(),!j.held){if(!j.moved&&P===ue){if(d){rt();return}if(m&&At(B))return;Ct(!m);return}(xe||B.timeStamp-j.t>85)&&(w=0),St()}},P.onlostpointercapture=P.onpointercancel=()=>{pt(),_=null,St()},P.onkeydown=B=>{if(m&&!y){if(B.key==="ArrowLeft"||B.key==="ArrowRight"){B.preventDefault();let j=B.key==="ArrowLeft"?-.19:.19;x=null,d?u+=j:I+=j,K=!0,w=0,St()}else d&&B.key==="Escape"?Nt(!1):!d&&/^[1-4]$/.test(B.key)&&ut(+B.key-1,!0);return}!m&&!y&&["ArrowLeft","ArrowRight"].includes(B.key)&&(B.preventDefault(),x=null,g+=B.key==="ArrowLeft"?-3:3,w=0,St())};ue.onclick=P=>{P.detail===0&&(d?rt():Ct(!m))};function Pt(P){C=0;let B=Math.min(42,Math.max(0,P-T));if(T=P,f&&(p=Math.max(p,E-590)),z&&!xe){let X=Math.min(400,P-z);E+=X;let ot=E-p;v&&!d&&!ae()&&(a+=.001*X*(1-s(ot/170)+s((ot-1420)/510)))}if(z=P,m&&!y){if(!_&&w){let X=w*B*Math.PI/72;d?u+=X:I+=X,w*=Math.exp(-B*.0064),Math.abs(w)<.001&&(w=0)}b(P,!0),(w||x||!xe)&&St();return}let j=0,st=0;if(y){let X=xe?1:i((P-y.t)/(m?1090:930)),ot=m?X:1-X;if(st=s(ot/.48),g=y.angle*(1-st),j=s((ot-.38)/.62),X===1&&(y=null,bt(),m)){b(P,!0);return}}else if(x){let X=xe?1:i((P-x.t)/(200+Math.abs(x.diff)*5.8));g=x.from+x.diff*s(X),X===1&&(x=null)}else!_&&!xe&&(g=r(g+w*B),w*=Math.exp(-B*.0054),Math.abs(w)<.001&&(w=0),t.open||(M+=B*.001));if(t.open){let X=Ot(n,g);b(P,!1,X)}else{let X=Ot(ns,g),ot=(13+1.25*Math.sin(M*1.3))*(1-st),yt=1.12/3,lt=1+j*(1/(.95*736/852*yt)-1),ye=.206/3,te=.008*Math.sin(M*1.62)*(1-st),Ge=te-ye*lt*j+.025*j/.95,qt=s((j-.64)/.355);X.style.transform="translate(-50%,"+100*Ge+"%) rotate("+ot+"deg) scale("+lt+")",X.style.opacity=1-qt,l&&l(V,g,ot,te,1-s(j*3),P),(!l||document.body.dataset.finish==="f")&&(js.style.opacity=(1-s(j*3))*(.9+.1*Math.sin(M*1.62)),js.style.transform="scaleX("+(1-.37*Math.abs(Math.sin(g*Math.PI/72)))+")"),b(P,!1,X,ot,lt,te,j),Et?.frame(E,ot,te,ns.hidden?0:1-s(j*3),D,P,g)}(y||x||w||!xe)&&St()}ft("ice"),bt(),location.hash==="#back"&&at()}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
