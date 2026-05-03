import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { ArrowRight, BookOpen, ShoppingCart, TrendingUp } from 'lucide-react';

const Home = () => {
  const { isAuthenticated, isAdmin } = useAuth();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              📚 Glossary Order System
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8">
              Browse, search, and order glossary items with ease. Build your vocabulary collection today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              {isAuthenticated ? (
                <>
                  <Link
                    to="/glossary"
                    className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition flex items-center justify-center gap-2"
                  >
                    Browse Glossary <ArrowRight size={20} />
                  </Link>
                  {!isAdmin() && (
                    <Link
                      to="/cart"
                      className="bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2"
                    >
                      <ShoppingCart size={20} /> View Cart
                    </Link>
                  )}
                </>
              ) : (
                <>
                  <Link
                    to="/register"
                    className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition flex items-center justify-center gap-2"
                  >
                    Get Started <ArrowRight size={20} />
                  </Link>
                  <Link
                    to="/login"
                    className="bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                  >
                    Login
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="card p-8 text-center">
              <BookOpen className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-3">Extensive Glossary</h3>
              <p className="text-gray-600">
                Browse through thousands of glossary items, each with detailed definitions and examples.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="card p-8 text-center">
              <ShoppingCart className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-3">Easy Shopping</h3>
              <p className="text-gray-600">
                Add items to your cart, review orders, and checkout seamlessly in just a few clicks.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="card p-8 text-center">
              <TrendingUp className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-3">Track Progress</h3>
              <p className="text-gray-600">
                Monitor your orders and build your vocabulary collection systematically.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!isAuthenticated && (
        <section className="bg-blue-50 py-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of students building their vocabulary with our comprehensive glossary system.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition inline-block"
              >
                Create Account
              </Link>
              <Link
                to="/login"
                className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition inline-block"
              >
                Login to Account
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">By The Numbers</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-5xl font-bold text-blue-600 mb-2">10K+</p>
              <p className="text-gray-600">Glossary Items</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold text-blue-600 mb-2">5K+</p>
              <p className="text-gray-600">Active Users</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold text-blue-600 mb-2">50K+</p>
              <p className="text-gray-600">Orders Placed</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold text-blue-600 mb-2">98%</p>
              <p className="text-gray-600">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
