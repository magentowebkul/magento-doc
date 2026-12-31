# Link Existing Account

In addition to creating brand-new sub-account users, Main Accounts can invite **existing registered customers** on the same website to join as sub-accounts.

## Enabling Account Linking

1. Go to **Stores > Configuration > Webkul > Customer Sub-account > General Settings**.
2. Set **Allow Linking Existing Accounts** to **Yes**.
3. Under **Email Options**, verify the **Sub Account Link Invitation** template is selected (default or custom).
4. Click **Save Config**.

## Invitation & Security Behavior

- **Email Confirmation Required:** An existing customer is never linked silently. They receive an email with **Accept Invitation** and **Decline Invitation** links.
- **Token Expiry:** Invitation links expire automatically after **7 days**.
- **Eligibility Checks:** A customer cannot be invited if they are already a sub-account, already have sub-accounts of their own, or are the Main Account themselves.
- **Optional Admin Approval:** If **Sub-account Approval Required** is set to **Yes**, the linked sub-account remains inactive after accepting until approved by the Admin.
