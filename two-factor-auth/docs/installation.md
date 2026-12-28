# Install or upgrade customer two-factor authentication

The module is named `Webkul_TwoFactorAuth`. Choose the installation method supplied with your purchase, then complete the Magento deployment steps once. Use one installation location per Magento instance.

## Install from the Webkul Store ZIP

1. Download the extension from your Webkul Store account and extract the ZIP.
2. Locate the module directory containing `registration.php`, `composer.json` and `etc/module.xml`. In the source distribution, this directory is `src/app/code/Webkul/TwoFactorAuth/`. Some ZIPs open directly at the module directory.
3. Copy the contents of that directory to `app/code/Webkul/TwoFactorAuth/` in your Magento installation. Confirm that `app/code/Webkul/TwoFactorAuth/registration.php` exists.
4. Install Webkul Base 4.x from the repository or package supplied with your purchase. A manual copy into `app/code` leaves Composer dependencies for you to install. Add the SDKs for your selected channel from the [requirements table](/requirements.html).

## Install through Composer

Configure the package repository and credentials supplied with your purchase. For an Adobe Commerce Marketplace purchase, use your public access key as the Composer username and your private access key as the password. [Adobe Commerce authentication keys](https://experienceleague.adobe.com/en/docs/commerce-operations/installation-guide/prerequisites/authentication-keys)

Both distributions use the package name `webkul/2fa`. From the Magento root, run the command matching the version available in your repository.

| Distribution | Command |
| --- | --- |
| Marketplace source package, version 5.0.8 | `composer require 'webkul/2fa:5.0.8'` |
| Encoded Composer distribution, version 5.0.8-p1 | `composer require 'webkul/2fa:5.0.8-p1'` |

Composer resolves Webkul Base. Install the [dependencies for your selected verification channel](/requirements.html) separately.

## Deploy and verify

In your normal deployment workflow, enable the module and apply database updates from the Magento root.

```bash
php bin/magento module:enable Webkul_Base Webkul_TwoFactorAuth
php bin/magento setup:upgrade
```

For production deployments, run dependency injection compilation and deploy static content for your storefront locales as part of your build. For example, for an English (United States) storefront:

```bash
php bin/magento setup:di:compile
php bin/magento setup:static-content:deploy en_US
```

Clean the cache and check the installation.

```bash
php bin/magento cache:clean
php bin/magento module:status Webkul_TwoFactorAuth
php bin/magento setup:db:status
```

The module should appear as enabled and Magento should report that all modules are up to date. Go to **Stores > Configuration > Webkul > Two Factor Auth** to choose a channel and enable the customer actions that require verification. [Admin configuration](/configuration/admin-config.html)

## Upgrade an existing installation

Back up the database and deployment files, update the extension using its existing installation method, and run the deployment steps above. Version 5.0.8 adds storage for remembered browsers. The default asks customers to verify at every sign-in when sign-in verification is enabled. To offer a 7-day or 30-day option, change **Remembered browsers** in Admin. [Remembered browsers](./security/remembered-browsers.md)
