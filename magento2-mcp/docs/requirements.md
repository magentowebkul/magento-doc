# Requirements

Check these requirements before you install the **MCP Server & Store Chat Agent** module.

---

## Platform

| Requirement | Version |
|---|---|
| Magento Open Source / Adobe Commerce | 2.4.x (tested up to 2.4.9) |
| PHP | 8.2 or later (tested up to PHP 8.5) |

## Required Modules

| Module | Notes |
|---|---|
| Magento Inventory (MSI) | `Magento_InventorySalesApi` must be enabled. Search returns only salable products. |

## Composer Packages

| Package | Version |
|---|---|
| `mcp/sdk` | `^0.8.1` |
| `nyholm/psr7` | `^1.8` |

See [Installation](/installation.md) for the commands.

## Optional: PHP FFI

The Store Chat Agent uses a local intent classifier to route most messages without an LLM call. It needs PHP **FFI** enabled for PHP-FPM:

```ini:no-line-numbers
ffi.enable=1
```
<ExplainCode explanation="Turns on PHP's Foreign Function Interface, which the local ONNX intent classifier needs to run." />

Without FFI, the chat still works. The LLM picks the intent for every message instead, so replies are slower.

## Accounts and Access

* For the Store Chat Agent: an API key from one supported LLM provider. Supported providers are OpenAI, Google Gemini, Anthropic Claude, OpenRouter, Mistral, DeepSeek, and Cerebras.
* For external agents: an MCP-capable AI app or client.
* Magento Admin access.
* SSH access to the server to run `bin/magento` and `composer` commands.
* Your license key for this extension.

---

## Next Step

Go to [Installation](/installation.md).
