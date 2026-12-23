# Give one city a different store view

A retailer with an India storefront and a dedicated Mumbai storefront can offer the Mumbai view to visitors detected in that city while keeping the India view as the country-wide destination.

## Create the two mappings

1. Open **Geo Ip → Store View Redirect**. Create an enabled mapping for India and select the general India store view. Leave **City (optional)** blank.
2. Create another enabled mapping for India. Enter **Mumbai** under **City (optional)** and select the dedicated Mumbai view. Use the city spelling returned by the provider. The field accepts one city name of up to 128 characters.
3. Save both mappings. Use **Use IPinfo without Google** on the storefront scope for a lookup that supplies a city. The legacy Google routing path extracts country and region. An offline database configured for visitor history does not supply city data to storefront routing.

| Visitor location | Expected destination |
| --- | --- |
| India, Mumbai | The enabled Mumbai-specific mapping takes precedence. |
| India, another city | The India mapping with a blank city applies. |
| India, city unavailable | The same country-wide mapping applies. |
| Another country | Neither of these India mappings applies. Check that country’s mapping or the global fallback. |

## Maintain the mapping

Magento allows a store view to be assigned to one mapping record. To add countries for an existing view, edit that record. Where several enabled rules have equal specificity, the older record ID wins. Avoid overlapping city rules for the same country and city.

To retire the city offer, disable only the Mumbai record and repeat the Mumbai test in a fresh session. The India mapping should now handle the visit. A location reported in visitor history can differ from a storefront result when they use different lookup providers.
