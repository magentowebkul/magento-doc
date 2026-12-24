# Import Products

Search the CJ Dropshipping catalog and import products into Magento 2.

## Navigation

**CJ Dropshipping > CJ Dropshipping Account > Edit > Import Products**

## Workflow

1. Click **Search Products** to open the CJ catalog search modal.
2. Filter by **Product Name**, **Product SKU**, or **Search Category**, then click **Search**.
3. Select one or more products using the checkboxes and click **Add Products To Collection**.
4. Click **Prepare Products Data** to queue the selected products for data preparation.
5. Ensure Magento cron is running or manually start the queue consumer:

```bash
php bin/magento cron:run
# or
php bin/magento queue:consumers:start prepare.cjproduct.data --max-messages=10
```

6. Click **Create Imported Product In Store** to run the profiler and create the products in Magento 2.

![Search Products](/images/magento-2-cj-dropshipping-search-product-page.webp)

![Add Products to Collection](/images/magento-2-cj-dropshipping-add-product-page.webp)

![Prepare Products Data](/images/magento-2-cj-dropshipping-added-prepare-product-page.webp)

![Create Imported Product In Store](/images/magento-2-cj-dropshipping-importing-popup-page.png)
