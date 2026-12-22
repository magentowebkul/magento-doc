# Activation

## Check installation and register the license

Confirm Magento has registered the module.

```bash
php bin/magento module:status Webkul_VideoPlayer
```

If Magento lists it as disabled, enable it and run setup through your deployment process. Use the Webkul Base license registration screen in Admin to register Video Player with your purchase details.

## Enable the storefront player

1. Go to **Stores > Settings > Configuration > Webkul > Video Player**.
2. Select the scope you want to change. Under **Video Player Configuration**, set **Enable Video Player** to **Yes**.
3. Click **Save Config**. Refresh the affected cache types under **System > Tools > Cache Management** if Magento marks them invalid.
## Confirm playback in the storefront

1. Open a product with an assigned video in the store view you configured.
2. Select the video thumbnail and press **Play**. Confirm that the picture moves and the playback time advances.

If the video thumbnail is missing, follow the [checks for a missing product video](./help/troubleshooting.md).

For the default scope, you can enable it from the command line.

```bash
php bin/magento config:set videoplayer/general_settings/active 1
php bin/magento cache:clean config full_page
```

Continue to [Module Configuration](./admin/configuration.md) for playback, layout, captions and reporting settings.
