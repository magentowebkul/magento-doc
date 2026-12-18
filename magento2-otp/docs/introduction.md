# Introduction

**Magento 2 One Time Password (OTP)** secures Adobe Commerce / Magento 2 storefronts against fake registrations, spam accounts, and fraudulent orders by requiring real-time, single-use OTP verification across **Customer Registration**, **Sign-In / Login**, **Forgot Password**, and **Checkout**. Customers can receive OTPs via **Email**, **Twilio SMS**, **Meta WhatsApp Cloud API**, or dual-channel combinations (**Mobile & Email** / **WhatsApp & Email**), and can also log in using their registered mobile number.

---

## How It Works

```mermaid
flowchart LR
    A[Customer Submits Registration, Login, Forgot Password, or Checkout] --> B[Generate Numeric OTP & Bind to Account]
    B --> C{Configured Channel}
    C -->|Email| D[Send Transactional Email Template]
    C -->|Mobile SMS| E[Twilio REST API]
    C -->|WhatsApp| F[Meta WhatsApp Cloud API]
    E -. Failure Fallback .-> D
    F -. Failure Fallback .-> D
    D --> G[Customer Enters OTP in Verification Modal]
    E --> G
    F --> G
    G --> H{Valid, Unused & Unexpired?}
    H -->|Yes| I[Consume OTP & Complete Account / Order Action]
    H -->|No| J[Reject Reuse / Show Error / Resend After Cooldown]
```

---

## Key Features

* **Four Protected Storefront Touchpoints:** Enforce OTP validation separately on **New Customer Registration**, **Customer Login**, **Forgot Password**, and **Checkout** to stop spam signups and fake orders.
* **Payment-Method-Specific Checkout OTP:** Restrict checkout OTP validation to selected payment methods (such as **Check / Money Order**, **Cash On Delivery**, or **No Payment Information Required**) via **Add Payment methods for OTP Validations**.
* **Single-Use & Cross-Account Security:** Generated numeric OTPs are bound to the requesting customer account, expire automatically after the configured duration, and are invalidated immediately after a single successful verification so neither expired nor previously used codes can be reused.
* **Multi-Channel Delivery with Email Fallback:** Send codes via **Email**, **Mobile (SMS)** through **Twilio**, **WhatsApp** through **Meta Cloud API**, **Mobile (SMS) & Email**, or **WhatsApp & Email**—with **Send OTP Email In Failure** fallback if SMS or WhatsApp fails.
* **Meta WhatsApp Cloud API & Developer Test Mode:** Deliver OTPs using approved Meta `AUTHENTICATION` templates (`v21.0+`), configure code length (`4–6` digits), and test storefront flows safely using **Developer Test Mode** (`Test Mode Code`).
* **Custom Templates & Timers:** Customize email templates per flow, customize the `{otp}` SMS message, and tune **OTP Expiry** (`60–300` seconds), **Resend OTP Time** (`30–60` seconds), and **Dial Code Cache Time**.
* **Phone-Number Authentication:** Customers choose their country **Dialing Code** and register a unique **Default Phone Number**, enabling sign-in and password recovery using either email or mobile number.

::: tip Official Blog Reference & License Activation
* Reference user guide: [Magento 2 OTP Extension User Guide](https://webkul.com/blog/magento2-otp-extension/)
* By default, **Enable Module** is set to **No**. Activate your license key under **Stores > Settings > Configuration > Webkul > Module License** before setting **Enable Module** to **Yes**.
:::
