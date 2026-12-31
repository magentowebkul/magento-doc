# Roles & Forbidden Access

Main Accounts define roles to control what sub-accounts can do, and can optionally block specific storefront routes or GraphQL operations using **Forbidden Access**.

## Create and Manage Roles

1. Go to **My Account > Manage Sub Account Roles** and click **Add New Role**.
2. Enter a **Role Name**.
3. Select the **Available Permissions** for this role:

| Permission Group | Included Permissions |
| --- | --- |
| **Cart & Checkout** | Cart Approval Required, Can Merge Own Cart to Main Cart, Can Approve Carts, Can Place Order, Force Usage Main Account Address |
| **Sub-Account Management** | Can Create Sub Accounts, Can Edit Sub Accounts, Can Delete Sub Accounts, Can Login to Sub Accounts |
| **Main Account Orders** | Can View Main Account Order List, Can View Main Account Order Details, Can Print Main Account Order Invoice |
| **Sub-Account Orders** | Can View Sub Account Order List, Can View Sub Account Order Details, Can Print Sub Account Order Invoice |
| **Wishlist & Reviews** | Can View Main Wishlist, Can Add to Main Wishlist, Can Remove From Main Wishlist, Can Review Products |
| **Notifications** | Will Get Notified on Order Place by Main Account, Will Get Notified on Order Place by Sub Account |

4. Click **Save**.

![Add New Role on Storefront](/images/Add-new-role.webp)

![Available Role Permissions](/images/available-permission.webp)

![Saved Sub-Account Roles List](/images/role-added-1.webp)

## Forbidden Access Management

When **Allow Forbidden Access Management** is enabled in Admin Configuration, Main Accounts can restrict specific actions per sub-account:

1. Open **Edit** on a sub-account and navigate to the **Forbidden Access** section.
2. Add storefront **Route / Controller / Action** rules (for example, blocking checkout or account edit routes) or GraphQL **Field / Type** restrictions.
3. Save the sub-account. Any nested sub-accounts created by that user automatically inherit these restrictions.

![Forbidden Access Settings](/images/Forbidden-access.webp)
