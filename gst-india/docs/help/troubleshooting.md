# Troubleshooting

Common issues and resolutions when configuring or running **Magento 2 GST India**.

---

## 1. GST Not Calculating on Cart or Checkout

### Symptoms
Subtotal and Grand Total appear without any **GST**, **CGST**, **SGST**, **UTGST**, or **IGST** tax lines in Cart or Checkout Order Summary.

### Resolution Steps
1. Verify **Enable** is set to `Yes`, a valid **Production State** is selected, and **GSTIN** is configured under **GST > Configuration** (or **Stores > Configuration > Webkul > GST**).
2. Confirm the buyer's shipping destination country is **India (`IN`)** and a valid **State/Province** is selected (international addresses use standard Magento tax rules).
3. Ensure the product's **Tax Class** matches Magento's default product tax class (`Stores > Configuration > Sales > Tax > Tax Classes > Default Tax Class for Product`) and has a valid **GST Rate (in Percentage)** configured.
4. Flush Magento caches:
   ```bash:no-line-numbers
   php bin/magento cache:flush
   ```
   <ExplainCode explanation="Flushes configuration and checkout layout caches so updated GST rules apply immediately." />

---

## 2. Mass Update GST CSV Fails or Skips Rows

### Symptoms
Uploading a CSV file under **GST > Mass Update GST** shows validation errors or skips updating certain products.

### Resolution Steps
1. Download the official template by clicking **default.csv** next to **Download Sample CSV** on **GST > Mass Update GST**.
2. Verify header columns match `Product Id,GST Percent,HSN Code`.
3. Ensure every **HSN Code** is exactly **8 alphanumeric characters** (`strlen == 8`).
4. Ensure each **GST Percent** value exists in **Stores > Configuration > Webkul > GST > General Settings > GST Rate Slabs** (or default slabs `0, 5, 12, 18, 28`).
5. Reindex product attributes after bulk updates if needed:
   ```bash:no-line-numbers
   php bin/magento indexer:reindex
   ```
   <ExplainCode explanation="Updates catalog flat and product attribute index tables after bulk CSV attribute updates." />

---

## 3. GSTIN Field or Tax Segments Missing on Hyvä Theme / Hyvä Checkout

### Symptoms
The GST breakdown rows or the **GSTIN** address field do not appear on Hyvä Cart, Hyvä Checkout, or Hyvä Order View pages.

### Resolution Steps
1. Check that `Webkul_GstIndiaHyva` and `Hyva_CompatModuleFallback` are enabled:
   ```bash:no-line-numbers
   php bin/magento module:status Webkul_GstIndia Webkul_GstIndiaHyva Hyva_CompatModuleFallback
   ```
   <ExplainCode explanation="Verifies that both core GST India, its Hyvä companion package, and Hyvä CompatModuleFallback are enabled." />
2. Run DI compilation and flush caches:
   ```bash:no-line-numbers
   php bin/magento setup:di:compile
   ```
   <ExplainCode explanation="Compiles Hyvä Checkout form modifiers, SaveAddressGstinPlugin, and GstViewModel preferences." />
   ```bash:no-line-numbers
   php bin/magento cache:flush
   ```
   <ExplainCode explanation="Clears stale layout XML and Tailwind HTML cache blocks on Hyvä storefronts." />

---

## 4. Sub-Admin Cannot Access GST Configuration or Mass Update Menu

### Symptoms
Restricted admin roles encounter an access denied notice or cannot see **GST > Mass Update GST** / **GST > Configuration**.

### Resolution Steps
1. Navigate to **System > Permissions > User Roles**.
2. Edit the target role and open **Role Resources**.
3. Grant **GST** (**Mass Update GST**, **Support**) and/or **Stores > Settings > Configuration > GST India System Configuration**.
4. Confirm **GST > General Settings > Enable** is `Yes` if expecting **Mass Update GST** in the sidebar.
