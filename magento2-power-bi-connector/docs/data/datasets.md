# Datasets

A **Dataset** lives inside a workspace. It holds the store data you send to Power BI, organized in one or more [tables](/data/tables.md). Power BI reports and dashboards are built from datasets.

---

## View Datasets

Go to **Power Bi > Dataset**. The grid shows each dataset's **Name**, **Type**, **Status**, **Workspace** and dates.

![Dataset grid](/images/dataset-grid.webp)

The **Status** column shows:

| Status | Meaning |
| --- | --- |
| **To Publish** | The dataset is saved in Magento but not yet created in Power BI. |
| **Published** | The dataset exists in Power BI and can receive data. |

---

## Add a Dataset

1. Click **Add Dataset**.
2. Fill in the fields:
   - **Dataset Name:** A name for the dataset, for example `Order Dataset`.
   - **Workspace:** The workspace that will hold the dataset.
   - **Type:** Choose `Temporary` or `Permanent` to mark how you plan to use the dataset.
   - **Websites:** The websites whose data is included. If you select none, data from all websites is sent.
3. Click **Save**.

![Add a dataset](/images/dataset-add.webp)

The new dataset appears in the grid with the status **To Publish**.

---

## Publish a Dataset

A dataset needs at least one table before you can publish it.

1. [Create a table](/data/tables.md) for the dataset.
2. Go back to **Power Bi > Dataset** and click **Edit** on the dataset.
3. Click **Publish**.

![Publish a dataset](/images/dataset-publish.webp)

A success message appears and the status changes to **Published**.

![Dataset published](/images/dataset-published.webp)

::: tip
When you save a [Load Profile](/data/load-profiles.md), its dataset is published for you. You do not have to publish it here.
:::

---

## Unpublish or Delete a Dataset

Open a published dataset and click **Unpublish**. Choose one option:

- **Delete dataset at the Power BI end:** Removes the dataset from Power BI too.
- **Unpublish only from magento end:** Keeps the dataset in Power BI and marks it as **To Publish** in Magento.

To delete datasets, select them in the grid and choose **Actions > Delete**.

::: warning
Reports and dashboards in Power BI that use a deleted dataset stop working.
:::
