# Checkout in the Chat

Shoppers can complete checkout without leaving the chat. Forms and buttons collect each detail.

Checkout steps:

1. Email (guests only)
2. Shipping address
3. Billing address, or same as shipping
4. Shipping method
5. Payment method
6. Review
7. **Confirm order**

Virtual-only carts skip the shipping steps.

---

## Three Checkout Cases

The flow depends on who the shopper is:

| Case | Shopper | What changes |
|---|---|---|
| [Case 1](#case-1-guest-customer) | Guest with a new email | Guest checkout. After the order, **Create an account** links the order to a new account. |
| [Case 2](#case-2-existing-customer-not-logged-in) | Has an account but is not logged in | After the email step, a login popup opens. After login, the guest cart merges into the account and saved addresses appear. |
| [Case 3](#case-3-logged-in-customer) | Already logged in | Same as Case 2, without the email step and the login. The chat already knows the customer. |

---

## Case 1: Guest Customer

### 1. Start Checkout

The shopper asks, for example, `place this order for me`. The chat asks for the email address for the order confirmation.

![Chat asks for the order email](/images/frontend/customer-asked-to-place-order-agent-asked-for-email.webp)

### 2. Enter the Email

The shopper enters an email that has no account and clicks **Continue**. The chat continues as a guest checkout and shows the address form.

![Address form after a new email](/images/frontend/customer-email-provided-and-not-found-agent-asked-for-address.webp)

### 3. Enter the Address and Pick Payment

The shopper fills in the address form and clicks **Continue**. The chat then shows the available payment methods as buttons.

![Payment method choices after the address](/images/frontend/customer-filled-address-agent-asked-for-payment-method.webp)

### 4. Review and Confirm

After the shopper picks a payment method, the chat shows **Review your order** with the items, options, subtotal, total, and payment method. The shopper clicks **Confirm order**.

![Review your order with Confirm order button](/images/frontend/customer-selected-pmnt-method-agent-asked-for-order-confirmation.webp)

::: tip
Only the single-use **Confirm order** button places an order. The LLM cannot place one.
:::

### 5. Order Placed

The chat shows the order number and says a confirmation email is on its way. Guests also see **Create an account**.

![Order placed with Create an account button](/images/frontend/customer-order-placed-agent-asked-to-create-account.webp)

### 6. Create an Account (Optional)

**Create an account** opens Magento's registration page with the order email filled in. The new account is linked to the order.

![Create account page with the order email](/images/frontend/customer-clicked-on-create-account-agent-redirected-to-create-acc-page.webp)

The order then appears under **My Account > My Orders**.

![Order in My Orders](/images/frontend/customer-account-order-page.webp)

---

## Case 2: Existing Customer, Not Logged In

The shopper has an account but is browsing without logging in.

### 1. Add to Cart

The shopper adds a product to the cart from the chat, the same way as a guest.

![Existing customer adds a product to the cart](/images/frontend/existing-customer/customer-add-to-cart.webp)

### 2. Start Checkout and Enter the Email

The shopper asks, for example, `place the order for me`. The chat asks for the email address. The shopper enters the email of their existing account and clicks **Continue**.

![Shopper enters the email of an existing account](/images/frontend/existing-customer/customer-enters-existing-customer-email.webp)

### 3. Log In from the Popup

The chat finds an account for that email. A **Log in to continue** popup opens over a blurred page, with the email filled in.

1. Enter the **Password**.
2. Click **Log in**.

![Log in to continue popup](/images/frontend/existing-customer/popup-opens-for-customer-login.webp)

The popup also links to **Forgot your password?** and **Log in on the account page**. The shopper can close it and continue as a guest instead. The checkout then follows [Case 1](#case-1-guest-customer).

### 4. Pick a Saved Address

After login, the chat says **Welcome back! You're signed in.** The guest cart merges into the customer's cart, and checkout continues.

The chat shows the customer's saved addresses as buttons, plus **New address**.

![Saved addresses after login](/images/frontend/existing-customer/login-successful-and-show-available-address-for-checkout-proceeding.webp)

### 5. Pay and Confirm

The rest matches [Case 1](#case-1-guest-customer) from the payment step: pick a payment method, review, and click **Confirm order**.

The order card links to the order page in **My Account > My Orders**. **Create an account** is not shown, because the customer already has one.

---

## Case 3: Logged-In Customer

The shopper is already logged in to the store. The chat uses the same customer session, so it knows who the shopper is.

The flow is the same as [Case 2](#case-2-existing-customer-not-logged-in), with one difference: **the chat does not ask for the email**, and no login popup opens.

1. The shopper adds products and asks to check out.
2. The chat shows the saved addresses as buttons, plus **New address**. See [Case 2, step 4](#_4-pick-a-saved-address).
3. The shopper picks a payment method, reviews the order, and clicks **Confirm order**.
4. The order card links to the order page.

---

## Payment Methods

The payment step shows methods that:

* Magento offers for this cart (enabled, and passing their own currency, country, and order-total rules), **and**
* you selected in one of the two payment lists in [Store Chat Agent](/admin/store-chat-agent.md#_2-choose-payment-methods).

| Method type | What happens |
|---|---|
| **Offline** | The chat shows the review and places the order when the shopper confirms. |
| **External** | The shopper gets a button that continues in the same tab. It goes to the method's own start page if it has one, such as PayPal Express, otherwise to the checkout page. The cart, email, address, and shipping method are already filled in. |

When the shopper returns to any store page after an external payment, the chat reopens:

* If the order was placed, it shows the order card.
* If not, it says the payment was not completed and shows the payment methods again.

---

## Identity and Sessions

* For a logged-in shopper, the chat uses a short-lived customer token. It lasts at most 15 minutes and is never sent to the browser.
* Logging in or out during a conversation restarts the chat's checkout.
* A shopper Magento only "remembers" (persistent cart, not logged in) is asked to log in before the chat uses their cart.

## Privacy and Safety

* Email, addresses, and phone are collected by forms. They are never sent to the LLM or stored in chat history.
* The LLM cannot choose a cart id, call a tool outside the routed intent, or place an order.
* The email step is rate-limited like messages, because it can reveal whether an email is registered.

---

## Next Step

Go to [Endpoints & CLI](/developers/reference.md), or [Troubleshooting](/help/troubleshooting.md).
