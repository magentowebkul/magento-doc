# Activation

After installing the extension, activate your license and turn the extension on in the Magento Admin.

---

## 1. Activate the License

The Power BI Connector checks its license through **Webkul Base**:

1. Log in to your Magento Admin.
2. Go to **Stores > Configuration > Webkul > Module License**.
3. Find **Webkul_PowerBiConnector** in the **Licensed Modules** list.
4. Enter the license key from your Webkul account.
5. Click **Save & Verify**. The status changes to **Verified**.

![Module License](/images/module-license.webp)

---

## 2. Enable the Extension

1. Go to **Stores > Configuration > Webkul > Power Bi**.
2. Under **General Settings**, set **Enable** to `Yes`.
3. Click **Save Config**.

![Enable the extension](/images/admin-config-general.webp)

4. Flush the Magento cache under **System > Cache Management**.

![Flush Cache](/images/flush-cache.webp)

---

::: tip Activation Note
When **Enable** is set to `Yes`, the **Power Bi** menu appears in the Admin sidebar. Next, [get your Azure credentials](/setup/azure-app.md) and [connect to Power BI](/setup/configuration.md).
:::
