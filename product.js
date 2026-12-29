/* The collection section and the product page. Owner: Muhammad
   Works from this file and product.css only. index.html is not touched.
   Uses globals from index.html: all, cat, shown, grid, chips, more, cnt, link, WA, reduce, openC, cart, save, paint, say, and the #pcart button

   Extra fields a product can have in products.json (all optional):
     imgs   1 to 4 photos, best at 4:5 (960 x 1200)
     tone   "Gold", "Silver", "Two-tone" ... shows the colour filter
     facts  [["Stones","Rose-pink hearts"], ...] extra rows in the details list
     spots  [[x, y, "Pear stone"], ...] tap points on the first photo, x and y in percent
     price  12 (in KD) and size "Adjustable" ... shown in the details when filled in
     spin   ["img/spin/p03-01.webp", ...] 360 photos in order: the 360 button appears by itself */
const pp=document.getElementById('pp');
const PX=(()=>{
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mem=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},keep=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const pics=p=>p.imgs&&p.imgs.length?p.imgs:[p.img],by=id=>all.find(p=>p.id===id),clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const I={heart:'<svg viewBox="0 0 24 24"><path d="M12 20s-7.500-4.600-7.500-10.200A4.300 4.300 0 0 1 12 7.200a4.300 4.300 0 0 1 7.500 2.600C19.500 15.400 12 20 12 20z"/></svg>',share:'<svg viewBox="0 0 24 24"><path d="M12 15V4M8 7.500 12 3.500l4 4M5 12v7h14v-7"/></svg>',back:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',find:'<svg viewBox="0 0 24 24"><circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500 21 21"/></svg>',light:'<svg viewBox="0 0 24 24"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M5.600 18.400l2.100-2.100M16.300 7.700l2.100-2.100"/><circle cx="12" cy="12" r="3"/></svg>',zoom:'<svg viewBox="0 0 24 24"><circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500 21 21M10.500 7.800v5.400M7.800 10.500h5.400"/></svg>',spin:'<svg viewBox="0 0 24 24"><path d="M20 12c0 2.200-3.600 4-8 4s-8-1.800-8-4 3.600-4 8-4c2.300 0 4.400.5 5.800 1.300M18.500 6v3.500H15"/></svg>',two:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="16" rx="1.500"/><rect x="13" y="4" width="7" height="16" rx="1.500"/></svg>',one:'<svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="16" rx="1.500"/></svg>'};
const TONE={Gold:'linear-gradient(135deg,#f6dc9a,#b98a35)',Silver:'linear-gradient(135deg,#fff,#969da8)','Two-tone':'linear-gradient(90deg,#e0b45c 50%,#d5dae1 50%)','Rose gold':'linear-gradient(135deg,#f7d0bd,#c07f60)'};
let saved=mem('shsaved',[]),recent=mem('shrecent',[]),q='',tone='',only=false,big=false;

/* ---- finds the bright stones in any photo, so every new product sparkles by itself */
const cache=new Map();
function stones(img,ar,n){const key=img.currentSrc+'|'+ar.toFixed(2)+n;if(cache.has(key))return cache.get(key);let out=[];
 try{const w=84,h=Math.round(w/ar),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true}),s=Math.max(w/img.naturalWidth,h/img.naturalHeight);
  x.drawImage(img,(w-img.naturalWidth*s)/2,(h-img.naturalHeight*s)/2,img.naturalWidth*s,img.naturalHeight*s);const d=x.getImageData(0,0,w,h).data,L=new Float32Array(w*h);for(let i=0;i<L.length;i++)L[i]=d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11;
  const all=[];for(let b=4;b<h-4;b++)for(let a=4;a<w-4;a++){const v=L[b*w+a];if(v<150)continue;let m=0;for(const[i,j]of[[-4,0],[4,0],[0,-4],[0,4],[-3,-3],[3,3],[3,-3],[-3,3]])m+=L[(b+j)*w+a+i];if(v-m/8>38)all.push([v-m/8,a,b])}
  all.sort((a,b)=>b[0]-a[0]);for(const[v,a,b]of all){if(out.length>=n)break;if(out.every(o=>Math.hypot(o[0]*w/100-a,o[1]*h/100-b)>5))out.push([a/w*100,b/h*100,v])}}catch(e){}
 cache.set(key,out);return out}
const ready=(img,f)=>{if(img.complete&&img.naturalWidth)f();else img.addEventListener('load',f,{once:true})};

