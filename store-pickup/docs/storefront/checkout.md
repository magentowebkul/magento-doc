# Checkout & Order Details

Add the items to your cart and click **Proceed to Checkout**. Store Pickup appears when the shipping address and cart qualify for a pickup location.

<a class="doc-image-link" :href="$withBase('/images/checkout-cart.webp')">
  <img :src="$withBase('/images/checkout-cart@1x.webp')" alt="Luma cart with the Proceed to Checkout button" loading="lazy">
</a>

## Guest checkout

### 1. Enter and confirm the shipping address

Continue without signing in. Enter your email and shipping address. Search for the address on the map and select a result, or move the pin to the correct location. Confirm the pin again if you change the address.

<a class="doc-image-link" :href="$withBase('/images/guest-shipping-address.webp')">
  <img :src="$withBase('/images/guest-shipping-address@1x.webp')" alt="Guest shipping address form with address search and map pin" loading="lazy">
</a>

### 2. Select Store Pickup and choose a location

Select **Store Pickup** under **Shipping Methods**. In **Store Location**, find a store and click **Select Store**.

<a class="doc-image-link" :href="$withBase('/images/checkout-store-picker.webp')">
  <img :src="$withBase('/images/checkout-store-picker@1x.webp')" alt="Store Location popup with nearby stores and Select Store buttons" loading="lazy">
</a>

Confirm the selected store under **Pickup Location**. Use **Change Store** if needed, then click **Next**.

<a class="doc-image-link" :href="$withBase('/images/guest-pickup-location.webp')">
  <img :src="$withBase('/images/guest-pickup-location@1x.webp')" alt="Guest shipping step with a selected pickup location and the Next button" loading="lazy">
</a>

### 3. Review, pay, and place the order

Choose a payment method, check the billing address and pickup charge, then click **Place Order**.

<a class="doc-image-link" :href="$withBase('/images/guest-review-payment.webp')">
  <img :src="$withBase('/images/guest-review-payment@1x.webp')" alt="Guest payment step showing Store Pickup in the order summary" loading="lazy">
</a>

The confirmation page shows your order number. Use **Orders and Returns** for guest order lookup, and check your pickup email for collection details.

<a class="doc-image-link" :href="$withBase('/images/guest-order-confirmation.webp')">
  <img :src="$withBase('/images/guest-order-confirmation@1x.webp')" alt="Guest checkout order confirmation page" loading="lazy">
</a>

## Signed-in checkout

### 1. Select a saved address

Sign in and proceed to checkout. Choose the saved shipping address you want to use. Select **Ship Here** if the address is different from the one already selected. If you need to change the saved address itself, [edit it in the Address Book](#edit-a-saved-address).

<a class="doc-image-link" :href="$withBase('/images/customer-saved-address.webp')">
  <img :src="$withBase('/images/customer-saved-address@1x.webp')" alt="Signed-in checkout with two saved shipping addresses" loading="lazy">
</a>

Choose **New Address** to enter another shipping address at checkout. Set the map pin, complete the form, and click **Ship**.

<a class="doc-image-link" :href="$withBase('/images/customer-new-checkout-address.webp')">
  <img :src="$withBase('/images/customer-new-checkout-address@1x.webp')" alt="New shipping address form with a map and Ship button" loading="lazy">
</a>

### 2. Choose your pickup store

Select **Store Pickup** and choose a location in the **Store Location** list. Review **Pickup Location** on the shipping step and click **Next**.

<a class="doc-image-link" :href="$withBase('/images/customer-store-picker.webp')">
  <img :src="$withBase('/images/customer-store-picker@1x.webp')" alt="Signed-in checkout showing nearby pickup stores for the saved address" loading="lazy">
</a>

### 3. Review, pay, and place the order

Check the selected billing address and order summary, choose a payment method, and click **Place Order**.

<a class="doc-image-link" :href="$withBase('/images/customer-review-payment.webp')">
  <img :src="$withBase('/images/customer-review-payment@1x.webp')" alt="Signed-in payment step with the pickup charge and Place Order button" loading="lazy">
</a>

The confirmation page links to the order. You can also open it under **My Account → My Orders**. Bring the six-digit pickup code when collecting the order.

<a class="doc-image-link" :href="$withBase('/images/customer-order-confirmation.webp')">
  <img :src="$withBase('/images/customer-order-confirmation@1x.webp')" alt="Signed-in order confirmation page with the order link" loading="lazy">
</a>

## Edit a saved address

1. Go to **My Account → Address Book** and choose **Change Shipping Address** for the default shipping address, or **Edit** for another saved address.

<a class="doc-image-link" :href="$withBase('/images/customer-address-book.webp')">
  <img :src="$withBase('/images/customer-address-book@1x.webp')" alt="Address Book with the Change Shipping Address link" loading="lazy">
</a>

2. On **Edit Address**, use **Pin Location on Map** to find the new location. Select the address from the search results or move the pin. Review the street, city, region, and postcode before saving.

<a class="doc-image-link" :href="$withBase('/images/customer-edit-address.webp')">
  <img :src="$withBase('/images/customer-edit-address@1x.webp')" alt="Edit Address page with the Pin Location on Map section" loading="lazy">
</a>

<a class="doc-image-link" :href="$withBase('/images/customer-address-map-search.webp')">
  <img :src="$withBase('/images/customer-address-map-search@1x.webp')" alt="Edit Address map search with an address suggestion" loading="lazy">
</a>

3. Click **Save Address**, return to checkout, and select the updated address before choosing a pickup location.
