# Connect an AI Agent

Let an AI app (an MCP client) search your catalog and place orders.

---

## 1. Enable the Endpoint

Go to **Stores > Configuration > Services > MCP Server > General**. Set **Enable MCP endpoint** to **Yes** and click **Save Config**.

See [General Settings](/admin/general-settings.md).

---

## 2. Create an API Key

1. Go to **System > MCP Server > API Keys & Agents**.
2. Enter a **Name** and tick only the scopes the agent needs.
   * Read-only catalog agent: `catalog:read`.
   * Agent that places guest orders: add `cart:read`, `cart:write`, and `checkout:write`.
3. Click **Create API key**.
4. Copy the key. It starts with `wmcp_`.

::: danger
The key cannot be displayed again. Copy it when it is shown.
:::

See [API Keys & Agents](/admin/api-keys.md).

---

## 3. Point Your MCP Client at the Store

| Setting | Value |
|---|---|
| Server URL | `https://<your-store>/mcp` |
| Transport | Streamable HTTP |
| Header | `Authorization: Bearer wmcp_...` |

Most clients take a URL plus headers. For example:

```json
{
  "mcpServers": {
    "my-store": {
      "url": "https://your-store.example.com/mcp",
      "headers": { "Authorization": "Bearer wmcp_your_key_here" }
    }
  }
}
```
<ExplainCode explanation="Registers your store as an MCP server named my-store. Replace the URL with your store's domain and the key with the one you copied." />

---

## 4. Check It Works

Send a raw `initialize` request:

```bash:no-line-numbers
curl -s https://your-store.example.com/mcp \
  -H 'Authorization: Bearer wmcp_your_key_here' \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"curl","version":"1"}}}'
```
<ExplainCode explanation="Opens an MCP session. A successful reply lists the server's capabilities." />

The reply carries an `Mcp-Session-Id` header. Send it on the following requests, such as `tools/list` and `tools/call`. Your MCP client does this for you.

---

## 5. Optional Hardening

* List the browser origins allowed to call the endpoint in **General > Allowed Origins**.
* Restrict **Access Control > Allowed hosts**.
* Set the rate limits in **General**.
* Unselect tools you do not want to expose in **Access Control > Enabled tools**.

See [Access Control](/admin/access-control.md).

---

## Revoke Access

On the **API Keys & Agents** page, click **Revoke** or **Delete** next to the key. It stops working on the next request.

---

## Local Clients over stdio

A local MCP client on the server can run the MCP server over stdio instead of HTTP:

```bash:no-line-numbers
php bin/magento webkul:mcp:serve
```
<ExplainCode explanation="Runs the MCP server over standard input and output for local MCP clients." />

---

## Next Step

Go to [Tools & Scopes](/agents/tools-scopes.md).
