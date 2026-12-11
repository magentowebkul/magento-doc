# Maps & Geocoding Settings

In **Shipping Methods → Store Pickup**, expand **Maps & Geocoding Settings**. Geocoding converts an address into map coordinates.

| Field | Default | What it controls |
|---|---|---|
| Search Radius (Kilometers) | 25 | Maximum distance from the shopper's location or shipping address. Enter a whole number from 1 to 50. |
| Map & Geocoding Provider | OpenStreetMap | Select **OpenStreetMap** or **Google Maps**. |
| Google Maps API Key | Empty | Appears when you select Google Maps. Follow [Google Maps setup](../integrations/google-maps.md). |
| Default Map Latitude | 28.6139 | Initial map center. |
| Default Map Longitude | 77.2090 | Initial map center. |
| Default Map Zoom Level | 12 | Initial zoom. Enter a whole number from 1 to 18. |

Magento Inventory's distance provider is configured separately under **Stores → Configuration → Catalog → Inventory**. For coordinate-to-coordinate distance, Store Pickup tries the Magento distance service and falls back to straight-line distance when the service fails or returns an unusable value. Selecting a map provider does not change Magento Inventory's distance provider.

<a class="doc-image-link" :href="$withBase('/images/maps-settings.webp')">
  <img :src="$withBase('/images/maps-settings@1x.webp')" alt="Map settings with Google Maps selected" loading="lazy">
</a>
