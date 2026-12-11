# Capture, Void & Refund

When **Remote Authentication Key** is configured under **Stores > Configuration > Sales > Payment Methods > Webkul Telr Payments**, admins can process post-payment operations directly from Magento Admin via Telr's Remote API (`remote.html`):

## Online Capture (`Auth` Transactions)

1. Open the order under **Sales > Orders**.
2. Click **Invoice**.
3. Set **Amount** to **Capture Online** and click **Submit Invoice**.
4. Magento sends `ivp_trantype=capture` to Telr and marks the invoice **Paid**.

## Online Void

1. Open an authorized (uncaptured) order under **Sales > Orders**.
2. Click **Void** in the top action bar.
3. Magento sends `ivp_trantype=release` to Telr and voids the authorization.

## Online Refund (Credit Memo)

1. Open an invoiced order under **Sales > Orders**.
2. Go to the **Invoices** tab, open the paid invoice, and click **Credit Memo**.
3. Adjust quantities/amounts if needed and click **Refund** (online).
4. Magento sends `ivp_trantype=refund` with the Telr transaction reference (`tran_ref`) and creates the Credit Memo upon `auth_status=A`.

::: warning
Ensure **Remote Authentication Key** is entered in Admin Configuration; otherwise, online capture, void, and refund requests will throw a configuration error.
:::
