# Player Design and Controls

Choose the design and controls for supported direct-file videos. External embeds use their provider's player. Start with a visible MP4 or WebM assigned to a test product.

1. Open **Stores > Settings > Configuration > Webkul > Video Player** and select **Scope**.
2. Under **Video Player Appearance**, set **Use the configurable gallery player (New)** to **Yes**. Choose **Default**, **Floating dock**, **Studio bar**, or **Glassmorphism** under **Player Design (New)**. Try the controls in **Live Preview**.
3. Set **Primary Color**, **Text/Icon Color (New)**, and **Control Background Color (New)**. For **Glassmorphism**, adjust **Glass Background Opacity (New)** if the video makes icons hard to read. Check the preview over a light and a dark frame.
4. Select the **Player Options** you want. Use **Enhanced Playback Controls (New)** for supported advanced controls. To add transport buttons, set **Show Skip Back and Forward Buttons (New)** to **Yes** and choose a **Skip interval (New)**. Enable **Show Gallery Arrows on Video (New)** in **Glassmorphism** to move between gallery items from the player.
5. Under **Gallery and Playback**, set **Playback Speeds (New)**. Keep **1×** available for normal speed. Click **Save Config**, open the test product, and check playback on a wide and a narrow viewport.

Use [Module Configuration](./configuration.md#video-player-appearance) for the full list of field values and [Storefront Video Player](../frontend/storefront-player.md#playback-controls) for shopper controls, settings, and shortcuts. If a control is missing, check the video source, the active store view, the selected design and the browser.

<figure class="guide-figure">
  <a :href="$withBase('/images/current-admin-feature-appearance.webp')" target="_blank" rel="noopener">
    <img :src="$withBase('/images/current-admin-feature-appearance.webp')" alt="Video Player Appearance with Glassmorphism selected and the Live Preview beside the color settings" loading="lazy">
  </a>
  <figcaption>Use Live Preview to check the design before you save.</figcaption>
</figure>

## Restore Luma defaults

1. Open **Stores > Settings > Configuration > Webkul > Video Player** and select the **Scope** to edit.
2. Expand **Product Information** and click **Restore Luma defaults (New)**. Review the updated values before saving. The preset fills editable player fields with shipped defaults, including **Enable Video Player**, the design, colors, gallery layout and several playback features. Inherited fields retain their values.
3. If you want the changes, click **Save Config**. Check that the module is enabled for the storefront scope you intend to use, then open your test product and verify its player.
