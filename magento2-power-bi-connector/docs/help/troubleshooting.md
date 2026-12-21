# Troubleshooting

## A menu or setting is missing

| Symptom | What to check |
| --- | --- |
| No **Power Bi** menu in the Admin sidebar | Set **Enable** to `Yes` in **Stores > Configuration > Webkul > Power Bi** and flush the cache. Check that your license is verified and that your Admin role can access the Power Bi pages. |
| No **Power Bi** section under **Webkul** | Check that the extension is installed and enabled. See [Installation](/installation.md). |
| **Connect to Power BI** button is not shown | Set **Enable** to `Yes` and click **Save Config**. The button appears below the credential fields. |

## Connecting to Power BI fails

| Symptom | What to check |
| --- | --- |
| **Please configure Client ID and Tenant ID first.** | Enter the **Client ID** and **Power Bi Tenant Id**, click **Save Config**, then click **Connect to Power BI**. |
| Microsoft shows a **redirect URI mismatch** error | The redirect URL in Azure must be your Admin URL followed by `powerbi/oauth/callback/`, for example `https://www.example.com/admin/powerbi/oauth/callback/`. See [Add the Redirect URL](/setup/azure-app.md#_4-add-the-redirect-url). |
| Microsoft says the client secret is invalid | Copy the secret **Value**, not the **Secret ID**. If you lost the value, create a new secret in Azure. |
| You signed in, but cannot create workspaces | Add the Power BI permissions to your Azure app. See [Give the App Access to Power BI](/setup/azure-app.md#_5-give-the-app-access-to-power-bi). Your Power BI account must also allow shared workspaces. |
| The button shows **Re-Connect** and **Token Expired. Please reconnect.** | The connection could not be renewed. Check that cron is running and that your client secret has not expired, then click **Re-Connect**. |

## Data does not reach Power BI

1. Open the [Analytics Dashboard](/reports/analytics-dashboard.md) and check that it says **Connected**.
2. Make sure the dataset is **Published**. See [Datasets](/data/datasets.md).
3. Check the profile's **Target Workspace**, **Target Dataset** and **Target Table Name**. See [Load Profiles](/data/load-profiles.md).
4. Open [Sync Logs](/monitoring/sync-logs.md) and read **Errors/Message** for the failed run.
5. For [Abandoned Carts](/data/abandoned-carts.md), fix the error and rerun the full export. For queued pushes, open the [Retry Queue](/monitoring/retry-queue.md). Entries that are **pending** will be sent again automatically.

## Automatic Data Sync does not run

- Magento cron must be running. Ask your hosting provider or developer to check it, or see [Installation](/installation.md).
- Check that **Enable Configuration** is `Yes` and that the **Start Date** is not in the future. See [Automatic Data Sync](/data/automatic-sync.md).
- Check the **Last Run** column in the Automatic Data Sync grid.

## Smart Alert emails do not arrive

- Open [Alert History](/monitoring/alert-history.md).
  - **Failed** means the email could not be sent. Check your store's email settings.
  - **Condition Not Met** means the value was within your limit.
  - No entry means the alert has not fired yet. Check **Enable Alert**, the **Time Window** and the **Cooldown**.
- Use **Test Alert** to check an alert right away.
- Check the spam folder of each recipient.

## A report or dashboard is empty in Magento

- Import it again from **Power Bi > Workspace > Edit > Import Report** or **Import Dashboard**.
- Open the same report in Power BI. If it is empty there too, send your data again.
- Make sure you are signed in to Power BI in the same browser.
