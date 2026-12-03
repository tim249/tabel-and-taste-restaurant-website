# Table & Taste

A small restaurant website built with HTML, CSS and plain JavaScript. Open `index.html` in a browser to use it.

## Host on GitHub Pages

1. In the GitHub repository, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Push to the `main` branch (or run **Deploy to GitHub Pages** from the **Actions** tab).
4. When the workflow completes, open the Pages URL shown in the workflow deployment. It will be `https://tim249.github.io/tabel-and-taste-restaurant-website/` for this repository.

The workflow publishes the repository root as a static site; no build step is needed.

## Main features

- Menu categories, search, ordering and an editable admin view.
- Breakfast and lunch plate builders with a live visual preview and pairing tips.
- Outdoor catering planner that fills in the enquiry form.
- Animated guide that tours the main sections.
- Gallery, pastry samples and contact form.

## Where things live

- `index.html` contains the page structure and script load order.
- `css/base.css` sets colors, type, buttons and form controls.
- `css/layout.css` controls the header, sections and page grids.
- `css/components.css` styles cards, menu items, the cart and admin panels.
- `css/interactions.css` styles motion, section reveals and the photo viewer.
- `css/guide-catering.css` styles the site guide, plate customizer and catering planner.
- `css/theme.css` styles the light/dark toggle, dark-mode colors and the golden heading color (`--heading`).
- `js/config/config.js` contains the demo admin passcode.
- `js/data/seed.js` contains starter menu items and site details.
- `js/services/store.js` saves data in this browser.
- `js/core/helpers.js` contains shared state and small utilities.
- `js/modules/theme.js` handles the light/dark toggle. The visitor's choice is saved in the browser; the first visit follows the device setting.
- `js/modules/` contains the site, menu, cart, custom plate, catering and enquiry features.
- `js/interactions/` contains search, scrolling, gallery and tour behavior.
- `assets/` contains the welcome video and poster.

Scripts are classic browser scripts, loaded in order at the bottom of `index.html`.

## Admin and data

Add `?admin` to the page address to open the demo admin sign-in. The demo passcode is in `js/config/config.js`; it is visible in source and is not secure.

Admin changes are stored in the current browser only. To publish photos for every visitor, add them to `assets/images/` and reference them in `js/data/seed.js`. Orders and enquiries open WhatsApp or email; they are not saved by the website.
