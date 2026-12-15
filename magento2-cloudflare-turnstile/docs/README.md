---
home: true
heroFullScreen: false
heroText: Magento 2 Cloudflare Turnstile
tagline: Protect customer accounts, checkout and Admin sign-in on your Luma and Hyvä store with Cloudflare Turnstile.
actions:
  - text: Start User Guide
    link: /introduction
    type: primary
  - text: View Extension
    link: https://store.webkul.com/cloudflare-turnstile-for-magento-2.html
    type: secondary
---

<section class="home-trust" aria-labelledby="home-trust-title">
  <div class="home-trust-panel">
    <a class="home-trust-badge" href="https://www.hyva.io/technology-partners" target="_blank" rel="noopener noreferrer">
      <img :src="$withBase('/images/hyva.webp')" alt="Hyva logo">
      <span>Hyvä <strong>Technology</strong> Partner</span>
    </a>
    <a class="home-trust-badge" href="https://www.hyva.io/find-an-agency" target="_blank" rel="noopener noreferrer">
      <img :src="$withBase('/images/hyva.webp')" alt="Hyva logo">
      <span>Hyvä <strong>Agency</strong> Partner</span>
    </a>
    <a class="home-trust-badge" href="https://partners.adobe.com/s/directory/technology/webkul%20software%20pvt%20ltd" target="_blank" rel="noopener noreferrer">
      <img :src="$withBase('/images/adobe-trust-badge.webp')" alt="Adobe trust badge">
      <span>Adobe Technology Partner <strong>Silver</strong></span>
    </a>
    <a class="home-trust-badge" href="https://commercemarketplace.adobe.com/partner/webkul" target="_blank" rel="noopener noreferrer">
      <img :src="$withBase('/images/adobe-trust-badge.webp')" alt="Adobe trust badge">
      <span>Adobe Solution Partner <strong>Bronze</strong></span>
    </a>
    <a class="home-trust-badge" href="https://exchange.adobe.com/apps/ec/1200018/Webkul---BuyBizSupplies" target="_blank" rel="noopener noreferrer">
      <img :src="$withBase('/images/adobe-trust-badge.webp')" alt="Adobe trust badge">
      <span><strong>Adobe Rapid Deployment</strong> Partner</span>
    </a>
    <a class="home-trust-badge" href="https://pars.cmmiinstitute.com/appraisals/74954" target="_blank" rel="noopener noreferrer">
      <img :src="$withBase('/images/cmmi-appraised.webp')" alt="CMMI appraised badge">
      <span>Webkul Appraised at <strong>CMMI Level 3</strong></span>
    </a>
    <a class="home-trust-review home-trust-review--clutch" href="https://clutch.co/profile/webkul#highlights" target="_blank" rel="noopener noreferrer" aria-label="4.9 out of 5 Clutch Review">
      <img :src="$withBase('/images/clutch-logo.webp')" alt="Clutch logo">
      <span><strong>4.9 ★★★★★</strong> Clutch Review</span>
    </a>
    <a class="home-trust-review home-trust-review--google" href="https://www.google.com/search?q=webkul#lrd=0x390ce561c5555555:0xcfb40ae166ce6c21,1" target="_blank" rel="noopener noreferrer" aria-label="4.5 out of 5 Google Review">
      <img :src="$withBase('/images/google.webp')" alt="Google logo">
      <span><strong>4.5 ★★★★★</strong> Google Review</span>
    </a>
  </div>
  <p id="home-trust-title">The world's top brands trust Webkul</p>
</section>

<section class="home-learn" aria-label="Get started and learn more">
  <div class="home-learn-grid">
    <div class="home-guide-card">
      <div class="home-guide-card__head">
        <span class="home-guide-card__number">1</span>
        <h2>Getting Started</h2>
      </div>
      <p>Check dependencies, install the extension and connect your first Cloudflare widget.</p>
      <nav aria-label="Getting Started">
        <a :href="$withBase('/introduction.html')">Introduction</a>
        <a :href="$withBase('/requirements.html')">Requirements</a>
        <a :href="$withBase('/installation.html')">Installation</a>
        <a :href="$withBase('/activation.html')">Activation</a>
      </nav>
    </div>
    <div class="home-guide-card">
      <div class="home-guide-card__head">
        <span class="home-guide-card__number">2</span>
        <h2>Store Configuration & Admin</h2>
      </div>
      <p>Configure the module, choose the protected forms, set rules and monitor activity.</p>
      <nav aria-label="Store Configuration & Admin">
        <a :href="$withBase('/admin/configuration.html')">Module Configuration</a>
        <a :href="$withBase('/admin/onboarding.html')">Onboarding Wizard</a>
        <a :href="$withBase('/configuration/forms.html')">Select Forms</a>
        <a :href="$withBase('/configuration/checkout.html')">Checkout Rules</a>
        <a :href="$withBase('/configuration/design.html')">Design & Overrides</a>
        <a :href="$withBase('/configuration/rules.html')">Conditional Rules</a>
        <a :href="$withBase('/configuration/usernames.html')">Blocked Usernames</a>
        <a :href="$withBase('/integrations/custom.html')">Custom Forms</a>
        <a :href="$withBase('/storefront/admin.html')">Admin Login Protection</a>
        <a :href="$withBase('/operations/reports.html')">Reports & CSV</a>
        <a :href="$withBase('/operations/notifications.html')">Notifications</a>
        <a :href="$withBase('/operations/recovery.html')">Emergency Recovery</a>
      </nav>
    </div>
    <div class="home-guide-card">
      <div class="home-guide-card__head">
        <span class="home-guide-card__number">3</span>
        <h2>Customer Storefront Experience</h2>
      </div>
      <p>See every protected Luma form, with the errors shoppers see.</p>
      <nav aria-label="Customer Storefront Experience">
        <a :href="$withBase('/storefront/luma.html')">Luma Storefront Forms</a>
      </nav>
    </div>
    <div class="home-guide-card">
      <div class="home-guide-card__head">
        <span class="home-guide-card__number">4</span>
        <h2>Hyvä Theme Compatibility</h2>
      </div>
      <p>Install the Hyvä module and see the protected Hyvä forms.</p>
      <nav aria-label="Hyvä Theme Compatibility">
        <a :href="$withBase('/storefront/hyva.html')">Hyvä Theme Support</a>
      </nav>
    </div>
    <div class="home-guide-card">
      <div class="home-guide-card__head">
        <span class="home-guide-card__number">5</span>
        <h2>Help & Support</h2>
      </div>
      <p>Diagnose setup issues and find answers to common questions.</p>
      <nav aria-label="Help & Support">
        <a :href="$withBase('/help/troubleshooting.html')">Troubleshooting</a>
        <a :href="$withBase('/help/faq.html')">FAQ</a>
      </nav>
    </div>
  </div>
</section>
