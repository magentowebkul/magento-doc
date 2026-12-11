# Language Translation

The **Magento 2 Telr Payment Gateway** extension supports multi-lingual translation, including **Arabic** and both **RTL** and **LTR** storefront layouts.

## Steps to Translate

1. Navigate to `app/code/Webkul/TelrPayment/i18n/` and open `en_US.csv`.

![Language translation directory](/images/telr/telr-payment-gateway-lang-translation.webp)

2. Copy/rename the CSV file to match your target locale (for example, `ar_SA.csv` or `en_SA.csv`).
3. Translate all right-side strings after the comma into your target language and save the file.

![Editing the translation CSV file](/images/telr/magento-2-telr-payment-gateway-lang-translation-code-1200x677.webp)

4. Upload the translated CSV file to `app/code/Webkul/TelrPayment/i18n/` on your server and deploy static content & flush cache:

```bash
php bin/magento setup:static-content:deploy -f
php bin/magento cache:flush
```
