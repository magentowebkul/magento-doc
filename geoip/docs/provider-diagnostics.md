# Diagnose location lookup results

**Test Connection** tests the saved configuration at the selected scope. A returned country confirms a provider response for a fixed test input. To validate a city mapping or region restriction, also test the actual storefront from a matching public address.

| Symptom | What to inspect | How to verify |
| --- | --- | --- |
| Google denies a key or reports a referrer restriction | Geocoding requests originate on the Magento server. Check API access, billing and restrictions for that server’s public egress IP. | Save the key at the intended scope and run **Test Connection** there. |
| Google cannot verify the key | Check the provider quota and whether it returned a geocoding result with a country. | Retry the provider test after restoring access. |
| IPinfo direct mode passes its test but a local storefront has no country | Private, reserved and non-routable addresses do not yield a direct location. Confirm the address Magento actually sees through your deployment. | Use a public client address and a fresh shopper session. |
| Region works but city mapping never matches | Legacy Google routing extracts country and region. Direct IPinfo can supply a city. Some valid public addresses still have no city. | Check the provider mode, returned city spelling and country-wide fallback. |
| The first test after a provider change still behaves differently between sessions | Direct mode retains successful lookups in the shopper session for 15 minutes and empty results for 30 seconds. A token change changes the lookup key. | Compare a fresh session at the same store scope. |
| Visitor history and routing disagree | Offline location applies to visitor history. Storefront rules continue using their configured routing provider. | Compare the two provider settings and test a newly consented visit. |

The direct provider accepts an optional IPinfo token. Save edited credentials before testing. Changing to direct mode preserves the stored Google key in the history-enabled build.
