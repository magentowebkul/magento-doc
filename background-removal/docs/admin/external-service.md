# External AI Service Setup

If you prefer **Client Side Processing**, you can skip this page completely—everything already runs in your browser.

If your business prefers running background removal on a dedicated server (**External Service** mode), follow this overview with your developer or hosting team.

---

## What Your Technical Team Needs to Do

Your module package includes an `ai-model` folder containing the external AI service files. Share these high-level steps with your developer or server administrator:

1. **Prepare the Server:** Set up a Python (`3.9` or newer) environment on your AI server and install the dependencies listed in `ai-model/requirements.txt`.
2. **Generate a Security Token:** Create a secret access token and save the host, port, and token in the server configuration (as described in `ai-model/README.md`).
3. **Start the AI Service:** Launch `app.py` so the service is reachable from your Magento store.
4. **Share Two Details With the Store Admin:** Provide the **Host Name** (server web address) and **API Token Key** to enter in Magento Admin.

---

## Connecting It in Magento Admin

Once your developer confirms the external service is running:

1. Open **Background Removal > Configuration Settings** in Magento Admin.
2. Set **Enable** to **Yes**.
3. Change **Processing Method** to **External Service**.
4. Paste the **API Token Key** and **Host Name** provided by your team.
5. Click **Save Config**.

::: tip When to Use External Service
External Service is ideal when multiple catalog staff edit large batches of photos on older computers and you want a dedicated server to do the heavy image processing instead of each user's browser.
:::
