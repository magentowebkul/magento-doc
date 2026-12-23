# CMS Video Gallery

Add the videos to the [Video Library](./video-library.md) before placing a gallery on a CMS page or block.

## Place a library gallery on a CMS page

1. In Admin, go to **Content > Elements > Pages** or **Content > Elements > Blocks**. Edit the page or block that should contain the gallery.
2. In the content editor, insert a widget and choose **Video Player – Library Gallery**. **Video Player > Menu > Video Widgets** also opens Magento's widget management screen.
3. Enter an optional **Gallery Heading** and select the **Library Videos** to include.
4. Insert the widget, save the content and open the page in the target store view. Check that the intended videos appear. Select a video’s fullscreen link, start playback, then select **Close video** to return to the page. If the block is used on several pages, verify each intended placement.

## Create a reusable gallery shortcode

1. Open **Video Player > Menu > Video Widgets** and click **Add Widget**. The **Type** is **Video Player – Library Gallery**. Choose the **Design Theme** used by the target storefront and click **Continue**.
2. In **Storefront Properties**, enter a **Widget Title** and choose **Assign to Store Views**. The title helps you find the widget in Admin.
3. Open **Widget Options**. Set **Gallery Heading** if you want a custom title above the videos. Select the **Library Videos** and click **Save**.
4. In **Video Widgets**, find your widget and click **Copy** in the **Shortcode** column. Paste the shortcode into the CMS page or block and save the content. Open the published page in one of the assigned store views and select a video.

<figure class="guide-figure">
  <a :href="$withBase('/images/current-admin-widget-design-theme.webp')" target="_blank" rel="noopener">
    <img :src="$withBase('/images/current-admin-widget-design-theme.webp')" alt="New widget Settings with Video Player – Library Gallery selected, the Design Theme field and Continue button" loading="lazy">
  </a>
  <figcaption>Choose the storefront’s Design Theme, then click Continue.</figcaption>
</figure>

<figure class="guide-figure">
  <a :href="$withBase('/images/current-admin-widgets.webp')" target="_blank" rel="noopener">
    <img :src="$withBase('/images/current-admin-widgets.webp')" alt="Video Widgets grid with Add Widget and the Shortcode column" loading="lazy">
  </a>
  <figcaption>Use Video Widgets to manage storefront gallery widgets.</figcaption>
</figure>

<figure class="guide-figure">
  <a :href="$withBase('/images/current-storefront-cms.webp')" target="_blank" rel="noopener">
    <img :src="$withBase('/images/current-storefront-cms.webp')" alt="Current Magento CMS gallery with two video cards and fullscreen launch controls" loading="lazy">
  </a>
  <figcaption>Storefront · The Library Gallery widget displays the selected videos.</figcaption>
</figure>
