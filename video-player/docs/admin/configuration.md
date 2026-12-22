# Module Configuration

Your Admin role needs access to the Video Player configuration section. You can also reach it from **Video Player > Menu > Configurations**.

1. In Magento Admin, go to **Stores > Settings > Configuration > Webkul > Video Player**.
2. Use **Scope** to choose where your changes apply. **Default Config** sets the fallback for the installation. Select a website or store view for a narrower change. To edit an inherited field there, clear **Use Default** or **Use Website**, as shown next to the field.
3. Under **Video Player Configuration**, set **Enable Video Player** to **Yes** and click **Save Config**. The module is disabled on fresh installations. Its other settings become available when you enable it.
4. Choose your settings below, click **Save Config**, then open a product with an assigned video in the affected store view.

<figure class="guide-figure">
  <a :href="$withBase('/images/current-admin-configuration.webp')" target="_blank" rel="noopener">
    <img :src="$withBase('/images/current-admin-configuration.webp')" alt="Magento Video Player configuration with store scope, enable toggle and live preview" loading="lazy">
  </a>
  <figcaption>Choose the store scope, then review the player preview before saving.</figcaption>
</figure>

## Video Player Configuration

| Setting | What it does | Setup guide |
| --- | --- | --- |
| **Enable Video Player** | Turns on the extension for the selected scope. | [Activation](../activation.md) |
| **Autoplay Videos** | Starts the product video automatically where the browser allows it. Browsers may require muted playback. Turn this off to use the mini preview. | [Autoplay, Loop and Resume](./playback-and-resume.md) |
| **Loop Video** | Starts the video again when it ends. | [Autoplay, Loop and Resume](./playback-and-resume.md) |

## Video Player Appearance

Use **Live Preview** to try your settings on a sample video before saving. Click **Save Config** to apply them to the storefront.

| Setting | What it does | Setup guide |
| --- | --- | --- |
| **Player Design (New)** | Choose **Default**, **Floating dock**, **Studio bar**, or **Glassmorphism**. Their built-in accent colors are white, sky blue, amber, and mint, respectively. | [Player Design and Controls](./player-appearance.md) |
| **Primary Color** | Sets the accent color. Choose white to use the design's built-in accent. | [Player Design and Controls](./player-appearance.md) |
| **Text/Icon Color (New)** | Sets the color of the labels and icons. | [Player Design and Controls](./player-appearance.md) |
| **Control Background Color (New)** | Sets the background behind the controls. Choose a color that makes labels and icons easy to read. | [Player Design and Controls](./player-appearance.md) |
| **Glass Background Opacity (New)** | With **Glassmorphism**, choose **58%**, **70%**, **85%**, or **100%** for the toolbar and menus. Lower values show more of the video through the background. | [Player Design and Controls](./player-appearance.md) |
| **Player Options** | Select **Large play button**, **Mute**, **Volume**, **Fullscreen**, **Download**, and **Chapters** as needed. Download also requires permission on the individual direct-file video. Chapters need timestamps and titles on the video. Available controls depend on the video source. | [Player Design and Controls](./player-appearance.md) |
| **Show Skip Back and Forward Buttons (New)** | Shows time-jump controls on supported players. A direction may disappear near the start or end of the video. | [Player Design and Controls](./player-appearance.md) |
| **Skip interval (New)** | When the skip buttons are enabled, choose **5**, **10**, **15**, or **30 seconds** per jump. | [Player Design and Controls](./player-appearance.md) |
| **Enhanced Playback Controls (New)** | Enables enhanced controls on supported videos, including playback settings and keyboard controls. | [Player Design and Controls](./player-appearance.md) |
| **Use the configurable gallery player (New)** | Enables the player that uses the selected design and the gallery playback features below. | [Player Design and Controls](./player-appearance.md) |
| **Show Gallery Arrows on Video (New)** | With **Glassmorphism**, adds previous and next controls over the video when the gallery has multiple items. | [Gallery Layout and Featured Video](./gallery-layout.md) |
| **Remember playback in this tab (New)** | Lets shoppers resume from where they left off in the same browser tab. | [Autoplay, Loop and Resume](./playback-and-resume.md) |
| **Show Add to Cart in Videos (New)** | Allows in-video shopping actions in the selected scope. Set timing and individual exceptions in **Video Player > Menu > Video Library**. The regular product-page **Add to Cart** button keeps its normal behavior. | [In-Video Shopping](./in-video-shopping.md) |
| **Preview frames while seeking (New)** | Shows a thumbnail preview as shoppers move along the timeline when preview frames are available. | [Timeline Preview Frames](./seek-previews.md) |

## Gallery and Playback

