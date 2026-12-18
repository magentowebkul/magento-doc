# Admin Menu & Permissions

## Admin Sidebar Menu

When **Enable Module** (`otp/enable/otp_enable`) is set to **Yes**, the **Webkul Otp** menu becomes visible in the Magento Admin sidebar (`dependsOnConfig="otp/enable/otp_enable"` in `etc/adminhtml/menu.xml`). When disabled, the sidebar menu is hidden while **Stores > Settings > Configuration > Webkul > One Time Password (OTP)** remains accessible so administrators can re-enable it.

![Admin Sidebar Menu showing Webkul Otp and module version](/images/admin_sidebar_menu.webp)

### Menu Structure

| Menu Item | Resource ID | Purpose |
|---|---|---|
| **Webkul Otp** | `Webkul_Otp::manager` | Top-level module menu (`dependsOnConfig="otp/enable/otp_enable"`). |
| **Configuration** | `Webkul_Otp::settings` | Opens `Stores > Configuration > Webkul > One Time Password (OTP)`. |
| **Support** | `Webkul_Otp::support` | Submenu grouping Webkul links and the dynamic module version. |
| **User Guide / Store Extension / Ticket/Customisations / Services / Reviews** | `Webkul_Otp::userguide`, `extension`, `uvdesk`, `services`, `reviews` | External support and store links (`target="_blank"`). |
| **Version : 5.0.5** | `Webkul_Otp::module_version` | Display-only item dynamically populated from `composer.json` by `Webkul\Otp\Plugin\MenuVersionPlugin`. |

---

## Staff ACL Permissions

To restrict Admin staff access to **Webkul Otp**, go to **System > Permissions > User Roles**, select a role, open **Role Resources**, and set **Resource Access** to **Custom**:

![Webkul Otp ACL Role Resources tree](/images/admin_acl_roles.webp)

### Available ACL Nodes (`etc/acl.xml`)

* **`Webkul_Otp::manager`** — Webkul Otp *(root menu)*
  * `Webkul_Otp::settings` — Configuration
  * `Webkul_Otp::support` — Support
    * `Webkul_Otp::userguide` — User Guide
    * `Webkul_Otp::extension` — Store Extension
    * `Webkul_Otp::uvdesk` — Ticket/Customisations
    * `Webkul_Otp::services` — Services
    * `Webkul_Otp::reviews` — Reviews
    * `Webkul_Otp::module_version` — Version
* **`Webkul_Otp::webkul`** — *Stores > Settings > Configuration > Webkul > One Time Password (OTP)* (`Magento_Config::config`)
