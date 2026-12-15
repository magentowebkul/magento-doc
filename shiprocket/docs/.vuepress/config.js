import { defineUserConfig } from "vuepress";
import { defaultTheme } from "@vuepress/theme-default";
import { webpackBundler } from "@vuepress/bundler-webpack";
import { searchPlugin } from "@vuepress/plugin-search";
import { mdEnhancePlugin } from "vuepress-plugin-md-enhance";

export default defineUserConfig({
  base: process.env.VUEPRESS_BASE || "/",

  lang: "en-US",
  title: "Magento 2 ShipRocket Shipping",
  description:
    "Comprehensive user guide for Magento 2 ShipRocket Shipping extension covering live domestic and international courier rates, AWB assignment, shipping label generation, order cancellation, and live tracking.",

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
      { text: "Live Demo", link: "https://store.webkul.com/" },
      { text: "Buy Now", link: "https://store.webkul.com/" },
      { text: "Support", link: "https://webkul.uvdesk.com/" },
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
            { text: "Module Configuration", link: "/configuration/general-config.html" },
            { text: "Currency & Store Setup", link: "/configuration/currency-setup.html" },
            { text: "International Shipping", link: "/configuration/international-shipping.html" },
            { text: "Multi-Lingual & Translation", link: "/configuration/translation.html" },
          ],
        },
        {
          text: "Admin Operations",
          collapsible: false,
          children: [
            { text: "Shipment & Label Generation", link: "/admin/shipment-labels.html" },
            { text: "Order & AWB Cancellation", link: "/admin/order-cancellation.html" },
            { text: "Admin Order Creation", link: "/admin/create-order.html" },
          ],
        },
        {
          text: "Storefront Workflow",
          collapsible: false,
          children: [
            { text: "Checkout & Courier Selection", link: "/storefront/checkout.html" },
            { text: "Live Order Tracking", link: "/storefront/tracking.html" },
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
