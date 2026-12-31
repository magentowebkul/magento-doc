# Fulfill a supplier item

As a seller, open **Seller account → AliExpress Dropship → AliExpress Orders**. Search by Magento order number, AliExpress order ID, or SKU.

<GuideScreenshot file="seller-orders" :width="1120" alt="Seller AliExpress Orders search and matching order with the View Order action" steps="Search orders|Open the order" />

Choose **View Order** and find **AliExpress Fulfillment**. This item is ready for manual supplier placement.

<GuideScreenshot file="seller-fulfillment" :width="1120" alt="Seller fulfillment card before the supplier order is placed" steps="Place the unpaid supplier order" />

As an administrator, open **Sales → Orders**, view the order, and find **Seller AliExpress Fulfillment**. Match the product, seller, variant, and quantity before taking action.

<GuideScreenshot file="admin-fulfillment" :width="1120" alt="Supplier fulfillment table showing the seller ID and shipment status for the order item" steps="Seller AliExpress Fulfillment|Seller ID for this item|Supplier fulfillment status" />

## Place or link the supplier order

When automatic placement is enabled, **Queued** means a worker will attempt to create an unpaid supplier order. Reload the order and look for the **AliExpress Order ID**. For manual placement, use **Place Order on AliExpress** on the correct item. If that item was already ordered in the seller’s buyer account, use **Link Supplier Order** and enter the matching ID.

If a row points to the wrong order, open **Correct Supplier Order ID**, enter the verified supplier ID, and save. Open **View AliExpress Order** to check the replacement.

<GuideScreenshot file="correct-order" :width="1120" alt="Supplier order ID correction field and Save button in the seller order" steps="Enter and save the correct supplier order ID" />

## Check the invoice and pay the supplier

The customer pays your marketplace and the seller pays AliExpress. If you see **Create and pay the Magento invoice first**, check whether a paid invoice covers the item quantity. The supplier order can exist while it is waiting for that invoice.

<GuideScreenshot file="invoice-gate" :width="1120" alt="Linked supplier item with a message requiring a paid Magento invoice" steps="Paid Magento invoice required" />

When **Pay on AliExpress** is available, check the variant, delivery address, quantity, and freight in the seller’s buyer account. Compare any freight increase with the accepted checkout amount. After completing the supplier payment, select **Confirm Supplier Payment** in Magento.

<GuideScreenshot file="confirm-payment" :width="1120" alt="Supplier payment link and Confirm Supplier Payment action after invoicing" steps="Confirm payment made to the supplier" />

## Create the shipment and check tracking

1. Use **Refresh AliExpress Status** to retrieve the provider status. An enabled webhook can also update a linked order.
2. Once supplier payment is confirmed and tracking is available, choose **Create AliExpress Shipment**. Open the resulting Magento shipment and check the carrier, tracking number, and shipped quantity.

   <GuideScreenshot file="create-shipment" :width="1120" alt="Create AliExpress Shipment action after supplier payment confirmation" steps="Create the supplier shipment" />

3. For local items on the same Magento order, open **Sales → Orders**, select the order, and choose **Ship**. Only the store-fulfilled quantity belongs in this shipment. Check the remaining item and quantity before submitting.

   <GuideScreenshot file="store-shipment" :width="1120" alt="Magento shipment item table showing the store item and quantity to ship" steps="Store item and remaining quantity" />

::: warning
If placement shows **Needs verification**, ask the administrator to check the displayed reference in the correct AliExpress buyer account. Link the existing order if found. Only use **Verified no order exists · allow retry** after confirming that AliExpress created no order. This avoids purchasing the same item twice.
:::
