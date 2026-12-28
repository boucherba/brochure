"use strict";
const $=id=>document.getElementById(id), gallery=$("gallery"),viewer=$("viewer");
let brochures=[],visible=[],current=0,toastTimer, favOnly=false;
let favorites=new Set();try{favorites=new Set(JSON.parse(localStorage.getItem("brochure-favorites")||"[]"))}catch{}
const normalize=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const urlFor=i=>new URL(i.path.split("/").map(encodeURIComponent).join("/"),document.baseURI).href;
const key=i=>i.path;
const size=n=>n>=1048576?(n/1048576).toFixed(1)+" Mo":Math.max(1,Math.round(n/1024))+" Ko";
function el(tag,cls,txt){let e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e}
function toast(s){$("toast").textContent=s;$("toast").classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").classList.remove("show"),4200)}
function button(text,cls,action,label){let b=el("button",cls,text);b.type="button";b.onclick=action;if(label){b.title=label;b.setAttribute("aria-label",label)}return b}
function persistFav(){try{localStorage.setItem("brochure-favorites",JSON.stringify([...favorites]))}catch{}}
function toggleFav(i){let k=key(i);favorites.has(k)?favorites.delete(k):favorites.add(k);persistFav();render()}
async function copy(i){let url=urlFor(i);try{await navigator.clipboard.writeText(url);toast("Lien PDF copié !")}catch{prompt("Copie ce lien PDF :",url)}}
function render(){
 let all=brochures, q=normalize($("search").value.trim()), sort=$("sort").value;
 visible=all.filter(i=>normalize(i.name).includes(q)&&(!favOnly||favorites.has(key(i))));
 visible.sort((a,b)=>sort==="size"?b.size-a.size:a.name.localeCompare(b.name,"fr",{numeric:true,sensitivity:"base"})*(sort==="za"?-1:1));
 $("count").textContent=visible.length+" brochure"+(visible.length===1?"":"s")+(visible.length===all.length?"":" sur "+all.length);
 $("exampleNote").hidden=!visible.some(i=>i.example);$("empty").hidden=!!visible.length;$("empty-title").textContent=all.length?"Aucun résultat":"La bibliothèque est vide";$("empty-text").textContent=all.length?"Modifie la recherche ou désactive le filtre des favoris.":"Les brochures du dépôt GitHub apparaîtront ici après leur publication.";gallery.replaceChildren();
 visible.forEach((i,index)=>{
 let card=el("article","card"), p=button("","preview",()=>openViewer(index),"Consulter "+i.name);
 if(i.cover){let im=el("img");im.src=i.cover;im.alt="Première page : "+i.name;im.loading="lazy";p.append(im)}else{let c=el("div","pdf-cover");c.append(el("b","","PDF"),el("span","",i.name));p.append(c)}
 p.append(el("span","pdf-tag","PDF"));
 let f=favorites.has(key(i)),star=button(f?"★":"☆","star"+(f?" active":""),()=>toggleFav(i),f?"Retirer des favoris":"Ajouter aux favoris");star.setAttribute("aria-pressed",String(f));
 let body=el("div","card-body"), name=el("span","name",i.name),meta=el("div","meta");
 name.title=i.filename;meta.append(el("span","",i.example?"Exemple fictif":"Document PDF"),el("span","",(i.pages?i.pages+" p. · ":"")+size(i.size)));
 let actions=el("div","actions"), view=button("Consulter","primary",()=>openViewer(index)), dl=el("a","icon","↓");dl.href=urlFor(i);dl.download=i.filename;dl.title="Télécharger le PDF";dl.setAttribute("aria-label","Télécharger "+i.name);
 let other=button("⧉","icon",()=>copy(i),"Copier le lien PDF");actions.append(view,dl,other);body.append(name,meta,actions);card.append(p,star,body);gallery.append(card);
 })
}
function updateViewer(){let i=visible[current];if(!i)return;$("viewer-name").textContent=i.name;$("viewer-meta").textContent=(i.pages?i.pages+" p. · ":"")+size(i.size)+(i.example?" · Exemple fictif":"");$("preview").src=urlFor(i);$("open").href=urlFor(i);$("download").href=urlFor(i);$("download").download=i.filename;$("prev").disabled=current===0;$("next").disabled=current===visible.length-1}
function openViewer(index){current=index;updateViewer();viewer.showModal()}
$("close").onclick=()=>viewer.close();viewer.addEventListener("close",()=>{$("preview").src="about:blank"});viewer.onclick=e=>{if(e.target===viewer)viewer.close()};$("prev").onclick=()=>{if(current>0){current--;updateViewer()}};$("next").onclick=()=>{if(current<visible.length-1){current++;updateViewer()}};$("copy").onclick=()=>copy(visible[current]);
$("search").oninput=render;$("sort").onchange=render;$("fav").onclick=()=>{favOnly=!favOnly;$("fav").setAttribute("aria-pressed",String(favOnly));$("fav").textContent=favOnly?"★ Favoris":"☆ Favoris";render()};
(async()=>{try{let r=await fetch("brochures.json",{cache:"no-cache"});if(!r.ok)throw Error(r.status);let data=await r.json();brochures=data.items;render()}catch{$("count").textContent="Catalogue indisponible";$("empty-title").textContent="Impossible de charger les brochures";$("empty-text").textContent="Vérifie que la publication GitHub Pages est terminée, puis actualise la page.";$("empty").hidden=false}})();
