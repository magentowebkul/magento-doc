# Installation

You can install **Magento 2 Marketplace Multi-Step Product Creation** either from the **Webkul Store** or via **Magento Marketplace (Composer)**.

---

## Install Extension from Webkul Store

### #1 Upload Package
1. Download the module zip package from **My Account > My Purchased Products** on Webkul Store.
2. Extract the zip folder and locate the `src/app` directory.
3. Upload/merge the `app` folder into your Magento 2 root directory on the server.

![Upload Package](/images/install-upload.png)

### #2 Run Commands
Connect to your server via SSH, navigate to the Magento 2 root directory, and run:

```bash
php bin/magento setup:upgrade
php bin/magento setup:di:compile
php bin/magento setup:static-content:deploy
php bin/magento cache:flush
```

---

## Install Extension from Magento Marketplace

If you purchased the extension from Magento Marketplace, follow these steps:

### #1 Create Access Keys
1. Log in to your **Magento Marketplace** account and go to **My Profile**.

![My Profile](/images/marketplace-my-profile.png)

2. Under **Marketplace > My Products**, click **Access Keys**.
3. Click **Create A New Access Key**, enter a key name, and click **OK**.

![Create Access Key](/images/marketplace-create-key.png)

4. Copy your **Public Key** and **Private Key**.

![Copy Access Keys](/images/marketplace-copy-keys.png)

### #2 Update `composer.json` File
Navigate to **My Profile > My Purchases** to find the extension's **Component Name** and **Version**.

![Component Name and Version](/images/marketplace-component-version.png)

Run the following command in your Magento 2 root directory:

```bash
composer require <component-name>:<version>
```

### #3 Enter Access Keys
When prompted by Composer:
- **Username:** Enter your Magento Marketplace **Public Key**.
- **Password:** Enter your Magento Marketplace **Private Key**.

### #4 Run Commands
After Composer finishes installing the package, run:

```bash
php bin/magento setup:upgrade
php bin/magento setup:di:compile
php bin/magento setup:static-content:deploy
php bin/magento cache:flush
```
