# Account lockout and trusted IP addresses

Open **Stores > Configuration > Webkul > Two Factor Auth** to set the module's lockout policy for customer sign-in.

| Setting | Default | Effect |
| --- | --- | --- |
| **Maximum Failed 2FA Attempts** | 3 | Locks the account when its module failure count reaches the threshold. A value of 0 disables this counter's lockout. |
| **Account Lockout Duration (Minutes)** | 15 | Sets how long the module lock remains in effect. |

The module can count failed password sign-ins and incorrect verification codes. Where the sign-in flow reports remaining attempts, the customer sees how many remain. When the threshold is reached, the customer must wait for the lock to expire or contact the store. Magento's native password lockout settings also apply.

An authorized administrator can review **2FA Account Lockout Status** and select **Unlock 2FA Account** on the customer record. See [Admin customer recovery](admin-management.md).

## Trusted IP addresses

Enter individual IPv4 or IPv6 addresses or CIDR networks in **Trusted IP Addresses (Whitelist)**, separated by commas or line breaks. The module compares these entries with the address Magento resolves for the request. A matching address skips the customer 2FA challenge. The customer still signs in using their account credentials.
