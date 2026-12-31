# Frequently asked questions

## Do all sellers share the administrator’s AliExpress account?

The website administrator provides the app credentials. Each seller authorizes their own buyer account in **AliExpress Import Settings**. That connection is used for the seller’s imports and supplier orders on the website.

## Can I import without installing Chrome?

Yes. In **Import AliExpress Product**, paste an AliExpress listing URL or numeric ID, fetch the preview, and submit the variants you need. Chrome adds selection from product and search pages.

## How can I review a listing before customers see it?

Choose **Disabled** in the product preview. After the job finishes, use its Magento product ID to check the catalog entry and follow your marketplace’s approval process before enabling it.

## Does a queued supplier order mean the supplier has been paid?

No. Automatic placement creates an unpaid supplier order. Open the linked order in AliExpress to complete the payment. Check the Magento invoice before confirming payment for the item in Magento.

## How do I ship a mixed order?

Use **AliExpress Fulfillment** for the seller’s supplier items and the regular store shipment workflow for store items. Both belong to the same Magento order.

## What happens if a supplier charged more freight than the customer accepted?

The order view can flag a new supplier quote or a quantity change. Compare the checkout freight with the charge in AliExpress before paying the supplier. The saved Magento order keeps the amount the customer accepted.

## Can I import the same AliExpress listing again?

Yes. Fetch a fresh preview under the same seller and website. Review the variants and prices before submitting. The importer uses the existing supplier mappings to update matching products. Check the resulting Magento IDs in **Import Results**.

## Can a customer use an online payment method for a mixed cart?

Checkout creates one Magento order. The payment methods offered depend on the store’s payment configuration and the customer’s order. Queuing an unpaid supplier order runs separately from the customer’s payment.

## Does the extension need my Magento Admin password?

No. Use your public HTTPS storefront and approve a short pairing code from your seller account. You can remove the browser under **Connected Extensions**.

## Which email should the customer receive?

Magento sends its configured order confirmation. For a mixed order, compare the shipping methods in the email with **My Orders → View Order**. [See a captured example](../orders/confirmation.md).
