'use client';

import React, { useEffect } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import AOS from 'aos';

export default function ScriptsLoader() {
  const pathname = usePathname();
  const isLabRoute = pathname?.startsWith('/lab');

  useEffect(() => {
    // 1. Sync theme on mount across both <html> and <body>
    try {
      const v = localStorage.getItem('formkalp-theme');
      const isLight = (v === 'light' || v === 'day' || v === 'light-silver');
      const mode = isLight ? 'light' : 'dark';
      document.documentElement.classList.toggle('theme-light', isLight);
      document.documentElement.classList.toggle('theme-dark', !isLight);
      document.documentElement.setAttribute('data-theme', mode);
      document.body.classList.toggle('theme-light', isLight);
      document.body.classList.toggle('theme-dark', !isLight);
      document.body.setAttribute('data-theme', mode);
      document.documentElement.style.colorScheme = mode;
    } catch (e) {}

    if (isLabRoute) return;

    // 2. Initialize AOS (Animate On Scroll)
    const initAOS = () => {
      const targets = document.querySelectorAll(
        'section, .section, .fk-glass-card, .lr5-project-card, .fk-store-card, .lr5-hero-copy, h1, h2, .capabilities, .brands, .work-strip'
      );
      targets.forEach((el, idx) => {
        if (!el.getAttribute('data-aos')) {
          el.setAttribute('data-aos', idx % 4 === 2 ? 'zoom-in' : 'fade-up');
          el.setAttribute('data-aos-duration', '750');
          el.setAttribute('data-aos-once', 'false');
          el.setAttribute('data-aos-mirror', 'true');
        }
      });

      AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: false,
        mirror: true,
        offset: 50,
        delay: 30,
      });

      AOS.refresh();
    };

    const aosTimer = setTimeout(initAOS, 200);

    // Sync FormLab sub-tab & AOS after page changes (called by Runtime 06 or fallback below)
    const afterPageActivated = (pageId: string, tabTarget?: string | null) => {
      if (pageId === 'formlab') {
        const tab = tabTarget || 'play';
        (window as unknown as { __fkRequestedFormLabTab?: string }).__fkRequestedFormLabTab = tab;
        setTimeout(() => {
          const tabBtn = document.querySelector<HTMLElement>(`#formlab [role="tab"][data-fl-tab="${tab}"]`);
          if (tabBtn) tabBtn.click();
          if ((window as any).fkActivateFormLabTab) {
            (window as any).fkActivateFormLabTab(tab);
          }
        }, 60);
      }
      setTimeout(() => {
        AOS.refreshHard();
      }, 150);
    };
    (window as any).fkAfterPageActivated = afterPageActivated;

    // Fallback page activation when Runtime 06 is not active yet
    const activatePage = (pageId: string, tabTarget?: string | null) => {
      const pageEl = document.getElementById(pageId);
      if (!pageEl || !pageEl.classList.contains('combined-page')) return;

      document.querySelectorAll('.combined-page').forEach(p => {
        p.classList.remove('active');
        p.setAttribute('aria-hidden', 'true');
        p.setAttribute('hidden', '');
      });
      pageEl.classList.add('active');
      pageEl.setAttribute('aria-hidden', 'false');
      pageEl.removeAttribute('hidden');

      document.querySelectorAll('[data-open-page]').forEach(link => {
        const dop = link.getAttribute('data-open-page') || '';
        const match = dop === pageId || dop.split('#')[0] === pageId;
        link.classList.toggle('active', match);
      });

      const drawer = document.getElementById('fkMobileDrawer');
      if (drawer) {
        drawer.classList.remove('is-open', 'open');
        drawer.setAttribute('aria-hidden', 'true');
        if ('inert' in drawer) (drawer as HTMLElement & { inert: boolean }).inert = true;
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
      afterPageActivated(pageId, tabTarget);
    };

    const handleNavClick = (e: MouseEvent) => {
      if ((window as any).__fkRuntime06Ready) return;
      const target = (e.target as HTMLElement).closest('[data-open-page]');
      if (!target) return;
      const raw = target.getAttribute('data-open-page') || '';
      const [pageId] = raw.split('#');
      if (!pageId) return;

      const pageEl = document.getElementById(pageId);
      if (pageEl && pageEl.classList.contains('combined-page')) {
        e.preventDefault();
        const tabTarget = target.getAttribute('data-open-tab');
        activatePage(pageId, tabTarget);

        if (window.location.hash !== '#' + pageId) {
          window.history.pushState({ formkalp: true }, '', '#' + pageId);
        }
      }
    };

    document.addEventListener('click', handleNavClick);

    const handleHash = () => {
      if ((window as any).__fkRuntime06Ready) return;
      const raw = window.location.hash.replace('#', '');
      if (!raw) return;
      if (document.getElementById(raw)?.classList.contains('combined-page')) {
        activatePage(raw);
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    window.addEventListener('popstate', handleHash);

    // Preload Contour Studio source cleanly and share promise with fk-formlab-runtime
    if (!document.getElementById('fkContourStudioSource')) {
      const contourPromise = fetch('/contour-studio-source.json')
        .then(res => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.text();
        })
        .then(data => {
          if (!document.getElementById('fkContourStudioSource')) {
            const sc = document.createElement('script');
            sc.type = 'application/json';
            sc.id = 'fkContourStudioSource';
            sc.textContent = data;
            document.body.appendChild(sc);
          }
          return data;
        })
        .catch(err => {
          console.error('Error loading contour studio source:', err);
          return '';
        });
      (window as unknown as { __fkContourSourcePromise?: Promise<string> }).__fkContourSourcePromise = contourPromise;
    }

    return () => {
      clearTimeout(aosTimer);
      document.removeEventListener('click', handleNavClick);
      window.removeEventListener('hashchange', handleHash);
      window.removeEventListener('popstate', handleHash);
    };
  }, [isLabRoute]);

  if (isLabRoute) {
    return null;
  }

  return (
    <>
      <Script src="/scripts/formkalp-unified-runtime-restored.js" strategy="afterInteractive" />
      <Script src="/scripts/script-2.js" strategy="afterInteractive" />
      <Script id="fk-lab-runtime" src="/scripts/fk-formlab-runtime.js" strategy="lazyOnload" />
      <Script id="fk-lab-hotfix" src="/scripts/fk-formlab-tab-hotfix-runtime.js" strategy="lazyOnload" />
      <Script src="/scripts/fk-v11-katha-navigation.js" strategy="lazyOnload" />
    </>
  );
}
