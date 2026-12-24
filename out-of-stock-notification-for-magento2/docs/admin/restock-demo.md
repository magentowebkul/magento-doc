---
title: Scheduled restock demo
description: Schedule automatic emails by website, pause one product, set separate recipient limits for each variant and check salable stock after reservations.
---

# Scheduled restock demo

A shipment arrives before the warehouse has checked every item. You can hold alerts for one size while other products continue to send on schedule. Shoppers can still subscribe during the pause.

## Set the website schedule

In **Stores > Configuration > Webkul > Out Of Stock Notification**, choose the website under **Scope**. Set the notification method to **Auto** and expand **Automatic Restock Batches**. Clear **Use Default** beside each field you want to override.

![Automatic Restock Batches showing the inherited 15-minute interval and UTC time zone](../../images/demo-defaults.png)

| Setting | How it works |
| --- | --- |
| Interval in Minutes | Enter a whole number from 1 to 1440. The default is 15. Magento rejects zero. |
| Restock Time Zone | The schedule starts at midnight in this time zone and restarts each day. The default is UTC. |
| Paused Product and Variant IDs | Enter numeric catalog IDs separated by commas. A parent and each variant have independent IDs. |

With a 15-minute interval, an item restocked at 10:07 first qualifies at 10:15. If the job misses that minute, the request waits for another scheduled minute. Each website has a separate limit for each variant. The default is 100 recipients per variant per scheduled minute.

## Pause one product

For a short demonstration on a test website, enter **1** minute, choose **India Standard Time (Asia/Kolkata)** and enter **455** under **Paused Product and Variant IDs**. Click **Save Config**. Substitute an out-of-stock product ID from your catalog. Use the numeric catalog ID here. The SKU and request ID identify different things.

![One-minute schedule in Asia/Kolkata with product ID 455 paused](../../images/demo-pause.png)

The pause applies to automatic restock emails. Staff can still send eligible requests manually. Low-stock warnings follow their own settings.

## Follow a request from signup to delivery

**1. Subscribe while the item is sold out.** Enter a test address and click **Notify Me**. If signup confirmations are enabled, the first email acknowledges the request. The shopper is still waiting for the product.

![Sold-out headphones with a test address beside Notify Me](../../images/demo-signup.png)

**2. Restock the item and save it twice.** In the demo, setting the quantity to 12 and saving twice created one queue entry. At 13:14 India time, the job found the paused ID and left the request **Pending**.

**3. Resume delivery.** Remove only the ID you want to resume, then click **Save Config**. The next eligible batch checks the website, current stock and request status again.

![The same schedule with the paused IDs field cleared](../../images/demo-resume.png)

**4. Check the inbox and the request.** At 13:15, Magento sent the restock email and changed the request to **Notified**. Running the job again left the inbox at two messages in total.

![Mailpit showing one restock alert above one signup confirmation](../../images/demo-inbox.png)

*The upper message is the restock alert. The lower message confirms signup.*

After the test, restore the previous stock and settings. For inherited settings, select **Use Default** again and save.

## Check that scheduled delivery is running

During deployment, run `php bin/magento setup:upgrade` to create the dispatch, timestamp and batch tracking tables. Verify that the server runs Magento cron every minute. In the default cron group, look for successful runs of `wk_oosn_restock` in `cron_schedule`. This job uses Magento’s database and needs no separate restock consumer.

