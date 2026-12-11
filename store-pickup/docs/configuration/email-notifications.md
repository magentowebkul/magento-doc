# Email Notification Settings

In **Shipping Methods → Store Pickup**, expand **Email Notification Settings**.

| Field | Default | What it controls |
|---|---|---|
| Enable Pickup Scheduling Notification Emails | Yes | Sends the customer a pickup schedule or schedule update. |
| Pickup Scheduling Email Template | Order Scheduling Email | Selects the customer scheduling template. Visible when scheduling emails are enabled. |
| Enable Pickup Handover Confirmation Emails | Yes | Sends a confirmation after successful pickup. |
| Pickup Handover Email Template | Order Pickup Handover Confirmation Email | Selects the confirmation template. Visible when handover emails are enabled. |

The scheduling email can include the location, pickup time, and six-digit verification code. The selected store also has a separate new-order notification sent to its configured email address.

<a class="doc-image-link" :href="$withBase('/images/email-settings.webp')">
  <img :src="$withBase('/images/email-settings@1x.webp')" alt="Pickup scheduling and handover email settings" loading="lazy">
</a>
