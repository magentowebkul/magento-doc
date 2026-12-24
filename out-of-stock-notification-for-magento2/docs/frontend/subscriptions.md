---
title: Customer subscriptions
description: Request an alert from a product card, cancel by email, or check dates in My Account.
---

# Customer subscriptions

## Sign up from a product card

When a store offers **Notify Me** in a category, in search results or under **Related Products**, use the email field on the card for the item you want. Check the product name and size above the field before submitting.

### Category cards

Open the headphones category. Size S is available. For size M, enter an address directly on its card and select **Notify Me**. Leave the newsletter box clear if you only want a stock update. The size L form stays independent.

![Category card signup for the unavailable medium headphones](../../images/card-category.png)

### Search results

Search for the headphones by name. This shopper chose size L and opted into the newsletter on that specific card.

![A shopper selects the optional newsletter box on the size L search result](../../images/card-search.png)

Select **Notify Me** on the sold-out size. Here the shopper requested size L. The confirmation appears in the upper-right corner of the page. The other sizes keep their own email fields.

![Confirmation in the upper-right corner after a request for size L](../../images/done-search.png)

### Related products

You can also request an alert while viewing another item. Here, the shopper is looking at size S and can request size M or L from **Related Products**.

![Related Products with a separate email field for each unavailable size](../../images/card-related.png)

### Choose a size and color

On a configurable product card or product page, choose the first option to see which combinations are sold out. For example, choose **Red** to see the unavailable sizes in red. If you switch to **Black**, select a size again. The button becomes available when your choices identify one variant.

### Recognize a customized form

A store may use a label such as **Email me when available**. Read the instructions above the form and enter your email address. You can leave **Name (optional)** blank. If you enter a name, the store can greet you by name in the signup email. Magento does not save it on the subscription.

![Mobile signup form with instructions, an optional name and a teal email button](../../images/signup-phone.png)

## Request an alert on a product page

1. Open the product page. If a size or an item is missing, choose it from the notification menu.
2. Select **All out of stock options** if you want updates for every unavailable option listed.
3. Enter your email address, click **Notify Me** and look for the confirmation on the page.

![Cup selected in the Notify Me form with an example email address](../../images/notify-me.png)

If you choose just one size, a restock of a different size leaves your request pending. Choosing all unavailable options can result in separate emails as individual items return.

## Newsletter consent

Leave **Subscribe to the newsletter (optional)** unchecked to receive only the stock alert and its confirmation. The checkbox starts empty. Leaving it empty keeps any existing newsletter subscription unchanged.

To receive newsletters too, enter your email, select the checkbox and click **Notify Me**. If the store sends a confirmation email for the newsletter, follow the link in that email to finish subscribing.

![Mobile signup with the optional newsletter checkbox selected for size M](../../images/newsletter-consent.png)

### Verify newsletter consent

Use different test addresses for the product, category, search and related forms. Leave the checkbox clear on the category and related cards. Select it on the search card and the product page.

![The shopper opts into the newsletter on the product page](../../images/newsletter-product.png)

In **Marketing > Newsletter Subscribers**, look up each address. On our test store, the two checked addresses became subscribers. The two unchecked addresses received the stock registration email only. The stock alert remains valid in either case.

![Mailpit shows separate newsletter and stock messages for the checked addresses](../../images/subscription-mails.png)

If you already have a pending alert, submitting it again with the box checked does not create a newsletter subscription. Use the store’s newsletter form to subscribe separately.

![Magento explains that the same alert is already pending](../../images/repeat-consent.png)

### If your request is blocked

- If the store asks you to sign in, sign in and try again.
- If alerts are unavailable for your product or customer group, changing the email address will not help. Choose another eligible item or contact the store.
- If you see a reCAPTCHA checkbox, complete it before submitting. If verification is unavailable, try again later.

## How Magento matches requests

Magento uses the address entered on the form, even for signed-in shoppers. It trims surrounding spaces and treats uppercase and lowercase versions of an address as the same recipient. A pending request for the same recipient, product or variant, and website prevents a duplicate signup. The same recipient can subscribe on another website or choose another unavailable size.

![Mobile duplicate alert for an existing size M request](../../images/duplicate-alert.png)

If the form says the email is already registered, the existing request is still pending. There is no need to submit it again from a different page.

Magento rejects invalid email addresses, available items and variants that do not belong to the selected parent. A signup confirmation acknowledges the request. With automatic delivery, shoppers waiting for the same size receive alerts in signup order. If a batch fills up, later requests stay pending. A store may also wait until enough units are available for sale. This can explain why an item appears in stock before your email arrives. An alert does not reserve an item.

## Cancel by email

1. Open the **Registered for product notification** email for the item you want to cancel. If you requested several variants, look for the matching variant number.
2. Select **Cancel notification for variant**. Opening the link leaves the request active.
3. On the store page, select **Confirm cancellation**. Only the request from that email is cancelled.

![Mobile registration email with the variant number and 30-day cancellation link](../../images/guest-email.png)

![The confirmation page explains that only the notification in the email will be cancelled](../../images/guest-confirm.png)

The link expires 30 days after signup. It works on the original website for a pending request that is not already being sent or held for delivery review. If you are signed in, the account email must match the subscription. A link from an earlier cancellation cannot cancel a new signup.

## Review subscription history

Sign in and open **My Account > My Out Of Stock Subscriptions**. The list uses your account email and current website. The email address is masked, and dates use the store’s time zone. A dash means there is no recorded date.

| Status | What it means |
| --- | --- |
| Pending | Your request is waiting for a restock email. Choose **Delete** and confirm to cancel an eligible request. |
| Notified | The store sent the restock alert. Check the date beside the status. |
| Sold out again | The store sent a follow-up after the item sold out again. You can request a new alert. |

![Mobile subscription table with dates, masked email and Delete on a pending request](../../images/account-mobile.png)

**Recent cancellations** shows up to 50 entries, newest first. Each entry includes the variant number and the times you requested and cancelled the alert. Two entries for the same size can represent separate signups.

![Mobile account history with two separate cancellations for variant 454](../../images/guest-history.png)

If you cannot find a request, check the website and email address you used when signing up. A guest can use the registration email link without creating an account.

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

For one size of a configurable product, send the parent ID as `productId` and the size ID as `childId`. Include `recaptcha` if the website requires verification. [Signup audience rules](../admin/configuration.md#choose-who-can-request-alerts) apply. REST signup leaves newsletter preferences unchanged.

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