/* ================= THE COLLECTION (home page) ================= */
const sec=document.getElementById('collection');
if(sec){sec.classList.add('px');
 const bar=document.createElement('div');bar.className='pxbar';bar.innerHTML=`<label class="pxfind">${I.find}<input type="search" placeholder="Search" aria-label="Search pieces" autocomplete="off"></label><div class="pxtones"></div><button type="button" class="pxic" data-act="saved" aria-pressed="false" aria-label="Saved pieces">${I.heart}</button><button type="button" class="pxic" data-act="view" aria-label="Bigger photos">${I.one}</button>`;
 sec.querySelector('.chipsw').before(bar);
 const rec=document.createElement('div');rec.className='pxrec';rec.hidden=true;grid.after(rec);
 bar.querySelector('input').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();render(true)});
 bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.tone!==undefined){tone=tone===b.dataset.tone?'':b.dataset.tone;render(true)}
  if(b.dataset.act==='saved'){only=!only;b.setAttribute('aria-pressed',only);render(true)}
  if(b.dataset.act==='view'){big=!big;b.innerHTML=big?I.two:I.one;b.setAttribute('aria-label',big?'Smaller photos':'Bigger photos');draw()}});
}
const nodes=new Map();
/* photos open like a curtain, then the piece nearest the middle of the screen wakes up */
const seen=new IntersectionObserver(es=>{let k=0;es.forEach(e=>{if(!e.isIntersecting)return;const c=e.target;c.style.setProperty('--k',k++);c.classList.add('in');seen.unobserve(c);
  const im=c.querySelector('.a'),ph=c.querySelector('.ph');if(!reduce)ready(im,()=>{const r=ph.getBoundingClientRect();if(!r.width)return;ph.insertAdjacentHTML('beforeend',stones(im,r.width/r.height,5).map((s,i)=>`<i class="tw" style="left:${s[0]}%;top:${s[1]}%;--t:${(i*1.300+Math.random()*2).toFixed(2)}s;--z:${(9+Math.min(s[2],120)/9).toFixed(0)}px"></i>`).join(''))})})},{threshold:.12});
const wake=new IntersectionObserver(es=>es.forEach(e=>{const c=e.target;c.classList.toggle('mid',e.isIntersecting);const b=c.querySelector('.b[data-src]');if(b&&e.isIntersecting){b.src=b.dataset.src;b.removeAttribute('data-src')}}),{rootMargin:'-38% 0px -38% 0px'});
function make(p){const im=pics(p),c=document.createElement('article');c.className='card pc';c.dataset.id=p.id;
 c.innerHTML=`<div class="ph"><span class="tag">${esc(p.cat)}</span><img class="a" src="${esc(im[0])}" alt="${esc(p.name)}" loading="lazy" decoding="async">${im[1]?`<img class="b" data-src="${esc(im[1])}" alt="">`:''}<span class="glow"></span></div><button type="button" class="pxsave" data-save="${esc(p.id)}" aria-label="Save ${esc(p.name)}">${I.heart}</button><div class="info"><h3><a href="#p-${encodeURIComponent(p.id)}">${esc(p.name)}</a></h3><p class="note">${esc(p.note||'')}</p><button class="ask add" data-id="${esc(p.id)}">Add to cart</button><a class="ask wa" href="${esc(link(p))}" target="_blank" rel="noopener">Ask on WhatsApp</a></div>`;
 seen.observe(c);wake.observe(c);nodes.set(p.id,c);return c}
