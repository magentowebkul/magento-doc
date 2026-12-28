# Mobile SMS authentication

For the built-in Twilio transport, choose **Mobile** under **Stores > Configuration > Webkul > Two Factor Auth > Send Otp Via**. Set the account SID, token, message and registered sender number. Keep `{auth_code}` in the **Message** field. See [Twilio setup](../setup/twilio-setup.md).

## Register with a mobile number

When the store requires SMS verification for registration, the customer selects a country calling code and supplies a valid, unused phone number. A missing or invalid required number prevents registration from proceeding. After submitting the form, enter the SMS code on the account verification page and select **Verify**.

## Sign in with SMS

Sign in with the account email and password. When the store requests verification, enter the code sent to the registered number and select **Submit**. If the customer did not receive a code, check the destination and follow the [delivery troubleshooting steps](../help/troubleshooting.md).

## Using another SMS provider

A Magento developer can supply another SMS transport for the **Mobile** channel in version **5.0.8**. Implement `Webkul\TwoFactorAuth\Api\SmsProviderInterface` in a custom module and configure a dependency injection preference for that interface in the custom module's `etc/di.xml`. Load the custom module after `Webkul_TwoFactorAuth`. The default implementation is `Webkul\TwoFactorAuth\Model\TwilioSmsProvider`.

The method `send(string $phone, string $message): bool` receives the destination and the formatted message. Return `true` when the provider accepts the message. Keep `{auth_code}` in the store's **Message** template so the module can insert the code before calling the provider. The same transport serves storefront and API SMS verification. The configuration validator requires the Twilio SDK for the built-in Twilio transport. A custom SMS provider with its own implementation can use its own dependencies. WhatsApp provider selection is configured separately.
