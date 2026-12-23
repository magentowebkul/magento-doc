# Configure history consent and website access

1. Open **Geo Ip → Configuration Settings**, select the website, and expand **Visitor History**. History settings apply at website or default scope.
2. Set **Retention in Days** from 1 to 365 (default 30). Set **Maximum New Visits per Minute** to a positive number (default 600). Magento’s default cron group schedules the expiry job every five minutes.
3. Choose masked retention or **Store Encrypted Full IP Addresses**. If using offline city data, install the snapshot before enabling **Use Offline City Database for History**. Enable **Record Consented Routing Decisions** if staff need to inspect how a visit was routed.
4. Give the intended Admin role **View Visitor History** and select that role under **Website History Roles** for each website it manages. **View History Across All Websites** grants wider scope to a user with history access. Grant exact search, reveal, export and deletion separately according to the work each role performs.
5. Enable **Enable Consented Visitor History**, save, then open the storefront in a fresh session. Read the notice and select **Allow visit history**. Check that the record appears for an authorized administrator on the correct website.

The notice identifies remote or offline lookup, masked or full retention, and whether routing decisions are recorded. Changing the processing mode requires fresh consent. **Withdraw permission** stops further capture for that consent. Existing rows follow the configured retention period or can be removed with [the Admin deletion action](./history-operations.md).

To test website separation, sign in with a role assigned only to one website and compare its grid, search results and export with those of a role assigned to the other website.

## How to interpret a visit

The first consented activity starts a visit. Further activity in the same website session updates last seen at most once every five minutes. After 30 minutes without activity, a new eligible activity starts a new visit. Counts are visits, so repeat visits by one shopper can contribute more than once.

The storefront omits the consent panel on the cart, checkout and order-success pages. Verify the notice on a regular CMS, product or category page. When a website reaches its new-visit budget, capture can return HTTP 429 with a 60-second retry interval. Existing history rows remain available in Admin.

## Schedule expired-visit cleanup

Under **Visitor History**, set **Retention in Days** to 7, 30, 90 or any whole number from 1 to 365. Expiry uses the last-seen time. Set **Daily Cleanup Window** at website scope, for example `23:00-03:00` in the website’s configured time zone. The start is inclusive and the end is exclusive. Magento cron checks every five minutes and starts batches only within that window. Leave the field blank to keep the existing all-day schedule. Use a window of at least five minutes. If cron misses the window or expired rows remain, cleanup resumes in a later eligible run.
