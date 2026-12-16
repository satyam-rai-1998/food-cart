# Wok & Wings

A mobile-friendly menu and pickup planner for the Wok & Wings food cart at Ghevra Mor, Delhi. The site is static HTML, CSS and JavaScript, with images and fonts stored locally.

## Running the site

Open `index.html` directly or serve this folder with `python -m http.server 8080 --bind 127.0.0.1` and go to http://127.0.0.1:8080/. No build or API key is required.

For hosting, use this folder as the static root. Hash routes for `#home`, `#menu`, `#about`, `#visit` and `#faq` work without server redirects.

## Updating the menu

- Edit the categories and dishes in `menu.js`. The two prices in a row are the half and full prices in rupees. For a single serving, put the serving label in the third column. A null price means the price is determined at pickup.
- The non-vegetarian dishes currently have names beginning with Chicken. Update the dietary flag in `menu.js` when adding other non-vegetarian items.
- The homepage features Veg Steam Momos. Update its price badge and dish link in `index.html` if you change that item.
- Keep the phone numbers, opening hours and address in `index.html` and `menu.js` in sync. The Maps link uses the printed address. Replace the destination with exact coordinates if available.
- Replace `assets/menu-board.jpg` when the printed menu changes. The generated food images are illustrative. See `IMAGE-CREDITS.txt` for the source details and generation prompts.

## Pickup workflow

The cart stores dish identifiers, portions and quantities in the visitor's local browser. Notes stay in memory. WhatsApp opens a draft addressed to +91 96547 79392. The customer reviews and sends it, then the cart confirms availability, total and pickup time. Cold drinks at MRP are excluded from the numerical subtotal. The site does not collect payments or maintain a server-side order queue.

## Checks

Check for JavaScript syntax errors with `node --check menu.js` and `node --check app.js`. To confirm checkout after a price change, add two full Veg Steam Momos, one Chicken Tangadi and one Cold Drinks. At the original prices, the WhatsApp draft should show ₹380 plus MRP.

## Assets

Anton, DM Sans, Kalam and Knewave are distributed with their respective open font licenses in `assets/`. The original printed menu was supplied by the business.
