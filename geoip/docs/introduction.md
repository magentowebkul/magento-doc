# IP Geolocation for Magento 2

A shopper in India opens the default storefront. GeoIP detects their country and offers the store view mapped to India. The shopper can select **Switch Store** to visit the local store or **Stay on this store** to keep browsing the current view.

![The “Welcome, visitor from India!” prompt on the default storefront, with Switch Store and Stay on this store buttons](./images/store_switcher.png)

## Set up your first country

1. [Install and activate GeoIP](./installation.md), then [test the saved provider](./configuration.md).
2. Choose one country and [map its store view and currency](./mappings.md).
3. [Configure the suggestion](./prompts.md). Choose whether shoppers see it only on the homepage.
4. [Test both choices](./verification.md) in separate browser sessions before enabling further mappings.

## Other workflows

For a product that needs a different destination in a particular region, [create a redirect rule](./restrictions.md). To see where consenting visits come from, [enable visitor history and open the geographic report](./history.md).

See [package requirements](./requirements.md) for feature availability and [country routing examples](./routing-recipes.md) for worked configurations.
