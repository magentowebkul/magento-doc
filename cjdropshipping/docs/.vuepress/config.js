import { defineUserConfig } from "vuepress";
import { defaultTheme } from "@vuepress/theme-default";
import { webpackBundler } from "@vuepress/bundler-webpack";
import { searchPlugin } from "@vuepress/plugin-search";
import { mdEnhancePlugin } from "vuepress-plugin-md-enhance";

export default defineUserConfig({
  base: process.env.VUEPRESS_BASE || "/",

  lang: "en-US",
  title: "Magento 2 CJ Dropshipping",
  description: "Comprehensive user guide for Magento 2 CJ Dropshipping extension covering account connection, webhook sync, category mapping, product import, order fulfillment, and shipping.",

  head: [
    ["link", { rel: "icon", href: "/favicon.ico", type: "image/x-icon" }],
    ["link", { rel: "shortcut icon", href: "/favicon.ico", type: "image/x-icon" }],
    ["link", { rel: "apple-touch-icon", href: "/favicon.png" }],
  ],

  bundler: webpackBundler({
    scss: {
      sassOptions: {
        quietDeps: true,
      },
    },
    sass: {
      sassOptions: {
        quietDeps: true,
      },
    },
  }),

  theme: defaultTheme({
    logo: "/images/webkul-logo.png",
    sidebarDepth: 0,

    repo: null,
    editLink: false,
    lastUpdated: false,
    contributors: false,

    navbar: [
      { text: "Live Demo", link: "https://magento-demo.webkul.in/wixconnector/?demo=Webkul_CJDropshipping" },
      { text: "Buy Now", link: "https://store.webkul.com/magento2-cj-dropshipping.html" },
      { text: "Support", link: "https://webkul.uvdesk.com/en/customer/create-ticket/" },
    ],

    sidebar: {
      "/": [
        {
          text: "Getting Started",
          collapsible: false,
          children: [
            { text: "Introduction", link: "/introduction.html" },
            { text: "Requirements", link: "/requirements.html" },
            { text: "Installation", link: "/installation.html" },
          ],
        },
        {
          text: "Configuration",
          collapsible: false,
          children: [
            { text: "Connect CJ Account", link: "/configuration/account-setup.html" },
            { text: "Delivery Settings", link: "/configuration/delivery-settings.html" },
            { text: "General Configuration", link: "/configuration/general-config.html" },
            { text: "Multi-Lingual & Translation", link: "/configuration/translation.html" },
          ],
        },
        {
          text: "Admin Operations",
          collapsible: false,
          children: [
            { text: "Category Mapping", link: "/admin/category-mapping.html" },
            { text: "Import Products", link: "/admin/import-products.html" },
            { text: "Product Listing", link: "/admin/product-listing.html" },
            { text: "Mapped Orders", link: "/admin/mapped-orders.html" },
          ],
        },
        {
          text: "Storefront Workflow",
          collapsible: false,
          children: [
            { text: "Shipping & Checkout", link: "/storefront/shipping-checkout.html" },
          ],
        },
        {
          text: "Help & Support",
          collapsible: false,
          children: [
            { text: "Troubleshooting", link: "/help/troubleshooting.html" },
            { text: "FAQ & Support", link: "/help/faq.html" },
          ],
        },
      ],
    },
  }),

  plugins: [
    searchPlugin({ maxSuggestions: 10 }),
    mdEnhancePlugin({ mermaid: true }),
  ],
});
