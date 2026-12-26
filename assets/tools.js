/* SilverByte free tools. All sums run in the browser: no requests, no storage.
   The page says which tool it is (data-tool) and brings its own texts (#tool-text). */
(function(g){
"use strict";
var PORTS=[
["20","TCP","FTP data"],
["21","TCP","FTP control"],
["22","TCP","SSH / SFTP / SCP"],
["23","TCP","Telnet"],
["25","TCP","SMTP"],
["49","TCP","TACACS+"],
["53","TCP/UDP","DNS"],
["67","UDP","DHCP server"],
["68","UDP","DHCP client"],
["69","UDP","TFTP"],
["80","TCP","HTTP"],
["88","TCP/UDP","Kerberos"],
["110","TCP","POP3"],
["111","TCP/UDP","RPCbind / portmapper"],
["119","TCP","NNTP"],
["123","UDP","NTP"],
["135","TCP","MS RPC endpoint mapper"],
["137","UDP","NetBIOS name service"],
["138","UDP","NetBIOS datagram"],
["139","TCP","NetBIOS session"],
["143","TCP","IMAP"],
["161","UDP","SNMP"],
["162","UDP","SNMP trap"],
["179","TCP","BGP"],
["389","TCP/UDP","LDAP"],
["443","TCP/UDP","HTTPS / HTTP/3"],
["445","TCP","SMB"],
["464","TCP/UDP","Kerberos password change"],
["465","TCP","SMTPS"],
["500","UDP","IKE (IPsec)"],
["514","UDP","Syslog"],
["515","TCP","LPD"],
["520","UDP","RIP"],
["546","UDP","DHCPv6 client"],
["547","UDP","DHCPv6 server"],
["587","TCP","SMTP submission"],
["631","TCP","IPP / CUPS"],
["636","TCP","LDAPS"],
["853","TCP","DNS over TLS"],
["873","TCP","rsync"],
["902","TCP","VMware ESXi"],
["989","TCP","FTPS data"],
["990","TCP","FTPS control"],
["993","TCP","IMAPS"],
["995","TCP","POP3S"],
["1194","UDP","OpenVPN"],
["1433","TCP","Microsoft SQL Server"],
["1434","UDP","SQL Server Browser"],
["1521","TCP","Oracle DB listener"],
["1701","UDP","L2TP"],
["1723","TCP","PPTP"],
["1812","UDP","RADIUS auth"],
["1813","UDP","RADIUS accounting"],
["1883","TCP","MQTT"],
["2049","TCP/UDP","NFS"],
["2375","TCP","Docker API (plain)"],
["2376","TCP","Docker API (TLS)"],
["3268","TCP","AD Global Catalog"],
["3269","TCP","AD Global Catalog (TLS)"],
["3306","TCP","MySQL / MariaDB"],
["3389","TCP/UDP","RDP"],
["4500","UDP","IPsec NAT-T"],
["5060","TCP/UDP","SIP"],
["5061","TCP","SIP over TLS"],
["5353","UDP","mDNS"],
["5432","TCP","PostgreSQL"],
["5900","TCP","VNC"],
["5985","TCP","WinRM HTTP"],
["5986","TCP","WinRM HTTPS"],
["6379","TCP","Redis"],
["8006","TCP","Proxmox VE web UI"],
["8080","TCP","HTTP alternate"],
["8443","TCP","HTTPS alternate"],
["8883","TCP","MQTT over TLS"],
["9100","TCP","Raw printing (JetDirect)"],
["9200","TCP","Elasticsearch"],
["10050","TCP","Zabbix agent"],
["10051","TCP","Zabbix server"],
["27017","TCP","MongoDB"],
["51820","UDP","WireGuard"]
];
var WORDS=["password","passw0rd","qwerty","azerty","letmein","welcome","admin","administrator","iloveyou","monkey","dragon","football","baseball","sunshine","princess","master","secret","login","changeme","default","summer","winter","autumn","spring","welkom","bonjour","soleil","abc123","123456","111111","000000","654321","trustno1","starwars"];

function check(ok){if(!ok)throw Error('input')}
function ip(s){
 if(!s.includes(':')){
 let a=s.split('.');check(a.length===4&&a.every(x=>/^(0|[1-9]\d{0,2})$/.test(x)&&+x<256))
 return [a.reduce((n,x)=>256n*n+BigInt(x),0n),32]}
 if(s.includes('.')){
 let k=s.lastIndexOf(':')+1,n=ip(s.slice(k))[0]
 s=s.slice(0,k)+(n>>16n).toString(16)+':'+(n&65535n).toString(16)}
 let parts=s.split('::'),[a,b]=parts.map(x=>x?x.split(':'):[])
 check(parts.length<=2)
 if(b){check(a.length+b.length<8);a.push(...Array(8-a.length-b.length).fill('0'),...b)}
 check(a.length===8&&a.every(x=>/^[a-f0-9]{1,4}$/i.test(x)))
 return [BigInt('0x'+a.map(x=>x.padStart(4,'0')).join('')),128]
}
function fmt(n,w){
 if(w===32)return [24,16,8,0].map(k=>Number(n>>BigInt(k)&255n)).join('.')
 let a=n.toString(16).padStart(32,'0').match(/..../g).map(x=>parseInt(x,16).toString(16))
 let best=1,pos
 for(let i=0;i<8;i++){let j=i;while(a[j]==='0')j++;if(j-i>best){best=j-i;pos=i}}
 return best===1?a.join(':'):a.slice(0,pos).join(':')+'::'+a.slice(pos+best).join(':')
}
function subnet(s){
 let [addr,p,...rest]=s.split('/'),[n,w]=ip(addr)
 p??=String(w);check(!rest.length&&/^\d{1,3}$/.test(p)&&+p<=w)
 let size=1n<<BigInt(w-p),lo=n/size*size,hi=lo+size-1n,d=w===32&&size>2n?1n:0n
 let v4=w===32
 return {w,p:Number(p),net:fmt(lo,w)+'/'+Number(p),last:fmt(hi,w),size,
  mask:v4?fmt(4294967296n-size,w):'',wild:v4?fmt(size-1n,w):'',usable:v4?size-d*2n:null,
  first:v4?fmt(lo+d,w):'',lastHost:v4?fmt(hi-d,w):''}
}
function range(x,y){
 let [a,w]=ip(x),[b,v]=ip(y),out=[]
 check(w===v&&a<=b)
 while(a<=b){let n=1n,p=w;while(a%(2n*n)===0n&&a+2n*n<=b+1n){n*=2n;p--}
 out.push(fmt(a,w)+'/'+p);a+=n}
 return out.join('\n')
}
function time(x,u,y,v){
 let nums=[x,y].map(z=>{check(/^\d+(?:[.,]\d+)?$/.test(z));return Number(z.replace(',','.'))})
 let s=8*nums[0]*({MB:1,GB:1000,GiB:1073.741824,TB:1e6})[u]/nums[1]/({'Mbit/s':1,'Gbit/s':1000,'kbit/s':.001,'MB/s':8})[v]
 check(Number.isFinite(s)&&s>0);return s
}
function mac(x){
 check(/^([a-f\d]{12}|[a-f\d]{2}([:-]| )([a-f\d]{2}\2){4}[a-f\d]{2}|[a-f\d]{4}(\.[a-f\d]{4}){2})$/i.test(x))
 let s=x.replace(/[^a-f\d]/gi,'').toUpperCase(),a=s.match(/../g)
 return [a.join(':'),a.join('-'),s.match(/..../g).join('.'),s].join('\n')
}
function chmod(x){
 check(/^[0-7]{3}$/.test(x))
 return [...x].map(n=>[4,2,1].map((b,i)=>n&b?'rwx'[i]:'-').join('')).join(' ')
}
function cron(x,t){
 let a=x.split(/\s+/);check(a.length===5)
 let lines=a.map((f,i)=>{
 let min=[0,0,1,1,0][i],max=[59,23,31,12,7][i],set=new Set()
 for(let item of f.split(',')){
 let m=/^(\*|\d{1,2})(?:-(\d{1,2}))?(?:\/(\d{1,2}))?$/.exec(item);check(m)
 let star=m[1]==='*',lo=star?min:+m[1],hi=star?max:+(m[2]??lo),step=+(m[3]??1)
 check(!(star&&m[2])&&(!m[3]||star||m[2])&&step&&lo>=min&&hi<=max&&lo<=hi)
 for(let n=lo;n<=hi;n+=step)set.add(n)}
 return f==='*'?t[5]:[...set].sort((a,b)=>a-b).join(', ')})
 return {rows:lines,or:!a[2].startsWith('*')&&!a[4].startsWith('*')}
}
function strength(x,words){
 let pool=[/[a-z]/,/[A-Z]/,/\d/,/[^a-zA-Z0-9]/].reduce((n,r,i)=>n+(r.test(x)?[26,26,10,33][i]:0),0)
 let n=[...x].length,s=x.toLowerCase(),norm=s.replaceAll('@','a').replaceAll('0','o').replaceAll('3','e').replaceAll('$','s')
 let weak=words.some(w=>s.includes(w)||norm.includes(w))||/(.)\1{3}|^(.+)\2+$|abcdef|12345|asdfgh|98765/u.test(s)
 return {pool,n,raw:n?Math.log2(pool)*n:0,level:weak||n<10?0:n<16?1:2}
}
function ports(q,list){
 q=q.toLowerCase()
 return list.filter(([p,r,s])=>/^\d+$/.test(q)?p===q:r.toLowerCase().split('/').includes(q)||s.toLowerCase().includes(q))
}
var SBTools={ip:ip,fmt:fmt,subnet:subnet,range:range,time:time,mac:mac,chmod:chmod,cron:cron,strength:strength,ports:ports,PORTS:PORTS,WORDS:WORDS};
g.SBTools=SBTools;
if(!g.document)return;

var d=g.document,box=d.querySelector("[data-tool]"),cfg=d.getElementById("tool-text");
if(!box||!cfg)return;
var T=JSON.parse(cfg.textContent),L=T.labels,lang=d.documentElement.lang,id=box.getAttribute("data-tool");
var fields=[].slice.call(box.querySelectorAll("input,select")),out=box.querySelector(".tl-out"),live=box.querySelector("[role=status]"),said;

function num(n){return n.toLocaleString(lang)}
/* a row: label, value, extra line, text to copy */
function row(l,v,n,c){return{l:l,v:String(v),n:n||"",c:c||String(v)}}

var views={
  "subnet-calculator":function(x){
    var s=subnet(x);
    if(s.w===128)return[{rows:[row(L[0],s.net),row(L[5],s.last),row(L[6],"2^"+(128-s.p),"= "+num(s.size))]}];
    return[{rows:[row(L[0],s.net),row(L[1],s.mask),row(L[2],s.wild),row(L[3],s.first),row(L[4],s.lastHost),row(L[5],s.last),row(L[6],num(s.size),"",String(s.size)),row(L[7],num(s.usable),"",String(s.usable))]}];
  },
  "ip-range-to-cidr":function(x,y){
    return[{count:true,rows:range(x,y).split("\n").map(function(c){return row("",c)})}];
  },
  "common-ports":function(x){
    var r=ports(x,PORTS);if(!r.length)throw T.none;
    return[{count:true,rows:r.map(function(p){return row(p[0],p[2],p[1],p[0]+" "+p[1]+" "+p[2])})}];
  },
  "transfer-time":function(a,u,b,v){
    var s=time(a,u,b,v),n=Math.ceil(s),t=s.toLocaleString(lang,{maximumSignificantDigits:9})+" s",r=[];
    if(n>=60&&Number.isSafeInteger(n)){
      var h=Math.floor(n/3600),m=Math.floor(n%3600/60),z=n%60;
      r.push(row(L[0],(h?num(h)+" h ":"")+(h||m?m+" min ":"")+z+" s"));
      r.push(row(L[1],t));
    }else r.push(row(L[0],t));
    return[{rows:r}];
  },
  "password-strength":function(x){
    var r=strength(x,WORDS);if(!r.n)throw T.empty;
    return[{meter:r.level,rows:[{l:L[4],v:L[r.level]},{l:L[3],v:String(r.n)}]}];
  },
  "chmod-cron":function(x,y){
    function part(h,f){try{return{head:h,rows:f()}}catch(e){return{head:h,msg:T.bad}}}
    return[part("chmod",function(){
      var p=chmod(x).split(" ");
      return[row(L[7],p.join(""))].concat(p.map(function(v,i){return row(L[8+i],v)}));
    }),part("cron",function(){
      var c=cron(y,L);
      return c.rows.map(function(v,i){return row(L[i],v)}).concat(c.or?[{l:"",v:"",n:L[6]}]:[]);
    })];
  },
  "mac-formatter":function(x){
    return[{rows:mac(x).split("\n").map(function(v,i){return row(L[i],v)})}];
  }
};

function el(t,c,x){var e=d.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var ICON='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M15 5.5A1.5 1.5 0 0 0 13.5 4h-8A1.5 1.5 0 0 0 4 5.5v8A1.5 1.5 0 0 0 5.5 15"/></svg>';
var DONE='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

function toClip(t){
  if(g.navigator.clipboard&&g.isSecureContext)return g.navigator.clipboard.writeText(t).catch(function(){return old(t)});
  return old(t);
}
function old(t){
  return new Promise(function(ok,no){
    var a=el("textarea");a.value=t;a.readOnly=true;a.style.cssText="position:fixed;top:0;left:0;opacity:0";
    d.body.appendChild(a);a.select();var f=d.activeElement,r=false;
    try{r=d.execCommand("copy")}catch(e){}
    if(f&&f.blur)f.blur();a.remove();if(r)ok();else no();
  });
}
function copyBtn(text,name,wide){
  var b=el("button",wide?"tl-all":"tl-copy");b.type="button";
  function rest(){b.classList.remove("ok");if(wide)b.textContent=T.copyAll;else b.innerHTML=ICON}
  rest();
  if(!wide){b.title=T.copy;b.setAttribute("aria-label",T.copy+": "+name)}
  b.addEventListener("click",function(){
    toClip(text).then(function(){
      b.classList.add("ok");if(wide)b.textContent=T.copied;else b.innerHTML=DONE;
      say(T.copied+": "+(wide?T.result:name));clearTimeout(b.t);b.t=setTimeout(rest,1600);b.focus({preventScroll:true});
    },function(){say(T.copyFail);b.title=T.copyFail});
  });
  return b;
}
function say(t){clearTimeout(said);live.textContent=t}

function draw(groups,msg){
  out.textContent="";
  var spoken=[];
  if(msg){out.appendChild(el("p","tl-msg",msg));return msg}
  groups.forEach(function(gr){
    var rows=gr.rows||[],text=rows.filter(function(r){return r.c}).map(function(r){return r.l&&id!=="common-ports"?r.l+": "+r.c:r.c});
    var h=el("div","tl-h");h.appendChild(el("h2","",(gr.head||T.result)+(gr.count?" \u00b7 "+rows.length:"")));
    if(text.length>1)h.appendChild(copyBtn(text.join("\n"),"",true));
    out.appendChild(h);
    if(gr.msg){out.appendChild(el("p","tl-msg",gr.msg));spoken.push(gr.head+": "+gr.msg);return}
    if(gr.meter!=null){var m=el("div","tl-meter l"+gr.meter);m.setAttribute("aria-hidden","true");m.innerHTML="<i></i><i></i><i></i>";out.appendChild(m)}
    var ul=el("ul","tl-rows"+(rows.some(function(r){return r.l})?"":" bare"));
    rows.forEach(function(r){
      var li=el("li");
      if(r.l)li.appendChild(el("span","l",r.l));
      var v=el("span","v",r.v);if(r.n)v.appendChild(el("small","",r.n));li.appendChild(v);
      if(r.c)li.appendChild(copyBtn(r.c,(r.l?r.l+" ":"")+r.v));
      ul.appendChild(li);
    });
    out.appendChild(ul);
    spoken.push(gr.count&&rows.length>8?T.result+": "+rows.length:rows.map(function(r){return(r.l+" "+r.v+" "+r.n).trim()}).join(". "));
  });
  return spoken.join(". ");
}
function update(){
  var a=fields.map(function(e){return e.type==="password"?e.value:e.value.trim()}),t,bad=false;
  try{t=draw(views[id].apply(null,a))}
  catch(e){bad=typeof e!=="string";t=draw(null,bad?T.bad:e)}
  if(id!=="chmod-cron")fields.forEach(function(e){if(e.tagName==="INPUT"){if(bad)e.setAttribute("aria-invalid","true");else e.removeAttribute("aria-invalid")}});
  /* wait for a pause in the typing before a screen reader speaks */
  clearTimeout(said);said=setTimeout(function(){live.textContent=t},500);
}
fields.forEach(function(e){e.addEventListener("input",update)});
box.querySelector(".tl-reset").addEventListener("click",function(){
  fields.forEach(function(e){if(e.tagName==="SELECT")e.selectedIndex=0;else e.value=e.defaultValue});
  update();fields[0].focus();
});
if(id==="password-strength")g.addEventListener("pagehide",function(){fields[0].value="";update()});
update();
})(typeof window==="undefined"?globalThis:window);
