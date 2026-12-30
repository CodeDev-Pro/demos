# Vale & Loom — Multi-Brand Clothing Store Demo

A mobile-first, editorial multi-brand clothing store demo built with **React + Vite**, **CSS Modules**, and **Framer Motion**. Product data and stock imagery live in local JSON files, with direct **WhatsApp (`wa.me`) ordering** powered by a single config file.

## Run Locally

```bash
npm install
npm run dev
```

Build and preview the production bundle:

```bash
npm run build
npm run preview
```

## Quick Customization (No Code Changes Needed)

### 1. Shop Name, Phone Number, WhatsApp & Location
Open `src/config/store.js` and edit `STORE_CONFIG`:
- `name`: Your store's brand name
- `whatsappNumber`: Indian or international digits only (e.g. `919876543210` — no `+` or spaces)
- `displayPhone`: Formatted phone displayed in the navbar drawer, About section, and footer
- `currencyCode` / `currencySymbol`: Defaults to `INR` / `₹`
- `address`, `hours`, `mapUrl`, `socials`: Updated everywhere automatically
- `watermark`: Set `enabled: false` before final client handoff to remove the diagonal `CodeDevPro` watermark overlay
- `demoProtection`: Set `enabled: false` before handoff to re-enable right-click and DevTools shortcuts (note: client-side deterrents + build obfuscation add friction, though browsers can never make frontend code 100% uninspectable)

### 2. Swap Products, Brands, Prices & Photos
Open `src/data/products.json`:
- Update any item's `name`, `brand`, `category` (`men` | `women` | `kids`), `price` (numeric INR), `badge` (`"New"`, `"Bestseller"`, or `null`), `image`, and `alt`.
- Add or remove items freely; category filter counts (`All`, `Men`, `Women`, `Kids`) update automatically.

### 3. Swap Hero, Category & About Photos
Open `src/data/siteMedia.json` to replace:
- `hero` portrait
- `categories` (`men`, `women`, `kids`) photos
- `about` boutique interior photo

### 4. Colors & Typography
All global design tokens (Warm Earthy Neutral palette, `Playfair Display` + `Inter` fonts, spacing, and sharp hairline borders) live in `src/styles/tokens.css`.

## Project Structure

```text
src/
├── config/store.js          # Single source for name, location, WhatsApp & INR helpers
├── data/
│   ├── products.json        # 8 products with prices, brands & image URLs
│   └── siteMedia.json       # Hero, category & About photo URLs
├── lib/motion.js            # Shared Framer Motion "Editorial Fade & Glide" presets
├── styles/
│   ├── tokens.css           # Palette, fonts, spacing & border tokens
│   └── global.css           # Base reset, focus states & reduced-motion rules
├── components/
│   ├── FadeImage.jsx        # Warm shimmer placeholder & smooth decode fade-in
│   ├── Navbar.jsx           # Sticky nav, scroll progress hairline & mobile drawer
│   ├── ProductCard.jsx      # Card with hover zoom & WhatsApp order button
│   └── Footer.jsx           # Deep espresso 4-column editorial footer
└── sections/
    ├── Hero.jsx             # Asymmetric split hero with staggered mask reveal
    ├── Categories.jsx       # Men, Women & Kids tall portrait cards
    ├── ProductGrid.jsx      # Filterable 4-column responsive catalog
    └── About.jsx            # Warm sand story & Srinagar location band
```
