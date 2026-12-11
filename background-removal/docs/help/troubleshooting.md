# Troubleshooting

Plain-English checks for the most common questions when setting up and using **Magento 2 Image Background Removal**.

---

## 1. "Model is still loading, please wait..." Appears

### What You See
You clicked **Remove Background** right after opening a product, category, or design page and saw **Model is still loading, please wait...**.

### What to Do
* On the **first** use in a browser, the browser downloads the AI model once and saves it locally so future edits start instantly.
* Wait a few seconds for the download to finish, then click **Remove Background** again.
* If it never finishes on a restricted office network, ask your IT or hosting team to confirm your browser is allowed to download the AI model file.

---

## 2. "Does not support gif."

### What You See
Clicking **Remove Background** or **Replace Background** shows **Does not support gif.**.

### Why It Happens
Background removal works on static **JPG**, **JPEG**, and **PNG** photos only. Convert the GIF image to PNG or JPEG and upload it again.

---

## 3. Product Photo Changes Disappeared After Saving

### What You See
You removed or replaced a product photo's background, closed the image panel, and clicked **Save**, but the original photo remained.

### What to Do
Always click the orange **Confirm Image Edits** button inside the **Image Detail** panel and wait for **Image edits confirmed.** before closing the panel and clicking **Save** on the product.

---

## 4. "Enter the Token" or Connection Error (External Service Mode)

### What You See
Clicking **Remove Background** or **Replace Background** in **External Service** mode shows **Enter the Token** or an error alert.

### Quick Checks
1. Open **Background Removal > Configuration Settings > General Settings**.
2. Confirm **API Token Key** and **Host Name** match the exact values given by your developer or server administrator.
3. Make sure **Host Name** does not include extra page paths at the end (just the server address and port).
4. Ask your server team to confirm the external AI service is running.

---

## 5. Staff Member Sees "Sorry, you need permissions to view this content."

### What You See
A staff account sees an access-denied message when opening settings or clicking background-removal tools.

### What to Do
Open **System > Permissions > User Roles**, edit that staff member's role under **Role Resources**, and make sure **Background Removal** (and **BackgroundRemoval Configuration Section** if they manage settings) is checked.
