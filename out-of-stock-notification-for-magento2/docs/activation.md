# Enable alerts and send your first email

Start with one unavailable item and one test address. Manual delivery lets you check the saved request and sender before anyone receives a restock message.

## Enable one website

1. Open **Stores > Configuration > Webkul > Out Of Stock Notification**. Under **Scope**, choose the website you plan to test.
2. Expand **Enable Out Of Stock Notifications**. Clear **Use Default** where needed. Set **Enable Module on Frontend** and **Show Signup on Product Pages** to **Yes**.
3. In **General Settings**, enter **Admin Name** and **Admin Email-id**. Set **Select Notification Method** to **Manual**.
4. Under **Out of stock notification Email Settings**, enable the customer confirmation and new-request email to the store. Click **Save Config**.

![Product page signup enabled with the three product card locations left off](../images/auto-defaults.png)

## Submit the first request

Open a private window on the intended website. Visit the unavailable item and select the missing size if needed. Enter an address you can check. Leave the newsletter box clear and click **Notify Me**.

![The confirmation appears in the upper-right corner of the flask product page](../images/signup-toast.png)

Look for a registration message in the shopper’s inbox and a new-request message in the store inbox. Find the shopper’s address in **See All Requests**. Record the ID and confirm the status is **Pending**.

## Restock the same item

1. Open **Catalog > Products** and edit the selected child SKU. Set it in stock and enter enough units to meet both the website alert minimum and the product’s minimum purchase quantity.
2. Save and check salable quantity on the correct website. Allow any index updates to finish.
3. Return to **See All Requests**, select only the test request and choose **Actions > Send Notification**.
4. Check that one message was sent, the status is **Notified** and the email links to the intended product. If the row was skipped, [read the delivery result](./admin/configuration.md#review-manual-sends) before trying again.

![A successful manual delivery with one notification sent](../images/manual-success.png)

## Choose how to go live

Keep **Manual** if staff inspect each shipment before notifying shoppers. For automatic delivery, change the website to **Auto**, set the [stock threshold](./admin/configuration.md#configure-minimum-stock-for-automatic-emails) and test a fresh pending request with [scheduled delivery](./admin/restock-demo.md). Restore the test product’s original inventory and review any remaining test subscriptions.
