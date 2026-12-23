# Introduction

**Magento 2 MCP Server & Store Chat Agent** (`Webkul_Mcp`) lets AI agents shop your Magento 2 store, safely.

The module adds two things to a Magento 2.4 store:

1. **An MCP server.** MCP is the Model Context Protocol. Any MCP-capable AI agent or app can connect to your store. It can search products, browse categories, build a cart, and place an order through a fixed set of **tools**. Every call is authenticated and checked against the permissions (**scopes**) of the credential that made it.
2. **A Store Chat Agent.** A chat widget appears on every storefront page. Shoppers ask for products, add them to the cart, and check out without leaving the chat. The widget uses the same MCP tools as an external agent, so it never has more access than one.

---

## How It Works

```mermaid
flowchart LR
  A[External AI agent] -->|API key, signature or OAuth| M["POST /mcp"]
  S[Shopper] --> W[Store Chat Agent widget] --> C["POST /mcp/agent/chat"] -->|own API key| M
  M --> T{Scope check}
  T -->|allowed| K[Catalog, cart and checkout tools]
  T -->|denied| F[Forbidden]
```

---

## MCP Server Features

* MCP over Streamable HTTP at `POST /mcp`. Also over stdio for local tools (`bin/magento webkul:mcp:serve`).
* 24 tools: catalog search, category tree, product options, guest cart and checkout, logged-in customer cart and checkout, email lookup, and Magento version.
* Four ways to authenticate:
  * API keys
  * A legacy bearer token
  * Signed agent requests (RFC 9421 HTTP message signatures)
  * OAuth 2.1 access tokens from your own identity provider
* Per-credential scopes and a per-tool on/off switch.
* Allowed origins and hosts, a request size limit, and rate limits per credential and per IP.
* Discovery documents at `/.well-known/mcp.json` and `/.well-known/oauth-protected-resource`.

## Store Chat Agent Features

* A chat widget on every storefront page with your own name, avatar, welcome text, suggested questions, colour theme, and position.
* Product search with product cards, a linked category list, add to cart, and view cart.
* The chat cart is the storefront cart. The minicart updates live.
* Full checkout inside the chat with forms and buttons: email, addresses, shipping method, payment method, review, and confirm.
* Guests whose email already has an account get a login popup. After login, the guest cart merges into the account.
* Logged-in customers skip the email step and pick a saved address.
* Offline payment methods complete in the chat. External methods (PayPal, cards, wallets) hand the shopper off, and the chat shows the order when they come back.
* Choice of LLM: OpenAI, Google Gemini, Anthropic Claude, OpenRouter, Mistral, DeepSeek, or Cerebras.
* A local intent classifier handles most messages without an LLM call.

## Privacy by Design

* Email, addresses, and phone are collected by forms. They are never sent to the LLM or kept in chat history.
* An order is placed only through a single-use **Confirm order** button. The LLM cannot place an order.

---

## Who This Guide Is For

| Reader | Start here |
|---|---|
| Store admin | [Requirements](/requirements.md), then [Activation](/activation.md) |
| Admin connecting an AI app | [Connect an AI Agent](/agents/connect.md) |
| Admin turning on the chat | [Store Chat Agent](/admin/store-chat-agent.md) |
| Developer | [Endpoints & CLI](/developers/reference.md) |

---

## Next Step

Go to [Requirements](/requirements.md).
