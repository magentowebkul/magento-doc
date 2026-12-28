# Troubleshooting

Start with the website, selected SKU and request ID. Work through the steps for the first point where the shopper’s experience differs from what you expected.

## The form is missing

1. Open the product directly in a private window and select the unavailable size. Check that the product is visible on this website.
2. If the product page itself is missing, review Magento’s **Display Out of Stock Products** setting and the product’s website assignment and visibility.
3. Under **Stores > Configuration > Webkul > Out Of Stock Notification**, select the same website. Verify **Enable Module on Frontend** and the switch for the location you are testing. Category, search and related product cards have separate switches.
4. Compare a guest session with an eligible signed-in account. If only one can subscribe, check [signup restrictions](../admin/signup.md#choose-who-can-request-alerts).
5. Save changes, refresh invalidated caches and reopen the page. If the form appears on the product page only, [check each card location](../admin/signup.md#check-each-location).

## The request is missing from the grid

Open **See All Requests**, click **Clear all** and search by the address entered on the form. A signed-in shopper may have typed a different address. Add the product and status filters one at a time.

For date ranges, display both timestamp columns. Use **Request Created At** for a signup and **Last Low Stock Email Sent** for a warning. An older request may have no recorded creation time. An address that never received a warning has no warning time to match. Check the Magento time zone before narrowing the range.

[See the filters and export procedure](../admin/requests.md#find-and-export-requests)

## The request exists but the confirmation is missing

Check the customer confirmation and store notification switches separately. If the store received its message, confirm the shopper’s address and check the recipient’s spam folder. If neither arrived, check the website sender and [SMTP connection](../admin/email.md#connect-magento-to-the-mail-server). A preview only checks the template. Submit a fresh test request to check delivery.

## Stock was added but the request is pending

| Check | What to do next |
| --- | --- |
| Product | Compare the selected child ID with the SKU that received stock. Adding stock to another size leaves this request pending. |
| Quantity | Compare salable quantity after reservations with the website minimum and minimum purchase quantity. For example, three units on hand with two reserved leave only one available against a minimum of two. |
| Method | For **Manual**, select the test row and review the result of **Send Notification**. For **Auto**, check the website schedule, time zone and paused IDs. |
| Queue | If another customer received an email, check the per-variant limit. Wait for the next scheduled minute with stock still available. |
| Cron | Ask the operator to verify successful runs of `wk_oosn_restock` in `cron_schedule`. Compare the last run with the time the item became eligible. |

[Reproduce the stock and timing checks on staging](../admin/restock-demo.md)

## A send was skipped or failed

Read [delivery history](../admin/configuration.md#read-delivery-history) before trying again. If stock fell below the minimum, wait until the item qualifies. For a permanent failure, correct the cause and select only the affected rows under **Actions > Retry Failed Restocks**.

For **Unconfirmed, verify before retry**, ask the operator to check the mail server’s acceptance records. A warning appears in **System Messages** after 15 minutes. Keep the request on hold until the outcome is known to avoid a duplicate email.

## A staff member cannot send or delete

Have an administrator [check the role permissions](../admin/acl-and-menu.md). Viewing the request list alone does not grant permission to send or delete. After a role change, sign out and back in, then repeat the action on one test request.

## A cancellation link does not work

Use the most recent registration email for that request on its original website. Check that the request is pending and within 30 days of signup. If signed in, use the matching account. A request being sent or held for review may be unavailable for cancellation. [Review the shopper’s history](../frontend/subscriptions.md#review-subscription-history) before asking them to sign up again.

## Contact support

Include the Magento and extension versions, website code, store view, SKU, request ID, time zone, event time and the exact result shown in Admin. For a delivery issue, add the last cron run and a redacted mail log entry. Remove customer addresses, passwords, tokens and cancellation URLs from screenshots before [opening a support ticket](https://webkul.uvdesk.com/).
