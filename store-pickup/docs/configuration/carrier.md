# Carrier Settings

Go to **Stores → Configuration → Sales → Shipping Methods → Store Pickup**. With **Enable Store Pickup** set to **Yes**, the carrier fields and settings groups become available.

| Field | Default | What it controls |
|---|---|---|
| Enable Store Pickup | No | Turns on the carrier. |
| Carrier Title | Store Pickup | The carrier label at checkout. |
| Method Name | Store Pickup | The method label used with the pickup store. |
| Default Pickup Price | 0 | The base pickup charge. Enter a nonnegative amount. Zero makes pickup free. |
| Sort Order | 1 | The carrier's display position. Lower values appear earlier. |

The carrier code and configuration prefix are `wk_store_pickup` and `carriers/wk_store_pickup`.

<a class="doc-image-link" :href="$withBase('/images/carrier-settings.webp')">
  <img :src="$withBase('/images/carrier-settings@1x.webp')" alt="Store Pickup carrier fields" loading="lazy">
</a>
