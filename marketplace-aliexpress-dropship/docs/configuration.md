# Configure Magento Admin

After creating the AliExpress app, configure the Marketplace website that your sellers use.

## Module menu overview

In Magento Admin, open **Marketplace Management → Aliexpress Product Importer → Aliexpress Configuration Settings**. You can also reach the same screen through **Stores → Configuration → Webkul → Marketplace AliExpress Dropship**.

<GuideScreenshot file="admin-menu" :width="1120" alt="Aliexpress Product Importer menu with shortcuts for configuration settings and orders" steps="Marketplace Management|Open configuration settings" />

## Step 1. Enable seller imports

1. Choose the scope for the storefront your sellers use. Expand **General Configurations** and set **Enable module for Sellers** to **Yes**.
2. Copy **Callback URL** from that scope (marker 2 below). In AliExpress Open Platform, open your approved **Drop Shipping** app. Register the URL exactly as Magento displays it, including any trailing slash. If you need a new app, follow [Create the AliExpress Drop Shipping app](./setup/aliexpress-app.md), then return here with its credentials.

   <GuideScreenshot file="admin-activation" :width="1120" alt="Magento General Configurations with the Callback URL at marker 2, followed by App Key and App Secret" steps="Enable module for Sellers|Callback URL|App Key|App Secret" />

3. Enter the app’s numeric **App Key** and its **App Secret** in Magento. Click **Save Config**, reload the same scope, and check that the module is enabled and the stored secret is concealed.

Once the website is enabled, each seller can [connect a buyer account](./sellers/buyer-account.md#connect-your-buyer-account) and [set import defaults](./sellers/buyer-account.md#set-your-import-defaults) in their storefront account.

## Step 2. Configure Order Handling

Expand **Order Handling** at the same website scope. Choose the settings below and click **Save Config**.

| Field | Default | Effect |
| --- | --- | --- |
| Queue AliExpress Orders After Storefront Checkout | Yes | Once Magento saves the order, eligible items enter the queue for unpaid supplier placement. Choose No to let the order team place them manually. |
| Update Price and Stock on Add to Cart | Yes | Checks the selected supplier variant when it is added to the cart and applies the seller’s import settings. |
| Sync Stock & Price via Cron | No | Enables hourly checks for sellers who also turn on Product Syncing. Price changes follow changes in supplier cost. |
| Cron Sync Batch Size | 50 | Limits how many mapped variants each website checks per run. Available when cron sync is enabled. |

<GuideScreenshot file="order-handling" :width="1120" alt="Order Handling controls for checkout placement, cart updates, and cron" steps="Queue AliExpress Orders After Storefront Checkout|Update Price and Stock on Add to Cart|Sync Stock &amp; Price via Cron" />

## Step 3. Set up the webhook

To receive provider status notifications, expand **Webhook Setup**. Set **Enable Order Status Webhook** to **Yes** and save. Copy **Webhook Callback URL** to the app’s **Webhooks** settings, verify it, select **Order Information**, and save the subscription.

<GuideScreenshot file="webhook" :width="1120" alt="Webhook Setup showing the enable control and callback field" steps="Enable Order Status Webhook|Webhook Callback URL" />

Reopen the same Magento scope to verify the saved selections. For a linked order, **Refresh AliExpress Status** also lets the order team request a status update directly.

The webhook URL receives order notifications. The callback in **General Configurations** returns sellers to Magento after they authorize their accounts.

<span id="give-an-admin-role-access"></span>

## Step 4. Set Admin role permissions

In Magento Admin, open **System → Permissions → User Roles**, edit the intended role, and open **Role Resources**. When **Resource Access** is **Custom**, select the resources the role needs.

| Duty | Resource |
| --- | --- |
| Open the Marketplace menu shortcut | **Aliexpress Product Importer → Aliexpress Configuration Settings** |
| Edit the configuration under Stores | **Stores → Settings → Configuration → Marketplace AliExpress Product Import** |
| View orders and place, link, refresh, or confirm a supplier order | Magento’s **Sales → Operations → Orders** resource |
| Create an AliExpress shipment from Admin | The **Ship** resource under sales order actions |

<GuideScreenshot file="role-configuration" :width="1120" alt="Marketplace AliExpress Product Import permission under Configuration" steps="Configuration permission" />

Save the role and sign in again as a user assigned to it. Open the module configuration through **Stores → Configuration** or the Marketplace **Aliexpress Product Importer → Aliexpress Configuration Settings** shortcut.
