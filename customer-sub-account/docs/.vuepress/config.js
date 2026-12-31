import { defineUserConfig } from "vuepress";
import { defaultTheme } from "@vuepress/theme-default";
import { webpackBundler } from "@vuepress/bundler-webpack";
import { searchPlugin } from "@vuepress/plugin-search";
import { mdEnhancePlugin } from "vuepress-plugin-md-enhance";

export default defineUserConfig({
  base: process.env.VUEPRESS_BASE || "/",

  lang: "en-US",
  title: "Magento 2 Customer Sub Account",
  description:
    "Comprehensive user guide for Magento 2 Customer Sub Account extension covering sub-account management, roles and permissions, amount-based order limits, linking existing accounts, cart approval, and Hyvä support.",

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
      {
        text: "Live Demo",
        link: "https://customer-subaccount-demo-magento2.webkul.in/demomanagement/viewdemo/index/demoid/117/",
      },
      {
        text: "Buy Now",
        link: "https://store.webkul.com/magento2-customer-sub-account.html",
      },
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
            { text: "Introduction", link: "/introduction.html" },
            { text: "Requirements", link: "/requirements.html" },
            { text: "Installation", link: "/installation.html" },
          ],
        },
        {
          text: "Configuration",
          collapsible: false,
          children: [
            { text: "Multi-Lingual & Translation", link: "/configuration/translation.html" },
            { text: "General Settings", link: "/configuration/general-settings.html" },
            { text: "Amount-Based Order Limits", link: "/configuration/order-limits.html" },
            { text: "Link Existing Account", link: "/configuration/link-existing-account.html" },
            { text: "Email Templates", link: "/configuration/email-templates.html" },
          ],
        },
        {
          text: "Admin Operations",
          collapsible: false,
          children: [
            { text: "Manage Customer Subaccounts", link: "/admin/manage-subaccounts.html" },
            { text: "Manage Subaccount Roles", link: "/admin/manage-roles.html" },
          ],
        },
        {
          text: "Storefront Workflow",
          collapsible: false,
          children: [
            { text: "Sub-Account Management", link: "/storefront/subaccount-management.html" },
            { text: "Link Existing Account", link: "/storefront/link-existing-account.html" },
            { text: "Roles & Forbidden Access", link: "/storefront/roles-and-forbidden-access.html" },
            { text: "Cart Approval & Merge", link: "/storefront/cart-approval-and-merge.html" },
            { text: "Orders, Limits & Wishlist", link: "/storefront/orders-and-wishlist.html" },
            { text: "Hyvä & GraphQL Support", link: "/storefront/hyva-and-graphql.html" },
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
