# Al-Ostedh · الأستاذ — website

Website for **Al-Ostedh**, a fast-food restaurant at 25 Avenue Mongi Slim, Tunis.
Tacos, burgers, sandwiches, pizza and makloub — dine in, takeaway, or delivery with Glovo and Presto.

The site is available in **French, English and Arabic** (with right-to-left layout for Arabic).

**Live site:** <https://al-ostedh-restaurant-website.netlify.app>

Hosted on Netlify and connected to this repository: every push to `main` redeploys the site automatically.

## Structure

| Path | What it is |
|---|---|
| `index.html` | The page: hero, categories, story, menu, ordering, gallery, location |
| `js/content.js` | **All text in the three languages, the menu and prices, opening hours, delivery links** |
| `js/main.js` | Language switching, menu tabs, mobile navigation, open/closed badge |
| `css/styles.css` | Colours, fonts and layout |
| `assets/` | Logo, favicon, storefront and food photos |

Most everyday changes (a price, a dish, opening hours, wording) only need `js/content.js`.

## Run it locally

No build step — it's plain HTML, CSS and JavaScript. From this folder:

```bash
python -m http.server 8080
```

then open <http://localhost:8080>. (Or use the VS Code **Live Server** extension.)

After changing `css/styles.css` or a file in `js/`, bump the `?v=` number on its link in `index.html`
so visitors' browsers fetch the new version.

## Deploy

The site is deployed on **Netlify** at <https://al-ostedh-restaurant-website.netlify.app>.
To publish a change, commit and push to `main`; Netlify rebuilds within about a minute:

```bash
git add -A
git commit -m "describe the change"
git push
```

No build command is needed: Netlify publishes the repository root as-is.
