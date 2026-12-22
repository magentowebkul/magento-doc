# Timeline Preview Frames

Show a small preview of the scene a shopper is about to jump to. Use a direct-file video with the [configurable gallery player](./player-appearance.md).

## Turn on timeline previews

In Magento Admin, go to **Stores > Settings > Configuration > Webkul > Video Player**.

1. In **Scope**, select the store view you want to change.
2. Under **Video Player Appearance**, set **Preview frames while seeking (New)** to **Yes**.
3. Click **Save Config**.

<figure class="guide-figure guide-figure--detail">
  <a :href="$withBase('/images/current-admin-feature-shopping.webp')" target="_blank" rel="noopener" aria-label="Open full configuration screenshot">
    <img :src="$withBase('/images/current-admin-timeline-setting.webp')" alt="Preview frames while seeking set to Yes" loading="lazy">
  </a>
  <figcaption>Find this field under Video Player Appearance.</figcaption>
</figure>

## Check the result on a product page

1. Open a product in the same store view and start its video.
2. On desktop, move the pointer along the timeline. On a touch device, drag the playhead. The preview should show the scene for that point in the video.
3. Choose a point or release the playhead. Check that playback moves to that time.

If you can move along the timeline but see no preview, try a playable MP4 or WebM with the configurable player. [Troubleshoot the video source](../help/troubleshooting.md).
