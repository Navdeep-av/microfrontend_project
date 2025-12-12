# Wishlist App - Micro Frontend

A sophisticated wishlist management application designed as a micro frontend module that can be loaded dynamically by a host application.

## Features

⭐ **Add Items** - Create wishlist items with prices
⭐ **Price Tracking** - Automatic total price calculation
⭐ **Priority Levels** - Set High, Medium, or Low priority
⭐ **Priority Visualization** - Color-coded indicators for easy identification
⭐ **Update Priorities** - Change priorities on the fly
⭐ **Delete Items** - Remove items from wishlist
⭐ **Statistics** - View total items, high-priority count, and total price
⭐ **Responsive Design** - Works on all screen sizes

## Directory Structure

```
wishlist-app/
├── src/
│   ├── App.jsx          # Wishlist component
│   ├── App.css          # Component styling
│   ├── main.jsx         # Entry point (for standalone use)
│   └── index.css        # Global styles
├── index.html           # HTML template
├── vite.config.js       # Vite + Module Federation config
└── package.json         # Dependencies
```

## Key Configuration

In `vite.config.js`:

```javascript
federation({
  name: "wishlistApp",
  exposes: {
    "./App": "./src/App.jsx",
  },
  shared: ["react", "react-dom"],
});
```

## Running Standalone

```bash
npm run dev      # Starts on port 5174
npm run build    # Production build
npm run preview  # Preview production build
```

## As a Micro Frontend

The shell app loads this via:

```javascript
const WishlistApp = React.lazy(() => import("wishlistApp/App"));
```

## Component Props

The App component accepts no required props and manages its own state internally.

## Priority Colors

- **High**: Red (#ff6b6b) - Highest priority items
- **Medium**: Orange (#ffa500) - Medium priority items
- **Low**: Green (#4caf50) - Lower priority items

## Styling

- Modern CSS with flexbox
- Color-coded priority indicators
- Responsive design for mobile and desktop
- Purple color scheme (#764ba2) for primary actions
- Smooth transitions and interactive elements
