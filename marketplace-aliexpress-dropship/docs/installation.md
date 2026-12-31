# Install the module

As the store operator, install Webkul Marketplace first. Run the following commands from the Magento root as the Magento filesystem owner.

1. Install the purchased package using your configured Webkul Composer repository.

   ```sh
   composer require webkul/module-mp-aliexpress-product-import
   ```

   For a purchased source archive, copy the supplied module directory to `app/code/Webkul/MpAliExpressProductImport/` and install the Composer requirements from its manifest. Choose one installation method so Magento registers the module once.

2. Enable the module and apply its schema.

   ```sh
   php bin/magento module:enable Webkul_MpAliExpressProductImport
   php bin/magento setup:upgrade
   ```

3. In production mode, run your deployment’s dependency injection compilation and static content deployment. Clean the cache and check the module.

   ```sh
   php bin/magento setup:di:compile
   php bin/magento setup:static-content:deploy -f
   php bin/magento cache:clean
   php bin/magento module:status Webkul_MpAliExpressProductImport
   php bin/magento queue:consumers:list
   ```

The status command should report that the module is enabled. The consumer list should include `mpaliexpress.import.job` and `mpaliexpress.fulfillment.place`. Configure your queue runner to process both and keep Magento cron running. To start them manually from the Magento root during verification, run each in a separate terminal.

```sh
php bin/magento queue:consumers:start mpaliexpress.import.job
php bin/magento queue:consumers:start mpaliexpress.fulfillment.place
```

Continue to [first steps](./first-steps.md).
