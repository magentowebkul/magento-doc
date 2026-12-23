# Review consented visitor history

In **Geo Ip → Configuration Settings → Visitor History**, enable **Enable Consented Visitor History** for the website. Choose which roles can see that website’s records. Masked addresses are the default. Review the provider’s retention terms before selecting **Retention in Days** (default 30). The default **Maximum New Visits per Minute** is 600.

Use **Geo IP → Visitor History**. Set the grid filters, then open **Geographic visit report**. The report opens on its own Admin page with those filters. Under **Group visits by**, select **Country**, **State or Region**, or **City**. Use **Next** and **Previous** to browse up to 300 location groups per page. Select **Visitor History** to return to the grid. A group needs at least five visits to appear. The country map uses Natural Earth 1:110m boundaries and displays the same country counts as the table. Small territories absent from the boundary dataset remain available in the table. [Natural Earth](https://www.naturalearthdata.com/)

Give export users the **View Visitor History** and **Export Masked Visitor History** permissions plus the appropriate website scope. The Magento export menu respects filters and selections and includes the masked address. **Routing decisions** shows the first observation per outcome and target store for a consented visit. Enable recording in Visitor History configuration. Deleting or expiring a visit also deletes these observations.

![Geographic visit report in Magento Admin](./images/visitor-geographic-report-page.png)

Continue with [consent and website roles](./consent.md) or [find and manage individual visits](./history-operations.md).

## Read the report in context

Start with a single website and a time window. The report inherits those filters. Country grouping gives an overview; use state or city grouping to inspect finer locations. The five-visit threshold applies to the selected grouping **after filtering**. A country can appear even when none of its individual cities reaches the threshold.

For example, five visits to a country spread across three cities may produce one country row and no city rows. Widen the time range before treating an empty city report as a lookup failure. Compare with individual grid records and their lookup status. A report total cannot be interpreted as unique people, orders or conversions.
