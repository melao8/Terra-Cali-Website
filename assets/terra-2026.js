(() => {
  const menu = document.querySelector('.tc-menu');
  const panel = document.getElementById('mob');
  const closeMenu = () => { if (!menu || !panel) return; panel.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Abrir menú'); };
  if (menu && panel) {
    menu.addEventListener('click', () => { const open = panel.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú'); });
    panel.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
    document.addEventListener('keydown', e => { if(e.key === 'Escape') { closeMenu(); menu.focus(); } });
    window.matchMedia('(min-width:761px)').addEventListener('change', e => { if(e.matches) closeMenu(); });
  }
  if (!document.querySelector('.tc-wa-float')) {
    const wa=document.createElement('a');
    wa.className='tc-wa-float'; wa.href='https://wa.me/526646120031'; wa.target='_blank'; wa.rel='noopener noreferrer';
    wa.setAttribute('aria-label','Escríbanos por WhatsApp');
    wa.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.2.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.2z"/></svg>';
    wa.addEventListener('click',()=>{ if(window.fbq) fbq('track','Contact'); });
    document.body.appendChild(wa);
  }
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.tc-links a').forEach(a => { if(a.getAttribute('href') === page) a.setAttribute('aria-current','page'); });

  const developments = {
    islas: {image:'assets/img/islas-agrarias-real.jpg', name:'Ampliación Islas Agrarias', payment:'CONTADO O INFONAVIT', fact:'200 m² · $450,000 MXN', href:'islas-agrarias.html', width:1599, height:899},
    san: {image:'assets/img/san-patricio-real.jpg', name:'San Patricio', payment:'CONTADO O FINANCIAMIENTO DIRECTO', fact:'160 m² · $400,000 MXN · Sin servicios', href:'residencial.html#san-patricio', width:1536, height:1152},
    sb: {image:'assets/img/sb-terreno-real.jpg', name:'San Bernardino', payment:'PREVENTA · FINANCIAMIENTO DIRECTO', fact:'Desde $10,000 de enganche · 160 m² · hasta 9 años', href:'san-bernardino.html', width:1600, height:892}
  };
  document.querySelectorAll('[data-development]').forEach(button => button.addEventListener('click', () => {
    const key=button.dataset.development, item=developments[key];
    document.querySelectorAll('[data-development]').forEach(b => b.setAttribute('aria-pressed',String(b===button)));
    const image=document.getElementById('tc-showcase-image');
    image.src=item.image; image.alt='Vista del terreno en '+item.name; image.width=item.width; image.height=item.height;
    image.style.objectPosition=key==='san'?'center bottom':'center';
    document.getElementById('tc-showcase-name').textContent=item.name;
    document.getElementById('tc-showcase-payment').textContent=item.payment;
    const creditBadge=document.getElementById('tc-showcase-infonavit');
    if(creditBadge) creditBadge.hidden=key!=='islas';
    document.getElementById('tc-showcase-fact').textContent=item.fact;
    document.getElementById('tc-showcase-link').href=item.href;
  }));
  document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
    const filter=button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed',String(b===button)));
    document.querySelectorAll('[data-property-type]').forEach(card => {card.hidden=filter!=='all' && card.dataset.propertyType!==filter;});
    document.getElementById('tc-filter-status').textContent=filter==='all'?'Explore 4 opciones para dar el siguiente paso.':filter==='terreno'?'3 desarrollos para conocer.':'Cuéntenos qué casa está buscando.';
  }));
  const form = document.getElementById('contactForm');
  if (!form) return;
  const interest = form.elements.interes;
  const owner = document.getElementById('ownerFields');
  const buying = document.getElementById('compraFields');
  const hint = document.getElementById('modalidadHint');
  const status = document.getElementById('formStatus');
  const requested = new URLSearchParams(location.search).get('interes');
  const selected = requested === 'quintas' ? 'casas' : requested;
  if ([...interest.options].some(o => o.value === selected)) interest.value = selected;
  function updateFields() {
    const isOwner = interest.value === 'vender';
    owner.hidden = !isOwner; buying.hidden = isOwner;
    owner.querySelectorAll('input,select').forEach(el => { el.disabled = !isOwner; });
    form.elements.colonia.required = isOwner;
    form.elements.forma.disabled = isOwner;
    hint.textContent = interest.value === 'islas' ? 'Islas Agrarias: de contado o con crédito Infonavit, sujeto a validación.' : interest.value === 'san-patricio' ? 'San Patricio: de contado o con financiamiento directo.' : 'Le orientamos según la propiedad que elija.';
    const incompatible = interest.value === 'islas' ? 'directo' : interest.value === 'san-patricio' ? 'infonavit' : '';
    [...form.elements.forma.options].forEach(opt => { opt.disabled = opt.value === incompatible; });
    if (form.elements.forma.value === incompatible) form.elements.forma.value = 'orientacion';
    form.querySelector('[type=submit]').textContent = isOwner ? 'Solicitar contacto para vender →' : 'Solicitar información →';
  }
  updateFields(); interest.addEventListener('change', updateFields);
  form.addEventListener('submit', async e => {
    e.preventDefault(); if(!form.reportValidity()) return;
    const btn = form.querySelector('[type=submit]'); if(btn.disabled) return;
    const label = btn.textContent; btn.disabled = true; btn.textContent = 'Enviando…';
    status.dataset.state = 'pending'; status.textContent = 'Estamos enviando su consulta.';
    const fd = new FormData(form);
    const data = {_subject: 'Consulta del sitio web — Terra Cali', _template:'table', _captcha:'false', Nombre:fd.get('nombre'), Telefono:fd.get('telefono'), Correo:fd.get('correo') || '', Interes:interest.options[interest.selectedIndex].text, Mensaje:fd.get('mensaje') || ''};
    if (interest.value === 'vender') { data.Colonia=fd.get('colonia'); data.PrecioConsiderado=fd.get('precio') || ''; data.CreditoVigente=fd.get('credito'); }
    else { data.FormaDeCompra=form.elements.forma.options[form.elements.forma.selectedIndex].text; }
    const controller = new AbortController(); const timer=setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch('https://formsubmit.co/ajax/melissa@terracali.com.mx', {method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data),signal:controller.signal});
      if(!response.ok) throw new Error('http'); const result=await response.json();
      if(result.success !== true && result.success !== 'true') throw new Error('rejected');
      status.dataset.state='success'; status.textContent='Su consulta se envió correctamente. El equipo de Terra Cali le contactará por el medio indicado.';
      if(typeof window.fbq === 'function') window.fbq('track','Lead');
      form.reset(); updateFields();
    } catch(err) {
      status.dataset.state='error'; status.replaceChildren(document.createTextNode('No pudimos confirmar el envío. Sus datos siguen en el formulario. Puede intentarlo de nuevo o '));
      const link=document.createElement('a');link.href='https://wa.me/526646120031';link.textContent='escribirnos por WhatsApp';status.append(link,document.createTextNode('.'));
    } finally { clearTimeout(timer); btn.disabled=false; if(status.dataset.state !== 'success') btn.textContent=label; }
  });
})();

// Reveal cards once, with content visible even if motion is unavailable.
(() => {
  const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(preference.matches || !('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      if(!preference.matches) entry.target.animate([{opacity:.5,transform:'translateY(16px)'},{opacity:1,transform:'translateY(0)'}],{duration:420,easing:'ease-out'});
    });
  },{threshold:.12});
  document.querySelectorAll('.tc-property,.tc-steps article,.tc-seller-banner').forEach(el=>observer.observe(el));
  preference.addEventListener('change',()=>{if(preference.matches){observer.disconnect();document.getAnimations().forEach(a=>a.finish());}});
})();
