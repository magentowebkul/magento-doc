# Out of Stock Notification for Magento 2

A shopper wants a cup from a matching dinnerware set. The plates are back in stock, but the cup is still sold out. With **Notify Me**, the shopper can choose the cup and receive an email when it becomes available.

## User guide

- **Getting Started** · [Introduction](./docs/introduction.md) · [Feature guide](./docs/features.md) · [Requirements](./docs/requirements.md) · [Installation and upgrades](./docs/installation.md) · [Send your first alert](./docs/activation.md)
- **Admin Setup** · [Menu and permissions](./docs/admin/acl-and-menu.md) · [Signup settings](./docs/admin/signup.md) · [Websites and languages](./docs/admin/websites.md)
- **Email and Delivery** · [SMTP and emails](./docs/admin/email.md) · [Delivery settings](./docs/admin/configuration.md) · [Automatic restock demo](./docs/admin/restock-demo.md)
- **Storefront Guide** · [Customer subscriptions](./docs/frontend/subscriptions.md)
- **Reports and APIs** · [Requests and demand](./docs/admin/requests.md) · [REST and GraphQL](./docs/frontend/api.md)
- **Help and FAQ** · [Frequently asked questions](./docs/help/faq.md) · [Troubleshooting](./docs/help/troubleshooting.md)

## How it works

![The shopper has selected Cup and entered an email address next to Notify Me.](./images/notify-me.png)

*The shopper can select one item or all out-of-stock options.*

The store can [choose who can request alerts](./docs/admin/signup.md#choose-who-can-request-alerts) for each website. Shoppers can request a stock alert without joining the newsletter. [See how newsletter consent works](./docs/frontend/subscriptions.md#newsletter-consent).

[Follow a stock request from signup to delivery](./docs/features.md) to see how to test each feature and interpret the results.

[Configure minimum stock](./docs/admin/configuration.md#configure-minimum-stock-for-automatic-emails) · [Verify all five stock emails](./docs/admin/restock-demo.md#verify-automatic-emails-in-mailpit) · [Check newsletter consent](./docs/frontend/subscriptions.md#verify-newsletter-consent)

## Request an alert while browsing

A shopper comparing headphones can buy size S today, but wants size L. When the store lists each size separately, the shopper can enter an email address on the size L card and select **Notify Me** without leaving the category. A confirmation appears in the upper-right corner of the page. Size M stays untouched.

![Headphones in three sizes with Notify Me on the sold-out M and L cards](./images/listing-category.png)

Stores can also show the form in search results and under **Related Products**. For configurable items, shoppers can choose a sold-out size and color directly on the card.

[Choose where Notify Me appears →](./docs/admin/signup.md#choose-where-notify-me-appears)

[See the mobile search and related product examples →](./docs/frontend/subscriptions.md#sign-up-from-a-product-card)

The store can change the button text and colors, add instructions and ask for an optional name. Staff can check the form and both emails before inviting shoppers to sign up.

[Preview signup emails for a store view →](./docs/admin/signup.md#preview-signup-emails)

## What makes a product ready for a restock alert?

Magento checks availability on the website where the shopper signed up. The product type determines which item needs to be available.

| Product | What triggers the alert |
| --- | --- |
| Simple product | The product becomes available on the shopper’s website. |
| Configurable product | The selected variation returns, such as a shoe in size 10. |
| Grouped product | The selected item becomes available, even if the other items are still sold out. |
| Bundle | Each required option has an available choice in the quantity the bundle needs. Optional items can remain sold out. |

For example, a desktop bundle includes one monitor, two keyboards and an optional mouse. If only one keyboard is available, the request stays pending. When a second keyboard arrives, the bundle qualifies for an alert even if the mouse is still sold out.

## Choose how each website sends alerts

In Magento Admin, go to **Stores > Configuration > Webkul > Out Of Stock Notification**. Choose the website under **Scope** and enable the module to show **Notify Me** on eligible product pages.

![Enable Module on Frontend set to Yes](./images/enable.png)

Each website can use its own sender name, email address and delivery method. **Auto** queues requests for scheduled delivery. **Manual** keeps requests pending until an administrator sends them.

![Website settings for automatic alerts and the sender address](./images/settings.png)

If two websites share inventory, one restock can trigger alerts on both. With separate inventories, each website checks its own stock.

## Schedule alerts and pause a product

By default, Magento checks for eligible restock emails every 15 minutes on a UTC schedule. Each website can choose its own interval and time zone. You can pause one product or variant while the warehouse inspects a shipment. Remove its ID to resume delivery.

Each variant has its own recipient limit. If three shoppers want size M and the limit is two, the first two receive alerts in the first batch. The third waits for the next eligible batch. Size L has its own queue.

[See how five shoppers receive alerts in two batches →](./docs/admin/restock-demo.md#limit-recipients-by-variant)

[Follow the illustrated pause and resume demo →](./docs/admin/restock-demo.md)

## Wait until enough stock is available

If two of three units are reserved, only one remains available to buy. Set **Minimum Salable Quantity** to **2** to hold restock emails until at least two units are available. The setting controls alerts and leaves checkout rules unchanged.

[See how reservations affect restock emails →](./docs/admin/restock-demo.md#minimum-salable-quantity)

## Warn subscribers when stock runs low

A shopper who received a restock email can also receive a low-stock warning. For example, if an order reserves three of eight available units, five remain. With the threshold set to **5**, that order qualifies for a warning.

![Low-stock warnings enabled for subscribers at five units](./images/lowstock.png)

To check which email went out, open **Out Of Stock Notification > See All Requests**. A **Notified** status means the store sent the restock alert. The **Last Low Stock Email Sent** column separately records the most recent low-stock warning.

![Admin requests showing notification status and the Last Low Stock Email Sent column](./images/requests.png)

[Configure restock and low-stock emails →](./docs/admin/configuration.md)

## Plan a restock

If shoppers are waiting for different sizes, [compare demand by website and variant](./docs/admin/requests.md#compare-demand-by-website-and-variant). Use **Pending** to see who is still waiting. On the product edit page, compare recent signups with the full history to see whether demand is growing.

## Track requests and investigate skipped emails

Use **See All Requests** to filter by product, customer, status or date range. Export selected rows to CSV or send eligible alerts manually. The summary explains which requests Magento skipped and why.

[Review request statuses, filters and permissions →](./docs/admin/requests.md#find-and-export-requests)

## Recover a failed restock email

Two requests can both say **Pending** even when only one is safe to retry. Expand **Delivery History** in the Status column to see which message failed before submission and which might already have reached the mail server.

[Follow two requests through a retry and check the inbox →](./docs/admin/restock-demo.md#retry-failed-restocks)

## Manage subscriptions

Customers can request a stock alert from an app and cancel it later in My Account. [Connect your app to the REST API](./docs/frontend/api.md#manage-alerts-with-rest) to create, list and cancel alerts for the signed-in customer.

Guests can cancel a pending alert from the registration email within 30 days. Opening the link shows a confirmation page. Signed-in shoppers can see request dates and recent cancellations under **My Account > My Out Of Stock Subscriptions**.

[Cancel an alert by email →](./docs/frontend/subscriptions.md#cancel-by-email)

[Review subscription history →](./docs/frontend/subscriptions.md#review-subscription-history)

[Manage subscriptions with GraphQL →](./docs/frontend/api.md#graphql-access)
