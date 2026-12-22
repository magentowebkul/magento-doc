---
title: Magento 2 Video Player
---

# Magento 2 Video Player

Show shoppers how a product works with videos in the product gallery. Upload an MP4 or WebM, link to a supported provider, or reuse a clip from **Video Library**. You can also place selected videos on category and CMS pages.

[Set up your first product video](#get-your-first-video-live) · [See what shoppers can do](#what-shoppers-can-do)

<figure class="guide-figure guide-figure--centered">
  <a :href="$withBase('/images/current-storefront-introduction-gallery.webp')" target="_blank" rel="noopener">
    <picture>
      <source media="(prefers-reduced-motion: no-preference)" :srcset="$withBase('/images/current-storefront-introduction-gallery.gif')" type="image/gif">
      <img :src="$withBase('/images/current-storefront-introduction-gallery.webp')" alt="A video playing in the Linea Espresso product gallery, with the timeline and gallery thumbnails visible" width="1446" height="952">
    </picture>
  </a>
  <figcaption>The video plays in the product gallery. Its timeline shows the current position.</figcaption>
</figure>

## What is included

| Area | What you can do | Guide |
| --- | --- | --- |
| Setup | Install the extension, register the license, and enable it for a store view. | [Requirements](./requirements.md) · [Installation](./installation.md) · [Activation](./activation.md) |
| Product videos | Add a clip to one product and play it from the product gallery. | [Catalog Product Video](./admin/product-video.md) |
| Video library | Reuse clips, add shared captions, and manage visibility. | [Video Library](./admin/video-library.md) |
| Player and gallery | Choose the design, playback controls, gallery layout, and optional mini preview. | [Module Configuration](./admin/configuration.md) · [Feature Guides](./features.md) |
| Category and CMS pages | Select videos for a category or place a video widget in CMS content. | [Category and CMS Videos](./admin/placements.md) |
| Imports and reporting | Import several videos, review customer submissions, and track video playback. | [Mass Video Upload](./admin/mass-upload.md) · [Customer Videos and Reports](./admin/moderation-and-reports.md) |

## Before you start

- Confirm that your Magento project meets the [requirements](./requirements.md).
- Choose one visible test product and the store view where shoppers should see its video.
- Have a playable MP4 or WebM ready. Use an Admin account that can configure the module and edit the test product.

## Get your first video live

1. [Install the extension](./installation.md).
2. [Register the license and enable the player](./activation.md) in the test store view.
3. [Add a video to the test product](./admin/product-video.md#add-a-video). Start with **Upload**, check **Video preview**, and click **Apply to gallery and save product**.
4. Open the product in the same store view. Select the video thumbnail and start playback. Make sure the playback time advances.

## Manage videos across your store

Once the first clip plays, use the [Feature Guides](./features.md) to set up the features your store needs. Follow [Test Video Player Before Publishing](./verify-workflows.md) to check the result of each change.

## What shoppers can do

Shoppers can watch on desktop, tablet, or phone. The video source and store settings determine whether shoppers can change speed or quality, turn on captions, jump to chapters, search a transcript, or shop from the video. The [Storefront Video Player guide](./frontend/storefront-player.md) shows which controls to look for.

## Need help?

If the video is missing or will not play, start with [Troubleshooting](./help/troubleshooting.md). See the [FAQ](./help/faq.md) for questions about file types, captions, downloads, and shopping actions.
