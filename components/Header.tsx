'use client';

import React, { useState, useEffect } from 'react';

export default function Header() {
  const [isCompact, setIsCompact] = useState(false);
  const [isLightMode, setIsLightMode] = useState(false);

  const applyTheme = (toLight: boolean) => {
    setIsLightMode(toLight);
    const mode = toLight ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', mode);
    document.body.setAttribute('data-theme', mode);
    document.documentElement.classList.toggle('theme-light', toLight);
    document.body.classList.toggle('theme-light', toLight);
    document.documentElement.classList.toggle('theme-dark', !toLight);
    document.body.classList.toggle('theme-dark', !toLight);
    document.documentElement.style.colorScheme = mode;
    try {
      localStorage.setItem('formkalp-theme', mode);
    } catch (_) {}
  };

  useEffect(() => {
    try {
      const stored = localStorage.getItem('formkalp-theme');
      const isLight = stored === 'light' || stored === 'day' || stored === 'light-silver' || document.documentElement.classList.contains('theme-light');
      applyTheme(isLight);
    } catch (_) {}

    let lastScrollY = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentY = window.scrollY;
          if (currentY <= 80) {
            setIsCompact(false);
          } else if (currentY > 100 && currentY > lastScrollY && currentY - lastScrollY > 6) {
            setIsCompact(true);
          } else if (currentY < lastScrollY && lastScrollY - currentY > 6) {
            setIsCompact(false);
          }
          lastScrollY = currentY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    applyTheme(!isLightMode);
  };

  const setMobileDrawerOpen = (open: boolean) => {
    const fkSetMenu = (window as unknown as { fkSetMenu?: (o: boolean) => void }).fkSetMenu;
    if (typeof fkSetMenu === 'function') {
      fkSetMenu(open);
      return;
    }
    const drawer = document.getElementById('fkMobileDrawer');
    const menuBtn = document.getElementById('menu');
    if (drawer) {
      drawer.classList.toggle('is-open', open);
      drawer.classList.toggle('open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      if ('inert' in drawer) (drawer as HTMLElement & { inert: boolean }).inert = !open;
    }
    document.body.classList.toggle('fk-menu-open', open);
    document.body.classList.toggle('menu-open', open);
    if (menuBtn) {
      menuBtn.setAttribute('aria-expanded', String(open));
    }
  };

  const toggleMobileDrawer = () => {
    if ((window as unknown as { __fkRuntime06Ready?: boolean }).__fkRuntime06Ready) return;
    const drawer = document.getElementById('fkMobileDrawer');
    const isOpen = Boolean(drawer && (drawer.classList.contains('is-open') || drawer.classList.contains('open')));
    setMobileDrawerOpen(!isOpen);
  };

  const closeMobileDrawer = () => {
    if ((window as unknown as { __fkRuntime06Ready?: boolean }).__fkRuntime06Ready) return;
    setMobileDrawerOpen(false);
  };

  return (
    <header className={`fk-glass-nav-outer ${isCompact ? 'is-compact' : ''}`}>
      <div className="fk-glass-nav-pill">
        {/* Left: Brand Logo */}
        <a className="fk-glass-brand" href="#home" data-open-page="home">
          <svg className="fk-glass-logo-svg" viewBox="0 0 40 40" width="24" height="24" aria-hidden="true">
            <path d="M2 2h35L25 14H14v24H2z" fill="currentColor"></path>
            <path d="M17 17h15L17 32z" fill="#e63946"></path>
          </svg>
          <span className="fk-glass-brand-name">FORMKALP</span>
        </a>

        {/* Center: Navigation Links */}
        <nav aria-label="Main navigation" className="fk-glass-nav-links" id="links">
          <a href="#home" className="active" data-open-page="home">Home</a>
          <a href="#manifesto" data-open-page="manifesto">Manifesto</a>
          <a href="#lazy-rchitect" data-open-page="lazy-rchitect">Architecture</a>
          <a href="#products" data-open-page="products">Products</a>
          <a href="#formlab" data-open-page="formlab">FormLab</a>
        </nav>

        {/* Right: White Contact ↗ Pill + Circular Icon Button(s) */}
        <div className="fk-glass-nav-right">
          <a
            href="#contact"
            className="fk-glass-contact-btn"
            data-open-page="home#contact"
          >
            <span>Contact</span>
            <span className="fk-glass-contact-arrow">↗</span>
          </a>

          {/* Circular Day/Night Mode Button (matching the circular glass button in reference) */}
          <button
            type="button"
            className="fk-glass-circle-btn"
            id="themeToggle"
            title={`Switch to ${isLightMode ? 'Night' : 'Day'} Mode`}
            aria-label="Toggle Day / Night Mode"
            onClick={toggleTheme}
          >
            <span style={{ fontSize: '14px', lineHeight: 1 }}>{isLightMode ? '🌙' : '☀️'}</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="fk-glass-circle-btn fk-glass-menu-mobile"
            id="menu"
            aria-label="Open navigation menu"
            aria-expanded="false"
            aria-controls="fkMobileDrawer"
            onClick={toggleMobileDrawer}
          >
            <span style={{ fontSize: '16px', lineHeight: 1 }}>≡</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <aside className="fk-mobile-drawer" id="fkMobileDrawer" aria-label="Navigation Menu" aria-hidden="true">
        <div className="fk-drawer-head">
          <div className="fk-glass-brand">
            <span className="fk-glass-brand-name">FORMKALP</span>
          </div>
          <button className="fk-drawer-close" id="fkDrawerClose" aria-label="Close menu" onClick={closeMobileDrawer}>✕</button>
        </div>
        <div className="fk-drawer-links">
          <a href="#home" data-open-page="home" onClick={closeMobileDrawer}>Home</a>
          <a href="#manifesto" data-open-page="manifesto" onClick={closeMobileDrawer}>Manifesto</a>
          <a href="#lazy-rchitect" data-open-page="lazy-rchitect" onClick={closeMobileDrawer}>Architecture ↗</a>
          <a href="#products" data-open-page="products" onClick={closeMobileDrawer}>Products</a>
          <a href="#formlab" data-open-page="formlab" onClick={closeMobileDrawer}>FormLab</a>
          <a href="#contact" data-open-page="home#contact" onClick={closeMobileDrawer}>Contact</a>
        </div>
        <div className="fk-drawer-theme">
          <span className="fk-drawer-theme-title">Theme Mode</span>
          <div className="fk-drawer-2mode">
            <button
              type="button"
              data-set-theme="light"
              className={`fk-mode-btn ${isLightMode ? 'is-active' : ''}`}
              onClick={() => { applyTheme(true); setMobileDrawerOpen(false); }}
            >
              ☀️ Day Mode
            </button>
            <button
              type="button"
              data-set-theme="dark"
              className={`fk-mode-btn ${!isLightMode ? 'is-active' : ''}`}
              onClick={() => { applyTheme(false); setMobileDrawerOpen(false); }}
            >
              🌙 Night Mode
            </button>
          </div>
        </div>
      </aside>
    </header>
  );
}
