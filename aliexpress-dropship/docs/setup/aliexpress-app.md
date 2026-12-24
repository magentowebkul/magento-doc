# 1. Create AliExpress App

Create an app on the **AliExpress Open Platform** to get your **App Key**, **App Secret**, and webhook settings.

## Step 1: Create your developer account

1. Enter your email, slide to verify, and set a password.
2. Enter your full name.
3. Read and accept the membership agreement.
4. Click **SIGN UP**.

![Create AliExpress developer account](/images/ae-app-01-create-aliexpress-developer-account.webp)

## Step 2: Select Dropshipping developer type

1. Click **Dropshipping/Affiliates Developer**.
2. Click **Next, please fill out the basic information.**

![Select Dropshipping developer type](/images/ae-app-02-select-dropshipping-developer-type.webp)

## Step 3: Fill in your details

1. Choose **Dropshipping (individual)** (or Corporation if applicable).
2. Complete all required fields in **Base information**.
3. Track your stage under **Progress query**.
4. Click **Submit**.

![Fill developer base information form](/images/ae-app-03-developer-base-information-form.webp)

Scroll down to complete **Data Compliance DD**, **Data Compliance Assessment**, and check the developer agreement box before submitting.

![Full developer info and compliance form](/images/ae-app-04-developer-full-info-and-compliance-form.webp)

## Step 4: Wait for approval

After submitting, your profile shows **Under Review**. AliExpress typically reviews profiles in **2–5 working days**.

![Developer profile under review](/images/ae-app-05-developer-profile-under-review.webp)

When approved, **Progress query** shows a green check on **Review Approved**.

![Developer profile review approved](/images/ae-app-06-developer-profile-review-approved.webp)

## Step 5: Open App Console and create an app

1. Open the **App Console** tab.
2. Click **Create**.

![Open App Console and click Create](/images/ae-app-07-app-console-create-app.webp)

## Step 6: Choose Drop Shipping category

1. Find the **Drop Shipping** row (status: **Active**).
2. Click **Create App**.

![Select Drop Shipping app category](/images/ae-app-08-select-dropshipping-app-category.webp)

## Step 7: Enter app details

1. Enter your **App Name** and your Magento **Callback URL** (ends in `/wk_ae_dropship/oauth/callback`).
2. Add a short **App Description**.
3. Upload your **App Logo** (`100×100` PNG or JPG recommended).
4. Click **Submit**.

![Fill AliExpress app details](/images/ae-app-09-fill-app-details.webp)

You will see a success message. Click **Overview** to view your app.

![App created successfully](/images/ae-app-10-app-created-successfully.webp)

## Step 8: Apply to take your app online

1. On **App Overview**, click **Apply Online**.
2. Briefly describe how your store uses the app.
3. Click **Ok**.

![Apply to take app online](/images/ae-app-11-apply-app-online.webp)

::: tip
Copy your **App Key** and **App Secret** from **App Overview** — you will paste them into Magento in the next step.
:::

## Step 9: Set up Webhooks

1. Open **Webhooks** in the left menu.
2. Enter your Magento **Webhook Callback URL** (ends in `/wk_ae_dropship/webhook/index`) and click **Verify**.
3. Check **Order Information** (DropShipper syncs order status).
4. Click **Save**.

![Configure AliExpress Webhooks](/images/ae-app-12-configure-webhooks.webp)

Next: **[2. Configure Magento Admin](/configuration/settings.html)**
