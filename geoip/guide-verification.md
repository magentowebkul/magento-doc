# GeoIP guide and instance verification

23 December 2026. Magento Open Source 2.4.8-p5, PHP 8.4.28, isolated database `geoip_qa`, table prefix `qa_`. The stock and history-enabled packages are distinguished in the guide. The checks below used the local history-enabled working tree.

## Result

The full Magento browser suite attempted 84 cases across Chromium, Firefox, WebKit and mobile Chromium. Twenty passed. The remaining 64 stopped during setup when Magento rejected enabling GeoIp with “Please verify the GeoIp license first.” Their feature assertions did not execute. After redeployment, all 20 runnable cases passed again across the same four browser profiles. A licensed Admin or shopper operation remains outstanding wherever it is listed below.

After the corrections, 42 module unit tests (107 assertions) and 19 Magento integration tests (131 assertions) passed. The integration suite also passed after setup upgrade and DI compilation. The module package check, Magento coding standards and level-5 PHPStan passed.

All 24 guide pages opened at 1366 px and 390 px in Chromium. The final build contained 25 HTML files including the 404 page. The link check verified 784 page/reference pairs and eight external screenshots. Six exports downloaded from the introduction, including a directly rendered PDF. The documentation repository’s three build-script tests passed.

## Corrections and regression evidence

| Finding | Correction and verification |
| --- | --- |
| A first Google location response omitted the country name. A subsequent country-only response could reuse the previous region. | Tested a fresh India result, a repeated lookup, a move to Singapore without region data, and a repeated Singapore lookup. The first test failed before the fix and passed afterward. |
| Routing and the language header checked translated display names when deciding whether a country had a store mapping. | A mapping saved with the label Deutschland was missed for Germany. Both consumers now check the exact country code and enabled status. The QA database regression passed. |
| The resource redirect editor was labeled Blocked Ip(s). | The editor label now matches Redirect in the Admin menu. The test failed against the old form and passed after the XML correction. |
| Store, currency and restriction instructions named fields differently from the Admin forms. | Updated field names, the full source-URL instruction, manual currency choice, session dismissal and translation selector behavior. |
| Setup implied that an enabled PHP module was sufficient to activate GeoIp. | Added Default Config license verification, the actual rejection message, the first-time path before the sidebar appears, and the tested CLI memory limit. |
| The guide inherited download actions that its stylesheet hid. | Added downloads to the visible More page actions menu and exercised plain text, Markdown, HTML, RTF, Word and PDF. |

## Verification by guide page

Links point to the exact source walkthrough. The line numbers identify the section starts in this revision. A source or integration check is identified explicitly whenever the corresponding instance journey is still open.

