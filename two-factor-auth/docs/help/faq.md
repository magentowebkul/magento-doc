# Customer 2FA questions

### Who selects the verification method?

The merchant selects one method for the store in **Send Otp Via**. Customers use that method when the store asks them to verify. If the merchant enables recovery codes, customers with an unused code can choose **Sign in another way**.

### Does this affect the Magento Admin login?

These settings protect storefront customer accounts. Magento Admin users configure their own Admin authentication separately.

### Can I require verification at registration only?

Yes. Enable the module, enable **Need Auth Code Validation On New Customer Registration**, and leave **Need Auth Code Validation On Registered customers** set to **No**. A customer with a pending registration verification can still be asked to complete it.

### What if a customer loses their phone?

A customer with an unused [backup code](../security/backup-codes.md) can use it after entering their password. If no active codes remain, the store administrator can generate a replacement set from the customer record. The authenticator **Update** action asks for the code from the currently enrolled app.

### Who can forget a remembered browser?

The customer can use **My Account > Two-step authentication**. A store administrator with the appropriate customer and website permissions can also forget it from the customer edit page. See [Remembered browsers](../security/remembered-browsers.md).

### Can I enable 2FA for a headless storefront?

The module provides REST and GraphQL login challenges. A client must handle the challenge, send or request the selected code when needed, and complete verification before using the customer token. The storefront **Sending Email Link** selection uses an email code for these APIs. Remembered-browser consent is a storefront flow.

### Which storefront was checked for this guide?

The 5.0.8 guide covers Magento Open Source 2.4.8-p5 with Luma. Check the deployment requirements and test custom themes, checkout replacements or other editions against your own storefront. See [Requirements](../requirements.md).

### Where can I request support?

Use [Webkul HelpDesk](https://webkul.uvdesk.com/) for product support.
