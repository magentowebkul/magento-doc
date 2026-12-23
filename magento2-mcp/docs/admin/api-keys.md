# API Keys & Agents

Create an API key for each AI agent and see the status of every tool.

Go to **System > MCP Server > API Keys & Agents**.

The top of the page shows the current **Authentication mode**. API keys are accepted in the **Bearer**, **Both**, and **OAuth 2.1** modes. The **Allowed hosts, scopes and tool settings** link opens [Access Control](/admin/access-control.md).

---

## Create an API Key

![API keys form with name, scopes and expiry](/images/admin/mcp-api-key-mngmt-config.webp)

1. In **Name**, enter a label for the agent, for example `Claude Desktop`.
2. Under **Scopes**, tick only the scopes the agent needs. See the table below.
3. Optional: set **Expires on (optional)**. Leave it empty for a key that does not expire.
4. Click **Create API key**.
5. Copy the key from the message. Keys start with `wmcp_`.

::: danger
The key is shown **once**. It cannot be displayed again. Only a hash is stored. If you lose it, revoke it and create a new one.
:::

The agent sends the key in a header:

```http:no-line-numbers
Authorization: Bearer wmcp_your_key_here
```
<ExplainCode explanation="Every MCP request from the agent must carry this header." />

### Scopes

| Scope | Allows |
|---|---|
| `catalog:read` | Read the product catalog: search products and list categories. |
| `system:read` | Read store system information, such as the Magento version. |
| `cart:read` | Read a guest or customer cart, and list shipping and payment methods. |
| `cart:write` | Create a cart, add items, and set email, addresses, and shipping method. |
| `checkout:write` | Place orders. |
| `customer:act` | Act on a logged-in customer's own cart and checkout. The request must carry that customer's token in `X-Customer-Token`. |
| `customer:lookup` | Check whether an email has an account. |

::: tip Common scope sets
* Read-only catalog agent: `catalog:read`.
* Agent that places guest orders: `catalog:read`, `cart:read`, `cart:write`, `checkout:write`.
:::

::: warning
`customer:lookup` reveals whether an email is registered. Grant it only to keys you trust.
:::

---

## Manage Existing Keys

![API keys list with Revoke and Delete actions](/images/admin/mcp-api-key-create-admin.webp)

The list shows each key's **Name**, the start of the **Key**, **Scopes**, **Status**, **Created**, **Expires**, and **Last used**.

| Action | Result |
|---|---|
| **Revoke** | The key stops working on the next request. It stays in the list as revoked. |
| **Delete** | The key is removed permanently. |

::: tip Store Chat Agent key
The Store Chat Agent creates its own key, named **Store Chat Agent**, on first use. You do not need to create it. To rotate it, revoke it here. The next chat message creates a new one.
:::

---

## Tools

![Tools table with required scope and status](/images/admin/mcp-available-tools.webp)

The **Tools** table lists every MCP tool with its **Required scope**, **Status**, and **Description**. Status is **Disabled** when the tool is unselected under **Access Control > Enabled tools**.

For the full list, see [Tools & Scopes](/agents/tools-scopes.md).

---

## Next Step

Go to [Store Chat Agent](/admin/store-chat-agent.md), or [Connect an AI Agent](/agents/connect.md).
