# Customer two-factor authentication

The merchant chooses how to verify customers and where verification is required. The customer registers or enters their account password, then completes the additional verification requested by the store. Magento Admin sign-in has its own authentication settings.

## Choose a verification method

| Method | What the customer does |
| --- | --- |
| [Email](channels/email-otp.md) | Enters a code sent to their account email. |
| [Sending Email Link](channels/email-link.md) | Opens the verification link in their inbox. |
| [Mobile](channels/mobile-sms.md) | Enters a code received by SMS. |
| [WhatsApp](channels/whatsapp.md) | Enters a code sent through Twilio or Meta Cloud API. |
| [Push Notification](channels/push-notification.md) | Allows browser notifications and enters the delivered code. |
| [TOTP/Authenticator](channels/totp-authenticator.md) | Enrolls an authenticator app and enters its current code. |

## Choose when customers verify

The module and both registration and registered-customer verification are off by default. Enable the module and set the two policies independently. Registered-customer sign-in includes the standard account form, the authentication popup and checkout sign-in. See [Admin configuration](configuration/admin-config.md).

Version **5.0.8** adds [remembered browsers](security/remembered-browsers.md). A merchant can offer 7 or 30 days on a website, and each customer chooses whether to remember their browser after verification. **Ask at every sign-in** is the default.

## Help customers recover access

Enable [single-use backup codes](security/backup-codes.md) if shoppers should be able to sign in after losing access to their primary factor. Configure [lockout protection](security/lockout-protection.md) to set the failed-attempt threshold and lock duration. Authorized store staff can [unlock an account or generate replacement codes](security/admin-management.md).
