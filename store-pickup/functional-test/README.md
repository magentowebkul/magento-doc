# Documentation screenshots

Use Node 22. From this folder, run `npm ci` and `npm run install:browsers`.

Set `MAGENTO_BASE_URL`, `MAGENTO_ADMIN_PATH`, `MAGENTO_ADMIN_USER`, and `MAGENTO_ADMIN_PASS` for a local Magento Admin account with configuration access. Run `npm run capture` to capture the carrier settings. The capture opens the settings through the Admin menu and changes example values only in the open form. It never saves configuration.

Place the manual source images named in `scripts/screenshots.manifest.json` in `artifacts/`. Run `npm run process` then `npm run validate`. The PNG sources and saved Admin session are ignored by Git. The processed WebPs are included with the guide.
