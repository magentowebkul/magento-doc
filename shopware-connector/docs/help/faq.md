# Frequently Asked Questions

---

### Which versions of Magento 2 and Shopware are supported?
* **Adobe Commerce / Magento 2**: Compatible with Magento 2.4.x (including 2.4.6, 2.4.7, and PHP 8.1, 8.2, 8.3).
* **Shopware**: Supports **Shopware 6** via the standard Shopware Admin REST API.

---

### Can I manage multiple Shopware stores from a single Magento 2 backend?
Yes. The extension is built with multi-store architecture. You can add and configure multiple Shopware stores from **Shopware Magento Connect** &rarr; **Manage ShopWare Stores**, mapping each instance to its own dedicated Magento store view.

---

### What product types can be imported from Shopware 6?
The connector supports:
* **Simple Products**: Standard standalone products.
* **Configurable Products**: Products with variant options (color, size, etc.) mapped to Magento configurable attributes.
* **Virtual Products**: Digital products or services without shipping requirements.

---

### How does Category Mapping work?
Under **Manage ShopWare Stores** &rarr; **Edit** &rarr; **Category Mapping**, you pair a Magento store category with a Shopware category and select an attribute set. When products belonging to that Shopware category are imported, they are automatically placed in the mapped Magento category and created with the selected attribute set.

---

### What happens if a Shopware product has no stock or weight?
Under the **Shopware General Configuration** tab on the store edit page, you can define fallback values:
* **Default Qty**: Assigned when the Shopware product does not provide inventory quantities.
* **Default Weight**: Assigned when the product has no weight defined.
* **Default Category**: Assigned if the product belongs to an unmapped category.

---

### What does "Product Delete From Catalog" do?
In **Stores** &rarr; **Configuration** &rarr; **Webkul** &rarr; **Shopware Connector**:
* If set to **Yes**: Deleting a mapped product in the connector grid also deletes the product record completely from the Magento catalog.
* If set to **No**: Deleting a mapped product only deletes the synchronization mapping record, keeping the product intact in your Magento catalog.

---

### What happens if an imported order contains a product not yet synced?
The module features automatic real-time product creation. If an imported order references a product that has not yet been synced, the connector automatically creates the product in Magento to ensure that the order is generated accurately with complete line items.

---

### Why do I need to run message queue consumers?
To handle large catalog and order volumes without running into PHP max execution timeouts or HTTP gateway timeouts (504), the connector offloads import tasks to asynchronous queue topics (`swimport.importproduct` and `swimport.importorder`). Running these consumers in the background ensures high reliability and zero downtime.
