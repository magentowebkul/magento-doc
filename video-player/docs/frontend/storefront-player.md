# Storefront Video Player

Open a product page and select a video thumbnail in the media gallery. If playback is paused, tap or click **Play**. Use the gallery thumbnails or **Previous** and **Next** to switch between images and videos. A featured video can appear first, depending on the store's gallery settings.

<figure class="guide-figure">
  <a :href="$withBase('/images/current-storefront-desktop.webp')" target="_blank" rel="noopener">
    <img :src="$withBase('/images/current-storefront-desktop.webp')" alt="Linea Espresso product page with a video selected in the desktop product gallery" loading="lazy">
  </a>
  <figcaption>Desktop viewport · Open Playback settings from the product gallery.</figcaption>
</figure>

## Watch on desktop, tablet or phone

- **Desktop and laptop:** Move the pointer over the player to reveal controls. Use the timeline to move to a different point, and hover over it to see preview frames when available. Use **Tab** to move through controls and **Enter** or **Space** to activate the focused button.
- **Tablet:** Tap the video to reveal controls. Tap **Playback settings** to change options and **Fullscreen** to enlarge the video when supported by the browser.
- **Phone:** Select a video from the gallery, then tap to show the compact toolbar. Open settings, chapters or the transcript from their menus. Swipe or use the gallery arrows where shown to reach other media.

<div class="guide-figure-grid">
<figure class="guide-figure">
  <a :href="$withBase('/images/current-storefront-tablet.webp')" target="_blank" rel="noopener">
    <img :src="$withBase('/images/current-storefront-tablet.webp')" alt="Tablet product gallery with a video selected and playback controls visible" loading="lazy">
  </a>
  <figcaption>Tablet viewport emulation (768 CSS pixels wide) · Select a video from the thumbnails.</figcaption>
</figure>
<figure class="guide-figure">
  <a :href="$withBase('/images/current-storefront-phone.webp')" target="_blank" rel="noopener">
    <img :src="$withBase('/images/current-storefront-phone.webp')" alt="Phone playback settings with speed, quality, sleep timer, repeat and picture-in-picture" loading="lazy">
  </a>
  <figcaption>Phone viewport emulation (390 CSS pixels wide) · Open Playback settings in the compact player.</figcaption>
</figure>
</div>

## Playback controls

| Control | How to use it |
| --- | --- |
| **Play / Pause / Replay** | Select the center or toolbar button. Some stores start videos automatically, subject to browser autoplay rules. |
| **Previous / Next**, **Previous gallery item / Next gallery item** | Move between media items when the gallery has several images or videos. |
| **Back [seconds] / Forward [seconds]** | Jump by the interval selected by the store. These controls appear on supported players when enabled. |
| **Seek video** | Select a point or drag the playhead. With precise seeking, drag up from the timeline and move left or right for smaller changes, then release. |
| **Switch elapsed or remaining time** | Select the time display to switch between elapsed and remaining time on Glassmorphism. |
| **Mute / Unmute / Volume** | Toggle sound or adjust the volume where the browser provides a slider. Use the device's volume buttons as needed. |
| **Playback speed** | Open **Playback settings > Playback speed** and choose an available speed. **Normal** is 1×. |
| **Quality** | Open **Playback settings > Quality** when shown. **Automatic** lets the player choose a suitable stream. **Original** uses the uploaded file. Individual resolutions appear when the video has selectable renditions. |
| **Sleep timer** | In **Playback settings**, choose **Off**, **5 min**, **10 min**, **15 min**, **30 min**, **60 min**, or **End of video**. The last option turns off **Repeat**. Changing videos resets the timer. |
| **Repeat** | Use the repeat option when present to play the video again when it ends. Stores can also enable looping by default. |
| **Expanded view** | Make the player wider within the page when available. Select it again to return. |
| **Fullscreen** | Expand the player. Use the fullscreen control again or **Esc** where supported to return. |
| **Picture in picture / AirPlay** | Use these controls when offered by the player, browser and device. |
| **Video information** | Open the video's title and description when provided. |
| **Download video** | Save the file when the store and the individual video both allow downloads. |
| **Resume** | If enabled, return to an unfinished video in the same browser tab to pick up from your earlier position. |

