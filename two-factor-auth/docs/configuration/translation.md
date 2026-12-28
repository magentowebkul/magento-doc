# Storefront language and translations

Set the storefront language under **Stores > Configuration > General > General > Locale Options**. Select the store view, clear the inheritance checkbox if needed, choose **Locale** and select **Save Config**.

<img :src="$withBase('/images/image-5.png')" alt="Magento Admin Locale Options showing the Locale field and Save Config button">

## Translate module phrases

The package includes an English dictionary at `i18n/en_US.csv` in the module directory. To translate a storefront theme, put a CSV dictionary in the theme's `i18n` directory, for example `app/design/frontend/Vendor/theme/i18n/fr_FR.csv`.

Use the exact phrase from the template or JavaScript in the first column and the translation in the second. Keep placeholders such as `%1` in the translation.

```csv
"Two-step authentication","Authentification en deux étapes"
"Enter The Auth Code","Saisissez le code de vérification"
"Remember browser (%1 days)","Mémoriser ce navigateur pendant %1 jours"
"Forget browser","Oublier le navigateur"
```

Include the target locale in the store's normal static-content deployment. Refresh the translation cache and verify the labels in that store view.
