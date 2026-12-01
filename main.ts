import fs from'fs'
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,J=Math
let G
const q=v=>v&&typeof v=='object'
const[eV,eA,eR,eU,eD,eN,eC]=['VALUE!','N/A','REF!','NUM!','DIV/0!','NAME?','CIRC!'].map(e=>({e}))
const TH=e=>{throw e}
const CV=(v,k)=>{
 if(typeof v=='number')return k?k-1?v!==0:''+ +v.toPrecision(15):v
 if(typeof v=='boolean')return k?k==1?v?'TRUE':'FALSE':v:v?1:0
 if(v===null)return k?k-1?false:'':0
 if(q(v))TH(v)
 if(k==1)return v
 if(k==2)return/^(true|false)$/i.test(v)?/^t/i.test(v):TH(eV)
 const m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(%?)\s*$/i.exec(v)
 if(!m)TH(eV)
 return m[2]?+m[1]/100:+m[1]
}
const p=(a,b)=>{if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
const RK=v=>'numberstringboolean'.indexOf(typeof v)/6|0
const D=v=>[0,'',false][RK(v)]
const c=(a,b,o)=>{if(q(b))TH(b);a??=D(b);b??=D(a);const x=RK(a),y=RK(b),d=x!=y?x<y?-1:1:p(a,b);return{'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}
const K=s=>{const t=[];for(const m of s.matchAll(/"((?:""|[^"])*)"|(\d+\.?\d*)|(\$?[A-Za-z]\$?\d+)|([A-Za-z]\w*)|\s+|(<=|>=|<>|.)/g)){let i=1;while(i<6&&m[i]===undefined)i++;if(i<6){let v=i==1?m[i].replace(/""/g,'"'):i==2?+m[i]:m[i];t.push([i,v])}}return t}
const R=s=>{
 const tk=K(s);let p=0;const rf=[]
 const r=x=>{x=x.replace(/\$/g,'');return[x.charCodeAt(0)-65,+x.slice(1)]}
 const O=v=>tk[p]?.[0]==5&&tk[p][1]==v
 const pr=m=>{
  let l,t=tk[p]
  if(t&&t[0]==5&&'+-'.includes(t[1])){p++;const x=pr(6);l=t[1]=='-'?['-',['n',0],x]:x}
  else{
   t=tk[p++]
   if(!t)l=['x']
   else if(t[0]<3)l=[t[0]==2?'n':'s',t[1]]
   else if(t[0]==5&&t[1]=='('){l=pr(0);p++}
   else if(t[0]==3){const[a0,a1]=r(t[1]);if(O(':')){p++;const[b0,b1]=r(tk[p++][1]);l=['g',J.min(a0,b0),J.max(a0,b0),J.min(a1,b1),J.max(a1,b1)]}else l=['r',a0,a0,a1,a1];rf.push(l)}
   else if(t[0]==4){const u=t[1].toUpperCase();if(u=='TRUE'||u=='FALSE')l=['b',u=='TRUE'];else if(O('(')){p++;const a=[];while(!O(')')){a.push(pr(0));O(',')&&p++}p++;l=['f',u,a]}else l=['x']}
   else l=['x']
  }
  while(tk[p]){
   const t=tk[p]
   if(t[0]==5&&t[1]=='%'){if(5<m)break;p++;l=['/',l,['n',100]];continue}
   if(t[0]!=5)break
   const d=+'000122334'['=<>&+-*/^'.indexOf(t[1][0])]
   if(!(d>=m))break
   p++
   const x=pr(d+1)
   l=d==0?['c',t[1],l,x]:[t[1],l,x]
  }
  return l
 }
 return[pr(0),rf]
}
const u=x=>x[0]=='r'||x[0]=='g'?x.slice(1):null
const L=(v,tb,y)=>{const z=typeof v;let o=-1,k=0;for(let r=tb[2];r<=tb[3];r++)for(let c=tb[0];c<=tb[1];c++,k++){const x=G(c,r);if(x==null||q(x)||typeof x!==z)continue;if(y==0){if(p(x,v)==0)return k}else if(y*p(x,v)<=0)o=k;else return o}return o}
const V=a=>{
 const k=a[0]
 if(a.length==2)return a[1]
 if(k=='x')TH(eN)
 if(k=='r')return G(a[1],a[3])
 if(k=='g')TH(eV)
 if(k=='f')return F(a[1],a[2])
 if(k=='&')return CV(V(a[1]),1)+CV(V(a[2]),1)
 if(k=='c'){const l=V(a[2]);if(q(l))TH(l);return c(l,V(a[3]),a[1])}
 const x=CV(V(a[1])),y=CV(V(a[2]))
 const r={'+':x+y,'-':x-y,'*':x*y,'/':k=='/'&&!y?TH(eD):x/y,'^':k=='^'&&!x&&y<=0?TH(y==0?eU:eD):J.pow(x,y)}[k]
 return isFinite(r)?r:TH(eU)
}
const Z=x=>J.trunc(CV(V(x)))
const Y=a=>{const o=[];for(const x of a){const t=u(x);if(t){for(let r=t[2];r<=t[3];r++)for(let c=t[0];c<=t[1];c++)o.push([1,G(c,r)])}else try{o.push([0,V(x)])}catch(z){o.push([0,z])}}return o}
const S2=f=>f<61||f>2958465||!isFinite(f)?TH(eU):f
const F=(m,a)=>{
 const C=(x,y)=>{if(a.length<x||y&&a.length>y)TH(eV)}
 const H=i=>u(a[i])||TH(eV)
 const v0=()=>{const v=V(a[0]);return q(v)?TH(v):v==null?TH(eA):v}
 if(m=='SUM'||m=='AVERAGE'||m=='MIN'||m=='MAX'){
  C(1)
  const s=[]
  for(const[z,v]of Y(a)){if(q(v))TH(v);z?typeof v=='number'&&s.push(v):s.push(CV(v))}
  const h=s.reduce((x,y)=>x+y,0)
  return m=='SUM'?isFinite(h)?h:TH(eU):m=='AVERAGE'?isFinite(h)?s.length?h/s.length:TH(eD):TH(eU):s.length?J[m=='MIN'?'min':'max'](...s):0
 }
 if(m=='COUNT'){
  C(1)
  let k=0
  for(const[z,v]of Y(a)){if(typeof v=='number')k++;else if(!z&&v!=null&&!q(v)){if(typeof v!='string')k++;else try{CV(v);k++}catch{}}}
  return k
 }
 if(m=='IF'){
  C(2,3)
  return CV(V(a[0]),2)?V(a[1]):a.length==3?V(a[2]):false
 }
 if(m=='VLOOKUP'){
  C(3,4)
  const v=v0(),tb=H(1),col=Z(a[2]),ap=a.length<4||CV(V(a[3]),2)
  col<1?TH(eV):col>tb[1]-tb[0]+1?TH(eR):0
  const d=L(v,[tb[0],tb[0],tb[2],tb[3]],ap?1:0)
  if(d<0)TH(eA)
  return G(tb[0]+col-1,tb[2]+d)
 }
 if(m=='INDEX'){
  C(2,3)
  const tb=H(0),h=tb[3]-tb[2]+1,wd=tb[1]-tb[0]+1
  let row=Z(a[1]),col=1
  if(a.length==2){if(h==1&&wd>1){col=row;row=1}}else col=Z(a[2])
  row<1||col<1?TH(eV):row>h||col>wd?TH(eR):0
  return G(tb[0]+col-1,tb[2]+row-1)
 }
 if(m=='MATCH'){
  C(2,3)
  const v=v0(),tb=H(1),ty=a.length<3?1:J.sign(Z(a[2]))
  tb[3]-tb[2]>0&&tb[1]-tb[0]>0?TH(eA):0
  const d=L(v,tb,ty)
  return d<0?eA:d+1
 }
 if(m=='CONCAT'){
  C(1)
  return Y(a).reduce((s,[,v])=>s+CV(v,1),'')
 }
 if(m=='LEFT'||m=='RIGHT'||m=='LEN'){
  C(1,2)
  const s=CV(V(a[0]),1)
  if(m=='LEN')return s.length
  const k=a.length==2?Z(a[1]):1
  k<0?TH(eV):0
  return m=='LEFT'?s.slice(0,k):s.slice(s.length-k)
 }
 if(m=='DATE'){
  C(3,3)
  const y=Z(a[0]),mo=Z(a[1]),d=Z(a[2])
  y<1900||y>9999?TH(eU):0
  return S2((Date.UTC(y,mo-1,d)+22091616e5)/864e5)
 }
 if(m=='YEAR'||m=='MONTH'||m=='DAY'){
  C(1,1)
  const f=S2(J.floor(CV(V(a[0]))))
  const dt=new Date(f*864e5-22091616e5)
  return[dt.getUTCFullYear(),dt.getUTCMonth()+1,dt.getUTCDate()]['YMD'.indexOf(m[0])]
 }
 TH(eN)
}
for(const id of fs.readdirSync(I)){
 const cells=new Map()
 for(const line of fs.readFileSync(`${I}/${id}/workbook.txt`,'utf8').match(/[^\n]+/g)){
  const[ref,ct]=line.split('\t')
  const c=ref.charCodeAt(0)-65,r=ref.slice(1),k=c+','+r
  if(ct[0]=='=')cells.set(k,[...R(ct.slice(1)),ref,c,r]);else cells.set(k,{v:ct[0]=="'"?ct.slice(1):{'TRUE':true,'FALSE':false}[ct]??(/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct)})
 }
 for(const[k,cl]of cells){
  if(!cl[0])continue
  const s=[]
  for(const nd of cl[1]){const t=u(nd);if(t)for(let r=t[2];r<=t[3];r++)for(let c=t[0];c<=t[1];c++){const kk=c+','+r;if(cells.get(kk)?.[0])s.push(kk)}}
  cl.e=s
 }
 for(const[k,cl]of cells){
  if(!cl[0])continue
  const s=new Set([k])
  for(const x of s)for(const y of cells.get(x).e){if(y==k)cl.x=1;else s.add(y)}
 }
 G=(c,r)=>{
  const cl=cells.get(c+','+r)
  if(!cl)return null
  if('v'in cl)return cl.v
  if(cl.x)return eC
  try{return cl.v=V(cl[0])}catch(e){return cl.v=e}
 }
 let out=''
 for(const[k,cl]of cells){
  if(!cl[0])continue
  const v=G(cl[3],cl[4])
  out+=cl[2]+'\t'+(v==null?'0':q(v)?'#'+v.e:typeof v=='number'?''+v:typeof v=='string'?'"'+v+'"':v?'TRUE':'FALSE')+'\n'
 }
 fs.mkdirSync(`${O}/${id}`,{recursive:true})
 fs.writeFileSync(`${O}/${id}/values.txt`,out)
}