# Activation

Confirm the module is registered, verify your license key, and enable the MCP endpoint.

---

## 1. Check the Module Status

```bash:no-line-numbers
php bin/magento module:status Webkul_Mcp
```
<ExplainCode explanation="Shows whether Magento lists Webkul_Mcp as enabled or disabled." />

If it is listed under **Disabled Modules**, enable it:

```bash:no-line-numbers
php bin/magento module:enable Webkul_Mcp
php bin/magento setup:upgrade
```
<ExplainCode explanation="Enables the module in app/etc/config.php and runs its database setup." />

---

## 2. Verify the License Key

1. Log in to the Magento Admin.
2. Go to **Stores > Configuration > Webkul > Module License**.
3. Find the row **Webkul_Mcp**.
4. Enter your license key in the row.
5. Click **Save & Verify**.

![Webkul_Mcp license key row in Module License](/images/activation/license-config.webp)

6. In the **License Validation Consent** pop-up, select **I agree to license validation as described above.**
7. Click **Agree & Verify**.

![License Validation Consent pop-up](/images/activation/license-verification-consent.webp)

The row status changes to **VERIFIED**. If the status changes later, click **Re-verify**.

::: tip
To verify the license, Webkul receives your store domain and the license key. No personal data, such as your contact email, is sent.
:::

---

## 3. Enable the MCP Endpoint

1. Go to **Stores > Configuration > Services > MCP Server**. You can also use **System > MCP Server > Configuration**.
2. Open **General**.
3. Set **Enable MCP endpoint** to **Yes**.
4. Click **Save Config**.

The endpoint must be enabled for external AI agents **and** for the Store Chat Agent. The chat talks to the endpoint internally.

For a screenshot and the other fields in this group, see [General Settings](/admin/general-settings.md).

---

## 4. Flush the Cache

```bash:no-line-numbers
php bin/magento cache:flush
```
<ExplainCode explanation="Clears all Magento caches so the new configuration takes effect." />

You can also flush the cache from **System > Tools > Cache Management**.

---

## Next Step

Go to [General Settings](/admin/general-settings.md).
