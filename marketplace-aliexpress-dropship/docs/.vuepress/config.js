import { defineUserConfig } from 'vuepress'
import { webpackBundler } from '@vuepress/bundler-webpack'
import { defaultTheme } from '@vuepress/theme-default'
import { searchPlugin } from '@vuepress/plugin-search'
import { mdEnhancePlugin } from 'vuepress-plugin-md-enhance'
import { sidebar } from './guide-navigation.js'
import { readFileSync } from 'node:fs'

const { title, description } = JSON.parse(readFileSync(new URL('../../guide.json', import.meta.url), 'utf8'))
const base = process.env.VUEPRESS_BASE || '/'

export default defineUserConfig({
  base, title, description, lang: 'en-US',
  head: [['link', { rel: 'icon', href: base + 'favicon.ico' }]],
  bundler: webpackBundler(),
  theme: defaultTheme({
    logo: '/images/logo.png', repo: null, editLink: false, lastUpdated: false, contributors: false, sidebarDepth: 0,
    navbar: [
      { text: 'Product walkthrough', link: 'https://webkul.com/blog/multi-vendor-marketplace-aliexpress-product-importer/' },
      { text: 'Buy Now', link: 'https://store.webkul.com/magento2-multi-vendor-aliexpress-importer.html' },
      { text: 'Support', link: 'https://webkul.uvdesk.com/en/customer/create-ticket/' },
    ],
    sidebar,
  }),
  plugins: [searchPlugin({ maxSuggestions: 10, locales: { '/': { placeholder: 'Search Docs' } }, hotKeys: [{ key: 'k', ctrl: true }] }), mdEnhancePlugin({ mermaid: true })],
})
