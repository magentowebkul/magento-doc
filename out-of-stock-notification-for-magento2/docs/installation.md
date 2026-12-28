# Installation and upgrades

Use the extension archive that matches your Magento installation. These steps cover an archive containing a `src/app` directory. Run Magento commands from the directory containing `bin/magento`.

## Install from the archive

1. Back up the application and database together. On a live store, use your usual deployment and maintenance procedure.
2. Extract the archive outside the Magento root. Merge its `src/app/` contents into Magento’s `app/` directory. Keep existing modules in place.
3. Check for `app/code/Webkul/OutOfStockNotification/registration.php`. If the path contains `app/app` or `app/code/src`, correct it before continuing.
4. Enable the module and apply its database changes.

```sh
php bin/magento module:enable Webkul_OutOfStockNotification
php bin/magento setup:upgrade
php bin/magento module:status Webkul_OutOfStockNotification
```

The status command should list the module as enabled. If Magento reports a missing dependency, resolve it before proceeding.

## Publish the storefront and Admin files

For production deployments, compile dependency injection and deploy the locales used by your store. For example, a store with US English and German uses the following commands.

```sh
php bin/magento setup:di:compile
php bin/magento setup:static-content:deploy en_US de_DE
php bin/magento cache:clean
php bin/magento indexer:status
```

Replace the locale codes with your own. If the catalog indexes need rebuilding, let the scheduled indexers finish or run the affected indexers during your deployment window.

## Upgrade a store with existing requests

Before upgrading, record a pending request ID, its website, the exact product and the status. Keep a database backup even if you also export the grid. The CSV contains the selected grid columns and cannot restore delivery history.

After deploying the updated module, run the upgrade and deployment steps above. Sign back into Admin, open **Out Of Stock Notification > See All Requests** and locate the same request. Confirm that its website and status are unchanged. Older rows can have a blank creation date.

Open **Variant Demand** and check the same variant. If either grid reports a missing table or column, confirm the deployed code and database belong to the same environment and check the schema status.

```sh
php bin/magento setup:db:status
```

## Finish setup

1. [Configure the sender and SMTP connection](./admin/email.md).
2. [Assign staff permissions](./admin/acl-and-menu.md).
3. [Enable the storefront and send a test alert](./activation.md).
4. [Check the scheduled workers](./admin/restock-demo.md#check-the-workers) before relying on unattended delivery.
