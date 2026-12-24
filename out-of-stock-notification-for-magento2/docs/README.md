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

Each website can use its own sender name, email address and delivery method. **Auto** sends eligible alerts when stock returns. **Manual** keeps requests pending until an administrator sends them.

![Website settings for automatic alerts and the sender address](../images/settings.png)

If two websites share inventory, one restock can trigger alerts on both. With separate inventories, each website checks its own stock.

## Warn subscribers when stock runs low

A shopper who received a restock email can also receive a low-stock warning. For example, if an order reserves three of eight available units, five remain. With the threshold set to **5**, that order qualifies for a warning.

![Low-stock warnings enabled for subscribers at five units](../images/lowstock.png)

To check which email went out, open **Out Of Stock Notification > See All Requests**. A **Notified** status means the store sent the restock alert. The **Last Low Stock Email Sent** column separately records the most recent low-stock warning.

![Admin requests showing notification status and the Last Low Stock Email Sent column](../images/requests.png)

[Configure restock and low-stock emails →](./admin/configuration.md)

## Manage subscriptions

Guests can subscribe by email. Signed-in shoppers can open **My Account > My Out Of Stock Subscriptions** to review or remove individual requests. For example, a shopper who finds the cup elsewhere can cancel that alert and keep a request for a matching plate. Stores using GraphQL can offer the same controls in a custom storefront.

[Explore customer and GraphQL options →](./frontend/subscriptions.md)
