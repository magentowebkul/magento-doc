# Configure shopper choices

Enable **Suggest store language and currency together** under **GeoIp Settings** to present the mapped choices together. Test both switching and staying on the current store.

## Country language mapping

Associate specific countries with their official/preferred languages to serve the correct translation options automatically.

![Country Language Mapping Grid](./images/country_lang_mapping.png)

- **Grid view**: Displays all mapped country codes, names, and associated languages.
- **Edit Mapping**: Click **Edit** next to any country mapping record to adjust its settings.

![Edit Country Language Mapping](./images/edit_mapping_for_country.png)
- **Country Code / Name**: Displays read-only country information.
- **Languages**: Multi-select the languages to associate with the country.
- Click **Save** to apply changes.

## Translation settings

![Google Translation Configuration](./images/google_translate_setting.png)

* **Enable Google Translation**: Toggle **Yes** to enable automated visitor translation.
* **Prompt Display Type**: Select the storefront notification style:
  - **Sticky Header Notification**: Shows a slidedown notification bar at the top of the page.
  - **Modal Popup**: Shows a centered modal dialog box.
* **Slide-Down Message**: The banner message for sticky header notifications. You can use the `{{country}}` placeholder to dynamically insert the visitor's detected country.
* **Popup Message**: The message for the popup modal dialog. Supports the `{{country}}` placeholder.
* **Switch Button Label**: Text label for the confirmation/switch button (e.g., "Switch Store").
* **Stay Button Label**: Text label for the dismiss button (e.g., "Stay on this store").
* **Show Only Once Per Session**: With **Yes**, the prompt stays dismissed for the session after the shopper makes a choice.
* **Enable Translation Popup for Countries**: Select the target countries that will trigger the translation prompt.

Enable **Show store and currency suggestions only on the homepage** under **GeoIp Settings** to keep voluntary switch prompts off deep links. The setting inherits per store view and defaults to No. Product, category and URL redirect rules still apply wherever they match.

### 1. Store Switcher Modal Popup
Displays a centered popup modal prompting the customer to switch to their local store.
![Store Switcher Popup](./images/store_switcher.png)

### 2. Store Switcher Sticky Header Banner
Displays a banner bar at the top of the storefront prompting the customer to switch to their local store.
![Store Switcher Sticky Header](./images/sticky_popup.png)

### 3. Translation Modal Popup
Prompts the customer to translate the page view into their mapped local language.
![Translation Popup](./images/popup_modal.png)

### 4. Translation Sticky Header Banner
Prompts the customer to translate the page view using a sticky top bar.
![Translation Sticky Bar](./images/sticky_popup_for_translation.png)

### 5. Header Language Selector
With Google Translation enabled, the header lets the shopper select a language. An enabled store mapping for the detected country hides this translation selector.
![Header Language Switcher](./images/lang_switcher.png)

For translation eligibility, locale dictionaries and choosing between translation and a language store, see [language setup](./languages.md).
