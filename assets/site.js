(function(){
  var d=document,w=window,root=d.documentElement;root.classList.add("js");
  var isStatic=/[?&]static=1/.test(location.search);
  var calm=isStatic||(w.matchMedia&&w.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* opened from disk: folder links need index.html */
  if(location.protocol==="file:"){
    [].forEach.call(d.querySelectorAll("a[href]"),function(a){
      var h=a.getAttribute("href");
      if(/^(https?:|mailto:|#)/.test(h))return;
      var m=h.match(/^([^#?]*\/)(#.*)?$/);
      if(m)a.setAttribute("href",m[1]+"index.html"+(m[2]||""));
    });
  }

  /* header hairline after scrolling */
  var hd=d.querySelector(".site-header");
  if(hd){var onS=function(){hd.classList.toggle("stuck",w.scrollY>8);};onS();w.addEventListener("scroll",onS,{passive:true});}

  /* mobile menu: full-screen panel */
  var b=d.querySelector(".burger"),n=d.getElementById("mnav");
  if(b&&n){
    var setM=function(o){n.hidden=!o;b.setAttribute("aria-expanded",o?"true":"false");d.body.classList.toggle("menu-open",o);};
    b.addEventListener("click",function(){setM(n.hidden);});
    n.addEventListener("click",function(e){
      var c=e.target.closest&&e.target.closest("[data-chat]");
      if(c){setM(false);var l=d.querySelector(".sbc-launch");if(l)l.click();else{var ct=d.getElementById("contact");if(ct)ct.scrollIntoView();}return;}
      if(e.target.closest&&e.target.closest("a"))setM(false);
    });
    d.addEventListener("keydown",function(e){if(e.key==="Escape"&&!n.hidden){setM(false);b.focus();}});
    w.addEventListener("resize",function(){if(w.innerWidth>1000&&!n.hidden)setM(false);});
  }

  /* contact form: same send + keep-the-message-on-failure logic as the live site */
  var f=d.querySelector(".cform");
  if(f&&w.fetch&&w.FormData){
    f.addEventListener("submit",function(e){
      e.preventDefault();
      var s=f.querySelector(".form-status"),btn=f.querySelector("button");btn.disabled=true;
      fetch(f.action,{method:"POST",headers:{Accept:"application/json"},body:new FormData(f)})
        .then(function(r){return r.json();})
        .then(function(j){if(!j.success)throw 0;f.reset();s.textContent=f.getAttribute("data-ok");btn.disabled=false;})
        .catch(function(){
          btn.disabled=false;
          var lang=d.documentElement.lang.slice(0,2);
          s.textContent=lang==="nl"?"Verzending niet bevestigd. Uw bericht is bewaard in dit formulier. Controleer uw gegevens of mail ons.":lang==="fr"?"Envoi non confirm\u00e9. Votre message reste dans le formulaire. V\u00e9rifiez vos informations ou contactez-nous par e-mail.":"Delivery unconfirmed. Your message is still here. Check your details or email us.";
        });
    });
  }

  /* hero visual: a quiet dot grid with one hub and five connected services */
  (function(){
    var cv=d.getElementById("net");if(!cv||!cv.getContext)return;
    var cx=cv.getContext("2d"),labels=(cv.getAttribute("data-labels")||"").split("|"),W=0,H=0,G=26,cols=0,rws=0,hub,nodes=[],run=false,seen=false,raf=0,last=0;
    var dpr=Math.min(w.devicePixelRatio||1,2),INK="10,15,28",ACC="43,89,255";
    var OFF=[[-7,-5],[5,-7],[8,3],[-6,5],[2,8]];
    function size(){
      var r=cv.getBoundingClientRect();W=r.width;H=r.height;if(!W||!H)return;
      cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
      G=W<520?22:26;cols=Math.floor(W/G);rws=Math.floor(H/G);
      var small=W<520,sc=small?.62:1;
      hub={i:Math.round(cols*(small?.5:.56)),j:Math.round(rws*.5)};
      nodes=OFF.map(function(o,k){
        var i=Math.max(2,Math.min(cols-3,hub.i+Math.round(o[0]*sc*(small?1.05:1)))),j=Math.max(1,Math.min(rws-2,hub.j+Math.round(o[1]*(small?.55:1))));
        return{i:i,j:j,label:labels[k]||"",ph:k*.21};
      });
    }
    function P(i,j){return[i*G+G/2,j*G+G/2];}
    function draw(t){
      var T=t/1000;cx.clearRect(0,0,W,H);
      var h=P(hub.i,hub.j),i,j,p,dd,a;
      for(i=0;i<cols;i++)for(j=0;j<rws;j++){
        p=P(i,j);dd=Math.hypot(p[0]-h[0],p[1]-h[1]);
        a=Math.sin(dd*.018-T*.9);a=a>0?Math.pow(a,8):0;a*=Math.max(0,1-dd/520);
        if(a>.03){cx.fillStyle="rgba("+ACC+","+(.12+a*.6).toFixed(3)+")";cx.fillRect(p[0]-1.5,p[1]-1.5,3,3);}
        else{cx.fillStyle="rgba("+INK+","+(.07+.2*Math.max(0,1-dd/460)).toFixed(3)+")";cx.fillRect(p[0]-1,p[1]-1,2,2);}
      }
      cx.lineWidth=1;
      nodes.forEach(function(nd){
        var e=P(nd.i,nd.j),mid=[e[0],h[1]];
        cx.strokeStyle="rgba("+INK+",.22)";cx.beginPath();cx.moveTo(h[0],h[1]);cx.lineTo(mid[0],mid[1]);cx.lineTo(e[0],e[1]);cx.stroke();
        var l1=Math.abs(mid[0]-h[0]),l2=Math.abs(e[1]-mid[1]),L=l1+l2,u=((T*.16+nd.ph)%1)*L,x,y;
        if(u<l1){x=h[0]+(mid[0]>h[0]?u:-u);y=h[1];}else{x=mid[0];y=mid[1]+(e[1]>mid[1]?u-l1:-(u-l1));}
        cx.fillStyle="rgb("+ACC+")";cx.beginPath();cx.arc(x,y,2.6,0,6.283);cx.fill();
      });
      cx.font="600 14px "+getComputedStyle(d.body).fontFamily;cx.textBaseline="middle";
      nodes.forEach(function(nd){
        var e=P(nd.i,nd.j),tw=cx.measureText(nd.label).width,bw=tw+32,bh=38,x=e[0]-bw/2,y=e[1]-bh/2;
        x=Math.max(4,Math.min(W-bw-4,x));
        cx.fillStyle="#fff";cx.strokeStyle="rgba("+INK+",.2)";rr(x,y,bw,bh,19);cx.fill();cx.stroke();
        cx.fillStyle="rgb("+INK+")";cx.fillText(nd.label,x+16,e[1]+.5);
      });
      var pu=(T*.5)%1;
      cx.strokeStyle="rgba("+ACC+","+(.5*(1-pu)).toFixed(3)+")";cx.beginPath();cx.arc(h[0],h[1],30+pu*26,0,6.283);cx.stroke();
      cx.strokeStyle="rgba("+INK+",.1)";cx.beginPath();cx.arc(h[0],h[1],64,0,6.283);cx.stroke();cx.beginPath();cx.arc(h[0],h[1],112,0,6.283);cx.stroke();cx.fillStyle="rgb("+INK+")";rr(h[0]-28,h[1]-28,56,56,15);cx.fill();
      var lit=["111","100","111","001","111"],r,c;
      for(r=0;r<5;r++)for(c=0;c<3;c++){cx.fillStyle=lit[r].charAt(c)==="1"?"#fff":"rgba(255,255,255,.16)";cx.beginPath();cx.arc(h[0]-9+c*9,h[1]-15+r*7.5,2.7,0,6.283);cx.fill();}
    }
    function rr(x,y,ww,hh,r){cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+ww,y,x+ww,y+hh,r);cx.arcTo(x+ww,y+hh,x,y+hh,r);cx.arcTo(x,y+hh,x,y,r);cx.arcTo(x,y,x+ww,y,r);cx.closePath();}
    function loop(t){if(!run)return;if(t-last>32){last=t;draw(t);}raf=requestAnimationFrame(loop);}
    function start(){if(!run&&seen&&!d.hidden){run=true;raf=requestAnimationFrame(loop);}}
    function stop(){run=false;cancelAnimationFrame(raf);}
    size();
    var rt;w.addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(function(){size();if(!run)draw(2600);},150);});
    draw(2600);
    if(calm||!("IntersectionObserver" in w))return;
    new IntersectionObserver(function(es){seen=es[0].isIntersecting;if(seen)start();else stop();}).observe(cv);
    d.addEventListener("visibilitychange",function(){if(d.hidden)stop();else start();});
  })();

  if(calm||!("IntersectionObserver" in w))return;

  /* scroll reveal */
  root.classList.add("anim");
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});
  },{rootMargin:"0px 0px -8% 0px",threshold:.08});
  [].forEach.call(d.querySelectorAll(".reveal"),function(el){io.observe(el);});
  /* safety net: never leave visible content hidden */
  setTimeout(function(){[].forEach.call(d.querySelectorAll(".reveal:not(.in)"),function(el){
    var r=el.getBoundingClientRect();if(r.top<w.innerHeight)el.classList.add("in");});},1500);

  /* scroll progress bar, gentle drift, counters (transforms/opacity only) */
  var bar=d.createElement("div");bar.className="sp";bar.setAttribute("aria-hidden","true");d.body.appendChild(bar);
  var drift=[].slice.call(d.querySelectorAll(".hub,.win")),tick=false;
  function frame(){
    tick=false;var y=w.scrollY,mx=d.documentElement.scrollHeight-w.innerHeight;
    bar.style.transform="scaleX("+(mx>0?Math.min(1,y/mx):0)+")";
    var vh=w.innerHeight;
    drift.forEach(function(el){var r=el.getBoundingClientRect();
      if(r.bottom<-100||r.top>vh+100)return;
      var c=(r.top+r.height/2-vh/2)/vh;el.style.setProperty("--py",(Math.max(-1,Math.min(1,c))*-18).toFixed(1)+"px");});
  }
  function req(){if(!tick){tick=true;requestAnimationFrame(frame);}}
  w.addEventListener("scroll",req,{passive:true});w.addEventListener("resize",req);frame();
  var co=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;co.unobserve(e.target);
    var el=e.target,n=+el.getAttribute("data-n"),t0=null;
    function st(t){if(t0===null)t0=t;var k=Math.min(1,(t-t0)/1200),v=1-Math.pow(1-k,3);el.textContent=Math.round(n*v);if(k<1)requestAnimationFrame(st);}
    requestAnimationFrame(st);});},{threshold:.6});
  [].forEach.call(d.querySelectorAll(".facts-row dt"),function(dt){
    var m=dt.textContent.match(/^(\d+)(.*)$/);if(!m)return;
    var sp=d.createElement("span");sp.className="cnt";sp.setAttribute("data-n",m[1]);sp.textContent="0";
    dt.textContent=m[2];dt.insertBefore(sp,dt.firstChild);co.observe(sp);
  });
})();
