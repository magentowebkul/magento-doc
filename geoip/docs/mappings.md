# Map countries to stores and currencies

Open **Geo Ip → Store View Redirect** to configure the destination store. Use **Geo Ip → Currency Details** for the display currency.

## Store view

Map each destination store view to its countries. With a storefront prompt enabled, the visitor chooses whether to switch.

![Store Redirection Mapping Grid](./images/storemapping-grid.png)

- **Grid view**: Displays all mapped store redirects, store views, and statuses.
- **Mass Actions**: Admin can delete or update statuses in bulk.
- **Add New Mapping**: Click the **Add New** button to map a store view to one or more countries.

![Create Store Redirection Mapping](./images/storemapping-form.png)
- **Status**: Enable or disable this mapping rule.
- **Store View Title**: Define a name for the mapping rule.
- **Countries**: Select one or more countries.
- **StoreView**: Choose the target store view.

## Display currency
Map specific currencies to countries so customers see pricing in their local currency.

![Currency Mapping Grid](./images/storecurrency-grid.png)

- **Add New Mapping**: Click **Add New** to associate a currency with specific countries.

![Create Currency Mapping](./images/storecurrency-form.png)
- **Status**: Enable or disable the currency mapping rule.
- **Select Currency**: Select the target currency.
- **Countries**: Select the countries that should see this currency.

For the city-specific exception and country-wide fallback, follow [city routing](./city-routing.md). For exchange rates, currency-only offers and price verification, follow [display currency setup](./currency.md).
