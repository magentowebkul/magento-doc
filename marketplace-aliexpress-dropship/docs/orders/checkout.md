# Check shipping at checkout

1. As a customer, select the exact size or color you want and add it to the cart. When the merchant enables cart updates, Magento checks the selected variant’s current supplier price and stock.

   <GuideScreenshot file="storefront-product" :width="1120" alt="Catalog product page for the imported EVA travel carrying case" steps="Imported product|Add the product to your cart" />

   Open the cart and check each line’s variant and quantity. In this order, a marketplace seller supplies the carrying case and the store supplies the packing strap.

   <GuideScreenshot file="mixed-cart" :width="1120" alt="Shopping cart containing the supplier carrying case and a store packing strap" steps="Supplier carrying case|Store packing strap" />

2. Enter the delivery address at checkout. Review the items, delivery option, and shipping charge for each group. A supplier-only cart can show **MP Express Delivery**. A mixed cart also shows the store delivery option for the items the store ships.

   For example, the packing strap can use a store rate while the imported carrying case uses supplier delivery. Check the amount and items in both groups.

   <GuideScreenshot file="checkout-mixed" :width="1120" alt="Two delivery groups in the same checkout" steps="First delivery group|Second delivery group" />

3. Review the total and place the Magento order. Keep the order number from the confirmation page. [See the customer’s order history and confirmation email](./confirmation.md). One Magento order can contain both supplier and store items.

If the address or quantity changes, review the delivery quote again. If delivery is unavailable, try another eligible variant or destination, or remove the affected item. The order team can use the saved shipping details to compare the supplier charge before paying.
