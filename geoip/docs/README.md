---
home: true
title: Magento 2 IP Geolocation
heroText: Magento 2 IP Geolocation
tagline: Route shoppers to a country-specific store view, suggest a local currency, and review visits recorded with consent.
actions:
  - text: Start User Guide
    link: /introduction.html
    type: primary
  - text: Browse Features
    link: /features.html
    type: secondary
---

<section class="home-trust" aria-labelledby="home-trust-title">
  <div class="home-trust-panel">
    <a class="home-trust-badge" href="https://pars.cmmiinstitute.com/appraisals/74954" target="_blank" rel="noopener noreferrer">
      <img :src="$withBase('/images/cmmi-appraised.webp')" alt="" loading="lazy">
      <span>Webkul Appraised at<br><strong>CMMI Level 3</strong></span>
    </a>
    <a class="home-trust-review home-trust-review--clutch" href="https://clutch.co/profile/webkul#highlights" target="_blank" rel="noopener noreferrer" aria-label="4.9 out of 5 Clutch Review">
      <img class="home-trust-review__logo" :src="$withBase('/images/clutch-logo.webp')" alt="" loading="lazy">
      <span><strong>4.9 <span class="home-trust-stars">★★★★★</span></strong><br>Clutch Review</span>
    </a>
    <a class="home-trust-review home-trust-review--google" href="https://www.google.com/search?q=webkul#lrd=0x390ce561c5555555:0xcfb40ae166ce6c21,1" target="_blank" rel="noopener noreferrer" aria-label="4.5 out of 5 Google Review">
      <img class="home-trust-review__logo" :src="$withBase('/images/google.webp')" alt="" loading="lazy">
      <span><strong>4.5 <span class="home-trust-stars">★★★★★</span></strong><br>Google Review</span>
    </a>
  </div>
  <p id="home-trust-title">The world's top brands trust Webkul</p>
</section>

<section class="home-learn" aria-label="IP Geolocation guides">
  <div class="home-learn-grid">
    <article class="home-guide-card">
      <header class="home-guide-card__head"><h2>Set up GeoIP</h2></header>
      <p>Connect a location provider and test the first country mapping.</p>
      <nav aria-label="Set up GeoIP">
        <a :href="$withBase('/introduction.html')">Introduction</a>
        <a :href="$withBase('/features.html')">All feature guides</a>
        <a :href="$withBase('/installation.html')">Installation and activation</a>
        <a :href="$withBase('/configuration.html')">Location provider</a>
      </nav>
    </article>
    <article class="home-guide-card">
      <header class="home-guide-card__head"><h2>Configure the storefront</h2></header>
      <p>Choose what happens when a shopper visits from a mapped country.</p>
      <nav aria-label="Configure the storefront">
        <a :href="$withBase('/mappings.html')">Store and currency mappings</a>
        <a :href="$withBase('/prompts.html')">Language and shopper prompts</a>
        <a :href="$withBase('/restrictions.html')">Restrictions and redirects</a>
        <a :href="$withBase('/verification.html')">Verify your setup</a>
      </nav>
    </article>
    <article class="home-guide-card">
      <header class="home-guide-card__head"><h2>Report and troubleshoot</h2></header>
      <p>Review consented visits and diagnose missing records or suggestions.</p>
      <nav aria-label="Report and troubleshoot">
        <a :href="$withBase('/history.html')">Visitor history</a>
        <a :href="$withBase('/offline.html')">Offline city database</a>
        <a :href="$withBase('/headless.html')">Headless storefronts</a>
        <a :href="$withBase('/troubleshooting.html')">Troubleshooting</a>
        <a :href="$withBase('/faq.html')">FAQ</a>
      </nav>
    </article>
  </div>
</section>
