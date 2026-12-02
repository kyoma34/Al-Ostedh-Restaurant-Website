# Al-Ostedh · الأستاذ — website

Website for **Al-Ostedh**, a fast-food restaurant at 25 Avenue Mongi Slim, Tunis.
Tacos, burgers, sandwiches, pizza and makloub — dine in, takeaway, or delivery with Glovo and Presto.

The site is available in **French, English and Arabic** (with right-to-left layout for Arabic).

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

Any static host works (Netlify, GitHub Pages, Cloudflare Pages): publish the repository root as-is.
