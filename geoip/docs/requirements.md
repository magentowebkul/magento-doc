# Before you install

Check the package you received. GeoIP 4.1.0 includes visitor history, city-specific store mappings and combined store and currency suggestions. Use the installed settings and the package’s Composer requirements to identify the workflows available on your store.

| What you want to do | What to check first |
| --- | --- |
| Route by country | Prepare an active destination store view, its storefront URL and a country to map. |
| Display a local currency | Allow the display currency on the destination store and configure an exchange rate from its base currency. |
| Translate a page | Decide which countries should see the prompt and which languages each may choose. |
| Use direct IPinfo or combined suggestions | Look for **Use IPinfo without Google** and **Suggest store language and currency together** under **GeoIp Settings**. These controls and **City (optional)** in Store View Redirect are additions to the base package. |
| Record visits or routing decisions | Look for **Visitor History** under GeoIP configuration. Prepare website roles, retention and consent wording before enabling capture. |
| Install GeoIP 4.1.0 | Its Composer manifest requires **webkul/module-base** at **^4.0.1-p1**. The stock 4.0.7 manifest does not declare this dependency. |
| Use offline city lookup | Provide PHP PDO SQLite on each worker and a verified DB-IP City Lite-format snapshot. [Prepare the database](./offline.md). |

The module changelog associates 4.0.7 with Magento 2.4.9 and PHP 8.5, and 4.0.6 with Magento 2.4.8 and PHP 8.4. Check the constraints of your installed Magento and extension packages before upgrading.

Continue to [installation and activation](./installation.md).
