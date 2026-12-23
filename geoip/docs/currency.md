# Set up country-specific display currency

Suppose a shopper visits the same English catalog from the US and France. You can display USD or EUR without creating a separate language view.

1. At the destination store’s configuration scope, open **Stores → Configuration → General → Currency Setup**. Check the base currency, default display currency and allowed currencies. For this example, allow USD and EUR. Keep INR selected if your store already offers it.
2. Under **Stores → Currency Rates**, confirm a positive rate from the base currency to EUR. A rate in the reverse direction alone does not make EUR eligible for the combined selector.
3. Open **Geo Ip → Currency Details**, add a mapping, enable it, choose EUR and select France. If EUR already has a mapping, edit its country list. Save and check the row’s currency, countries and status.
4. In **GeoIp Settings**, choose whether shoppers may change currency. Decide whether to enable the combined suggestion at this scope.

## What changes when combined suggestions are enabled?

With combined suggestions off, the currency lookup can apply the mapped display currency while Magento renders prices. With combined suggestions on, Magento keeps the current display currency while the shopper decides. A store-language selector lists active views within the mapped store group. Each view offers its own allowed currencies with a positive rate and initially selects its default display currency when available.

When there is no pending destination-store choice, the module can offer just **View prices in EUR?**. This requires at least two available currencies, a country mapping, a positive rate and a mapped currency different from the current one. Choosing **Keep** leaves the existing display currency in place.

## Verify the actual price

Start with a product for which you know the base price. Compare the price and currency symbol before and after accepting the offer. Open another product in the same session, then repeat with a second shopper who keeps USD. Both sessions should continue displaying their own currency. If only the first product response is stale on the built-in 2.4.8-p5 cache, see [cache verification](./verification.md).

## Canadian shopper using a USD-only payment method

A Canadian shopper may see CAD prices when Canada is mapped to CAD. GeoIP checks the store’s allowed display currencies and exchange rate. It does not check the payment provider’s supported charge currencies or automatically convert a payment to USD.

Test the selected payment method in its sandbox. If it supports charging USD for this cart, verify that checkout shows the final USD amount before the shopper places the order. Compare the order with the authorization, capture and refund records. If the method cannot process the cart currency, verify that checkout offers an eligible alternative or explains how to select a supported currency. An offline Check / Money Order test cannot establish what an online provider will charge.

## When the native currency selector disappears

**Currency Change → Restrict** hides the native currency selector while GeoIP is enabled. **Store View Change → Restrict** similarly hides the native store selector. Check these two controls independently when testing a theme.

After editing Magento’s allowed currencies or countries, reopen GeoIP’s country and currency mappings. Saving the allowed lists can remove country associations or clear a currency mapping for a removed code. Re-adding a country or currency to Magento may require updating its GeoIP mapping again.
