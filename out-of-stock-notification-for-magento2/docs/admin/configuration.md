---
title: Admin settings
description: Configure website senders, choose automatic or manual delivery, and set a low-stock threshold in Magento Admin.
---

# Admin settings

Start with [SMTP and email templates](./email.md) or [send your first alert](../activation.md).

## Set up restock emails

Use **Default Config** for settings that all websites share. If a second website uses its own store name or customer service address, override just those fields at website scope.

1. Go to **Stores > Configuration > Webkul > Out Of Stock Notification**.
2. Choose a website under **Scope**. Clear **Use Default** for each setting you want to change.
3. Set **Enable Module on Frontend** to **Yes**.
4. Under **General Settings**, choose **Auto** or **Manual**. Enter the sender’s address in **Admin Email-id** and the sender’s name in **Admin Name**.
5. Click **Save Config**.

![Enable Module on Frontend set to Yes](../../images/enable.png)

With **Enable Module on Frontend** set to **Yes**, Webkul handles stock alerts for this website. Magento keeps existing native stock subscriptions pending. Review them before switching to **No**, when Magento resumes processing those subscriptions. The setting does not migrate subscriptions or change price alerts.

## Choose where Notify Me appears

<span id="if-a-signup-form-is-missing"></span>

<span id="check-each-location"></span>

