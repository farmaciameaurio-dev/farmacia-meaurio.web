/* Mejoras Farmacia Meaurio: botones visibles y ajustes de portada. */
(()=>{
 const css=`.top .logo{width:235px!important;max-width:65vw;mix-blend-mode:screen}.top{background:#000!important}.meaurio-float{position:fixed;right:20px;bottom:20px;z-index:1000;background:#25d366;color:#071a0c;border-radius:999px;padding:15px 19px;box-shadow:0 5px 18px #0004;font-weight:800;text-decoration:none}.meaurio-map{display:inline-block;margin:12px 10px 0 0;padding:12px 18px;border:2px solid #71912c;border-radius:999px;color:#1c2910;background:#fff;font-weight:700;text-decoration:none}@media(max-width:480px){.top .logo{width:190px!important}.meaurio-float{right:12px;bottom:12px}}`;
 const style=document.createElement('style');style.textContent=css;document.head.append(style);
 const maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Farmacia Meaurio, Hernán Cortez 605, Pilar, Buenos Aires, Argentina');
 const wa='https://wa.me/5491155850918';
 const a=document.createElement('a');a.href=wa;a.target='_blank';a.rel='noopener noreferrer';a.className='meaurio-float';a.textContent='💬 WhatsApp';a.setAttribute('aria-label','Consultar por WhatsApp a Farmacia Meaurio');document.body.append(a);
 const hero=document.querySelector('.hero .copy');if(hero){const link=document.createElement('a');link.href=maps;link.target='_blank';link.rel='noopener noreferrer';link.className='meaurio-map';link.textContent='📍 Cómo llegar';hero.append(link)}
 const footer=document.querySelector('.footer .wrap');if(footer){const link=document.createElement('a');link.href=maps;link.target='_blank';link.rel='noopener noreferrer';link.className='meaurio-map';link.textContent='📍 Ver en Google Maps';footer.append(link)}
 const heroImage=document.querySelector('.hero img');if(heroImage){heroImage.src='assets/frente-nuevo.png';heroImage.alt='Frente de Farmacia Meaurio'}
})();
