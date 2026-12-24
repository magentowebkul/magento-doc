# 6. Orders, Fulfillment & Emails

Track AliExpress orders, ship store items separately, and keep customers informed with clear shipping details.

## Step 1: AliExpress Orders listing

Go to **AliExpress Dropship → Sales → AliExpress Orders**.

1. Search by order number, supplier order ID, or SKU.
2. View supplier status badges (**Order Placed**, **Closed**) and click **View Order** to open Magento's order page.

![AliExpress Orders listing](/images/orders-01-aliexpress-orders-listing.webp)

## Step 2: Order View

1. Click **Ship** to create a native Magento shipment for **store items only**.
2. Review the Magento order header (`#000000392`).

![Magento Order View header](/images/orders-02-order-view-combined-shipping.webp)

Scroll down to see **Shipping & Handling Information** and **AliExpress Fulfillment**.

1. Both shipping methods and their prices show clearly (for example, `Free Shipping - Free ($0.00) + Express Shipping - Express Delivery ($1.99)`).
2. View the linked **AliExpress Order ID**, status, and link to open the order on AliExpress.

![Order Fulfillment section and combined shipping](/images/orders-03-order-fulfillment-section.webp)

## Step 3: Place Order on AliExpress

If storefront placement is turned off (or a supplier order needs replacement), use **Place Order on AliExpress**.

1. Click **Create AliExpress Order** to submit an unpaid order.
2. Check the Magento order details and shipping address before submitting.

![Place Order on AliExpress form](/images/orders-04-fulfillment-place-form.webp)

## Step 4: Awaiting Customer Payment & Invoice Gate

After the unpaid AliExpress order is created, Magento holds supplier payment until the customer's Magento invoice is paid.

1. **Status** shows **Awaiting customer payment** while the Magento invoice is unpaid.
2. **AliExpress Order ID** links directly to **View AliExpress Order** alongside the live **AliExpress Status** (`Order placed`).
3. Under **Actions**, click **Refresh AliExpress Status** to pull the latest status, use **Correct Supplier Order ID** if needed, or create and pay the Magento invoice first to unlock supplier payment.

![Awaiting customer payment and invoice gate](/images/orders-05-fulfillment-awaiting-payment.webp)

## Step 5: Correct Supplier Order ID

Use **Correct Supplier Order ID** if you need to link a verified replacement supplier order.

1. Click **Save Supplier Order** after entering the new ID and reason.
2. Confirm the product, Magento SKU, AliExpress product ID, and variant SKU.

![Correct Supplier Order ID form](/images/orders-07-fulfillment-correct-order-id-form.webp)

## Step 6: Store-only Magento shipment

When creating a native shipment from a mixed order, AliExpress items are automatically excluded so you only ship your own warehouse items.

1. Open **New Shipment** for the mixed order to ship store items only.

![Store-only New Shipment form](/images/orders-08-store-only-shipment-form.webp)

## Step 7: Customer My Account order view

Customers also see the full breakdown inside their account.

1. **Shipping Method** lists both store shipping and Express Shipping with prices.
2. **Items Ordered** lists every item and total inside the single Magento order.

![Customer My Account order view](/images/orders-09-customer-order-view.webp)

## Step 8: Order Confirmation Email

Confirmation, invoice, and shipment emails all show both shipping methods and amounts.

1. **Shipping Method** displays every carrier and cost.
2. **Items** shows both AliExpress and store products with the combined grand total.

![Order confirmation email](/images/orders-10-order-confirmation-email.webp)

## Step 9: Supplier Payment Reminder Email

When customer payment covers an unpaid supplier order, Magento emails your configured Sales Representative.

1. Lists the Magento order number, AliExpress order ID(s), and a direct **Pay on AliExpress** link.

![Supplier payment reminder email](/images/orders-11-supplier-payment-reminder-email.webp)
