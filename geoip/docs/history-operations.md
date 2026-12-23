# Find and manage a visitor record

Open **Geo Ip → Visitor History**. Filter by website, landing store, masked network, country, region, city, time or lookup status. First and last seen use the configured time zone. A masked IPv4 address is shown as a /24 network and IPv6 as a /48 network. Several visitors may share one network.

![Visitor history grid with filters and row actions](./images/visitor-history-grid-first.png)

## Find visits for a known address

With **Search Exact IP** access, select the relevant website and enter the complete IPv4 or IPv6 address. Review the matching visits in newest-first order and page through the results if needed. Only visits captured with encrypted full-IP storage enabled have the website-specific digest required for this search. For a masked-only visit, filter the grid by network, location and time. Exact search lists up to 100 matches at a time. Select **Older visits** for the next page. The search results show first seen in UTC.

![Website and exact IP search controls](./images/visitor-history-search.png)

## Choose the appropriate row action

| Action | What the administrator sees |
| --- | --- |
| Routing decisions | Recorded outcomes, target store IDs and observation times for the visit. Enable decision recording before collecting the visit and obtain consent for that mode. |
| Reveal Full IP | The full address for a visit captured in full-IP mode. Requires **Reveal Full IP** permission. Switching retention mode later cannot reconstruct an old masked address. |
| Delete Visit | Deletes the chosen visit and its routing observations. Requires **Delete Visit** permission. Use the grid’s **Delete visits** action for a selected set. |
| Export | Downloads masked addresses for the filtered or selected rows. Requires **Export Masked Visitor History**. |

The module records the administrator and visit for a successful individual reveal or deletion. To review aggregate locations instead, open the [geographic visit report](./history.md).
