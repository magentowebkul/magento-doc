const groups = [
  { text: 'Getting started', children: [
    { text: 'Introduction', link: '/introduction' },
    { text: 'Requirements', link: '/requirements' },
    { text: 'Installation', link: '/installation' },
    { text: 'First steps', link: '/first-steps' },
  ] },
  { text: 'Marketplace setup', numbered: true, children: [
    { text: 'Create the AliExpress app', link: '/setup/aliexpress-app' },
    { text: 'Configure Magento Admin', link: '/configuration' },
  ] },
  { text: 'Seller catalog', numbered: true, children: [
    { text: 'Seller import settings', link: '/sellers/buyer-account' },
    { text: 'Import from Magento', link: '/sellers/import' },
    { text: 'Import from Chrome', link: '/sellers/chrome' },
    { text: 'Check and edit products', link: '/sellers/results' },
  ] },
  { text: 'Orders', numbered: true, children: [
    { text: 'Storefront and checkout', link: '/orders/checkout' },
    { text: 'Supplier fulfillment', link: '/orders/fulfillment' },
    { text: 'Order history and email', link: '/orders/confirmation' },
  ] },
  { text: 'Help', children: [
    { text: 'Troubleshooting', link: '/help/troubleshooting' },
    { text: 'FAQ', link: '/help/faq' },
  ] },
]

let step = 0
export const sidebar = groups.map(({ text, children, numbered }) => ({
  text,
  children: numbered
    ? children.map(page => ({ ...page, text: `${++step}. ${page.text}` }))
    : children,
}))
