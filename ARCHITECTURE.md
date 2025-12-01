# Architecture Diagram

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        USER'S BROWSER                            │
│                    (http://localhost:5175)                       │
└─────────────────────────────┬───────────────────────────────────┘
                              │
                              ▼
                    ┌─────────────────────┐
                    │   SHELL APP (HOST)  │
                    │   Port: 5175        │
                    │                     │
                    │  ┌───────────────┐  │
                    │  │ Tab: Todo App │  │
                    │  │ Tab: Wishlist │  │
                    │  └───────────────┘  │
                    │                     │
                    │  Module Federation: │
                    │  - Loads remotes    │
                    │  - Manages routing  │
                    │  - Shares React     │
                    └──────┬──────────┬───┘
                           │          │
                ┌──────────┘          └──────────┐
                ▼                                 ▼
    ┌──────────────────────┐      ┌──────────────────────┐
    │  TODO APP (REMOTE)   │      │WISHLIST APP(REMOTE)  │
    │  Port: 5173          │      │  Port: 5174          │
    │                      │      │                      │
    │  exposes:            │      │  exposes:            │
    │  - ./App (component) │      │  - ./App (component) │
    │                      │      │                      │
    │  Features:           │      │  Features:           │
    │  - Add todo          │      │  - Add item          │
    │  - Complete todo     │      │  - Set price         │
    │  - Delete todo       │      │  - Set priority      │
    │  - Statistics        │      │  - Track total cost  │
    │                      │      │                      │
    │  remoteEntry.js ───┐ │      │ remoteEntry.js ───┐ │
    │  http://localhost: │ │      │ http://localhost: │ │
    │  5173/assets/      │ │      │ 5174/assets/      │ │
    │  remoteEntry.js ◄──┘ │      │ remoteEntry.js ◄──┘ │
    └──────────────────────┘      └──────────────────────┘
```

## Module Federation Flow

```
Shell App Initialization
    ├── 1. Read vite.config.js
    │   ├── name: 'shell'
    │   ├── remotes: {
    │   │   todoApp: 'http://localhost:5173/assets/remoteEntry.js'
    │   │   wishlistApp: 'http://localhost:5174/assets/remoteEntry.js'
    │   └── }
    │   └── shared: ['react', 'react-dom']
    │
    ├── 2. Load React once (shared)
    │
    ├── 3. User clicks "Todo App" tab
    │   ├── Shell fetches remoteEntry.js from todo-app
    │   ├── remoteEntry.js registers exposed modules
    │   ├── Shell imports './App' from todoApp
    │   └── React.lazy() loads component
    │
    └── 4. User clicks "Wishlist App" tab
        ├── Shell fetches remoteEntry.js from wishlist-app
        ├── remoteEntry.js registers exposed modules
        ├── Shell imports './App' from wishlistApp
        └── React.lazy() loads component
```

## Development Setup

```
┌──────────────────────────────────────────────────────────────┐
│                    MONOREPO ROOT                              │
│  npm run dev  →  Starts all 3 servers (concurrently)         │
└──────┬──────────────────────────────────────────────────┬────┘
       │                                                   │
       ├─────────────────────┬──────────────────┬────────┤
       │                     │                  │        │
       ▼                     ▼                  ▼        ▼
    shell/            todo-app/           wishlist-app/
    npm run dev       npm run dev          npm run dev
    localhost:5175    localhost:5173       localhost:5174
    
    Loads:            Exposes:             Exposes:
    ├─ React          ├─ ./App (App.jsx)    ├─ ./App (App.jsx)
    ├─ todoApp        └─ Shared React       └─ Shared React
    └─ wishlistApp

    Renders in Shell:         Renders in Shell:         Renders in Shell:
    ├─ Header                 │ Todo List                │ Wishlist
    ├─ Nav buttons            │ Input form               │ Add item form
    └─ Content area           │ Todo items               │ Item list
       (loads remotes)        └─ Statistics             └─ Priorities
```

## Deployment Architecture (Production)

```
┌────────────────────────────────────────────────────────┐
│              PRODUCTION DEPLOYMENT                      │
└────────────────────────────────────────────────────────┘

Option 1: Same Server (localhost-like)
    Server: https://yourdomain.com
    ├── /shell/              (Shell App)
    ├── /todo-app/           (Todo Micro Frontend)
    └── /wishlist-app/       (Wishlist Micro Frontend)

Option 2: Separate Servers (Recommended)
    ├── Shell: https://shell.yourdomain.com
    ├── Todo:  https://todo.yourdomain.com
    └── Wishlist: https://wishlist.yourdomain.com

Option 3: CDN Distribution
    ├── Shell App      → Vercel/Netlify/AWS
    ├── Todo App       → CDN / Separate Server
    └── Wishlist App   → CDN / Separate Server

    Shell vite.config.js updated with production URLs:
    remotes: {
      todoApp: 'https://todo.yourdomain.com/assets/remoteEntry.js',
      wishlistApp: 'https://wishlist.yourdomain.com/assets/remoteEntry.js'
    }
```

## File Structure with Module Exports

```
shell/
├── src/App.jsx
│   ├── import todoApp/App      ← Loads from todo-app
│   │   └── Renders in Shell
│   │
│   └── import wishlistApp/App  ← Loads from wishlist-app
│       └── Renders in Shell
│
├── vite.config.js (HOST CONFIG)
│   ├── name: 'shell'
│   ├── remotes: {...}          ← Points to remote apps
│   └── shared: ['react', 'react-dom']
│
└── index.html
    ├── <div id="root">         ← React renders here
    └── loads main.jsx

todo-app/
├── src/App.jsx                 ← EXPORTED MODULE
│   └── function App() { ... }
│
├── vite.config.js (REMOTE CONFIG)
│   ├── name: 'todoApp'
│   ├── exposes: {
│   │   './App': './src/App.jsx'  ← What gets exposed
│   │ }
│   └── shared: ['react', 'react-dom']
│
├── index.html
│   └── <div id="root">         ← For standalone dev
│
└── src/main.jsx
    └── ReactDOM.render(<App>)  ← For standalone dev

wishlist-app/
├── src/App.jsx                 ← EXPORTED MODULE
│   └── function App() { ... }
│
├── vite.config.js (REMOTE CONFIG)
│   ├── name: 'wishlistApp'
│   ├── exposes: {
│   │   './App': './src/App.jsx'  ← What gets exposed
│   │ }
│   └── shared: ['react', 'react-dom']
│
├── index.html
│   └── <div id="root">         ← For standalone dev
│
└── src/main.jsx
    └── ReactDOM.render(<App>)  ← For standalone dev
```

## Component Loading Flow

```
Timeline during shell app startup:

1. Browser loads http://localhost:5175
   ├── Loads index.html
   └── Executes <script src="/src/main.jsx">

2. main.jsx loads
   ├── Imports React, ReactDOM
   ├── Imports App from './App.jsx'
   └── Mounts <App /> into #root

3. App.jsx renders
   ├── Lazy loads TodoApp
   │   └── React.lazy(() => import('todoApp/App'))
   │
   ├── Lazy loads WishlistApp
   │   └── React.lazy(() => import('wishlistApp/App'))
   │
   └── Shows Suspense fallback: "Loading..."

4. User clicks "Todo" tab
   ├── Shell fetches remoteEntry.js from localhost:5173
   ├── Loads shared React (already cached)
   ├── Loads TodoApp's App component
   └── Renders: <TodoApp />

5. TodoApp renders
   ├── Manages own state (todos)
   ├── Has own CSS (App.css from todo-app)
   └── Fully functional todo list

6. User clicks "Wishlist" tab
   ├── Shell fetches remoteEntry.js from localhost:5174
   ├── Reuses shared React
   ├── Loads WishlistApp's App component
   └── Renders: <WishlistApp />

7. WishlistApp renders
   ├── Manages own state (wishlist)
   ├── Has own CSS (App.css from wishlist-app)
   └── Fully functional wishlist
```

## Shared Dependencies

```
Without Module Federation (Inefficient):
Shell App:     React 18.2 (150KB)
Todo App:      React 18.2 (150KB)  ← Duplicate!
Wishlist App:  React 18.2 (150KB)  ← Duplicate!
─────────────────────────────────
Total: 450KB

With Module Federation (Optimized):
Shared:        React 18.2 (150KB)  ← Loaded once
Shell App:     Custom code (50KB)
Todo App:      Custom code (30KB)
Wishlist App:  Custom code (35KB)
─────────────────────────────────
Total: 265KB  (41% smaller!)
```

## Error Handling Flow

```
If remote module fails to load:

Shell App tries to load todoApp
    ├── Fetches remoteEntry.js
    │   └── ✗ FAILED (404, CORS error, network issue)
    │
    └── Suspense error boundary
        ├── Could show error fallback
        └── Or retry loading

Browser Console shows:
"Failed to fetch http://localhost:5173/assets/remoteEntry.js"
"CORS error" or "404 Not Found"

Solution:
1. Ensure todo-app dev server is running
2. Check port 5173 is correct
3. Verify CORS is enabled in vite.config.js
4. Check network connectivity
```

## Performance Metrics

```
Page Load Sequence:

Time 0ms:     Initial HTML + Shell JS loaded
Time 50ms:    React loaded (shared)
Time 100ms:   Shell renders with "Loading..." message
Time 150ms:   User sees UI and navigation tabs
Time 200ms:   User clicks "Todo" tab
Time 250ms:   remoteEntry.js fetched from localhost:5173
Time 300ms:   TodoApp component loaded
Time 350ms:   TodoApp renders (first paint)
Time 400ms:   Fully interactive (FCP - First Contentful Paint)

Subsequent tab switches:
Time X:       User clicks tab
Time X+50:    App switches (cached modules load instantly)
```

---

This architecture provides:
✅ Independent development
✅ Reduced bundle sizes
✅ Lazy loading
✅ Scalability
✅ Production-ready
