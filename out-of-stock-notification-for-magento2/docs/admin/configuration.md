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

## Choose automatic or manual delivery

Choose **Auto** when shoppers should hear about a restock as soon as the store can sell the item. Choose **Manual** if staff need to check a shipment before emailing subscribers.

![General Settings with Auto delivery, stock@example.com and North Street Store as the sender.](../../images/settings.png)

*Example of automatic delivery for one website.*

For manual delivery, open **Out Of Stock Notification > See All Requests**. Select the requests for the restocked product and choose **Actions > Send Notification**.

## Choose which messages to send

Under **Out of stock notification Email Settings**, choose who hears about a new request.

- **Receive Email on new request** sends a message to the store when a shopper subscribes.
- **Notify customer about new request** confirms that the store received the signup. The product may still be sold out.
- **Select Product Instock Notification Template** controls the email shoppers receive when the product returns.

## Set a low-stock warning

Under **Low Stock Notification Settings**, enable alerts, enter **Low Stock Quantity**, choose the recipients and select an email template. Click **Save Config**.

![Low Stock Notification Settings with alerts enabled, quantity set to 5 and Subscribers selected.](../../images/lowstock.png)

*With these settings, an order that leaves 1 to 5 units available can trigger a subscriber warning.*

### Who receives the warning?

- **Subscribers** includes guests and registered customers who requested the product on the order’s website. A previous restock email leaves them eligible for a low-stock warning.
- **ALL Customers** also includes registered customers on that website, even if they never requested the product.

Magento queues low-stock emails after checkout. Each address receives one warning per product in a batch. In **See All Requests**, the **Last Low Stock Email Sent** column records the latest successful warning. The restock status stays unchanged.

![Admin requests showing notification status and the Last Low Stock Email Sent column](../../images/requests.png)

## If an email is missing

1. **Check the request.** Confirm the product, email address and website. For a configurable product, check the exact size or color the shopper selected.
2. **Check availability.** Look at the quantity available to sell after reservations. For a bundle, check every required option and its quantity.
3. **Check delivery.** Confirm the website’s sender details and notification method. For a low-stock warning, check the recipient setting and confirm that the message queue is running.

For earlier installation and configuration instructions, see the [previous Webkul user guide](https://webkul.com/blog/out-of-stock-notification-for-magento2/).
