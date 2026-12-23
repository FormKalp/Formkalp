
(() => {
  'use strict';
  const root = document.getElementById('fkPanelKatha');
  if (!root || root.dataset.v11NavigationReady === 'true') return;
  root.dataset.v11NavigationReady = 'true';
  const KEY = 'formkalp-katha-designs-v1';
  const navButtons = [...root.querySelectorAll('[data-katha-nav]')];
  if (!navButtons.length) return;

  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }[ch]));
  const readDesigns = () => {
    try {
      const value = JSON.parse(localStorage.getItem(KEY) || '[]');
      return Array.isArray(value) ? value.filter(item => item && item.id && item.name) : [];
    } catch (_) { return []; }
  };
  const saveDesigns = value => {
    try { localStorage.setItem(KEY, JSON.stringify(value.slice(0, 50))); return true; }
    catch (_) { return false; }
  };
  let activeView = 'create';

  const overlay = document.createElement('section');
  overlay.id = 'fkKathaUtilityView';
  overlay.hidden = true;
  overlay.setAttribute('aria-live', 'polite');
  overlay.style.cssText = 'position:absolute;inset:0;z-index:90;overflow:auto;background:var(--fk-surface,var(--fk-bg,#141720));color:var(--fk-text,#f3f4f6);padding:clamp(16px,3vw,32px);';
  const layout = root.querySelector('.fk-katha-layout') || root;
  if (getComputedStyle(layout).position === 'static') layout.style.position = 'relative';
  layout.appendChild(overlay);

  const createButton = (label, action, extra='') =>
    `<button type="button" data-katha-action="${esc(action)}" ${extra}
      style="min-height:44px;padding:11px 16px;border:1px solid var(--fk-line-bright,rgba(255,255,255,.18));border-radius:12px;background:var(--fk-card-bg,var(--fk-glass-card,rgba(255,255,255,.06)));color:inherit;font:inherit;cursor:pointer">${label}</button>`;
  const shell = (eyebrow,title,description,content) => `
    <div style="max-width:980px;margin:0 auto">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap">
        <div><small style="letter-spacing:.16em;opacity:.65">KATHA CUSTOM / ${eyebrow}</small>
        <h2 style="font-size:clamp(28px,5vw,44px);margin:10px 0">${title}</h2>
        <p style="max-width:620px;line-height:1.65;opacity:.75">${description}</p></div>
        ${createButton('← Back to Create','create')}
      </div>
      <div style="margin-top:28px">${content}</div>
    </div>`;

  function currentConfig() {
    const selected = selector => root.querySelector(selector + '.is-selected');
    return {
      series: selected('[data-series]')?.dataset.series || 'india',
      size: selected('[data-katha-size]')?.dataset.kathaSize || 'Large (130 × 130 × 220 mm)',
      light: selected('[data-katha-light]')?.dataset.kathaLight || 'Warm White'
    };
  }
  function applyConfig(config) {
    const series = root.querySelector(`[data-series="${CSS.escape(config.series || 'india')}"]`);
    const size = [...root.querySelectorAll('[data-katha-size]')].find(el => el.dataset.kathaSize === config.size);
    const light = [...root.querySelectorAll('[data-katha-light]')].find(el => el.dataset.kathaLight === config.light);
    series?.click(); size?.click(); light?.click();
    show('create');
  }
  function show(view) {
    activeView = view;
    navButtons.forEach(button => {
      const active = button.dataset.kathaNav === view;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-current', active ? 'page' : 'false');
    });
    overlay.hidden = view === 'create';
    if (view === 'create') return;

    if (view === 'designs') {
      const designs = readDesigns();
      const cards = designs.length ? designs.map(item => `
        <article style="border:1px solid var(--fk-line-bright,rgba(255,255,255,.18));border-radius:14px;padding:18px;background:var(--fk-card-bg,var(--fk-glass-card,rgba(255,255,255,.06)));display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap">
          <div><strong>${esc(item.name)}</strong><p style="margin:7px 0 0;opacity:.7;font-size:13px">${esc(item.config.size)} · ${esc(item.config.light)} · ${esc(item.config.series)}</p>
          <small style="opacity:.55">${esc(new Date(item.updatedAt).toLocaleString())}</small></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">${createButton('Load','load:'+item.id)}${createButton('Delete','delete:'+item.id)}</div>
        </article>`).join('') : '<p style="opacity:.7">No saved designs yet. Save your current lamp configuration to find it here.</p>';
      overlay.innerHTML = shell('MY DESIGNS','Your saved designs.','Save and reopen lamp configurations on this device. Saved designs stay in this browser; they are not uploaded to a cloud account.',
        `<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:20px">${createButton('＋ Save Current Design','save')}</div><div style="display:grid;gap:12px">${cards}</div>`);
    } else if (view === 'templates' || view === 'gallery') {
      const templates = [
        ['india','Incredible India','Monuments and architectural motifs'],
        ['madhubani','Madhubani','Folk-art inspired patterns'],
        ['warli','Warli Art','Geometric storytelling motifs'],
        ['devotional','Devotional','Sacred and contemplative motifs']
      ];
      const cards = templates.map(([id,name,desc]) => `
        <button type="button" data-katha-template="${id}" style="text-align:left;border:1px solid var(--fk-line-bright,rgba(255,255,255,.18));border-radius:16px;padding:20px;background:var(--fk-card-bg,var(--fk-glass-card,rgba(255,255,255,.06)));color:inherit;cursor:pointer;min-height:125px">
          <small style="opacity:.6;letter-spacing:.12em">KATHA / ${id.toUpperCase()}</small><strong style="display:block;font-size:19px;margin:12px 0 6px">${name}</strong><span style="opacity:.7;font-size:13px">${desc}</span>
        </button>`).join('');
      overlay.innerHTML = shell(view.toUpperCase(),view === 'templates' ? 'Start with a template.' : 'Explore the Katha gallery.',
        'Choose a series to apply it to the live lamp preview. These are built-in procedural previews, not finished production artwork.',
        `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:14px">${cards}</div>`);
    } else if (view === 'guide') {
      overlay.innerHTML = shell('HOW IT WORKS','From image to illuminated object.','Configure a lamp preview and prepare a design enquiry. The current preview is illustrative; it does not yet generate a manufacturing-ready lithophane mesh.',
        `<ol style="line-height:2;padding-left:22px"><li>Choose a cultural art series or upload a photograph.</li><li>Select the lamp size and lighting option.</li><li>Rotate the preview and switch the light on or off.</li><li>Save the configuration under My Designs.</li><li>Add the configuration to your order enquiry.</li></ol>
        <p style="padding:14px;border:1px solid #c58a3a;border-radius:12px;background:#c58a3a12">Manufacturing note: STL/3MF lithophane generation and validated print geometry are not included in this release.</p>`);
    }
  }

  navButtons.forEach(button => button.addEventListener('click', () => show(button.dataset.kathaNav)));
  overlay.addEventListener('click', event => {
    const template = event.target.closest('[data-katha-template]');
    if (template) {
      const target = root.querySelector(`[data-series="${CSS.escape(template.dataset.kathaTemplate)}"]`);
      target?.click(); show('create'); return;
    }
    const actionButton = event.target.closest('[data-katha-action]');
    if (!actionButton) return;
    const action = actionButton.dataset.kathaAction;
    if (action === 'create') { show('create'); return; }
    if (action === 'save') {
      const name = window.prompt('Name this Katha design:', 'My Katha Lamp');
      if (!name || !name.trim()) return;
      const designs = readDesigns();
      designs.unshift({id:'katha-'+Date.now(),name:name.trim().slice(0,60),config:currentConfig(),updatedAt:new Date().toISOString()});
      if (!saveDesigns(designs)) { window.alert('Could not save this design. Browser storage may be full.'); return; }
      show('designs'); return;
    }
    if (action.startsWith('load:')) {
      const item = readDesigns().find(entry => entry.id === action.slice(5));
      if (item) applyConfig(item.config || {});
      return;
    }
    if (action.startsWith('delete:')) {
      const id = action.slice(7);
      saveDesigns(readDesigns().filter(entry => entry.id !== id));
      show('designs');
    }
  });

  // Start in Create Lamp and normalise active state.
  show('create');
})();
