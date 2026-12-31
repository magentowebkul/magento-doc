# Create the AliExpress Drop Shipping app

The marketplace administrator registers the app once for the website. Sellers later authorize their own buyer accounts. Have the website’s public HTTPS **Callback URL** ready. Magento displays it when you select **Yes** for **Enable module for Sellers** under [General Configurations](../configuration.md#step-1-enable-seller-imports).

## Register the developer account

1. Open the [AliExpress Open Platform app console](https://openservice.aliexpress.com/app/index.htm). Sign up, or sign in to the account that will manage the app. Complete the account verification and review the membership agreement.

   <GuideScreenshot file="provider-signup" :width="1120" alt="AliExpress developer registration and verification form" steps="Registration details|Full name|Membership agreement|Sign up" />

2. Choose **Dropshipping/Affiliates Developer**. In **Base Information**, select the individual or corporate developer type that matches your business. Complete the identity and contact fields requested for that type.

   <GuideScreenshot file="provider-type" :width="1120" alt="Developer types with Dropshipping/Affiliates Developer selected" steps="Dropshipping/Affiliates Developer|Continue to basic information" />

   <GuideScreenshot file="provider-profile" :width="1120" alt="Base information required for a dropshipping developer profile" steps="Collaborator type|Base information|Progress query|Submit" />

3. Complete the compliance questions and agreements, then submit the application.

   <GuideScreenshot file="provider-compliance" :width="1120" alt="Compliance assessment and agreement at the end of the developer application" steps="Collaborator type|Data Compliance DD|Data Compliance Assessment|Accept the agreement|Submit" />

4. Open **Progress query** to check the result. Continue when the profile shows **Review Approved**. Resolve any information requests in the provider account.

   <GuideScreenshot file="provider-review" :width="1120" alt="Progress query showing the application under review" steps="Application under review|Estimated review time" />

   <GuideScreenshot file="provider-approved" :width="1120" alt="Progress query showing an approved developer profile" steps="Approved profile" />

## Create the app and register the website

1. Open **App Console → Create**. Find the active **Drop Shipping** category and choose **Create App**.

   <GuideScreenshot file="provider-console" :width="1120" alt="App Console with the Create action above the app list" steps="App Console|Create" />

   <GuideScreenshot file="provider-category" :width="1120" alt="Drop Shipping category with the Create App action" steps="Drop Shipping category|Create App" />

2. Fill in the app name, description, and logo. Paste **Callback URL** from this Marketplace website into the callback field. Keep the complete Magento URL, including its trailing slash if one is shown. Select **Submit**.

   <GuideScreenshot file="provider-details" :width="1120" alt="AliExpress app details with the website-specific callback value concealed" steps="App name and callback URL|Description|Logo|Submit" />

3. Open **Overview** from the success screen. If the console requires it, choose **Apply Online**, explain how marketplace sellers will use the app, and submit the request.

   <GuideScreenshot file="provider-created" :width="1120" alt="Successful app creation with the Overview button" steps="Open the app overview" />

   <GuideScreenshot file="provider-online" :width="1120" alt="Apply Online dialog for the Drop Shipping app" steps="Apply Online|Application reason|OK" />

4. Copy the **App Key** and **App Secret** into the website’s [Magento configuration](../configuration.md#step-1-enable-seller-imports). Share the storefront connection instructions with sellers. Keep the secret with the administrator.

## Subscribe to order notifications

Enable and save **Enable Order Status Webhook** in [Webhook Setup](../configuration.md#step-3-set-up-the-webhook). In the app’s **Webhooks** screen, enter Magento’s **Webhook Callback URL**, click **Verify**, select **Order Information**, and save. Use the webhook URL for notifications and the authorization callback for buyer sign-in.

<GuideScreenshot file="provider-webhook" :width="1120" alt="Provider webhook setup with Verify, Order Information, and Save" steps="Webhooks|Callback URL and verification|Order Information|Save" />

AliExpress controls the account review and the options available to each account. The screenshots show the provider’s dropshipping workflow.
