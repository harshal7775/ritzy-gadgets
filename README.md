# Ritzy Gadgets storefront

Open index.html for the local shopping experience. Shop Category includes 287 catalog records across seven departments. Search, sorting, product detail links, related items, the shopping bag, prebooking and personalized enquiries work in the browser.

## Running the enquiry server

With Node.js 22.16 or newer installed, run Start Ritzy.cmd or run node server.mjs in this folder. Open http://127.0.0.1:4187. Review the request and choose Save enquiry to create a reference. The server stores requests in .local/enquiries.sqlite. Set RITZY_DATA_DIR to select a different private data directory. The local server listens only on this computer.

Set RITZY_WHATSAPP_NUMBER to the verified business number including country code before starting the server to enable direct WhatsApp drafts. With no number configured, WhatsApp opens its recipient chooser. Email opens a draft for Connect@ritzygadgets.com. The shopper completes the send in the chosen app.

## Catalog and operations

On the implementation-brief branch, confirmed prices and specifications remain pending. Imported source prices and specifications are retained for the catalog audit. Each catalog record has its original primary photo. Collection photography is labelled on product detail pages. Customer accounts, published policies and original articles link to the existing store. Live inventory, online payment, fulfillment, verified business messaging and production hosting require the merchant's integrations. The optional server records enquiries locally; it does not reserve stock, charge a card or notify the merchant automatically.


## Implementation brief review

The implementation-brief branch contains the first two review phases for the 29-page Growth and Operations brief. See IMPLEMENTATION-STATUS.md for the gap analysis, dependencies and release gates. Open index.html to review the division navigation or business.html for the bulk enquiry form. The Business & Bulk form prepares a draft for the customer to send through their email app. CRM capture and automatic delivery are pending. This branch does not replace the commerce core or migrate historical orders.
