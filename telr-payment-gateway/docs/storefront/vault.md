# Saved Cards (Vault)

When **Enable Vault** is set to **Yes** in Admin Configuration, logged-in customers can save their card details for future purchases.

## Saving a Card at Checkout

1. Log in as a registered customer on the storefront.
2. On **Checkout > Review & Payments**, select **Webkul Telr Payment**.
3. Check **Save this card for later use.** and complete the payment.
4. When Telr returns card details on `order/check`, Magento stores the Vault token under `wktelrpayment`.

## Managing Saved Cards

Logged-in customers can view and delete their saved cards under **My Account > Stored Payment Methods**.

* Saved cards are also passed to the Telr checkout configuration (`savedCardsDetails`) when **Enable Vault = Yes** and the customer is logged in.
* Guest customers do not see the save-card option and do not trigger saved-card API lookups.
