import{a as w,S as q,i as n}from"./assets/vendor-Dx0MPrJo.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))c(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&c(a)}).observe(document,{childList:!0,subtree:!0});function s(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function c(e){if(e.ep)return;e.ep=!0;const r=s(e);fetch(e.href,r)}})();const P="56848306-65d97f1df0ff327414a7d8037";async function f(o,t=1){const{data:s}=await w("https://pixabay.com/api/",{params:{key:P,q:o,image_type:"photo",orientation:"horizontal",safesearch:!0,page:t,per_page:15}});return s}const y=document.querySelector(".gallery"),h=document.querySelector(".loader"),m=document.querySelector(".js-btn"),$=new q(".gallery-link",{captionsData:"alt",captionDelay:250,captionPosition:"bottom"});function p(o){const t=o.map(({largeImageURL:s,webformatURL:c,tags:e,likes:r,views:a,comments:v,downloads:S})=>`
<li class="gallery-item">
<a class="gallery-link" href=${s}>
<img 
class="gallery-image"
src="${c}"
data-source="${s}"
alt="${e}"/>
</a>
<div class="info-box">
<p class="info">Likes: ${r}</p>
<p class="info">Views: ${a}</p>
<p class="info">Comments: ${v}</p>
<p class="info">Downloads: ${S}</p>
</div>
</li>`).join("");y.insertAdjacentHTML("beforeend",t),$.refresh()}function M(){y.innerHTML=""}function g(){h.classList.remove("hidden")}function L(){h.classList.add("hidden")}function b(){m.classList.remove("hidden")}function d(){m.classList.add("hidden")}const x=document.querySelector(".form"),E=document.querySelector('input[type="text"]'),O=document.querySelector(".js-btn");O.addEventListener("click",H);let u=1,l="",i=0;x.addEventListener("submit",B);async function B(o){if(o.preventDefault(),l=E.value.trim().toLowerCase(),!!l){u=1,i=0,g(),d(),M();try{const t=await f(l,u);t.hits.length>0?(p(t.hits),i=t.hits.length,i<t.totalHits?b():(d(),n.info({message:"We're sorry, but you've reached the end of search results."}))):n.error({title:"Error",message:"Sorry, there are no images matching your search query. Please try again!"})}catch{n.error({title:"Error",message:"Please try again!"})}finally{L()}}}async function H(){u+=1,d(),g();try{const o=await f(l,u);p(o.hits),i+=o.hits.length,i>=o.totalHits?(d(),n.info({message:"We're sorry, but you've reached the end of search results."})):b();const t=document.querySelector(".gallery-item");if(t){const s=t.getBoundingClientRect().height;window.scrollBy({left:0,top:s*2,behavior:"smooth"})}}catch{n.error({title:"Error",message:"Sorry, there are no images matching your search query. Please try again!"})}finally{L()}}
//# sourceMappingURL=index.js.map
