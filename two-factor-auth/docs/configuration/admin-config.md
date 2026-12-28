# Admin configuration

In Magento Admin, open **Stores > Configuration > Webkul > Two Factor Auth**. The role needs the **Webkul Two Factor Authentication** permission. Select the scope you want to change before saving.

## Set the customer policy

| Setting | Default | What it controls |
| --- | --- | --- |
| **Enable Module on Frontend** | No | Enables the module for customer verification. |
| **Need Auth Code Validation On New Customer Registration** | No | Requires verification for new storefront registrations. |
| **Need Auth Code Validation On Registered customers** | No | Requires verification when existing customers sign in. |
| **Enable Login Using Backup Codes** | No | Offers single-use backup codes for eligible customers. |
| **Remembered browsers** | Ask at every sign-in | At default or website scope, choose whether a customer can remember a browser for 7 or 30 days. Requires the module and registered-customer verification to be enabled. |
| **Trusted IP Addresses (Whitelist)** | Empty | Addresses or CIDR networks for which the store skips the customer 2FA challenge. Separate entries with commas or new lines. |
| **Maximum Failed 2FA Attempts** | 3 | Number of failed attempts that triggers the module lock. Set to 0 to turn off this module's lockout. |
| **Account Lockout Duration (Minutes)** | 15 | Time before the module lock expires. |
| **Auth Code Expiry** | 60 seconds | Lifetime for delivered codes and email links. Set from 60 to 300 seconds. |
| **Send Otp Via** | Email | The verification method the merchant selects for the store. |

<img :src="$withBase('/images/admin-remembered-browsers.png')" alt="Remembered browsers setting in Magento Admin">

## Configure the selected method

| Selection in **Send Otp Via** | What to configure |
| --- | --- |
| **Mobile** | For the default SMS provider, enter **Auth Id**, **Token**, **Message** and **Sender Number**. The message must include `{auth_code}`. See [Mobile SMS](../channels/mobile-sms.md). |
| **WhatsApp** | Choose **Twilio** or **Meta Cloud API** and complete that provider's fields. See [WhatsApp authentication](../channels/whatsapp.md). |
| **Email** | Use the store's transactional email sender to deliver an [email code](../channels/email-otp.md). |
| **Sending Email Link** | Use the store's transactional email sender to deliver a [verification link](../channels/email-link.md). |
| **Push Notification** | Enter **Auth JSON File**, **FCM Storage Bucket** and **Measurement Id** at **Default Config**. Supply the Firebase project fields, service account JSON and web push configuration. See [Firebase setup](../setup/firebase-setup.md). |
| **TOTP/Authenticator** | Set **Title for TOTP Auth** to the issuer name customers should see in their app. The module ships without a prefilled title. See [Authenticator app](../channels/totp-authenticator.md). |

Select **Save Config**. If Magento marks the configuration cache invalid, refresh it in **System > Cache Management**. Test the selected policy on the intended website with a customer account.
