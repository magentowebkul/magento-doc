# Installation

1. Extract the Store Pickup package. Copy its `src/app` directory into the Magento root so the module is at `app/code/Webkul/StorePickup`. Install any dependencies supplied with the package.
2. From the Magento root, run the deployment commands as the Magento filesystem owner.

   ```bash
   php bin/magento module:enable Webkul_StorePickup
   php bin/magento setup:upgrade
   php bin/magento setup:di:compile
   php bin/magento setup:static-content:deploy
   php bin/magento cache:clean
   ```

   Follow your normal production deployment process for compilation and static content. Include the locales your store serves.

3. Confirm the module is enabled.

   ```bash
   php bin/magento module:status Webkul_StorePickup
   ```

For translated labels, add a locale CSV under `app/code/Webkul/StorePickup/i18n`, using the source text in the first column and your translation in the second. Name the file for the store-view locale, such as `de_DE.csv`, and include that locale in static content deployment.

Continue with [Activate Store Pickup](./activation.md).
