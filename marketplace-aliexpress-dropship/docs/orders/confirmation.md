# Order history and confirmation email

## Immediately after checkout

After a successful checkout, Magento displays one order number. On a mixed order, the success page can show both the store method and **MP Express Delivery**. The amounts are the shipping charges the customer accepted.

<GuideScreenshot file="confirmation" :width="1120" alt="Order confirmation with a single order number and the two shipping methods" steps="Magento order number|Accepted delivery methods and amounts" />

## In the customer account

Sign in as the customer and open **My Account → My Orders → View Order**. In **Order Information**, check **Shipping Method**. For the example order, the store charged 7.00 and supplier delivery cost 5.00. Both belong to the same Magento order.

<GuideScreenshot file="customer-shipping" :width="1120" alt="Customer order showing Flat Rate at 7.00 and MP Express Delivery at 5.00" steps="Shipping methods for this order" />

## In the email

Open the Magento order confirmation for that order number and find **Shipping Method**. The shipping description includes both methods on this mixed order. Use the order number to discuss delivery with the merchant.

<GuideScreenshot file="confirmation-email" :width="1120" alt="Magento order confirmation email with the shipping methods for the mixed order" steps="Shipping methods for the mixed order|Items in the same order" />

The seller tracks unpaid supplier items in **AliExpress Orders**. Open the order and use the payment and shipment actions described in [supplier fulfillment](./fulfillment.md). The Marketplace module does not send a dedicated supplier-payment reminder email.
