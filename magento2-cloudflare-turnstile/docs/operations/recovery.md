# Emergency recovery

Use temporary recovery when an authorized visitor cannot complete Turnstile. Confirm the visitor’s identity and the IP seen by Magento first. Anyone sharing that outbound IP may be affected during the recovery period.

## Generate a single-use link

1. Open **Stores → Configuration → Webkul → CloudFlare Turnstile → Emergency Recovery / Bypass**.
2. Set **Recovery Token TTL (minutes)** and save. The default is **30**.
3. Enter the affected IP and click **Generate Recovery Link**.

   ![Emergency Recovery / Bypass settings](/images/admin-emergency-recovery.webp)

4. Send the link privately to the intended recipient. Ask them to open it from the same network before it expires.
5. After the storefront confirms temporary access, retry the original action. Correct the underlying configuration and confirm normal verification resumes after expiry.

The token expires if unused. Activating it starts a separate temporary exemption for the configured duration. A used, expired or mismatched link cannot activate recovery. A network change may require a new link.

## Recover when Admin access is unavailable

If nobody can sign in to the Admin, ask your developer or hosting provider to create a recovery link for the affected IP address from the server.

The module attempts to notify the store’s general contact email about recovery actions. Keep links out of public tickets and logs. Recovery does not reset a password or remove an entry from [Blocked Usernames](/configuration/usernames.md).
