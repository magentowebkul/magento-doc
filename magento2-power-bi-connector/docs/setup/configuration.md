# Module Configuration

Enter your Azure credentials in Magento and connect your store to Power BI.

---

## Accessing Configuration Settings

1. Log in to your **Magento Admin**.
2. Go to **Stores > Configuration**.
3. Under the **Webkul** tab on the left, select **Power Bi**.

You can also open it from **Power Bi > Configuration Settings** in the Admin sidebar.

![General Settings](/images/admin-config-general.webp)

---

## General Settings Reference

### 1. Enable
* **Options**: `Yes` / `No`
* **Description**: Turns the extension on or off for your store. When it is `Yes`, the **Power Bi** menu appears in the Admin sidebar.

### 2. Client ID
* **Type**: Text field (hidden)
* **Description**: The **Application (client) ID** of your Azure app. See [Get Azure Credentials](/setup/azure-app.md).

### 3. Client Secret Key
* **Type**: Text field (hidden)
* **Description**: The **Value** of the client secret you created in Azure under **Certificates & secrets**.

### 4. Power Bi Tenant Id
* **Type**: Text field (hidden)
* **Description**: The **Directory (tenant) ID** of your Azure account.

### 5. Token
* **Type**: Read-only
* **Description**: Filled in automatically after you connect. It shows that Magento has access to your Power BI account.

### 6. Refresh Token
* **Type**: Read-only
* **Description**: Filled in automatically after you connect. Magento uses it to renew the connection in the background, so you do not have to sign in again.

### 7. Token Expiration (Unix Timestamp)
* **Type**: Read-only
* **Description**: When the current access expires. It updates by itself each time the connection is renewed.

### 8. Connect to Power BI
* **Type**: Button
* **Description**: Opens the Microsoft sign-in page so you can allow Magento to access your Power BI account.

---

## Abandoned Cart Settings

Select **Default Config** to set the inactivity period across all websites.

| Setting | Default | Purpose |
| --- | --- | --- |
| Enable Abandoned Cart Reporting | Yes | Allow admins to preview and export eligible carts. |
| Cart Inactivity Duration | 1 | Enter a positive whole number. Each saved cart update restarts the timer for the whole cart. |
| Time Unit | Hours | Choose Minutes, Hours or Days. |

Click **Save Config**. Follow the [Abandoned Carts guide](/data/abandoned-carts.md) to publish a table and schedule a refresh.

---

## Connect Your Store to Power BI

1. Set **Enable** to `Yes`.
2. Enter the **Client ID**, **Client Secret Key** and **Power Bi Tenant Id**.
3. Click **Save Config**.
4. Click **Connect to Power BI**.
5. Sign in with your Microsoft account and accept the permissions.
6. You return to the configuration page. The **Token**, **Refresh Token** and **Token Expiration** fields are filled in, and the button shows **Connected**.

![Connected to Power BI](/images/admin-config-connected.webp)

7. Click **Save Config**.

::: tip The connection stays active
Magento renews the connection every hour in the background through cron. If renewal fails, for example because the client secret expired, the button shows **Re-Connect** with the message **Token Expired. Please reconnect.** Click **Re-Connect** and sign in again.
:::

---

Next, take a look at the [Admin Menu](/setup/admin-menu.md), then [create your first Workspace](/data/workspaces.md).
