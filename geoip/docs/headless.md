# Integrate a headless storefront

Use the Magento GraphQL query to request a routing decision for the current page. Supply the full storefront URL. For a product or category, supply its action name and entity ID. Read the returned URL before navigating. Navigate only when the response contains a nonempty destination. The response field is nullable, so a no-match response may contain null.

```graphql
query Route($url: String!, $action: String, $id: String) {
  getGeoIpRedirections(currentUrl: $url, actionPath: $action, dataEntityId: $id) {
    redirectUrl
  }
}
```

## Capture consented visits

Enable consented history and **Enable Same-Origin Headless Visit Capture** for the website. Bundle the module's `view/frontend/web/js/headless-history.mjs` adapter in your storefront. Pass the store-scoped Magento URL for `geoip/history/context` to `createVisitHistory`. A disabled endpoint returns a null adapter. Use a same-origin reverse proxy when Magento is hosted separately.

Display the processing mode to the shopper before calling `grant()`. The mode specifies masked or full IP retention, an optional offline lookup prefix and an optional routing-decisions suffix. Disclose IPinfo for remote lookup and DB-IP attribution for offline data. Call `activity()` on eligible navigation and `withdraw()` when consent is withdrawn. Read the returned consent state. Obtain fresh context and ask again if the processing mode changes. Honor throttling and avoid automatic retries of a grant after withdrawal.

## Test a product decision

Send the query above to the store’s Magento GraphQL endpoint with variables like these. Replace the example URL and entity ID with a product in the target store.

```json
{
  "url": "https://shop.example/products/example.html",
  "action": "catalog_product_view",
  "id": "42"
}
```

For categories, use `catalog_category_view` and the category ID. Run one case that matches a configured restriction and one with no match. Inspect `data.getGeoIpRedirections.redirectUrl` in each response. This query returns the destination. The storefront is responsible for navigation.

## Handle consent responses

| Adapter result | Storefront action |
| --- | --- |
| Context returns 404 | The adapter returns null. Omit history controls for this context. |
| Context succeeds | Show the processing mode and offer an explicit grant action. |
| Grant or activity returns false | Show the unconsented state. Only send activity after consent. |
| Shopper withdraws | Await withdrawal, clear the local active state and stop sending activity. |
| Context or record request fails | The adapter throws. Keep the UI from reporting success and obtain fresh context before asking the shopper again. |

## What the query covers

The resolver checks an exact blocked IP before calling the location provider. Product and category restrictions use their corresponding action names and entity IDs. Other pages use the URL rule path. A result pointing back to the current URL, including a trailing-slash-only difference, is suppressed.

The response exposes only `redirectUrl`. It does not contain the popup text, language choices, currency selector or consent adapter. For a headless implementation, keep navigation and optional visit capture as separate flows. Verify the no-match case leaves the current route open.
