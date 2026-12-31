// WebGL-free path. Rasterize the exact same object in three depth-tested passes.
// No pre-rendered device views are used. Normals and depth are interpolated at each pixel.
typedef unsigned char byte;
typedef unsigned int uint;
typedef struct {float x,y,z;} V;
typedef struct {V p,n;} Projected;
typedef struct {int a,b,c;} Tri;
#define MAX 1080
static uint pixels[MAX*MAX],background[MAX*MAX],env[18*65536],lcd[852*736];
static float depth[MAX*MAX];
static Projected pv[193000];
static uint input[2100000];
static int groups[3][264000],sizes[3];
uint* geo(){return input;}
uint* screen(){return lcd;}
uint* atlas(){return env;}
static V *v,*n;
static Tri *tri;
static byte *ids;
void init(){
 v=(V*)(input+2);n=v+input[0];tri=(Tri*)(n+input[0]);ids=(byte*)(tri+input[1]);
 for(int i=0;i<input[1];i++){
 int id=ids[tri[i].a],pass=id==0?2:id==1||id==14||id==16?1:0;
 groups[pass][sizes[pass]++]=i;
 }
}
static float minf(float a,float b){return __builtin_fminf(a,b);}
static float maxf(float a,float b){return __builtin_fmaxf(a,b);}
static int clamp(int a,int hi){return a<0?0:a>hi?hi:a;}
static uint pack(float r,float g,float b){return 0xff000000u+clamp((int)r,255)+(clamp((int)g,255)<<8)+(clamp((int)b,255)<<16);}
static inline float sqr(float a){return a*a;}
static inline float absf(float a){return __builtin_fabsf(a);}
static inline float red(uint c){return c&255;}
static inline float green(uint c){return (c>>8)&255;}
static inline float blue(uint c){return (c>>16)&255;}
uint* draw(int W,float co,float si){
 int len=W*W;float scale=W/3.f;
 for(int i=0;i<len;i++){pixels[i]=0xffffffff;depth[i]=-3;}
 for(int i=0;i<input[0];i++){
 V a=v[i],b=n[i];
 pv[i]=(Projected){{(a.x*co+a.z*si+1.5f)*scale-.5f,(1.73f-a.y)*scale-.5f,a.z*co-a.x*si},{b.x*co+b.z*si,b.y,b.z*co-b.x*si}};
 }
 for(int pass=0;pass<3;pass++){
 if(pass)for(int i=0;i<len;i++)background[i]=pixels[i];
 for(int m=0;m<sizes[pass];m++){
 Tri t=tri[groups[pass][m]];int id=ids[t.a];
 Projected A=pv[t.a],B=pv[t.b],C=pv[t.c];V a=A.p,b=B.p,c=C.p;
 int x0=(int)__builtin_ceilf(minf(a.x,minf(b.x,c.x))),x1=(int)maxf(a.x,maxf(b.x,c.x));
 int y0=(int)__builtin_ceilf(minf(a.y,minf(b.y,c.y))),y1=(int)maxf(a.y,maxf(b.y,c.y));
 if(x0>x1||y0>y1)continue;
 float ax=b.x-a.x,ay=b.y-a.y,bx=c.x-a.x,by=c.y-a.y;
 float den=ax*by-ay*bx;if(absf(den)<1.e-7f)continue;
 float inv=1.f/den;
 for(int y=y0;y<=y1;y++){
 float dy=y-a.y;
 for(int x=x0;x<=x1;x++){
 float dx=x-a.x,u=(dx*by-dy*bx)*inv,h=(dy*ax-dx*ay)*inv,w=1-u-h;
 if(u<-.000001f||h<-.000001f||w<-.000001f)continue;
 float z=a.z*w+b.z*u+c.z*h;
 int k=x+y*W;if(depth[k]>=z)continue;
 float X=((x+.5f)/scale-1.5f)*co-z*si,Y=1.73f-(y+.5f)/scale,Z=((x+.5f)/scale-1.5f)*si+z*co;
 if(id==0){
 float s=Z>0?.49f:.39f,r=Z>0?.42f:.41f;
 if(sqr(maxf(0,absf(X)-s))+sqr(maxf(0,absf(Y-(Z>0?.024f:-.314f))-r))< (Z>0?.0104f:.0196f))continue;
 }
 if(id==14&&Z>.35f&&absf(X)<.571f&&absf(Y-.024f)<.496f)continue;
 depth[k]=z;
 if(id==6){pixels[k]=lcd[clamp((X/1.12f+.5f)*852,851)+852*clamp((.5f-(Y-.024f)/.968f)*736,735)];continue;}
 float nx=A.n.x*w+B.n.x*u+C.n.x*h,ny=A.n.y*w+B.n.y*u+C.n.y*h,nz=A.n.z*w+B.n.z*u+C.n.z*h;
 float invn=(nz<0?-1.f:1.f)/__builtin_sqrtf(nx*nx+ny*ny+nz*nz+1e-10f);
 nx*=invn;ny*=invn;nz*=invn;
 uint shade=env[(id<<16)+clamp((nx+1)*127.5f+.5f,255)+256*clamp((ny+1)*127.5f+.5f,255)];
 if(!pass){
 if(id==7||id==8){
 float r2=sqr(maxf(0,absf(X)-.65f))+sqr(maxf(0,absf(Y-.024f)-.585f));
 float s2=sqr(absf(X)-.779f)+sqr(Y+.39f);
 float shadow=(Z>0?.55f/(1+190*r2):0)+.34f/(1+510*s2);
 float w=X*4+Y*5;w-=6.283185f*__builtin_nearbyintf(w*.159155f);
 float f=.99f-shadow+.049f*w*(3.14159f-absf(w));
 pixels[k]=pack(red(shade)*f,green(shade)*f,blue(shade)*f);
 }else if(id==13){
 float a=sqr(Y+.32f),b=sqr(X),r=__builtin_sqrtf(a+b),p=minf(1,r/.34f),p2=p*p,p4=p2*p2;
 float f=.94f+.38f*(a-b)/(.001f+a+b)-.34f*p4*p4*p2;
 pixels[k]=pack(red(shade)*f+41,green(shade)*f+43,blue(shade)*f+51);
 }else pixels[k]=shade|0xff000000u;
 continue;
 }
 int shift=id==0?(int)(-W*.016f*(1.f-nz)):0;
 int sample=k+(int)(nx*shift)-(int)(ny*shift)*W;
 uint src=background[clamp(sample,len-1)];
 float blend=(shade>>24)/255.f;
 float band=0;
 if(id==0){
 float f=nz*27.f;f-=6.283185f*__builtin_nearbyintf(f*.159155f);
 blend*=minf(1.08f,.66f+.36f*nz+.03f*f*(3.14159f-absf(f))*(1-nz)+.07f*Y);
 band=maxf(0,1-13*absf(Y+.22f*(x/(float)W-.5f)-.754f))*nz;
 }
 pixels[k]=pack(red(shade)+red(src)*blend*.81f+14*band,green(shade)+green(src)*blend*.957f+24*band,blue(shade)+blue(src)*blend+36*band);
 }
 }
 }
 }
 return pixels;
}
