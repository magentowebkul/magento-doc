# Multi-Lingual & Translation

The **Magento 2 CJ Dropshipping** extension supports multi-lingual stores via Magento's standard CSV translation mechanism.

## Translation Steps

1. Navigate to `app/code/Webkul/CJDropshipping/i18n/`.
2. Rename or copy `en_US.csv` to your target locale (e.g., `fr_FR.csv`, `de_DE.csv`).
3. Translate the target strings in the second column of the CSV file.
4. Deploy static content and flush cache:

```bash
php bin/magento setup:static-content:deploy -f <locale>
php bin/magento cache:flush
```

![Language Translation](/images/cj-dropshipping-lang-translation.webp)

![Language Translation Code](/images/magento-2-cj-dropshipping-lang-translation-code.webp)
