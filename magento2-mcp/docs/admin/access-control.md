# Access Control

Restrict which hosts are served, which scopes unregistered agents and the legacy token get, and which tools anyone can call.

Go to **Stores > Configuration > Services > MCP Server** and open **Access Control**.

::: warning
Values set in `app/etc/env.php` under `webkul_mcp/auth/*` override these settings.
:::

![Access Control: API keys link, allowed hosts, trust policy, default scopes](/images/admin/admin-config-access-control-allowed-host-api-key-management.webp)

---

## API Keys and Agents

Click **Manage API keys, agents and tools** to open the **MCP API Keys & Agents** page. See [API Keys & Agents](/admin/api-keys.md).

## Allowed Hosts

Enter one hostname per line. Do not include the scheme. Ports are ignored.

* Requests and signatures for any other host are rejected.
* Leave it empty to allow only your store's base URL host.

## Agent Trust Policy

Applies to signed agent requests only.

| Option | Behaviour |
|---|---|
| **Allowlist** (default) | Only registered agents can call. |
| **Open** | Any agent with a valid signature can call. It gets the **Default scopes for unregistered agents**. |

## Default Scopes for Unregistered Agents

Scopes given to unregistered signed agents when **Agent trust policy** is **Open**. Default: `catalog:read`.

---

![Access Control: legacy bearer token scopes and enabled tools](/images/admin/admin-config-access-scope-and-tools-management.webp)

## Scopes of the Legacy Bearer Token

Scopes for the single shared bearer token stored in `app/etc/env.php` under `webkul_mcp/bearer_token`. Default: `catalog:read`, `system:read`.

API keys carry their own scopes and ignore this field. Prefer API keys over the legacy token.

## Enabled Tools

All tools are enabled by default. Each line shows the tool name, title, and required scope.

1. Hold **Ctrl** (Windows/Linux) or **Cmd** (macOS).
2. Click a tool to unselect it.
3. Click **Save Config**.

An unselected tool is hidden from every agent **and** from the Store Chat Agent. Tools added by a later release are enabled automatically.

::: warning
The Store Chat Agent needs the catalog, cart, and checkout tools. If you disable a tool it uses, that step stops working in the chat.
:::

For what each tool does, see [Tools & Scopes](/agents/tools-scopes.md).

---

## Next Step

Go to [Authentication & OAuth](/admin/authentication.md).
