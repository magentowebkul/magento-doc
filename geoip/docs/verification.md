# Verify your setup

| Check | What to do | Expected result |
| --- | --- | --- |
| Provider | Save the settings and use **Test Connection** in the same scope. | The provider returns a country. If it fails, check the saved credentials and provider quota. |
| Store and currency | From a public IP in a mapped country, open the homepage in a fresh browser session and accept the suggestion. | The selected store view and display currency take effect. If the currency is missing, check allowed currencies and exchange rates for the destination store. |
| Stay on current store | Repeat in a fresh session, choose to stay, then navigate to another page with **Show Only Once Per Session** enabled. | The current selection persists and the prompt stays dismissed. |
| Homepage-only prompts | Enable the homepage-only setting and open a product directly. | Store and currency suggestions stay hidden. A matching restriction still redirects. |
| Consented history | Grant history consent on the storefront, browse, then filter **Visitor History** to the website. | The visit appears for an authorized role. A location needs five visits to appear in the geographic report. |

For a stale price on the first product page after switching currency with the built-in cache on Magento Open Source 2.4.8-p5, see the version-specific patch in the module’s `patches/magento-page-cache-2.4.8-p5.patch`. Test in staging with two independent shopper sessions before deployment.

## Worked acceptance cases

The following examples use disposable catalog data so that the visible result is easy to check. The USD/EUR rate is illustrative.

| Fixture | Action | What to look for |
| --- | --- | --- |
| A USD 20.00 product, EUR allowed, sample rate of 0.90 EUR per USD | Warm the product URL in two independent sessions. Accept EUR in one, keep USD in the other, and revisit the same URL. | The first rendered response should show €18.00 and $20.00 respectively, with the same tax and price context. Check both prices on the same warmed URL. |
| An Austin-specific store mapping | Visit the same product from test locations in Austin and Dallas. | Austin qualifies for the city-specific suggestion. Dallas follows the general country rule if one exists. |
| A restricted product with an active store mapping | Dismiss the voluntary suggestion first, then open the restricted product from the matching location. Repeat with the store mapping disabled. | Both visits reach the page-rule destination. Session dismissal does not override a mandatory restriction. |
| A cart on website A and a product unavailable on website B | Choose website B, inspect the warning, cancel, then repeat and confirm. | Cancellation preserves the current cart. Confirmation sends the shopper to B’s homepage when no destination product is available. |

## Theme and device checks

Repeat the storefront cases in the theme you deploy. Earlier checks covered Luma and selected Magento Blank journeys. Hyvä, production Varnish and a complete right-to-left layout were outside that verification. On a narrow viewport, use a normal tap on both switch and stay, check that the overlay closes, and inspect the resulting store and currency. Test the sticky banner separately from the modal.

## Information to include in a support ticket

Include the Magento and module versions, storefront theme, store scope, routing provider, page type, browser, expected destination and observed destination. For pricing, include the base price, exchange rate and whether the result changes on a fresh URL. For history, report the retention mode, website role and filters using synthetic records. **Geo Ip → Support → Ticket/Customisations** opens the module’s support channel.

## Save a copy of a walkthrough

Open **More page actions** beside **Copy page**. Select PDF, Word, RTF, HTML, Markdown or plain text to export the current walkthrough. For a directly downloaded PDF, choose **Rasterized** and then **Export PDF**. **Native (vector)** opens the browser print dialog.

## Run browser checks in headless mode

From the GeoIP module checkout, set `LIVE_STOREFRONT_URL` to the sample-data storefront you want to verify. With Playwright and Chrome installed, run the public page checks without opening a browser window:

```sh
LIVE_HEADLESS=1 playwright test -c tests/live/playwright.config.cjs --project=Chrome public-storefront.spec.cjs
```

These checks open the home, product, category, customer service and cart pages. The shopping tests cover adding an item to the cart. For the full live suite, including Admin configuration changes, follow the prerequisites in the module’s `ci/README.md` and run one suite at a time.
