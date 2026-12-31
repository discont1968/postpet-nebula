// PostPet / shell study. Orthographic turntable. Y up, +Z toward screen.
#include <embree4/rtcore.h>
#include <glm/glm.hpp>
#include <vector>
#include <cmath>
#include <cstdio>
#include <string>
#include <algorithm>
#include <omp.h>
using namespace glm;
using V=vec3;
using std::vector;
using std::sin;using std::cos;using std::pow;
extern "C" size_t WebPEncodeRGB(const uint8_t*,int,int,int,float,uint8_t**);
extern "C" void WebPFree(void*);
const float pi=3.14159265359,TA=pi*2;
float sat(float x){return clamp(x,0.f,1.f);}
struct Surface{V c;float shine;int kind;};
vector<Surface> mats;
int material(int hex,float shine=.3,int k=0){mats.push_back({V((hex>>16)&255,(hex>>8)&255,hex&255)/255.f,shine,k});return mats.size()-1;}
int shell=material(0x7fbfff,1,1),rim=material(0x699aff,1,1),petal=material(0xf13988,.84,2),light=material(0xff669b,1,2),alu=material(0xb5c5e4,1,3),brass=material(0xf5c884,1,3),screen=material(0xffffff,1,4),pcb=material(0x4876b4,.16),line=material(0x8fbbe6,.16),black=material(0x131d37,.2),navy=material(0x213872,.4),bone=material(0xe8efff,.34),deep=material(0x090e22,.02),pewter=material(0x8396c8,.65,5),ice=material(0xc6e5ff,.9,1),rubber=material(0x9a2162,.4),film=material(0xabc8ff,.75,1),copper=material(0xdf7943,.4);
vector<V> v,n;
vector<uvec3> tri;vector<int> surf;
RTCScene scene;
unsigned char room[852*1846*3];
template<class Fun> void patch(int m,int w,int h,Fun f){
 int start=v.size();
 for(int y=0;y<=h;y++)for(int x=0;x<=w;x++){
 float a=float(x)/w,b=float(y)/h,d=.00024;
 V p=f(a,b),dx=f(a+d,b)-f(a-d,b),dy=f(a,b+d)-f(a,b-d),nn=cross(dx,dy);
 v.push_back(p);n.push_back(length(nn)>1e-13f?normalize(nn):V(0,0,1));
 if(x&&y){int i=v.size()-1;tri.push_back({i-w-2,i-w-1,i});tri.push_back({i,i-1,i-w-2});surf.push_back(m);surf.push_back(m);}
 }
}
void ball(int m,float x,float y,float z,float a,float b,float c,int count=32){
 patch(m,count,count/2,[=](float t,float s){float r=(s-.5)*3.14152;return V(x+a*cos(TA*t)*cos(r),y+b*sin(TA*t)*cos(r),z+c*sin(r));});
}
void strip(int m,V a,V b,float rad,int seg=10){
 V d=normalize(b-a),r=normalize(cross(d,abs(d.z)>.98?V(1,0,0):V(0,0,1))),s=cross(d,r);
 patch(m,seg,1,[=](float t,float u){return mix(a,b,u)+rad*(r*cos(t*TA)+s*sin(t*TA));});
}
void torus(int m,V p,float radius,float r,float depth=1,int count=48){
 patch(m,count,14,[=](float t,float s){float a=TA*t,b=TA*s;return p+V((radius+r*cos(b))*cos(a),(radius+r*cos(b))*sin(a),r*depth*sin(b));});
}
void box(int m,float x,float y,float z,float w,float h,float d,float r=.001,float rot=0){
 V half(w*.5f,h*.5f,d*.5f);r=std::min(r,std::min(half.x,std::min(half.y,half.z))*.98f);
 for(int j=0;j<3;j++)for(float side:{-1.f,1.f}){
 int k=(j+1)%3,l=(j+2)%3;
 auto coord=[&](float f,float a){return f<.25?-a+4*r*f:f>.75?a-4*r*(1-f):(f-.5f)*4*(a-r);};
 patch(m,4,4,[=](float t,float s){V p;p[j]=half[j]*side;p[k]=coord(t,half[k]);p[l]=coord(s,half[l]);V q=clamp(p,r-half,half-r);p=q+r*normalize(p-q);return V(x+p.x*cos(rot)-p.y*sin(rot),y+p.y*cos(rot)+p.x*sin(rot),z+p.z);});
 }}
