import { execFileSync, spawnSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "dist");

// Assets are served with immutable cache headers, but rewriteProductUrls mutates
// chunk contents AFTER webpack computes filename hashes. Salting the hashes with
// this script's own content forces new filenames whenever the rewrite logic
// changes, so edge/browser caches can never serve a stale chunk under an old name.
const hashSalt = crypto
  .createHash("sha256")
  .update(fs.readFileSync(fileURLToPath(import.meta.url)))
  .digest("hex")
  .slice(0, 12);

const existingProducts = [
  {
    slug: "aliexpress-dropship",
    dir: "aliexpress-dropship",
    title: "Magento 2 AliExpress Dropship",
    description: "User guide for connecting AliExpress, importing products, and managing supplier orders in Magento 2.",
  },
  {
    slug: "hyva-jewelry-theme",
    dir: "hyva-jewelry-theme",
    title: "Magento 2 Hyvä Jewellery Theme",
    description: "User guide for installing, activating, and managing the Hyvä Jewellery Theme.",
  },
  {
    slug: "google-tag-manager",
    dir: "google-tag-manager",
    title: "Magento 2 Google Tag Manager",
    description: "User guide for installing, configuring, and managing the Google Tag Manager extension — events, destinations, consent, and container export.",
  },
  {
    slug: "canva-connector",
    dir: "canva-connector",
    title: "Magento 2 Canva Connector",
    description: "User guide for installing, configuring, and using the Canva Connector extension — design product graphics in Canva and export directly to the Magento 2 product gallery.",
  },
  {
    slug: "ai-chatbot",
    dir: "aichatbot",
    title: "Magento 2 AI Chatbot using Open Source LLM",
    description: "Magento 2 AI Chatbot using Open Source LLM adds a smart virtual assistant to your Adobe Commerce store.",
  },
  {
    slug: "instagram-feeds",
    dir: "instagram-feeds",
    title: "Magento 2 Instagram Feeds",
    description: "User guide for installing, configuring, and running the Instagram Feeds extension — Instagram sync, moderation, grid and slider feeds, shoppable product tagging, and revenue analytics.",
  },
  {
    slug: "restrict-vendor-product",
    dir: "restrict-vendor-product",
    title: "Magento 2 Marketplace Restrict Vendor Product",
    description: "User guide for installing, configuring, and running the Restrict Vendor Product extension.",
  },
  {
    slug: "store-optimization-doc",
    dir: "store-optimization-doc",
    title: "Magento 2 Store Optimization",
    description: "User guide for installing, configuring, and running the Store Optimization extension.",
  },
  {
    slug: "marketplace-adyen-payment-gateway",
    dir: "marketplace-adyen-payment-gateway",
    title: "Magento 2 Marketplace Adyen Payment Gateway",
    description: "User guide for installing, configuring, and running the Marketplace Adyen Payment Gateway extension.",
  },
  {
    slug: "multishopify-mage-connect",
    dir: "multishopify-mage-connect",
    title: "Magento 2 Multi Shopify Connector",
    description: "User guide for installing, configuring, and running the Multi Shopify Connector extension.",
  },
  {
    slug: "ai-review-translator",
    dir: "aireviewtranslator",
    title: "Magento 2 OpenAI Review Translator",
    description: "Magento 2 AI Review Translator facilitates the admin to translate the customer’s product reviews.",
  },
  {
    slug: "show-seller-on-category",
    dir: "show-seller-on-category",
    title: "Magento 2 Marketplace Show Seller on Category",
    description: "User guide for installing, configuring, and running the Show Seller on Category extension.",
  },
  {
    slug: "email-marketing-doc",
    dir: "email-marketing-doc",
    title: "Magento 2 Email Marketing",
    description: "User guide for installing, configuring, and running the Email Marketing extension.",
  },
  {
    slug: "amazon-magento-connect",
    dir: "amazon-magento-connect",
    title: "Magento 2 Amazon Connector",
    description: "User guide for installing, configuring, and running the Amazon Connector extension.",
  },
  {
    slug: "push-notification-docs",
    dir: "push-notification-docs",
    title: "Magento 2 Push Notification",
    description: "User guide for installing and configuring Magento 2 Push Notification.",
  },
  {
    slug: "quote-system",
    dir: "quote-system",
    title: "Magento 2 Quote System",
    description: "User guide for installing, configuring, and managing the Quote System extension — quote cart, guest quotes, conversation, workflow, and GraphQL.",
  },
  {
    slug: "mp-campaign-docs",
    dir: "mp-campaign-docs",
    title: "Magento 2 Marketplace Campaign",
    description: "User guide for installing, configuring, and managing Magento 2 Marketplace Campaign extension.",
  },
  {
    slug: "service-fee",
    dir: "service-fee",
    title: "Magento 2 Service Fee",
    description: "User guide for installing, configuring, and managing Magento 2 Service Fee extension.",
  },
  {
    slug: "recurring-plan-for-discount",
    dir: "recurring-plan-for-discount",
    title: "Magento 2 Recurring Plan For Discount",
    description: "User guide for installing, configuring, and managing Magento 2 Recurring Plan For Discount extension.",
  },
  {
    slug: "price-drop-alert-docs",
    dir: "price-drop-alert-docs",
    title: "Magento 2 Price Drop Alert",
    description: "User guide for installing, configuring, and managing Magento 2 Price Drop Alert extension.",
  },
  {
    slug: "marketplace-usps-shipping",
    dir: "marketplace-usps-shipping",
    title: "Magento 2 Marketplace USPS Shipping",
    description: "User guide for installing, configuring, and managing the Marketplace USPS Shipping extension for Magento 2 — real-time domestic and international USPS V3 rates, seller portal OAuth2 credentials, packaging slips, and shipping labels.",
  },
  {
    slug: "magento2-table-rate",
    dir: "magento2-table-rate",
    title: "Magento 2 Table Rate Shipping",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Multi Shipping Method with Price Range and Zip Range (Mage Table Rate) extension.",
  },
  {
    slug: "marketplace-size-chart",
    dir: "marketplace-size-chart",
    title: "Magento 2 Marketplace Size Chart",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Marketplace Size Chart Template extension.",
  },
  {
    slug: "age-restriction",
    dir: "age-restriction",
    title: "Magento 2 Age Restriction",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Age Restriction (Verification) extension.",
  },
  {
    slug: "shopping-list",
    dir: "shopping-list",
    title: "Magento 2 Shopping List",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Shopping List extension.",
  },
  {
    slug: "mp-gift-card-doc",
    dir: "mp-gift-card-doc",
    title: "Magento 2 Marketplace Gift Card",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Marketplace Gift Card extension.",
  },
  {
    slug: "ai-content-generator",
    dir: "ai-content-generator",
    title: "Magento 2 AI Content Generator",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 AI Content Generator.",
  },
  {
    slug: "elasticsearch-doc",
    dir: "elasticsearch-doc",
    title: "Magento 2 Elasticsearch",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Elasticsearch Module.",
  },
  {
    slug: "mp-rma-doc",
    dir: "mp-rma-doc",
    title: "Magento 2 Marketplace RMA System",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Marketplace RMA System Module.",
  },
  {
    slug: "ai-product-review-summary",
    dir: "ai-product-review-summary",
    title: "Magento 2 ChatGPT Product Review Summary",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 ChatGPT Product Review Summary extension — AI-written \"Customers Say\" summaries of approved product reviews.",
  },
  {
    slug: "zoho-sso",
    dir: "zoho-sso",
    title: "Magento 2 Zoho SSO",
    description: "User guide for installing, configuring, and using the Webkul Magento 2 Zoho SSO extension — let customers sign in or sign up with their Zoho account on login, registration, and checkout.",
  },
  {
    slug: "magento2-order-edit",
    dir: "magento2-order-edit",
    title: "Magento 2 Order Edit",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Order Edit extension.",
  },
  {
    slug: "seller-subdomain-doc",
    dir: "seller-subdomain-doc",
    title: "Magento 2 Multi Vendor Seller Subdomain",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Multi Vendor Seller Subdomain extension.",
  },
  {
    slug: "multi-wishlist",
    dir: "multi-wishlist",
    title: "Magento 2 Multiple Wishlist",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Multiple Wishlist extension.",
  },
  {
    slug: "openstreetmap-address-autocomplete",
    dir: "openstreetmap-address-autocomplete",
    title: "Magento 2 OpenStreetMap Address AutoComplete",
    description: "User guide for installing, configuring, and using the Webkul Magento 2 OpenStreetMap Address AutoComplete extension — fast, accurate, and cost-effective address suggestions powered by OpenStreetMap Nominatim.",
  },
  {
    slug: "smart-device-base-promotion-doc",
    dir: "smart-device-base-promotion-doc",
    title: "Magento 2 Smart Device Based Promotion",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Smart Device Based Promotion.",
  },
  {
    slug: "make-an-offer-doc",
    dir: "make-an-offer-doc",
    title: "Magento 2 Make An Offer",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Make An Offer.",
  },
  {
    slug: "quickbooks-connect",
    dir: "quickbooks-connect",
    title: "Magento 2 Quickbooks Connect",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Quickbooks Connect.",
  },
  {
    slug: "mp-web-push-notification",
    dir: "mp-web-push-notification",
    title: "Magento 2 Marketplace Web Push Notification",
    description: "User guide for installing, configuring, and managing the Marketplace Web Push Notification extension for Magento 2",
  },
  {
    slug: "akeneo-connector",
    dir: "akeneo-connector",
    title: "Magento 2 Akeneo PIM Connector",
    description: "Comprehensive user guide and technical documentation for integrating, configuring, and operating the Webkul Akeneo PIM Connector for Magento 2.",
  },
  {
    slug: "etsy-magento-connect",
    dir: "etsy-magento-connect",
    title: "Magento 2 Marketplace Etsy Connector",
    description: "User guide for installing, configuring, and using the Webkul Magento 2 Marketplace Etsy Connector extension.",
  },
  {
    slug: "hipercalzado-connector",
    dir: "hipercalzado-connector",
    title: "Magento 2 Hipercalzado Connector",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Hipercalzado Connector extension.",
  },
  {
    slug: "mp-catalog-translation-doc",
    dir: "mp-catalog-translation-doc",
    title: "Magento 2 Marketplace Catalog Translation",
    description: "User guide for installing, configuring, and using the Marketplace Catalog Translation extension for Magento 2.",
  },
  {
    slug: "mp-mass-upload",
    dir: "mp-mass-upload",
    title: "Magento 2 Marketplace Mass Upload",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Marketplace Mass Upload extension.",
  },
  {
    slug: "mp-recurring-payment",
    dir: "mp-recurring-payment",
    title: "Magento 2 Multi Vendor Recurring Payments & Subscription",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Multi Vendor Recurring Payments & Subscription extension.",
  },
  {
    slug: "two-factor-auth",
    dir: "two-factor-auth",
    title: "Magento 2 Two Factor Authentication",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Two Factor Authentication extension.",
  },
  {
    slug: "parcelperfect-shipping",
    dir: "parcelperfect-shipping",
    title: "Magento 2 ParcelPerfect Shipping",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 ParcelPerfect Shipping extension.",
  },
  {
    slug: "mp-saas",
    dir: "mp-saas",
    title: "Magento 2 Marketplace Multi Company SaaS",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Marketplace Multi Company SaaS extension.",
  },
  {
    slug: "mp-custom-option",
    dir: "mp-custom-option",
    title: "Magento 2 Marketplace Custom Option",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Marketplace Custom Option extension.",
  },
  {
    slug: "purchase-management",
    dir: "purchase-management",
    title: "Magento 2 Purchase Order Management",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Purchase Order Management extension.",
  },
  {
    slug: "mp-vendor-dropship",
    dir: "mp-vendor-dropship",
    title: "Magento 2 Marketplace Multi Vendor Dropship",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Marketplace Multi Vendor Dropship extension.",
  },
  {
    slug: "marketplace-vendor-attribute",
    dir: "marketplace-vendor-attribute",
    title: "Magento 2 Marketplace Vendor Attribute Manager",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Marketplace Vendor Attribute Manager.",
  },
  {
    slug: "seller-invitation",
    dir: "seller-invitation",
    title: "Magento 2 Marketplace Seller Invitation",
    description: "User guide for installing, configuring, and using the Webkul Magento 2 Marketplace Seller Invitation extension.",
  },
  {
    slug: "marketplace-canadapost-shipping",
    dir: "marketplace-canadapost-shipping",
    title: "Magento 2 Marketplace Canadapost Shipping",
    description: "User guide for installing, configuring, and using the Webkul Magento 2 Marketplace Canadapost Shipping extension.",
  },
  {
    slug: "magento2-shippo-shipping",
    dir: "magento2-shippo-shipping",
    title: "Magento 2 Shippo Shipping",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Shippo Shipping extension.",
  },
  {
    slug: "sales-rep",
    dir: "sales-rep",
    title: "Magento 2 Sales Representative",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Sales Representative extension.",
  },
  {
    slug: "video-player",
    dir: "video-player",
    title: "Magento 2 Video Player",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Video Player extension.",
  },
  {
    slug: "ai-mp-content-generator",
    dir: "ai-mp-content-generator",
    title: "Magento 2 Marketplace AI Content Generator",
    description: "User guide for configuring and using the Webkul Magento 2 Marketplace AI Content Generator for admins and sellers.",
  },
  {
    slug: "web-to-print",
    dir: "web-to-print",
    title: "Magento 2 Web To Print",
    description: "User guide for installing, configuring, and using the Webkul Magento 2 / Adobe Commerce Web To Print extension.",
  },
  {
    slug: "pwa",
    dir: "pwa",
    title: "Magento 2 Progressive Web Application",
    description: "User guide for configuring and using the Webkul Magento 2 Progressive Web Application.",
  },
  {
    slug: "split-and-merge-order",
    dir: "split-and-merge-order",
    title: "Magento 2 Order Split & Merge",
    description: "User guide for configuring and using the Webkul Magento 2 Order Split & Merge.",
  },
  {
    slug: "address-auto-complete",
    dir: "address-auto-complete",
    title: "Magento 2 Google Address Auto Complete",
    description: "User guide for configuring and using the Webkul Magento 2 Google Address Auto Complete.",
  },
  {
    slug: "ai-product-recommendation",
    dir: "ai-product-recommendation",
    title: "Magento 2 AI Product Recommendation",
    description: "User guide for configuring and using the Webkul Magento 2 AI Product Recommendation.",
  },
  {
    slug: "dropship",
    dir: "dropship",
    title: "Magento 2 Dropship",
    description: "User guide for configuring and using the Webkul Magento 2 Dropship.",
  },
  {
    slug: "gift-card",
    dir: "gift-card",
    title: "Magento 2 Gift Card Extension",
    description: "User guide for configuring and using the Webkul Magento 2 Gift Card Extension.",
  },
  {
    slug: "shopware-connector",
    dir: "shopware-connector",
    title: "Magento 2 Shopware Connector",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Shopware Connector extension — multi-store synchronization, category mapping, order status mapping, and queue-based product & order imports.",
  },
  {
    slug: "gst-india",
    dir: "gst-india",
    title: "Magento 2 GST India",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 GST India extension.",
  },
  {
    slug: "telr-payment-gateway",
    dir: "telr-payment-gateway",
    title: "Magento 2 Telr Payment Gateway",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Telr Payment Gateway extension.",
  },
  {
    slug: "hetzner-object-storage",
    dir: "hetzner-object-storage",
    title: "Magento 2 Hetzner Object Storage",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Hetzner Object Storage.",
  },
  {
    slug: "background-removal",
    dir: "background-removal",
    title: "Magento 2 Image Background Removal",
    description: "User guide for installing, configuring, and managing the Webkul Magento 2 Image Background Removal.",
  },
  {
    slug: "store-pickup",
    dir: "store-pickup",
    title: "Magento 2 Store Pickup",
    description: "User guide for configuring pickup locations, managing orders, and verifying in-store handover.",
  },
  {
    slug: "shiprocket",
    dir: "shiprocket",
    title: "Magento 2 ShipRocket Shipping",
    description: "User guide for installing, configuring, and managing Webkul Magento 2 ShipRocket Shipping extension.",
  },
  {
    slug: "magento2-cloudflare-turnstile",
    dir: "magento2-cloudflare-turnstile",
    title: "Magento 2 Cloudflare Turnstile",
    description: "User guide for configuring and using the Webkul Magento 2 Cloudflare Turnstile.",
  },
  {
    slug: "magento2-power-bi-connector",
    dir: "magento2-power-bi-connector",
    title: "Magento 2 Power BI Connector",
    description: "User guide for configuring and using the Webkul Magento 2 Power BI Connector.",
  },
  {
    slug: "magento2-otp",
    dir: "magento2-otp",
    title: "Magento 2 OTP",
    description: "User guide for configuring and using the Webkul Magento 2 OTP.",
  },
  {
    slug: "magento2-mcp",
    dir: "magento2-mcp",
    title: "Magento 2 MCP Server & Store Chat Agent",
    description: "User guide for installing, configuring, and using the Webkul Magento 2 MCP Server & Store Chat Agent.",
  },
];

