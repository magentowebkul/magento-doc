# Requirements

This guide covers **Webkul_MpAliExpressProductImport 5.0.5** on Magento Open Source 2.4.9 with the Luma storefront. The Chrome instructions cover the companion **Magento 2 Mp AliExpress Product Importer 2.0.1** side panel.

| Needed by | What to have ready |
| --- | --- |
| Store operator | A working Magento installation with Webkul Marketplace 5.x. Composer requires PHP mbstring, OpenSSL, and giggsey/libphonenumber-for-php 9.x. |
| Website administrator | Access to the module’s configuration, a public HTTPS storefront, and an AliExpress Drop Shipping app with its App Key and App Secret. |
| Seller | An approved marketplace seller account, an AliExpress buyer account, and a product URL or numeric listing ID. |
| Customer service | Access to the relevant seller orders or Magento sales orders to review fulfillment and tracking. |
| Server operator | Magento cron and queue consumers running. Imports and automatic supplier placement are background jobs. |

Chrome is optional for sellers who enter product URLs in Magento. Have one test listing, an available variant, a category, and a ship-to country ready for the first import.
