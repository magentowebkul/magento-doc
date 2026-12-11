# Iframe & Redirect Modes

`Webkul_TelrPayment` supports two checkout presentation modes controlled by **Telr IFrame Mode** in Admin Configuration:

## Hosted Payment Page Redirect (`Telr IFrame Mode = No`)

```mermaid
flowchart LR
    A[Checkout: Continue Checkout] --> B[POST order.json create]
    B --> C[Redirect to Telr Hosted Page]
    C --> D[Customer Completes Payment]
    D --> E[Return to paymentresponse]
    E --> F[POST order.json check]
    F --> G[Invoice Created & Order Success]
```

* Customers are redirected to Telr's secure Hosted Payment Page (`order.url`).
* Supports full 3D-Secure flows and all Telr-enabled payment methods.

## Embedded Iframe Mode (`Telr IFrame Mode = Yes`)

* Embeds Telr's JSSDK v2 tokenization iframe (`https://secure.telr.com/jssdk/v2/token_frame.html`) directly inside the **Review & Payments** step.
* Uses `postMessage` restricted to the Telr iframe origin (`https://secure.telr.com`) to receive the card `payment_token` before placing the order.
* Requires a valid **Telr Store ID** and HTTPS storefront domain whitelisted in Telr.
