# Frequently Asked Questions

## What store data can I send to Power BI?

Orders, invoices, order line items, products, categories, customers, coupons, refunds, reviews, tax, shipping, payment methods, inventory and [Abandoned Carts](/data/abandoned-carts.md).

## Why does a cart appear later than the inactivity period?

The timer starts at the last saved update to the whole cart. A one-hour threshold makes a cart updated at 10:30 AM eligible at 11:30 AM. With hourly refreshes on the hour, it first appears at noon if it still qualifies. [Try the timer](/data/abandoned-carts.md#try-the-timer).

## What accounts do I need?

A Microsoft account that can sign in to **Power BI** and **Microsoft Azure**. Azure gives you the credentials Magento uses to connect. See [Get Azure Credentials](/setup/azure-app.md).

## Do I have to sign in to Power BI again when the connection expires?

No. Magento renews the connection every hour in the background. You only need to click **Re-Connect** if renewal fails, for example after your Azure client secret expires.

## What is the difference between a Workspace, a Dataset and a Table?

A **Workspace** is a folder in Power BI. A **Dataset** sits inside a workspace and holds your data. A **Table** holds one kind of data, such as orders, inside a dataset.

## What is the difference between Full, Incremental and Live Sync?

- **Full Sync** sends all matching records every time.
- **Incremental Sync** sends only records created or changed since the last sync.
- **Live Sync** sends changes shortly after they happen.

See [Automatic Data Sync](/data/automatic-sync.md).

## How often can data be sent automatically?

Every hour, every day or every week, at the start time you choose. You can also send data at any time with **Run Now** on a [Load Profile](/data/load-profiles.md).

## What happens if a data push fails?

For [Abandoned Carts](/data/abandoned-carts.md), correct the error and rerun the full export. Other queued pushes go to the [Retry Queue](/monitoring/retry-queue.md) and are tried again up to 5 times. You can also retry it yourself.

## Can I see Power BI reports without leaving Magento?

Yes. Import them from the workspace and open them from **Power Bi > Reports** or **Power Bi > Dashboards**. See [Power BI Reports](/reports/reports.md).

## Does the Analytics Dashboard need Power BI?

No. The Analytics Dashboard reads your store data directly, so it works even before you send anything to Power BI.

## Can I send data from only some websites?

Yes. When you [add a dataset](/data/datasets.md#add-a-dataset), choose the websites in **Websites**. If you select none, data from all websites is sent.

## Can I translate the extension?

Yes. Edit the language file in the extension's `i18n` folder. RTL and LTR languages are supported. See [Language Translation](/installation.md#language-translation).

## Where can I get help?

Raise a ticket at the [Webkul Support Desk](https://webkul.uvdesk.com/en/customer/create-ticket/). You can also open it from **Power Bi > Support > Ticket/Customisations** in the Admin.
