# Seller import settings

Sign in to the storefront as an approved marketplace seller. Use the AliExpress buyer account you intend to use for supplier purchases on this website.

## Connect your buyer account

1. In your seller account, expand **AliExpress Dropship** and open **AliExpress Import Settings**. Under **AliExpress Buyer Account**, click **Connect Buyer Account**.

   <GuideScreenshot file="buyer-disconnected" :width="1120" alt="Disconnected seller account with the Connect Buyer Account button" steps="Connect Buyer Account" />

2. Sign in on AliExpress, review the authorization request, and approve it. Return to Magento in the same browser session.
3. Reopen **AliExpress Import Settings**. Look for **Connected**, verify the buyer account shown, and check the access token expiry.

   <GuideScreenshot file="buyer-connected" :width="1120" alt="Connected account card showing the reconnect and disconnect actions" steps="Connected buyer account" />

Choose **Reconnect** if authorization expires. Choose **Disconnect** to remove the buyer connection. You need an active connection to fetch listings and work with supplier orders.

## Set your import defaults

On the same **AliExpress Import Settings** page, scroll to **Catalog & Pricing**.

1. Under **Catalog & Pricing**, choose the default product status, attribute set, tax class, and category. Choose **Disabled** if you want to inspect new products before they appear in the storefront. Enter your target **Profit Margin (%)**.

   <GuideScreenshot file="seller-defaults" :width="1120" alt="Catalog and pricing defaults in the seller account" steps="Seller margin" />

   For example, a supplier cost of 12 in the store currency and a 25% margin gives a suggested selling price of 16. The calculation is 12 ÷ (1 − 0.25). You can review the selling price for each variant before submitting the import.

2. Under **Inventory & Sync**, set **Default Quantity Cap** if you want to limit how much supplier stock you offer. A cap of 10 with 6 units available gives 6 units. Set **Default Product Weight** for listings that arrive without a usable package weight. Turn on **Product Syncing** if your administrator has enabled scheduled stock and price checks.

   <GuideScreenshot file="inventory-settings" :width="1120" alt="Inventory and sync controls including quantity cap, fallback weight and review preferences" steps="Default quantity" />

3. Choose the SEO and review import preferences you need. Click **Save Settings**, then reopen this page and check the values. Imported reviews, when supplied, enter Magento’s moderation workflow.
