# GST Calculation & Storefront Experience

The **Magento 2 GST India** extension automatically determines the applicable GST type based on your store's **Production State** and the customer's shipping destination in India (`IN`).

---

## Automated GST Tax Logic

```mermaid
flowchart TD
    A[Order Country] -->|Non-India| B[Apply Default Magento Tax]
    A -->|India - IN| C{Buyer State == Production State?}
    C -->|No Inter-State| D[Apply Full IGST 100%]
    C -->|Yes Intra-Supply| E{Is Buyer State a Union Territory?}
    E -->|State| F[Split 50% CGST + 50% SGST]
    E -->|UT: LA, AN, CH, DN, LD, DD| G[Split 50% CGST + 50% UTGST]
```

### Supported Tax Scenarios

1. **Intra-State Supply (`CGST + SGST`):** When the store's **Production State** and the customer's shipping state match an Indian state (for example, `Uttar Pradesh` to `Uttar Pradesh`), the product's GST percentage is split equally into **50% CGST** and **50% SGST**.
2. **Intra-Union Territory Supply (`CGST + UTGST`):** When both the **Production State** and shipping destination match a supported Union Territory (`LA` Ladakh, `AN` Andaman and Nicobar Islands, `CH` Chandigarh, `DN` Dadra and Nagar Haveli, `LD` Lakshadweep, `DD` Daman and Diu), tax is split equally into **50% CGST** and **50% UTGST**.
3. **Inter-State Supply (`IGST`):** When the shipping state differs from the store's **Production State** (for example, `Lakshadweep` to `Uttar Pradesh`), the full GST percentage is charged as **100% IGST**.
4. **International / Outside India:** When shipping outside India (`country_id != 'IN'`), Indian GST calculation is skipped and standard Magento tax rules apply.

---

## Customer GSTIN in Registration & Address Book

Customers can enter and save their business **GSTIN** during account creation or while adding/editing addresses under **My Account > Address Book**. The captured **GSTIN** is automatically attached to quote and order shipping/billing addresses on checkout.

![Customer Address Book GSTIN Field](/images/customer_gstin_address.webp)

---

## Shopping Cart GST Breakdown

In the Shopping Cart (**Estimate Shipping and Tax**), once a customer selects `India` and their destination **State/Province**, the Cart **Summary** expands **GST** into its exact tax components:

### 1. Intra-State (`CGST + SGST`)
![Luma Cart CGST and SGST Breakdown](/images/luma_cart_cgst_sgst.webp)

### 2. Intra-Union Territory (`CGST + UTGST`)
![Luma Cart CGST and UTGST Breakdown](/images/luma_cart_cgst_utgst.webp)

### 3. Inter-State (`IGST`)
![Luma Cart IGST Breakdown](/images/luma_cart_igst.webp)

---

## Checkout & Customer Order View

* **Checkout Payment Step**: The Order Summary recalculates live whenever a customer selects or switches their shipping address and expands **GST** to show **CGST**, **SGST**, **UTGST**, and **IGST** before placing the order.

![Luma Checkout Payment GST Breakdown](/images/luma_checkout_payment_gst.webp)

* **My Orders > View Order**: Customers see item-level **CGST**, **SGST**, **UTGST**, and **IGST** rates and amounts, plus print-ready GST invoices from **My Orders > Print Order / Print Invoice**.

![Luma Customer Order View GST Breakdown](/images/luma_customer_order_view.webp)
