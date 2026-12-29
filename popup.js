/* Offer popup. Owner: Muhammad
   Opens once per visit, 12 seconds after the site is opened.
   It reads the offers from the #offers section in index.html, so change them there and the popup follows.
   No #offers section on the page = no popup. */
(()=>{
const WAIT=12000,KEY='shoffer';
const sec=document.getElementById('offers');if(!sec||typeof HTMLDialogElement==='undefined')return;
try{if(sessionStorage.getItem(KEY))return}catch(e){}
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,txt=(r,s)=>(r.querySelector(s)?.textContent||'').trim();
const css=document.createElement('link');css.rel='stylesheet';css.href='popup.css';document.head.append(css);
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!==undefined)n.textContent=x;return n};
function build(){
 const list=[...sec.querySelectorAll('.of')].map(o=>[txt(o,'b'),txt(o,'span')]).filter(o=>o[0]);if(!list.length)return null;
 const best=Math.max(0,...list.map(o=>+(o[0].match(/(\d+)\s*%/)||[])[1]||0));
 const d=el('dialog','ofp');d.setAttribute('aria-labelledby','ofpt');
 const box=el('div','ofpin'),x=el('button','ofpx');x.type='button';x.setAttribute('aria-label','Close');x.innerHTML='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>';
 const gem=el('div','ofpgem');gem.innerHTML='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M18 14h28l10 14-24 26L8 28z"/><path d="M8 28h48M18 14l6 14 8 26 8-26 6-14M24 28l8-14 8 14"/></svg><i></i><i></i><i></i>';
 const h=el('h2');h.id='ofpt';if(best){h.append('Save up to ');const n=el('b',0,best+'%');n.dataset.n=best;h.append(n)}else h.textContent='Offers for you';
 const ul=el('ul');list.forEach((o,i)=>{const li=el('li');li.style.setProperty('--i',i);li.append(el('b',0,o[0]),el('span',0,o[1]));ul.append(li)});
 box.append(x,gem,h,ul);
 const cp=sec.querySelector('.coupon'),code=cp&&txt(cp,'code');
 if(code){const c=el('div','ofpc'),l=el('div');l.append(el('span',0,txt(cp,'div>span')),el('code',0,code));const b=el('button','cpy','Copy code');b.type='button';b.dataset.code=code;c.append(l,b);box.append(c)}
 const go=el('button','btn','Shop the offer'),no=el('button','btn ghost','Continue browsing');go.type=no.type='button';const row=el('div','ofpb');row.append(go,no);box.append(row);
 d.append(box);document.body.append(d);
 let shut=false;const close=then=>{if(shut)return;shut=true;const end=()=>{d.close();d.remove();then&&then()};if(calm)return end();d.classList.add('bye');setTimeout(end,240)};
 x.onclick=no.onclick=()=>close();d.addEventListener('cancel',e=>{e.preventDefault();close()});d.addEventListener('click',e=>{if(e.target===d)close()});
 go.onclick=()=>close(()=>{if(document.querySelector('.pp.on'))location.hash='collection';document.getElementById('collection').scrollIntoView({behavior:calm?'auto':'smooth'})});
 const still=e=>{if(box.scrollHeight<=box.clientHeight+1||!box.contains(e.target))e.preventDefault()};d.addEventListener('wheel',still,{passive:false});d.addEventListener('touchmove',still,{passive:false});
 return d}
/* never interrupt someone who is typing, in the cart or in the menu: wait until they are done */
const busy=()=>/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||'')||document.querySelector('.drawer.on,.menu.on')||document.hidden;
function open(){if(busy())return setTimeout(open,1500);const d=build();if(!d)return;try{sessionStorage.setItem(KEY,'1')}catch(e){}
 d.showModal();d.querySelector('.ofpx').blur();
 const n=d.querySelector('h2 b');if(n&&!calm){const to=+n.dataset.n,t0=performance.now()+250;(function f(t){const k=Math.max(0,Math.min(1,(t-t0)/900));n.textContent=Math.round(to*(1-Math.pow(1-k,3)))+'%';if(k<1)requestAnimationFrame(f)})(t0-250)}}
setTimeout(open,WAIT);
})();
