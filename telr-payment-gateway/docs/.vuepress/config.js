import { defineUserConfig } from "vuepress";
import { defaultTheme } from "@vuepress/theme-default";
import { webpackBundler } from "@vuepress/bundler-webpack";
import { searchPlugin } from "@vuepress/plugin-search";
import { mdEnhancePlugin } from "vuepress-plugin-md-enhance";

export default defineUserConfig({
  base: process.env.VUEPRESS_BASE || "/",

  lang: "en-US",
  title: "Magento 2 Telr Payment",
  description: "Comprehensive user guide for Magento 2 Telr Payment Gateway extension covering installation, Telr credentials, hosted & iframe checkout, Vault saved cards, and online refunds.",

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
      { text: "User Guide", link: "/introduction.html" },
      { text: "Buy Now", link: "https://store.webkul.com/magento2-telr-payment-gateway.html" },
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
            { text: "Module Configuration", link: "/configuration/general-config.html" },
            { text: "Telr Credentials & Modes", link: "/configuration/telr-credentials.html" },
            { text: "Language Translation", link: "/configuration/translation.html" },
          ],
        },
        {
          text: "Admin Operations",
          collapsible: false,
          children: [
            { text: "Order Management", link: "/admin/orders.html" },
            { text: "Capture, Void & Refund", link: "/admin/refunds.html" },
          ],
        },
        {
          text: "Storefront Workflow",
          collapsible: false,
          children: [
            { text: "Checkout Payment Flow", link: "/storefront/checkout.html" },
            { text: "Iframe & Redirect Modes", link: "/storefront/payment-modes.html" },
            { text: "Saved Cards (Vault)", link: "/storefront/vault.html" },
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
