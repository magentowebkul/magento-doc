# Automatic Data Sync

**Automatic Data Sync** sends your store data to Power BI on a schedule, so your reports stay up to date without manual work.

::: warning Cron must be running
Scheduled syncs run through Magento cron. If cron is not running, nothing is sent. See [Installation](/installation.md).
:::

---

## View Sync Configurations

Go to **Power Bi > Automatic Data Sync**. The grid shows each configuration's **Name**, **Sync Mode**, **Frequency**, **Start Time**, **Last Run** and whether it is **Active**.

![Automatic Data Sync grid](/images/autosync-grid.webp)

Click **Select** on a row to **Edit** or **Delete** a configuration.

---

## Add a Sync Configuration

1. Click **Add New Sync Config**.
2. Fill in the fields described below.
3. Click **Save Profile**.

![New Auto Sync Configuration](/images/autosync-add.webp)

A success message appears and the configuration is listed in the grid.

![Configuration saved](/images/autosync-saved.webp)

---

## Field Reference

### Basic Information

#### 1. Profile Name
* **Type**: Text field (required)
* **Description**: A name for this schedule, for example `Hourly Product & Inventory Sync`.

#### 2. Enable Configuration
* **Options**: `Yes` / `No`
* **Default**: `Yes`
* **Description**: Turns this schedule on or off.

### Schedule Configuration

#### 3. Sync Mode
* **Options**: `Full Sync (Overwrite)` / `Incremental Sync` / `Live Sync (15 min)`
* **Description**:
  * **Full Sync (Overwrite)** sends all records each time.
  * **Incremental Sync** sends only records created or changed since the last run.
  * **Live Sync (15 min)** keeps Power BI close to real time. Changes to orders, invoices, products, customers, categories and tax rates are sent shortly after they happen.

#### 4. Frequency
* **Options**: `Hourly` / `Daily` / `Weekly`
* **Description**: How often the sync runs.

#### 5. Start Date
* **Type**: Date
* **Description**: The first day the schedule can run.

#### 6. Start Time
* **Type**: Time (for example `02:00`)
* **Description**: The time of day the sync runs. Choose a quiet time for large stores.

### Entities to Sync

#### 7. Select Entities
* **Type**: Multi-select (required)
* **Description**: The store data to send. Choose one or more of **Orders**, **Invoices**, **Customers**, **Products**, **Categories**, **Coupons**, **Refunds**, **Reviews**, **Tax Rates**, **Order Line Items**, **Shipping**, **Payment Gateways**, **Inventory** and [Abandoned Carts](/data/abandoned-carts.md).

For **Abandoned Carts**, select **Full Sync (Overwrite)**. Each run replaces the rows in every published cart table and enabled published cart profile. Use a separate schedule for entities that need Live Sync or Incremental Sync.

#### 8. Batch Size
* **Type**: Number
* **Description**: How many records are sent in each request to Power BI. A value between **100 and 500** works well for most stores.

---

::: tip
If a scheduled push fails, it goes to the [Retry Queue](/monitoring/retry-queue.md) and is tried again automatically. Check each run in [Sync Logs](/monitoring/sync-logs.md).
:::
