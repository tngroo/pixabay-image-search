import{a as w,S as q,i as c}from"./assets/vendor-Dx0MPrJo.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))i(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const n of r.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&i(n)}).observe(document,{childList:!0,subtree:!0});function s(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(e){if(e.ep)return;e.ep=!0;const r=s(e);fetch(e.href,r)}})();const P="56848306-65d97f1df0ff327414a7d8037";async function f(o,t=1){const{data:s}=await w("https://pixabay.com/api/",{params:{key:P,q:o,image_type:"photo",orientation:"horizontal",safesearch:!0,page:t,per_page:150}});return s}const y=document.querySelector(".gallery"),h=document.querySelector(".loader"),m=document.querySelector(".js-btn"),$=new q(".gallery-link",{captionsData:"alt",captionDelay:250,captionPosition:"bottom"});function p(o){const t=o.map(({largeImageURL:s,webformatURL:i,tags:e,likes:r,views:n,comments:v,downloads:S})=>`
<li class="gallery-item">
<a class="gallery-link" href=${s}>
<img 
class="gallery-image"
src="${i}"
data-source="${s}"
alt="${e}"/>
</a>
<div class="info-box">
<p class="info">Likes: ${r}</p>
<p class="info">Views: ${n}</p>
<p class="info">Comments: ${v}</p>
<p class="info">Downloads: ${S}</p>
</div>
</li>`).join("");y.insertAdjacentHTML("beforeend",t),$.refresh()}function M(){y.innerHTML=""}function g(){h.classList.remove("hidden")}function L(){h.classList.add("hidden")}function b(){m.classList.remove("hidden")}function d(){m.classList.add("hidden")}const x=document.querySelector(".form"),O=document.querySelector('input[type="text"]'),B=document.querySelector(".js-btn");B.addEventListener("click",j);let l=1,a="",u=0;x.addEventListener("submit",E);function E(o){o.preventDefault(),a=O.value.trim().toLowerCase(),a&&(l=1,u=0,g(),d(),M(),f(a,l).then(t=>{t.hits.length>0?(p(t.hits),b()):c.info({message:"We're sorry, but you've reached the end of search results."})}).catch(t=>c.error({title:"Error",message:"Please try again!"})).finally(()=>L()))}async function j(){l+=1,d(),g();try{const o=await f(a,l);p(o.hits),u+=o.hits.length,u>=o.totalHits?(d(),c.info({message:"We're sorry, but you've reached the end of search results."})):b();const t=document.querySelector(".gallery-item");if(t){const s=t.getBoundingClientRect().height;window.scrollBy({left:0,top:s*5,behavior:"smooth"})}}catch{c.error({title:"Error",message:"Sorry, there are no images matching your search query. Please try again!"})}finally{L()}}
//# sourceMappingURL=index.js.map
