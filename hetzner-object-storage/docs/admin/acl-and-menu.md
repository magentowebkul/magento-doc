# Admin Menu & Staff Permissions

Store owners can easily control which team members see **Hetzner Object Storage** settings and manage cloud keys.

---

## Admin Sidebar Menu

Once **Allow files to save on Hetzner Object Storage** is set to **Yes**, **Hetzner Object Storage** appears directly in your left Admin sidebar with quick links for setup and support:

* **Configuration Settings:** Opens your bucket, Fastly CDN, static file, and cache settings directly.
* **Support:** Quick shortcuts to **User Guide**, **Store Extension**, **Ticket/Customisations**, **Services**, **Reviews**, and the installed module **Version** readout.

![Hetzner Object Storage Admin menu in Magento sidebar](/images/admin_sidebar_menu.webp)

---

## Limiting Access for Other Staff Accounts

If you want merchandisers or catalog staff to upload product photos without having permission to change your Hetzner keys:

1. Open **System > Permissions > User Roles**.
2. Click the staff role you want to customize (or click **Add New Role**).
3. Select **Role Resources** on the left side.
4. Change **Resource Access** from **All** to **Custom**.
5. Scroll to **Hetzner Object Storage** in the checklist and uncheck or check access as needed.

![Magento User Role Resources tree highlighting Hetzner Object Storage ACL](/images/admin_acl_roles.webp)

6. Click **Save Role**.

::: tip Safe Daily Workflow for Catalog Teams
Staff without permission to open **Configuration Settings** can still add and edit products normally under **Catalog > Products**—every photo they upload goes straight to Hetzner automatically without exposing your secret keys.
:::
