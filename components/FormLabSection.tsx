'use client';

import React from 'react';

const formLabHtml = `
<section class="fk-fl-hero" data-aos="fade-up" data-aos-duration="700">
  <div class="wrap">
    <div class="fk-fl-meta">
      <span>FORMKALP / EXPERIMENTS</span>
      <span>PLAY · THINK · MAKE</span>
    </div>

    <div class="fk-fl-heading">
      <div>
        <span class="fk-fl-kicker"><i></i> A SPACE FOR FORM &amp; IDEAS</span>
        <h1>FORM<span>LAB</span><em>.</em></h1>
      </div>
      <div class="fk-fl-hero-right">
        <p>Four interactive instruments for computational design, terrain contour intelligence, custom 3D lithophane lighting, and spatial precision.</p>
        <div class="fk-fl-hero-cta-row">
          <a class="fk-fl-launch-btn" href="/lab?tool=studio" target="_blank" rel="noopener noreferrer">
            <span>Launch 3D Lab in New Tab</span>
            <span>↗</span>
          </a>
          <a class="fk-fl-inline-btn" href="#fkFormLabWorkspace">
            <span>Use Inline Below ↓</span>
          </a>
        </div>
      </div>
    </div>

    <!-- 4 Lab Launcher Cards -->
    <div class="fk-fl-cards-grid" data-aos="fade-up" data-aos-delay="100">
      <div class="fk-fl-card">
        <div class="fk-fl-card-top">
          <span class="fk-fl-card-num">01 / ARCADE</span>
          <span class="fk-fl-card-badge">Game</span>
        </div>
        <h3>STACK Arcade</h3>
        <p>Build upward with spatial rhythm and endless-mode precision.</p>
        <div class="fk-fl-card-actions">
          <button type="button" class="fk-fl-card-inline" data-fl-tab="play" onclick="document.getElementById('fkFormLabWorkspace')?.scrollIntoView({behavior:'smooth'})">Open Inline</button>
          <a class="fk-fl-card-launch" href="/lab?tool=play" target="_blank" rel="noopener noreferrer">Launch Lab ↗</a>
        </div>
      </div>

      <div class="fk-fl-card fk-fl-card-featured">
        <div class="fk-fl-card-top">
          <span class="fk-fl-card-num">02 / 3D CAD</span>
          <span class="fk-fl-card-badge">V1.2 Engine</span>
        </div>
        <h3 style="color:#ffffff !important;-webkit-text-fill-color:#ffffff !important;">3D Design Studio</h3>
        <p style="color:rgba(255,255,255,0.82) !important;-webkit-text-fill-color:rgba(255,255,255,0.82) !important;">Model, sculpt, and inspect 3D architectural &amp; product geometry.</p>
        <div class="fk-fl-card-actions">
          <button type="button" class="fk-fl-card-inline" data-fl-tab="studio" onclick="document.getElementById('fkFormLabWorkspace')?.scrollIntoView({behavior:'smooth'})">Open Inline</button>
          <a class="fk-fl-card-launch" href="/lab?tool=studio" target="_blank" rel="noopener noreferrer">Launch Lab ↗</a>
        </div>
      </div>

      <div class="fk-fl-card">
        <div class="fk-fl-card-top">
          <span class="fk-fl-card-num">03 / SURVEY</span>
          <span class="fk-fl-card-badge">DXF · KML</span>
        </div>
        <h3>Contour Studio</h3>
        <p>Generate terrain contours, elevation profiles &amp; CAD exports.</p>
        <div class="fk-fl-card-actions">
          <button type="button" class="fk-fl-card-inline" data-fl-tab="contour" onclick="document.getElementById('fkFormLabWorkspace')?.scrollIntoView({behavior:'smooth'})">Open Inline</button>
          <a class="fk-fl-card-launch" href="/lab?tool=contour" target="_blank" rel="noopener noreferrer">Launch Lab ↗</a>
        </div>
      </div>

      <div class="fk-fl-card">
        <div class="fk-fl-card-top">
          <span class="fk-fl-card-num">04 / CUSTOM 3D</span>
          <span class="fk-fl-card-badge">STL Export</span>
        </div>
        <h3>Katha Custom</h3>
        <p>Design 0.16mm illuminated 4-face lithophane lamps in realtime 3D.</p>
        <div class="fk-fl-card-actions">
          <button type="button" class="fk-fl-card-inline" data-fl-tab="katha" onclick="document.getElementById('fkFormLabWorkspace')?.scrollIntoView({behavior:'smooth'})">Open Inline</button>
          <a class="fk-fl-card-launch" href="/lab?tool=katha" target="_blank" rel="noopener noreferrer">Launch Lab ↗</a>
        </div>
      </div>
    </div>

    <div class="fk-fl-tabs" id="fkFormLabWorkspace" role="tablist" aria-label="FormLab experiences">
      <button class="fk-fl-tab is-active" id="fkTabPlay" role="tab" aria-selected="true" aria-controls="fkPanelPlay" data-fl-tab="play">01 / STACK</button>
      <button class="fk-fl-tab" id="fkTabStudio" role="tab" aria-selected="false" aria-controls="fkPanelStudio" data-fl-tab="studio">02 / DESIGN STUDIO</button>
      <button class="fk-fl-tab" id="fkTabContour" role="tab" aria-selected="false" aria-controls="fkPanelContour" data-fl-tab="contour">03 / CONTOUR SURVEY</button>
      <button class="fk-fl-tab" id="fkTabKatha" role="tab" aria-selected="false" aria-controls="fkPanelKatha" data-fl-tab="katha">04 / KATHA CUSTOM</button>
    </div>
  </div>
</section>

<section class="fk-fl-panel wrap fk-stack-panel" id="fkPanelPlay" role="tabpanel" aria-labelledby="fkTabPlay" data-fl-panel="play">
  <div class="fk-stack-panel-head">
    <div>
      <span class="fk-fl-kicker">GAME 001 / ENDLESS MODE</span>
      <h2>STACK<span>.</span></h2>
      <p>Build upward. Find your rhythm. Place every slab with precision.</p>
    </div>
    <div class="fk-fl-panel-tools">
      <div class="fk-stack-panel-note">ONE TAP TO PLACE<br/>LOCAL HIGH SCORE</div>
      <a class="fk-fl-launch-sm" href="/lab?tool=play" target="_blank" rel="noopener noreferrer">Launch in New Tab ↗</a>
    </div>
  </div>
  <iframe class="fk-stack-frame fk-stack-full-frame" title="FORMKALP STACK full game" loading="lazy" allow="autoplay" data-stack-game></iframe>
</section>

<section class="fk-fl-panel wrap fk-studio-panel" id="fkPanelStudio" role="tabpanel" aria-labelledby="fkTabStudio" data-fl-panel="studio" hidden>
  <div class="fk-studio-intro">
    <div>
      <span class="fk-fl-kicker">FORM STUDY / 002</span>
      <h2>3D Design Studio<span>.</span></h2>
    </div>
    <div class="fk-fl-panel-tools">
      <p>Model, edit and develop forms in the FORMKALP 3D workspace.</p>
      <a class="fk-fl-launch-sm" href="/lab?tool=studio" target="_blank" rel="noopener noreferrer">Launch in New Tab ↗</a>
    </div>
  </div>
  <div class="fk-studio-shell" id="fkStudioShell">
    <div class="fk-studio-embed-toolbar">
      <span>FORMKALP LAB / 3D STUDIO · V1.2 GEOMETRY ENGINE</span>
      <div style="display:flex;align-items:center;gap:8px;">
        <a class="fk-studio-fullscreen" href="/lab?tool=studio" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">NEW TAB ↗</a>
        <button class="fk-studio-fullscreen" id="fkStudioFullscreen" type="button" aria-label="View 3D Design Studio full screen" aria-pressed="false">FULL SCREEN ↗</button>
      </div>
    </div>
    <iframe class="fk-studio-frame" id="fkStudioFrame" title="FORMKALP LAB 3D Design Studio" loading="lazy" allow="fullscreen; clipboard-read; clipboard-write" allowfullscreen></iframe>
    <button class="fk-studio-exit-fullscreen" id="fkStudioExitFullscreen" type="button">EXIT FULL SCREEN ×</button>
  </div>
</section>

<section class="fk-fl-panel wrap fk-contour-panel" id="fkPanelContour" role="tabpanel" aria-labelledby="fkTabContour" data-fl-panel="contour" hidden>
  <div class="fk-stack-panel-head">
    <div>
      <span class="fk-fl-kicker">TERRAIN INTELLIGENCE / 003</span>
      <h2>Contour Studio<span>.</span></h2>
      <p>Generate terrain contours, review elevation data and export CAD-ready drawings.</p>
    </div>
    <div class="fk-fl-panel-tools">
      <div class="fk-stack-panel-note">KML / KMZ IMPORT<br/>DXF · SVG · CSV · PDF PRINT</div>
      <a class="fk-fl-launch-sm" href="/lab?tool=contour" target="_blank" rel="noopener noreferrer">Launch in New Tab ↗</a>
    </div>
  </div>
  <iframe class="fk-contour-frame" title="FORMKALP LAB Contour Studio terrain survey software" loading="lazy" data-contour-frame></iframe>
</section>

<section class="fk-fl-panel wrap fk-katha-panel" id="fkPanelKatha" role="tabpanel" aria-labelledby="fkTabKatha" data-fl-panel="katha" hidden>
  <div class="fk-stack-panel-head" style="margin-bottom: 24px;">
    <div>
      <span class="fk-fl-kicker">PERSONALISATION ENGINE / 004</span>
      <h2>Katha Custom Studio<span>.</span></h2>
      <p>Turn architectural memories, photographs and cultural art into high-precision illuminated lithophane lamps.</p>
    </div>
    <div class="fk-fl-panel-tools">
      <div class="fk-stack-panel-note">3D LITHOPHANE VIEWER<br/>₹ 1,799 SPECIAL EDITION</div>
      <a class="fk-fl-launch-sm" href="/lab?tool=katha" target="_blank" rel="noopener noreferrer">Launch in New Tab ↗</a>
    </div>
  </div>

  <div class="fk-katha-layout">
    <aside class="fk-katha-sidebar">
      <div class="fk-katha-brand">
        <svg class="fk-katha-lotus" viewBox="0 0 24 24" width="22" height="22" fill="var(--fk-accent-red)"><path d="M12 2C10 5 7 8 7 12c0 3 2.5 5 5 5s5-2 5-5c0-4-3-7-5-10zm-6 9c-2 2-3 4-3 6 0 2.5 2 4 5 4 2 0 4-1 5-3-2-1-4-3-6-5zm12 0c-2 2-4 4-6 5 1 2 3 3 5 3 3 0 5-1.5 5-4 0-2-1-4-3-6z"/></svg>
        <div>
          <h3>Katha Custom</h3>
          <small>Lithophane Studio</small>
        </div>
      </div>
      <nav class="fk-katha-nav">
        <button type="button" class="fk-katha-nav-item is-active" data-katha-nav="create"><span>✦</span> Create Lamp</button>
        <button type="button" class="fk-katha-nav-item" data-katha-nav="designs"><span>📁</span> My Designs</button>
        <button type="button" class="fk-katha-nav-item" data-katha-nav="templates"><span>📐</span> Templates</button>
        <button type="button" class="fk-katha-nav-item" data-katha-nav="gallery"><span>🖼</span> Gallery</button>
        <button type="button" class="fk-katha-nav-item" data-katha-nav="guide"><span>ℹ</span> How It Works</button>
      </nav>
      <div class="fk-katha-hint-box">
        <strong>Optical 3D Relief</strong>
        <p>Photographs are converted into variable-thickness 3D surfaces that reveal stunning continuous-tone depth when illuminated.</p>
      </div>
    </aside>

    <div class="fk-katha-viewport-container">
      <div class="fk-katha-viewport" id="kathaViewport">
        <canvas id="kathaCanvas"></canvas>
        <div class="fk-katha-hud">
          <button type="button" class="fk-katha-hud-btn" id="kathaHudRotate" title="Toggle Auto-Rotate">🔄 Rotate</button>
          <button type="button" class="fk-katha-hud-btn" id="kathaHudZoomIn" title="Zoom In">🔍 +</button>
          <button type="button" class="fk-katha-hud-btn" id="kathaHudZoomOut" title="Zoom Out">🔍 −</button>
          <button type="button" class="fk-katha-hud-btn" id="kathaHudLight" title="Toggle Internal Light">💡 Light</button>
          <button type="button" class="fk-katha-hud-btn" id="kathaHudReset" title="Reset Camera">⊙ Reset</button>
        </div>
      </div>
    </div>

    <aside class="fk-katha-config">
      <div class="fk-katha-config-group">
        <div class="fk-katha-config-head">
          <label>Cultural Art Series</label>
          <span class="fk-katha-badge">Curated</span>
        </div>
        <div class="fk-katha-series-grid" id="kathaSeriesGrid">
          <button type="button" class="fk-katha-series-card is-selected" data-series="india">
            <span class="fk-katha-icon">🏛</span>
            <strong>Incredible India</strong>
            <small>Iconic Monuments</small>
          </button>
          <button type="button" class="fk-katha-series-card" data-series="madhubani">
            <span class="fk-katha-icon">🦚</span>
            <strong>Madhubani</strong>
            <small>Folk Art Motifs</small>
          </button>
          <button type="button" class="fk-katha-series-card" data-series="warli">
            <span class="fk-katha-icon">🌾</span>
            <strong>Warli Art</strong>
            <small>Tribal Stories</small>
          </button>
          <button type="button" class="fk-katha-series-card" data-series="devotional">
            <span class="fk-katha-icon">🛕</span>
            <strong>Devotional</strong>
            <small>Sacred Temples</small>
          </button>
        </div>
      </div>

      <div class="fk-katha-config-group">
        <div class="fk-katha-config-head"><label>Or Upload Custom Photograph</label></div>
        <div class="fk-katha-upload-box" id="kathaDropzone">
          <input type="file" id="kathaPhotoInput" accept="image/*" class="fk-katha-file-input" aria-label="Upload a photograph for Katha Custom Studio" />
          <div class="fk-katha-upload-content">
            <span class="fk-katha-upload-icon">📷</span>
            <strong>Upload Photo (JPG, PNG)</strong>
            <small>Architecture, Family, Travel, Art</small>
          </div>
        </div>
      </div>

      <div class="fk-katha-config-group" id="kathaFaceArtworkGroup">
        <div class="fk-katha-config-head">
          <label>Four-Side Artwork</label>
          <span class="fk-katha-badge">Independent</span>
        </div>
        <p style="font-size:12px;line-height:1.5;color:var(--fk-text-secondary);margin:0 0 10px;">Choose a separate image for each side. Images are cropped consistently to fit each rectangular panel.</p>
        <div class="fk-katha-face-upload-grid">
          <label class="fk-katha-face-upload"><span>01 · Front face</span><input type="file" accept="image/*" data-katha-face="front" /></label>
          <label class="fk-katha-face-upload"><span>02 · Right face</span><input type="file" accept="image/*" data-katha-face="right" /></label>
          <label class="fk-katha-face-upload"><span>03 · Back face</span><input type="file" accept="image/*" data-katha-face="back" /></label>
          <label class="fk-katha-face-upload"><span>04 · Left face</span><input type="file" accept="image/*" data-katha-face="left" /></label>
        </div>
        <button type="button" id="kathaClearFaceArtwork" class="fk-katha-pill" style="margin-top:10px;width:100%;">Clear four-side artwork</button>
      </div>

      <div class="fk-katha-config-group">
        <div class="fk-katha-config-head"><label>Dimensions</label></div>
        <div class="fk-katha-pill-grid">
          <button type="button" class="fk-katha-pill is-selected" data-katha-size="Large (130 × 130 × 220 mm)">
            <strong>Large</strong>
            <small>130 × 130 × 220 mm</small>
          </button>
          <button type="button" class="fk-katha-pill" data-katha-size="Small (100 × 100 × 140 mm)">
            <strong>Small</strong>
            <small>100 × 100 × 140 mm</small>
          </button>
        </div>
      </div>

      <div class="fk-katha-config-group">
        <div class="fk-katha-config-head"><label>Light Option</label></div>
        <div class="fk-katha-pill-grid">
          <button type="button" class="fk-katha-light-pill is-selected" data-katha-light="Warm White">
            <span class="fk-katha-light-dot warm"></span>
            <strong>Warm White</strong>
            <small>3000K Golden</small>
          </button>
          <button type="button" class="fk-katha-light-pill" data-katha-light="Cool White">
            <span class="fk-katha-light-dot cool"></span>
            <strong>Cool White</strong>
            <small>6000K Pure</small>
          </button>
          <button type="button" class="fk-katha-light-pill" data-katha-light="RGB Multi">
            <span class="fk-katha-light-dot rgb"></span>
            <strong>RGB Multi</strong>
            <small>Color Cycle</small>
          </button>
        </div>
      </div>

      <div class="fk-katha-footer">
        <div class="fk-katha-price-row">
          <div>
            <span class="fk-katha-price">₹ 1,799</span>
            <span class="fk-katha-mrp">₹ 2,499</span>
          </div>
          <span class="fk-katha-tag">Handcrafted &amp; 3D Printed</span>
        </div>
        <button type="button" class="fk-btn-primary fk-katha-order-btn" id="kathaOrderBtn">
          Add to Cart / Order Now →
        </button>
      </div>
    </aside>
  </div>
</section>
`;

export default function FormLabSection() {
  return (
    <div
      className="combined-page fk-formlab-page"
      id="formlab"
      hidden
      aria-label="FORMKALP FormLab"
      dangerouslySetInnerHTML={{ __html: formLabHtml }}
    />
  );
}
