# Troubleshooting

Common problems and how to fix them.

Logs: `var/log/system.log` (lines start with `Webkul_Mcp`) and `var/log/exception.log`.

---

## Agent Gets `401` or `403`

**Cause:** The key is wrong or revoked, or the **Authentication mode** does not accept that credential type.

**Fix:**

1. Check the key on **System > MCP Server > API Keys & Agents**. Its status must be active and not expired.
2. Check **Authentication Mode and OAuth 2.1 > Authentication mode**. **Signature** mode does not accept API keys.

See [Authentication & OAuth](/admin/authentication.md).

---

## A Tool Answers `Forbidden`

**Cause:** One of these:

* The credential lacks the tool's scope.
* The tool is unselected in **Access Control > Enabled tools**.
* For customer tools, the `X-Customer-Token` header is missing or invalid.

**Fix:** Add the scope to the key, enable the tool, or send a valid customer token. See [Tools & Scopes](/agents/tools-scopes.md).

---

## Requests from a Browser App Are Rejected

**Cause:** The app's origin is not in **Allowed Origins**, or the host is not in **Allowed hosts**.

**Fix:** Add the origin in [General Settings](/admin/general-settings.md) and the host in [Access Control](/admin/access-control.md).

---

## The Chat Widget Does Not Appear

**Cause:** **Store Chat Agent > Enabled** is **No**, or the page cache or CDN still serves old pages.

**Fix:**

1. Set **Store Chat Agent > Enabled** to **Yes** for the store view.
2. Run `php bin/magento cache:flush`.
3. Purge the CDN, if you use one.

---

## New Chat Features Look Missing

For example, a button shows as plain text.

**Cause:** The browser has old widget JavaScript.

**Fix:**

1. Flush the full-page cache. If `cache:flush` is not enough, clear `var/page_cache`.
2. Purge the CDN.
3. Hard-refresh the browser.

---

## The Chat Is Slow on Every Message

**Cause:** The intent classifier is off or cannot run because PHP FFI is disabled. The LLM routes every message.

**Fix:** Enable FFI for PHP-FPM (`ffi.enable=1`), then run:

```bash:no-line-numbers
php bin/magento webkul:mcp:agent:warmup
```
<ExplainCode explanation="Downloads the classifier model and prints load and inference timings. If it fails, FFI is still not available to PHP." />

---

## "Something went wrong" in the Chat

**Cause:** The LLM provider failed or timed out, or the MCP endpoint is disabled.

**Fix:** Check `var/log/system.log`. Confirm **General > Enable MCP endpoint** is **Yes**, and the LLM API key and model are valid. Raise **Timeout (seconds)** if calls time out.

---

## Products Exist but Search Finds None

**Cause:** The products are not salable on the website.

**Fix:**

* In Magento Inventory (MSI), the product's stock must sit in a source assigned to the stock that the website sells from.
* Check the product's status and visibility.

---

## A Payment Method Is Not Offered in the Chat

**Cause:** The method is not selected in either payment list, or Magento does not offer it for that cart (currency, country, order total, or not configured).

**Fix:** Select it under **Offline Payment Methods** or **External Payment Methods** in [Store Chat Agent](/admin/store-chat-agent.md), and check the method's own settings.

---

## PayPal Refuses the Payment

Example messages: "Currency is not supported", or "seller doesn't accept payments in your currency".

**Cause:** A PayPal account and currency issue, not the chat. The PayPal account must accept the store's base currency. PayPal also restricts some domestic payments, for example within India.

**Fix:** Test with a supported currency and a buyer account from another country.
