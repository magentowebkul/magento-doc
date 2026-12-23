# Captions and Searchable Transcripts

Add timed text for shoppers who watch without sound or want to search for a moment in a video. Prepare a UTF-8 WebVTT file with a `WEBVTT` header, timestamps, and readable text.

1. For shared language tracks, open **Video Player > Menu > Video Library**, select an uploaded video, and expand **Captions for [video title]**. Pick **Caption language**, select the **Caption file** (up to 1 MB), then click **Add captions** or **Replace captions**. [Manage shared captions](./video-library.md#add-captions-and-a-transcript).
2. For product-level timed text, open **Catalog > Products > Images And Videos** on the product and use **Captions and Transcript**. The **Import WebVTT captions** control accepts a UTF-8 file up to 60 KB. [Edit product video details](./product-video.md#add-chapters-captions-or-downloads).
3. Open **Stores > Settings > Configuration > Webkul > Video Player**. Under **Gallery and Playback**, turn on **Enable Subtitles and Captions (New)**. Enable **Enable Searchable Transcript (New)** if shoppers should be able to search the text. Click **Save Config**.
4. Open the assigned product in the affected store view. Start the video and check **CC** and, on supported designs, **Playback settings > Caption settings**. Check the language, size, and background choices. Open **Transcript** under the player. Enter a phrase in **Find words in the transcript** and select a timestamped result. Playback should jump to that time.


<figure class="guide-figure">
  <a :href="$withBase('/images/current-storefront-transcript-search.webp')" target="_blank" rel="noopener">
    <img :src="$withBase('/images/current-storefront-transcript-search.webp')" alt="Transcript search for first drops with one result at 2:31" loading="lazy">
  </a>
  <figcaption>Select a timestamped search result to seek to that moment.</figcaption>
</figure>

For a short clip that shows an espresso pour, this file lets you test both captions and transcript search.

```vtt
WEBVTT

00:00:01.000 --> 00:00:04.000
Place the cup under the spout.

00:00:05.000 --> 00:00:09.000
Start the espresso pour.
```

If a language or transcript is missing, check the file's cue timestamps, the video assignment, and the store scope. Check that the track loads. Separately hosted tracks may require cross-origin access and should use the `text/vtt` content type.

<figure class="guide-figure">
  <a :href="$withBase('/images/current-storefront-caption-settings.webp')" target="_blank" rel="noopener">
    <img :src="$withBase('/images/current-storefront-caption-settings.webp')" alt="Caption settings with language, caption size and background choices" loading="lazy">
  </a>
  <figcaption>Open Caption settings in the Glassmorphism player when the video has a readable track.</figcaption>
</figure>

<figure class="guide-figure">
  <a :href="$withBase('/images/current-admin-library-transcript.webp')" target="_blank" rel="noopener">
    <img :src="$withBase('/images/current-admin-library-transcript.webp')" alt="Video Library preview with Search transcript and timestamped French caption results" loading="lazy">
  </a>
  <figcaption>Check Search transcript in the Admin preview before verifying the same clip on the storefront.</figcaption>
</figure>
