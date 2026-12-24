# Installation

Install the module in your Magento 2 root folder.

1. Place the module code at `app/code/Webkul/AliExpressDropship/`.
2. Run the Magento setup commands:

```bash
php bin/magento module:enable Webkul_AliExpressDropship
php bin/magento setup:upgrade
php bin/magento setup:di:compile
php bin/magento setup:static-content:deploy -f
php bin/magento cache:clean
```

3. Start the product import queue consumer:

```bash
php bin/magento queue:consumers:start wk.ae.dropship.import
```

::: tip
Keep the `wk.ae.dropship.import` consumer running in the background (for example with Supervisor or cron) so queued product imports finish automatically.
:::
