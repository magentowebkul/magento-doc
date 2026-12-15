# Magento 2 Cloudflare Turnstile

This VuePress guide covers Webkul_CloudflareTurnstile 4.0.8. The Markdown source is under `docs/`.

Use Node 22 and npm 10 for a fresh checkout. Run `npm ci` once to install the locked dependencies. Run `npm start` to preview the site on port 8100. Run `npm run build` to write the static site to `docs/.vuepress/dist/`.

For deployment under a path, set the base with a trailing slash, for example `VUEPRESS_BASE=/magento2-cloudflare-turnstile/ npm run build`.

## Updating the guide

- Check form IDs, scopes and defaults in the module’s `Helper/Data.php`, `etc/adminhtml/system.xml` and `etc/config.xml`. Review validation order in `Model/Service/TurnstileValidationService.php`.
- Check onboarding, cron, REST contracts and reporting against the corresponding controllers, services and XML definitions.
- The selected illustrations come from [Webkul’s 4.0.7 article](https://webkul.com/blog/magento2-cloudflare-turnstile/). When new screenshots are available, use a 4.0.8 store for provider selection, checkout, licensing and key testing. Keep secrets, IPs and recovery links out of screenshots.
