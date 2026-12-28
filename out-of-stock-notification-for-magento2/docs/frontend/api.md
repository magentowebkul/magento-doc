# REST and GraphQL

Choose REST for a signed-in shopper managing their own alerts. GraphQL also supports guest signup and authorized staff operations. Use the same website and store view throughout one test.

## Manage alerts with REST

A shopper requests a stock alert in your mobile app and later opens **My Account > My Out Of Stock Subscriptions** on the website. Both show the same request. Cancelling it in either place removes it from the active list in both.

### Request a stock alert

Use the store view for the website where the customer registered. Replace `default` with its store code. Send the customer’s Magento token in the `Authorization` header. Magento takes the recipient address from the signed-in account.

```http
POST /rest/default/V1/stock-subscriptions/mine
Authorization: Bearer <customer-token>
Content-Type: application/json

{"productId": 470}
```

For one size of a configurable product, send the parent ID as `productId` and the size ID as `childId`. Include `recaptcha` if the website requires verification. [Signup audience rules](../admin/signup.md#choose-who-can-request-alerts) apply. REST signup leaves newsletter preferences unchanged.

A successful request returns `true`. Repeating an eligible pending request also returns `true` and sends no second registration email.

### Find the request ID

```http
GET /rest/default/V1/stock-subscriptions/mine?currentPage=1&pageSize=20
Authorization: Bearer <customer-token>
```

For example, the size M flask in this guide returned one pending request.

```json
[{"request_id": 110, "product_id": 470, "status": 0}]
```

The list starts with the newest request. Page numbers start at 1. The default page size is 20 and the maximum is 100. Stop when a page has fewer items than requested. Status `0` means pending, `1` means notified and `2` means sold out again.

![A pending request for the size M flask in My Account](../../images/rest-account.png)

### Cancel a pending request

Use the **request ID** from the list. In this example, `110` identifies the request and `470` identifies the product. GraphQL returns the same request ID as `entity_id`.

```http
DELETE /rest/default/V1/stock-subscriptions/mine/110
Authorization: Bearer <customer-token>
```

A successful cancellation returns `true`. On the website, select **Delete** and confirm to cancel the same request. Refresh the list after cancelling. A later signup receives a new request ID.

![The cancellation confirmation appears in the upper-right corner](../../images/account-success.png)

![The cancelled flask request in Recent cancellations](../../images/rest-cancelled.png)

| Response | What to check |
| --- | --- |
| 400 | Check product availability, variant, signup rules and pagination. If email delivery failed, check the list before retrying. |
| 401 | Check the customer token and the website where the customer registered. |
| 404 | Check that the request belongs to this account and is still pending. |

## GraphQL access

Custom storefronts can use these operations to manage alerts.

| Operation | Who can use it |
| --- | --- |
| `notifyme` | Guests and customers can request an alert by email. |
| `getsubscriptionproducts` | Signed-in customers can view their requests on the current website. |
| `unsubscribe` | Customers can cancel their own requests on that website. Authorized administrators can cancel requests for customers. |
| `getnotificationrequests` | Administrators with **See All Requests** permission can list requests. |

For a specific variation, send the parent product ID as `mageproductId` and the unavailable child’s ID as `childId`. Use the intended recipient’s email and the store view for the target website.

Send `newsletter: true` only when the shopper opts in. It defaults to `false`. If the website requires verification, pass a fresh reCAPTCHA response in `recaptcha`. The same product and customer group rules apply to GraphQL.

```graphql
mutation RequestAlert(
  $parent: Int!
  $variant: Int!
  $email: String!
  $optIn: Boolean = false
  $token: String
) {
  notifyme(
    mageproductId: $parent
    childId: $variant
    email: $email
    newsletter: $optIn
    recaptcha: $token
  ) {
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

## Cancel a request with GraphQL

Read the request ID from the customer’s list, convert it to an integer and supply it as the variable for this mutation.

```graphql
mutation CancelStockAlert($requestId: Int!) {
  unsubscribe(id: $requestId) {
    status
    msg
  }
}
```

For the earlier example the variables are `{"requestId":110}`. Choose either REST or GraphQL for the cancellation. If you already deleted request 110, register again and use the new ID.

## Verify an integration across channels

1. Create a request with REST and read the list twice. Note the request ID.
2. Query the same website with GraphQL and check the matching `entity_id`. Open My Account and confirm the product and status.
3. Sign in as a second customer. Their list must exclude the first customer’s request.
4. Return to the original account, cancel the pending request and refresh all three views. The active entry should disappear and the cancellation should appear in account history.

If a client times out during signup, read the list before retrying. A request can already be saved even if the confirmation email failed.
