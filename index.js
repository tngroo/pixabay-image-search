import{a as w,S as q,i as l}from"./assets/vendor-Dx0MPrJo.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))a(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const n of r.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&a(n)}).observe(document,{childList:!0,subtree:!0});function s(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(e){if(e.ep)return;e.ep=!0;const r=s(e);fetch(e.href,r)}})();const P="56848306-65d97f1df0ff327414a7d8037";async function f(o,t=1){const{data:s}=await w("https://pixabay.com/api/",{params:{key:P,q:o,image_type:"photo",orientation:"horizontal",safesearch:!0,page:t,per_page:150}});return s}const h=document.querySelector(".gallery"),y=document.querySelector(".loader"),m=document.querySelector(".js-btn"),$=new q(".gallery-link",{captionsData:"alt",captionDelay:250,captionPosition:"bottom"});function p(o){const t=o.map(({largeImageURL:s,webformatURL:a,tags:e,likes:r,views:n,comments:v,downloads:S})=>`
<li class="gallery-item">
<a class="gallery-link" href=${s}>
<img 
class="gallery-image"
src="${a}"
data-source="${s}"
alt="${e}"/>
</a>
<div class="info-box">
<p class="info">Likes: ${r}</p>
<p class="info">Views: ${n}</p>
<p class="info">Comments: ${v}</p>
<p class="info">Downloads: ${S}</p>
</div>
</li>`).join("");h.insertAdjacentHTML("beforeend",t),$.refresh()}function M(){h.innerHTML=""}function g(){y.classList.remove("hidden")}function L(){y.classList.add("hidden")}function b(){m.classList.remove("hidden")}function d(){m.classList.add("hidden")}const x=document.querySelector(".form"),O=document.querySelector('input[type="text"]'),B=document.querySelector(".js-btn");B.addEventListener("click",H);let u=1,c="",i=0;x.addEventListener("submit",E);function E(o){o.preventDefault(),c=O.value.trim().toLowerCase(),c&&(u=1,i=0,g(),d(),M(),f(c,u).then(t=>{t.hits.length>0?(p(t.hits),i=t.hits.length,i<t.totalHits?b():d()):l.info({message:"We're sorry, but you've reached the end of search results."})}).catch(t=>l.error({title:"Error",message:"Please try again!"})).finally(()=>L()))}async function H(){u+=1,d(),g();try{const o=await f(c,u);p(o.hits),i+=o.hits.length,i>=o.totalHits?(d(),l.info({message:"We're sorry, but you've reached the end of search results."})):b();const t=document.querySelector(".gallery-item");if(t){const s=t.getBoundingClientRect().height;window.scrollBy({left:0,top:s*5,behavior:"smooth"})}}catch{l.error({title:"Error",message:"Sorry, there are no images matching your search query. Please try again!"})}finally{L()}}
//# sourceMappingURL=index.js.map
