# Applicable Countries & Visibility

In **Shipping Methods → Store Pickup**, expand **Applicable Countries & Visibility**.

| Field | Default | What it controls |
|---|---|---|
| Ship to Applicable Countries | All Allowed Countries | Uses all allowed countries or limits pickup to **Specific Countries**. |
| Ship to Specific Countries | No selection | Lists eligible countries when **Specific Countries** is selected. |
| Show Method if Not Applicable | No | Shows an unavailable pickup method with an explanation where the carrier returns an error. |
| Displayed Error Message | Built-in unavailable message | Text shown for an unavailable rate. Appears when **Show Method if Not Applicable** is enabled. |

An allowed country alone does not guarantee pickup. Check the address, radius, stock, and store status as well.

<a class="doc-image-link" :href="$withBase('/images/country-settings.webp')">
  <img :src="$withBase('/images/country-settings@1x.webp')" alt="Country and unavailable-method settings" loading="lazy">
</a>
