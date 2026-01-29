# SAIRIFY ENTERPRISES - React Application

This is a complete React conversion of the SAIRIFY ENTERPRISES B2B clothing platform.

## Project Structure

```
vite-project/
├── public/
│   ├── assets/          # Favicon and static assets
│   ├── css/            # All CSS files (tokens, base, components, themes)
│   └── data/           # JSON data files (products, blog, orders, vendors)
├── src/
│   ├── components/     # Reusable components (Navbar, Footer, Toast)
│   ├── hooks/          # Custom React hooks (useTheme, useToast, useReveal)
│   ├── pages/          # All page components
│   ├── utils/          # Utility functions (cartUtil, ordersUtil)
│   ├── App.jsx         # Main app component with routing
│   └── main.jsx        # Entry point
└── package.json
```

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Features

- ✅ Complete React conversion with React Router
- ✅ All original CSS files preserved and imported
- ✅ Pixel-perfect UI matching original design
- ✅ Theme switching (modern/luxe)
- ✅ Cart functionality with localStorage
- ✅ Order management system
- ✅ Product filtering and search
- ✅ Responsive navigation with mega menu
- ✅ Hero carousel with auto-rotation
- ✅ Testimonials carousel
- ✅ Reveal animations on scroll
- ✅ Toast notifications
- ✅ All pages converted to React components

## Routes

- `/` - Home
- `/products` - Product catalog with filters
- `/product` - Product detail page
- `/about` - About page
- `/blog` - Blog listing
- `/blog-article` - Blog article detail
- `/contact` - Contact form
- `/cart` - Shopping cart
- `/checkout` - Checkout page
- `/signin` - Sign in page
- `/signup` - Sign up page
- `/quotation` - Quotation request
- `/bulk-plans` - Bulk purchase plans
- `/orders` - Order history
- `/order-tracking` - Order tracking
- `/order-confirmation` - Order confirmation
- `/vendor-dashboard` - Vendor dashboard
- `/admin-dashboard` - Admin dashboard

## Notes

- All CSS files are imported from `/public/css/`
- Data files are served from `/public/data/`
- Assets are served from `/public/assets/`
- The app uses localStorage for cart and orders
- Theme preference is stored in localStorage
- All original functionality has been preserved
