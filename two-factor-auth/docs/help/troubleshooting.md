# Troubleshooting Guide

Common questions and resolution steps for **Magento 2 Two Factor Authentication**.

---

## Checking a delivery attempt

For a missing message, first confirm the store's **Send Otp Via** selection and check the provider's delivery history. An accepted request can still fail downstream before the customer receives it.

Starting in **5.0.8**, a Magento developer can enable the optional delivery monitor in a custom module loaded after `Webkul_TwoFactorAuth`. Add this type declaration inside the custom module's `etc/di.xml` configuration and deploy the DI change through the store's normal process.

```xml
<type name="Webkul\TwoFactorAuth\Model\OtpDelivery">
    <plugin name="webkul_2fa_delivery_monitor"
            type="Webkul\TwoFactorAuth\Plugin\Model\DeliveryMonitor"
            disabled="false"/>
</type>
```

Search Magento's configured application log for `Customer verification delivery`. Each entry records only the channel and the dispatch outcome, `accepted` or `failed`. A failed dispatch can also mean the shopper requested another code during the resend delay. The monitor is disabled by default.

For WhatsApp, search for `WhatsApp OTP delivery failed.` and check the provider and reason. A rejected Meta request can also include the HTTP status and numeric Meta error code. Verify the sender account, approved template and language against the [WhatsApp settings](../channels/whatsapp.md).

---

## The customer did not receive an SMS

For the default Twilio transport, check **Auth Id**, **Token**, **Sender Number** and the customer's number including its country code. Confirm that **Message** includes `{auth_code}`, that the sender can deliver to the destination, and that the required SDK is installed. If the store uses a custom SMS provider, check that provider's setup and delivery history. See [Mobile SMS](../channels/mobile-sms.md).

## The account is locked

Check the remaining lock time shown to the customer. An authorized administrator can open **Customers > All Customers**, edit the customer, and review **Two Factor Auth**. If **Unlock 2FA Account** is available, use it to reset the lock. See [Admin customer recovery](../security/admin-management.md).

## The authenticator code is rejected

Use the current entry for the correct store and customer. Enter a new code if the displayed one is about to change. If successive codes fail, check the phone's automatic time setting and ask the store operator to check the Magento server's clock. See [Authenticator app](../channels/totp-authenticator.md).

## A push notification did not appear

Verify that the shopper's browser supports notifications on the HTTPS storefront and that the shopper has allowed notifications for that site. Check the Firebase project credentials and browser registration for that account. See [Push notifications](../channels/push-notification.md).

## The customer lost access to their primary factor

Use **Sign in another way** if an unused backup code is available. If the stored set is exhausted, an administrator can [generate replacement codes](../security/admin-management.md). A successful backup-code sign-in also clears the customer's remembered browsers.
