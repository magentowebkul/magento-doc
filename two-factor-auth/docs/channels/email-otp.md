# Email OTP authentication

Set **Send Otp Via** to **Email** in **Stores > Configuration > Webkul > Two Factor Auth**. Codes are sent through Magento's transactional email transport.

## New customer registration

When registration verification is enabled, the customer registers with an email address they can access. On the account verification page, enter the emailed code in **Enter The Auth Code** and select **Verify**.

## Existing customer sign-in

1. Enter the account email and password.
2. Open the verification email. Type or paste the whole code in **Enter The Auth Code**.
3. If the store offers [remembered browsers](../security/remembered-browsers.md), the customer can select the option on a personal device. Select **Submit** to finish verification.

<img :src="$withBase('/images/otp-desktop.png')" alt="Desktop code entry with Submit and the optional remembered-browser checkbox">

On mobile, submitting the empty form highlights the code field. Enter the code and submit again.

<img :src="$withBase('/images/otp-mobile-validation.png')" alt="Required-field message beneath the mobile code input">
