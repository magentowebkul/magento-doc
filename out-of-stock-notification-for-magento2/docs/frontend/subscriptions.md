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

## How Magento matches requests

Magento uses the address entered on the form, even for signed-in shoppers. It trims surrounding spaces and treats uppercase and lowercase versions of an address as the same recipient. A pending request for the same recipient, product or variant, and website prevents a duplicate signup. The same recipient can subscribe on another website or choose another unavailable size.

Magento rejects invalid email addresses, available items and variants that do not belong to the selected parent. A signup confirmation acknowledges the request. With automatic delivery, shoppers waiting for the same size receive alerts in signup order. If a batch fills up, later requests stay pending. A store may also wait until enough units are available for sale. This can explain why an item appears in stock before your email arrives. An alert does not reserve an item.

The list in My Account uses the signed-in customer’s email and current website. **Pending**, **Notified** and **Sold out again** show the progress of each request. If the item sells out again, the shopper can submit a new request.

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

For a specific variation, send the parent product ID as `mageproductId` and the unavailable child’s ID as `childId`. Use the intended recipient’s email and the store view for the target website.

```graphql
mutation RequestAlert($parent: Int!, $variant: Int!, $email: String!) {
  notifyme(mageproductId: $parent, childId: $variant, email: $email) {
    status
    msg
  }
}
```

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
