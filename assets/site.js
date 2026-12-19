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

  /* mobile menu */
  var b=d.querySelector(".burger"),n=d.getElementById("nav");
  if(b&&n){
    b.addEventListener("click",function(){var o=n.classList.toggle("open");b.setAttribute("aria-expanded",o?"true":"false");});
    n.addEventListener("click",function(e){if(e.target.tagName==="A"){n.classList.remove("open");b.setAttribute("aria-expanded","false");}});
    d.addEventListener("keydown",function(e){if(e.key==="Escape"&&n.classList.contains("open")){n.classList.remove("open");b.setAttribute("aria-expanded","false");b.focus();}});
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

  (function(){
  /* hero network canvas */
  var cv=d.getElementById("net");
  if(!cv||!cv.getContext)return;{
    var cx=cv.getContext("2d"),W=0,H=0,pts=[],run=false,seen=false,raf=0,dpr=Math.min(w.devicePixelRatio||1,1.5);
    var size=function(){
      var r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
      var want=Math.max(18,Math.min(64,Math.round(W*H/22000)));pts=[];
      for(var i=0;i<want;i++)pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28,r:Math.random()*1.6+.8});
    };
    var draw=function(){
      cx.clearRect(0,0,W,H);
      for(var i=0;i<pts.length;i++){
        var p=pts[i];p.x+=p.vx;p.y+=p.vy;
        if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
        for(var j=i+1;j<pts.length;j++){
          var q=pts[j],dx=p.x-q.x,dy=p.y-q.y,ds=dx*dx+dy*dy;
          if(ds<19600){cx.strokeStyle="rgba(96,165,250,"+(.2*(1-ds/19600)).toFixed(3)+")";cx.lineWidth=1;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke();}
        }
        cx.fillStyle=i%3?"rgba(76,141,255,.75)":"rgba(46,230,200,.85)";cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.283);cx.fill();
      }
      if(run)raf=requestAnimationFrame(draw);
    };
    size();
    if(calm){if(isStatic)draw();return;}
    var rt;w.addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(size,200);});
    new IntersectionObserver(function(es){
      seen=es[0].isIntersecting;var on=seen&&!d.hidden;
      if(on&&!run){run=true;raf=requestAnimationFrame(draw);}else if(!on){run=false;cancelAnimationFrame(raf);}
    }).observe(cv);
    d.addEventListener("visibilitychange",function(){if(d.hidden){run=false;cancelAnimationFrame(raf);}else if(!run&&seen){run=true;raf=requestAnimationFrame(draw);}});
  }
  })();

  if(calm||!("IntersectionObserver" in w))return;

  /* scroll reveal */
  root.classList.add("anim");
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});
  },{rootMargin:"0px 0px -8% 0px",threshold:.08});
  [].forEach.call(d.querySelectorAll(".reveal"),function(el){io.observe(el);});
  /* safety net: never leave content hidden */
  setTimeout(function(){[].forEach.call(d.querySelectorAll(".reveal:not(.in)"),function(el){
    var r=el.getBoundingClientRect();if(r.top<w.innerHeight)el.classList.add("in");});},1500);

  /* counters */
  var co=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(!e.isIntersecting)return;co.unobserve(e.target);
      var el=e.target,to=+el.getAttribute("data-count"),suf=el.getAttribute("data-suffix")||"",t0=null;
      (function step(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/1400),v=Math.round(to*(1-Math.pow(1-p,3)));
        el.textContent=v+suf;if(p<1)requestAnimationFrame(step);})(performance.now());
    });
  },{threshold:.6});
  [].forEach.call(d.querySelectorAll("[data-count]"),function(el){co.observe(el);});

  /* pointer glow on cards */
  d.addEventListener("pointermove",function(e){
    var c=e.target.closest&&e.target.closest(".card");if(!c)return;
    var r=c.getBoundingClientRect();
    c.style.setProperty("--mx",(e.clientX-r.left)+"px");c.style.setProperty("--my",(e.clientY-r.top)+"px");
  },{passive:true});

})();
