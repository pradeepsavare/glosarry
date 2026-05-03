# Glossary Order System - Frontend

A modern, responsive React + Vite + TailwindCSS frontend for the Glossary Order System.

## Features

### User Features
- 🔐 Authentication (Register, Login with JWT)
- 📚 Browse and search glossary items
- 🛒 Shopping cart management
- 💳 Checkout with multiple payment methods
- 📦 Order tracking and history
- 📱 Fully responsive design (mobile, tablet, laptop)

### Admin Features
- 📊 Dashboard with analytics
- ➕ Create, read, update, delete glossary items
- 📋 Manage all orders with filtering
- 👥 User management capabilities
- 📈 Revenue and order statistics

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router v6** - Client-side routing
- **Axios** - HTTP client with JWT interceptors
- **TailwindCSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Navigation bar
│   ├── Footer.jsx          # Footer component
│   ├── PrivateRoute.jsx    # Protected route wrapper
│   ├── Alert.jsx           # Alert notifications
│   ├── Loading.jsx         # Loading spinner
│   └── EmptyState.jsx      # Empty state placeholder
├── pages/
│   ├── Home.jsx            # Home page
│   ├── Login.jsx           # Login page
│   ├── Register.jsx        # Registration page
│   ├── Glossary.jsx        # Browse glossary items
│   ├── Cart.jsx            # Shopping cart
│   ├── Checkout.jsx        # Checkout page
│   ├── Orders.jsx          # Order history
│   ├── AdminDashboard.jsx  # Admin dashboard
│   ├── AdminGlossaryForm.jsx # Add/Edit glossary
│   └── AdminOrders.jsx     # Manage orders
├── contexts/
│   ├── AuthContext.jsx     # Authentication state
│   └── CartContext.jsx     # Cart state management
├── services/
│   └── api.js              # API client with axios
├── utils/
│   └── helpers.js          # Utility functions
├── App.jsx                 # Main app component
├── main.jsx                # React entry point
└── index.css               # Global styles
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone and navigate to the project:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   ```bash
   cp .env.example .env
   ```

4. **Configure API URL in `.env`:**
   ```
   VITE_API_URL=http://localhost:8080
   ```

### Running the Development Server

```bash
npm run dev
```

The application will open at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## API Endpoints Integration

The frontend expects the following API endpoints:

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Glossary (Public)
- `GET /api/glossary` - Get all glossary items
- `GET /api/glossary/{id}` - Get single item

### Glossary (Admin)
- `POST /api/admin/glossary` - Create glossary item
- `PUT /api/admin/glossary/{id}` - Update glossary item
- `DELETE /api/admin/glossary/{id}` - Delete glossary item

### Shopping Cart
- `POST /api/cart/add` - Add item to cart
- `GET /api/cart` - Get cart items
- `DELETE /api/cart/remove/{id}` - Remove item from cart

### Orders
- `POST /api/orders/place` - Place an order
- `GET /api/orders/my` - Get user's orders
- `GET /api/admin/orders` - Get all orders (admin)

## Authentication Flow

1. User registers or logs in
2. Backend returns JWT token
3. Token stored in localStorage
4. Axios interceptor adds token to all requests
5. If token expires (401), user is redirected to login

## Features by Role

### User (Role: USER)
- Homepage
- Browse glossary items
- Search functionality
- Add items to cart
- View and manage cart
- Checkout
- View order history

### Admin (Role: ADMIN)
- Everything user can access, plus:
- Dashboard with analytics
- Add/Edit/Delete glossary items
- Manage all orders
- View system statistics
- Revenue tracking

## Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

All components use TailwindCSS responsive classes (`sm:`, `md:`, `lg:`)

## Key Features

### Error Handling
- API error messages displayed to users
- Form validation with error messages
- Network error handling
- Auto-logout on 401 responses

### State Management
- **AuthContext** - User authentication state
- **CartContext** - Shopping cart state
- Component-level state for forms

### API Client
- Axios instance with base URL
- Request interceptors for JWT token
- Response interceptors for error handling
- Automatic token injection in headers

## Styling

### TailwindCSS Classes Used
- Color utilities (bg-, text-, border-, etc.)
- Spacing (p-, m-, gap-, etc.)
- Flexbox (flex, flex-col, justify-, items-, etc.)
- Grid (grid, grid-cols-, etc.)
- Responsive (sm:, md:, lg:, etc.)
- Transitions and animations

### Custom CSS
- Global button styles (.btn, .btn-primary, etc.)
- Card styles (.card)
- Modal styles (.modal-overlay, .modal)
- Badge styles (.badge, .badge-success, etc.)
- Custom animations (slideIn)

## Demo Credentials

For testing, use these credentials:
- **Email**: admin@example.com
- **Password**: password123

## Common Issues

### CORS Errors
Ensure the backend API server is running and CORS is properly configured.

### Token Not Persisting
Check browser's localStorage in DevTools. Token should be stored as `token`.

### Cart Not Updating
Ensure the cart API returns the updated cart items in the response.

### Admin Routes Not Accessible
Verify the user's role is set to 'ADMIN' in the backend response.

## Development Tips

### Debugging
- Use Redux DevTools for state inspection
- Check Network tab in DevTools for API calls
- Log user state: `console.log(useAuth())`
- Log cart state: `console.log(useCart())`

### Adding New Pages
1. Create page component in `src/pages/`
2. Add route in `App.jsx`
3. Add navigation link in `Navbar.jsx`

### Styling New Components
1. Use TailwindCSS utility classes
2. Follow existing naming conventions
3. Use custom CSS classes for special cases
4. Keep mobile-first approach

## Performance Optimization

- Code splitting with React Router
- Image lazy loading ready
- Axios request cancellation
- Component-level optimization with useMemo
- Debounced search functionality

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- [ ] Product image uploads
- [ ] User profile management
- [ ] Email notifications
- [ ] Advanced search filters
- [ ] Wishlist functionality
- [ ] Reviews and ratings
- [ ] Social sharing
- [ ] Dark mode theme

## Contributing

1. Create feature branch (`git checkout -b feature/AmazingFeature`)
2. Commit changes (`git commit -m 'Add AmazingFeature'`)
3. Push to branch (`git push origin feature/AmazingFeature`)
4. Open Pull Request

## License

This project is licensed under the MIT License.

## Support

For issues or questions, please contact the development team.

---

**Last Updated**: May 2, 2026
