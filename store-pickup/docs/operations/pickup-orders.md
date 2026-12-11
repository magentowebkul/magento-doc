# Pickup Orders

## 1. Open the pickup order

In Magento Admin, go to **Store Pickup → Pickup Stores Orders**. Use **Filters** to narrow the list by **Pickup Store** or **Pickup Status**. Check the **Scheduled Ready Time**, **Pickup Deadline**, and **Handover Date** columns. Click **View** to open an order.

<a class="doc-image-link" :href="$withBase('/images/pickup-orders-grid.webp')">
  <img :src="$withBase('/images/pickup-orders-grid@1x.webp')" alt="Pickup Stores Orders grid showing the pickup store, status, ready time, deadline and handover date columns" loading="lazy">
</a>

## 2. Schedule the pickup

Choose **Mark Ready / Schedule Pickup** for a new schedule, or **Reschedule Pickup** if the order already has one. Check the store hours and enter the **Pickup Ready Date & Time**. Magento validates the time against opening hours, breaks, and closures.

<a class="doc-image-link" :href="$withBase('/images/pickup-order-actions.webp')">
  <img :src="$withBase('/images/pickup-order-actions@1x.webp')" alt="Pickup order toolbar showing Reschedule Pickup and Store Pickup Handover" loading="lazy">
</a>

Click **Save & Notify Customer**. If scheduling emails are enabled, the customer receives their pickup time, collection deadline, and six-digit verification code. Check the time set by auto-scheduling if that feature is enabled.

<a class="doc-image-link" :href="$withBase('/images/pickup-schedule-dialog.webp')">
  <img :src="$withBase('/images/pickup-schedule-dialog@1x.webp')" alt="Scheduling dialog showing the ready date, pickup deadline and Save & Notify Customer button" loading="lazy">
</a>

<a class="doc-image-link" :href="$withBase('/images/pickup-scheduled-email.webp')">
  <img :src="$withBase('/images/pickup-scheduled-email@1x.webp')" alt="Pickup scheduling email showing the collection deadline and a redacted pickup code" loading="lazy">
</a>

## 3. Invoice the order

If the order still needs invoicing, click **Invoice** in the order toolbar. Review the invoice and click **Submit Invoice**. Reopen the order and confirm it shows **Ready for Pickup**.

<a class="doc-image-link" :href="$withBase('/images/pickup-order-invoice-action.webp')">
  <img :src="$withBase('/images/pickup-order-invoice-action@1x.webp')" alt="Invoice action on the Magento order toolbar" loading="lazy">
</a>

<a class="doc-image-link" :href="$withBase('/images/pickup-invoice-form.webp')">
  <img :src="$withBase('/images/pickup-invoice-form@1x.webp')" alt="Submit Invoice button on the Magento invoice form" loading="lazy">
</a>

## 4. Verify the pickup code and hand over the order

When the customer arrives, open **Store Pickup Handover (OTP)**. Ask for their six-digit code, enter it under **Customer Pickup OTP**, and add staff notes if needed. If the customer needs the code again, click **Resend OTP to Customer**.

<a class="doc-image-link" :href="$withBase('/images/pickup-handover-dialog.webp')">
  <img :src="$withBase('/images/pickup-handover-dialog@1x.webp')" alt="Store Pickup Handover dialog with the pickup code field, resend action, and Verify OTP & Release Order button" loading="lazy">
</a>

Click **Verify OTP & Release Order**. Hand over the items after verification succeeds.

## 5. Confirm the order was picked up

Refresh the order view and confirm **Order Status** shows **Picked Up**. Magento records the handover and completes the order.

<a class="doc-image-link" :href="$withBase('/images/pickup-order-complete-status.webp')">
  <img :src="$withBase('/images/pickup-order-complete-status@1x.webp')" alt="Magento Admin order status showing Picked Up after handover" loading="lazy">
</a>

If the customer misses the collection time, check the [expiry settings](../configuration/scheduling.md) and the order history before arranging another collection.
