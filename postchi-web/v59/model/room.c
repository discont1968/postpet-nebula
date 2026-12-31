// Orthographic room renderer. Persistent geometry + small per-object transforms.
// Cache the stationary scenery and depth between animated character passes.
typedef unsigned int U;
typedef struct { float x,y,z,nx,ny,nz; } Vertex;
typedef struct { float x,y,z,r,g,b; } Screen;
#define SIZE (1160*1010)
static U pixels[SIZE],base[SIZE],galaxy[512*512],indices[600000];
static float depth[SIZE],fixed[SIZE],mat[25];
static float ao[240000];
float* contact(){return ao;}
static Vertex verts[240000];
static Screen pts[240000];
static int w,h;
static float scale;
U* image(){return pixels;}
U* stars(){return galaxy;}
U* tris(){return indices;}
Vertex* geometry(){return verts;}
float* matrix(){return mat;}
static float sat(float f){return __builtin_fminf(1.f,__builtin_fmaxf(f,0.f));}
static U color(float r,float g,float b){
 return 0xff000000u+(U)(sat(r)*255)+((U)(sat(g)*255)<<8)+((U)(sat(b)*255)<<16);
}
static float sq(float a){return a*a;}
void begin(int W,int H,float sz,int cached){
 w=W;h=H;scale=w/sz;
 if(cached){for(int i=0;i<w*h;i++){pixels[i]=base[i];depth[i]=fixed[i];}}
 else for(int i=0;i<w*h;i++){pixels[i]=0xffffffff;depth[i]=-100;}
}
void save(){for(int i=0;i<w*h;i++){base[i]=pixels[i];fixed[i]=depth[i];}}
#define X(i) (mat[i]*v.x+mat[i+4]*v.y+mat[i+8]*v.z+mat[i+12])
#define N(i) (mat[16+i]*v.nx+mat[19+i]*v.ny+mat[22+i]*v.nz)
// Mode 1 is an unlit surface, 2 the star portal, 3 a radial contact shadow.
void object(int start,int n,int t,int count,U rgb,float gloss,int mode){
 float cr=(rgb>>16)/255.f,cg=((rgb>>8)&255)/255.f,cb=(rgb&255)/255.f;
 for(int i=start;i<start+n;i++){
  Vertex v=verts[i];
  float x=X(0),y=X(1),z=X(2);
  Screen s={.5f*w+scale*x-.5f,.5f*h-scale*y-.5f,z,cr,cg,cb};
  if(mode==2||mode==3){s.r=v.x;s.g=v.y;s.b=v.z;}
  else if(mode!=1){
   float a=N(0),b=N(1),c=N(2);
   float inv=(c<0?-1.f:1.f)/__builtin_sqrtf(.0000001f+a*a+b*b+c*c);
   a*=inv;b*=inv;c*=inv;
   if(mode>=4){
    // Studio key, rose floor bounce, lilac fill. Local occlusion travels with the rig.
    float nd=-.48f*a+.70f*b+.53f*c, f=ao[i];
    float edge=sq(1-c), low=sat(-b), right=sat(a);
    float glow=sq(sat(-.52f*a+.64f*b+.565f*c));
    float speck=sat(-.42f*a+.5f*b+.757f*c);
    speck=sq(sq(sq(sq(speck))));
    if(mode==5){
     float sheen=gloss*(.215f*speck+.18f*sq(sq(sq(sat(.86f*a+.28f*b+.43f*c)))));
     s.r=cr*.84f+.062f*glow+.09f*edge+.04f*low+sheen*.74f;
     s.g=cg*(.81f+nd*.23f)+.017f*glow+.054f*edge+sheen*.87f;
     s.b=cb*(.83f+nd*.19f)+.08f*glow+.074f*edge+sheen;
    }else{
     float soft=.93f+.106f*nd+.035f*glow;
     float highlight=gloss*(.104f*glow+.052f*speck+.12f*edge);
     s.r=cr*(soft-.026f*right)+highlight+.064f*edge+.044f*low;
     s.g=cg*(soft+.078f*b-.047f*low)+highlight+.055f*edge;
     s.b=cb*(.925f+.057f*nd+.041f*b)+highlight+.085f*edge+.07f*right+.025f*low;
    }
    s.r*=1-f*.33f;s.g*=1-f*.60f;s.b*=1-f*.53f;
    pts[i]=s;continue;
   }
   float nd=-.49f*a+.78f*b+.39f*c;
   float light=.827f+.215f*nd+.048f*b;
   float rim=sq(1-c);
   float spec=sat(-.30f*a+.46f*b+.835f*c);
   spec=sq(sq(sq(spec)));spec=sq(spec);
   float edge=sat(.88f*a+.39f*b+.26f*c);
   float gl=gloss*(.65f*sq(spec)+.48f*sq(sq(edge))+.24f*rim);
   float bottom=sat(-b);
   s.r=cr*light+.105f*rim+.084f*bottom+gl+.027f;
   s.g=cg*light+.11f*rim+.019f*bottom+gl+.013f;
   s.b=cb*(.88f+.143f*nd)+.20f*rim+.112f*bottom+gl+.048f+.08f*sat(a);
  }
  pts[i]=s;
 }
 for(int j=t;j<t+count;j+=3){
  Screen a=pts[start+indices[j]],b=pts[start+indices[j+1]],c=pts[start+indices[j+2]];
  float ax=b.x-a.x,ay=b.y-a.y,bx=c.x-a.x,by=c.y-a.y,det=ax*by-ay*bx;
  if(__builtin_fabsf(det)<.00001f)continue;
  int x0=__builtin_ceilf(__builtin_fmaxf(0,__builtin_fminf(a.x,__builtin_fminf(b.x,c.x))));
  int x1=__builtin_fminf(w-1,__builtin_fmaxf(a.x,__builtin_fmaxf(b.x,c.x)));
  int y0=__builtin_ceilf(__builtin_fmaxf(0,__builtin_fminf(a.y,__builtin_fminf(b.y,c.y))));
  int y1=__builtin_fminf(h-1,__builtin_fmaxf(a.y,__builtin_fmaxf(b.y,c.y)));
  if(x0>x1||y0>y1||x0<0||y0<0||x1>=w||y1>=h)continue;
  float d=1.f/det;
  for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){
   float dx=x-a.x,dy=y-a.y,u=(dx*by-dy*bx)*d,v=(dy*ax-dx*ay)*d,l=1-u-v;
   if(l<-.00002f||u<-.00002f||v<-.00002f)continue;
   float z=l*a.z+u*b.z+v*c.z;int k=x+w*y;
   if(depth[k]>=z)continue;
   float r=l*a.r+u*b.r+v*c.r,g=l*a.g+u*b.g+v*c.g,bv=l*a.b+u*b.b+v*c.b;
   if(mode==3){
    float f=gloss*sq(sat(1-r*r-bv*bv));if(f<.001f)continue;
    U old=pixels[k];
    pixels[k]=color((old&255)*((1-f)/255)+cr*f,((old>>8)&255)*((1-f)/255)+cg*f,(old>>16&255)*((1-f)/255)+cb*f);
   }else if(mode==2){
    int ix=sat(.5f+r)*511,iy=sat(.5f-g)*511;
    pixels[k]=galaxy[ix+iy*512];
   }else pixels[k]=color(r,g,bv);
   depth[k]=z;
  }
 }
}
