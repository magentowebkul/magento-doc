# Video Library

Open **Video Player > Menu > Video Library** in Magento Admin. Use the library to preview videos, reuse them across products, and manage shared captions, visibility and shopping settings. Enable the module and check the [Admin permissions](./moderation-and-reports.md#admin-access-and-support) for the action you want to take.

## Add and preview a video

1. Click **Add video** and choose a **Video source**.
   - **Upload**. Pick an MP4 or WebM in **Video file**. The form shows the maximum file size.
   - **Video URL**. Paste the public HTTPS link. Use **Get Video Information** to fill in any available details.
2. Enter a **Title**. Add a **Description** if it helps shoppers understand the video.
3. To add a poster, choose a file in **Preview image (optional)** or pause the preview and click **Use current frame**.
4. Select **Upload video** or **Add video URL**, depending on the source. Find the saved item under **Search videos** and open it to verify the preview.

Admin can suggest a title and show the duration for a direct-file URL. If a provider preview is blank, try **Open video in a new tab**. If the lookup cannot find the title or description, enter them yourself.

### Optional gallery settings

- **Gallery image roles** lets you choose how the poster is used when you assign the video. Leave **Hide from product page** clear to show it in product galleries.
- Enable **Allow video downloads** where needed, then use [Video Downloads](./video-downloads.md) to configure and check the storefront action.
- Use **Add chapter** under **Chapters** to enter a start time and title. **Add at playhead** uses the preview’s current time. See [Chapters and Chapter Layout Experiment](./chapters.md).

<figure class="guide-figure">
  <a :href="$withBase('/images/current-admin-library.webp')" target="_blank" rel="noopener">
    <img :src="$withBase('/images/current-admin-library.webp')" alt="Magento Video Library with reusable videos and the video details inspector" loading="lazy">
  </a>
  <figcaption>Select a video to open its details and manage how it is used.</figcaption>
</figure>

<figure class="guide-figure">
  <a :href="$withBase('/images/current-admin-library-preview.webp')" target="_blank" rel="noopener">
    <img :src="$withBase('/images/current-admin-library-preview.webp')" alt="Add video drawer with a selected MP4, a video preview and a generated poster" loading="lazy">
  </a>
  <figcaption>Use current frame fills Preview image (optional) with a still from the clip.</figcaption>
</figure>

## Edit the default details for new assignments

1. With the **Edit Library Video Details** permission, select a video in the library and expand **Edit library details**.
2. Update **Title**, **Description**, or **Preview image**. Keep the description within 5,000 characters. Leave the file field empty to keep the poster.
3. Click **Save library details** and reopen the inspector to verify the result. These fields provide the defaults for new product assignments. Edit an existing assignment on the product itself.

## Assign and reuse a video

### Assign to one product

Open **Catalog > Products** and follow [Add a video](./product-video.md#add-a-video). Under **Video source**, choose **Choose from video library…**.

### Assign to several products

You need a preview image for the video. You can review up to 500 matched products per assignment.

1. In the library inspector, expand **Assign to matching products (New)**.
2. Under **Match by**, choose:
   - **Product SKU** if you know the product codes.
   - **Category** to match a catalog group.
   - **Product attribute** to match products that share an attribute value.
3. Click **Preview matches**. Review the results, then click **Assign to matching products**.
4. Check the **Assigned to** count. Open an affected product page and check its gallery.

<figure class="guide-figure">
  <a :href="$withBase('/images/current-admin-library-assignment.webp')" target="_blank" rel="noopener">
    <img :src="$withBase('/images/current-admin-library-assignment.webp')" alt="Video Library inspector with Match by and Preview matches in Assign to matching products" loading="lazy">
  </a>
  <figcaption>Choose how to match products and click Preview matches to see the proposed assignment.</figcaption>
</figure>

### Remove a video

Remove its product assignments first. **Permanently delete video** deletes an uploaded asset and its caption files. **Remove saved link** removes the library entry for an external video.

## Add captions and a transcript

1. Select an uploaded video in the library and expand **Captions for** the video. Your Admin role needs **Manage Video Captions**.
2. Choose **Caption language** and use **Caption file** to upload a WebVTT (`.vtt`) file up to 1 MB. Click **Add captions**. If a track already exists for that language, the button changes to **Replace captions**. Repeat for each language.
3. In [Gallery and Playback](./configuration.md#gallery-and-playback), enable **Enable Subtitles and Captions (New)** and, if needed, **Enable Searchable Transcript (New)**.
4. Play the video on the storefront. Choose a language from the captions control. Open the transcript and click a search result to check that it jumps to the correct time.

<figure class="guide-figure">
  <a :href="$withBase('/images/current-admin-library-caption.webp')" target="_blank" rel="noopener">
    <img :src="$withBase('/images/current-admin-library-caption.webp')" alt="Video Library caption panel with Caption language, Caption file, and Add captions" loading="lazy">
  </a>
  <figcaption>Select the language and upload its WebVTT file.</figcaption>
</figure>

Caption tracks are shared across products that use the asset. If a track fails to upload, check that it starts with `WEBVTT`, contains timed cues, and is within the size limit. The transcript uses the text and timestamps in the caption file.

## Set visibility and tags

Use [Video Visibility](./video-visibility.md) to choose which customer groups see an assigned video. Use [Video Tags](./video-tags.md) to manage its metadata keywords.

## Set a timed Add to Cart action

1. Set **Show Add to Cart in Videos (New)** to **Yes** for the relevant [store scope](./configuration.md#video-player-appearance).
2. In the library inspector, expand **Timed shopping action (New)**. Enter **Start in seconds** and, if needed, **End in seconds (optional)**. Enter an **Action label** or use **Add to Cart**. The start and end times control when the button appears. Leave the end blank to keep the action visible through the rest of the video.
3. To hide the action anywhere this video is used, select **Hide Add to Cart for this video (New)**. Click **Save video settings**.
4. Open an assigned product and play the video through the configured time. The regular product-page Add to Cart button remains available according to Magento's product settings.
