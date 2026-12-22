# Video Visibility

Use customer-group visibility to choose who sees a video in supported storefront placements. Your Admin role needs **Manage Video Visibility and Publication Dates**. Use a test product or asset already assigned to a visible product.

## Choose customer groups

1. Open **Video Player > Menu > Video Library**, select the video, and expand **Visible to customer groups**.
2. Under **Customer groups**, select the groups that should see it. Choose **NOT LOGGED IN** if guests should be included and that group appears in your list. Use **Clear selection** to make the video visible to all groups, subject to product and store settings.
3. Click **Save video settings**.

<figure class="guide-figure">
  <a :href="$withBase('/images/current-admin-library-groups.webp')" target="_blank" rel="noopener">
    <img :src="$withBase('/images/current-admin-library-groups.webp')" alt="Video Library customer-group selector with NOT LOGGED IN, General, Wholesale and Retailer" loading="lazy">
  </a>
  <figcaption>The list uses your Magento customer groups. Clear selection lets every group see an eligible video.</figcaption>
</figure>

## Check who can see the video

Open the assigned product in a guest session and in a test account from an allowed or excluded group. Compare the gallery. Check any category or CMS placements you use in the same store view.

Use **Hide from Product Page** on an individual product assignment to keep that assignment out of its product gallery. Use authenticated media hosting for files that also need access control when opened by URL.
