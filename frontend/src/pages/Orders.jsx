import React, { useState, useEffect } from 'react';
import { jsPDF } from 'jspdf';
import { orderAPI } from '../services/api';
import Alert from '../components/Alert';
import Loading from '../components/Loading';
import EmptyState from '../components/EmptyState';
import { Package, Calendar, MapPin, DollarSign, Printer } from 'lucide-react';
import { formatCurrency, formatDate } from '../utils/helpers';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await orderAPI.getMyOrders();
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
        return 'badge-warning';
      case 'CONFIRMED':
      case 'PROCESSING':
        return 'badge-primary';
      case 'SHIPPED':
        return 'badge-primary';
      case 'DELIVERED':
        return 'badge-success';
      case 'CANCELLED':
        return 'badge-danger';
      default:
        return 'badge-primary';
    }
  };

  const handlePrintReceipt = (order) => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    let yPosition = 20;

    // Header
    doc.setFontSize(24);
    doc.text('📚 Glossary Order System', pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 10;

    doc.setFontSize(14);
    doc.text('Order Receipt', pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 12;

    // Divider
    doc.setDrawColor(0, 0, 0);
    doc.line(15, yPosition, pageWidth - 15, yPosition);
    yPosition += 8;

    // Order Info - 2 columns
    doc.setFontSize(10);
    doc.setFont(undefined, 'bold');
    doc.text('Order ID:', 15, yPosition);
    doc.setFont(undefined, 'normal');
    doc.text(String(order.id), 50, yPosition);

    doc.setFont(undefined, 'bold');
    doc.text('Order Date:', pageWidth / 2 + 5, yPosition);
    doc.setFont(undefined, 'normal');
    doc.text(formatDate(order.createdAt || order.orderDate), pageWidth / 2 + 40, yPosition);
    yPosition += 8;

    doc.setFont(undefined, 'bold');
    doc.text('Status:', 15, yPosition);
    doc.setFont(undefined, 'normal');
    doc.text(String(order.status), 50, yPosition);

    doc.setFont(undefined, 'bold');
    doc.text('Payment Method:', pageWidth / 2 + 5, yPosition);
    doc.setFont(undefined, 'normal');
    doc.text(String(order.paymentMethod || 'N/A'), pageWidth / 2 + 40, yPosition);
    yPosition += 12;

    // Shipping Address
    if (order.shippingAddress) {
      doc.setFont(undefined, 'bold');
      doc.setFontSize(10);
      doc.text('Shipping Address:', 15, yPosition);
      yPosition += 6;

      doc.setFont(undefined, 'normal');
      doc.setFontSize(9);
      doc.text(String(order.shippingAddress.name || ''), 15, yPosition);
      yPosition += 5;
      doc.text(String(order.shippingAddress.address || ''), 15, yPosition);
      yPosition += 5;
      doc.text(String(`${order.shippingAddress.city || ''}, ${order.shippingAddress.state || ''} ${order.shippingAddress.zipCode || ''}`), 15, yPosition);
      yPosition += 5;
      doc.text(String(`Phone: ${order.shippingAddress.phone || ''}`), 15, yPosition);
      yPosition += 10;
    }

    const orderItems = order.orderItems || order.items || [];

    // Items Table
    doc.setFont(undefined, 'bold');
    doc.setFontSize(10);
    doc.text('Order Items', 15, yPosition);
    yPosition += 8;

    // Table header
    doc.setFillColor(240, 240, 240);
    doc.rect(15, yPosition - 3, pageWidth - 30, 6, 'F');
    doc.setFontSize(9);
    doc.setFont(undefined, 'bold');
    doc.text('Product', 15, yPosition);
    doc.text('Qty', 120, yPosition);
    doc.text('Unit Price', 150, yPosition);
    doc.text('Total', pageWidth - 30, yPosition, { align: 'right' });
    yPosition += 8;

    // Table items
    doc.setFont(undefined, 'normal');
    if (orderItems && Array.isArray(orderItems)) {
      orderItems.forEach((item) => {
        const itemTitle = String(item.term || item.title || 'Item');
        const itemQty = Number(item.quantity || 0);
        const itemPrice = Number(item.price || 0);
        const itemTotal = itemPrice * itemQty;
        
        doc.text(itemTitle, 15, yPosition, { maxWidth: 100 });
        doc.text(String(itemQty), 120, yPosition);
        doc.text(formatCurrency(itemPrice), 150, yPosition);
        doc.text(formatCurrency(itemTotal), pageWidth - 30, yPosition, { align: 'right' });
        yPosition += 6;
      });
    }

    yPosition += 4;

    // Summary
    doc.setDrawColor(200, 200, 200);
    doc.line(15, yPosition, pageWidth - 15, yPosition);
    yPosition += 6;

    doc.setFont(undefined, 'normal');
    doc.setFontSize(9);
    const subtotal = Number(order.totalPrice || order.totalAmount || 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    doc.text('Subtotal:', pageWidth - 80, yPosition);
    doc.text(formatCurrency(subtotal), pageWidth - 30, yPosition, { align: 'right' });
    yPosition += 6;

    doc.text('Shipping:', pageWidth - 80, yPosition);
    doc.text(formatCurrency(0), pageWidth - 30, yPosition, { align: 'right' });
    yPosition += 6;

    doc.text('Tax (10%):', pageWidth - 80, yPosition);
    doc.text(formatCurrency(tax), pageWidth - 30, yPosition, { align: 'right' });
    yPosition += 8;

    // Total
    doc.setFont(undefined, 'bold');
    doc.setFontSize(12);
    doc.setDrawColor(0, 0, 0);
    doc.line(pageWidth - 85, yPosition, pageWidth - 15, yPosition);
    doc.text('Total Amount:', pageWidth - 80, yPosition + 6);
    doc.text(formatCurrency(total), pageWidth - 30, yPosition + 6, { align: 'right' });
    yPosition += 15;

    // Footer
    doc.setFont(undefined, 'normal');
    doc.setFontSize(8);
    doc.setTextColor(100, 100, 100);
    doc.text('Thank you for your purchase! This is an automatically generated receipt.', pageWidth / 2, pageHeight - 15, { align: 'center' });
    doc.text('© 2026 Glossary Order System. All rights reserved.', pageWidth / 2, pageHeight - 10, { align: 'center' });

    // Download PDF
    doc.save(`Receipt-${order.id}.pdf`);
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">My Orders</h1>

        {error && (
          <Alert
            type="error"
            message={error}
            onClose={() => setError(null)}
          />
        )}

        {orders.length === 0 ? (
          <EmptyState
            type="orders"
            message="You haven't placed any orders yet"
            action={{
              label: 'Start Shopping',
              link: '/glossary',
            }}
          />
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="card overflow-hidden">
                {/* Order Header */}
                <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Order ID</p>
                      <p className="text-lg font-bold text-gray-800">#{order.id}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Order Date</p>
                      <div className="flex items-center gap-2">
                        <Calendar size={16} className="text-blue-600" />
                        <p className="text-lg font-bold text-gray-800">
                          {formatDate(order.createdAt || order.orderDate)}
                        </p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Status</p>
                      <span className={`badge ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Total</p>
                      <p className="text-lg font-bold text-blue-600">
                        {formatCurrency(order.totalPrice || order.totalAmount || 0)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="p-6">
                  <h3 className="font-bold text-gray-800 mb-4">Items</h3>
                  <div className="space-y-3">
                    {(order.orderItems || order.items || []).length > 0 ? (
                      (order.orderItems || order.items || []).map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center text-sm">
                          <div>
                            <p className="font-medium text-gray-800">
                              {item.term || item.title}
                            </p>
                            <p className="text-gray-600">Qty: {item.quantity}</p>
                          </div>
                          <p className="font-medium text-gray-800">
                            {formatCurrency((item.price || 0) * item.quantity)}
                          </p>
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-600 text-sm">No items information available</p>
                    )}
                  </div>
                </div>

                {/* Shipping Address */}
                {order.shippingAddress && (
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                    <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                      <MapPin size={16} className="text-blue-600" />
                      Shipping Address
                    </h3>
                    <p className="text-sm text-gray-700">
                      {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
                    </p>
                    <p className="text-sm text-gray-700 mt-1">
                      {order.shippingAddress.name} | {order.shippingAddress.phone}
                    </p>
                  </div>
                )}

                {/* Order Footer */}
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-between items-center gap-3">
                  <div>
                    <p className="text-sm text-gray-600">Payment Method</p>
                    <p className="font-medium text-gray-800">{order.paymentMethod || 'N/A'}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handlePrintReceipt(order)}
                      className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition flex items-center gap-2 text-sm font-medium"
                    >
                      <Printer size={16} />
                      Download PDF Receipt
                    </button>
                    <button
                      onClick={() => setSelectedOrder(selectedOrder === order.id ? null : order.id)}
                      className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                    >
                      {selectedOrder === order.id ? 'Hide Details' : 'View Details'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
