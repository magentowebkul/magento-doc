# General Settings

Turn the MCP endpoint on and set request limits.

Go to **Stores > Configuration > Services > MCP Server** and open **General**. You can also use **System > MCP Server > Configuration**.

![MCP Server General settings](/images/admin/admin-config-general-setting.webp)

---

## Fields

| Field | Default | What it does |
|---|---|---|
| **Enable MCP endpoint** | No | Turns on `POST /mcp`. Must be **Yes** for external agents and for the Store Chat Agent. |
| **Allowed Origins** | empty | Browser origins allowed to call the endpoint, one per line, for example `https://app.example.com`. |
| **Max request body (bytes)** | | Requests larger than this are rejected. |
| **Rate limit per credential (requests/minute)** | | Requests per minute for each API key, token, or agent. |
| **Rate limit per IP (requests/minute)** | | Requests per minute for each client IP address. |

All fields in this group are set at the **[global]** scope.

::: tip Allowed Origins
A request with any `Origin` header not in the list is rejected. A request with no `Origin` header, such as a server-side agent, is not blocked by this list. It still needs valid authentication.
:::

---

## Steps

1. Set **Enable MCP endpoint** to **Yes**.
2. Optional: in **Allowed Origins**, enter the origin of each browser app that calls the endpoint.
3. Optional: set **Max request body (bytes)**, **Rate limit per credential**, and **Rate limit per IP**.
4. Click **Save Config**.

---

## Next Step

Go to [Access Control](/admin/access-control.md).
