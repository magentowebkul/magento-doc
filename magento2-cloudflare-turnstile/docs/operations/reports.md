# Reports and CSV export

## Inspect recent checks

1. In **Webkul → CloudFlare Turnstile → Notifications**, confirm **Enable Logging** is **Yes**.
2. Open **Cloudflare Turnstile → Reports**.
3. Choose **1**, **7**, **30** or **90** days under **Window**. The dashboard starts at 30 days. Click **Refresh** after a test submission.

![Reports dashboard with totals, trends, breakdowns and recent activity](/images/admin-reports.webp)

**Total Passes** and **Total Failures** count logged outcomes. **Pass Rate** is the share recorded as passes. **Blocked IPs** counts distinct addresses with failures during the window. It does not mean those addresses are all currently blocked.

## Find the cause of a change

1. Compare the daily trend with hourly activity to locate the change.
2. Check **Per-Form Breakdown** for the affected form. Compare **Error-Type Breakdown** and **Top Blocked IPs**.
3. Inspect **Recent Activity** for the latest 50 entries. Match the timestamp, form, result and reason.

A pass can also come from a rule that skipped the check, such as an allowed IP address. Check the reason before counting widget solves. Cloudflare’s own widget analytics cover activity at Cloudflare and can differ from Magento’s event totals.

## Export a date range

1. Set **From** and **To** for the CSV. These dates control the export independently of the dashboard window.
2. Click **Export CSV**. The selected dates include the beginning of the first day through the end of the last day.
3. Review the timestamp, IP, country, form ID, pass flag, error code, customer ID and store ID. Limit access to the file because it contains customer information.

Export important records before the [retention period](/operations/notifications.md) ends.
