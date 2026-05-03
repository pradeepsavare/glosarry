import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PrivateRoute from './components/PrivateRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Glossary from './pages/Glossary';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import AdminDashboard from './pages/AdminDashboard';
import AdminGlossaryForm from './pages/AdminGlossaryForm';
import AdminOrders from './pages/AdminOrders';
import DemoLogin from './pages/DemoLogin';

function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* User Routes */}
                <Route
                  path="/glossary"
                  element={
                    <PrivateRoute>
                      <Glossary />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/cart"
                  element={
                    <PrivateRoute>
                      <Cart />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/checkout"
                  element={
                    <PrivateRoute>
                      <Checkout />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/orders"
                  element={
                    <PrivateRoute>
                      <Orders />
                    </PrivateRoute>
                  }
                />

                {/* Admin Routes */}
                <Route
                  path="/admin/dashboard"
                  element={
                    <PrivateRoute adminOnly={true}>
                      <AdminDashboard />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/admin/glossary/add"
                  element={
                    <PrivateRoute adminOnly={true}>
                      <AdminGlossaryForm />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/admin/glossary/:id/edit"
                  element={
                    <PrivateRoute adminOnly={true}>
                      <AdminGlossaryForm />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/admin/orders"
                  element={
                    <PrivateRoute adminOnly={true}>
                      <AdminOrders />
                    </PrivateRoute>
                  }
                />

                {/* Dev-only demo login for convenience */}
                <Route path="/demo" element={<DemoLogin />} />

                {/* Catch-all */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
