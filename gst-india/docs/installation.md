# Installation

Installing the **Magento 2 GST India** module is straightforward. Follow either option below to upload, compile, and deploy the module.

---

## Option A — Install from Zip Package

Use this method if you downloaded the module zip package directly from the **[Webkul Store](https://store.webkul.com/magento2-gst-extension.html)**.

### 1. Extract Package
Extract the downloaded zip archive on your local machine.

### 2. Upload Code Directory
Connect to your server via SSH/SFTP and upload the extracted `app` directory into your Magento 2 root directory so files reside under:
`app/code/Webkul/GstIndia/`

![Move App Folder](/images/move-app-folder.webp)

If you are also installing the Hyvä compatibility module, upload its files into:
`app/code/Webkul/GstIndiaHyva/`

### 3. Execute Deployment Commands
Run the following commands sequentially in your Magento 2 root directory:

```bash:no-line-numbers
php bin/magento setup:upgrade
```
<ExplainCode explanation="Registers Webkul_GstIndia (and Webkul_GstIndiaHyva if present), applies declarative database schema changes, and runs the ProductAttribute data patch for gstin, gst_percent, and hsn_code." />

```bash:no-line-numbers
php bin/magento setup:di:compile
```
<ExplainCode explanation="Compiles dependency injection definitions, plugins, and generated proxy/interceptor classes." />

```bash:no-line-numbers
php bin/magento setup:static-content:deploy -f
```
<ExplainCode explanation="Deploys Knockout, RequireJS, CSS, and template static assets across storefront and adminhtml areas." />

```bash:no-line-numbers
php bin/magento indexer:reindex
```
<ExplainCode explanation="Reindexes catalog product prices and attributes so newly added GST attributes are available immediately." />

```bash:no-line-numbers
php bin/magento cache:flush
```
<ExplainCode explanation="Flushes Magento application caches to load the new GST configuration and layout rules." />

You can also flush caches from the Admin Panel by navigating to **System > Tools > Cache Management** and clicking **Flush Magento Cache**.

![Flush Cache](/images/flush-cache.webp)

---

## Option B — Install with Composer

If you are installing via the Webkul Composer repository:

```bash:no-line-numbers
composer require webkul/gst-india
```
<ExplainCode explanation="Installs the Webkul GST India module and its Webkul_Base dependency via Composer." />

If using **Hyvä Theme** or **Hyvä Checkout**, also install the Hyvä compatibility package:

```bash:no-line-numbers
composer require webkul/gst-india-hyva
```
<ExplainCode explanation="Installs the Webkul GST India Hyvä compatibility module and Hyva_CompatModuleFallback dependency." />

After requiring the packages, run the deployment commands listed in **Option A > Step 3**.

---

## Language Translation

The module supports multi-store localization (including **LTR** and **RTL** layouts). To translate module labels into another language such as German (`de_DE`):

1. Navigate to `app/code/Webkul/GstIndia/i18n/` in your Magento root directory.

![Translation Directory](/images/translation-first.webp)

2. Open and edit the `en_US.csv` file.
3. Rename a copy of the CSV file to match your target locale (for example, `de_DE.csv`).

![Rename Locale CSV](/images/translation-second.webp)

4. Translate the text in the second column (right side of the comma) into your target language.

![Edit Translated Strings](/images/translation-third.webp)

5. Save and upload the translated CSV file back to `app/code/Webkul/GstIndia/i18n/`.
6. In Magento Admin, navigate to **Stores > Configuration > General > Locale Options** and select your target **Locale**.

![Magento Locale Options](/images/rvp-locale-option.webp)

7. Re-run static content deployment and flush Magento caches.

::: tip Translation Note
Keep the original English string key on the left side of each CSV line unchanged, and translate only the target value on the right side.
:::
