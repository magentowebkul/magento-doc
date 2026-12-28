# Remembered browsers

Starting in version **5.0.8**, a merchant can let customers remember a browser after verifying a storefront sign-in. On subsequent sign-ins with the same browser, the customer still enters their password. A remembered browser applies to the customer and website where it was saved. Clearing its storefront cookies or switching to another browser brings back the verification prompt when the policy requires it.

## Choose a duration

1. Open **Stores > Configuration > Webkul > Two Factor Auth** at the default or website scope.
2. Set **Enable Module on Frontend** and **Need Auth Code Validation On Registered customers** to **Yes**.
3. Under **Remembered browsers**, select **Ask at every sign-in** (the default), **7 days**, or **30 days**. Save the configuration.

<img :src="$withBase('/images/admin-remembered-browsers.png')" alt="Remembered browsers duration in the Magento Admin configuration">

Changing from **30 days** to **7 days** shortens existing entries on that website. The seven days run from the original verification date. A browser remembered ten days ago therefore needs verification on its next sign-in. Increasing the duration later leaves existing expiry dates in place. Selecting **Ask at every sign-in** clears the website’s remembered entries.

## Remember a personal browser

Open the storefront over HTTPS. At the verification prompt, select **Remember browser (7 days)** or **Remember browser (30 days)**, depending on the store's policy. For a code-based sign-in, enter the authentication code and select **Submit**. For an email link, confirm the choice before sending the link, then open it in the same browser. The checkbox starts unchecked. Select it only on a personal device.

<img :src="$withBase('/images/otp-desktop.png')" alt="OTP verification on desktop with the unchecked Remember browser (7 days) option above Submit">

## Forget a browser

- **Customer:** Open **My Account > Two-step authentication**. Under **Remembered browsers**, find the browser by its name and expiry date and select **Forget browser**.
- **Store administrator:** Open **Customers > All Customers**, edit the customer, and locate **Remembered browsers** on the customer edit page. Select the relevant website if prompted, then select **Forget browser**. The admin role needs customer management access, **Manage Remembered Customer Browsers**, and access to that website.

When the customer next signs in with that browser, the store applies its verification policy again.


## When account recovery clears remembered browsers

Using a single-use backup code, replacing the saved authenticator secret, or changing the saved verification phone number clears all remembered browsers for that customer across websites. Magento also clears them when it invalidates the customer's sessions, including after a password reset or change. The customer can remember a personal browser again after completing a new eligible verification.
