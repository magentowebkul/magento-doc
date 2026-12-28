# Signup locations and audience

Start with one sold-out child SKU. Decide where shoppers should see the form, who can use it and how to explain the service. Each choice can differ by website.

## Choose where Notify Me appears

Go to **Stores > Configuration > Webkul > Out Of Stock Notification**. Select the website under **Scope**, then expand **Enable Out Of Stock Notifications**. Leave **Enable Module on Frontend** set to **Yes**. Clear **Use Default** for the settings you want to override and click **Save Config**.

| Setting | Default | Where the shopper sees the form |
| --- | --- | --- |
| Show Signup on Product Pages | Yes | On a product page, including the option selector for eligible variations. |
| Show Signup on Category Cards | No | On sold-out product cards in a category. |
| Show Signup on Search Results | No | On sold-out products that match the search. |
| Show Signup on Related Products | No | In the Related Products section of another product page. |

![The frontend module is enabled with only product page signup selected](../../images/auto-defaults.png)

With **Enable Module on Frontend** set to **No**, the form disappears from all four locations. The product can still be visible if Magento displays unavailable items. Set the switch to **Yes** and enable each location where shoppers should be able to subscribe.

![The same website with product, category, search and related signup enabled](../../images/auto-placements.png)

### Check each location

Use the same unavailable size for each check. Open the product page, its category, a search result and the related section of another product. These are the results for the size M headphones on the test website.

| Setting changed | Product | Category | Search | Related |
| --- | --- | --- | --- | --- |
| Frontend disabled, all four locations enabled | Hidden | Hidden | Hidden | Hidden |
| Only product pages disabled | Hidden | Visible | Visible | Visible |
| Only category cards disabled | Visible | Hidden | Visible | Visible |
| Only search disabled | Visible | Visible | Hidden | Visible |
| Only related products disabled | Visible | Visible | Visible | Hidden |
| All settings enabled | Visible | Visible | Visible | Visible |

![The sold-out headphones with the frontend module disabled](../../images/disabled-0.png)

![The email field and Notify Me button appear on the same product after enabling signup](../../images/product-enabled.png)

[See the category, search and related product examples](../frontend/subscriptions.md#sign-up-from-a-product-card).

Each switch works independently. For example, enable search and leave category cards off to let shoppers request alerts from a search without adding forms to category pages. Saving a placement change clears Magento’s full-page cache.

### If a signup form is missing

1. Check that the shopper is on the website where you enabled the placement. An available simple product has no signup form.
2. If the entire card is missing, check **Stores > Configuration > Catalog > Inventory > Stock Options > Display Out of Stock Products**. Set it to **Yes** if you want Magento to list unavailable products. Check the product’s visibility, category assignment or related product links as appropriate.
3. For configurable products, check that the missing size belongs to the product and is unavailable on this website. Both cards and product pages can offer missing sizes.
4. After deployment, refresh Magento’s configuration and compiled configuration caches and publish the storefront JavaScript. If catalog changes are missing, check the price, category and search indexes.

[See how shoppers use the cards](../frontend/subscriptions.md#sign-up-from-a-product-card)

## Choose who can request alerts

Suppose you want to accept requests from signed-in customers only, or stop taking requests for a discontinued size. You can set different rules for each website.

1. Go to **Stores > Configuration > Webkul > Out Of Stock Notification**.
2. Select the website under **Scope** and expand **Signup Audience**. Clear **Use Default** for each setting you want to change.
3. Enter the IDs you want to block. Separate multiple IDs with commas. Leave a list empty to allow all IDs in that list.
4. Click **Save Config**.

![Signup Audience in Magento Admin with product ID 470 blocked](../../images/signup-audience.png)

| Setting | What to enter |
| --- | --- |
| **Blocked Product IDs** | Use numeric IDs from **Catalog > Products**. Enter a parent ID to block the whole product or a child ID to block one variant. For example, enter `470` to block the flask shown in this guide. |
| **Blocked Customer Group IDs** | Enter `0` to ask guests to sign in. Find other group IDs under **Customers > Customer Groups**. Magento checks the signed-in shopper’s group even if they enter another email address. |
| **Require reCAPTCHA** | Configure the storefront reCAPTCHA v2 checkbox keys in Magento before selecting **Yes**. Missing keys or failed verification prevent the request from being saved. |

To test the guest rule, open a private window on the selected website and submit **Notify Me** for an eligible sold-out item. The page asks you to sign in. Sign in with an allowed account and repeat the request to see the confirmation.

### Check newsletter consent

A shopper can [choose to join the newsletter](../frontend/subscriptions.md#newsletter-consent) when requesting an alert. Magento applies the store’s guest subscription and confirmation settings. Check **Marketing > Newsletter Subscribers** to see the subscription status. The module records the subscriber ID, store, website and time for each successful opt-in in `wk_oosn_newsletter_consent`. A duplicate alert request adds no consent record.

## Customize the signup form

Open **Out Of Stock Notification > Configuration Settings** and expand **Signup Appearance**. Use **Default Config** to set a shared design or select a website and clear **Use Default** for individual fields.

1. To add instructions, create an active block under **Content > Blocks** and assign it to the intended store views. Enter its identifier, such as `restock-help-22`, in **CMS Instructions Block Identifier**. Leave it blank to omit instructions.
2. Set **Button Text**, **Button Background** and **Button Text Color**. Enter six hexadecimal digits after the # sign. The example uses `#00695C` with white text (`#FFFFFF`).
3. Set **Ask for Optional Name** to **Yes** to personalize the signup email. The name is optional and is not stored on the subscription. Click **Save Config**.

![Signup Appearance with CMS instructions, custom button text, colors and names enabled](../../images/signup-appearance.png)

The default button reads **Notify Me** in white on blue. Saving appearance changes refreshes cached pages. Check the result on the product page and any enabled product cards.

## Preview signup emails

1. Give staff the **Preview Signup** permission. Open **Out Of Stock Notification > Preview Signup**.
2. Select a **Store View** and enter the **Variant SKU** for a simple, virtual or downloadable product assigned to its website. For a configurable product, enter a child SKU.
3. Click **Preview**. Check the price, available quantity, instructions and button against the storefront. Scroll down to review the confirmation and restock emails marked **[TEST]**.

![Magento Admin showing a saved signup design and a test confirmation](../../images/signup-preview.png)

### Save two test emails locally

Staff with **Send QA Samples** can enter a local address such as `signup@qa.test` and click **Send Both Test Emails**. Start the mailbox name with a lowercase letter or digit. Use up to 40 lowercase letters, digits, underscores or hyphens.

Magento writes the confirmation to `0.eml` and the restock message to `1.eml` in `var/notification-qa/signup@qa.test/`. Open these files with an email client. Sending again replaces the pair for that address. No customer subscription is created and the samples never go through SMTP or Mailpit.

## Check a restricted variant

Suppose a blue shirt is being discontinued but other colors will return. Block only the blue child ID on a staging website. Submit a request for blue and verify that the request count stays unchanged. Then select an eligible sold-out color and check for a pending row. Repeat the check on the second website if it still sells blue.

If every color is rejected, check whether the parent ID or the shopper’s customer group is blocked. A missing product card has a different cause. Start with [catalog visibility checks](../help/troubleshooting.md#the-form-is-missing).
