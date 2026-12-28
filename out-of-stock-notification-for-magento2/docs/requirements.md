# Requirements

Before you enable alerts, decide which website will collect requests and who will receive the test emails. A staging website with a separate inbox makes it possible to check delivery without contacting customers.

## Check the installation

The examples in this guide use Magento Open Source 2.4.9 and the Luma storefront. Installation and upgrade checks ran with PHP 8.4 and 8.5. If you use a different Magento release or a custom theme, test the signup form and account actions on a staging copy first.

| Component | What to check |
| --- | --- |
| Magento | The command line and web server use compatible PHP versions. You can run Magento commands as the filesystem owner. |
| Catalog | A visible product belongs to the test website. For a configurable product, identify the child SKU as well as the parent. |
| Inventory | You can update the source quantity and inspect salable stock for the selected website. |
| Email | The website has a sender name, an allowed sender address and a working mail transport. |
| Automation | Magento cron runs every minute for scheduled restocks. A message queue consumer handles low-stock warnings after orders. |
| Access | You can change website settings, edit stock and review requests. Different staff members can perform these steps. |

Run these commands from the Magento root to identify the installation and its operating mode.

```sh
php -v
php bin/magento --version
php bin/magento deploy:mode:show
php bin/magento indexer:status
```

## Choose a useful test product

Use a configurable product with at least two sizes. Keep one available and make the other unavailable. Record the website code, store view, child IDs and SKUs. The examples use a flask in sizes M and L. Substitute your own IDs when following the steps.

When checking product cards, enable **Stores > Configuration > Catalog > Inventory > Stock Options > Display Out of Stock Products**. The product must also belong to the category, match the search or be linked as a related item.

## Decide which optional services to test

- For newsletter signup, review the website’s guest and confirmation settings. An address that has never subscribed makes the result easier to interpret.
- For reCAPTCHA, configure the storefront v2 checkbox keys before requiring verification.
- For a custom storefront, prepare a customer account on the test website and a second account for checking that subscriptions stay private.

Continue to [installation and upgrades](./installation.md). If the extension is already installed, [send your first alert](./activation.md).
