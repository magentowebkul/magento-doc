# Hyvä & GraphQL Support

**Magento 2 Customer Sub Account** supports both Hyvä-themed storefronts and headless GraphQL integrations.

## Hyvä Compatibility (`Webkul_CustomerSubaccountHyva`)

When `Webkul_CustomerSubaccountHyva` is installed alongside `Webkul_CustomerSubaccount`, all storefront customer account pages, cart actions, and checkout guards are rendered using **Tailwind CSS** and **Alpine.js**—without jQuery, RequireJS, or Knockout.js.

### Covered Hyvä Flows

- **My Account Navigation & Dashboards:** Manage Sub Accounts, Manage Sub Account Roles, My Cart Requests, Manage Cart Approval Requests, Manage Cart Merge Requests, Main Account Orders, Sub Account Orders, and Main Account Wishlist.
- **Sub-Account & Role Forms:** Create/edit sub-accounts (including **Link Existing Customer Account** and **Amount-Based Order Limits**), role permission selection, and **Forbidden Access** configuration.
- **Cart & Checkout:** Request Cart Approval, Request Cart Merge, forced Main Account address handling, and order count/amount limit validation on both standard one-page checkout and multishipping checkout.

## GraphQL API Support

The module exposes GraphQL queries and mutations for headless storefronts and mobile apps:

- **Sub-Account Management:** Create, update, delete, list, and log in to sub-accounts; invite existing customers and accept/decline invitations.
- **Role Management:** Create, update, delete, and query sub-account roles and available permissions.
- **Cart Approval & Merge:** Submit cart approval/merge requests, approve/disapprove/merge carts, and query pending requests.
- **Orders & Wishlist:** Query Main Account orders and sub-account orders, reorder, and view/add/remove items on the Main Account wishlist.
- **Forbidden Access Enforcement:** GraphQL field and type restrictions configured for a sub-account are enforced automatically on GraphQL requests.
