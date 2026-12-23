# Customer Videos

Let signed-in shoppers submit clips and review consent and content before publishing. The moderator needs **Moderate Customer Videos**. Publishing requires FFmpeg.

## Review customer submissions

1. Enable **Customer Video Submissions (New)** under [Gallery and Playback](./configuration.md#gallery-and-playback). Confirm that FFmpeg is available before publishing submissions.
2. A signed-in shopper follows [Submit a video for review](../frontend/storefront-player.md#submit-a-video-for-review) on the product page.
3. In Admin, open **Video Player > Menu > Customer Videos**. Check **Title**, **SKU**, **Store ID** and **Permission given (UTC)**. Use **Download for review** to review the submitted clip.
4. Choose **Approve and publish** or **Reject and delete**, then click **Apply decision**. Approval adds the clip to the library and starts assignment to the product. Rejection deletes the submitted file.
5. After approving, stay on the import progress page until it shows **Completed** and confirms the video was imported. Check the library, then open the product in the intended store view and select the new video. After rejecting, return to **Customer Videos** and check that the submission is gone.

<figure class="guide-figure">
  <a :href="$withBase('/images/current-admin-customer-videos.webp')" target="_blank" rel="noopener">
    <img :src="$withBase('/images/current-admin-customer-videos.webp')" alt="Magento Customer Videos screen showing no pending submissions" loading="lazy">
  </a>
  <figcaption>An empty moderation queue shows “No pending videos.”</figcaption>
</figure>
