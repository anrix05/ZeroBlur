# ZEROBLUR.
### Premium Neo-Brutalist Digital Marketplace

ZeroBlur is a high-contrast, strictly geometric digital assets marketplace built for creators who hate "soft" aesthetics. No rounded caps. No soft shadows. Just tactical interactions and bold design.

![ZeroBlur Preview](https://raw.githubusercontent.com/anrix05/ZeroBlur/main/public/preview.png) *(Note: Add your own preview image here)*

## ✦ Features

- **Neo-Brutalist UI**: Built with a custom design system featuring Cabinet Grotesk, Satoshi, 2px borders, and hard #000 shadows.
- **Animated Previews**: Every product features a live, interactive "mini-demo" built with Framer Motion.
- **INR Integration**: Fully localized pricing in Indian Rupees (₹) with proper formatting.
- **Responsive Architecture**: Mobile-First CSS ensuring a perfect experience on iPhone, iPad, and Desktop.
- **Smart Cart & Wishlist**: Persistent state using LocalStorage (zero database required for the current version).
- **Search & Filter**: Real-time filtering by category and search terms with URL synchronization.
- **Analytics Dashboard**: Built-in revenue and sales tracking visualizations.
- **Bundle Deals**: Smart product bundling with dynamic savings calculation.

## ✦ Tech Stack

- **Framework**: React 18 (Vite)
- **Styling**: Vanilla CSS (Custom Neo-Brutalist Design System)
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router Dom v6
- **State**: React Context API

## ✦ Project Structure

```text
src/
├── components/     # Reusable UI components (ProductCard, Navigation, etc.)
├── context/        # Cart, Wishlist, and Toast state management
├── data/           # products.json - The source of truth for the catalog
├── pages/          # Full page views (Home, ProductDetail, Legal, Analytics)
├── utils/          # Storage and calculation helpers
└── index.css       # The core Neo-Brutalist design tokens and utilities
```

## ✦ Local Setup

1. **Clone the repo**
   ```bash
   git clone git@github.com:anrix05/ZeroBlur.git
   cd ZeroBlur
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

## ✦ License

This project is licensed under the MIT License. See the [License Agreement](http://localhost:5173/license) page within the app for digital asset usage rights.

---
**Build Boldly. Build Brutally.** 
© 2026 ZEROBLUR. All rights reserved.
