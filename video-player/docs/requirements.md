# Requirements

Use this checklist before installing **Magento 2 Video Player 5.1.0**. Check your Magento release, extension package, and Admin access first. Then prepare the services needed for the features you plan to use.

## Before you install

1. **Check your Magento and PHP versions.** Match your store's exact release and deployment type to the [Adobe Commerce system requirements](https://experienceleague.adobe.com/en/docs/commerce-operations/installation-guide/system-requirements). Use the extension package's `composer.json` to check the accepted Magento component versions before deployment.
2. **Confirm the module dependencies.** Video Player requires Magento Backend, Catalog Product Video, Checkout, Cookie, and Widget, plus **Webkul Base** (`webkul/module-base`). Install and enable Webkul Base before running Magento setup.
3. **Have the package and license details ready.** Confirm you can access the ZIP or your Composer repository, and have the Webkul purchase and license details available for activation.
4. **Check Admin access.** Under **System > Permissions > User Roles**, confirm that the people setting up the extension can access the configuration section and the workflows they need. Library uploads, captions, bulk imports, moderation, and reports have separate permissions. Widget management also requires Magento's widget permission.
5. **Prepare a staging store.** Use a product and a store view where you can check the extension before rollout. For an existing store, back up the database, code, and video media before upgrading.

## Plan for the features you will use

### Upload videos, captions, or ZIP archives

Confirm that PHP, the web server, and any upload proxy accept your expected file sizes. Check both the per-file limit and the total request limit for a bulk upload. In Admin, open **Video Player > Menu > Video Library > Add video** to see the file limit for library uploads, or **Video Player > Menu > Mass Upload Product Videos** to download the sample CSV.

### Play media from a CDN or another host

Use a public HTTPS URL for a direct-file video. Check that the host allows byte-range requests so shoppers can seek. Serve WebVTT caption files as `text/vtt` and, if hosted separately, permit requests from your storefront origin. Test playback and captions from the storefront domain.

### Prepare renditions or publish customer videos

Install FFmpeg where Magento's PHP process can run it. Confirm that Magento cron is running before enabling background rendition preparation or relying on queued assignments. The switches are under **Stores > Settings > Configuration > Webkul > Video Player**, in **Search and Performance** and **Gallery and Playback**. Review submissions under **Video Player > Menu > Customer Videos**.

### Retrieve YouTube video metadata

Have a Google Cloud API key with YouTube Data API v3 enabled. Enter it under **Stores > Settings > Configuration > Catalog > Catalog > Product Video > YouTube API Key**. See [YouTube API key configuration](./admin/configuration.md#youtube-api-key).

### Use a Hyvä storefront

Confirm that your package includes the integration for your theme version. Use the [Hyvä verification steps](./hyva/hyva-theme.md) to check product galleries, variants, and the placements you plan to use.

## Continue to installation

[Install the extension](./installation.md), then [register the license and enable Video Player](./activation.md) for the intended store view. On staging, play a video from a product gallery and try any optional workflow you enabled before rolling out.
