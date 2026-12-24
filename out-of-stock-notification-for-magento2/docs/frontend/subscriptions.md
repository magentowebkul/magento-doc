---
title: Customer subscriptions
description: Subscribe to an unavailable item, cancel a request in My Account, or manage stock alerts with GraphQL.
---

# Customer subscriptions

## Request an alert

1. Open the product page. If a size or an item is missing, choose it from the notification menu.
2. Select **All out of stock options** if you want updates for every unavailable option listed.
3. Enter your email address, click **Notify Me** and look for the confirmation on the page.

![Cup selected in the Notify Me form with an example email address](../../images/notify-me.png)

If you choose just one size, a restock of a different size leaves your request pending. Choosing all unavailable options can result in separate emails as individual items return.

A pending request for the same email address and product on that website prevents a duplicate signup.

## Cancel an alert

Sign in and open **My Account > My Out Of Stock Subscriptions**. Choose **Delete** beside the item and confirm. Other requests remain active.

If a request is missing from your list, check that you are on the website where you signed up and that your account uses the same email address.

## GraphQL access

Custom storefronts can use these operations to manage alerts.

| Operation | Who can use it |
| --- | --- |
| `notifyme` | Guests and customers can request an alert by email. |
| `getsubscriptionproducts` | Signed-in customers can view their requests on the current website. |
| `unsubscribe` | Customers can cancel their own requests on that website. Authorized administrators can cancel requests for customers. |
| `getnotificationrequests` | Administrators with **See All Requests** permission can list requests. |

For example, a signed-in customer can retrieve the request IDs for the current website with this query.

```graphql
query MyStockAlerts {
  getsubscriptionproducts {
    allProducts {
      entity_id
      product_id
      website_code
    }
  }
}
```

To cancel a subscription, pass its **request ID** (the numeric value of `entity_id`) to `unsubscribe`. The product ID identifies the catalog item and can appear in many requests.