The pause example used the job directly. The [Mailpit walkthrough](#verify-automatic-emails-in-mailpit) used Magento’s default cron group with real stock changes and an order.

## Verify automatic emails in Mailpit

Use a test inbox and an unavailable product on a staging website. The example below uses the size M flask, two different shopper addresses and one store address. We set [the minimum stock and batch settings](./configuration.md#configure-minimum-stock-for-automatic-emails) on **Main Website**. The times below are in India Standard Time.

### Check the two signup messages

Submit **Notify Me** once for each address. Leave the newsletter checkbox clear so you can count only stock messages. Filter Mailpit by the test recipients. Look for two signup confirmations and two new-request emails to the store. Both requests should be **Pending**.

![Two customer confirmations and two store notifications in Mailpit](../../images/auto-mail-4.png)

### Follow the automatic batches

Change the stock in Magento and let each scheduled job finish before the next change. No one needs to select **Send Notification** for these batches.

| Time | Salable units | Expected result |
| --- | --- | --- |
| 18:39 | 1 | Both requests remain pending because the minimum is two. The inbox still has four messages. |
| 18:40 | 2 | The first shopper receives a restock email. The second request stays pending because the limit is one recipient per variant. |
| 18:41 | 2 | The second shopper receives the next restock email. Both requests now show **Notified**. |

![The first batch adds a restock email for the oldest signup](../../images/auto-mail-5.png)

![The second shopper receives a restock email one minute later](../../images/auto-mail-6.png)

### Trigger a low-stock warning with an order

Place a test order for one unit. Check the salable quantity after Magento reserves it. In this example one unit remained and the low-stock threshold was one. The **Subscribers** setting limited the warning to the two registered addresses.

After the queue consumer processes the message, open **See All Requests**. Both rows still show **Notified**. Check **Last Low Stock Email Sent** for the new timestamps.

![The grid shows low-stock email times separately from the restock status](../../images/auto-low-grid.png)

### Confirm the final sellout

For this test we cancelled the local order to release its reservation, then saved the product as out of stock with zero units. Both shoppers received a sold-out-again message. The next cron run sent no duplicates.

![Two sold-out messages, two warnings, two restock alerts and four signup messages in Mailpit](../../images/auto-mail-10.png)

![Both requests now show Sold out again in Magento Admin](../../images/auto-sold-grid.png)

There are **ten stock-related emails**. Each shopper received four messages and the store received two. The ordinary order confirmation went to a separate buyer address and is outside that count.

### Check the product minimum purchase quantity

Open **Catalog > Products**, edit the simple product and choose **Advanced Inventory**. Clear **Use Config Settings** beside **Minimum Qty Allowed in Shopping Cart**, enter **3**, click **Done** and save. Keep **Minimum Salable Quantity** at **2** in the notification settings.

![Advanced Inventory shows a minimum purchase of three units for the flask](../../images/min-inspect.png)

Start a new request while the product is unavailable. At two units we met the alert minimum, but a customer still could not buy the required three. The request remained pending through the scheduled run. At three units the next run sent one restock email. For products sold in multiples, also check the quantity increment.

### Check the workers

The local test ran Magento’s default cron group at minute boundaries and started the database consumer for the queued warning. A store needs a running scheduler and a queue worker for unattended delivery. Check the existing services before starting another worker.

On an isolated test installation, use the following commands from the Magento root. Run the cron command again after the next eligible minute. Start the consumer after a test order has placed a message in the queue.

```bash
php bin/magento cron:run --group default
php bin/magento queue:consumers:start outofstocknotification.topic --max-messages=1
```

The first command runs due jobs in the default group. The second processes one queued message, which can include several recipients. If there is no message, the consumer may wait. Confirm the last successful run of `wk_oosn_restock` in `cron_schedule` and compare it with the website interval.

## Limit recipients by variant

Suppose three shoppers want size M and two want size L. You want to email two shoppers per size, but only one for size L. You can do this without changing how often the job runs.

1. Choose the website under **Scope** and open **Automatic Restock Batches**. Clear **Use Default** for the settings you want to change.
2. Set **Recipients per Variant** to **2**. Each variant on this website gets its own allowance.
3. In **Child SKU Limits**, enter `boat-rockerz-550-bluetooth-cfg-L=1`. Replace the example with your exact child SKU. Enter one unique `SKU=limit` per line.
4. For a quick test, set **Interval in Minutes** to **1**, clear any pauses for the test products and click **Save Config**.

![Main Website with two recipients per variant and a limit of one for the size L SKU](../../images/variant-config.png)

A website override replaces the entire inherited SKU list. Include any exceptions you want to keep. Unlisted SKUs use the website limit. Both limits require positive whole numbers. To stop automatic alerts for a variant, use its numeric ID in **Paused Product and Variant IDs**. Magento rejects a limit of zero.

Limits apply to automatic restock emails. They do not reserve inventory or restrict manual sends.

## How many emails can one shopper receive

**A shopper can receive several emails in one minute.** Magento applies the recipient limit separately to each website and variant. Each matching request gets its own email. The extension has no setting for a combined hourly or daily limit per email address.

To reproduce this, choose four unavailable variants. Register the same twelve shopper addresses for each one in the same order. This makes 48 pending requests. Disable the two signup emails during this test so the inbox shows only restock notifications.

Set **Interval in Minutes** to **1** and **Recipients per Variant** to **5**. Under **Child SKU Limits**, enter `milton-thermosteel-flip-lid-750ml-cfg-L=4` for the large flask. Use the exact SKU from your catalog. Restock all four variants before the next batch.

![One-minute interval with five recipients per variant and a limit of four for the large flask](../../images/load-settings.png)

### Compare two inboxes

The first shopper was near the front of every queue. In the first minute that shopper received four messages, one for each size of headphones and each size of flask. We also tried 25 repeat signups using the same address in uppercase for the same headphones. They produced no additional requests or emails.

![The first shopper receives four distinct product emails in one batch](../../images/batch-first.png)

The fifth shopper received three messages in the first minute. The large flask had already reached its four-recipient limit. That shopper stayed at the front of the queue for the next minute.

![Three messages for the fifth shopper before the next batch](../../images/batch-fifth-before.png)

![The large flask email arrives in the next minute](../../images/batch-fifth-after.png)

### Count the messages per batch

| Scheduled batch | Three variants limited to five each | Large flask limited to four | Emails sent | Requests left |
| --- | --- | --- | --- | --- |
| First minute | 15 | 4 | 19 | 29 |
| Second minute | 15 | 4 | 19 | 10 |
| Third minute | 6 | 4 | 10 | 0 |
| Following minute | 0 | 0 | 0 | 0 |

Lowering **Recipients per Variant** spreads delivery for a popular size across more batches. Increasing the interval spaces those batches farther apart. Neither setting prevents a shopper at the front of several queues from receiving several messages together.

## Follow five shoppers through two batches

In the live test, five shoppers subscribed in the order **M1, L1, M2, L2, M3**. We restocked both sizes and saved each product twice. Magento queued five requests. The table shows which shoppers received an alert at each job run. Times are in India Standard Time.

| Job run | Size M | Size L | Still pending |
| --- | --- | --- | --- |
| 13:29 | M1 and M2 | L1 | L2 and M3 |
| 13:29, repeated | No new email | No new email | L2 and M3 |
| 13:30 | M3 | L2 | None |

Magento selects the oldest eligible requests first within each website and variant. Requests without a recorded signup time come first, ordered by request ID. When signup times match, the lower request ID goes first.

## Verify the second batch

Running the job again in the same minute did not reset either limit. The next scheduled minute allowed the two remaining requests to proceed.

![Mailpit filtered to the five restock emails, one for each test address](../../images/variant-mail5.png)

*Mailpit shows the newest messages first. Signup confirmations are excluded from this view.*

We invoked the worker directly at the scheduled times, checked the database and counted one restock email per recipient. After testing, we restored the original stock and website settings.

## Minimum Salable Quantity

A store has three headphones on hand. Two are reserved for other shoppers, leaving just one available to buy. If the store wants to wait until at least two are available before emailing subscribers, it can set a minimum for restock alerts.

1. Go to **Stores > Configuration > Webkul > Out Of Stock Notification**. Select the website under **Scope**.
2. Open **Automatic Restock Batches**. Clear **Use Default** beside **Minimum Salable Quantity** and enter **2**.
3. Click **Save Config**. For a quick test, use a one-minute interval on a test website.

![Main Website configured with a minimum of two salable units and a one-minute interval](../../images/threshold-settings.png)

Enter a non-negative number with up to four decimal places. The default of **0** leaves Magento’s purchase rules in effect. If shoppers must buy at least three units, two salable units still cannot trigger an alert. Backorder capacity does not count.

**Recipients per Variant** controls how many people can receive an email in a batch. **Minimum Salable Quantity** controls whether the item qualifies for an alert at all. Sending an email does not reserve stock.

## Check a reservation before delivery

We subscribed to the sold-out size L headphones, restocked three units and reserved two through Magento’s inventory API. The worker checked the website’s salable quantity before the batch and again before each eligible send.

| Test step | Salable units | Result |
| --- | --- | --- |
| 13:44 IST, two of three units reserved | 1 | Request stayed Pending |
| Manual send with the reservation in place | 1 | Magento skipped the request |
| 13:46 IST, reservation released | 3 | The next batch sent one alert |
| Same batch repeated | 3 | No duplicate email |

The manual send showed **out of stock** even though one unit was available. The product was below the alert minimum. A manual send does not bypass this check.

![Manual send summary showing zero sent and one skipped as out of stock](../../images/threshold-manual.png)

## Confirm delivery after release

Releasing the reservation brought the salable quantity back to three, above the minimum of two. At 13:46 India time, Magento marked request 68 **Notified** and cleared its queue entry.

In Mailpit, the shopper received two different messages. The first confirmed the signup. The second announced the restock. Running the same batch again sent no additional email.

![Mailpit showing one restock email and one signup confirmation for the test shopper](../../images/threshold-inbox.png)

The test used a temporary reservation and direct runs of Magento’s restock job. We verified delivery through Mailpit, then restored the website settings and stock. To verify automatic scheduling on your server, check the cron history separately.

[Review skipped sends and request statuses](./configuration.md#review-manual-sends)

## Retry Failed Restocks

Two shoppers requested the same size of headphones. Both rows show **Pending**. In this local demonstration, we simulated two different failures and used the Magento Admin grid to retry delivery.

### Compare the attempts

Open **See All Requests** and expand **Delivery History** in the **Status** column. Request 69 failed before submission. For request 70, the mail server might already have accepted the email.

![Request 69 shows Permanent failure and request 70 shows Unconfirmed](../../images/retry-history.png)

### Retry after correcting the cause

Normally, select only the failed restock requests. For this test we selected both rows to check how Magento handles an uncertain delivery. Choose **Actions > Retry Failed Restocks**.

![Retry Failed Restocks in the Actions menu with two rows selected](../../images/retry-menu.png)

Magento sent one email and skipped one. Request 69 now shows **Notified**. Its history keeps the original failure and shows **Sent** for attempt 2. Request 70 remains **Pending**.

![The first request has two attempts and the second still has one](../../images/retry-sent.png)

### Check for duplicates

We repeated the action. Magento skipped both rows because one was already notified and the other was still on hold.

![The summary reports zero sent and two skipped](../../images/retry-repeat.png)

Mailpit captured just one restock email for the two test recipients.

![Mailpit filtered to the test recipients shows one restock email](../../images/retry-inbox.png)

### Review an unconfirmed delivery

We simulated more than 15 minutes passing on request 70. **System Messages** displayed this warning.

![Stock alerts need review warning in Magento Admin](../../images/retry-warning.png)

A third retry still sent no email. Ask the site operator to verify the original handoff against the mail server logs before releasing a hold. Waiting longer does not make a second email safe.

[Check retry timing and delivery outcomes](./configuration.md#read-delivery-history)
