# GlowKind — Skincare Product Catalogue

A modern, responsive product catalogue website for the skincare brand **GlowKind**, built with plain HTML, CSS, and JavaScript. Designed as a clean portfolio project that can be hosted for free on GitHub Pages or Netlify.

## Features

- **Cheerful, Responsive Design**: Bright yellow, coral, mint green, and sky blue accents on a soft cream canvas, adapted for mobile, tablet, and desktop viewports.
- **Sticky Navigation**: Smooth-scrolling links (`Home`, `Products`, `About`, `Contact`) with a mobile hamburger menu.
- **Dynamic Product Catalogue**: Product cards and category filter buttons are generated automatically from `products.js`.
- **Live Search & Category Filtering**: Filter by category (`All`, `Cleansers`, `Sun Care`, `Moisturizers`) and search by product name, description, ingredient, or skin type.
- **Product Details Modal**: Click **View Details** on any card to view a larger image, full description, key ingredients, usage directions, skin type suitability, net size, INR price, and stock status.
- **Custom Vector Illustrations**: Crisp SVG product and hero artwork in `images/` that you can easily swap with product photos later.

## Project Structure
```
├── index.html          # Main page markup, SEO meta tags, and modal container
├── style.css           # Responsive styles, color palette, and animations
├── products.js         # Product catalogue data array (easy to edit/expand)
├── script.js           # Filtering, search, modal, and scroll-reveal logic
├── images/             # Illustrated SVG product and hero graphics
│   ├── hero-illustration.svg
│   ├── face-wash.svg
│   ├── sunscreen.svg
│   └── moisturizer.svg
└── README.md
```
