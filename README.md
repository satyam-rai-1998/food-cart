# Wok & Wings

[Open the website](https://satyam-rai-1998.github.io/food-cart/) · [Menu](https://satyam-rai-1998.github.io/food-cart/#menu) · [Feedback](https://satyam-rai-1998.github.io/food-cart/#feedback)

A restaurant-style menu for a Delhi street food cart. Visitors can search all 40 dishes, browse seven categories, filter vegetarian dishes, see portion prices and get directions to the cart. The site uses plain HTML, CSS and JavaScript with local fonts and images.

## Orders and feedback

Orders are handled by phone or WhatsApp at +91 96547 79392. The business confirms pickup details directly. The feedback form opens WhatsApp with the selected star rating and an optional comment. Visitors send their message in WhatsApp. No feedback or order information is stored by the website.

## Updating the website

- Edit the menu rows in `menu.js`. Each row contains the name, starting price in rupees, full price or serving label, and description. Use `false` as the final field for non-vegetarian dishes. Use `null` for an MRP item.
- Featured prices come from the menu. Keep the featured dish names in the HTML in sync with menu names, and update the initial Paneer Tikka badge for visitors without JavaScript. Update the contact links, opening hours and Maps destination in `index.html` if they change.
- Main styles live in `styles.css` and `responsive.css`. Menu and feedback styles live in `menu.css`. The automatic homepage slideshow, routes, ratings and filters are in `app.js`.
- Run `python -m http.server 8080 --bind 127.0.0.1` in this directory and open http://127.0.0.1:8080/ for a local preview. There is no build step.
- GitHub Pages serves the root of the main branch. Push updates to main and check the Pages deployment for completion.

## Assets

The food images on the home and about pages are illustrative. See `IMAGE-CREDITS.txt` for their generation prompts. Anton, DM Sans, Kalam, Knewave and Lora are bundled with their open font licenses in `assets/`.
