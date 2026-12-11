# Introduction

**Magento 2 Hetzner Object Storage** connects your Magento 2 online store with **Hetzner Object Storage** (cloud file storage hosted in Europe). Instead of storing thousands of product photos, banners, and digital downloads on your main website server, every file is saved safely inside a Hetzner cloud **bucket**—much like an online hard drive built specifically for fast websites.

---

## How It Works for Your Store

```mermaid
flowchart LR
    Admin[You Upload a Product Photo in Admin] --> Extension[Hetzner Storage Extension]
    Extension -->|Automatically Saves Copy| Bucket[(Hetzner Cloud Bucket)]
    Shopper[Shopper Visits Product Page] -->|Loads Image Directly| Bucket
    Bucket -->|Optional Extra Speed| Fastly[Fastly CDN]
    Fastly --> Shopper
```

1. **Work normally in Magento Admin:** Upload product photos, category banners, store logos, or downloadable PDFs just like you always do.
2. **Automatic cloud saving:** Behind the scenes, the extension sends those files straight to your Hetzner storage bucket.
3. **Shoppers load files from the cloud:** When a customer opens your storefront, photos and files load directly from Hetzner (or optionally through Fastly CDN), keeping your main store server light and responsive.

---

## Why Store Owners Love This Extension

* **Save Website Server Storage:** Product galleries, category banners, and downloadable products no longer fill up your web server disk space.
* **Pick Your Nearest European Datacenter:** Choose between **Falkenstein, Germany (`fsn1`)**, **Nuremberg, Germany (`nbg1`)**, or **Helsinki, Finland (`hel1`)**, or enter a custom storage web address.
* **Covers All Store Images & Downloads:** Works automatically with product galleries, thumbnail sizes, category images, downloadable products, customer order file uploads, page editor images, store logos, color/pattern swatches, and CAPTCHA images.
* **Easy Bulk Upload for Existing Products:** Already have products in your store? Select them in **Catalog > Products** and click **Actions > Media To Hetzner Object Storage** to send their photos to the cloud in the background.
* **Optional Design Asset Storage & Browser Caching:** Move theme design files (layout stylesheets, scripts, fonts) to a second bucket and adjust how long shoppers' browsers remember each file type (`js`, `css`, `html`, `woff2`, `png`, `gif`, `jpg`, `jpeg`, `webp`, `other`).
* **Optional Fastly CDN Setup:** Connect a **Fastly** account right inside Magento Admin if you want worldwide caching in front of your cloud buckets.
* **Ready Out of the Box:** Everything required to connect Magento to Hetzner is already built into the extension—no extra third-party AWS packages needed.

::: tip One Central Setup for Your Store
All Hetzner Object Storage settings are set once at the main store level (**Default Config**), so you never need to enter keys twice across multiple store views.
:::
