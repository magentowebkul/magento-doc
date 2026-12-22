# Installation

Install and enable Webkul Base before Magento setup. On an existing store, back up the database, module files and video media and test the upgrade on staging.

## Install the ZIP package

1. Extract the extension package.
2. Copy the `app` directory inside `src` to the Magento root so the extension files land under `app/code/Webkul/VideoPlayer`.
3. From the Magento root, run the setup steps below.

## Install with Composer

If your package is distributed through a Composer repository, configure access to that repository and install the extension.

```bash
composer require webkul/module-videoplayer
```

Use one installation method for the module.

## Run Magento setup

From the Magento root, run `php -v` first. If the terminal uses a different PHP version from the one required by your Magento installation, use the matching PHP executable for Composer and Magento commands.

```bash
php bin/magento setup:upgrade
php bin/magento setup:di:compile
php bin/magento setup:static-content:deploy
php bin/magento cache:clean
```

Use your deployment process for static assets and store locales. If Magento reports invalid indexes after deployment, rebuild those indexes as part of the same process.

## Translate store labels

Use a Magento localization CSV named for the store locale, such as `fr_FR.csv`. Keep Magento's original phrase in the first column, put the translation in the second, and preserve placeholders such as `%1`. Deploy static content for the locale and check the labels in that store view.

Continue to [Activation](./activation.md).
