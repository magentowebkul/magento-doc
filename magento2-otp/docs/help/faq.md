# Frequently Asked Questions

### Can I use WhatsApp OTP without a Twilio account?
**Yes.** Set **Enable Mobile Verification** to **Yes** and **Send Otp Via** to **WhatsApp** (or **WhatsApp & Email**). Twilio fields (**Auth Id**, **Token**, **Message**, **Sender Number**) automatically hide and are no longer required when saving configuration.

### Do I need Meta WhatsApp credentials to test in Developer Test Mode?
**No.** Set **Send Otp Via** to **WhatsApp**, set **Developer Test Mode** to **Yes**, and configure **Test Mode Code** (default `123456`). Magento skips calling Meta's API, logs a test-mode notice to `var/log/wk-otp.log`, and accepts the fixed test code in the OTP verification modal. Disable **Developer Test Mode** before going live.

### Do I need credentials for Meta's WhatsApp Test Number (Sandbox)?
**Yes.** When **Developer Test Mode** is **No**, you must enter the **Phone Number ID**, an **Access Token**, and an approved **Authentication** template (**Template Name** and **Template Language**) from Meta for Developers, and add your test recipient number to Meta's **To** list.

### Can an expired or already-used OTP be reused?
**No.** Each OTP is single-use, bound to the customer's email/request, and deleted immediately upon verification. Expired codes (past **OTP Expiry**, `60–300` seconds) are rejected, and customers must click **Resend OTP** to generate a new code.

### Can I require OTP only for specific payment methods at checkout?
**Yes.** Enable **Need Otp Validation On Checkout** and select the specific payment methods under **Add Payment methods for OTP Validations** (such as Cash On Delivery or Check / Money Order). Orders using unselected payment methods proceed without prompting for an OTP.

### Does WhatsApp OTP work across Registration, Login, Forgot Password, and Checkout?
**Yes.** All storefront flows route through `Webkul\Otp\Controller\Index\Index`, so configuring **WhatsApp** or **WhatsApp & Email** applies across Registration, Login, Forgot Password, Checkout, Multishipping, and PayPal Express.

### What happens if **Enable Module** is set to **No**?
When **Enable Module** is **No**, all dependent configuration sections hide, the **Webkul Otp** Admin sidebar menu hides, and storefront OTP validation and phone-number login revert to standard Magento behavior.

### Where can I read more or get support?
* Official blog guide: [Magento 2 OTP Extension User Guide](https://webkul.com/blog/magento2-otp-extension/)
* Technical support: Open a ticket at [Webkul UVdesk Support](https://webkul.uvdesk.com/en/customer/create-ticket/) with your Magento version, module version (`5.0.5`), and relevant entries from `var/log/wk-otp.log`.
