# Alert History

**Alert History** lists every time a [Smart Alert](/monitoring/smart-alerts.md) was triggered or tested, so you can see what happened and whether the email was sent.

Go to **Power Bi > Alert History**.

![Smart Alert History](/images/alert-history.webp)

---

## Grid Columns

| Column | What it shows |
| --- | --- |
| **Alert ID** | The alert that was checked. |
| **Metric** | The number that was watched, for example `total_sales` or `low_stock_count`. |
| **Evaluated Value** | The value of the metric at the time of the check. |
| **Threshold** | The condition and limit set in the alert, for example `below: 1000`. |
| **Recipients** | The email addresses the alert was sent to. |
| **Email Status** | The result (see below). |
| **Triggered At** | The date and time of the check. |

### Email Status

| Status | Meaning |
| --- | --- |
| **Sent** | The condition was met and the email was sent. |
| **Failed** | The condition was met, but the email could not be sent. Check your store's email settings. |
| **Condition Not Met** | The alert was tested, but the value was within the limit, so no email was sent. |
