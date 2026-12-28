# WhatsApp authentication

Customers receive a verification code at their registered WhatsApp number. In **Stores > Configuration > Webkul > Two Factor Auth**, enable the storefront module, choose which customer actions need verification, and set **Send Otp Via** to **WhatsApp**.

<img :src="$withBase('/images/admin-whatsapp-provider.png')" alt="WhatsApp Provider set to Meta Cloud API in Magento Admin">

## Connect Twilio

1. Choose **Twilio** under **WhatsApp Provider**. Set **Use Mobile Account SID and Auth Token** to **Yes** to reuse the SMS account, or select **No** and enter the separate Twilio account credentials.
2. Enter the **WhatsApp Sender Number** in international format and the **Twilio Content SID** of your template. The Content SID starts with `HX`.
3. For a two-variable Sandbox verification template, enter the store name in **Verification Label**. Leave it blank for a one-variable authentication template.
4. Save the configuration.

## Connect Meta Cloud API

1. Choose **Meta Cloud API** and enter the **Meta Phone Number ID** and **Meta Access Token** for your WhatsApp Business sender.
2. Enter the **Graph API Version**, including its `v` prefix. Set **Authentication Template Name** and **Template Language** to match an approved authentication template with a copy-code button.
3. Save the configuration.

## Verify a customer sign-in

Use a test customer whose saved phone number includes the country code and can receive WhatsApp messages. Sign in to the storefront, open the message, and enter the code in the verification prompt. When verification is required for new registrations, the registration form also requires a valid phone number.
