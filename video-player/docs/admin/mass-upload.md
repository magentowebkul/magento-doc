# Mass Video Upload

Use **Video Player > Menu > Mass Upload Product Videos** to add videos to multiple product galleries from a CSV file. Use an Admin role that can edit catalog products and has **Mass Upload Product Videos**.

## Prepare the files

1. Click **Download sample CSV** in Magento Admin and keep its column headings. If the download is unavailable, <a :href="$withBase('/downloads/video-player-import-example.csv')" download>download the example CSV</a> or copy the example below. Replace the sample rows with your own products and media.
2. Enter one video per row and use the exact Magento SKU. Set **Video Source** to `upload` for a file or `url` for a supported link.
3. In **Product Video**, enter the filename or URL. Each row needs a poster filename under **Preview Image**, a **Video Title**, a **Video Description**, and a **Role**. Use `image` for Base, `small_image` for Small, `thumbnail` for Thumbnail, or `swatch_image` for Swatch. Enclose comma-separated roles in double quotes.
4. Put the posters in the image ZIP, including posters for URL videos. Put uploaded MP4 or WebM files in a separate video ZIP. Match the filenames and extensions in the CSV. If every video uses a URL, omit the video ZIP.

```csv
Sku,Preview Image,Product Video,Video Source,Role,Video Title,Video Description
ESPRESSO-01,pour.jpg,pour.mp4,upload,"image,thumbnail",Espresso pour,Watch a shot being poured
ESPRESSO-02,setup.jpg,https://cdn.example.com/setup.mp4,url,thumbnail,Machine setup,See the setup steps
```

<figure class="guide-figure">
  <a :href="$withBase('/images/current-admin-mass-upload.webp')" target="_blank" rel="noopener">
    <img :src="$withBase('/images/current-admin-mass-upload.webp')" alt="Magento video import with sample CSV, file inputs and profile selector" loading="lazy">
  </a>
  <figcaption>Download the sample CSV, upload the files, then select the staged profile.</figcaption>
</figure>

## Stage and run the import

1. Select the CSV in **Upload CSV File**. Attach the poster archive in **Upload Images Zip**. If your CSV references uploaded video files, attach their archive in **Upload Videos Zip**.
2. Click **Upload**. If staging fails, compare the CSV headings with the sample, check that each SKU exists, and check that each referenced filename matches its ZIP entry. Upload the corrected files before running the profile.
3. Under **Run Profile**, choose the new entry in **Select Profile** and click **Run Profile**.
4. Keep the page open until the progress status reads **Completed**. **Completed** means the run finished. Check the number of videos imported and read any row errors before closing the page. If some rows failed, the profile stays available for recovery. Reopen an affected product in Admin to check **Images And Videos**, then play the video on the storefront. If you see **Import interrupted. Retry the profile.**, use the recovery steps below.

## Export or retry pending rows

See [Bulk Upload Recovery](./bulk-upload-recovery.md) for exporting, correcting, and retrying pending rows.
