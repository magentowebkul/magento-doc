# Installation

1. Extract the module archive and copy `app/code/Webkul/CJDropshipping` into your Magento 2 root directory.
2. Run the following Magento CLI commands from your Magento root:

```bash
php bin/magento module:enable Webkul_CJDropshipping
php bin/magento setup:upgrade
php bin/magento setup:di:compile
php bin/magento setup:static-content:deploy -f
php bin/magento cache:flush
```

3. Verify the module is enabled:

```bash
php bin/magento module:status Webkul_CJDropshipping
```
