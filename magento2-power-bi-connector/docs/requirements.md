# Requirements

Before installing the **Magento 2 Power BI Connector** extension, make sure your store and your Microsoft accounts meet the requirements below.

---

## Store Requirements

- **Magento Setup:** Magento 2 / Adobe Commerce 2.4.x (supports up to Magento 2.4.9).
- **PHP Compatibility:** A PHP version supported by your Magento release (up to PHP 8.5).
- **Webkul Base:** The Webkul Base module (version 4.0 or later). It manages your license.
- **Cron Jobs:** Magento cron must be running. Automatic Data Sync, the Retry Queue, Smart Alerts and connection renewal all run in the background through cron.
- **Email Sending:** Your store must be able to send email for Smart Alerts.

---

## Microsoft Requirements

- **Microsoft Account:** A Microsoft account (for example, an Outlook account) that can sign in to Power BI and Microsoft Azure.
- **Power BI Account:** Access to [Power BI](https://app.powerbi.com/) with permission to create workspaces.
- **Microsoft Azure Account:** Access to the [Azure portal](https://portal.azure.com/) to register an app. This gives you the **Client ID**, **Tenant ID** and **Client Secret** used in Magento. See [Get Azure Credentials](/setup/azure-app.md).
