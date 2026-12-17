# Magento 2 Power BI Connector

This VuePress guide covers Webkul_PowerBiConnector. The Markdown source is under `docs/`.

Use Node 22 and npm 10 for a fresh checkout. Run `npm ci` once to install the locked dependencies. Run `npm start` to preview the site on port 8100. Run `npm run build` to write the static site to `docs/.vuepress/dist/`.

For deployment under a path, set the base with a trailing slash, for example `VUEPRESS_BASE=/magento2-power-bi-connector/ npm run build`.

## Updating the guide

- Check settings in the module's `etc/adminhtml/system.xml`, menus in `etc/adminhtml/menu.xml`, and form fields and grid columns in `view/adminhtml/ui_component/`. Dropdown options live in `Model/Source/` and `Model/Config/Source/`.
- Check schedules (sync, retry, alerts, token renewal, cleanup) in `etc/crontab.xml` and the classes under `Cron/`.
- The redirect URL Azure needs is the Admin route `powerbi/oauth/callback/` (see `Controller/Adminhtml/Oauth/Connect.php`), not the store base URL.
- Most illustrations come from [Webkul's Power BI Connector article](https://webkul.com/blog/magento2-power-bi-connector-documentation/). Query Builder, Load Profile form and actions, Sync Logs, Retry Queue, Smart Alert actions, Module License and the Admin menu were captured from a live store. Keep tokens, license keys and client secrets out of screenshots.
