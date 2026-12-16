# Installation Guide

Follow these steps to install and activate **Magento 2 ShipRocket Shipping** (`Webkul_ShipRocket`) on your Magento 2 / Adobe Commerce instance.

---

## Step 1: Upload Module Files

1. Extract the downloaded extension archive.
2. Copy the `app` directory inside `src/` to the root directory of your Magento installation.

![Upload Module Files](/images/move-app-folder.webp)

3. Verify the module resides at:

```text
<Magento_Root>/
└── app/
    └── code/
        └── Webkul/
            └── ShipRocket/
```

---

## Step 2: Enable & Deploy via CLI

Connect to your server via SSH, navigate to `<Magento_Root>`, and run:

### 1. Enable Module
```bash
php bin/magento module:enable Webkul_ShipRocket
```

### 2. Upgrade Database Schema
Run the Magento upgrade command to register the module and apply its database updates:

```bash
php bin/magento setup:upgrade
```

### 3. Compile Dependency Injection
```bash
php bin/magento setup:di:compile
```

### 4. Deploy Static Content
```bash
php bin/magento setup:static-content:deploy -f
```

### 5. Flush Cache
```bash
php bin/magento cache:flush
```
