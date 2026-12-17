# Analytics Dashboard

The **Analytics Dashboard** shows your store's key numbers, sales trends and store health in the Magento Admin. You do not need to open Power BI to see them.

Go to **Power Bi > Analytics Dashboard**.

![Analytics Dashboard](/images/analytics-overview.webp)

---

## 1. Connection Status

The top of the page shows:

- **Connected** or **Disconnected:** Whether Magento can reach your Power BI account right now.
- **Data:** How fresh your Power BI data is, based on the last successful push. **No sync data** means nothing has been sent yet.
- **Datasets Synced:** How many datasets have received data.

---

## 2. Initial Setup Tracker

A setup tracker guides new stores through five steps. Each step turns green when it is done:

| Step | Done when |
| --- | --- |
| **Connect** | Your Azure credentials are saved and Magento is connected to Power BI. |
| **Workspace** | A workspace exists. |
| **Dataset** | A dataset has been created. |
| **Sync Data** | Store data has been sent to Power BI. |
| **Reports** | A Power BI report has been imported. |

When all steps are complete, the tracker folds away to save space.

---

## 3. Key Numbers

Cards show totals for the **last 30 days**:

- **Total Revenue:** Total of invoiced orders, not counting refunds.
- **Total Orders:** Number of orders placed.
- **Avg Order Value:** Total revenue divided by the number of orders.
- **Total Customers:** Number of customer accounts.
- **Total Products:** Number of products in your catalog.
- **Orders Today:** Orders placed today.

Under revenue and orders, a green or red percentage compares the last 30 days with the 30 days before.

---

## 4. Sales Trend, Smart Insights and Store Health

![Sales trend, insights and store health](/images/analytics-sales-trend.webp)

- **Sales Trend (Last 30 Days):** Daily revenue and order count on one chart.
- **Smart Insights:** Short tips about your store, for example **Revenue up 100%**, **Refund rate above benchmark** or **orders awaiting fulfillment**.
- **Store Health:**
  - **Refund Rate:** Share of orders with refunds.
  - **Revenue / Customer:** Average lifetime value of a customer.
  - **Returning %:** Share of customers who ordered more than once.
  - **Low Stock:** Products that need reordering.

---

## 5. Charts

![Analytics charts](/images/analytics-charts.webp)

| Chart | What it shows |
| --- | --- |
| **Orders by Status** | Orders split by status, such as Pending, Processing, Complete and Closed. |
| **Top 5 Products by Revenue** | Your five best-selling products by revenue. |
| **Revenue by Payment Method** | Revenue grouped by payment method. |
| **Customer Growth (12 Months)** | New customers each month for the last year. |

---

## 6. Recent Sync Activity and Quick Actions

![Recent sync activity and quick actions](/images/analytics-recent-activity.webp)

- **Recent Sync Activity:** The latest data pushes, with the data type, status, rows, duration and date. Click **View All Logs** to open [Sync Logs](/monitoring/sync-logs.md).
- **Quick Actions:** Shortcuts to Power BI, reports, datasets, syncing, data loads, logs, settings, workspaces and tables.
