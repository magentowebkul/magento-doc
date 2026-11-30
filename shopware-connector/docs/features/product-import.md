# Product Import & Sync

The **Import Product From Shopware** tab allows store administrators to pull catalog items from Shopware 6 into Magento 2. The import runs asynchronously via Magento's Message Queue framework, ensuring smooth performance even with large product catalogs.

---

## Accessing Product Import

1. Navigate to **Shopware Magento Connect** &rarr; **Manage ShopWare Stores**.
2. Click **Edit** on your configured store.
3. Select the **Import Product From Shopware** tab.

---

## Importing Products

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Store Administrator
    participant UI as Admin Import Tab
    participant Temp as Temp Import Table
    participant Queue as Queue (swimport.importproduct)
    participant M2 as Magento Catalog

    Admin->>UI: Click "Import Product"
    UI->>Temp: Fetch products from Shopware API & store in temp table
    UI-->>Admin: Show pending sync count notification
    Queue->>Temp: Queue consumer picks un-synced product batch
    Queue->>M2: Create / Update Simple, Configurable & Virtual products
    Queue->>Temp: Mark items as synced
    Admin->>UI: View synchronized items in Mapped Products Grid
```

1. Click the **Import Product** button at the top of the tab.
2. The connector connects to the Shopware 6 REST API and downloads product data (SKU, title, descriptions, price, images, variants, stock, attributes) into a temporary staging table.
3. A notification banner displays the count of un-synced products queued for processing.
4. The background queue consumer `swimport.importproduct` processes the batch and creates the products in Magento.

::: important Consumer Running Required
Ensure the message queue consumer is active in your terminal or supervisor:
```bash
php bin/magento queue:consumers:start swimport.importproduct &
```
If the consumer is not running, imported items remain in the temporary table and are not saved to the Magento catalog.
:::

![Product Import and Mapped Products Grid](/images/shopware-product-import.png)

---

## Supported Product Types

* **Simple Products**: Standard standalone products with price, stock, weight, and images.
* **Configurable Products**: Products with multiple variant options (e.g. size, color). Variant options and configurator settings from Shopware are mapped into Magento configurable attributes.
* **Virtual Products**: Non-shippable items such as digital goods or services.

---

## Mapped Products Grid

Once synchronized, products appear in the grid with complete linkage between both systems:

| Column | Description |
|---|---|
| **Magento Product Id** | Internal product ID in the Magento catalog. |
| **Product Name** | Product title in Magento. |
| **Product Type** | Product type (`simple`, `configurable`, `virtual`). |
| **Magento Category** | Category to which the product is assigned in Magento. |
| **Shopware Product Id** | Unique product ID (UUID) in Shopware 6. |
| **Sync Date** | Timestamp when the product was imported and synchronized. |

---

## Mass Actions

* **Assign to Category**: Select one or more products, choose **Assign to Category**, pick a target Magento category from the dropdown, and submit to update category assignments in bulk.
* **Delete**: Select products and choose **Delete** to remove mapping records. If **Product Delete From Catalog** is enabled in [Module Configuration](/configuration.html), the product is also deleted from the Magento catalog.
