# Load Profiles

A **Load Profile** is a saved data rule. It says **what** data to send (from the [Query Builder](/data/query-builder.md)) and **where** to send it in Power BI (workspace, dataset and table). Run a profile whenever you want fresh data in Power BI.

---

## View Load Profiles

Go to **Power Bi > Load Profiles**. The grid shows each profile's **Profile Name**, **Workspace ID** and dates.

![Load Profiles grid](/images/load-profile-grid.webp)

Click **Select** on a row to see its actions:

| Action | What it does |
| --- | --- |
| **Edit** | Open the profile to change it. |
| **Run Now** | Send the profile's data to Power BI right away. |
| **Delete** | Remove the profile. |

![Load profile actions](/images/load-profile-actions.webp)

To delete several profiles, select them and choose **Actions > Delete**.

---

## Add or Edit a Load Profile

Profiles are usually created by the Query Builder when you click **Save Profile**. You can also click **Add New Profile** to create one here.

![New Load Profile](/images/load-profile-new.webp)

### General Information

#### 1. Enable Profile
* **Options**: `Yes` / `No`
* **Default**: `Yes`
* **Description**: Turns the profile on or off.

#### 2. Profile Name
* **Type**: Text field (required)
* **Description**: A name for the profile, for example `Order Profile`.

### Power BI Target Settings

#### 3. Target Workspace
* **Type**: Dropdown (required)
* **Description**: The Power BI [workspace](/data/workspaces.md) that receives the data.

#### 4. Target Dataset
* **Type**: Dropdown (required)
* **Description**: The [dataset](/data/datasets.md) inside the workspace that receives the data.

#### 5. Target Table Name
* **Type**: Text field
* **Description**: The table name in Power BI where the rows are sent.

#### 6. Sync Mode
* **Options**: `Full Sync` / `Incremental Sync`
* **Description**:
  * **Full Sync** sends all matching records every time.
  * **Incremental Sync** sends only records created or changed since the profile last ran. It is faster for large stores.

For [Abandoned Carts](/data/abandoned-carts.md), enter a dedicated **Target Table Name** and select **Full Sync**. A successful refresh with no qualifying carts clears the destination table.

Click **Save Profile** to save, or **Save and Continue Edit** to save and stay on the page. When the profile has a dataset, saving publishes the dataset to Power BI and shows **You saved the load profile and published the dataset.**

---

## Send Data Now

1. In the Load Profiles grid, click **Select > Run Now** on the profile.
2. Confirm the message. A success message appears when the data has been sent.

Each run is recorded in [Sync Logs](/monitoring/sync-logs.md). If a run fails because Power BI is busy, it is added to the [Retry Queue](/monitoring/retry-queue.md) and tried again automatically.

::: tip
To send data on a schedule instead of clicking **Run Now**, use [Automatic Data Sync](/data/automatic-sync.md).
:::
