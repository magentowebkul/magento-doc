# Configuration & Channels

Navigate to **Stores > Settings > Configuration > Webkul > One Time Password (OTP)** (or **Webkul Otp > Configuration** from the Admin sidebar) to configure OTP validation flows, email templates, Twilio SMS, and Meta WhatsApp Cloud API.

::: tip Master Enable Toggle
**Enable Module** defaults to **No**. All other configuration fields and groups (`Otp Email Settings`, `Twilio Auth`, and `WhatsApp Cloud API`) remain hidden until **Enable Module** is set to **Yes** (after [License Activation](/activation.html)).
:::

---

## 1. One Time Password (General Settings)

![One Time Password general configuration](/images/admin_otp_general.webp)

| Field | Scope | Default | Description |
|---|---|---|---|
| **Enable Module** | Website | `No` | Master enable/disable switch for all OTP features, dependent config groups, and the **Webkul Otp** sidebar menu. |
| **Need Otp Validation On New Customer Registration** | Website | `Yes` | Requires OTP verification before a new customer account is created. |
| **Need Otp Validation On Customer Login** | Website | `No` | Prompts customers for OTP verification when signing in. |
| **Need Otp Validation On Customer Forgot Password** | Website | `Yes` | Prompts customers for OTP verification when resetting their password. |
| **Need Otp Validation On Checkout** | Website | `Yes` | Requires OTP verification during checkout before an order is placed, helping prevent fake or spam orders. |
| **Add Payment methods for OTP Validations** | Global | `No Payment Information Required` | Visible when Checkout OTP is enabled. Select one or more specific payment methods that require mandatory OTP verification during checkout. |
| **OTP Expiry** | Global | `60` | Validity window in seconds (`60–300`; values outside range fall back to `60`). Expired OTPs are rejected and cannot be reused. |
| **Resend OTP Time** | Global | `30` | Cooldown before the **Resend OTP** button reappears (`30–60` seconds; values outside range fall back to `30`). |
| **Dial Code Cache Time** | Global | `86400` | Cache lifetime in seconds for country dialing codes (`webkul_otp_dial_codes_cache`). |

---

## 2. Otp Email Settings

![Otp Email Settings configuration](/images/admin_otp_email.webp)

Select the transactional email templates used for each OTP flow (defaults are provided by `etc/email_templates.xml`):

* **Select Otp Notification Template at time of New Registration** (`otp_emailsettings_otp_notification`)
* **Select Otp Notification Template at time of Checkout** (`otp_emailsettings_otp_checkout_notification`)
* **Select Otp Notification Template at time of Forgot Password** (`otp_emailsettings_otp_forgot_password_notification`)
* **Select Otp Notification Template at time of Login** (`otp_emailsettings_otp_login_user_notification`)

---

## 3. Twilio Auth & Delivery Channel (`Send Otp Via`)

The **Twilio Auth** group controls mobile phone-number verification and chooses the active OTP delivery channel:

| Field | Scope | Description |
|---|---|---|
| **Enable Mobile Verification** | Website | Enables the **Dialing Code** + **Default Phone Number** fields on storefront registration/account edit and allows phone-number login. When **No**, OTPs are sent exclusively via Email. |
| **Send OTP Email In Failure** | Website | Visible for SMS/WhatsApp channels. Automatically falls back to sending the OTP via Email if SMS or WhatsApp delivery fails. |
| **Send Otp Via** | Website | Selects the OTP delivery channel: **Mobile (SMS)**, **WhatsApp**, **Email**, **Mobile (SMS) & Email**, or **WhatsApp & Email**. |

### Twilio SMS Fields (Shown for `Mobile (SMS)` & `Mobile (SMS) & Email`)

![Twilio Auth SMS configuration](/images/admin_otp_twilio.webp)

* **Auth Id** *(Global, encrypted)* — Live Twilio Account SID (`AC...`).
* **Token** *(Global, encrypted)* — Live Twilio Auth Token.
* **Message** *(Global)* — SMS body template containing `{otp}` (default: `Your One Time Password is {otp}.`).
* **Sender Number** *(Global)* — Your live Twilio SMS-capable phone number in E.164 format (e.g., `+1234567890`).

::: warning Do Not Use Twilio Test Credentials for Real SMS
Twilio Test Account SIDs and magic test sender numbers (`+15005550006`) only mock API responses (`status: queued`) and **never deliver SMS messages to real phones**. Always use Live Twilio credentials and a purchased SMS-capable number in production.
:::

---

## 4. WhatsApp Cloud API (Shown & Expanded for `WhatsApp` & `WhatsApp & Email`)

When **Send Otp Via** is set to **WhatsApp** or **WhatsApp & Email**, the **WhatsApp Cloud API** section appears and opens automatically:

![WhatsApp Cloud API configuration](/images/admin_otp_whatsapp.webp)

| Field | Default | Description |
|---|---|---|
| **Graph API Version** | `v21.0` | Meta Graph API version segment (e.g., `v21.0`). |
| **Phone Number ID** | — | Meta WhatsApp Business Phone Number ID from **Meta for Developers > WhatsApp > API Setup** (not the Business Account ID or phone number). |
| **Access Token** | — | Encrypted Meta Graph API Bearer token (use a System User permanent token with `whatsapp_business_messaging` and `whatsapp_business_management` permissions for production). |
| **Template Name** | `verification_login` | Approved `AUTHENTICATION` template name in WhatsApp Manager. |
| **Template Language** | `en` | Exact locale code of the approved template (e.g., `en` or `en_US`). |
| **Code Length** | `6` | Numeric OTP length (`4` to `6` digits). |
| **Developer Test Mode** | `No` | **Never enable on production.** Skips Meta Graph API calls and accepts **Test Mode Code** for offline testing. |
| **Test Mode Code** | `123456` | Fixed numeric OTP code (up to 6 digits) used while **Developer Test Mode** is **Yes**. |

### Obtaining Meta WhatsApp Cloud API Credentials

1. Create a **Business** app in [Meta for Developers](https://developers.facebook.com/) and add the **WhatsApp** product.
2. Open **WhatsApp > API Setup** to copy your **Phone Number ID** (for testing, add and verify your recipient number in the **To** list).
3. For production, create an **Admin System User** in [Meta Business Settings](https://business.facebook.com/settings), assign your App and WhatsApp Business Account, and generate a permanent token with **`whatsapp_business_messaging`** and **`whatsapp_business_management`**.
4. In **WhatsApp Manager > Message Templates**, create and submit an **Authentication** category template (one-time passcode with copy-code button) matching your **Template Name** and **Template Language**.
