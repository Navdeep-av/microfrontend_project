# Deployment Guide

This guide covers deploying the micro frontend architecture to production.

## 📦 Build Process

### Building All Apps
```bash
npm run build:all
```

This will create `dist/` directories in each app:
- `shell/dist/` - Shell application
- `todo-app/dist/` - Todo micro frontend
- `wishlist-app/dist/` - Wishlist micro frontend

## 🚀 Deployment Options

### Option 1: Single Server Deployment

Deploy all apps to the same server (e.g., Nginx or Apache):

```
server_root/
├── shell/          # Main shell app
├── todo-app/       # Micro frontend 1
└── wishlist-app/   # Micro frontend 2
```

**Update remote URLs in shell/vite.config.js:**
```javascript
remotes: {
  todoApp: 'https://yourdomain.com/todo-app/assets/remoteEntry.js',
  wishlistApp: 'https://yourdomain.com/wishlist-app/assets/remoteEntry.js'
}
```

### Option 2: Separate Server Deployment (Recommended)

Deploy each app to its own server/CDN:

```
Shell Server:      https://shell.yourdomain.com
Todo Server:       https://todo.yourdomain.com
Wishlist Server:   https://wishlist.yourdomain.com
```

**Update remote URLs in shell/vite.config.js:**
```javascript
remotes: {
  todoApp: 'https://todo.yourdomain.com/assets/remoteEntry.js',
  wishlistApp: 'https://wishlist.yourdomain.com/assets/remoteEntry.js'
}
```

**Benefits:**
- Independent scaling
- Separate CI/CD pipelines
- Better performance
- Easier version management

### Option 3: Monorepo Deployment (Netlify/Vercel)

#### Netlify

Create `netlify.toml`:
```toml
[[redirects]]
from = "/shell/*"
to = "/shell/index.html"
status = 200

[[redirects]]
from = "/todo-app/*"
to = "/todo-app/index.html"
status = 200

[[redirects]]
from = "/wishlist-app/*"
to = "/wishlist-app/index.html"
status = 200

[build]
command = "npm run build:all"
publish = "."
```

#### Vercel

Create `vercel.json`:
```json
{
  "builds": [
    {
      "src": "shell/package.json",
      "use": "@vercel/static-build",
      "config": { "distDir": "shell/dist" }
    },
    {
      "src": "todo-app/package.json",
      "use": "@vercel/static-build",
      "config": { "distDir": "todo-app/dist" }
    },
    {
      "src": "wishlist-app/package.json",
      "use": "@vercel/static-build",
      "config": { "distDir": "wishlist-app/dist" }
    }
  ],
  "routes": [
    { "src": "^/shell/(.*)", "dest": "shell/dist/$1" },
    { "src": "^/todo-app/(.*)", "dest": "todo-app/dist/$1" },
    { "src": "^/wishlist-app/(.*)", "dest": "wishlist-app/dist/$1" }
  ]
}
```

## 🐳 Docker Deployment

### Dockerfile for Multi-App Setup

```dockerfile
FROM node:18-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY shell shell/
COPY todo-app todo-app/
COPY wishlist-app wishlist-app/

RUN npm run build:all

FROM nginx:alpine
COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=builder /app/shell/dist /usr/share/nginx/html/shell
COPY --from=builder /app/todo-app/dist /usr/share/nginx/html/todo-app
COPY --from=builder /app/wishlist-app/dist /usr/share/nginx/html/wishlist-app

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### nginx.conf

```nginx
events {
  worker_connections 1024;
}

http {
  include /etc/nginx/mime.types;
  default_type application/octet-stream;

  server {
    listen 80;
    server_name _;

    # Shell app
    location /shell/ {
      root /usr/share/nginx/html;
      try_files $uri $uri/ /shell/index.html;
    }

    # Todo app
    location /todo-app/ {
      root /usr/share/nginx/html;
      try_files $uri $uri/ /todo-app/index.html;
    }

    # Wishlist app
    location /wishlist-app/ {
      root /usr/share/nginx/html;
      try_files $uri $uri/ /wishlist-app/index.html;
    }

    # Remote entries (for module federation)
    location ~* \.(js|js.map)$ {
      expires 1d;
      add_header Cache-Control "public, immutable";
    }
  }
}
```

### Build and Run Docker

```bash
docker build -t micro-frontend:latest .
docker run -p 80:80 micro-frontend:latest
```

## 🔐 Security Considerations

1. **CORS Headers**: Ensure proper CORS configuration
   ```nginx
   add_header Access-Control-Allow-Origin "*";
   add_header Access-Control-Allow-Methods "GET, OPTIONS";
   ```

2. **Cache Control**: Set proper caching headers
   ```
   # Assets
   Cache-Control: public, immutable, max-age=31536000
   
   # HTML/remoteEntry.js
   Cache-Control: public, must-revalidate, max-age=3600
   ```

3. **Content Security Policy**: Add CSP headers
   ```
   Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline';
   ```

## ✅ Pre-Deployment Checklist

- [ ] All apps build successfully
- [ ] Test in production-like environment
- [ ] Update remote URLs for production
- [ ] Enable minification in vite.config.js
- [ ] Set proper cache headers
- [ ] Configure CORS if apps on different domains
- [ ] Test module loading from production domains
- [ ] Set up monitoring and error tracking
- [ ] Configure CDN if using separate servers
- [ ] Test fallback scenarios if modules fail to load

## 📊 Monitoring

### Key Metrics to Monitor

1. **Bundle Size**: Monitor dist folder sizes
2. **Load Times**: Track module federation loading times
3. **Errors**: Monitor failed module loads
4. **Availability**: Ensure all micro frontends are accessible

### Example Monitoring Code

```javascript
// Add to shell app
window.addEventListener('error', (event) => {
  if (event.message.includes('Failed to fetch')) {
    // Log module federation errors
    console.error('Module loading failed:', event);
    // Send to monitoring service
  }
});
```

## 🔄 CI/CD Pipeline Example (GitHub Actions)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy Micro Frontend

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm run install:all
      
      - name: Build all apps
        run: npm run build:all
      
      - name: Deploy to production
        run: |
          # Your deployment commands here
          echo "Deploying to production..."
```

## 🛠️ Troubleshooting Deployment

### Remote modules not loading
- Check CORS headers on the server
- Verify remote URLs are correct and accessible
- Check browser console for specific errors

### Assets not found (404)
- Ensure publicPath is correct in vite.config.js
- Check that dist folders contain all files
- Verify routing configuration

### Stale module versions
- Clear browser cache (Ctrl+Shift+Delete)
- Use cache busting in remote entry URLs
- Set short TTL for remoteEntry.js

---

For more information, see the main [README.md](README.md) and [QUICK_START.md](QUICK_START.md).
