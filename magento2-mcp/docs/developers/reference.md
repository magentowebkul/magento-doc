# Endpoints & CLI

Reference for developers integrating with the MCP server.

---

## Endpoints

| Path | Purpose |
|---|---|
| `POST /mcp` | MCP Streamable HTTP endpoint |
| `GET /.well-known/mcp.json` | MCP discovery document |
| `GET /.well-known/oauth-protected-resource` | OAuth protected-resource metadata (also under `/mcp`) |
| `POST /mcp/agent/chat` | Store Chat Agent backend, used by the widget |

---

## CLI Commands

| Command | Purpose |
|---|---|
| `bin/magento webkul:mcp:serve` | Run the MCP server over stdio for local MCP clients |
| `bin/magento webkul:mcp:agent:warmup` | Download the chat's classifier model and print timings |

---

## How a Chat Message Is Handled

```mermaid
flowchart TD
  A[Shopper message] --> B{Local intent classifier}
  B -->|confident| C[Intent]
  B -->|below threshold| L[LLM picks intent] --> C
  C -->|tool intent| D[LLM fills tool call for allowed tools only]
  D --> E[Arguments checked against tool schema]
  E --> F["Tool runs through POST /mcp with the chat's API key"]
  F --> G[Code builds cards, cart and order views]
  G --> H[LLM writes short reply from tool result facts]
```

1. The local classifier picks the intent: search products, add to cart, view cart, check out, update the address, or a general store question. If it is unsure, the LLM picks.
2. For a tool intent, the LLM fills in the tool call. It may only use the tools allowed for that intent. Its arguments are checked against the tool's schema.
3. The tool runs through the store's own `/mcp` endpoint with the chat's API key.
4. Product cards, the cart, the category list, and order cards are built by code from the tool result. The LLM only writes the short reply text, using facts from the tool result.

Buttons and forms (**Add to cart**, address forms, choices, **Confirm order**) do not call the LLM.

---

## Database Tables

| Table | Holds |
|---|---|
| `webkul_mcp_api_key` | API keys. Only a hash of the secret is stored, with scopes, status, expiry, and last use. |

---

## Configuration in `env.php`

These values in `app/etc/env.php` override the admin settings:

| Path | Purpose |
|---|---|
| `webkul_mcp/auth/*` | Authentication mode and access settings |
| `webkul_mcp/bearer_token` | The legacy shared bearer token |

---

## Logs

* `var/log/system.log`: lines start with `Webkul_Mcp`.
* `var/log/exception.log`.

---

## Tests

```bash:no-line-numbers
vendor/bin/phpunit -c app/code/Webkul/Mcp/phpunit.xml.dist
```
<ExplainCode explanation="Runs the module's unit tests." />
