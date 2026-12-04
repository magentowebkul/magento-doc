# Introduction

**Magento 2 GST India** (`Webkul_GstIndia`) brings complete Indian Goods and Services Tax (GST) compliance to Adobe Commerce and Magento 2 stores. It automates Indian GST structure calculation, tax bifurcation (**CGST**, **SGST**, **UTGST**, and **IGST**), **HSN code** tagging, **GSTIN** capture, and GST reporting across the storefront, Admin Panel, transactional emails, and PDFs.

Depending on the store's **Production State** and the customer's shipping destination, the extension automatically determines whether to apply intra-state taxes (**CGST + SGST**), intra-Union Territory taxes (**CGST + UTGST**), or inter-state tax (**IGST**). For orders shipped outside India, the extension seamlessly falls back to default Magento tax rules. It also ships with an official **Hyvä Theme & Hyvä Checkout** compatibility package (`Webkul_GstIndiaHyva`).

---

## Key Features

- **Automated GST Bifurcation (CGST, SGST, UTGST, IGST):** Dynamically splits tax 50/50 into **CGST + SGST** for same-state orders, **CGST + UTGST** for Union Territories (`LA`, `AN`, `CH`, `DN`, `LD`, `DD`), and full **IGST** for inter-state orders.
- **Catalog Price Including or Excluding GST:** Supports configuring catalog prices as **Excluding GST** (added separately to subtotal) or **Including GST** (tax extracted from product price), with an optional display label toggle.
- **Dynamic GST Rate Slabs & Product HSN Codes:** Configure custom GST rate slabs globally and assign **GST Rate (in Percentage)** and **8-character HSN Code** directly on individual products.
- **Mass Update GST via CSV:** Upload a CSV file (**GST > Mass Update GST**) to bulk-update `GST Percent` and `HSN Code` across large product catalogs, with downloadable sample CSV (`default.csv`) and HSN validation.
- **Store & Customer GSTIN Management:** Store admins can configure their 15-character store **GSTIN**; shoppers can enter their own 15-character **GSTIN** in registration and address book forms.
- **Complete Sales Lifecycle Coverage:** Displays itemized CGST/SGST/UTGST/IGST rates, HSN codes, and summary totals on Cart, Checkout, Customer Order View, Admin Order/Invoice/Credit Memo views, emails, and PDFs.
- **Granular Admin ACL & Direct Menu Access:** Quick access under the top-level **GST** menu (**Mass Update GST**, **Configuration**, **Support**, and module **Version**), protected by fine-grained **User Roles** ACL permissions.
- **Hyvä Theme & Hyvä Checkout Compatibility:** Official companion package (`Webkul_GstIndiaHyva`) providing Tailwind CSS order/invoice tables, Alpine.js GST tax summary breakdowns, and 15-character GSTIN form modifiers in Hyvä Checkout.
