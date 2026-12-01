/* Farmacia Meaurio: mejora visual no invasiva. No reemplaza funciones del carrito. */
(()=>{
'use strict';
const css=`
:root{--m-green:#9db94d;--m-black:#111;--m-line:#e6eadf}
.product-photo{height:205px!important;width:100%!important;object-fit:contain!important;padding:10px!important;background:#f7f8f5!important}
.product-no-photo{height:205px!important;background:#f7f8f5!important}
.card{box-shadow:0 4px 22px rgba(0,0,0,.045);transition:box-shadow .2s,transform .2s}
.card:hover{box-shadow:0 10px 30px rgba(0,0,0,.09);transform:translateY(-2px)}
#openCart{display:inline-flex;align-items:center;gap:9px;background:var(--m-green)!important;color:#111!important;box-shadow:0 4px 12px #0002}
#count{display:inline-grid;place-items:center;min-width:25px;height:25px;padding:0 6px;border-radius:50%;background:#111;color:#fff;font-size:13px}
.drawer{width:min(100%,480px)!important;background:#f9faf7!important}
.drawer header{background:#101010!important;color:white!important;padding:24px!important;font-size:23px!important;align-items:center}
.drawer header .close{color:white!important;font-size:29px!important}
.drawer main{padding:22px!important}
.drawer footer{background:#fff!important;box-shadow:0 -5px 18px #0000000b;padding:22px!important}
#cartItems:empty:before{content:'Todavía no agregaste productos';display:block;text-align:center;padding:30px 10px;color:#666}
.cartrow{background:#fff;border:1px solid var(--m-line)!important;border-radius:16px;padding:16px!important;margin:0 0 12px;box-shadow:0 3px 12px #00000007}
.cartrow strong{display:block;font-size:15px;line-height:1.4;margin-bottom:8px}
.qty button{background:#eef4df!important;border:1px solid #c9d8a9!important;color:#263a0b!important;font-weight:800;font-size:19px;min-width:38px;min-height:36px}
#total{color:#49671c;font-size:26px;font-weight:850}
.drawer .field{font-weight:700;font-size:13px;color:#3e4a39}
.drawer .field input,.drawer .field select{margin-top:7px;border:1px solid #d5dfcb;background:white;padding:14px}
.drawer .notice{border:1px solid #f2dfa9;background:#fff9e9!important;line-height:1.5}
#wa{background:#25d366!important;color:#0c2614!important;min-height:53px;font-size:16px;box-shadow:0 5px 14px #25d36635}
#webOrder{min-height:48px}
.drawer .small{line-height:1.45}
.meaurio-float{display:flex!important;align-items:center;justify-content:center;gap:10px;padding:12px 17px!important;background:#25d366!important;color:#09220f!important;border:2px solid white;border-radius:999px!important;box-shadow:0 8px 25px #0004!important;transition:transform .2s,box-shadow .2s}
.meaurio-float:hover{transform:scale(1.05);box-shadow:0 12px 30px #0005!important}
.meaurio-wa-icon{width:30px;height:30px;display:block}
@media(max-width:480px){.meaurio-float{padding:13px!important;min-width:60px;min-height:60px}.meaurio-wa-label{display:none}.drawer main{padding:15px!important}.drawer footer{padding:15px!important}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function enhanceWhatsApp(){const a=document.querySelector('.meaurio-float');if(!a||a.dataset.mV2)return;a.dataset.mV2='1';a.textContent='';const icon=document.createElement('span');icon.className='meaurio-wa-icon';icon.setAttribute('aria-hidden','true');icon.innerHTML='<svg viewBox="0 0 32 32" width="30" height="30" xmlns="http://www.w3.org/2000/svg"><path fill="white" d="M16 2.5A13.45 13.45 0 0 0 4.5 23l-1.7 6.3 6.5-1.7A13.5 13.5 0 1 0 16 2.5Zm0 24.5a11 11 0 0 1-5.6-1.5l-.4-.2-3.8 1 1-3.7-.3-.4A11 11 0 1 1 16 27Zm6-8.2c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.4-.8-.7-1.4-1.6-1.6-1.9-.2-.3 0-.5.1-.6l.5-.6.3-.5c.1-.2 0-.4 0-.5l-.9-2.1c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.7 1.2 2.9c.1.2 2 3.1 4.8 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.1-1.4-.1-.1-.3-.2-.6-.3Z"/></svg>';const label=document.createElement('span');label.className='meaurio-wa-label';label.textContent='WhatsApp';a.append(icon,label);a.setAttribute('aria-label','Consultar por WhatsApp');}
function decorateCart(){const h=document.querySelector('.drawer header strong');if(h&&!h.dataset.mV2){h.dataset.mV2='1';h.textContent='🛒 Tu pedido';}const wa=document.getElementById('wa');if(wa&&!wa.dataset.mV2){wa.dataset.mV2='1';wa.textContent='Enviar pedido por WhatsApp ↗';}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{enhanceWhatsApp();decorateCart()});else{enhanceWhatsApp();decorateCart()}
})();
