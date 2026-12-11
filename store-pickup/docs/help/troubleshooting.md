# Troubleshooting

| What you see | What to check |
|---|---|
| Store Pickup is missing from checkout | Check website scope, carrier enablement, allowed countries, the address and search radius, and product quantities at an enabled location. |
| The Store Pickup menu is missing | Enable Store Pickup and check that the user's Admin role can access the relevant menu items. |
| The map or address suggestions fail | Check the selected provider. For Google Maps, check billing, key restrictions, enabled APIs, and support for legacy autocomplete. |
| The locator link opens a missing page | Enable both the carrier and **Enable Store Locator Landing Page** in the applicable scope. |
| The requested pickup time is rejected | Check for a holiday, emergency closure, closed day, or break. Pick a time during operating hours. |
| A customer cannot find their code | Check the pickup details or scheduling email. Use the resend option in the handover dialog if needed. |
| Handover is blocked | Check that the order is eligible, invoicing is complete where required, the manager is assigned to the selected store, and the six-digit code matches. |
| An overdue order is still open | Check the module expiry options, Magento cron, and the order history. Confirm Magento permits cancellation or a credit memo for that order. |

When contacting support, include the module version, the affected Admin or store-view scope, and an anonymized description of the cart or pickup order.
