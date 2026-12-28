# Configure the location provider

For first-time setup, open **Stores → Configuration → Webkul → GeoIp**. The **Geo Ip** sidebar menu appears when the module is enabled and the Admin role has access. Select the intended scope, expand **GeoIp Settings**, set **Enable** to **Yes**, and save. On later visits you can use **Geo Ip → Configuration Settings**.

- For a country, region and city lookup through IPinfo, enable **Use IPinfo without Google**. Enter the **IP Info Access Token** for your account if needed.
- For Google Geocoding, leave direct IPinfo mode off and enter the **Google Api Key** for your billing-enabled Geocoding project.

Save the configuration, then use **Test Connection**. Direct IPinfo mode tests a fixed public IP address. Google mode tests fixed coordinates. A returned country confirms the provider responded to the test input at the selected scope. Direct IPinfo mode can succeed without a token. To verify the visitor’s destination, continue with [store and currency mappings](./mappings.md).

![GeoIp Settings with direct IPinfo mode, store and currency suggestions, and Test Connection](./images/geoip_setting.png)

## Shopper controls and configuration scope

Set **Store View Change** and **Currency Change** to **Allow** or **Restrict** according to whether shoppers may change each selection. Both default to **Allow**. A country-to-store mapping identifies the recommended destination, while these settings govern the shopper’s ability to change it.

Select the intended scope before saving. Check inherited values when two store views behave differently. Use **Redirect PopUp Settings → Add Redirect Message** for the text shown during a redirect. For the wording and buttons on a voluntary suggestion, use [the prompt settings](./prompts.md).

If the direct IPinfo switch or **Test Connection** is absent, [identify the installed build](./requirements.md) before troubleshooting credentials.

For provider error messages, lookup caching and city availability, see [provider diagnostics](./provider-diagnostics.md).
