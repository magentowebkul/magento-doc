# Troubleshooting

| What you see | What to check |
| --- | --- |
| Seller import links are missing | Sign in as an approved seller on the enabled website. Ask the administrator to check the configuration scope and seller group permissions. |
| Buyer authorization returns to a disconnected account | Check that the website’s App Key and App Secret belong to the app with the displayed callback URL. Restart **Connect Buyer Account** in the same seller session and complete the new request. |
| Chrome pairing expires | Start a new connection in Chrome. Enter the new code in **Connected Extensions** while signed in to the intended seller account and website. |
| The import preview has no usable variant | Confirm the listing ID, selected destination, and supplier stock. Refresh the preview after changes. |
| The import stays queued | Give the administrator the job ID. Check that the queue runner services `mpaliexpress.import.job`. Refresh **Import Results** after processing. |
| Import succeeds but the item is missing from the storefront | Check product status, seller product approval, website assignment, and salable quantity for the selected variant. |
| Price or stock does not update on schedule | Check both website **Sync Stock & Price via Cron** and seller **Product Syncing**. Confirm Magento cron is running. The website batch size limits each hourly run. |
| Checkout cannot offer delivery | Check the address, quantity, and supplier availability. Retry a temporary freight outage before changing the listing. |
| A supplier order remains queued | The server operator should check Magento cron and the `mpaliexpress.fulfillment.place` consumer. Reload the order and inspect its placement state before attempting manual fulfillment. |
| Shipment or payment confirmation is unavailable | Check the linked supplier order, the Magento invoice’s paid quantity, supplier payment, and shipment tracking. Use **Refresh AliExpress Status** to check the supplier state. |

When contacting support, include the module version, action, job or order reference, and displayed message. Conceal credentials and customer details in screenshots. [Open a Webkul support ticket](https://webkul.uvdesk.com/en/customer/create-ticket/).

## The customer received an order but cannot find the email

Use the order number to check **My Account → My Orders → View Order**. If the order exists, the store operator can check Magento’s order confirmation email settings and mail delivery. The supplier-order queue processes placement independently.

## Chrome imports a different number of products than expected

Check the count on **Bulk Import** and the count on **Import selected**. Open each listing in **Review** and check which variants are selected. In **Imports**, check each row in the batch separately. A failed row can need a fresh preview while other listings have already imported.
