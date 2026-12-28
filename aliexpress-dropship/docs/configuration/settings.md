# 2. Configure Magento Admin

After creating your AliExpress app, open Magento Admin and connect your store.

## Module menu overview

Open **AliExpress Dropship** right below **Dashboard**. Everything is grouped into 5 clear sections:

1. **AliExpress Dropship** icon in the Admin sidebar.
2. **Catalog** — Imported Products, Import Product, Import Results.
3. **Sales** — AliExpress Orders.
4. **Connections** — Connected Extensions.
5. **Settings** — Configuration.
6. **Support** — User Guide, Store Extension, Ticket/Customisations, Services, Reviews.

![AliExpress Dropship Admin menu](/images/admin-01-admin-sidebar-menu.webp)

## Step 1: Connect your AliExpress account

Go to **AliExpress Dropship → Settings → Configuration** (under **Webkul → AliExpress Dropship**).

1. Select **AliExpress Dropship** under the **Webkul** tab.
2. Turn on **Enable Module**, enter your **App Key** and **App Secret**, and copy the **Callback URL** into your AliExpress app.
3. Click **Connect Buyer Account** (once connected, you see **Reconnect** and **Disconnect**).

![Connection settings connected state](/images/admin-02-config-connection-connected.webp)

::: tip
Save your settings in **Default Config** first, or switch **Scope** to a specific website to override keys per website.
:::

## Step 2: Import Settings

1. Set **Default Category** and **Profit Margin (%)** (use `0` for no margin).
2. Choose **Default Product Status** (preselected for Admin and Chrome extension imports; defaults to **Disabled**).
3. Optionally set **Default Product Weight** (fallback when AliExpress does not return a weight) and **Default Quantity Cap** (maximum imported quantity per variant, capped by live supplier stock).
4. Enable **Import SEO Meta Data** (default **Yes**) to auto-fill `meta_title`, `meta_keyword`, and `meta_description`, and **Import Product Reviews** (default **No**) to import available buyer reviews.

![Import Settings configuration](/images/admin-03-config-import-settings.webp)

## Step 3: Order Handling

1. **Place AliExpress Orders at Storefront Checkout** — set to **Yes** to create unpaid supplier orders automatically at checkout, or **No** to place them later from Admin.
2. **Update Price and Stock on Add to Cart** — refreshes stock and updates selling price when supplier cost changes.
3. **Sync Stock & Price via Cron** — enable hourly background sync (`Cron Sync Batch Size` defaults to `50` variants per run per website) while keeping manual prices untouched unless supplier cost changes.

![Order Handling configuration](/images/admin-04-config-order-handling.webp)

## Step 4: Webhook Setup

1. Turn on **Enable Order Status Webhook** and save.
2. Copy the **Webhook Callback URL** into your AliExpress app (**Webhooks**) and verify it.

![Webhook Setup configuration](/images/admin-05-config-webhook-setup.webp)

## Step 5: Admin Role Permissions (ACL)

Limit access per team member under **System → User Roles → Role Resources**.

1. Expand **AliExpress Dropship** permissions (Import, Fulfillment View/Manage, and Support links).

![Admin ACL permissions](/images/admin-06-admin-acl-permissions.webp)

Next: **[3. Import via Admin](/features/import-products.html)**
