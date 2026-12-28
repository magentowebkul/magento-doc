import { defineUserConfig } from 'vuepress'
import { defaultTheme } from '@vuepress/theme-default'
import { webpackBundler } from '@vuepress/bundler-webpack'
import { searchPlugin } from '@vuepress/plugin-search'

export default defineUserConfig({
  lang: 'en-US',
  base: process.env.VUEPRESS_BASE || '/',
  title: 'Magento 2 Out of Stock Notification',
  description: 'Set up Webkul Out of Stock Notification for Magento 2. Send alerts for individual options, manage subscriptions and warn shoppers when stock runs low.',
  head: [['link', { rel: 'icon', href: (process.env.VUEPRESS_BASE || '/') + 'favicon.ico' }]],
  bundler: webpackBundler(),
  theme: defaultTheme({
    logo: '/images/webkul-logo.png',
    navbar: [
      { text: 'User Guide', link: '/introduction.html' },
      { text: 'Restock demo', link: '/admin/restock-demo.html' },
      { text: 'FAQ', link: '/help/faq.html' },
      { text: 'Buy Now', link: 'https://store.webkul.com/magento2-out-of-stock-notification.html' },
      { text: 'Support', link: 'https://webkul.uvdesk.com/' }
    ],
    sidebar: {
      '/': [
        {
          text: 'Getting Started',
          collapsible: false,
          children: [
            { text: 'Introduction', link: '/introduction.html' },
            { text: 'Feature guide', link: '/features.html' },
            { text: 'Requirements', link: '/requirements.html' },
            { text: 'Installation and upgrades', link: '/installation.html' },
            { text: 'Send your first alert', link: '/activation.html' }
          ]
        },
        {
          text: 'Admin Setup',
          collapsible: false,
          children: [
            { text: 'Menu and permissions', link: '/admin/acl-and-menu.html' },
            { text: 'Signup settings', link: '/admin/signup.html' },
            { text: 'Websites and languages', link: '/admin/websites.html' }
          ]
        },
        {
          text: 'Email and Delivery',
          collapsible: false,
          children: [
            { text: 'SMTP and emails', link: '/admin/email.html' },
            { text: 'Delivery settings', link: '/admin/configuration.html' },
            { text: 'Automatic restock demo', link: '/admin/restock-demo.html' }
          ]
        },
        {
          text: 'Storefront Guide',
          collapsible: false,
          children: [
            { text: 'Customer subscriptions', link: '/frontend/subscriptions.html' }
          ]
        },
        {
          text: 'Reports and APIs',
          collapsible: false,
          children: [
            { text: 'Requests and demand', link: '/admin/requests.html' },
            { text: 'REST and GraphQL', link: '/frontend/api.html' }
          ]
        },
        {
          text: 'Help and FAQ',
          collapsible: false,
          children: [
            { text: 'Frequently asked questions', link: '/help/faq.html' },
            { text: 'Troubleshooting', link: '/help/troubleshooting.html' }
          ]
        }
      ]
    },
    lastUpdated: false,
    contributors: false,
    editLink: false,
    sidebarDepth: 0
  }),
  plugins: [searchPlugin()]
})
