# Installation

Installing the **Magento 2 Shopware Connector** module is straightforward. Follow the step-by-step instructions below to deploy the module files and run required Magento commands.

---

## Step 1: File Transfer

::: tip Dependency Requirement
This module depends on `Webkul_Base` (`webkul/module-base: ^4.0`). Ensure both `Webkul_ShopwareConnector` and `Webkul_Base` are present in your Magento installation.
:::

1. **Extract Archive**: Extract the downloaded extension zip file.
2. **Move Files**: Copy the extension directory into your Magento root directory:
   * Connector module: `app/code/Webkul/ShopwareConnector`
   * Base module: `app/code/Webkul/Base`

   ![Move app folder](/images/Move_app_folder_2.webp)

3. **Set Permissions**: Ensure the file permissions and directory ownership match your Magento file-system owner (e.g. `chown -R www-data:www-data app/code/Webkul/`).

---

## Step 2: Run Magento CLI Commands

Execute the following commands from your Magento root directory:

1. **Enable the Module**:
   ```bash
   php bin/magento module:enable Webkul_Base Webkul_ShopwareConnector
   ```
   <ExplainCode explanation="Enables the Webkul Base and Shopware Connector modules in Magento's config/app registry." />

2. **Run Setup Upgrade**:
   ```bash
   php bin/magento setup:upgrade
   ```
   <ExplainCode explanation="Updates the database schema, creating the connector tables (sync product, sync order, mapped category, order status, logs) via declarative schema." />

3. **Compile Code**:
   ```bash
   php bin/magento setup:di:compile
   ```
   <ExplainCode explanation="Compiles dependency injection configurations, factories, repositories, and plugins in the generated directory." />

4. **Deploy Static Content**:
   ```bash
   php bin/magento setup:static-content:deploy -f
   ```
   <ExplainCode explanation="Deploys admin JavaScript, CSS, and image assets to the pub/static/ directory." />

5. **Flush Cache**:
   ```bash
   php bin/magento cache:flush
   ```
   <ExplainCode explanation="Flushes Magento cache so all layout updates, admin menus, and system configs take effect immediately." />

---

## Step 3: Configure Cron & Message Queue Consumers

The Shopware Connector uses asynchronous message queue topics for importing products and orders smoothly without hitting web server execution timeouts.

### 1. Setup Magento Cron
Ensure standard Magento cron is active:
```bash
* * * * * /usr/bin/php /path/to/magento/bin/magento cron:run | grep -v "Ran jobs by schedule" >> /path/to/magento/var/log/magento.cron.log
```

### 2. Start Message Queue Consumers
Run the two dedicated queue consumers for Shopware import jobs:

* **Product Import Consumer**:
  ```bash
  php bin/magento queue:consumers:start swimport.importproduct &
  ```
  <ExplainCode explanation="Starts the background worker queue consumer for Shopware product imports (topic swimport.importproduct), processing batches asynchronously." />

* **Order Import Consumer**:
  ```bash
  php bin/magento queue:consumers:start swimport.importorder &
  ```
  <ExplainCode explanation="Starts the background worker queue consumer for Shopware order imports (topic swimport.importorder), processing customer and order batches asynchronously." />

::: tip Supervisor / Process Manager
In production environments, it is recommended to run message queue consumers under a process supervisor such as **Supervisor** or systemd service to keep them running continuously and restart them automatically if they exit.
:::

---

## Next Steps

* Proceed to [Module Configuration](/configuration.html) to enable the connector in Magento Admin.