Enable the product page first. Category, search and related product cards have independent switches. [Compare all four locations](./signup.md#choose-where-notify-me-appears).

## Choose who can request alerts

<span id="check-newsletter-consent"></span>

Use website rules to exclude a customer group or a discontinued variant. [Set the signup audience](./signup.md#choose-who-can-request-alerts) and check the guest experience.

## Customize the signup form

[Add CMS instructions, choose button colors and enable optional names](./signup.md#customize-the-signup-form).

## Preview signup emails

<span id="save-two-test-emails-locally"></span>

[Review a child SKU and save two sample messages](./signup.md#preview-signup-emails) before testing SMTP delivery.

## Configure minimum stock for automatic emails

Go to **Stores > Configuration > Webkul > Out Of Stock Notification**. Under **Scope**, select the website that owns the stock requests. Clear **Use Default** beside the values you want to change. In **General Settings**, set **Select Notification Method** to **Auto** and check both sender fields.

Expand **Automatic Restock Batches**. For a quick test on a staging website, use the values below.

![Automatic Restock Batches configured with a minimum of two and one recipient per minute](../../images/auto-restock.png)

| Field | Test value | What it controls |
| --- | --- | --- |
| Interval in Minutes | 1 | Check for eligible requests every minute. The default is 15. |
| Restock Time Zone | Asia/Kolkata | Schedule batches according to the website’s local clock. |
| Paused Product and Variant IDs | Empty | Allow the test variant to participate in each batch. |
| Recipients per Variant | 1 | Contact the oldest waiting shopper first. |
| Child SKU Limits | Empty | Use the website limit for every size. |
| Minimum Salable Quantity | 2 | Hold the restock email while fewer than two units are available to buy. |

Click **Save Config**. Reopen the same website scope and confirm that **Minimum Salable Quantity** still shows **2**. For a configurable product, check the selected child SKU. Three units on hand with two reserved leave only one available to sell.

On MSI websites this minimum applies to automatic and manual restock delivery. The default of zero still requires enough stock for a valid purchase. Enter a non-negative number with up to four decimal places. Backorder capacity does not count.

### Set a separate low-stock warning

Under **Low Stock Notification Settings**, set **Enable Low Stock Notification** to **Yes**, **Low Stock Quantity** to **1** and **Select Receivers** to **Subscribers**. Save the settings. This warning is triggered by an order that leaves a positive quantity at or below the threshold. Simply editing the quantity in Admin does not test this email.

![The low-stock warning is enabled for subscribers at one remaining unit](../../images/auto-lowstock.png)

Under **Out of stock notification Email Settings**, enable the two new-request messages and check the templates. This lets you verify the shopper’s confirmation and the store’s notification separately.

![New-request email switches and the selected templates in Magento](../../images/auto-emailsettings.png)

[Check every email in the automatic delivery walkthrough](./restock-demo.md#verify-automatic-emails-in-mailpit).

## Choose automatic or manual delivery

Choose **Auto** to queue eligible alerts for scheduled delivery. Under **Automatic Restock Batches**, set the interval, time zone and any paused IDs for the website. Set **Recipients per Variant** for the website and use **Child SKU Limits** for exceptions. [See the two-batch example](./restock-demo.md#limit-recipients-by-variant). Choose **Manual** if staff need to check a shipment before emailing subscribers.

![General Settings with Auto delivery, stock@example.com and North Street Store as the sender.](../../images/settings.png)

*Example of automatic delivery for one website.*

On websites using Magento Multi-Source Inventory (MSI), **Minimum Salable Quantity** applies to both automatic and manual restock alerts. Set it under **Automatic Restock Batches**. [Follow the reservation demo](./restock-demo.md#minimum-salable-quantity).

For manual delivery, open **Out Of Stock Notification > See All Requests**. Select the requests for the restocked product and choose **Actions > Send Notification**.

## Review manual sends

While the website used **Manual**, we restocked the size L headphones and ran cron. The request stayed pending. We selected only that shopper’s row in **See All Requests** and chose **Send Notification**.

![One pending request selected for a manual send](../../images/manual-select.png)

Magento reported one sent, zero skipped and zero failed. Mailpit received one restock email for the selected address. The other pending shoppers did not receive an email.

![Magento reports the successful manual delivery above the grid](../../images/manual-success.png)

The summary counts sent, skipped and failed requests. Check the reason before trying again.

- **Already notified** means the request has already advanced beyond Pending. A repeat send skips it.
- **Out of stock** can also mean the item falls below the website’s alert minimum. Check the selected variant’s salable quantity, reservations and minimum purchase quantity before retrying.
- **Blocked to avoid duplicates** means another attempt may be in progress or its outcome is uncertain. Check the mail server’s acceptance records before retrying.

![The Admin summary counts one skipped request because another attempt may already have sent the alert](../../images/blocked-send.png)

## Read delivery history

Open **Out Of Stock Notification > See All Requests**. In the **Status** column, expand **Delivery History** for a request with recorded attempts. Each entry shows the alert type, attempt number, UTC time and outcome. The newest attempt for each alert type appears first.

| Outcome | What to do |
| --- | --- |
| Transient failure | Wait until the displayed UTC time. The first two delays are at least 60 and 120 seconds. Automatic delivery waits for an eligible batch. In manual mode, use **Send Notification** after the delay. |
| Permanent failure or Retries exhausted | Correct the cause, such as an invalid template. Select the affected restock requests and choose **Actions > Retry Failed Restocks**. This preserves the history and does not reset the automatic retry limit. |
| Unconfirmed, verify before retry | Ask the site operator to check whether the mail server accepted the message. After 15 minutes, a warning appears in **System Messages**. The request stays on hold until the operator reconciles the attempt. |
| Confirmed unsent | Normal delivery can resume when the request is eligible. |
| Sent | The mail server accepted the message. If the customer cannot find it, check the recipient address and mail logs. |

**Retry Failed Restocks** requires **Send Notifications** permission. Staff without permission return to the grid with an error message. Stock checks still apply. Sold-out-again alerts wait for another eligible inventory event.

[See a retry with two pending requests](./restock-demo.md#retry-failed-restocks)

![A second manual send skips a request that has already been notified](../../images/repeat-send.png)

## Choose which messages to send

Under **Out of stock notification Email Settings**, choose who hears about a new request.

- **Receive Email on new request** sends a message to the store when a shopper subscribes.
- **Notify customer about new request** confirms that the store received the signup. The product may still be sold out.
- **Select Product Instock Notification Template** controls the email shoppers receive when the product returns.

### Include a guest cancellation link

Enable **Notify customer about new request** and check **Select Customer Notification Template**. The default registration email includes a link for each newly registered variant. Custom registration templates should use `{{var unsubscribeUrl}}` for the link and `{{var variantId}}` to identify the variant. Existing requests do not receive links retroactively.

Treat the link as private. Redact its token in access logs. When upgrading, run `bin/magento setup:upgrade` before using the new history tables. Include the cancellation archive, `wk_oosn_cancel`, in customer data erasure procedures. The 50-entry limit in My Account controls what shoppers see. Older entries remain in the archive until erased.

## Set a low-stock warning

Under **Low Stock Notification Settings**, enable alerts, enter **Low Stock Quantity**, choose the recipients and select an email template. Click **Save Config**.

![Low Stock Notification Settings with alerts enabled, quantity set to 5 and Subscribers selected.](../../images/lowstock.png)

*With these settings, an order that leaves 1 to 5 units available can trigger a subscriber warning.*

### Who receives the warning?

- **Subscribers** includes guests and registered customers who requested the product on the order’s website. A previous restock email leaves them eligible for a low-stock warning.
- **ALL Customers** also includes registered customers on that website, even if they never requested the product.

Magento queues low-stock emails after checkout. Each address receives one warning per product in a batch. In **See All Requests**, the **Last Low Stock Email Sent** column records the latest successful warning. The restock status stays unchanged.

![Admin requests showing notification status and the Last Low Stock Email Sent column](../../images/requests.png)

## Find and export requests

[Filter the request grid and download selected rows](./requests.md#find-and-export-requests). Use **Request Created At** for signup dates and **Last Low Stock Email Sent** for warnings.

## Compare demand by website and variant

<span id="check-demand-while-editing-a-product"></span>

<span id="filter-and-export-requests"></span>

[Read the demand report and product panel](./requests.md#compare-demand-by-website-and-variant) before planning a shipment.

## Give staff the right access

[Choose permissions for reporting, support and fulfillment roles](./acl-and-menu.md).

Under **System > Permissions > User Roles**, open the role’s resources. Grant **See All Requests** for grid access. Add **Export Requests**, **Send Notifications** or **Delete Requests** only for the tasks that person handles. Sending or deleting without permission returns staff to the grid with a message and leaves requests unchanged.

To cancel a request, select the row and choose **Actions > Delete Request**. This also removes its pending automatic dispatch. To hold delivery temporarily, pause the product instead.

## Store languages

[Configure a second website and check the supported locales](./websites.md). Website settings control the sender and delivery mode. Store view settings control the language.

## If an email is missing

1. **Check the request.** Confirm the product, email address and website. For a configurable product, check the exact size or color the shopper selected.
2. **Check availability.** Look at the quantity available to sell after reservations. For a bundle, check every required option and its quantity.
3. **Check delivery.** Review [Delivery History](#read-delivery-history). Confirm the website’s sender details and notification method. For a low-stock warning, check the recipient setting and confirm that the message queue is running.

4. **Check the schedule.** Verify the website’s time zone, pause list and Magento cron history. If earlier requests used the variant’s limit, later ones remain pending until another eligible batch. Manual mode suspends automatic delivery. A deleted request cannot resume.
5. **Check signup settings.** Confirm the website sender and the General Contact name and email under Store Email Addresses. Saving a change to **Enable Module on Frontend** clears the full-page cache so product pages reflect the change.

**For site operators.** Scheduled restocks use the default cron group. Low-stock warnings use the separate `outofstocknotification.topic` consumer. The consumer checks the website settings again before sending and avoids repeat warnings to the same address for one product in a batch.

For earlier installation and configuration instructions, see the [previous Webkul user guide](https://webkul.com/blog/out-of-stock-notification-for-magento2/).
