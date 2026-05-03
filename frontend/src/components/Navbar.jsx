import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Badge, Layout } from 'antd';
import { ShoppingCart, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

const { Header } = Layout;

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { itemCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Header className="bg-blue-600 text-white shadow-lg sticky top-0 z-40 px-4 md:px-0">
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-4 py-3">
        <Link to="/" className="flex items-center gap-3 text-white font-bold text-xl">
          <span>📚 Glossary</span>
        </Link>

        <div className="hidden md:flex items-center gap-4">
          <Link to="/" className="text-white hover:text-blue-100 transition">
            Home
          </Link>
          <Link to="/glossary" className="text-white hover:text-blue-100 transition">
            Glossary
          </Link>
          {isAdmin() && (
            <Link
              to="/admin/dashboard"
              className="flex items-center gap-2 text-white hover:text-blue-100 transition"
            >
              <LayoutDashboard size={18} />
              <span>Admin</span>
            </Link>
          )}
          <Link to="/orders" className="text-white hover:text-blue-100 transition">
            Orders
          </Link>
          {!isAdmin() && (
            <Link to="/cart" className="text-white hover:text-blue-100 transition">
              <Badge count={itemCount} offset={[8, -6]}>
                <ShoppingCart size={20} />
              </Badge>
            </Link>
          )}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <span className="text-white text-sm">{user.name || user.email}</span>
              <Button type="primary" danger onClick={handleLogout} icon={<LogOut size={16} />}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button type="default">Login</Button>
              </Link>
              <Link to="/register">
                <Button type="primary">Register</Button>
              </Link>
            </>
          )}
        </div>

        <Button
          className="md:hidden"
          type="text"
          style={{ color: 'white' }}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? 'Close' : 'Menu'}
        </Button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-blue-500 px-4 pb-4">
          <Link to="/" className="block py-3 text-white border-b border-blue-400">
            Home
          </Link>
          <Link to="/glossary" className="block py-3 text-white border-b border-blue-400">
            Glossary
          </Link>
          {isAdmin() && (
            <Link to="/admin/dashboard" className="block py-3 text-white border-b border-blue-400">
              Admin Dashboard
            </Link>
          )}
          <Link to="/orders" className="block py-3 text-white border-b border-blue-400">
            Orders
          </Link>
          {!isAdmin() && (
            <Link to="/cart" className="block py-3 text-white border-b border-blue-400">
              Cart ({itemCount})
            </Link>
          )}
          <div className="pt-3">
            {user ? (
              <Button block type="primary" danger onClick={handleLogout}>
                Logout
              </Button>
            ) : (
              <div className="space-y-3">
                <Link to="/login">
                  <Button block type="default">Login</Button>
                </Link>
                <Link to="/register">
                  <Button block type="primary">Register</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </Header>
  );
};

export default Navbar;
