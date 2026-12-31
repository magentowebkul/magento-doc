# Import a product from Magento

You need a connected buyer account and an AliExpress listing. Your first import can stay disabled while you review it.

1. Open **Seller account → AliExpress Dropship → Import AliExpress Product**. Select **Ship To Country**, paste the listing URL or numeric ID into **AliExpress Product URL or ID**, and click **Fetch Product**.

   <GuideScreenshot file="fetch-product" :width="1120" alt="Seller import form with ship-to country, listing ID and Fetch Product" steps="Choose a destination|Enter the listing|Fetch Product" />

2. In **Product Preview**, check the product name and description. Choose the status, attribute set, tax class, and category. To create a category when the option is available, choose **New Category**, enter its name and parent, and select **Save Category**.

   <GuideScreenshot file="seller-preview" :width="1120" alt="Seller product preview with editable product name and category" steps="Edit the product name|Choose a category" />

3. In **Variants**, select the combinations you want to sell. Compare the supplier cost and stock with the **Selling Price** for each selection. For a listing with sizes or colors, check the option on each row before you submit.

   <GuideScreenshot file="preview-variants" :width="1120" alt="Preview of two supplier variants with stock and editable selling prices" steps="Select variants and review selling prices" />

4. Select **Import**. Magento opens **Import Results** and assigns a job ID. When processing finishes, the row shows the Magento product ID. [Check the imported product](./results.md).
