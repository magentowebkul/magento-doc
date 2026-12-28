# Admin customer recovery

Open **Customers > All Customers**, edit the customer's record, and open **Two Factor Auth**. This tab appears when the module is enabled. It shows the module's lockout status, failure count and any active backup codes.

## Unlock an account

Under **2FA Account Lockout Status**, check **Account Status** and **Failed Attempts**. The status is **LOCKED** with a remaining time, or **ACTIVE / UNLOCKED**.

When the customer is locked or has failed attempts, use **Unlock 2FA Account** to reset the failure counter and remove the lock. The action requires the **Webkul Two Factor Authentication** permission. The customer can then try signing in again using the store's normal verification flow.

## Generate replacement backup codes

If the customer has active codes, the tab lists the remaining codes. When no active codes remain, the tab shows **Generate backup codes**. The **Generate** action uses Magento’s root Admin resource (`Magento_Backend::admin`) and creates 12 replacement codes. The module then attempts to email that set to the customer's registered address.

If Magento displays **Unable to send mail**, check the active codes in the customer record and the store's email transport. Codes are saved before the email is sent.

## Forget a remembered browser

To revoke a browser, use **Remembered browsers** on the customer edit page. The role must have customer management access, the **Manage Remembered Customer Browsers** permission and access to the website. The customer can also use **Forget browser** in their own account. See [Remembered browsers](remembered-browsers.md).
