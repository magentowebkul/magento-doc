# How Shoppers See Your Store

Once **Hetzner Object Storage** is configured and your store's web addresses point to your cloud bucket (or Fastly CDN), customers see crisp product photos and fast page loads directly from cloud storage—taking storage load off your main website server.

---

## What Happens When a Shopper Visits Your Store

1. **You upload once in Admin:** Add or edit a product photo (such as on the **Camera** product below) and click **Save**.
2. **Automatic display sizing:** When shoppers browse categories or open the product page, Magento prepares any needed thumbnail and zoom sizes and saves them to your bucket automatically.
3. **Direct cloud download:** Customers' browsers pull product images straight from your Hetzner bucket (or Fastly edge servers), keeping your main store server dedicated to search, cart, and checkout.

![Storefront Camera product page rendering image directly from object storage bucket](/images/storefront_camera_page.webp)

---

## Easy Ways to Verify It's Working

1. **Right-click any product photo on your storefront** and click **Copy Image Address** (or **Open Image in New Tab**):
   * You will see your Hetzner bucket web address (for example `https://magento-media.fsn1.your-objectstorage.com/catalog/product/...`) or your Fastly CDN address in the browser address bar instead of your regular server path.
2. **Check fast page loading across catalog pages:** Browse between category and product pages to confirm product galleries, color swatches, and category banners appear immediately without filling your main web server's disk storage.
