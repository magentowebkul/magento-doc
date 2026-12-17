# Get Azure Credentials

Magento connects to Power BI through an app that you register in **Microsoft Azure**. The app gives you three values to enter in Magento:

- **Client ID** (Application ID)
- **Tenant ID** (Directory ID)
- **Client Secret**

You need a Microsoft account (for example, an Outlook account) that can sign in to both Azure and Power BI.

---

## 1. Sign In to Azure

1. Open the [Microsoft Azure portal](https://portal.azure.com/) and click **Sign in** in the top-right corner.

![Azure portal](/images/azure-portal.webp)

2. Enter your Microsoft account email and click **Next**. Enter your password and click **Sign in**.

![Sign in to Azure](/images/azure-sign-in.webp)

---

## 2. Register a New App

1. Go to **All services** and open **Microsoft Entra ID** (formerly **Azure Active Directory**).

![All services](/images/azure-all-services.webp)

2. In the side panel, click **App registrations**.

![App registrations](/images/azure-app-registrations.webp)

3. Click **New registration**. Enter a name for the app, choose the **Supported account types** and click **Register**.

![Register an application](/images/azure-register-app.webp)

4. The app's **Overview** page opens. Copy these two values:
   - **Application (client) ID** — this is your **Client ID**.
   - **Directory (tenant) ID** — this is your **Tenant ID**.

![App overview with Client ID and Tenant ID](/images/azure-app-overview.webp)

---

## 3. Create the Client Secret

1. In the app's side panel, go to **Certificates & secrets** and click **New client secret**.

![Certificates and secrets](/images/azure-certificates-secrets.webp)

2. Enter a description, choose when the secret expires and click **Add**.

![Add a client secret](/images/azure-add-client-secret.webp)

3. The new secret appears in the list. Copy its **Value** — this is your **Client Secret**.

![Client secret value](/images/azure-client-secret-value.webp)

::: warning Copy the secret now
Azure shows the secret **Value** only once. Copy it and keep it somewhere safe. If you lose it, create a new secret.

When the secret expires, the connection stops working. Create a new secret before then and enter it in Magento.
:::

---

## 4. Add the Redirect URL

The redirect URL tells Microsoft where to send you back after you sign in.

1. In the app's side panel, go to **Authentication** and click **Add a platform**. Choose **Web**.

![Add a platform](/images/azure-add-platform.webp)

2. In **Redirect URIs**, enter your Magento Admin URL followed by `powerbi/oauth/callback/`. For example:

   `https://www.example.com/admin/powerbi/oauth/callback/`

   Replace `https://www.example.com/admin/` with the address you use to open your Magento Admin.

3. Click **Configure**.

![Configure the redirect URL](/images/azure-redirect-url.webp)

::: tip
The redirect URL must match exactly, including `https`, your Admin path and the slash at the end. If it does not match, Microsoft shows a "redirect URI mismatch" error when you click **Connect to Power BI**.
:::

---

## 5. Give the App Access to Power BI

1. In the app's side panel, go to **API permissions** and click **Add a permission**.
2. Choose **Power BI Service**, then **Delegated permissions**.
3. Select these permissions:
   - **Workspace.ReadWrite.All**
   - **Dataset.ReadWrite.All**
   - **Report.ReadWrite.All**
   - **Dashboard.ReadWrite.All**
4. Click **Add permissions**.
5. If your organization requires it, click **Grant admin consent**.

---

You now have the **Client ID**, **Tenant ID** and **Client Secret**. Next, [enter them in Magento and connect to Power BI](/setup/configuration.md).
