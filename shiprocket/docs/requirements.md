# System Requirements

Before deploying **Magento 2 ShipRocket Shipping**, verify that your server environment and Magento instance meet the required technical prerequisites.

---

## Supported Platforms & Editions

| Component | Supported Version | Notes |
| :--- | :--- | :--- |
| **Magento Open Source (CE)** | 2.4.x – 2.4.9 | Tested on **Magento 2.4.9** |
| **Adobe Commerce (EE)** | 2.4.x – 2.4.9 | Tested on **Adobe Commerce 2.4.9** |
| **PHP Version** | PHP 8.1, 8.2, 8.3, 8.4, 8.5 | Tested on **PHP 8.5.13** |
| **Database** | MySQL 8.0+ / MariaDB 10.4+ | Declarative schema (`db_schema.xml`) |
| **HTTP Client** | `guzzlehttp/guzzle` `^7.0` & PHP `ext-curl` | Required for ShipRocket API and PDF label download |

---

## Operational Prerequisites

- **Active ShipRocket Account:** Register at [ShipRocket](https://www.shiprocket.in/) and obtain your API user email and password.
- **Registered Pickup Location:** At least one active pickup address must be configured in your ShipRocket account.
- **KYC Verification & Wallet:** Required by ShipRocket to assign AWBs and generate shipping labels.
- **INR Currency Configured:** `INR` must be enabled under **Allowed Currencies** with valid exchange rates.

---

## Browser Support

- Google Chrome (latest 2 versions)
- Mozilla Firefox (latest 2 versions)
- Apple Safari (latest 2 versions)
- Microsoft Edge (latest 2 versions)
