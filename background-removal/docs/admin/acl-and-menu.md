# Admin Menu & Staff Permissions

Store owners can control which staff members see **Background Removal** settings or use background editing tools in Magento Admin.

---

## Admin Sidebar Menu

Once **Enable** is set to **Yes**, **Background Removal** appears in your left Admin sidebar with shortcuts for daily configuration and support:

* **Configuration Settings:** Opens your module settings directly.
* **Support:** Quick links to **Module Version**, **User Guide**, **Store Extension**, **Ticket/Customisations**, **Services**, and **Reviews**.

![Background Removal Admin sidebar menu](/images/admin_sidebar_menu.webp)

---

## Limiting Access for Staff Accounts

If you want catalog or merchandising staff to manage products without having access to change **Background Removal** settings or run background editing tools:

1. Open **System > Permissions > User Roles**.
2. Click the staff role you want to edit (or click **Add New Role**).
3. Click **Role Resources** on the left side.
4. Change **Resource Access** from **All** to **Custom**.
5. Scroll to **Background Removal** (and **Stores > Settings > Configuration > BackgroundRemoval Configuration Section**) and check or uncheck permissions as needed.

![Magento User Role Resources tree showing Background Removal ACL](/images/admin_acl_roles.webp)

6. Click **Save Role**.

::: tip Built-In Protection for Restricted Staff
Staff accounts without **Background Removal** permission cannot open the configuration page or trigger background-removal actions—Magento automatically blocks unauthorized requests.
:::
