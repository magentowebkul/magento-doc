# Introduction

**Magento 2 Image Background Removal** helps store owners and catalog teams remove cluttered backgrounds or swap in clean studio scenes directly inside Magento Admin—without exporting photos to external photo-editing software.

---

## How It Works for Your Store

```mermaid
flowchart LR
    Admin[Open an Image in Magento Admin] --> Mode{Processing Mode}
    Mode -->|Client Side Processing| Browser[AI Runs Directly in Your Browser]
    Mode -->|External Service| Server[Connected External AI Server]
    Browser -->|Clean Cutout or New Background| Save[Preview, Confirm & Save]
    Server -->|Clean Cutout or New Background| Save
    Save --> Storefront[Live Storefront Images]
```

1. **Choose how images are processed:** Run background editing right inside your web browser (**Client Side Processing**, no extra server needed) or connect an **External Service** managed by your technical team.
2. **Edit right where you work:** Use **Remove Background** or **Replace Background** directly inside **Catalog > Products**, **Catalog > Categories**, and **Content > Design > Configuration** (Favicon Icon & Header Logo).
3. **Preview, crop, and save safely:** Upload any custom background photo, crop the area you want, check the result live, and click **Save**—your original image labels and display roles stay intact.

---

## Why Store Owners Love This Extension

* **Works Right Out of the Box:** With **Client Side Processing**, your browser downloads the AI model once on first use and remembers it for future edits—no separate AI server or extra subscription required.
* **Optional External AI Server:** If your team prefers centralized processing on your own server, simply enter the **Host Name** and **API Token Key** in settings.
* **Product Photo Editing:** Remove or replace backgrounds inside **Images And Videos**, preview the cutout, click **Confirm Image Edits**, and save without losing your image **Alt Text** or **Base / Small / Thumbnail / Swatch** assignments.
* **Category Banners:** Clean up or swap backgrounds on category images under **Catalog > Categories > Content**.
* **Store Logo & Browser Icon:** Give your **Header Logo** and **Favicon Icon** a clean transparent background or match your brand colors under **Content > Design > Configuration**.
* **Built-In Background Cropper:** Frame and resize any custom background image before applying it behind your product or logo.
* **Staff Access Controls:** Limit who can view settings or use background editing tools under **System > Permissions > User Roles**.

::: tip Supported Image Formats
Use **JPG**, **JPEG**, or **PNG** images for background removal and replacement. Animated **GIF** files are automatically skipped with a helpful notice.
:::
