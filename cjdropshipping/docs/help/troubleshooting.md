# Troubleshooting

- **Products stuck in "In Queue" status:** Run `php bin/magento queue:consumers:start prepare.cjproduct.data --max-messages=10` or verify your Magento cron is active.
- **No CJ shipping methods at checkout:** Verify **Enabled for Checkout** is set to **Yes**, **Warehouse Assign** is configured, and the destination country is allowed under **Delivery Settings**.
- **Webhook not updating orders:** Re-click **Webhook Subscribe** in **CJ Dropshipping Account > Edit** and ensure your store URL is publicly accessible over HTTPS.
