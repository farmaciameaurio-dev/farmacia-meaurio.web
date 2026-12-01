/* Extensión de imágenes para catálogo Meaurio. */
(()=>{
const style=document.createElement('style');style.textContent='.product-photo{width:100%;height:148px;object-fit:contain;background:#f7f8f5;border-radius:10px;margin-bottom:8px}.product-no-photo{height:148px;display:grid;place-items:center;background:#f7f8f5;color:#78816e;border-radius:10px;margin-bottom:8px;font-size:13px;text-align:center;padding:12px}';document.head.append(style);
const originalFetch=window.fetch.bind(window);
const imageMap=new Map();
originalFetch('products.json').then(r=>r.json()).then(items=>{for(const p of items)if(p.image&&p.imageStatus==='verificada')imageMap.set(String(p.id),p.image);refresh();}).catch(()=>{});
function refresh(){const grid=document.getElementById('grid');if(!grid)return;grid.querySelectorAll('.card').forEach(card=>{if(card.querySelector('.product-photo,.product-no-photo'))return;const btn=card.querySelector('[data-add]');if(!btn)return;const src=imageMap.get(btn.dataset.add);const el=document.createElement(src?'img':'div');if(src){el.src=src;el.alt='Fotografía del producto';el.loading='lazy';el.className='product-photo';el.onerror=()=>{el.replaceWith(noPhoto())}}else{el.className='product-no-photo';el.textContent='Fotografía pendiente'}card.prepend(el)});}
function noPhoto(){const el=document.createElement('div');el.className='product-no-photo';el.textContent='Fotografía pendiente';return el}
const grid=document.getElementById('grid');if(grid)new MutationObserver(refresh).observe(grid,{childList:true});refresh();
})();
