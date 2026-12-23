

/* RUNTIME 01 — Delegated to Authoritative 2-Mode Engine (Day/Night) */

/* RUNTIME 02 — Contact enquiry form */

(() => {
  'use strict';
  const form = document.getElementById('enquiryForm');
  if (!form) return;
  const note = document.getElementById('formNote');
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = `FORMKALP Enquiry — ${data.get('project')}`;
    const body = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Area: ${data.get('project')}`,
      '',
      'Project details:',
      data.get('message')
    ].join('\n');
    const href = `mailto:studio@formkalp.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    if (note) note.textContent = 'Your email application should open with the enquiry prepared. Review it and press Send to contact FORMKALP.';
    window.location.href = href;
  });
})();


/* RUNTIME 03 — Shared motion, scroll progress and reveal system */

(() => {
  'use strict';
  const root = document.documentElement;
  const body = document.body;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const prefersReduced = () => reduceMotion.matches;
  body.classList.add('js-motion');

  // One scroll listener updates the progress line and back-to-top affordance.
  const progress = document.getElementById('fkScrollProgress');
  const backTop = document.getElementById('backTop');
  let scrollQueued = false;
  const updateScrollUI = () => {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(() => {
      const max = root.scrollHeight - window.innerHeight;
      if (progress) progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      backTop?.classList.toggle('show', window.scrollY > 420);
      scrollQueued = false;
    });
  };
  window.addEventListener('scroll', updateScrollUI, { passive:true });
  window.addEventListener('resize', updateScrollUI);
  updateScrollUI();
  backTop?.addEventListener('click', () => window.scrollTo({ top:0, behavior:prefersReduced() ? 'auto' : 'smooth' }));

  // A single observer serves both the legacy reveal targets and the Priority 6 targets.
  const revealTargets = new Set(document.querySelectorAll(
    'main section, .card, .domain, .manifesto-grid, .contact-row, .cap, .work-card, .project-card, .feature-card, .section-head, .hero-copy > *, .domain-title, .eco-copy > *, .manifesto-grid > *, .contact-row > *, .page-hero > *, .intro > *, .capabilities > *, .feature-band > *, .work-strip > *'
  ));
  [...revealTargets].forEach((el, index) => {
    el.classList.add('reveal');
    el.setAttribute('data-reveal', '');
    el.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 85}ms`);
  });
  if (!prefersReduced() && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible', 'visible');
        observer.unobserve(entry.target);
      });
    }, { threshold:.1, rootMargin:'0px 0px -30px 0px' });
    revealTargets.forEach(el => observer.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add('is-visible', 'visible'));
  }

  // Restrained pointer response is desktop-only and never runs with reduced motion.
  if (!prefersReduced() && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    const hero = document.querySelector('.hero');
    hero?.addEventListener('pointermove', event => {
      const rect = hero.getBoundingClientRect();
      hero.style.setProperty('--fk-pointer-x', `${event.clientX - rect.left}px`);
      hero.style.setProperty('--fk-pointer-y', `${event.clientY - rect.top}px`);
    }, { passive:true });
    hero?.addEventListener('pointerleave', () => {
      hero.style.setProperty('--fk-pointer-x', '50%');
      hero.style.setProperty('--fk-pointer-y', '50%');
    });
    document.querySelectorAll('.interactive-card, .domain').forEach(card => {
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 2.2).toFixed(2)}deg) rotateY(${(x * 2.2).toFixed(2)}deg) translateY(-3px)`;
      }, { passive:true });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }

})();


/* RUNTIME 04 — Loading experience and intro motion */

(()=>{const l=document.getElementById('fkCinematicLoader');if(!l)return;const done=()=>l.classList.add('is-done');if(document.readyState==='complete')setTimeout(done,matchMedia('(prefers-reduced-motion: reduce)').matches?0:950);else window.addEventListener('load',()=>setTimeout(done,matchMedia('(prefers-reduced-motion: reduce)').matches?0:950),{once:true});setTimeout(done,2600);})();


/* RUNTIME 05 — Lazy Rchitect motion and reveal controller */

(()=>{'use strict';const page=document.querySelector('#lazy-rchitect .lr-page');if(!page)return;const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;const reveal=page.querySelectorAll('.lr-intro-grid,.lr-statement,.lr-cap-list article,.lr-approach-art,.lr-approach-copy,.lr-explore-card,.lr-relationship-inner,.lr-contact-inner');if(!reduced&&'IntersectionObserver'in window){reveal.forEach(el=>el.classList.add('lr-reveal'));const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('lr-in');io.unobserve(entry.target)}}),{threshold:.12});reveal.forEach(el=>io.observe(el));}else reveal.forEach(el=>el.classList.add('lr-in'));if(!reduced&&matchMedia('(hover:hover) and (pointer:fine)').matches){const hero=page.querySelector('.lr-hero');hero?.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5;const y=(e.clientY-r.top)/r.height-.5;const shape=hero.querySelector('.lr-shape-a');if(shape)shape.style.transform=`rotate(-24deg) translate(${x*10}px,${y*8}px)`});hero?.addEventListener('pointerleave',()=>{const shape=hero.querySelector('.lr-shape-a');if(shape)shape.style.transform='rotate(-24deg)'})}})();

/* Legacy visual FormLab runtime removed; replaced by embedded 3D Studio. */


