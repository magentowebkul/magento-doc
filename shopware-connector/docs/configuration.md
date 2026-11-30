# Module Configuration

After installing the extension, you must configure the global settings in the Magento Admin panel before adding Shopware stores.

---

## Accessing Configuration

1. Log into your **Magento Admin Panel**.
2. Navigate to:
   ::: tip Navigation Path
   **Stores** &rarr; **Configuration** &rarr; **Webkul** &rarr; **Shopware Connector**
   :::

---

## General Configuration Settings

Under the **General Configuration** section, configure the following options:

| Setting | Type | Description |
|---|---|---|
| **Enable** | Select (Yes/No) | Enables or disables the Shopware Connector extension globally. When enabled, the **Shopware Magento Connect** menu appears in the admin navigation bar. |
| **Allow Default Value** | Select (Yes/No) | When set to `Yes`, fallback default values (Default Category, Default Qty, Default Weight) defined in the store configuration will be assigned to imported products if those fields are empty in Shopware. |
| **Product Delete From Catalog** | Select (Yes/No) | When set to `Yes`, deleting a mapped product from the Shopware Connector product grid will also delete the product permanently from the core Magento catalog. When set to `No`, only the mapping record is deleted, preserving the product in Magento. |

![Shopware Connector Configuration](/images/shopware-configuration.png)

---

## Shopware Connector Product Information

This section displays extension author information, version details, and links to Webkul software licenses.

---

## Saving Settings

1. Click the **Save Config** button in the top-right corner.
2. Flush the Magento cache using the command line or Cache Management:
   ```bash
   php bin/magento cache:flush
   ```
   <ExplainCode explanation="Flushes Magento config and layout caches so that the Shopware Magento Connect navigation menu appears." />

---

## Next Steps

* Proceed to [Manage Shopware Stores](/features/manage-stores.html) to connect your Shopware 6 instances.
