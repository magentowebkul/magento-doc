# Troubleshooting

## A setting is missing

| Symptom | What to check |
| --- | --- |
| No Cloudflare Turnstile menu | Open **Stores → Configuration → Webkul**. Check the license, **Enable Module**, role permissions and configuration cache. |
| No Magento Forms section | Standard forms are under **Security → Google reCAPTCHA Storefront** or **Google reCAPTCHA Admin Panel**. |
| No provider for a specific form | Check the settings at the right website scope. |
| No Checkout Rules | Choose **Cloudflare Turnstile** for **Enable for Checkout/Placing Order**. |
| No extra order or multi-address fields | Enable the module, save and reopen the Storefront settings. |
| No multi-address widget in Hyvä | Expected. Hyvä has no multi-address checkout. |

## Test Keys fails

1. Confirm the keys came from the same widget and check the current configuration scope.
2. If the secret passes but the widget fails, confirm that the **Admin hostname** is registered in Cloudflare.
3. Check that your server can connect to Cloudflare. Ask your hosting provider if unsure.
4. Run **Test Keys** again and wait for both checks before saving.

## The widget is missing or a submission fails

Check the selected provider, appearance mode and [conditional rules](/configuration/rules.md). After an upgrade, flush the cache. Check [Recent Activity](/operations/reports.md) for the reason.

| Reason in Reports | What to do |
| --- | --- |
| Missing response | The visitor submitted before the check finished. Ask them to wait for the check and try again. |
| Timeout or duplicate | The check expired or was used twice. Reload the page and try again. |
| Hostname mismatch | Add the store's domain to the widget in Cloudflare, or to **Additional Allowed Hostnames**. |
| Rate limited | Too many failed checks from one IP. Wait for the rate limit window to pass. |
| Country or IP blocked | A conditional rule matched. Review your IP and country lists. |
| CAPTCHA disabled | Check that **Cloudflare Turnstile** is selected for the form and the module is enabled. |

For an authorized visitor who cannot complete verification, follow [Emergency Recovery](/operations/recovery.md).

## The widget box is empty on checkout pages

On payment pages, such as checkout and multi-address **Review Order**, the box can stay empty after a module update when the store's static files were not refreshed.

1. Ask your developer to redeploy static content and flush the cache.
2. Reload the page with a hard refresh.

## The wrong error message is shown

The form's **Error Message Override** is shown first. If it is empty, Magento's **Validation Failure Message** is used. Check both, at the scope of the website you are testing. See [Which error message is shown](/configuration/design.md#which-error-message-is-shown).

## Reports or alerts are quiet

1. Check logging and the selected report window. Submit a fresh protected form.
2. Test the email or webhook destination. Review the alert threshold, throttle and last successful delivery.
3. Ask your developer to check that Magento scheduled tasks (cron) are running.

For [Webkul support](https://webkul.uvdesk.com/en/customer/create-ticket/), include the module version, Magento version, theme, affected form, scope, timestamp and sanitized error. Remove credentials, customer information, tokens and recovery links.
