# Troubleshooting

| Symptom | What to check |
| --- | --- |
| Video is missing on a product | Confirm the module is enabled in the active store view. Check that the video is assigned, visible, and available to the test customer's group. For configurable products, check the selected variant's media. |
| The file will not upload | Check the field's accepted formats and size limit. For bulk imports, compare the CSV headers and filenames with the sample and ZIP contents. |
| A provider video is blank | Check that the link is public, opens while signed out, and allows embedding on your storefront. Use the [YouTube API key](../admin/configuration.md#youtube-api-key) if metadata retrieval fails. |
| The category or CMS video opens but will not play | Open the media URL from a shopper’s browser. For an uploaded video, check that the store view’s media base URL uses a public hostname over HTTPS. If the file was moved, confirm it is available at the new media URL. |
| No audio when the video starts | Use **Unmute**. Browsers commonly restrict automatic playback with sound. |
| Chapters, captions or transcript are missing | For chapters, check the player options and the video’s chapter timestamps. For captions and transcripts, enable their respective settings and check that a WebVTT track loads. Check the captions menu and verify that the media host serves the track as `text/vtt`. |
| Quality options are missing | Choose a direct-file video with a stream or additional renditions to see the quality picker. Check the video source, rendition processing, Magento cron and FFmpeg. |
| Mini preview is missing | Check that the product has a direct-file video, **Show Product Video Preview (New)** is set to **Yes** and **Autoplay Videos** is set to **No**. |
| In-video shopping is missing | Check the current scope, the video's hide option, and its timing. For products with options, see whether the normal product page requires a selection. |
| Download sample CSV opens an error page | Use the [example in Mass Video Upload](../admin/mass-upload.md#prepare-the-files) to create the CSV. |
| A bulk import has pending rows | Use [Export pending rows or Retry pending rows](../admin/bulk-upload-recovery.md#export-or-retry-pending-rows) after checking the reported errors. |
| A report is empty | Enable analytics in the correct scope, confirm Magento setup is current, and check that consent settings allow playback tracking. Review the reporting period. |

If the issue persists, note the store view, product SKU, video source, browser and device. Include the visible error and reproduction steps when contacting support.
