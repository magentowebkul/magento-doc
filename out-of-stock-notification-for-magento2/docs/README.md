---
title: Magento 2 Out of Stock Notification
description: Let shoppers request an email for the exact size or item they want, and send low-stock warnings based on the quantity available to buy.
sidebar: false
prev: false
next: false
---

<p class="guide-label">Webkul · Magento 2</p>

# Out of Stock Notification for Magento 2

A shopper wants a cup from a matching dinnerware set. The plates are back in stock, but the cup is still sold out. With **Notify Me**, the shopper can choose the cup and receive an email when it becomes available.

![The shopper has selected Cup and entered an email address next to Notify Me.](../images/notify-me.png)

*The shopper can select one item or all out-of-stock options.*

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

![Enable Module on Frontend set to Yes](../images/enable.png)

Each website can use its own sender name, email address and delivery method. **Auto** queues requests for scheduled delivery. **Manual** keeps requests pending until an administrator sends them.

![Website settings for automatic alerts and the sender address](../images/settings.png)

If two websites share inventory, one restock can trigger alerts on both. With separate inventories, each website checks its own stock.

## Schedule alerts and pause a product

By default, Magento checks for eligible restock emails every 15 minutes on a UTC schedule. Each website can choose its own interval and time zone. You can pause one product or variant while the warehouse inspects a shipment. Remove its ID to resume delivery.

Each variant has its own recipient limit. If three shoppers want size M and the limit is two, the first two receive alerts in the first batch. The third waits for the next eligible batch. Size L has its own queue.

[See how five shoppers receive alerts in two batches →](./admin/restock-demo.md#limit-recipients-by-variant)

[Follow the illustrated pause and resume demo →](./admin/restock-demo.md)

## Wait until enough stock is available

If two of three units are reserved, only one remains available to buy. Set **Minimum Salable Quantity** to **2** to hold restock emails until at least two units are available. The setting controls alerts and leaves checkout rules unchanged.

[See how reservations affect restock emails →](./admin/restock-demo.md#minimum-salable-quantity)

## Warn subscribers when stock runs low

A shopper who received a restock email can also receive a low-stock warning. For example, if an order reserves three of eight available units, five remain. With the threshold set to **5**, that order qualifies for a warning.

![Low-stock warnings enabled for subscribers at five units](../images/lowstock.png)

To check which email went out, open **Out Of Stock Notification > See All Requests**. A **Notified** status means the store sent the restock alert. The **Last Low Stock Email Sent** column separately records the most recent low-stock warning.

![Admin requests showing notification status and the Last Low Stock Email Sent column](../images/requests.png)

[Configure restock and low-stock emails →](./admin/configuration.md)

## Track requests and investigate skipped emails

Use **See All Requests** to filter by product, customer, status or date range. Export selected rows to CSV or send eligible alerts manually. The summary explains which requests Magento skipped and why.

[Review request statuses, filters and permissions →](./admin/configuration.md#find-and-export-requests)

## Recover a failed restock email

Two requests can both say **Pending** even when only one is safe to retry. Expand **Delivery History** in the Status column to see which message failed before submission and which might already have reached the mail server.

[Follow two requests through a retry and check the inbox →](./admin/restock-demo.md#retry-failed-restocks)

## Manage subscriptions

Guests can subscribe by email. Signed-in shoppers can open **My Account > My Out Of Stock Subscriptions** to review or remove individual requests. For example, a shopper who finds the cup elsewhere can cancel that alert and keep a request for a matching plate. Stores using GraphQL can offer the same controls in a custom storefront.

[Explore customer and GraphQL options →](./frontend/subscriptions.md)
