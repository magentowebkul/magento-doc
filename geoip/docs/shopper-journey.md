# What the shopper sees

## Choose a store language and currency together

Consider a visitor from France opening the US store. In Admin, map France to a French store view, allow EUR there, and enable **Suggest store language and currency together**. Start a new storefront session from a matching public IP.

1. Open the US homepage. The combined suggestion offers the available store languages and currencies. Selecting another store language updates the available currency list.
2. Select the French view and EUR. Confirm the switch, then inspect the destination store and the prices on a product page.
3. Repeat in a fresh session and choose to stay. The current store and currency should persist. If the suggestion offers **Remember my choice for 30 days**, the shopper can retain the choice in that browser.
4. Enable **Show store and currency suggestions only on the homepage** and open a product link directly in a fresh session. The voluntary prompt should stay hidden. A restriction that matches this product can still redirect the visitor.

## Product links and carts

Test a product available in both store views. The switch can take the shopper to the corresponding product page. Repeat with an unavailable product or category. The shopper should see a confirmation before continuing to the destination homepage.

If a shopper with a cart switches websites, the confirmation warns that the cart may not transfer. Cancel to keep shopping on the current website. Test this path with a populated cart before enabling cross-website suggestions.

## Translate the current page

A language selected for Google Translation applies to the displayed page. For a separately merchandised French catalog with its own URLs and prices, map the French store view instead. See [language mappings and prompt settings](./prompts.md).

## Why the destination homepage is offered

For products, GeoIP checks that the destination website carries the product, the product is enabled and its visibility allows it to be shown individually. For categories, the category must be active beneath the destination store’s root category. A category in another root tree can have the same display name without being a valid destination for this switch.

Exercise both confirmation outcomes. Accepting a homepage fallback should land the shopper on the selected store’s homepage. Cancelling should keep the shopper on the current page. Recheck both the currency and cart after a confirmed cross-website switch.
