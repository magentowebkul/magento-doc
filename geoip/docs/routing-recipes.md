# Country routing examples

## Offer a local store while keeping product links usable

Map France to an active French store under **Geo Ip → Store View Redirect**. Under **Currency Details**, map France to EUR. Enable the combined suggestion and homepage-only setting in the US store view. Open the homepage, select the French view and EUR in the prompt, accept, and check both the store and display price. Then start a fresh session on a US product link and verify the homepage-only setting there. [Shopper walkthrough](./shopper-journey.md)

## Redirect a restricted product without redirecting the whole catalog

Under **Geo Ip → Redirect**, add an enabled product rule, select the product, country and applicable regions, and enter the destination URL. Use an accessible explanation page in the current store. Test the restricted product and a neighboring unrestricted product from the same location. Then test the restricted product from an unaffected location. Use the category or URL rule type when the restriction applies to that resource instead. [Rule fields and screenshots](./restrictions.md)

## Route a known address to a landing page

Under **Geo Ip → Blocked Ip(s)**, add the address, enable the rule and save the redirect URL. Open a storefront page from that address, follow the redirect, and check the destination loads without another redirect. Repeat from a second address to confirm normal browsing.

## Set a fallback for an unmapped country

Save the destination under **Global Ip Redirection → Redirection URL**. Test an unmapped country with location changes allowed and then a mapped country. The fallback handles the unmatched visit. Check that the fallback page itself stays open. Use **Redirect PopUp Settings → Add Redirect Message** to explain the transition to shoppers.
