// Water droplets carve gullies into a height field, then loose rock slides to its angle of repose.
// usage: far <n> <dx> <drops> <len> <radius> <strength> <talus rounds> in.f32 out.f32   in = height, weight(0..1), maxslope (3 planes)
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
static unsigned rs=777;static float rn(void){rs^=rs<<13;rs^=rs>>17;rs^=rs<<5;return (rs>>8)/16777216.f;}
int main(int c,char**v){int n=atoi(v[1]);float dx=atof(v[2]);long ND=atol(v[3]);int LEN=atoi(v[4]),R=atoi(v[5]);float str=atof(v[6]);int TR=atoi(v[7]);size_t N=(size_t)n*n;float*b=malloc(12L*N);FILE*f=fopen(v[8],"rb");if(fread(b,12,N,f)!=N)return 1;fclose(f);
float*z=b,*W=b+N,*S=b+2*N,*dz=malloc(4L*N),*flow=calloc(N,4);for(size_t i=0;i<N;i++)z[i]/=dx;
int bn=0,bo[400];float bw[400],bs=0;for(int y=-R;y<=R;y++)for(int x=-R;x<=R;x++){float d=sqrtf(x*x+y*y);if(d<=R){bo[bn]=y*n+x;bw[bn]=R+.5f-d;bs+=bw[bn++];}}for(int i=0;i<bn;i++)bw[i]/=bs;
int D[8]={-n-1,-n,-n+1,-1,1,n-1,n,n+1};float L[8]={1.41421f,1,1.41421f,1,1,1.41421f,1,1.41421f};
for(int round=0;round<TR;round++){
for(long q=0;q<ND/TR;q++){float x=R+2+rn()*(n-2*R-5),y=R+2+rn()*(n-2*R-5),ux=0,uy=0,sp=1,wa=1,se=0;
 for(int s=0;s<LEN;s++){int i=x,j=y;if(i<R+1||j<R+1||i>n-R-3||j>n-R-3)break;float a=x-i,e=y-j;size_t k=(size_t)j*n+i;float h0=z[k],h1=z[k+1],h2=z[k+n],h3=z[k+n+1];float gx=(h1-h0)*(1-e)+(h3-h2)*e,gy=(h2-h0)*(1-a)+(h3-h1)*a,h=h0*(1-a)*(1-e)+h1*a*(1-e)+h2*(1-a)*e+h3*a*e;
  ux=ux*.08f-gx*.92f;uy=uy*.08f-gy*.92f;float l=sqrtf(ux*ux+uy*uy);if(l<1e-5f)break;ux/=l;uy/=l;float nx=x+ux,ny=y+uy;int i2=nx,j2=ny;if(i2<1||j2<1||i2>n-3||j2>n-3)break;float a2=nx-i2,e2=ny-j2;size_t k2=(size_t)j2*n+i2;float hh=z[k2]*(1-a2)*(1-e2)+z[k2+1]*a2*(1-e2)+z[k2+n]*(1-a2)*e2+z[k2+n+1]*a2*e2;float dh=hh-h;
  float cap=fmaxf(-dh,.01f)*sp*wa*5.f;flow[k]+=wa;
  if(se>cap||dh>0){float dep=dh>0?fminf(dh,se):(se-cap)*.18f;se-=dep;dep*=W[k];z[k]+=dep*(1-a)*(1-e);z[k+1]+=dep*a*(1-e);z[k+n]+=dep*(1-a)*e;z[k+n+1]+=dep*a*e;}
  else{float er=fminf(fminf((cap-se)*.3f*str,-dh*.7f),.35f)*W[k];for(int m=0;m<bn;m++)z[k+bo[m]]-=er*bw[m];se+=er;}
  sp=sqrtf(fmaxf(sp*sp-dh*3.f,.05f));if(sp>4)sp=4;wa*=.985f;x=nx;y=ny;}}
for(int q=0;q<10;q++){memset(dz,0,4L*N);for(int y=1;y<n-1;y++)for(int x=1;x<n-1;x++){size_t i=(size_t)y*n+x;for(int e=0;e<8;e++){size_t j=i+D[e];float ex=z[i]-z[j]-S[i]*L[e];if(ex>0){ex*=.09f*fminf(W[i],1);dz[i]-=ex;dz[j]+=ex;}}}for(size_t i=0;i<N;i++)z[i]+=dz[i];}}
for(size_t i=0;i<N;i++)z[i]*=dx;f=fopen(v[9],"wb");fwrite(z,4,N,f);fwrite(flow,4,N,f);fclose(f);return 0;}
