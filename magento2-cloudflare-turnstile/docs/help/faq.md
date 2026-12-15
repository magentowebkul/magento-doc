# Frequently asked questions

## Do I need Google keys for Turnstile?

No. Enter the Cloudflare pair in **Webkul → CloudFlare Turnstile → API Settings**. Magento’s Google reCAPTCHA sections let you choose the provider. Keep any credentials needed by forms that still use Google.

## Can I use different providers on different forms?

Yes. For example, choose Turnstile for Customer Login and keep the existing provider for Contact Us. Review website overrides before using the onboarding shortcut.

## Does onboarding protect Admin login?

No. Its core option covers customer login, registration and contact. Configure [Admin login and password recovery](/configuration/forms.md) separately.

## Why is there no checkbox?

Cloudflare can verify automatically. Check the widget mode, appearance setting and activity log. A rule may also have exempted the visitor.

## Will selecting both checkout options disable the check?

No. Both **Yes** and both **No** cover both groups when Turnstile is selected. See the [checkout table](/configuration/checkout.md).

## Where are RMA and third-party form switches?

Version 4.0.8 retains some legacy integration code, but the current settings do not expose general RMA or third-party blog selectors. Verify the integration installed on your site. For a new form, follow [Custom Forms](/integrations/custom.md).

## Why is there no multi-address checkout widget in Hyvä?

Hyvä does not include multi-address checkout. The two **Multi-address Checkout** selections apply to Luma. See [Checkout Rules](/configuration/checkout.md#multi-address-checkout-luma).

## Do I need a separate module for Hyvä?

Yes. Install **Webkul_CloudflareTurnstileHyva** as well. See [Hyvä Theme](/storefront/hyva.md).

## Can I translate the messages?

Yes. Set the widget language globally or per form. The module text ships in English, German, Spanish, French and Brazilian Portuguese. For other languages, see [Language Translation](/installation.md#language-translation).

## Where can I get help?

Start with [Troubleshooting](/help/troubleshooting.md). The Admin **Cloudflare Turnstile → Support** menu also links to the user guide, extension listing, ticket desk, services and reviews.
