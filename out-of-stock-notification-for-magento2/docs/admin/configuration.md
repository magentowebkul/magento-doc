---
title: Admin settings
description: Configure website senders, choose automatic or manual delivery, and set a low-stock threshold in Magento Admin.
---

# Admin settings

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

Go to **Stores > Configuration > Webkul > Out Of Stock Notification**. Select the website under **Scope**, then expand **Enable Out Of Stock Notifications**. Leave **Enable Module on Frontend** set to **Yes**. Clear **Use Default** for the settings you want to override and click **Save Config**.

| Setting | Default | Where the shopper sees the form |
| --- | --- | --- |
| Show Signup on Product Pages | Yes | On a product page, including the option selector for eligible variations. |
| Show Signup on Category Cards | No | On sold-out product cards in a category. |
| Show Signup on Search Results | No | On sold-out products that match the search. |
| Show Signup on Related Products | No | In the Related Products section of another product page. |

![Magento Admin showing all four signup locations enabled](../../images/listing-settings.png)

Each switch works independently. For example, enable search and leave category cards off to let shoppers request alerts from a search without adding forms to category pages. Saving a placement change clears Magento’s full-page cache.

### If a signup form is missing

1. Check that the shopper is on the website where you enabled the placement. An available simple product has no signup form.
2. If the entire card is missing, check **Stores > Configuration > Catalog > Inventory > Stock Options > Display Out of Stock Products**. Set it to **Yes** if you want Magento to list unavailable products. Check the product’s visibility, category assignment or related product links as appropriate.
3. For configurable products, check that the missing size belongs to the product and is unavailable on this website. Both cards and product pages can offer missing sizes.
4. After deployment, refresh Magento’s configuration and compiled configuration caches and publish the storefront JavaScript. If catalog changes are missing, check the price, category and search indexes.

