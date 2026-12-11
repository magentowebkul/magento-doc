# Frequently Asked Questions

---

### Q1: Does using Hetzner Object Storage change how my team adds products?
**No.** Your catalog team uploads product photos, category banners, swatches, and downloadable files in Magento Admin the exact same way as before—the extension sends files to Hetzner automatically behind the scenes.

---

### Q2: Do I need to buy or install extra AWS plugins?
**No.** Everything needed to connect Magento 2 to Hetzner Object Storage is already built directly into this extension.

---

### Q3: Which Hetzner server locations can I pick?
You can choose any of Hetzner's three European Object Storage locations directly in **Region**:
* **Falkenstein, Germany (`fsn1`)**
* **Nuremberg, Germany (`nbg1`)**
* **Helsinki, Finland (`hel1`)**

If your hosting team connects through a custom storage proxy or S3-compatible endpoint, you can also enter a **Custom S3 Endpoint (Optional)**.

---

### Q4: Should I change "Use Path-Style Endpoint" from No to Yes?
For live **Hetzner Object Storage** buckets, keep it set to **No**. Only set it to **Yes** if your storage provider requires placing the bucket name inside the URL path instead of the subdomain.

---

### Q5: What does "Re-Synchronize Media Storage Without Uploading Media To Bucket" do?
Leave this set to **No** for everyday store use. Only turn it to **Yes** if your server team **already copied all your media files** straight into your Hetzner bucket outside of Magento and wants Magento to switch to cloud storage without re-uploading everything.

---

### Q6: Can I keep product media and theme design files in two separate buckets?
**Yes.** Enter your media bucket (for product images, category banners, and downloads) under **General Settings > Bucket Name**, and optionally set up a second bucket under **Static View Files Settings** for theme stylesheets and scripts.

---

### Q7: Do I have to use Fastly CDN?
**No.** **Fastly Configurations** is completely optional. Storefronts work seamlessly loading files straight from your Hetzner bucket, and you can connect Fastly anytime later if you want global CDN caching.
