# Check an imported product

1. Open **Seller account → AliExpress Dropship → Import Results**. Find your listing’s **AliExpress ID** and its **Job ID**. A queued row means Magento has accepted the import.

   <GuideScreenshot file="import-queued" :width="1120" alt="Import Results with the listing queued for background processing" steps="Queued for processing" />

2. Reload the page after the worker runs. Check **Status**, **Message**, and **Magento Product ID**. If you have permission to edit the imported product, choose **Review Product** to open it. For a failed job, read the message. Use **Retry** when offered, or fetch a new preview if the listing or authorization has changed.

   <GuideScreenshot file="import-results" :width="1120" alt="Completed import with a Magento product ID" steps="Completed import" />

3. Open **Seller account → AliExpress Dropship → AliExpress Products** to find the imported product and its supplier mapping. Check the correct Magento product, variants, stock, and price. Use the filters to find a listing by AliExpress product ID.

   <GuideScreenshot file="catalog-grid" :width="1120" alt="Seller catalog grid with an imported product and the View action" steps="Imported configurable product" />

   For a configurable product, choose **View** to see the associated products. Each row identifies a variant. Choose **Go Back** to return to the product list.

   <GuideScreenshot file="associated-grid" :width="1120" alt="Associated products for the two imported variants" steps="Associated variant" />
4. To change the catalog entry, use **Edit** on the product row. Check the product name, description, category, selling price, and status in the Marketplace product form. Save the change and reopen the product to verify it.

   <GuideScreenshot file="seller-edit" :width="1120" alt="Product Name on the seller’s product edit form" steps="Edit the catalog product name" />

5. Before directing customers to the listing, check the product is enabled, available on the intended website, in stock, and approved under your marketplace’s catalog rules. A successful import can create a disabled draft.
