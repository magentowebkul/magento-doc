import { defineUserConfig } from 'vuepress'
import { defaultTheme } from '@vuepress/theme-default'
import { webpackBundler } from '@vuepress/bundler-webpack'
import { searchPlugin } from '@vuepress/plugin-search'

export default defineUserConfig({
  lang: 'en-US',
  base: process.env.VUEPRESS_BASE || '/',
  title: 'Magento 2 Stock Alerts',
  description: 'Set up Webkul Out of Stock Notification for Magento 2. Send alerts for individual options, manage subscriptions and warn shoppers when stock runs low.',
  bundler: webpackBundler(),
  theme: defaultTheme({
    logo: '/images/webkul-logo.webp',
    navbar: [
      { text: 'Stock alerts', link: '/' },
      { text: 'Admin settings', link: '/admin/configuration.html' },
      { text: 'Restock demo', link: '/admin/restock-demo.html' },
      { text: 'Subscriptions', link: '/frontend/subscriptions.html' }
    ],
    sidebar: [{
      text: 'Out of Stock Notification',
      children: ['/', '/admin/configuration.html', '/admin/restock-demo.html', '/frontend/subscriptions.html']
    }],
    lastUpdated: false,
    contributors: false,
    editLink: false,
    sidebarDepth: 1
  }),
  plugins: [searchPlugin()]
})
