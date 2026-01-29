# SAIRIFY ENTERPRISES — B@B Clothing Platform (Frontend)

Premium, modern e-commerce frontend (no Bootstrap runtime). Built with semantic HTML/CSS/JS and a reusable component library.

## Structure
- css/: tokens.css, base.css, components.css, themes.css
- js/: app.js
- data/: products.json (sample 10 items)
- assets/: favicon.png (placeholder)

## Design system
- Two visual variants: `modern` (flat, airy) and `luxe` (glassmorphism).
- Accent colors: blue `#1E88E5`, warm `#FF7043`.

## Development
- Open `index.html` directly or via a static server.
- Edit `data/products.json` to adjust demo catalog.

## Backend integration notes
- Auth: POST /api/auth/{signin|signup}
- Products: GET /api/products, GET /api/products/:id, POST /api/cart
- Orders: GET /api/orders, GET /api/orders/:id
- Payments: Webhook /api/payments/webhook

## Export
- Zip the folder to produce a static site bundle.

## Lighthouse checklist (quick)
- Provide alt text for images
- Use semantic headings (H1-H3)
- Ensure color contrast AA
- Lazy-load offscreen images
- Meta tags for SEO & OG
