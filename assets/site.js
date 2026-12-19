(function(){
  var d=document;d.documentElement.classList.add("js");
  var b=d.querySelector(".burger"),n=d.getElementById("nav");
  if(b&&n){
    b.addEventListener("click",function(){var o=n.classList.toggle("open");b.setAttribute("aria-expanded",o?"true":"false");});
    n.addEventListener("click",function(e){if(e.target.tagName==="A"){n.classList.remove("open");b.setAttribute("aria-expanded","false");}});
    d.addEventListener("keydown",function(e){if(e.key==="Escape"&&n.classList.contains("open")){n.classList.remove("open");b.setAttribute("aria-expanded","false");b.focus();}});
  }
  var f=d.querySelector(".cform");
  if(f&&window.fetch&&window.FormData){
    f.addEventListener("submit",function(e){
      e.preventDefault();
      var s=f.querySelector(".form-status"),btn=f.querySelector("button");btn.disabled=true;
      fetch(f.action,{method:"POST",headers:{Accept:"application/json"},body:new FormData(f)})
        .then(function(r){return r.json();})
        .then(function(j){if(!j.success)throw 0;f.reset();s.textContent=f.getAttribute("data-ok");btn.disabled=false;})
        .catch(function(){HTMLFormElement.prototype.submit.call(f);});
    });
  }
})();
