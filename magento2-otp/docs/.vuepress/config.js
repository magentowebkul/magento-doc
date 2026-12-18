import { defineUserConfig } from "vuepress";
import { defaultTheme } from "@vuepress/theme-default";
import { webpackBundler } from "@vuepress/bundler-webpack";
import { searchPlugin } from "@vuepress/plugin-search";
import { mdEnhancePlugin } from "vuepress-plugin-md-enhance";

export default defineUserConfig({
  base: process.env.VUEPRESS_BASE || "/",

  lang: "en-US",
  title: "Magento 2 One Time Password (OTP)",
  description:
    "Secure Magento 2 customer registration, login, forgot password, and checkout using single-use OTP verification via Email, Twilio SMS, or Meta WhatsApp Cloud API.",

  head: [["link", { rel: "icon", href: "/favicon.ico" }]],

  bundler: webpackBundler({
    chainWebpack: (config) => {
      config.merge({
        ignoreWarnings: [
          { message: /Future import deprecation is not yet active/ },
          { message: /The Sass if\(\) syntax is deprecated/ },
          { message: /Deprecation Warning/ },
          { message: /sass-loader/ },
        ],
      });
    },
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
      { text: "Configuration", link: "/admin/configuration" },
      { text: "Storefront", link: "/customer/storefront" },
      { text: "FAQ", link: "/help/faq" },
      {
        text: "Support",
        link: "https://webkul.uvdesk.com/en/customer/create-ticket/",
      },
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
            { text: "License Activation", link: "/activation" },
          ],
        },
        {
          text: "Admin Guide",
          collapsible: false,
          children: [
            { text: "Configuration & Channels", link: "/admin/configuration" },
            { text: "Admin Menu & Permissions", link: "/admin/acl-and-menu" },
          ],
        },
        {
          text: "Storefront Guide",
          collapsible: false,
          children: [
            { text: "Customer Storefront Guide", link: "/customer/storefront" },
          ],
        },
        {
          text: "Help & FAQ",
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
    searchPlugin({
      locales: {
        "/": {
          placeholder: "Search documentation...",
        },
      },
    }),
    mdEnhancePlugin({
      mermaid: true,
    }),
  ],
});
