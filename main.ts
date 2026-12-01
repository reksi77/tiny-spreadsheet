import{mkdirSync,readdirSync,readFileSync,writeFileSync}from"node:fs";
const I=process.env.MAKEFUN_INPUT_DIR??"/input",O=process.env.MAKEFUN_OUTPUT_DIR??"/output";
const E=["#DIV/0!","#VALUE!","#REF!","#NAME?","#N/A","#NUM!","#CIRC!"].map(c=>({e:c}));
const e=v=>v&&v.e;
const k=v=>v===null?3:typeof v=="number"?0:typeof v=="string"?1:typeof v=="boolean"?2:4;
const th=c=>{throw E[c]};
const f=x=>{if(!Number.isFinite(x))th(5);return x};
const P=Date.UTC(1899,11,30),D=864e5;
const C=s=>s[0]=="'"?s.slice(1):s=="TRUE"?true:s=="FALSE"?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function G(s,A){s=s.trim();let i=0,cur;
const cc=v=>{v=v.replaceAll("$","");return[v.charCodeAt(0)-64,+v.slice(1)]};
const rn=v=>{let p=v.split(":"),a=cc(p[0]);if(p.length<2)return[1,a[0],a[1]];let b=cc(p[1]);return[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]};
const nx=()=>{R.lastIndex=i;let m=R.exec(s);if(!m){if(i<s.length)throw 0;cur=null;return}i=R.lastIndex;
cur=m[1]?[0,+m[1]]:m[2]?[0,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?rn(m[3]):m[4]?[3,m[4].toUpperCase()]:[4,m[5]]};
const o=v=>cur&&cur[0]==4&&cur[1]==v;
const x=v=>{if(!o(v))throw 0;nx()};
const p=()=>{let q=cur;nx();if(!q)throw 0;
if(q[0]<3){if(q[0])A.push(q);return q}
if(q[0]==3){if(o("(")){nx();let g=[];while(!o(")")){g.push(m());if(o(","))nx();else break}x(")");return[6,q[1],g]}if(q[1]=="TRUE"||q[1]=="FALSE")return[0,q[1]=="TRUE"];return[3,q[1]]}
if(q[1]=="("){let z=m();x(")");return z}throw 0};
const u=()=>{if(o("-")||o("+")){let q=cur[1];nx();return[4,q,u()]}return p()};
const c=()=>{let q=u();while(o("%")){nx();q=[7,q]}return q};
const b=(n,y)=>()=>{let q=n();while(cur&&cur[0]==4&&y.includes(cur[1])){let h=cur[1];nx();q=[5,h,q,n()]}return q};
const w=b(c,["^"]),y=b(w,["*","/"]),z=b(y,["+","-"]),v=b(z,["&"]),m=b(v,["=","<>","<",">","<=",">="]);
nx();let k=m();if(cur)throw 0;return k}
function S(c){let M=new Map();
for(let z of c){let F=z.content[0]=="=";z.ast=F?G(z.content.slice(1),z.refs=[]):null;z.value=F?undefined:C(z.content);M.set(z.r*32+z.c,z)}
let Y=[...M.values()].filter(z=>z.ast);
let K=new Map();
for(let z of Y){let o=new Set();
for(let n of z.refs){if(n[0]==1){let g=M.get(n[2]*32+n[1]);if(g&&g.ast)o.add(g)}else for(let g of Y)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g)}
K.set(z,[...o])}
let Q=new Set();
for(let z of Y){let a=new Set([z]),b=[...K.get(z)],n=0;
while(b.length){let d=b.pop();if(d===z){n=1;break}if(a.has(d))continue;a.add(d);for(let x of K.get(d))b.push(x)}
if(n)Q.add(z)}
const J=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let q;
const u=v=>{if(e(v))throw v;let a=k(v);return a==0?v:a==3?0:a==2?v?1:0:(q=J.exec(v))===null?th(1):q[2]=="%"?+q[1]/100:+q[1]};
const x=v=>{if(e(v))throw v;let a=k(v);return a==1?v:a==3?"":a==2?v?"TRUE":"FALSE":v===0?"0":+v.toPrecision(15)+""};
const y=v=>{if(e(v))throw v;let a=k(v);return a==2?v:a==3?false:a==0?v!==0:(v=v.toUpperCase())=="TRUE"?true:v=="FALSE"?false:th(1)};
const O=(a,b)=>{if(a===null)a=k(b)==0?0:k(b)==1?"":false;if(b===null)b=k(a)==0?0:k(a)==1?"":false;
let c=k(a),d=k(b);if(c!=d)return c<d?-1:1;if(c==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const h=(a,b)=>a!==null&&b!==null&&!e(a)&&!e(b)&&k(a)==k(b);
const A=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
function V(c,r){let z=M.get(r*32+c);if(z===undefined)return null;if(!z.ast)return z.value;if(Q.has(z))return E[6];
if(z.value===undefined){try{z.value=W(z.ast)??0}catch(v){z.value=v}}return z.value}
const U=n=>{let o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(V(c,r));return o};
const g=a=>{let o=[];for(let n of a){let q=A(n);if(q!==null){for(let v of U(q)){if(e(v))throw v;if(k(v)==0)o.push(v)}}else o.push(u(W(n)))}return o};
const L=(v,s,t)=>{let z=-1;for(let i=0;i<s.length;i++){let n=s[i];if(!h(n,v))continue;let o=O(n,v);if(t==0){if(o==0)return i}else if(t==1?o<=0:o>=0)z=i;else break}return z};
const I=a=>Math.trunc(u(W(a)));
const s=(a,l)=>{if(a.length<1||a.length>2)th(1);let n=x(W(a[0]));let c=a.length==2?I(a[1]):1;if(c<0)th(1);return l?n.slice(0,c):c==0?"":n.slice(-c)};
const m=(a,k)=>{if(a.length!=1)th(1);let n=u(W(a[0]));if((n=Math.floor(n))<61||n>2958465)th(5);let d=new Date(P+n*D);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const sm=(a,d)=>{let n=g(a),s=0;for(let v of n)s+=v;return d?n.length?f(s/n.length):th(0):f(s)};
const mm=(a,c)=>{let n=g(a);if(!n.length)return 0;let s=n[0];for(let v of n)if(c?v<s:v>s)s=v;return s};
const F={SUM:a=>sm(a,0),AVERAGE:a=>sm(a,1),MIN:a=>mm(a,1),MAX:a=>mm(a,0),
COUNT:a=>{let n=0;for(let x of a){let q=A(x);if(q!==null){for(let v of U(q))if(k(v)==0)n++;continue}let v;try{v=W(x)}catch(w){v=w}let c=k(v);if(c==0)n++;else if(c==2||c==1&&J.test(v))n++}return n},
IF:a=>{if(a.length<2||a.length>3)th(1);let c=y(W(a[0]));return c?W(a[1]):a.length==3?W(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)th(1);let v=W(a[0]);if(e(v))throw v;if(v===null)th(4);let n=A(a[1]);if(n===null)th(1);let c=I(a[2]);let p=a.length==4?y(W(a[3])):true;if(c<1)th(1);if(c>n[3]-n[1]+1)th(2);let k=L(v,U([2,n[1],n[2],n[1],n[4]]),p?1:0);if(k<0)th(4);return V(n[1]+c-1,n[2]+k)},
INDEX:a=>{if(a.length<2||a.length>3)th(1);let n=A(a[0]);if(n===null)th(1);let r=I(a[1]);let c=1;if(a.length==3)c=I(a[2]);else if(n[2]==n[4]&&n[3]>n[1]){c=r;r=1}if(r<1||c<1)th(1);if(r>n[4]-n[2]+1||c>n[3]-n[1]+1)th(2);return V(n[1]+c-1,n[2]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)th(1);let v=W(a[0]);if(e(v))throw v;if(v===null)th(4);let n=A(a[1]);if(n===null)th(1);let z=1;if(a.length==3)z=Math.sign(I(a[2]));if(n[2]!=n[4]&&n[1]!=n[3])th(4);let k=L(v,U(n),z);if(k<0)th(4);return k+1},
CONCAT:a=>{let s="";for(let n of a){let q=A(n);for(let v of q!==null?U(q):[W(n)])s+=x(v)}return s},
LEFT:a=>s(a,1),RIGHT:a=>s(a,0),
LEN:a=>{if(a.length!=1)th(1);return x(W(a[0])).length},
DATE:a=>{if(a.length!=3)th(1);let p=a.map(n=>I(n));if(p[0]<1900||p[0]>9999)th(5);let z=(Date.UTC(p[0],p[1]-1,p[2])-P)/D;if(z<61||z>2958465)th(5);return z},
YEAR:a=>m(a,0),MONTH:a=>m(a,1),DAY:a=>m(a,2)};
function W(n){let x;switch(n[0]){
case 0:return n[1];
case 1:return V(n[1],n[2]);
case 2:th(1);
case 3:th(3);
case 4:return n[1]=="+"?W(n[2]):(x=u(W(n[2])),x===0?0:-x);
case 7:x=u(W(n[1]));return x/100;
case 6:{let c=F[n[1]];if(c===undefined)th(3);return c(n[2])}
case 5:{let a,b;try{a=W(n[2])}catch(v){a=v}try{b=W(n[3])}catch(v){b=v}return B(n[1],a,b)}}
throw 0}
function B(o,a,b){let p;if(o=="&")return x(a)+x(b);
if("=<>".includes(o[0])){if(e(a))throw a;if(e(b))throw b;let c=O(a,b);return{"=":c==0,"<>":c!=0,"<":c<0,">":c>0,"<=":c<=0,">=":c>=0}[o]}
let c=u(a),d=u(b);
return o=="+"?f(c+d):o=="-"?f(c-d):o=="*"?f(c*d):o=="/"?d==0?th(0):f(c/d):c==0&&d==0?th(5):c==0&&d<0?th(0):(p=Math.pow(c,d),Number.isNaN(p)?th(5):f(p))}
return z=>V(z.charCodeAt(0)-64,+z.slice(1))}
const Z=v=>e(v)?v.e:k(v)==2?v?"TRUE":"FALSE":k(v)==1?JSON.stringify(v):String(v??0);
for(let id of readdirSync(I).sort()){let t=readFileSync(I+"/"+id+"/workbook.txt","utf8"),A=[];
for(let l of t.split("\n")){if(!l)continue;let p=l.indexOf("\t");A.push({ref:l.slice(0,p),c:l.charCodeAt(0)-64,r:+l.slice(1,p),content:l.slice(p+1)})}
let s=S(A),o="";
for(let z of A)if(z.content[0]=="=")o+=z.ref+"\t"+Z(s(z.ref))+"\n";
mkdirSync(O+"/"+id,{recursive:true});writeFileSync(O+"/"+id+"/values.txt",o)}
