# Backup recovery codes

Backup codes let a customer complete sign-in after entering their password if their usual verification method is unavailable. Each code works once.

## Enable backup codes

Open **Stores > Configuration > Webkul > Two Factor Auth**, enable the storefront module and set **Enable Login Using Backup Codes** to **Yes**. Save the configuration. Backup-code sign-in is off by default.

## Save the first set

When a signed-in customer has completed verification and backup codes are enabled, the storefront can display the **Backup Codes** dialog. The first time it does so, the module creates 12 eight-digit codes if the customer has no previous set. Choose **Copy Backup Codes** and store the copy somewhere the customer can access if they lose their primary device.

<img :src="$withBase('/images/recovery-mobile-redacted.png')" alt="Mobile Backup Codes dialog with the code digits hidden">

The digits are hidden in this screenshot. The storefront shows this dialog once. Email delivery applies to the separate **Generate** action in Magento Admin.

## Use a code

1. Sign in with the account email and password.
2. When **Sign in another way** is available, select it and enter one unused backup code.
3. Select **Submit**. Successful verification consumes that code and clears the customer's remembered browsers.

If the customer uses the last code, the storefront prompts them to contact the store administrator. For the replacement procedure, see [Admin customer recovery](admin-management.md).
