# Set up offline city lookups for history

Enable PHP PDO SQLite on each Magento worker. Supply an authorized DB-IP City Lite format CSV or CSV.GZ, verify its source and obtain the expected SHA-256 independently. As the deployment user, run the importer from the installed **Webkul/GeoIp** directory (the one containing `registration.php` and `bin/import-history-cities.py`):

```sh
python3 bin/import-history-cities.py /path/to/cities.csv.gz --sha256 EXPECTED_SHA256 --magento-var /path/to/magento/var
```

Use a shared var directory or publish the validated snapshot on every worker. Ensure the PHP worker can read the resulting file. The importer validates UTF-8 records, address ranges and the checksum before atomically replacing the active snapshot. Enable **Use Offline City Database for History** after publishing. Unmatched addresses have unknown locations. No remote fallback occurs for offline history lookups. [DB-IP file format](https://db-ip.com/db/format/ip-to-city-lite/csv.html)

## Import and refresh the snapshot

Use the expected checksum of the input file itself, including compression when you supply a .gz file. The importer expects eight UTF-8 CSV fields per record. The start and end addresses must belong to the same IP family, ranges must be ordered and non-overlapping within each family, and country must be a two-letter uppercase code.

Success prints the number of city ranges installed and writes `geoip/history-city.sqlite` under the supplied Magento var directory. A checksum mismatch, invalid range or incomplete database stops publication before the active file is replaced. For a refresh, use the new file and its corresponding checksum with the same command.

If Admin refuses to enable offline lookup, check PDO SQLite and whether the PHP worker can open the published file. In a multi-node deployment, verify the database on every worker. Grant history consent in a fresh session and check **Lookup Status** in the history grid. A new visit with no country is recorded as unknown; changing the database does not rewrite a visit’s original location snapshot.
