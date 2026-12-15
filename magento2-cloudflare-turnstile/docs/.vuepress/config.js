import { defineUserConfig } from "vuepress";
import { defaultTheme } from "@vuepress/theme-default";
import { webpackBundler } from "@vuepress/bundler-webpack";
import { searchPlugin } from "@vuepress/plugin-search";
import { mdEnhancePlugin } from "vuepress-plugin-md-enhance";

export default defineUserConfig({
  base: process.env.VUEPRESS_BASE || "/",

  lang: "en-US",
  title: "Magento 2 Cloudflare Turnstile",
  description: "Install and configure Webkul Cloudflare Turnstile 4.0.8 for Magento 2. Protect storefront, checkout and Admin forms and review verification reports.",

  head: [
    ["link", { rel: "icon", href: (process.env.VUEPRESS_BASE || "/") + "favicon.ico" }],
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
      { text: "Extension", link: "https://store.webkul.com/cloudflare-turnstile-for-magento-2.html" },
      { text: "Cloudflare", link: "https://dash.cloudflare.com/" },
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
          text: "Store Configuration & Admin",
          collapsible: false,
          children: [
            { text: "Module Configuration", link: "/admin/configuration" },
            { text: "Onboarding Wizard", link: "/admin/onboarding" },
            { text: "Select Forms", link: "/configuration/forms" },
            { text: "Checkout Rules", link: "/configuration/checkout" },
            { text: "Design & Overrides", link: "/configuration/design" },
            { text: "Conditional Rules", link: "/configuration/rules" },
            { text: "Blocked Usernames", link: "/configuration/usernames" },
            { text: "Custom Forms", link: "/integrations/custom" },
            { text: "Admin Login Protection", link: "/storefront/admin" },
            { text: "Reports & CSV", link: "/operations/reports" },
            { text: "Notifications", link: "/operations/notifications" },
            { text: "Emergency Recovery", link: "/operations/recovery" },
          ],
        },
        {
          text: "Customer Storefront Experience",
          collapsible: false,
          children: [
            { text: "Luma Storefront Forms", link: "/storefront/luma" },
          ],
        },
        {
          text: "Hyvä Theme Compatibility",
          collapsible: false,
          children: [
            { text: "Hyvä Theme Support", link: "/storefront/hyva" },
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
