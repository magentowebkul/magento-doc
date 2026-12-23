# Restrict a resource or redirect an IP address

Use **Geo Ip → Redirect** for a country or region rule. Use **Geo Ip → Blocked Ip(s)** for an address rule. Choose a destination that visitors in the affected group can open.

## Products, categories and URLs

Restrict customers based on their country and state from viewing specific products, categories, or URLs.

![Redirect Grid](https://cdnblog.webkul.com/blog/wp-content/uploads/2024/05/magento2-geoip-redirection-1536x861.webp)

- Click **Add New** to restrict access to a resource.

![Create Redirect Rule](https://cdnblog.webkul.com/blog/wp-content/uploads/2024/05/magento2-geoip-product-redirect-1-1536x1207.webp)
- **Status**: Toggle rule status.
- **Type**: Select *Product*, *Category*, or *URL* restriction.
- Depending on **Type**, use **Select Product**, **Categories**, or **Url** to identify the restricted page.
- **Redirect To**: Define the target page URL where restricted users will be sent.
- **Country** and **State**: Select the location the rule applies to.

## IP addresses
Redirect visitors with matching IP addresses to a specified landing page.

![Blocked IPs Grid](https://cdnblog.webkul.com/blog/wp-content/uploads/2024/05/magento2-geoip-blocked-ips-1536x848.webp)

- Click **Add New** to register a new IP block rule.

![Create Blocked IP Rule](https://cdnblog.webkul.com/blog/wp-content/uploads/2024/05/magento2-geoip-blocked-ip-details-1536x780.webp)
- **Status**: Enable or disable the IP blocking.
- **Ip Address**: Enter the blacklisted IP addresses (comma-separated).
- **Redirect To**: The URL where blocked visitors will be redirected (e.g., custom landing page).

For visitors whose country has no store mapping, configure **Global Ip Redirection → Redirection URL**.

## Set up a page rule by resource type

| Type | What to enter | Paired test |
| --- | --- | --- |
| Product | Select the product or products, country, state or region, and destination. | Open one selected product and one unselected product from the same location. |
| Category | Select the category, country, state or region, and destination. | Open the category page itself, then open a product in it. A category page rule and a product rule are evaluated on different page actions. |
| URL | Enter the full source URL as it appears on the storefront and the destination in **Redirect To**. The URL rule compares the stored source with the current URL. Keep the source and destination distinct. | Open the source URL, then open the destination directly and verify it stays open. |

If Magento reports invalid state data, select the listed state or provide the region when the form uses a text field. If it reports a duplicate, review the existing rule for that resource and location before creating another.

## Enter exact IP addresses

Enter one IPv4 or IPv6 address, or separate individual addresses with commas **without spaces**. For example, `192.0.2.10,192.0.2.11` illustrates the entry format. Wildcards, CIDR networks and address ranges are outside this field’s format. An address already assigned to another record can trigger a duplicate error. Edit the existing record to change its destination.

Use an informational page the affected visitor can open. Verify the original page redirects once, the destination stays open, and an unaffected visitor still sees the original page. See [rule order](./routing-order.md) when a visitor also has a store mapping.
