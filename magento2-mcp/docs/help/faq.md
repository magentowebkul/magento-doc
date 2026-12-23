# Frequently Asked Questions

---

## What is MCP?

MCP is the Model Context Protocol, an open standard that lets AI agents call tools on other systems. This module makes your Magento store an MCP server, so agents can search, build carts, and order through it.

---

## Do I need the Store Chat Agent to use the MCP server?

No. The MCP server works on its own with external agents. The Store Chat Agent is optional and uses the same MCP tools.

---

## Which LLM providers does the chat support?

OpenAI, Google Gemini, Anthropic Claude, OpenRouter, Mistral, DeepSeek, and Cerebras.

---

## Do I need to create an API key for the Store Chat Agent?

No. The chat creates its own key, named **Store Chat Agent**, on first use. To rotate it, revoke it on the **API Keys & Agents** page. The next chat message creates a new one.

---

## I lost an API key. Can I see it again?

No. Only a hash of the key is stored. Revoke the old key and create a new one.

---

## Can I stop agents from placing orders?

Yes. Do not grant `checkout:write` to the key. To block ordering for everyone, unselect `place_guest_order` and `place_customer_order` under **Access Control > Enabled tools**.

---

## Is shopper data sent to the LLM?

No. Email, addresses, and phone are collected by forms. They are never sent to the LLM or kept in chat history.

---

## Can the LLM place an order by itself?

No. Only the single-use **Confirm order** button places an order.

---

## Does the chat need PHP FFI?

No, but it is recommended. With FFI, a local classifier handles most messages without an LLM call. Without it, the LLM routes every message and replies are slower.

---

## Which product types can be bought in the chat?

Simple, virtual, configurable, and simple or virtual products with custom options. Products with a required file-upload option, and bundle, grouped, and downloadable products, link to the product page instead. See [Shopping in the Chat](/storefront/shopping.md#product-types-supported).

---

## Can shoppers pay with PayPal or cards in the chat?

Yes, through hand-off. Select the method under **External Payment Methods (Handed Off)**. The shopper continues to the payment page with the cart ready, and the chat shows the order when they return.

---

## Can I limit LLM spend?

Yes. Set **Messages per Minute (All Shoppers)** in [Store Chat Agent](/admin/store-chat-agent.md).

---

## Does Magento issue OAuth tokens?

No. In **OAuth 2.1** mode, Magento only validates tokens from your own authorization server, such as Keycloak, Auth0, or Okta.

---

## Can I use the chat for one store view only?

Yes. The **Store Chat Agent** settings are set per store view. Set **Enabled** to **Yes** only in the store views you want.
