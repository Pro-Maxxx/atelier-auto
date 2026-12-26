'use strict';
const imageIndex=new Map();
let credits=[];
const cutouts=new Map();
const readyPhotos=Promise.all(['catalog.zip','contours.zip'].map(f=>fetch('./'+f).then(r=>r.arrayBuffer()))).then(([raw,packed])=>{
 const masks=fflate.unzipSync(new Uint8Array(packed)),meta=JSON.parse(fflate.strFromU8(masks['meta.json']));
 const files=fflate.unzipSync(new Uint8Array(raw));
 credits=JSON.parse(fflate.strFromU8(files['credits.json']));
 for(const info of credits){
 if(!info.file)continue;
 const src=URL.createObjectURL(new Blob([files[info.file]],{type:info.file.endsWith('.png')?'image/png':'image/jpeg'}));
 imageIndex.set(info.model,src);
 if(meta[info.file])cutouts.set(info.model,{shape:meta[info.file],url:URL.createObjectURL(new Blob([masks[info.file]],{type:'image/png'}))})
 }
}).catch(()=>{});
function logoStrip(){
 return '<div class="strip">'+Object.entries(logos).map(([b,f])=>'<img alt="'+b+'" src="logos/'+f+'">').join('')+'</div>'
}
function modelButton(){
 const select=$('#model'),btn=$('#visual');
 const chosen=select.value;
 btn.hidden=select.hidden;
 btn.innerHTML='<span class="grow">'+esc(chosen==='other'?'Autre modèle':chosen||'Choisir un modèle')+'</span>'+icon('next');
 readyPhotos.then(()=>{if(imageIndex.has(chosen)&&select.value===chosen&&!btn.querySelector('img'))btn.insertAdjacentHTML('afterbegin',modelPhoto(chosen));});
 btn.onclick=()=>{
 const b=$('input[name=brand]:checked').value;
 modal.innerHTML='<div class="bar"><img class="brandHead" alt="" src="logos/'+logos[b]+'"><h2 class="grow">'+esc(b)+'</h2><button id="dismiss">Fermer</button></div><input id="findModel" type="search" placeholder="Rechercher un modèle…" aria-label="Rechercher un modèle"><div id="gallery"></div>';
 const grid=$('#gallery'),field=$('#findModel');
 function draw(){
 grid.replaceChildren();
 for(const opt of Array.from(select.options).slice(1)){
 if(opt.value!=='other'&&!key(opt.text).includes(key(field.value)))continue;
 const el=document.createElement('button');
 el.innerHTML=modelPhoto(opt.value)+'<span>'+esc(opt.text)+'</span>';
 el.setAttribute('aria-pressed',String(opt.value===chosen));
 el.onclick=()=>{select.value=opt.value;select.dispatchEvent(new Event('change'));dirty=true;modal.close();if(opt.value==='other')$('#custom').focus()};
 grid.append(el)
 }
 }
 field.oninput=draw;$('#dismiss').onclick=()=>modal.close();draw();readyPhotos.then(draw);modal.showModal();grid.scrollTop=0
 }
}
async function creditPage(){
 await readyPhotos;
 const links=[...shows.filter(x=>x.page).map(x=>({model:"Audi "+x.name,page:x.page,author:"Audi MediaCenter",license:"© Audi AG"})),...credits].map(c=>'<p><b>'+esc(c.model)+'</b><br><a href="'+esc(c.page)+'" rel="noreferrer" target="_blank">'+esc(c.author)+'</a> · '+(c.link?'<a rel="noreferrer" target="_blank" href="'+esc(c.link)+'">'+esc(c.license)+'</a>':esc(c.license))+'</p>');
 show('<h2>Crédits photos</h2><p>Visuels des constructeurs, de la presse automobile, des archives de catalogues et de Wikimedia Commons. Modèles et finitions présentés à titre indicatif.</p><p>Logos des marques · <a target="_blank" rel="noreferrer" href="https://www.volkswagen-group.com/en/brands-and-brand-groups-15811">Volkswagen Group</a>. Icône de diagnostic indépendante.</p><div class="creditList">'+links.join('')+'</div>')
}
const shows=[
 {
  "name": "Q9 SUV",
  "file": "show/54.jpg",
  "page": "https://www.audi-mediacenter.com/en/search?category=image&query=Audi+Q9%20SUV",
  "concept": false
 },
 {
  "name": "A3 Sportback",
  "file": "show/4.jpg",
  "page": "https://www.audi-mediacenter.com/en/search?category=image&query=Audi+A3%20Sportback",
  "concept": false
 },
 {
  "name": "Concept C",
  "file": "conceptc.jpg",
  "concept": true
 },
 {
  "name": "RS 5 Avant",
  "file": "show/67.jpg",
  "page": "https://www.audi-mediacenter.com/en/search?category=image&query=Audi+RS%205%20Avant",
  "concept": false
 },
 {
  "name": "Q7 SUV",
  "file": "show/48.jpg",
  "page": "https://www.audi-mediacenter.com/en/search?category=image&query=Audi+Q7%20SUV",
  "concept": false
 },
 {
  "name": "E7X",
  "file": "show/29.jpg",
  "page": "https://www.audi-mediacenter.com/en/search?category=image&query=Audi+E7X",
  "concept": false
 },
 {
  "name": "RS 3 Sportback",
  "file": "show/60.jpg",
  "page": "https://www.audi-mediacenter.com/en/search?category=image&query=Audi+RS%203%20competition%20limited",
  "concept": false
 },
 {
  "name": "A6 Avant e-tron",
  "file": "show/13.jpg",
  "page": "https://www.audi-mediacenter.com/en/search?category=image&query=Audi+A6%20Avant%20e-tron",
  "concept": false
 },
 {
  "name": "activesphere",
  "file": "activesphere.jpg",
  "concept": true
 },
 {
  "name": "skysphere",
  "file": "show/94.jpg",
  "page": "https://www.audi-mediacenter.com/en/search?category=image&query=Audi+skysphere",
  "concept": true
 },
 {
  "name": "SQ6 e-tron",
  "file": "show/84.jpg",
  "page": "https://www.audi-mediacenter.com/en/search?category=image&query=Audi+SQ6%20e-tron",
  "concept": false
 },
 {
  "name": "E5 Sportback",
  "file": "show/25.jpg",
  "page": "https://www.audi-mediacenter.com/en/search?category=image&query=Audi+E5%20Sportback",
  "concept": false
 },
 {
  "name": "A3 allstreet",
  "file": "show/8.jpg",
  "page": "https://www.audi-mediacenter.com/en/search?category=image&query=Audi+A3%20allstreet",
  "concept": false
 },
 {
  "name": "RS 5 Berline",
  "file": "show/71.jpg",
  "page": "https://www.audi-mediacenter.com/en/search?category=image&query=Audi+RS%205%20Sedan",
  "concept": false
 },
 {
  "name": "urbansphere",
  "file": "show/98.jpg",
  "page": "https://www.audi-mediacenter.com/en/search?category=image&query=Audi+urbansphere",
  "concept": true
 },
 {
  "name": "RS e-tron GT",
  "file": "show/77.jpg",
  "page": "https://www.audi-mediacenter.com/en/search?category=image&query=Audi+RS%20e-tron%20GT",
  "concept": false
 },
 {
  "name": "Q3 Sportback",
  "file": "show/35.jpg",
  "page": "https://www.audi-mediacenter.com/en/search?category=image&query=Audi+Q3%20Sportback",
  "concept": false
 },
 {
  "name": "grandsphere",
  "file": "grandsphere.jpg",
  "concept": true
 },
 {
  "name": "S5 Avant",
  "file": "show/80.jpg",
  "page": "https://www.audi-mediacenter.com/en/search?category=image&query=Audi+S5%20Avant",
  "concept": false
 },
 {
  "name": "Q6 Sportback e-tron",
  "file": "show/46.jpg",
  "page": "https://www.audi-mediacenter.com/en/search?category=image&query=Audi+Q6%20Sportback%20e-tron",
  "concept": false
 },
 {
  "name": "RS Q8 performance",
  "file": "show/72.jpg",
  "page": "https://www.audi-mediacenter.com/en/search?category=image&query=Audi+RS%20Q8%20performance",
  "concept": false
 },
 {
  "name": "E7X",
  "file": "show/31.jpg",
  "page": "https://www.audi-mediacenter.com/en/search?category=image&query=Audi+E7X",
  "concept": false
 },
 {
  "name": "Q9 SUV",
  "file": "show/52.jpg",
  "page": "https://www.audi-mediacenter.com/en/search?category=image&query=Audi+Q9%20SUV",
  "concept": false
 }
];
function showcase(){
 return '<div class="showcase"><div class="slides">'+shows.map(({name,file,concept},i)=>`<figure><img alt="Audi ${name}" src="${file}" ${i>1?'loading="lazy"':''}><figcaption><small><i></i>${concept?'Concept car':'Audi Sport'}</small><strong>Audi ${name}</strong></figcaption></figure>`).join('')+'</div><button id="autoplay"></button><span id="position">01 / '+shows.length+'</span><div class="progress"><div></div></div></div>'
}
let stopSlides=()=>{};
function slides(){
 const line=$('.slides'),btn=$('#autoplay'),progress=$('.progress div'),pos=$('#position');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let paused=reduced,index=0,timer;
 function start(){
  clearTimeout(timer);
  if(!line.isConnected||paused)return;
  timer=setTimeout(()=>{
   if(!line.isConnected)return;
   if(!document.hidden&&!modal.open&&!line.matches(':active')){
    const next=(index+1)%shows.length;
    line.scrollTo({left:next*line.clientWidth,behavior:next&&!reduced?'smooth':'instant'})
   }
   start()
  },5200)
 }
 function update(){
  index=Math.max(0,Math.min(shows.length-1,Math.round(line.scrollLeft/line.clientWidth)));
  pos.textContent=String(index+1).padStart(2,'0')+' / '+shows.length;
  progress.style.width=(index+1)*100/shows.length+'%'
 }
 function control(){
  btn.setAttribute('aria-label',paused?'Démarrer le diaporama':'Mettre en pause');
  btn.innerHTML=paused?'▶':'Ⅱ';start()
 }
 btn.onclick=()=>{paused=!paused;control()};
 line.onscroll=update;line.onpointerdown=()=>clearTimeout(timer);line.onpointerup=line.onpointercancel=line.onscrollend=start;
 stopSlides=()=>clearTimeout(timer);control();update()
}
function modelPhoto(model){
 const src=imageIndex.get(model);
 if(!src)return '';
 const mask=cutouts.get(model);
 if(!mask)return '<img loading="lazy" alt="" src="'+src+'">';
 const [ratio,cx,cy,w,h]=mask.shape;
 const width=Math.min(.94/w,.63*ratio/h);
 return `<div class="silhouette"><img alt="" loading="lazy" src="${src}" style="width:${width*100}%;aspect-ratio:${ratio};transform:translate(${-cx*100}%,${-cy*100}%);mask-image:url(${mask.url});-webkit-mask-image:url(${mask.url})"></div>`
}