/* RUNTIME 06 — Global navigation and page transition controller */
(()=>{
  'use strict';
  const pages=[...document.querySelectorAll('main > .combined-page')];
  if(!pages.length)return;
  const menuButton=document.getElementById('menu');
  const menuOverlay=document.getElementById('fkMobileDrawer')||document.getElementById('fkCinematicMenu')||document.getElementById('links');
  const menuClose=document.getElementById('fkDrawerClose')||document.getElementById('fkMenuClose');
  let returnFocus=null;
  const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMenuOpen=()=>Boolean(menuOverlay&&(menuOverlay.classList.contains('is-open')||menuOverlay.classList.contains('open')));
  /* One shared cinematic transition for page changes and project details. */
  let transitionBusy=false;
  const transitionLayer=document.createElement('div');
  transitionLayer.className='fk-transition';
  transitionLayer.setAttribute('aria-hidden','true');
  transitionLayer.innerHTML='<div class="fk-transition-mark"><span class="fk-transition-symbol">F<span>↗</span></span><span class="fk-transition-name">FORMKALP</span></div><div class="fk-transition-caption">THE ERA OF NEW FORMS</div><div class="fk-transition-track"><i></i></div>';
  document.body.appendChild(transitionLayer);
  const runTransition=callback=>{
    if(transitionBusy){return;}
    transitionBusy=true;
    const duration=reduced()?30:360;
    transitionLayer.classList.remove('is-leaving');
    transitionLayer.classList.add('is-active');
    window.setTimeout(()=>{
      try{callback?.();}finally{
        requestAnimationFrame(()=>transitionLayer.classList.add('is-leaving'));
        window.setTimeout(()=>{
          transitionLayer.classList.remove('is-active','is-leaving');
          transitionBusy=false;
        },reduced()?40:360);
      }
    },duration);
  };
  window.FKTransition={run:runTransition};
  const pageFor=el=>el?.closest?.('main > .combined-page')||null;
  const setMenu=open=>{
    if(!menuOverlay||!menuButton)return;
    if(!open&&!isMenuOpen())return;
    menuOverlay.classList.toggle('is-open',open);
    menuOverlay.classList.toggle('open',open);
    menuOverlay.setAttribute('aria-hidden',String(!open));
    if('inert' in menuOverlay)menuOverlay.inert=!open;
    document.body.classList.toggle('fk-menu-open',open);
    document.body.classList.toggle('menu-open',open);
    menuButton.setAttribute('aria-expanded',String(open));
    menuButton.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');
    if(open){
      returnFocus=document.activeElement;
      (menuClose||menuOverlay.querySelector('a[href]'))?.focus?.({preventScroll:true});
    }else{
      (returnFocus||menuButton).focus?.({preventScroll:true});
      returnFocus=null;
    }
  };
  if(menuOverlay){
    menuOverlay.setAttribute('aria-hidden','true');
    if('inert' in menuOverlay)menuOverlay.inert=true;
  }
  const activate=(target,{history=false,scroll=true,tabTarget=null}={})=>{
    if(!target)return false;
    const page=target.matches?.('main > .combined-page')?target:pageFor(target);
    if(page){
      pages.forEach(item=>{
        const active=item===page;
        item.classList.toggle('active',active);
        item.setAttribute('aria-hidden',String(!active));
        if(active)item.removeAttribute('hidden');else item.setAttribute('hidden','');
      });
      document.querySelectorAll('.fk-glass-nav-links a, .fk-nav-pills a, .fk-drawer-links a').forEach(link=>{
        const dop = (link.getAttribute('data-open-page') || '').split('#')[0];
        const href = (link.getAttribute('href') || '').replace('#', '');
        const isMatch = (dop === page.id || href === page.id);
        link.classList.toggle('active', isMatch);
      });
      window.fkAfterPageActivated?.(page.id, tabTarget);
    }
    if(history&&target.id){const hash='#'+encodeURIComponent(target.id);if(location.hash!==hash)window.history.pushState({formkalp:true},'',hash);}
    if(scroll){requestAnimationFrame(()=>{
      if(target.matches?.('main > .combined-page'))window.scrollTo({top:0,behavior:reduced()?'auto':'smooth'});
      else target.scrollIntoView({behavior:reduced()?'auto':'smooth',block:'start'});
    });}
    return true;
  };
  const resolveHash=()=>{
    const raw=location.hash.slice(1);if(!raw)return;
    let id;try{id=decodeURIComponent(raw)}catch(_){id=raw;}
    const target=document.getElementById(id);if(target)activate(target,{scroll:true});
  };
  window.__fkRuntime06Ready = true;
  window.fkSetMenu = setMenu;
  menuButton?.addEventListener('click',()=>setMenu(!isMenuOpen()));
  menuClose?.addEventListener('click',()=>setMenu(false));
  document.addEventListener('click',event=>{
    if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    const card=event.target.closest('[data-open-page]');
    if(card){
      const raw=card.getAttribute('data-open-page')||'';
      const [pageId,targetId]=raw.split('#');
      const tabTarget=card.getAttribute('data-open-tab');
      const target=document.getElementById(targetId||pageId);
      if(target&&document.getElementById(pageId)){
        event.preventDefault();setMenu(false);
        const currentPage=document.querySelector('main > .combined-page.active');
        const targetPage=target.matches?.('main > .combined-page')?target:pageFor(target);
        if(currentPage&&targetPage&&currentPage===targetPage){
          activate(target,{history:true,scroll:true,tabTarget});
        }else{
          runTransition(()=>{
            activate(target,{history:true,scroll:false,tabTarget});
            const y=target.matches?.('main > .combined-page')?0:target.getBoundingClientRect().top+window.scrollY;
            window.scrollTo({top:y,behavior:'instant'});
          });
        }
      }
      return;
    }
    const link=event.target.closest('a[href^="#"]');
    if(!link){
      if(isMenuOpen()&&!event.target.closest('#fkMobileDrawer')&&!event.target.closest('#links')&&!event.target.closest('#menu')&&!event.target.closest('#fkCinematicMenu')){
        setMenu(false);
      }
      return;
    }
    const raw=link.getAttribute('href');if(!raw||raw==='#')return;
    let id;try{id=decodeURIComponent(raw.slice(1))}catch(_){id=raw.slice(1);}
    const target=document.getElementById(id);if(!target)return;
    event.preventDefault();
    const currentPage=document.querySelector('main > .combined-page.active');
    const targetPage=pageFor(target);
    if(currentPage&&targetPage&&currentPage!==targetPage){
      if(isMenuOpen())setMenu(false);
      runTransition(()=>{
        activate(target,{history:true,scroll:false});
        const y=target.matches?.('main > .combined-page')?0:target.getBoundingClientRect().top+window.scrollY;
        window.scrollTo({top:y,behavior:'instant'});
      });
    }else{
      activate(target,{history:true,scroll:true});
      if(isMenuOpen())setMenu(false);
    }
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&isMenuOpen()){event.preventDefault();setMenu(false);}
    if(event.key==='Enter'||event.key===' '){const card=event.target.closest?.('[data-open-page][role="link"]');if(card){event.preventDefault();card.click();}}
    if(event.key==='Tab'&&isMenuOpen()){
      const focusables=[menuClose,...menuOverlay.querySelectorAll('a[href]')].filter(Boolean);
      if(focusables.length){
        const first=focusables[0],last=focusables[focusables.length-1];
        if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
        else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
      }
    }
  });
  window.addEventListener('popstate',resolveHash);
  window.addEventListener('hashchange',resolveHash);
  const initial=()=>{if(location.hash)resolveHash();else{const home=document.getElementById('home');if(home)activate(home,{scroll:false});}};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initial,{once:true});else initial();
})();

