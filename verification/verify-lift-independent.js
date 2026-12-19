const p=61,red=x=>((x%p)+p)%p,inv=x=>{for(let i=1;i<p;i++)if(red(i*x)===1)return i;throw Error('not unit');};
function pow(a,k,m=p){let r=1;for(;k;k=Math.floor(k/2)){if(k%2)r=r*a%m;if(k>1)a=a*a%m;}return r;}
const cs=[39,28],es=[1,7];
const det2=B=>red(B[0][0]*B[1][1]-B[0][1]*B[1][0]);
const M=(c,e,j)=>{let a=pow(c,e);return red(inv(1-a)*Array.from({length:60},(_,i)=>i+1).reduce((s,r)=>s+pow(r,j)*pow(a,r),0));};
let ds=Array.from({length:59},(_,j)=>det2(es.map(e=>cs.map(c=>M(c,e,j+1)))));
let product=ds.reduce((s,x)=>red(s*x),1);
const aug=es.map(e=>cs.map(c=>{let a=pow(c,e),S=0;for(let k=1;k<p*p;k++)if(k%p){let f=(pow(k,p-1,p*p)-1)/p;S=red(S-f*pow(a,k));}return red(S*inv(1-a));}));
const n=p,Z=Array(p).fill(0);let I=Z.slice();I[0]=1;
const mul=(a,b)=>a.map((_,i)=>red(a.slice(0,i+1).reduce((s,x,j)=>s+x*b[i-j],0)));
const minus=(a,b)=>a.map((x,i)=>red(x-b[i]));const powR=(A,e)=>{let r=I;for(;e;e=Math.floor(e/2)){if(e%2)r=mul(r,A);if(e>1)A=mul(A,A);}return r;};
function invR(A){let a=inv(A[0]),b=[a];for(let i=1;i<n;i++)b.push(red(-a*A.slice(1,i+1).reduce((s,x,j)=>s+x*b[i-1-j],0)));return b;}
const U=Z.slice();U[0]=U[1]=1;
function row(c,b,r){const X=U.map(x=>c*x),G=minus(invR(minus(I,powR(X,b))),invR(minus(I,X)));return mul(G,minus(powR(U,r).map(x=>r*x),U));}
function det(A){let z=1;for(let j=0;j<A.length;j++){let i=A.findIndex((r,i)=>i>=j&&r[j]);if(i<0)return 0;if(i!==j){[A[j],A[i]]=[A[i],A[j]];z=red(-z);}let q=A[j][j],iv=inv(q);z=red(z*q);for(let i=j+1;i<A.length;i++){let c=red(A[i][j]*iv);for(let k=j;k<A.length;k++)A[i][k]=red(A[i][k]-c*A[j][k]);}}return z;}
const high=cs.map(c=>det(Array.from({length:59},(_,i)=>row(c,7,i+2)).concat([row(c,11,2),row(c,11,3)])));
console.log({product,aug,augdet:det2(aug),high,zeroCharacter:es.map(e=>cs.map(c=>M(c,e,0)))});
if(product!==34||det2(aug)!==43||JSON.stringify(high)!=="[12,26]"||JSON.stringify(aug)!=="[[50,55],[15,32]]")throw Error("receipt mismatch");
