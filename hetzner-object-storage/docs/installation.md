# Installation

Follow these steps to install **Magento 2 Hetzner Object Storage** on your store. If your hosting provider or developer runs server commands for you, hand them Step 1 and Step 2—once complete, you can manage everything from Magento Admin.

---

## Step 1: Upload the Extension Folder

Unzip your downloaded package and copy the `app` folder into your store's main Magento root directory so the extension sits inside `app/code/Webkul/HetznerObjectStorage/` (alongside `app/code/Webkul/Base/`).

---

## Step 2: Turn On the Extension (Server Setup)

Ask your server administrator (or run in your store's main Magento folder) to execute these four quick setup steps:

### 1. Turn On the Extension

```bash:no-line-numbers
php bin/magento module:enable Webkul_Base Webkul_HetznerObjectStorage
```
<ExplainCode explanation="Turns on both the core Webkul helper module and Hetzner Object Storage." />

### 2. Update Store Settings & Tasks

```bash:no-line-numbers
php bin/magento setup:upgrade
```
<ExplainCode explanation="Adds the new configuration screens, default timers, and background upload tasks to your store." />

### 3. Refresh Store Code

```bash:no-line-numbers
php bin/magento setup:di:compile
```
<ExplainCode explanation="Prepares Magento so product uploads and image requests route smoothly to cloud storage." />

### 4. Publish Design Files & Clear Cache

```bash:no-line-numbers
php bin/magento setup:static-content:deploy -f
php bin/magento cache:flush
```
<ExplainCode explanation="Updates your Admin and storefront design assets and clears old cached pages so the new menu appears right away." />

You can also clear your store cache anytime directly inside Magento Admin by opening **System > Tools > Cache Management** and clicking **Flush Magento Cache**.

---

## Step 3: Translate Labels Into Another Language (Optional)

If your Admin team uses another language besides English, you can translate every button, setting, and menu label using one spreadsheet-friendly CSV file:

1. Locate `app/code/Webkul/HetznerObjectStorage/i18n/en_US.csv` on your server.
2. Make a copy named after your store locale (for example, `de_DE.csv` for German or `fr_FR.csv` for French).
3. Open the copied CSV in Excel, Google Sheets, or any UTF-8 text editor.
4. Leave the original English phrases in the **first column** untouched, translate the **second column** into your language, save the file, and flush Magento caches.

---

## Confirming Installation Worked

Log in to your **Magento Admin Panel**. You will now see **Hetzner Object Storage** in the left sidebar menu with **Configuration Settings** and **Support** shortcuts:

![Hetzner Object Storage Admin sidebar menu](/images/admin_sidebar_menu.webp)
