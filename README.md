# Shuhuda Jewellery website

Mobile-first dark and gold jewellery shop site for the Shuhada Co-op Mall store, Kuwait.
Plain HTML, CSS and JavaScript. No build step, so Vercel can serve it as it is.

## Files
- `index.html`: the whole site (home, collection, product page, cart page)
- `products.json`: every product. Add a piece by adding one entry. Fields: `id`, `name`, `cat`, `img`, optional `imgs` (list of 1 to 4 photos), `featured`, `note`
- `img/`: product photos and logo drafts

## Rules for both of us (and both Claudes)
- Colours: bg `#0e0c0a`, gold `#d9b66b` and `#f1d89b`, text `#f4ede1`
- Fonts: Cormorant Garamond (headings), Inter (text)
- Phone first. Keep text and buttons small and the layout simple.
- Buttons: "Add to cart" and "Ask on WhatsApp" on every piece
- WhatsApp: Ibrahim 96599163152, Fakhruddin 96597670841
- Work on your own branch. Do not edit the same section at the same time.

## Ownership (edit this)
- Taher: home page, cart
- Mohammed: product pages (360 view later), footer

## Run locally
Open a terminal in this folder and run `python3 -m http.server 8000`, then open http://localhost:8000
(`products.json` will not load if you just double-click `index.html`.)

## Deploy
Connect this repo to Vercel. Every push to a branch gets its own preview link. Merge to `main` to go live.

## To do
- Real products and photos (1 to 4 per piece)
- 360 view on product pages
- Real logo, shop email, opening hours, reels, reviews
