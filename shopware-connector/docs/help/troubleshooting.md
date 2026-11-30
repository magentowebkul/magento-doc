# Troubleshooting

This guide addresses common questions and errors encountered when connecting Shopware 6 with Magento 2, setting up message queues, and synchronizing catalog data.

---

## 1. Message Queue Consumers Not Running

### Problem
Clicking **Import Product** or **Import Order** records items in temporary staging tables or displays a notification, but items never appear in the Magento catalog or order grids.

### Cause
Magento uses asynchronous message queues for Shopware imports. If background consumers are not active, messages remain unconsumed in the database queue.

### Solution
1. Start the queue consumers manually in your terminal to verify execution:
   ```bash
   php bin/magento queue:consumers:start swimport.importproduct &
   php bin/magento queue:consumers:start swimport.importorder &
   ```
   <ExplainCode explanation="Starts both consumers in the background. swimport.importproduct processes products; swimport.importorder processes orders." />

2. Verify running consumer processes:
   ```bash
   ps aux | grep queue:consumers:start
   ```
3. In production, configure **Supervisor** or systemd units to ensure consumers run persistently and restart automatically on failure.

---

## 2. Shopware API Authentication Failure

### Problem
Clicking **Save Store** or attempting to map categories fails with connection or unauthorized errors.

### Cause
* Incorrect Shopware Store URL (missing HTTPS or trailing slash mismatch).
* Invalid **Api Access Key** or **Api Secret Key**.
* Integration in Shopware 6 lacks administrator privileges or necessary resource permissions.

### Solution
1. Log into **Shopware 6 Admin** &rarr; **Settings** &rarr; **System** &rarr; **Integrations**.
2. Verify that the Integration is active and has administrator permissions (or full read/write permissions for catalog, orders, and sales channels).
3. Ensure the **Shopware Store Url** matches the exact public domain of your Shopware instance (e.g. `https://shopware.example.com`).
4. Re-enter the API Access Key and Secret Key in Magento Admin, then save the store.

---

## 3. Products Fail to Assign to Correct Category

### Problem
Imported products are assigned to the root or default category instead of their intended category.

### Cause
* The Shopware category was not mapped prior to importing products.

### Solution
1. Open **Shopware Magento Connect** &rarr; **Manage ShopWare Stores** &rarr; **Edit Store**.
2. Go to **Category Mapping** and ensure all relevant Shopware categories are mapped to corresponding Magento categories.
3. If products are already imported, use the **Assign to Category** mass action on the **Import Product From Shopware** tab to reassign them in bulk.

---

## 4. Investigating Log Files

Always consult these log files when diagnosing errors:

* **Store Edit Logs Tab**: Navigate to **Shopware Magento Connect** &rarr; **Manage ShopWare Stores** &rarr; **Edit** &rarr; **Check Logs** to view specific synchronization event failures.
* **Magento System Logs**: Check `var/log/system.log` and `var/log/exception.log` for Magento framework exceptions.
* **Cron Logs**: Check `var/log/magento.cron.log` to ensure Magento cron jobs are triggering as scheduled.