void panel(int m,float x,float y,float z,float w,float h,float d,float r,float bevel=.006){
 // Rounded extruded panel with a rolled lip
 V mid(x,y,z);
 for(int i=0;i<4;i++){
 auto outline=[=](float t,float off){float a=(i+t)*pi*.5;
 return V((i==0||i==3?1:-1)*(w*.5-r)+(r+off)*cos(a),(i<2?1:-1)*(h*.5-r)+(r+off)*sin(a),0);};
 auto next=[=](float t,float off){float a=(i+1)*pi*.5;V p=outline(1,off),q=p;q[(i%2)]=-q[(i%2)];return mix(p,q,t);};
 auto part=[&](auto path,int count){
 patch(m,count,1,[&](float t,float u){return mid+path(t,0)+V(0,0,(u-.5f)*(d-2*bevel));});
 for(float sign:{1.f,-1.f}){
 patch(m,count,5,[&](float t,float u){float a=u*pi*.5;return mid+path(t,(cos(a)-1)*bevel)+V(0,0,sign*(d*.5-bevel+bevel*sin(a)));});
 patch(m,count,1,[&](float t,float u){return mid+path(t,-bevel)*u+V(0,0,sign*d*.5);});
 // Triangle fans need an exact end normal at the center
 for(int k=int(n.size())-2*(count+1);k<n.size();k++)n[k]=V(0,0,1);
 }};
 part(outline,18);part(next,1);
 }}
void disk(int m,float x,float y,float z,float r,float d){
 strip(m,V(x,y,z-d/2),V(x,y,z+d/2),r,64);
 for(float a:{-1.f,1.f}){patch(m,64,1,[=](float t,float s){return V(x+r*s*cos(TA*t),y+r*s*sin(TA*t),z+a*d*.5);});}
}
V egg(float t,float r,float z){return V(r*cos(t)*(1-.148*sin(t)),r*1.177*sin(t),z);}
void wall(int m,vector<vec2> p){
 for(int i=1;i<p.size();i++){
 vec2 a=p[i-1],b=p[i],d=b-a,T0=i==1?d:normalize(normalize(d)+normalize(a-p[i-2]))*length(d),T1=i+1==p.size()?d:normalize(normalize(d)+normalize(p[i+1]-b))*length(d);
 patch(m,144,4,[=](float t,float u){vec2 q=mix(a,b,u*u*(3-2*u))+u*(1-u)*((1-u)*T0-u*T1);return egg(TA*t,q.x,q.y);});
 }}
