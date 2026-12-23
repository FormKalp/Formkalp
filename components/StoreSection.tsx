'use client';

import React from 'react';

const storeHtml = `
<section class="fk-store-hero">
  <div class="fk-store-wrap">
    <div class="fk-shop-hero-card" data-aos="fade-up" data-aos-duration="750">
      <div class="fk-store-breadcrumb">
        <a href="#home" data-open-page="home">Home</a>
        <span>/</span>
        <span>Products</span>
      </div>

      <div class="fk-shop-hero-head">
        <h1>Discover, Explore, and Shop<br/>Sculptural <em>3D Objects</em></h1>
        <p>Explore FormKalp's 3D printed lamps, architectural scale models, and custom spatial objects — precision-crafted at 0.16mm layer resolution in New Delhi.</p>
        <div class="fk-shop-hero-actions">
          <a class="fk-shop-primary-btn" href="#fk-store-products">Our Products</a>
          <a class="fk-shop-secondary-btn" href="#formlab" data-open-page="formlab" data-open-tab="katha">Custom Katha Studio ↗</a>
        </div>
      </div>

      <div class="fk-shop-bento" data-aos="fade-up" data-aos-delay="120">
        <div class="fk-shop-bento-main">
          <img src="/images/project-living.jpg" alt="FormKalp Architectural &amp; Lighting Objects" loading="eager" />
        </div>
        <div class="fk-shop-bento-stack">
          <div class="fk-shop-bento-tile">
            <img src="/images/project-chair.jpg" alt="3D Printed Sculptural Form" loading="eager" />
          </div>
          <div class="fk-shop-bento-tile">
            <img src="/images/project-bonsai.jpg" alt="Bespoke Spatial Decor Object" loading="eager" />
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="fk-store-collections" id="fk-store-collections">
  <div class="fk-store-wrap">
    <div class="fk-shop-catalog-head" data-aos="fade-up">
      <div class="fk-shop-catalog-title-col">
        <div class="fk-shop-eyebrow-pill"><i></i> See all Products</div>
        <h2 id="fk-store-category-title">Discover High-Precision<br/><em>3D Printed Objects</em></h2>
      </div>
      <p id="fk-store-category-description">At FormKalp, we offer a curated selection of computational lighting, architectural models, and custom 3D fabricated pieces trusted by architects and collectors.</p>
    </div>

    <div class="fk-store-category-grid" role="tablist" aria-label="Product categories" data-aos="fade-up" data-aos-delay="80">
      <button class="fk-store-category is-selected" type="button" data-category="lamps" aria-pressed="true">Lamps</button>
      <button class="fk-store-category" type="button" data-category="gifting" aria-pressed="false">Commercial Gifting</button>
      <button class="fk-store-category" type="button" data-category="trophies" aria-pressed="false">Trophy Designs</button>
      <button class="fk-store-category" type="button" data-category="homedecor" aria-pressed="false">Home Decor</button>
      <button class="fk-store-category" type="button" data-category="office" aria-pressed="false">Office Accessories</button>
      <button class="fk-store-category" type="button" data-category="custom" aria-pressed="false">Custom Objects</button>
    </div>

    <div class="fk-store-toolbar" data-aos="fade-up" data-aos-delay="120">
      <div class="fk-store-search-wrap">
        <span class="fk-store-search-icon" aria-hidden="true">⌕</span>
        <input type="text" id="storeSearchInput" class="fk-store-search-input" placeholder="Search objects by name, edition, or category..." autocomplete="off" aria-label="Search products" />
      </div>
      <div class="fk-shop-toolbar-meta">
        <span id="fk-store-product-count" class="fk-shop-count-badge">04 OBJECTS</span>
        <span id="storeFilteredCount" class="fk-shop-filter-status">All Objects</span>
      </div>
    </div>
  </div>
</section>

<section class="fk-store-products" id="fk-store-products">
  <div class="fk-store-wrap">
    <div aria-label="Lamp editions" class="fk-store-editions" id="fk-store-editions" data-aos="fade-up">
      <button class="is-active" type="button" data-edition="all">All Lamps</button>
      <button type="button" data-edition="origami">Origami Edition</button>
      <button type="button" data-edition="katha">Katha Edition</button>
      <button type="button" data-edition="selfish">Selfish Gods Edition</button>
    </div>

    <div class="fk-store-product-grid" id="fk-store-product-grid" data-aos="fade-up" data-aos-delay="100">
      <button class="fk-store-product" type="button" data-category="lamps" data-edition="origami" data-product="origami-lamp">
        <span class="fk-product-visual visual-origami"><i></i><b></b></span>
        <span class="fk-product-meta">
          <small>01 / ORIGAMI EDITION</small>
          <strong>Origami Fold Lamp</strong>
          <span>Faceted light object · 3D printed</span>
          <em>View Options <b>↗</b></em>
        </span>
      </button>
      <button class="fk-store-product" type="button" data-category="lamps" data-edition="katha" data-product="katha-madhubani">
        <span class="fk-product-visual visual-katha"><i></i><b></b></span>
        <span class="fk-product-meta">
          <small>02 / KATHA EDITION</small>
          <strong>Madhubani Light</strong>
          <span>Art-led lamp · Katha series</span>
          <em>View Options <b>↗</b></em>
        </span>
      </button>
      <button class="fk-store-product" type="button" data-category="lamps" data-edition="selfish" data-product="selfish-gods">
        <span class="fk-product-visual visual-gods"><i></i><b></b></span>
        <span class="fk-product-meta">
          <small>03 / SELFISH GODS EDITION</small>
          <strong>Selfish Gods — No. 01</strong>
          <span>Collectible sculptural lamp</span>
          <em>View Options <b>↗</b></em>
        </span>
      </button>
    </div>

    <div class="fk-store-empty" hidden="" id="fk-store-empty">
      New objects are being developed for this collection. <a href="#products-contact">Ask us about a custom piece ↗</a>
    </div>

    <div class="fk-store-katha-banner" data-aos="fade-up">
      <div>
        <span class="fk-shop-banner-kicker">REALTIME 3D STUDIO</span>
        <h3>Design Your Own Lithophane Lamp</h3>
        <p>Customise shade geometry, lighting temperature, and 0.16mm 3D printed patterns live in FormLab Katha Studio.</p>
      </div>
      <a href="#formlab" data-open-page="formlab" data-open-tab="katha" class="fk-shop-primary-btn">
        Launch Katha Custom Studio ↗
      </a>
    </div>
  </div>
</section>

<section class="fk-store-contact" id="products-contact" data-aos="fade-up">
  <div class="fk-store-wrap">
    <div class="fk-shop-eyebrow-pill fk-shop-eyebrow-center"><i></i> Contact With Us</div>
    <h2>Start Your Project<br/><em>With Us</em></h2>
    <p>Ask about custom 3D printed objects, architectural scale models, or bulk commercial gifting from our New Delhi studio.</p>
    <div class="fk-shop-contact-actions">
      <a class="fk-shop-primary-btn" href="mailto:studio@formkalp.com?subject=FORMKALP%20Products%20Enquiry">studio@formkalp.com ↗</a>
      <a class="fk-shop-secondary-btn" href="#home" data-open-page="home">Back to Top ↑</a>
    </div>
  </div>
</section>

<div aria-hidden="true" class="fk-product-detail" id="fkProductDetail" role="dialog" aria-modal="true" aria-labelledby="fkDetailTitle" tabindex="-1">
  <div class="fk-product-detail-top">
    <button class="fk-detail-back" id="fkDetailBack" type="button">← BACK TO COLLECTION</button>
    <span>FORMKALP / OBJECT STORE</span>
    <button class="fk-detail-bag" id="fkOpenBag" type="button">ORDER LIST <b id="fkBagCount">0</b></button>
  </div>
  <div class="fk-product-detail-grid">
    <div class="fk-detail-gallery">
      <div class="fk-detail-art" id="fkDetailArt"><i></i><b></b></div>
      <div class="fk-detail-gallery-caption"><span>FORMKALP OBJECTS</span><span id="fkDetailEdition">EDITION / 001</span></div>
    </div>
    <div class="fk-detail-info">
      <div class="fk-store-eyebrow"><i></i><span id="fkDetailCategory">LIGHTING OBJECT</span></div>
      <small id="fkDetailCode">FK / LMP / 001</small>
      <h1 id="fkDetailTitle">Origami Fold Lamp</h1>
      <p id="fkDetailDescription">A sculptural light object shaped by folded geometry.</p>
      <div class="fk-detail-price">PRICE ON REQUEST <span>Final pricing confirmed after selection</span></div>
      <div class="fk-detail-options">
        <div class="fk-lamp-config" hidden="" id="fkLampConfig">
          <label for="fkLampSize">SIZE</label><select id="fkLampSize"><option>Small</option><option>Medium</option></select>
          <label for="fkLampColour">LIGHT COLOUR</label><select id="fkLampColour"><option>Warm White</option><option>Cool White</option><option>RGB</option></select>
          <label for="fkLampWattage">WATTAGE</label><select id="fkLampWattage"><option>9W</option></select>
          <div class="fk-live-price"><span>YOUR PRICE</span><strong id="fkLivePrice">₹899</strong><small id="fkPriceNote">Small · Warm White · 9W</small></div>
        </div>
        <div class="fk-nonlamp-config" id="fkNonLampConfig"><label for="fkDetailVariant">SELECT VARIANT</label><select id="fkDetailVariant"></select></div>
        <label for="fkDetailQty">QUANTITY</label>
        <div class="fk-qty"><button id="fkQtyMinus" type="button">−</button><input id="fkDetailQty" max="99" min="1" type="number" value="1"/><button id="fkQtyPlus" type="button">+</button></div>
      </div>
      <button class="fk-detail-add" id="fkAddToBag" type="button">ADD TO ORDER ENQUIRY <span>↗</span></button>
      <p class="fk-detail-note">This creates an order enquiry. Our team will confirm availability, customisation and pricing before payment.</p>
      <div class="fk-detail-spec"><span>DESIGN</span><b>FORMKALP ORIGINAL</b><span>MADE</span><b>TO ORDER / SUBJECT TO AVAILABILITY</b></div>
    </div>
  </div>
</div>

<div aria-hidden="true" class="fk-order-drawer" id="fkOrderDrawer" inert>
  <button aria-label="Close order list" class="fk-order-scrim" id="fkCloseBag"></button>
  <aside role="dialog" aria-modal="true" aria-labelledby="fkOrderDialogTitle" tabindex="-1">
    <div class="fk-order-head">
      <div><small>FORMKALP / YOUR SELECTION</small><h2 id="fkOrderDialogTitle">Order <em>enquiry.</em></h2></div>
      <button aria-label="Close" id="fkCloseBagX">×</button>
    </div>
    <div class="fk-order-items" id="fkOrderItems"><p>Your order list is empty.</p></div>
    <div class="fk-order-foot">
      <div class="fk-order-subtotal"><span>PRICING SUMMARY</span><strong id="fkOrderSubtotal">₹0</strong></div>
      <p>This is an order enquiry, not a payment. We’ll confirm availability, final pricing, lead time and delivery before proceeding.</p>
      <a href="mailto:studio@formkalp.com?subject=FORMKALP%20Order%20Enquiry" id="fkSendOrder">SEND ORDER ENQUIRY ↗</a>
    </div>
  </aside>
</div>
`;

export default function StoreSection() {
  return (
    <div
      className="combined-page"
      id="products"
      hidden
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: storeHtml }}
    />
  );
}
