# 4. Import via Chrome Extension

Use the standalone **AliExpress Dropship Chrome Extension** to import single or multiple products straight from AliExpress without copying URLs.

## Step 1: Connect your store & get pairing code

Open the extension side panel in Chrome:

1. Enter your **HTTPS Storefront URL** and a **Browser Label**, then click **Connect Magento**.
2. Copy the temporary **pairing code** and check that the **ES256 Key** fingerprint matches when approving in Admin.

<div class="wk-image-pair">
  <figure>
    <img src="/images/ext-01-extension-connect-store.webp" alt="Extension connect your Magento store" loading="lazy">
    <figcaption>1. Enter store URL and click Connect Magento</figcaption>
  </figure>
  <figure>
    <img src="/images/ext-02-extension-pairing-code.webp" alt="Extension pairing code screen" loading="lazy">
    <figcaption>2. Copy pairing code and ES256 Key fingerprint</figcaption>
  </figure>
</div>

## Step 2: Approve pairing in Magento Admin

Go to **AliExpress Dropship → Connections → Connected Extensions**.

1. Enter the **Pairing Code** and click **Verify Code**.
2. Confirm the browser, key fingerprint, IP, and permissions match.
3. Choose the website and click **Approve Connection** (or **Deny**).

![Approve browser pairing in Magento Admin](/images/ext-03-connected-extensions-approve.webp)

## Step 3: Manage paired browsers

All approved browsers appear in the **Paired Browsers** table.

1. Check each browser's status (**Active** or **Revoked**) and click **Revoke** anytime to disconnect it.

![Paired browsers table in Magento Admin](/images/ext-04-connected-extensions-paired.webp)

## Step 4: Import a single product

Open any product page on AliExpress.

1. Click the floating **Import to Magento** button in the bottom-right corner.
2. In the **Review** side panel, check the product and variant images, choose **Category**, **Inventory Source**, **Product Status**, edit prices, and click **Import selected (1)**.

![Import single AliExpress product via Chrome extension](/images/ext-05-extension-review-products.webp)

::: tip
If a listing was already imported, the extension marks it as **Import again** and updates the product with status **Updated**.
:::

## Step 5: Bulk import multiple products

Open any AliExpress search or category page.

1. Tick the checkboxes on the product cards you want to import.
2. Click **Bulk Import** in the bottom-right corner.
3. Review all loaded listings, categories, and variant prices in the side panel, then submit the batch.

![Bulk import AliExpress products via Chrome extension](/images/ext-06-extension-bulk-import.webp)

## Step 6: Track import status

1. Open the **Imports** tab in the side panel.
2. View live status (**Updated**, **Imported**, or **Failed**) for every item in the batch.
3. Click **Retry** on any failed item.

![Extension import batch status](/images/ext-07-extension-import-status.webp)

Next: **[5. Storefront & Checkout](/features/checkout.html)**
