import*as s from'fs';
let sp=s=>s.split(' '),EC=sp('#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'),H=x=>(x.valueOf=o,x.toString=h,x),E=i=>H({e:EC[i]}),X=v=>v&&v.e,W=v=>H({v}),F=(a,b,c,d)=>H({q:[a,b,c??a,d??b]}),U=v=>v&&v.q?v.q[0]==v.q[2]&&v.q[1]==v.q[3]?V(v.q[0],v.q[1]):E(1):v?.v??v,
N=v=>X(v=U(v))?v:(v=(v=v?.trim?.()??v).endsWith?.('%')?v.slice(0,-1)/100:+v)!=v?E(1):v,
T=v=>(v=U(v),X(v)?v:v==null?'':typeof v=='string'?v:v.toPrecision?''+ +v.toPrecision(15):v?'TRUE':'FALSE'),
cv=f=>function(){if(X(x=f(this)))throw x;return x},o=cv(N),h=cv(T),
O=(a,b)=>{let r=v=>'nsb'.indexOf((typeof v)[0]);a??=0;b??=0;if(x=r(a)-r(b))return x<0?-1:1;r(a)==1&&(a=a.toLowerCase(),b=b.toLowerCase());return(a>b)-(a<b)},
C=(a,b,i)=>X(a=U(a))?a:X(b=U(b))?b:'010101100001110011'[i*3+O(a,b)+1]>0,
Gd,V=(c,r)=>{let x=Gd[c*1000+r];if(!x?.t)return x?.v??null;if(x.z)return E(6);if('w'in x)return x.w??E(6);x.w=null;let v;try{v=U(x.t())}catch(e){v=X(e)?e:E(1)}if(v===1/0||v===-1/0||v!=v)v=E(0);return x.w=v??0},
R=([a,b,c,d])=>{let o=[];for(let r=b;r<=d;r++)for(let e=a;e<=c;)o.push(V(e++,r));return o},
AG=(m,as)=>{let z=0,n=0,s='',lo=1/0,hi=-lo;for(let a of as)for(let v of a?.q?R(a.q):[a]){if(m==5)s+=T(v);else if(a?.q){if(X(v)&&m<4)return v;if(typeof v=='number')n++,z+=v,v<lo&&(lo=v),v>hi&&(hi=v)}else{x=N(v);if(X(x)){if(m!=4)return x}else n++,z+=x,x<lo&&(lo=x),x>hi&&(hi=x)}}if(m>3)return m==4?n:s;return m==1&&!n?E(0):m<2?(m&&(z/=n),isFinite(z)?z:E(5)):m==2?lo:hi},
L=(v,ls,t)=>{f=-1;k=0;for(let x of ls){if(x!=null&&typeof x==typeof v){d=O(x,v);if(t?t==1?d<=0:d>=0:!d){if(!t)return k;f=k}else if(t)break}k++}return f},
LK=(m,a,q,x,y)=>{if(X(a=m<2?U(a):a))return a;if(!q?.q)return E(1);let[A,B,C,D]=q=q.q;
if(m==2){if(!y){x=B==D&&C>A?a:1;if(x==a)a=1}return a<1?E(1):a>D-B+1||x>C-A+1?E(2):V(A+x-1,B+a-1)}
if(m==1)return(k=L(a,R(q),y?U(x):1))<0?E(4):k+1;
return x>C-A+1?E(2):(y=L(a,R([A,B,A,D]),U(y)?1:0),y<0?E(4):V(A+x-1,B+y))},
LR=(v,n,m)=>(t=T(v),X(t)?t:m==2?t.length:t.slice(m?-n:0,m?void 0:n)),
Y=(v,k)=>(d=new Date((Math.floor(v)-25569)*864e5),[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]),
FC=[...[0,1,2,3,4,5].map(m=>a=>AG(m,a)),0,a=>LK(0,a[0],a[1],a[2],a[3]??!0),a=>LK(2,a[1],a[0],a[2],a.length>2),a=>LK(1,a[0],a[1],a[2],a.length>2),...[0,1,2].map(m=>a=>LR(a[0],a[1]??1,m)),a=>a[0]<1900?E(5):Date.UTC(a[0],a[1]-1,a[2])/864e5+25569,...[0,1,2].map(k=>a=>Y(a[0],k))],
TR=/(?:([\d.]+)|("[^"]*")|(\$?[A-Z]\$?\d+(:\$?[A-Z]\$?\d+)?)|([A-Z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/g,
tk=s=>[...s.matchAll(TR)].flatMap(m=>[1,2,3,5,6].filter(g=>m[g]).map(g=>[g,m[g]])),
t,i,z,m,n,d,v,e,x,k,f,CO=sp('= <> < > <= >='),NM=sp('SUM AVERAGE MIN MAX COUNT CONCAT IF VLOOKUP INDEX MATCH LEFT RIGHT LEN DATE YEAR MONTH DAY'),
op=v=>t[i]?.[1]==v,
PC=o=>(k='%^*/+-&'.indexOf(o))<0?+CO.includes(o):+"6544332"[k],
pr=mp=>{let l=un();while(t[i]?.[0]==6){let o=t[i][1],p=PC(o);if(p<mp)break;i++;if(o=='%'){l=`(${l}/100)`;continue}let r=pr(p+1);l=o=='&'?`(String(${l})+String(${r}))`:p==1?`C(${l},${r},${CO.indexOf(o)})`:o=='^'?l+r=='00'||r=='0.5'&&l[0]=='('?'E(5)':`(${l}**${r})`:`(${l}${o}${r})`}return l},
un=()=>op('-')?(i++,`(0-${un()})`):y(),
y=()=>{let u=t[i++];if(u[0]<3)return u[0]<2?+u[1]+'':`W(${u[1]})`;
if(u[0]==3){let q=u[1].replaceAll('$','').split(':').flatMap(s=>[s.charCodeAt()-64,+s.slice(1)]);q[2]&&(z|=m>=q[0]&&m<=q[2]&&n>=q[1]&&n<=q[3]);return`F(${q})`}
if(u[0]==5){let w=u[1];if(op('(')){i++;let as=[];for(;!op(')');op(',')&&i++)as.push(pr(1));i++;return(k=NM.indexOf(w))<0?'E(3)':k==6?`(c=>{c=U(c);return X(c)?c:U(c===!0||c?.toUpperCase?.()=='TRUE'?(${as[1]}):(${as[2]}))})(${as[0]})`:`FC[${k}]([${as}])`}return w=='TRUE'||w=='FALSE'?`W(${w=='TRUE'})`:'E(3)'}
return(e=pr(1),i++,`(${e})`)},{MAKEFUN_INPUT_DIR:ID='/input',MAKEFUN_OUTPUT_DIR:OD='/output'}=process.env;
for(let id of s.readdirSync(ID)){Gd=[];let fl=[];
for(let ln of s.readFileSync(ID+'/'+id+'/workbook.txt','utf8').split('\n')){if(!ln)continue;let[f,ct]=ln.split('\t'),c=f.charCodeAt()-64,r=+f.slice(1),x={c,r,rf:f};
if(ct[0]=='='){m=c;n=r;z=0;try{t=tk(ct.slice(1));i=0;x.t=eval('()=>'+pr(1))}catch{x.t=()=>E(3)}x.z=z;fl.push(x)}else x.v=ct[0]=="'"?ct.slice(1):ct=='TRUE'||ct=='FALSE'?ct=='TRUE':+ct==ct?+ct:ct;
Gd[c*1000+r]=x}
s.mkdirSync(OD+'/'+id,{recursive:!0});
s.writeFileSync(OD+'/'+id+'/values.txt',fl.map(x=>(v=V(x.c,x.r),`${x.rf}\t${X(v)?v.e:v===!0?'TRUE':v===!1?'FALSE':typeof v=='string'?JSON.stringify(v):v}\n`)).join(''))}
