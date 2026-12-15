# Multi-Lingual & Translation

All storefront and admin strings in **Magento 2 ShipRocket Shipping** use Magento's `__()` translation wrapper and can be localized via standard Magento CSV translation dictionaries.

---

## Creating a Translation File

1. Create an `i18n` folder inside `app/code/Webkul/ShipRocket/` (or in your active theme):

```text
app/code/Webkul/ShipRocket/i18n/
└── en_US.csv   (or fr_FR.csv, de_DE.csv, hi_IN.csv, etc.)
```

2. Add `"Source String","Translated String"` pairs:

![Translation CSV Example](/images/csv.webp)

```csv
"Webkul ShipRocket Shipping","Webkul ShipRocket Shipping"
"This shipping method is currently unavailable for selected address.","This shipping method is currently unavailable for selected address."
"The phone number for ""%1"" must be exactly 10 digits.","The phone number for ""%1"" must be exactly 10 digits."
```

3. Deploy static content and flush cache:

```bash
php bin/magento setup:static-content:deploy -f
php bin/magento cache:flush
```
