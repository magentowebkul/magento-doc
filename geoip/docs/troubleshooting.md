# Troubleshooting

## The provider test passes but no suggestion appears

**Test Connection** uses a fixed test address or coordinates. To test storefront routing, use a public IP from a country with an enabled mapping. Check the store view and currency selected for that country. If homepage-only suggestions are enabled, start at the homepage. Use a fresh session if you already dismissed the prompt. [Verify storefront routing](./verification.md)

## A visit appears in the grid but its city is missing from the report

Open **Geographic visit report** from the filtered grid and check the grouping. A location needs at least five visits within those filters. If the grid itself shows an unknown location with offline lookup enabled, confirm the database is readable on every worker and covers the visitor’s address. [Offline database setup](./offline.md)

## An administrator cannot export history

Check the role’s website access and its **View Visitor History** and **Export Masked Visitor History** permissions. Then apply the intended filters before exporting. [History and reports](./history.md)
