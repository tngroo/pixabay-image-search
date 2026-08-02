import{a as q,S as w,i}from"./assets/vendor-Dx0MPrJo.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))c(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const n of r.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&c(n)}).observe(document,{childList:!0,subtree:!0});function s(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function c(e){if(e.ep)return;e.ep=!0;const r=s(e);fetch(e.href,r)}})();const P="56848306-65d97f1df0ff327414a7d8037";async function f(o,t=1){const{data:s}=await q("https://pixabay.com/api/",{params:{key:P,q:o,image_type:"photo",orientation:"horizontal",safesearch:!0,page:t,per_page:15}});return s}const h=document.querySelector(".gallery"),y=document.querySelector(".loader"),m=document.querySelector(".js-btn"),$=new w(".gallery-link",{captionsData:"alt",captionDelay:250,captionPosition:"bottom"});function p(o){const t=o.map(({largeImageURL:s,webformatURL:c,tags:e,likes:r,views:n,comments:v,downloads:S})=>`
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
<p class="info">Views: ${n}</p>
<p class="info">Comments: ${v}</p>
<p class="info">Downloads: ${S}</p>
</div>
</li>`).join("");h.insertAdjacentHTML("beforeend",t),$.refresh()}function M(){h.innerHTML=""}function g(){y.classList.remove("hidden")}function L(){y.classList.add("hidden")}function b(){m.classList.remove("hidden")}function u(){m.classList.add("hidden")}const x=document.querySelector(".form"),E=document.querySelector('input[type="text"]'),O=document.querySelector(".js-btn");O.addEventListener("click",H);let d=1,l="",a=0;x.addEventListener("submit",B);function B(o){o.preventDefault(),l=E.value.trim().toLowerCase(),l&&(d=1,a=0,g(),u(),M(),f(l,d).then(t=>{t.hits.length>0?(p(t.hits),a=t.hits.length,a<t.totalHits?b():(u(),i.info({message:"We're sorry, but you've reached the end of search results."}))):i.error({title:"Error",message:"Sorry, there are no images matching your search query. Please try again!"})}).catch(t=>i.error({title:"Error",message:"Please try again!"})).finally(()=>L()))}async function H(){d+=1,u(),g();try{const o=await f(l,d);p(o.hits),a+=o.hits.length,a>=o.totalHits?(u(),i.info({message:"We're sorry, but you've reached the end of search results."})):b();const t=document.querySelector(".gallery-item");if(t){const s=t.getBoundingClientRect().height;window.scrollBy({left:0,top:s*5,behavior:"smooth"})}}catch{i.error({title:"Error",message:"Sorry, there are no images matching your search query. Please try again!"})}finally{L()}}
//# sourceMappingURL=index.js.map
