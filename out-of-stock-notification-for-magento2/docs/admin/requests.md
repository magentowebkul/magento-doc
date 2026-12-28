# Requests, exports and demand

Use **See All Requests** when a shopper asks about one email. Use **Variant Demand** when a buyer needs to decide which size to reorder. The demand report includes cancelled signups, so the row counts can differ.

## Find and export requests

In **Out Of Stock Notification > See All Requests**, open **Filters**. Combine ID, Product Name, Customer Email, Status, Request Created At and Last Low Stock Email Sent. Click **Apply Filters**. Use **Columns** to show hidden fields.

![Admin filters for IDs, product names, customer addresses, statuses and both date ranges](../../images/demo-filters.png)

**Request Created At** records signup time. Older requests may have no creation time. **Last Low Stock Email Sent** records a successful low-stock warning. Both use the Magento time zone. The restock schedule can use a different zone. To check a date filter, pick a timestamp visible in the grid and set a range that includes it. Clear unrelated filters if a row is missing.

| Status | What the shopper has received |
| --- | --- |
| Pending | The request awaits a restock alert. A signup confirmation can already have arrived. |
| Notified | Magento sent the restock alert. A low-stock warning leaves this status unchanged. |
| Sold out again | After the restock alert, the item sold out and Magento sent the follow-up email. |

These labels also appear in My Account and CSV exports. Choose **Export > CSV** to download the filtered rows. Selections across pages and exclusions from **Select All** carry over. Magento prefixes potentially unsafe spreadsheet formulas with an apostrophe.

## Compare demand by website and variant

Which size should you restock first? Open **Out Of Stock Notification > Variant Demand**. The report starts with the variants that have the most pending requests. Each row represents one signup, including requests that shoppers later cancelled.

In this example, size L has variant ID **471**. The **base** website has two pending requests out of four signups. The **test123** website has one pending request out of one signup. Cancelled rows have a blank email address.

![Five requests for size L grouped by demand on two websites](../../images/demand-grid.png)

**Read the totals once per website and variant.** The four rows for **base** each show the same two pending requests. Adding those numbers would count the same requests four times.

### Filter and export requests

1. Click **Filters**. Enter the same number in both **Variant ID** fields to check one size. Choose a **Website Code** to focus on one storefront.
2. Under **Requested At**, choose the first and last signup dates. Both days are included. The displayed time includes the configured time zone offset.
3. To find variants with at least two open requests, enter **2** in the **from** field for **Pending per Website and Variant**. You can also filter by total signups, request ID, product name, customer email and status.
4. Click **Apply Filters**. Choose **Export > CSV** and click **Export** to download the matching rows. Click **Clear all** to remove the filters.

![Variant 471 filtered by website, signup date and demand totals](../../images/demand-filters.png)

Only one shopper signed up on December 23 for this size on **base**. The row still shows two pending requests and four total signups because the date filter controls which requests appear. The totals cover the full history for that website and variant.

![One matching request with two pending and four total signups for the variant](../../images/demand-one.png)

### Check demand while editing a product

Go to **Catalog > Products**, edit a product and expand **Stock notification demand**. For a configurable product, check the variant ID to identify the size or color. The panel appears when there are requests to show.

![Product edit showing size L demand on two websites](../../images/demand-product.png)

| Column | What it counts on the selected website |
| --- | --- |
| **Pending** | Requests still waiting for a restock email. |
| **Signups in the last 30 days** | Requests made in the past 30 days, including those later cancelled. |
| **All signups including cancellations** | All recorded requests, including notified, sold-out-again and cancelled requests. |

Older requests with no recorded time show **Unknown** and stay out of the 30-day count. Older cancellations without a recorded website appear under **Unknown**.

Staff need **See All Requests** to view demand and **Export Requests** to download it. To send an alert or delete a request, open **See All Requests**.

## Prepare a purchasing handoff

Export the period you want to review. Group the rows by **Website Code** and **Variant ID**, then read the pending total once per group. For the large flask in this example, report two people waiting on the base website and one on the second website. Keep the four historical signups on the base website separate from the two people still waiting.

Before sharing the report with purchasing, remove email addresses and other customer details the team does not need. A signup records interest. Check stock, reservations and incoming shipments before deciding how many units to order.
