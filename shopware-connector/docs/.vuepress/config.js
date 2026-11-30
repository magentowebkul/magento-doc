import { defineUserConfig } from "vuepress";
import { defaultTheme } from "@vuepress/theme-default";
import { webpackBundler } from "@vuepress/bundler-webpack";
import { searchPlugin } from "@vuepress/plugin-search";
import { mdEnhancePlugin } from "vuepress-plugin-md-enhance";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineUserConfig({
  base: process.env.VUEPRESS_BASE || "/",

  clientConfigFile: path.resolve(__dirname, "./client.js"),
  lang: "en-US",
  title: "Magento 2 Shopware Connector",
  description: "User guide for installing and configuring Webkul Magento 2 Shopware Connector Extension.",

  head: [
    ["link", { rel: "icon", href: "/favicon.ico" }],
  ],

  bundler: webpackBundler({
    chainWebpack: (config) => {
      config.merge({
        ignoreWarnings: [
          { message: /Future import deprecation is not yet active/ },
          { message: /The Sass if\(\) syntax is deprecated/ },
          { message: /Deprecation Warning/ },
          { message: /sass-loader/ }
        ]
      });
    }
  }),

  theme: defaultTheme({
    logo: '/images/webkul-logo.webp',
    repo: null,
    editLink: false,
    lastUpdated: false,
    contributors: false,
    sidebarDepth: 0,

    navbar: [
      { text: "Live Demo", link: "https://webkul.bookingcommerce.com/en/shopware" },
      { text: "Buy Now",   link: "https://store.webkul.com/magento2-shopware-connector.html" },
      { text: "Support",   link: "https://webkul.uvdesk.com/en/" },
    ],

    sidebar: {
      "/": [
        {
          text: "Getting Started",
          collapsible: false,
          children: [
            { text: "Introduction", link: "/introduction" },
            { text: "Requirements", link: "/requirements" },
            { text: "Installation", link: "/installation" },
            { text: "Module Configuration", link: "/configuration" },
          ],
        },
        {
          text: "Store Management & Mapping",
          collapsible: false,
          children: [
            { text: "Manage Shopware Stores", link: "/features/manage-stores" },
            { text: "Category Mapping", link: "/features/category-mapping" },
            { text: "Order Status Mapping", link: "/features/order-status-mapping" },
          ],
        },
        {
          text: "Synchronization & Logs",
          collapsible: false,
          children: [
            { text: "Product Import & Sync", link: "/features/product-import" },
            { text: "Order Import & Sync", link: "/features/order-import" },
            { text: "Sync Logs & Tracking", link: "/features/sync-logs" },
          ],
        },
        {
          text: "Help & Support",
          collapsible: false,
          children: [
            { text: "Troubleshooting", link: "/help/troubleshooting" },
            { text: "FAQ", link: "/help/faq" },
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
