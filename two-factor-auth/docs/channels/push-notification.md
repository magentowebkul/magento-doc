# Browser push notifications

Select **Push Notification** under **Stores > Configuration > Webkul > Two Factor Auth**. Configure the Firebase project, upload the service account JSON and complete the required browser application fields. See [Firebase setup](../setup/firebase-setup.md).

## Receive a code

1. Use a browser that supports notifications for the store's HTTPS address. When prompted, allow notifications for this site. If the store asks to register the browser for the account, confirm the choice.
2. During registration or a sign-in that requires verification, check the browser or operating system's notifications for the code.
3. Enter the code in the storefront. Select **Verify** on the account verification page or **Submit** in the sign-in dialog.

If no notification appears, check the permission for the same site and browser profile. A browser remembered for sign-in and a browser registered for push delivery are separate settings. For delivery checks, see [Troubleshooting](../help/troubleshooting.md).
