# Installation

The installation follows the standard Magento 2 extension deployment process.

## 1. Download Module

Log in to the [Webkul Store](https://store.webkul.com/), go to **My Account > My Purchased Products**, verify your purchase, and download and extract the module zip archive on your system.

## 2. Upload Folder

After extracting the zip archive, navigate to `src > app` and copy the `app` folder into your Magento 2 root directory on the server:

![Upload app folder into Magento 2 root directory](/images/telr/telr-payment-gateway-server-1.webp)

## 3. Run Magento CLI Commands

Execute the following commands from your Magento 2 root directory:

```bash
php bin/magento setup:upgrade
php bin/magento setup:di:compile
php bin/magento setup:static-content:deploy
php bin/magento indexer:reindex
php bin/magento cache:flush
```

::: note
If your store is in **Developer Mode**, pass `-f` to `setup:static-content:deploy` (`php bin/magento setup:static-content:deploy -f`).
:::
