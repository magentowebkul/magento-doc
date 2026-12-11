# GraphQL

Send the requests below to your Magento `/graphql` endpoint. Use a guest cart ID for guest checkout. For a signed-in checkout or customer order lookup, include the customer's bearer token.

## 1. Set the shipping address and pickup pin

After adding products to the cart, pass the confirmed map coordinates in `ShippingAddressInput.pickup_location`. This field sits alongside `address`. For a signed-in customer using a saved address with coordinates, Magento can use the saved pin.

```graphql
mutation SetPickupAddress($cartId: String!, $shipping: ShippingAddressInput!) {
  setShippingAddressesOnCart(
    input: { cart_id: $cartId, shipping_addresses: [$shipping] }
  ) {
    cart {
      id
    }
  }
}
```

Example variables for a guest checkout. Use the address and coordinates the customer confirmed.

```json
{
  "cartId": "YOUR_CART_ID",
  "shipping": {
    "address": {
      "firstname": "Example",
      "lastname": "Customer",
      "street": ["123 Broadway"],
      "city": "New York",
      "region": "NY",
      "postcode": "10001",
      "country_code": "US",
      "telephone": "2125550199",
      "save_in_address_book": false
    },
    "pickup_location": {
      "latitude": 40.7128,
      "longitude": -74.006
    }
  }
}
```

Latitude must be between −90 and 90. Longitude must be between −180 and 180.

## 2. Find nearby pickup stores

```graphql
query PickupOptions($cartId: String!) {
  cart(cart_id: $cartId) {
    shipping_addresses {
      pickup_store_id
      available_shipping_methods {
        carrier_code
        method_code
        stores {
          entity_id
          store_name
          distance
          is_open
          store_address {
            street
            city
            state
            postal_code
            country
          }
        }
      }
    }
  }
}
```

Read `stores` from the method with carrier code `wk_store_pickup`. Other shipping methods return an empty list. Use `is_open` to control which stores the shopper can select. Distance is in metres and can be null for a previously saved selection without a pin. Use `postal_code` to preserve letters and leading zeros.

## 3. Select a pickup store and place the order

Pass the selected store's `entity_id` as `pickup_store_id` in `ShippingMethodInput`. Use `wk_store_pickup` for both the carrier and method codes.

```graphql
mutation SelectPickupStore($cartId: String!, $storeId: Int!) {
  setShippingMethodsOnCart(
    input: {
      cart_id: $cartId
      shipping_methods: [{
        carrier_code: "wk_store_pickup"
        method_code: "wk_store_pickup"
        pickup_store_id: $storeId
      }]
    }
  ) {
    cart {
      shipping_addresses {
        pickup_store_id
        selected_shipping_method {
          carrier_code
          method_code
        }
      }
    }
  }
}
```

Check that `pickup_store_id` matches the selected store. Switching to delivery clears the selection. Changing the address can also clear it if the store is no longer eligible. Set the billing address, guest email when applicable, and payment method using Magento's checkout mutations, then call `placeOrder`. If Magento asks the shopper to choose an available pickup store, fetch the shipping options again and select another store.

## 4. Read pickup details for a customer order

Use the customer's bearer token and their order number. The `pickup_store` field is null for an order without pickup details.

```graphql
query CustomerPickupOrder($orderNumber: String!) {
  customer {
    orders(filter: { number: { eq: $orderNumber } }) {
      items {
        number
        pickup_store {
          entity_id
          store_name
          pickup_status
          scheduled_at
          pickup_deadline
          pickup_store_address
          contact {
            person_name
            phone
          }
        }
      }
    }
  }
}
```

Use `pickup_status` for the current state and `scheduled_at` and `pickup_deadline` for the schedule. The timestamp fields are UTC strings when available. The old `status` field is deprecated. The pickup code is provided through the customer's pickup details and email.

Existing integrations can still use `pickupStore`. It takes the internal Magento order entity ID as a string and requires the signed-in customer who owns the order.

```graphql
query PickupByOrderId($orderId: String!) {
  pickupStore(filter: { order_id: { eq: $orderId } }) {
    store_name
    pickup_status
    scheduled_at
    pickup_deadline
  }
}
```
