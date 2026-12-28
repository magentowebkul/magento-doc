# SMTP and notification emails

When a shopper registers, the store can receive an internal notification and the shopper can receive a confirmation. Delivery tests are easier when you use different addresses for the shopper and the store.

## Connect Magento to the mail server

Magento’s mail settings also affect order confirmations and other store messages. Use a staging website and a test inbox before changing a live sender.

1. In Magento 2.4.9, open **Stores > Configuration > Advanced > System > Mail Sending Settings**.
2. Select the intended scope. Clear inherited values only for the fields you want to override.
3. Set **Disable Email Communications** to **No** and **Transport** to **SMTP**.
4. Enter the provider’s connection details and click **Save Config**.

| Field | Mail provider | Local Mailpit without authentication |
| --- | --- | --- |
| Host | The SMTP hostname supplied by the provider | `127.0.0.1` when Magento and Mailpit share a host |
| Port | The port supplied for the chosen encryption method | `1025` |
| Username and Password | The SMTP credentials or app password | Leave both blank |
| Auth | Select the provider’s supported method, such as **LOGIN** or **PLAIN** | **NONE** |
| SSL | Choose **TLS** or **SSL** as specified by the provider | **None** |

When Magento runs in a container, use a hostname reachable from that container. For example, two services on a shared Docker network can use the Mailpit service name. If your Mailpit server requires authentication, use its configured SMTP credentials. The web inbox commonly listens on port `8025`.

## Set the sender for each website

Open **Stores > Configuration > General > Store Email Addresses > General Contact** and enter a name and sender address. Then open **Webkul > Out Of Stock Notification > General Settings** at the same scope. Set **Admin Name** and **Admin Email-id**. Choose addresses your provider accepts.

![Website sender name and address with automatic delivery selected](../../images/settings.png)

Under **Out of stock notification Email Settings**, enable the customer and store signup messages. Review each template, save the configuration and submit a fresh request from that website.

![Customer and store registration settings with the selected email templates](../../images/auto-emailsettings.png)

## Match each email to an event

| Event | Recipient | What to verify |
| --- | --- | --- |
| New request | Store contact | The message identifies the requested item. |
| Registration confirmation | Shopper | The selected item or variant is correct. A guest can use the cancellation link. |
| Restock | Waiting shopper | The item can be purchased on the original website. The request changes to **Notified**. |
| Low stock | Configured audience | An order left a positive quantity within the warning threshold. The restock status stays unchanged. |
| Sold out again | Previously notified shopper | The follow-up refers to the same item. The status changes to **Sold out again** after delivery. |

## Check a template or check delivery

Use [Preview Signup](./signup.md#preview-signup-emails) to inspect formatting and write two sample files. Those files bypass SMTP. To test the mail connection, use a fresh email address on the storefront and check the recipient inbox.

![Mailpit shows two shopper confirmations and two messages to the store](../../images/auto-mail-4.png)

In this example two shoppers signed up once each. Four messages are expected because each signup also notified the store. Follow [the delivery walkthrough](./restock-demo.md#verify-automatic-emails-in-mailpit) to check the restock, warning and sellout messages.
