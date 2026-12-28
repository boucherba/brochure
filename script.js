"use strict";
const $=id=>document.getElementById(id), gallery=$("gallery"),viewer=$("viewer");
let remote=[],local=[],visible=[],current=0,toastTimer, favOnly=false, db;
let favorites=new Set();try{favorites=new Set(JSON.parse(localStorage.getItem("brochure-favorites")||"[]"))}catch{}
const normalize=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const urlFor=i=>i.local?i.url:new URL(i.path.split("/").map(encodeURIComponent).join("/"),document.baseURI).href;
const key=i=>i.local?i.id:i.path;
const size=n=>n>=1048576?(n/1048576).toFixed(1)+" Mo":Math.max(1,Math.round(n/1024))+" Ko";
function el(tag,cls,txt){let e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e}
function toast(s){$("toast").textContent=s;$("toast").classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").classList.remove("show"),4200)}
function button(text,cls,action,label){let b=el("button",cls,text);b.type="button";b.onclick=action;if(label){b.title=label;b.setAttribute("aria-label",label)}return b}
function persistFav(){try{localStorage.setItem("brochure-favorites",JSON.stringify([...favorites]))}catch{}}
function toggleFav(i){let k=key(i);favorites.has(k)?favorites.delete(k):favorites.add(k);persistFav();render()}
async function copy(i){if(i.local){toast("Ce PDF est local : publie-le sur GitHub pour obtenir un lien partageable.");return}let url=urlFor(i);try{await navigator.clipboard.writeText(url);toast("Lien PDF copié !")}catch{prompt("Copie ce lien PDF :",url)}}
function options(){let old=$("folder").value;let all=[...new Set([...remote,...local].map(i=>i.folder))].sort((a,b)=>a.localeCompare(b,"fr"));$("folder").replaceChildren(new Option("Tous les dossiers",""),...all.map(x=>new Option(x,x)));if(all.includes(old))$("folder").value=old}
function render(){
 let all=[...remote,...local], q=normalize($("search").value.trim()), folder=$("folder").value, sort=$("sort").value;
 visible=all.filter(i=>(!folder||i.folder===folder)&&normalize(i.name+" "+i.folder).includes(q)&&(!favOnly||favorites.has(key(i))));
 visible.sort((a,b)=>sort==="size"?b.size-a.size:a.name.localeCompare(b.name,"fr",{numeric:true,sensitivity:"base"})*(sort==="za"?-1:1));
 $("count").textContent=visible.length+" brochure"+(visible.length===1?"":"s")+(visible.length===all.length?"":" sur "+all.length);
 $("exampleNote").hidden=!visible.some(i=>i.example);$("empty").hidden=!!visible.length;gallery.replaceChildren();
 visible.forEach((i,index)=>{
 let card=el("article","card"), p=button("","preview",()=>openViewer(index),"Consulter "+i.name);
 if(i.cover){let im=el("img");im.src=i.cover;im.alt="Première page : "+i.name;im.loading="lazy";p.append(im)}else{let c=el("div","local-cover");c.append(el("b","","PDF"),el("span","",i.name));p.append(c)}
 p.append(el("span","pdf-tag","PDF"));
 let f=favorites.has(key(i)),star=button(f?"★":"☆","star"+(f?" active":""),()=>toggleFav(i),f?"Retirer des favoris":"Ajouter aux favoris");star.setAttribute("aria-pressed",String(f));
 let body=el("div","card-body"), name=el("span","name",i.name),meta=el("div","meta");
 name.title=i.filename;meta.append(el("span","",i.folder+(i.example?" · Exemple":"")),el("span","",(i.pages?i.pages+" p. · ":"")+size(i.size)));
 let actions=el("div","actions"), view=button("Consulter","primary",()=>openViewer(index)), dl=el("a","icon","↓");dl.href=urlFor(i);dl.download=i.filename;dl.title="Télécharger le PDF";dl.setAttribute("aria-label","Télécharger "+i.name);
 let other=i.local?button("×","icon",()=>remove(i),"Supprimer le PDF local"):button("⧉","icon",()=>copy(i),"Copier le lien PDF");actions.append(view,dl,other);body.append(name,meta,actions);card.append(p,star,body);gallery.append(card);
 })
}
function updateViewer(){let i=visible[current];if(!i)return;$("viewer-name").textContent=i.name;$("viewer-meta").textContent=i.folder+" · "+size(i.size)+(i.example?" · Exemple fictif":"");$("preview").src=urlFor(i);$("open").href=urlFor(i);$("download").href=urlFor(i);$("download").download=i.filename;$("copy").hidden=!!i.local;$("prev").disabled=current===0;$("next").disabled=current===visible.length-1}
function openViewer(index){current=index;updateViewer();viewer.showModal()}
$("close").onclick=()=>viewer.close();viewer.addEventListener("close",()=>{$("preview").src="about:blank"});viewer.onclick=e=>{if(e.target===viewer)viewer.close()};$("prev").onclick=()=>{if(current>0){current--;updateViewer()}};$("next").onclick=()=>{if(current<visible.length-1){current++;updateViewer()}};$("copy").onclick=()=>copy(visible[current]);
$("search").oninput=render;$("folder").onchange=render;$("sort").onchange=render;$("fav").onclick=()=>{favOnly=!favOnly;$("fav").setAttribute("aria-pressed",String(favOnly));$("fav").textContent=favOnly?"★ Favoris":"☆ Favoris";render()};
function openDB(){return new Promise((resolve,reject)=>{let r=indexedDB.open("mes-brochures",1);r.onupgradeneeded=()=>r.result.createObjectStore("pdfs",{keyPath:"id"});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
function tx(mode,fn){return new Promise((resolve,reject)=>{let t=db.transaction("pdfs",mode),r=fn(t.objectStore("pdfs"));t.oncomplete=()=>resolve(r.result);t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error)})}
function hydrate(i){return {...i,local:true,url:URL.createObjectURL(i.blob)}}
async function add(files){let n=0, invalid=0, sessionOnly=0;for(let f of files){if(!/\.pdf$/i.test(f.name)){invalid++;continue}let signature=await f.slice(0,1024).text();if(!signature.includes("%PDF-")){invalid++;continue}let item={id:crypto.randomUUID(),filename:f.name,name:f.name.replace(/\.pdf$/i,""),folder:"Imports locaux",size:f.size,blob:f};if(db){try{await tx("readwrite",s=>s.put(item))}catch{sessionOnly++}}else sessionOnly++;local.push(hydrate(item));n++}options();$("folder").value="";$("search").value="";favOnly=false;$("fav").setAttribute("aria-pressed","false");$("fav").textContent="☆ Favoris";render();toast((n?n+" PDF ajouté(s). ":"")+(invalid?invalid+" fichier(s) non PDF ignoré(s). ":"")+(sessionOnly?"Certains imports seront perdus au rechargement.":""))}
async function remove(i){if(!confirm("Supprimer cette brochure importée localement ?"))return;if(db){try{await tx("readwrite",s=>s.delete(i.id))}catch{toast("Suppression impossible.");return}}local=local.filter(x=>x.id!==i.id);URL.revokeObjectURL(i.url);favorites.delete(key(i));persistFav();options();render();toast("PDF local supprimé.")}
$("add").onclick=$("browse").onclick=()=>$("files").click();$("files").onchange=e=>{add([...e.target.files]);e.target.value=""};let drop=$("drop");drop.ondragover=e=>{e.preventDefault();drop.classList.add("drag")};drop.ondragleave=()=>drop.classList.remove("drag");drop.ondrop=e=>{e.preventDefault();drop.classList.remove("drag");add([...e.dataTransfer.files])};
(async()=>{try{db=await openDB();local=(await tx("readonly",s=>s.getAll())).map(hydrate)}catch{toast("Stockage local indisponible : les imports resteront temporaires.")}try{let r=await fetch("brochures.json",{cache:"no-cache"});if(!r.ok)throw Error(r.status);let data=await r.json();remote=data.items;if(data.repository){$("repo").href="https://github.com/"+data.repository;$("repo").hidden=false;$("demo").hidden=true}}catch{toast("Impossible de charger le catalogue du dépôt.")}options();render()})();
