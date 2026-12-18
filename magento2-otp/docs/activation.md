# License Activation

Before you can switch **Enable Module** to **Yes** under **One Time Password (OTP)**, activate your license key through **Webkul Base**.

---

## Activate Your License Key

1. Log in to **Magento Admin**.
2. Navigate to **Stores > Settings > Configuration**.
3. Expand **Webkul** in the left panel and click **Module License**.
4. Locate **One Time Password (OTP)** in the **Licensed Modules** table.
5. Enter your purchase **License Key** and click **Save & Verify**.

![Webkul Module License configuration showing verified One Time Password (OTP) license](/images/module_license.webp)

6. Confirm the **Status** badge turns **VERIFIED** (`Master license usage saved successfully.`).
7. Flush Magento caches if prompted, then open **Stores > Settings > Configuration > Webkul > One Time Password (OTP)** to enable the module.

::: warning Cannot Enable Module?
`Webkul_Base` enforces license verification via `ConfigEnableGate`. Saving **Enable Module = Yes** before verification displays: *"Please verify the One Time Password (OTP) license first."*
:::
