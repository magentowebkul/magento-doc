# Currency & Store Setup

ShipRocket calculates all courier freight charges in **Indian Rupee (INR)**. Magento must have `INR` enabled and configured alongside your store's base/display currencies.

---

## 1. Enable INR in Allowed Currencies

1. Go to **Stores > Configuration > General > Currency Setup > Currency Options**.
2. Set your **Base Currency** and **Default Display Currency** (e.g., `USD` or `INR`).
3. Under **Allowed Currencies**, hold `Ctrl` and select **Indian Rupee (`INR`)** along with your Default Display Currency.
4. Click **Save Config**.

---

## 2. Configure Currency Conversion Rates

1. Go to **Stores > Currency > Currency Rates**.
2. Click **Import** (or manually enter the exchange rate between your Base Currency and `INR`, e.g., `USD -> INR` and `INR -> USD`).
3. Click **Save Currency Rates**.

::: warning Missing Reverse Rate Error
If your Base Currency is `USD` and Display Currency is `INR`, make sure **both** `USD -> INR` and `INR -> USD` rates exist; otherwise Magento checkout will throw `Undefined rate from "INR-USD"` during totals calculation.
:::

---

## 3. Store Information & Shipping Origin

Before creating shipping labels in Magento Admin, fill in:
- **Stores > Configuration > General > General > Store Information** (Store Name, Phone, Country, State, City, ZIP/Postal Code, Street Address).
- **Stores > Configuration > Sales > Shipping Settings > Origin** (Country, State, ZIP/Postal Code, City, Street Address).
