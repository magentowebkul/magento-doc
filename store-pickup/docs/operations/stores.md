# Manage Stores

## 1. Open Manage Stores

In Magento Admin, go to **Store Pickup → Manage Stores**. Click **Add Store** to create a location. Open an existing location from the grid when you need to edit it.

<a class="doc-image-link" :href="$withBase('/images/manage-stores-grid.webp')">
  <img :src="$withBase('/images/manage-stores-grid@1x.webp')" alt="Manage Stores toolbar and Add Store button" loading="lazy">
</a>

## 2. Enter the store information

In **Store Info**, enter the **Store Name**. Use **Pickup Instructions** for directions the customer should see and **Internal Admin Notes** for staff. Turn on **Enabled** when the store is ready to offer pickup.

<a class="doc-image-link" :href="$withBase('/images/manage-stores-form.webp')">
  <img :src="$withBase('/images/manage-stores-form@1x.webp')" alt="New Store form with Store Name, Enabled, Pickup Instructions, and Internal Admin Notes" loading="lazy">
</a>

## 3. Set the store address

Open **Store Address**. Enter the country, state or region, city, street, and postcode. Search or place the pin on the map, then check that the latitude and longitude point to the pickup location.

<a class="doc-image-link" :href="$withBase('/images/manage-store-address.webp')">
  <img :src="$withBase('/images/manage-store-address@1x.webp')" alt="Populated Store Address fields with country, street, postcode and coordinates" loading="lazy">
</a>

## 4. Add the contact and manager

Open **Contact Info**. Enter the contact name, email, and phone number. Enter a **Manager Username** if the manager should sign in with a username other than the contact email. See [Store Managers](./store-managers.md) for the account setup.

<a class="doc-image-link" :href="$withBase('/images/store-manager-contact.webp')">
  <img :src="$withBase('/images/store-manager-contact@1x.webp')" alt="Contact Info tab showing the contact details and Manager Username" loading="lazy">
</a>

## 5. Set the hours and holidays

Open **Store Timing** and select the operating days and hours. In **Store Holidays**, choose any existing holidays for the location. See [Hours & Holidays](./hours-and-holidays.md) for the available timing modes and how to add a holiday.

<a class="doc-image-link" :href="$withBase('/images/manage-store-hours.webp')">
  <img :src="$withBase('/images/manage-store-hours@1x.webp')" alt="Store Timing tab with the Store Opens field and operating hours" loading="lazy">
</a>

<a class="doc-image-link" :href="$withBase('/images/manage-store-holidays.webp')">
  <img :src="$withBase('/images/manage-store-holidays@1x.webp')" alt="Store Holidays tab and Holidays List selector" loading="lazy">
</a>

## 6. Assign products

A pickup location needs enough assigned stock for every pickup item and quantity in the cart.

### Assign products from the store form

1. Open **Product Assignment** and click **Assign Products**.
2. Select the products this store can fulfill and click **Add Products**. The items appear in the store form.
3. Review the list before saving the store.

<a class="doc-image-link" :href="$withBase('/images/assign-products.webp')">
  <img :src="$withBase('/images/assign-products@1x.webp')" alt="Assign Products grid with populated product rows and the Add Products button" loading="lazy">
</a>

## 7. Save and check the store

Click **Save Store**. Return to **Manage Stores** and confirm that the location appears in the list with the intended **Enabled** status. Open it again if you need to check the address, hours, or assigned products.

<a class="doc-image-link" :href="$withBase('/images/manage-store-save.webp')">
  <img :src="$withBase('/images/manage-store-save@1x.webp')" alt="Save Store and Save and Continue Edit actions" loading="lazy">
</a>

<a class="doc-image-link" :href="$withBase('/images/manage-stores-saved-list.webp')">
  <img :src="$withBase('/images/manage-stores-saved-list@1x.webp')" alt="Manage Stores results with the example Broadway Pickup store marked enabled" loading="lazy">
</a>

Use **Enabled** to take a location out of service or **Temporary Emergency Closure** for a short closure.

## Assign stores from a product

1. Go to **Catalog → Products** and edit the product.
2. Expand **Assign Pickup Stores** and open the store selector.
3. Select the locations, click **Add Selected Stores**, and save the product.

<a class="doc-image-link" :href="$withBase('/images/assign-pickup-stores.webp')">
  <img :src="$withBase('/images/assign-pickup-stores@1x.webp')" alt="Assign Pickup Stores selector" loading="lazy">
</a>
