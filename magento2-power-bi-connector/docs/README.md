---
home: true
heroFullScreen: false
heroText: Magento 2 Power BI Connector
tagline: Send your Magento store data to Microsoft Power BI, view Power BI reports and dashboards in the Magento Admin and get alerts when key numbers change.
actions:
  - text: Start User Guide
    link: /introduction
    type: primary
  - text: View Extension
    link: https://store.webkul.com/magento2-power-bi-connector.html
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
      <p>Check what you need, install the extension and activate your license.</p>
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
        <h2>Connect to Power BI</h2>
      </div>
      <p>Create an Azure app, enter its keys in Magento and sign in to Power BI.</p>
      <nav aria-label="Connect to Power BI">
        <a :href="$withBase('/setup/azure-app.html')">Get Azure Credentials</a>
        <a :href="$withBase('/setup/configuration.html')">Module Configuration</a>
        <a :href="$withBase('/setup/admin-menu.html')">Admin Menu</a>
      </nav>
    </div>
    <div class="home-guide-card">
      <div class="home-guide-card__head">
        <span class="home-guide-card__number">3</span>
        <h2>Send Store Data</h2>
      </div>
      <p>Create workspaces, datasets and tables, pick your data and keep it up to date.</p>
      <nav aria-label="Send Store Data">
        <a :href="$withBase('/data/workspaces.html')">Workspaces</a>
        <a :href="$withBase('/data/datasets.html')">Datasets</a>
        <a :href="$withBase('/data/tables.html')">Tables</a>
        <a :href="$withBase('/data/query-builder.html')">Query Builder</a>
        <a :href="$withBase('/data/load-profiles.html')">Load Profiles</a>
        <a :href="$withBase('/data/automatic-sync.html')">Automatic Data Sync</a>
        <a :href="$withBase('/data/abandoned-carts.html')">Abandoned Carts</a>
      </nav>
    </div>
    <div class="home-guide-card">
      <div class="home-guide-card__head">
        <span class="home-guide-card__number">4</span>
        <h2>Reports & Analytics</h2>
      </div>
      <p>Watch store numbers in Magento and open your Power BI reports and dashboards.</p>
      <nav aria-label="Reports & Analytics">
        <a :href="$withBase('/reports/analytics-dashboard.html')">Analytics Dashboard</a>
        <a :href="$withBase('/reports/power-bi-console.html')">Build Reports in Power BI</a>
        <a :href="$withBase('/reports/reports.html')">Power BI Reports</a>
        <a :href="$withBase('/reports/dashboards.html')">Power BI Dashboards</a>
      </nav>
    </div>
    <div class="home-guide-card">
      <div class="home-guide-card__head">
        <span class="home-guide-card__number">5</span>
        <h2>Alerts & Monitoring</h2>
      </div>
      <p>Get emails when numbers cross a limit and check that every data push worked.</p>
      <nav aria-label="Alerts & Monitoring">
        <a :href="$withBase('/monitoring/smart-alerts.html')">Smart Alerts</a>
        <a :href="$withBase('/monitoring/alert-history.html')">Alert History</a>
        <a :href="$withBase('/monitoring/sync-logs.html')">Sync Logs</a>
        <a :href="$withBase('/monitoring/retry-queue.html')">Retry Queue</a>
      </nav>
    </div>
    <div class="home-guide-card">
      <div class="home-guide-card__head">
        <span class="home-guide-card__number">6</span>
        <h2>Help & Support</h2>
      </div>
      <p>Fix common setup problems and find answers to frequent questions.</p>
      <nav aria-label="Help & Support">
        <a :href="$withBase('/help/troubleshooting.html')">Troubleshooting</a>
        <a :href="$withBase('/help/faq.html')">FAQ</a>
      </nav>
    </div>
  </div>
</section>
