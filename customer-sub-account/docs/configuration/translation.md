# Multi-Lingual & Translation

**Magento 2 Customer Sub Account** supports multi-lingual storefronts and Admin panels using Magento's standard CSV translation workflow.

## Configure Store Locale

1. In the Magento Admin, go to **Stores > Configuration > General > General > Locale Options**.
2. Select your desired language in the **Locale** dropdown and click **Save Config**.

![Store Locale Options](/images/Locale.webp)

## Translate Extension Strings

1. Navigate to `app/code/Webkul/CustomerSubaccount/i18n/`.
2. Copy `en_US.csv` and rename the copy to match your target locale (for example, `fr_FR.csv`, `de_DE.csv`, or `es_ES.csv`).
3. Translate the text in the **second column** of the CSV file while leaving the first column unchanged.
4. Deploy static content for your locale and flush the cache:

```bash
php bin/magento setup:static-content:deploy -f <locale>
php bin/magento cache:flush
```

![Translation CSV File](/images/translation-image.png)
