# Installation

Follow these steps to install **Magento 2 Customer Sub Account** on your Magento 2 / Adobe Commerce store.

## Standard Installation (Luma / Default Theme)

1. Extract the extension archive and upload the module files into your Magento root directory under `app/code/Webkul/CustomerSubaccount/`.
2. Run the Magento setup and compilation commands from your Magento root directory:

```bash
php bin/magento setup:upgrade
php bin/magento setup:di:compile
php bin/magento setup:static-content:deploy -f
```

3. Flush the Magento cache:

```bash
php bin/magento cache:flush
```

## Optional: Hyvä Theme Compatibility Module

If your store uses the **Hyvä** theme, also install the companion compatibility module:

1. Upload the Hyvä module files into `app/code/Webkul/CustomerSubaccountHyva/`.
2. Run the setup, DI compile, static content deploy, and cache flush commands:

```bash
php bin/magento setup:upgrade
php bin/magento setup:di:compile
php bin/magento setup:static-content:deploy -f
php bin/magento cache:flush
```

3. Verify both modules are enabled:

```bash
php bin/magento module:status Webkul_CustomerSubaccount Webkul_CustomerSubaccountHyva
```
