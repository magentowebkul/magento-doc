# Troubleshooting

Use the table below to diagnose common configuration, SMS, WhatsApp, and cache issues.

---

## Common Issues & Fixes

| Symptom / Error | Likely Cause | Resolution |
|---|---|---|
| *"Please verify the One Time Password (OTP) license first."* when saving **Enable Module = Yes** | `Webkul_Base` license gate (`ConfigEnableGate`) blocks enabling unverified modules. | Activate your license under **Stores > Settings > Configuration > Webkul > Module License**, verify status is **VERIFIED**, then enable the module. |
| **Webkul Otp** sidebar menu is missing | **Enable Module** (`otp/enable/otp_enable`) is **No** (`dependsOnConfig="otp/enable/otp_enable"`). | Go to **Stores > Settings > Configuration > Webkul > One Time Password (OTP)**, set **Enable Module** to **Yes**, and flush cache. |
| Twilio SMS returns success (`queued`) or 403 error, but no SMS arrives on phone | **Twilio Test Credentials** (`AC...` test SID) or magic test number (`+15005550006`) are configured instead of Live credentials, or sender number lacks `+` E.164 format. | Enter **Live** Twilio Account SID & Auth Token and a Twilio-purchased SMS-capable number in `+...` format. On Twilio Trial accounts, also verify the recipient phone in Twilio Verified Caller IDs. |
| WhatsApp OTP fails to send (`var/log/wk-otp.log` shows Meta Graph API error) | Invalid **Phone Number ID**, expired 24-hour token, unapproved template, locale mismatch, or recipient not in Meta sandbox **To** list. | Verify **Phone Number ID** (not Business Account ID), use a permanent System User token, match **Template Name** and **Template Language** (e.g., `en` vs `en_US`) to an approved `AUTHENTICATION` template, and ensure the recipient is verified if using Meta's test number. |
| Meta error `132000` / `131008` / `132012` (parameter mismatch) | Selected template is a parameterless template (e.g., `hello_world`) instead of an `AUTHENTICATION` OTP template. | Create and approve an **Authentication** template in WhatsApp Manager that accepts the OTP parameter in body/button. |
| Checkout OTP fails on WhatsApp or SMS for a local number | Customer entered a leading `0` (e.g., `07080281021`) or country code without `+` (e.g., `917080281021`) in billing Telephone, so Magento prepended `+callingCode` again. | Enter local digits without leading `0` (or include the full `+` E.164 prefix) in the billing Telephone field. |
| Email OTP or fallback email fails (`Unable to send mail`) | Magento `sendmail` / SMTP transport is not working on the host. | Configure valid SMTP settings under **Stores > Configuration > Advanced > System > Mail Sending Settings**. |

---

## Diagnostic Commands

Check `Webkul_Otp`'s dedicated log file for WhatsApp Cloud API responses and Developer Test Mode notices:

```bash
tail -n 100 var/log/wk-otp.log
```
<ExplainCode explanation="Displays recent WhatsApp Cloud API HTTP errors (with masked recipient phone numbers) and Developer Test Mode warnings logged by Webkul\\Otp\\Logger\\Logger." />

Clear compiled caches after changing configuration or upgrading:

```bash
php bin/magento cache:flush
```
<ExplainCode explanation="Clears config, layout, block_html, full_page, and webkul_otp_dial_codes_cache caches so Admin and Storefront changes take effect immediately." />
