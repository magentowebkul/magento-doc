# Power BI Reports

Open your Power BI reports in the Magento Admin, without switching to Power BI.

---

## 1. Import the Reports

First, [create the reports in Power BI](/reports/power-bi-console.md#_3-create-a-report). Then:

1. Go to **Power Bi > Workspace** and click **Edit** on the workspace that holds the reports.
2. Click **Import Report** and confirm.

![Import Report](/images/workspace-import-buttons.webp)

3. The message **Report's fetched successfully from specified workspace** appears.

![Reports imported](/images/workspace-reports-imported.webp)

Repeat for each workspace that has reports.

---

## 2. View the Reports

Go to **Power Bi > Reports**. The grid lists every imported report with its Power BI ID, name and date.

![Reports grid](/images/reports-grid.webp)

Click **Report Web View** on a row to open the report in Magento.

![Order report in Magento](/images/report-view.webp)

Here is an invoice report opened the same way:

![Invoice report in Magento](/images/report-view-invoice.webp)

::: tip
Reports show the data that is in Power BI. To see the newest store data, send it again with [Load Profiles](/data/load-profiles.md) or [Automatic Data Sync](/data/automatic-sync.md).
:::

To remove reports from Magento, select them in the grid and choose **Actions > Delete**. This does not delete them in Power BI.
