/* Paws & Homes: progressive enhancement for navigation and demo forms. */
(function(){
 "use strict";
 const safeStore={
  set:function(key,value){try{window.localStorage.setItem(key,value);return true;}catch(_error){return false;}},
  get:function(key){try{return window.localStorage.getItem(key)||"";}catch(_error){return "";}}
 };
 function showMessage(id,text){
  const node=document.getElementById(id);
  if(!node)return;
  node.textContent=text;
  node.style.display="block";
  node.setAttribute("role","status");
 }
 function initNavigation(){
  const nav=document.querySelector("nav[aria-label]");
  if(!nav)return;
  const links=Array.from(nav.querySelectorAll(":scope > a"));
  if(!links.length)return;
  const list=document.createElement("div");list.className="nav-links";
  links.forEach(function(link){list.appendChild(link);});
  const toggle=document.createElement("button");toggle.type="button";toggle.className="nav-toggle";
  toggle.textContent="Menu";toggle.setAttribute("aria-label","Toggle navigation");toggle.setAttribute("aria-expanded","false");
  nav.appendChild(toggle);nav.appendChild(list);
  function close(){nav.classList.remove("menu-open");toggle.setAttribute("aria-expanded","false");toggle.textContent="Menu";}
  toggle.addEventListener("click",function(){const open=nav.classList.toggle("menu-open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"Close":"Menu";});
  list.addEventListener("click",function(event){if(event.target.closest("a"))close();});
  document.addEventListener("keydown",function(event){if(event.key==="Escape")close();});
  window.addEventListener("resize",function(){if(window.innerWidth>760)close();});
 }
 function initMotion(){
  const progress=document.createElement("div");progress.className="scroll-progress";progress.setAttribute("aria-hidden","true");document.body.appendChild(progress);
  const back=document.createElement("button");back.type="button";back.className="back-top";back.textContent="↑";back.setAttribute("aria-label","Back to top");document.body.appendChild(back);
  const targets=document.querySelectorAll(".container>.card,.container>.grid,.pet-card,.hero-card,.footer");
  targets.forEach(function(el){el.setAttribute("data-reveal","");});
  const reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!reduce&&"IntersectionObserver" in window){
   const observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}});},{threshold:.12,rootMargin:"0px 0px -25px 0px"});
   document.querySelectorAll("[data-reveal]").forEach(function(el){observer.observe(el);});
  }else{document.querySelectorAll("[data-reveal]").forEach(function(el){el.classList.add("is-visible");});}
  function update(){const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?window.scrollY/max*100:0)+"%";back.classList.toggle("visible",window.scrollY>450);}
  window.addEventListener("scroll",update,{passive:true});update();
  back.addEventListener("click",function(){window.scrollTo({top:0,behavior:reduce?"auto":"smooth"});});
  document.querySelectorAll("img").forEach(function(img){if(!img.hasAttribute("decoding"))img.decoding="async";if(!img.closest(".hero"))img.loading="lazy";});
 }
 function initAdoption(){
  const form=document.getElementById("adoptionForm");if(!form)return;
  form.addEventListener("submit",function(event){event.preventDefault();if(!form.reportValidity())return;
   safeStore.set("adopterName",document.getElementById("name").value.trim());
   showMessage("message","Your details are ready. Taking you to pet selection…");
   window.setTimeout(function(){window.location.href="project2.html";},450);
  });
 }
 function initPetSelection(){
  const form=document.getElementById("petForm");if(!form)return;
  const ids=["dogs","cats","rabbits","birds"];
  const cards=Array.from(form.querySelectorAll(".pet-card"));
  function sync(){cards.forEach(function(card){const select=card.querySelector("select");card.classList.toggle("selected",Boolean(select&&select.value));});}
  ids.forEach(function(id){const select=document.getElementById(id);if(select)select.addEventListener("change",function(){if(select.value){ids.filter(function(other){return other!==id;}).forEach(function(other){const el=document.getElementById(other);if(el)el.value="";});}sync();});});
  form.addEventListener("submit",function(event){event.preventDefault();if(!form.reportValidity())return;
   const chosen=ids.map(function(id){const select=document.getElementById(id);return select&&select.value?{type:select.closest(".pet-card").querySelector("h2").textContent.trim(),breed:select.value}:null;}).filter(Boolean);
   if(chosen.length!==1){showMessage("message","Please choose one pet and one breed before continuing.");return;}
   const choice=chosen[0].type+" - "+chosen[0].breed;safeStore.set("selectedPet",choice);
   showMessage("message","Selected: "+choice+". Your demo adoption choice has been saved in this browser.");
  });
 }
 function initDonation(){const form=document.getElementById("donationForm");if(!form)return;form.addEventListener("submit",function(event){event.preventDefault();if(!form.reportValidity())return;showMessage("message","Thank you! Your donation pledge has been recorded for this demo only. No payment was made.");form.reset();});}
 function initContact(){const form=document.getElementById("contactForm");if(!form)return;form.addEventListener("submit",function(event){event.preventDefault();if(!form.reportValidity())return;showMessage("message","Thank you! This demo has displayed your message locally; it has not been sent to a server.");form.reset();});}
 function start(){initNavigation();initMotion();initAdoption();initPetSelection();initDonation();initContact();}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();
})();