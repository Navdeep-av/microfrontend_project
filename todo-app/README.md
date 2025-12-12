# Todo App - Micro Frontend

A feature-rich todo application designed as a micro frontend module that can be loaded dynamically by a host application.

## Features

✓ **Add Todos** - Create new tasks with input validation
✓ **Complete Todos** - Mark tasks as done/undone
✓ **Delete Todos** - Remove completed or unwanted tasks
✓ **Statistics** - View total, completed, and pending counts
✓ **Keyboard Support** - Press Enter to quickly add todos
✓ **Responsive Design** - Works on all screen sizes

## Directory Structure

```
todo-app/
├── src/
│   ├── App.jsx          # Todo list component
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
  name: "todoApp",
  exposes: {
    "./App": "./src/App.jsx",
  },
  shared: ["react", "react-dom"],
});
```

## Running Standalone

```bash
npm run dev      # Starts on port 5173
npm run build    # Production build
npm run preview  # Preview production build
```

## As a Micro Frontend

The shell app loads this via:

```javascript
const TodoApp = React.lazy(() => import("todoApp/App"));
```

## Component Props

The App component accepts no required props and manages its own state internally.

## Styling

- Uses modern CSS with flexbox
- Responsive design for mobile and desktop
- Color scheme: Blue (#667eea) for primary actions
- Smooth transitions and hover effects
