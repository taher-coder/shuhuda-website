/* Product page logic. Owner: Muhammad. Uses globals from index.html: all, link, WA, reduce, openC */
/* product page */
const pp=document.getElementById('pp');
function showP(id){const p=all.find(x=>x.id===id);if(!p){pp.classList.remove('on');document.body.style.overflow='';return}
 const im=p.imgs&&p.imgs.length?p.imgs:[p.img];
 pp.innerHTML=`<button class="pback" id="pb">← Back</button><div class="gal" id="gal">${im.map(u=>`<div><img src="${u}" alt="${p.name}"></div>`).join('')}</div>${im.length>1?`<div class="pdots" id="pd">${im.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div>`:''}<div class="pbody"><span class="tg">${p.cat}</span><h1>${p.name}</h1><p>${p.note||''}</p><div class="spin"><i>◌</i><span>360° view coming soon for this piece</span></div><button class="btn add" data-id="${p.id}" style="width:100%;margin-bottom:10px">Add to cart</button><a class="btn ghost" href="${link(p)}" target="_blank" rel="noopener">Ask on WhatsApp</a></div>`;
 pp.scrollTop=0;pp.classList.add('on');document.body.style.overflow='hidden';
 document.getElementById('pb').onclick=()=>{history.length>1?history.back():(location.hash='')};
 const g=document.getElementById('gal');g.addEventListener('scroll',()=>{const i=Math.round(g.scrollLeft/g.offsetWidth);document.querySelectorAll('#pd i').forEach((x,k)=>x.classList.toggle('on',k===i))},{passive:true})}
function route(){const m=location.hash.match(/^#p-(.+)$/);showP(m?m[1]:null);if(typeof openC==='function')openC(location.hash==='#cart')}
addEventListener('hashchange',route);
document.addEventListener('click',e=>{if(e.target.closest('.ask,.add'))return;const c=e.target.closest('.card');if(!c)return;const id=c.dataset.id;if(id)location.hash='p-'+id});
if(typeof all!=='undefined'&&all.length)route();
