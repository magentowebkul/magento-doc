# Feature guide

A shopper wants a large flask. Medium is available today, but sending an alert for medium would waste their time. Follow the request from the large flask’s product page to the stockroom and back to the shopper’s inbox.

For a first test, use a staging store, a test inbox and one unavailable size. Keep a second size available. Record the website code and the two product IDs so you can check which item triggered each message.

The numbers match the original release entries for stock alerts. For step-by-step setup, start with [your first alert](./activation.md). For help with a specific request, see [troubleshooting](./help/troubleshooting.md).

## 01 Choose a sender for each website

Open **Stores > Configuration > Webkul > Out Of Stock Notification** and select the website under **Scope**. Under **General Settings**, set **Admin Name**, **Admin Email-id** and the delivery mode. Use an address that shoppers will recognize when they receive the alert.

If two websites share a catalog, check the sender on each one. Clear **Use Default** only for settings that should differ. Start with **Manual** if staff need to review the first delivery.

## 02 Check the signup from a shopper’s view

Enable the frontend module and open the unavailable product in a private window. If the product is missing from the category, check **Display Out of Stock Products** in Magento’s inventory settings. Then enter a test address and choose **Notify Me**.

Look for a confirmation in the upper-right corner. Check **See All Requests** for a pending row. A registration email confirms that Magento saved the request. The shopper still needs a separate message when the item returns.

![A successful signup appears above the size M product page](../images/signup-toast.png)

## 03 Warn shoppers when stock runs low

