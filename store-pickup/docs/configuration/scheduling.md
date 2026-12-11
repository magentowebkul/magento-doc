# Order Scheduling & Expiry Automation

In **Shipping Methods → Store Pickup**, expand **Order Scheduling & Expiry Automation**.

| Field | Default | What it controls |
|---|---|---|
| Enable Auto-Scheduling for Orders | Yes | Sets a collection time when a pickup order is placed. The scheduler looks for a valid time using store hours, breaks, and closures. |
| Auto-Schedule Pickup Window (Hours) | 24 | The number of hours after placement used as the starting point for the schedule. Appears when auto-scheduling is enabled. |
| Auto-Cancel Uncollected Expired Orders | Yes | Lets Magento cron process overdue pickup records and cancel orders where Magento permits cancellation. |
| Auto-Refund Paid Orders on Expiry | Yes | Attempts a credit memo refund with return to stock when an overdue order has an invoice and Magento permits a credit memo. Appears when auto-cancel is enabled. |

The expiry job runs hourly. Review expired orders and their history to confirm which actions succeeded. Use [Reschedule Pickup](../operations/pickup-orders.md) before the collection time passes when a customer needs longer.

<a class="doc-image-link" :href="$withBase('/images/scheduling-settings.webp')">
  <img :src="$withBase('/images/scheduling-settings@1x.webp')" alt="Scheduling and expiry settings" loading="lazy">
</a>
