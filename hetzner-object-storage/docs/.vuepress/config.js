import { defineUserConfig } from "vuepress";
import { defaultTheme } from "@vuepress/theme-default";
import { webpackBundler } from "@vuepress/bundler-webpack";
import { searchPlugin } from "@vuepress/plugin-search";
import { mdEnhancePlugin } from "vuepress-plugin-md-enhance";

export default defineUserConfig({
  base: process.env.VUEPRESS_BASE || "/",

  lang: "en-US",
  title: "Magento 2 Hetzner Object Storage",
  description: "Store owner and admin user guide for Magento 2 Hetzner Object Storage: connect cloud storage buckets, sync product photos and digital downloads, speed up your storefront, and connect Fastly CDN.",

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
    logo: "/images/logo.webp",

    repo: null,
    editLink: false,
    lastUpdated: false,
    contributors: false,
    sidebarDepth: 0,

    navbar: [
      { text: "Overview", link: "/introduction" },
      { text: "Setup Guide", link: "/admin/configuration" },
      { text: "Bulk Sync", link: "/cli/commands-and-queues" },
      { text: "Support", link: "https://webkul.uvdesk.com/en/customer/create-ticket/" },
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
            { text: "Activation", link: "/activation" },
          ],
        },
        {
          text: "Configuration & Setup",
          collapsible: false,
          children: [
            { text: "Module Configuration", link: "/admin/configuration" },
            { text: "Media Storage & Store URLs", link: "/admin/media-storage" },
            { text: "Admin Menu & Staff Permissions", link: "/admin/acl-and-menu" },
          ],
        },
        {
          text: "Daily Store Workflows",
          collapsible: false,
          children: [
            { text: "Product & Downloadable Files", link: "/admin/product-and-downloadables" },
            { text: "Design Assets & Fastly CDN", link: "/admin/static-and-cdn" },
            { text: "Bulk Sync & Background Tasks", link: "/cli/commands-and-queues" },
          ],
        },
        {
          text: "Customer Experience",
          collapsible: false,
          children: [
            { text: "How Shoppers See Your Store", link: "/customer/storefront" },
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
