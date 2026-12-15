# Logging, digests and alerts

Open **Stores → Configuration → Webkul → CloudFlare Turnstile → Notifications**.

## Retain activity

**Enable Logging** starts at **Yes**. Set **Log Retention (days)** according to your store policy. The default is 90 days. Reports and failure alerts use the stored events.

## Send a digest

1. Set **Enable Email Digest** to **Yes**.
2. Choose **Daily**, **Weekly** or **Monthly** for **Email Digest Cadence**. The scheduler waits 1, 7 or 30 days respectively between successful sends.
3. Enter **Digest Recipient Email**. Save, then use **Test Email** and check the destination mailbox.

The digest compares the most recent seven days with the preceding seven days. Cadence changes the delivery interval.

![Notifications with logging, email digest and webhook settings](/images/admin-notifications.webp)
