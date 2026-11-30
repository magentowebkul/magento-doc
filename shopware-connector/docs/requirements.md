# Requirements

Before installing the **Magento 2 Shopware Connector** module, ensure your environment meets the following platform, dependency, and server requirements.

---

## Platform Requirements

* **Adobe Commerce / Magento 2**: Compatible with Magento 2.4.x (including Magento 2.4.6, 2.4.7, and latest releases).
* **PHP Compatibility**: PHP 8.1, 8.2, or 8.3 (matching your active Magento 2 installation requirement).
* **Shopware Version**: Shopware 6.x with active Admin REST API access.
* **Database**: MySQL 8.0+ or MariaDB 10.4+ with support for Magento Declarative Schema.

---

## Module Dependencies

* **Webkul Base Module**: Requires `webkul/module-base` (^4.0) installed in `app/code/Webkul/Base` or via Composer.
* **Message Queue Framework**: Magento's built-in message queue framework configured with a database (`db`) connection.
* **Magento Cron**: An active Magento cron job scheduler running to manage background tasks.

---

## Shopware 6 API Prerequisites

To connect Shopware 6 with Magento 2, you must obtain API credentials (**Access key ID** and **Secret access key**) from your Shopware 6 administration:

### Step 1: Open Settings in Shopware 6 Admin
Log in to your **Shopware 6 Administration**. From the left navigation menu, click **Settings** (gear icon).

![Shopware 6 Admin Dashboard](/images/shopware-admin-dashboard.png)

### Step 2: Open Integrations and Add Integration
Under the **System** section, navigate to **Integrations**. On the **Manage integrations** screen, click the blue **Add integration** button in the upper right.

![Shopware Integrations Screen](/images/shopware-add-integration.png)

### Step 3: Configure Integration and Save Credentials
In the **Create integration** dialog:
1. **Name**: Enter a descriptive name for the integration (e.g. `Magento Connector`).
2. **Administrator**: Toggle the **Administrator** switch to active (recommended) to grant the necessary API access rights, or assign specific roles from the dropdown.
3. **Copy Keys**: Copy the generated **Access key ID** and **Secret access key**.
4. Click **Save integration**.

::: warning Important
The **Access key ID** and **Secret access key** are only activated after saving the integration. Ensure you copy both keys before leaving the dialog.
:::

![Create Integration in Shopware 6](/images/shopware-api-key-page.png)

5. Note down your **Shopware Store URL** (e.g., `https://your-shopware-domain.com`).

---

## Server & Admin Checklist

* **Terminal / SSH Access**: Command-line access to the Magento server to run CLI commands (`bin/magento`).
* **Admin Privileges**: Magento backend user with administrative permissions to access **Stores** &rarr; **Configuration** and **Shopware Magento Connect**.
* **File Permissions**: Writable permissions for the web server user on `var/`, `pub/static/`, and `generated/` directories.

---

## Next Steps

* Proceed to the [Installation Guide](/installation.html) for detailed setup steps.
