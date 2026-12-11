# Module Configuration

Open **Background Removal > Configuration Settings** from the left Admin sidebar (or go to **Stores > Configuration > Webkul > Background Removal**).

---

## 1. General Settings (Client Side Processing)

For the quickest setup with no extra server needed, keep **Processing Method** set to **Client Side Processing**:

![Background Removal General Settings in Client Side Processing mode](/images/admin_general_settings_js.webp)

| Setting | What to Choose |
| --- | --- |
| **Enable** | Select **Yes** to show **Remove Background** and **Replace Background** buttons on Products, Categories, and Design Configuration, or **No** to hide them. |
| **Processing Method** | Choose **Client Side Processing** to edit images directly in your browser, or **External Service** to connect your own AI server. |

---

## 2. General Settings (External Service Mode)

If you select **External Service**, two connection fields appear:

![Background Removal General Settings in External Service mode](/images/admin_general_settings_python.webp)

| Setting | What to Enter |
| --- | --- |
| **API Token Key** | Paste the security token provided by your developer or AI server administrator. Magento stores this securely. |
| **Host Name** | Enter the web address of your connected AI server (for example, `https://bg-api.example.com:5000`). |

::: warning Enter Only the Server Address
Do not add extra path suffixes at the end of **Host Name**—enter just the server address and port provided by your team.
:::

Click **Save Config** in the top-right corner when finished, and flush Magento Cache if prompted.
