# Quick Setup Guide

## One-Time Setup

### Step 1: Install Dependencies
```bash
npm install
```

This will install:
- react & react-dom
- react-router-dom (routing)
- axios (HTTP client)
- tailwindcss (styling)
- lucide-react (icons)
- vite (build tool)

### Step 2: Configure Environment
The `.env` file is already configured for local development:
```
VITE_API_URL=http://localhost:8080
```

Change this if your backend runs on a different port.

### Step 3: Start Development Server
```bash
npm run dev
```

The app will open at `http://localhost:5173`

---

## Daily Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

---

## Project Organization

### Folders:
- **components/** - Reusable UI components (Navbar, Footer, Alert, etc.)
- **pages/** - Full page components (Home, Login, Glossary, etc.)
- **contexts/** - State management (Auth, Cart)
- **services/** - API client (axios setup)
- **utils/** - Helper functions (formatters, validators)
- **hooks/** - Custom React hooks (empty, ready for custom hooks)

### Key Files:
- **App.jsx** - Main router and app structure
- **main.jsx** - React entry point
- **index.css** - Global styles and TailwindCSS directives

---

## API Connection

Make sure your backend is running on `http://localhost:8080` or update `.env`:

```bash
# Backend should expose these endpoints:
POST   /api/auth/register
POST   /api/auth/login
GET    /api/glossary
POST   /api/admin/glossary
PUT    /api/admin/glossary/{id}
DELETE /api/admin/glossary/{id}
POST   /api/cart/add
GET    /api/cart
DELETE /api/cart/remove/{id}
POST   /api/orders/place
GET    /api/orders/my
GET    /api/admin/orders
```

---

## User Roles

### Regular User
- Browse glossary items
- Search items
- Add to cart
- Place orders
- View order history

### Admin User
- Everything user can do, plus:
- Create/Edit/Delete glossary items
- View all orders
- Dashboard analytics

**Note:** Role is determined by backend in the user object

---

## Common Development Tasks

### Adding a New Page
1. Create `src/pages/NewPage.jsx`
2. Add route in `App.jsx`
3. Add link in `Navbar.jsx`

### Adding a Component
1. Create `src/components/NewComponent.jsx`
2. Import and use in pages

### Styling
- Use TailwindCSS classes
- Custom CSS in `src/index.css`
- Component-specific styles inline with `className`

### API Calls
Import from `src/services/api.js`:
```jsx
import { glossaryAPI, orderAPI, cartAPI } from '../services/api';

// Usage
const data = await glossaryAPI.getAll();
const result = await orderAPI.place(orderData);
```

### State Management
Use provided contexts:
```jsx
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

// In component
const { user, login, logout, isAdmin } = useAuth();
const { items, addToCart, removeFromCart } = useCart();
```

---

## Testing the App

### Register/Login Flow
1. Click "Register" → Create account
2. Redirected to home page
3. Click "Login" → Use credentials to login
4. Can access protected pages

### Shopping Flow
1. Browse → Click "Add to Cart"
2. Go to Cart → Review items
3. Click "Checkout" → Fill address
4. Place order
5. View in "Orders" page

### Admin Flow
1. Login as admin (role: ADMIN)
2. Access "Admin" in navbar
3. Create/Edit/Delete glossary items
4. Manage orders

---

## Troubleshooting

### Port 5173 Already in Use
```bash
# Use a different port
npm run dev -- --port 3000
```

### API Connection Errors
1. Check `.env` file has correct API_URL
2. Ensure backend is running
3. Check CORS configuration in backend

### Styling Issues
1. Clear browser cache (Ctrl+Shift+Delete)
2. Restart dev server
3. Check TailwindCSS classes are correct

### Login Issues
1. Check backend returns `user` and `token`
2. Verify token is stored in localStorage
3. Check API response format matches

### Cart Not Updating
1. Verify cart API returns updated items array
2. Check CartContext is properly wrapped
3. Ensure API calls include authentication

---

## Performance Tips

1. Use React DevTools extension for debugging
2. Check Network tab for API performance
3. Use lazy loading for images
4. Debounce search input
5. Cache API responses when appropriate

---

## Building for Production

```bash
npm run build
```

This creates `dist/` folder with optimized build.

Deploy `dist/` folder to any static hosting:
- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Any web server

---

## Resources

- [React Documentation](https://react.dev)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev/guide/)
- [Axios Docs](https://axios-http.com/docs/intro)
- [React Router](https://reactrouter.com/)

---

## Questions?

Refer to `README.md` for comprehensive documentation.
