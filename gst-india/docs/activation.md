# Activation

After installing **Magento 2 GST India**, verify your Webkul license and enable the module from the Magento Admin Panel.

---

## 1. Module License Registration

The extension uses **Webkul Base** for license activation:

1. Log in to your **Magento Admin Panel**.
2. Navigate to **Stores > Configuration > Webkul > Module License** (or **Webkul > Module License**).
3. Locate **GST India** inside the **Licensed Modules** table.
4. Enter your license key provided in your Webkul account and click **Save & Verify**.
5. Confirm that the **Status** badge updates to **VERIFIED**.

![Module License Verification](/images/module_license.webp)

---

## 2. Enable Magento 2 GST India

1. Open the GST settings either directly from the left Admin sidebar via **GST > Configuration**, or via **Stores > Configuration > Webkul > GST**.
2. Under **General Settings**, set **Enable** to `Yes`.
3. Enter your store's 15-character **GSTIN** and select the store's **Production State**.
4. Click **Save Config**.

![GST Admin Configuration](/images/module_config.webp)

5. Navigate to **System > Tools > Cache Management** and click **Flush Magento Cache**.

![Flush Cache](/images/flush-cache.webp)

---

::: tip Activation Note
When **Enable** is set to `Yes`, the **Mass Update GST** menu item becomes active under the **GST** Admin menu, GST product attributes (**GST Rate (in Percentage)** and **HSN Code**) appear in product editing forms, and customer/storefront GST calculation activates automatically.
:::
