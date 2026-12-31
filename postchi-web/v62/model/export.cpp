// Export the original geometry verbatim. Each patch belongs to exactly one material.
#define main offlineMain
#include "shell.cpp"
#undef main
int main(){
 create();
 int nv=v.size(),nt=tri.size();
 vector<unsigned char> ids(nv,255);
 for(int j=0;j<nt;j++)for(int k=0;k<3;k++){
  auto a=tri[j][k]; if(ids[a]!=255&&ids[a]!=surf[j])return 1;ids[a]=surf[j];
 }
 auto out=fopen("live.bin","wb");
 fwrite(&nv,4,1,out);fwrite(&nt,4,1,out);
 fwrite(v.data(),12,nv,out);fwrite(n.data(),12,nv,out);
 fwrite(tri.data(),12,nt,out);fwrite(ids.data(),1,nv,out);fclose(out);
 fprintf(stderr,"%d verts, %d triangles\n",nv,nt);
}
