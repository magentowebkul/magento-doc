# Gallery Layout and Featured Video

Choose how shoppers discover media on product pages. Assign a visible video and at least one image so you can compare the layouts.

## Choose a layout in Admin

1. Open **Stores > Settings > Configuration > Webkul > Video Player** and choose **Scope**.
2. Under **Gallery and Playback**, choose an option in **Gallery Layout (New)**.

| Layout | What shoppers see |
| --- | --- |
| **Thumbnails** | A strip of image and video thumbnails. |
| **Slider** | One item at a time with navigation controls. |
| **Grid** | Several items at once. Selecting a tile opens it in the viewer. |
| **Lightbox** | An **Open gallery** button that opens the viewer. |

For the featured direct-video layout, choose **Thumbnails**, set **Player Design (New)** to **Glassmorphism**, and turn on **Allow Featured Video (New)**. Check the video’s **Base** role and media order on the product.
Click **Save Config**.

<figure class="guide-figure">
  <a :href="$withBase('/images/current-admin-feature-gallery-layout.webp')" target="_blank" rel="noopener">
    <img :src="$withBase('/images/current-admin-feature-gallery-layout.webp')" alt="Gallery Layout and Allow Featured Video settings with Thumbnails selected" loading="lazy">
  </a>
  <figcaption>Choose Thumbnails and enable Allow Featured Video for the featured thumbnail layout.</figcaption>
</figure>

## Check the product gallery

Open the product in the same store view. Check which item opens first, check the poster, and switch between an image and a video. If the product has variants, try the relevant selections.

If the featured layout is missing, check the selected design, layout and source. A provider embed uses its own player. If a video appears only in a separate preview, check [Product Video Preview](./mini-video.md).
