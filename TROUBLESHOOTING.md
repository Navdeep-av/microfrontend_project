# Troubleshooting Guide

## Common Issues and Solutions

### 🔴 Issue: "Cannot find module 'todoApp/App'"

**Symptoms:**

- Shell app won't load
- Error in browser console about missing module

**Causes:**

- Todo app dev server not running
- Port mismatch in configuration

**Solutions:**

1. **Check if all servers are running:**

   ```bash
   # Terminal 1
   cd todo-app && npm run dev

   # Terminal 2
   cd wishlist-app && npm run dev

   # Terminal 3
   cd shell && npm run dev
   ```

2. **Verify ports match vite.config.js:**

   - todo-app should run on 5173
   - wishlist-app should run on 5174
   - shell should run on 5175

3. **Check for port conflicts:**

   ```bash
   # On Windows, check what's using ports
   netstat -ano | findstr :5173
   netstat -ano | findstr :5174
   netstat -ano | findstr :5175
   ```

4. **Clear cache and restart:**
   ```bash
   # In each app directory
   rm -rf node_modules package-lock.json
   npm install
   ```

---

### 🔴 Issue: "CORS error when loading remoteEntry.js"

**Symptoms:**

- Browser console shows CORS errors
- Remote module fails to load
- Cross-Origin Request Blocked

**Causes:**

- CORS not enabled in dev server
- Incorrect origin in remote URL

**Solutions:**

1. **Verify CORS is enabled in vite.config.js:**

   ```javascript
   server: {
     port: 5173,
     cors: true  // ← Ensure this is true
   }
   ```

2. **Check browser console for exact error:**

   - Look for "Access-Control-Allow-Origin" error
   - Verify the origin trying to fetch the module

3. **For local development:**
   All vite.config.js files should have `cors: true`

4. **For production:**
   Set proper CORS headers in your server (Nginx, Apache, etc.)

---

### 🔴 Issue: "Port already in use"

**Symptoms:**

- Error: "Port 5173 is in use"
- Cannot start dev server

**Solutions:**

**Option 1: Kill the process using the port**

```bash
# On Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# On macOS/Linux
lsof -ti:5173 | xargs kill -9
```

**Option 2: Change the port**

Edit `todo-app/vite.config.js`:

```javascript
server: {
  port: 5180,  // Change to available port
  cors: true
}
```

Then update `shell/vite.config.js`:

```javascript
remotes: {
  todoApp: "http://localhost:5180/assets/remoteEntry.js"; // Update here
}
```

---

### 🔴 Issue: "npm: command not found"

**Symptoms:**

- Terminal doesn't recognize npm command
- Error when running `npm install`

**Solutions:**

1. **Install Node.js:**

   - Download from https://nodejs.org/
   - Choose LTS version
   - Install and restart terminal

2. **Verify installation:**

   ```bash
   node --version
   npm --version
   ```

3. **On Windows, you might need to:**
   - Restart after installation
   - Run terminal as Administrator
   - Add Node.js to PATH manually

---

### 🔴 Issue: "Module failed to parse"

**Symptoms:**

- Vite build fails
- Error about JSX or syntax
- "Unexpected token"

**Solutions:**

1. **Ensure React plugin is in vite.config.js:**

   ```javascript
   import react from "@vitejs/plugin-react";

   export default defineConfig({
     plugins: [react()],
     // ...
   });
   ```

2. **Check file extensions:**

   - Use `.jsx` for files containing JSX
   - Use `.js` for regular JavaScript

3. **Verify dependencies:**
   ```bash
   npm list react react-dom
   ```

---

### 🔴 Issue: "Blank page in browser"

**Symptoms:**

- Shell app opens but nothing displays
- No errors in console
- Page is completely blank

**Solutions:**

1. **Check if root element exists in index.html:**

   ```html
   <div id="root"></div>
   ```

2. **Verify main.jsx is loading:**

   ```html
   <script type="module" src="/src/main.jsx"></script>
   ```

3. **Check for JavaScript errors:**

   - Open DevTools (F12)
   - Check Console tab for errors
   - Check Network tab for failed requests

4. **Verify React is installed:**

   ```bash
   npm list react react-dom
   ```

5. **Try hard refresh:**
   - Ctrl+Shift+R (Windows)
   - Cmd+Shift+R (Mac)

---

### 🔴 Issue: "Module resolution error"

**Symptoms:**

- Cannot resolve '@originjs/vite-plugin-federation'
- Cannot resolve specific component
- "Cannot find module" error

**Solutions:**

1. **Install missing dependencies:**

   ```bash
   npm install @originjs/vite-plugin-federation
   npm install @vitejs/plugin-react
   npm install react react-dom
   ```

2. **Clear npm cache:**

   ```bash
   npm cache clean --force
   npm install
   ```

3. **Check node_modules exists:**

   ```bash
   # If missing, reinstall
   rm -rf node_modules package-lock.json
   npm install
   ```

4. **Verify import paths are correct:**

   ```javascript
   // Correct
   import "./App.css";
   import React from "react";

   // Incorrect
   import "./App"; // Missing .css
   import "App.jsx"; // Missing ./
   ```

---

### 🔴 Issue: "Hot Module Replacement (HMR) not working"

