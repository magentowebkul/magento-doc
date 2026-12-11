# Checkout Payment Flow

After configuring the Telr Payment Gateway, customers can complete purchases on the storefront using Telr.

## 1. Add Product to Cart

Customers select product options (such as size, color, and quantity) and click **Add to Cart**.

![Product Page Add to Cart](/images/telr/07-telr-payment-gateway-product-page.webp)

## 2. Review Shopping Cart

Customers review cart items and click **Proceed to Checkout**.

![Shopping Cart Checkout](/images/telr/08-telr-payment-gateway-order-checkout.webp)

## 3. Shipping Details & Method

For physical products, customers enter their shipping address and select a shipping method. *(For Virtual or Downloadable products, Magento skips shipping and uses the billing address.)*

![Shipping Address Details](/images/telr/09-telr-payment-gateway-shipping-details.webp)

![Shipping Method Selection](/images/telr/10-telr-payment-gateway-shipping-method-details.webp)

## 4. Select Webkul Telr Payment

On the **Review & Payments** step, customers select **Webkul Telr Payment** and click **Continue Checkout**.

![Select Webkul Telr Payment on Checkout](/images/telr/11-telr-payment-gateway-payment-page.webp)

## 5. Order Confirmation & My Orders

Once payment is authorized/paid on Telr, Magento verifies the transaction via `order/check`, creates the invoice, and redirects to the order success page. Customers can view order status and invoices under **My Account > My Orders**.

![Customer Order View](/images/telr/12-telr-payment-gateway-order-customer-view-1-1200x994.webp)
