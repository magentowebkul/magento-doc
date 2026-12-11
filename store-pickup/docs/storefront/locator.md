# Find a Store

Use **Find a store** in the storefront header or **Locate stores near you** in the footer. Both lead to the dedicated locator at `/store_pickup/stores/locator` when Store Pickup and the locator setting are enabled.

## Search for a location

Enter a city, postcode, or locality. You can also use the current-location button and allow the browser to share your location.

<a class="doc-image-link" :href="$withBase('/images/store-locator-search.webp')">
  <img :src="$withBase('/images/store-locator-search@1x.webp')" alt="Store locator before a search with the location field and current-location button" loading="lazy">
</a>

## Browse nearby stores

Select a search result to see nearby stores and their map pins. The list shows each store’s distance, address, and opening status. Use a store’s directions button to open directions.

<a class="doc-image-link" :href="$withBase('/images/store-locator-results.webp')">
  <img :src="$withBase('/images/store-locator-results@1x.webp')" alt="Store locator results with two nearby stores, map pins, and directions buttons" loading="lazy">
</a>

The locator helps shoppers plan a visit. Checkout applies the cart's product quantities and delivery rules when it shows eligible pickup stores.
