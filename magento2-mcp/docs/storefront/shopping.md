# Shopping in the Chat

How shoppers search for products, pick options, and add to cart in the Store Chat Agent.

To turn the chat on, see [Store Chat Agent](/admin/store-chat-agent.md).

---

## 1. Open the Chat

The launcher appears on every storefront page, in the corner set by **Launcher Position**. It shows the **Launcher Label**, for example **Need help?**.

![Chat launcher on the storefront](/images/frontend/chatagent-chip-icon.webp)

Click the launcher. The chat window opens with:

* The assistant name, tagline, and avatar in the header.
* The welcome message.
* Up to four suggested questions as quick-reply chips.
* A message box with the input placeholder.

![Chat window with welcome message and suggested questions](/images/frontend/initial-window.webp)

The header has a **restart** button to start a new conversation, and a button to minimise the window.

---

## 2. Search for Products

The shopper types a request, such as `find me a tshirt for men`, or clicks a suggested question. A typing indicator shows while the assistant works.

![Assistant typing indicator after a shopper query](/images/frontend/customer-query-agent-loading.webp)

The assistant replies with a short message and product cards. Each card shows the product image, name, price, SKU, a quantity selector, and an **Add to cart** button.

![Assistant reply with a product card](/images/frontend/customer-query-agent-response.webp)

Shoppers can also ask "what categories do you have?" to get a list of linked categories.

---

## 3. Choose Options and Add to Cart

For a configurable product, or a product with custom options, **Add to cart** opens an option picker as a new chat message.

![Option picker with colour and size chips](/images/frontend/add-to-cart-click-agent-ask-for-option-to-select.webp)

* Configurable attributes appear as chips. Combinations with no in-stock variant are disabled.
* Custom options support dropdown, radio, checkbox, multiselect, text, textarea, date, date & time, and time.
* The price follows the chosen variant and options.

The shopper picks the options and clicks **Add to cart**. The chat confirms and shows the cart line with the chosen options. The minicart updates live.

![Added to cart confirmation with chosen options](/images/frontend/add-to-cart-success.webp)

---

## 4. View the Cart

The shopper asks, for example, `show my cart`. The chat shows each item, the options, the subtotal, and the total.

![Cart summary in the chat](/images/frontend/view-cart-query-agent-answered.webp)

The chat cart is the storefront cart. Items added on the site appear in the chat, and the other way round.

---

## Product Types Supported

| Type | In the chat |
|---|---|
| Simple | Full support: **Add to cart**, quantity, checkout |
| Simple or virtual with custom options | **Add to cart** opens the option picker with the live price. The cart shows the chosen options. |
| Configurable | **Add to cart** opens the option picker with each attribute as chips |
| Virtual | Can be bought. Checkout skips the shipping steps. |
| Products with a required file-upload option | The chat links to the product page |
| Bundle, grouped, downloadable | Not yet supported. The card shows **View product**. |

---

## General Store Questions

Questions such as "what are your opening hours?" are answered from the store information in **Stores > Configuration > General > Store Information**, plus a summary of your categories. If the answer is not there, the chat points to your contact page instead of guessing.

---

## Next Step

Go to [Checkout in the Chat](/storefront/checkout.md).
