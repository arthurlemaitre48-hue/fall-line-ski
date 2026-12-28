// Verlet ragdoll: body points held by bones and joint limits, colliding with snow, rails, trees and houses.
import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),cl=(x,a=0,b=1)=>x<a?a:x>b?b:x;
export const I={pel:0,nek:1,hed:2,shL:3,shR:4,elL:5,elR:6,haL:7,haR:8,hpL:9,hpR:10,knL:11,knR:12,ftL:13,ftR:14,toL:15,toR:16,tpL:17,tlL:18,tpR:19,tlR:20};
const RAD=[.14,.13,.125,.10,.10,.06,.06,.05,.05,.12,.12,.085,.085,.06,.06,.05,.05,.02,.02,.02,.02],INV=[.55,.6,1,.9,.9,1.4,1.4,1.9,1.9,.8,.8,1.1,1.1,1.3,1.3,1.6,1.6,1.8,1.8,1.8,1.8];
// [a, b, length or min, max, stiffness]
const B=[[0,1,.60],[1,2,.20],[1,3,.195],[1,4,.195],[3,4,.37],[0,9,.10],[0,10,.10],[9,10,.19],[3,5,.29],[4,6,.29],[5,7,.262],[6,8,.262],[9,11,.401],[10,12,.401],[11,13,.36],[12,14,.36],[13,15,.17],[14,16,.17]].map(q=>[q[0],q[1],q[2],q[2],1]);
const L=[[3,9,.44,.60,.6],[4,10,.44,.60,.6],[3,10,.50,.68,.6],[4,9,.50,.68,.6],[0,3,.52,.66,.7],[0,4,.52,.66,.7],[2,0,.62,.80,.5],[2,3,.19,.30,.6],[2,4,.19,.30,.6],[3,7,.20,.545,.8],[4,8,.20,.545,.8],[9,13,.30,.752,.8],[10,14,.30,.752,.8],[11,12,.13,.95,.5],[13,14,.12,1.25,.5],[1,11,.34,1.02,.5],[1,12,.34,1.02,.5],[11,15,.30,.46,.7],[12,16,.30,.46,.7],[7,0,.14,.95,.3],[8,0,.14,.95,.3],[7,2,.13,.9,.3],[8,2,.13,.9,.3]];
const K=[[17,18,1.7],[19,20,1.7]].map(q=>[q[0],q[1],q[2],q[2],1]),A=[[13,17,.93,.93,1],[13,18,.79,.79,1],[15,17,.77,.77,.9],[14,19,.93,.93,1],[14,20,.79,.79,1],[16,19,.77,.77,.9],[11,17,.80,1.12,.6],[12,19,.80,1.12,.6]];
export class Ragdoll{
 constructor(w){this.w=w;this.k=1;this.p=RAD.map(()=>V());this.o=RAD.map(()=>V());this.on=false}
 start(pts,vel,om,eject){const c=pts[0];pts.forEach((q,i)=>{this.p[i].copy(q);const r=q.clone().sub(c),v=vel.clone().add(om.clone().cross(r));this.o[i].copy(q).addScaledVector(v,-1/120)});this.ej=[eject,eject];this.on=true;this.t=0;this.rest=0;this.imp=0;this.vel=vel.clone();this.brace=1;const P=c;this.rails=this.w.rails.filter(r=>r.pts.some(q=>Math.abs(q[0]-P.x)<22&&Math.abs(q[2]-P.z)<30))}
 con(q){const[a,b,mn,mx,k]=q,p=this.p[a],r=this.p[b],dx=r.x-p.x,dy=r.y-p.y,dz=r.z-p.z,d=Math.hypot(dx,dy,dz)||1e-5;let t=d<mn?mn:d>mx?mx:d;if(t==d)return;const wa=INV[a],wb=INV[b],f=(d-t)/d*k/(wa+wb);p.x+=dx*f*wa;p.y+=dy*f*wa;p.z+=dz*f*wa;r.x-=dx*f*wb;r.y-=dy*f*wb;r.z-=dz*f*wb}
 step(dt,g){this.t+=dt;const w=this.w,P=this.p,O=this.o,dr=.9992;this.brace=Math.max(0,this.brace-dt*.9);const pel=P[0],nk=P[1],vx=(P[0].x-O[0].x),vy=(P[0].y-O[0].y),vz=(P[0].z-O[0].z);
  for(let i=0;i<P.length;i++){const p=P[i],o=O[i];let x=(p.x-o.x)*dr,y=(p.y-o.y)*dr,z=(p.z-o.z)*dr;const s=Math.hypot(x,y,z),m=.42;if(s>m){x*=m/s;y*=m/s;z*=m/s}o.copy(p);p.x+=x;p.y+=y-g*dt*dt;p.z+=z}
  // instinct: hands reach toward the fall, knees and hips keep some tension
  if(this.brace>0&&this.t<1.3){const l=Math.hypot(vx,vz)||1,k=.0011*this.brace*this.k;for(const h of[7,8]){P[h].x+=vx/l*k;P[h].z+=vz/l*k;P[h].y+=k*.4}}
  const soft=(a,b,t,k)=>{const p=P[a],r=P[b],d=p.distanceTo(r)||1,f=(d-t)/d*k;for(const e of['x','y','z']){const q=(r[e]-p[e])*f;p[e]+=q*.5;r[e]-=q*.5}};const mu=(.004+.02*this.brace)*this.k;soft(9,13,.60,mu);soft(10,14,.60,mu);soft(3,7,.44,mu);soft(4,8,.44,mu);soft(1,11,.78,mu*.6);soft(1,12,.78,mu*.6);
  for(let it=0;it<9;it++){for(const q of B)this.con(q);for(const q of L)this.con(q);for(const q of K)this.con(q);A.forEach((q,i)=>{const s=(i<3||i==6)?0:1;if(!this.ej[s])this.con(q)});
   // knees and elbows only fold the right way
   const up=nk.clone().sub(pel).normalize(),sd=P[9].clone().sub(P[10]),fw=sd.cross(up).normalize();for(const[a,b,c,s]of[[9,11,13,1],[10,12,14,1],[3,5,7,-1],[4,6,8,-1]]){const mx=P[a].x+P[c].x,my=P[a].y+P[c].y,mz=P[a].z+P[c].z,q=(P[b].x-mx/2)*fw.x+(P[b].y-my/2)*fw.y+(P[b].z-mz/2)*fw.z;if(q*s<0){const f=-q*.5;P[b].addScaledVector(fw,f);P[a].addScaledVector(fw,-f*.4);P[c].addScaledVector(fw,-f*.4)}}
   if(it%3==2)this.collide(dt)}
  const sp=Math.hypot(P[0].x-O[0].x,P[0].y-O[0].y,P[0].z-O[0].z)/dt;this.vel.set(P[0].x-O[0].x,P[0].y-O[0].y,P[0].z-O[0].z).divideScalar(dt);let mv=0;for(let i=0;i<17;i++)mv+=P[i].distanceTo(O[i]);this.rest=mv/17/dt<.45?this.rest+dt:0;return sp}
 collide(){const w=this.w,P=this.p,O=this.o;for(let i=0;i<P.length;i++){const p=P[i],o=O[i],r=RAD[i],h=w.height(p.x,p.z)+r;if(p.y<h){const e=.25,nx=-(w.height(p.x+e,p.z)-w.height(p.x-e,p.z))/(2*e),nz=-(w.height(p.x,p.z+e)-w.height(p.x,p.z-e))/(2*e),l=1/Math.hypot(nx,1,nz),d=(h-p.y)*l,ax=nx*l,ay=l,az=nz*l;const vx=p.x-o.x,vy=p.y-o.y,vz=p.z-o.z,vn=vx*ax+vy*ay+vz*az;if(-vn>.02&&i<17)this.imp=Math.max(this.imp,-vn*120);p.x+=ax*d;p.y+=ay*d;p.z+=az*d;
     // sliding friction: skis glide, cloth drags, limbs dig in
     const tx=vx-ax*vn,ty=vy-ay*vn,tz=vz-az*vn,ts=Math.hypot(tx,ty,tz)||1e-6,mu=i>16?.03:i>12&&!this.ej[(i+1)%2]?.05:.30,f=Math.min(1,(Math.max(0,-vn)*mu*1.5+d*mu*.9)/ts);o.x+=tx*f+ax*vn*.92;o.y+=ty*f+ay*vn*.92;o.z+=tz*f+az*vn*.92}
    if(i<17){const t=w.hitTree(p.x,p.y,p.z,.22+r);if(t){const l=Math.hypot(...t)||1,k=.22+r-l;p.x-=t[0]/l*k;p.z-=t[1]/l*k;const v=((p.x-o.x)*t[0]+(p.z-o.z)*t[1])/l;if(v>.03){this.imp=Math.max(this.imp,v*120);o.x+=t[0]/l*v*.95;o.z+=t[1]/l*v*.95}}
     for(const R of this.rails)for(let k=1;k<R.pts.length;k++){const a=R.pts[k-1],b=R.pts[k],dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],s=cl(((p.x-a[0])*dx+(p.y-a[1])*dy+(p.z-a[2])*dz)/(dx*dx+dy*dy+dz*dz)),x=p.x-a[0]-dx*s,y=p.y-a[1]-dy*s,z=p.z-a[2]-dz*s,d=Math.hypot(x,y,z),m=r+.09+(R.w>.3?.2:0);if(d<m&&d>1e-4){const f=(m-d)/d;p.x+=x*f;p.y+=y*f;p.z+=z*f;o.lerp(p,.06)}}
     if(i<3){const q=w.hitHouse(p.x,p.y,p.z);if(q){for(const z of P){z.x-=q[0]*.002;z.z-=q[1]*.002}o.copy(p)}}}}}
}
