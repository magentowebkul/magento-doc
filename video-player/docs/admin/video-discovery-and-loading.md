# Video Search Metadata

Publish video details for search engines.

## Publish video structured data

1. Assign a visible video with an accurate title, description and poster to an eligible product.
2. Open **Stores > Settings > Configuration > Webkul > Video Player**. Under **Search and Performance**, set **Publish VideoObject Schema (New)** to **Yes**. Click **Save Config**.
3. Open the affected product and inspect the page source for the `VideoObject` entry. Check the name, poster and video reference. Use [Video Tags](./video-tags.md) to add keywords where useful.

The metadata describes the video. Search engines decide how to index or display it.

<figure class="guide-figure guide-figure--detail">
  <a :href="$withBase('/images/current-admin-feature-search-performance.webp')" target="_blank" rel="noopener" aria-label="Open full configuration screenshot">
    <img :src="$withBase('/images/current-admin-search-performance-settings.webp')" alt="Publish VideoObject Schema setting in Search and Performance" loading="lazy">
  </a>
  <figcaption>Set Publish VideoObject Schema before checking the product page source.</figcaption>
</figure>
