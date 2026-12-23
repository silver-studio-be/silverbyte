/* SilverByte previews: demo screens scroll while in view, and the "try it" toy. No cookies, no network. */
(function(){
  var d=document,w=window,calm=w.matchMedia&&w.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!calm&&"IntersectionObserver" in w){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle("run",e.isIntersecting);});},{threshold:.55});
    [].forEach.call(d.querySelectorAll(".dm-p,.look"),function(el){io.observe(el);});
  }
  var toy=d.getElementById("toy");if(!toy)return;
  var data=JSON.parse(d.getElementById("toy-data").textContent),minis=toy.querySelectorAll(".mini"),view=toy.querySelector(".toy-v");
  function set(kind,val){
    [].forEach.call(minis,function(m){
      if(kind==="s"){m.setAttribute("data-s",val);return;}
      if(kind!=="x")return;
      var x=data[val],q=function(s){return m.querySelector(s);};
      q(".t b").textContent=x.n;q(".h strong").textContent=x.h;q(".h p").textContent=x.p;q(".h .bt2").textContent=x.b;
      var tb=q(".t .bt2");if(tb)tb.textContent=x.b;
      q(".art use").setAttribute("href","#m-"+val);
      [].forEach.call(m.querySelectorAll(".c3 i"),function(i,k){i.textContent=x.c[k];});
    });
    if(kind==="c")view.style.setProperty("--tc",val);
  }
  toy.addEventListener("click",function(e){
    var b=e.target.closest&&e.target.closest("button[data-k]");if(!b)return;
    [].forEach.call(b.parentNode.children,function(o){o.setAttribute("aria-pressed",o===b?"true":"false");});
    set(b.getAttribute("data-k"),b.getAttribute("data-v"));
  });
})();
