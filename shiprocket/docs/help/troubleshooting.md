# Troubleshooting

Common issues and solutions when configuring or testing **Magento 2 ShipRocket Shipping**:

| Issue / Error Message | Cause | Resolution |
| :--- | :--- | :--- |
| **ShipRocket Pickup Pincode Not Found!** | `Default Pickup Location` was not selected and saved after saving API credentials. | Go to **Stores > Configuration > Sales > Delivery Methods > Webkul ShipRocket Shipping Method**, select **Default Pickup Location**, and click **Save Config**. |
| **Weight Required** | Cart items have `weight = 0` or `NULL`. | Set a positive **Weight** on the product(s) in **Catalog > Products**. |
| **Undefined rate from "INR-USD"** | Base currency and display currency differ, and the reverse `INR -> Base` rate is missing. | Set both `Base -> INR` and `INR -> Base` rates under **Stores > Currency > Currency Rates**. |
| **Shipping labels can't be created** | Magento **Store Information** or **Shipping Settings > Origin** is incomplete. | Fill in **General > Store Information** and **Sales > Shipping Settings > Origin** in Admin. |
| **KYC verification is mandated...** | ShipRocket account has not completed KYC verification. | Complete KYC verification in your ShipRocket dashboard (`Settings > Company > KYC`). |
| **The phone number ... must be exactly 10 digits** | Shipping or billing phone for an Indian (`IN`) address is formatted (e.g. `(555) 229-3326`) or not 10 digits. | Enter a 10-digit numeric phone number (or check *My billing and shipping address are the same*). |
| **No serviceable couriers available for given weight** | ShipRocket account lacks active couriers (or ShipRocket X for international) for the given weight/country. | Activate international couriers / KYC in ShipRocket or test with a valid weight slab (`>= 0.5 kg`). |

---

## Logs

All API errors, token issues, and cancellation responses are logged to:

```text
<Magento_Root>/var/log/shiprocket.log
```