[See how shoppers use the cards](../frontend/subscriptions.md#sign-up-from-a-product-card)

## Choose who can request alerts

Suppose you want to accept requests from signed-in customers only, or stop taking requests for a discontinued size. You can set different rules for each website.

1. Go to **Stores > Configuration > Webkul > Out Of Stock Notification**.
2. Select the website under **Scope** and expand **Signup Audience**. Clear **Use Default** for each setting you want to change.
3. Enter the IDs you want to block. Separate multiple IDs with commas. Leave a list empty to allow all IDs in that list.
4. Click **Save Config**.

![Signup Audience in Magento Admin with product ID 470 blocked](../../images/signup-audience.png)

| Setting | What to enter |
| --- | --- |
| **Blocked Product IDs** | Use numeric IDs from **Catalog > Products**. Enter a parent ID to block the whole product or a child ID to block one variant. For example, enter `470` to block the flask shown in this guide. |
| **Blocked Customer Group IDs** | Enter `0` to ask guests to sign in. Find other group IDs under **Customers > Customer Groups**. Magento checks the signed-in shopper’s group even if they enter another email address. |
| **Require reCAPTCHA** | Configure the storefront reCAPTCHA v2 checkbox keys in Magento before selecting **Yes**. Missing keys or failed verification prevent the request from being saved. |

To test the guest rule, open a private window on the selected website and submit **Notify Me** for an eligible sold-out item. The page asks you to sign in. Sign in with an allowed account and repeat the request to see the confirmation.

### Check newsletter consent

A shopper can [choose to join the newsletter](../frontend/subscriptions.md#newsletter-consent) when requesting an alert. Magento applies the store’s guest subscription and confirmation settings. Check **Marketing > Newsletter Subscribers** to see the subscription status. The module records the subscriber ID, store, website and time for each successful opt-in in `wk_oosn_newsletter_consent`. A duplicate alert request adds no consent record.

## Customize the signup form

Open **Out Of Stock Notification > Configuration Settings** and expand **Signup Appearance**. Use **Default Config** to set a shared design or select a website and clear **Use Default** for individual fields.

1. To add instructions, create an active block under **Content > Blocks** and assign it to the intended store views. Enter its identifier, such as `restock-help-22`, in **CMS Instructions Block Identifier**. Leave it blank to omit instructions.
2. Set **Button Text**, **Button Background** and **Button Text Color**. Enter six hexadecimal digits after the # sign. The example uses `#00695C` with white text (`#FFFFFF`).
3. Set **Ask for Optional Name** to **Yes** to personalize the signup email. The name is optional and is not stored on the subscription. Click **Save Config**.

![Signup Appearance with CMS instructions, custom button text, colors and names enabled](../../images/signup-appearance.png)

The default button reads **Notify Me** in white on blue. Saving appearance changes refreshes cached pages. Check the result on the product page and any enabled product cards.

## Preview signup emails

1. Give staff the **Preview Signup** permission. Open **Out Of Stock Notification > Preview Signup**.
2. Select a **Store View** and enter the **Variant SKU** for a simple, virtual or downloadable product assigned to its website. For a configurable product, enter a child SKU.
3. Click **Preview**. Check the price, available quantity, instructions and button against the storefront. Scroll down to review the confirmation and restock emails marked **[TEST]**.

![Magento Admin showing a saved signup design and a test confirmation](../../images/signup-preview.png)

### Save two test emails locally

Staff with **Send QA Samples** can enter a local address such as `signup@qa.test` and click **Send Both Test Emails**. Start the mailbox name with a lowercase letter or digit. Use up to 40 lowercase letters, digits, underscores or hyphens.

Magento writes the confirmation to `0.eml` and the restock message to `1.eml` in `var/notification-qa/signup@qa.test/`. Open these files with an email client. Sending again replaces the pair for that address. No customer subscription is created and the samples never go through SMTP or Mailpit.

## Choose automatic or manual delivery

Choose **Auto** to queue eligible alerts for scheduled delivery. Under **Automatic Restock Batches**, set the interval, time zone and any paused IDs for the website. Set **Recipients per Variant** for the website and use **Child SKU Limits** for exceptions. [See the two-batch example](./restock-demo.md#limit-recipients-by-variant). Choose **Manual** if staff need to check a shipment before emailing subscribers.

![General Settings with Auto delivery, stock@example.com and North Street Store as the sender.](../../images/settings.png)

*Example of automatic delivery for one website.*

On websites using Magento Multi-Source Inventory (MSI), **Minimum Salable Quantity** applies to both automatic and manual restock alerts. Set it under **Automatic Restock Batches**. [Follow the reservation demo](./restock-demo.md#minimum-salable-quantity).

For manual delivery, open **Out Of Stock Notification > See All Requests**. Select the requests for the restocked product and choose **Actions > Send Notification**.

## Review manual sends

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

In **Out Of Stock Notification > See All Requests**, open **Filters**. Combine ID, Product Name, Customer Email, Status, Request Created At and Last Low Stock Email Sent. Click **Apply Filters**. Use **Columns** to show hidden fields.

![Admin filters for IDs, product names, customer addresses, statuses and both date ranges](../../images/demo-filters.png)

**Request Created At** records signup time. Older requests may have no creation time. **Last Low Stock Email Sent** records a successful low-stock warning. Both use the Magento time zone. The restock schedule can use a different zone. To check a date filter, pick a timestamp visible in the grid and set a range that includes it. Clear unrelated filters if a row is missing.

| Status | What the shopper has received |
| --- | --- |
| Pending | The request awaits a restock alert. A signup confirmation can already have arrived. |
| Notified | Magento sent the restock alert. A low-stock warning leaves this status unchanged. |
| Sold out again | After the restock alert, the item sold out and Magento sent the follow-up email. |

These labels also appear in My Account and CSV exports. Choose **Export > CSV** to download the filtered rows. Selections across pages and exclusions from **Select All** carry over. Magento prefixes potentially unsafe spreadsheet formulas with an apostrophe.

## Give staff the right access

Under **System > Permissions > User Roles**, open the role’s resources. Grant **See All Requests** for grid access. Add **Export Requests**, **Send Notifications** or **Delete Requests** only for the tasks that person handles. Sending or deleting without permission returns staff to the grid with a message and leaves requests unchanged.

To cancel a request, select the row and choose **Actions > Delete Request**. This also removes its pending automatic dispatch. To hold delivery temporarily, pause the product instead.

## Store languages

The module includes translation files for English (US), German, Spanish, French, Dutch, Brazilian Portuguese and Simplified Chinese. Select the store view’s locale and check the storefront and email templates in that language. The new batch and retry labels currently ship in English.

## If an email is missing

1. **Check the request.** Confirm the product, email address and website. For a configurable product, check the exact size or color the shopper selected.
2. **Check availability.** Look at the quantity available to sell after reservations. For a bundle, check every required option and its quantity.
3. **Check delivery.** Review [Delivery History](#read-delivery-history). Confirm the website’s sender details and notification method. For a low-stock warning, check the recipient setting and confirm that the message queue is running.

4. **Check the schedule.** Verify the website’s time zone, pause list and Magento cron history. If earlier requests used the variant’s limit, later ones remain pending until another eligible batch. Manual mode suspends automatic delivery. A deleted request cannot resume.
5. **Check signup settings.** Confirm the website sender and the General Contact name and email under Store Email Addresses. Saving a change to **Enable Module on Frontend** clears the full-page cache so product pages reflect the change.

**For site operators.** Scheduled restocks use the default cron group. Low-stock warnings use the separate `outofstocknotification.topic` consumer. The consumer checks the website settings again before sending and avoids repeat warnings to the same address for one product in a batch.

For earlier installation and configuration instructions, see the [previous Webkul user guide](https://webkul.com/blog/out-of-stock-notification-for-magento2/).