Uploaded MP4 or WebM and compatible direct-file links can use the configurable player. Provider links use the provider’s embedded player. For YouTube, Vimeo, Google Drive, Instagram, TikTok, Facebook and Dailymotion, look for controls in the embed and check the provider’s playback or sign-in requirements. Category and CMS galleries open a separate player. The in-video cart action appears on eligible product pages.

## Shortcuts on the Glass player

- **Mouse:** Double-click the video to toggle fullscreen. Scrub along the timeline to preview available frames.
- **Touch:** Double-tap near the left or right edge to skip. Hold during playback for temporary 2× speed when the store offers it. Release to restore your previous speed.

### Keyboard controls

Focus the player first. A shortcut is available when the matching control is enabled.

| Keys | Action |
| --- | --- |
| **K**, **M**, **C** | Play or pause, mute or unmute, toggle captions |
| **F**, **T**, **I** | Fullscreen, expanded view, picture-in-picture |
| **J** or **←**, **L** or **→** | Skip back or forward |
| **↑** or **↓** | Raise or lower the volume |
| **0–9**, **Home**, **End** | Seek by percentage, jump to the start or end |
| **<** or **>** | Change speed |
| **,** or **.** | Step through frames while paused |
| **Shift+P** or **Shift+N** | Switch gallery items when gallery arrows are enabled |


## Captions, chapters and transcripts

- **Captions:** Select **CC** to toggle captions. On Glassmorphism, open **Playback settings > Caption settings** to choose a **Language** or **Off**. Under **Caption size**, choose **Small**, **Normal**, or **Large**. Under **Background**, choose **Normal**, **Solid**, or **Transparent**. A video needs a readable caption track for these choices to appear.
- **Chapters:** Select a marker on the timeline or open **Video chapters** or **Chapters**, depending on the player layout, and choose a title. Use **Search chapters** when shown. Some stores also show navigation below the player.
- **Transcript:** Open the transcript, search for a word or phrase, then select a result to jump to that moment. The transcript uses the text supplied with the video.

<figure class="guide-figure">
  <a :href="$withBase('/images/current-storefront-caption-settings.webp')" target="_blank" rel="noopener">
    <img :src="$withBase('/images/current-storefront-caption-settings.webp')" alt="Open Caption settings menu with Language, Caption size and Background choices" loading="lazy">
  </a>
  <figcaption>Caption settings on a video with a readable track.</figcaption>
</figure>

## Other ways to watch and interact

- [**Mini preview**](../admin/mini-video.md): Some products show a small muted **Product video preview**. Use **Play**, **Pause**, **Mute**, **Unmute**, or **Close**. **Shop this product**, when shown, is the shopping action for the preview.
- [**Related videos**](../admin/related-videos.md): Under **More product videos**, choose another clip for the same product.
- **Category and CMS galleries:** Use **Open [video title] in fullscreen** to open a video, then **Close video** to return to the gallery. Use **Previous videos** or **Next videos** if the row has more cards. Some video cards preview silently when you hover with a pointer and reduced motion is off. Product cards can also preview when the store enables that option.
- [**Shop from a video**](../admin/in-video-shopping.md): Select **Add to Cart** or the store’s custom shopping label during the part of the video where it appears. Check the cart or follow the product prompts if a selection is required. You can also use the regular product-page button.

## Submit a video for review

1. Sign in with your customer account and open the product page.
2. Expand **Submit a video**. Enter a **Video title** and select an MP4 or WebM under **Video file**. Check the maximum file size shown on the form.
3. Select the checkbox that gives the store permission to publish the video. Click **Send for review**.
4. Check for the confirmation or follow the error shown. The store reviews the clip before it can appear in the product gallery.
