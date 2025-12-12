# Quick Start Guide

## 🚀 Fast Setup (5 minutes)

### Step 1: Install Dependencies

```bash
npm run install:all
```

### Step 2: Start All Applications

Open a terminal in the project root and run:

```bash
npm run dev
```

This will start three development servers:

- **Todo App**: http://localhost:5173
- **Wishlist App**: http://localhost:5174
- **Shell App**: http://localhost:5175 ← **Open this in your browser**

### Step 3: Enjoy!

- Open http://localhost:5175 in your browser
- Click the tabs to switch between Todo and Wishlist apps
- The micro frontends load dynamically!

---

## 🎯 If You Want to Run Apps Separately

### Option A: Open 3 Terminals

**Terminal 1 - Todo App:**

```bash
cd todo-app && npm run dev
```

**Terminal 2 - Wishlist App:**

```bash
cd wishlist-app && npm run dev
```

**Terminal 3 - Shell App:**

```bash
cd shell && npm run dev
```

Then visit: http://localhost:5175

### Option B: Run Sequentially

```bash
cd todo-app && npm run dev &
cd wishlist-app && npm run dev &
cd shell && npm run dev
```

---

## 📊 What Each App Does

### 🐚 Shell App (Port 5175) - The Main Host

- Navigation interface
- Loads Todo and Wishlist as micro frontends
- Switches between apps via tabs

### ✓ Todo App (Port 5173) - Micro Frontend #1

- Add, complete, and delete todos
- View statistics (total, completed, pending)
- Independent, fully functional app

### ⭐ Wishlist App (Port 5174) - Micro Frontend #2

- Manage wishlist items with prices
- Set priority levels (High, Medium, Low)
- Calculate total wishlist price
- Color-coded priority visualization

---

## 🔧 Common Commands

```bash
# Install all dependencies
npm run install:all

# Development
npm run dev              # Run all apps with concurrently
npm run dev:shell       # Run only shell
npm run dev:todo        # Run only todo app
npm run dev:wishlist    # Run only wishlist app

# Production
npm run build:all       # Build all apps
npm run build:shell     # Build only shell
npm run build:todo      # Build only todo app
npm run build:wishlist  # Build only wishlist app
```

---

## ❓ Troubleshooting

### Issue: "Cannot find module"

```bash
# Solution: Reinstall dependencies
rm -rf node_modules
npm run install:all
```

### Issue: Port already in use

Each app uses a specific port (5173, 5174, 5175). If a port is busy:

1. Kill the process using that port
2. Or change the port in the app's `vite.config.js`
3. Update the remote URL in `shell/vite.config.js` if you change ports

### Issue: "Failed to fetch module"

Make sure all three dev servers are running before opening the shell app.

---

## 📝 Project Structure Recap

```
Microfrontend/
├── shell/
│   ├── src/
│   │   ├── App.jsx         (Main navigation component)
│   │   ├── main.jsx
│   │   └── ...
│   ├── index.html
│   ├── vite.config.js      (Module federation config)
│   └── package.json
│
├── todo-app/
│   ├── src/
│   │   ├── App.jsx         (Todo list component)
│   │   ├── main.jsx
│   │   └── ...
│   ├── index.html
│   ├── vite.config.js      (Exposes App as remote module)
│   └── package.json
│
├── wishlist-app/
│   ├── src/
│   │   ├── App.jsx         (Wishlist component)
│   │   ├── main.jsx
│   │   └── ...
│   ├── index.html
│   ├── vite.config.js      (Exposes App as remote module)
│   └── package.json
│
├── package.json            (Root - manages all apps)
└── README.md              (Full documentation)
```

---

## 🎓 How Module Federation Works

1. **Shell App** (host) loads **Todo App** and **Wishlist App** (remotes) dynamically
2. When you click a tab, the shell loads the corresponding micro frontend
3. Each app has its own state, styling, and logic
4. React and React-DOM are shared to avoid duplication
5. Apps can be developed, tested, and deployed independently!

---

**Ready to go!** 🎉

For more details, see `README.md`