const discoverProducts = () => {
  const folders = fs.readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  const products = [];
  for (const slug of folders) {
    const manifest = path.join(root, slug, "guide.json");
    if (!fs.existsSync(manifest)) continue;

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)
        || existingProducts.some(({ slug: existingSlug, dir }) => slug === existingSlug || slug === dir)
        || fs.existsSync(path.join(root, "homepage", slug))) {
      throw new Error(`Invalid or reserved guide folder: ${slug}`);
    }

    const metadata = JSON.parse(fs.readFileSync(manifest, "utf8"));
    const { title, description } = metadata ?? {};
    if (typeof title !== "string" || !title.trim()
        || typeof description !== "string" || !description.trim()) {
      throw new Error(`${slug}/guide.json requires a title and description`);
    }
    products.push({ slug, dir: slug, title, description });
  }
  return products;
};

export const products = [...existingProducts, ...discoverProducts()];

const run = (command, args, options = {}) => {
  const result = spawnSync(command, args, {
    cwd: root,
    stdio: "inherit",
    shell: process.platform === "win32",
    ...options,
  });

  if (result.status !== 0) {
    throw new Error(`${command} ${args.join(" ")} failed`);
  }
};

const escapeHtml = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const rewriteProductUrls = (dir, slug) => {
  const starters = [
    "images",
    "screenshots",
    "homepage",
    "chrome",
    "pages",
    "help",
    "introduction",
    "requirements",
    "installation",
    "activation",
    "favicon",
    "manifest.webmanifest",
    "apple-touch-icon",
    "service-worker",
    "workbox",
    "404",
    "features",
    "setup",
    "usage",
    "configuration",
    "admin",
    "customer",
    "seller-management",
    "admin-management",
    "storefront",
    "vendor",
    "seller",
    "hyva",
    "dashboard",
    "quotation",
    "team",
    "pricelist",
    "graphql",
    "frontend",
    "credentials",
    "firebase",
    "cli",
    "agents",
    "developers"
  ].join("|");

  const rewriteFile = (file) => {
    const ext = path.extname(file);
    if (![".html", ".js", ".css", ".webmanifest"].includes(ext)) return;

    const current = fs.readFileSync(file, "utf8");
    const rewritten = current.replace(
      new RegExp(`\\b(href|src)=(["'])/(?!${slug}/|/|#|https?:|mailto:|tel:)(${starters})(?=[/."'?)#])`, "g"),
      `$1=$2/${slug}/$3`
    );

    if (rewritten !== current) {
      fs.writeFileSync(file, rewritten);
    }
  };

  const walk = (entry) => {
    const stats = fs.statSync(entry);
    if (stats.isDirectory()) {
      for (const child of fs.readdirSync(entry)) {
        walk(path.join(entry, child));
      }
      return;
    }
    rewriteFile(entry);
  };

  walk(dir);
};

