# In-Video Shopping

Offer a shopping action while a shopper watches a product video. Use an eligible product with a visible purchase form and check how Magento handles any required options.

## Enable the shopping button

1. Open **Stores > Settings > Configuration > Webkul > Video Player**. Select the target **Scope**. Under **Video Player Appearance**, turn on **Show Add to Cart in Videos (New)** and click **Save Config**.

<figure class="guide-figure guide-figure--detail">
  <a :href="$withBase('/images/current-admin-feature-shopping.webp')" target="_blank" rel="noopener" aria-label="Open full configuration screenshot">
    <img :src="$withBase('/images/current-admin-shopping-setting.webp')" alt="Show Add to Cart in Videos in the Video Player Appearance section" loading="lazy">
  </a>
  <figcaption>Enable the store-wide shopping action before setting individual video timing in Video Library.</figcaption>
</figure>

## Set the timing for one video

1. Go to **Video Player > Menu > Video Library**. Select the video and expand **Timed shopping action (New)**.
2. Enter **Start in seconds** and, if needed, **End in seconds (optional)**. Set **Action label** or use **Add to Cart**. The default action begins at five seconds if there is no custom start time. Select **Hide Add to Cart for this video (New)** if the action should be suppressed wherever the asset is used. Click **Save video settings**.

<figure class="guide-figure">
  <a :href="$withBase('/images/current-admin-library-shopping.webp')" target="_blank" rel="noopener">
    <img :src="$withBase('/images/current-admin-library-shopping.webp')" alt="Timed shopping action fields with Start in seconds, End in seconds and Action label" loading="lazy">
  </a>
  <figcaption>Set timing for the selected video and use Save video settings to apply it.</figcaption>
</figure>

## Check the button on a product page

1. Open the product and play past **Start in seconds**.
2. Try fullscreen or scroll until the regular **Add to Cart** button is partly or fully out of view. The video button appears when the regular button is out of view, or when the player is fullscreen.
3. Check that the video button uses your label and disappears at the end time. Select it with a test cart and check the cart or any product option prompts.

Check the store setting, video timing, visibility and product purchase form if the action is missing. **Shop this product** in the [mini player](./mini-video.md) leads to the purchase form. Review eligible activity in [Video Performance](./video-performance.md).
