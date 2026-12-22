# Autoplay, Loop and Resume

Decide how product videos start, repeat, and remember progress. Test with a direct-file video long enough to stop partway through.

## Choose how videos start and repeat

1. Open **Stores > Settings > Configuration > Webkul > Video Player** and select **Scope**.
2. Under **Video Player Configuration**, set **Autoplay Videos** and **Loop Video**. Enable autoplay to attempt playback when the video opens. Enable looping for clips you want to repeat at the end.
3. Click **Save Config**.

## Let shoppers continue in the same tab

1. Under **Video Player Appearance**, enable **Remember playback in this tab (New)**.
2. To also put unfinished videos first under **More product videos**, turn on [Related Product Videos](./related-videos.md). Then enable **Prioritize Unfinished Videos When Resume Is Enabled (New)** under **Gallery and Playback**.
3. Click **Save Config**.
<figure class="guide-figure guide-figure--detail">
  <a :href="$withBase('/images/current-admin-feature-shopping.webp')" target="_blank" rel="noopener" aria-label="Open full configuration screenshot">
    <img :src="$withBase('/images/current-admin-resume-setting.webp')" alt="Remember playback in this tab field beside Live Preview" loading="lazy">
  </a>
  <figcaption>Turn on Remember playback in this tab to keep a position during the shopper’s tab session.</figcaption>
</figure>

## Check playback

- To check resume, stop between the first and last five seconds of the video. Leave the page and reopen it in the same tab. The video should resume near the point you stopped.
- To check looping, play to the end. The clip should start again when looping is on.

Browsers can require a click before autoplay or restrict sound. Progress depends on the current tab's storage and does not follow the shopper to another device. To use an automatic muted preview beside the gallery, keep **Autoplay Videos** set to **No** and follow [Product Video Preview](./mini-video.md).