const productDist = (product) => path.join(root, product.dir, "docs", ".vuepress", "dist");

export const selectProducts = (changedPaths) => {
  const shared = changedPaths.some((file) =>
    file.startsWith("scripts/") || file.startsWith(".github/workflows/") ||
    ["package.json", "package-lock.json", ".node-version", ".npmrc"].includes(file)
  );
  return shared ? products : products.filter(({ dir }) =>
    changedPaths.some((file) => file.startsWith(`${dir}/`))
  );
};

const requireEntryPage = (dir) => {
  if (!fs.existsSync(path.join(dir, "index.html"))) {
    throw new Error(`Missing guide entry page in ${dir}`);
  }
};

const buildProduct = (product) => {
  fs.rmSync(productDist(product), { recursive: true, force: true });
  run("npm", ["ci", "--prefix", product.dir]);
  run("npm", ["run", "build", "--prefix", product.dir], {
    env: {
      ...process.env,
      VUEPRESS_BASE: `/${product.slug}/`,
      VUEPRESS_HASH_SALT: hashSalt,
    },
  });
  requireEntryPage(productDist(product));
};

export const assembleSite = (sourceFor, destination = outDir) => {
  for (const product of products) {
    requireEntryPage(sourceFor(product));
  }

  fs.rmSync(destination, { recursive: true, force: true });
  fs.mkdirSync(destination, { recursive: true });

  for (const product of products) {
    const targetDir = path.join(destination, product.slug);
    fs.cpSync(sourceFor(product), targetDir, { recursive: true });
    rewriteProductUrls(targetDir, product.slug);
    fs.rmSync(path.join(targetDir, "_headers"), { force: true });
  }

  const cards = products
    .map(
      (product) => `
            <a class="card" role="listitem" href="/${product.slug}/">
              <span class="eyebrow">User Guide</span>
              <strong>${escapeHtml(product.title)}</strong>
              <span class="card-desc">${escapeHtml(product.description)}</span>
              <span class="card-cta">Read the guide &rarr;</span>
            </a>`
    )
    .join("");

  const homepageDir = path.join(root, "homepage");
  const homepageStyleHash = crypto
    .createHash("sha256")
    .update(fs.readFileSync(path.join(homepageDir, "styles.css")))
    .digest("hex")
    .slice(0, 10);
  const homepage = fs
    .readFileSync(path.join(homepageDir, "index.html"), "utf8")
    .replace("<!-- PRODUCT_CARDS -->", cards.trim())
    .replace('href="/styles.css"', `href="/styles.css?v=${homepageStyleHash}"`);

  fs.writeFileSync(path.join(destination, "index.html"), homepage);
  for (const file of fs.readdirSync(homepageDir)) {
    if (file === "index.html") continue;
    fs.cpSync(path.join(homepageDir, file), path.join(destination, file), { recursive: true });
  }

  fs.writeFileSync(
    path.join(destination, "404.html"),
    `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page not found</title><body style="font-family:system-ui,sans-serif;margin:48px"><h1>Page not found</h1><p><a href="/">Go to Magento documentation</a></p></body></html>`
  );

  const productHeaderRules = products
    .map(
      (product) => `
/${product.slug}/assets/*
  ! Cache-Control
  Cache-Control: public, max-age=31536000, immutable

/${product.slug}/service-worker.js
  ! Cache-Control
  Cache-Control: no-cache
`
    )
    .join("");

  fs.writeFileSync(
    path.join(destination, "_headers"),
    `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Cache-Control: no-cache

/trust/*
  ! Cache-Control
  Cache-Control: public, max-age=31536000, immutable

/webkul-logo.png
  ! Cache-Control
  Cache-Control: public, max-age=31536000, immutable

/styles.css
  ! Cache-Control
  Cache-Control: public, max-age=31536000, immutable
${productHeaderRules}`
  );
};

const main = ([command, arg]) => {
  switch (command) {
    case "plan": {
      const selected = arg ? selectProducts(execFileSync(
        "git", ["diff", "--name-only", "-z", "--no-renames", arg, "HEAD", "--"],
        { cwd: root, encoding: "utf8" }
      ).split("\0").filter(Boolean)) : products;
      console.log(JSON.stringify(selected.map(({ slug, dir }) => ({ slug, dir }))));
      break;
    }
    case "guide": {
      const product = products.find(({ slug }) => slug === arg);
      if (!product) throw new Error(`Unknown guide ${arg}`);
      buildProduct(product);
      break;
    }
    case "assemble":
      if (!arg) throw new Error("Provide the guide artifact directory");
      assembleSite((product) => path.resolve(arg, `guide-${product.slug}`));
      break;
    case undefined:
      products.forEach(buildProduct);
      assembleSite(productDist);
      break;
    default:
      throw new Error(`Unknown command ${command}`);
  }
};

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2));
}
