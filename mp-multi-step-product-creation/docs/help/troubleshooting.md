# Troubleshooting

## Multi-Step Wizard Not Showing on Seller Dashboard
- Verify **Stores > Configuration > Webkul > Multi-Step Product Setting > Enable** is set to **Yes**.
- Flush Magento cache (`php bin/magento cache:flush`).
- Ensure `Webkul_Marketplace` is enabled and up to date.

## Static Assets / CSS Not Loading
Run static content deployment and flush cache:
```bash
php bin/magento setup:static-content:deploy -f
php bin/magento cache:flush
```

## SKU Validation Error
- Ensure the SKU is unique and not already used by another product in the catalog.
- Check browser console / network tab for `marketplace/product/verifysku` response if AJAX validation fails.
