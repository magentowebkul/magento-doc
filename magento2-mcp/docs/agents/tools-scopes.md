# Tools & Scopes

A credential can call a tool only when it holds that tool's scope. Scopes come from the API key, the OAuth token, the agent registration, or the defaults set in [Access Control](/admin/access-control.md).

---

## Scopes

| Scope | Allows |
|---|---|
| `catalog:read` | Search the catalog and list categories |
| `system:read` | Read store system information (Magento version) |
| `cart:read` | View carts, list shipping and payment methods |
| `cart:write` | Create carts, add products, set email, addresses, and shipping method |
| `checkout:write` | Place orders |
| `customer:act` | Act on a logged-in customer's own cart and checkout (needs a customer token) |
| `customer:lookup` | Check whether an email already has an account |

---

## Catalog and System Tools

| Tool | Scope | What it does |
|---|---|---|
| `search_catalog` | `catalog:read` | Search by text (product name or SKU), category, price range, product type, and filterable attributes |
| `list_category` | `catalog:read` | Active category tree of the store (id, name, parent, URL, children) |
| `get_product_options` | `catalog:read` | Configurable attributes (with in-stock variants) and custom options of a product, by id |
| `get_magento_version` | `system:read` | Magento version and edition |

## Guest Cart and Checkout Tools

| Tool | Scope | What it does |
|---|---|---|
| `create_guest_cart` | `cart:write` | New guest cart with items |
| `view_guest_cart` | `cart:read` | Items, quantities, prices, totals |
| `add_to_guest_cart` | `cart:write` | Add items (creates a cart when the session has none) |
| `set_guest_email` | `cart:write` | Email for the order |
| `set_guest_shipping_address` | `cart:write` | Shipping address |
| `set_guest_billing_address` | `cart:write` | Billing address |
| `get_guest_shipping_methods` | `cart:read` | Carriers and rates for the address |
| `set_guest_shipping_method` | `cart:write` | Choose a carrier and method |
| `get_guest_payment_methods` | `cart:read` | Payment methods available for the cart |
| `place_guest_order` | `checkout:write` | Place the order, returns the order number |

## Customer Tools

| Tool | Scope | What it does |
|---|---|---|
| `check_customer_email` | `customer:lookup` | Whether an email has an account |
| `view_customer_cart` | `cart:read` + `customer:act` | The customer's cart |
| `add_to_customer_cart` | `cart:write` + `customer:act` | Add items to the customer's cart |
| `get_customer_addresses` | `cart:read` + `customer:act` | The customer's saved addresses |
| `set_customer_shipping_address` | `cart:write` + `customer:act` | Saved address id or a new address |
| `set_customer_billing_address` | `cart:write` + `customer:act` | Saved address, new address, or same as shipping |
| `get_customer_shipping_methods` | `cart:read` + `customer:act` | Carriers and rates |
| `set_customer_shipping_method` | `cart:write` + `customer:act` | Choose a carrier and method |
| `get_customer_payment_methods` | `cart:read` + `customer:act` | Available payment methods |
| `place_customer_order` | `checkout:write` + `customer:act` | Place the customer's order |

---

## Things to Know

### Search Results

* `search_catalog` returns only products that are enabled, visible, and salable on the store's website.
* `filters.category_id` includes subcategories.
* The tool's description lists the store's category ids and names, so an agent can turn "processors" into an id.

### Product Options

`search_catalog` marks products with `has_options: true` when something must or may be chosen.

1. Call `get_product_options` with the product id.
2. Pass the chosen ids in the cart tools as `items[].options`:

```json
{
  "super_attribute": { "93": 52 },
  "custom_options": {
    "7": "21",
    "8": ["30", "31"],
    "9": "text",
    "10": "2026-12-24",
    "11": "2026-12-24T18:30",
    "12": "18:30"
  }
}
```
<ExplainCode explanation="super_attribute maps configurable attribute ids to option ids. custom_options maps custom option ids to a value: an option id, a list of ids, free text, a date, a date and time, or a time." />

Cart lines return the chosen options as `options: [{label, value}]`.

Every Magento custom option type works except file upload. A product with a required file option has `purchasable: false` and must be bought on its product page.

### Guest Cart Tools

Guest cart tools keep the cart in the MCP session, so `cart_id` is optional. They refuse carts that belong to a customer.

### Customer Tools

Customer tools act on the customer named by a Magento customer token in the `X-Customer-Token` header. Get one from `POST /rest/V1/integration/customer/token`. The token is checked on every request.

Customer tools take no cart id or customer id. Without `customer:act` or a valid token, they answer:

```text:no-line-numbers
Forbidden: this tool is not permitted for the current agent.
```

### Email Lookup

`check_customer_email` reveals whether an email is registered. Grant `customer:lookup` only to keys you trust.

### Hide a Tool

To hide a tool from everyone, unselect it under **Access Control > Enabled tools**. See [Access Control](/admin/access-control.md#enabled-tools).
