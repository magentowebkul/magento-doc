# Add Turnstile to a custom form

Standard Magento forms are protected from [Select Forms](/configuration/forms.md). For a form added by your theme or another extension, your developer can add the widget using the snippets shown in the module settings.

---

## Get the snippets

1. Go to **Stores > Configuration > Webkul > CloudFlare Turnstile**.
2. Open the **How to add in custom form** group.
3. Share the snippets shown there with your developer. Make sure **Enable Module** is set to **Yes**.

![How to add in custom form help in the module settings](/images/admin-custom-form-help.webp)

---

## Webkul Form Builder

If Webkul Form Builder is installed, open its **General Settings** at website scope and set **Enable Cloudflare Captcha** to **Yes**. Save and check the form on the storefront.

---

## Check the custom form

1. Flush the Magento cache from **System > Cache Management**.
2. Open the form in a private window. Check that the widget appears once.
3. Submit the form after the check passes. Confirm it goes through.
4. Open [Reports](/operations/reports.md) and confirm the form appears under **Recent Activity**.
