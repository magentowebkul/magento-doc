# Admin Configuration

After installing the module, configure it from the Magento Admin panel:

1. Log in to **Magento Admin**.
2. Navigate to **Stores > Configuration > Webkul > Multi-Step Product Setting** (or **Marketplace > Multi-Step Product Setting**).
3. Under **General Settings**:
   - **Enable:** Select **Yes** to enable the multi-step product creation wizard on the seller storefront, or **No** to fall back to the default single-page Marketplace product form.
4. Click **Save Config** and flush the Magento cache (**System > Cache Management**).

![Admin Configuration](/images/admin-config.webp)

---

## Module Information & ACL Permissions
- **Module Information:** The **MpMultiStepProductCreation Module Information** section under **Stores > Configuration > Webkul > Multi Step Product Settings** displays the installed module version and support links.
- **ACL Permissions:** Admins can restrict access via **System > Permissions > User Roles** using:
  - **Marketplace Management > Multi Step Product Creation > Configuration**
  - **Stores > Configuration > Webkul > Multi Step Product Settings**
