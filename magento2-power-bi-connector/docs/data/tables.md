# Tables

A **Table** holds one kind of store data, such as orders or customers, inside a dataset. When you export a table, its rows are sent to Power BI.

---

## View Tables

Go to **Power Bi > Table**. The grid shows each table's **Name**, **Dataset**, **Status**, **Report Table** and dates.

![Table grid](/images/table-grid.webp)

---

## Add a Table

1. Click **Add Table**.
2. Fill in the fields:
   - **Table Name:** A name for the table, for example `Customer Table`.
   - **Report Table:** The kind of store data to send (see the list below).
   - **Dataset Name:** The dataset that will hold the table.
3. Click **Save Table**.

![Add a table](/images/table-add.webp)

The table appears in the grid with the status **To Publish**.

![Table created](/images/table-created.webp)

### Available Report Tables

| Report Table | Data it sends |
| --- | --- |
| Order | Sales orders |
| Invoice | Invoices |
| Customer | Customer accounts |
| Product | Catalog products |
| Category | Catalog categories |
| Coupons | Cart price rule coupons |
| Refunds | Credit memos |
| Reviews | Product reviews |
| Tax | Order tax amounts |
| Order Line Items | Products in each order |
| Shipping | Shipping details of orders |
| Payment Gateways | Payment methods used in orders |
| Inventory | Product stock |
| [Abandoned Carts](/data/abandoned-carts.md) | One row per qualifying cart. Use a dedicated table because each export replaces all rows. |

---

## Publish the Table

A table is published together with its dataset.

1. Go to **Power Bi > Dataset**, edit the table's dataset and click **Publish**. See [Publish a Dataset](/data/datasets.md#publish-a-dataset).
2. Come back to **Power Bi > Table**. The table's status is now **Published**.

![Table published](/images/table-published.webp)

---

## Export Table Data to Power BI

1. Click **Edit** on a published table.
2. Click **Export Data** in the top-right corner.

![Export Data](/images/table-export.webp)

A success message appears when the data has been sent.

![Table data exported](/images/table-exported.webp)

To remove the table's rows from Power BI, open the table and click **Delete Data**.

::: tip
To choose exact columns, add filters or send data on a schedule, use the [Query Builder](/data/query-builder.md), [Load Profiles](/data/load-profiles.md) and [Automatic Data Sync](/data/automatic-sync.md).
:::
