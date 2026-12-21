# Query Builder

The **Query Builder** lets you choose exactly which store data to send to Power BI. Pick a data source, tick the columns you want, add filters and preview the result.

When you save, the Query Builder creates a [Load Profile](/data/load-profiles.md) that you can run at any time.

Go to **Power Bi > Query Builder**.

![Visual Query Builder](/images/query-builder.webp)

The page has three panels.

---

## Panel 1 — Configuration & Filters

### Sync Profile Option
* **Create New:** Start a new query and create a new Load Profile when you save.
* **Use Existing:** Choose a saved query from **Select Profile** to change it.

### Profile Name
A name that helps you find the query later, for example `High Value Orders`.

### Status
Choose `Enable` to use the query, or `Disable` to keep it without using it.

### Entity
The kind of store data to send: **Orders**, **Products**, **Customers**, **Categories**, **Invoices**, **Credit Memos**, **Reviews**, **Order Items**, **Coupons**, **Sales Order Taxes**, **Shipping**, **Payment Gateways**, **Inventory** or [Abandoned Carts](/data/abandoned-carts.md).

### Quick Filters
For **Abandoned Carts**, filter by inactivity over 24 hours or 7 days, a total over 5000, or carts with or without a coupon. Date filters use the last cart update.

For orders, quick filters include **Completed**, **Processing**, **Cancelled**, **Refunded**, **Last 7 Days**, **Last 30 Days**, **This Month** and **This Year**.

### Advanced Filters
Click **+ Add Condition** to add your own filter. Choose a column, a condition and a value. The conditions are:

| Condition | Meaning |
| --- | --- |
| `=` | Equals the value |
| `!=` | Does not equal the value |
| `>` | Greater than the value |
| `<` | Less than the value |
| **Contains** | Includes the value as text |

For example, **Status** `=` `complete` and **Grand Total** `>` `500` sends only completed orders above 500.

### Sorting
Choose a column to sort by, and `ASC` (lowest first) or `DESC` (highest first).

### Date Range Preset
Limit the data by date: **No Limit**, **Last 7 Days**, **Last 30 Days**, **This Month**, **Last Month**, **This Year** or **Custom Date** (enter **From** and **To** dates).

---

## Panel 2 — Columns & Presets

### Quick Presets
* **Select All:** Ticks every column.
* **Essential:** Ticks the most-used columns.
* **Analytics:** Ticks the columns most useful for reporting.
* **Clear:** Unticks every column.

### Columns
Tick or untick each column you want to send, for example **Grand Total**, **Customer Email**, **Created At** or **Shipping Method**. The small grey label next to each column shows its kind of value (text, number, decimal or date).

### Field Mapping
Click **+ Add Mapping** to give a column a different name in Power BI. For example, rename `grand_total` to `TotalRevenue` so your report shows a friendlier name.

---

## Panel 3 — Summary & Execution

- **Summary:** Shows the selected **Entity** and the number of **Columns**, **Filters** and **Mappings**.
- **Est. Rows:** About how many rows will be sent, so you know the size before you push.
- **Preview Sample:** Shows the first 10 rows so you can check the data before saving.
- **Save Profile:** Saves the query and creates a Load Profile.

---

## After You Save

1. You are taken to **Power Bi > Load Profiles**, where the new profile is listed.

![Load profile created from the Query Builder](/images/load-profile-from-query.webp)

2. Click **Select > Edit** on the profile and choose the **Target Workspace**, **Target Dataset** and **Target Table Name**. See [Load Profiles](/data/load-profiles.md).
3. Click **Save Profile**. The dataset is published to Power BI for you.
4. Click **Select > Run Now** to send the data.

::: tip
Automatic Data Sync also uses your enabled Query Builder columns and filters for the same entity. Set up the query once, and scheduled syncs send the same data.
:::
