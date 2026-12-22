import { defineUserConfig } from "vuepress";
import { defaultTheme } from "@vuepress/theme-default";
import { webpackBundler } from "@vuepress/bundler-webpack";
import { searchPlugin } from "@vuepress/plugin-search";
import { mdEnhancePlugin } from "vuepress-plugin-md-enhance";

const siteBase = process.env.VUEPRESS_BASE || "/";
const siteTitle = "Magento 2 Video Player";
const productUrl = "https://store.webkul.com/magento2-video-player.html";

const sidebarGroups = [
  {
    text: "Getting Started",
    collapsible: false,
    children: [
      { text: "Introduction",       link: "/introduction" },
      { text: "Requirements",       link: "/requirements" },
      { text: "Installation",       link: "/installation" },
      { text: "Activation",         link: "/activation" },
    ],
  },
  {
    text: "Store Configuration & Admin",
    collapsible: false,
    children: [
      { text: "Module Configuration",   link: "/admin/configuration" },
      { text: "Feature Guides", link: "/features" },
      { text: "Test Video Player Before Publishing", link: "/verify-workflows" },
      { text: "Catalog Product Video",  link: "/admin/product-video" },
      { text: "Video Library",           link: "/admin/video-library" },
      { text: "Video Visibility", link: "/admin/video-visibility" },
      { text: "Video Tags", link: "/admin/video-tags" },
      { text: "Category and CMS Videos", link: "/admin/placements" },
      { text: "Mass Video Upload",      link: "/admin/mass-upload" },
      { text: "Customer Videos and Reports", link: "/admin/moderation-and-reports" },
    ],
  },
  {
    text: "Set up the player",
    collapsible: true,
    children: [
      { text: "Timeline Preview Frames", link: "/admin/seek-previews" },
      { text: "Player Design and Controls", link: "/admin/player-appearance" },
      { text: "Gallery Layout and Featured Video", link: "/admin/gallery-layout" },
      { text: "Product Video Preview (Mini Player)", link: "/admin/mini-video" },
      { text: "Autoplay, Loop and Resume", link: "/admin/playback-and-resume" },
      { text: "Product Card Hover Preview", link: "/admin/product-card-preview" },
    ],
  },
  {
    text: "Publish and enrich videos",
    collapsible: true,
    children: [
      { text: "Category Videos", link: "/admin/category-videos" },
      { text: "CMS Video Gallery", link: "/admin/cms-video-gallery" },
      { text: "Bulk Upload Recovery", link: "/admin/bulk-upload-recovery" },
      { text: "Captions and Searchable Transcripts", link: "/admin/captions-and-transcripts" },
      { text: "Chapters and Chapter Layout Experiment", link: "/admin/chapters" },
      { text: "Related Product Videos", link: "/admin/related-videos" },
      { text: "Video Downloads", link: "/admin/video-downloads" },
      { text: "In-Video Shopping", link: "/admin/in-video-shopping" },
    ],
  },
  {
    text: "Moderate, measure and optimize",
    collapsible: true,
    children: [
      { text: "Customer Videos", link: "/admin/customer-videos" },
      { text: "Video Performance", link: "/admin/video-performance" },
      { text: "Video Quality and Renditions", link: "/admin/video-renditions" },
      { text: "Lazy Load Video Media", link: "/admin/lazy-video-loading" },
      { text: "Video Search Metadata", link: "/admin/video-discovery-and-loading" },
    ],
  },
  {
    text: "Customer Storefront Experience",
    collapsible: false,
    children: [
      { text: "Storefront Video Player", link: "/frontend/storefront-player" },
    ],
  },
  {
    text: "Hyvä Theme Compatibility",
    collapsible: false,
    children: [
      { text: "Hyvä Theme Support", link: "/hyva/hyva-theme" },
    ],
  },
  {
    text: "Help & Support",
    collapsible: false,
    children: [
      { text: "Troubleshooting", link: "/help/troubleshooting" },
      { text: "FAQ",             link: "/help/faq" },
    ],
  },
];

const guidePages = sidebarGroups.flatMap(({ children }) => children);

export default defineUserConfig({
  base: siteBase,
  lang: "en-US",
  title: siteTitle,
  description: "User guide for installing, configuring, and managing Magento 2 Video Player (Webkul_VideoPlayer) extension.",
  shouldPrefetch: false,
  head: [
    ["link", { rel: "icon", type: "image/png", sizes: "64x64", href: `${siteBase.replace(/\/$/, "")}/favicon-video-player.png` }],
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
      { text: "Live Demo", link: "https://video-player-demo-magento2.webkul.in/demomanagement/viewdemo/index/demoid/94/" },
      { text: "Buy Now",   link: productUrl },
      { text: "Support",   link: "https://webkul.uvdesk.com/en/" },
    ],

    sidebar: { "/": sidebarGroups },
  }),

  plugins: [
    {
      name: "video-player-guide-navigation",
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
