# Video Performance

Review playback and shopping metrics. Your Admin role needs **View Video Performance**.

## Read Video Performance

1. Enable **Collect Video Analytics (New)** in [Search and Performance](./configuration.md#search-and-performance) for the store view you want to track.
2. Open **Video Player > Menu > Video Performance**. The report shows the last 30 days across store views. A view starts when a shopper starts playback.
3. Use the columns to answer the questions below. Select **Export JSON** if you need the report data for further analysis.

<figure class="guide-figure">
  <a :href="$withBase('/images/current-admin-performance.webp')" target="_blank" rel="noopener">
    <img :src="$withBase('/images/current-admin-performance.webp')" alt="Magento Video Performance report with playback and shopping metrics" loading="lazy">
  </a>
  <figcaption>Review playback and shopping activity in Video Performance.</figcaption>
</figure>

| Column | What to look for |
| --- | --- |
| **Views**, **Watch time (minutes)**, **Completed (%)** | How often customers start watching, how long they watch, and how often they reach completion. |
| **Chapter layout** | Which layout was active for recorded playback. |
| **Plays with shopping clicks** | Plays that included a click on the in-video shopping action. |
| **Plays with cart additions** | Plays associated with a successful video-assisted cart addition. |
| **Plays with checkout success** | Plays linked to a matching product, store and quote at Magento checkout success. Use sales reports for units and revenue. |

To compare chapter layouts, choose **A · Visible panel** or **B · Menu only** under **Chapter Navigation Experiment (New)** in the applicable store view or period. Use Glassmorphism with playback analytics enabled. The report groups plays by the layout selected by the merchant.

To start a new reporting window, you need **Reset Video Performance Report**. Export the current report first if you need to retain it. Select **Exclude earlier plays from this report across all stores.** and click **Reset report**. Check that the report now shows only plays from the new window.
