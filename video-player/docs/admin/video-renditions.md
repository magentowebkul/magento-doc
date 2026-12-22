# Video Quality and Renditions

Prepare alternate playback sources in the background. Use an eligible local upload, working Magento cron and FFmpeg available to Magento.

## Turn on background processing

1. Open **Stores > Settings > Configuration > Webkul > Video Player**. Set **Scope** to **Default Config**. Set **Enable Video Player** to **Yes** and turn on **Prepare video renditions in the background (New)** under **Search and Performance**. The scheduled job reads these switches from the default configuration.
2. Click **Save Config** and add an eligible local MP4 or WebM. The job is scheduled every 15 minutes and handles one pending video per run. Allow extra runs if other files are waiting.

<figure class="guide-figure guide-figure--detail">
  <a :href="$withBase('/images/current-admin-feature-search-performance.webp')" target="_blank" rel="noopener" aria-label="Open full configuration screenshot">
    <img :src="$withBase('/images/current-admin-search-performance-settings.webp')" alt="Prepare video renditions in the background field in Search and Performance" loading="lazy">
  </a>
  <figcaption>Use the rendition setting after verifying Magento cron and FFmpeg.</figcaption>
</figure>

## Check the quality menu

Open the matching product in the storefront and check **Playback settings > Quality**. **Automatic** can pick a suitable stream. **Optimized** and **Data saver** use prepared copies when offered. **Original** plays the uploaded file. Resolution choices depend on the processed video and browser.

If the quality choices are missing, check the default-scope settings, cron, FFmpeg, and the source. After a failed conversion, the job waits about 24 hours before retrying that file. Keep the original video playable while processing runs.
