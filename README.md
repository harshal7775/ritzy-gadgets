# Ritzy Gadgets storefront

Open index.html for the local shopping experience. Shop Category includes 181 catalog products across seven departments. Search, sorting, product detail links, related items, the shopping bag, prebooking and personalized enquiries work in the browser.

## Running the enquiry server

With Node.js 22.16 or newer installed, run Start Ritzy.cmd or run node server.mjs in this folder. Open http://127.0.0.1:4187. Review the request and choose Save enquiry to create a reference. The server stores requests in .local/enquiries.sqlite. Set RITZY_DATA_DIR to select a different private data directory. The local server listens only on this computer.

Set RITZY_WHATSAPP_NUMBER to the verified business number including country code before starting the server to enable direct WhatsApp drafts. With no number configured, WhatsApp opens its recipient chooser. Email opens a draft for Connect@ritzygadgets.com. The shopper completes the send in the chosen app.

## Catalog and operations

Prices are catalog snapshots. Individual photographs and specifications appear where recovered. Collection photography is labelled on product detail pages. Customer accounts, published policies and original articles link to the existing store. Live inventory, online payment, fulfillment, verified business messaging and production hosting require the merchant's integrations. The optional server records enquiries locally; it does not reserve stock, charge a card or notify the merchant automatically.
