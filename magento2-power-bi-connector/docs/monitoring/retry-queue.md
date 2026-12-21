# Retry Queue

The **Retry Queue** resends failed batches automatically when Power BI is busy or times out.

[Abandoned Carts](/data/abandoned-carts.md) bypasses this queue. Correct the error and rerun the full export to send the current list of carts.

Go to **Power Bi > Retry Queue**. The page is titled **Power BI Sync Retry Queue**.

![Power BI Sync Retry Queue](/images/retry-queue.webp)

---

## How Retries Work

- The queue is checked every 5 minutes through Magento cron.
- Each failed push is tried up to **5 times**.
- After each failure, the wait before the next try gets longer. This gives Power BI time to recover.
- If the push still fails after the last try, its status changes to **failed** and it is no longer retried.

---

## Grid Columns

| Column | What it shows |
| --- | --- |
| **ID** | The number of the queue entry. |
| **Entity** | The kind of data, for example orders. |
| **Dataset ID** | The Power BI dataset the data was going to. |
| **Table Name** | The Power BI table the data was going to. |
| **Attempts** | How many times it has been tried. |
| **Status** | **pending** (will be tried again) or **failed** (no more tries). |
| **Failure Reason** | Why the last try failed. |
| **Next Retry At** | When the next try is planned. |

---

## Actions

Select one or more entries and open **Actions**:

- **Retry:** Try the selected entries again now.
- **Delete:** Remove the selected entries from the queue.

::: tip
If entries keep failing, check the connection in [Module Configuration](/setup/configuration.md) and the error in [Sync Logs](/monitoring/sync-logs.md). Fix the cause, then use **Retry**.
:::
