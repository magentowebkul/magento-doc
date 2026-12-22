# Test Video Player Before Publishing

Use a test store view and disposable products. Follow each linked guide from the Admin menu shown in its steps, then open the storefront as a shopper in that same store view. Keep the SKU, browser, viewport width, and result for each check.

## Start with one product

1. Choose a visible test product with a regular **Add to Cart** button. Prepare a playable MP4 with a clear scene change and at least 30 seconds of footage. Have a second short video, a poster image, and a WebVTT file ready for the optional checks.
2. Follow [Catalog Product Video](./admin/product-video.md). Start with **Upload**, check **Video preview**, then click **Apply to gallery and save product**.
3. Reopen the product in Admin. Under **Images and Videos**, check that the video is still listed. Open the product in the matching store view, select the video thumbnail, and play the video. Confirm that playback time advances. Select a product photo and check that the video stops and the photo is shown.
4. On the storefront, repeat at desktop, tablet, and phone widths. Record whether you used viewport emulation or a physical device. Check the player's focus, available controls, and any dialogs at each width.

## Verify the features you enabled

| Follow this guide | Check the visible result |
| --- | --- |
| [Video Library](./admin/video-library.md) | Search for a saved asset, open its details, and preview it. Assign it to a second test product. Reopen both products to confirm the shared video. Try picking the same video again and look for **Already assigned**. |
| [Video Visibility](./admin/video-visibility.md) and [Video Tags](./admin/video-tags.md) | Compare the gallery as a guest and as a customer from the selected group. Reopen the library asset to check saved tags and inspect storefront metadata if enabled. |
| [Player Design and Controls](./admin/player-appearance.md) | Change the design in **Live Preview**, then save a test scope. Check the storefront design, skip interval, and any controls you enabled. If you test **Restore Luma defaults (New)**, inspect the editable fields before deciding whether to save. |
| [Gallery Layout and Featured Video](./admin/gallery-layout.md) | Switch from a photo to a video. Check **Open gallery** in **Lightbox**, then check the featured video in **Glassmorphism** with **Thumbnails**. If using variants, change selections and check that the old video stops. |
| [Product Video Preview](./admin/mini-video.md) | With **Autoplay Videos** set to **No**, check the muted preview. Test **Pause**, **Unmute**, **View in gallery**, and **Close**. Turn on the mini-only option and check that the chosen slide and **View in gallery** disappear while the remaining gallery media still works. |
| [Autoplay, Loop and Resume](./admin/playback-and-resume.md) | Let the video reach the end with looping enabled. Pause well after the start, navigate away, then return in the same tab and verify the resumed position. |
| [Timeline Preview Frames](./admin/seek-previews.md) | Move over or drag **Seek video**. Confirm that the preview changes with time and that releasing seeks to the selected point. |
| [Captions and Searchable Transcripts](./admin/captions-and-transcripts.md) | Turn on a readable caption track. Search for a phrase in **Transcript**, select a result, and confirm that playback jumps to the cue. Switch to a video without a caption track to check that the previous text clears. |
| [Chapters](./admin/chapters.md) and [Related Product Videos](./admin/related-videos.md) | Select a chapter and confirm the seek time. Open another video under **More product videos** and verify that the chapter list follows the selected video. |
| [Video Downloads](./admin/video-downloads.md) | On an eligible direct file, select **Download video** and open the downloaded file. Disable downloads for that test assignment, return to the product, and check that the action is absent. |
| [In-Video Shopping](./admin/in-video-shopping.md) | Pass the configured time in fullscreen or with the regular purchase button out of view. Select the action and verify the product or the required selection prompt in Magento's normal purchase flow. |
| [Category Videos](./admin/category-videos.md), [Product Card Hover Preview](./admin/product-card-preview.md), and [CMS Video Gallery](./admin/cms-video-gallery.md) | Open and close each gallery from its published page. Hover a supported product card with a pointer and check that the muted preview stops when the pointer leaves. |
| [Mass Video Upload](./admin/mass-upload.md) and [Bulk Upload Recovery](./admin/bulk-upload-recovery.md) | Run a small profile with disposable SKUs. Include an invalid SKU in one row. Check the row error, export the pending CSV, and correct that row. Upload the corrected pending CSV and verify that the affected gallery now contains the video. |
| [Customer Videos](./admin/customer-videos.md) | Check the guest **Sign in** guidance. In a test customer account, submit a clip with permission. Check the pending entry and verify the result on the storefront after applying the moderation decision. |
| [Video Performance](./admin/video-performance.md) | Start a tracked playback in the enabled store view, then verify the row and use **Export JSON**. Check shopping metrics with an eligible test cart. Reserve **Reset report** for an isolated reporting fixture. |
| [Video Quality](./admin/video-renditions.md), [Lazy Load Video Media](./admin/lazy-video-loading.md), and [Video Search Metadata](./admin/video-discovery-and-loading.md) | Check quality choices after processing, confirm when media requests start, and inspect the product page source for the video metadata. |

## Record a difference

If a control or section differs from the guide, record the exact label, store scope, SKU, video source, user role, and browser. Confirm the demo and deployed static assets match the version you are testing. Use [Troubleshooting](./help/troubleshooting.md) to check settings and fixtures before retrying. Clear test cart items and restore any scope settings you changed.
