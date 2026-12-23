# Bulk Upload Recovery

Use this workflow when a [mass upload](./mass-upload.md) has a staged profile with pending rows. A run can show **Completed** and still have rows to fix. Look for **Incomplete profile retained for retry.** on the results screen. You need **Mass Upload Product Videos** permission.

## Export or retry pending rows

- Read the row errors shown on the run screen, then use **Export pending rows** to download the pending input rows. Use the errors to decide what to correct.
- Use **Retry pending rows** to retry work from the existing staged profile when the underlying issue has been fixed.
- If a correction requires replacing the CSV or archives, use the exported rows to prepare a corrected upload. Check that videos already assigned successfully are excluded from the new run.

If a successful import is missing from the storefront, check the product's **Images And Videos**, the active store view, the video visibility and Magento's **Cache Management** screen.

<figure class="guide-figure">
  <a :href="$withBase('/images/current-admin-mass-upload.webp')" target="_blank" rel="noopener">
    <img :src="$withBase('/images/current-admin-mass-upload.webp')" alt="Mass Upload Product Videos with the Select Profile field under Run Profile" loading="lazy">
  </a>
  <figcaption>Open the staged profile from Run Profile. Export and retry actions appear on the profile results when pending work is available.</figcaption>
</figure>

## Verify a retry

1. On the **Run Profile** results screen, review the row errors and click **Export pending rows**. If you left the screen, go to **Video Player > Menu > Mass Upload Product Videos**, select the staged profile, and click **Run Profile** to run its pending rows again.
2. Match the pending rows to the run errors. Correct the catalog or prepare a new upload with corrected files.
3. Retry only the pending work and wait for the result. If rows are still pending, export again and check the remaining errors.
4. Open at least one affected product in the target store view and play the assigned video.