| Page and section lines | Current evidence | Still to verify |
| --- | --- | --- |
| [Guide homepage](docs/README.md) · 1 | Opened the landing page and followed Start User Guide to the introduction. | No instance action on this page. |
| [IP Geolocation for Magento 2](docs/introduction.md) · 1, 7, 14 | Checked the India screenshot, prompt heading and two button labels. | Repeat Stay and Switch on a licensed storefront. |
| [Before you install](docs/requirements.md) · 1 | Checked both installed module statuses, the local Composer requirements, module changelog and the offline importer. | A separate clean installation of every Magento/PHP version is outside this run. |
| [Install and activate GeoIP](docs/installation.md) · 1 | Packaged the extension. On the existing QA installation ran setup:upgrade, compilation, English static deployment, all indexers, cache flush and module status. Verified the license row in Admin. | Fresh purchase-key verification and subsequent enablement require the QA license. This install check used an existing Magento instance. |
| [Find a feature guide](docs/features.md) · 1 | Checked the destinations in the feature index against rendered guide pages. | Use each destination’s individual result. |
| [Configure the location provider](docs/configuration.md) · 1, 12 | The Admin form opens with GeoIp disabled. Selecting Yes in the form reveals dependent fields. Saving enablement was rejected by the license check. | Complete a successful enable/save and provider connection test in Admin. |
| [Diagnose location lookup results](docs/provider-diagnostics.md) · 1 | The public fixed IPinfo input returned US. Automated tests exercised direct lookup, Google response parsing, cached and country-only results, and provider failure handling. | Successful live Google Geocoding and merchant credential verification remain outstanding. |
| [Map countries to stores and currencies](docs/mappings.md) · 1, 5, 21 | Checked the store and currency form labels, grid labels and status actions against the installed UI definitions; city mappings were exercised in the QA database. | Create, reopen, disable and delete the mappings through licensed Admin. |
| [Give one city a different store view](docs/city-routing.md) · 1, 5, 18 | CityMappingTest exercised Mumbai precedence, the country-wide fallback, an absent city and country detection independent of the saved display language. | Repeat the city scenario as two storefront visitors. |
| [Set up country-specific display currency](docs/currency.md) · 1, 10, 16, 20 | StoreChoicesTest verified the eligible store group and removed destination; checked the currency mapping, rate and switcher conditions in the module. | Validate the currency-only POST and first rendered price in independent shopper sessions on this build. |
| [Configure shopper choices](docs/prompts.md) · 1, 5, 19, 36, 40, 44, 48, 52 | Checked country-language form fields, prompt configuration, templates and illustrated prompt variants. Corrected when session dismissal takes effect and when the translation header is hidden. | Repeat modal, banner, translation and session dismissal in enabled storefronts. |
| [Translate a page or offer another language store](docs/languages.md) · 1, 5, 14 | Checked locale CSV and phrase source, mapped languages and the storefront eligibility conditions. | Verify the external translation widget, header language choice and target-locale rendering. |
| [Restrict a resource or redirect an IP address](docs/restrictions.md) · 1, 5, 20, 34, 44 | Compared type-specific form fields and both editors with Admin UI XML. Reproduced the redirect editor’s incorrect label and added a passing regression test. | Repeat product/category/URL and blocked-address rules in the enabled Admin and storefront. |
| [Which rule handles a visit?](docs/routing-order.md) · 1, 14 | Checked the order of blocked IP, resolved location, page rule, voluntary offer, global fallback and translation in the storefront controller. The locale-independent country test passed. | Run conflicting-rule and same-destination cases through the licensed storefront. |
| [Country routing examples](docs/routing-recipes.md) · 1, 3, 7, 11, 15 | Traced the worked examples to store, currency, redirect and blocked-address controls. The current guide uses France and EUR as its worked example. On Huebeam, USD and INR were available; EUR had no configured rate at the time of testing. | Run each complete recipe in a licensed shopper session. |
| [What the shopper sees](docs/shopper-journey.md) · 1, 3, 12, 18, 22 | Inspected destination validation, remembered-choice handling, group choices and cart confirmation. ProductDestinationTest and CategoryDestinationTest passed. | Verify product/category navigation, cancellation, cart contents and remembered choice in a browser. |
| [Review consented visitor history](docs/history.md) · 1, 13 | Exercised grid scoping and merchant-time-zone filtering in integration tests. Verified the five-visit threshold, 300-group page and grouping labels against the report implementation. | Open the geographic report and compare its map, rows and pagination after setting filters in licensed Admin. |
| [Configure history consent and website access](docs/consent.md) · 1, 13 | The browser grant/activity/withdraw journey passed. Integration tests exercised masked and full storage, capture budget and expiry. | Verify each website-role configuration and routing decision from the enabled Admin UI. |
| [Find and manage a visitor record](docs/history-operations.md) · 1, 7, 13 | Integration tests exercised reveal/delete audit behavior and scope. Unit tests exercised masked export. Matched exact-search pagination, UTC display and full-IP prerequisite to the controller/template. | Test Admin exact search, row actions, export download and mass deletion on the licensed instance. |
| [Set up offline city lookups for history](docs/offline.md) · 1, 11 | Ran the packaged importer on synthetic CSV and CSV.GZ with IPv4 and IPv6 ranges; verified both city rows, checksum rejection and preservation of the active SQLite file. | Switch the licensed Admin setting with a merchant-authorized data file and check a visit on each deployment worker. |
| [Integrate a headless storefront](docs/headless.md) · 1, 13, 19, 33, 43 | Sent the exact documented GraphQL query and variables to Magento; the disabled module returned a nullable destination. Verified the disabled context in browsers and exercised consent/replay in integration tests. | Positive live redirects and a production-equivalent headless storefront remain to be exercised. |
| [Verify your setup](docs/verification.md) · 1, 13, 24, 28, 32 | Ran the deployment sequence, baseline browser journeys and guide exports. Checked the price and cart examples against prior QA evidence. | Repeat the priced catalog, cross-website cart, theme and cache cases on the current licensed instance. |
| [Troubleshooting](docs/troubleshooting.md) · 1, 3, 7, 11 | Reproduced the activation prerequisite; checked provider scope, report threshold, offline prerequisites and role permissions. | Repeat the recovery actions in licensed Admin using the affected role. |
| [Frequently asked questions](docs/faq.md) · 1, 3, 7, 11 | Checked direct IPinfo behavior, homepage-only default and export resource names against implementation and passing unit tests. | Repeat homepage/deep-link and masked-export examples in licensed UI. |

## Hosted storefront check

On 23 December the public Huebeam demo returned HTTP 200 for the homepage, Demo Travel Workbook, GeoIP Currency Test Product and Demo City Guide. Separate browser sessions exercised these shopper actions.

| Walkthrough | Observed on the hosted instance |
| --- | --- |
| Stay on the current store | Desktop homepage and 390 px workbook sessions both showed an India / INR suggestion. Stay closed the prompt. The mobile workbook retained its $20.00 price. |
| Accept the suggestion on a product | The workbook initially displayed $20.00. After Switch Store, the browser returned to the workbook on the same public hostname and displayed ₹1,846.00. |
| Grant and withdraw history permission | From the storefront controls, grant returned HTTP 200 with allowed true; withdrawal returned HTTP 200 with allowed false. |
| Admin license screen | The supplied Admin link and the Admin entry both returned HTTP 404 in a fresh browser. The public proxy requires an enrolled browser for Admin access. No hosted license status was inferred. |

## Completion condition

Verify a license for the isolated storefront using the normal Webkul Module License screen. Repeat the 64 enabled browser cases and the open manual journeys above, record actual outcomes, and recheck affected guide steps after any further correction. Successful provider responses from merchant credentials, Hyvä rendering, and production Varnish behavior require the corresponding integration or environment.

## Huebeam currency re-entry check

On Demo Travel Workbook, the switching session initially displayed ₹1,846.00. A separate session chose Stay and saw $20.00. Reopening the original workbook URL in the first session returned $20.00. The cause of the change on direct re-entry remains open.
