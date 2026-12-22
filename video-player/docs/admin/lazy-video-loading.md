# Lazy Load Video Media

Choose when eligible video media starts to load. Use a storefront test product with a visible direct-file video.

## Turn on lazy loading

1. Open **Stores > Settings > Configuration > Webkul > Video Player**. Choose **Scope** and expand **Search and Performance**. Set **Lazy Load Video Media (New)** to **Yes** and click **Save Config**.

<figure class="guide-figure guide-figure--detail">
  <a :href="$withBase('/images/current-admin-feature-search-performance.webp')" target="_blank" rel="noopener" aria-label="Open full configuration screenshot">
    <img :src="$withBase('/images/current-admin-search-performance-settings.webp')" alt="Lazy Load Video Media setting in Search and Performance" loading="lazy">
  </a>
  <figcaption>Change Lazy Load Video Media in the scope you want to test.</figcaption>
</figure>

## Check when the video loads

1. Open the browser’s network panel. Load a product that has a video and no mini preview. Leave its video unselected.
2. Check when video requests start. Select the video and confirm it plays. Posters and other previews can load separately.

With **Lazy Load Video Media (New)** set to **No**, the gallery can preload metadata for eligible direct-file videos. If playback fails after you select the video, check the URL and browser error. See [Troubleshooting](../help/troubleshooting.md).
