import { defineUserConfig } from "vuepress";
import { defaultTheme } from "@vuepress/theme-default";
import { webpackBundler } from "@vuepress/bundler-webpack";
import { searchPlugin } from "@vuepress/plugin-search";
import { mdEnhancePlugin } from "vuepress-plugin-md-enhance";

export default defineUserConfig({
  // Leave this exactly as-is. It is "/" locally, and the docs hub
  // injects "/mcp/" when it builds.
  base: process.env.VUEPRESS_BASE || "/",

  lang: "en-US",
  title: "Magento 2 MCP Server & Store Chat Agent",
  description: "User guide for installing, configuring, and using the Webkul Magento 2 MCP Server (Webkul_Mcp): connect AI agents to your store and add a Store Chat Agent that searches, adds to cart, and checks out.",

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

    // company standard — keep these off
    repo: null,
    editLink: false,
    lastUpdated: false,
    contributors: false,
    sidebarDepth: 0,

    navbar: [
      { text: "Buy Now", link: "https://store.webkul.com/magento-2-mcp-server-store-chat-agent.html" },
      { text: "Support", link: "https://store.webkul.com/support.html/" },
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
            { text: "Activation",   link: "/activation" },
          ],
        },
        {
          text: "Admin Configuration",
          collapsible: false,
          children: [
            { text: "General Settings",       link: "/admin/general-settings" },
            { text: "Access Control",         link: "/admin/access-control" },
            { text: "Authentication & OAuth", link: "/admin/authentication" },
            { text: "API Keys & Agents",      link: "/admin/api-keys" },
            { text: "Store Chat Agent",       link: "/admin/store-chat-agent" },
          ],
        },
        {
          text: "AI Agents",
          collapsible: false,
          children: [
            { text: "Connect an AI Agent", link: "/agents/connect" },
            { text: "Tools & Scopes",      link: "/agents/tools-scopes" },
          ],
        },
        {
          text: "Storefront Chat",
          collapsible: false,
          children: [
            { text: "Shopping in the Chat", link: "/storefront/shopping" },
            { text: "Checkout in the Chat", link: "/storefront/checkout" },
          ],
        },
        {
          text: "Developers",
          collapsible: false,
          children: [
            { text: "Endpoints & CLI", link: "/developers/reference" },
          ],
        },
        {
          text: "Help",
          collapsible: false,
          children: [
            { text: "Troubleshooting", link: "/help/troubleshooting" },
            { text: "FAQ",             link: "/help/faq" },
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
