# Sync Logs

**Sync Logs** show every time a [Load Profile](/data/load-profiles.md) sent data to Power BI. Use them to check that your data arrived, and to find out why a push failed.

Go to **Power Bi > Sync Logs**. The page is titled **Data Load Execution Logs**.

![Data Load Execution Logs](/images/sync-logs.webp)

---

## Grid Columns

| Column | What it shows |
| --- | --- |
| **Log ID** | The number of the log entry. |
| **Profile ID** | The Load Profile that ran. Match it with the ID in the Load Profiles grid. |
| **Start Time** | When the push started. |
| **End Time** | When the push finished. |
| **Duration** | How long the push took, in seconds. |
| **Rows Exported** | How many rows were sent to Power BI. |
| **Status** | **SUCCESS** or **FAILED**. |
| **Errors/Message** | Why the push failed. Empty when it worked. |

---

## What to Do When a Push Fails

1. Read the **Errors/Message** column.
2. Check that Magento is still connected to Power BI. See [Module Configuration](/setup/configuration.md).
3. Check the profile's workspace, dataset and table. See [Load Profiles](/data/load-profiles.md).
4. Run the profile again with **Run Now**.

[Abandoned Carts](/data/abandoned-carts.md) exports bypass the retry queue. Correct any error and run Full Sync again. Other queued pushes that fail because Power BI is busy are retried automatically from the [Retry Queue](/monitoring/retry-queue.md).

::: tip
To keep the list short, log entries older than 7 days are removed automatically.
:::
