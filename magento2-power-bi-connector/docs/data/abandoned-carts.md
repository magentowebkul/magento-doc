# Abandoned Carts

**Abandoned Carts** sends the carts that customers left idle to Power BI, so you can see how many carts were abandoned and what they are worth. Each cart is sent as one row.

Only active carts of registered customers that have at least one item and no order are included. Guest carts are not sent.

---

## Turn On Abandoned Cart Reporting

1. Go to **Power Bi > Configuration Settings** and open **Abandoned Cart Settings**.
2. Fill in the fields:
   - **Enable Abandoned Cart Reporting:** Select **Yes**.
   - **Cart Inactivity Duration:** How long a cart must stay unchanged before it counts as abandoned, for example `1`.
   - **Time Unit:** **Minutes**, **Hours** or **Days**.
3. Click **Save Config**.

![Abandoned Cart Settings](/images/cart-config.webp)

Any change to the cart, such as adding a product or changing a quantity, starts the timer again.

---

## Send Abandoned Carts to Power BI

You can send carts in two ways. Both need a [dataset](/data/datasets.md) that is not used for other data.

::: warning Use a separate table
Each sync replaces all rows in the cart table. Do not use the same table for other data.
:::

### Option 1: Query Builder and Load Profile

Use this option to choose columns and filters.

1. Go to **Power Bi > Query Builder** and click **Add New Query Configuration**.
2. Enter a **Profile Name** and set **Entity** to **Abandoned Carts**.
3. Select the columns you need. You can also use a quick filter, such as **Inactive over 24 hours**.
4. Click **Save Profile**.

![Query Builder for Abandoned Carts](/images/cart-query-builder.webp)

Click **Preview Sample** to see the first rows before you save.

![Abandoned Carts preview](/images/cart-preview.webp)

5. Go to **Power Bi > Load Profiles** and edit the new profile.
6. Select the **Target Workspace** and **Target Dataset**, enter a **Target Table Name** and keep **Sync Mode** as **Full Sync**.
7. Click **Save Profile**, then select **Run Now** from the profile's actions.

![Load Profile for Abandoned Carts](/images/cart-load-profile.webp)

### Option 2: Table

Use this option to send all cart columns.

1. Go to **Power Bi > Table** and click **Add Table**.
2. Enter a **Table Name**, set **Report Table** to **Abandoned Carts** and choose the dataset.
3. Click **Save Table**.

![Add an Abandoned Carts table](/images/cart-table-add.webp)

4. [Publish the dataset](/data/datasets.md#publish-a-dataset), then edit the table and click **Export Data**.

---

## Send Carts on a Schedule

1. Go to **Power Bi > Automatic Data Sync** and click **Add New Sync Config**.
2. Select **Full Sync (Overwrite)** as the **Sync Mode**, then set the frequency, start date and start time.
3. Select **Abandoned Carts** under **Select Entities** and click **Save Profile**.

![Schedule Abandoned Carts](/images/cart-autosync.webp)

Each run sends the latest abandoned carts to all published cart tables and profiles. See [Automatic Data Sync](/data/automatic-sync.md) for all fields.

::: tip
Check each run in [Sync Logs](/monitoring/sync-logs.md). Incremental Sync and Live Sync are not available for abandoned carts.
:::
