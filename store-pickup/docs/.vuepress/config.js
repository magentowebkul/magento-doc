import { defaultTheme } from "@vuepress/theme-default";
import { defineUserConfig } from "vuepress";
import { searchPlugin } from "@vuepress/plugin-search";
import { webpackBundler } from "@vuepress/bundler-webpack";
import { mdEnhancePlugin } from "vuepress-plugin-md-enhance";

const siteBase = process.env.VUEPRESS_BASE || "/";
const withBase = (path) => `${siteBase.replace(/\/$/, "")}${path}`;

export default defineUserConfig({
    base: siteBase,
    lang: "en-US",
    shouldPrefetch: false,
    head: [
        ["link", { rel: "icon", type: "image/svg+xml", href: withBase("/favicon.svg") }],
        ["meta", { name: "theme-color", content: "#f6821f" }],
        [
            "script",
            { type: "application/ld+json" },
            JSON.stringify({
                "@context": "https://schema.org",
                "@type": "SoftwareApplication",
                name: "Magento 2 Store Pickup",
                operatingSystem: "Magento Open Source 2.4.9",
                url: "https://webkul.com/blog/user-guide-for-magento2-store-pickup/",
                applicationCategory: "WebApplication",
                publisher: {
                    "@type": "Organization",
                    name: "Webkul",
                    url: "https://webkul.com",
                },
            }),
        ],
        [
            "script",
            {},
            'if ("serviceWorker" in navigator) { window.addEventListener("load", function () { navigator.serviceWorker.getRegistrations().then(function (registrations) { registrations.forEach(function (registration) { registration.unregister(); }); }); if ("caches" in window) { caches.keys().then(function (keys) { keys.forEach(function (key) { caches.delete(key); }); }); } }); }',
        ],
    ],
    title: "Store Pickup",
    description:
        "Set up pickup locations, manage pickup orders, and verify handover in Magento 2.",
    theme: defaultTheme({
        logo: "/images/webkul-logo.png",
        repo: null,
        editLink: false,
        lastUpdated: false,
        contributors: false,
        sidebarDepth: 0,
        navbar: [
            {
                text: "Live Demo",
                link: "https://store-pickup-demo-magento2.webkul.in/demomanagement/viewdemo/index/demoid/114/",
            },
            {
                text: "Buy Now",
                link: "https://store.webkul.com/magento2-store-locator.html",
            },
            {
                text: "Support",
                link: "https://webkul.uvdesk.com/",
            },
        ],

        /* ================= SIDEBAR ================= */
        sidebar: {
            "/": [
                {
                    text: "Getting Started",
                    collapsible: false,
                    children: [
                        { text: "Introduction", link: "/introduction" },
                        { text: "Requirements", link: "/requirements" },
                        { text: "Installation", link: "/installation" },
                        { text: "Activate Store Pickup", link: "/activation" },
                    ],
                },
                {
                    text: "Configuration",
                    collapsible: false,
                    children: [
                        { text: "Carrier Settings", link: "/configuration/carrier" },
                        { text: "Maps & Geocoding", link: "/configuration/maps" },
                        { text: "Store Locator", link: "/configuration/landing-page" },
                        { text: "Scheduling & Expiry", link: "/configuration/scheduling" },
                        { text: "Email Notifications", link: "/configuration/email-notifications" },
                        { text: "Countries & Visibility", link: "/configuration/applicability" },
                    ],
                },
                {
                    text: "Pickup Operations",
                    collapsible: false,
                    children: [
                        { text: "Manage Stores", link: "/operations/stores" },
                        { text: "Hours & Holidays", link: "/operations/hours-and-holidays" },
                        { text: "Pickup Orders", link: "/operations/pickup-orders" },
                        { text: "Store Managers", link: "/operations/store-managers" },
                    ],
                },
                {
                    text: "Storefront",
                    collapsible: false,
                    children: [
                        { text: "Store Locator", link: "/storefront/locator" },
                        { text: "Checkout & Order Details", link: "/storefront/checkout" },
                    ],
                },
                {
                    text: "Integrations",
                    collapsible: false,
                    children: [
                        { text: "Google Maps Setup", link: "/integrations/google-maps" },
                        { text: "GraphQL", link: "/integrations/graphql" },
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

    bundler: webpackBundler({
        configureWebpack: () => ({
            // Salt content hashes so asset filenames change when the parent
            // repo's post-build URL rewrite changes (assets are cached immutable).
            output: process.env.VUEPRESS_HASH_SALT
                ? { hashSalt: process.env.VUEPRESS_HASH_SALT }
                : {},
            ignoreWarnings: [/Deprecation Warning/, /sass-loader/],
        }),
        devServer: {
            client: {
                overlay: {
                    errors: true,
                    warnings: false,
                },
            },
        },
    }),

    plugins: [
        searchPlugin({
            maxSuggestions: 10,
            hotKeys: [
                { key: "k", ctrl: true },
                { key: "k", meta: true },
                "s",
                "/",
            ],
        }),
        mdEnhancePlugin({
            mermaid: true,
        }),
    ],
});
