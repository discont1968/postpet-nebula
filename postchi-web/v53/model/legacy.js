import * as T from 'three';
export function build(canvas,img){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true});
 if(!gl)throw Error("WebGL2 unavailable");
 const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true,alpha:true});
 renderer.setSize(1152,996,false);
 const scene=new T.Scene(), h=2*736/852,cam=new T.OrthographicCamera(-2,2,h,-h,.1,40);
 cam.position.z=12;
 const body=new T.Group(),casing=new T.Group();
 scene.add(body);body.add(casing);
 const pi=Math.PI, mats=[];
 function pearl(hex,shine=1,glass=0,opacity=1){
 const m=new T.ShaderMaterial({transparent:opacity<1,uniforms:{tint:{value:new T.Vector3(...[16,8,0].map(i=>((hex>>i)&255)/255))},shine:{value:shine},glass:{value:glass},a:{value:opacity}},vertexShader:`
 varying vec3 norm,pt;
 void main(){norm=normalize(normalMatrix*normal);pt=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`
 varying vec3 norm,pt;
 uniform vec3 tint;
 uniform float shine,glass,a;
 float lamp(vec3 r,vec3 d,vec3 scale){return exp(-dot((r-d)*scale,(r-d)*scale));}
 void main(){
 vec3 n=normalize(norm);
 vec3 r=reflect(normalize(vec3(pt.xy*.13,-1.)),n);
 float f=pow(1.-abs(n.z),2.);
 float l=dot(n,normalize(vec3(-.5,.85,.82)));
 float b=sin(pt.x*4.+pt.y*2.1+r.x);
 vec3 c=tint*(.86+.18*l+.06*b)+vec3(.05,.04,.085);
 c+=glass*(vec3(.075,.06,.10)*sin(9.*r.x+2.*r.y)*.43+vec3(.085,.065,.14)*sin(9.*n.z+pt.y)+vec3(.15,.20,.26)*f);
 c+=vec3(.22,.27,.35)*f;
 c+=vec3(.39,.15,.27)*pow(max(0.,dot(r,normalize(vec3(.97,-.38,.2)))),6.);
 float hl=lamp(r,vec3(-.52,.68,.52),vec3(2.,7.,3.))*1.1+lamp(r,vec3(.78,.44,.46),vec3(8.,1.8,5.))*.68+lamp(r,vec3(-.91,-.23,.3),vec3(11.,2.,9.))*.89+lamp(r,vec3(.31,.48,.79),vec3(2.,9.,4.))*.25+lamp(r,vec3(.05,-.85,.45),vec3(2.,10.,4.))*.35;
 c+=vec3(hl*shine)+vec3(.26,.22,.32)*shine*pow(1.-abs(n.z),5.);
 gl_FragColor=vec4(c,a);
 }`});
 mats.push(m);return m;
 }
 const blue=pearl(0x829dff,1.05,1), dark=pearl(0x2945a7,.68,.42), ice=pearl(0xc3dcff,1,.8), purple=pearl(0xd682d8,1,.7),pink=pearl(0xff338e,1.12),chrome=pearl(0xa9adc5,1.75,1),groove=pearl(0x222f69,.4),plum=pearl(0x9c2c7f,.6);
 function mesh(g,m,x=0,y=0,z=0,parent=casing){let obj=new T.Mesh(g,m);obj.position.set(x,y,z);parent.add(obj);return obj}
 function tube(points,width,mat,closed=false){let curve=new T.CatmullRomCurve3(points,closed);return mesh(new T.TubeGeometry(curve,Math.max(32,points.length*2),width,10,closed),mat)}
 function ball(x,y,z,rx,ry,rz,m){let o=mesh(new T.SphereGeometry(1,40,28),m,x,y,z);o.scale.set(rx,ry,rz);return o}
 function ring(r,z,m,width){tube(Array.from({length:96},(_,i)=>egg(i*pi/48,r,z)),width,m,true)}
 function egg(t,r,z){return new T.Vector3(r*1.16*Math.cos(t)*(1-.148*Math.sin(t)),r*1.32*Math.sin(t),z)}
 const profile=[[.001,.407],[.4,.404],[.64,.393],[.755,.376],[.817,.355],[.857,.338],[.9,.31],[.94,.261],[.968,.203],[.986,.15],[1,.07],[1,0],[1,-.07],[.994,-.13],[.977,-.188],[.95,-.237],[.92,-.28],[.87,-.321],[.81,-.35],[.71,-.38],[.53,-.402],[.33,-.42],[.001,-.426]];
 const verts=[],ind=[],n=112;
 profile.forEach(([r,z],k)=>{for(let i=0;i<n;i++){verts.push(...egg(i*2*pi/n,r,z).toArray());if(k){let b=k*n+i,d=k*n+(i+1)%n;ind.push(b-n,b,d,d,d-n,b-n)}}});
 const shell=new T.BufferGeometry();shell.setAttribute('position',new T.Float32BufferAttribute(verts,3));shell.setIndex(ind);shell.computeVertexNormals();mesh(shell,blue);
 ring(.906,.306,ice,.014);ring(.914,.293,blue,.013);ring(.991,.135,ice,.013);ring(1,.01,dark,.015);ring(1,-.019,purple,.022);ring(.992,-.134,ice,.018);ring(.89,-.302,ice,.013);
 function panel(w,h,r,z,mat,y=.14,deep=.02,bev=.017,x=0){
 let p=new T.Shape(),a=w/2,b=h/2;
 p.moveTo(-a+r,-b);p.lineTo(a-r,-b);p.absarc(a-r,-b+r,r,-pi/2,0);p.lineTo(a,b-r);p.absarc(a-r,b-r,r,0,pi/2);p.lineTo(-a+r,b);p.absarc(-a+r,b-r,r,pi/2,pi);p.lineTo(-a,-b+r);p.absarc(-a+r,-b+r,r,pi,pi*1.5);
 return mesh(new T.ExtrudeGeometry(p,{depth:deep,bevelSize:bev,bevelThickness:bev,bevelSegments:5,curveSegments:14}),mat,x,y,z)}
 for(let i=0;i<22;i++){
 const t=i*pi/11;let pos=egg(t,.857,.336);if(Math.abs(pos.x)<.81&&pos.y<.87)continue;
 let rib=panel(.034,.147,.014,pos.z,pearl(0xb2cbff,1,.7,.42),pos.y,.006,.006,pos.x);rib.rotation.z=t-pi/2;rib.rotateX(-.43)
 }
 panel(1.54,1.354,.224,.29,ice,.14,.1,.043);
 panel(1.491,1.314,.199,.36,blue,.14,.064,.029);
 panel(1.433,1.255,.184,.397,dark,.14,.031,.02);
 panel(1.371,1.206,.162,.425,groove,.14,.016,.012);
 const tex=new T.Texture(img);tex.colorSpace=T.SRGBColorSpace;tex.needsUpdate=true;
 const w=1.35,ht=w*736/852;
 const s=new T.MeshBasicMaterial({map:tex});const screen=panel(w,ht,.154,.455,s,.14,.005,.0001);
 const p=screen.geometry.attributes.position,u=screen.geometry.attributes.uv;
 for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/w+.5,1-(111.61+(0.5-p.getY(i)/ht)*736)/1846);
 body.add(screen);
 function screw(x,y,z,dir=1){
 ball(x,y,z,.082,.082,.024,dark);ball(x,y,z+.012*dir,.064,.064,.03,chrome);
 for(const a of [.3,1.87]){let bar=mesh(new T.BoxGeometry(.073,.014,.012),groove,x,y,z+.038*dir);bar.rotation.z=a}
 }
 screw(.36,.949,.371);screw(-.805,-.50,.348);screw(.805,-.50,.348);
 for(const x of [-.454,0,.454]){
 let y=-.773+.39*x*x;
 ball(x,y,.387,.206,.206,.055,ice);
 ball(x,y,.404,.192,.192,.062,dark);
 ball(x,y,.453,.166,.166,.071,plum);
 ball(x,y,.493,.16,.16,.095,pink);
 }
 const rod=[new T.Vector3(-.02,1.23,0),new T.Vector3(.025,1.46,0),new T.Vector3(.14,1.67,0),new T.Vector3(.25,1.76,0)];
 tube(rod,.076,chrome);ball(.006,1.31,0,.124,.118,.122,dark);ball(.27,1.79,0,.219,.219,.219,pink);
 panel(1.18,1.39,.19,-.422,dark,-.12,.077,.012);
 panel(1.136,1.345,.17,-.435,blue,-.12,.055,.009);
 screw(0,-.619,-.445,-1);screw(.76,.513,-.361,-1);screw(-.76,.513,-.361,-1);
 for(let i=-2;i<=2;i++)panel(.07,.37-.046*Math.abs(i),.033,-.45,dark,.13,.012,.002,i*.136);
 for(let i=-1;i<=1;i++)ball(i*.12,-.308,-.451,.032,.032,.013,i===0?pink:ice);
 return (rx,ry,rz,z,yOffset)=>{
 body.rotation.set(rx,ry,rz,'ZXY');
 const size=.92+(4/w-.92)*z;
 body.scale.setScalar(size);body.position.y=yOffset*(1-z)-.14*size*z;
 renderer.render(scene,cam);
 };
}
