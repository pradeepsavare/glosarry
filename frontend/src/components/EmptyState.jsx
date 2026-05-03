import React from 'react';
import { ShoppingCart, Package, AlertCircle } from 'lucide-react';

const EmptyState = ({ type = 'cart', message, action }) => {
  const icons = {
    cart: ShoppingCart,
    orders: Package,
    results: AlertCircle,
  };

  const Icon = icons[type] || ShoppingCart;

  return (
    <div className="flex flex-col items-center justify-center py-16">
      <Icon className="w-16 h-16 text-gray-300 mb-4" />
      <p className="text-gray-600 text-lg mb-4">{message}</p>
      {action && (
        <a
          href={action.link}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          {action.label}
        </a>
      )}
    </div>
  );
};

export default EmptyState;
