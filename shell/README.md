# Shell App - Host Application

The shell app is the main host application that loads and manages two micro frontends:

- Todo App
- Wishlist App

## Key Features

- **Tab Navigation**: Switch between micro frontends
- **Lazy Loading**: Remote modules load on demand
- **Module Federation**: Uses Vite Plugin Federation for loading remotes
- **Shared Dependencies**: React and React-DOM shared across all apps
- **Modern UI**: Responsive design with gradient header

## Directory Structure

```
shell/
├── src/
│   ├── App.jsx          # Main app component with navigation
│   ├── App.css          # Application styling
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── vite.config.js       # Vite + Module Federation config
└── package.json         # Dependencies
```

## Key Configuration

In `vite.config.js`:

```javascript
federation({
  name: "shell",
  remotes: {
    todoApp: "http://localhost:5173/assets/remoteEntry.js",
    wishlistApp: "http://localhost:5174/assets/remoteEntry.js",
  },
  shared: ["react", "react-dom"],
});
```

## Running

```bash
npm run dev      # Starts on port 5175
npm run build    # Production build
```

## How It Works

1. Shell loads remoteEntry.js from both micro frontends
2. When a tab is clicked, the corresponding App is dynamically imported
3. React.lazy + Suspense handle loading states
4. Shared dependencies reduce bundle size
