# Email verification link

Choose **Sending Email Link** under **Stores > Configuration > Webkul > Two Factor Auth > Send Otp Via**. Magento sends the link through the store's transactional email transport. **Auth Code Expiry** sets its lifetime in seconds.

## New customer registration

When registration verification is enabled, the customer enters their registration details, submits the form and opens the message at the address they supplied. Following the valid link completes the module's verification and takes the customer to their account.

## Existing customer sign-in

The customer enters their account email and password. If the website offers [remembered browsers](../security/remembered-browsers.md), the **Send verification link** dialog lets them select the browser option before requesting the email. Open the link in that same browser to remember it.

A successfully used link is consumed. If a link has expired, request another one and use the latest message. REST and GraphQL customer-token flows use an email code when this storefront channel is selected.
