# Set up Twilio for SMS or WhatsApp

Twilio is the built-in SMS provider and one of the two WhatsApp providers. Install the SDK for the channel you plan to use. [Channel requirements](/requirements.html)

## Connect an SMS sender

1. Open your Twilio Console and locate your **Account SID**, **Auth Token**, and an SMS-capable sender authorized for your destination.
2. In Magento Admin, open **Stores > Configuration > Webkul > Two Factor Auth**. Enable the storefront module and set **Send Otp Via** to **Mobile**.
3. Enter the values below and save the configuration.

| Magento field | Value |
| --- | --- |
| **Auth Id** | Twilio Account SID |
| **Token** | Twilio Auth Token |
| **Sender Number** | Your Twilio sender number in international format, including the leading `+` and country code |
| **Message** | The SMS text with the exact placeholder `{auth_code}`, for example `Your verification code is {auth_code}.` |

Sign in with a test customer whose account contains a phone number and verify that the received code opens the customer's account. If you use a Twilio trial, check which recipients and destinations your account can message. [Twilio trial restrictions](https://www.twilio.com/docs/messaging/guides/how-to-use-your-free-trial-account)

## Connect a WhatsApp sender

Choose **WhatsApp** under **Send Otp Via** and **Twilio** under **WhatsApp Provider**. The module can reuse the SMS account credentials or use a separate Twilio account. Enter the WhatsApp sender and content template in the WhatsApp-specific fields. [WhatsApp authentication](../channels/whatsapp.md)
