# Smart Alerts

**Smart Alerts** watch your key business numbers and send you an email when one crosses a limit you set. For example, get an email when daily sales drop below a target or when too many products are low in stock.

Alerts are checked automatically every few minutes through Magento cron.

---

## View Alerts

Go to **Power Bi > Smart Alerts**. The grid shows each alert's **Name**, **Metric**, **Threshold Type**, **Last Triggered**, **Total Triggers** and **Status**.

![Smart Alerts grid](/images/alerts-grid.webp)

Click **Select** on a row to see its actions:

| Action | What it does |
| --- | --- |
| **Edit** | Open the alert to change it. |
| **Test Alert** | Check the alert now, without waiting for the cooldown. If the condition is met, the email is sent. The result appears in [Alert History](/monitoring/alert-history.md). |
| **Delete** | Remove the alert. |

![Alert actions](/images/alert-actions.webp)

---

## Add an Alert

1. Click **Add New Alert**.
2. Fill in the alert details and notification settings described below.
3. Click **Save Alert**.

![New alert](/images/alert-general.webp)

![Notification settings](/images/alert-notification.webp)

The message **You saved the alert.** appears and the alert is listed in the grid.

![Alert saved](/images/alert-saved.webp)

---

## Field Reference

### 1. Enable Alert
* **Options**: `Yes` / `No`
* **Default**: `Yes`
* **Description**: Turns the alert on or off.

### 2. Alert Name
* **Type**: Text field (required)
* **Description**: A name that describes the alert, for example `Critical Low Stock Alert`.

### 3. Metric
* **Type**: Dropdown (required)
* **Description**: The number to watch:

| Metric | What it measures |
| --- | --- |
| **Order Count** | Number of orders placed. |
| **Total Sales** | Total sales amount. |
| **Average Order Value (AOV)** | Average amount per order. |
| **Refund Rate (%)** | Share of orders that were refunded. |
| **Low Stock Count** | Number of products low in stock. |
| **Sync Failure Count** | Number of failed data pushes to Power BI. |

### 4. Time Window
* **Options**: `Last Hour` / `Last 24 Hours` / `Last 7 Days` / `Last 30 Days`
* **Description**: The period the metric is measured over.

### 5. Condition
* **Options**: `Alert when Above` / `Alert when Below` / `Alert when Outside Range`
* **Description**: When the alert fires. **Outside Range** fires when the value is below the minimum or above the maximum.

### 6. Threshold / Min Value
* **Type**: Number (required)
* **Description**: The limit that triggers the alert. For **Outside Range**, this is the lowest allowed value.

### 7. Max Value
* **Type**: Number
* **Description**: The highest allowed value. Used only with **Alert when Outside Range**.

### 8. Cooldown (Minutes)
* **Type**: Number (required)
* **Default**: `60`
* **Description**: How long to wait before the same alert can fire again. This stops repeat emails for the same problem.

### Notification Settings

### 9. Recipients
* **Type**: Text field (required)
* **Description**: Email addresses that receive the alert. Separate several addresses with commas, for example `inventory@mystore.com, warehouse@mystore.com`.

### 10. Email Subject
* **Type**: Text field
* **Description**: The email subject. Leave it blank to use the default. You can use `{metric}`, `{value}` and `{threshold}` to add the alert's details, for example `Warning: {metric} has exceeded the limit`.

### 11. Email Body
* **Type**: Text area
* **Description**: The email message. Leave it blank to use the default. You can use the same `{metric}`, `{value}` and `{threshold}` placeholders.

---

## Example

To get an email when fewer than 5 orders are placed in a day:

| Field | Value |
| --- | --- |
| Metric | Order Count |
| Time Window | Last 24 Hours |
| Condition | Alert when Below |
| Threshold / Min Value | 5 |
| Cooldown (Minutes) | 1440 |
| Recipients | manager@mystore.com |

::: tip
Smart Alerts send email. Make sure your store can send email, or the alert shows **Failed** in [Alert History](/monitoring/alert-history.md).
:::
