# Introduction

The **Magento 2 Shopware Connector** module by Webkul seamlessly connects your Adobe Commerce (Magento 2) store with **Shopware 6**. It allows merchants to synchronize essential catalog and sales data—including products, categories, orders, and order statuses—between both platforms with full multi-store capability.

Whether you are expanding operations across both e-commerce systems, synchronizing multi-channel inventory, or migrating an existing Shopware store to Magento 2, this connector provides robust asynchronous data pipelines powered by Magento's Message Queue framework and Cron scheduler.

---

## Key Capabilities

* **Multi-Store Management**: Connect multiple Shopware 6 instances or Sales Channels to individual Magento 2 store views simultaneously.
* **Category Mapping**: Map Shopware categories directly to Magento catalog categories and assign specific attribute sets for imported items.
* **Order Status Mapping**: Align Shopware order statuses with Magento order statuses to maintain consistent order processing workflows.
* **Asynchronous Queue Processing**: Import large volumes of products and orders using Magento's MySQL-backed message queue consumers without web request timeouts.
* **Automatic Entity Creation**: Automatically creates products during real-time order processing if the ordered item has not yet been imported into the Magento catalog.
* **Comprehensive Error Logging**: View detailed synchronization logs and error messages directly from the store edit page to quickly identify and resolve API or mapping issues.
* **Flexible Catalog Control**: Decide whether deleting a mapped product in the connector table also removes the product from the core Magento catalog.

---

## User Guide Navigation

* [Requirements](/requirements.html) &mdash; Verify server, PHP, and platform prerequisites.
* [Installation](/installation.html) &mdash; Follow manual installation and CLI setup commands.
* [Module Configuration](/configuration.html) &mdash; Configure global connector settings in Magento Admin.
* [Manage Shopware Stores](/features/manage-stores.html) &mdash; Add and configure Shopware store connections and credentials.
* [Category Mapping](/features/category-mapping.html) &mdash; Map categories between Shopware and Magento.
* [Order Status Mapping](/features/order-status-mapping.html) &mdash; Align order statuses between systems.
* [Product Import & Sync](/features/product-import.html) &mdash; Import simple, configurable, and virtual products.
* [Order Import & Sync](/features/order-import.html) &mdash; Synchronize orders and customer data.
* [Sync Logs & Tracking](/features/sync-logs.html) &mdash; Inspect synchronization logs and errors.
* [Troubleshooting](/help/troubleshooting.html) & [FAQ](/help/faq.html) &mdash; Resolve common issues and find answers to frequently asked questions.

---

## Need Support?

* Visit [Webkul UVdesk Support](https://webkul.uvdesk.com/en/) to create a ticket for customization or assistance.
* Check the official [Magento 2 Shopware Connector User Guide](https://webkul.com/blog/magento-2-shopware-connector-documentation/).
