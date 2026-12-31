# Import from the Chrome side panel

Use Chrome when you want to select products while browsing AliExpress. First connect your buyer account in Magento.

## Connect your storefront

From **AliExpress Import Settings**, choose **Install Chrome Extension**. Open the **Magento 2 Mp AliExpress Product Importer** toolbar action. Enter the public **HTTPS Storefront URL** and a **Browser Label**, then choose **Connect Magento**. Allow access to that storefront when Chrome prompts you.

Chrome displays a short pairing code and a countdown. Copy the code while it is valid.

<div class="guide-pair">

<GuideScreenshot file="chrome-connect" :width="860" alt="Chrome side panel prompting for the HTTPS storefront URL and browser label" steps="HTTPS storefront URL|Browser label|Connect Magento" />

<GuideScreenshot file="chrome-code" :width="430" alt="Marketplace extension waiting for seller approval with the pairing code concealed" steps="Copy the pairing code before it expires|Match the browser key fingerprint" />

</div>

## Approve the browser

In the same website’s **Seller account → AliExpress Dropship → Connected Extensions**, enter it under **Approve New Chrome Extension** and choose **Approve Connection**. Return to the side panel and check the store shown under **Connection**.

<GuideScreenshot file="extension-approval" :width="1120" alt="Seller approval form and connected devices list in Magento" steps="Enter the code from Chrome|Approve the connection" />

After approval, **Connected Devices** shows the browser label and **Active** status.

<GuideScreenshot file="extension-active" :width="1120" alt="Connected Devices listing with an active browser and its Revoke action" steps="Active Chrome connection|Revoke browser access" />

## Select one listing

Open the product on AliExpress and click **Import to Magento**. In the **Review** tab, confirm the product name, choose its category, inventory source, and status, then select the variants to import. Check each selling price and click **Import selected (1)**.

<GuideScreenshot file="chrome-review" :width="430" alt="Marketplace Chrome panel reviewing one carrying case with two selected variants and editable selling prices" steps="Choose the category|Check the variant price|Import selected (1)" />

## Select several listings

On an AliExpress search page, select the listing cards you need. Click **Bulk Import** and check its count. In the panel, review the settings on **each** listing. Remove an unwanted listing or deselect a variant before importing.

<GuideScreenshot file="chrome-bulk" :width="1120" alt="Selected AliExpress search results beside the Marketplace bulk review" steps="Select both listing checkboxes|Click Bulk Import (2)|Confirm that two listings loaded for review" />

## Follow a batch

Choose **Import selected** and open **Imports**. Refresh the batch to see the status of each listing. If the panel asks for a fresh preview, choose **Refresh Preview**, check the current values, and submit the selection again.

<GuideScreenshot file="chrome-jobs" :width="430" alt="Marketplace extension displaying the processing status for two items in the submitted batch" steps="Completed import|Listing still in the queue" />

To remove a browser’s access, open **Connected Extensions**, find its browser label, and select **Revoke**. Pair that browser again if it needs access later.
