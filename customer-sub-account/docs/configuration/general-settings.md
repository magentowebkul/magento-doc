# General Settings

Configure the core behavior of **Customer Sub Account** in the Magento Admin before creating roles or sub-accounts.

## Navigation

Go to **Stores > Configuration > Webkul > Customer Sub-account > General Settings**.

## Configuration Fields

| Field | Description |
| --- | --- |
| **Enable** | Select **Yes** to enable Customer Sub Account across the storefront and Admin, or **No** to disable it. |
| **Admin E-mail** | Enter the store administrator email address used as the sender/recipient for module notifications. |
| **Sub-account Approval Required** | When set to **Yes**, newly created sub-accounts remain inactive until approved by the Admin. |
| **Send Order Notifications to Main Account** | Select **Yes** to notify the Main Account whenever a sub-account places an order. |
| **Allow Forbidden Access Management** | Select **Yes** to let Main Accounts restrict specific storefront routes/controllers/actions and GraphQL fields/types for their sub-accounts. Nested sub-accounts inherit parent restrictions. |
| **Allow Linking Existing Accounts** | Select **Yes** to allow Main Accounts to invite existing customer accounts to link as sub-accounts via email confirmation. |

![General Settings Configuration](/images/Magento2-Customer-Sub-Account-general-config.webp)

## Save Configuration

1. Adjust the fields above for the **Default Config** or specific **Website** scope.
2. Click **Save Config**.
3. Flush the Magento configuration cache if prompted.
