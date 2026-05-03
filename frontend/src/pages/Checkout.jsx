import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { orderAPI } from '../services/api';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { Card, Form, Input, Button, Typography, Divider, Alert as AntdAlert } from 'antd';
import { formatCurrency } from '../utils/helpers';

const { Title, Text } = Typography;

const Checkout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { items, total, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);
  const [form] = Form.useForm();

  if (items.length === 0 && !location.state?.cartItems) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">No items to checkout</p>
          <button
            onClick={() => navigate('/glossary')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Back to Glossary
          </button>
        </div>
      </div>
    );
  }

  const cartItems = location.state?.cartItems || items;
  const orderTotal = location.state?.total || total;

  const initialValues = {
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    paymentMethod: 'CREDIT_CARD',
  };

  const handleFinish = async (values) => {
    setLoading(true);
    try {
      const response = await orderAPI.place({
        items: cartItems.map((item) => ({ glossary_id: item.glossary_id || item.glossaryId || item.id, quantity: item.quantity })),
        total_price: orderTotal * 1.1,
        shipping_address: {
          name: values.name,
          email: values.email,
          phone: values.phone,
          address: values.address,
          city: values.city,
          state: values.state,
          zip_code: values.zipCode,
        },
        payment_method: values.paymentMethod,
      });

      setAlert({ type: 'success', message: 'Order placed successfully!' });
      clearCart();
      setTimeout(() => {
        navigate('/orders', { state: { newOrderId: response.data.id } });
      }, 1500);
    } catch (error) {
      setAlert({ type: 'error', message: error.response?.data?.message || 'Failed to place order' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <Title level={2}>Checkout</Title>
          <Text type="secondary">Complete your order with secure billing and shipping details.</Text>
        </div>

        {alert && (
          <div className="mb-6">
            <AntdAlert message={alert.message} type={alert.type} showIcon closable onClose={() => setAlert(null)} />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="shadow-sm">
              <Form form={form} layout="vertical" onFinish={handleFinish} initialValues={initialValues}>
                <Title level={4}>Billing Information</Title>

                <Form.Item name="name" label="Full Name" rules={[{ required: true, message: 'Name is required' }]}> 
                  <Input size="large" placeholder="John Doe" />
                </Form.Item>

                <Form.Item
                  name="email"
                  label="Email"
                  rules={[{ required: true, message: 'Email is required' }, { type: 'email', message: 'Enter a valid email' }]}
                >
                  <Input size="large" placeholder="john@example.com" />
                </Form.Item>

                <Form.Item name="phone" label="Phone Number" rules={[{ required: true, message: 'Phone number is required' }]}> 
                  <Input size="large" placeholder="+1 (555) 123-4567" />
                </Form.Item>

                <Divider />

                <Title level={4}>Shipping Address</Title>

                <Form.Item name="address" label="Street Address" rules={[{ required: true, message: 'Address is required' }]}> 
                  <Input size="large" placeholder="123 Main St" />
                </Form.Item>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Form.Item name="city" label="City" rules={[{ required: true, message: 'City is required' }]}> 
                    <Input placeholder="New York" />
                  </Form.Item>

                  <Form.Item name="state" label="State" rules={[{ required: true, message: 'State is required' }]}> 
                    <Input placeholder="NY" />
                  </Form.Item>

                  <Form.Item name="zipCode" label="Zip Code" rules={[{ required: true, message: 'Zip code is required' }]}> 
                    <Input placeholder="10001" />
                  </Form.Item>
                </div>

                <Divider />

                <Title level={4}>Payment Method</Title>
                <Form.Item name="paymentMethod" rules={[{ required: true, message: 'Please select a payment method' }]}> 
                  <select className="w-full border rounded-lg p-3 bg-white">
                    <option value="CREDIT_CARD">Credit Card</option>
                    <option value="PAYPAL">PayPal</option>
                    <option value="NET_BANKING">Net Banking</option>
                  </select>
                </Form.Item>

                <Button type="primary" htmlType="submit" block size="large" loading={loading}>
                  {loading ? 'Placing order...' : 'Place Order'}
                </Button>
              </Form>
            </Card>
          </div>

          <div>
            <Card className="shadow-sm">
              <Title level={4}>Order Summary</Title>
              <div className="mt-4 space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between items-center border-b border-gray-200 pb-3">
                    <Text>{item.term || item.title}</Text>
                    <Text>{formatCurrency((item.price || 0) * item.quantity)}</Text>
                  </div>
                ))}

                <Divider />

                <div className="flex justify-between">
                  <Text type="secondary">Subtotal</Text>
                  <Text>{formatCurrency(orderTotal)}</Text>
                </div>
                <div className="flex justify-between">
                  <Text type="secondary">Tax</Text>
                  <Text>{formatCurrency(orderTotal * 0.1)}</Text>
                </div>

                <Divider />

                <div className="flex justify-between items-center">
                  <Text strong>Total</Text>
                  <Text strong className="text-blue-600 text-lg">
                    {formatCurrency(orderTotal * 1.1)}
                  </Text>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
