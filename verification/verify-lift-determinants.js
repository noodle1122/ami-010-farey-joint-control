const p=61,mod=x=>(x%p+p)%p,iv=Array.from({length:p},(_,a)=>Array.from({length:p},(_,i)=>i).find(i=>mod(i*a)===1));function pow(a,k,N=p){let x=1;while(k){if(k&1)x=x*a%N;a=a*a%N;k>>=1}return x}
function rankdet(M){let ans=1;for(let j=0;j<M.length;j++){let i=M.findIndex((v,i)=>i>=j&&v[j]);if(i<0)return 0;if(i!==j){[M[i],M[j]]=[M[j],M[i]];ans=mod(-ans)}ans=mod(ans*M[j][j]);for(let i=j+1;i<M.length;i++){let a=mod(M[i][j]*iv[M[j][j]]);for(let k=j;k<M.length;k++)M[i][k]=mod(M[i][k]-a*M[j][k]);}}return ans}
let ans=1;for(let j=1;j<=59;j++)ans=mod(ans*rankdet([1,7].map(e=>[39,28].map(c=>mod(Array.from({length:60},(_,i)=>i+1).reduce((s,r)=>s+pow(r,j)*pow(c,e*r),0)*iv[mod(1-pow(c,e))])))));
function first(c,e){let a=pow(c,e),s=0;for(let k=1;k<3721;k++)if(k%61){const r=k%61,o=pow(r,61,3721);s=mod(s+mod((k-o)/61)*iv[r]*pow(a,k));}return mod(s*iv[mod(1-a)])}
const firstRows=[1,7,11,13].map(e=>[39,28].map(c=>first(c,e)));
function bin(n,j){let x=1;for(let i=1;i<=j;i++)x=mod(x*(n-i+1)*iv[i]);return x}
function res(c,b){let q=Array.from({length:61},(_,j)=>mod(j===0?1-pow(c,b):-pow(c,b)*bin(b,j))),r=[iv[q[0]]];for(let j=1;j<=60;j++)r.push(mod(-r[0]*q.slice(1,j+1).reduce((x,y,k)=>x+y*r[j-k-1],0)));return r}
function zz(c,b,r){let rb=res(c,b),r1=res(c,1),s=rb.map((x,i)=>mod(x-r1[i]));return s.map((_,j)=>mod(s.slice(0,j+1).reduce((x,y,k)=>x+y*(r*bin(r,j-k)-bin(1,j-k)),0)))}
const B=[39,28].map(c=>rankdet([...Array.from({length:59},(_,j)=>zz(c,7,j+2)),zz(c,11,2),zz(c,11,3)]));const d=rankdet(firstRows.slice(0,2).map(row=>row.slice()));if(ans!==34||d!==43||B[0]!==12||B[1]!==26)throw Error('receipt mismatch');console.log({ans,firstRows,d,B});

