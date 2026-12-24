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
      { text: 'Restock demo', link: '/admin/restock-demo.html' },
      { text: 'Buy Now', link: 'https://store.webkul.com/magento2-out-of-stock-notification.html' },
      { text: 'Support', link: 'https://webkul.uvdesk.com/' }
    ],
    sidebar: [{
      text: 'Out of Stock Notification',
      children: ['/introduction.html', '/features.html', '/admin/configuration.html', '/admin/restock-demo.html', '/frontend/subscriptions.html']
    }],
    lastUpdated: false,
    contributors: false,
    editLink: false,
    sidebarDepth: 1
  }),
  plugins: [searchPlugin()]
})
