# Manage Customer Subaccounts

Store administrators can view all sub-account mappings, approve pending sub-accounts, activate or deactivate accounts, and delete sub-accounts from the Magento Admin.

## Navigation

Go to **Manage Customer Sub Accounts > Customer Subaccounts** in the Magento Admin sidebar.

![Admin Subaccount Menu](/images/Magento2-Manage-Customer-Sub-Account.webp)

## Subaccount Grid Overview

| Column | Description |
| --- | --- |
| **ID** | Unique sub-account record ID. |
| **Sub Account Name / Email** | Name and email address of the sub-account user. |
| **Main Account** | Top-level Main Account customer that owns the hierarchy. |
| **Parent Account** | Direct parent customer (Main Account or a parent sub-account). |
| **Role** | Assigned sub-account role. |
| **Status** | Current status (**Active** or **Inactive**). |

![Manage Customer Subaccounts Grid](/images/Customer-manage-sub-account-1.webp)

## Mass Actions (Approve, Activate, Deactivate, Delete)

1. Select one or more sub-accounts using the row checkboxes in the **Customer Subaccounts** grid.
2. Open the **Actions** dropdown at the top of the grid.
3. Choose one of the available mass actions:
   - **Active** — Activates (and approves) the selected sub-accounts and sends activation notifications.
   - **Inactive** — Deactivates the selected sub-accounts so they cannot log in.
   - **Delete** — Removes the selected sub-account records.

![Customer Subaccount Mass Actions](/images/Customre-manage-sub-account-2.webp)
