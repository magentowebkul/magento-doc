---
home: true
heroFullScreen: false
heroText: Multi Vendor AliExpress Importer for Magento 2
tagline: Connect each seller’s buyer account, bring supplier listings into your catalog, and fulfill a customer’s order from checkout to tracking.
actions:
  - text: Start User Guide
    link: /introduction.html
    type: primary
  - text: View Product
    link: https://store.webkul.com/magento2-multi-vendor-aliexpress-importer.html
    type: secondary
---

<script setup>
import { sidebar } from '@source/.vuepress/guide-navigation.js'
const operations = sidebar.slice(1, -1).flatMap(group => group.children)
</script>

<section class="home-trust" aria-labelledby="home-trust-title">
  <div class="home-trust-panel">
    <a class="home-trust-badge" href="https://www.hyva.io/technology-partners" target="_blank" rel="noopener noreferrer">
      <img :src="$withBase('/images/trust/hyva.webp')" alt="Hyvä logo" loading="lazy">
      <span>Hyvä <strong>Technology</strong> Partner</span>
    </a>
    <a class="home-trust-badge" href="https://www.hyva.io/find-an-agency" target="_blank" rel="noopener noreferrer">
      <img :src="$withBase('/images/trust/hyva.webp')" alt="Hyvä logo" loading="lazy">
      <span>Hyvä <strong>Agency</strong> Partner</span>
    </a>
    <a class="home-trust-badge" href="https://partners.adobe.com/s/directory/technology/webkul%20software%20pvt%20ltd" target="_blank" rel="noopener noreferrer">
      <img :src="$withBase('/images/trust/adobe-partner.webp')" alt="Adobe trust badge" loading="lazy">
      <span>Adobe Technology Partner<br><strong>Silver</strong></span>
    </a>
    <a class="home-trust-badge" href="https://commercemarketplace.adobe.com/partner/webkul" target="_blank" rel="noopener noreferrer">
      <img :src="$withBase('/images/trust/adobe-partner.webp')" alt="Adobe trust badge" loading="lazy">
      <span>Adobe Solution Partner<br><strong>Bronze</strong></span>
    </a>
    <a class="home-trust-badge" href="https://exchange.adobe.com/apps/ec/1200018/Webkul---BuyBizSupplies" target="_blank" rel="noopener noreferrer">
      <img :src="$withBase('/images/trust/adobe-partner.webp')" alt="Adobe trust badge" loading="lazy">
      <span><strong>Adobe Rapid Deployment</strong><br>Partner Solution</span>
    </a>
    <a class="home-trust-badge" href="https://pars.cmmiinstitute.com/appraisals/74954" target="_blank" rel="noopener noreferrer">
      <img :src="$withBase('/images/trust/cmmi-appraised.webp')" alt="CMMI appraised badge" loading="lazy">
      <span>Webkul Appraised at<br><strong>CMMI Level 3</strong></span>
    </a>
    <a class="home-trust-review home-trust-review--clutch" href="https://clutch.co/profile/webkul#highlights" target="_blank" rel="noopener noreferrer" aria-label="Read Webkul reviews on Clutch">
      <img class="home-trust-review__logo" :src="$withBase('/images/trust/clutch-logo.png')" alt="Clutch logo" loading="lazy">
      <span><strong>Clutch</strong><br>Customer reviews</span>
    </a>
    <a class="home-trust-review home-trust-review--google" href="https://www.google.com/search?q=webkul#lrd=0x390ce561c5555555:0xcfb40ae166ce6c21,1" target="_blank" rel="noopener noreferrer" aria-label="Read Webkul reviews on Google">
      <img class="home-trust-review__logo" :src="$withBase('/images/trust/google-logo.png')" alt="Google logo" loading="lazy">
      <span><strong>Google</strong><br>Customer reviews</span>
    </a>
  </div>
  <p id="home-trust-title">Webkul partnerships and customer reviews</p>
</section>

<section class="home-learn" aria-label="User guide topics">
  <div class="home-learn-grid">
    <div class="home-guide-card">
      <div class="home-guide-card__head"><h2>Getting started</h2></div>
      <p>Prepare the store and follow the setup order.</p>
      <nav aria-label="Getting started">
        <RouteLink v-for="page in sidebar[0].children" :key="page.link" :to="page.link + '.html'">{{ page.text }}</RouteLink>
      </nav>
    </div>
    <div class="home-guide-card">
      <div class="home-guide-card__head"><h2>Setup and operations</h2></div>
      <p>Choose the step for the person doing the work.</p>
      <nav aria-label="Setup and operations">
        <RouteLink v-for="page in operations" :key="page.link" :to="page.link + '.html'">{{ page.text }}</RouteLink>
      </nav>
    </div>
    <div class="home-guide-card">
      <div class="home-guide-card__head"><h2>Help and support</h2></div>
      <p>Find a failed import, check a delivery quote, or contact support.</p>
      <nav aria-label="Help and support">
        <RouteLink v-for="page in sidebar[sidebar.length - 1].children" :key="page.link" :to="page.link + '.html'">{{ page.text }}</RouteLink>
        <a href="https://webkul.uvdesk.com/en/customer/create-ticket/">Contact Webkul support</a>
      </nav>
    </div>
  </div>
</section>