A shopper who received a restock email may still be deciding whether to buy. Set a low-stock threshold and choose the recipients in [Admin settings](./admin/configuration.md#set-a-low-stock-warning). Reduce the quantity to a positive amount within the warning range.

Check **Last Low Stock Email Sent** in the request grid. If it stays empty, ask the operator to check the low-stock queue consumer. The scheduled restock job handles a different type of email.

## 04 Let customers manage their requests

Sign in with the account that requested the alert and open **My Out Of Stock Subscriptions**. Choose **Delete** on a pending request. Check the product before confirming. A second customer on the same website should see only their own requests.

![A shopper checks the product before confirming deletion](../images/account-confirm.png)

For a custom storefront, use the [GraphQL access table](./frontend/api.md#graphql-access) to choose the appropriate operation for guests, customers and authorized staff.

## 05 Match the product the shopper selected

A grouped dinner set can contain a cup that is unavailable while plates remain in stock. Choose the cup, submit the form and check the saved product in Admin. Restocking the plates should leave the cup request pending.

Repeat this check for an unavailable bundle selection and a configurable size. Use the product ID of the selected item when checking inventory on each website.

## 06 Find the right requests before taking action

Open **Out Of Stock Notification > See All Requests**. Clear old filters first. Search by customer email and narrow the range under **Request Created At**. Use **Last Low Stock Email Sent** only when investigating a warning that has already gone out.

![The two date ranges and the remaining request filters in Magento Admin](../images/demo-filters.png)

Select the matching rows and check the exported CSV against the grid. Give staff only the actions they need. Verify that a staff member without delivery or deletion permission cannot change the selected requests.

## 07 Preserve existing requests during an upgrade

Before updating a populated store, back up the database and record a pending request’s ID, website, product and status. Run the upgrade on a staging copy. Compare those fields afterward, then run the upgrade again to check that it leaves a single request.

On a clean installation, submit a first request and open both Admin grids. This catches missing tables or columns that an older installation might already have.

## 08 Confirm a manual delivery

In **Manual** mode, make the selected item available and choose **Actions > Send Notification** for one pending row. Check the result message and the inbox. A successful send changes the row to **Notified**.

If Magento skips the request, read the reason before repeating the action. Check the exact variant, its available stock and the delivery history. Repeating a successful action should leave the inbox at one restock message.

## 09 Recognize a second sellout

After a restock alert, the last unit may sell before the shopper opens the email. Enable the follow-up message and take the item out of stock again. After delivery, **Sold out again** identifies this sequence in the customer account, Admin grid and export.

A pending request has a different history. That shopper is still waiting for the first restock message.

## 10 Keep signups separate by website and size

Submit the same email twice for the same unavailable size on one website. Check for a single active request. Then choose another unavailable size or open a second website that carries the item. Each choice has its own availability and request history.

A malformed address should produce a validation message. Correct the address and confirm the saved row belongs to the intended website.

## 11 Prevent duplicate mail after repeated saves

Save a restocked product twice, then let the delivery job run twice. Compare the inbox with the request history. One request should produce one restock email even when several inventory updates reach Magento close together.

Count signup confirmations and low-stock warnings separately. They answer different questions and can appear in the same inbox.

## 15 Schedule delivery and pause a product

Use automatic delivery when a team receives stock outside customer service hours. Choose a website schedule and pause the product ID while staff inspect a shipment. A pending request should stay open during the pause.

Remove the ID after inspection. The next eligible batch checks the product again. Follow the [scheduled restock demo](./admin/restock-demo.md) to compare the queue, request and inbox.

## 16 Reach the oldest requests first

Set **Recipients per Variant** to two. With three people waiting for large and two for medium, an eligible batch can contact the first two people for each size. The third large request waits for the next eligible batch.

This gives each size its own allowance. Check request dates within the same website and variant when someone asks why another shopper received an alert first.

[Compare two shoppers’ inboxes across 48 requests](./admin/restock-demo.md#how-many-emails-can-one-shopper-receive). Each variant has its own limit, so one shopper can receive several emails in the same minute.

## 17 Account for reservations

Set **Minimum Salable Quantity** to two. If three units are on hand and two are reserved, only one is available to sell. Magento should hold the request. Release the reservation and check the next eligible delivery.

The threshold determines whether delivery can begin. The recipient limit determines how many people can hear about it. A stock email does not reserve an item for the recipient.

[Set the alert threshold](./admin/configuration.md#configure-minimum-stock-for-automatic-emails) and [check the minimum purchase quantity](./admin/restock-demo.md#check-the-product-minimum-purchase-quantity) before testing delivery.

## 18 Recover from delivery problems

Open the delivery history before retrying. For a temporary failure, wait until the next retry time. For a permanent failure, correct the cause, select the affected requests and choose **Retry Failed Restocks**.

An **Unconfirmed** result means Magento cannot tell whether the mail server accepted the message. Check the server logs before releasing the hold. See [delivery outcomes](./admin/configuration.md#read-delivery-history) for the next action in each case.

## 19 Cancel without an account

A guest can open the cancellation link in the signup email, review the product and confirm the cancellation. Opening the review page alone leaves the request active. Check that the cancelled item receives no restock email.

Signed-in shoppers can review dated cancellations in their account. A new signup for the same product gets a new request ID, so the earlier cancellation remains understandable.

![Recent cancellations after the shopper removed the flask alert](../images/rest-cancelled.png)

## 20 Offer signup while browsing

Enable **Show Signup on Category Cards** for one website. Compare an available product with an unavailable one in the same category. The shopper should be able to request the missing item without leaving the list.

Search results and related products have their own switches. Enable each location separately and verify the product recorded in Admin matches the card the shopper used.

## 21 Keep size and color choices together

For a shirt with several colors, select a color and then a missing size. Change the color before submitting. Check that the form offers a valid combination for the new color and that the saved ID matches the final choice.

Try a second configurable product with size listed first. The shopper should still be able to select the intended variant when the attribute order changes.

## 22 Preview the form and test the emails

Use a CMS block for store-specific instructions. Set the button text and colors, then review any optional name fields on a phone. Keep the message short enough for shoppers to see the email field and action together.

Under **Preview Signup**, choose the store and enter the variant SKU. Review the product and templates before sending samples to the QA inbox. See [preview steps](./admin/signup.md#preview-signup-emails).

![Admin preview of the default form and test email for size M](../images/preview-new.png)

## 23 Separate stock alerts from marketing

Use **Signup Audience** to exclude a product, a single variant or a customer group. Test with a guest and a signed-in customer. Where reCAPTCHA is required, configure the storefront keys before enabling the rule.

Submit an eligible request with the newsletter box clear. The stock request should succeed without a new newsletter subscription. Use a different test address to check an explicit marketing opt-in.

## 24 Decide which variant to replenish

Open **Variant Demand** and filter by variant ID and website. For size L, website **base** has four signups. Two shoppers are waiting, one received an alert and one cancelled. Three of the four signed up in the last 30 days.

![Five size L signups across two websites](../images/demand-grid.png)

Filter **Requested At** to December 23. Only one row matches on **base**, but the totals still describe the full history for that website and size. Count those totals once. Adding them across rows would inflate demand.

![One matching signup with two pending requests and four total signups](../images/demand-one.png)

Under **Catalog > Products**, edit the large flask and expand **Stock notification demand**. Compare the two websites before deciding where to send the next shipment.

![The product editor compares pending requests and recent demand by website](../images/demand-product.png)

## 25 Connect another storefront

A signed-in customer can create, list and cancel requests through REST. Create a request with the product ID, list the customer’s requests and use the returned request ID to cancel. Refresh the account page to check the result.

![The pending size M flask request created through REST](../images/rest-account.png)

Follow the [REST examples](./frontend/api.md#manage-alerts-with-rest) with the correct store code. When deploying a custom theme, check its form, validation messages and cancellation controls in a browser as well. An API response alone cannot verify the theme.
