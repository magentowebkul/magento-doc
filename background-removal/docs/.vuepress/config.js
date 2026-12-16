import { defineUserConfig } from "vuepress";
import { defaultTheme } from "@vuepress/theme-default";
import { webpackBundler } from "@vuepress/bundler-webpack";
import { searchPlugin } from "@vuepress/plugin-search";
import { mdEnhancePlugin } from "vuepress-plugin-md-enhance";

export default defineUserConfig({
  base: process.env.VUEPRESS_BASE || "/",

  lang: "en-US",
  title: "Magento 2 Image Background Removal",
  description:
    "Store owner and admin user guide for Magento 2 Image Background Removal: remove or replace backgrounds on product photos, category banners, store logos, and favicons right inside Magento Admin.",

  head: [["link", { rel: "icon", href: "/favicon.ico" }]],

  extendsPage(page) {
    const template = page.sfcBlocks.template;
    if (!page.filePathRelative || page.frontmatter.home || !template) return;

    // Give browser readers the guide body without the theme's navigation or page actions.
    template.contentStripped = `<article>${template.contentStripped}</article>`;
    page.frontmatter.head ??= [];
    page.frontmatter.head.push(["meta", { property: "og:type", content: "article" }]);
  },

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
      { text: "Setup Guide", link: "/admin/configuration" },
      { text: "Product Photos", link: "/admin/product-images" },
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
            { text: "Activation", link: "/activation" },
          ],
        },
        {
          text: "Configuration & Setup",
          collapsible: false,
          children: [
            { text: "Module Configuration", link: "/admin/configuration" },
            { text: "External AI Service Setup", link: "/admin/external-service" },
            { text: "Admin Menu & Staff Permissions", link: "/admin/acl-and-menu" },
          ],
        },
        {
          text: "Daily Store Workflows",
          collapsible: false,
          children: [
            { text: "Product Gallery Editing", link: "/admin/product-images" },
            { text: "Category Banner Editing", link: "/admin/category-images" },
            { text: "Theme Favicon & Header Logo", link: "/admin/design-config" },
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