const has=p=>(cat==='All'||p.cat===cat)&&(!tone||p.tone===tone)&&(!only||saved.includes(p.id))&&(!q||[p.name,p.cat,p.note,p.tone,p.id,...(p.facts||[]).flat()].join(' ').toLowerCase().includes(q));
function draw(){if(!sec||!all.length)return;const list=all.filter(has),show=list.slice(0,shown),was=new Map();
 const near=r=>r.bottom>-300&&r.top<innerHeight+300;
 for(const[k,c]of nodes)if(c.isConnected){const r=c.getBoundingClientRect();if(near(r))was.set(k,r)}
 /* one wide piece, then three pairs, and never a gap at the end */
 const wide=new Set();if(!big&&show.length>4)show.forEach((_,i)=>{if(i%7===0)wide.add(i)});if(!big){let n=0;show.forEach((_,i)=>{if(!wide.has(i))n++});if(n%2)wide.add(show.length-1);if(n%2&&(show.length-1)%7===0&&show.length>4)wide.add(show.length-2)}
 grid.classList.toggle('big',big);
 const els=show.map((p,i)=>{const c=nodes.get(p.id)||make(p);c.classList.toggle('wide',wide.has(i));c.classList.toggle('flip',wide.has(i)&&(i/7|0)%2===1);return c});
 if(els.length)grid.replaceChildren(...els);else grid.innerHTML=`<p class="empty">${only&&!saved.length?'Nothing saved yet. Tap the heart on a piece you love.':'No pieces match. Try another type, colour or word.'}</p>`;
 if(!reduce)els.forEach((c,i)=>{const o=was.get(c.dataset.id),r=c.getBoundingClientRect();if(!near(r))return;if(o){const x=o.left-r.left,y=o.top-r.top;if(Math.abs(x)+Math.abs(y)>2)c.animate([{transform:`translate(${x}px,${y}px)`},{transform:'none'}],{duration:650,easing:'cubic-bezier(.2,.7,.2,1)'})}else if(c.classList.contains('in'))c.animate([{opacity:0,transform:'scale(.92)'},{opacity:1,transform:'none'}],{duration:450,delay:Math.min(i,6)*40,easing:'ease-out',fill:'backwards'})});
 more.hidden=list.length<=shown;cnt.textContent=list.length?`Showing ${show.length} of ${list.length} pieces`:'';hearts();tools();recents()}
function tools(){const t=[...new Set(all.map(p=>p.tone).filter(Boolean))],box=sec.querySelector('.pxtones');
 if(box.childElementCount!==t.length)box.innerHTML=t.map(x=>`<button type="button" data-tone="${esc(x)}" aria-label="${esc(x)}" title="${esc(x)}"><i style="background:${TONE[x]||'var(--gold)'}"></i></button>`).join('');
 box.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tone===tone));
 chips.querySelectorAll('button:not(.px1)').forEach(b=>{b.classList.add('px1');const c=b.dataset.c,l=c==='All'?all:all.filter(p=>p.cat===c),f=l[0];b.innerHTML=(c!=='All'&&f?`<img src="${esc(pics(f)[0])}" alt="">`:'')+`<span>${esc(c)}</span><small>${l.length}</small>`})}
function hearts(){document.querySelectorAll('[data-save]').forEach(b=>b.setAttribute('aria-pressed',saved.includes(b.dataset.save)))}
function recents(){const box=sec.querySelector('.pxrec'),l=recent.map(by).filter(Boolean);box.hidden=l.length<2;box.innerHTML=l.length<2?'':`<h3>You looked at</h3><div class="pxrow">${l.map(p=>`<a href="#p-${encodeURIComponent(p.id)}"><img src="${esc(pics(p)[0])}" alt="" loading="lazy"><span>${esc(p.name)}</span></a>`).join('')}</div>`}
/* gentle depth: the photo inside each card moves slower than the card, and light follows the finger or mouse */
let tick=0;function drift(){tick=0;if(!sec||reduce)return;for(const c of nodes.values()){if(!c.isConnected)continue;const r=c.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)c.style.setProperty('--py',(((r.top+r.height/2)/innerHeight-.5)*-16).toFixed(1)+'px')}}
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(drift)},{passive:true});
grid.addEventListener('pointermove',e=>{const c=e.target.closest('.pc');if(!c)return;const h=c.querySelector('.ph').getBoundingClientRect(),x=(e.clientX-h.left)/h.width,y=(e.clientY-h.top)/h.height;c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');if(e.pointerType==='mouse'){c.style.setProperty('--ry',clamp(x-.5,-.5,.5)*10+'deg');c.style.setProperty('--rx',clamp(.5-y,-.5,.5)*8+'deg')}},{passive:true});

/* ---- small shared effects */
function burst(b){if(reduce)return;const r=b.getBoundingClientRect();for(let i=0;i<9;i++){const s=document.createElement('i');s.className='pxbit';s.style.left=r.left+r.width/2+'px';s.style.top=r.top+r.height/2+'px';document.body.append(s);const a=i/9*6.283,d=26+Math.random()*20;s.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*d}px),calc(-50% + ${Math.sin(a)*d}px)) scale(0) rotate(90deg)`,opacity:0}],{duration:650,easing:'cubic-bezier(.1,.7,.3,1)'}).onfinish=()=>s.remove()}}
function fly(img){const to=document.getElementById('pcart');if(reduce||!img||!to)return;const r=img.getBoundingClientRect(),d=to.getBoundingClientRect(),w=Math.min(r.width,150),h=w*1.25,x=r.left+(r.width-w)/2,y=clamp(r.top+(r.height-h)/2,60,innerHeight-h-60),g=document.createElement('img');g.className='pxfly';g.src=img.currentSrc||img.src;g.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px`;document.body.append(g);
 const dx=d.left+d.width/2-x-w/2,dy=Math.max(d.top,8)+d.height/2-y-h/2;g.animate([{transform:'none',opacity:1},{transform:`translate(${dx*.3}px,${dy*.25-30}px) scale(.7) rotate(-6deg)`,opacity:1,offset:.4},{transform:`translate(${dx}px,${dy}px) scale(.08) rotate(10deg)`,opacity:.4}],{duration:760,easing:'cubic-bezier(.5,0,.2,1)'}).onfinish=()=>g.remove()}
