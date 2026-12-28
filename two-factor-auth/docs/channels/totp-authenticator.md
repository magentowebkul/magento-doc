# Authenticator app

In **Stores > Configuration > Webkul > Two Factor Auth**, set **Send Otp Via** to **TOTP/Authenticator**. Enter the store or issuer name in **Title for TOTP Auth** and save the configuration.

## Enroll and sign in

1. When the store first asks the customer to set up an authenticator, use the app's **add account** or scan function to scan the QR code on the storefront.
2. Enter the current six-digit code for the store. Select **Verify** on the account verification page, or **Submit** in the sign-in dialog.
3. On subsequent sign-ins that require verification, open the existing entry in the authenticator and enter its current code. The app generates the code locally.

## Replace an enrolled authenticator

1. Sign in and open **My Account > Two-step authentication**. In **Authenticator app**, select **Update**.
2. Enter the current authenticator code and select **Submit**.
3. On **Update an authenticator app**, scan the new QR code in the replacement app. Enter the code it generates and select **Verify**.
4. Look for **Authenticator app updated successfully.** Replacing the saved factor clears the customer's remembered browsers.

If the original authenticator is unavailable, an unused [backup code](../security/backup-codes.md) can complete sign-in when enabled. The **Update** flow still asks for the current authenticator code.
