'use client';

import React from 'react';

export default function Footer() {
  const navigateToHomeAnchor = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    const homePage = document.getElementById('home');
    const wasHidden = Boolean(homePage && (homePage.hasAttribute('hidden') || !homePage.classList.contains('active')));
    if (homePage && wasHidden) {
      document.querySelectorAll('main > .combined-page').forEach((p) => {
        const active = p === homePage;
        p.classList.toggle('active', active);
        p.setAttribute('aria-hidden', String(!active));
        if (active) p.removeAttribute('hidden');
        else p.setAttribute('hidden', '');
      });
      document.querySelectorAll('.fk-glass-nav-links a, .fk-nav-pills a, .fk-drawer-links a').forEach((link) => {
        const dop = (link.getAttribute('data-open-page') || '').split('#')[0];
        const href = (link.getAttribute('href') || '').replace('#', '');
        link.classList.toggle('active', dop === 'home' || href === 'home');
      });
      (window as unknown as { fkAfterPageActivated?: (id: string) => void }).fkAfterPageActivated?.('home');
    }
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      e.preventDefault();
      if (window.location.hash !== '#' + targetId) {
        window.history.pushState({ formkalp: true }, '', '#' + targetId);
      }
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="fk-luxury-footer"
      id="footer"
      style={{ background: 'transparent', border: 'none', boxShadow: 'none' }}
    >
      <div className="fk-footer-shell">
        <div className="fk-footer-top">
          <div className="fk-footer-brand-block">
            <div className="fk-footer-logo-row">
              <svg viewBox="0 0 40 40" width="24" height="24" aria-hidden="true">
                <path d="M2 2h35L25 14H14v24H2z" fill="#ffffff" />
                <path d="M17 17h15L17 32z" fill="#e63946" />
              </svg>
              <span className="fk-footer-brand-name">FORMKALP</span>
            </div>
            <p className="fk-footer-tagline">
              The Era of New Forms — Computational Architecture, 3D Fabrication &amp; Spatial Craft.
            </p>
          </div>

          <div className="fk-footer-cta-block">
            <span className="fk-footer-status-pill">
              <span className="fk-footer-dot" /> ACCEPTING 2026 COMMISSIONS
            </span>
            <a
              href="#contact"
              className="fk-footer-cta-btn"
              onClick={(e) => navigateToHomeAnchor(e, 'contact')}
            >
              <span>Start a Project</span>
              <span>↗</span>
            </a>
          </div>
        </div>

        <div className="fk-footer-grid">
          <div className="fk-footer-col">
            <span className="fk-footer-col-title">EXPLORE</span>
            <a href="#home" data-open-page="home">Home</a>
            <a href="#manifesto" data-open-page="manifesto">Manifesto</a>
            <a href="#lazy-rchitect" data-open-page="lazy-rchitect">Architecture &amp; Interior</a>
            <a href="#products" data-open-page="products">Products</a>
          </div>

          <div className="fk-footer-col">
            <span className="fk-footer-col-title">FORMLAB</span>
            <a href="#formlab" data-open-page="formlab" data-open-tab="play">01 / STACK Arcade</a>
            <a href="#formlab" data-open-page="formlab" data-open-tab="studio">02 / 3D Design Studio</a>
            <a href="#formlab" data-open-page="formlab" data-open-tab="contour">03 / Contour Survey</a>
            <a href="#formlab" data-open-page="formlab" data-open-tab="katha">04 / Katha Custom</a>
          </div>

          <div className="fk-footer-col">
            <span className="fk-footer-col-title">STUDIO</span>
            <span>New Delhi, India</span>
            <a href="mailto:studio@formkalp.com">studio@formkalp.com</a>
            <span>Mon–Sat · 10:00–19:00 IST</span>
            <span>0.16mm Precision Lab</span>
          </div>

          <div className="fk-footer-col">
            <span className="fk-footer-col-title">CONNECT</span>
            <a href="#contact" onClick={(e) => navigateToHomeAnchor(e, 'contact')}>Contact Studio ↗</a>
            <a href="#works" onClick={(e) => navigateToHomeAnchor(e, 'works')}>Selected Works</a>
            <a href="#testimonials" onClick={(e) => navigateToHomeAnchor(e, 'testimonials')}>Client Reviews</a>
            <a href="#top" onClick={scrollToTop}>Back to Top ↑</a>
          </div>
        </div>

        <div className="fk-footer-wordmark" aria-hidden="true">FORMKALP™</div>

        <div className="fk-footer-bottom">
          <span>© 2026 FORMKALP STUDIO · ALL RIGHTS RESERVED</span>
          <span>GRID: 28°36&apos;N · 77°12&apos;E · CRAFT &amp; COMPUTATION</span>
        </div>
      </div>
    </footer>
  );
}