**Symptoms:**

- Changes don't reflect in browser
- Must refresh page manually
- HMR not updating

**Solutions:**

1. **Check vite.config.js for HMR config:**

   ```javascript
   export default defineConfig({
     server: {
       port: 5173,
       cors: true,
       hmr: {
         host: "localhost",
         port: 5173,
       },
     },
   });
   ```

2. **If using VM or remote development:**

   ```javascript
   hmr: {
     host: 'your-ip-address',  // Use actual IP
     port: 5173
   }
   ```

3. **Clear browser cache and hard refresh**

4. **Restart dev server**

---

### 🔴 Issue: "Cannot access shell app on localhost:5175"

**Symptoms:**

- Connection refused
- Cannot reach localhost:5175
- ERR_CONNECTION_REFUSED

**Solutions:**

1. **Check if shell dev server is running:**

   ```bash
   cd shell && npm run dev
   ```

2. **Verify port 5175 is not blocked:**

   ```bash
   # Windows
   netstat -ano | findstr :5175
   ```

3. **Try with 127.0.0.1 instead:**

   - http://127.0.0.1:5175

4. **Check firewall settings:**

   - Windows Defender might block localhost
   - Add exception for Node.js

5. **Try different port:**
   Edit `shell/vite.config.js` and change port

---

### 🟡 Issue: "Slow app startup"

**Symptoms:**

- Development server takes long to start
- Modules load slowly
- High memory usage

**Solutions:**

1. **Check system resources:**

   - Close unnecessary applications
   - Free up RAM

2. **Try with only one app:**

   ```bash
   cd todo-app && npm run dev
   ```

3. **Clear cache:**

   ```bash
   rm -rf node_modules .vite
   npm install
   ```

4. **Check for large files:**
   - Ensure no large files in src/
   - Remove unused dependencies

---

### 🟡 Issue: "Styles not loading in micro frontend"

**Symptoms:**

- Component appears unstyled
- CSS not applied from remotes
- Styling works in standalone, not in shell

**Solutions:**

1. **Ensure CSS files are imported:**

   ```javascript
   import "./App.css";

   function App() {
     return <div className="app-container">...</div>;
   }
   ```

2. **Check vite.config.js for CSS settings:**

   ```javascript
   export default defineConfig({
     build: {
       cssCodeSplit: false, // ← Ensure this is false for micro frontends
     },
   });
   ```

3. **Verify class names:**

   - Check for typos in className
   - Verify CSS selectors match

4. **Check DevTools:**
   - Inspect element to see if styles are applied
   - Look for CSS in <style> tags

---

### 🟡 Issue: "Different versions of React in apps"

**Symptoms:**

- "React.createContext is not a function"
- "Cannot read property 'useState' of undefined"
- Duplicate React in output

**Solutions:**

1. **Ensure all apps have same React version:**

   ```bash
   # In each app, run:
   npm install react@18.2.0 react-dom@18.2.0 --save
   ```

2. **Verify shared dependencies in vite.config.js:**

   ```javascript
   federation({
     shared: ["react", "react-dom"], // These should be shared
   });
   ```

3. **Check package.json versions:**
   ```json
   {
     "dependencies": {
       "react": "^18.2.0", // Same version everywhere
       "react-dom": "^18.2.0" // Same version everywhere
     }
   }
   ```

---

### 💡 Getting Help

**If you still have issues:**

1. **Check the browser console (F12):**

   - Look for specific error messages
   - Check Network tab for failed requests

2. **Check terminal output:**

   - Vite usually prints helpful error messages
   - Look for port conflicts or syntax errors

3. **Review documentation:**

   - README.md - Architecture overview
   - QUICK_START.md - Setup guide
   - Each app's README.md

4. **Try a clean install:**

   ```bash
   # Remove everything
   rm -rf shell/node_modules todo-app/node_modules wishlist-app/node_modules node_modules
   rm -rf shell/package-lock.json todo-app/package-lock.json wishlist-app/package-lock.json package-lock.json

   # Reinstall
   npm run install:all
   ```

5. **Restart your machine:**
   - Sometimes Windows needs a restart after Node.js installation

---

## 📋 Checklist Before Asking for Help

- [ ] All three dev servers are running
- [ ] No port conflicts (checked with netstat)
- [ ] All npm install commands completed
- [ ] Browser cache cleared (Ctrl+Shift+Delete)
- [ ] Checked browser console for errors (F12)
- [ ] Checked terminal for error messages
- [ ] Verified file paths and imports are correct
- [ ] Confirmed Node.js version is compatible (v14+)
- [ ] Tried restarting dev servers

---

## 📞 Quick Reference

| Symptom          | First Try                     | Second Try              |
| ---------------- | ----------------------------- | ----------------------- |
| Module not found | Check servers running         | Reinstall dependencies  |
| CORS error       | Verify `cors: true` in config | Check remote URLs       |
| Port in use      | Kill process                  | Change port             |
| Blank page       | Hard refresh (Ctrl+Shift+R)   | Check console errors    |
| Styles missing   | Verify imports                | Check build config      |
| Slow startup     | Close other apps              | Clear cache & reinstall |

---

Good luck! 🚀
