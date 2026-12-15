# Conditional rules

Open **Stores → Configuration → Webkul → CloudFlare Turnstile → Conditional Rules**. Start with a staging website and keep a second Admin session available while testing access rules.

## Exempt signed-in customers

1. Set **Skip for Logged-in Customers** to **Yes**.
2. Under **Skip CAPTCHA for Customer Groups**, select the exempt groups. Leaving the list empty exempts **all signed-in customers**.
3. Save and test with an included group, an excluded group and a guest.

This rule runs before the place-order audience check. To exempt guests at checkout, use [Checkout Rules](/configuration/checkout.md).

## Control network access

| Setting | Effect |
| --- | --- |
| IP Blacklist | Reject matching addresses or CIDR ranges. |
| Country Blacklist | Reject matching country codes. |
| IP Whitelist | Skip verification for matching addresses after blacklist checks. |
| Country Whitelist | With a nonempty list, reject visitors outside the selected countries. Visitors inside the list continue to the remaining checks. |

Enter IPs or CIDR ranges separated by commas or new lines. Use **Detected Request IPs** to check what Magento sees. Country rules depend on the country code provided by your infrastructure. Confirm that the code reaches Magento before restricting access. A missing country can fail a nonempty country whitelist.

![Conditional Rules with customer, IP, country, warn-only and rate limit settings](/images/admin-conditional-rules.webp)

## Set failure thresholds

1. Leave **Require CAPTCHA after N Failures** at **0** for immediate checks. A positive value delays enforcement until the per-IP, per-form count reaches that value. Customer login also tracks authentication failures.
2. Set **Failure Window (minutes)**, initially **30**. For example, with a threshold of 3, test three failed logins and then retry. Successful authentication resets the login count.
3. Set **Rate Limit Threshold (failures)** and **Rate Limit Window (seconds)**. Defaults are **10** and **300**. This separate limit counts only failed checks across all forms for one IP. Passed checks never count, so a busy shopper is not blocked.
4. Save and inspect [Recent Activity](/operations/reports.md). Use a separate test network to avoid affecting other shoppers.

::: warning Warn-only Mode
Ordinary verification errors can be logged while the submission proceeds. IP and country restrictions, rate limits and action mismatches can still stop the request. Return this setting to **No** after testing.
:::

## Check hostname and action

Under **General**, leave **Verify Hostname** enabled. Magento checks the reported hostname against store base URLs, the custom Admin hostname and **Additional Allowed Hostnames**. Enter extra hostnames such as `shop.example.com` separated by commas or lines. Also register them in Cloudflare.

**Strict action verification** defaults to **No**. A missing action can be accepted in this mode. A different action on a form-specific check is rejected. Refresh full-page and external caches, then test all themes and API clients before requiring an action on every token.
