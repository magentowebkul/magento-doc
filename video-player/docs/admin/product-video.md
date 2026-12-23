# Catalog Product Video

Use **Catalog > Products** to add a video to one product. [Enable the player](./configuration.md#video-player-configuration) for the storefront scope and use an Admin role that can edit the product. Use the [Video Library](./video-library.md) to reuse the same asset across products.

## Add a video

1. Go to **Catalog > Products**, find the product by SKU, and open it for editing. Expand **Images And Videos** and click **Add Video**.
2. Under **Video source**, choose **Upload** or **Video URL**. To reuse a saved asset, choose **Choose from video library…**, select a video and click **Use this video**. If the picker shows **Already assigned**, edit the existing gallery item.
3. Enter a **Title** and a short **Description**. For a URL, use **Get Video Information** when available and review the retrieved details.
4. Under **Preview image**, upload a poster. If you leave the field empty, Magento uses an available video thumbnail or the catalog placeholder. To capture a poster from a video frame, [add the asset in Video Library](./video-library.md#add-and-preview-a-video) and reuse it here.
5. Leave **Hide from Product Page** clear to show the video. In **Gallery image roles**, leave the existing product image roles as they are unless you want the video poster to replace one.
6. Click **Apply to gallery and save product**. Open the product in the intended store view and select the video thumbnail to check playback.

<figure class="guide-figure">
  <a :href="$withBase('/images/current-admin-product-video-upload.webp')" target="_blank" rel="noopener">
    <img :src="$withBase('/images/current-admin-product-video-upload.webp')" alt="New Video form with Upload selected, a video preview, and Apply to gallery and save product" loading="lazy">
  </a>
  <figcaption>Check the video preview, then click Apply to gallery and save product.</figcaption>
</figure>

## Choose a video source

| Source | What to enter |
| --- | --- |
| Upload | Use MP4 or WebM for browser playback. Check the upload form for current file types and size limits. |
| Direct link | Use a public HTTPS URL to the actual video file on your media host or CDN. |
| Provider link | Use a supported public link from YouTube, Vimeo, Google Drive, Instagram, TikTok, Facebook or Dailymotion. The provider must allow playback on your storefront. |
| Video Library | Choose an existing asset and click **Use this video** to reuse it. |

For direct links, use a URL that opens the media file itself and ends in `.mp4` or `.webm` before any query string. For providers, use a public link to the individual video or reel. If the preview cannot play the embed, use **Open source** where available and check whether the provider allows embedding.

For YouTube metadata, configure your [YouTube API key](./configuration.md#youtube-api-key). For a Google Drive video, check that the sharing settings permit viewing and verify playback while signed out.

## Add chapters, captions or downloads

- **Chapters:** Under **Chapters**, click **Add chapter**. Enter a **Start time** such as `0:30` or `1:02:30` and a **Chapter title**. Start each chapter at a distinct time within the video.
- **Captions and Transcript:** Use **Import WebVTT captions** to select a UTF-8 WebVTT file up to 60 KB, or paste its contents. Clear the field to inherit the default track. Use [Video Library captions](./video-library.md#add-captions-and-a-transcript) to manage shared language tracks.
- **Allow video downloads:** Enable it for eligible direct-file videos and turn on **Download** under [Player Options](./configuration.md#video-player-appearance).

If the video is missing, check the product store view, gallery visibility and video permissions in [Troubleshooting](../help/troubleshooting.md). Check playback and any added features using the [storefront playback guide](../frontend/storefront-player.md).
