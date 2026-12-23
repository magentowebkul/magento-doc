# Install and activate GeoIP

The history-enabled GeoIP build requires Webkul Base 4.0.1-p1 or a compatible 4.x release. Check [package requirements](./requirements.md) first. For a manual installation, place Base in `app/code/Webkul/Base` and copy the GeoIP archive’s `src/app` into the Magento root. From that root, run the following as the Magento filesystem owner. Use a CLI memory limit suitable for compilation and the installed catalog. The commands below use the 2 GB limit verified on the QA installation.

```sh
php -d memory_limit=2G bin/magento setup:upgrade
php -d memory_limit=2G bin/magento setup:di:compile
php -d memory_limit=2G bin/magento setup:static-content:deploy -f
php -d memory_limit=2G bin/magento indexer:reindex
php -d memory_limit=2G bin/magento cache:flush
php -d memory_limit=2G bin/magento module:status Webkul_Base Webkul_GeoIp
```

Confirm both modules appear as enabled. In Admin, open **Stores → Configuration → Webkul → Module License** at **Default Config** scope and expand **Licensed Modules**. Find the **GeoIp** row and enter the license key supplied for this store. Select **Save & Verify**, review the validation consent and check the resulting status before [enabling GeoIp and configuring the location provider](./configuration.md). If Magento displays “Please verify the GeoIp license first,” return to this row. An enabled PHP module in the CLI only confirms that Magento loaded the code.
