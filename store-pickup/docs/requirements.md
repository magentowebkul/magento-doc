# Requirements

| Requirement | Details |
|---|---|
| Magento | This guide covers Magento Open Source 2.4.9 with Luma. |
| PHP | The module's 5.0.2 release lists PHP 8.5 compatibility. Use the PHP version supported by your Magento installation. |
| Magento Inventory | Keep Magento Inventory enabled, including the Distance Based Source Selection module and its API, both version 1.2.x. |
| Maps | OpenStreetMap is the default and uses online maps and address search. Google Maps needs a [configured Google Cloud project and key](./integrations/google-maps.md). |
| Order operations | Configure transactional email for customer and store notifications. Run Magento cron to process expired pickups. |

Use an Admin role with access to Magento configuration to set up the carrier. Give store managers their [scoped accounts](./operations/store-managers.md) for daily pickup work.
