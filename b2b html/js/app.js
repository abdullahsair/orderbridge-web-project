(function(){
  const $ = (sel, ctx=document) => ctx.querySelector(sel);
  const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));
  const state = { theme: localStorage.getItem('theme') || 'modern' };
  document.documentElement.setAttribute('data-theme', state.theme);

  // Navbar toggle
  const toggle = $('.nav-toggle');
  const menu = $('#nav-menu');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  const cta = document.querySelector('.nav-cta');
  if (cta) {
    // Remove Request Quote CTA globally if present
    const existingQuote = cta.querySelector('[data-cta="quote"]');
    if (existingQuote) existingQuote.remove();
    if (!cta.querySelector('[data-cta="wa"]')) {
      cta.insertAdjacentHTML('beforeend', '<a data-cta="wa" class="btn btn-whatsapp" href="https://wa.me/1234567890" target="_blank" rel="noopener" aria-label="WhatsApp chat">WhatsApp</a>');
    }

    // Premium ordering: Quote (primary), WhatsApp (green), Sign in (ghost), then Cart and Theme
    const quote = cta.querySelector('[data-cta="quote"]');
    const wa = cta.querySelector('[data-cta="wa"]');
    const signIn = cta.querySelector('a[href$="signin.html"]');
    const cart = cta.querySelector('a[href$="cart.html"]');
    const themeBtn = cta.querySelector('#themeSwitch');

    if (quote) { quote.classList.remove('btn-ghost','btn-secondary'); quote.classList.add('btn','btn-primary'); }
    if (wa) { wa.classList.remove('btn-secondary','btn-ghost'); wa.classList.add('btn','btn-whatsapp'); }
    if (signIn) { signIn.classList.remove('btn-secondary','btn-primary'); signIn.classList.add('btn','btn-ghost'); }

    // Rebuild order without destroying event handlers on theme switch
    const frag = document.createDocumentFragment();
    if (quote) frag.appendChild(quote);
    if (wa) frag.appendChild(wa);
    if (signIn) frag.appendChild(signIn);
    if (cart) frag.appendChild(cart);
    if (themeBtn) frag.appendChild(themeBtn);

    // Append remaining (if any) while avoiding duplicates
    cta.prepend(frag);

    // Home page cleanup: remove stacking container if it exists
    const path = location.pathname || '';
    const isHome = path.endsWith('index.html') || path === '/' || path === '';
    if (isHome) {
      const stack = cta.querySelector('.cta-stack');
      if (stack) {
        // Move children back to CTA row then remove stack
        [...stack.childNodes].forEach(n => cta.appendChild(n));
        stack.remove();
      }
    }
  }

  // Mega menu accessibility
  $$('.has-mega').forEach(li => {
    const btn = li.querySelector('.mega-toggle');
    const menu = li.querySelector('.mega-menu');
    if (!btn || !menu) return;
    btn.addEventListener('click', () => {
      const exp = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!exp));
    });
    document.addEventListener('click', (e) => {
      if (!li.contains(e.target)) btn.setAttribute('aria-expanded', 'false');
    });
  });

  // Theme switcher
  const themeSwitch = $('#themeSwitch');
  themeSwitch?.addEventListener('click', () => {
    state.theme = state.theme === 'modern' ? 'luxe' : 'modern';
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('theme', state.theme);
    toast(`Theme: ${state.theme}`);
  });

  // Year in footer
  const y = new Date().getFullYear();
  const yEl = $('#year'); if (yEl) yEl.textContent = y;

  // Simple toast
  function toast(msg){
    const t = $('#toast');
    if (!t) return; t.textContent = msg; t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2200);
  }

  // Render featured products on home
  async function renderFeatured(){
    const grid = $('#featuredGrid'); if (!grid) return;
    try{
      const res = await fetch('data/products.json');
      const items = await res.json();
      const subset = items.slice(0,8);
      grid.innerHTML = subset.map(p => `
        <article class="product-card" aria-label="${p.title}">
          <div class="image"><img src="${p.images[0]}" alt="${p.title}" loading="lazy"></div>
          <div class="body">
            <div class="title">${p.title}</div>
            <div class="rating">${'★'.repeat(Math.round(p.rating))}${'☆'.repeat(5-Math.round(p.rating))}</div>
            <div class="price">$${p.price.toFixed(2)} ${p.oldPrice ? `<span class='old'>$${p.oldPrice.toFixed(2)}</span>`:''}</div>
            <button class="btn btn-secondary quick-add" data-id="${p.id}">Quick add</button>
          </div>
        </article>
      `).join('');
      grid.addEventListener('click', (e) => {
        const btn = e.target.closest('.quick-add');
        if (!btn) return;
        toast('Added to cart');
      });
    }catch(err){
      console.error(err);
      grid.innerHTML = '<div class="center">Failed to load products.</div>';
    }
  }
  renderFeatured();

  // Smooth scroll for in-page anchors
  document.addEventListener('click', (e)=>{
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    const target = id && id.length > 1 ? document.querySelector(id) : null;
    if (target){ e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });

  // Reveal on scroll
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{ if (en.isIntersecting) { en.target.classList.add('show'); io.unobserve(en.target); } });
  }, { threshold: .15 });
  $$('.reveal').forEach(el=> io.observe(el));

  // Testimonials auto-rotate
  (function(){
    const slides = $$('.carousel .slide'); if (!slides.length) return;
    let idx = 0; setInterval(()=>{
      slides[idx].classList.remove('active');
      idx = (idx + 1) % slides.length;
      slides[idx].classList.add('active');
    }, 4000);
  })();

  // Hero carousel: dots, arrows, auto-slide
  (function(){
    const root = $('.hero-carousel'); if (!root) return;
    const slides = Array.from(root.querySelectorAll('.hero-slide'));
    const prev = root.querySelector('.nav.prev');
    const next = root.querySelector('.nav.next');
    const dotsWrap = root.querySelector('.dots');
    let idx = slides.findIndex(s=>s.classList.contains('active')); if (idx<0) idx=0;
    let timer;

    function go(i){
      slides[idx].classList.remove('active');
      idx = (i + slides.length) % slides.length;
      slides[idx].classList.add('active');
      if (dotsWrap){ dotsWrap.querySelectorAll('button').forEach((b,j)=> b.classList.toggle('active', j===idx)); }
    }
    function nextSlide(){ go(idx+1); }
    function prevSlide(){ go(idx-1); }
    function start(){ stop(); timer = setInterval(nextSlide, 5000); }
    function stop(){ if (timer) clearInterval(timer); }

    // Build dots
    if (dotsWrap){
      dotsWrap.innerHTML = slides.map((_,i)=>`<button aria-label="Go to slide ${i+1}"></button>`).join('');
      dotsWrap.querySelectorAll('button').forEach((b,i)=> b.addEventListener('click', ()=>{ go(i); start(); }));
    }
    // Arrows
    prev?.addEventListener('click', ()=>{ prevSlide(); start(); });
    next?.addEventListener('click', ()=>{ nextSlide(); start(); });
    // Pause on hover/focus
    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', start);
    root.addEventListener('focusin', stop);
    root.addEventListener('focusout', start);

    // Kick off
    go(idx);
    start();
  })();
})();