void screw(float x,float y,float z,float s,float r=.048){
 disk(navy,x,y,z-s*.012,r*1.28,.018);disk(rim,x,y,z-s*.06,r*1.48,.10);torus(ice,{x,y,z},r*1.19,.008);
 disk(alu,x,y,z,r,.014);torus(alu,{x,y,z+.007f*s},r-.005,.0055);
 for(float a:{.27f,1.8408f})box(deep,x,y,z+.0075*s,r*1.38,r*.29,.003,.001,a+x*1.2);
}
void component(float x,float y,float z,bool horiz,int type){
 float a=horiz?.064:.036,b=horiz?.036:.064;
 box(type,x,y,z,a,b,.027,.006);
 for(float d:{-1.f,1.f})box(alu,x+d*(horiz?.03:0),y+d*(horiz?0:.03),z,horiz?.014:.038,horiz?.038:.014,.029,.003);
}
void chip(float x,float y,float z,float w,float h,int pins){
 box(black,x,y,z,w,h,.058,.008);
 for(int k=0;k<pins;k++)for(float s:{-1.f,1.f})box(alu,x+w*.87*((k+.5f)/pins-.5),y+s*(h*.5+.021),z,.013,.056,.022,.004);
 disk(pewter,x+w*.35,y+h*.25,z-.03,.012,.004);
}
void trace2(float x,float y,float a,float b,float z,int m=line,float radius=.003){
 strip(m,{x,y,z},{a,b,z},radius,6);
}
void electronics(){
 // Detail the cell latch edge and keyed flex connector. The shallow wells stay visible through the tint.
 for(float side:{-1.f,1.f}){
 box(navy,.538*side,-.31,-.401,.008,.789,.009,.003);
 box(navy,0,-.313+side*.556,-.401,.754,.009,.009,.003);
 for(int i=0;i<4;i++){
 float x=side*(.32+.041*i);
 box(brass,x,.805,.05,.021,.054,.022,.003);
 trace2(x,.778,x-.06*side,.705,.036);
 }
 torus(ice,{.721f*side,.436f,.211f},.055,.011);
 torus(rim,{.786f*side,-.39f,.254f},.063,.012);
 disk(alu,.721*side,.436,.225,.026,.09);
 disk(alu,.786*side,-.39,.22,.026,.082);
 for(int j=0;j<3;j++) {
 float x=side*.45,y=-.51+j*.053;
 component(x,y,-.092,true,pewter);
 }
 }
 panel(navy,0,-.919,-.302,.394,.076,.062,.026,.008);
 panel(ice,0,-.905,-.328,.35,.032,.015,.013,.006);
 for(int k=0;k<6;k++){
 float x=(k-2.5)*.027+.03;
 box(brass,x,.514,-.059,.014,.156,.018,.003);
 }
 // The PCB has scalloped shoulders around the antenna and a bottom keypad extension.
 panel(pcb,0,-.054,0,1.504,1.54,.07,.258);
 panel(pcb,0,-.05,.001,1.014,1.804,.067,.23);
 for(float s:{1.f,-1.f}){
 for(int i=0;i<6;i++){
 float x=s*(.555+i*.03),y=.566-i*.047;
 trace2(x,y,x,-.52+i*.022,-.035);
 trace2(x,y,x-.19*s,y+.19,-.035);
 trace2(x,-.52+i*.022,x-.23*s,-.75+i*.022,-.035);
 trace2(x,y,x,-.51+i*.022,.035);
 disk(brass,x,y,-.037,.012,.007);disk(brass,x,-.48+i*.016,.037,.012,.006);
 }
 for(int i=0;i<5;i++){component(s*.691,.26-i*.118,.054,false,i%2?black:pewter);component(s*.593,.234-i*.13,-.06,true,i%2?pewter:black);}
 for(int i=0;i<3;i++)component(s*(.25+i*.092),.658,.058,false,i%2?black:pewter);
 for(int i=0;i<4;i++)trace2(s*(.1+i*.04),.605,s*(.1+i*.04),.806,.035);
 for(int k=0;k<3;k++)disk(brass,s*(.254+k*.046),.74,.04,.012,.006);
 for(int i=0;i<5;i++)trace2(s*(.06+i*.036),.85,s*(.06+i*.036),.52,-.035);
 }
 chip(.272,.505,-.085,.31,.245,9);chip(-.46,.313,-.08,.142,.104,5);
 for(int i=0;i<4;i++)component(.12+i*.085,.257,-.055,true,i==2?black:pewter);
 for(int i=0;i<4;i++)component(.13+i*.096,.746,-.056,false,i%2?pewter:black);
 panel(black,0,.719,.078,.314,.12,.084,.024);
 for(float s:{-1.f,1.f})box(alu,s*.084,.716,.126,.106,.069,.024,.007);
 for(float s:{1.f,-1.f}){
 for(int k=0;k<5;k++){
 float x=s*(.112+k*.045);
 trace2(x,.925,x,.792,.04);
 trace2(x,.792,x+.172*s,.62,.04);disk(brass,x,.787,.043,.009,.004);
 }
 for(int k=0;k<3;k++){
 float x=s*(.58+k*.049);
 disk(alu,x,-.571,-.044,.014,.008);trace2(x,-.57,x,-.35,-.039);
 disk(alu,x,-.625,.041,.013,.006);
 }
 for(int k=0;k<7;k++){
 float x=s*(.35+k*.036);trace2(x,-.572,x-.105*s,-.7,.038);trace2(x-.105*s,-.7,x-.105*s,-.787,.038);
 }
 }
 for(int i=0;i<6;i++){box(alu,(i-2.5)*.091,-.658,.06,.031,.09,.028);trace2((i-2.5)*.091,-.689,(i-2.5)*.12,-.767,.043);}
 // Molded screw towers and radial webbing
 for(float s:{-1.f,1.f}){
 for(auto p:vector<vec2>{{.721,.436},{.786,-.390},{.555,-.722},{.332,.862}}){
 float x=s*p.x,y=p.y;
 disk(rim,x,y,0,.072,.472);disk(pewter,x,y,0,.028,.488);
 for(float d:{-.22f,.22f})torus(ice,{x,y,d},.062,.011);
 box(ice,x*.93,y,.0,.13,.017,.455,.005);
 }
 for(float y:{-.24f,.22f}){box(ice,s*.824,y,.011,.18,.018,.274,.004);box(rim,s*.853,y,.015,.066,.045,.163,.004);}
 box(ice,s*.325,.673,0,.016,.395,.43,.005);
 for(int i=0;i<3;i++){float x=.155+i*.125;box(rim,x*s,-.713,.137,.016,.223,.195,.004,.16*s);}
 }
 // LCD stack
 panel(black,0,.024,.148,1.316,1.188,.19,.104,.016);
 panel(pewter,0,.024,.259,1.264,1.132,.049,.107,.012);
 panel(navy,0,.024,.288,1.212,1.074,.031,.087,.007);
 panel(ice,0,.024,.312,1.199,1.048,.026,.082,.006);
 panel(black,0,.024,.337,1.164,1.02,.038,.069,.006);
 panel(ice,0,.024,.368,1.182,1.04,.039,.069,.009);
 panel(screen,0,.024,.355,1.12,.968,.01,.064,.002);
 // A recessed arc of three pink rubber caps.
 for(int i=-1;i<=1;i++){
 float x=.299*i,y=-.84+.068*abs(i);
 disk(navy,x,y,.172,.103,.253);disk(rim,x,y,.316,.115,.062);
 torus(ice,{x,y,.35},.102,.014);torus(navy,{x,y,.351},.088,.007);
 disk(rubber,x,y,.362,.078,.056);torus(petal,{x,y,.386},.065,.013);
 ball(petal,x,y,.388,.076,.076,.037);
 }
 // Coin cell, sprung contacts, cover, piezo and grille
 disk(black,0,-.32,-.119,.452,.143);
 disk(alu,0,-.32,-.228,.384,.095);torus(alu,{0,-.32,-.272},.366,.013);
 disk(pewter,0,-.32,-.274,.333,.01);
 torus(alu,{0,-.32,-.28},.313,.004);
 for(float angle:{0.f,pi*.5f})box(navy,0,-.32,-.282,.155,.022,.004,.001,angle);
 for(float s:{-1.f,1.f}){panel(brass,s*.339,-.32,-.282,.177,.125,.025,.02);box(alu,s*.374,-.32,-.298,.091,.063,.011);}
 
 
 panel(film,0,-.314,-.341,1.08,1.12,.136,.153,.024);
 for(float side:{-1.f,1.f}){
   box(ice,side*.529,-.314,-.405,.014,.806,.012,.005);
   box(ice,0,-.314+side*.548,-.405,.778,.014,.012,.005);
   box(navy,side*.258,.214,-.398,.108,.035,.023,.006);
   box(ice,side*.258,.218,-.406,.105,.013,.016,.005);
 }
 for(int i=0;i<4;i++){
 float sx=(i==0||i==3)?1.f:-1.f,sy=i<2?1.f:-1.f;
 for(int j=0;j<12;j++){
 auto at=[&](float a){return V(.387*sx+.142*cos(a),-.314+.407*sy+.142*sin(a),-.405);};
 strip(ice,at((i+j/12.f)*pi/2),at((i+(j+1)/12.f)*pi/2),.007);
 }}
 
 screw(0,-.772,-.42,-1);
 for(int i=0;i<3;i++)box(ice,0,-.605-i*.029,-.415,.204,.016,.022,.004);
 disk(black,-.233,.533,-.176,.228,.225);
 disk(brass,-.233,.533,-.30,.204,.022);
 disk(pewter,-.233,.533,-.317,.178,.009);
 torus(ice,{-.233,.533,-.331},.215,.016);
 for(int j=-3;j<=3;j++)for(int i=-3;i<=3;i++){
 float x=.052*(i+.5*(j&1)),y=.045*j;
 if(x*x+y*y>.024f)continue;
 float a=x-.233,b=y+.533,c=-.385+.065*(a*a+b*b);
 disk(deep,a,b,c,.017,.015);torus(rim,{a,b,c-.007f},.017,.003,1,16);
 }
 for(float s:{-1.f,1.f}){screw(s*.721,.436,-.298,-1);screw(s*.786,-.39,-.312,-1);}
 disk(navy,.332,.752,-.343,.038,.037);disk(deep,.332,.752,-.364,.021,.012);
 torus(ice,{.332,.752,-.368},.034,.006);
 // Curved plated aerial
 V p(0,1.106,0);for(int i=1;i<=28;i++){float t=i/28.f;V q(.221*t*t,1.106+.478*t-.097*t*t,0);if(i<=22){strip(alu,p,q,.05,36);ball(alu,q.x,q.y,0,.05,.05,.05,16);}p=q;}
 strip(navy,{0,1.045,0},{0,1.176,0},.106,40);strip(alu,{0,1.167,0},{.007,1.207,0},.079,40);
 ball(light,.225,1.487,0,.154,.154,.154,56);ball(petal,.219,1.475,0,.12,.12,.12);
}
void create(){
 electronics();
 for(float s:{1.f,-1.f}){
 vector<vec2> profile={{.00001,.385},{.45,.379},{.63,.364},{.72,.347},{.8,.32},{.875,.281},{.93,.234},{.968,.179},{.993,.109},{1,.047},{.999,.017},{.99,.005},{.959,.005},{.949,.023},{.945,.10},{.924,.158},{.879,.213},{.79,.269},{.683,.302},{.55,.317},{.00001,.331}};
 for(auto &p:profile)p.y*=s;
 wall(shell,profile);
 }
 wall(rim,{{.952,-.019},{.993,-.009},{.991,.009},{.952,.019}});
 RTCDevice dv=rtcNewDevice(nullptr);
 scene=rtcNewScene(dv);
 auto geom=rtcNewGeometry(dv,RTC_GEOMETRY_TYPE_TRIANGLE);
 rtcSetSharedGeometryBuffer(geom,RTC_BUFFER_TYPE_VERTEX,0,RTC_FORMAT_FLOAT3,v.data(),0,sizeof(V),v.size());
 rtcSetSharedGeometryBuffer(geom,RTC_BUFFER_TYPE_INDEX,0,RTC_FORMAT_UINT3,tri.data(),0,sizeof(uvec3),tri.size());
 rtcCommitGeometry(geom);rtcAttachGeometry(scene,geom);rtcReleaseGeometry(geom);rtcCommitScene(scene);
}
V rightDir,camDir;
float rect(V v,float x,float y,float wx,float wy,float soft){
 return 1-smoothstep(1.f-soft,1.f+soft,std::max(abs(v.x-x)/wx,abs(v.y-y)/wy));
}
V env(V r,float soft){
 V c=V(.11,.14,.27)+(.48f+.47f*r.y)*V(.37,.39,.46);
 V p(dot(r,rightDir),r.y,dot(r,camDir));
 p.x+=.26*p.y;
 if(p.z>0) {
 c+=V(1.75,1.8,1.92)*rect(p,-.48,.49,.245,.244,soft);
 c+=V(1.3,1.55,1.9)*rect(p,.81,.06,.072,.79,soft);
 c+=V(1.82,1.48,1.55)*rect(p,.19,.81,.49,.055,soft);
 c+=V(1.11,.72,1.0)*rect(p,-.11,-.78,.62,.05,soft);
 c+=V(1.4,1.47,1.62)*rect(p,-.89,-.22,.049,.68,soft);
 }else{
 c+=V(1.6,1.78,1.9)*rect(p,-.62,.05,.12,.8,soft);
 c+=V(1.58,1.34,1.8)*rect(p,.66,.29,.355,.49,soft);
 }
 return c;
}
int hit(V p,V d,V& q,V& nn){
 RTCRayHit r={};r.ray.org_x=p.x;r.ray.org_y=p.y;r.ray.org_z=p.z;
 r.ray.dir_x=d.x;r.ray.dir_y=d.y;r.ray.dir_z=d.z;r.ray.tnear=.0000035;r.ray.tfar=10;r.ray.mask=-1;
 r.hit.geomID=RTC_INVALID_GEOMETRY_ID;rtcIntersect1(scene,&r);
 if(r.hit.geomID==RTC_INVALID_GEOMETRY_ID)return -1;
 auto tr=tri[r.hit.primID];q=p+r.ray.tfar*d;
 nn=normalize((1-r.hit.u-r.hit.v)*n[tr.x]+r.hit.u*n[tr.y]+r.hit.v*n[tr.z]);
 return surf[r.hit.primID];
}
V sampleRoom(V p){
 float u=(p.x/1.12+.5)*852,v=(.5-(p.y-.024)/.968)*736+111.61;
 int i=(clamp(int(v),0,1845)*852+clamp(int(u),0,851))*3;
 return V(room[i],room[i+1],room[i+2])/255.f;
}
V ray(V p,V d){
 V color(0),alpha(1),q,N;
 int total=0;
 for(int i=0;i<17;i++){
 int id=hit(p,d,q,N);
 if(id<0)return color+alpha*(total?V(.49,.78,1.):V(1));
 auto m=mats[id];if(dot(N,d)>0)N=-N;
 float nd=-dot(N,d);
 V r=reflect(d,N);
 float f=pow(1-nd,4.f);
 if(m.kind==1){
 if(id==shell){V a=abs(q)-V(.49,.42,0); a.y=abs(q.y-.024)-.42; if(q.z>0&&length(max(vec2(a),vec2(0)))<.102f){p=q;continue;} if(q.z<0){vec2 u=abs(vec2(q.x,q.y+.314))-vec2(.39,.41);if(length(max(u,vec2(0)))<.14f){p=q;continue;}}}
 bool outer=(id==shell);
 float radius=length(vec2(q.x,q.y*.85f));
 bool entering=dot(d,V(q.x,q.y,q.z*5.f))<0;
 float factor=entering?.69f:1.455f;
 V rd=refract(d,N,factor);
 bool tir=dot(rd,rd)<.3;
 if(tir){total++;if(total>3)return color+alpha*V(.074,.17,.44);rd=r;}
 float spec=(tir?.082:.037+.27*f)*(i==0?1.:.41);
 V reflection=env(r,.19);
 if(i==0){
 float u=dot(q,rightDir);
 float v=q.y;
 float sky=.015+.04*sat((q.y+1.f)*.55f)+.038*abs(u);
 float spec1=smoothstep(.78f,1.f,sat(dot(r,normalize(V(0,.39,0)+camDir-rightDir*.36f))));
 float band=rect(V(u+.35f*v,v,0),-.411,.674,.42,.041,.38)*.39;
 color+=V(.38,.60,1)*(sky+.095f*spec1);
 color+=V(.88,.94,1)*band*sat(nd);
 }
 color+=alpha*(spec*1.32f*reflection*reflection+V(.006,.013,.024));
 float edge=1-nd;
 float thickness=outer?1.f: .42f;
 V transmission=mix(V(1),V(.756,.917,.998),thickness*(1+edge*.5f));
 if(id==ice&&q.z>.35&&abs(q.x)<.571&&abs(q.y-.024)<.496){d=normalize(mix(d,rd,.01f));alpha=V(.985,.985,1);color*=.10f;p=q;continue;}
 if(id==rim)transmission*=V(.916,.948,1.);
 if(id==ice)transmission=V(.923,.977,.999);
 if(id==film)transmission=V(.82,.929,1.);
 alpha*=transmission*(1.f-spec);
 if(id==shell&&q.z>0&&i==0&&abs(q.x)<.56&&abs(q.y-.024)<.48)alpha=V(.985,.992,1.);
 d=normalize(mix(d,rd,tir?1.f:(outer?.92f:.29f)));
 p=q;
 continue;
 }
 V L=normalize(-.67f*rightDir+V(0,.8,0)+.75f*camDir);
 float l=dot(N,L),fill=dot(N,normalize(.82f*rightDir+V(0,.08,0)+.44f*camDir));
 V c=m.c*(.66f+.395f*std::max(0.f,l)+.21f*fill);
 if(m.kind==4)c=sampleRoom(q)*.99f;
 else if(m.kind==3||m.kind==5){
 V e=env(r,m.kind==3?.14:.86);
 c=m.c*(.26f+e*.68f+V(.17f*nd));
 
 if(m.kind==5){
 float angle=atan2(q.x,q.y+.32f)+camDir.x;
 float pattern=.53+.29*cos(2*angle)+.08*sin(4*angle)+.022*sin(530*length(vec2(q.x,q.y+.32)));
 c=mix(V(.44,.53,.69),V(1,.985,1),pattern)+.16f*(e-V(.44));
 }
 if(id==brass)c+=V(.25,.12,.02);
 }else if(m.kind==2){
 float lightAmount=sat(dot(N,normalize(V(-.42,.6,0)+camDir*.65f)));
 c=m.c*(.72f+.43f*lightAmount)+V(.15,.10,.07)*f+V(.09,.115,.083)*std::max(0.f,l);
 c+=V(.05,.04,.068)+(.055f+f*.075f)*env(r,.91)*env(r,.91);
 c+=V(.33,.29,.3)*pow(sat(dot(r,L)),id==light?90.f:28.f);
 }else{
 c+=m.shine*(.19f+.35f*f)*env(r,.37);
 }
 
 if(m.kind==0||m.kind==3||m.kind==5){
 float darkness=0;
 if(id==pcb||id==line){
 float dx=std::abs(q.x)-.65f,dy=std::abs(q.y-.024f)-.585f;
 if(q.z>0)darkness+=.46*exp(-14.f*length(max(vec2(dx,dy),vec2(0))));
 for(float side:{-1.f,1.f})darkness+=.29*exp(-11.f*abs(length(vec2(q.x-.779f*side,q.y+.39))-.06f));
 c+=V(.02,.05,.07)*(.7f+cos(5*q.y+q.x*4));
 }
 if(m.kind==5)darkness=.45*pow(sat(length(vec2(q.x,q.y+.32))/.34f),10.f);
 c*=1.f-darkness;
 }
 return color+alpha*c;
 }
 return color+alpha*V(.12,.33,.69);
}
int main(int argc,char**argv){
 FILE* file=fopen("home.rgb","rb");fread(room,1,sizeof(room),file);fclose(file);
 create();
 int S=atoi(argv[1]),aa=atoi(argv[2]),count=atoi(argv[3]);
 vector<unsigned char> rgb(3*S*S);
 fprintf(stderr,"%d triangles\n",int(tri.size()));
 for(int frame=atoi(argv[4]);frame<=atoi(argv[5]);frame+=argc>7?atoi(argv[7]):1){
 double begin=omp_get_wtime();
 float a=TA*frame/count;
 camDir=V(-sin(a),0,cos(a));rightDir=V(cos(a),0,sin(a));
 #pragma omp parallel for schedule(dynamic,4)
 for(int j=0;j<S;j++)for(int i=0;i<S;i++){
 V result(0);
 for(int sy=0;sy<aa;sy++)for(int sx=0;sx<aa;sx++){
 float x=3.f*((i+(sx+.5f)/aa)/S-.5f),y=.23f+3.f*(.5f-(j+(sy+.5f)/aa)/S);
 V c=abs(x)>1.04f||y>1.65f||y< -1.18f?V(1):ray(3.f*camDir+V(0,y,0)+x*rightDir,-camDir);
 result+=clamp(c,0.f,1.f);
 }
 for(int k=0;k<3;k++)rgb[(j*S+i)*3+k]=int(result[k]*(255.f/(aa*aa))+.5f);
 }
 char path[512];sprintf(path,"%s%03d.webp",argv[6],frame);
 unsigned char* bytes;auto len=WebPEncodeRGB(rgb.data(),S,S,3*S,S>800?96:88,&bytes);
 FILE* o=fopen(path,"wb");fwrite(bytes,1,len,o);fclose(o);WebPFree(bytes);
 fprintf(stderr,"%d: %.2fs\n",frame,omp_get_wtime()-begin);
 }}
