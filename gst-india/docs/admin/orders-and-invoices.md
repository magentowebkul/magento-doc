# Orders, Invoices & Credit Memos

Once an order is placed under Indian GST rules, the Magento Admin Panel displays item-level tax splits, rates, HSN details, and bifurcated summary totals across Orders, Invoices, Credit Memos, Transactional Emails, and Print PDFs.

---

## Admin Order View Breakdown

Navigate to **Sales > Orders** and open any GST order to view:

* **Items Ordered Table**: Displays per-item columns for **SGST**, **UTGST**, **CGST**, **IGST**, and **GST Amount** alongside each percentage rate (for example, `CGST $72.00 (9%)`, `UTGST $72.00 (9%)`, `GST Amount $144.00 (18%)`).

![Admin Order Items Ordered with GST Breakdown](/images/admin_order_view.webp)

* **Order Totals Section**: Displays itemized totals (**GST**, **CGST**, **SGST**, **UTGST**, **IGST**), labeled with **Exclusive** or **Inclusive** prefixes when **Display Inclusive/Exclusive Info** is enabled.

![Admin Order Totals GST Summary](/images/admin_order_totals.webp)

---

## Invoices & Credit Memos

When creating or viewing an invoice (**Sales > Invoices**) or credit memo (**Sales > Credit Memos**):

* Both the item table (**Items Invoiced**) and the **Invoice Totals** / **Credit Memo Totals** blocks preserve the exact proportional GST split (**CGST**, **SGST**, **UTGST**, and **IGST**).
* Order, Invoice, and Credit Memo **Print PDFs** (`CGst`, `SGst`, `UGst`, `IGst`, `Gst` PDF renderers) and customer transactional **Emails** automatically include GST rates, HSN codes, and tax bifurcation amounts.

![Admin Invoice View with GST Breakdown](/images/admin_invoice_view.webp)
