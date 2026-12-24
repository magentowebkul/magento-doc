# Troubleshooting

Quick fixes for the most common issues:

| Problem | Fix |
|---|---|
| Product stays queued after importing | Start or restart the consumer: `php bin/magento queue:consumers:start wk.ae.dropship.import`. |
| `AliExpress` buyer connection expired | Go to **Configuration → Connection** and click **Reconnect**. |
| Extension pairing code expired or not found | Start a new pairing in the Chrome extension and enter the fresh code under **Connected Extensions**. |
| Item cannot ship to customer address | The destination country does not match the product's supported AliExpress shipping destination. Choose another address or remove the item. |
| Shipping rates changed at checkout | Re-confirm the shipping method so checkout refreshes the live AliExpress quote. |
| Order status not updating automatically | Verify **Enable Order Status Webhook** is **Yes** and your callback URL is verified with **Order Information** checked in AliExpress. Or click **Refresh AliExpress Status** on the order. |
