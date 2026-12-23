import { defineUserConfig } from "vuepress";
import { defaultTheme } from "@vuepress/theme-default";
import { webpackBundler } from "@vuepress/bundler-webpack";
import { searchPlugin } from "@vuepress/plugin-search";
import { mdEnhancePlugin } from "vuepress-plugin-md-enhance";

const siteBase = process.env.VUEPRESS_BASE || "/";
const siteTitle = "Magento 2 IP Geolocation";
const productUrl = "https://store.webkul.com/magento2-geoip-extension.html";

const sidebarGroups = [
  {
    "text": "Getting started",
    "collapsible": false,
    "children": [
      {
        "text": "Introduction",
        "link": "/introduction"
      },
      {
        "text": "Package requirements",
        "link": "/requirements"
      },
      {
        "text": "Installation and activation",
        "link": "/installation"
      },
      {
        "text": "Location provider",
        "link": "/configuration"
      },
      {
        "text": "Feature guide",
        "link": "/features"
      },
      {
        "text": "Provider diagnostics",
        "link": "/provider-diagnostics"
      }
    ]
  },
  {
    "text": "Storefront routing",
    "collapsible": false,
    "children": [
      {
        "text": "Store and currency mappings",
        "link": "/mappings"
      },
      {
        "text": "Restrictions and redirects",
        "link": "/restrictions"
      },
      {
        "text": "Language and shopper prompts",
        "link": "/prompts"
      },
      {
        "text": "Shopper walkthrough",
        "link": "/shopper-journey"
      },
      {
        "text": "Country routing examples",
        "link": "/routing-recipes"
      },
      {
        "text": "City-specific store views",
        "link": "/city-routing"
      },
      {
        "text": "Display currencies and rates",
        "link": "/currency"
      },
      {
        "text": "Rule priority",
        "link": "/routing-order"
      },
      {
        "text": "Translation and store locales",
        "link": "/languages"
      }
    ]
  },
  {
    "text": "Visitor history",
    "collapsible": false,
    "children": [
      {
        "text": "Consent and geographic reports",
        "link": "/history"
      },
      {
        "text": "Offline city database",
        "link": "/offline"
      },
      {
        "text": "Consent and website roles",
        "link": "/consent"
      },
      {
        "text": "Find and manage visits",
        "link": "/history-operations"
      }
    ]
  },
  {
    "text": "Developer guide",
    "collapsible": false,
    "children": [
      {
        "text": "GraphQL and headless storefronts",
        "link": "/headless"
      }
    ]
  },
  {
    "text": "Help",
    "collapsible": false,
    "children": [
      {
        "text": "Verify your setup",
        "link": "/verification"
      },
      {
        "text": "Troubleshooting",
        "link": "/troubleshooting"
      },
      {
        "text": "FAQ",
        "link": "/faq"
      }
    ]
  }
];

const guidePages = sidebarGroups.flatMap(({ children }) => children);

export default defineUserConfig({
  base: siteBase,
  lang: "en-US",
  title: siteTitle,
  description: "User guide for installing, configuring, and managing Magento 2 IP Geolocation (Webkul_GeoIp) extension.",
  shouldPrefetch: false,
  head: [
    ["meta", { name: "theme-color", content: "#f26322" }],
    ["script", { type: "application/ld+json" }, JSON.stringify({
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: siteTitle,
      operatingSystem: "Magento 2",
      applicationCategory: "BusinessApplication",
      url: productUrl,
      publisher: {
        "@type": "Organization",
        name: "Webkul",
        url: "https://webkul.com",
      },
    })],
  ],

  bundler: webpackBundler({
    configureWebpack: () => ({
      output: process.env.VUEPRESS_HASH_SALT ? { hashSalt: process.env.VUEPRESS_HASH_SALT } : {},
    }),
    devServer: {
      client: { overlay: { errors: true, warnings: false } },
    },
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
    logo: "/images/webkul-logo.webp",
    repo: null,
    editLink: false,
    lastUpdated: false,
    contributors: false,
    sidebarDepth: 0,

    navbar: [
      { text: "Buy Now",   link: productUrl },
      { text: "Support",   link: "https://webkul.uvdesk.com/en/" },
    ],

    sidebar: { "/": sidebarGroups },
  }),

  plugins: [
    {
      name: "geoip-guide-navigation",
      extendsPage(page) {
        const index = guidePages.findIndex(({ link }) => link === page.path.replace(/\.html$/, ""));
        if (index === -1) return;

        page.frontmatter.prev ??= guidePages[index - 1] ?? false;
        page.frontmatter.next ??= guidePages[index + 1] ?? false;
      },
    },
    searchPlugin({
      maxSuggestions: 10,
      hotKeys: [{ key: "k", ctrl: true }, { key: "k", meta: true }, "s", "/"],
    }),
    mdEnhancePlugin({ mermaid: true }),
  ],
});
