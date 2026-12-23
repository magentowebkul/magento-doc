# Translate a page or offer another language store

Use a **store view** when a language has its own Magento catalog copy, merchandising or destination URLs. Use **Google Translation** when the shopper should stay in the same store view and translate its displayed page.

## Offer a translation for selected countries

1. Open **Geo Ip → Country Language Mapping**. Edit the country and select its languages. The first saved language is the default suggestion.
2. Under **Geo Ip → Configuration Settings → Google Translation Settings**, enable Google Translation. Include that country under **Enable Translation Popup for Countries**.
3. Select **Modal Popup** or **Sticky Header Notification**. Set the corresponding message and the switch and stay labels. Use the literal placeholder `{{country}}` where the detected country should appear. Save at the store-view scope that displays the prompt.
4. Visit from the configured country in a fresh session using a store view whose language is outside the mapped list. Check the suggested language, select it and inspect the displayed text. Repeat on a store view whose language is already on the list. A translation prompt should be unnecessary there.

The global fallback and matching redirects can take the visitor to another page before translation is considered. For a translation-only trial, use a visitor and page that reach the translation step. [See the routing sequence](./routing-order.md).

## Localize GeoIP’s own interface

Set the store view’s locale under **Stores → Configuration → General → General → Locale Options**. For module phrases, use the package’s `i18n/en_US.csv` as the source. In your maintained translation package or theme dictionary for the target locale, retain the source phrase in the first column and translate the second. Preserve placeholders such as `%1`. Deploy the locale through your normal static-content workflow.

Check the prompt message saved in Admin separately from dictionary phrases. Inspect both the header language selector and the prompt at the target store view. [See the storefront examples](./prompts.md).