document.addEventListener('click',e=>{
 const s=e.target.closest('[data-save]');if(s){const id=s.dataset.save,on=!saved.includes(id);saved=on?[...saved,id]:saved.filter(x=>x!==id);keep('shsaved',saved);hearts();if(on)burst(s);if(only)draw()}});

/* ================= THE PRODUCT PAGE ================= */
let from=null,cur=null,stop=null;
document.addEventListener('click',e=>{const c=e.target.closest('.card');if(!c)return;const i=c.querySelector('.ph img');if(i)from={r:i.getBoundingClientRect(),src:i.currentSrc||i.src,t:Date.now()}},true);
const STAR=(()=>{const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');x.translate(48,48);const g=x.createRadialGradient(0,0,0,0,0,20);g.addColorStop(0,'#fff');g.addColorStop(.3,'rgba(255,232,170,.5)');g.addColorStop(1,'rgba(255,232,170,0)');x.fillStyle=g;x.fillRect(-48,-48,96,96);for(let k=0;k<2;k++){x.rotate(k*Math.PI/2);const l=x.createLinearGradient(-46,0,46,0);l.addColorStop(0,'rgba(255,232,170,0)');l.addColorStop(.5,'#fff');l.addColorStop(1,'rgba(255,232,170,0)');x.fillStyle=l;x.beginPath();x.moveTo(-46,0);x.quadraticCurveTo(0,-2.2,46,0);x.quadraticCurveTo(0,2.2,-46,0);x.fill()}return c})();
const ASK=['What is the price?','Is it available now?','Which sizes do you have?','Can you send me a video?'];
function page(p){const im=pics(p),same=all.filter(x=>x.cat===p.cat&&x.id!==p.id),look=all.filter(x=>x.cat!==p.cat).sort((a,b)=>(b.tone===p.tone)-(a.tone===p.tone)),pair=[...new Map(look.map(x=>[x.cat,x])).values()].concat(look).filter((x,i,a)=>a.indexOf(x)===i).slice(0,2),next=all[(all.indexOf(p)+1)%all.length];
 const rows=[['Type',p.cat],['Colour',p.tone],...(p.facts||[]),['Size',p.size],['Price',p.price?(isNaN(p.price)?p.price:p.price+' KD'):'Ask us on WhatsApp'],['Code',p.id.toUpperCase()]].filter(r=>r[1]);
 const ring=/ring/i.test(p.cat)&&!/ear/i.test(p.cat),wrist=/brace|bangle/i.test(p.cat);
 return`<div class="pxtop"><button class="pxic" id="pb" aria-label="Back">${I.back}</button><b class="pxname" aria-hidden="true">${esc(p.name)}</b><button type="button" class="pxic pxsave2" data-save="${esc(p.id)}" aria-label="Save this piece">${I.heart}</button><button type="button" class="pxic" id="pxshare" aria-label="Share">${I.share}</button><i class="pxslot"></i></div>
<div class="pxstage" id="pxstage"><div class="gal" id="gal">${im.map((u,i)=>`<div class="${i?'':'cur'}"><img src="${esc(u)}" alt="${esc(p.name)}${i?`, view ${i+1}`:''}" draggable="false"></div>`).join('')}</div><canvas id="pxfx" aria-hidden="true"></canvas><div class="pxdark" aria-hidden="true"></div>
${(p.spots||[]).map((s,i)=>`<button type="button" class="pxspot${s[0]>50?' l':''}" style="left:${+s[0]}%;top:${+s[1]}%;--n:${i}" aria-label="${esc(s[2])}"><i></i><span>${esc(s[2])}</span></button>`).join('')}${p.spin&&p.spin.length>3?`<div class="pxspin" hidden><img src="${esc(p.spin[0])}" alt="${esc(p.name)}, 360 view" draggable="false"></div>`:''}
<div class="pxtools">${p.spin&&p.spin.length>3?`<button type="button" data-mode="spin" aria-pressed="false">${I.spin}<span>360°</span></button>`:''}<button type="button" data-mode="light" aria-pressed="false">${I.light}<span>Light</span></button><button type="button" data-mode="zoom" aria-pressed="false">${I.zoom}<span>Zoom</span></button></div><p class="pxtip" aria-live="polite"></p></div>
${im.length>1?`<div class="pxthumbs" id="pd">${im.map((u,i)=>`<button type="button" class="${i?'':'on'}" aria-label="Photo ${i+1}"><img src="${esc(u)}" alt=""></button>`).join('')}</div>`:''}
<div class="pbody"><span class="tg">${esc(p.cat)}</span><h1>${p.name.split(' ').map((w,i)=>`<span class="w"><span style="--i:${i}">${esc(w)}</span></span>`).join(' ')}</h1><p class="pxnote">${esc(p.note||'')}</p>
<div class="pxbuy"><div class="qty"><button type="button" data-n="-1" aria-label="One less">−</button><span id="pxq">1</span><button type="button" data-n="1" aria-label="One more">+</button></div><button type="button" class="btn" id="pxadd">Add to cart</button></div>
<a class="btn ghost" id="pxwa" target="_blank" rel="noopener">Ask on WhatsApp</a>
<div class="pxask rvp"><p>Tap what you want to ask. We write the message for you.</p><div>${ASK.map(a=>`<button type="button" aria-pressed="false">${a}</button>`).join('')}</div></div>
<h2 class="rvp">The details</h2><dl class="pxdl">${rows.map((r,i)=>`<div class="rvp" style="--d:${i*.06}s"><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join('')}</dl></div>
${im.length>1?`<div class="pxclose"><div class="pxarch"><img src="${esc(im[im.length-1])}" alt="" loading="lazy"></div><h2>Look closer</h2></div>`:''}
<div class="pbody">${ring||wrist?`<div class="pxsize rvp"><h2>${ring?'Your ring size':'Your wrist size'}</h2><p>Wrap a string around your ${ring?'finger':'wrist'}, mark where it meets, then measure it with a ruler.</p><div class="pxring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="30"/><circle class="s" cx="60" cy="60" r="30" pathLength="100"/></svg><b id="pxmm"></b></div><input type="range" id="pxr" min="${ring?44:13}" max="${ring?68:21}" step="${ring?1:.5}" value="${ring?54:16}" aria-label="${ring?'Finger size in millimetres':'Wrist size in centimetres'}"><p id="pxus"></p><button type="button" class="ask" id="pxusesize">Add my size to the message</button></div>`:''}
${pair.length?`<div class="pxset rvp"><h2>Wear it together</h2><div class="pxpair"><figure><img src="${esc(im[0])}" alt="" loading="lazy"><figcaption>${esc(p.name)}</figcaption></figure>${pair.map(x=>`<button type="button" data-pick="${esc(x.id)}" aria-pressed="true"><img src="${esc(pics(x)[0])}" alt="" loading="lazy"><i></i><span>${esc(x.name)}</span></button>`).join('')}</div><button type="button" class="btn ghost" id="pxset"></button></div>`:''}
${same.length?`<h2 class="rvp">More ${esc(p.cat.toLowerCase())}</h2></div><div class="pxrow">${same.slice(0,8).map(x=>`<a href="#p-${encodeURIComponent(x.id)}"><img src="${esc(pics(x)[0])}" alt="" loading="lazy"><span>${esc(x.name)}</span></a>`).join('')}</div><div class="pbody">`:''}</div>
${next&&next!==p?`<a class="pxnext" href="#p-${encodeURIComponent(next.id)}"><img src="${esc(pics(next)[0])}" alt="" loading="lazy"><span><small>Next piece</small><b>${esc(next.name)}</b></span></a>`:''}
<div class="pxstick" id="pxstick"><img src="${esc(im[0])}" alt=""><span>${esc(p.name)}</span><button type="button" class="btn">Add to cart</button></div>`}

function wire(p){const $p=s=>pp.querySelector(s),$a=s=>[...pp.querySelectorAll(s)],im=pics(p),stage=$p('#pxstage'),gal=$p('#gal'),tip=$p('.pxtip');let n=1,asks=[],size='',mode='',at=0,off=[];
 const on=(t,e,f,o)=>{t.addEventListener(e,f,o);off.push(()=>t.removeEventListener(e,f,o))};
 $p('#pb').onclick=()=>{history.length>1?history.back():(location.hash='')};
 $p('#pxshare').onclick=async()=>{const u=location.href.split('#')[0]+'#p-'+p.id;try{if(navigator.share)await navigator.share({title:p.name,url:u});else{await navigator.clipboard.writeText(u);say('Link copied')}}catch(e){if(e.name!=='AbortError')say('Copy the link from the address bar')}};
 /* cart and WhatsApp */
 const put=(id,k)=>{cart[id]=(cart[id]||0)+k;save();paint()},pump=b=>{const c=document.getElementById('pcart');c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump');b.classList.add('done');const o=b.dataset.t||(b.dataset.t=b.textContent);b.textContent='Added ✓';clearTimeout(b._t);b._t=setTimeout(()=>{b.classList.remove('done');b.textContent=o;b.removeAttribute('data-t')},1300)};
 const buy=b=>{put(p.id,n);fly($p('.gal .cur img'));pump(b);say(`${n>1?n+' x ':''}${p.name} added · View cart`)};
 $p('#pxadd').onclick=e=>buy(e.currentTarget);$p('#pxstick .btn').onclick=e=>buy(e.currentTarget);
 $p('.pxbuy .qty').onclick=e=>{const b=e.target.closest('button');if(!b)return;n=clamp(n+ +b.dataset.n,1,20);const s=$p('#pxq');s.textContent=n;if(!reduce)s.animate([{transform:`translateY(${b.dataset.n>0?10:-10}px)`,opacity:0},{transform:'none',opacity:1}],{duration:260,easing:'ease-out'})};
 const msg=()=>{$p('#pxwa').href=asks.length||size?`https://wa.me/${WA}?text=`+encodeURIComponent(`Hi, I like the ${p.name} (${p.id.toUpperCase()}) on your website.${asks.length?'\n'+asks.map(a=>'- '+a).join('\n'):''}${size?'\nMy size: '+size:''}`):link(p)};msg();
 $p('.pxask').onclick=e=>{const b=e.target.closest('button');if(!b)return;const v=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',v);asks=$a('.pxask button[aria-pressed=true]').map(x=>x.textContent);msg()};
 const r=$p('#pxr');if(r){const ring=+r.max>30,up=()=>{const v=+r.value,k=(v-r.min)/(r.max-r.min);$p('#pxmm').textContent=ring?v+' mm':v+' cm';$a('.pxring circle').forEach(c=>c.setAttribute('r',(30+k*22).toFixed(1)));$p('.pxring .s').style.strokeDashoffset=100-k*100;r.style.setProperty('--v',k*100+'%');$p('#pxus').textContent=ring?`About EU ${v}, US ${(Math.round((v-36.5)/2.55*2)/2)}. We confirm the fit with you.`:'We confirm the fit with you.'};up();r.oninput=()=>{up();if(size){size=$p('#pxmm').textContent;msg()}};$p('#pxusesize').onclick=e=>{size=$p('#pxmm').textContent;msg();e.currentTarget.textContent='Added to your WhatsApp message ✓'}}
 const set=$p('#pxset');if(set){const picks=()=>$a('[data-pick][aria-pressed=true]').map(b=>b.dataset.pick),lab=()=>{const k=picks().length+1;set.textContent=k===1?'Add this piece':`Add all ${k} to cart`};lab();$p('.pxpair').onclick=e=>{const b=e.target.closest('[data-pick]');if(!b)return;b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');lab()};set.onclick=()=>{const l=[p.id,...picks()];l.forEach(id=>put(id,1));$a('.pxpair figure img,.pxpair [aria-pressed=true] img').forEach((i,k)=>setTimeout(()=>fly(i),k*130));pump(set);say(`${l.length} pieces added · View cart`)}}
 /* gallery */
 const slides=[...gal.children],th=$a('#pd button');const sync=()=>{const i=Math.round(gal.scrollLeft/gal.offsetWidth);if(i!==at){at=i;setMode('');slides.forEach((s,k)=>s.classList.toggle('cur',k===i));th.forEach((b,k)=>b.classList.toggle('on',k===i));stage.classList.toggle('alt',i>0);pts=null;look()}};
 on(gal,'scroll',()=>{if(!reduce)slides.forEach((s,k)=>s.firstChild.style.setProperty('--sx',clamp((gal.scrollLeft/gal.offsetWidth-k)*26,-26,26)+'%'));sync()},{passive:true});
 th.forEach((b,k)=>b.onclick=()=>gal.scrollTo({left:k*gal.offsetWidth,behavior:reduce?'auto':'smooth'}));
 $a('.pxspot').forEach(b=>b.onclick=()=>{const o=b.classList.contains('open');$a('.pxspot').forEach(x=>x.classList.remove('open'));b.classList.toggle('open',!o)});
 /* light, zoom and 360: one finger, three ways to look */
 let mx=50,my=45,px=50,py=50,drag=null,fr=0;const spin=$p('.pxspin');
 function setMode(m){mode=mode===m?'':m;stage.dataset.mode=mode;$a('.pxtools button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));$a('.pxspot').forEach(x=>x.classList.remove('open'));if(spin)spin.hidden=mode!=='spin';const i=slides[at].firstChild;i.style.setProperty('--zx','50%');i.style.setProperty('--zy','50%');px=py=50;tip.textContent={light:'Move your finger to light it up',zoom:'Drag to look around',spin:'Drag left or right to turn it'}[mode]||'';if(mode==='spin'&&!spin._l){spin._l=p.spin.map(u=>{const x=new Image();x.src=u;return x})}}
 $a('.pxtools button').forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
 on(stage,'pointerdown',e=>{if(!mode||e.target.closest('button'))return;drag={x:e.clientX,y:e.clientY,px,py,fr};try{stage.setPointerCapture(e.pointerId)}catch(_){ }move(e);tip.textContent=''});on(stage,'pointerup',()=>drag=null);on(stage,'pointercancel',()=>drag=null);
 function move(e){const b=stage.getBoundingClientRect();if(mode==='light'){mx=clamp((e.clientX-b.left)/b.width)*100;my=clamp((e.clientY-b.top)/b.height)*100}
  if(drag&&mode==='zoom'){px=clamp(drag.px-(e.clientX-drag.x)/b.width*80,0,100);py=clamp(drag.py-(e.clientY-drag.y)/b.height*80,0,100);const i=slides[at].firstChild;i.style.setProperty('--zx',px+'%');i.style.setProperty('--zy',py+'%')}
  if(drag&&mode==='spin'){const L=p.spin.length;fr=((drag.fr+Math.round((drag.x-e.clientX)/b.width*L))%L+L)%L;spin.firstChild.src=p.spin[fr]}}
 on(stage,'pointermove',move);
 /* sparkles on the real stones: soft on their own, strong under your finger */
 const cv=$p('#pxfx'),cx=cv.getContext('2d');let W=0,H=0,pts=null,vis=true,sx=50,sy=45,t0=0;const fit=()=>{const b=stage.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=stage.offsetWidth;H=stage.offsetHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)};fit();on(window,'resize',fit);
 function look(){const i=slides[at].firstChild;ready(i,()=>{if(W&&H)pts=stones(i,W/H,34).map((s,k)=>({x:s[0],y:s[1],v:clamp(s[2]/110,.35,1),a:k*2.4,f:2+k*7%4}))})}look();
 const so=new IntersectionObserver(e=>{vis=e[0].isIntersecting},{root:pp});so.observe(stage);off.push(()=>so.disconnect());let alive=!reduce;off.push(()=>alive=false);
 (function loop(t){if(!alive)return;requestAnimationFrame(loop);if(!vis||t-t0<30)return;t0=t;sx+=(mx-sx)*.22;sy+=(my-sy)*.22;if(mode==='light'){stage.style.setProperty('--lx',sx+'%');stage.style.setProperty('--ly',sy+'%')}cx.clearRect(0,0,W,H);if(!pts||mode==='zoom'||mode==='spin')return;cx.globalCompositeOperation='lighter';
  for(const s of pts){let w;if(mode==='light'){const d=Math.hypot((s.x-sx)*W,(s.y-sy)*H)/100/(W*.2);if(d>1.6)continue;w=Math.exp(-d*d*1.5)*(.25+.75*Math.pow(Math.abs(Math.cos(s.a+(sx+sy)*.12*s.f+t/900)),6))}else w=Math.pow(Math.max(0,Math.sin(t/1100+s.a)),26)*.8;if(w<.04)continue;const z=(14+34*w)*s.v+6;cx.globalAlpha=Math.min(1,w*1.2);cx.drawImage(STAR,s.x/100*W-z/2,s.y/100*H-z/2,z,z)}})(0);
 /* things that move with the scroll */
 const bar=$p('.pxtop'),clo=$p('.pxclose');const sc=()=>{const y=pp.scrollTop;bar.classList.toggle('solid',y>stage.offsetHeight*.8);if(!reduce)gal.style.transform=`translateY(${Math.min(y,600)*.18}px)`;if(clo){const b=clo.getBoundingClientRect();clo.style.setProperty('--p',reduce?1:clamp((innerHeight*.92-b.top)/(innerHeight*.75)).toFixed(3))}};on(pp,'scroll',sc,{passive:true});sc();
 const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}}),{root:pp,rootMargin:'0px 0px -6% 0px'});$a('.rvp').forEach(x=>ro.observe(x));
 const bo=new IntersectionObserver(e=>$p('#pxstick').classList.toggle('on',!e[0].isIntersecting&&e[0].boundingClientRect.top<0),{root:pp});bo.observe($p('#pxadd'));off.push(()=>{ro.disconnect();bo.disconnect()});
 hearts();return()=>off.forEach(f=>f())}

/* the photo you tapped grows into the page */
function grow(){const f=from;from=null;if(reduce||!f||Date.now()-f.t>900)return;const img=pp.querySelector('.gal img'),end=pp.querySelector('.pxstage'),g=document.createElement('img');g.className='pxgrow';g.src=f.src;const d=end.getBoundingClientRect(),w=Math.min(innerWidth,480),x=(innerWidth-w)/2,h=end.offsetHeight,y=0;document.body.append(g);img.style.visibility='hidden';
 const a=g.animate([{left:f.r.left+'px',top:f.r.top+'px',width:f.r.width+'px',height:f.r.height+'px',borderRadius:'18px'},{left:x+'px',top:y+'px',width:w+'px',height:h+'px',borderRadius:'0px'}],{duration:520,easing:'cubic-bezier(.3,.8,.2,1)',fill:'forwards'});const end2=()=>{img.style.visibility='';g.remove()};a.onfinish=end2;a.oncancel=end2;pp.classList.add('morph')}
return{esc,draw,
 open(p){if(stop)stop();cur=p;pp.classList.remove('morph');pp.innerHTML=page(p);pp.scrollTop=0;const was=pp.classList.contains('on');pp.classList.add('on');if(!was)grow();else{from=null;if(!reduce)pp.querySelector('.pxstage').animate([{opacity:0,transform:'scale(1.04)'},{opacity:1,transform:'none'}],{duration:480,easing:'ease-out'})}stop=wire(p);
  recent=[p.id,...recent.filter(x=>x!==p.id)].slice(0,8);keep('shrecent',recent);document.body.style.overflow='hidden';if(!was)pp.querySelector('#pb').focus({preventScroll:true})},
 close(){if(stop)stop();stop=null;cur=null;pp.classList.remove('on','morph');if(sec&&all.length)recents()},isOpen:()=>!!cur}
})();

/* hooks used by index.html */
function showP(id){let k=id;try{k=id&&decodeURIComponent(id)}catch(e){}const p=k&&all.find(x=>x.id===k);if(!p){PX.close();document.body.style.overflow='';return}PX.open(p)}
function route(){const m=location.hash.match(/^#p-(.+)$/);showP(m?m[1]:null);if(typeof openC==='function')openC(location.hash==='#cart')}
render=function(reset){if(reset)shown=10;PX.draw()};
addEventListener('hashchange',route);
addEventListener('keydown',e=>{if(e.key==='Escape'&&PX.isOpen())document.getElementById('pb').click()});
document.addEventListener('click',e=>{if(e.target.closest('.ask,.add,[data-save],a'))return;const c=e.target.closest('.card');if(!c)return;const id=c.dataset.id;if(id)location.hash='p-'+id});
if(typeof all!=='undefined'&&all.length){render(true);route()}
