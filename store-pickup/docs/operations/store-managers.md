# Store Managers

When a pickup store is saved with valid contact details, Store Pickup can provision a Magento Admin account for its manager. The username defaults to the store contact email unless you set **Manager Username**.

1. Enter the manager's email address and, optionally, a unique username in **Contact Info** on the pickup store form.
2. Save the store. The welcome email gives the manager a password setup link.
3. Have the manager sign in to Magento Admin and open **Pickup Stores Orders**. The module scopes the manager's order list and pickup actions to their assigned store.

<a class="doc-image-link" :href="$withBase('/images/store-manager-contact.webp')">
  <img :src="$withBase('/images/store-manager-contact@1x.webp')" alt="Store Contact Info fields, including the manager username and email address" loading="lazy">
</a>

Store managers can use Magento Admin's password recovery and profile controls. Keep general configuration and store management with administrators who have those permissions.
