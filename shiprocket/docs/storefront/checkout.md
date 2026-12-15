# Checkout & Courier Selection

Customers see real-time ShipRocket courier options directly on the Storefront Cart and Checkout shipping step.

---

## Storefront Checkout Flow

1. **Add Products to Cart:** Shopper adds one or more shippable products (`weight > 0`) to the cart.
2. **Enter Shipping Address:**
   * For **India (`IN`)**, enter a valid 6-digit pincode and a **10-digit** phone number.
   * For **International** addresses (when **Enable International Shipping = Yes**), enter the destination country, postal code, and a phone number with at least **7 digits**.
3. **Select ShipRocket Courier:**
   * Magento queries ShipRocket's Serviceability API and displays each available courier partner (e.g., *Xpressbees Surface*, *Delhivery Air*, *DTDC Surface*, *DHL Express International*) with converted store-currency rates.

![Cart ShipRocket Rates](/images/shiprocket-cart.webp)
![Checkout ShipRocket Courier Selection](/images/checkout-rates.png)

4. **Phone Validation & Courier Persistence:**
   * Clicking **Next** validates both shipping and billing phone numbers.
   * The selected courier's `wk_courier_id` is passed via checkout extension attributes, saved on the **Quote**, and copied onto the **Sales Order** upon **Place Order**.

![Customer Order Details](/images/customer-order-view.png)
