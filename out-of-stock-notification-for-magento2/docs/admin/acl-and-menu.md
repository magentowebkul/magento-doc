# Admin menu and permissions

A buyer planning a shipment needs demand totals. A support agent may need to cancel one request. Start with a role that can view requests, then grant the actions each person needs.

## Find the right screen

| Open under **Out Of Stock Notification** | Use it to |
| --- | --- |
| **See All Requests** | Find a customer’s request, review delivery history, send a notification or remove a request. |
| **Variant Demand** | Compare sizes and websites, including historical signups and cancellations. This screen is read-only. |
| **Preview Signup** | Check the form and sample messages for a particular store view and SKU. |
| **Configuration Settings** | Manage website senders, placements, audience rules, templates and delivery settings. |

![The request list showing status and separate timestamps for signup and low-stock email](../../images/requests.png)

## Create or update a role

1. Go to **System > Permissions > User Roles**. Open the role or choose **Add New Role**.
2. Under **Role Resources**, set **Resource Access** to **Custom**. Expand **Webkul Out Of Stock Notification** and select the required resources.
3. Save the role. Under **System > Permissions > All Users**, open the staff account and check its assigned role.
4. Have the staff member sign out and back in. Check the menu and the permitted actions with a test request.

| Task | Resources to grant |
| --- | --- |
| Read requests and variant demand | **See All Requests** |
| Download the matching rows | **See All Requests** and **Export Requests** |
| Send a manual alert or retry a failed restock | **See All Requests** and **Send Notifications** |
| Remove a request | **See All Requests** and **Delete Requests** |
| Check the appearance without writing sample files | **Preview Signup** |
| Save two local email samples | **Preview Signup** and **Send QA Samples** |
| Change module settings | Magento configuration access and **Out of stock notification Configuration Section** |

## Check a restricted role

For a reporting role, grant view and export permissions only. Filter by a test email, export the matching row and verify the file. Confirm the role cannot send or delete. A denied send or delete returns staff to the grid with a message and preserves the request.

**Delete Request** removes a pending dispatch. If a shipment is delayed and customers still want their alerts, [pause the variant](./restock-demo.md#pause-one-product) instead.

For a support request, record the website, variant ID, request ID and role resources. Omit customer addresses, private Admin URLs and cancellation links.
