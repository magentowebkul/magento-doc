# FAQ

### Do online payment methods work on mixed carts?
Yes. Mixed carts (store + AliExpress items) create **one Magento order**, so all enabled online and offline payment methods work normally.

### Do order emails show both shipping methods?
Yes. The order, invoice, and shipment emails (plus Admin and My Account) show every shipping group and its price (for example, `Free Shipping - Free ($0.00) + Express Shipping - Express Delivery ($1.99)`).

### Can I re-import an existing AliExpress product?
Yes. Both Admin and the Chrome extension mark mapped listings as **Import again** and finish with status **Updated**.

### Does the Chrome extension store my Magento Admin password?
No. It pairs with a short code approved in Admin and uses key-bound tokens (`ES256` DPoP). You can revoke any browser anytime under **Connected Extensions**.

### Where do I pay for AliExpress orders?
Once customer payment is recorded in Magento, click **Pay on AliExpress** inside **AliExpress Fulfillment** on the order (or use the link in the supplier payment reminder email).

### How do I ship store items from a mixed order?
Use Magento's normal **Ship** button on the order toolbar. AliExpress items are excluded automatically and shipped through **Create AliExpress Shipment**.
