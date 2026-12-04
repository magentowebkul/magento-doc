# Frequently Asked Questions

---

### Q1: Is Magento 2 GST India compatible with Magento 2.4.9 and PHP 8.5?
**Yes.** Version `5.0.4` of **Magento 2 GST India** supports Magento 2.0.x through 2.4.x (including 2.4.9) and PHP versions up to PHP 8.5.

---

### Q2: How does the module choose between CGST + SGST, CGST + UTGST, and IGST?
* **CGST + SGST (50% / 50%)**: Applied when the customer's shipping state in India matches the store's configured **Production State** (non-Union Territory state).
* **CGST + UTGST (50% / 50%)**: Applied when both the **Production State** and customer shipping destination match an Indian Union Territory (`LA`, `AN`, `CH`, `DN`, `LD`, `DD`).
* **IGST (100%)**: Applied when the customer's shipping state in India differs from the store's **Production State**.

---

### Q3: Does GST apply to orders shipped outside India?
**No.** When an order's shipping/billing country is outside India (`country_id != 'IN'`), Indian GST rules do not apply and Magento falls back to standard store tax configuration.

---

### Q4: Can product prices include GST or exclude GST?
**Yes.** Under **GST > Configuration > General Settings > Catalog Product Price**, store admins can choose **Excluding GST** (GST added on top of subtotal) or **Including GST** (GST extracted from the catalog price). You can also toggle **Display Inclusive/Exclusive Info** to show explicit Inclusive/Exclusive labels in totals and PDFs.

---

### Q5: How can I update GST rates and HSN codes for many products at once?
Use **GST > Mass Update GST** in the Magento Admin sidebar. Download `default.csv`, fill in `Product Id`, `GST Percent`, and an 8-character `HSN Code` per row, and submit the CSV file.

---

### Q6: Is Hyvä Theme and Hyvä Checkout supported?
**Yes.** Webkul provides the official **`Webkul_GstIndiaHyva`** compatibility extension featuring Alpine.js cart totals, Tailwind CSS order/invoice/print views, Hyvä Checkout tax segments, and automatic 15-character **GSTIN** validation on Hyvä Checkout shipping and billing forms.
