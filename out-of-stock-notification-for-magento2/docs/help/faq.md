# Frequently asked questions

## Does Notify Me reserve a product?

No. A request tells the store which item a shopper wants. The shopper still needs to complete checkout while stock is available. If you have fewer units than requests, [limit the number of recipients per batch](../admin/restock-demo.md#limit-recipients-by-variant) to give the earliest shoppers time to order.

## Can one shopper request several sizes?

Yes. A shopper waiting for both M and L can request each unavailable size. Restocking M leaves the L request pending. A second request for the same pending size on the same website is blocked, even if the shopper changes the capitalization of the email address.

[See how Magento matches requests](../frontend/subscriptions.md#how-magento-matches-requests)

## What happens on a second website?

A shopper can request the same size on two websites. For example, a shopper who buys from both the UK and US websites can cancel the UK request and keep the US request. Two language views on one website share the same website identity. [Check the website and store view](../admin/websites.md) before investigating duplicate alerts.

## Does a limit of one mean one email per shopper?

The automatic limit applies to each variant on a website for a scheduled minute. If M and L both qualify and the same shopper is first in both queues, that shopper can receive two emails. The next shopper waiting for M remains pending until another eligible run. [Follow the two-recipient example](../admin/restock-demo.md#follow-the-automatic-batches).

## Is newsletter signup required?

A shopper can leave the newsletter box clear and still request an alert when eligible. To check this on staging, use a fresh address, submit the request and compare **See All Requests** with the newsletter subscriber list. Existing newsletter subscriptions can make the result hard to interpret.

[Check consent with two addresses](../frontend/subscriptions.md#verify-newsletter-consent)

## Can a guest cancel just one alert?

Yes. Open the registration email for that item, follow the link and confirm cancellation on the original website. Opening the link alone leaves the request active. The link is valid for 30 days after signup. [See the guest cancellation screens](../frontend/subscriptions.md#cancel-by-email).

## Why do demand totals differ from the waiting list?

Suppose three shoppers signed up in the past 30 days and one cancelled. A fourth shopper signed up earlier. Assuming the other three are still waiting, the report shows three recent signups, four signups overall and three pending requests. Use pending requests to estimate who could receive an alert today. Use signups to compare interest over time.

[Compare the same variant across websites](../admin/requests.md#check-demand-while-editing-a-product)

## Can a low-stock email arrive after a restock email?

Yes. A restock email tells the shopper the item is available. A later checkout can reduce stock enough to trigger a warning. Check the configured audience and **Last Low Stock Email Sent**. The warning does not change the restock status.

[Choose a low-stock audience](../admin/configuration.md#set-a-low-stock-warning)
