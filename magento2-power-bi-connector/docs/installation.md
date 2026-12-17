# Installation

Installing the **Magento 2 Power BI Connector** extension is simple. Follow the steps below to upload the files and run the setup commands.

---

## Option A — Install from Zip Package

Use this method if you downloaded the extension zip from the **[Webkul Store](https://store.webkul.com/)**.

### 1. Download and Extract the Package
Log in to the Webkul Store and go to **My Account > My Purchased Products**. Download the extension and extract the zip file on your computer.

### 2. Upload the Files
Open the extracted folder and go to `src`. Upload the `app` folder into your Magento 2 root directory. The files should be at:
`app/code/Webkul/PowerBiConnector/`

![Move App Folder](/images/move-app-folder.webp)

The extension also needs **Webkul Base** (`app/code/Webkul/Base/`). Upload it too if it is not installed yet.

### 3. Run the Setup Commands
Run these commands one after the other in your Magento 2 root folder:

```bash:no-line-numbers
php bin/magento setup:upgrade
```
<ExplainCode explanation="Registers the Power BI Connector in Magento and creates the tables it needs." />

```bash:no-line-numbers
php bin/magento setup:di:compile
```
<ExplainCode explanation="Prepares the extension's code so Magento can run it." />

```bash:no-line-numbers
php bin/magento setup:static-content:deploy -f
```
<ExplainCode explanation="Publishes the Admin styles, scripts and charts used by the Analytics Dashboard and Query Builder." />

```bash:no-line-numbers
php bin/magento indexer:reindex
```
<ExplainCode explanation="Reindexes store data so all changes are visible right away." />

```bash:no-line-numbers
php bin/magento cache:flush
```
<ExplainCode explanation="Clears Magento caches so the new menu and settings appear." />

```bash:no-line-numbers
php bin/magento cron:install
```
<ExplainCode explanation="Turns on Magento cron. Cron runs Automatic Data Sync, the Retry Queue, Smart Alerts and connection renewal in the background. Skip it if cron already runs on your server." />

You can also clear the cache from the Admin. Go to **System > Tools > Cache Management** and click **Flush Magento Cache**.

![Flush Cache](/images/flush-cache.webp)

---

## Option B — Install with Composer

Use this method if you install Webkul packages with Composer:

```bash:no-line-numbers
composer require webkul/module-powerbiconnector
```
<ExplainCode explanation="Downloads the Power BI Connector package and Webkul Base." />

Then run the setup commands in **Option A > Step 3**.

---

## Check the Installation

```bash:no-line-numbers
php bin/magento module:status Webkul_PowerBiConnector
```
<ExplainCode explanation="Shows whether the extension is enabled. You should see 'Module is enabled'." />

Sign in to the Admin again and open **Stores > Configuration > Webkul > Power Bi**. If you see the **General Settings** section, the extension is installed.

Next, [activate your license](/activation.md).

---

## Run a Sync or Alert Check Manually (Optional)

The extension does this work on its own through cron. If you want to run it right away, use these commands.

```bash:no-line-numbers
php bin/magento wkpbic:sync --id=<PROFILE_ID>
```
<ExplainCode explanation="Sends data for one Load Profile now. Replace <PROFILE_ID> with the ID shown in the Load Profiles grid." />

```bash:no-line-numbers
php bin/magento wkpbic:alerts:check
```
<ExplainCode explanation="Checks all enabled Smart Alerts now and sends emails for any alert whose condition is met." />

---

## Language Translation

The extension supports any language, with both RTL (right-to-left) and LTR (left-to-right) layouts. To translate it:

1. Go to the extension's language folder: `app/code/Webkul/PowerBiConnector/i18n`.

![Translation](/images/translation-first.webp)

2. Make a copy of the `en_US.csv` file.
3. Rename the copy to your language code, for example `ar_SA.csv` for Arabic or `de_DE.csv` for German.

![Translation](/images/translation-second.webp)

4. Translate the text on the right side of each comma into your language.

![Translation](/images/translation-third.webp)

5. Save the file and upload it to `app/code/Webkul/PowerBiConnector/i18n` on your server.
6. In the Admin, go to **Stores > Configuration > General > Locale Options** and choose your language.

![Locale Options](/images/rvp-locale-option.webp)

7. Run the static content deploy and cache flush commands again.

::: tip Translation Note
Change only the text on the right side of the comma. Keep the English text on the left exactly as it is.
:::
