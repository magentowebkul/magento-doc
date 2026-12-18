# Installation

Follow the steps below to install **Magento 2 One Time Password (OTP)** (`Webkul_Otp`) alongside `Webkul_Base` and the Twilio PHP SDK.

---

## Step 1: Extract the Module Files

1. Unzip the downloaded extension archive.
2. Copy **`app/code/Webkul/Base`** and **`app/code/Webkul/Otp`** into the **`app/code/Webkul/`** directory of your Magento 2 root folder.

---

## Step 2: Install Twilio SDK via Composer

Run the following command inside your Magento root directory to install the required Twilio SDK dependency:

```bash
composer require twilio/sdk:^8.5
```
<ExplainCode explanation="Installs Twilio PHP SDK ^8.5 (declared in app/code/Webkul/Otp/composer.json) so Magento can instantiate Twilio\\Rest\\Client when SMS OTP delivery is enabled." />

---

## Step 3: Enable Modules & Run Setup Commands

Execute the standard Magento 2 deployment commands in order:

```bash
php bin/magento module:enable Webkul_Base Webkul_Otp
php bin/magento setup:upgrade
```
<ExplainCode explanation="Enables Webkul_Base and Webkul_Otp, creates the wk_otp database table, and installs the default_phone_number customer attribute via the data patch." />

```bash
php bin/magento setup:di:compile
php bin/magento setup:static-content:deploy -f
php bin/magento cache:flush
```
<ExplainCode explanation="Compiles DI proxies/interceptors (including the LicenseRegistry registration and admin MenuVersionPlugin), deploys Admin and Storefront static assets, and flushes all Magento caches." />

---

## Step 4: Activate & Enable the Module

1. First activate your license key under **Stores > Settings > Configuration > Webkul > Module License** (see [License Activation](/activation.html)).
2. Go to **Stores > Settings > Configuration > Webkul > One Time Password (OTP)** and set **Enable Module** to **Yes**.
3. Flush caches and refresh Admin—the **Webkul Otp** sidebar menu now appears with **Configuration** and **Support** (including the dynamic **Version : 5.0.5** item).

![Admin Sidebar Menu showing Webkul Otp and module version](/images/admin_sidebar_menu.webp)

---

## Multi-Language Translations (Optional)

To translate module labels into another storefront or admin locale, copy and edit:

```text
app/code/Webkul/Otp/i18n/en_US.csv
```

Rename the copy to match your target locale (for example `de_DE.csv` or `fr_FR.csv`), translate the second column, and run `php bin/magento cache:flush`.
