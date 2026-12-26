'use strict';
const imageIndex=new Map();
let credits=[];
const readyPhotos=fetch('./catalog.zip').then(r=>r.arrayBuffer()).then(raw=>{
 const files=fflate.unzipSync(new Uint8Array(raw));
 credits=JSON.parse(fflate.strFromU8(files['credits.json']));
 for(const info of credits){
 if(!info.file)continue;
 const src=URL.createObjectURL(new Blob([files[info.file]],{type:info.file.endsWith('.png')?'image/png':'image/jpeg'}));
 imageIndex.set(info.model,src)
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
 readyPhotos.then(()=>{if(imageIndex.has(chosen)&&select.value===chosen&&!btn.querySelector('img'))btn.insertAdjacentHTML('afterbegin','<img alt="" src="'+imageIndex.get(chosen)+'">')});
 btn.onclick=()=>{
 const b=$('input[name=brand]:checked').value;
 modal.innerHTML='<div class="bar"><img class="brandHead" alt="" src="logos/'+logos[b]+'"><h2 class="grow">'+esc(b)+'</h2><button id="dismiss">Fermer</button></div><input id="findModel" type="search" placeholder="Rechercher un modèle…" aria-label="Rechercher un modèle"><div id="gallery"></div>';
 const grid=$('#gallery'),field=$('#findModel');
 function draw(){
 grid.replaceChildren();
 for(const opt of Array.from(select.options).slice(1)){
 if(opt.value!=='other'&&!key(opt.text).includes(key(field.value)))continue;
 const el=document.createElement('button'),pic=imageIndex.get(opt.value);
 el.innerHTML=(pic?'<img loading="lazy" src="'+pic+'" alt="">':'')+'<span>'+esc(opt.text)+'</span>';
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
 const links=credits.map(c=>'<p><b>'+esc(c.model)+'</b><br><a href="'+esc(c.page)+'" rel="noreferrer" target="_blank">'+esc(c.author)+'</a> · '+(c.link?'<a rel="noreferrer" target="_blank" href="'+esc(c.link)+'">'+esc(c.license)+'</a>':esc(c.license))+'</p>');
 show('<h2>Crédits photos</h2><p>Visuels des constructeurs, de la presse automobile, des archives de catalogues et de Wikimedia Commons. Modèles et finitions présentés à titre indicatif.</p><p>Logos des marques · <a target="_blank" rel="noreferrer" href="https://www.volkswagen-group.com/en/brands-and-brand-groups-15811">Volkswagen Group</a>. Icône de diagnostic indépendante.</p><div class="creditList">'+links.join('')+'</div>')
}
const concepts=['Concept C','activesphere','grandsphere'];
function showcase(){
 return '<div class="showcase"><div class="slides">'+concepts.map((name,i)=>`<figure><img alt="Audi ${name}" src="${['conceptc','activesphere','grandsphere'][i]}.jpg"><figcaption><small><i></i> Audi Sport</small><strong>Audi ${name}</strong></figcaption></figure>`).join('')+'</div><div class="dots">'+concepts.map((c,i)=>`<button aria-label="Audi ${c}" aria-pressed="${i===0}"></button>`).join('')+'</div></div>'
}
function slides(){
 const line=$('.slides'),dots=[...document.querySelectorAll('.dots button')];
 line.onscroll=()=>{const active=Math.round(line.scrollLeft/line.clientWidth);dots.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)))};
 dots.forEach((b,i)=>b.onclick=()=>line.scrollTo({left:line.clientWidth*i,behavior:'smooth'}))
}

