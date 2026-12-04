# Module Configuration

Store administrators can configure global GST behavior, store GSTIN, origin state, inclusive/exclusive pricing rules, and custom GST rate slabs directly from the Magento Admin Panel.

---

## Accessing GST Admin Menu & Configuration

Once the module is enabled, administrators can access all GST tools from the top-level **GST** sidebar menu:

* **GST > Mass Update GST**: Bulk-upload product GST percentages and HSN codes via CSV *(visible when the module is enabled)*.
* **GST > Configuration**: Direct shortcut to **Stores > Configuration > Webkul > GST**.
* **GST > Support**: Quick links to **User Guide**, **Store Extension**, **Ticket/Customisations**, **Services**, **Reviews**, and current installed **Version** (`Version 5.0.4`).

![Admin GST Sidebar Menu](/images/admin_gst_menu.webp)

---

## General Settings Reference

Navigate to **GST > Configuration** (or **Stores > Configuration > Webkul > GST**) to manage all extension settings under **General Settings**:

![GST General Settings Configuration](/images/module_config.webp)

### 1. Enable
* **Options**: `Yes` / `No`
* **Description**: Globally enables or disables Indian GST tax calculation, customer GSTIN address fields, Mass Update GST menu access, and GST breakdowns across Cart, Checkout, Orders, Invoices, Emails, and PDFs.

### 2. GSTIN
* **Type**: Text Field (15-character alphanumeric, validated)
* **Description**: Enter your business/store's 15-digit Goods and Services Tax Identification Number (for example, `09AAACH7409R1ZZ`).

### 3. Production State
* **Type**: Dropdown (Indian States and Union Territories)
* **Description**: Select the Indian state or Union Territory where your warehouse/business dispatches orders from. This determines whether an order is treated as **Intra-State** (`CGST + SGST` or `CGST + UTGST`) or **Inter-State** (`IGST`).

### 4. Catalog Product Price
* **Options**: `Excluding GST` / `Including GST`
* **Default**: `Excluding GST`
* **Description**: Defines how catalog product prices entered in Magento Admin are treated:
  * **Excluding GST**: Catalog price does not include GST; the calculated GST amount is added separately to the subtotal and grand total.
  * **Including GST**: Catalog price already includes GST; GST is back-calculated from the price for reporting and breakdown without adding an extra charge on top of the product price.

### 5. Display Inclusive/Exclusive Info
* **Options**: `Yes` / `No`
* **Description**: Controls whether GST summary labels and PDFs explicitly display **Inclusive GST** or **Exclusive GST** prefixes alongside tax breakdown lines.

### 6. GST Rate Slabs
* **Type**: Dynamic Table (`GST Rate (in Percentage)` + **Action**)
* **Description**: Configure the valid GST tax rate slabs (for example, `5%`, `12%`, `18%`, `28%`) available in the product **GST Rate (in Percentage)** dropdown and accepted during **Mass Update GST** CSV imports. When no custom slabs are configured, default slabs (`0%`, `5%`, `12%`, `18%`, `28%`) are used.

---

## Admin User Role Permissions (ACL)

Administrators can restrict or grant granular permissions for sub-admins under **System > Permissions > User Roles > Role Resources**:

![Admin Role Resources ACL for GST](/images/admin_acl_roles.webp)

Available GST ACL resources:
* **GST (`Webkul_GstIndia::menu`)**: Top-level GST navigation menu.
  * **Mass Update GST (`Webkul_GstIndia::index`)**: Access to upload CSV files and download `default.csv`.
  * **Support (`Webkul_GstIndia::gst_support`)**: Access to **User Guide**, **Store Extension**, **Ticket/Customisations**, **Services**, **Reviews**, and **Version**.
* **Stores > Settings > Configuration > GST India System Configuration (`Webkul_GstIndia::system_config`)**: Permission to view and update module settings under **GST > Configuration** and **Stores > Configuration > Webkul > GST**.
