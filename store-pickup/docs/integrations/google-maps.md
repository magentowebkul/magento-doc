# Set Up Google Maps

OpenStreetMap is the default. Choose Google Maps if you already have Google Maps Platform access that supports the Places autocomplete used by this version. New Google Maps Platform customers cannot use the legacy JavaScript autocomplete service. Use OpenStreetMap if your account lacks access. [Google Places Autocomplete availability](https://developers.google.com/maps/documentation/javascript/reference/places-autocomplete-service)

## 1. Create or sign in to a Google Account

Open the [Google Account signup page](https://accounts.google.com/signup). Select an account type, enter your details, choose an email and password, and complete any verification Google requests. You can also sign in with your organization's existing account. [Google Account setup](https://support.google.com/accounts/answer/27441)

<a class="doc-image-link" :href="$withBase('/images/google-account.webp')">
  <img :src="$withBase('/images/google-account@1x.webp')" alt="Google Account signup form" loading="lazy">
</a>

## 2. Create a Cloud project

Open [Google Cloud Console](https://console.cloud.google.com/). Open the project picker, select **New Project**, and enter a project name. Choose the organization and folder if required, click **Create**, then select the new project.

<a class="doc-image-link" :href="$withBase('/images/google-cloud-project.webp')">
  <img :src="$withBase('/images/google-cloud-project@1x.webp')" alt="Google Cloud New Project form" loading="lazy">
</a>

## 3. Link billing

Open [Cloud Billing](https://console.cloud.google.com/billing). Create a self-serve billing account if your organization has not provided one. Follow the prompts to add or select a payments profile, then link the active billing account to the project. [Google Cloud Billing setup](https://cloud.google.com/billing/docs/how-to/manage-billing-account)

<a class="doc-image-link" :href="$withBase('/images/google-cloud-billing.webp')">
  <img :src="$withBase('/images/google-cloud-billing@1x.webp')" alt="Set Billing Account dialog in Google Cloud Console" loading="lazy">
</a>

## 4. Enable the APIs

Open **APIs & Services → Library**. Find and enable **Maps JavaScript API**, **Geocoding API**, and **Places API** for a project eligible for the legacy Places integration. Check the project selector before enabling each API. If you separately use Magento Inventory's Google distance provider, check that provider's API and project requirements. [Google Maps Platform setup](https://developers.google.com/maps/get-started/)

<a class="doc-image-link" :href="$withBase('/images/google-api-library.webp')">
  <img :src="$withBase('/images/google-api-library@1x.webp')" alt="Enable APIs and Services button in Google Cloud Console" loading="lazy">
</a>

## 5. Create and restrict the key

Under **APIs & Services → Credentials**, choose **Create Credentials → API key**. Edit the key, allow your storefront and Admin hostnames under website restrictions, and limit the key to the APIs it needs. Save and copy the key. [Google Maps JavaScript key setup](https://developers.google.com/maps/documentation/javascript/get-api-key)

<a class="doc-image-link" :href="$withBase('/images/google-create-key.webp')">
  <img :src="$withBase('/images/google-create-key@1x.webp')" alt="Create Credentials menu with the API key option" loading="lazy">
</a>

## 6. Save the key in Magento

Go to **Stores → Configuration → Sales → Shipping Methods → Store Pickup → Maps & Geocoding Settings**. Set **Map & Geocoding Provider** to **Google Maps**, enter the key in **Google Maps API Key**, and save. Confirm a map loads and address search works on both the store form and storefront.

<a class="doc-image-link" :href="$withBase('/images/maps-settings.webp')">
  <img :src="$withBase('/images/maps-settings@1x.webp')" alt="Magento map settings with the Google Maps API Key field" loading="lazy">
</a>

Console screenshots are adapted from [Google Codelabs](https://codelabs.developers.google.com/call-apis-from-a-google-cloud-project), the [Cloud Billing codelab](https://codelabs.developers.google.com/codelabs/cloud-codelab-credits), and the [Google Maps credentials codelab](https://codelabs.developers.google.com/instavibe-adk-multi-agents/instructions) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The screenshots show the relevant controls. The console can vary by project and permissions.
