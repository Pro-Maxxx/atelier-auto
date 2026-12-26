'use strict';
const catalog={
 Audi:'A1|A1 Sportback|A1 citycarver|A1 allstreet|A2|A3|A3 Sportback|A3 Berline|A3 Cabriolet|A3 allstreet|A3 Sportback e-tron|A4|A4 Avant|A4 allroad|A4 Cabriolet|A5|A5 Avant|A5 Sportback|A5 Coupé|A5 Cabriolet|A6|A6 Avant|A6 allroad|A6 Sportback e-tron|A6 Avant e-tron|A7 Sportback|A8|A8 L|Q2|Q3|Q3 Sportback|Q4 e-tron|Q4 Sportback e-tron|Q5|Q5 Sportback|Q6 e-tron|Q6 Sportback e-tron|Q7|Q8|Q8 e-tron|Q8 Sportback e-tron|Q9|e-tron|e-tron Sportback|e-tron GT|e-tron S|S1|S2|S3|S3 Sportback|S3 Berline|S4|S4 Avant|S5|S5 Avant|S5 Sportback|S6|S6 Avant|S6 Sportback e-tron|S6 Avant e-tron|S7|S8|SQ2|SQ5|SQ5 Sportback|SQ6 e-tron|SQ6 Sportback e-tron|SQ7|SQ8|SQ8 e-tron|S e-tron GT|RS2|RS3|RS3 Sportback|RS3 Berline|RS4|RS4 Avant|RS5|RS5 Avant|RS5 Sportback|RS6|RS6 Avant|RS7 Sportback|RS Q3|RS Q3 Sportback|RS Q8|RS e-tron GT|TT|TT Roadster|TTS|TT RS|R8|R8 Spyder|50|60|75|80|90|100|200|Cabriolet|Coupé|quattro|V8',
 Volkswagen:'Polo|Polo GTI|Golf|Golf GTI|Golf GTD|Golf GTE|Golf R|Golf SW|Golf Plus|Golf Sportsvan|Golf Alltrack|Golf Cabriolet|e-Golf|T-Cross|T-Roc|T-Roc Cabriolet|Taigo|Tiguan|Tiguan Allspace|Tayron|Touareg|Touran|Passat|Passat SW|Passat Alltrack|Passat CC|Arteon|Arteon Shooting Brake|ID. Polo|ID. Cross|ID.3|ID.3 Neo|ID.4|ID.5|ID.6|ID.7|ID.7 Tourer|ID. Buzz|ID. Buzz Cargo|ID. Tiguan|Caddy|Caddy Cargo|Caddy Maxi|California|Grand California|Caravelle|Multivan|Transporter|Crafter|e-Crafter|Amarok|Combi|LT|Sharan|up!|e-up!|Lupo|Fox|Bora|Jetta|Vento|Santana|Derby|Scirocco|Corrado|Eos|CC|Phaeton|Coccinelle|New Beetle|Karmann Ghia|Atlas|Taos|Virtus|Saveiro|CrossPolo|Iltis|Kübelwagen|Type 3|Type 4|XL1',
 SEAT:'Ibiza|Ibiza SC|Ibiza ST|Leon|Leon SC|Leon ST|Leon Sportstourer|Leon X-Perience|Arona|Ateca|Tarraco|Alhambra|Altea|Altea XL|Altea Freetrack|Toledo|Mii|Mii electric|Córdoba|Exeo|Exeo ST|Arosa|Inca|Marbella|Malaga|Ronda|Terra|Fura|Panda|Ritmo|600|800|850|1200 Sport|124|127|128|131|132|133|1400|1430|1500',
 'Škoda':'Fabia|Fabia Combi|Scala|Octavia|Octavia Combi|Octavia RS|Octavia Combi RS|Octavia Scout|Superb|Superb Combi|Kamiq|Karoq|Kodiaq|Kodiaq RS|Elroq|Elroq RS|Enyaq|Enyaq Coupé|Enyaq RS|Enyaq Coupé RS|Epiq|Peaq|Citigo|Citigo e iV|Rapid|Rapid Spaceback|Roomster|Yeti|Praktik|Felicia|Favorit|Forman|Pick-up|Kushaq|Kylaq|Slavia|Kodiaq GT|100|110|105|120|130|135|136|1000 MB|Estelle|Popular|Spartak',
 CUPRA:'Ateca|Born|Formentor|Leon|Leon Sportstourer|Raval|Tavascan|Terramar',
 'VW Utilitaires':'Caddy|Caddy Cargo|Caddy Maxi|ID. Buzz|ID. Buzz Cargo|Transporter|Caravelle|Multivan|California|Grand California|Crafter|e-Crafter|Amarok|LT|Combi',
 Porsche:'911|718 Boxster|718 Cayman|Boxster|Cayman|Cayenne|Cayenne Coupé|Macan|Panamera|Taycan|Taycan Cross Turismo|Taycan Sport Turismo|356|912|914|918 Spyder|924|928|944|959|968|Carrera GT',
 Bentley:'Bentayga|Continental GT|Continental GTC|Flying Spur|Mulsanne|Arnage|Azure|Brooklands|Batur|Bacalar|Turbo R',
 Lamborghini:'Urus|Revuelto|Temerario|Huracán|Aventador|Gallardo|Murciélago|Diablo|Countach|Miura|Espada|LM002|Sián|Reventón',
 Ducati:'Monster|Panigale V2|Panigale V4|Multistrada V2|Multistrada V4|Diavel|XDiavel|DesertX|Scrambler|Hypermotard|Streetfighter V2|Streetfighter V4|SuperSport|Multistrada|Hypermotard 698 Mono'
};
const logos={"Audi":"audi.png","Volkswagen":"volkswagen.png","SEAT":"seat.jpg","Škoda":"skoda.png","CUPRA":"cupra.jpg","VW Utilitaires":"volkswagen-commercial-vehicles.png","Porsche":"porsche.jpg","Bentley":"bentley.jpg","Lamborghini":"automobili-lamborghini.png","Ducati":"ducati.png"};
function vehiclePicker(value){
 const brand=Object.keys(catalog).find(b=>value===b||value.startsWith(b+' '))||(value?'Autre':'Audi');
 $('#brands').innerHTML=[...Object.keys(catalog),'Autre'].map(b=>`<label><input type="radio" name="brand" value="${b}" ${brand===b?'checked':''}><span>${logos[b]?'<img alt="" src="logos/'+logos[b]+'">':''}${b}</span></label>`).join('');
 function options(b,v=''){
 const values=catalog[b]?.split('|')||[];
 const custom=b==='Autre'||(v&&v!==b&&!values.some(m=>b+' '+m===v));
 $('#model').innerHTML='<option value="">Choisir un modèle</option>'+values.map(m=>`<option value="${b} ${m}">${m}</option>`).join('')+'<option value="other">Autre modèle…</option>';
 $('#model').hidden=b==='Autre';
 $('#model').value=custom?'other':v===b?'':v;
 $('#custom').hidden=!custom;$('#custom').value=custom&&v!=='Autre'?v:'';
 $('#model').onchange=()=>{$('#custom').hidden=$('#model').value!=='other';if(!$('#custom').value&&b!=='Autre')$('#custom').value=b+' ';modelButton()};modelButton()
 }
 options(brand,value.trim());
 $('#brands').onchange=e=>options(e.target.value)
}
function knownVehicle(event){
 const k=key(event.target.value),known=k&&records.find(r=>(event.target.id==='vin'?vehicleVin(r):key(r.plate))===k&&r.model!=='Véhicule');
 $('#known').textContent=known?'Véhicule du garage · '+known.model:'';
 if(known&&known.id!==draft.id&&!$("#model").value&&!$("#custom").value.trim())vehiclePicker(known.model)
}
function selectedModel(){return ($('#model').value==='other'?$('#custom').value.trim():$('#model').value)||$('input[name=brand]:checked').value.replace(/^Autre$/,'Véhicule')}
const defects=['Peinture abîmée','Rayure','Choc ou bosse','Vitrage','Intérieur','Problème électrique','Problème électronique','Autre anomalie'];
const today=()=>{const t=new Date();return new Date(+t-t.getTimezoneOffset()*60000).toISOString().slice(0,10)};
function roadForm(d){
 return `<section class="card"><h2>Réception</h2><label class="field" for="received">Date de réception *</label><input type="date" id="received" value="${esc(d.received||today())}"><label class="field" for="stage">Avancement</label><select id="stage">${['À contrôler','En cours','Anomalie à traiter','Terminée'].map(x=>'<option '+(x===d.stage?'selected':'')+'>'+x+'</option>').join('')}</select></section>
 <section class="card"><h2>Contrôles batterie</h2><div id="checks"></div><button class="secondary" id="addCheck">+ Ajouter un contrôle</button></section>
 <section class="card"><h2>Anomalies constatées</h2>${defects.map(x=>`<label class="check"><input type="checkbox" name="defect" value="${x}" ${d.defects?.includes(x)?'checked':''}>${x}</label>`).join('')}
 <label class="field" for="report">Emplacement, diagnostic et actions</label><textarea id="report" placeholder="Ex. rayure aile avant droite, signalée à la réception…">${esc(d.report)}</textarea></section>`
}
function addCheck(c={}){
 const row=document.createElement('div');row.className='battery';
 row.innerHTML=`<label class="field">Date du contrôle<input type="date" value="${esc(c.date||today())}"></label>
 <label class="field">Résultat<select>${['À vérifier','Conforme','À recharger','À remplacer','À recontrôler'].map(x=>'<option '+(c.result===x?'selected':'')+'>'+x+'</option>').join('')}</select></label>
 <label class="field">Mesures et observations<input type="text" placeholder="Tension, charge, rapport du logiciel…" value="${esc(c.detail)}"></label><button class="danger">Retirer ce contrôle</button>`;
 row.querySelector('button').onclick=()=>{if(confirm('Retirer ce contrôle ?')){row.remove();dirty=true}};
 $('#checks').append(row)
}
function roadData(){
 return {received:$('#received').value,stage:$('#stage').value,report:$('#report').value,
 defects:[...document.querySelectorAll('[name=defect]:checked')].map(e=>e.value),
 checks:[...document.querySelectorAll('.battery')].map(el=>({date:el.querySelector('input').value,result:el.querySelector('select').value,detail:el.querySelector('input[type=text]').value}))}
}
