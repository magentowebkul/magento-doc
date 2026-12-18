# Customer Storefront Guide

Once enabled in Magento Admin, **Magento 2 One Time Password (OTP)** protects customer flows seamlessly across the storefront regardless of whether **Email**, **Twilio SMS**, or **Meta WhatsApp Cloud API** is active.

---

## 1. Customer Registration

On **Create New Customer Account** (`/customer/account/create/`), when **Enable Mobile Verification** is **Yes**, customers select their country **Dialing Code** and enter a unique **Default Phone Number**:

![Storefront customer registration with Dialing Code and Default Phone Number](/images/storefront_registration.webp)

Clicking **Create an Account** validates the form, generates a numeric OTP, sends it through the configured channel (for example, WhatsApp), and opens the **OTP Verification** modal with an expiry countdown and **Resend OTP** button:

![Storefront OTP Verification modal during customer registration](/images/storefront_registration_otp_modal.webp)

After entering the valid code and clicking **Submit**, the single-use OTP is consumed (so it cannot be reused again) and the account is created and logged in. If the code expires before submission, the customer can request a fresh OTP after the **Resend OTP Time** cooldown elapses.

---

## 2. Customer Login

On **Customer Login** (`/customer/account/login/`), the username input adapts automatically to **Send Otp Via**:
* **`Mobile (SMS)` / `WhatsApp`**: Displays **Phone Number** (`+countrycode` + digits, e.g. `+917080281021`).
* **`Mobile (SMS) & Email` / `WhatsApp & Email`**: Allows signing in with either **Email or Phone Number**.
* **`Email`**: Uses standard **Email**.

![Storefront customer login with phone number authentication](/images/storefront_login.webp)

When **Need Otp Validation On Customer Login** is **Yes**, submitting valid credentials opens the OTP verification modal before completing login. The same flow also applies to the **Checkout Sign-In** modal and shipping-step login.

---

## 3. Forgot Password

On **Forgot Your Password?** (`/customer/account/forgotpassword/`), customers enter their phone number (or email/phone depending on configuration):

![Storefront forgot password with phone number input](/images/storefront_forgot_password.webp)

When **Need Otp Validation On Customer Forgot Password** is **Yes**, submitting the form verifies the OTP through the modal before sending the Magento password reset link.

---

## 4. Checkout & Multishipping

When **Need Otp Validation On Checkout** is **Yes** and the customer selects a payment method configured under **Add Payment methods for OTP Validations**:
* Clicking **Place Order** (or the **PayPal Express** button) triggers the checkout OTP modal using the customer's email and billing address **Telephone** + **Country** dialing code.
* The order is placed only after the OTP is verified via `/otp/index/validate`.

::: tip Billing Telephone Format on Checkout
Because checkout builds the international recipient from the billing address country dialing code plus **Telephone**, customers should enter their local mobile number without a leading `0` or duplicated country code (or include the full `+countrycode...` prefix).
:::
