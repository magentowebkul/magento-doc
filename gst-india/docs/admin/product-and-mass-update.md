# Product GST & Mass Update

Store administrators can assign **GST Rate (in Percentage)** and **HSN Code** values individually per product or update thousands of products in bulk using the CSV **Mass Update GST** importer.

---

## 1. Per-Product GST Configuration

1. Log in to **Magento Admin** and go to **Catalog > Products**.
2. Open an existing product or create a new product.
3. Under **Product Details**, locate the GST attributes:
   * **GST Rate (in Percentage)**: Select the applicable GST rate slab (for example, `5%`, `12%`, `18%`, `28%`, or any custom slab configured under **GST Rate Slabs**).
   * **HSN Code**: Enter the exact **8-character alphanumeric** Harmonized System of Nomenclature (HSN) code (for example, `88776655`).
4. Ensure **Tax Class** is set to your store's default taxable product class (e.g., `Taxable Goods`) so GST rules apply on the storefront.
5. Click **Save**.

![Admin Product GST and HSN Attributes](/images/admin_product_gst.webp)

::: tip Visibility Note
When **GST > General Settings > Enable** is set to `No`, the **GST Rate (in Percentage)** and **HSN Code** fields are automatically hidden on the product edit form.
:::

---

## 2. Mass Update GST via CSV

To update GST percentages and HSN codes for multiple products at once:

1. Navigate to **GST > Mass Update GST** from the Admin sidebar.
2. Click **default.csv** next to **Download Sample CSV** to download the template header file.

![Mass Update GST CSV Importer](/images/admin_mass_update_gst.webp)

3. Populate the CSV file using the exact column structure below:

| Column | Required | Format & Validation | Example |
| :--- | :--- | :--- | :--- |
| `Product Id` | Yes | Valid Magento catalog numeric product entity ID | `15` |
| `GST Percent` | Yes | Numeric GST slab matching configured **GST Rate Slabs** | `18` |
| `HSN Code` | Yes | 8-character alphanumeric string (`strlen == 8`) | `88776655` |

Example CSV content:

```csv:no-line-numbers
Product Id,GST Percent,HSN Code
15,18,88776655
16,12,85171290
```

4. Click **Choose File** next to **Upload CSV** and select your prepared `.csv` file.
5. Click **Submit** to import and apply the updated `gst_percent` and `hsn_code` product attributes.

---

## Validation & Error Handling

* **Invalid HSN Length**: Rows containing a non-empty HSN Code whose length is not equal to 8 characters are skipped and reported by product ID so invalid tax codes do not corrupt catalog data.
* **GST Rate Slabs Matching**: `GST Percent` values are checked against your configured **GST Rate Slabs** (or the default `[0, 5, 12, 18, 28]` slabs when custom slabs are unconfigured).
* **Empty CSV Check**: Uploading a CSV containing only header rows raises a validation message (`Found Empty File`).
