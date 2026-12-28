# 3. Import via Admin

You can import AliExpress products directly from the Magento Admin panel.

## Step 1: Fetch a product

Go to **AliExpress Dropship → Catalog → Import Product**.

1. Choose the **Website**, **Ship To Country**, and paste the **AliExpress Product URL or ID**.
2. Click **Fetch Product**.

![Import AliExpress Product form](/images/import-01-import-product-form.webp)

## Step 2: Review fetched product & import

After fetching, Magento displays the live product preview right below the form.

1. Review and adjust **Enable Product**, **Attribute Set**, **Product Name**, **Tax Class**, **Categories** (or click **New Category**), **Inventory Source**, and **Description**.
2. Under **Variants**, select which variants to import and adjust **Selling Price (USD)** if needed.
3. Click **Import** to queue the product import job (SEO metadata and buyer reviews are imported automatically when enabled in **Import Settings**).

![Review fetched AliExpress product preview](/images/import-02-import-product-review.webp)

## Step 3: Check Import Results

Go to **AliExpress Dropship → Catalog → Import Results**.

1. View each queued job's status: **Imported**, **Updated** (when re-importing an existing product), or **Failed**.
2. Click **Retry** on any failed job to run it again.
3. Click **Import AliExpress Product** to add another listing.

![AliExpress Import Results](/images/import-02-import-results.webp)

## Step 4: Manage Imported Products

Go to **AliExpress Dropship → Catalog → Imported Products**.

1. Use **Actions** to bulk enable, disable, or delete imported products.
2. Use **Filters** to search by SKU, name, price, or status.
3. Click **Import AliExpress Product** to import more products.

![Imported Products grid](/images/import-03-imported-products-grid.webp)

## Step 5: Edit product in Magento

Click any product to open Magento's native product editor.

1. Click **Save** after updating details.
2. Manage status, SKU, price, tax class, inventory quantity, and variants just like any Magento product.

![Edit imported product in Magento](/images/import-04-imported-product-edit.webp)

Next: **[4. Import via Chrome Extension](/features/chrome-extension.html)**
