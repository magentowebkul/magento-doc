# Sync Logs & Tracking

The **Check Logs** tab provides an integrated audit log for tracking synchronization events, API communications, and error details across all store operations.

---

## Accessing Sync Logs

1. Navigate to **Shopware Magento Connect** &rarr; **Manage ShopWare Stores**.
2. Click **Edit** on your configured store.
3. Select the **Check Logs** tab from the left sidebar.

---

## Logs Grid Overview

The logs grid records synchronization errors and diagnostic information:

| Column | Description |
|---|---|
| **Entity Id** | Internal log record ID. |
| **Log Message** | Detailed descriptive message explaining the error, missing attribute, or API status. |
| **Entity type** | The type of entity involved in the event (e.g. `product`, `order`, `category`, `customer`). |
| **Id** | External ID or entity reference from Shopware / Magento associated with the log entry. |

![Sync Logs Grid](/images/shopware-sync-logs.png)

---

## Managing Log Records

* **Delete Logs**: To clean up resolved or obsolete log entries, select the target rows using the checkboxes and choose **Delete** from the Mass Actions dropdown.
* **Troubleshooting with Logs**: If a product or order fails to import:
  1. Open the **Check Logs** tab for the affected store.
  2. Inspect the latest log entries for error messages (e.g., missing attribute set values, invalid tax rates, or API authentication timeouts).
  3. Resolve the underlying configuration and re-trigger the import.