| Setting | What it does | Setup guide |
| --- | --- | --- |
| **Gallery Layout (New)** | Choose **Thumbnails** for a media strip, **Slider** to browse one item at a time, **Grid** to scan several items, or **Lightbox** to open media in an overlay. | [Gallery Layout and Featured Video](./gallery-layout.md) |
| **Allow Featured Video (New)** | Enables the featured gallery layout for eligible direct video with **Glassmorphism** and **Thumbnails**. | [Gallery Layout and Featured Video](./gallery-layout.md) |
| **Show Product Video Preview (New)** | Shows a small, dismissible, muted preview for products with a direct-file video. Set **Autoplay Videos** to **No** first. | [Product Video Preview (Mini Player)](./mini-video.md) |
| **Show Preview Video Only in the Mini Player (New)** | Keeps the preview video in the mini player and hides that video from the main gallery. Other media stays in the gallery. | [Product Video Preview (Mini Player)](./mini-video.md) |
| **Allow Videos on Category Pages (New)** | Allows category videos. Open **Catalog > Categories**, select a category, then enable and select its videos under **Product Videos**. | [Category Videos](./category-videos.md) |
| **Play Video on Product Card Hover (New)** | Silently previews the first available MP4 or WebM when a shopper hovers over a product card. | [Product Card Hover Preview](./product-card-preview.md) |
| **Playback Speeds (New)** | Select at least one speed from **0.5×**, **1×**, **1.25×**, **1.5×**, **2×**, and **3×**. | [Player Design and Controls](./player-appearance.md) |
| **Enable Subtitles and Captions (New)** | Lets shoppers turn on captions when the video has a caption track. Add a WebVTT (`.vtt`) file to the video in **Video Library**. | [Captions and Searchable Transcripts](./captions-and-transcripts.md) |
| **Show Navigation Below Player (New)** | Shows chapter navigation below the supported player when the video has chapters. | [Chapters and Chapter Layout Experiment](./chapters.md) |
| **Enable Searchable Transcript (New)** | Lets shoppers search the video's caption text and jump to matching moments. Add a WebVTT track with text and timestamps first. | [Captions and Searchable Transcripts](./captions-and-transcripts.md) |
| **Suggest Other Videos for This Product (New)** | Shows other available videos for the same product. | [Related Product Videos](./related-videos.md) |
| **Prioritize Unfinished Videos When Resume Is Enabled (New)** | Gives unfinished videos priority when **Remember playback in this tab (New)** is enabled. | [Autoplay, Loop and Resume](./playback-and-resume.md) |
| **Customer Video Submissions (New)** | Lets signed-in customers submit clips. Review them in **Video Player > Menu > Customer Videos**. Publishing requires FFmpeg. | [Customer Videos](./customer-videos.md) |
| **Chapter Navigation Experiment (New)** | Choose **Off**, **A · Visible panel**, or **B · Menu only** to compare store views or time periods. Use **Glassmorphism** and enable analytics to review results in **Video Performance**. | [Chapters and Chapter Layout Experiment](./chapters.md) |

## Search and Performance

| Setting | What it does | Setup guide |
| --- | --- | --- |
| **Publish VideoObject Schema (New)** | Adds video structured data to eligible product pages so search engines can understand the video. | [Video Search Metadata](./video-discovery-and-loading.md) |
| **Lazy Load Video Media (New)** | Defers loading video media until it is needed. | [Lazy Load Video Media](./lazy-video-loading.md) |
| **Collect Video Analytics (New)** | Enables playback reporting in **Video Player > Menu > Video Performance**. | [Video Performance](./video-performance.md) |
| **Prepare video renditions in the background (New)** | Queues eligible videos for processing so multiple qualities can become available. Background processing requires Magento cron and FFmpeg. | [Video Quality and Renditions](./video-renditions.md) |

## Product Information

Expand **Product Information** to check the installed module version, open support links, or [restore Luma defaults](./player-appearance.md#restore-luma-defaults). If **Video Player > Support > Version** is available for your role, it also opens this configuration page.

## Continue setup

Browse all [feature guides](../features.md) by setup task.

- [Add or reuse videos in Video Library](./video-library.md).
- [Place videos on categories and CMS pages](./placements.md).
- [Import videos in bulk](./mass-upload.md).
- [Review customer videos and read playback reports](./moderation-and-reports.md).

## Check the storefront

Open a product with an assigned video in the store view you changed. Select the video thumbnail and start playback.

- In **Playback settings**, check speed and any available quality choices.
- If you enabled the mini preview, check that it starts muted and that **Close** dismisses it.
- If you enabled captions or chapters, choose a video that has a caption track or chapter markers.

See the [storefront controls guide](../frontend/storefront-player.md) for desktop, tablet, and phone checks.

## YouTube API key

To use Magento's YouTube integration, go to **Stores > Settings > Configuration > Catalog > Catalog > Product Video**. Enter the **YouTube API Key** from a Google Cloud project with **YouTube Data API v3** enabled and click **Save Config**.

## Command-line configuration

If you manage Magento configuration from the command line, these examples update the default scope.

```bash
php bin/magento config:set videoplayer/general_settings/active 1
php bin/magento config:set videoplayer/general_settings/video_productplay 0
php bin/magento config:set videoplayer/general_settings/video_loop 1
php bin/magento config:set videoplayer/player_settings/design glass
php bin/magento config:set videoplayer/player_settings/options "play-large,mute,volume,fullscreen,chapters"
```

If Magento marks the configuration or full-page cache invalid, refresh it in **System > Tools > Cache Management**. From the command line, use `php bin/magento cache:clean config full_page`.
