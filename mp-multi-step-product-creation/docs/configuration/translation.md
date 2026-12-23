# Multi-Lingual Configuration

The module supports multi-lingual translation via CSV files:

1. Navigate to **Stores > Configuration > General > Locale Options**, select your desired **Locale** for the store view, and click **Save Config**.

![Multi-Lingual Store View](/images/multilingual-store-view.png)

2. Navigate to `app/code/Webkul/MpMultiStepProductCreation/i18n/` and copy `en_US.csv` to your target locale (e.g., `de_DE.csv`).
3. Translate the text on the right-hand side of each comma-separated row in the CSV file, save it, and flush the Magento cache.

![Multi-Lingual CSV](/images/multilingual-csv.png)
