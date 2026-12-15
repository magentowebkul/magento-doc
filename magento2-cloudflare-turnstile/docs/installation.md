# Installation

Installing the **Magento 2 Cloudflare Turnstile** module is simple. Follow the steps below to upload, compile, and configure the module.

---

## Option A — Install from Zip Package

Use this method if you downloaded the module zip package directly from the **[Webkul Store](https://store.webkul.com/)**.

### 1. Extract Package
Extract the downloaded zip file on your local machine.

### 2. Upload Code Directory
Connect to your server via SSH/SFTP. Upload the extracted `app` directory into your Magento 2 root directory. The files should reside under:
`app/code/Webkul/CloudflareTurnstile/`

![Move App Folder](/images/move-app-folder.webp)

If you are also installing the Hyvä compatibility extension, upload its files to:
`app/code/Webkul/CloudflareTurnstileHyva/`

The module also needs **Webkul Base** (`app/code/Webkul/Base/`). Upload it too if it is not installed yet.

### 3. Execute Deployment Commands
Run the following commands sequentially in your Magento 2 root folder:

```bash:no-line-numbers
php bin/magento setup:upgrade
```
<ExplainCode explanation="Registers Webkul_CloudflareTurnstile in Magento, creates the wkcft_logs table and moves settings from older versions to Magento's reCAPTCHA configuration." />

```bash:no-line-numbers
php bin/magento setup:di:compile
```
<ExplainCode explanation="Compiles dependency injection definitions, plugins and proxies used by the module." />

```bash:no-line-numbers
php bin/magento setup:static-content:deploy -f
```
<ExplainCode explanation="Deploys the widget scripts and styles for the storefront and Magento Admin. Run it after every update, or the browser blocks the widget script on checkout pages." />

```bash:no-line-numbers
php bin/magento indexer:reindex
```
<ExplainCode explanation="Reindexes store data so all changes are visible right away." />

```bash:no-line-numbers
php bin/magento cache:flush
```
<ExplainCode explanation="Flushes Magento application caches to apply new configurations." />

You can also use the admin panel to clear the cache. Navigate to **System -> Tools -> Cache Management** and click the **Flush Magento Cache** button.

![Flush Cache](/images/flush-cache.webp)

---

## Option B — Install with Composer

Use this method if you are installing via Composer repository:

```bash:no-line-numbers
composer require webkul/module-cloudflareturnstile
```
<ExplainCode explanation="Fetches the Webkul Cloudflare Turnstile package and its dependencies, including Webkul Base, via Composer." />

If using Hyvä Themes, also require the Hyvä compatibility package:

```bash:no-line-numbers
composer require webkul/module-cloudflareturnstile-hyva
```
<ExplainCode explanation="Fetches the Webkul Cloudflare Turnstile Hyva package and its dependencies via Composer." />

After requiring the packages, execute the deployment commands outlined in **Option A > Step 3**.

---

## Verify the Installation

```bash:no-line-numbers
php bin/magento module:status Webkul_CloudflareTurnstile
```
<ExplainCode explanation="Shows whether the module is enabled. The expected output is 'Module is enabled'." />

Sign back in to the Admin. Open **Stores -> Configuration -> Webkul -> CloudFlare Turnstile**. The **Cloudflare Turnstile** menu appears in the Admin sidebar when the module is enabled.

Next, [activate the license and connect Cloudflare](/activation.md).

---

## Language Translation

The module supports multiple languages, including both RTL (Right-to-Left) and LTR (Left-to-Right) layouts. It ships with English, German, Spanish, French and Brazilian Portuguese. To translate the module into another language:

1. Navigate to the module's i18n directory: `app/code/Webkul/CloudflareTurnstile/i18n` (or the equivalent path in your installation).

![Translation](/images/translation-first.webp)

2. Edit the `en_US.csv` file.
3. Rename the CSV file to match your target locale, for example, `it_IT.csv` for Italian.

![Translation](/images/translation-second.webp)

4. Translate all content on the right side of the comma into your target language.

![Translation](/images/translation-third.webp)

5. Save the file.
6. Upload the translated CSV file to the `app/code/Webkul/CloudflareTurnstile/i18n` path on your server.
7. Navigate to your Magento admin panel, go to **Stores -> Configuration -> General -> Locale Options** and select your desired locale.

![Translation](/images/rvp-locale-option.webp)

8. Run the static content deployment and cache flush commands again.

::: tip Translation Note
Always ensure that the structure of the CSV (the English key on the left) remains unmodified. Only change the translated string on the right side. The Cloudflare widget's own language is set separately with **Language** under [Design & Overrides](/configuration/design.md).
:::
