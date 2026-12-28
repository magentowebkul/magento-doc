---
home: true
heroText: Magento 2 Two Factor Authentication
tagline: Set up customer verification for registration and sign-in, choose a delivery method, and manage recovery codes and remembered browsers.
actions:
  - text: Start User Guide
    link: /introduction.html
    type: primary
  - text: Buy Now
    link: https://store.webkul.com/magento2-two-factor-authentication.html
    type: secondary
---

<section class="home-trust" aria-labelledby="home-trust-title">
<div class="home-trust-panel">
<a class="home-trust-badge" href="https://www.hyva.io/technology-partners" target="_blank" rel="noopener noreferrer">
<img :src="$withBase('/images/trust/hyva.webp')" alt="" loading="lazy">
<span>Hyvä <strong>Technology</strong> Partner</span>
</a>
<a class="home-trust-badge" href="https://www.hyva.io/find-an-agency" target="_blank" rel="noopener noreferrer">
<img :src="$withBase('/images/trust/hyva.webp')" alt="" loading="lazy">
<span>Hyvä <strong>Agency</strong> Partner</span>
</a>
<a class="home-trust-badge" href="https://partners.adobe.com/s/directory/technology/webkul%20software%20pvt%20ltd" target="_blank" rel="noopener noreferrer">
<img :src="$withBase('/images/trust/adobe-partner.webp')" alt="" loading="lazy">
<span>Adobe Technology Partner<br><strong>Silver</strong></span>
</a>
<a class="home-trust-badge" href="https://commercemarketplace.adobe.com/partner/webkul" target="_blank" rel="noopener noreferrer">
<img :src="$withBase('/images/trust/adobe-partner.webp')" alt="" loading="lazy">
<span>Adobe Solution Partner<br><strong>Bronze</strong></span>
</a>
<a class="home-trust-badge" href="https://exchange.adobe.com/apps/ec/1200018/Webkul---BuyBizSupplies" target="_blank" rel="noopener noreferrer">
<img :src="$withBase('/images/trust/adobe-partner.webp')" alt="" loading="lazy">
<span><strong>Adobe Rapid Deployment</strong><br>Partner Solution</span>
</a>
<a class="home-trust-badge" href="https://pars.cmmiinstitute.com/appraisals/74954" target="_blank" rel="noopener noreferrer">
<img :src="$withBase('/images/trust/cmmi-appraised.webp')" alt="" loading="lazy">
<span>Webkul Appraised at<br><strong>CMMI Level 3</strong></span>
</a>
<a class="home-trust-review home-trust-review--clutch" href="https://clutch.co/profile/webkul#highlights" target="_blank" rel="noopener noreferrer" aria-label="4.9 out of 5 Clutch Review">
<img class="home-trust-review__logo" :src="$withBase('/images/trust/clutch-logo.png')" alt="" loading="lazy">
<span><strong>4.9 <span class="home-trust-stars">★★★★★</span></strong><br>Clutch Review</span>
</a>
<a class="home-trust-review home-trust-review--google" href="https://www.google.com/search?q=webkul#lrd=0x390ce561c5555555:0xcfb40ae166ce6c21,1" target="_blank" rel="noopener noreferrer" aria-label="4.5 out of 5 Google Review">
<img class="home-trust-review__logo" :src="$withBase('/images/trust/google-logo.png')" alt="" loading="lazy">
<span><strong>4.5 <span class="home-trust-stars">★★★★★</span></strong><br>Google Review</span>
</a>
</div>
<p id="home-trust-title">The world's top brands trust Webkul</p>
</section>

<section class="home-learn" aria-label="Get started and learn more">
<div class="home-learn-grid">
<div class="home-guide-card">
<div class="home-guide-card__head">
<span class="home-guide-card__number">1</span>
<h2>Get Started</h2>
</div>
<p>Understand the module capabilities, verify prerequisites, and complete extension installation.</p>
<nav aria-label="Install and connect guides">
<a :href="$withBase('/introduction.html')">Introduction</a>
<a :href="$withBase('/requirements.html')">Requirements & Dependencies</a>
<a :href="$withBase('/installation.html')">Installation Guide</a>
<a :href="$withBase('/setup/twilio-setup.html')">Twilio SMS Setup</a>
<a :href="$withBase('/setup/firebase-setup.html')">Firebase FCM Setup</a>
</nav>
</div>

<div class="home-guide-card">
<div class="home-guide-card__head">
<span class="home-guide-card__number">2</span>
<h2>Configuration & Channels</h2>
</div>
<p>Configure general 2FA rules, IP whitelisting, and choose your preferred verification channel.</p>
<nav aria-label="Configuration and verification channels">
<a :href="$withBase('/configuration/admin-config.html')">Admin Configuration</a>
<a :href="$withBase('/configuration/translation.html')">i18n Translation</a>
<a :href="$withBase('/channels/mobile-sms.html')">Mobile SMS (Twilio)</a>
<a :href="$withBase('/channels/whatsapp.html')">WhatsApp</a>
<a :href="$withBase('/channels/email-otp.html')">Email OTP</a>
<a :href="$withBase('/channels/email-link.html')">Email Verification Link</a>
<a :href="$withBase('/channels/push-notification.html')">Browser Push Notification</a>
<a :href="$withBase('/channels/totp-authenticator.html')">TOTP Authenticator App</a>
</nav>
</div>

<div class="home-guide-card">
<div class="home-guide-card__head">
<span class="home-guide-card__number">3</span>
<h2>Security & Recovery</h2>
</div>
<p>Safeguard user accounts with backup codes, account lockout, IP bypass, and admin management.</p>
<nav aria-label="Security and recovery guides">
<a :href="$withBase('/security/remembered-browsers.html')">Remembered Browsers</a>
<a :href="$withBase('/security/backup-codes.html')">Backup Recovery Codes</a>
<a :href="$withBase('/security/lockout-protection.html')">Brute-Force & Lockout</a>
<a :href="$withBase('/security/admin-management.html')">Admin Backend Management</a>
<a :href="$withBase('/help/troubleshooting.html')">Troubleshooting</a>
<a :href="$withBase('/help/faq.html')">FAQ & Support</a>
</nav>
</div>
</div>
</section>
