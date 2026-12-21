import { defineUserConfig } from "vuepress";
import { defaultTheme } from "@vuepress/theme-default";
import { webpackBundler } from "@vuepress/bundler-webpack";
import { searchPlugin } from "@vuepress/plugin-search";
import { mdEnhancePlugin } from "vuepress-plugin-md-enhance";

export default defineUserConfig({
  base: process.env.VUEPRESS_BASE || "/",

  lang: "en-US",
  title: "Magento 2 Power BI Connector",
  description: "Install and use Webkul Power BI Connector for Magento 2. Connect your store to Microsoft Power BI, send store data, view reports and dashboards in Magento and get Smart Alerts.",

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
      { text: "Extension", link: "https://store.webkul.com/magento2-power-bi-connector.html" },
      { text: "Power BI", link: "https://app.powerbi.com/" },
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
          text: "Connect to Power BI",
          collapsible: false,
          children: [
            { text: "Get Azure Credentials", link: "/setup/azure-app" },
            { text: "Module Configuration", link: "/setup/configuration" },
            { text: "Admin Menu", link: "/setup/admin-menu" },
          ],
        },
        {
          text: "Send Store Data",
          collapsible: false,
          children: [
            { text: "Workspaces", link: "/data/workspaces" },
            { text: "Datasets", link: "/data/datasets" },
            { text: "Tables", link: "/data/tables" },
            { text: "Query Builder", link: "/data/query-builder" },
            { text: "Load Profiles", link: "/data/load-profiles" },
            { text: "Automatic Data Sync", link: "/data/automatic-sync" },
            { text: "Abandoned Carts", link: "/data/abandoned-carts" },
          ],
        },
        {
          text: "Reports & Analytics",
          collapsible: false,
          children: [
            { text: "Analytics Dashboard", link: "/reports/analytics-dashboard" },
            { text: "Build Reports in Power BI", link: "/reports/power-bi-console" },
            { text: "Power BI Reports", link: "/reports/reports" },
            { text: "Power BI Dashboards", link: "/reports/dashboards" },
          ],
        },
        {
          text: "Alerts & Monitoring",
          collapsible: false,
          children: [
            { text: "Smart Alerts", link: "/monitoring/smart-alerts" },
            { text: "Alert History", link: "/monitoring/alert-history" },
            { text: "Sync Logs", link: "/monitoring/sync-logs" },
            { text: "Retry Queue", link: "/monitoring/retry-queue" },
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
