# Store Chat Agent

Turn on the storefront chat assistant, connect an LLM, choose payment methods, and style the chat window.

Go to **Stores > Configuration > Services > MCP Server** and open **Store Chat Agent**. Fields in this group are set at the **[store view]** scope.

::: warning
The Store Chat Agent talks to your MCP endpoint internally. Set **General > Enable MCP endpoint** to **Yes** first. See [General Settings](/admin/general-settings.md).
:::

---

## 1. Enable the Chat and Connect the LLM

![Store Chat Agent: enable, LLM provider, model, API key, limits](/images/admin/store-chat-agent-llm-config.webp)

| Field | Default | What it does |
|---|---|---|
| **Enabled** | No | Shows the chat widget on the storefront. |
| **LLM Provider** | OpenAI | OpenAI, Google Gemini, Anthropic Claude, OpenRouter, Mistral, DeepSeek, or Cerebras. |
| **LLM Model** | empty | The model name, for example `gpt-4o-mini`, `gemini-2.5-flash`, or `claude-haiku-4-5`. A small, fast model is enough. |
| **LLM API Key** | empty | Your provider's API key. |
| **Timeout (seconds)** | 15 | Limit for each LLM or MCP call. |
| **Messages per Shopper IP per Minute** | 20 | Per-shopper message limit. |
| **Messages per Minute (All Shoppers)** | 60 | Store-wide message limit. Caps your LLM spend. |

1. Set **Enabled** to **Yes**.
2. Select the **LLM Provider**.
3. Enter the **LLM Model** and **LLM API Key**.
4. Set the two message limits.

---

## 2. Choose Payment Methods

![Offline and external payment methods for the chat](/images/admin/store-chat-agent-payment-method-config.webp)

Both lists show only payment methods enabled under **Stores > Configuration > Sales > Payment Methods**.

| Field | Default | How it works |
|---|---|---|
| **Offline Payment Methods (Completed in Chat)** | `checkmo`, `cashondelivery`, `banktransfer`, `free`, `purchaseorder` | Methods with no payment form, such as Check / Money order or Cash On Delivery. The order is placed inside the chat. |
| **External Payment Methods (Handed Off)** | none | PayPal, cards, wallets, and similar. The shopper continues to the payment page with the cart, address, and shipping method ready. The chat shows the order when they return. |

Nothing from the external list is offered until you select it. Hold **Ctrl** or **Cmd** to select more than one method.

---

## 3. Chat Window Content

![Chat Window Content: name, tagline, avatar, welcome message, suggestions](/images/admin/store-agent-chat-window-content-config.webp)

| Field | Default | Notes |
|---|---|---|
| **Assistant Name** | `Shopping Assistant` | Shown in the chat header. |
| **Tagline** | `Here to help you find the right product` | Short line under the name in the chat header. |
| **Assistant Avatar** | default icon | Square image, 96 x 96 px or larger (jpg, jpeg, png, gif). |
| **Welcome Message** | greeting text | First message of every new conversation. `**bold**` and line breaks are supported. |
| **Input Placeholder** | `Ask about products, sizes, prices…` | Hint text in the message box. |
| **Suggested Questions** | 4 sample questions | One per line, up to 4. Shown as quick-reply chips before the first message. |

---

## 4. Appearance

![Appearance: theme gallery, glass style, launcher position and label](/images/admin/store-agent-appearance-config.webp)

| Field | Default | Notes |
|---|---|---|
| **Theme Gallery** | | Click a card to pick a preset: Aurora Indigo, Ocean Breeze, Sunset Glow, Emerald Mint, Rose Quartz, Midnight Slate, Noir & Gold, Lavender Mist, or Custom colours. |
| **Colour Theme** | Aurora Indigo | The selected preset. Choose **Custom colours** to set **Primary Colour**, **Secondary Colour**, and **Accent Colour**. |
| **Glass Style** | Light glass | **Light glass**, **Dark glass**, or **Follow visitor system setting**. |
| **Launcher Position** | Bottom right | Bottom right or bottom left. |
| **Launcher Label** | `Need help?` | Text beside the launcher icon. Leave empty for an icon-only button. |
| **Show on Mobile** | Yes | Shows the widget on small screens. |

Save the configuration to apply the theme to the storefront.

---

## 5. Intent Classifier

![Intent Classifier settings](/images/admin/store-agent-intent-classifier-config.webp)

A local zero-shot model routes each message before the LLM. It makes most replies faster and cheaper. It works with the defaults. When it cannot run or is unsure, the LLM routes the message instead.

| Field | Default | Notes |
|---|---|---|
| **Enabled** | Yes | Needs PHP FFI enabled for PHP-FPM. |
| **Model** | `Xenova/distilbert-base-uncased-mnli` | Hugging Face ONNX zero-shot model. Downloaded to `var/webkul_mcp/models` on first use. |
| **Hypothesis Template** | `The user wants {}.` | Must contain `{}`. It is replaced by each intent label. |
| **Confidence Threshold** | 0.6 | From 0 to 1. Below it, the LLM decides the intent. |

Warm up the model so the first chat is fast:

```bash:no-line-numbers
php bin/magento webkul:mcp:agent:warmup
```
<ExplainCode explanation="Downloads the classifier model to var/webkul_mcp/models and prints load and inference timings. Needs PHP FFI." />

---

## 6. Save and Flush

1. Click **Save Config**.
2. Flush the cache:

   ```bash:no-line-numbers
   php bin/magento cache:flush
   ```
   <ExplainCode explanation="Clears Magento caches so storefront pages load the chat widget." />

3. If a CDN or full-page cache sits in front of the store, purge it so pages load the widget's latest JavaScript.

Open any storefront page. The launcher appears in the corner you chose. See [Shopping in the Chat](/storefront/shopping.md).

::: tip
The chat creates its own MCP API key, named **Store Chat Agent**, on first use. You do not need to create one.
:::

---

## Next Step

Go to [Connect an AI Agent](/agents/connect.md), or see the shopper experience in [Shopping in the Chat](/storefront/shopping.md).
