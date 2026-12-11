# Installation

Follow these steps to install **Magento 2 Image Background Removal** on your store. If a developer or hosting provider manages your server, simply share Step 1 and Step 2 with them—once done, you can manage everything from Magento Admin.

---

## Step 1: Upload the Extension Folder

Unzip your downloaded package and copy the `app` folder from inside `src/` into your store's main Magento folder so the extension sits at `app/code/Webkul/BackgroundRemoval/` (alongside `app/code/Webkul/Base/`).

---

## Step 2: Turn On the Extension (Server Setup)

Ask your developer or server administrator to run these four setup steps in your store's main Magento folder:

### 1. Turn On the Extension

```bash:no-line-numbers
php bin/magento module:enable Webkul_Base Webkul_BackgroundRemoval
```
<ExplainCode explanation="Turns on both the core Webkul helper extension and Image Background Removal." />

### 2. Update Store Settings

```bash:no-line-numbers
php bin/magento setup:upgrade
```
<ExplainCode explanation="Adds the Background Removal menu, settings panel, and staff permission options to your store." />

### 3. Refresh Store Code

```bash:no-line-numbers
php bin/magento setup:di:compile
```
<ExplainCode explanation="Prepares Magento so product, category, and design image editing run smoothly." />

### 4. Update Design Files & Clear Cache

```bash:no-line-numbers
php bin/magento setup:static-content:deploy -f
php bin/magento cache:flush
```
<ExplainCode explanation="Publishes the Admin editing buttons and clears old cached pages so everything appears right away." />

You can also clear your store cache anytime inside Magento Admin by opening **System > Tools > Cache Management** and clicking **Flush Magento Cache**.

---

## Step 3: Translate Labels Into Another Language (Optional)

If your Admin team uses a language other than English:

1. Ask your developer for `app/code/Webkul/BackgroundRemoval/i18n/en_US.csv`.
2. Make a copy named after your store language (for example, `fr_FR.csv` for French or `de_DE.csv` for German).
3. Open it in Excel or Google Sheets, leave the **first column** as-is, translate the **second column**, save, and flush Magento Cache.

---

## Confirming Installation Worked

Log in to your **Magento Admin Panel**. You will see **Background Removal** in the left sidebar menu with **Configuration Settings** and **Support** shortcuts:

![Background Removal Admin sidebar menu](/images/admin_sidebar_menu.webp)
