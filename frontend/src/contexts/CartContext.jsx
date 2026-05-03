import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { cartAPI } from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCart = useCallback(async () => {
    if (!user) {
      setItems([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await cartAPI.get();
      setItems(response.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch cart');
    } finally {
      setLoading(false);
    }
  }, [user]);

  const addToCart = useCallback(async (glossaryId, quantity = 1) => {
    if (!user) {
      const message = 'Please login to add items to cart';
      setError(message);
      return { success: false, message };
    }

    try {
      setError(null);
      await cartAPI.add({ glossaryId, quantity });
      await fetchCart();
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to add to cart';
      setError(message);
      return { success: false, message };
    }
  }, [fetchCart, user]);

  const updateQuantity = useCallback(async (cartItemId, quantity) => {
    if (!user) {
      const message = 'Please login to update cart items';
      setError(message);
      return { success: false, message };
    }

    try {
      setError(null);
      await cartAPI.update(cartItemId, { quantity });
      await fetchCart();
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to update cart item';
      setError(message);
      return { success: false, message };
    }
  }, [fetchCart, user]);

  const removeFromCart = useCallback(async (cartItemId) => {
    if (!user) {
      setError('Please login to remove items from cart');
      return false;
    }

    try {
      setError(null);
      await cartAPI.remove(cartItemId);
      await fetchCart();
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to remove from cart');
      return false;
    }
  }, [fetchCart, user]);

  const clearCart = useCallback(async () => {
    if (!user) {
      setItems([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await cartAPI.get();
      const currentItems = response.data || [];
      await Promise.all(currentItems.map((item) => cartAPI.remove(item.id)));
      setItems([]);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to clear cart');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const itemCount = items.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        loading,
        error,
        fetchCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        total,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
