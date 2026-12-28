# Websites and store languages

Two websites can share a product but use different senders, stock and delivery schedules. Store views let each website present the form in different languages.

## Set up a second website

1. In **Stores > All Stores**, note the website code and the store view you plan to use. Check the product’s website assignments under **Catalog > Products**.
2. In **Stores > Configuration > Webkul > Out Of Stock Notification**, select the second website. Clear **Use Default** beside the sender, delivery mode and placement settings you want to change.
3. Leave the first website on **Auto** and put the second on **Manual** for a controlled test. Check the inventory assigned to each website before changing stock.
4. Use the same test address and unavailable variant on both websites. In **Variant Demand**, filter first by variant ID and then by website code. Each website should have its own request.

![The same size L variant appears under two website codes](../../images/demand-grid.png)

After restocking, the automatic website can deliver at its next eligible batch. The manual website waits for staff. Check the sender and product link in each message. Restore the intended delivery mode when the test is finished.

## Distinguish websites from store views

A customer who switches from English to German within one website can encounter the duplicate alert message. Changing the language does not create a second waiting list. If you need separate demand totals, first verify that the storefronts really belong to different websites.

## Store languages

The module includes translation files for English (US), German, Spanish, French, Dutch, Brazilian Portuguese and Simplified Chinese. Select the store view’s locale and check the storefront and email templates in that language. All seven dictionaries include batch settings, retry messages, demand labels and cancellation text.

1. In **Stores > Configuration > General > General > Locale Options**, select the store view and set **Locale**. Choose the matching locale code from the table below.
2. For Admin, open your user account and change **Interface Locale** separately. Check the delivery history and variant demand labels.
3. After publishing the language assets and refreshing caches, open a private window. Submit an invalid address, then a valid one. Check the message, confirmation email and cancellation page in the same store view.

| Language | Locale code |
| --- | --- |
| English (United States) | `en_US` |
| German | `de_DE` |
| Spanish | `es_ES` |
| French | `fr_FR` |
| Dutch | `nl_NL` |
| Portuguese (Brazil) | `pt_BR` |
| Simplified Chinese | `zh_Hans_CN` |

The dictionaries cover the extension’s built-in text. Translate your own CMS instructions, custom button text and edited email templates for each store view. A shared website can have several languages while keeping the same stock requests.

## Check a translated store view

Use a fresh test address. Submit a request, follow the product link from the confirmation and check that it returns to the expected storefront. Compare the button, the success message and the cancellation page. If only one element stays in English, check whether a saved button label, CMS block or custom email template overrides the built-in wording.
