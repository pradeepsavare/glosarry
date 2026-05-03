import React, { useState, useEffect } from 'react';
import { orderAPI } from '../services/api';
import Alert from '../components/Alert';
import Loading from '../components/Loading';
import EmptyState from '../components/EmptyState';
import { Calendar, MapPin, DollarSign, Eye } from 'lucide-react';
import { formatCurrency, formatDate } from '../utils/helpers';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [filterStatus, setFilterStatus] = useState('ALL');

  useEffect(() => {
    fetchOrders();
  }, [filterStatus]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await orderAPI.getAllOrders({
        status: filterStatus !== 'ALL' ? filterStatus : undefined,
      });
      setOrders(response.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toUpperCase()) {
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800';
      case 'CONFIRMED':
      case 'PROCESSING':
        return 'bg-blue-100 text-blue-800';
      case 'SHIPPED':
        return 'bg-purple-100 text-purple-800';
      case 'DELIVERED':
        return 'bg-green-100 text-green-800';
      case 'CANCELLED':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return <Loading />;
  }

  const filteredOrders = filterStatus === 'ALL'
    ? orders
    : orders.filter((order) => order.status?.toUpperCase() === filterStatus);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">Manage Orders</h1>

        {error && (
          <Alert
            type="error"
            message={error}
            onClose={() => setError(null)}
          />
        )}

        {/* Filter Buttons */}
        <div className="mb-8 flex flex-wrap gap-2">
          {['ALL', 'PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filterStatus === status
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-800 border border-gray-300 hover:border-blue-600'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {filteredOrders.length === 0 ? (
          <EmptyState
            type="orders"
            message="No orders found"
          />
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <div key={order.id} className="card overflow-hidden">
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    {/* Order ID */}
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Order ID</p>
                      <p className="font-bold text-gray-800">#{order.id}</p>
                    </div>

                    {/* Date */}
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Date</p>
                      <p className="font-bold text-gray-800">
                        {formatDate(order.createdAt || order.orderDate)}
                      </p>
                    </div>

                    {/* Status */}
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Status</p>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>

                    {/* Amount */}
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Amount</p>
                      <p className="font-bold text-blue-600">
                        {formatCurrency(order.totalPrice || order.totalAmount || 0)}
                      </p>
                    </div>

                    {/* Action */}
                    <div className="flex items-end">
                      <button
                        onClick={() => setSelectedOrder(selectedOrder === order.id ? null : order.id)}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2 text-sm"
                      >
                        <Eye size={16} /> {selectedOrder === order.id ? 'Hide' : 'View'}
                      </button>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {selectedOrder === order.id && (
                    <div className="mt-6 border-t border-gray-200 pt-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Items */}
                        <div>
                          <h4 className="font-bold text-gray-800 mb-4">Order Items</h4>
                          <div className="space-y-3">
                            {order.items && order.items.length > 0 ? (
                              order.items.map((item, idx) => (
                                <div key={idx} className="text-sm">
                                  <p className="font-medium text-gray-800">
                                    {item.term || item.title}
                                  </p>
                                  <div className="flex justify-between text-gray-600 mt-1">
                                    <span>Qty: {item.quantity}</span>
                                    <span>{formatCurrency(item.price || 0)}</span>
                                  </div>
                                </div>
                              ))
                            ) : (
                              <p className="text-gray-600">No items</p>
                            )}
                          </div>
                        </div>

                        {/* Shipping Address */}
                        <div>
                          <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                            <MapPin size={16} className="text-blue-600" /> Shipping Address
                          </h4>
                          {order.shippingAddress ? (
                            <div className="text-sm text-gray-700 space-y-1">
                              <p className="font-medium">{order.shippingAddress.name}</p>
                              <p>{order.shippingAddress.address}</p>
                              <p>
                                {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
                                {order.shippingAddress.zipCode}
                              </p>
                              <p className="text-gray-600 mt-2">{order.shippingAddress.phone}</p>
                              <p className="text-gray-600">{order.shippingAddress.email}</p>
                            </div>
                          ) : (
                            <p className="text-gray-600">No address provided</p>
                          )}
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="mt-6 border-t border-gray-200 pt-6 grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-600">Payment Method</p>
                          <p className="font-medium text-gray-800">{order.paymentMethod || 'N/A'}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-600">Total Amount</p>
                          <p className="text-2xl font-bold text-blue-600">
                            {formatCurrency(order.totalPrice || order.totalAmount || 0)}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
