# Orders, Limits & Wishlist

Depending on their assigned role and configured limits, sub-accounts can place orders, view Main/Sub-Account orders, print invoices, and collaborate on the Main Account wishlist.

## Order Placement & Order Limits

- **Direct Checkout:** Sub-accounts with **Can Place Order** (and without **Cart Approval Required**) can proceed directly through standard or multishipping checkout.
- **Forced Main Account Address:** If **Force Usage Main Account Address** is enabled on the role, the sub-account must use the Main Account's shipping/billing address at checkout.
- **Count & Amount Limits:** During checkout, the system validates:
  - **Max Orders / Day** and **Max Orders / Month**
  - **Max Order Amount** (single order subtotal), **Max Order Amount/Day**, and **Max Order Amount/Month** (cumulative spend in base currency)
- **Exceeding Limits:** If any count or spend limit is exceeded, checkout is blocked with an informative notice.

![Sub-Account Placing Order](/images/Sub-customer-place-order-1.webp)

![Sub-Account Order Confirmation](/images/sub-customer-place-order-2.webp)

## Main Account & Sub-Account Orders

- **Main Account Orders:** Sub-accounts with **Can View Main Account Order List** / **Details** / **Print Invoice** can access **My Account > Main Account Orders**.
- **Sub-Account Orders:** Main Accounts and permitted sub-accounts can monitor orders placed by sub-accounts under **My Account > Sub Account Orders**.
- **Reorder:** Permitted sub-accounts can reorder items from authorized order views.

![Sub-Account Orders List](/images/Sub-account-order.webp)

## Shared Main Account Wishlist

- **View Main Wishlist:** Sub-accounts with **Can View Main Wishlist** can open **My Account > Main Account Wishlist** to see saved items.
- **Add / Remove Items:** Sub-accounts with **Can Add to Main Wishlist** or **Can Remove From Main Wishlist** can add products or remove items from the shared Main Account wishlist.
