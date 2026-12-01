/* Farmacia Meaurio: carrito de cabecera blanco y legible. Solo apariencia. */
(()=>{
 const style=document.createElement('style');
 style.textContent=`
 #openCart,#openCart.pill{background:#fff!important;color:#111!important;border:2px solid #fff!important;border-radius:999px!important;box-shadow:0 3px 14px rgba(255,255,255,.16)!important;padding:10px 17px!important;display:inline-flex!important;align-items:center!important;gap:10px!important;font-weight:800!important;transition:background .2s,transform .2s!important}
 #openCart:hover{background:#f2f5eb!important;transform:translateY(-1px)!important}
 #openCart:focus-visible{outline:3px solid #9db94d!important;outline-offset:3px!important}
 #openCart .cart-white-icon{display:inline-flex;align-items:center;justify-content:center;width:25px;height:25px;flex-shrink:0}
 #openCart .cart-white-label{white-space:nowrap}
 #openCart #count{background:#9db94d!important;color:#111!important;border-radius:50%!important;min-width:27px!important;height:27px!important;display:inline-grid!important;place-items:center!important;font-size:13px!important;font-weight:900!important;padding:0 5px!important}
 @media(max-width:430px){#openCart{padding:9px 12px!important;gap:7px!important}#openCart .cart-white-label{font-size:14px}}
 `;
 document.head.append(style);
 function apply(){const b=document.getElementById('openCart');if(!b||b.dataset.whiteCart)return;b.dataset.whiteCart='1';const count=document.getElementById('count');if(!count)return;const icon=document.createElement('span');icon.className='cart-white-icon';icon.setAttribute('aria-hidden','true');icon.innerHTML='<svg width="25" height="25" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 4h2l2.1 10.2a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L21 8H6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="20" r="1.3" fill="currentColor"/><circle cx="18" cy="20" r="1.3" fill="currentColor"/></svg>';const label=document.createElement('span');label.className='cart-white-label';label.textContent='Mi carrito';b.replaceChildren(icon,label,count);b.setAttribute('aria-label','Abrir mi carrito');}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else apply();
})();
