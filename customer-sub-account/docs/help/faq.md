# FAQ & Support

## Frequently Asked Questions

**Can a sub-account create its own sub-accounts?**
Yes. If the sub-account's assigned role includes **Can Create Sub Accounts**, they can create nested sub-accounts. Any **Forbidden Access** rules applied to the parent sub-account are automatically inherited by child sub-accounts.

**How are amount-based order limits calculated?**
All per-order, daily, and monthly spend limits are evaluated in your store's **base currency** against the order subtotal. If a sub-account does not have a custom limit set, the global default from Admin Configuration applies.

**What happens when a sub-account modifies a cart after requesting approval?**
Modifying a cart resets its approval status to **Pending**, requiring fresh approval from the Main Account (or an authorized approver) before checkout.

**Can an existing customer be linked without creating a new account?**
Yes. Enable **Allow Linking Existing Accounts** in Admin Configuration. Main Accounts can then invite existing customers on the same website, who confirm via an email link valid for 7 days.

**Does the extension support Hyvä Theme and GraphQL?**
Yes. Full GraphQL API support is built in, and the optional `Webkul_CustomerSubaccountHyva` module provides native Tailwind CSS and Alpine.js compatibility for Hyvä storefronts and checkouts.

## Technical Support

- **Live Demo:** [View Live Demo](https://customer-subaccount-demo-magento2.webkul.in/demomanagement/viewdemo/index/demoid/117/)
- **Extension Page:** [Magento 2 Customer Sub Account](https://store.webkul.com/magento2-customer-sub-account.html)
- **Support Portal:** [Create a Support Ticket](https://webkul.uvdesk.com/en/customer/create-ticket/)
