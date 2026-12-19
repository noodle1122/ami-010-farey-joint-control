const p=61,m=p,n=61,red=x=>(x%m+m)%m,Z=Array(n).fill(0),I=Z.map((_,i)=>+(i===0));
function eg(a,mm){let [r,s,x,y]=[mm,(a%mm+mm)%mm,0,1];while(s){let q=Math.floor(r/s);[r,s,x,y]=[s,r-q*s,y,x-q*y];}if(r!==1)throw Error("nonunit "+a);return(x%mm+mm)%mm;}
const gcd=(a,b)=>b?gcd(b,a%b):a;
const P=Array.from({length:460},(_,i)=>i+2).filter(a=>gcd(a,3660)===1).map(a=>[a,7]).concat([[11,11],[13,11]]);
function ring(m){
 const red=x=>(x%m+m)%m,add=(a,b)=>a.map((x,i)=>red(x+b[i])),sub=(a,b)=>a.map((x,i)=>red(x-b[i]));
 function mul(a,b){let c=Z.slice();for(let i=0;i<n;i++)if(a[i])for(let j=0;j<n-i;j++)c[i+j]=(c[i+j]+a[i]*b[j])%m;return c;}
 function inv(a){let z=eg(a[0],m),b=Z.slice();b[0]=z;for(let i=1;i<n;i++){let s=0;for(let j=1;j<=i;j++)s=(s+a[j]*b[i-j])%m;b[i]=red(-z*s);}return b;}
 function pow(A,k){let R=I;for(;k;k=Math.floor(k/2)){if(k%2)R=mul(R,A);if(k>1)A=mul(A,A);}return R;}
 return {red,add,sub,mul,inv,pow};
}
function delta(rr,X,a,b){const R=j=>rr.inv(rr.sub(I,rr.pow(X,j)));return rr.mul(rr.sub(R(1),R(a)),rr.sub(R(b),R(1)));}
function det(A){let z=1;for(let j=0;j<A.length;j++){let k=A.findIndex((r,i)=>i>=j&&r[j]!==0);if(k<0)return 0;if(k!==j){[A[k],A[j]]=[A[j],A[k]];z=red(-z);}let c=A[j][j],ic=eg(c,p);z=red(z*c);for(let i=j+1;i<A.length;i++){let u=red(A[i][j]*ic);for(let l=j;l<A.length;l++)A[i][l]=red(A[i][l]-u*A[j][l]);}}return z;}
const R=ring(p),xx=a=>Z.map((_,i)=>i<2?a:0);
const M=P.map(([a,b])=>delta(R,xx(39),a,b).concat(delta(R,xx(28),a,b)));
const D=det(M);if(P.length!==122||D!==47)throw Error(JSON.stringify({size:P.length,D}));console.log({size:P.length,det:D});
function targets(k){
 const N=p**k,T=60*N, R=ring(N), {red,add,sub,mul,inv}=R;
 const prod=([a,u],[b,v])=>[mul(a,b),add(u,mul(a,v))];
 function pow(A,k){let B=[I,Z];for(;k;k=Math.floor(k/2)){if(k%2)B=prod(B,A);if(k>1)A=prod(A,A);}return B;}
 const eq=(x,y)=>x.every((a,i)=>a===y[i]);
 const XS=[2,3].map(a=>xx(red(a*eg(11,N))));
 function step([A,B],a,b){
  const rep=x=>(x%T+T)%T;
  B=prod(pow(A,rep(b-1)),B);A=prod(A,pow(B,rep((a-1)*eg(b,T))));
  B=prod(pow(A,rep((1-b)*eg(a,T))),B);A=prod(A,pow(B,rep(1-a)));return [A,B];
 }
 const seed=XS.map(X=>[[X,Z],[X,I]]);let live=seed.slice(), sum=[Z,Z];
 function baseline(X,[A,B]){const [phase,w]=prod(A,B);return mul(mul(X,inv(sub(I,X))),mul(w,inv(sub(I,phase))));}
 let start=XS.map((X,i)=>baseline(X,seed[i]));
 const C=P.map(([a,b])=>XS.flatMap((X,i)=>{
   const prior=live[i],v=delta(R,X,a,b);live[i]=step(prior,a,b);
   if(!eq(live[i][0][0],X)||!eq(live[i][1][0],X))throw Error("phase did not return");
   if(!eq(sub(live[i][0][1],prior[0][1]),sub(live[i][1][1],prior[1][1])))throw Error("not common translation");
   if(!eq(sub(baseline(X,live[i]),baseline(X,prior)),v))throw Error("closed form disagrees at "+a+','+b);
   sum[i]=add(sum[i],v);return v;
 }));
 for(let i=0;i<2;i++)if(!eq(baseline(XS[i],live[i]),add(start[i],sum[i])))throw Error("not additive");
 const base=start.flat(),K=C.length;
 for(const target of [Array(K).fill(0),Array.from({length:K},(_,i)=>red(i**3+31*i+509))]){
  const rows=target.map((x,i)=>C.map(c=>c[i]).concat(red(x-base[i])));
  for(let j=0;j<K;j++){
   const row=rows.findIndex((x,i)=>i>=j&&x[j]%p!==0);if(row<0)throw Error("lost rank");[rows[j],rows[row]]=[rows[row],rows[j]];
   const u=eg(rows[j][j],N);for(let l=j;l<=K;l++)rows[j][l]=red(rows[j][l]*u);
   for(let i=0;i<K;i++)if(i!==j&&rows[i][j]){let a=rows[i][j];for(let l=j;l<=K;l++)rows[i][l]=red(rows[i][l]-a*rows[j][l]);}
  }
  if(!target.every((x,i)=>x===C.reduce((s,v,j)=>red(s+v[i]*rows[j][K]),base[i])))throw Error("target not recovered");
 }
 return {precision:k,positiveWords:P.length,targets:2,phaseReturn:true,deltaMatch:true};
}
for(const k of [1,2,3])console.log(targets(k));
