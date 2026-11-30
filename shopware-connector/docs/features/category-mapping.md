# Category Mapping

Category mapping links your Shopware 6 categories to corresponding categories in your Magento 2 store. This ensures that imported products are automatically placed in the correct categories within your Magento catalog hierarchy.

---

## Accessing Category Mapping

1. Navigate to **Shopware Magento Connect** &rarr; **Manage ShopWare Stores**.
2. Click **Edit** on your configured store.
3. Select the **Category Mapping** tab from the left sidebar.

---

## Mapping a Category

To map a Shopware category to a Magento category:

```mermaid
flowchart LR
    A["Select Magento Store Category"] --> B["Select Shopware Category"]
    B --> C["Select Attribute Set"]
    C --> D["Click 'Map Category'"]
    D --> E["Saved to Mapped Categories Grid"]
```

1. **Magento Store Category**: Select the destination Magento category from the dropdown (loaded from your mapped Magento store view's root category tree).
2. **Shopware Category**: Select the source Shopware category retrieved dynamically via the Shopware API.
3. **Attribute Set Id**: Choose the Magento attribute set associated with products belonging to this category mapping.
4. Click the **Map Category** button.

Upon submission, the mapping is saved and displayed in the grid below.

![Category Mapping and Mapped Categories Grid](/images/shopware-category-mapping.png)

---

## Category Mapping Grid

The Category Mapping grid displays all existing category relationships for the active store:

| Column | Description |
|---|---|
| **Magento Category Name** | Name of the mapped Magento category. |
| **Magento Category Id** | Internal entity ID of the Magento category. |
| **Shopware Category Name** | Name of the category in Shopware 6. |
| **Shopware Category Id** | Unique UUID of the Shopware category. |
| **Attribute Set** | Name of the attribute set assigned for products in this category. |
| **Sync Date** | Timestamp when the mapping was created. |

---

## Managing Mappings

* **Delete Mappings**: Select one or more mapped category rows using the checkboxes, choose **Delete** from the Actions dropdown, and confirm the prompt.
* **Filter & Search**: Use standard Magento grid headers to filter mappings by name, ID, or sync date.
