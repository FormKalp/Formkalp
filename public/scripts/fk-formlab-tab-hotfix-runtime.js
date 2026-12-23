
(() => {
  if (window.__fkFormLabTabHotfixInstalled) return;
  window.__fkFormLabTabHotfixInstalled = true;

  function activateFormLabTab(name, focus = false) {
    const root = document.getElementById('formlab');
    if (!root) return false;
    const tab = root.querySelector('[role="tab"][data-fl-tab="' + name + '"]');
    const panel = root.querySelector('[data-fl-panel="' + name + '"]');
    if (!tab || !panel) return false;

    root.querySelectorAll('[role="tab"][data-fl-tab]').forEach(button => {
      const active = button === tab;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', String(active));
      button.setAttribute('tabindex', active ? '0' : '-1');
    });
    root.querySelectorAll('[data-fl-panel]').forEach(section => {
      const active = section === panel;
      section.hidden = !active;
      section.classList.toggle('is-active', active);
    });

    if (focus) tab.focus({ preventScroll: true });
    return true;
  }

  // Capture phase updates visible selection before bubbling; main runtime handles lazy init & arrow keys.
  document.addEventListener('click', event => {
    const trigger = event.target && event.target.closest
      ? event.target.closest('#formlab [data-fl-tab]') : null;
    if (!trigger) return;
    const name = trigger.getAttribute('data-fl-tab');
    activateFormLabTab(name);
    // If user clicked a launcher card rather than the tablist button itself, delegate click to the real tab so lazy init runs.
    if (trigger.getAttribute('role') !== 'tab') {
      const realTab = document.querySelector('#formlab [role="tab"][data-fl-tab="' + name + '"]');
      if (realTab) realTab.click();
    }
  }, true);

  document.addEventListener('keydown', event => {
    if (window.__fkFormLabRuntimeInstalled) return;
    const tab = event.target && event.target.closest
      ? event.target.closest('#formlab [role="tab"][data-fl-tab]') : null;
    if (!tab) return;
    const tabs = Array.from(document.querySelectorAll('#formlab [role="tab"][data-fl-tab]'));
    const index = tabs.indexOf(tab);
    let next = null;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next !== null) {
      event.preventDefault();
      activateFormLabTab(tabs[next].dataset.flTab, true);
    }
  });

  window.fkActivateFormLabTab = activateFormLabTab;

  // Normalize the initial state and support direct links into FormLab.
  const normalize = () => {
    const root = document.getElementById('formlab');
    if (!root) return;
    const requested = window.__fkRequestedFormLabTab;
    const selected = root.querySelector('[role="tab"][data-fl-tab][aria-selected="true"]');
    activateFormLabTab(requested || selected?.dataset.flTab || 'play');
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', normalize, { once: true });
  } else {
    normalize();
  }
})();