/* RUNTIME 07 — Lazy Rchitect portfolio and project viewer */

/* LAZY RCHITECT V5 — project filtering and case-study viewer */
(()=>{
 const root=document.getElementById('lazy-rchitect'); if(!root)return;
 const filters=[...root.querySelectorAll('.lr5-filter')];
 const cards=[...root.querySelectorAll('.lr5-project-card')];
 const modal=root.querySelector('#lr5ProjectModal');
 const title=root.querySelector('#lr5ModalTitle'),type=root.querySelector('#lr5ModalType');
 const number=root.querySelector('#lr5ModalNumber'),summary=root.querySelector('#lr5ModalSummary');
 const scope=root.querySelector('#lr5ModalScope'),art=root.querySelector('#lr5ModalArt');
 let current=0,previousFocus=null;
 const visible=()=>cards.filter(c=>!c.hidden);
 function filter(category){
   filters.forEach(b=>{const active=b.dataset.filter===category;b.classList.toggle('is-active',active);b.setAttribute('aria-pressed',String(active));});
   cards.forEach(c=>{c.hidden=category!=='all'&&c.dataset.category!==category;});
 }
 filters.forEach(b=>b.addEventListener('click',()=>filter(b.dataset.filter)));
 function openProject(card){
   current=cards.indexOf(card);
   if(!modal.classList.contains('is-open'))previousFocus=document.activeElement;
   title.textContent=card.dataset.title||'';type.textContent=card.dataset.type||'';
   number.textContent=`${card.dataset.number||String(current+1).padStart(2,'0')} / ${String(cards.length).padStart(2,'0')}`;
   summary.textContent=card.dataset.summary||'';
   scope.textContent=card.dataset.scope||'';
   art.className='lr5-modal-art';
   art.style.backgroundImage='';
   const artEl=card.querySelector('.lr5-project-art');
   const artClass=artEl?[...artEl.classList].find(x=>x.startsWith('art-')):null;
   if(artClass)art.classList.add(artClass);
   else if(card.style.backgroundImage){
     art.style.backgroundImage=card.style.backgroundImage;
     art.style.backgroundSize='cover';
     art.style.backgroundPosition='center';
   }
   const reveal=()=>{
     modal.classList.add('is-open');modal.setAttribute('aria-hidden','false');
     if('inert'in modal)modal.inert=false;
     document.body.style.overflow='hidden';
     modal.querySelector('.lr5-modal-close').focus({preventScroll:true});
   };
   if(window.FKTransition?.run)window.FKTransition.run(reveal);else reveal();
 }
 function closeProject({restoreFocus=true}={}){
   if(!modal.classList.contains('is-open'))return;
   modal.classList.remove('is-open');modal.setAttribute('aria-hidden','true');
   if('inert'in modal)modal.inert=true;
   document.body.style.overflow='';
   if(restoreFocus&&previousFocus?.isConnected&&previousFocus.focus)previousFocus.focus({preventScroll:true});
   previousFocus=null;
 }
 function moveProject(direction){
   const list=visible();if(!list.length)return;
   const visibleIndex=list.findIndex(c=>cards.indexOf(c)===current);
   const next=(visibleIndex+direction+list.length)%list.length;
   openProject(list[next]);
 }
 if(modal&&'inert'in modal)modal.inert=true;
 cards.forEach(card=>card.addEventListener('click',()=>openProject(card)));
 modal.querySelectorAll('[data-modal-close]').forEach(el=>el.addEventListener('click',()=>closeProject()));
 root.querySelector('#lr5PrevProject').addEventListener('click',()=>moveProject(-1));
 root.querySelector('#lr5NextProject').addEventListener('click',()=>moveProject(1));
 window.addEventListener('popstate',()=>closeProject({restoreFocus:false}));
 window.addEventListener('hashchange',()=>closeProject({restoreFocus:false}));
 document.addEventListener('keydown',e=>{
   if(!modal.classList.contains('is-open'))return;
   if(e.key==='Escape'){closeProject();return;}
   if(e.key==='Tab'){
     const focusables=[...modal.querySelectorAll('button,a[href]')].filter(x=>!x.disabled);
     if(!focusables.length)return;
     const first=focusables[0],last=focusables[focusables.length-1];
     if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
     else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
   }
 });
})();


