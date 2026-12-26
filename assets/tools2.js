/* SilverByte tools, local calculations only. Text comes from #tool-text. */
(function(g){
"use strict";
const bytes=s=>new TextEncoder().encode(s);
function check(ok,msg="invalid"){if(!ok) throw Error(msg)}
function wifi([name,key,mode,hidden]){
  check(name && bytes(name).length<=32 && key,"credentials");
  const escape=s=>s.replace(/[\\;,":]/g,"\\$&");
  return "WIFI:T:"+(mode==="WPA3"?"SAE":"WPA")+";S:"+escape(name)+";P:"+escape(key)+";H:"+hidden+";;";
}
// QR Model 2. Columns L M Q H. Short blocks precede long blocks.
const totals=[26,44,70,100,134,172,196,242,292,346];
const blocks=[[1,1,1,1],[1,1,1,1],[1,1,2,2],[1,2,2,4],[1,2,4,4],[2,4,4,4],[2,4,6,5],[2,4,6,6],[2,5,8,8],[4,5,8,8]];
const parity=[[7,10,13,17],[10,16,22,28],[15,26,18,22],[20,18,26,16],[26,24,18,22],[18,16,24,28],[20,18,18,26],[24,22,22,26],[30,22,20,24],[18,26,24,28]];
function multiply(x,y){
  let a=0;
  while(y){if(y&1)a^=x; y>>=1; x=x&128?(x<<1)^285:x<<1}
  return a;
}
function remainder(data,n){
  let poly=[1],root=1;
  for(let i=0;i<n;i++){
    poly=[...poly,0].map((x,j)=>x^multiply(poly[j-1]||0,root));
    root=multiply(root,2);
  }
  const work=data.concat(Array(n).fill(0));
  data.forEach((_,i)=>{
    const lead=work[i];
    poly.forEach((c,j)=>work[i+j]^=multiply(c,lead));
  });
  return work.slice(-n);
}
function qr(text,level){
  const payload=bytes(text), l="LMQH".indexOf(level), eci=payload.some(x=>x>127);
  check(payload.length && l>=0);
  const capacity=i=>totals[i]-blocks[i][l]*parity[i][l];
  const i=totals.findIndex((_,j)=>capacity(j)*8>=payload.length*8+12+(eci?12:0)+(j===9?8:0));
  check(i>=0,"long");
  const v=i+1,n=17+4*v,b=blocks[i][l],r=parity[i][l],k=capacity(i);
  let stream=[];
  function put(x,len){while(len)stream.push(x>>--len&1)}
  if(eci){put(7,4);put(26,8)}
  put(4,4);put(payload.length,v===10?16:8);
  payload.forEach(x=>put(x,8));
  put(0,Math.min(4,k*8-stream.length));
  while(stream.length%8)put(0,1);
  const data=[];
  for(let j=0;j<stream.length;j+=8)data.push(parseInt(stream.slice(j,j+8).join(""),2));
  for(let j=0;data.length<k;j++)data.push(j%2?17:236);
  const parts=Array.from({length:b},(_,j)=>data.splice(0,Math.floor(k/b)+(j>=b-k%b?1:0)));
  stream=[];
  for(const rows of [parts,parts.map(p=>remainder(p,r))]){
    for(let j=0;j<rows[b-1].length;j++)for(const row of rows)if(j<row.length)put(row[j],8);
  }
  const base=Array.from({length:n},()=>Array(n).fill(null));
  function square(x,y,size){
    for(let a=-size;a<=size;a++)for(let d=-size;d<=size;d++){
      if(!base[y+a]||x+d<0||x+d>=n)continue;
      const radius=Math.max(Math.abs(a),Math.abs(d));
      base[y+a][x+d]=+(size===4?radius!==4&&radius!==2:radius!==1);
    }
  }
  square(3,3,4);square(n-4,3,4);square(3,n-4,4);
  const centers=v===1?[]:v<7?[6,n-7]:[6,(n-1)/2,n-7];
  for(const x of centers)for(const y of centers)if(base[y][x]===null)square(x,y,2);
  for(let j=8;j<n-8;j++)base[j][6]=base[6][j]=1-j%2;
  function bch(value,width,poly){
    let x=value<<width;
    for(let j=5;j>=0;j--)if(x>>(width+j)&1)x^=poly<<j;
    return (value<<width)|x;
  }
  if(v>=7)for(let j=0;j<18;j++){
    const x=n-11+j%3,y=Math.floor(j/3);
    base[y][x]=base[x][y]=bch(v,12,7973)>>j&1;
  }
  base[n-8][8]=1;
  const masks=[(x,y)=>(x+y)%2,y=>y%2,(y,x)=>x%3,(y,x)=>(x+y)%3,
    (y,x)=>(Math.floor(y/2)+Math.floor(x/3))%2,(y,x)=>x*y%2+x*y%3,
    (y,x)=>(x*y%2+x*y%3)%2,(y,x)=>((x+y)%2+x*y%3)%2];
  function draw(mask){
    const m=base.map(row=>row.slice()),f=bch(([1,0,3,2][l]<<3)|mask,10,1335)^21522;
    for(let j=0;j<15;j++){
      const bit=f>>j&1;
      if(j<8)m[j<6?j:j+1][8]=bit;
      else m[8][j===8?7:14-j]=bit;
      if(j<8)m[8][n-1-j]=bit;
      else m[n-15+j][8]=bit;
    }
    let up=true,p=0;
    for(let right=n-1;right>0;right-=2){
      if(right===6)right--;
      for(let j=0;j<n;j++){
        const y=up?n-1-j:j;
        for(let x=right;x>=right-1;x--)if(m[y][x]===null)m[y][x]=(stream[p++]||0)^+(masks[mask](y,x)===0);
      }
      up=!up;
    }
    return m;
  }
  function score(m){
    let cost=0,black=0;
    m.forEach((row,y)=>row.forEach((c,x)=>{
      black+=c;
      if(x&&y&&row[x-1]===c&&m[y-1][x]===c&&m[y-1][x-1]===c)cost+=3;
    }));
    for(const line of [...m,...m.map((_,x)=>m.map(row=>row[x]))]){
      const s=line.join("");
      for(const run of s.match(/0+|1+/g))if(run.length>=5)cost+=run.length-2;
      cost+=40*Array.from(s.matchAll(/(?=00001011101|10111010000)/g)).length;
    }
    return cost+10*Math.floor(Math.abs(black*20/n/n-10));
  }
  return masks.map((_,j)=>draw(j)).map(m=>[score(m),m]).sort((a,b)=>a[0]-b[0])[0][1];
}
function ip(s){
  const a=s.split(".");
  check(a.length===4&&a.every(x=>/^(0|[1-9]\d{0,2})$/.test(x)&&+x<256));
  return a.reduce((n,x)=>n*256+Number(x),0);
}
const dotted=n=>[24,16,8,0].map(j=>(n>>>j)&255).join(".");
function subnet(s){
  const match=/^([\d.]+)\/([0-9]|[12]\d|3[0-2])$/.exec(s.trim());
  check(match);
  const size=2**(32-match[2]);
  return [Math.floor(ip(match[1])/size)*size,size];
}
function plan([net,list]){
  let [start,size]=subnet(net),end=start+size;
  const needs=list.trim().split(/\n/).map(s=>{
    const m=/^(?:(.+?)\s+)?([1-9]\d{0,9})$/.exec(s.trim());
    check(m,"list");
    return [s.trim(),2**Math.ceil(Math.log2(+m[2]+2))];
  }).sort((a,b)=>b[1]-a[1]);
  const rows=needs.map(([name,count])=>{
    check(start+count<=end,"space");
    const a=start;start+=count;
    return [name,dotted(a)+"/"+(32-Math.log2(count)),dotted(a+1)+" – "+dotted(start-2)+" ("+(count-2)+")"];
  });
  const free=end-start, ranges=[];
  while(start<end){
    const len=start===0?2**32:(start&-start)>>>0;
    ranges.push(dotted(start)+"/"+(32-Math.log2(len)));
    start+=len;
  }
  return [free,ranges.join(", ")||"—",rows];
}
function ipv6([address,mac]){
  let s=address.trim().toLowerCase();
  if(s.includes(".")){
    const pos=s.lastIndexOf(":")+1,n=ip(s.slice(pos));
    s=s.slice(0,pos)+(n>>>16).toString(16)+":"+(n&65535).toString(16);
  }
  const halves=s.split("::"), groups=x=>x?x.split(":"):[];
  let a=groups(halves[0]),b=groups(halves[1]),gap=8-a.length-b.length;
  check((halves.length===1?gap===0:halves.length===2&&gap>0)&&a.concat(b).every(x=>/^[a-f\d]{1,4}$/.test(x)));
  a=a.concat(Array(gap).fill("0"),b).map(x=>x.padStart(4,"0"));
  function compact(parts){
    const t=parts.map(x=>parseInt(x,16).toString(16));
    let best=-1,len=1;
    for(let i=0;i<8;i++){
      let j=i;while(t[j]==="0")j++;
      if(j-i>len){best=i;len=j-i}
    }
    return best<0?t.join(":"):t.slice(0,best).join(":")+"::"+t.slice(best+len).join(":");
  }
  const out=[a.join(":"),compact(a)];
  if(mac.trim()){
    const raw=mac.trim().toLowerCase();
    check(/^(?:[\da-f]{12}|[\da-f]{2}([:-])(?:[\da-f]{2}\1){4}[\da-f]{2}|[\da-f]{4}\.[\da-f]{4}\.[\da-f]{4})$/.test(raw),"mac");
    const m=raw.replace(/[:.-]/g,"").match(/../g);
    m[0]=(parseInt(m[0],16)^2).toString(16).padStart(2,"0");
    m.splice(3,0,"ff","fe");
    const id=m.join("").match(/..../g);
    out.push(id.join(":"),compact(a.slice(0,4).concat(id)));
  }
  return out;
}
function num(s,whole=false){
  check(/^\d+(?:[.,]\d+)?$/.test(s.trim()));
  const n=Number(s.replace(",","."));
  check(n>=0.000001&&n<=1e9&&(!whole||Number.isInteger(n)));
  return n;
}
function calculate(tool,a){
  switch(tool){
    case "vlsm-calculator":return plan(a);
    case "ipv6-converter":return ipv6(a);
    case "raid-calculator":{
      const [level,count,tb]=a,n=num(count,true),d=num(tb);
      check(n>={0:2,1:2,5:3,6:4,10:4}[level]&&(level!=="10"||n%2===0),"raid");
      const used={0:n,1:1,5:n-1,6:n-2,10:n/2}[level];
      return [used*d,n*d,(n-used)*d];
    }
    case "poe-budget":{
      const budget=num(a[0]),limit=num(a[1]);
      let count=0,total=0,max=0;
      for(const row of a[3].trim().split(/\n/)){
        const pair=row.trim().split(/\s+/);check(pair.length===2,"list");
        const n=num(pair[0],true),w=num(pair[1]);
        count+=n;total+=n*w;max=Math.max(max,w);
      }
      total=Number(total.toPrecision(14));
      return [total,budget-total,num(a[2],true)-count,limit-max];
    }
    case "camera-storage":{
      const rate=num(a[0],true)*num(a[1]),day=rate*10.8;
      return [day*num(a[2])/1000,day,rate];
    }
    case "wildcard-mask":{
      const [start,size]=subnet(a[0]),wild=dotted(size-1);
      return [wild,dotted(2**32-size),dotted(start),a[1]+" ip "+dotted(start)+" "+wild+" any"];
    }
  }
}
if(typeof module!=="undefined"){module.exports={qr,wifi,calculate};return}
const root=document.querySelector("[data-tool]"),tool=root.dataset.tool;
const t=JSON.parse(document.getElementById("tool-text").textContent);
const out=root.querySelector(".tl-out"),status=root.querySelector(".tl-sr");
const fields=Array.from(root.querySelectorAll("input,textarea,select"));
function add(parent,tag,cls="",text=""){
  const el=document.createElement(tag);el.className=cls;el.textContent=text;parent.append(el);return el;
}
function picture(m,name){
  const n=m.length+8,canvas=add(out,"canvas","code");
  canvas.width=canvas.height=n*16;
  canvas.setAttribute("role","img");canvas.setAttribute("aria-label",t.scan);
  const c=canvas.getContext("2d");
  c.fillStyle="white";c.fillRect(0,0,n*16,n*16);c.fillStyle="black";
  let path="";
  m.forEach((row,y)=>row.forEach((bit,x)=>{
    if(!bit)return;
    c.fillRect((x+4)*16,(y+4)*16,16,16);
    path+="M"+(x+4)+" "+(y+4)+"h1v1h-1z";
  }));
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+n*16+'" height="'+n*16+'" viewBox="0 0 '+n+' '+n+'" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path d="'+path+'"/></svg>';
  add(out,"p","sheet",name);
  const actions=add(out,"div","exports");
  for(const ext of ["PNG","SVG"]){
    const link=add(actions,"a","btn line sm",ext);
    link.download="silverbyte-qr."+ext.toLowerCase();
    link.href=ext==="PNG"?canvas.toDataURL():"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
  }
  add(actions,"button","btn primary sm",t.print).onclick=()=>g.print();
  add(out,"p","tl-msg",t.tip);
}
function refresh(){
  out.replaceChildren();
  const a=fields.map(f=>f.type==="checkbox"?f.checked:f.value);
  try{
    if(tool.includes("qr")){
      const network=tool==="wifi-qr-code";
      const m=qr(network?wifi(a):a[0],a.at(-1));
      add(add(out,"div","tl-h"),"h2","",t.scan);
      picture(m,network?a[0]:"");
      status.textContent=t.scan+" · "+m.length+" × "+m.length;
      return;
    }
    const results=calculate(tool,a);
    add(add(out,"div","tl-h"),"h2","",t.result);
    const list=add(out,"ul","tl-rows");
    function row(label,value,extra){
      const li=add(list,"li");
      add(li,"span","l",label);
      const v=add(li,"span","v",value);
      if(extra)add(v,"small","",extra);
    }
    results.forEach((x,i)=>{
      if(Array.isArray(x)){x.forEach(r=>row(...r));return}
      if(typeof x==="number")x=Number(x.toPrecision(14)).toLocaleString(document.documentElement.lang,{maximumSignificantDigits:14});
      row(t.labels[i],x);
    });
    status.textContent=Array.from(list.children,li=>Array.from(li.children,s=>s.textContent).join(" ")).join(". ");
  }catch(e){
    out.replaceChildren();
    status.textContent=t[e.message]||t.invalid;
    add(out,"p","tl-msg",status.textContent);
  }
}
root.addEventListener("input",refresh);
if(tool.includes("qr"))g.addEventListener("pagehide",()=>{
  fields.forEach(f=>{if(f.type==="password"||f.tagName==="TEXTAREA"||f.type==="text")f.value=""});
  refresh();
});
root.querySelector(".tl-reset").onclick=()=>{
  fields.forEach(f=>{
    if(f.type==="checkbox")f.checked=false;
    else if(f.tagName==="SELECT")f.selectedIndex=0;
    else f.value=f.defaultValue;
  });
  refresh();fields[0].focus();
};
refresh();
})(globalThis);
