# Product Video Preview (Mini Player)

Use the mini player to show a short, muted preview alongside the product gallery. It floats near the lower-right of the page on the supported gallery. Shoppers can dismiss it or use it to reach the main product controls.

## Turn on the mini player

You need an enabled store view and a visible, eligible MP4 or WebM in the product gallery. The player prefers an eligible video with the **Base** image role. Otherwise it uses the first eligible video. On products with variant media, the current selection affects which video qualifies.

1. Open **Stores > Settings > Configuration > Webkul > Video Player**. Set **Scope** to the store view you want to change.
2. Under **Video Player Configuration**, set **Autoplay Videos** to **No**.
3. Under **Gallery and Playback**, set **Show Product Video Preview (New)** to **Yes**.
4. Set **Show Preview Video Only in the Mini Player (New)** to **No** to keep the selected clip in both places, or **Yes** to remove its slide from the main gallery when possible. The other gallery media stays available.
5. Click **Save Config**. Open a product with an eligible video in the same store view. Look near the lower-right corner of the page for **Product video preview**. If the product has variant media, change variants and check which preview appears.

<figure class="guide-figure">
  <a :href="$withBase('/images/current-admin-feature-mini-video.webp')" target="_blank" rel="noopener">
    <img :src="$withBase('/images/current-admin-feature-mini-video.webp')" alt="Gallery and Playback fields for Show Product Video Preview and Show Preview Video Only in the Mini Player" loading="lazy">
  </a>
  <figcaption>These two settings control whether the floating preview appears and whether its clip also stays in the gallery.</figcaption>
</figure>

## Use the controls

| Control | What happens |
| --- | --- |
| **Play**, **Pause**, **Replay** | Starts, pauses, or restarts the preview. The first play may start muted on its own. |
| **Unmute**, **Mute** | Turns the preview sound on or off. |
| **View in gallery** | Opens the selected video in the main gallery when that slide is still available. |
| **Close** | Dismisses the preview. |
| **Shop this product** | Closes the preview and moves focus to the product's purchase controls. Add the product from there. The button appears when the page has a visible **Add to Cart** button. |

## Check a missing or paused preview

- Check the store scope, **Show Product Video Preview (New)**, and **Autoplay Videos**. The mini preview requires the latter to be **No**.
- Check that the product or selected variant has a visible direct-file clip. Provider embeds such as YouTube and Vimeo are played through the main gallery.
- If the preview is paused initially, try **Play**. Reduced-motion preferences, data-saving mode, and browser autoplay rules can leave playback paused. If the media fails to load, the preview closes. Open the same video from the main gallery to check the file.

For a button that can add an eligible product directly during playback, see [In-video shopping](./in-video-shopping.md).