/* RUNTIME 08 — FORMKALP Store / catalogue, product configuration and order enquiry
   V5.15 architecture:
   08.1 Catalogue data (unchanged from V5.14)
   08.2 State + persistence (validated against catalogue)
   08.3 Product detail + deep-link routing
   08.4 Order drawer + accessible dialog behaviour
   08.5 Delegated events + user feedback
*/
(()=>{
 'use strict';
 const root=document.getElementById('products');
 if(!root)return;

 /* 08.1 — Catalogue. Product names, variants and prices intentionally retained. */
 const catalog=[
  {id:'katha-incredible-india',category:'lamps',edition:'katha',name:'Katha — Incredible India',code:'KTH / LMP / 02',type:'KATHA EDITION',image:'https://images.unsplash.com/photo-1652342516776-6e5fd8b871ee?auto=format&fit=crop&w=900&q=80',desc:'A tribute to India iconic architecture, crafted as a personalised lithophane lamp.',variants:['Warm White','Cool White','RGB'],art:'visual-katha',prices:{Small:{'Warm White':{'9W':1499},'Cool White':{'9W':1499,'12W':1699,'15W':1799},'RGB':{'9W':1799}},Large:{'Warm White':{'9W':1799},'Cool White':{'9W':1799,'12W':1999,'15W':2199},'RGB':{'9W':2199}}}},
  {id:'origami-lamp',category:'lamps',edition:'origami',name:'Origami Fold Lamp',code:'FK / LMP / ORG-01',type:'LIGHTING OBJECT',image:'https://images.unsplash.com/photo-1547908068-085fb1448212?auto=format&fit=crop&w=900&q=80',desc:'A sculptural ambient lamp shaped through folded geometry. Its faceted shade turns light into a quiet architectural presence.',variants:['Warm White','Cool White','RGB'],art:'visual-origami',prices:{Small:{'Warm White':{'9W':899},'Cool White':{'9W':899,'12W':1099,'15W':1299},'RGB':{'9W':1499}},Medium:{'Warm White':{'9W':1199},'Cool White':{'9W':1199,'12W':1399,'15W':1599},'RGB':{'9W':1799}}}},
  {id:'katha-madhubani',category:'lamps',edition:'katha',name:'Madhubani Light',code:'KTH / LMP / 01',type:'KATHA EDITION',image:'https://images.unsplash.com/photo-1766615984203-0516baae7574?auto=format&fit=crop&w=900&q=80',desc:'An art-led lighting object from the Katha series, bringing the visual language of traditional Indian folk art into a contemporary object.',variants:['Warm White','Cool White','RGB'],art:'visual-katha',prices:{Small:{'Warm White':{'9W':899},'Cool White':{'9W':899,'12W':1099,'15W':1299},'RGB':{'9W':1499}},Medium:{'Warm White':{'9W':1199},'Cool White':{'9W':1199,'12W':1399,'15W':1599},'RGB':{'9W':1799}}}},
  {id:'selfish-gods',category:'lamps',edition:'selfish',name:'Selfish Gods — No. 01',code:'FK / LMP / SG-01',type:'COLLECTIBLE LIGHT',image:'https://images.unsplash.com/photo-1752223638233-4c9545333f89?auto=format&fit=crop&w=900&q=80',desc:'A collectible lamp edition with a bold sculptural character. A distinct object within the FORMKALP lighting collection.',variants:['Warm White','Cool White','RGB'],art:'visual-gods',prices:{Small:{'Warm White':{'9W':899},'Cool White':{'9W':899,'12W':1099,'15W':1299},'RGB':{'9W':1499}},Medium:{'Warm White':{'9W':1199},'Cool White':{'9W':1199,'12W':1399,'15W':1599},'RGB':{'9W':1799}}}},
  {id:'corporate-gift-set',category:'gifting',edition:'',name:'Corporate Object Set',code:'FK / GFT / 001',type:'COMMERCIAL GIFTING',image:'https://images.unsplash.com/photo-1769738468486-3de85d2dc6b2?auto=format&fit=crop&w=900&q=80',desc:'A considered collection of branded desk and lifestyle objects for teams, launches, client gifting and special occasions.',variants:['Standard set','Custom branded'],art:'visual-gift'},
  {id:'custom-gift-object',category:'gifting',edition:'',name:'Custom Brand Keepsake',code:'FK / GFT / 002',type:'COMMERCIAL GIFTING',image:'https://images.unsplash.com/photo-1619596660337-9a9c32f956df?auto=format&fit=crop&w=900&q=80',desc:'A custom-designed keepsake developed around your brand identity, event or milestone. Bulk and personalisation enquiries welcome.',variants:['Custom design','Bulk order'],art:'visual-gift'},
  {id:'form-award',category:'trophies',edition:'',name:'Form Award — 01',code:'FK / TRP / 001',type:'TROPHY DESIGN',image:'https://images.unsplash.com/photo-1752223638233-4c9545333f89?auto=format&fit=crop&w=900&q=80',desc:'A contemporary recognition object with a strong geometric silhouette, designed for events, competitions and institutional awards.',variants:['Standard','Custom engraving'],art:'visual-trophy'},
  {id:'parametric-trophy',category:'trophies',edition:'',name:'Parametric Trophy',code:'FK / TRP / 002',type:'TROPHY DESIGN',image:'https://images.unsplash.com/photo-1766615984203-0516baae7574?auto=format&fit=crop&w=900&q=80',desc:'A sculptural award exploring rhythm, repetition and parametric form. Custom dimensions and finishes can be discussed.',variants:['Standard','Custom design'],art:'visual-trophy'},
  {id:'sculptural-vase',category:'homedecor',edition:'',name:'Sculptural Vessel',code:'FK / HOME / 001',type:'HOME DECOR',image:'https://images.unsplash.com/photo-1619596660337-9a9c32f956df?auto=format&fit=crop&w=900&q=80',desc:'A statement vessel designed as a small piece of spatial sculpture for shelves, consoles and considered interiors.',variants:['Small','Large'],art:'visual-home'},
  {id:'facet-planter',category:'homedecor',edition:'',name:'Facet Planter',code:'FK / HOME / 002',type:'HOME DECOR',image:'https://images.unsplash.com/photo-1769738468486-3de85d2dc6b2?auto=format&fit=crop&w=900&q=80',desc:'A faceted planter bringing a crisp geometric language to greenery and everyday living spaces.',variants:['Small','Medium','Large'],art:'visual-home'},
  {id:'modular-organiser',category:'office',edition:'',name:'Modular Desk Organiser',code:'FK / OFFICE / 001',type:'OFFICE ACCESSORY',image:'https://images.unsplash.com/photo-1547908068-085fb1448212?auto=format&fit=crop&w=900&q=80',desc:'A modular desktop organiser for the tools and small objects that shape your daily work ritual.',variants:['Single module','Set of three'],art:'visual-office'},
  {id:'form-pen-stand',category:'office',edition:'',name:'Form Pen Stand',code:'FK / OFFICE / 002',type:'OFFICE ACCESSORY',image:'https://images.unsplash.com/photo-1766615984203-0516baae7574?auto=format&fit=crop&w=900&q=80',desc:'A compact desk object with a sculptural profile, designed to make a useful everyday tool feel considered.',variants:['Graphite','Ivory','Custom colour'],art:'visual-office'},
  {id:'custom-object',category:'custom',edition:'',name:'Bespoke Object Development',code:'FK / CUSTOM / 001',type:'CUSTOM OBJECT',image:'https://images.unsplash.com/photo-1652342516776-6e5fd8b871ee?auto=format&fit=crop&w=900&q=80',desc:'Have an idea that does not fit a category? We can help develop, prototype and produce a custom object around your brief.',variants:['Concept development','Prototype','Production'],art:'visual-custom'}
 ];
 const categories={
  lamps:['Lamps & lighting.','Lighting shaped by form and story.'],
  gifting:['Commercial gifting.','Branded objects, thoughtful keepsakes and custom gifting for teams, events and clients.'],
  trophies:['Trophy designs.','Original recognition objects for competitions, institutions, launches and milestones.'],
  homedecor:['Home decor.','Sculptural accents and useful objects designed to bring character into everyday spaces.'],
  office:['Office accessories.','Considered tools and desktop objects for a more intentional workspace.'],
  custom:['Custom objects.','From a first idea to a physical object — developed around your specific brief.']
 };
 const $=selector=>root.querySelector(selector);
 const grid=$('#fk-store-product-grid'),detail=$('#fkProductDetail'),drawer=$('#fkOrderDrawer');
 const title=$('#fk-store-category-title'),description=$('#fk-store-category-description'),count=$('#fk-store-product-count'),editions=$('#fk-store-editions'),empty=$('#fk-store-empty');
 const searchInput=$('#storeSearchInput'),filteredCountEl=$('#storeFilteredCount');
 const sizeInput=$('#fkLampSize'),colourInput=$('#fkLampColour'),wattInput=$('#fkLampWattage'),qtyInput=$('#fkDetailQty');
 const bagCount=$('#fkBagCount'),orderItems=$('#fkOrderItems'),subtotalEl=$('#fkOrderSubtotal'),sendOrder=$('#fkSendOrder');
 const detailDialog=detail,drawerDialog=drawer?.querySelector('aside');
 const CART_KEY='formkalp-order-v1',MAX_QTY=99;
 let activeCategory='lamps',activeEdition='all',searchQuery='',current=null,editingIndex=-1,order=[],lastProductTrigger=null;
 let detailReturnFocus=null,drawerReturnFocus=null,lockedOverflow=null;

 const money=n=>'₹'+Number(n).toLocaleString('en-IN');
 const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const productById=id=>catalog.find(p=>p.id===id)||null;
 const validQty=value=>Math.min(MAX_QTY,Math.max(1,Number.isFinite(Number(value))?Math.floor(Number(value)):1));
 const lockScroll=()=>{if(lockedOverflow===null)lockedOverflow=document.body.style.overflow;document.body.style.overflow='hidden';};
 const unlockScroll=()=>{if(lockedOverflow!==null){document.body.style.overflow=lockedOverflow;lockedOverflow=null;}};
 const announce=message=>{let live=$('#fkStoreStatus');if(!live){live=document.createElement('p');live.id='fkStoreStatus';live.className='fk-v515-sr-only';live.setAttribute('role','status');live.setAttribute('aria-live','polite');root.appendChild(live);}live.textContent='';requestAnimationFrame(()=>{live.textContent=message;});};

 /* 08.2 — Rebuild every saved item from trusted catalogue data. Never trust stored prices. */
 function normaliseItem(raw){
  if(!raw||typeof raw!=='object'||typeof raw.id!=='string')return null;
  const qty=validQty(raw.qty);
  if(raw.id.startsWith('katha-custom')||raw.id==='katha-custom-lamp'){
   return {
     id: raw.id,
     name: typeof raw.name==='string'?raw.name:'Katha Custom Lithophane Lamp',
     variant: typeof raw.variant==='string'?raw.variant:'Standard · Warm White',
     qty,
     unitPrice: Number.isFinite(raw.unitPrice)?raw.unitPrice:1799,
     size: raw.size||'Large',
     colour: raw.colour||'Warm White',
     watts: raw.watts||'9W'
   };
  }
  const product=productById(raw.id);if(!product)return null;
  if(product.category==='lamps'){
   const size=raw.size,colour=raw.colour,watts=raw.watts;
   const price=product.prices?.[size]?.[colour]?.[watts];
   if(!Number.isFinite(price))return null;
   return {id:product.id,name:product.name,variant:`${size} · ${colour} · ${watts}`,qty,unitPrice:price,size,colour,watts};
  }
  if(typeof raw.variant!=='string'||!product.variants.includes(raw.variant))return null;
  return {id:product.id,name:product.name,variant:raw.variant,qty,unitPrice:null};
 }
 function restoreOrder(){
  try{
   const saved=JSON.parse(localStorage.getItem(CART_KEY)||'[]');
   if(!Array.isArray(saved))return [];
   return saved.map(normaliseItem).filter(Boolean);
  }catch(_){return [];}
 }
 const persistOrder=()=>{try{localStorage.setItem(CART_KEY,JSON.stringify(order));}catch(_){announce('Your order is available in this session, but browser storage is unavailable.');}};
 order=restoreOrder();

 /* 08.3 — Catalogue rendering, search and category filters. */
 function renderProducts(){
  const q=searchQuery.trim().toLowerCase();
  const list=q
   ?catalog.filter(p=>`${p.name} ${p.code} ${p.type} ${p.category} ${p.edition} ${p.desc}`.toLowerCase().includes(q))
   :catalog.filter(p=>p.category===activeCategory&&(activeCategory!=='lamps'||activeEdition==='all'||p.edition===activeEdition));
  grid.innerHTML=list.map(p=>`<button class="fk-store-product" type="button" data-product="${p.id}" aria-label="View ${esc(p.name)} options"><span class="fk-product-visual ${p.art}">${p.image?`<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" />`:'<i></i><b></b>'}</span><span class="fk-product-meta"><small>${esc(p.code)}</small><strong>${esc(p.name)}</strong><span>${esc(p.type)} · DESIGNED BY FORMKALP</span><em>VIEW OPTIONS <b>↗</b></em></span></button>`).join('');
  count.textContent=String(list.length).padStart(2,'0')+' OBJECTS';empty.hidden=list.length>0;editions.hidden=Boolean(q)||activeCategory!=='lamps';
  if(filteredCountEl)filteredCountEl.textContent=q?(list.length+(list.length===1?' Object found':' Objects found')):'All Objects';
  title.textContent=q?'Search results.':categories[activeCategory][0];
  description.textContent=q?`Showing matching objects across all FormKalp collections for "${searchQuery.trim()}".`:categories[activeCategory][1];
 }
 function setCategory(category,scroll=true){
  if(!categories[category])return;
  activeCategory=category;activeEdition='all';
  if(searchQuery){searchQuery='';if(searchInput)searchInput.value='';}
  root.querySelectorAll('.fk-store-category').forEach(button=>{const active=button.dataset.category===category;button.classList.toggle('is-selected',active);button.setAttribute('aria-pressed',String(active));});
  editions.querySelectorAll('button').forEach(button=>{const active=button.dataset.edition==='all';button.classList.toggle('is-active',active);button.setAttribute('aria-pressed',String(active));});
  renderProducts();
  if(scroll)$('#fk-store-products').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
 }
 function setEdition(edition){
  if(!['all','origami','katha','selfish'].includes(edition))return;
  activeEdition=edition;
  if(searchQuery){searchQuery='';if(searchInput)searchInput.value='';}
  editions.querySelectorAll('button').forEach(button=>{const active=button.dataset.edition===edition;button.classList.toggle('is-active',active);button.setAttribute('aria-pressed',String(active));});
  renderProducts();
 }
 searchInput?.addEventListener('input',e=>{
  searchQuery=e.target.value||'';
  renderProducts();
 });

 /* 08.4 — Product configuration, validation and detail state. */
 function lampSelection(){
  if(!current?.prices)return null;
  const size=sizeInput.value,colour=colourInput.value,watts=wattInput.value;
  const price=current.prices?.[size]?.[colour]?.[watts];
  if(!Number.isFinite(price))return null;
  return {size,colour,watts,price,variant:`${size} · ${colour} · ${watts}`};
 }
 function updateLampPrice(){
  if(!current?.prices)return;
  const size=sizeInput.value,colour=colourInput.value,allowed=Object.keys(current.prices?.[size]?.[colour]||{}),previous=wattInput.value;
  wattInput.innerHTML=allowed.map(value=>`<option value="${esc(value)}">${esc(value)}</option>`).join('');
  wattInput.value=allowed.includes(previous)?previous:(allowed[0]||'');
  const selection=lampSelection();
  $('#fkLivePrice').textContent=selection?money(selection.price):'Unavailable';
  $('#fkPriceNote').textContent=selection?`${selection.size} · ${selection.colour} · ${selection.watts}`:'Please choose a valid configuration';
  $('#fkAddToBag').disabled=!selection;
 }
 function showStorePage(){
  ['.fk-store-hero','#fk-store-intro','#fk-store-collections','#fk-store-products','.fk-store-note','.fk-store-contact'].forEach(selector=>{const element=$(selector);if(element)element.hidden=false;});
 }
 function activateProductsPage(){
  const page=root.closest('main > .combined-page');
  if(!page)return;
  document.querySelectorAll('main > .combined-page').forEach(item=>{const active=item===page;item.classList.toggle('active',active);item.setAttribute('aria-hidden',String(!active));item.hidden=!active;});
  document.querySelectorAll('.fk-glass-nav-links a, .fk-nav-pills a, .fk-drawer-links a').forEach(link=>{
   const dop=(link.getAttribute('data-open-page')||'').split('#')[0];
   const href=(link.getAttribute('href')||'').replace('#','');
   link.classList.toggle('active',dop===page.id||href===page.id);
  });
  window.fkAfterPageActivated?.(page.id);
 }
 function setDetailOpen(open){
  detail.classList.toggle('is-open',open);detail.setAttribute('aria-hidden',String(!open));
  if('inert'in detail)detail.inert=!open;
 }
 function openProduct(id,{push=true,editIndex=-1,focus=true}={}){
  const product=productById(id);if(!product)return false;
  activateProductsPage();current=product;
  $('#fkDetailTitle').textContent=product.name;$('#fkDetailCode').textContent=product.code;$('#fkDetailCategory').textContent=product.type;$('#fkDetailDescription').textContent=product.desc;
  const priceIntro=$('.fk-detail-price');
  if(priceIntro)priceIntro.innerHTML=product.category==='lamps'?'CONFIGURE YOUR OBJECT<span>Choose size, light colour and wattage below</span>':'PRICE ON REQUEST<span>Final pricing confirmed after selection</span>';
  $('#fkDetailEdition').textContent=product.edition?product.edition.toUpperCase()+' EDITION':'FORMKALP ORIGINAL';
  const art=$('#fkDetailArt');art.className='fk-detail-art '+product.art;art.innerHTML='<i class="fk-detail-glow"></i><b></b>';
  const lamp=product.category==='lamps';$('#fkLampConfig').hidden=!lamp;$('#fkNonLampConfig').hidden=lamp;
  const editing=editIndex>=0?order[editIndex]:null;editingIndex=editing?editIndex:-1;
  if(lamp){
   sizeInput.value=editing?.size||'Small';colourInput.value=editing?.colour||'Warm White';updateLampPrice();
   if(editing?.watts)wattInput.value=editing.watts;updateLampPrice();
  }else{
   const select=$('#fkDetailVariant');select.innerHTML=product.variants.map(value=>`<option value="${esc(value)}">${esc(value)}</option>`).join('');
   if(editing?.variant)select.value=editing.variant;
   $('#fkAddToBag').disabled=false;
  }
  qtyInput.value=editing?editing.qty:1;
  $('#fkAddToBag').firstChild.textContent=editing?'UPDATE ORDER ITEM':'ADD TO ORDER ENQUIRY';
  ['.fk-store-hero','#fk-store-intro','#fk-store-collections','#fk-store-products','.fk-store-note','.fk-store-contact'].forEach(selector=>{const element=$(selector);if(element)element.hidden=true;});
  if(!detail.classList.contains('is-open'))detailReturnFocus=lastProductTrigger?.isConnected?lastProductTrigger:document.activeElement;
  setDetailOpen(true);window.scrollTo({top:0,behavior:'instant'});
  if(push){const hash='#product-'+product.id;if(location.hash!==hash)history.pushState({fkProduct:product.id},'',hash);}
  if(focus)$('#fkDetailBack').focus({preventScroll:true});
  return true;
 }
 function closeProduct({replace=true,restoreFocus=true}={}){
  if(!detail.classList.contains('is-open'))return;
  editingIndex=-1;$('#fkAddToBag').firstChild.textContent='ADD TO ORDER ENQUIRY';setDetailOpen(false);showStorePage();current=null;
  if(replace&&location.hash.startsWith('#product-'))history.replaceState({formkalp:true},'', '#products');
  if(restoreFocus&&detailReturnFocus?.isConnected)detailReturnFocus.focus({preventScroll:true});
  detailReturnFocus=null;
 }
 function routeProductHash(){
  if(location.hash.startsWith('#product-')){
   let id;try{id=decodeURIComponent(location.hash.slice('#product-'.length));}catch(_){id='';}
   if(!openProduct(id,{push:false,focus:false})){
    history.replaceState({formkalp:true},'', '#products');showStorePage();activateProductsPage();
   }
  }else if(detail.classList.contains('is-open'))closeProduct({replace:false,restoreFocus:false});
 }

 /* 08.5 — Order list, totals and enquiry payload. */
 function renderOrder(){
  const totalQty=order.reduce((sum,item)=>sum+item.qty,0);bagCount.textContent=String(totalQty);
  bagCount.setAttribute('aria-label',`${totalQty} items in order enquiry`);
  orderItems.innerHTML=order.length?order.map((item,index)=>`<div class="fk-order-item" data-order-index="${index}">
   <div class="fk-order-copy"><b>${esc(item.name)}</b><small>${esc(item.variant)} · Qty ${item.qty}</small>
    <span class="fk-line-unit">${item.unitPrice===null?'Price on request':money(item.unitPrice)+' each'}</span>
    <strong class="fk-line-price">${item.unitPrice===null?'Price on request':money(item.unitPrice*item.qty)}</strong></div>
   <div class="fk-order-actions"><div class="fk-cart-qty" aria-label="Quantity controls">
    <button type="button" data-qty="-1" data-index="${index}" aria-label="Decrease quantity of ${esc(item.name)}">−</button><span>${item.qty}</span>
    <button type="button" data-qty="1" data-index="${index}" aria-label="Increase quantity of ${esc(item.name)}">+</button></div>
    <button type="button" data-edit="${index}">EDIT</button><button type="button" data-remove="${index}">REMOVE</button></div></div>`).join(''):'<p>Your order list is empty.</p>';
  const priced=order.filter(item=>Number.isFinite(item.unitPrice)),unknown=order.length-priced.length;
  const subtotal=priced.reduce((sum,item)=>sum+item.unitPrice*item.qty,0);
  const label=subtotalEl.previousElementSibling;if(label)label.textContent=unknown?'PRICED ITEMS SUBTOTAL':'ESTIMATED SUBTOTAL';
  subtotalEl.textContent=priced.length?money(subtotal):(order.length?'Price on request':'₹0');
  const lines=['Hello FORMKALP,','','I would like to enquire about the following products:','',
   ...order.map((item,index)=>`${index+1}. ${item.name}\n   Configuration: ${item.variant}\n   Quantity: ${item.qty}\n   Unit price: ${item.unitPrice===null?'Price on request':money(item.unitPrice)}\n   Line total: ${item.unitPrice===null?'To be quoted':money(item.unitPrice*item.qty)}`),
   '',unknown?`Priced items subtotal (excludes ${unknown} item${unknown===1?'':'s'} awaiting quotation): ${money(subtotal)}`:`Estimated subtotal: ${money(subtotal)}`,
   'Final availability, customisation, delivery and any applicable charges to be confirmed by FORMKALP.','','Please share the next steps.'];
  sendOrder.href=order.length?'mailto:studio@formkalp.com?subject='+encodeURIComponent('FORMKALP Order Enquiry')+'&body='+encodeURIComponent(lines.join('\n')):'#';
  sendOrder.setAttribute('aria-disabled',String(!order.length));sendOrder.tabIndex=order.length?0:-1;
  persistOrder();
 }
 function openDrawer(){
  if(!order.length){announce('Your order list is empty. Add a product before opening the order enquiry.');return;}
  drawerReturnFocus=document.activeElement;drawer.classList.add('is-open');drawer.setAttribute('aria-hidden','false');
  if('inert'in drawer)drawer.inert=false;lockScroll();$('#fkCloseBagX').focus({preventScroll:true});
 }
 function closeDrawer({restoreFocus=true}={}){
  if(!drawer.classList.contains('is-open'))return;
  drawer.classList.remove('is-open');drawer.setAttribute('aria-hidden','true');if('inert'in drawer)drawer.inert=true;unlockScroll();
  if(restoreFocus&&drawerReturnFocus?.isConnected)drawerReturnFocus.focus({preventScroll:true});drawerReturnFocus=null;
 }
 function addCurrentItem(){
  if(!current)return;
  const qty=validQty(qtyInput.value),lamp=current.category==='lamps';
  const selection=lamp?lampSelection():{variant:$('#fkDetailVariant').value,price:null};
  if(!selection||!selection.variant){announce('Please select a valid product configuration.');return;}
  const item=lamp?{id:current.id,name:current.name,variant:selection.variant,qty,unitPrice:selection.price,size:selection.size,colour:selection.colour,watts:selection.watts}:{id:current.id,name:current.name,variant:selection.variant,qty,unitPrice:null};
  if(editingIndex>=0&&order[editingIndex])order[editingIndex]=item;
  else{const existing=order.find(entry=>entry.id===item.id&&entry.variant===item.variant);if(existing)existing.qty=Math.min(MAX_QTY,existing.qty+qty);else order.push(item);}
  const returnTarget=lastProductTrigger?.isConnected?lastProductTrigger:detailReturnFocus;editingIndex=-1;renderOrder();closeProduct({replace:true,restoreFocus:false});openDrawer();drawerReturnFocus=returnTarget;announce(`${item.name} added to your order enquiry.`);
 }

 /* 08.6 — Events. Clean delegation on catalogue root and body-mounted order drawer. */
 const closeBagBtn=drawer?.querySelector('#fkCloseBag');
 const closeBagXBtn=drawer?.querySelector('#fkCloseBagX');
 if(drawer&&drawer.parentElement!==document.body){
  document.body.appendChild(drawer);
 }
 function handleDrawerActionClick(event){
  const edit=event.target.closest('[data-edit]');if(edit){const index=Number(edit.dataset.edit),item=order[index],returnTarget=(lastProductTrigger?.isConnected?lastProductTrigger:(detailReturnFocus?.isConnected?detailReturnFocus:drawerReturnFocus));if(item){closeDrawer({restoreFocus:false});openProduct(item.id,{push:true,editIndex:index});detailReturnFocus=returnTarget;}return;}
  const quantity=event.target.closest('[data-qty]');if(quantity){const index=Number(quantity.dataset.index),item=order[index];if(item){item.qty=validQty(item.qty+Number(quantity.dataset.qty));renderOrder();announce(`${item.name} quantity updated to ${item.qty}.`);}return;}
  const remove=event.target.closest('[data-remove]');if(remove){const index=Number(remove.dataset.remove),item=order[index];if(item){order.splice(index,1);renderOrder();announce(`${item.name} removed from your order enquiry.`);if(!order.length)closeDrawer();}}
 }
 drawer?.addEventListener('click',handleDrawerActionClick);
 root.addEventListener('click',event=>{
  const category=event.target.closest('.fk-store-category[data-category]');if(category){setCategory(category.dataset.category);return;}
  const edition=event.target.closest('[data-edition]');if(edition){setEdition(edition.dataset.edition);return;}
  const card=event.target.closest('[data-product]');if(card){lastProductTrigger=card;openProduct(card.dataset.product);return;}
  handleDrawerActionClick(event);
 });
 sizeInput.addEventListener('change',updateLampPrice);colourInput.addEventListener('change',updateLampPrice);wattInput.addEventListener('change',updateLampPrice);
 $('#fkDetailBack').addEventListener('click',()=>closeProduct());$('#fkOpenBag').addEventListener('click',openDrawer);
 closeBagBtn?.addEventListener('click',()=>closeDrawer());closeBagXBtn?.addEventListener('click',()=>closeDrawer());
 $('#fkQtyMinus').addEventListener('click',()=>{qtyInput.value=Math.max(1,validQty(qtyInput.value)-1);});
 $('#fkQtyPlus').addEventListener('click',()=>{qtyInput.value=Math.min(MAX_QTY,validQty(qtyInput.value)+1);});
 $('#fkAddToBag').addEventListener('click',addCurrentItem);
 sendOrder.addEventListener('click',event=>{if(!order.length){event.preventDefault();announce('Your order list is empty. Add a product before sending an enquiry.');}});
 window.addEventListener('popstate',routeProductHash);window.addEventListener('hashchange',routeProductHash);
 document.addEventListener('keydown',event=>{
  if(event.key==='Escape'){
   if(drawer.classList.contains('is-open')){event.preventDefault();closeDrawer();}
   else if(detail.classList.contains('is-open')){event.preventDefault();closeProduct();}
   return;
  }
  const dialog=drawer.classList.contains('is-open')?drawerDialog:(detail.classList.contains('is-open')?detailDialog:null);
  if(event.key!=='Tab'||!dialog)return;
  const focusables=[...dialog.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(el=>!el.hidden&&el.getAttribute('aria-hidden')!=='true');
  if(!focusables.length){event.preventDefault();dialog.focus();return;}
  const first=focusables[0],last=focusables[focusables.length-1];
  if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
  else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
 });

 /* Dialog semantics are added without changing the visual presentation. */
 detail.setAttribute('role','dialog');detail.setAttribute('aria-modal','true');detail.setAttribute('aria-labelledby','fkDetailTitle');detail.tabIndex=-1;
 if(drawer){drawer.setAttribute('aria-hidden','true');if('inert'in drawer)drawer.inert=true;}
 if(drawerDialog){drawerDialog.setAttribute('role','dialog');drawerDialog.setAttribute('aria-modal','true');drawerDialog.setAttribute('aria-labelledby','fkOrderDialogTitle');drawerDialog.tabIndex=-1;}
 const drawerTitle=drawer?.querySelector('.fk-order-head h2');if(drawerTitle)drawerTitle.id='fkOrderDialogTitle';
 root.querySelectorAll('.fk-store-category').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.category==='lamps')));
 editions.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.edition==='all')));
 window.fkStore = {
  addCustomItem: function(customItem){
   if(!customItem||!customItem.name)return;
   const qty=validQty(customItem.qty||1);
   const item={
    id: customItem.id||('katha-custom-'+Date.now()),
    name: customItem.name,
    variant: customItem.variant||'Custom Specification',
    qty,
    unitPrice: Number.isFinite(customItem.price)?customItem.price:(Number.isFinite(customItem.unitPrice)?customItem.unitPrice:1799),
    size: customItem.size||'Large',
    colour: customItem.colour||'Warm White',
    watts: customItem.watts||'9W'
   };
   const existing=order.find(entry=>entry.id===item.id&&entry.variant===item.variant);
   if(existing)existing.qty=Math.min(MAX_QTY,existing.qty+qty);
   else order.push(item);
   renderOrder();openDrawer();
   announce(`${item.name} added to your order enquiry.`);
  },
  renderOrder,openDrawer,closeDrawer
 };
 renderProducts();renderOrder();
 if(location.hash.startsWith('#product-'))routeProductHash();
})();

/* FormLab tabs and embedded applications are initialized by fk-formlab-runtime. */

