import { webpackBundler } from "@vuepress/bundler-webpack";
import { searchPlugin } from "@vuepress/plugin-search";
import { defaultTheme } from "@vuepress/theme-default";
import { defineUserConfig } from "vuepress";

const base = process.env.VUEPRESS_BASE || "/";

export default defineUserConfig({
  base,
  lang: "en-US",
  title: "Magento 2 AliExpress Dropship",
  description: "Simple step-by-step guide to connect AliExpress, import products, and fulfill orders in Magento 2.",
  head: [["link", { rel: "icon", href: `${base}favicon.ico` }]],
  bundler: webpackBundler({
    configureWebpack: () => ({
      output: process.env.VUEPRESS_HASH_SALT ? { hashSalt: process.env.VUEPRESS_HASH_SALT } : {},
    }),
  }),
  theme: defaultTheme({
    logo: "/images/webkul-logo.png",
    repo: null,
    editLink: false,
    lastUpdated: false,
    contributors: false,
    sidebarDepth: 0,
    navbar: [
      { text: "Live Demo", link: "/#live-demo-coming-soon" },
      { text: "Buy Now", link: "/#buy-now-coming-soon" },
      { text: "Support", link: "https://webkul.uvdesk.com/en/" },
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
            { text: "First Steps", link: "/activation" },
          ],
        },
        {
          text: "Setup",
          collapsible: false,
          children: [
            { text: "1. Create AliExpress App", link: "/setup/aliexpress-app" },
            { text: "2. Configure Magento Admin", link: "/configuration/settings" },
          ],
        },
        {
          text: "Using the Module",
          collapsible: false,
          children: [
            { text: "3. Import via Admin", link: "/features/import-products" },
            { text: "4. Import via Chrome Extension", link: "/features/chrome-extension" },
            { text: "5. Storefront & Checkout", link: "/features/checkout" },
            { text: "6. Orders, Fulfillment & Emails", link: "/features/fulfillment" },
          ],
        },
        {
          text: "Help",
          collapsible: false,
          children: [
            { text: "Troubleshooting", link: "/help/troubleshooting" },
            { text: "FAQ", link: "/help/faq" },
          ],
        },
      ],
    },
  }),
  plugins: [searchPlugin({ maxSuggestions: 10 })],
});
