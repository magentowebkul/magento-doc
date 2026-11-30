# Manage Shopware Stores

The **Manage ShopWare Stores** section allows merchants to connect, configure, and manage multiple Shopware 6 stores or Sales Channels within a single Magento 2 installation.

---

## Store Listing Grid

To view and manage your connected Shopware stores:
1. Navigate to:
   ::: tip Navigation Path
   **Shopware Magento Connect** &rarr; **Manage ShopWare Stores**
   :::
2. The grid displays all configured Shopware stores with the following columns:
   * **ID**: Unique internal ID of the connected store record.
   * **Shopware Store**: Configured name of the Shopware store instance.
   * **Magento Store**: Target Magento Store View mapped to this Shopware store.
   * **Action**: Click **Edit** to manage store credentials, mapping, imports, and logs.
3. Use the **Add Shopware Store** button to create a new connection, or select rows and use the **Delete** mass action to remove store records.

![Manage Shopware Stores Grid](/images/shopware-manage-stores.png)

---

## Generating Shopware 6 API Credentials

Before adding a store in Magento 2, you must generate an API Integration in Shopware 6 to obtain the **Access key ID** and **Secret access key**:

### Step 1: Navigate to Integrations
Log in to your **Shopware 6 Administration** panel. From the left navigation sidebar, click on **Settings** (gear icon) and select **Integrations** under the **System** section.

![Shopware Admin Dashboard](/images/shopware-admin-dashboard.png)

### Step 2: Add a New Integration
On the **Manage integrations** screen, click the **Add integration** button in the top-right corner.

![Shopware Integrations Screen](/images/shopware-add-integration.png)

### Step 3: Configure and Save Credentials
In the **Create integration** modal:
1. **Name**: Enter a recognizable label (e.g., `Magento Connector`).
2. **Administrator**: Toggle the **Administrator** switch on to provide full API synchronization access.
3. **Copy Credentials**: Copy the auto-generated **Access key ID** and **Secret access key**.
4. Click **Save integration**.

::: warning Important
The Access key ID and Secret access key become active only after saving the integration. Be sure to copy both credentials before closing the modal.
:::

![Shopware API Key Page](/images/shopware-api-key-page.png)

---

## Adding / Editing a Shopware Store

Clicking **Add Shopware Store** (or editing an existing store) opens the store edit interface featuring two configuration tabs and five operational tabs:

### Tab 1: Shopware Store Information

This tab establishes the API connection between Magento 2 and Shopware 6:

| Field | Required | Description |
|---|---|---|
| **Shopware Store Name** | Yes | A descriptive label for this connection (e.g. `Main Shopware Store EU`). |
| **Api Access Key** | Yes | The Access Key ID generated in Shopware 6 Admin under **Settings** &rarr; **System** &rarr; **Integrations**. |
| **Api Secret Key** | Yes | The Secret Access Key corresponding to the Access Key ID. |
| **Shopware Store Url** | Yes | The base URL of your Shopware 6 store (e.g. `https://shopware.example.com`). This field becomes locked once saved. |
| **Magento Store** | Yes | The Magento store view to which products, orders, and categories will be synced. |
| **Attribute Set** | Yes | Default Magento attribute set to use when creating new imported products (e.g. `Default`). |

![Shopware Store Information](/images/shopware-store-information.png)

---

### Tab 2: Shopware General Configuration

Once the store is saved, the **Shopware General Configuration** tab allows you to configure default fallback values used during product and order synchronization:

| Field | Required | Description |
|---|---|---|
| **Default Category** | Yes | The default Magento category assigned to imported products if no mapped category is matched. |
| **Default Qty** | Yes | Fallback inventory quantity assigned to an imported product when Shopware does not provide stock quantity. |
| **Default Weight** | Yes | Fallback product weight assigned when an imported product does not have a weight defined in Shopware. |
| **Default Order Status** | Yes | The default Magento order status assigned to imported orders before specific status mapping is applied. |

![Shopware General Configuration](/images/shopware-store-general-configuration.png)

---

## Operational Tabs

After saving the initial store configuration, the following operational tabs become active on the store edit page:
* [Category Mapping](/features/category-mapping.html)
* [Order Status Mapping](/features/order-status-mapping.html)
* [Import Product From Shopware](/features/product-import.html)
* [Import Order From Shopware](/features/order-import.html)
* [Check Logs](/features/sync-logs.html)

---

## Saving the Store

Click **Save Store** in the top-right corner. Upon successful validation, your Shopware 6 API credentials are authenticated, and you can proceed with mapping categories and importing catalog data.
