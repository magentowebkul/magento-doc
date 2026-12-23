# Which rule handles a visit?

Use this sequence when one visitor could match several rules. It describes the storefront’s GeoIP routing request. The [GraphQL query](./headless.md) has a narrower redirect response.

| Order | What Magento checks | What the shopper sees |
| --- | --- | --- |
| 1 | Is the module enabled, and does the visitor’s exact address match an enabled blocked-IP rule? | The configured IP-rule destination takes priority. If the visitor is already there, the module suppresses the repeat redirect. |
| 2 | Can the provider resolve a location for the visitor? | An unresolved location ends country-based routing for that request. It cannot supply a country for the global fallback. |
| 3 | Is there an explicit rule for the current product, category or URL and the detected location? | The matching page rule supplies the destination before a voluntary store suggestion. |
| 4 | Is a store suggestion eligible on this page? Is there an enabled city or country mapping? | A matching city takes priority over the general country. In combined mode, the shopper can select an eligible view and currency. A currency-only offer is possible if no store choice is pending. |
| 5 | Does a country mapping exist, or is a global fallback configured? | An existing country mapping suppresses the global fallback. For an unmapped country the fallback can redirect when **Store View Change** is **Allow**. |
| 6 | Is Google Translation enabled and is the visitor eligible? | The translation prompt can appear when the country is selected and the current store language is outside the country’s mapped language list. |

## Diagnose an unexpected result

Record the landing URL, whether it is a product, category or CMS page, the store view, the rule status and the provider’s location. Check the earliest applicable row first. For example, changing the text of a suggestion cannot change a product restriction that runs before the suggestion.

Use a fresh shopper session when comparing outcomes. Store choices and dismissals can carry over from earlier tests. To test only a location restriction, use a visitor outside your blocked-IP list.
