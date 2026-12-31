# Troubleshooting

Use the table below to resolve common issues with **Magento 2 Customer Sub Account**.

| Issue | Possible Cause | Resolution |
| --- | --- | --- |
| **Sub-account cannot log in** | Account status is **Inactive** or awaiting Admin approval. | Activate the sub-account from **Manage Customer Sub Accounts > Customer Subaccounts** (or from the Main Account's **Manage Sub Accounts** page if Admin approval is not required). |
| **Checkout blocked with order limit error** | Sub-account exceeded daily/monthly order count or base-currency spend limit. | Increase the sub-account's **Max Order Amount** / **Max Orders** limits, or adjust the global defaults in **Stores > Configuration > Webkul > Customer Sub-account > General Settings**. |
| **Invitation link expired or invalid** | Link is older than 7 days or was already accepted/declined. | Resend a new link invitation from **My Account > Manage Sub Accounts > Add Sub Account**. |
| **Cannot invite an existing customer** | Customer is already a sub-account, owns sub-accounts, or belongs to another website. | Verify the customer is a standalone account on the same website before inviting. |
| **Sub-account sees "Access Denied" on a page** | Route/controller/action is blocked by **Forbidden Access** or missing a role permission. | Review the sub-account's **Forbidden Access** rules and assigned **Role** permissions. |
| **Hyvä storefront templates not showing** | `Webkul_CustomerSubaccountHyva` is not installed/enabled or static content was not deployed. | Install `Webkul_CustomerSubaccountHyva`, run `setup:upgrade`, `setup:di:compile`, `setup:static-content:deploy -f`, and flush cache. |
